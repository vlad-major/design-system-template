import { CalendarClockIcon } from "lucide-react";

import { Button } from "../../button/button";
import { Input } from "../../input/input";
import { Field, FieldLabel } from "../../field/field";
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "../popover";

export default function PopoverPickupWindow() {
	return (
		<Popover>
			<PopoverTrigger render={<Button variant="outline" />}>
				<CalendarClockIcon data-icon="inline-start" /> Pickup window
			</PopoverTrigger>
			<PopoverContent align="start">
				<PopoverHeader>
					<PopoverTitle>Pickup window</PopoverTitle>
					<PopoverDescription>The carrier arrives at the dock between these times.</PopoverDescription>
				</PopoverHeader>
				<div className="grid grid-cols-2 gap-3">
					<Field>
						<FieldLabel htmlFor="pickup-from">From</FieldLabel>
						<Input id="pickup-from" type="time" defaultValue="09:00" />
					</Field>
					<Field>
						<FieldLabel htmlFor="pickup-to">To</FieldLabel>
						<Input id="pickup-to" type="time" defaultValue="12:00" />
					</Field>
				</div>
				<Button size="sm" className="self-end">
					Save window
				</Button>
			</PopoverContent>
		</Popover>
	);
}
