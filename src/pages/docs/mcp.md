---
layout: ../../layouts/DocsLayout.astro
title: MCP (Claude y otros)
description: Conectá tu WhatsApp a Claude u otro asistente de IA con el servidor MCP de Buna.
---

El servidor MCP de Buna deja que un asistente de IA (Claude, ChatGPT, Cursor o cualquier cliente MCP) lea tus chats y mande mensajes por tu WhatsApp, con los permisos que le des.

- URL: `https://api.buna.ai/v1/mcp` (transporte Streamable HTTP)
- Lo que mande el asistente cuenta como enviado por vos y suma a los mensajes del mes, igual que la API.

## Conectarlo a Claude

### claude.ai o Claude Desktop

1. Abrí [claude.ai/customize/connectors](https://claude.ai/customize/connectors) y tocá **+ Agregar → Agregar conector personalizado**.
2. Pegá la URL `https://api.buna.ai/v1/mcp` y tocá **Continuar**.
3. Tocá **Agregar**. Claude te lleva a Buna: entrás con tu cuenta y elegís qué puede hacer (leer, mandar, administrar).

En los planes Team y Enterprise de Claude, lo agrega el dueño de la organización y después cada persona toca **Conectar**.

### Claude Code

```bash
claude mcp add --transport http --scope user buna-whatsapp https://api.buna.ai/v1/mcp
```

Después, en Claude Code, escribí `/mcp`, elegí **buna-whatsapp** y tocá **Authenticate**: se abre el navegador para entrar a Buna. Con `--scope user` queda en todos tus proyectos.

Para un servidor sin navegador, usá una clave de API en el header (queda guardada en la configuración de Claude Code de esa máquina):

```bash
claude mcp add --transport http --scope user buna-whatsapp https://api.buna.ai/v1/mcp --header "Authorization: Bearer buna_live_..."
```

Para desconectarlo, en [app.buna.ai → WhatsApp → API y MCP](https://app.buna.ai/whatsapp/api) tocá **Desconectar** al lado de la conexión. Deja de tener acceso al instante.

## Con una clave de API

Los clientes que no hacen OAuth pueden usar una [clave de API](autenticacion) en el header:

```json
{
  "mcpServers": {
    "buna-whatsapp": {
      "type": "http",
      "url": "https://api.buna.ai/v1/mcp",
      "headers": { "Authorization": "Bearer buna_live_..." }
    }
  }
}
```

Las herramientas disponibles dependen de los permisos de la clave.

## Herramientas

| Herramienta | Permiso | Qué hace |
| --- | --- | --- |
| `get_account` | read | Número conectado, plan, uso del mes, si los envíos están pausados. |
| `list_conversations` | read | Chats, del más reciente al más viejo. |
| `get_conversation` | read | Mensajes de un chat. |
| `get_message` | read | Estado de un mensaje y el error si falló. |
| `list_contacts` | read | Contactos y bajas de marketing. |
| `list_templates` | read | Plantillas y su estado. |
| `send_message` | send | Mensaje libre (dentro de las 24 h). |
| `send_template` | send | Una plantilla a un contacto. |
| `create_template` | manage | Crear una plantilla (queda en revisión de Meta). |
| `delete_template` | manage | Borrar una plantilla. Pide confirmación. |
| `set_marketing_opt_out` | manage | Marcar o desmarcar una baja de marketing. |
| `confirm_action` | — | Ejecuta lo que pidió confirmación, con su `confirm_token`. |
| `get_developer_guide` | — | Cómo programar contra la API: clave, endpoints, webhooks y su firma. La ve cualquier conexión. |

Si al conectar marcás los permisos **Bot** o **Landing**, el asistente también puede programar [tu bot](bot) o armar [tu página web](landing). Hay que marcarlos a propósito: las conexiones de antes no los tienen.

## Programar tu integración con el asistente

Si le pedís al asistente que te escriba el código de tu sistema (mandar mensajes, recibir webhooks), usa `get_developer_guide`: le dice la URL base, cómo va la clave, cómo crear webhooks y cómo verificar la firma. La clave de tu sistema la creás vos en [app.buna.ai → WhatsApp → API y MCP](https://app.buna.ai/whatsapp/api) y la guardás como variable de entorno: no hace falta pegarla en el chat.

Si usás otra IA sin el MCP, pasale [llms-full.txt](llms-full.txt), que tiene toda esta documentación en un solo texto.

## Confirmaciones

Borrar una plantilla no se hace de una: la herramienta devuelve un resumen y un `confirm_token`, el asistente te lo muestra y recién cuando decís que sí llama a `confirm_action`. El token vence a los 10 minutos.

No hay una herramienta de difusiones. Si le pedís al asistente que mande una plantilla a varios contactos, la manda de a uno con `send_template`, con las mismas reglas y límites que cualquier envío. Antes te muestra a quiénes y te pide que confirmes.

Los errores de las herramientas usan los mismos [códigos](errores) que la API.

## MCP de la plataforma de automatización

Si usás **Buna Automatización**, ese producto tiene su propio MCP, distinto de este. Este es para la API de WhatsApp, con su bot y su landing.
