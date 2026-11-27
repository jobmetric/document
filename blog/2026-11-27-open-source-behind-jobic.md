---
slug: open-source-behind-jobic
title: "The open-source Laravel packages behind Jobic"
description: Meet the JobMetric packages that handle permissions, editorial workflows, and localization in Jobic.
authors: [jobmetric]
tags: [jobic, laravel, open-source]
---

Jobic brings several of JobMetric's open-source Laravel packages together in one application. You can also use those packages independently when your own Laravel project needs a single capability.

<!-- truncate -->

## Three capabilities, separate packages

- **Rolix** gives Jobic a foundation for role-based permissions. Jobic uses it to enforce access to admin pages and actions.
- **Laravel Flow** provides building blocks for stages and transitions. Jobic uses them to model how posts move through editorial review.
- **Laravel Language and Laravel Translation** support language records and translatable fields. Jobic uses them in its multilingual content workflow.

This separation gives teams a practical choice. If your existing Laravel app needs workflow states, you can explore Laravel Flow on its own. If you want a CMS with an editorial workspace, media library, and role management, look at how Jobic brings those capabilities together.

[Browse JobMetric’s package documentation](/packages/intro) or [see how the packages fit into Jobic](/jobic).
