import { Button } from "../../button/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../dialog";

export default function DialogConfirm() {
	return (
		<Dialog>
			<DialogTrigger render={<Button variant="destructive" />}>Cancel shipment</DialogTrigger>
			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle>Cancel shipment SHP-20418?</DialogTitle>
					<DialogDescription>The carrier pickup is released and the customer gets a cancellation email. This can't be undone.</DialogDescription>
				</DialogHeader>
				<DialogFooter>
					<DialogClose render={<Button variant="outline" />}>Keep shipment</DialogClose>
					<DialogClose render={<Button variant="destructive" />}>Cancel shipment</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
