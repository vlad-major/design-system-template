import { Field, FieldLabel } from "../../field/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select";

const statuses = [
	{ value: "pending", label: "Pending pickup" },
	{ value: "in-transit", label: "In transit" },
	{ value: "delivered", label: "Delivered" },
	{ value: "returned", label: "Returned", disabled: true },
];

export default function SelectStatus() {
	return (
		<Field className="max-w-sm">
			<FieldLabel htmlFor="shipment-status">Shipment status</FieldLabel>
			<Select items={statuses} defaultValue="in-transit">
				<SelectTrigger id="shipment-status" className="w-full">
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					{statuses.map((status) => (
						<SelectItem key={status.value} value={status.value} disabled={status.disabled}>
							{status.label}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</Field>
	);
}
