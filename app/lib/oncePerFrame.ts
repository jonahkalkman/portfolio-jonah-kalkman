/** Limits a scroll or resize handler to one run per animation frame. */
export function oncePerFrame(callback: () => void) {
  let frame = 0;

  const request = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      callback();
    });
  };
  const cancel = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  return { request, cancel };
}
