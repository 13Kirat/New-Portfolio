import { Component } from "react";

let cached;
// True only if the browser can actually create a WebGL context. Fails when
// hardware acceleration is off, the GPU is blocklisted, or in some sandboxes.
export function isWebGLAvailable() {
  if (cached !== undefined) return cached;
  try {
    const canvas = document.createElement("canvas");
    cached = !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl"))
    );
  } catch {
    cached = false;
  }
  return cached;
}

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.warn("3D scene disabled:", error?.message);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

// Renders children (a three.js scene) only when WebGL works; otherwise, or if
// the scene throws while creating its context, renders `fallback` instead of
// crashing the whole page.
const WebGLGuard = ({ children, fallback = null }) => {
  if (!isWebGLAvailable()) return fallback;
  return <Boundary fallback={fallback}>{children}</Boundary>;
};

export default WebGLGuard;
