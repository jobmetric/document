---
sidebar_position: 4
sidebar_label: Store Plugin Request
---

# Store Plugin Request

## Namespace

```php
JobMetric\Extension\Http\Requests\StorePluginRequest
```

## Validation

StorePluginRequest::rulesFor($input, ['extension_id' => $extensionId]) resolves the installed extension and derives rules for fields.* from its form. The request accepts an optional integer extension_id, a boolean status, and an array of fields; extension-specific validation applies inside that array.

See the [Plugin service](../services/plugin.md) and [Extension service](../services/extension.md) for the mutation entry points.
