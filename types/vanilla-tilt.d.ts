// Minimal ambient declaration so TS is happy with vanilla-tilt's default import.
declare module "vanilla-tilt" {
  interface VanillaTiltOptions {
    max?: number;
    speed?: number;
    scale?: number;
    perspective?: number;
    glare?: boolean;
    "max-glare"?: number;
    gyroscope?: boolean;
    [key: string]: unknown;
  }
  const VanillaTilt: {
    init: (el: Element | Element[], options?: VanillaTiltOptions) => void;
  };
  export default VanillaTilt;
}
