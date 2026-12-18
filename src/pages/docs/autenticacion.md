---
layout: ../../layouts/DocsLayout.astro
title: Autenticación
description: Claves de API de Buna, permisos, idempotencia y headers de cada respuesta.
---

Cada pedido lleva tu clave en el header `Authorization`:

```http
Authorization: Bearer buna_live_...
```

Las claves se crean y se borran en [app.buna.ai → WhatsApp → API y MCP](https://app.buna.ai/whatsapp/api). Empiezan con `buna_live_` y se muestran **una sola vez**: Buna guarda solo un hash.

## Permisos

Cada clave tiene uno o más permisos. Usá el mínimo que necesite cada sistema:

| Permiso | Deja |
| --- | --- |
| `read` | Leer cuenta, uso, conversaciones, contactos, plantillas, archivos y webhooks. |
| `send` | Mandar mensajes y plantillas. |
| `manage` | Crear y borrar plantillas y webhooks, marcar bajas de marketing. |

Si la clave no tiene el permiso, la respuesta es `403 insufficient_scope`. En la [referencia](referencia) figura el permiso de cada endpoint.

## Cuidar las claves

- No la pongas en código del navegador ni en una app móvil: cualquiera la podría leer.
- Guardala como variable de entorno o en un gestor de secretos.
- Si creés que se filtró, borrala en la app y creá otra. Deja de valer en el acto.

## Pedidos repetidos (Idempotency-Key)

Si se corta la conexión mientras mandás un mensaje, no sabés si salió. Mandá un header `Idempotency-Key` con un valor único por mensaje (por ejemplo, el id del pedido de tu sistema) en `POST /messages` y `POST /messages/template`:

```http
Idempotency-Key: pedido-1234-confirmacion
```

- Si repetís el pedido con la misma clave en las siguientes **24 h**, te devolvemos la misma respuesta y no se manda de nuevo.
- Si la usás con otro cuerpo, responde `409 invalid_request`.
- Si el primero todavía se está procesando, responde `409`: esperá un segundo y reintentá.

## Headers de cada respuesta

| Header | Para qué |
| --- | --- |
| `Buna-Request-Id` | Id del pedido. Pasánoslo si nos escribís por un problema. |
| `X-RateLimit-Limit` | Pedidos por minuto de tu plan. |
| `Retry-After` | En los `429`: segundos hasta poder reintentar. |
