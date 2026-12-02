---
title: "¿Por qué no seguir usando hojas de cálculo o Notion?"
slug: "why-not-just-use-spreadsheets-or-notion"
description: "Dónde se quedan cortos las hojas de cálculo y Notion para la producción de animación y VFX, del estado en directo a la revisión de medios, y qué aporta una herramienta dedicada como Kitsu."
subtitle: ""
summary: "Kitsu es una herramienta de gestión de producción diseñada para sustituir el mosaico de herramientas genéricas (hojas de cálculo, Notion y costosas licencias de ShotGrid) en el que suelen apoyarse los estudios de animación y VFX. Las hojas de cálculo carecen de seguimiento de estado en directo, control de versiones y mapa de dependencias; Notion se queda corto en revisión de medios y visibilidad del pipeline en tiempo real; y ShotGrid conlleva costes de licencia elevados y complejidad. Estas herramientas \"gratuitas\" o conocidas tienen costes ocultos en horas extra de coordinación, malentendidos, dependencias pasadas por alto y flujos de revisión caóticos. Kitsu cubre estas carencias con versionado automático, seguimiento de dependencias entre assets y planos, flujos de aprobación estructurados y una visibilidad adaptada a cada rol, todo ello disponible en código abierto sin coste inicial y con una API completa para la integración con el pipeline."
image: "change-management-kitsu.png"
---

Lo entendemos. La herramienta que tiene es la que conoce. Pero "suficiente" tiene un precio: horas extra, entregas incumplidas y agotamiento.

## La pregunta honesta

Todos los estudios con los que hablamos han intentado arreglárselas con las herramientas que ya tenían. Hojas de cálculo para las listas de planos. Notion para los tableros de tareas. Quizá ShotGrid, si son lo bastante grandes para pagar las licencias y el equipo de TI que lo mantiene. Y durante un tiempo, funciona.

Luego la producción crece. Los plazos se acortan. El equipo se duplica. Y de repente, lo "suficiente" se convierte en lo que lo frena todo.

### Hojas de cálculo: hechas para números, no para pipelines

Las hojas de cálculo son excelentes en aquello para lo que se diseñaron: datos estáticos, tablas financieras, listas sencillas.

No están diseñadas para:

- El seguimiento de estado en directo de más de 200 planos con varias etapas de pipeline cada uno
- El control de versiones: cuando tres personas modifican la misma celda el mismo día, el trabajo de alguien desaparece
- Las dependencias: una hoja de cálculo no puede decirle que Lighting está bloqueado porque Rigging no ha terminado
- Los flujos de revisión: no puede adjuntar un playblast a una celda y recoger anotaciones con código de tiempo de un supervisor en París

Los apaños se acumulan. El código de colores se convierte en un segundo idioma. Las columnas se multiplican. El archivo se vuelve lento. Siempre hay alguien trabajando en la "versión equivocada". Un solo guardado olvidado crea un conflicto que nadie puede resolver limpiamente.

El coste oculto: coordinadores de producción que dedican entre el 30 y el 40 % de su tiempo a mantener la hoja de cálculo en lugar de gestionar la producción.

### Notion: excelente para documentar, no para el seguimiento de producción

Notion es una herramienta realmente buena para wikis, documentación interna y gestión ligera de proyectos. Pero choca con límites claros en un contexto de producción:

- Sin revisión ni anotación de medios integradas: acaba enlazando a Frame.io, Vimeo o hilos de correo y perdiendo el rastro
- Sin mapa de dependencias entre assets y planos: no puede ver de un vistazo qué planos esperan el rig de un personaje
- Sin estado del pipeline en tiempo real: un tablero kanban que los artistas actualizan a mano solo es tan fiable como su última conexión
- Sin seguimiento de cuotas ni de tiempo pensado para el trabajo de los artistas

Acaba con una capa de documentación que describe la producción pero no la dirige. Sigue necesitando otro sistema, o cinco, para cubrir los huecos.

### ShotGrid: potente, pero ¿a qué precio?

ShotGrid (o Shotgun, o Flow) es una herramienta de producción legítima. Pero conlleva compromisos reales que los estudios nos mencionan una y otra vez:

- Costes de licencia que crecen de forma pronunciada y lo dejan fuera del alcance de estudios medianos y escuelas
- Sobrecarga de configuración: adaptar ShotGrid a su pipeline requiere una puesta a punto considerable, a menudo con un TD de pipeline dedicado
- Dependencia del proveedor: sus datos viven en el ecosistema de Autodesk, en las condiciones de Autodesk
- Complejidad para los artistas: la interfaz es densa y la adopción por parte de los artistas es una dificultad recurrente

ShotGrid se creó para grandes instalaciones de VFX con equipos de infraestructura dedicados. Si es su caso, puede servirle bien. Si no lo es, paga precios empresariales por funcionalidades que no necesita, mientras lidia con una interfaz que no se diseñó para su forma de trabajar.

::customer-story-content-block{slug="ryff"}
::

## Los costes ocultos de lo "suficiente"

El precio de etiqueta de las herramientas gratuitas nunca es el precio real. Piense en lo que realmente está gastando:

| Coste | Cómo se manifiesta |
|---|---|
| Tiempo de coordinación | Horas reconstruyendo hojas rotas y persiguiendo actualizaciones de estado a mano |
| Malentendidos | Correcciones hechas sobre la versión equivocada; ciclos de aprobación que vuelven a empezar |
| Dependencias pasadas por alto | Un artista termina un plano que no se puede renderizar porque un asset no está aprobado |
| Caos en las revisiones | Comentarios dispersos entre correo, Slack y notas adhesivas sobre grabaciones de pantalla |
| Incorporación lenta | Cada nueva contratación aprende desde cero su sistema de hojas de cálculo a medida |
| Sin trazabilidad | Cuando una entrega sale mal, no hay un registro claro de qué pasó ni cuándo |

Todos estos costes se traducen en crunch, rotación de personal y presupuestos desbordados.

## Los problemas concretos que Kitsu se creó para resolver

- Versionado: cada previsualización subida a Kitsu se versiona automáticamente. Los supervisores revisan la última versión. Los artistas siempre saben qué comentario corresponde a qué iteración. Se acabó el "espera, ¿qué archivo estamos viendo?".
- Dependencias: las herramientas de casting de Kitsu le permiten definir qué assets se necesitan para qué planos. Cuando el rig de un personaje se retrasa, ve al instante qué planos están en riesgo, antes de que el pipeline lo descubra por las malas.
- Aprobaciones: las correcciones y aprobaciones siguen un sistema de estados definido con un historial completo de comentarios. Nada se pierde en un hilo de Slack. Nada se marca como terminado antes de haberse revisado de verdad.
- Visibilidad: productores, directores y clientes obtienen la vista que necesitan sin que los coordinadores pasen media jornada montando presentaciones.

## Entonces, ¿por qué cambiar ahora?

Porque el coste de cambiar es finito; el de quedarse, continuo.

Migrar a Kitsu suele llevar días, no meses. Probar la versión de código abierto no cuesta nada. Y como sus datos están expuestos mediante una API REST y Python completa, Kitsu se integra con las herramientas de pipeline que ya utiliza.

Los estudios que retrasan el cambio lo hacen porque cambiar les parece arriesgado. Hemos construido Kitsu para que ese riesgo sea lo más pequeño posible.

::quote-content-block{slug="mdhr"}
::
