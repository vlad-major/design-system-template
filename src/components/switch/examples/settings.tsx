import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "../../field/field";
import { Switch } from "../switch";

export default function SwitchSettings() {
	return (
		<FieldGroup className="max-w-md">
			<Field orientation="horizontal">
				<FieldContent>
					<FieldLabel htmlFor="auto-reminders">Automatic payment reminders</FieldLabel>
					<FieldDescription>Email customers 3 days before an invoice is due.</FieldDescription>
				</FieldContent>
				<Switch id="auto-reminders" defaultChecked />
			</Field>
			<Field orientation="horizontal">
				<FieldContent>
					<FieldLabel htmlFor="weekend-delivery">Weekend delivery</FieldLabel>
					<FieldDescription>Allow carriers to deliver on Saturdays.</FieldDescription>
				</FieldContent>
				<Switch id="weekend-delivery" />
			</Field>
		</FieldGroup>
	);
}
