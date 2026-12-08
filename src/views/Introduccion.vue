<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
  
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción
    

    .row.justify-content-center.align-items-center.mb-3
      .col-lg-5.mb-3 
        img(src='@/assets/curso/portada/img01.png', alt='')
      .col-lg-7
        p La gestión de los recursos técnicos requiere reconocer la estructura funcional de las máquinas de confección, interpretar sus parámetros y establecer las condiciones necesarias para conservar su desempeño. La sincronización de mecanismos, la calibración de instrumentos y la consulta de información técnica permiten intervenir los equipos con criterios verificables y evitar ajustes basados únicamente en la experiencia empírica.
        p.bg1.p-3 El mantenimiento constituye una actividad integrada con la producción, la calidad y la seguridad. Su planificación combina intervenciones preventivas, predictivas y correctivas, junto con prácticas de mantenimiento productivo total, registros técnicos y respuestas de contingencia. Esta articulación favorece la disponibilidad de los equipos, reduce la recurrencia de fallas y conserva la trazabilidad de cada intervención.
    p El control se extiende a las materias primas, los insumos, el producto en proceso y el producto terminado. La correspondencia entre inventarios, requerimientos técnicos y órdenes de producción permite identificar faltantes, existencias restringidas y suministros pendientes. De esta manera, los recursos pueden asignarse según las especificaciones del producto, sin mezclar lotes incompatibles ni comprometer materiales destinados a otras necesidades.

    .row.justify-content-center.align-items-center           
      .col-lg-12
        figure
          .video
            iframe(width="560" height="315" src="https://www.youtube.com/embed/vdPrCjWJSHo?si=X4NxENRo3LLXAua_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
