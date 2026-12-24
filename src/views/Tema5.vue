<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 5
      h1 Control del suministro

    .bloque-texto-g.bloque-texto-g--inverso.bg7.p-3.p-sm-4.p-md-5.mb-3
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t5/img01.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El control del suministro verifica que los materiales requeridos por la orden de producción se encuentren identificados, disponibles y conformes en la cantidad y fecha previstas. Su alcance comienza con la ficha técnica aprobada y continúa con el cálculo de necesidades, la revisión de existencias, la confirmación de cantidades pendientes y la asignación de materiales a la orden.
          br
          br
          p La existencia de un saldo general no garantiza la cobertura de una necesidad. El material puede encontrarse reservado, retenido, pendiente de inspección, ubicado en otra sede o asociado con un lote incompatible. Por ello, el control debe considerar cantidad, especificación, estado, ubicación, lote y fecha de disponibilidad.

    p Las decisiones de suministro requieren información documentada y actualizada. La norma ISO 9001:2026 mantiene un enfoque estructurado para controlar los requisitos y asegurar resultados consistentes; por su parte, la norma ISO 10209 reconoce la lista de materiales como parte de la documentación que define la configuración de un producto (ISO, 2022a, 2026).

    separador
    #t_5_1.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 5.1 Requerimientos según ficha técnica

    p La ficha técnica establece las características que deben cumplir los materiales incorporados al producto. Para calcular el suministro se requiere utilizar una versión aprobada y correspondiente con la orden de producción. Un cambio de tela, color, ancho, composición, etiqueta, hilo o accesorio puede modificar el consumo, el proceso, la apariencia y el desempeño del producto.
    p La información debe complementarse con la lista de materiales, la tabla de medidas, el desglose de tallas y colores, el consumo técnico, la cantidad ordenada y las tolerancias autorizadas. La denominación genérica de un insumo resulta insuficiente. La descripción debe permitir distinguir características que afecten su utilización.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 5.
      span Información necesaria para calcular los requerimientos de suministro

    .tabla-a.color-primario.mb-4
      table
        thead
          tr
            th.w-25 Elemento
            th Información requerida
            th Aplicación
        tbody
          tr
            td Ficha técnica
            td Código, versión, fecha de aprobación y especificaciones vigentes.
            td Evita calcular materiales con información desactualizada.

          tr
            td Orden de producción
            td Referencia, cantidad, tallas, colores, fecha y destino.
            td Define el volumen y las variantes que deben abastecerse.

          tr
            td Lista de materiales
            td Código, descripción, unidad, consumo y ubicación dentro del producto.
            td Relaciona cada componente con la configuración aprobada.

          tr
            td Material principal
            td Composición, construcción, color, ancho, masa, acabado y lote.
            td Permite comprobar compatibilidad y calcular el consumo.

          tr
            td Insumos
            td Tipo, dimensión, color, material, presentación y referencia.
            td Previene sustituciones por elementos visualmente semejantes.

          tr
            td Consumo unitario
            td Cantidad requerida por unidad, talla, color o variante.
            td Permite calcular la necesidad bruta.

          tr
            td Margen autorizado
            td Porcentaje o cantidad adicional definida para pérdidas técnicamente justificadas.
            td Ajusta la necesidad sin ocultar consumos ineficientes.

          tr
            td Unidad base
            td Metro, kilogramo, unidad, par, juego u otra unidad controlada.
            td Asegura correspondencia entre cálculo, inventario y entrega.

          tr
            td Factor de empaque
            td Cantidad contenida en cada caja, paquete, cono o rollo.
            td Permite convertir la necesidad en presentaciones de suministro.

          tr
            td Criterio de lote
            td Restricciones de tono, fabricación, proveedor o fecha.
            td Evita combinar existencias que no son técnicamente intercambiables.

          tr
            td Material alternativo
            td Referencia sustituta previamente evaluada y autorizada.
            td Permite responder a faltantes sin modificar unilateralmente el producto.


      figcaption Fuentes: ISO (2022a, 2026), Nayak y Padhiye (2015) y Silver et al. (2017).

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Cálculo de la necesidad bruta

    .row.justify-content-center.mb-3.bg2.g-0(data-aos="zoom-in-left")
      .col-lg-5.p-0
        img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t5/img02.png', alt='')
      .col-lg-7
        .row.mb-0.p-4
          .col-lg-12
            p Cuando el consumo es igual para todas las unidades, la necesidad bruta se calcula mediante:

            p #[b Requerimiento bruto de materiales]

            p #[b Rb = Q × Cu]

            p Donde:
            ul.lista-ul--color
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Rb] corresponde al requerimiento bruto.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Q] representa la cantidad de productos.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Cu] corresponde al consumo unitario.

    p Si el consumo varía según talla, color o versión, debe calcularse por separado:

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-3.mb-3.col-8.col-md-6
        img(src='@/assets/curso/temas/t5/img03.png', alt='')
      .col-lg-9
        .row.justify-content-center.align-items-stretch.mb-3.bg4.g-0
          .col-lg-5.p-0
            img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t5/img04.svg', alt='')
          .col-lg-7.p-4
            h5 Requerimiento bruto total de materiales
            p #[b Rb = Σ (Qv × Cuv), para v = 1 hasta n]
            p Donde:
            ul.lista-ul--color
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Qv] representa la cantidad de la variante.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Cuv] corresponde al consumo unitario de esa variante.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b n] indica el número de variantes consideradas.
            p Esta desagregación evita utilizar un promedio que subestime las tallas de mayor consumo o genere excedentes en las de menor requerimiento.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Margen técnico

    .bloque-texto-g.bloque-texto-g--inverso.bg7.p-3.p-sm-4.p-md-5.mb-3
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t5/img05.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Cuando el consumo unitario no incluye pérdidas autorizadas, el requerimiento ajustado puede determinarse así:

        br
        br
        p #[b Requerimiento ajustado de materiales]
        br
        br 
        p #[b Ra = Rb × (1 + m)]
        br
        p Donde:
        ul.lista-ul--color
          li.d-flex.mb-1
            i.fas.fa-angle-right3
            p.mb-0 #[b Ra] corresponde al requerimiento ajustado.
          li.d-flex.mb-1
            i.fas.fa-angle-right3
            p.mb-0 #[b Rb] representa el requerimiento bruto.
          li.d-flex.mb-1
            i.fas.fa-angle-right3
            p.mb-0 #[b m] corresponde al margen expresado en forma decimal.

    p El margen no debe añadirse nuevamente cuando ya se encuentre incorporado en el consumo técnico. Esta duplicación incrementaría artificialmente la necesidad. También debe diferenciarse el margen planificado del consumo adicional generado por defectos, daños o ineficiencias, los cuales requieren registro y análisis independiente.

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-5.p-0
        img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t5/img06.png', alt='')
      .col-lg-7
        .row.justify-content-center.align-items-center.mb-3.bg4.g-0
          .col-lg-12.p-4
            .row
              .col-lg-2.col-3.mb-3
                img(src='@/assets/curso/temas/t5/img07.svg', alt='')
              .col-lg-10
                p #[b Ejemplo de cálculo]
                p Para una orden de 1.000 prendas con consumo unitario de 1,35 metros de tela y un margen autorizado del 3 %, no incluido previamente, se obtiene:
                p #[b Rb = 1.000 × 1,35 = 1.350 m]
                p #[b Ra = 1.350 × 1,03 = 1.390,5 m]

        p El resultado expresa la necesidad total estimada. Antes de autorizar el suministro deben verificarse ancho, color, lote, estado de calidad y disponibilidad en la fecha requerida.

    .cajon.color-acento-contenido.p-4.mb-4
      .h5 Control del margen
      p.mb-0 Un porcentaje adicional no corrige un consumo técnico desactualizado. Cuando las diferencias son recurrentes, debe revisarse la base de cálculo y no aumentar el margen de manera automática.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Requerimientos de materiales e insumos

    p El cálculo debe considerar la naturaleza de cada elemento:

    .row.justify-content-center.mb-3.bg2.g-0(data-aos="zoom-in-left")
      .col-lg-5.p-0
        img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t5/img08.png', alt='')
      .col-lg-7
        .row.mb-0.p-4
          .col-lg-12
            ul.lista-ul--color
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Tela:] se controla por referencia, color, lote, ancho, unidad y condición de calidad.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Hilo:] se relaciona con tipo de puntada, número de hilos, longitud de costura, título, composición, color y presentación.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Botones, broches y accesorios:] se calculan por cantidad incorporada y, cuando corresponde, por unidad adicional autorizada.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Cierres:] se diferencian por longitud, color, tipo de diente, deslizador y forma de separación.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Elásticos y cintas:] se calculan por longitud y se controlan por ancho, composición, color y recuperación.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Etiquetas:] se determinan por referencia, talla, composición, idioma, versión y ubicación.
              li.d-flex.mb-0
                i.fas.fa-angle-right3
                p.mb-0 #[b Empaques:] se relacionan con la presentación, talla, agrupación, destino y requisitos de identificación.

    p La lista de materiales debe conservar la correspondencia entre código y especificación. Dos insumos con apariencia semejante no se consideran equivalentes si difieren en dimensión, composición, resistencia, acabado o función.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Presentaciones de suministro

    p Cuando la necesidad se expresa en una unidad diferente de la presentación comercial, debe aplicarse un factor de conversión:

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-3.mb-3.col-8.col-md-6
        img(src='@/assets/curso/temas/t5/img09.png', alt='')
      .col-lg-9
        .row.justify-content-center.align-items-stretch.mb-3.bg4.g-0
          .col-lg-5.p-0
            img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t5/img10.svg', alt='')
          .col-lg-7.p-3
            h5 Número de paquetes requeridos
            p #[b Np = ⌈Ra / Fp⌉]
            p Donde:
            ul.lista-ul--color
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Np] corresponde al número entero de presentaciones.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Ra] representa el requerimiento ajustado.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Fp] corresponde a la cantidad contenida en cada presentación.
            p Los corchetes indican redondeo al entero superior.

            p La diferencia producida por el redondeo no constituye consumo. Debe permanecer registrada como inventario disponible o remanente, siempre que conserve su identificación y condición.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Sustitución de materiales

    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-8.p-0.col-10
          img(src='@/assets/curso/temas/t5/img11.png', alt='')
        .col-lg-7
          p La falta de una referencia no autoriza su reemplazo directo. La alternativa debe evaluarse frente a la ficha técnica y considerar desempeño, apariencia, compatibilidad, dimensiones, color, proceso y requisitos del cliente. La sustitución exige aprobación y actualización documental antes de entregar el material.
          p En tela, cambiar el ancho modifica el consumo y el aprovechamiento; cambiar la masa por unidad de área puede afectar caída, opacidad y comportamiento durante la confección. En hilo, una variación de título o composición modifica tensión, cobertura y resistencia. El control de suministro debe prevenir estas alteraciones antes de que el material ingrese al proceso.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Criterio de conformidad 
    p La disponibilidad de una referencia semejante no demuestra equivalencia técnica. La sustitución solo procede cuando la alternativa se encuentra previamente aprobada o es evaluada mediante el procedimiento definido.

    separador
    #t_5_2.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 5.2 Existencias, pendientes y orden de producción

    .row.justify-content-center.align-items-center.mb-3
      .col-lg-12.mb-3
        img(src='@/assets/curso/temas/t5/img12.png', alt='')
      p La cobertura de la orden se determina con las existencias utilizables y los ingresos confirmados para la fecha en que el material será requerido. No deben incluirse como disponibles las cantidades retenidas, no conformes, reservadas para otras órdenes o pendientes de inspección.
      p La existencia disponible se calcula mediante:

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Disponibilidad de materiales

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-5.p-0
        img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t5/img13.png', alt='')
      .col-lg-7
        .row.justify-content-center.mb-3.bg4.g-0
          .col-lg-2.col-3.p-2
            img.w-100(src='@/assets/curso/temas/t5/img14.svg', alt='')
          .col-lg-10.p-3
            p #[b D = Ef - B - Ro]
            p Donde:
            ul.lista-ul--color
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b D] corresponde a la cantidad disponible.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Ef] representa la existencia física registrada.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b B] corresponde a las cantidades bloqueadas, retenidas o no conformes.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Ro] representa las cantidades reservadas para otras necesidades.

        p Si la organización conserva un nivel mínimo que no debe consumirse, este también debe descontarse de la disponibilidad.


    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Cantidades pendientes

    p Una cantidad pendiente representa un suministro esperado, pero todavía no incorporado al inventario utilizable. Debe diferenciarse según su grado de confirmación y estado logístico.

    .titulo-franja.mb-4(data-aos="zoom-in-left")
      h3.mb-0 Estados de las cantidades pendientes de suministro

    AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="zoom-in-left")
      .row.justify-content-center(titulo="Solicitud interna")
        .col-lg-5.mb-2.mb-md-0
          p #[b Condición:] requerimiento emitido, pero aún no convertido en compromiso de suministro.
          p #[b Tratamiento en el cálculo:] no se considera cobertura confirmada.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t5/04.png', alt='')

      .row.justify-content-center(titulo="Solicitud de compra")
        .col-lg-5.mb-2.mb-md-0
          p #[b Condición:] necesidad enviada al proceso de compras sin orden formal al proveedor.
          p #[b Tratamiento en el cálculo:] se registra como necesidad pendiente.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t5/03.png', alt='')

      .row.justify-content-center(titulo="Orden de compra emitida")
        .col-lg-5.mb-2.mb-md-0
          p #[b Condición:] documento enviado al proveedor, pendiente de aceptación o confirmación.
          p #[b Tratamiento en el cálculo:] se mantiene como suministro previsto, sujeto a confirmación.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t5/05.png', alt='')

      .row.justify-content-center(titulo="Orden confirmada")
        .col-lg-5.mb-2.mb-md-0
          p #[b Condición:] proveedor, cantidad y fecha de entrega aceptados.
          p #[b Tratamiento en el cálculo:] puede considerarse recibo programado si llega antes de la fecha de necesidad.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t5/06.png', alt='')

      .row.justify-content-center(titulo="En tránsito")
        .col-lg-5.mb-2.mb-md-0
          p #[b Condición:] material despachado por el proveedor y respaldado por documentación.
          p #[b Tratamiento en el cálculo:] continúa como pendiente hasta su recepción y verificación.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t5/07.png', alt='')

      .row.justify-content-center(titulo="Recibido pendiente de inspección")
        .col-lg-5.mb-2.mb-md-0
          p #[b Condición:] material físicamente presente, aún no liberado.
          p #[b Tratamiento en el cálculo:] no se considera disponible hasta completar la verificación.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t5/02.png', alt='')

      .row.justify-content-center(titulo="Aceptado")
        .col-lg-5.mb-2.mb-md-0
          p #[b Condición:] material recibido, inspeccionado y liberado.
          p #[b Tratamiento en el cálculo:] se incorpora a la existencia utilizable.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t5/08.png', alt='')

      .row.justify-content-center(titulo="Entrega parcial")
        .col-lg-5.mb-2.mb-md-0
          p #[b Condición:] se recibió una fracción de la cantidad confirmada.
          p #[b Tratamiento en el cálculo:] solo la cantidad aceptada se incorpora al inventario.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t5/09.png', alt='')

      .row.justify-content-center(titulo="Atrasado")
        .col-lg-5.mb-2.mb-md-0
          p #[b Condición:] la fecha confirmada fue superada sin completar la entrega.
          p #[b Tratamiento en el cálculo:] se clasifica como riesgo para la orden y requiere seguimiento.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t5/010.png', alt='')

      .row.justify-content-center(titulo="Cancelado")
        .col-lg-5.mb-2.mb-md-0
          p #[b Condición:] el compromiso dejó de ser válido.
          p #[b Tratamiento en el cálculo:] se elimina de la cobertura proyectada.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t5/01.png', alt='')

    figcaption Fuentes: ISO (2017, 2026), Silver et al. (2017) y Wild (2018).

    p La promesa verbal de un proveedor no posee el mismo nivel de certeza que una orden confirmada. Para considerar una cantidad en la cobertura proyectada se requiere, como mínimo, referencia, cantidad, fecha, proveedor y estado documentado. Además, la fecha debe compararse con el momento en que el material será consumido, no solamente con la fecha final de la orden.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Requerimiento neto

    p El requerimiento neto permite determinar la cantidad que aún debe asegurarse:

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-3.mb-3.col-8.col-md-6
        img(src='@/assets/curso/temas/t5/img15.png', alt='')
      .col-lg-4.mb-3
        img.w-100(src='@/assets/curso/temas/t5/img16.svg', alt='')
      .col-lg-5
        .bg4.p-4.h-100
          h5 Requerimiento neto de materiales
          p #[b Rn = max (0, Ra + S - D - Pc)]
          p Donde:
          ul.lista-ul--color
            li.d-flex.mb-1
              i.fas.fa-angle-right3
              p.mb-0 #[b Rn] corresponde al requerimiento neto.
            li.d-flex.mb-1
              i.fas.fa-angle-right3
              p.mb-0 #[b Ra] representa el requerimiento ajustado.
            li.d-flex.mb-1
              i.fas.fa-angle-right3
              p.mb-0 #[b S] corresponde al nivel mínimo que deba conservarse, cuando aplique.
            li.d-flex.mb-1
              i.fas.fa-angle-right3
              p.mb-0 #[b D] representa la existencia disponible.
            li.d-flex.mb-0
              i.fas.fa-angle-right3
              p.mb-0 #[b Pc] corresponde a los recibos confirmados que estarán disponibles antes de la fecha de necesidad.

    p La función max impide obtener requerimientos negativos. Cuando el resultado sea cero, la necesidad se encuentra cubierta; esto no significa que exista excedente utilizable para otra orden, pues parte del saldo puede quedar asignado.

    .row.justify-content-center.align-items-stretch.mb-3.bg2.g-0(data-aos="zoom-in-left")
      .col-lg-5.p-0
        img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t5/img17.png', alt='')
      .col-lg-7
        .row.mb-0.p-4
          .col-lg-12
            h5 Ejemplo de cobertura
            p Para un requerimiento ajustado de 1.390,5 metros se identifican las siguientes cantidades:
            ul.lista-ul--color
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 Existencia física: 900 metros.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 Material retenido: 50 metros.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 Reserva para otras órdenes: 100 metros.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 Recibo confirmado antes de la fecha requerida: 300 metros.
            p La disponibilidad es:
            p #[b D = 900 - 50 - 100 = 750 m]
            p El requerimiento neto corresponde a:
            p #[b Rn = 1.390,5 - 750 - 300 = 340,5 m]

    p La orden presenta un faltante de 340,5 metros. Si el recibo de 300 metros estuviera programado después de la fecha de necesidad, no podría utilizarse para declarar la orden cubierta.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Matriz de cobertura

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 6.
      span Control de cobertura de materiales por orden de producción

    .tabla-a.color-primario.mb-4
      table
        thead
          tr
            th.w-25 Campo
            th Función
        tbody
          tr
            td Orden de producción
            td Identifica la necesidad productiva atendida.
          tr
            td Código del material
            td Relaciona la necesidad con la referencia del inventario.
          tr
            td Especificación
            td Confirma color, dimensión, composición, lote u otra característica crítica.
          tr
            td Unidad base
            td Mantiene correspondencia entre consumo, inventario y suministro.
          tr
            td Requerimiento ajustado
            td Indica la cantidad total calculada para la orden.
          tr
            td Existencia física
            td Muestra el saldo registrado antes de aplicar restricciones.
          tr
            td Cantidad bloqueada
            td Identifica material retenido, no conforme o pendiente de decisión.
          tr
            td Cantidad reservada
            td Registra compromisos previamente asignados.
          tr
            td Existencia disponible
            td Presenta la cantidad utilizable para la orden.
          tr
            td Recibos confirmados
            td Indica cantidades con fecha y compromiso documentados.
          tr
            td Fecha de necesidad
            td Establece cuándo debe encontrarse disponible el material.
          tr
            td Requerimiento neto
            td Muestra la cantidad pendiente por asegurar.
          tr
            td Lote asignado
            td Conserva la relación con la trazabilidad del material.
          tr
            td Estado de cobertura
            td Clasifica el requerimiento como cubierto, parcial, pendiente, bloqueado o en riesgo.
          tr
            td Responsable y fecha
            td Identifica quién verificó la información y cuándo lo hizo.

      figcaption Fuentes: GS1 (2017), ISO (2020, 2022), Silver et al. (2017) y Wild (2018).


    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Estados de cobertura

    p La situación de cada material puede expresarse mediante categorías controladas:

    .fondo01.mb-4.p-4(data-aos="zoom-in-left")
      .row.justify-content-center.align-items-center
        .col-lg-11
          SlyderF(columnas="col-lg-6 col-xl-4")
            .tarjeta.bg5.p-4
              .row.justify-content-center.mb-3
                .col-8.col-md-5.col-lg-7
                  img(src='@/assets/curso/temas/t5/1.svg', alt='')
              h4.text-center Cubierto
              p La cantidad utilizable satisface el requerimiento y se encuentra disponible en la fecha prevista.

            .tarjeta.bg5.p-4
              .row.justify-content-center.mb-3
                .col-8.col-md-5.col-lg-7
                  img(src='@/assets/curso/temas/t5/2.svg', alt='')
              h4.text-center Cubierto con recibo pendiente
              p La necesidad depende de una entrega confirmada anterior a la fecha de consumo.

            .tarjeta.bg5.p-4
              .row.justify-content-center.mb-3
                .col-8.col-md-5.col-lg-7
                  img(src='@/assets/curso/temas/t5/3.svg', alt='')
              h4.text-center Cobertura parcial
              p Existe material para una fracción de la orden.

            .tarjeta.bg5.p-4
              .row.justify-content-center.mb-3
                .col-8.col-md-5.col-lg-7
                  img(src='@/assets/curso/temas/t5/4.svg', alt='')
              h4.text-center Pendiente de confirmación
              p La necesidad tiene una solicitud u orden sin fecha firme.

            .tarjeta.bg5.p-4
              .row.justify-content-center.mb-3
                .col-8.col-md-5.col-lg-7
                  img(src='@/assets/curso/temas/t5/5.svg', alt='')
              h4.text-center En riesgo
              p La entrega confirmada se aproxima o supera la fecha de necesidad.

            .tarjeta.bg5.p-4
              .row.justify-content-center.mb-3
                .col-8.col-md-5.col-lg-7
                  img(src='@/assets/curso/temas/t5/6.svg', alt='')
              h4.text-center Bloqueado
              p Existe cantidad física, pero no se encuentra liberada.

            .tarjeta.bg5.p-4
              .row.justify-content-center.mb-3
                .col-8.col-md-5.col-lg-7
                  img(src='@/assets/curso/temas/t5/7.svg', alt='')
              h4.text-center Sin cobertura
              p No existen cantidades disponibles ni recibos confirmados suficientes.

    p Estas categorías deben actualizarse cuando cambie la existencia, el estado de calidad, la fecha del proveedor o la programación de la orden. Una matriz elaborada una sola vez pierde validez a medida que se registran consumos, reservas y recepciones.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Asignación a la orden de producción

    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-8.p-0.col-10
          img(src='@/assets/curso/temas/t5/img18.png', alt='')
        .col-lg-7
          p Una vez comprobada la cobertura, los materiales deben reservarse o asignarse a la orden. La reserva evita que una misma existencia sea comprometida simultáneamente para productos diferentes. La asignación debe realizarse por código, lote, color, unidad y cantidad.

          p Durante la entrega se registra la salida real, que puede diferir de la cantidad reservada. Los sobrantes utilizables deben regresar mediante un movimiento de devolución que conserve la identificación del lote. Los daños, pérdidas o desperdicios no se registran como devolución, sino mediante el movimiento específico definido para cada condición.
          p La trazabilidad exige relacionar los lotes suministrados con la orden y el producto resultante. El estándar GS1 establece un marco para capturar identificaciones y eventos durante el flujo físico; la norma ISO 22095:2020, por su parte, proporciona principios generales para conservar la cadena de custodia de materiales y productos (GS1, 2017; ISO, 2020). 

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Movimientos de suministro asociados con la orden de producción


    TabsC.color-primario
      .py-3.py-md-4(titulo="Reserva y entrega")
        .row.justify-content-center.align-items-center
          .col-lg-5.mb-3
            figure
              img(src='@/assets/curso/temas/t5/1.png', alt='')
          .col-lg-7
            ul.lista-ul--color
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-1 #[b Reserva]
                  p.mb-1 #[b Efecto sobre el inventario:] reduce la cantidad disponible, pero no la existencia física.
                  p.mb-0 #[b Evidencia requerida:] orden, material, lote, cantidad y responsable.
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-1 #[b Entrega a producción]
                  p.mb-1 #[b Efecto sobre el inventario:] disminuye la existencia almacenada y asigna el material a la orden.
                  p.mb-0 #[b Evidencia requerida:] requisición, fecha, cantidad, lote, origen y receptor.
              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-1 #[b Entrega parcial]
                  p.mb-1 #[b Efecto sobre el inventario:] abastece una fracción de la necesidad y mantiene un saldo pendiente.
                  p.mb-0 #[b Evidencia requerida:] cantidad entregada, faltante y fecha prevista de complemento.

      .py-3.py-md-4(titulo="Movimientos internos")
        .row.justify-content-center.align-items-center
          .col-lg-5.mb-3
            figure
              img(src='@/assets/curso/temas/t5/2.png', alt='')
          .col-lg-7
            ul.lista-ul--color
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-1 #[b Transferencia]
                  p.mb-1 #[b Efecto sobre el inventario:] cambia la ubicación sin modificar la cantidad total.
                  p.mb-0 #[b Evidencia requerida:] origen, destino, lote, cantidad y responsables.
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-1 #[b Devolución]
                  p.mb-1 #[b Efecto sobre el inventario:] reintegra al inventario un sobrante utilizable.
                  p.mb-0 #[b Evidencia requerida:] orden, lote, cantidad, condición y ubicación de retorno.
              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-1 #[b Consumo confirmado]
                  p.mb-1 #[b Efecto sobre el inventario:] reconoce la incorporación o utilización del material en la orden.
                  p.mb-0 #[b Evidencia requerida:] cantidad, operación, lote y producto relacionado.

      .py-3.py-md-4(titulo="Ajustes y cierre")
        .row.justify-content-center.align-items-center
          .col-lg-5.mb-3
            figure
              img(src='@/assets/curso/temas/t5/3.png', alt='')
          .col-lg-7
            ul.lista-ul--color
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-1 #[b Baja]
                  p.mb-1 #[b Efecto sobre el inventario:] disminuye la existencia por pérdida, daño o condición no recuperable.
                  p.mb-0 #[b Evidencia requerida:] motivo, cantidad, evidencia y aprobación.
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-1 #[b Sustitución autorizada]
                  p.mb-1 #[b Efecto sobre el inventario:] reemplaza la referencia prevista por una alternativa aprobada.
                  p.mb-0 #[b Evidencia requerida:] evaluación técnica, autorización y actualización documental.
              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-1 #[b Cierre de orden]
                  p.mb-1 #[b Efecto sobre el inventario:] libera reservas no utilizadas y concilia entregas, consumos y devoluciones.
                  p.mb-0 #[b Evidencia requerida:] balance final de materiales y diferencias justificadas.

    figcaption.mb-4 Fuentes: GS1 (2017), ISO (2020, 2026) y Silver et al. (2017).

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Cierre del suministro

    p El cierre requiere conciliar el requerimiento calculado, la cantidad reservada, las entregas, las devoluciones y el consumo reconocido:

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-3.mb-3.col-8.col-md-6
        img(src='@/assets/curso/temas/t5/img19.png', alt='')
      .col-lg-9
        .row.justify-content-center.align-items-stretch.mb-3.bg4.g-0
          .col-lg-6.p-0
            img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t5/img20.svg', alt='')
          .col-lg-6.p-3
            h5 Diferencia pendiente de conciliación
            p #[b Dc = Et - Dv - Cr]
            p Donde:
            ul.lista-ul--color
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Dc] corresponde a la diferencia pendiente de conciliación.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Et] representa el total entregado.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Dv] corresponde a las devoluciones utilizables.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Cr] representa el consumo registrado.

    p Una diferencia distinta de cero requiere investigación. Puede originarse en desperdicios no reportados, devoluciones pendientes, conversiones incorrectas, entregas duplicadas o movimientos registrados en otra orden. El cierre no debe efectuarse mediante un ajuste global que elimine la diferencia sin conservar su causa.

    .cajon.color-acento-contenido.p-4.mb-4
      .h5 Condición de control
      p.mb-0 Una orden se considera abastecida cuando los materiales correctos, conformes y trazables se encuentran disponibles en la fecha requerida; no únicamente cuando el sistema muestra una cantidad equivalente.

  














































































</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
