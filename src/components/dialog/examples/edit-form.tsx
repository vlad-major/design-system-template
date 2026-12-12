import { useState, type SubmitEvent } from "react";

import { Button } from "../../button/button";
import { Input } from "../../input/input";
import { Field, FieldGroup, FieldLabel } from "../../field/field";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../dialog";

export default function DialogEditForm() {
	const [isOpen, setIsOpen] = useState(false);

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		setIsOpen(false);
	};

	return (
		<Dialog open={isOpen} onOpenChange={setIsOpen}>
			<DialogTrigger render={<Button variant="outline" />}>Edit customer</DialogTrigger>
			<DialogContent className="sm:max-w-md">
				<form className="grid gap-6" onSubmit={handleSubmit}>
					<DialogHeader>
						<DialogTitle>Edit customer</DialogTitle>
						<DialogDescription>Changes apply to open invoices and future shipments.</DialogDescription>
					</DialogHeader>
					<FieldGroup>
						<Field>
							<FieldLabel htmlFor="customer-name">Company name</FieldLabel>
							<Input id="customer-name" defaultValue="Acme Logistics" />
						</Field>
						<Field>
							<FieldLabel htmlFor="customer-email">Billing email</FieldLabel>
							<Input id="customer-email" type="email" defaultValue="billing@acme.com" />
						</Field>
					</FieldGroup>
					<DialogFooter>
						<DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
						<Button type="submit">Save changes</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
