// Position/size classes for the three glows. Pass different ones per card
// so neighbouring cards don't look identical.
export type GlowPositions = [string, string, string];

const defaultPositions: GlowPositions = [
  "-right-[10%] -top-[30%] h-[120%] w-[60%]",
  "-bottom-[45%] right-[20%] h-[110%] w-[50%]",
  "-bottom-[30%] -right-[15%] h-[80%] w-[40%]",
];

/** Animated mesh gradient. Place inside a `relative isolate overflow-hidden` parent. */
export default function GradientBackground({
  positions = defaultPositions,
}: {
  positions?: GlowPositions;
}) {
  return (
    <div
      aria-hidden="true"
      className="gradient-bg absolute inset-0 -z-10 overflow-hidden"
    >
      <div className={`gradient-blob gradient-blob-1 ${positions[0]}`} />
      <div className={`gradient-blob gradient-blob-2 ${positions[1]}`} />
      <div className={`gradient-blob gradient-blob-3 ${positions[2]}`} />
    </div>
  );
}
