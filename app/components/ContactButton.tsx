import Button from "./Button";
import { EMAIL } from "../lib/contact";

/** "Plan een gesprek", opens an email. */
export default function ContactButton() {
  return (
    <Button href={`mailto:${EMAIL}`} className="whitespace-nowrap">
      Plan een gesprek
    </Button>
  );
}
