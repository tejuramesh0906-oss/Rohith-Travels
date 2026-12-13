import Image from "next/image";

export function PageLoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-white/95 backdrop-blur-sm"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <Image
        src="/logo.webp"
        alt="Rohith Holidays logo"
        width={88}
        height={88}
        priority
        unoptimized
        className="h-[88px] w-[88px] animate-spin rounded-full object-cover"
      />
      <span className="text-sm font-medium tracking-wide text-neutral-600">Loading...</span>
    </div>
  );
}
