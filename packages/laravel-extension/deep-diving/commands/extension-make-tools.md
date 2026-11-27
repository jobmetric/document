---
sidebar_position: 2
sidebar_label: Make Extension Tools
---

# Make Extension Tools

Scaffold Laravel-style artifacts inside an extension directory:

```bash
php artisan extension:make-tools Module Banner model BannerRecord
```

The positional arguments identify the extension type, name, artifact kind, and target name. Supported generators include models, controllers, migrations, and views. See php artisan help extension:make-tools for the command interface.
