import { Field, FieldGroup, FieldLabel } from "../../field/field";
import { Checkbox } from "../checkbox";

export default function CheckboxStates() {
	return (
		<FieldGroup className="max-w-sm">
			<Field orientation="horizontal" data-invalid>
				<Checkbox id="confirm-refund" aria-invalid />
				<FieldLabel htmlFor="confirm-refund">I confirm the refund amount is correct</FieldLabel>
			</Field>
			<Field orientation="horizontal" data-disabled>
				<Checkbox id="sync-crm" defaultChecked disabled />
				<FieldLabel htmlFor="sync-crm">Sync customer to CRM</FieldLabel>
			</Field>
		</FieldGroup>
	);
}
