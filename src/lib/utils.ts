/**
 * @fileoverview cn, the class merger the components and apps join class names with. It knows the system's text
 * styles, radii and shadows from design-system.json: a plain merger reads `text-title` as a color and drops it next
 * to `text-muted-foreground`.
 */
import { createCn } from "cn/config";

import system from "../../design-system.json";

/** The groups design-system.json may leave out. */
const tokens: {
	typography: { styles?: Record<string, unknown> };
	radius?: Record<string, string>;
	elevation?: Record<string, string>;
} = system;

export const cn = createCn({
	extend: {
		theme: {
			text: Object.keys(tokens.typography.styles ?? {}),
			radius: Object.keys(tokens.radius ?? {}),
			shadow: Object.keys(tokens.elevation ?? {}),
		},
	},
});
