'use client';

import { Component } from 'react';

/** Peony failures must not take down timer controls or hydration. */
export default class PeonyErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onFallback?.(true);
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}
