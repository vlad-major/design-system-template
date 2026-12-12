import { Field, FieldLabel } from "../../field/field";
import { Switch } from "../switch";

export default function SwitchDisabled() {
	return (
		<Field orientation="horizontal" className="w-auto" data-disabled>
			<Switch id="sso-only" disabled />
			<FieldLabel htmlFor="sso-only">Require single sign-on</FieldLabel>
		</Field>
	);
}
