import { LoaderCircle } from "lucide-react";

import { Button } from "../button";

export default function ButtonStates() {
	return (
		<>
			<Button disabled>
				<LoaderCircle data-icon="inline-start" className="animate-spin" />
				Sending invoice
			</Button>
			<Button variant="outline" disabled>
				Archive
			</Button>
		</>
	);
}
