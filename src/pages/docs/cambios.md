---
layout: ../../layouts/DocsLayout.astro
title: Cambios
description: Novedades y cambios de la API de WhatsApp de Buna.
---

Lo que está en `/v1` no se rompe: lo nuevo se agrega sin sacar ni renombrar campos, y los códigos de error no cambian. Programá tu integración para ignorar campos que no conoce. Si alguna vez hace falta un cambio que rompa algo, sale como `/v2` y `/v1` se mantiene un tiempo razonable, con aviso por email.

## Diciembre 2026

- Nuevo: [tu bot](bot), que contesta tu WhatsApp y tu página web, y [tu landing](landing), una página web para tu negocio. Los dos se arman desde Claude.
- Primera versión pública: mensajes, plantillas, conversaciones, contactos, archivos, webhooks firmados y servidor MCP.
- Webhooks (antes de abrir el registro): cada webhook es un evento a una URL (`event` en vez de `events`), sin límite por plan, y se prueba antes de guardarlo (`webhook_test_failed` si no responde bien).
- Eventos nuevos: `template.status_updated`, `template.quality_updated` y `whatsapp.quality_updated`.
