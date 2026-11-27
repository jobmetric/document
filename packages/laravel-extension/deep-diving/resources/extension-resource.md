---
sidebar_position: 1
sidebar_label: Extension Resource
---

# Extension Resource

## Namespace

```php
JobMetric\Extension\Http\Resources\ExtensionResource
```

The resource represents an extension for administrative presentation. It includes its identity, manifest metadata, version, namespace, and installed, deletable, and needs_update flags. Plugin instances can be included when the relationship is loaded.

Use the flags to present available actions. The host must still check permission and lifecycle preconditions on every mutation.
