import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "../chart";

const shipmentsByMonth = [
	{ month: "Jul", delivered: 186, delayed: 12 },
	{ month: "Aug", delivered: 205, delayed: 18 },
	{ month: "Sep", delivered: 237, delayed: 9 },
	{ month: "Oct", delivered: 173, delayed: 21 },
	{ month: "Nov", delivered: 209, delayed: 14 },
	{ month: "Dec", delivered: 214, delayed: 7 },
];

const chartConfig = {
	delivered: { label: "Delivered", color: "var(--chart-2)" },
	delayed: { label: "Delayed", color: "var(--chart-5)" },
} satisfies ChartConfig;

export default function ChartShipmentsByMonth() {
	return (
		<ChartContainer config={chartConfig} className="h-64 w-full max-w-2xl">
			<BarChart accessibilityLayer data={shipmentsByMonth}>
				<CartesianGrid vertical={false} />
				<XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={10} />
				<ChartTooltip content={<ChartTooltipContent />} />
				<ChartLegend content={<ChartLegendContent />} />
				<Bar dataKey="delivered" fill="var(--color-delivered)" radius={4} />
				<Bar dataKey="delayed" fill="var(--color-delayed)" radius={4} />
			</BarChart>
		</ChartContainer>
	);
}
