<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Gestión de inventarios


    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-8.mb-3 
          p.bg3.p-4 La gestión de inventarios controla la identificación, cantidad, ubicación, condición y disponibilidad de los materiales y productos vinculados con la confección. Su propósito técnico consiste en asegurar que las existencias físicas correspondan con los registros y que cada movimiento pueda relacionarse con documentos, órdenes, lotes y responsables.
          p El inventario no debe interpretarse como una cantidad global almacenada. Dos rollos de una misma referencia pueden diferir en lote de tintura, ancho útil, longitud, tono o condición de calidad; por tanto, no siempre resultan intercambiables. De igual manera, una prenda terminada, pero pendiente de inspección, no puede considerarse disponible hasta que cumpla los requisitos de liberación.
          p La clasificación convencional distingue materias primas, suministros o insumos, productos en proceso y productos terminados. Esta separación permite reconocer la condición en la que se encuentra cada existencia y evita sumar como equivalentes unidades que todavía requieren operaciones, inspecciones o decisiones de calidad (International Accounting Standards Board, 2003; Silver et al., 2017). 

        .col-lg-4.col-9.col-md-8
          img(src='@/assets/curso/temas/t3/img19.png', alt='')

    separador
    #t_4_1.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 4.1 Materias primas, insumos, producto en proceso y terminado

    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-8.p-0.col-10
          img(src='@/assets/curso/temas/t4/img01.png', alt='')
        .col-lg-7
          .row.justify-content-center
            .col-lg-2.mb-3.col-4.col-md-2
              img(src='@/assets/curso/temas/t4/img02.svg', alt='')
            .col-lg-10
              p Las materias primas corresponden a los materiales principales que serán transformados o incorporados al producto. En confección se incluyen, principalmente, tejidos planos, tejidos de punto, no tejidos, materiales recubiertos, entretelas, rellenos y otros sustratos que constituyen la estructura de la prenda. Su registro debe conservar variables que permitan distinguir referencias técnicamente diferentes.
          p Un rollo de tela requiere, como mínimo, código de material, proveedor, lote, color, composición, ancho, longitud declarada, cantidad verificada, unidad de medida, ubicación y estado de calidad. Cuando la uniformidad del tono resulta crítica, también debe mantenerse la relación con el lote de tintura. Agrupar rollos de lotes diferentes bajo un único saldo puede ocasionar variaciones visuales dentro de una misma orden. Los insumos comprenden elementos auxiliares incorporados al producto o consumidos durante su elaboración. Entre ellos se encuentran hilos, botones, cierres, elásticos, cintas, etiquetas, broches, cordones, adhesivos, agujas, empaques y materiales de protección. La unidad de control debe responder a la forma de utilización: unidades, pares, juegos, metros, conos, rollos, cajas o paquetes.

    p El producto en proceso reúne materiales que ya han recibido una transformación, pero todavía no cumplen todas las operaciones necesarias para ser considerados terminados. En esta categoría pueden encontrarse piezas cortadas, paquetes, componentes fusionados, partes preparadas, prendas parcialmente ensambladas, unidades pendientes de terminación o productos en espera de inspección. El registro debe indicar la operación o etapa alcanzada, no solamente la cantidad.
    p El producto terminado ha completado las operaciones productivas establecidas. Sin embargo, su disponibilidad exige diferenciar unidades conformes y liberadas de aquellas pendientes de inspección, bloqueadas, no conformes, reservadas o destinadas a reproceso. La culminación física del ensamble no equivale automáticamente a autorización para despacho.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 2.
      span Clasificación técnica de los inventarios en confección

    .tabla-a.color-primario.mb-4
      table
        thead
          tr
            th Categoría
            th Ejemplos
            th Información crítica
            th Riesgo de control insuficiente
        tbody
          tr
            td Materias primas
            td Tejidos planos, tejidos de punto, no tejidos, materiales recubiertos, entretelas y rellenos.
            td Código, descripción, composición, color, lote, ancho, longitud, masa, proveedor, ubicación y estado.
            td Mezcla de lotes, diferencias de tono, material incorrecto, pérdida de longitud o consumo de existencias bloqueadas.

          tr
            td Insumos incorporables
            td Hilos, cierres, botones, elásticos, cintas, etiquetas, broches, cordones y empaques.
            td Referencia, color, dimensión, lote, presentación, unidad base, factor de conversión y compatibilidad.
            td Uso de referencias semejantes, faltantes, diferencias de color o montaje de componentes incompatibles.

          tr
            td Consumibles productivos
            td Agujas, aceites, adhesivos, elementos de marcado y materiales auxiliares.
            td Especificación, presentación, unidad, compatibilidad técnica y condiciones de conservación.
            td Utilización de consumibles incorrectos, deteriorados o incompatibles con el equipo y el material.

          tr
            td Producto en proceso
            td Piezas cortadas, paquetes, componentes preparados, prendas parcialmente ensambladas y unidades en terminación.
            td Orden, referencia, talla, color, lote, cantidad, operación alcanzada, ubicación y condición.
            td Pérdida de paquetes, mezcla de tallas, duplicación de cantidades o desconocimiento del avance real.

          tr
            td Producto terminado liberado
            td Prendas conformes, identificadas, empacadas y autorizadas para almacenamiento o despacho.
            td Referencia, talla, color, lote, cantidad, orden, fecha de liberación y ubicación.
            td Despacho incorrecto, pérdida de trazabilidad o utilización de unidades reservadas.

          tr
            td Producto terminado retenido
            td Unidades pendientes de inspección, bloqueadas, no conformes o destinadas a reproceso.
            td Motivo de retención, cantidad, ubicación segregada, responsable y decisión pendiente.
            td Despacho accidental, mezcla con producto conforme o pérdida de control sobre el reproceso.

      figcaption Fuentes: International Accounting Standards Board (2003), ISO (2020) y Silver et al. (2017).

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Clasificación por condición

    p La etapa productiva y la condición del inventario son variables diferentes. Un rollo de tela continúa siendo materia prima, aunque se encuentre bloqueado por una diferencia de tono; una prenda completamente ensamblada continúa retenida si no ha superado la inspección. El sistema debe permitir registrar ambos atributos.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Condiciones del inventario
    .row.justify-content-center.align-items-center.mb-3
      .col-lg-12
        ImagenInfografica.color-acento-botones
          template(v-slot:imagen)
            figure
              img(src='@/assets/curso/temas/t4/interactiva.svg', alt='')
        

          .tarjeta.bg8.p-3(x="30%" y="77%" numero="1")
            .h5.mb-2 Disponible
            p.mb-0 Existencia conforme y autorizada para utilización o despacho.

          .tarjeta.bg8.p-3(x="25%" y="54%" numero="2")
            .h5.mb-2 Reservado
            p.mb-0 Inventario asignado a una orden, pedido o necesidad específica.

          .tarjeta.bg8.p-3(x="29%" y="30%" numero="3")
            .h5.mb-2 En inspección
            p.mb-0 Existencia pendiente de verificación o liberación.

          .tarjeta.bg8.p-3(x="41%" y="8%" numero="4")
            .h5.mb-2 Retenido
            p.mb-0 Inventario temporalmente bloqueado mientras se toma una decisión.

          .tarjeta.bg8.p-3(x="68%" y="16%" numero="5")
            .h5.mb-2 No conforme
            p.mb-0 Existencia que incumple una especificación identificada.

          .tarjeta.bg8.p-3(x="74%" y="50%" numero="6")
            .h5.mb-2 En reproceso
            p.mb-0 Producto asignado a una corrección autorizada.

          .tarjeta.bg8.p-3(x="70%" y="77%" numero="7")
            .h5.mb-2 En devolución
            p.mb-0 Existencia separada para retornar al proveedor o recibir nuevamente del cliente.

          .tarjeta.bg8.p-3(x="40%" y="55%" numero="8")
            .h5.mb-2 Obsoleto
            p.mb-0 Material o producto que perdió vigencia técnica, comercial o documental.

          .tarjeta.bg8.p-3(x="57%" y="55%" numero="9")
            .h5.mb-2 Desecho
            p.mb-0 Existencia cuya recuperación o utilización no ha sido autorizada.


         

    
        

    .cajon.color-acento-contenido.p-4.mb-4
      .h5 Criterio de disponibilidad

      p.mb-0 Un saldo registrado no constituye necesariamente inventario utilizable. La disponibilidad real debe descontar cantidades reservadas, retenidas, no conformes y pendientes de inspección. 


    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Identificación del producto en proceso

    .bloque-texto-g.bg6.p-3.p-sm-4.p-md-5.mb-4(data-aos="zoom-in-left")
        .bloque-texto-g__img(
          :style="{'background-image': `url(${require_src('@/assets/curso/temas/t4/img03.png')})`}"
        )
        .bloque-texto-g__texto.p-4
          p.mb-0 El producto en proceso presenta un riesgo elevado de duplicación porque puede registrarse simultáneamente como piezas cortadas, paquetes entregados y prendas ensambladas. Para prevenirlo, cada movimiento debe indicar la etapa de origen y la etapa de destino. Una transferencia no crea unidades nuevas: modifica la ubicación o el estado de las existentes.


            br
            br
            | Un paquete de confección requiere identificación suficiente para mantener juntas las piezas correspondientes. El registro puede incluir número de paquete, orden, referencia, talla, color, cantidad prevista, operación de procedencia, operación siguiente, fecha y ubicación. Cuando se divida o combine un paquete, la relación entre la identificación original y las nuevas unidades debe quedar documentada.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Ejemplo de control

    p Una orden contiene 600 prendas. Después del corte se registran 600 juegos de piezas. Si 400 ingresan al ensamble, el sistema no debe mostrar 600 unidades cortadas más 400 unidades nuevas en proceso. El saldo correcto corresponde a 200 juegos pendientes de ensamble y 400 unidades transferidas a la etapa siguiente. Las pérdidas, daños o rechazos se registran mediante movimientos separados y autorizados.

    separador
    #t_4_2.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 4.2 Unidades, conversiones y conteo físico

    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-8.p-0.col-10
          img(src='@/assets/curso/temas/t4/img04.png', alt='')
        .col-lg-7
          .row.justify-content-center
            .col-lg-2.mb-3.col-4.col-md-2
              img(src='@/assets/curso/temas/t4/img05.svg', alt='')
            .col-lg-10
              p La unidad de inventario determina cómo se reciben, almacenan, consumen y contabilizan las existencias. Cada código debe poseer una unidad base estable; las presentaciones comerciales se relacionan con ella mediante factores de conversión documentados. Si un insumo se compra por caja y se consume por unidad, el sistema debe convertir ambos movimientos hacia la misma unidad base.
          p El Sistema Internacional de Unidades (SI) proporciona la referencia para expresar longitud, masa y otras magnitudes. La norma ISO 80000-1 establece principios sobre magnitudes y unidades, mientras que la edición actualizada de la publicación The International System of Units (SI Brochure) conserva la referencia internacional para su utilización técnica (ISO, 2022b; Bureau International des Poids et Mesures [BIPM], 2026).

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Unidad base y unidad de presentación

    p La unidad base es aquella en la cual se conserva el saldo. La unidad de presentación corresponde al empaque o agrupación utilizada para comprar, transportar o almacenar. La relación se expresa así:

    
    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-3.mb-3.col-8.col-md-6
        img(src='@/assets/curso/temas/t4/img06.png', alt='')
      .col-lg-9
        .row.justify-content-center.align-items-center.mb-3.bg4.g-0
          .col-lg-5.p-0
            img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t4/img07.svg', alt='')
          .col-lg-7.p-3
            h5 Conversión de presentaciones a unidades base
            p #[b Qb = Qp × Fc]
            p Donde:
            ul.lista-ul--color
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Qb] corresponde a la cantidad expresada en la unidad base.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Qp] representa la cantidad de presentaciones.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Fc] corresponde al factor de conversión por presentación.
            p Si se reciben ocho cajas y cada caja contiene 500 unidades verificadas, el movimiento en la unidad base sería:
            p #[b 8 cajas × 500 unidades/caja = 4.000 unidades]

        p El factor debe proceder de la especificación aprobada o de la verificación de la presentación. No conviene asumir que todas las cajas, paquetes, conos o rollos de una referencia contienen la misma cantidad cuando el proveedor comercializa presentaciones diferentes.

    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 3.
      span Unidades de control aplicables a materiales y productos de confección

    .tabla-a.color-primario.mb-4
      table
        thead
          tr
            th Existencia
            th Unidad base posible
            th Presentación complementaria
            th Control requerido
        tbody
          tr
            td Tela
            td Metro lineal, metro cuadrado o kilogramo
            td Rollo, pieza o paquete
            td Registrar ancho, longitud, masa, lote y criterio de conversión sin considerar el rollo como cantidad suficiente.

          tr
            td Hilo
            td Metro, kilogramo o unidad de cono
            td Cono, caja o paquete
            td Verificar longitud o masa declarada, título, composición, color, lote y factor de empaque.

          tr
            td Botones y broches
            td Unidad o juego
            td Bolsa, caja o paquete
            td Confirmar cantidad por presentación, tamaño, color y referencia.

          tr
            td Cierres
            td Unidad
            td Paquete o caja
            td Diferenciar longitud, tipo de diente, color, deslizador y forma de separación.

          tr
            td Elásticos y cintas
            td Metro
            td Rollo, carrete o paquete
            td Registrar longitud, ancho, color, lote y condición del remanente.

          tr
            td Etiquetas
            td Unidad o juego
            td Rollo, paquete o caja
            td Diferenciar talla, composición, marca, referencia, idioma y versión gráfica.

          tr
            td Agujas
            td Unidad
            td Caja o paquete
            td Identificar sistema, calibre, tipo de punta y compatibilidad con el equipo.

          tr
            td Producto en proceso
            td Unidad de prenda o juego completo
            td Paquete, lote o contenedor
            td Registrar cantidad real, talla, color, orden y operación alcanzada.

          tr
            td Producto terminado
            td Unidad
            td Bolsa, caja o unidad logística
            td Conservar referencia, talla, color, cantidad, lote, estado y destino.

          tr
          
      figcaption.mb-0 Fuentes: BPIM (2026), ISO (2022b), Silver et al. (2017) y Wild (2018).

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Conversiones de longitud y masa

    .row.justify-content-center.mb-3.bg2.g-0(data-aos="zoom-in-left")
      .col-lg-5.p-0
        img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t4/img08.png', alt='')
      .col-lg-7
        .row.mb-0.p-3
          .col-lg-12
            p Las conversiones entre unidades del SI se realizan mediante factores decimales. A continuación, se presentan algunos ejemplos:

            p.mb-2 #[b 1 m = 100 cm = 1 000 mm]
            p #[b 1 kg = 1 000 g]

            p.mt-3 Cuando se reciben documentos que contienen medidas expresadas en unidades ajenas al SI, deben aplicarse los factores de conversión correspondientes y conservar el registro de las unidades originales. A continuación, se presentan algunas equivalencias exactas:

            p.mb-2 #[b 1 pulgada = 25,4 mm]
            p.mb-2 #[b 1 yarda = 0,9144 m]
            p #[b 1 libra = 0,45359237 kg]

            p.mt-3 El redondeo debe realizarse al final del cálculo y según la precisión necesaria. Redondear cada paso puede acumular diferencias cuando se procesan grandes cantidades.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Conversión entre masa y longitud de tela

    p La masa de una tela no puede transformarse directamente en metros lineales sin conocer su masa por unidad de área y el ancho considerado. Cuando la tela presenta una estructura uniforme y se dispone de valores representativos, puede utilizarse la siguiente estimación:


    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-3.mb-3.col-8.col-md-6
        img(src='@/assets/curso/temas/t4/img09.png', alt='')
      .col-lg-9
        .row.justify-content-center.align-items-center.mb-3.bg4.g-0
          .col-lg-6.p-0
            img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t4/img10.svg', alt='')
          .col-lg-6.p-3
            p #[b L = (1 000 × M) / (G × A)]
            p.mt-3 Donde:
            ul.lista-ul--color
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b L] corresponde a la longitud estimada en metros.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b M] representa la masa neta de la tela en kilogramos.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b G] corresponde a la masa por unidad de área en gramos por metro cuadrado.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b A] representa el ancho de la tela en metros.

        p La relación es una estimación, no una sustitución automática de la medición física. Deben considerarse ancho real, orillos, humedad, acabados, tensión, empaque y variaciones de estructura. La norma ISO 3801:1977 advierte que la relación entre masa por unidad de longitud y masa por unidad de área puede modificarse por la estructura del tejido; la norma ISO 22198:2006 establece condiciones para determinar ancho y longitud en estado relajado y sin tensión (ISO, 1977, 2006).

    .cajon.color-acento-contenido.p-4.mb-4
      .h5 Criterio de conversión
      p.mb-0 No debe convertirse un rollo en metros mediante un peso promedio obtenido de otra referencia. La masa por unidad de área, el ancho y las condiciones de medición deben corresponder al material controlado. 

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Conteo físico


    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-5.mb-3.col-md-8.p-0.col-10
        figure
          img.w-100(src='@/assets/curso/temas/t4/img10.png', alt='')
      .col-lg-7
        .row.justify-content-center.align-items-center
          .col-lg-2.mb-3.col-4.col-md-2
            img(src='@/assets/curso/temas/t4/img11.svg', alt='')
          .col-lg-10
            p El conteo físico comprueba las existencias reales y permite conciliarlas con los registros. Puede ejecutarse de manera total, cíclica o selectiva. El inventario total verifica todas las existencias en una fecha determinada; el conteo cíclico distribuye las verificaciones durante el año; y el conteo selectivo se activa ante diferencias, movimientos inusuales o eventos específicos.
        p La frecuencia debe considerar valor, criticidad, rotación, historial de diferencias y facilidad de pérdida. Los materiales costosos, las referencias visualmente semejantes, los insumos pequeños y las existencias con errores recurrentes requieren mayor control. El conteo cíclico no elimina la investigación de diferencias: permite identificarlas con mayor proximidad al movimiento que pudo originarlas (Wild, 2004, 2018).

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Secuencia para realizar el conteo físico


    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-10
        PasosA.color-primario.mb-5(tipo="n")
          .row.justify-content-center.align-items-center
            .col-md-8.mb-4.mb-md-0
              h4 Preparación
              p #[b Actividad:] definir alcance, responsables, fecha, ubicaciones y documentos de conteo.
              p #[b Control técnico:] evitar áreas omitidas, duplicadas o sin responsable.
            .col-md-2.col-8
              figure
                img(src='@/assets/curso/temas/t4/1.svg', alt='')

          .row.justify-content-center.align-items-center
            .col-md-2.mb-4.mb-md-0.col-8
              figure
                img(src='@/assets/curso/temas/t4/2.svg', alt='')
            .col-md-8
              h4.text-izq Corte de movimientos
              p.text-izq #[b Actividad:] establecer la hora hasta la cual se registran recepciones, consumos, transferencias y despachos.
              p.text-izq #[b Control técnico:] impedir que un movimiento se cuente físicamente en una ubicación y se registre en otra.

          .row.justify-content-center.align-items-center
            .col-md-8.mb-4.mb-md-0
              h4 Organización
              p #[b Actividad:] separar referencias, identificar lotes y distinguir inventario disponible, retenido y no conforme.
              p #[b Control técnico:] evitar la suma de existencias técnicamente diferentes.
            .col-md-2.col-8
              figure
                img(src='@/assets/curso/temas/t4/3.svg', alt='')

          .row.justify-content-center.align-items-center
            .col-md-2.mb-4.mb-md-0.col-8
              figure
                img(src='@/assets/curso/temas/t4/4.svg', alt='')
            .col-md-8
              h4.text-izq Conteo inicial
              p.text-izq #[b Actividad:] medir o contar sin modificar el saldo del sistema.
              p.text-izq #[b Control técnico:] preferir conteo ciego cuando se requiera evitar influencia del registro teórico.

          .row.justify-content-center.align-items-center
            .col-md-8.mb-4.mb-md-0
              h4 Registro
              p #[b Actividad:] consignar código, lote, ubicación, unidad, cantidad y responsable.
              p #[b Control técnico:] evitar anotaciones sin identificación completa.
            .col-md-2.col-8
              figure
                img(src='@/assets/curso/temas/t4/5.svg', alt='')

          .row.justify-content-center.align-items-center
            .col-md-2.mb-4.mb-md-0.col-8
              figure
                img(src='@/assets/curso/temas/t4/6.svg', alt='')
            .col-md-8
              h4.text-izq Reconteo
              p.text-izq #[b Actividad:] verificar diferencias mediante una segunda medición o equipo independiente.
              p.text-izq #[b Control técnico:] confirmar que la desviación no proviene de lectura, transcripción o unidad incorrecta.

          .row.justify-content-center.align-items-center
            .col-md-8.mb-4.mb-md-0
              h4 Conciliación
              p #[b Actividad:] comparar cantidad física, saldo registrado y movimientos pendientes.
              p #[b Control técnico:] identificar la causa antes de efectuar un ajuste.
            .col-md-2.col-8
              figure
                img(src='@/assets/curso/temas/t4/7.svg', alt='')

          .row.justify-content-center.align-items-center
            .col-md-2.mb-4.mb-md-0.col-8
              figure
                img(src='@/assets/curso/temas/t4/8.svg', alt='')
            .col-md-8
              h4.text-izq Aprobación
              p.text-izq #[b Actividad:] autorizar el ajuste conforme al nivel de responsabilidad establecido.
              p.text-izq #[b Control técnico:] impedir modificaciones de inventario sin soporte.


          .row.justify-content-center.align-items-center
            .col-md-8.mb-4.mb-md-0
              h4 Cierre
              p #[b Actividad:] actualizar registros y documentar causas y acciones correctivas.
              p #[b Control técnico:] utilizar los resultados para mejorar el control de movimientos.
            .col-md-2.col-8
              figure
                img(src='@/assets/curso/temas/t4/9.svg', alt='')

        figcaption Fuentes: Mercado (2007), Silver et al. (2017) y Wild (2004, 2018).

    p Durante el conteo deben controlarse los remanentes de rollos y conos abiertos. Considerarlos completos genera saldos superiores a la existencia real. La medición puede efectuarse mediante instrumentos verificados, peso con factor validado o conteo directo, según la naturaleza del material. El método utilizado debe quedar registrado para diferenciar una cantidad medida de una cantidad estimada.

    separador
    #t_4_3.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 4.3 Kardex, trazabilidad y márgenes de error


    .bloque-texto-g.bloque-texto-g--inverso.bg7.p-3.p-sm-4.p-md-5.mb-3
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/img12.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El Kardex es el registro cronológico de entradas, salidas, transferencias y saldos de cada referencia. Puede administrarse en formato físico, hoja de cálculo o sistema de información; sin embargo, debe conservar una secuencia verificable y evitar modificaciones sin identificación del responsable.

          br
          br
          p Cada movimiento necesita un documento de origen. Las entradas pueden corresponder a recepciones, devoluciones, reintegros o ajustes autorizados; las salidas pueden originarse en consumos, despachos, devoluciones al proveedor, bajas o traslados. Una transferencia entre ubicaciones no modifica la cantidad total, pero debe registrar simultáneamente el origen y el destino.


    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 4.
      span Campos mínimos de Kardex de inventario

    .tabla-a.color-primario.mb-4
      table
        thead
          tr
            th.w-25 Campo
            th Función
        tbody
          tr
            td Código del artículo
            td Identifica de manera unívoca la referencia controlada.

          tr
            td Descripción técnica
            td Diferencia composición, color, talla, dimensión, versión u otras características.

          tr
            td Unidad base
            td Establece la unidad en la cual se conserva el saldo.

          tr
            td Lote o serie
            td Mantiene la relación con el origen o agrupación productiva.

          tr
            td Ubicación
            td Indica el lugar físico en el que debe encontrarse la existencia.

          tr
            td Estado
            td Diferencia inventario disponible, reservado, retenido, no conforme o en reproceso.

          tr
            td Fecha y hora
            td Establece la secuencia temporal del movimiento.

          tr
            td Documento
            td Relaciona el movimiento con recepción, orden, requisición, transferencia, devolución o ajuste.

          tr
            td Tipo de movimiento
            td Identifica si corresponde a entrada, salida, traslado, reserva, liberación o ajuste.

          tr
            td Cantidad de entrada
            td Registra el incremento expresado en la unidad base.

          tr
            td Cantidad de salida
            td Registra la disminución expresada en la unidad base.

          tr
            td Saldo
            td Muestra la existencia resultante después del movimiento.

          tr
            td Orden o destino
            td Relaciona la salida con la necesidad productiva o comercial.

          tr
            td Responsable
            td Identifica quién registró, entregó, recibió o autorizó el movimiento.

          tr
            td Observación
            td Documenta diferencias, conversiones, bloqueos o condiciones particulares.

    
      figcaption.mb-0 Fuentes: Mercado (2007), Silver et al. (2017) y Wild (2004, 2018).

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Integridad del Kardex


    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-5.mb-3.mb-lg-0.p-0
        img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t4/img13.png', alt='')
      .col-lg-7
        .row.justify-content-center.align-items-center.bg2.p-4
          .col-lg-12
            p El saldo se obtiene mediante la relación:
            p #[b Sf = Si + E − S]
            p Donde:
            ul.lista-ul--color
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Sf] corresponde al saldo final.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b Si] representa el saldo inicial.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b E] corresponde a las entradas del periodo.
              li.d-flex.mb-1
                i.fas.fa-angle-right3
                p.mb-0 #[b S] representa las salidas del periodo.

    p Un saldo negativo indica que se registró una salida superior a la existencia disponible. Esta condición no debe normalizarse mediante un ajuste automático; requiere revisar fechas, unidades, documentos pendientes, duplicación de movimientos y transferencias no recibidas.

    p El registro debe mantener la misma unidad base en todos los movimientos. Si una recepción se consigna en cajas y el consumo en unidades sin aplicar el factor correspondiente, el saldo pierde significado. También debe evitarse registrar como consumo el total entregado al área productiva cuando parte del material retorna como sobrante utilizable.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Trazabilidad

    p La trazabilidad permite seguir la historia, aplicación, ubicación y transformación de una existencia. En confección debe operar en dos direcciones:

    .row.justify-content-center.align-items-center.mb-3
      .col-lg-6.mb-3 
        img(src='@/assets/curso/temas/t4/ico.svg', alt='')
      .col-lg-6.mb-3
        img(src='@/assets/curso/temas/t4/ico1.svg', alt='')

    p La norma ISO 22095:2020 proporciona un marco general para diseñar y administrar cadenas de custodia aplicables a materiales y productos. El estándar GS1 de trazabilidad organiza el seguimiento mediante identificaciones, eventos críticos y datos asociados que deben capturarse durante el flujo físico (ISO, 2020; GS1, 2017). 


    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Eventos e información para la trazabilidad del inventario

   
    TabsC.color-primario
      .row.justify-content-center.align-items-center.p-4(titulo="Recepción e inspección")
        .col-lg-5.mb-3.mb-lg-0
          img.w-100(src='@/assets/curso/temas/t4/1.png', alt='')
        .col-lg-7
          ul.lista-ul--color
            li.d-flex.mb-3
              i.fas.fa-angle-right3
              div
                p.mb-0 #[b Recepción]
                p.mb-0 #[b Información que debe conservarse:] proveedor, documento, fecha, código, lote, cantidad, unidad y condición.
                p.mb-0 #[b Relación esperada:] vincula la existencia recibida con su origen.
            li.d-flex.mb-3
              i.fas.fa-angle-right3
              div
                p.mb-0 #[b Inspección]
                p.mb-0 #[b Información que debe conservarse:] resultado, responsable, fecha, cantidad aceptada, retenida o rechazada.
                p.mb-0 #[b Relación esperada:] determina el estado de disponibilidad.

      .row.justify-content-center.align-items-center.p-4(titulo="Almacenamiento y reserva")
        .col-lg-5.mb-3.mb-lg-0
          img.w-100(src='@/assets/curso/temas/t4/2.png', alt='')
        .col-lg-7
          ul.lista-ul--color
            li.d-flex.mb-3
              i.fas.fa-angle-right3
              div
                p.mb-0 #[b Almacenamiento]
                p.mb-0 #[b Información que debe conservarse:] ubicación, lote, cantidad y condiciones particulares.
                p.mb-0 #[b Relación esperada:] permite localizar físicamente la existencia.
            li.d-flex.mb-3
              i.fas.fa-angle-right3
              div
                p.mb-0 #[b Reserva]
                p.mb-0 #[b Información que debe conservarse:] orden, pedido, cantidad y fecha.
                p.mb-0 #[b Relación esperada:] evita asignar la misma existencia a necesidades diferentes.

      .row.justify-content-center.align-items-center.p-4(titulo="Producción y movimientos internos")
        .col-lg-5.mb-3.mb-lg-0
          img.w-100(src='@/assets/curso/temas/t4/3.png', alt='')
        .col-lg-7
          ul.lista-ul--color
            li.d-flex.mb-3
              i.fas.fa-angle-right3
              div
                p.mb-0 #[b Entrega a producción]
                p.mb-0 #[b Información que debe conservarse:] orden, área, lote, cantidad, unidad y responsable.
                p.mb-0 #[b Relación esperada:] relaciona el material con el proceso de transformación.
            li.d-flex.mb-3
              i.fas.fa-angle-right3
              div
                p.mb-0 #[b Transformación]
                p.mb-0 #[b Información que debe conservarse:] materiales consumidos, cantidades obtenidas, desperdicios y lote resultante.
                p.mb-0 #[b Relación esperada:] conecta las entradas con el producto en proceso o terminado.
            li.d-flex.mb-3
              i.fas.fa-angle-right3
              div
                p.mb-0 #[b Transferencia]
                p.mb-0 #[b Información que debe conservarse:] ubicación de origen, ubicación de destino, cantidad y responsables.
                p.mb-0 #[b Relación esperada:] mantiene continuidad durante el desplazamiento interno.

      .row.justify-content-center.align-items-center(titulo="Liberación, despacho y devolución")
        .col-lg-4.mb-3.mb-lg-0
          img.w-100(src='@/assets/curso/temas/t4/4.png', alt='')
        .col-lg-7
          ul.lista-ul--color
            li.d-flex.mb-3
              i.fas.fa-angle-right3
              div
                p.mb-0 #[b Liberación]
                p.mb-0 #[b Información que debe conservarse:] resultado de verificación, cantidad conforme y autorización.
                p.mb-0 #[b Relación esperada:] habilita el producto para almacenamiento o despacho.
            li.d-flex.mb-3
              i.fas.fa-angle-right3
              div
                p.mb-0 #[b Despacho]
                p.mb-0 #[b Información que debe conservarse:] cliente o destino, lote, cantidad, documento y unidad logística.
                p.mb-0 #[b Relación esperada:] permite localizar las salidas asociadas con cada lote.
            li.d-flex.mb-3
              i.fas.fa-angle-right3
              div
                p.mb-0 #[b Devolución]
                p.mb-0 #[b Información que debe conservarse:] origen, motivo, cantidad, condición y decisión.
                p.mb-0 #[b Relación esperada:] conserva la historia de la existencia reintegrada.

    figcaption.mb-4 Fuentes: GS1 (2017) e ISO (2020).

    p El código de lote no tiene que describir todas las características del producto. Su función principal consiste en enlazar la unidad física con los datos conservados en el sistema. Incluir demasiada información dentro del código puede generar estructuras difíciles de mantener. GS1 diferencia la identificación de la referencia, el lote y la unidad serializada, lo cual permite seleccionar el nivel de granularidad requerido (GS1, 2017). 

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Diferencias y márgenes de error


    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
      .col-lg-5.p-0
        img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t4/img15.png', alt='')
      .col-lg-7.bg2.p-4
        p La diferencia de inventario se obtiene al comparar la cantidad física con la cantidad registrada:

        p #[b Diferencia de inventario]
        p #[b D = Qf - Qr]

        p Donde:
        ul.lista-ul--color
          li.d-flex.mb-1
            i.fas.fa-angle-right3
            p.mb-0 #[b D] corresponde a la diferencia.
          li.d-flex.mb-1
            i.fas.fa-angle-right3
            p.mb-0 #[b Qf] representa la cantidad física.
          li.d-flex.mb-1
            i.fas.fa-angle-right3
            p.mb-0 #[b Qr] corresponde a la cantidad registrada.

        p Una diferencia positiva indica una existencia física superior al registro; una diferencia negativa evidencia un faltante. Para expresar su magnitud relativa puede aplicarse:

        p #[b Porcentaje de error en el inventario]
        p #[b E% = (Qf - Qr) / Qr × 100]

      .col-12
        p.mt-3 El resultado utiliza el valor absoluto para mostrar el tamaño de la diferencia, sin compensar faltantes con sobrantes. Cuando el saldo registrado sea cero, esta fórmula no debe aplicarse; la existencia encontrada se investiga como un movimiento no registrado.


    .row.justify-content-center.align-items-stretch.mb-4(data-aos="zoom-in-left")
      .col-lg-3.col-md-4.p-0
        img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t4/img16.png', alt='')
      .col-lg-9
        .row.justify-content-center.align-items-center.mb-3
          .col-lg-5.col-md-4.p-0
            img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t4/img17.svg', alt='')

          .col-lg-6.col-md-4.bg4.p-4
            p La exactitud de registros puede determinarse mediante:
            p #[b Porcentaje de exactitud del inventario]
            p #[b Exactitud = (Referencias dentro de la tolerancia / Referencias verificadas) × 100]
        p La tolerancia debe definirse antes del conteo y considerar la naturaleza del artículo, la unidad, el método de medición y el riesgo asociado. No representa una autorización para aceptar pérdidas. En elementos controlados por unidad, referencias críticas o lotes que sustentan la trazabilidad, puede establecerse una tolerancia nula. En materiales medidos por longitud o masa pueden existir diferencias asociadas con resolución instrumental, humedad, tensión o redondeo.


    .cajon.color-acento-contenido.p-4.mb-4
      .h5 Distinción técnica
      p.mb-0 La tolerancia operativa establece el límite aceptable para una diferencia; la incertidumbre de medición expresa la dispersión asociada con el resultado; y la pérdida de inventario representa una disminución que debe explicarse. Estos conceptos no deben utilizarse como equivalentes.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Causas frecuentes de diferencias de inventario y controles asociados


    AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="zoom-in-left")
      .row.justify-content-center(titulo="Unidad incorrecta")
        .col-lg-5.mb-2.mb-md-0
          p #[b Manifestación:] recepción en cajas y consumo en unidades sin conversión.
          p #[b Control requerido:] definir unidad base y controlar los factores de presentación.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t4/012.png', alt='')

      .row.justify-content-center(titulo="Movimiento no registrado")
        .col-lg-5.mb-2.mb-md-0
          p #[b Manifestación:] existencia trasladada o consumida sin documento.
          p #[b Control requerido:] registrar cada movimiento en el momento de su ejecución.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t4/01.png', alt='')

      .row.justify-content-center(titulo="Error de corte")
        .col-lg-5.mb-2.mb-md-0
          p #[b Manifestación:] movimientos físicos incluidos en periodos diferentes del registro.
          p #[b Control requerido:] establecer fecha y hora de cierre para el conteo.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t4/02.png', alt='')

      .row.justify-content-center(titulo="Lote o ubicación incorrectos")
        .col-lg-5.mb-2.mb-md-0
          p #[b Manifestación:] cantidad total correcta, pero asignada a otro lote o lugar.
          p #[b Control requerido:] contar por código, lote, estado y ubicación.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t4/03.png', alt='')

      .row.justify-content-center(titulo="Remanente considerado completo")
        .col-lg-5.mb-2.mb-md-0
          p #[b Manifestación:] cono o rollo abierto registrado con su cantidad inicial.
          p #[b Control requerido:] medir o estimar con un método validado y registrar el saldo residual.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t4/04.png', alt='')

      .row.justify-content-center(titulo="Conversión no actualizada")
        .col-lg-5.mb-2.mb-md-0
          p #[b Manifestación:] presentación comercial diferente de la configurada.
          p #[b Control requerido:] verificar el factor en cada cambio de proveedor o empaque.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t4/05.png', alt='')

      .row.justify-content-center(titulo="Producto en proceso duplicado")
        .col-lg-5.mb-2.mb-md-0
          p #[b Manifestación:] la misma unidad aparece en dos etapas simultáneamente.
          p #[b Control requerido:] registrar transferencias entre estados sin generar cantidades adicionales.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t4/06.png', alt='')

      .row.justify-content-center(titulo="Desperdicio no reportado")
        .col-lg-5.mb-2.mb-md-0
          p #[b Manifestación:] consumo superior al esperado sin movimiento de baja.
          p #[b Control requerido:] identificar, cuantificar y autorizar desperdicios y daños.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t4/07.png', alt='')

      .row.justify-content-center(titulo="Devolución pendiente")
        .col-lg-5.mb-2.mb-md-0
          p #[b Manifestación:] material retornado físicamente, pero no reintegrado al sistema.
          p #[b Control requerido:] emitir el documento de devolución y verificar su recepción.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t4/08.png', alt='')

      .row.justify-content-center(titulo="Mezcla de inventario retenido")
        .col-lg-5.mb-2.mb-md-0
          p #[b Manifestación:] existencia bloqueada incluida como disponible.
          p #[b Control requerido:] segregar físicamente y controlar el estado en el sistema.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t4/09.png', alt='')

      .row.justify-content-center(titulo="Error de medición")
        .col-lg-5.mb-2.mb-md-0
          p #[b Manifestación:] diferencias recurrentes en longitud o masa.
          p #[b Control requerido:] verificar instrumento, método, resolución y condiciones de medición.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t4/010.png', alt='')

      .row.justify-content-center(titulo="Error de digitación")
        .col-lg-5.mb-2.mb-md-0
          p #[b Manifestación:] cantidades invertidas, duplicadas o asignadas a otra referencia.
          p #[b Control requerido:] aplicar validaciones, revisión y trazabilidad del usuario.
        .col-lg-6.col-md-9
          figure
            img(src='@/assets/curso/temas/t4/011.png', alt='')

   
    figcaption.mb-3 Fuentes: BPIM (2026), Mercado (2007), Wild (2004, 2018) e ISO (2022b).

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Tratamiento de las diferencias

    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-5.mb-3.col-md-8.p-0.col-10
        figure
          img.w-100(src='@/assets/curso/temas/t4/img20.png', alt='')
      .col-lg-7

            p El ajuste de inventario constituye el resultado de una investigación, no su punto de partida. Antes de modificar el saldo deben revisarse movimientos pendientes, documentos duplicados, unidades, lotes, ubicaciones, reservas, devoluciones y cortes de fecha. Si la diferencia persiste, se registra la causa confirmada o, cuando no pueda determinarse, la condición de causa no identificada.
            p Las diferencias repetitivas requieren acciones sobre el proceso que las origina. Aumentar la frecuencia de conteo puede detectar el problema con mayor rapidez, pero no corrige por sí mismo errores de entrega, conversión, registro o segregación. La mejora debe concentrarse en el movimiento donde se pierde la correspondencia entre la existencia física y el sistema.
            p La conciliación final debe conservar cantidad anterior, cantidad física, diferencia, unidad, valoración técnica de la causa, autorización y saldo ajustado. De este modo, el Kardex mantiene utilidad como registro operativo y como soporte para reconstruir la trayectoria de los materiales y productos.
       
































</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
