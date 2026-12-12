import { CircleAlert } from "lucide-react";

import { Button } from "../../button/button";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "../alert";

export default function AlertWithAction() {
	return (
		<Alert variant="destructive">
			<CircleAlert />
			<AlertTitle>Payment failed for INV-2038</AlertTitle>
			<AlertDescription>The card on file for Northwind Traders was declined.</AlertDescription>
			<AlertAction>
				<Button variant="outline" size="xs">
					Retry
				</Button>
			</AlertAction>
		</Alert>
	);
}
