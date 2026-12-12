---
group: Inputs
---

Field lays out one form control with its label, help text and error. `FieldSet` and `FieldGroup` stack fields into a form.

```tsx
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input } from "@major/design-system";
```

## When to use

- Around every Input, Textarea, Select, Checkbox, RadioGroup and Switch in a form, so labels, hints and errors line up the same way everywhere.
- `FieldGroup` stacks the fields of one form with even spacing.
- `FieldSet` with a `FieldLegend` names a group of related fields, such as a billing address or a set of radio options.

## A form

A customer form: fields stacked in a `FieldGroup`, a hint under one field and an error under another.

<Example src="customer-form" layout="column" />

## Horizontal

`orientation="horizontal"` puts the control next to its label, for checkboxes, switches and short settings. `FieldContent` keeps a label and its description together.

<Example src="notification-settings" layout="column" />

## Parts

- `Field`: one control and its texts. `orientation` is `vertical` (default), `horizontal`, or `responsive` (horizontal once its `FieldGroup` is wide enough).
- `FieldLabel`: the control's label, linked with `htmlFor`. `FieldTitle` is the same text without a `<label>`.
- `FieldDescription`: help text under the control.
- `FieldError`: the error message. Pass `children`, or `errors` from a form library. It renders nothing when both are empty.
- `FieldSet` and `FieldLegend`: a named group of fields.
- `FieldGroup`: stacks fields or field sets. `FieldSeparator` divides it, with optional text.

## Do and don't

- Do set `data-invalid` on the `Field` and `aria-invalid` on the control when validation fails. The label and error turn red together.
- Do set `data-disabled` on the `Field` when its control is disabled, so the label dims too.
- Do keep help text to one sentence. Put longer guidance above the form.
- Don't put two controls in one `Field`. Use a `FieldGroup` or `FieldSet`.
