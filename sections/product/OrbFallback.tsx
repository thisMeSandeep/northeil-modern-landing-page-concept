import { LogoIcon } from "@/components/LogoIcon";

// Also the SSR/no-WebGL output, so it must hold the same footprint as the canvas
export function OrbFallback() {
  return (
    <div className="flex size-full flex-col items-center justify-center" aria-hidden>
      <div
        className="relative aspect-square w-[46%] max-w-52 rounded-full shadow-[0_24px_60px_-24px_rgba(90,78,44,0.5)]"
        style={{
          background:
            "radial-gradient(circle at 32% 26%, #FFFDF5 0%, #F7F0D8 36%, #EADDB6 70%, #D8C894 100%)",
        }}
      >
        <LogoIcon className="absolute top-1/2 left-1/2 w-[44%] -translate-x-1/2 -translate-y-1/2 text-ink" />
      </div>
    </div>
  );
}
