import { playRasterReveal } from "./rasterReveal";

/** An animation in progress. `finished` never rejects, also not after `cancel`. */
type Playback = { finished: Promise<unknown>; cancel: () => void };

const settled = (animation: Animation) => animation.finished.catch(() => {});

/** Builds the loaded photo up from coarse blocks, or fades it in without WebGL. */
export function buildUpPhoto(
  img: HTMLImageElement,
  canvas: HTMLCanvasElement,
): Playback {
  const reveal = playRasterReveal(canvas, img, 900);

  if (!reveal) {
    const fadeIn = img.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 600,
      fill: "forwards",
    });
    return { finished: settled(fadeIn), cancel: () => fadeIn.cancel() };
  }

  let fadeOut: Animation | undefined;
  // Swap the finished canvas for the identical real image.
  const finished = reveal.finished.then(() => {
    img.style.opacity = "1";
    fadeOut = canvas.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 150,
      fill: "forwards",
    });
  });
  const cancel = () => {
    reveal.cancel();
    fadeOut?.cancel();
  };

  return { finished, cancel };
}

/**
 * Flies `box` to the place and size of `target`, while `background` fades out.
 *
 * The box is put in its final place right away and animated from where it was.
 * It then ends without a transform, so exactly like the photo that takes over.
 */
export function flyIntoPlace(
  box: HTMLElement,
  background: HTMLElement,
  target: Element,
): Playback {
  const from = box.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  box.style.position = "fixed";
  box.style.transformOrigin = "0 0";

  // Every frame, because the target can still move, such as when the window is
  // resized during the flight. Stops by itself once the box is removed.
  let frame = 0;
  const followTarget = () => {
    if (!box.isConnected) return;
    const { left, top, width } = target.getBoundingClientRect();
    box.style.left = `${left}px`;
    box.style.top = `${top}px`;
    box.style.width = `${width}px`;
    frame = requestAnimationFrame(followTarget);
  };
  followTarget();

  const move = box.animate(
    [
      {
        transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`,
      },
      { transform: "none" },
    ],
    { duration: 1100, easing: "cubic-bezier(0.76, 0, 0.24, 1)" },
  );
  const fade = background.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 700,
    delay: 350,
    easing: "ease",
    fill: "forwards",
  });
  const cancel = () => {
    cancelAnimationFrame(frame);
    move.cancel();
    fade.cancel();
  };

  return { finished: settled(move), cancel };
}
