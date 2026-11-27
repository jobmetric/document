---
sidebar_position: 1
sidebar_label: Install Request
---

# Install Request

## Namespace

```php
JobMetric\Extension\Http\Requests\InstallRequest
```

## Validation

InstallRequest validates a namespace for the extension type from the route context. The value is a fully qualified extension class name. The host must resolve the type and enforce permission to install before calling Extension::install().

See the [Plugin service](../services/plugin.md) and [Extension service](../services/extension.md) for the mutation entry points.
