import Button from "./Button";
import { EMAIL } from "../lib/contact";

/** "Plan een gesprek", opens an email. */
export default function ContactButton({ inverse }: { inverse?: boolean }) {
  return (
    <Button
      href={`mailto:${EMAIL}`}
      inverse={inverse}
      className="whitespace-nowrap"
    >
      Plan een gesprek
    </Button>
  );
}
