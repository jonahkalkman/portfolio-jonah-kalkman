import Button from "./Button";
import { EMAIL } from "../lib/contact";

/** "Plan een gesprek", opens an email. The label is `menu.contact`. */
export default function ContactButton({ label }: { label: string }) {
  return (
    <Button href={`mailto:${EMAIL}`} className="whitespace-nowrap">
      {label}
    </Button>
  );
}
