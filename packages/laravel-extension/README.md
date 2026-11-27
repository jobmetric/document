[contributors-shield]: https://img.shields.io/github/contributors/jobmetric/laravel-extension.svg?style=for-the-badge
[contributors-url]: https://github.com/jobmetric/laravel-extension/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/jobmetric/laravel-extension.svg?style=for-the-badge&label=Fork
[forks-url]: https://github.com/jobmetric/laravel-extension/network/members
[stars-shield]: https://img.shields.io/github/stars/jobmetric/laravel-extension.svg?style=for-the-badge
[stars-url]: https://github.com/jobmetric/laravel-extension/stargazers
[license-shield]: https://img.shields.io/github/license/jobmetric/laravel-extension.svg?style=for-the-badge
[license-url]: https://github.com/jobmetric/laravel-extension/blob/master/LICENCE.md
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-blue.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/majidmohammadian

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![MIT License][license-shield]][license-url]
[![LinkedIn][linkedin-shield]][linkedin-url]

# Laravel Extension

**Build installable features and configurable plugins for Laravel.**

Laravel Extension gives your application a lifecycle for optional features. Each extension has a registered type, an implementation class, and a manifest. It can declare its own Laravel resources, including routes, Blade views, translations, and migrations.

## Why Laravel Extension?

### Organize Features by Type

Keep related code together in a Module or register a type specific to your application. The extension kernel discovers implementations under registered namespaces and loads the installed extensions.

### Control Installation and Upgrades

Install an extension by its class namespace. The package applies its migrations and records its installed metadata. If an extension owns child extensions, manage the lifecycle through the parent and follow the [composition rules](./deep-diving/composition.md).

### Configure Multiple Instances

A plugin is an instance of an installed extension. For example, a Banner module can supply a homepage banner and a separate campaign banner. Both instances use the same PHP class and validate their settings through the form declared by that extension.

## How It Works

1. **Define** an extension class and an `extension.json` manifest.
2. **Discover** the class through a registered namespace and type.
3. **Install** the extension so Laravel can register and boot its resources.
4. **Configure** a plugin instance and run it with its stored settings.

## Quick Start

```bash
composer require jobmetric/laravel-extension
```

Follow the [installation guide](./installation.md) to publish the configuration and migrations. Then explore the [Showcase](./showcase.mdx) or [scaffold your first extension](./deep-diving/commands/extension-make.md).

## Documentation

- [Getting Started](./intro.mdx)
- [Extension Service](./deep-diving/services/extension.md)
- [Plugin Service](./deep-diving/services/plugin.md)
- [Extension Kernel](./deep-diving/support/kernel.md)
- [Events](./deep-diving/events.md)
