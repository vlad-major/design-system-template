import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "../../field/field";
import { Checkbox } from "../checkbox";

export default function CheckboxOptions() {
	return (
		<FieldGroup className="max-w-sm">
			<Field orientation="horizontal">
				<Checkbox id="notify-delayed" defaultChecked />
				<FieldLabel htmlFor="notify-delayed">Notify me when a shipment is delayed</FieldLabel>
			</Field>
			<Field orientation="horizontal">
				<Checkbox id="attach-pdf" />
				<FieldContent>
					<FieldLabel htmlFor="attach-pdf">Attach PDF copy</FieldLabel>
					<FieldDescription>Customers receive the invoice as a PDF along with the payment link.</FieldDescription>
				</FieldContent>
			</Field>
		</FieldGroup>
	);
}
