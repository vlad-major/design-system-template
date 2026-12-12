import { Plus } from "lucide-react";

import { Button } from "../button";

export default function ButtonSizes() {
	return (
		<>
			<Button size="sm">
				<Plus data-icon="inline-start" />
				New ticket
			</Button>
			<Button>
				<Plus data-icon="inline-start" />
				New ticket
			</Button>
			<Button size="lg">
				<Plus data-icon="inline-start" />
				New ticket
			</Button>
		</>
	);
}
