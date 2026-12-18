---
layout: ../../layouts/DocsLayout.astro
title: Mensajes, 24 h y plantillas
description: Qué mensajes podés mandar por WhatsApp, la ventana de 24 horas, plantillas y bajas de marketing.
---

## La ventana de 24 horas

WhatsApp tiene una regla que no se puede saltear:

- **Dentro de las 24 h** desde el último mensaje del contacto, podés mandarle cualquier mensaje (`POST /messages`).
- **Fuera de las 24 h**, o si nunca te escribió, solo podés mandarle una **plantilla** aprobada por Meta (`POST /messages/template`).

Cada conversación trae `window_open_until` (`GET /conversations`): si es `null`, solo van plantillas. Si mandás un mensaje libre con la ventana cerrada, la respuesta es `409 outside_24h_window`.

## Tipos de mensaje

Todos van a `POST /messages` con `to`, `type` y el objeto del tipo. Con `reply_to` (el `whatsapp_id` de un mensaje) se manda como respuesta citada.

```json
{ "to": "5491122334455", "type": "text", "text": { "body": "Hola", "preview_url": true } }
```

```json
{ "to": "5491122334455", "type": "image", "media": { "url": "https://tu-sitio.com/foto.jpg", "caption": "Tu pedido" } }
```

```json
{
  "to": "5491122334455",
  "type": "buttons",
  "buttons": {
    "body": "¿Confirmás el turno del martes a las 10?",
    "options": [{ "id": "si", "title": "Sí" }, { "id": "no", "title": "Cambiar" }]
  }
}
```

| `type` | Objeto | Notas |
| --- | --- | --- |
| `text` | `text: { body, preview_url? }` | Hasta 4096 caracteres. |
| `image`, `video`, `document` | `media: { url, caption?, filename? }` | `url` https pública; Meta la baja. |
| `audio`, `sticker` | `media: { url }` | |
| `location` | `location: { latitude, longitude, name?, address? }` | |
| `buttons` | `buttons: { body, header?, footer?, options }` | Hasta 3 botones. |
| `list` | `list: { body, button, header?, footer?, sections }` | Hasta 10 secciones. |
| `reaction` | `reaction: { message_whatsapp_id, emoji }` | |

Cuando el contacto toca un botón o una fila, llega un `message.received` con `type: "button_reply"` o `"list_reply"` y `reply: { id, title }`.

## Plantillas

Las plantillas se crean en [app.buna.ai → WhatsApp → Plantillas](https://app.buna.ai/whatsapp/plantillas) o con `POST /templates`, y Meta las revisa (suele tardar minutos, a veces horas). Hay dos categorías:

- **UTILITY**: avisos sobre algo que el contacto pidió o compró (pedido enviado, turno confirmado).
- **MARKETING**: promociones, novedades, recordatorios comerciales.

Meta decide la categoría final: si una "utility" tiene tono comercial, la pasa a marketing.

```bash
curl https://api.buna.ai/v1/messages/template \
  -H "Authorization: Bearer $BUNA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "5491122334455",
    "template": { "name": "pedido_enviado", "language": "es_AR", "variables": ["Ana", "#1234"] }
  }'
```

`variables` son los valores de `{{1}}`, `{{2}}`… en orden. Si la plantilla tiene encabezado con archivo, mandalo en `header: { type: "image", url }`.

## Consentimiento y bajas

Solo podés escribirles a personas que aceptaron recibir mensajes de tu negocio por WhatsApp ([términos](https://www.buna.ai/terminos#api)). Además:

- Si un contacto responde **BAJA**, **STOP** o similar, o lo pide desde WhatsApp, Buna lo marca como baja de marketing y rechaza tus plantillas de marketing a ese contacto (`recipient_opted_out`). Se avisa con `contact.updated`.
- Podés marcarlo o desmarcarlo vos con `PUT /contacts/{contact}/marketing-opt-out`.
- Buna no manda más de **2 plantillas de marketing en 24 h** al mismo contacto (`marketing_per_contact_limit`).
- Las plantillas de utility y los mensajes dentro de las 24 h no se frenan por la baja de marketing.

## Estados de un mensaje

`accepted` (lo tomó WhatsApp) → `sent` → `delivered` → `read`, o `failed` con un [error](errores). Consultalo con `GET /messages/{id}` o recibilo por [webhook](webhooks). Que la otra persona tenga desactivadas las confirmaciones de lectura hace que nunca llegue `read`.

## Archivos recibidos

Los mensajes con foto, audio, video o documento traen `media.id`. Bajalo con `GET /media/{id}`: Buna no guarda copia, lo pide a Meta, que lo conserva por un tiempo limitado. Si lo necesitás, bajalo cuando llega.
