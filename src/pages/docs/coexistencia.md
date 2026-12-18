---
layout: ../../layouts/DocsLayout.astro
title: Tu número y la app
description: Cómo funciona la coexistencia - el mismo número en la app WhatsApp Business y en la API de Buna.
---

Buna se conecta a la **API oficial de WhatsApp (Meta)** en modo coexistencia: el mismo número funciona en la app WhatsApp Business del celular y en la API a la vez.

## Qué necesitás

- Un número que use la app **WhatsApp Business** (no la de WhatsApp común), con una versión reciente.
- Una cuenta de Facebook con acceso al **portfolio comercial** (Business Manager) del negocio. Si no tenés uno, se crea en el paso de Meta.
- El portfolio tiene que ser **del negocio**, no de una agencia ni de otra persona ([términos](https://www.buna.ai/terminos#api)).

## Cómo se conecta

En [app.buna.ai → WhatsApp → Inicio](https://app.buna.ai/whatsapp/inicio) tocás **Conectar**, entrás con Facebook, elegís el portfolio y el número, y confirmás en el celular. Durante la conexión Meta te ofrece compartir el historial de chats de los últimos meses: llega de a poco y lo avisamos con el evento `history.imported`.

## Qué pasa después

- Lo que te escriben llega a la app del celular **y** a Buna (bandeja y webhooks, evento `message.received`).
- Lo que contestás desde el celular también llega a Buna, con `source: "app"` (evento `message.sent_from_app`).
- Lo que mandás por la API aparece en el celular.
- Las llamadas siguen siendo solo en el celular.

## Qué deja de andar en la app

Con el número conectado a la API, Meta desactiva algunas cosas de la app WhatsApp Business:

- Grupos, mensajes temporales, "ver una vez", ubicación en tiempo real y llamadas no pasan por la API.
- Las listas de difusión de la app quedan de solo lectura (para mandar a muchos, usá plantillas).
- Mensajes de bienvenida, de ausencia, respuestas rápidas y etiquetas de la app.

Necesitás la app en la versión 2.24.17 o más nueva.

## Cosas a saber

- Si no abrís la app del celular por mucho tiempo (unos 14 días), Meta puede desconectar el número de la API. Te avisamos con el evento `whatsapp.disconnected` y en la app.
- Meta pone sus propios límites de envío según la calidad del número ([Límites](limites)).
- Los mensajes que Meta cobra se pagan a Meta, no a Buna ([Costos de Meta](costos-de-meta)).
- Para desconectar el número de Buna, escribinos a hola@buna.ai. El número sigue en el celular como siempre.
