import { Component } from 'react'

// A class because React has no hook for catching render errors. The usual cause is a page file
// that no longer exists after a new deploy, which a reload fixes.
export default class PageErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="container-page section text-center">
        <h1 className="section-title">This page could not be loaded</h1>
        <p className="text-muted mt-3">Please reload to try again.</p>
        <button type="button" onClick={() => window.location.reload()} className="btn btn-dark mt-6">Reload page</button>
      </div>
    )
  }
}
