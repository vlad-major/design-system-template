import { Field, FieldLabel } from "../../field/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select";

const pageSizes = ["25", "50", "100"];

export default function SelectSmallSize() {
	return (
		<Field orientation="horizontal" className="w-auto">
			<FieldLabel htmlFor="rows-per-page">Rows per page</FieldLabel>
			<Select defaultValue="25">
				<SelectTrigger id="rows-per-page" size="sm">
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					{pageSizes.map((size) => (
						<SelectItem key={size} value={size}>
							{size}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</Field>
	);
}
