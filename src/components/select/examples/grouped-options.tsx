import { Field, FieldLabel } from "../../field/field";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "../select";

const teams = [
	{
		label: "Billing team",
		agents: [
			{ value: "maria", label: "Maria Chen" },
			{ value: "omar", label: "Omar Haddad" },
		],
	},
	{
		label: "Logistics team",
		agents: [{ value: "jonas", label: "Jonas Weber" }],
	},
];

const agents = teams.flatMap((team) => team.agents);

export default function SelectGroupedOptions() {
	return (
		<Field className="max-w-sm">
			<FieldLabel htmlFor="ticket-assignee">Assign ticket to</FieldLabel>
			<Select items={agents}>
				<SelectTrigger id="ticket-assignee" className="w-full">
					<SelectValue placeholder="Choose an agent" />
				</SelectTrigger>
				<SelectContent>
					{teams.map((team, index) => (
						<SelectGroup key={team.label}>
							{index > 0 && <SelectSeparator />}
							<SelectLabel>{team.label}</SelectLabel>
							{team.agents.map((agent) => (
								<SelectItem key={agent.value} value={agent.value}>
									{agent.label}
								</SelectItem>
							))}
						</SelectGroup>
					))}
				</SelectContent>
			</Select>
		</Field>
	);
}
