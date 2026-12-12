import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "../chart";

const revenueByWeek = [
	{ week: "Oct 6", revenue: 48200 },
	{ week: "Oct 13", revenue: 52900 },
	{ week: "Oct 20", revenue: 47100 },
	{ week: "Oct 27", revenue: 61300 },
	{ week: "Nov 3", revenue: 58800 },
	{ week: "Nov 10", revenue: 66400 },
	{ week: "Nov 17", revenue: 71900 },
	{ week: "Nov 24", revenue: 69200 },
];

const chartConfig = {
	revenue: { label: "Invoiced", color: "var(--chart-4)" },
} satisfies ChartConfig;

const formatThousands = (value: number) => `$${value / 1000}k`;

export default function ChartInvoicedRevenue() {
	return (
		<ChartContainer config={chartConfig} className="h-64 w-full max-w-2xl">
			<AreaChart accessibilityLayer data={revenueByWeek} margin={{ left: 4, right: 12 }}>
				<CartesianGrid vertical={false} />
				<XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={10} />
				<YAxis tickLine={false} axisLine={false} width={48} tickFormatter={formatThousands} />
				<ChartTooltip content={<ChartTooltipContent indicator="line" />} />
				<Area dataKey="revenue" type="monotone" fill="var(--color-revenue)" fillOpacity={0.2} stroke="var(--color-revenue)" strokeWidth={2} />
			</AreaChart>
		</ChartContainer>
	);
}
