---
sidebar_position: 1
sidebar_label: Extension Exist Rule
---

# Extension Exist Rule

## Namespace

```php
JobMetric\Extension\Rules\ExtensionExistRule
```

The rule validates a fully qualified extension namespace against the extensions available for the requested type.

```php
use JobMetric\Extension\Rules\ExtensionExistRule;

$rules = [
    'namespace' => ['required', 'string', new ExtensionExistRule('Module')],
];
```

Existence does not grant permission to install, uninstall, or delete an extension. Apply authorization and lifecycle checks in the host.
