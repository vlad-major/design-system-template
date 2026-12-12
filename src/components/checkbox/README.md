---
group: Inputs
---

Checkbox turns an option on or off as part of a form that the user submits.

```tsx
import { Checkbox } from "@major/design-system";
```

## When to use

- For an option that takes effect when the form is saved: "Attach PDF copy".
- For picking several items from a list, such as rows in a table.
- For a confirmation the user must give before submitting.
- Use Switch for a setting that applies as soon as it is toggled.
- Use RadioGroup when exactly one option must be chosen.

## Options

Each checkbox sits in a horizontal `Field` with its `FieldLabel`. Help text goes in `FieldDescription`, inside `FieldContent` with the label.

<Example src="options" layout="column" />

## States

Invalid and disabled checkboxes. Mark the `Field` too (`data-invalid`, `data-disabled`) so the label follows the control.

<Example src="states" layout="column" />

## Do and don't

- Do put the checkbox before its `FieldLabel` and connect them with `htmlFor` and `id`.
- Do word the label so that checking it means "yes": "Notify me when a shipment is delayed".
- Do add `aria-invalid` to the checkbox and `data-invalid` to its `Field` when a required box is left unchecked.
- Don't use a single checkbox to choose between two unrelated options. Use RadioGroup.
