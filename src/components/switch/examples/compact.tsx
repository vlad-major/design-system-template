import { Field, FieldLabel } from "../../field/field";
import { Switch } from "../switch";

export default function SwitchCompact() {
	return (
		<Field orientation="horizontal" className="w-auto">
			<Switch id="compact-rows" size="sm" defaultChecked />
			<FieldLabel htmlFor="compact-rows">Compact table rows</FieldLabel>
		</Field>
	);
}
