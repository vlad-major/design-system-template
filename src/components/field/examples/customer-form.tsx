import { Input } from "../../input/input";
import { Textarea } from "../../textarea/textarea";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "../field";

export default function FieldCustomerForm() {
	return (
		<FieldSet className="max-w-md">
			<FieldLegend>New customer</FieldLegend>
			<FieldDescription>Used on invoices and shipping labels.</FieldDescription>
			<FieldGroup>
				<Field>
					<FieldLabel htmlFor="customer-company">Company name</FieldLabel>
					<Input id="customer-company" placeholder="Northwind Traders" />
				</Field>
				<Field data-invalid>
					<FieldLabel htmlFor="customer-billing-email">Billing email</FieldLabel>
					<Input id="customer-billing-email" type="email" defaultValue="ap@northwind" aria-invalid aria-describedby="customer-billing-email-error" />
					<FieldError id="customer-billing-email-error">Enter a full email address, like ap@northwind.com.</FieldError>
				</Field>
				<Field>
					<FieldLabel htmlFor="customer-dock-notes">Delivery notes</FieldLabel>
					<Textarea id="customer-dock-notes" placeholder="Dock hours, gate codes, contact on site" />
					<FieldDescription>Printed on every shipping label for this customer.</FieldDescription>
				</Field>
			</FieldGroup>
		</FieldSet>
	);
}
