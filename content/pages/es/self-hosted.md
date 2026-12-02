---
title: "Cómo ejecutar Kitsu"
slug: "self-hosted"
---

<div class="section-subtitle has-text-centered mt2">Cómo ejecutar Kitsu</div>

<h2 class="section-title has-text-centered">Cloud, Partners o autoalojado</h2>

Kitsu es de código abierto y funciona con varias opciones de alojamiento. La mayoría de nuestros clientes utiliza Kitsu Cloud, donde nosotros nos encargamos de todo. Los estudios que necesitan control total pueden autoalojarlo. A continuación encontrará las opciones, lo que cada una le exige y lo que cubrimos nosotros.

### De un vistazo

- **Cloud**: nosotros ejecutamos Kitsu por usted. La forma más rápida de empezar, con soporte directo, de 30 € a 35 € por usuario al mes. La opción por defecto para la mayoría de los estudios.
- **Partners**: una contribución anual que financia el desarrollo de Kitsu, con una línea privada con el equipo de CGWire. Para los estudios que quieren apoyar el proyecto e influir directamente en la hoja de ruta.
- **Autoalojado**: usted ejecuta Kitsu en su propia infraestructura, gratis y de código abierto. Para equipos con capacidad de TI interna y requisitos estrictos de control de datos.
- **On-premise gestionado**: nosotros ejecutamos Kitsu en sus servidores. Combina la operación en la nube con la residencia de los datos en sus instalaciones. Precio a medida.

### Comparativa

::comparison-table{:features="features"}
::

### Kitsu Cloud

Kitsu Cloud es la forma más rápida de poner un estudio en marcha con Kitsu. Alojamos la aplicación y nos ocupamos de las actualizaciones, las copias de seguridad, la monitorización y la cola de procesamiento de video. Tendrá un entorno operativo en cuestión de horas, no de semanas.

El soporte a usuarios es directo: usted habla con el equipo de CGWire, las mismas personas que desarrollan el producto. La puesta en marcha está incluida. Las nuevas funcionalidades llegan a su instancia en cuanto se publican, sin ningún trabajo de actualización por su parte.

La infraestructura funciona en Europa. La seguridad, la aplicación de parches y la respuesta a incidentes forman parte de nuestro trabajo continuo. Hemos publicado un relato detallado de ese trabajo en el blog: [un análisis en profundidad de nuestra infraestructura de alojamiento](https://blog.cg-wire.com/deep-dive-into-our-hosting-infrastructure/).

Cloud conviene a los estudios que prefieren concentrarse en la producción y no en la infraestructura. Es la opción por defecto para la mayoría de nuestros clientes.

### Kitsu Studio Partners

El programa Partners es una contribución anual que financia el desarrollo de Kitsu, a cambio de una línea directa con el equipo de CGWire: un Discord privado, nuestra disponibilidad cuando algo falla en su instancia, la posibilidad de encargar desarrollos a medida y voz en la hoja de ruta. No es un contrato de soporte con SLA, ni una condición para usar Kitsu.

El programa está en su fase de lanzamiento, y los primeros estudios que se unen le dan forma. Todavía
puede formar parte del grupo fundador.

Niveles anuales según el tamaño del estudio. Todos los detalles en la página Partners.

<p class="has-text-centered compare-cta">
  <a href="/partners" class="button is-large">Ver el programa Partners</a>
</p>

### Autoalojar Kitsu

Kitsu es gratuito y de código abierto bajo licencia AGPL, con un repositorio público en github.com/cgwire/kitsu. Puede instalarlo en sus propios servidores y ejecutarlo sin pagarnos nada. Unos 200 estudios lo hacen hoy.

La instalación está documentada paso a paso en [dev.kitsu.cloud/self-hosting/setup.html](https://dev.kitsu.cloud/self-hosting/setup.html). La configuración es manual (Python, Node, PostgreSQL, Redis, servidor web) y le proporciona una instancia de Kitsu que usted controla de principio a fin. La documentación también cubre las actualizaciones, las copias de seguridad y la monitorización.

Autoalojar significa que usted aporta la infraestructura, gestiona las copias de seguridad y la monitorización, protege la aplicación y actualiza a su propio ritmo. La carga de trabajo depende del tamaño y las ambiciones de su estudio, desde una atención a tiempo parcial para una instancia pequeña hasta un puesto técnico dedicado para una grande. Nuestra comunidad de Discord es activa y quienes autoalojan Kitsu suelen ayudarse entre sí con las cuestiones técnicas.

Autoalojar es la opción adecuada para los estudios con capacidad de TI interna que quieren control total, o para aquellos en los que las cláusulas de residencia de datos o de protección de la propiedad intelectual lo exigen. Para los demás, Cloud o la opción on-premise gestionada suelen encajar mejor.

### On-premise gestionado: lo mejor de ambos mundos

Para los estudios que necesitan que los datos permanezcan en su propia infraestructura pero quieren la comodidad operativa de la nube, ofrecemos una opción on-premise gestionada. CGWire instala y ejecuta Kitsu en sus servidores: nosotros nos encargamos de la seguridad, las actualizaciones, las copias de seguridad y la monitorización, pero todo el stack permanece dentro de sus instalaciones.

Esta opción combina la soberanía que ofrece el autoalojamiento con la comodidad operativa de Cloud. Es más cara que Cloud porque mantenemos una infraestructura dedicada para su estudio, pero es la respuesta adecuada para producciones con cláusulas estrictas de residencia de datos que también quieren una experiencia gestionada.

<p class="has-text-centered compare-cta">
  <a href="mailto:support@cg-wire.com?subject=Managed%20on-premise%20Kitsu" class="button is-large">Hable con nosotros</a>
</p>

### Apoyar un proyecto independiente

CGWire es independiente. Cinco personas en París, sin inversores externos, sin objetivos trimestrales. Las decisiones que tomamos sobre Kitsu (código abierto, hoja de ruta pública, precios a la vista) nos pertenecen, y así ha sido desde que empezamos en 2018.

La independencia tiene un coste, y ese coste lo financian directamente los estudios que usan la herramienta. Las suscripciones Cloud y on-premise gestionado pagan el desarrollo continuo. Las contribuciones Partners pagan el tiempo que dedicamos a la comunidad y a las conversaciones que dan forma a la hoja de ruta. Quienes autoalojan mantienen el código sano reportando errores, abriendo issues y contribuyendo. Cada opción apoya a Kitsu de una manera distinta y, juntas, nos permiten seguir siendo pequeños, enfocados y presentes a largo plazo.

Sea cual sea la opción que se adapte a su estudio, usted forma parte de lo que hace que Kitsu sea sostenible.
