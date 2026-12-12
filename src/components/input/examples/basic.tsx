import { Field, FieldLabel } from "../../field/field";
import { Input } from "../input";

export default function InputBasic() {
	return (
		<Field className="max-w-sm">
			<FieldLabel htmlFor="customer-name">Customer name</FieldLabel>
			<Input id="customer-name" placeholder="Acme Logistics" />
		</Field>
	);
}
