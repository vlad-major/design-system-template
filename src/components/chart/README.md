---
group: Data display
---

A chart for numbers over time or across categories, such as shipments per month or invoiced revenue. It wraps [Recharts](https://recharts.org) and colors each series from the theme.

```tsx
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@major/design-system";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
```

## When to use

- Show a trend over time: shipments per month, revenue per week.
- Compare a few categories side by side: tickets per channel.
- Use a Table when people need the exact values or act on rows.
- Use a metric Card for one number with no history.

## Bar chart

Two series per month, with a tooltip and a legend.

<Example src="shipments-by-month" layout="full" />

## Area chart

One series over time. The fill uses the series color at low opacity.

<Example src="invoiced-revenue" layout="full" />

## Colors and config

A `ChartConfig` names each series and gives it a color. `ChartContainer` turns every key into a `--color-<key>` variable, so marks use `fill="var(--color-delivered)"` and the tooltip and legend pick up the same label and color.

```tsx
const chartConfig = {
	delivered: { label: "Delivered", color: "var(--chart-2)" },
	delayed: { label: "Delayed", color: "var(--chart-5)" },
} satisfies ChartConfig;
```

Use the theme's `--chart-1` to `--chart-5`. They switch with light and dark mode.

## Do and don't

- Do give `ChartContainer` a height (`className="h-64 w-full"`). By default it keeps a 16:9 ratio.
- Do label the axis that carries the time or category, and keep tick labels short ("Jan", not "January 2026").
- Do add `ChartTooltip` with `ChartTooltipContent` so people can read exact values.
- Don't plot more than three or four series in one chart.
- Don't use a chart for a single number. Use a metric Card.
