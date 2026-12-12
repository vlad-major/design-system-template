import { Checkbox } from "../../checkbox/checkbox";
import { Switch } from "../../switch/switch";
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from "../field";

export default function FieldNotificationSettings() {
	return (
		<FieldGroup className="max-w-md">
			<Field orientation="horizontal">
				<FieldContent>
					<FieldLabel htmlFor="notify-overdue">Overdue invoices</FieldLabel>
					<FieldDescription>Email me when a customer misses a due date.</FieldDescription>
				</FieldContent>
				<Switch id="notify-overdue" defaultChecked />
			</Field>
			<FieldSeparator />
			<Field orientation="horizontal">
				<Checkbox id="notify-delayed-shipments" defaultChecked />
				<FieldLabel htmlFor="notify-delayed-shipments">Delayed shipments</FieldLabel>
			</Field>
			<Field orientation="horizontal" data-disabled>
				<Checkbox id="notify-weekly-digest" disabled />
				<FieldLabel htmlFor="notify-weekly-digest">Weekly digest (coming soon)</FieldLabel>
			</Field>
		</FieldGroup>
	);
}
