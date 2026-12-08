<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    p La gestión de recursos técnicos, mantenimiento e inventarios comprende la caracterización de los mecanismos y parámetros de operación de las máquinas de confección, así como los procesos de sincronización, ajuste y calibración. Incluye la interpretación de manuales, simbología y especificaciones técnicas, junto con la aplicación de estrategias de mantenimiento preventivo, predictivo, correctivo y productivo total, considerando su programación, registro y gestión de contingencias. Asimismo, aborda la clasificación y el control de inventarios, las unidades de medida, las conversiones, el conteo físico, el Kardex y la trazabilidad. Finalmente, integra el cálculo de requerimientos de materiales e insumos, la verificación de existencias, el seguimiento de suministros pendientes y la asignación de recursos a las órdenes de producción, de acuerdo con las especificaciones técnicas y los criterios de disponibilidad y calidad.

    .row.justify-content-center
      .col-lg-12.mb-5.bgs.p-4.brad
        figure
          img(src="@/assets/curso/sintesis.svg", alt="Mapa jerárquico del componente formativo que presenta cinco temas principales: recursos técnicos, información del equipo, mantenimiento, inventarios y suministro. ")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
