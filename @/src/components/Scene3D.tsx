export function Scene3D() {
  return (
    <div className="stage" aria-hidden="true">
      <div className="noise-layer" />
      <div className="depth-lines" />
      <div className="glow glow-purple" />
      <div className="glow glow-coral" />
      <div className="glow glow-mint" />
    </div>
  )
}
