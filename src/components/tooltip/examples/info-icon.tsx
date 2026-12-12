import { InfoIcon } from "lucide-react";

import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip";

export default function TooltipInfoIcon() {
	return (
		<div className="flex items-center gap-1.5 text-sm">
			Payment terms: Net 30
			<Tooltip>
				<TooltipTrigger aria-label="About payment terms" className="text-muted-foreground">
					<InfoIcon className="size-4" />
				</TooltipTrigger>
				<TooltipContent side="right">The customer pays within 30 days of the invoice date.</TooltipContent>
			</Tooltip>
		</div>
	);
}
