export const cyberFieldVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const cyberFieldFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform float uIntensity;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);

    // Focal anchor weighted toward the right portrait stage on desktop
    vec2 focal = vec2(0.72, 0.50) + (uMouse - 0.5) * 0.14;
    float dist = length((uv - focal) * aspect);

    // Subtle organic wave interference
    float wave = sin(dist * 18.0 - uTime * 1.4) * 0.5 + 0.5;
    float n = noise(uv * 5.5 + vec2(uTime * 0.12, -uTime * 0.08));

    // RGB chromatic separation bands
    float rGlow = smoothstep(0.68, 0.06, dist + 0.02 * sin(uTime + uv.y * 10.0));
    float gGlow = smoothstep(0.64, 0.08, dist);
    float bGlow = smoothstep(0.72, 0.04, dist - 0.02 * cos(uTime * 0.9 + uv.x * 8.0));

    vec3 bg = vec3(0.027, 0.035, 0.051); // #07090D
    vec3 cyan = vec3(0.212, 0.863, 0.906); // #36DCE7
    vec3 violet = vec3(0.545, 0.447, 1.0); // #8B72FF
    vec3 magenta = vec3(0.941, 0.302, 0.659); // #F04DA8

    vec3 energy =
      cyan * (gGlow * 0.24 + wave * gGlow * 0.08) +
      violet * (bGlow * 0.22 * n) +
      magenta * (rGlow * 0.09 * smoothstep(0.4, 0.9, n));

    // Fine digital scanlines
    float scanline = sin(uv.y * uResolution.y * 0.65) * 0.5 + 0.5;
    energy *= mix(0.92, 1.06, scanline);

    vec3 finalColor = bg + energy * uIntensity;
    gl_FragColor = vec4(finalColor, 0.92);
  }
`;
