import { Field, FieldError, FieldLabel } from "../../field/field";
import { Textarea } from "../textarea";

export default function TextareaInvalid() {
	return (
		<Field className="max-w-sm" data-invalid>
			<FieldLabel htmlFor="refund-reason">Refund reason</FieldLabel>
			<Textarea id="refund-reason" aria-invalid aria-describedby="refund-reason-error" />
			<FieldError id="refund-reason-error">Add a reason before issuing the refund.</FieldError>
		</Field>
	);
}
