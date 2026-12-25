import type { ReactNode } from "react";

/** Small label with its value below it. Place inside a `<dl>`. */
export default function Spec({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-foreground/60">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
