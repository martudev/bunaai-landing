---
layout: ../../layouts/DocsLayout.astro
title: Costos de Meta
description: Qué cobra Meta por los mensajes de WhatsApp, cómo se paga y qué cobra Buna.
---

Buna te cobra **solo el plan**, un monto fijo por mes en pesos. No cobramos por mensaje ni revendemos mensajes.

**Meta** cobra aparte algunos mensajes, y se los pagás **directamente a Meta** con la tarjeta que cargás en tu cuenta de WhatsApp Business (en el Administrador de WhatsApp de Meta). Buna no ve ni maneja esos pagos.

## Qué cobra Meta

Meta cobra **por mensaje entregado**, según la categoría y el país del contacto. Desde el 1 de octubre de 2026:

| Mensaje | ¿Meta lo cobra? |
| --- | --- |
| Respuestas dentro de las 24 h (los que mandás con `POST /messages`, el MCP o la bandeja) | Las primeras **1.000 por número por mes** no; desde la 1.001, sí. |
| Plantillas de **utility** | Sí, también dentro de las 24 h. |
| Plantillas de **marketing** | Sí, siempre. |
| Lo que mandás desde la app del celular | No. |
| Lo que te escriben | No. |

Los precios por país están en la [página de precios de Meta](https://developers.facebook.com/docs/whatsapp/pricing) y cambian cada tanto: Meta avisa con anticipación. Las condiciones exactas son las de Meta; esta tabla es un resumen.

## Si Meta no puede cobrar

Si no cargaste un medio de pago en Meta o no pudo cobrar, Meta no manda plantillas y corta las respuestas cuando se terminan las 1.000 gratis del mes. El envío falla con `meta_payment_required`.

## Cómo gastar menos

- Contestá dentro de las 24 h en vez de mandar plantillas: las primeras 1.000 respuestas del mes no se pagan.
- Usá utility para avisos de pedidos y turnos, no marketing.
- Mandá marketing solo a quien lo pidió: las bajas y los bloqueos bajan la calidad de tu número.
