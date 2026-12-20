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

Cada clave tiene permisos de leer y de escribir por separado para cada cosa. Usá el mínimo que necesite cada sistema:

| Permiso | Deja |
| --- | --- |
| `account:read` | Ver la cuenta, el plan y el uso del mes. |
| `messages:read` | Ver conversaciones, mensajes y sus archivos. |
| `messages:write` | Mandar mensajes y plantillas. |
| `contacts:read` | Ver la lista de contactos. |
| `contacts:write` | Marcar o sacar bajas de marketing. |
| `templates:read` | Ver las plantillas y su estado. |
| `templates:write` | Crear y borrar plantillas. |
| `webhooks:read` | Ver los webhooks y sus entregas. |
| `webhooks:write` | Crear, cambiar, borrar y probar webhooks. |

Al crear una clave, escribir incluye leer: con `templates:write` también podés listar las plantillas. Las claves creadas antes con `read`, `send` o `manage` siguen andando igual que siempre.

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
