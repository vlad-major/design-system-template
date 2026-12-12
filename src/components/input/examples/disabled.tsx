import { Field, FieldDescription, FieldLabel } from "../../field/field";
import { Input } from "../input";

export default function InputDisabled() {
	return (
		<Field className="max-w-sm" data-disabled>
			<FieldLabel htmlFor="invoice-number">Invoice number</FieldLabel>
			<Input id="invoice-number" defaultValue="INV-2024-0187" disabled />
			<FieldDescription>Assigned when the invoice is created.</FieldDescription>
		</Field>
	);
}
