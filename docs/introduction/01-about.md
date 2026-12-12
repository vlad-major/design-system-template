---
description: What the system is for and how apps import it.
---

# About this system

Major's built-in system is for internal tools: tables of records, forms that edit them, dashboards that summarize them. It stays neutral so that the data, the status colors and the primary action are what people see first.

Every app on it imports its UI from `@major/design-system`:

```tsx
import { Button, Card, Input } from "@major/design-system";
```

The components are shadcn's Base UI versions. To render one as another element, such as a button that is a link, pass that element in `render`: `<Button render={<a href="/invoices" />} nativeButton={false}>Invoices</Button>`.

The package holds the components, the tokens and these docs. Read the guidelines before designing a screen, and a component's README and examples before using it.
