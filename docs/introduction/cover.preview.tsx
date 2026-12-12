/**
 * @fileoverview The cover on the showcase's Overview: a slice of a typical screen built from the system's components.
 */
import { Plus } from "lucide-react";

import { Badge } from "../../src/components/badge/badge";
import { Button } from "../../src/components/button/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../src/components/card/card";
import { Field, FieldLabel } from "../../src/components/field/field";
import { Input } from "../../src/components/input/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../src/components/table/table";

const SHIPMENTS = [
	{ id: "NW-2041", customer: "Harbor Foods", status: "In transit", variant: "secondary", amount: "$4,820.00" },
	{ id: "NW-2040", customer: "Alder & Co.", status: "Delivered", variant: "default", amount: "$1,150.00" },
	{ id: "NW-2038", customer: "Kestrel Labs", status: "Delayed", variant: "destructive", amount: "$12,400.00" },
] as const;

export default function Cover() {
	return (
		<div className="grid gap-4 bg-muted/40 p-6 md:grid-cols-5">
			<Card className="md:col-span-3">
				<CardHeader>
					<CardTitle>Shipments</CardTitle>
					<CardDescription>This week, by most recent.</CardDescription>
					<CardAction>
						<Button size="sm">
							<Plus data-icon="inline-start" />
							New shipment
						</Button>
					</CardAction>
				</CardHeader>
				<CardContent>
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>ID</TableHead>
								<TableHead>Customer</TableHead>
								<TableHead>Status</TableHead>
								<TableHead className="text-right">Amount</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{SHIPMENTS.map((shipment) => (
								<TableRow key={shipment.id}>
									<TableCell className="font-mono">{shipment.id}</TableCell>
									<TableCell>{shipment.customer}</TableCell>
									<TableCell>
										<Badge variant={shipment.variant}>{shipment.status}</Badge>
									</TableCell>
									<TableCell className="text-right font-mono tabular-nums">{shipment.amount}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</CardContent>
			</Card>
			<Card className="md:col-span-2">
				<CardHeader>
					<CardTitle>Track a shipment</CardTitle>
					<CardDescription>Enter the ID from the carrier's label.</CardDescription>
				</CardHeader>
				<CardContent>
					<Field>
						<FieldLabel htmlFor="cover-shipment-id">Shipment ID</FieldLabel>
						<Input id="cover-shipment-id" placeholder="NW-0000" />
					</Field>
				</CardContent>
				<CardFooter className="flex justify-end gap-2">
					<Button variant="ghost">Cancel</Button>
					<Button>Track</Button>
				</CardFooter>
			</Card>
		</div>
	);
}
