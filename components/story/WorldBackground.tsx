export default function WorldBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="world-depth-layer world-depth-far">
        <div className="story-aurora story-aurora-one" />
        <div className="story-aurora story-aurora-two" />
        <div className="story-stars" />
      </div>
      <div className="world-depth-layer world-depth-mid">
        <div className="story-horizon-grid" />
      </div>
      <div className="story-vignette" />
    </div>
  );
}
