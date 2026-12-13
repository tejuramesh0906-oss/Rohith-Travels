-- Ensure the hero video bucket, size limit, and public/admin policies exist.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'hero-videos',
  'hero-videos',
  true,
  1073741824,
  ARRAY['video/mp4', 'video/webm']
)
ON CONFLICT (id) DO UPDATE
SET public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public can view homepage videos" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload homepage videos" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update homepage videos" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete homepage videos" ON storage.objects;

CREATE POLICY "Public can view homepage videos" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'hero-videos');
CREATE POLICY "Authenticated users can upload homepage videos" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'hero-videos' AND auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update homepage videos" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'hero-videos' AND auth.uid() IS NOT NULL)
  WITH CHECK (bucket_id = 'hero-videos' AND auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete homepage videos" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'hero-videos' AND auth.uid() IS NOT NULL);

-- Ensure the public homepage can read the hero video settings.
DROP POLICY IF EXISTS "Visitors can read public settings" ON public.settings;
CREATE POLICY "Visitors can read public settings" ON public.settings
  FOR SELECT TO anon, authenticated
  USING (key IN (
    'agency_name', 'tagline', 'whatsapp_number', 'whatsapp_template',
    'contact_email', 'contact_phone', 'address', 'instagram_url',
    'facebook_url', 'youtube_url', 'hero_image', 'hero_video_url',
    'hero_video_file_url', 'hero_video_start_time', 'hero_video_end_time',
    'currency', 'currency_symbol'
  ));
