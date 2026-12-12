import { Field, FieldLabel, FieldLegend, FieldSet } from "../../field/field";
import { RadioGroup, RadioGroupItem } from "../radio-group";

const paymentTerms = [
	{ value: "net-15", label: "Net 15" },
	{ value: "net-30", label: "Net 30" },
	{ value: "net-60", label: "Net 60" },
];

export default function RadioGroupPaymentTerms() {
	return (
		<FieldSet className="max-w-sm">
			<FieldLegend variant="label">Payment terms</FieldLegend>
			<RadioGroup defaultValue="net-30" className="flex flex-wrap gap-4">
				{paymentTerms.map((term) => (
					<Field key={term.value} orientation="horizontal" className="w-auto">
						<RadioGroupItem value={term.value} id={`terms-${term.value}`} />
						<FieldLabel htmlFor={`terms-${term.value}`}>{term.label}</FieldLabel>
					</Field>
				))}
			</RadioGroup>
		</FieldSet>
	);
}
