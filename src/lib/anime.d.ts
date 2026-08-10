export type AnimeTarget = HTMLElement | SVGElement | NodeList | HTMLElement[] | string | object | null | undefined;

export interface AnimeParams {
  targets?: AnimeTarget | AnimeTarget[];
  duration?: number | ((el: any, i: number, total: number) => number);
  delay?: number | ((el: any, i: number, total: number) => number);
  endDelay?: number | ((el: any, i: number, total: number) => number);
  elasticity?: number;
  round?: number | boolean;
  easing?: string | [number, number, number, number] | ((el: any, i: number, total: number) => string);
  direction?: 'normal' | 'reverse' | 'alternate';
  loop?: number | boolean;
  autoplay?: boolean;
  
  // Transforms & Styles & Keyframes
  translateX?: any;
  translateY?: any;
  translateZ?: any;
  rotate?: any;
  rotateX?: any;
  rotateY?: any;
  rotateZ?: any;
  scale?: any;
  scaleX?: any;
  scaleY?: any;
  scaleZ?: any;
  skew?: any;
  skewX?: any;
  skewY?: any;
  opacity?: any;
  color?: any;
  backgroundColor?: any;
  borderColor?: any;
  strokeDashoffset?: any;
  points?: any;
  d?: any;
  value?: any;
  width?: any;
  height?: any;
  top?: any;
  left?: any;
  borderRadius?: any;
  boxShadow?: any;
  filter?: any;

  // Custom numerical properties
  [key: string]: any;

  // Callbacks
  begin?: (anim: AnimeInstance) => void;
  update?: (anim: AnimeInstance) => void;
  render?: (anim: AnimeInstance) => void;
  loopBegin?: (anim: AnimeInstance) => void;
  loopComplete?: (anim: AnimeInstance) => void;
  complete?: (anim: AnimeInstance) => void;
  change?: (anim: AnimeInstance) => void;
  changeBegin?: (anim: AnimeInstance) => void;
  changeComplete?: (anim: AnimeInstance) => void;
}

export interface AnimeInstance {
  play: () => void;
  pause: () => void;
  restart: () => void;
  reverse: () => void;
  seek: (time: number) => void;
  tick: (time: number) => void;
  progress: number;
  duration: number;
  remaining: number;
  reversed: boolean;
  paused: boolean;
  began: boolean;
  completed: boolean;
  animatables: any[];
  animations: any[];
}

export interface AnimeTimelineInstance extends AnimeInstance {
  add: (params: AnimeParams, offset?: number | string) => AnimeTimelineInstance;
}

export interface AnimeStatic {
  (params: AnimeParams): AnimeInstance;
  timeline: (params?: AnimeParams) => AnimeTimelineInstance;
  stagger: (value: number | string | number[] | string[], options?: {
    start?: number;
    from?: 'first' | 'last' | 'center' | number;
    direction?: 'normal' | 'reverse';
    easing?: string;
    grid?: [number, number];
    axis?: 'x' | 'y';
  }) => (el: any, i: number, total: number) => number;
  random: (min: number, max: number) => number;
  remove: (targets: AnimeTarget | AnimeTarget[]) => void;
  get: (target: any, propName: string, unit?: string) => any;
  set: (targets: AnimeTarget | AnimeTarget[], params: AnimeParams) => void;
  path: (path: string | SVGPathElement | null, percent?: number) => (prop: string) => { el: SVGPathElement; prop: string; totalLength: number; get: () => number };
  easings: { [key: string]: any };
  version: string;
  speed: number;
  running: AnimeInstance[];
}

declare const anime: AnimeStatic;
export default anime;
