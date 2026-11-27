---
sidebar_position: 3
sidebar_label: Delete Request
---

# Delete Request

## Namespace

```php
JobMetric\Extension\Http\Requests\DeleteRequest
```

## Validation

DeleteRequest validates the namespace for the type in the route. The service still checks whether filesystem deletion is allowed. Uninstall first, and use Composer to remove Composer-managed packages.

See the [Plugin service](../services/plugin.md) and [Extension service](../services/extension.md) for the mutation entry points.
