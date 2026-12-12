---
description: Form layout, optional fields, validation, the submit button and what happens after a save.
---

# Forms

- One column. Labels above fields. Each control sits in a `Field` with its `FieldLabel`; a `FieldGroup` stacks them.
- Mark optional fields "(optional)" instead of marking required ones.
- Validate on blur and on submit, not while people type. Show the message in a `FieldError` under the field, set `data-invalid` on the `Field` and `aria-invalid` on the input.
- The submit button says what happens: "Save customer", "Send invoice". It sits at the end of the form, with Cancel to its left as a `ghost` or `outline` button.
- Disable the submit button only while the form is submitting, and show it's working.
- After a save, show a `toast` and keep people where they were.
