<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 1
        h1 Recursos técnicos de confección

      .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-8.p-0.col-10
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

      p(data-aos="zoom-in-left") Los gráficos de costura permiten reconocer esta arquitectura sin depender exclusivamente de la apariencia externa del equipo. En ellos se representan el recorrido de los hilos, la penetración de las agujas, el entrelazamiento producido y la posición relativa de las puntadas respecto del borde o de la unión. Su lectura facilita la comprobación de que la máquina instalada corresponde a la especificación técnica de la operación, especialmente cuando intervienen puntadas combinadas o configuraciones de varias agujas.

      .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Relación funcional de los principales mecanismos de una máquina de confección

      AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="zoom-in-left")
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

      .cajon.color-acento-contenido.p-4.mb-4(data-aos="zoom-in-left")
        h4 Criterio técnico de caracterización
        p.mb-0 La función de una máquina no debe deducirse únicamente de su nombre genérico. Es necesario comprobar la clase de puntada, el tipo de alimentación, la configuración de agujas e hilos y los dispositivos instalados. Una máquina de sobrehilado de tres hilos, por ejemplo, no ofrece la misma estructura de costura ni responde a los mismos requerimientos que una configuración de seguridad formada por puntadas combinadas. 

      .row.justify-content-center.mb-5(data-aos="zoom-in-left")
        .col-lg-8.mb-3 
          p.bg3.p-4 El sistema de alimentación merece una revisión particular porque determina la manera en que las capas avanzan bajo el prensatelas. El transporte inferior, ejecutado por los dientes de arrastre, resulta habitual en operaciones generales; sin embargo, puede ser insuficiente cuando existen materiales deslizantes, espesores variables o un número elevado de capas. Los sistemas de aguja transportadora, doble transporte, triple transporte o alimentación diferencial incorporan movimientos adicionales para reducir desplazamientos o controlar el estiramiento.
          p En tejido de punto, el transporte diferencial permite modificar la relación de avance entre los dientes anteriores y posteriores. Su regulación puede compensar la tendencia del material a ondularse, estirarse o fruncirse durante el sobrehilado. No obstante, el resultado también depende de la presión del prensatelas, la longitud de puntada, la tensión de los hilos y las propiedades elásticas del tejido. El manual de la serie MO-6800S, por ejemplo, relaciona expresamente la longitud de puntada con el material y el transporte diferencial, lo que evidencia que estos parámetros no deben ajustarse como variables independientes (JUKI Corporation, 2016). 
        .col-lg-4.col-9.col-md-8
          img(src='@/assets/curso/temas/t1/img05.png', alt='')

      separador
      #t_1_2.titulo-segundo.mb-4(data-aos="zoom-in-left")
        h2 1.2 Parámetros de operación

      .row.justify-content-center.align-items-center.mb-4(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-10
          img(src='@/assets/curso/temas/t1/img06.png', alt='')
        .col-lg-7 
          p Los parámetros de operación establecen las condiciones bajo las cuales la máquina ejecuta una costura. Su determinación parte de la especificación del producto, pero debe validarse mediante una muestra elaborada con el material, el hilo, la aguja, el número de capas y el aditamento previstos. Una configuración aceptable en una referencia puede producir resultados diferentes cuando cambia el gramaje, la composición, el acabado superficial o la elasticidad del material.
          p No existe un valor universal de velocidad, presión, tensión o calibre de aguja aplicable a todas las operaciones. Cada ajuste debe mantenerse dentro del intervalo permitido por el fabricante y, simultáneamente, responder a los requisitos del producto. La velocidad nominal del equipo representa un límite técnico; no equivale necesariamente a la velocidad conveniente para una operación específica. Curvas cerradas, costuras de precisión, materiales sensibles al calor o ensambles con cambios bruscos de espesor pueden exigir una velocidad inferior.

      .subt.mb-5(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Parámetros técnicos que intervienen en la operación de costura

      TabsC.color-primario(data-aos="zoom-in-left")
        .py-3.py-md-4(titulo="Velocidad y puntada")
          .row.justify-content-center
            .col-md-4.mb-3.col-8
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
            .col-md-4.mb-3.col-8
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
            .col-md-4.mb-3.col-8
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
            .col-md-4.mb-3.col-8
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

      .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
        .col-lg-3.mb-3.col-8.col-md-6
          img(src='@/assets/curso/temas/t1/img07.png', alt='')
        .col-lg-9
          .row.justify-content-center.align-items-center.mb-3.bg4.g-0
            .col-lg-5.p-0
              img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t1/img08.svg', alt='')
            .col-lg-7.p-2
              .row.mb-0
                .col-lg-12
                  br
                  h4 Densidad de puntadas (puntadas/cm) = N / L
                  p Donde:
                  ul.lista-ul--color
                  li.d-flex.mb-3
                    i.fas.fa-angle-right3
                    div
                      p.mb-0 #[b N] corresponde al número de puntadas contadas.
                  li.d-flex.mb-3
                    i.fas.fa-angle-right3
                    div
                      p.mb-3 #[b L] representa la longitud inspeccionada, expresada en centímetros.
                      h5 Longitud de puntada (mm) = 10 / Densidad de puntadas (puntadas/cm)

          p El resultado debe confirmarse sobre la costura real. La compresión del material, el deslizamiento entre capas, el transporte diferencial y la respuesta mecánica del equipo pueden producir diferencias entre el valor configurado y el valor medido.

      .cajon.color-acento-contenido.p-4.mb-4(data-aos="zoom-in-left")
        h5 Control de variables
        p Ante una desviación de calidad, conviene modificar un parámetro por vez y registrar el resultado. Alterar simultáneamente tensión, presión, longitud y transporte impide identificar la causa del cambio y dificulta recuperar la configuración anterior.

      .row.justify-content-center.mb-5
        .col-lg-8.mb-3 
          p.bg3.p-4 La tensión del hilo debe evaluarse a partir de la estructura de la puntada, no de la posición física de una perilla. En máquinas de doble pespunte se busca que el entrelazamiento permanezca dentro del espesor de la unión. En máquinas de sobrehilado o recubrimiento, cada hilo cumple una función distinta; por ello, las tensiones se regulan individualmente hasta obtener cobertura, elasticidad y estabilidad sin comprimir el borde. La documentación oficial de la serie MO-6800S señala que el ajuste depende, entre otros factores, del tipo y espesor del material, la longitud de puntada y el ancho de costura (JUKI Corporation, 2016). 
          p La relación entre aguja e hilo también incide en la estabilidad del proceso. Un calibre excesivo aumenta el tamaño de la perforación y puede deteriorar materiales finos; uno insuficiente restringe el paso del hilo, incrementa la fricción y favorece las roturas. La punta debe responder a la estructura textil: no se selecciona únicamente por el espesor, sino por la forma en que debe penetrar, separar o cortar las fibras. Además, la aguja tiene que corresponder al sistema indicado para el modelo, pues la longitud del talón, la orientación y la geometría de formación del bucle condicionan su relación con el garfio o el enlazador.
        .col-lg-4.col-10.col-md-8
          img(src='@/assets/curso/temas/t1/img08.png', alt='')

      .bloque-texto-g.bg6.p-3.p-sm-4.p-md-5.mb-4(data-aos="zoom-in-left")
        .bloque-texto-g__img(
          :style="{'background-image': `url(${require_src('@/assets/curso/temas/t1/img09.png')})`}"
        )
        .bloque-texto-g__texto.p-4
          p.mb-0 El análisis del trabajo examina cómo se relacionan las operaciones, las tareas, los movimientos, los recursos y las condiciones técnicas que intervienen en la obtención de un resultado productivo. Su propósito no consiste únicamente en describir lo que ocurre, sino en reconocer la función de cada actividad, su ubicación dentro de la secuencia y su contribución a la transformación del producto.

            br
            br
            | En confección industrial, una operación aparentemente sencilla puede integrar preparación de piezas, orientación, posicionamiento, accionamiento de la máquina, control visual, retiro y transferencia. Si estas acciones se observan como un único bloque, resulta difícil identificar dónde se presentan manipulaci

      separador
      #t_1_3.titulo-segundo.mb-4(data-aos="zoom-in-left")
        h2 1.3 Sincronización y calibración

      .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-9.p-0.col-10
          img(src='@/assets/curso/temas/t1/img10.png', alt='')
        .col-lg-7
          .row.justify-content-center
            .col-lg-2.mb-3.col-4.col-md-2
              img(src='@/assets/curso/temas/t1/img11.svg', alt='')
            .col-lg-10
              p La sincronización corresponde a la relación temporal y espacial entre los mecanismos que participan en el ciclo de costura. No se limita a alinear piezas: determina el instante en que la aguja forma el bucle, el garfio o el enlazador lo captura, el tirahílos recupera el hilo y el transporte desplaza el material. Una variación mínima en altura, separación o momento de actuación puede impedir la formación regular de la puntada aun cuando cada elemento funcione de manera independiente.
          p Conviene distinguir la sincronización, el ajuste y la calibración. El ajuste modifica una condición mecánica o electrónica hasta alcanzar el valor prescrito; la sincronización coordina la posición y el movimiento de varios mecanismos. En sentido metrológico, la calibración establece la relación entre las indicaciones de un instrumento y valores de referencia asociados con sus incertidumbres. Por consiguiente, la regulación del garfio respecto de la aguja constituye principalmente una sincronización o un ajuste, mientras que la comprobación de un tacómetro, tensiómetro o instrumento de medición sí puede requerir calibración metrológica (Joint Committee for Guides in Metrology [JCGM], 2012). 

      .subt.mb-5(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Relaciones de sincronización y criterios de comprobación

      .fondo01.mb-4.p-4(data-aos="zoom-in-left")
        .row.justify-content-center.align-items-center
          .col-lg-11
            SlyderF(columnas="col-lg-6 col-xl-4")
              .tarjeta.bg5.p-4
                .row.justify-content-center.mb-3
                  .col-8.col-md-5.col-lg-7
                    img(src='@/assets/curso/temas/t1/1.svg' alt='')
                h4.text-center Aguja y garfio
                p #[b Comprobación requerida:] verificar altura de la barra, instante de captura del bucle, distancia entre la punta del garfio y la aguja, orientación y sistema de aguja.
                p #[b Consecuencia posible de la desviación:] puntadas saltadas, contacto mecánico, daño de la aguja o rotura del hilo.

              .tarjeta.bg5.p-4
                .row.justify-content-center.mb-3
                  .col-8.col-md-5.col-lg-7
                    img(src='@/assets/curso/temas/t1/2.svg' alt='')
                h4.text-center Aguja y enlazador
                p #[b Comprobación requerida:] comprobar trayectoria, separación lateral, cruce, altura y coincidencia con el bucle formado.
                p #[b Consecuencia posible de la desviación:] cadeneta incompleta, bucles irregulares, saltos o colisión entre elementos.

              .tarjeta.bg5.p-4
                .row.justify-content-center.mb-3
                  .col-8.col-md-5.col-lg-7
                    img(src='@/assets/curso/temas/t1/3.svg' alt='')
                h4.text-center Aguja y guardaagujas
                p #[b Comprobación requerida:] confirmar que el protector limite la desviación sin ejercer una presión que altere la trayectoria normal.
                p #[b Consecuencia posible de la desviación:] contacto con el garfio o enlazador, desgaste, falla de formación o rotura de aguja.

              .tarjeta.bg5.p-4
                .row.justify-content-center.mb-3
                  .col-8.col-md-5.col-lg-7
                    img(src='@/assets/curso/temas/t1/4.svg' alt='')
                h4.text-center Aguja y transporte
                p #[b Comprobación requerida:] revisar que los dientes se encuentren en la posición correspondiente durante la penetración y el desplazamiento.
                p #[b Consecuencia posible de la desviación:] desviación de la aguja, avance irregular, daño del material o rotura.

              .tarjeta.bg5.p-4
                .row.justify-content-center.mb-3
                  .col-8.col-md-5.col-lg-7
                    img(src='@/assets/curso/temas/t1/5.svg' alt='')
                h4.text-center Transporte y prensatelas
                p #[b Comprobación requerida:] verificar altura, presión, contacto, paralelismo y libertad de movimiento.
                p #[b Consecuencia posible de la desviación:] deslizamiento entre capas, marcas, longitud irregular o dificultad de avance.

              .tarjeta.bg5.p-4
                .row.justify-content-center.mb-3
                  .col-8.col-md-5.col-lg-7
                    img(src='@/assets/curso/temas/t1/6.svg' alt='')
                h4.text-center Cuchilla superior e inferior
                p #[b Comprobación requerida:] comprobar alineación, filo, solapamiento, altura y capacidad de corte mediante prueba controlada.
                p #[b Consecuencia posible de la desviación:] borde irregular, corte incompleto, exceso de recorte o daño del tejido.

              .tarjeta.bg5.p-4
                .row.justify-content-center.mb-3
                  .col-8.col-md-5.col-lg-7
                    img(src='@/assets/curso/temas/t1/7.svg' alt='')
                h4.text-center Tirahilos y formación de puntada
                p #[b Comprobación requerida:] revisar el momento y la cantidad de entrega y recuperación del hilo durante el ciclo.
                p #[b Consecuencia posible de la desviación:] tensión variable, bucles flojos, rotura del hilo o cierre irregular.

              .tarjeta.bg5.p-4
                .row.justify-content-center.mb-3
                  .col-8.col-md-5.col-lg-7
                    img(src='@/assets/curso/temas/t1/8.svg' alt='')
                h4.text-center Mecanismo de alimentación diferencial
                p #[b Comprobación requerida:] comprobar relación de avance, recorrido, ajuste fino y respuesta sobre una muestra representativa.
                p #[b Consecuencia posible de la desviación:] ondulación, fruncimiento no previsto, estiramiento o variación dimensional.

              .tarjeta.bg5.p-4
                .row.justify-content-center.mb-3
                  .col-8.col-md-5.col-lg-7
                    img(src='@/assets/curso/temas/t1/9.svg' alt='')
                h4.text-center Posicionador de aguja y cortahilos
                p #[b Comprobación requerida:] verificar la posición de parada, la señal de los sensores y la secuencia de actuación.
                p #[b Consecuencia posible de la desviación:] corte incompleto, hilo demasiado corto, interferencia mecánica o parada incorrecta.

      .subt.mb-5(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Secuencia técnica para la puesta a punto

      .row.justify-content-center.align-items-center.mb-4(data-aos="zoom-in-left")
        .col-lg-10
          PasosA.color-primario.mb-5(tipo="n")
            .row.justify-content-center.align-items-center
              .col-md-8.mb-4.mb-md-0
                h4 Identificar el equipo
                p Registrar marca, modelo, subclase, número de serie, tipo de motor y dispositivos instalados.
              .col-md-2.col-8
                figure
                  img(src='@/assets/curso/temas/t1/01.svg', alt='')


            .row.justify-content-center.align-items-center
              .col-md-2.mb-4.mb-md-0.col-8
                figure
                  img(src='@/assets/curso/temas/t1/02.svg', alt='')
              .col-md-8
                h4.text-izq Consultar la documentación correspondiente
                p.text-izq Localizar el manual de operación, el manual de servicio y las cotas aplicables a la configuración exacta.

            .row.justify-content-center.align-items-center
              .col-md-8.mb-4.mb-md-0
                h4 Asegurar la condición de intervención
                p Desconectar las fuentes de energía, comprobar la detención total y aplicar el procedimiento de seguridad definido para evitar una puesta en marcha inesperada.
              .col-md-2.col-8
                figure
                  img(src='@/assets/curso/temas/t1/03.svg', alt='')

            .row.justify-content-center.align-items-center
              .col-md-2.mb-4.mb-md-0.col-8
                figure
                  img(src='@/assets/curso/temas/t1/04.svg', alt='')
              .col-md-8
                h4.text-izq Inspeccionar los elementos básicos
                p.text-izq Revisar limpieza, lubricación, montaje de aguja, enhebrado, desgaste, fijaciones, holguras y daños superficiales.

            .row.justify-content-center.align-items-center
              .col-md-8.mb-4.mb-md-0
                h4 Establecer la referencia mecánica
                p Ubicar el volante, la barra de aguja o el mecanismo correspondiente en la posición indicada por el fabricante.
              .col-md-2.col-8
                figure
                  img(src='@/assets/curso/temas/t1/05.svg', alt='')


            .row.justify-content-center.align-items-center
              .col-md-2.mb-4.mb-md-0.col-8
                figure
                  img(src='@/assets/curso/temas/t1/06.svg', alt='')
              .col-md-8
                h4.text-izq Verificar las relaciones críticas
                p.text-izq Medir alturas, separaciones, cruces y momentos de actuación con instrumentos adecuados, sin transferir valores tomados de otro modelo.

            .row.justify-content-center.align-items-center
              .col-md-8.mb-4.mb-md-0
                h4 Realizar el ajuste autorizado
                p Modificar una relación por vez, conservar el orden técnico y aplicar el torque o método de fijación especificado.
              .col-md-2.col-8
                figure
                  img(src='@/assets/curso/temas/t1/07.svg', alt='')


            .row.justify-content-center.align-items-center
              .col-md-2.mb-4.mb-md-0.col-8
                figure
                  img(src='@/assets/curso/temas/t1/08.svg', alt='')
              .col-md-8
                h4.text-izq Comprobar manualmente el ciclo
                p.text-izq Girar el volante en el sentido normal de operación para descartar colisiones antes de energizar el equipo.

            .row.justify-content-center.align-items-center
              .col-md-8.mb-4.mb-md-0
                h4 Ejecutar una prueba controlada
                p Iniciar a baja velocidad y utilizar una muestra con los materiales, hilos, capas y aditamentos previstos.
              .col-md-2.col-8
                figure
                  img(src='@/assets/curso/temas/t1/09.svg', alt='')


            .row.justify-content-center.align-items-center
              .col-md-2.mb-4.mb-md-0.col-8
                figure
                  img(src='@/assets/curso/temas/t1/010.svg', alt='')
              .col-md-8
                h4.text-izq Validar y registrar
                p.text-izq Examinar la puntada, la alimentación, el corte, el ruido, la temperatura y la estabilidad; posteriormente, documentar valores iniciales, ajustes efectuados y resultado obtenido.

        p Las cotas de sincronización son específicas para cada familia, subclase y configuración. El manual de la serie MO-6800S, por ejemplo, establece determinadas separaciones para los guardaagujas y un intervalo de solapamiento de las cuchillas. Tales valores sirven como referencias exclusivas de los modelos descritos; no deben trasladarse a otra máquina sin comprobar su documentación técnica (JUKI Corporation, 2016). 

      .cajon.color-acento-contenido.p-4.mb-4(data-aos="zoom-in-left")
        h4 Advertencia técnica
        p.mb-0 Eliminar una puntada saltada acercando indiscriminadamente el garfio o el enlazador a la aguja puede generar contacto mecánico, desgaste y rotura. Antes de alterar la sincronización deben descartarse montaje incorrecto, aguja deformada, sistema incompatible, enhebrado defectuoso, tensión excesiva y daño superficial. 

      .subt.mb-5(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Matriz básica para orientar la verificación de desviaciones

      .row.justify-content-center.align-items-center.mb-5(data-aos="zoom-in-left")
        .col-lg-8.mb-4 
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")
            .row.justify-content-center(titulo="Puntadas saltadas")
              .col-lg-12
                ul.lista-ul--color
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p.mb-0 #[b Verificaciones iniciales:] revisar sistema, calibre, estado, orientación y penetración de la aguja; comprobar el enhebrado.
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p #[b Relaciones técnicas posteriores:] verificar altura de barra, formación del bucle, temporización y separación del garfio o enlazador.

            .row.justify-content-center(titulo="Rotura del hilo")
              .col-lg-12
                ul.lista-ul--color
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p.mb-0 #[b Verificaciones iniciales:] examinar tensión, trayectoria, calidad del hilo, aguja, guías y superficies con rebabas.
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p #[b Relaciones técnicas posteriores:] comprobar generación de calor, entrega de hilo y sincronización del elemento formador de puntada.

            .row.justify-content-center(titulo="Longitud irregular")
              .col-lg-12
                ul.lista-ul--color
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p.mb-0 #[b Verificaciones iniciales:] revisar presión del prensatelas, limpieza de los dientes, número de capas y estabilidad del material.
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p #[b Relaciones técnicas posteriores:] verificar altura, inclinación y temporización del transporte, así como desgaste o juego mecánico.

            .row.justify-content-center(titulo="Ondulación o fruncimiento")
              .col-lg-12
                ul.lista-ul--color
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p.mb-0 #[b Verificaciones iniciales:] evaluar tensión, presión, densidad de puntada, diferencial y manipulación del material.
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p #[b Relaciones técnicas posteriores:] comprobar sincronización de alimentación y correspondencia entre aditamento, prensatelas y material.

            .row.justify-content-center(titulo="Ruido o golpe mecánico")
              .col-lg-12
                ul.lista-ul--color
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p.mb-0 #[b Verificaciones iniciales:] detener el equipo y revisar aguja, fijaciones, lubricación, piezas flojas y posibles contactos.
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p #[b Relaciones técnicas posteriores:] examinar holguras, alineación, sincronización y desgaste de los mecanismos involucrados.

            .row.justify-content-center(titulo="Corte irregular del borde")
              .col-lg-12
                ul.lista-ul--color
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p.mb-0 #[b Verificaciones iniciales:] inspeccionar filo, limpieza, material adherido y montaje de las cuchillas.
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p #[b Relaciones técnicas posteriores:] comprobar altura, alineación, solapamiento y recorrido del mecanismo de corte.

            .row.justify-content-center(titulo="Mancha de aceite")
              .col-lg-12
                ul.lista-ul--color
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p.mb-0 #[b Verificaciones iniciales:] revisar nivel, tipo de lubricante, limpieza externa y acumulaciones en guías o cubiertas.
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p #[b Relaciones técnicas posteriores:] verificar dosificación, retorno, sellos, mechas y funcionamiento del sistema de lubricación.

            .row.justify-content-center(titulo="Rotura de aguja")
              .col-lg-12
                ul.lista-ul--color
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p.mb-0 #[b Verificaciones iniciales:] examinar calibre, desviación, espesor de la unión, montaje y manipulación del material.
                  li.d-flex.mb-0
                    i.fas.fa-angle-right3
                    p #[b Relaciones técnicas posteriores:] comprobar alineación con placa y prensatelas, guardaagujas, transporte y sincronización.
        .col-lg-4.d-none.d-lg-block
          img(src='@/assets/curso/temas/t1/img12.png', alt='')


      .row.justify-content-center.mb-3.bg2.g-0(data-aos="zoom-in-left")
        .col-lg-5.p-0
          img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t1/img13.png', alt='')
        .col-lg-7
          .row.justify-content-center.align-items-center
            .col-lg-12.mb-0.p-5
              p Toda intervención que exija retirar guardas, acceder a mecanismos internos o modificar relaciones críticas debe ser ejecutada por personal autorizado y con el equipo aislado de sus fuentes de energía. La documentación técnica del fabricante insiste en la desconexión eléctrica antes de cambiar agujas, ajustar mecanismos, limpiar o efectuar reparaciones; de manera complementaria, la norma ISO 10821 establece requisitos de seguridad aplicables a máquinas, unidades y sistemas industriales de costura (ISO, 2005; JUKI Corporation, 2016). 
              p La aceptación final no se obtiene únicamente porque la máquina opere sin ruido o complete la puntada. Debe comprobarse que la muestra conserve las dimensiones previstas, que el material no presente deterioro, que la estructura de costura sea estable y que los parámetros puedan repetirse. El registro de la configuración aprobada constituye la referencia para posteriores verificaciones y permite diferenciar una variación propia del material de una desviación técnica del equipo.












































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
