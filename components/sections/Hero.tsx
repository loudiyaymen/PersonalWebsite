import DotGrid from "@/components/ui/DotGrid";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center px-10 pt-30 pb-20 max-w-section mx-auto max-sm:px-5 max-sm:pt-25 max-sm:pb-15"
    >
      <DotGrid />

      <div className="relative z-[2]">
        {/* Name */}
        <h1 className="font-display font-black text-hero text-primary m-0" style={{ fontVariationSettings: '"opsz" 72' }}>
          Aymen
          <br />
          Loudiy.
        </h1>

        {/* Role descriptor */}
        <p className="font-mono text-13 uppercase tracking-mono-xl text-muted mt-14 m-0">
          Software&nbsp;Engineer&nbsp;&nbsp;/&nbsp;&nbsp;Systems&nbsp;·&nbsp;Distributed&nbsp;·&nbsp;Tooling
        </p>
      </div>

      {/* Scroll indicator — static, no animation */}
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-px h-10 bg-border overflow-hidden"
      >
        <span className="absolute left-0 top-0 w-px h-3 bg-primary" />
      </div>
    </section>
  );
}
