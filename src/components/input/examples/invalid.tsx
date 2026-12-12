import { Field, FieldError, FieldLabel } from "../../field/field";
import { Input } from "../input";

export default function InputInvalid() {
	return (
		<Field className="max-w-sm" data-invalid>
			<FieldLabel htmlFor="billing-email">Billing email</FieldLabel>
			<Input id="billing-email" type="email" defaultValue="billing@acme" aria-invalid aria-describedby="billing-email-error" />
			<FieldError id="billing-email-error">Enter a full email address, like billing@acme.com.</FieldError>
		</Field>
	);
}
