const TUS_CHUNK_SIZE = 6 * 1024 * 1024;
const RETRY_DELAYS = [0, 3000, 5000, 10000, 20000];

function getStorageUploadEndpoint(projectUrl: string): string {
  const url = new URL(projectUrl);
  if (url.hostname.endsWith(".supabase.co")) {
    url.hostname = url.hostname.replace(/\.supabase\.co$/, ".storage.supabase.co");
  }
  return `${url.origin}/storage/v1/upload/resumable`;
}

function encodeMetadataValue(value: string): string {
  return btoa(unescape(encodeURIComponent(value)));
}

function createMetadata(filePath: string, contentType: string): string {
  return [
    ["bucketName", "hero-videos"],
    ["objectName", filePath],
    ["contentType", contentType],
    ["cacheControl", "31536000"],
  ]
    .map(([key, value]) => `${key} ${encodeMetadataValue(value)}`)
    .join(",");
}

function wait(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function readUploadOffset(uploadUrl: string, headers: Record<string, string>): Promise<number> {
  const response = await fetch(uploadUrl, {
    method: "HEAD",
    headers: { ...headers, "Tus-Resumable": "1.0.0" },
  });
  if (!response.ok) throw new Error(`Could not resume upload (HTTP ${response.status}).`);
  const offset = Number(response.headers.get("Upload-Offset"));
  if (!Number.isFinite(offset)) throw new Error("The storage server returned an invalid upload offset.");
  return offset;
}

export async function uploadHeroVideoResumable(
  file: File,
  filePath: string,
  accessToken: string,
  onProgress: (percentage: number) => void
): Promise<void> {
  const projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!projectUrl || !apiKey) throw new Error("Supabase upload configuration is missing.");

  let endpoint = getStorageUploadEndpoint(projectUrl);
  const projectEndpoint = `${new URL(projectUrl).origin}/storage/v1/upload/resumable`;
  const authHeaders = {
    Authorization: `Bearer ${accessToken}`,
    apikey: apiKey,
  };
  const createUpload = (targetEndpoint: string) => fetch(targetEndpoint, {
    method: "POST",
    headers: {
      ...authHeaders,
      "Tus-Resumable": "1.0.0",
      "Upload-Length": String(file.size),
      "Upload-Metadata": createMetadata(filePath, file.type),
      "x-upsert": "false",
    },
  });
  let createResponse = await createUpload(endpoint);
  // Some Supabase/custom-domain setups do not expose the direct storage host.
  // Retry the same TUS creation request through the configured project URL.
  if (createResponse.status === 404 && endpoint !== projectEndpoint) {
    endpoint = projectEndpoint;
    createResponse = await createUpload(endpoint);
  }
  if (!createResponse.ok) {
    const details = await createResponse.text().catch(() => "");
    throw new Error(`Could not start video upload (HTTP ${createResponse.status})${details ? `: ${details}` : "."} Check that the hero-videos bucket exists and that migrations 007 and 010 have been applied.`);
  }

  const location = createResponse.headers.get("Location");
  if (!location) throw new Error("The storage server did not return an upload location.");
  const uploadUrl = new URL(location, endpoint).toString();
  const patchHeaders = {
    ...authHeaders,
    "Tus-Resumable": "1.0.0",
    "Content-Type": "application/offset+octet-stream",
  };

  let offset = 0;
  onProgress(0);
  while (offset < file.size) {
    const chunk = file.slice(offset, Math.min(offset + TUS_CHUNK_SIZE, file.size));
    let completed = false;
    let lastError: Error | null = null;

    for (let attempt = 0; attempt < RETRY_DELAYS.length && !completed; attempt += 1) {
      if (RETRY_DELAYS[attempt]) await wait(RETRY_DELAYS[attempt]);
      try {
        const response = await fetch(uploadUrl, {
          method: "PATCH",
          headers: { ...patchHeaders, "Upload-Offset": String(offset) },
          body: chunk,
        });

        if (response.ok) {
          const nextOffset = Number(response.headers.get("Upload-Offset"));
          offset = Number.isFinite(nextOffset) ? nextOffset : offset + chunk.size;
          completed = true;
        } else if (response.status >= 500 || response.status === 409) {
          lastError = new Error(`Video upload interrupted (HTTP ${response.status}).`);
          const previousOffset = offset;
          offset = await readUploadOffset(uploadUrl, authHeaders);
          completed = offset > previousOffset || offset >= file.size;
        } else {
          throw new Error(`Video upload failed (HTTP ${response.status}).`);
        }
      } catch (error) {
        if (error instanceof Error && /HTTP 4\d\d/.test(error.message) && !/HTTP 409/.test(error.message)) throw error;
        lastError = error instanceof Error ? error : new Error("Video upload interrupted.");
        if (attempt < RETRY_DELAYS.length - 1) {
          const previousOffset = offset;
          offset = await readUploadOffset(uploadUrl, authHeaders);
          completed = offset > previousOffset || offset >= file.size;
        }
      }
    }

    if (!completed) throw lastError || new Error("Video upload failed after several retries.");
    onProgress(Math.min(100, Math.round((offset / file.size) * 100)));
  }
}
