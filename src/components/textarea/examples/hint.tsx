import { Field, FieldDescription, FieldLabel } from "../../field/field";
import { Textarea } from "../textarea";

export default function TextareaHint() {
	return (
		<Field className="max-w-sm">
			<FieldLabel htmlFor="ticket-reply">Reply to customer</FieldLabel>
			<Textarea id="ticket-reply" placeholder="Describe the fix and any next steps for the customer." />
			<FieldDescription>Sent by email and added to the ticket history.</FieldDescription>
		</Field>
	);
}
