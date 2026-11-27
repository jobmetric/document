---
sidebar_position: 2
sidebar_label: Plugin Resource
---

# Plugin Resource

## Namespace

```php
JobMetric\Extension\Http\Resources\PluginResource
```

The resource exposes id, extension_id, translated name, fields, status, and timestamps. When the extension relationship is loaded, it can include the extension resource as well.

Restrict this representation to authorized callers. Instance fields are included as stored and should not be exposed on public endpoints without an application-specific projection.
