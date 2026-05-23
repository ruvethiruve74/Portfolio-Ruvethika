export function LoadingScreen() {
  return (
    <div className="loading-overlay">
      <div className="loading-shell" aria-hidden="true">
        <span className="loading-dot" />
        <span className="loading-dot" />
        <span className="loading-dot" />
      </div>
      <p>Loading portfolio...</p>
    </div>
  )
}
