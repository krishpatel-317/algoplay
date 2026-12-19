export function AppBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-cream pointer-events-none"
    >
      {/* Fixed blurred glow orbs behind glass surfaces */}
      <div
        className="app-orb app-orb-cobalt w-[540px] h-[540px] -top-32 -left-24"
      />
      <div
        className="app-orb app-orb-mint w-[480px] h-[480px] top-[28%] -right-28"
      />
      <div
        className="app-orb app-orb-rose w-[460px] h-[460px] -bottom-36 left-[24%]"
      />

      {/* Faint neutral 24px grid overlay */}
      <div className="absolute inset-0 app-bg-grid" />
    </div>
  )
}
