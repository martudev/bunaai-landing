---
layout: ../../layouts/DocsLayout.astro
title: Tu landing
description: Una página web para tu negocio, armada desde Claude y conectada a tu WhatsApp. Cómo crearla, publicarla y usar tu dominio.
---

Cada cuenta puede tener una página web en `tu-negocio.enbuna.com`. Se arma hablando con Claude y se maneja desde Buna. Con la dirección de Buna **no tiene costo**, en cualquier plan.

## Cómo empezar

1. En [app.buna.ai → Landing → Tu página](https://app.buna.ai/whatsapp/landing/pagina) elegí con qué empezar y la dirección. Buna te da un texto para Claude: copialo.
2. [Conectá Claude](mcp) y, al autorizar, marcá el permiso **Landing**. Si ya lo tenías conectado, desconectalo y volvé a conectarlo.
3. Pegale el texto. Claude te pregunta por tu negocio y arma la página. Después pedile los cambios: textos, precios, fotos, páginas nuevas. Las fotos que tenés en tu computadora las subís en Buna.
4. Claude te pasa un link de vista previa. Anda 7 días y no aparece en Google.
5. Cuando te guste, publicala. Claude siempre te pide que confirmes; también la podés publicar desde Buna.

## Qué trae conectado

- **Botón de WhatsApp** al número que conectaste en Buna.
- **Formulario**: lo que te escriben llega a Landing → Mensajes recibidos y por email. Se guarda un año.
- **Burbuja de chat**, si tenés un [bot](bot) y la prendiste.
- **Tu bot**, para lo que necesita guardarse o pasar solo: por ejemplo, tomar un pedido y anotarlo. Se lo pedís a Claude. Cobrar adentro de la página todavía no se puede.

## Versiones

Cada vista previa es una versión. Podés publicar cualquiera, programarla para una fecha y hora, volver a una anterior o dejar de publicar la página sin borrarla. Se guardan las últimas 30.

## Tu dominio

Con un plan pago podés usar tu dominio, por ejemplo `www.tunegocio.com`, sin costo extra. El dominio lo comprás vos. En Landing → Dirección lo escribís y Buna te muestra el registro CNAME que tenés que agregar donde lo compraste.

- Se conecta la dirección con `www`. Para que ande también sin `www`, configurá una redirección en tu proveedor.
- Si usás Cloudflare, dejá ese registro con la nube gris.
- Por ahora no se puede con un dominio de nic.ar que no esté delegado a otro proveedor de DNS.
- Si te quedás sin plan pago, te avisamos y a los 30 días la página vuelve a su dirección de Buna.

## Herramientas para el asistente

| Herramienta | Permiso | Qué hace |
| --- | --- | --- |
| `site_guide` | Leer | Reglas, componentes y límites. |
| `site_get` | Leer | Dirección, versión publicada y versiones. |
| `site_list_files`, `site_read_files` | Leer | Archivos del borrador. |
| `site_build_status` | Leer | Si la vista previa ya está lista. |
| `site_messages` | Leer | Mensajes de los formularios. |
| `site_create` | Escribir | Crear la página desde una plantilla. |
| `site_write_files`, `site_edit_file`, `site_delete_files` | Escribir | Cambiar el borrador. |
| `site_add_image` | Escribir | Traer una foto de una dirección https. |
| `site_preview` | Escribir | Armar una vista previa. |
| `site_restore_version` | Escribir | Volver el borrador a una versión anterior. |
| `site_publish`, `site_schedule`, `site_cancel_schedule` | Escribir | Publicar o programar. |

La página se hace con [Astro](https://astro.build) y es estática: no tiene servidor ni base de datos, y no se pueden instalar paquetes.

## Límites

- 300 archivos, 300 KB por archivo de texto, 10 MB por foto y 100 MB en total.
- 100 vistas previas y 300 mensajes de formulario por día. Los primeros 20 mensajes del día también llegan por email.

## Qué no se puede publicar

Páginas que pidan contraseñas, tarjetas o códigos, que se hagan pasar por otro o que vendan algo ilegal. Antes de publicar, cada versión pasa por una revisión automática. Cualquiera puede denunciar una página en [enbuna.com/denunciar](https://enbuna.com/denunciar). Está todo en los [términos](https://www.buna.ai/terminos#landing).
