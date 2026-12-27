// Glows are pre-blurred radial gradients drifted by CSS keyframes on transform, so the compositor moves
// them without repainting; animating filtered blobs from JS re-rasterised a 120px blur on every frame.
export default function Background() {
  return (
    <div aria-hidden="true" className="bg-layer pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="glow -left-[25rem] -top-[25rem] size-[66rem] [--a:0.25] [--c:124_58_237] [--dur:22s] [--dx:80px] [--dy:60px]" />
      <div className="glow -right-[25rem] top-[calc(33.333%-15rem)] size-[62rem] [--a:0.15] [--c:6_182_212] [--dur:26s] [--dx:-70px] [--dy:50px]" />
      <div className="glow bottom-[-27rem] left-[calc(25%-15rem)] size-[60rem] [--a:0.1] [--c:16_185_129] [--dur:30s] [--dx:50px] [--dy:-40px]" />
      <div className="grain absolute inset-0" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(7,8,13,0.6))]" />
    </div>
  )
}
