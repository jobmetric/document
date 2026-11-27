---
sidebar_position: 2
sidebar_label: Uninstall Request
---

# Uninstall Request

## Namespace

```php
JobMetric\Extension\Http\Requests\UninstallRequest
```

## Validation

UninstallRequest validates the extension namespace in the route's type context. The service separately checks installed state, dependent extensions, and associated plugin instances. Only opt in to deleting associated instances through a deliberate host action.

See the [Plugin service](../services/plugin.md) and [Extension service](../services/extension.md) for the mutation entry points.
