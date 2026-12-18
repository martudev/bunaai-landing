---
layout: ../../layouts/DocsLayout.astro
title: Empezar
description: Mandá tu primer mensaje de WhatsApp con la API de Buna en cinco minutos.
---

La API de Buna conecta el **WhatsApp oficial de tu negocio** con tus sistemas: mandás mensajes por HTTP, recibís lo que te escriben en tu webhook y ves todo en una bandeja de chats. Tu número sigue funcionando en la app WhatsApp Business del celular.

- URL base: `https://api.buna.ai/v1`
- Respuestas en JSON, fechas en ISO 8601 (UTC).
- Especificación OpenAPI: [openapi.json](openapi.json).

## 1. Creá tu cuenta y conectá el número

1. Pedí tu cuenta [por WhatsApp](https://wa.me/5491127114052?text=Hola%2C%20quiero%20acceso%20a%20la%20API%20de%20WhatsApp%20de%20Buna.): por ahora las creamos nosotros. Te llega un email para elegir tu contraseña; al entrar a [app.buna.ai](https://app.buna.ai) aceptás los términos y pagás el plan en **WhatsApp → Plan y pago**.
2. En **WhatsApp → Inicio**, tocá **Conectar** y seguí los pasos de Meta con la cuenta de Facebook del negocio. Si ya usás WhatsApp Business en el celular, el número sigue ahí ([cómo funciona](coexistencia)).
3. En **WhatsApp → API y MCP**, creá una clave de API. Se muestra una sola vez: guardala en un lugar seguro.

## 2. Probá la clave

```bash
curl https://api.buna.ai/v1/account \
  -H "Authorization: Bearer $BUNA_API_KEY"
```

```json
{
  "plan": "pro",
  "sending_paused": false,
  "sending_paused_reason": null,
  "whatsapp": { "status": "connected", "phone": "+54 9 11 2233-4455", "name": "Mi Negocio" }
}
```

## 3. Mandá un mensaje

WhatsApp solo deja mandar mensajes libres a quien **te escribió en las últimas 24 h**. Para probar, escribile primero a tu número desde otro celular y después:

```bash
curl https://api.buna.ai/v1/messages \
  -H "Authorization: Bearer $BUNA_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: pedido-1234-confirmacion" \
  -d '{ "to": "5491122334455", "type": "text", "text": { "body": "¡Hola! Tu pedido ya salió." } }'
```

```json
{
  "message": {
    "id": "msg_01J...",
    "whatsapp_id": "wamid.HBgN...",
    "status": "accepted",
    "to": "5491122334455",
    "type": "text",
    "sent_at": "2026-12-18T15:04:05.000Z"
  }
}
```

`accepted` quiere decir que WhatsApp lo recibió. Si llegó, si lo leyeron o si falló te avisamos por [webhook](webhooks).

Para escribirle a alguien que no te escribió (o pasadas las 24 h) se usa una **plantilla** aprobada por Meta: lo explicamos en [Mensajes, 24 h y plantillas](mensajes).

## 4. Recibí lo que te escriben

Creá un webhook con la URL de tu sistema:

```bash
curl https://api.buna.ai/v1/webhooks \
  -H "Authorization: Bearer $BUNA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "url": "https://tu-sistema.com/buna", "events": ["message.received", "message.failed"] }'
```

La respuesta trae un `secret` (`whsec_…`) para [verificar la firma](webhooks#verificar-la-firma) de cada evento.

## ¿Y si algo falla?

Cada error trae un `code` que no cambia nunca, un `message` y un `next_step` con qué hacer. Están todos en [Errores](errores).
