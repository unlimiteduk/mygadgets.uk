import { useEffect, useState } from "react";

type Go = (index: number) => void;

let goImpl: Go = () => {};
let index = 0;
const listeners = new Set<(n: number) => void>();

export function bindSwipeGo(fn: Go) {
  goImpl = fn;
  return () => {
    if (goImpl === fn) goImpl = () => {};
  };
}

export function goToSlide(n: number) {
  goImpl(n);
}

export function publishSlide(n: number) {
  index = n;
  listeners.forEach((listener) => listener(n));
}

export function subscribeSlide(fn: (n: number) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function useSlideIndex() {
  const [n, setN] = useState(index);
  useEffect(() => subscribeSlide(setN), []);
  return n;
}
