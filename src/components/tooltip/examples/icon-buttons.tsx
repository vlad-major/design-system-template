import { CopyIcon, PrinterIcon, RefreshCwIcon } from "lucide-react";

import { Button } from "../../button/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip";

const actions = [
	{ label: "Copy tracking number", icon: CopyIcon },
	{ label: "Print shipping label", icon: PrinterIcon },
	{ label: "Refresh carrier status", icon: RefreshCwIcon },
];

export default function TooltipIconButtons() {
	return (
		<>
			{actions.map(({ label, icon: Icon }) => (
				<Tooltip key={label}>
					<TooltipTrigger render={<Button variant="ghost" size="icon" aria-label={label} />}>
						<Icon />
					</TooltipTrigger>
					<TooltipContent>{label}</TooltipContent>
				</Tooltip>
			))}
		</>
	);
}
