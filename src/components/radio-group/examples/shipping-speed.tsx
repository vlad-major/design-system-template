import { Field, FieldContent, FieldDescription, FieldLabel, FieldLegend, FieldSet } from "../../field/field";
import { RadioGroup, RadioGroupItem } from "../radio-group";

export default function RadioGroupShippingSpeed() {
	return (
		<FieldSet className="max-w-sm">
			<FieldLegend variant="label">Shipping speed</FieldLegend>
			<RadioGroup defaultValue="standard">
				<Field orientation="horizontal">
					<RadioGroupItem value="standard" id="speed-standard" />
					<FieldContent>
						<FieldLabel htmlFor="speed-standard">Standard</FieldLabel>
						<FieldDescription>3–5 business days. No extra charge.</FieldDescription>
					</FieldContent>
				</Field>
				<Field orientation="horizontal">
					<RadioGroupItem value="express" id="speed-express" />
					<FieldContent>
						<FieldLabel htmlFor="speed-express">Express</FieldLabel>
						<FieldDescription>Next business day. $24 per shipment.</FieldDescription>
					</FieldContent>
				</Field>
				<Field orientation="horizontal" data-disabled>
					<RadioGroupItem value="freight" id="speed-freight" disabled />
					<FieldLabel htmlFor="speed-freight">Freight (pallets only)</FieldLabel>
				</Field>
			</RadioGroup>
		</FieldSet>
	);
}
