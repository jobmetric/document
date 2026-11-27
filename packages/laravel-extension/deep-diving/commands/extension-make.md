---
sidebar_position: 1
sidebar_label: Make Extension
---

# Make an Extension

Generate a local Module with multiple plugin instances and a view scaffold:

```bash
php artisan extension:make Module Banner --multiple --view
```

The command creates the class and manifest under app/Extensions/Module/Banner. Optional flags scaffold config, translation, routes, assets, components, or a console kernel. Types must be registered before discovery.

Install the extension after implementing its configuration, form, and handler. See the [extension contract](../abstract-extension.md).
