---
title: "¿Debería autoalojar Kitsu?"
slug: "deberia-autoalojar-kitsu"
description: "Lo que cuesta realmente autoalojar Kitsu para un estudio de 50 personas durante dos años, los riesgos que ocultan las medias y qué opción se adapta a su equipo."
subtitle: ""
summary: "Para un estudio de 50 personas, la pregunta no es si una persona de TI competente puede mantener Kitsu en funcionamiento en promedio. Es qué ocurre en las semanas malas. Un autoalojamiento serio a ese tamaño implica dos administradores formados, restauraciones probadas, actualizaciones planificadas y supervisión del almacenamiento: entre 300 y 600 horas estimadas de operación en dos años, más el hardware. Kitsu Cloud con el plan Production cuesta 36.000 € en el mismo periodo. Una vez valoradas esas horas al coste real de personal cualificado, un autoalojamiento serio suele costar más que la suscripción. El coste del autoalojamiento está menos en la media que en la varianza: una migración fallida, una copia de seguridad que nunca se restauró, un administrador que se va, un disco de previsualizaciones lleno o una caída dos semanas antes de una entrega. La página documenta estos escenarios y propone una decisión en tres ramas: sin TI, Cloud; con un administrador, Partners como mínimo y una dependencia asumida de esa persona; con dos administradores y procesos documentados, el autoalojamiento es viable, con Partners recomendado. Cloud es un seguro contra la varianza, no un ahorro en horas de TI."
image: "self-hosting-cost-kitsu.png"
---

Kitsu es gratuito y de código abierto, y hoy unos 400 estudios lo usan autoalojado. La licencia no cuesta nada. Pero hacerlo funcionar bien sí cuesta, y para un estudio de 50 personas la factura es mayor de lo que sugieren la mayoría de las estimaciones.

## La respuesta corta

En dos años, un estudio de 50 personas paga lo siguiente por cada opción:

| Opción | Coste en dos años | Lo que su equipo sigue haciendo |
|---|---|---|
| Kitsu Cloud, plan Production | 36.000 € (30 € por usuario y mes, facturación anual) | Nada en infraestructura |
| Kitsu Cloud, plan Studio | 42.000 € (35 € por usuario y mes, facturación anual) | Nada en infraestructura |
| Autoalojado, en serio | Entre 300 y 600 horas estimadas de operación, más el hardware | Todo |
| Autoalojado con Partners (de 16 a 100 usuarios) | 7.000 € en contribuciones, más las mismas horas y el mismo hardware | Todo, con línea directa con el equipo de CGWire |

La cifra del autoalojamiento supone dos administradores formados, para que la instancia no dependa de una sola persona, y restauraciones probadas.

Para comparar ambas, divida el precio de Cloud entre las horas. 36.000 € en 300 horas son 120 € por hora; en 600 horas son 60 € por hora.

Si el coste total de un administrador cualificado en su estudio está por encima de esa línea, el autoalojamiento serio cuesta más que Cloud antes incluso de comprar un solo servidor. Es el caso de la mayoría de los estudios que contratan personal de TI cualificado.

Esa comparación todavía favorece al autoalojamiento, porque solo mide la media. La diferencia real está en la varianza.

## Por qué el coste medio es la pregunta equivocada

Una tabla de coste total de propiedad supone que cada mes se parece al mes medio. En realidad, la producción no funciona así.

Una instancia que cae un martes cuesta unas horas de administración. Pero la misma caída dos semanas antes de una entrega detiene las revisiones, congela los estados de las tareas y aparta al administrador de todo lo demás mientras los supervisores esperan. Las horas facturadas son las mismas, pero el coste para la producción aumenta rápidamente.

El autoalojamiento puede hacerse bien. La pregunta es si su estudio está preparado para absorber las semanas malas, y cuánto cuesta estarlo.

## Adónde van las horas

Las cifras siguientes son nuestras estimaciones para un estudio de 50 personas durante dos años, basadas en los pasos descritos en la [documentación de autoalojamiento](https://dev.kitsu.cloud/self-hosting/setup). Sus cifras reales dependen de su infraestructura, de su ritmo de actualizaciones y de cuánto de esto automatiza ya su equipo.

| Tarea | Horas estimadas en dos años | Base |
|---|---|---|
| Instalación inicial y refuerzo de seguridad | 40 a 80 | Configuración manual de Python, Node, PostgreSQL, Redis, el servidor web, la cola de trabajos y la búsqueda de texto completo |
| Actualizaciones y migraciones de esquema de Zou | 50 a 100 | Actualizar el paquete Zou, ejecutar `zou upgrade-db`, actualizar el front end de Kitsu, probar antes en staging; supone un ciclo planificado por trimestre |
| Copias de seguridad y pruebas de restauración | 50 a 100 | Automatizar los volcados de la base de datos y las copias de la carpeta de previsualizaciones, y luego una restauración de prueba mensual en una instancia PostgreSQL separada |
| Almacenamiento de previsualizaciones | 20 a 40 | Planificación de capacidad y ampliación de volúmenes; la documentación recomienda de 2,5 a 3 veces el tamaño de todos los archivos subidos |
| SSO | 10 a 30 | Configuración de LDAP, SAML u OIDC, y mantenimiento cuando cambia su proveedor de identidad |
| Parches de seguridad | 50 a 100 | Sistema operativo, PostgreSQL, Redis, dependencias de Python y Node, certificados TLS |
| Supervisión y rotación de logs | 40 a 80 | Alertas, gestión de logs, comprobaciones rutinarias, primera respuesta a incidentes |
| Segundo administrador y procedimientos | 40 a 80 | Formar a una segunda persona, mantener los procedimientos al día, que ambos ejecuten actualizaciones y restauraciones |
| **Total** | **300 a 600** | |

El hardware va aparte. Para 31 a 80 usuarios, la documentación indica un mínimo recomendado de 4 núcleos y 15 GB de RAM, con la base de datos en una VM separada y la carpeta de previsualizaciones en su propio volumen.

Dos líneas suelen quedar fuera de las estimaciones internas: las pruebas de restauración y el segundo administrador. Son también las dos líneas que deciden si el resto de la tabla se sostiene durante un incidente.

## Escenarios de riesgo

Las situaciones que no aparecen en una media mensual. Ninguna requiere más mala suerte de la que contiene normalmente una producción de dos años.

### Una migración falla

Actualizar Zou incluye una migración del esquema de la base de datos. Si falla a mitad de camino, o si la nueva versión se comporta de otra manera con sus datos o sus integraciones propias, la guía de actualización no describe una vuelta atrás. Su vía de retorno es el volcado de la base de datos que hizo antes de actualizar, restaurado sobre la versión anterior de Zou. Si ese volcado no se hizo, o se hizo con la versión equivocada, la vuelta atrás se convierte en una reconstrucción.

### Una copia de seguridad nunca se restauró

La documentación señala que una restauración de la base de datos requiere que coincidan las versiones de la API de origen y de destino; de lo contrario, el esquema puede no corresponder. Un estudio que lleva un año volcando su base de datos cada noche, a lo largo de varias actualizaciones, sin restaurar nunca ninguna, no sabe si sus copias funcionan. Los archivos de previsualización se copian por separado, con herramientas que la documentación deja a su elección. La primera restauración real suele ser el momento en que se descubre una laguna.

### El administrador se va

Una instancia de Kitsu autoalojada encierra decisiones: dónde está el archivo de entorno, cómo se inician los servicios, qué backend de almacenamiento se usa, qué se personalizó y por qué. Si una sola persona tomó esas decisiones, se van con ella. La comunidad pública de Discord es activa y servicial, pero no puede explicar a una nueva incorporación cómo se construyó su instancia.

### El disco de previsualizaciones se llena durante el render

El volumen de previsualizaciones no es lineal. Alcanza su máximo cuando una producción sube más trabajo, que suele ser cerca de la entrega. Cuando el volumen de previsualizaciones está lleno, las subidas y la transcodificación se detienen, y los artistas no pueden enviar su trabajo a revisión. Ampliar un volumen es rutina en un día tranquilo y una fuente de estrés cuando cincuenta personas están esperando.

### Un incidente coincide con una entrega

El tiempo de recuperación es diagnóstico, más restauración de la base de datos, más archivos de previsualización, más comprobar que las integraciones se reconectan. Durante ese tiempo, los supervisores no pueden revisar, los productores no ven los estados y los artistas trabajan sin comentarios. Este coste se mide en días de producción.

## Qué opción se adapta a su estudio

La respuesta depende de su equipo, no de sus preferencias en materia de infraestructura.

- **No tiene personal de TI dedicado.** Use Kitsu Cloud. Autoalojar sin una persona responsable significa que los escenarios anteriores ocurren sin nadie preparado para ellos.
- **Tiene un administrador.** El autoalojamiento es posible, pero la instancia depende de la disponibilidad y la memoria de una sola persona. Si elige este camino, únase al [programa Partners](/partners) como mínimo (3.500 € al año para 16 a 100 usuarios) para tener una línea directa con el equipo de CGWire cuando algo falle, y asuma la dependencia de forma explícita y no por defecto. Partners no es un contrato de soporte con SLA; es acceso a las personas que desarrollan Kitsu.
- **Tiene dos administradores formados y procesos documentados.** El autoalojamiento es viable. "Documentado" significa procedimientos escritos para actualizaciones y restauraciones, pruebas de restauración programadas y que ambas personas hayan ejecutado realmente cada procedimiento. Partners sigue siendo recomendable, para acceder al equipo ante problemas que van más allá de su propia configuración.

Si su estudio necesita los datos en sus propios servidores pero no encaja en la tercera rama, **la opción on-premise gestionada está pensada para ese caso**: CGWire opera Kitsu en su infraestructura.

## Cloud es un seguro, no un ahorro

Kitsu Cloud elimina trabajo porque el trabajo de TI es caro en el mes medio. Pero, sobre todo, elimina los riesgos asociados al autoalojamiento: la migración fallida, la copia sin probar, la salida de una persona, el disco lleno, la caída en plena entrega. Esos riesgos pasan a un equipo que opera muchas instancias y los gestiona de forma continua.

Si su estudio puede asumir esa varianza por sí mismo, el autoalojamiento es una elección legítima, y muchos estudios la hacen bien. Si autoaloja en serio, Partners es el mínimo.

La comparación de las cuatro opciones está en la página [Cloud, Partners o autoalojado](/self-hosted).
