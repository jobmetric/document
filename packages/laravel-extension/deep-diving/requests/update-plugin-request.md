---
sidebar_position: 5
sidebar_label: Update Plugin Request
---

# Update Plugin Request

## Namespace

```php
JobMetric\Extension\Http\Requests\UpdatePluginRequest
```

## Validation

UpdatePluginRequest::rulesFor($input, ['extension_id' => $extensionId, 'plugin' => $plugin]) builds rules for a partial update. Supplied fields are validated against the extension form and its existing instance context. Resolve and authorize the plugin against the intended extension in the host application.

See the [Plugin service](../services/plugin.md) and [Extension service](../services/extension.md) for the mutation entry points.
