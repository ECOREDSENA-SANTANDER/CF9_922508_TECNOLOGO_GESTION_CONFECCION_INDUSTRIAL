<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 1
        h1 Recursos técnicos de confección

      .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-9.p-0
          img(src='@/assets/curso/temas/t1/img01.png', alt='')
        .col-lg-7
          .row.justify-content-center
            .col-lg-2.mb-3.col-4.col-md-2
              img(src='@/assets/curso/temas/t1/img02.svg', alt='')
            .col-lg-10
              p Los recursos técnicos utilizados en confección comprenden la máquina, el sistema de accionamiento, los mecanismos formadores de puntada, los dispositivos de alimentación, los elementos de corte, los aditamentos, los controles electrónicos y los instrumentos empleados para verificar el funcionamiento. Su caracterización exige analizar el conjunto como una unidad técnica, debido a que el desempeño de una costura depende de la interacción entre el equipo, la aguja, el hilo, el material, la operación y los parámetros establecidos.
          p La denominación comercial de una máquina no resulta suficiente para determinar su capacidad productiva. También deben reconocerse la clase de puntada que forma, el sistema de alimentación, el número de agujas e hilos, el tipo de enlazador o garfio, el sistema de lubricación, el intervalo de velocidad, la longitud de puntada disponible y los dispositivos complementarios instalados. La clasificación de las puntadas facilita esta identificación porque establece una terminología común para describir su formación y estructura (International Organization for Standardization [ISO], 1991). 

      p Desde una perspectiva funcional, la máquina industrial convierte el movimiento suministrado por el motor en una secuencia coordinada de acciones mecánicas. La aguja conduce el hilo a través del material; el garfio o el enlazador captura el bucle; el mecanismo de alimentación desplaza las capas; el tirahílos controla la entrega y recuperación del hilo; y el prensatelas mantiene el material en contacto con los elementos de transporte. Cuando una de estas relaciones se modifica, pueden aparecer saltos de puntada, roturas de hilo, variaciones en la longitud, fruncimiento, desplazamiento entre capas o deterioro del material (Nayak & Padhye, 2015).

      separador
      #t_1_1.titulo-segundo.mb-4(data-aos="zoom-in-left")
        h2 1.1  Objetivos y alcance

      .row.justify-content-center.mb-3.bg2.g-0(data-aos="zoom-in-left")
        .col-lg-5.p-0
          img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t1/img03.png', alt='')
        .col-lg-7
          .row.mb-0.p-4
            .col-lg-2.mb-3.col-4.col-md-3
              img.wid15(src='@/assets/curso/temas/t1/img04.svg', alt='')
            .col-lg-12
              p El mecanismo de formación de puntada está determinado por la arquitectura de cada máquina. En una máquina de puntada recta de doble pespunte, la aguja y el garfio enlazan el hilo superior con el hilo de la bobina. En las máquinas de cadeneta, sobrehilado o recubrimiento intervienen uno o varios enlazadores, cuya trayectoria debe coincidir con la posición de la aguja y con la entrega de hilo. Por esta razón, dos equipos que realizan operaciones visualmente semejantes pueden requerir configuraciones, agujas, enhebrados y relaciones de sincronización diferentes.

      p Los gráficos de costura permiten reconocer esta arquitectura sin depender exclusivamente de la apariencia externa del equipo. En ellos se representan el recorrido de los hilos, la penetración de las agujas, el entrelazamiento producido y la posición relativa de las puntadas respecto del borde o de la unión. Su lectura facilita la comprobación de que la máquina instalada corresponde a la especificación técnica de la operación, especialmente cuando intervienen puntadas combinadas o configuraciones de varias agujas.

      .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Relación funcional de los principales mecanismos de una máquina de confección

      AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")
        .row.justify-content-center(titulo="Accionamiento y transmisión")
          .col-lg-6.mb-2.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Función técnica:] proporciona y transmite el movimiento requerido por el cabezal, mediante motor, polea, correa, eje o accionamiento directo.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Relación crítica:] velocidad, sentido de giro, respuesta del pedal y correspondencia entre motor y cabezal.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p #[b Manifestación posible de una desviación:] arranque inestable, pérdida de potencia, vibración, calentamiento o velocidad distinta de la programada.
          .col-lg-5.col-md-9
            figure
              img(src='@/assets/curso/temas/t1/01.png', alt='')
     
        .row.justify-content-center(titulo="Barra de aguja y aguja")
          .col-lg-6.mb-2.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Función técnica:] conduce el hilo a través del material y forma el bucle que será capturado por el garfio o el enlazador.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Relación crítica:] sistema, calibre, punta, orientación, altura y trayectoria de la aguja.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p #[b Manifestación posible de una desviación:] daño del material, puntadas saltadas, rotura de hilo, desviación de la costura o fractura de la aguja.
          .col-lg-5.col-md-9
            figure
              img(src='@/assets/curso/temas/t1/02.png', alt='')

        .row.justify-content-center(titulo="Garfio o lanzadera")
          .col-lg-6.mb-2.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Función técnica:] captura el bucle del hilo de aguja y lo enlaza con el hilo contenido en la bobina.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Relación crítica:] distancia respecto de la aguja, momento de captura, altura y estado superficial.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p #[b Manifestación posible de una desviación:] falla en la formación de puntada, ruido, corte del hilo o contacto entre piezas.
          .col-lg-5.col-md-9
            figure
              img(src='@/assets/curso/temas/t1/03.png', alt='')

        .row.justify-content-center(titulo="Enlazadores")
          .col-lg-6.mb-2.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Función técnica:] forman puntadas de cadeneta, sobrehilado o recubrimiento mediante la interacción coordinada con las agujas y los demás hilos.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Relación crítica:] trayectoria, amplitud de movimiento, separación, temporización y entrega de hilo.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p #[b Manifestación posible de una desviación:] bucles irregulares, puntadas incompletas, saltos o roturas frecuentes.
          .col-lg-5.col-md-9
            figure
              img(src='@/assets/curso/temas/t1/04.png', alt='')

        .row.justify-content-center(titulo="Tirahilos y guías")
          .col-lg-6.mb-2.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Función técnica:] entrega el hilo durante la penetración y recupera el excedente al cerrar la puntada.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Relación crítica:] recorrido, posición de las guías, cantidad de hilo suministrada y ausencia de fricción anormal.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p #[b Manifestación posible de una desviación:] puntada floja, tensión fluctuante, formación irregular del bucle o rotura de hilo.
          .col-lg-5.col-md-9
            figure
              img(src='@/assets/curso/temas/t1/05.png', alt='')

        .row.justify-content-center(titulo="Dispositivos de tensión")
          .col-lg-6.mb-2.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Función técnica:] regulan la resistencia aplicada al paso de cada hilo durante la formación de la puntada.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Relación crítica:] enhebrado, presión de discos, compensadores y equilibrio entre los hilos.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p #[b Manifestación posible de una desviación:] fruncimiento, hilo visible en la cara incorrecta, bucles flojos o costura rígida.
          .col-lg-5.col-md-9
            figure
              img(src='@/assets/curso/temas/t1/06.png', alt='')

        .row.justify-content-center(titulo="Alimentación")
          .col-lg-6.mb-2.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Función técnica:] desplaza el material según la longitud de puntada y la relación de transporte establecidas.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Relación crítica:] altura, inclinación y temporización de los dientes; presión del prensatelas y relación diferencial.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p #[b Manifestación posible de una desviación:] longitud irregular, deslizamiento de capas, ondulación, estiramiento o fruncimiento no previsto.
          .col-lg-5.col-md-9
            figure
              img(src='@/assets/curso/temas/t1/07.png', alt='')

        .row.justify-content-center(titulo="Prensatelas")
          .col-lg-6.mb-2.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Función técnica:] mantiene el material estable sobre la placa y permite que el transporte actúe de manera controlada.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Relación crítica:] presión, altura, alineación, superficie de contacto y compatibilidad con el aditamento.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p #[b Manifestación posible de una desviación:] marcas, desplazamiento, dificultad de alimentación o deformación de materiales sensibles.
          .col-lg-5.col-md-9
            figure
              img(src='@/assets/curso/temas/t1/08.png', alt='')

        .row.justify-content-center(titulo="Cuchillas y mecanismos de corte")
          .col-lg-6.mb-2.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Función técnica:] recortan el borde, separan el hilo o controlan el ancho de costura, según la configuración del equipo.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Relación crítica:] altura, solapamiento, filo, alineación y momento de actuación.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p #[b Manifestación posible de una desviación:] corte incompleto, borde irregular, daño del tejido o variación del ancho.
          .col-lg-5.col-md-9
            figure
              img(src='@/assets/curso/temas/t1/09.png', alt='')

        .row.justify-content-center(titulo="Lubricación")
          .col-lg-6.mb-2.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Función técnica:] reduce la fricción y la temperatura en los puntos móviles del cabezal.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Relación crítica:] nivel, viscosidad, circulación, limpieza y cantidad suministrada.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p #[b Manifestación posible de una desviación:] desgaste acelerado, calentamiento, ruido, agarrotamiento o contaminación del producto.
          .col-lg-5.col-md-9
            figure
              img(src='@/assets/curso/temas/t1/010.png', alt='')

        .row.justify-content-center(titulo="Control electrónico y sensores")
          .col-lg-6.mb-2.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Función técnica:] gestiona velocidad, posicionamiento de aguja, remate, corte de hilo y otras funciones programables.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p.mb-0 #[b Relación crítica:] configuración, señales de sensores, parámetros del motor y compatibilidad de los dispositivos.
              li.d-flex.mb-0
                i.fas.fa-angle-right2
                p #[b Manifestación posible de una desviación:] activación fuera de secuencia, error de posicionamiento, detención inesperada o función automática incompleta.
          .col-lg-5.col-md-9
            figure
              img(src='@/assets/curso/temas/t1/011.png', alt='')

      .cajon.color-acento-contenido.p-4.mb-4
        h4 Criterio técnico de caracterización
        p.mb-0 La función de una máquina no debe deducirse únicamente de su nombre genérico. Es necesario comprobar la clase de puntada, el tipo de alimentación, la configuración de agujas e hilos y los dispositivos instalados. Una máquina de sobrehilado de tres hilos, por ejemplo, no ofrece la misma estructura de costura ni responde a los mismos requerimientos que una configuración de seguridad formada por puntadas combinadas. 

      .row.justify-content-center.mb-5
        .col-lg-8.mb-3 
          p.bg3.p-4 El sistema de alimentación merece una revisión particular porque determina la manera en que las capas avanzan bajo el prensatelas. El transporte inferior, ejecutado por los dientes de arrastre, resulta habitual en operaciones generales; sin embargo, puede ser insuficiente cuando existen materiales deslizantes, espesores variables o un número elevado de capas. Los sistemas de aguja transportadora, doble transporte, triple transporte o alimentación diferencial incorporan movimientos adicionales para reducir desplazamientos o controlar el estiramiento.
          p En tejido de punto, el transporte diferencial permite modificar la relación de avance entre los dientes anteriores y posteriores. Su regulación puede compensar la tendencia del material a ondularse, estirarse o fruncirse durante el sobrehilado. No obstante, el resultado también depende de la presión del prensatelas, la longitud de puntada, la tensión de los hilos y las propiedades elásticas del tejido. El manual de la serie MO-6800S, por ejemplo, relaciona expresamente la longitud de puntada con el material y el transporte diferencial, lo que evidencia que estos parámetros no deben ajustarse como variables independientes (JUKI Corporation, 2016). 
        .col-lg-4
          img(src='@/assets/curso/temas/t1/img05.png', alt='')

      separador
      #t_1_2.titulo-segundo.mb-4(data-aos="zoom-in-left")
        h2 1.2 Parámetros de operación

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-5.mb-3 
          img(src='@/assets/curso/temas/t1/img06.png', alt='')
        .col-lg-7 
          p Los parámetros de operación establecen las condiciones bajo las cuales la máquina ejecuta una costura. Su determinación parte de la especificación del producto, pero debe validarse mediante una muestra elaborada con el material, el hilo, la aguja, el número de capas y el aditamento previstos. Una configuración aceptable en una referencia puede producir resultados diferentes cuando cambia el gramaje, la composición, el acabado superficial o la elasticidad del material.
          p No existe un valor universal de velocidad, presión, tensión o calibre de aguja aplicable a todas las operaciones. Cada ajuste debe mantenerse dentro del intervalo permitido por el fabricante y, simultáneamente, responder a los requisitos del producto. La velocidad nominal del equipo representa un límite técnico; no equivale necesariamente a la velocidad conveniente para una operación específica. Curvas cerradas, costuras de precisión, materiales sensibles al calor o ensambles con cambios bruscos de espesor pueden exigir una velocidad inferior.

      .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Parámetros técnicos que intervienen en la operación de costura

      TabsC.color-primario
        .py-3.py-md-4(titulo="Velocidad y puntada")
          .row.justify-content-center
            .col-md-4
              figure
                img(src='@/assets/curso/temas/t1/1.png', alt='')
            .col-md-7.mb-4.mb-md-0 
              ul.lista-ul--color
                li.d-flex.mb-3
                  i.fas.fa-angle-right3
                  div
                    p.mb-0 #[b Velocidad de costura]
                    p.mb-0 #[b Incidencia sobre el proceso:] influye en la frecuencia de penetración, la generación de calor, la estabilidad del hilo y la capacidad de control de la operación.
                    p.mb-0 #[b Criterio de regulación:] debe limitarse según el modelo, la complejidad de la operación, el material, el hilo y la calidad requerida.
                    p.mb-0 #[b Riesgo de una configuración inadecuada:] sobrecalentamiento de la aguja, daño térmico, rotura de hilo, pérdida de precisión o desgaste acelerado.

                li.d-flex.mb-0
                  i.fas.fa-angle-right3
                  div
                    p.mb-0 #[b Longitud o densidad de puntada]
                    p.mb-0 #[b Incidencia sobre el proceso:] define el número de penetraciones por unidad de longitud y modifica la apariencia, la flexibilidad y el comportamiento de la unión.
                    p.mb-0 #[b Criterio de regulación:] se establece con base en la ficha técnica, el tipo de puntada, la resistencia requerida y la susceptibilidad del material.
                    p.mb-0 #[b Riesgo de una configuración inadecuada:] perforación excesiva, costura débil, fruncimiento, rigidez o apariencia fuera de especificación.

        .py-3.py-md-4(titulo="Hilos y agujas")
          .row.justify-content-center
            .col-md-4
              figure
                img(src='@/assets/curso/temas/t1/2.png', alt='')
            .col-md-7.mb-4.mb-md-0
              ul.lista-ul--color
                li.d-flex.mb-3
                  i.fas.fa-angle-right3
                  div
                    p.mb-0 #[b Tensión de los hilos]
                    p.mb-0 #[b Incidencia sobre el proceso:] controla la posición y el equilibrio de los entrelazamientos dentro o alrededor del material.
                    p.mb-0 #[b Criterio de regulación:] debe ajustarse por cada recorrido de hilo y comprobarse en ambas caras de la muestra.
                    p.mb-0 #[b Riesgo de una configuración inadecuada:] bucles flojos, hilo expuesto, fruncimiento, rotura o deformación de la unión.

                li.d-flex.mb-3
                  i.fas.fa-angle-right3
                  div
                    p.mb-0 #[b Sistema y calibre de aguja]
                    p.mb-0 #[b Incidencia sobre el proceso:] determina la compatibilidad geométrica con la máquina, el diámetro de penetración y el espacio disponible para el hilo.
                    p.mb-0 #[b Criterio de regulación:] se selecciona según el sistema especificado por el fabricante, el hilo, la estructura y el espesor del material.
                    p.mb-0 #[b Riesgo de una configuración inadecuada:] daño de fibras, rotura de aguja, saltos de puntada, desviación o contacto con el garfio.

                li.d-flex.mb-0
                  i.fas.fa-angle-right3
                  div
                    p.mb-0 #[b Punta de la aguja]
                    p.mb-0 #[b Incidencia sobre el proceso:] modifica la manera en que la aguja penetra o separa las fibras del material.
                    p.mb-0 #[b Criterio de regulación:] debe corresponder a la estructura del tejido, su densidad y la naturaleza de las fibras.
                    p.mb-0 #[b Riesgo de una configuración inadecuada:] corte de hilos, agujeros visibles, carreras en tejido de punto o penetración deficiente.      
     
        .py-3.py-md-4(titulo="Alimentación y transporte")
          .row.justify-content-center
            .col-md-4
              figure
                img(src='@/assets/curso/temas/t1/3.png', alt='')
            .col-md-7.mb-4.mb-md-0
              ul.lista-ul--color
                li.d-flex.mb-3
                  i.fas.fa-angle-right3
                  div
                    p.mb-0 #[b Presión del prensatelas]
                    p.mb-0 #[b Incidencia sobre el proceso:] mantiene el contacto entre material y transporte sin impedir el avance.
                    p.mb-0 #[b Criterio de regulación:] se regula con la menor presión que permita una alimentación estable y uniforme.
                    p.mb-0 #[b Riesgo de una configuración inadecuada:] marcas, estiramiento, deslizamiento entre capas, arrastre insuficiente o variación de la puntada.

                li.d-flex.mb-3
                  i.fas.fa-angle-right3
                  div
                    p.mb-0 #[b Relación de transporte diferencial]
                    p.mb-0 #[b Incidencia sobre el proceso:] regula el avance relativo entre los elementos de alimentación.
                    p.mb-0 #[b Criterio de regulación:] se ajusta mediante muestra, considerando elasticidad, recuperación, número de capas y efecto requerido.
                    p.mb-0 #[b Riesgo de una configuración inadecuada:] ondulación, estiramiento, fruncimiento o desajuste dimensional.

                li.d-flex.mb-0
                  i.fas.fa-angle-right3
                  div
                    p.mb-0 #[b Altura y temporización del transporte]
                    p.mb-0 #[b Incidencia sobre el proceso:] determinan el contacto y el momento de desplazamiento del material dentro del ciclo de costura.
                    p.mb-0 #[b Criterio de regulación:] se verifican con las cotas y posiciones definidas para el modelo de máquina.
                    p.mb-0 #[b Riesgo de una configuración inadecuada:] retroceso, longitud variable, marcas, ruido o contacto con otros mecanismos.
  
        .py-3.py-md-4(titulo="Costura y lubricación")
          .row.justify-content-center
            .col-md-4
              figure
                img(src='@/assets/curso/temas/t1/4.png', alt='')
            .col-md-7.mb-4.mb-md-0
              ul.lista-ul--color
                li.d-flex.mb-3
                  i.fas.fa-angle-right3
                  div
                    p.mb-0 #[b Ancho de costura o sobrehilado]
                    p.mb-0 #[b Incidencia sobre el proceso:] define la porción de material contenida por la puntada y la posición del recorte.
                    p.mb-0 #[b Criterio de regulación:] se establece según el margen de costura, la ficha técnica y la configuración de cuchillas y guías.
                    p.mb-0 #[b Riesgo de una configuración inadecuada:] exceso de recorte, borde descubierto, variación dimensional o cobertura insuficiente.

                li.d-flex.mb-0
                  i.fas.fa-angle-right3
                  div
                    p.mb-0 #[b Lubricación]
                    p.mb-0 #[b Incidencia sobre el proceso:] controla la fricción, la temperatura y el desgaste de los componentes móviles.
                    p.mb-0 #[b Criterio de regulación:] debe respetar el tipo de lubricante, nivel, frecuencia y cantidad indicados por el fabricante.
                    p.mb-0 #[b Riesgo de una configuración inadecuada:] contaminación, calentamiento, desgaste, ruido o bloqueo del mecanismo.

      p La densidad de puntada puede expresarse como puntadas por centímetro o puntadas por pulgada. Cuando se conoce el número de puntadas contenidas en una longitud medida, se aplica la siguiente relación:














  </template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
