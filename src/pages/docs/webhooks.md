---
layout: ../../layouts/DocsLayout.astro
title: Webhooks
description: Recibí los mensajes y estados de WhatsApp en tu sistema, con firma HMAC y reintentos.
---

Un webhook es **un evento a una URL**: elegís qué querés que te avisemos (por ejemplo `message.received`) y la dirección completa de tu sistema donde lo recibís (por ejemplo `https://tusistema.com/buna/mensajes`, no solo el dominio). Buna le manda un `POST` con el evento en JSON; el método no se puede cambiar.

Podés tener los que quieras, en cualquier plan, y mandar el mismo evento a varias URLs (un webhook por cada una). Se crean en [app.buna.ai → WhatsApp → API y MCP](https://app.buna.ai/whatsapp/api) o con `POST /webhooks` (`{ "url": "...", "event": "message.received" }`).

## Eventos

| Evento | Cuándo |
| --- | --- |
| `message.received` | Te escribió un contacto. |
| `message.sent_from_app` | Contestaste desde la app del celular. |
| `message.sent` / `message.delivered` / `message.read` | Un mensaje que mandaste cambió de estado. |
| `message.failed` | Un mensaje que mandaste no se pudo entregar (trae `error`). |
| `contact.updated` | Cambió un contacto (nombre agendado, baja de marketing). |
| `history.imported` | Llegó una tanda del historial de la app. |
| `whatsapp.disconnected` | Meta desconectó tu número de Buna. |
| `whatsapp.quality_updated` | El número quedó marcado por baja calidad (o se recuperó), o Meta le subió o bajó el límite de contactos nuevos por día. |
| `template.status_updated` | Meta aprobó, rechazó, pausó o desactivó una plantilla. |
| `template.quality_updated` | Cambió la calidad de una plantilla (`green`, `yellow`, `red`) o Meta le cambió la categoría (por ejemplo de `utility` a `marketing`, que cambia el precio). |
| `webhook.test` | El evento de prueba (`POST /webhooks/{id}/test`). |

## La prueba antes de guardar

Antes de guardar un webhook (al crearlo, al cambiarle la URL o el evento y al reactivarlo), Buna le manda a la URL un ejemplo del evento elegido, firmado como cualquier otro, con `"test": true` en el cuerpo y el header `Buna-Test: true`. Para que se guarde, tu servidor tiene que:

- responder un código entre **200 y 299**;
- en menos de **10 segundos**;
- por **https** con un certificado válido y sin redirigir a otra dirección.

Si no, no se guarda y la respuesta es `422` con el código `webhook_test_failed` y `details.reason`, que dice qué falló (por ejemplo "Tu servidor respondió 500"). Ignorá en tu sistema los eventos con `"test": true`.

## Qué llega

```http
POST /buna HTTP/1.1
Content-Type: application/json
User-Agent: Buna-Webhooks/1.0 (+https://docs.buna.ai)
Buna-Signature: t=1766070245,v1=5f2b...
Buna-Event-Id: evt_01J...
Buna-Event-Type: message.received
Buna-Delivery-Id: dlv_01J...
```

```json
{
  "id": "evt_01J...",
  "type": "message.received",
  "created_at": "2026-12-18T15:04:05.000Z",
  "data": {
    "message": {
      "id": "msg_01J...",
      "whatsapp_id": "wamid.HBgN...",
      "direction": "inbound",
      "source": "contact",
      "contact": { "phone": "5491122334455", "user_id": null, "name": "Ana" },
      "type": "text",
      "text": "Hola, ¿tienen envíos a Rosario?",
      "sent_at": "2026-12-18T15:04:04.000Z"
    }
  }
}
```

Los estados llegan así:

```json
{
  "id": "evt_01J...",
  "type": "message.failed",
  "created_at": "2026-12-18T15:05:00.000Z",
  "data": {
    "message_id": "msg_01J...",
    "whatsapp_id": "wamid.HBgN...",
    "status": "failed",
    "at": "2026-12-18T15:04:59.000Z",
    "error": { "code": "recipient_unavailable", "message": "...", "next_step": "...", "meta": { "code": 131026 } }
  }
}
```

Plantillas (`status`: `approved`, `rejected`, `paused`, `disabled`, `flagged`…; `reason` viene en los rechazos y pausas):

```json
{
  "id": "evt_01J...",
  "type": "template.status_updated",
  "created_at": "2026-12-18T15:10:00.000Z",
  "data": {
    "template": { "id": "1234567890", "name": "recordatorio_turno", "language": "es_AR" },
    "status": "rejected",
    "reason": "INVALID_FORMAT",
    "at": "2026-12-18T15:10:00.000Z",
    "next_step": "Revisá el motivo (`reason`), corregila y creala de nuevo con otro nombre."
  }
}
```

`template.quality_updated` trae `template`, `change` (`quality` o `category`), `previous` y `current`.

Calidad del número (`event`: `flagged`, `unflagged`, `downgrade`, `upgrade`; `messaging_limit` es de contactos nuevos por día, `null` = sin límite):

```json
{
  "id": "evt_01J...",
  "type": "whatsapp.quality_updated",
  "created_at": "2026-12-18T15:20:00.000Z",
  "data": {
    "phone": "5491122334455",
    "event": "downgrade",
    "messaging_limit": { "previous": 1000, "current": 250 },
    "at": "2026-12-18T15:20:00.000Z",
    "next_step": "Meta bajó el límite de contactos nuevos por día por la calidad del número."
  }
}
```

## Respondé rápido con un 2xx

- Respondé `200` (cualquier 2xx) en menos de **10 segundos** y procesá después (una cola, un job).
- Cualquier otra respuesta, o no responder a tiempo, cuenta como fallo y se reintenta a los **1 min, 5 min, 15 min, 1 h, 3 h, 6 h, 12 h y 24 h**.
- Si un webhook falla sin parar durante **24 h**, se desactiva (lo ves en la app y en `GET /webhooks`, con `disabled_reason`). Lo reactivás en la app o con `PATCH /webhooks/{id}` y `active: true`.
- El orden no está garantizado y un evento puede llegar más de una vez: usá `id` del evento para descartar repetidos y `created_at` para ordenar.
- `GET /webhooks/{id}/deliveries` muestra las últimas entregas con su respuesta.

La URL tiene que ser **https** y pública (no se aceptan IPs privadas ni `localhost`). Para probar en tu computadora usá un túnel (ngrok, Cloudflare Tunnel).

## Verificar la firma

Cada evento lleva `Buna-Signature: t=<segundos unix>,v1=<firma>`, donde la firma es el HMAC-SHA256 en hex de `"<t>.<cuerpo>"` con el secreto del webhook. Verificala siempre, con el **cuerpo crudo** (antes de parsear el JSON), y rechazá si `t` tiene más de 5 minutos.

### Node.js

```js
import crypto from "node:crypto";
import express from "express";

const app = express();
const SECRET = process.env.BUNA_WEBHOOK_SECRET; // whsec_...

function verify(raw, header) {
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=")));
  const t = Number(parts.t);
  if (!t || !parts.v1 || Math.abs(Date.now() / 1000 - t) > 300) return false;
  const expected = crypto.createHmac("sha256", SECRET).update(`${t}.${raw}`).digest("hex");
  const a = Buffer.from(parts.v1);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

app.post("/buna", express.raw({ type: "application/json" }), (req, res) => {
  const raw = req.body.toString("utf8");
  if (!verify(raw, req.get("Buna-Signature") ?? "")) return res.sendStatus(401);
  res.sendStatus(200);
  const event = JSON.parse(raw);
  // Procesá el evento acá (o mandalo a una cola).
});
```

### Python

```python
import hashlib, hmac, os, time
from flask import Flask, request

app = Flask(__name__)
SECRET = os.environ["BUNA_WEBHOOK_SECRET"].encode()

def verify(raw: bytes, header: str) -> bool:
    parts = dict(p.split("=", 1) for p in header.split(",") if "=" in p)
    try:
        t = int(parts["t"])
    except (KeyError, ValueError):
        return False
    if abs(time.time() - t) > 300 or "v1" not in parts:
        return False
    expected = hmac.new(SECRET, f"{t}.".encode() + raw, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, parts["v1"])

@app.post("/buna")
def buna():
    if not verify(request.get_data(), request.headers.get("Buna-Signature", "")):
        return "", 401
    event = request.get_json()
    # Procesá el evento acá.
    return "", 200
```

## Rotar el secreto

`POST /webhooks/{id}/rotate-secret` devuelve un secreto nuevo y el anterior deja de valer en el acto. Actualizalo en tu sistema enseguida.
