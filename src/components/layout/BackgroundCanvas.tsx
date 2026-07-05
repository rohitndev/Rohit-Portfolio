/**
 * Global page backdrop — clean warm-white with an extremely subtle blue-grey
 * wash at the top. No 3D scene, no particles. Professional and calm.
 */
export function BackgroundCanvas() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-[#f7f8fb]" />
      <div className="absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(19,102,201,0.06),transparent_70%)]" />
    </div>
  );
}
