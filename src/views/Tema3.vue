<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Gestión del mantenimiento

    .row.justify-content-center.align-items-center.mb-3
      .col-lg-12
        img(src='@/assets/curso/temas/t3/img01.png', alt='')
    p La gestión del mantenimiento integra decisiones técnicas, operativas y documentales orientadas a conservar la capacidad funcional de los equipos durante su ciclo de vida. Su alcance supera la reparación de averías: comprende la identificación de activos, la evaluación de criticidad, la definición de tareas, la asignación de responsabilidades, el seguimiento de condiciones, la gestión de intervenciones y el análisis de los datos obtenidos.
    p Una máquina disponible no necesariamente se encuentra en una condición técnicamente aceptable. Puede funcionar y, al mismo tiempo, presentar desgaste progresivo, lubricación insuficiente, holguras, contaminación por fibras, desajustes o variaciones que afecten la calidad de la costura. Por consiguiente, la gestión debe considerar de manera conjunta desempeño, riesgo, costo, seguridad, mantenibilidad y continuidad operativa. Las normas ISO 55000:2024 e ISO 55001:2024 abordan la administración sistemática de los activos y la necesidad de equilibrar desempeño, riesgo y gasto durante su ciclo de vida (ISO, 2024a, 2024b). 

    separador
    #t_3_1.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 3.1 Mantenimiento preventivo, predictivo y correctivo

    p La clasificación de las intervenciones debe responder al momento en que se ejecutan y a la información que origina la decisión. La terminología normalizada sobre dependabilidad distingue entre el mantenimiento realizado antes de que se produzca una falla y el que se ejecuta después de detectarla. Dentro de las estrategias preventivas pueden incluirse acciones predeterminadas, basadas en condición y predictivas, según el criterio empleado para decidir su ejecución (IEC, 2015).

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Mantenimiento preventivo

    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-8.p-0.col-10
          img(src='@/assets/curso/temas/t3/img02.png', alt='')
        .col-lg-7
          .row.justify-content-center
            .col-lg-2.mb-3.col-4.col-md-2
              img(src='@/assets/curso/temas/t3/img03.svg', alt='')
            .col-lg-10
              p El mantenimiento preventivo se realiza antes de que ocurra una falla funcional, con el propósito de reducir su probabilidad o limitar la degradación. Puede programarse por tiempo calendario, horas de operación, número de ciclos, volumen producido o recomendaciones del fabricante. Su aplicación resulta pertinente cuando existe una relación razonablemente conocida entre uso, tiempo y deterioro, o cuando las consecuencias de una avería justifican intervenir anticipadamente.
          p En maquinaria de confección, las tareas preventivas pueden incluir limpieza de pelusa, revisión del nivel de lubricante, inspección de conexiones, sustitución periódica de aceite, verificación de correas, comprobación de fijaciones, inspección de cuchillas y revisión de elementos de seguridad. La periodicidad no debe generalizarse entre equipos: una máquina de lubricación automática, un cabezal semiseco y una unidad electrónica requieren planes diferentes.
          p El manual oficial de la serie JUKI MO-6800S, por ejemplo, establece tareas diarias, semanales, cuatrimestrales y anuales. Estas frecuencias corresponden exclusivamente a la configuración descrita por el fabricante y sirven como evidencia de que el plan debe construirse por modelo, no como una lista común para toda la planta (JUKI Corporation, 2016). 
    
    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Mantenimiento basado en condición y predictivo

    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-8.mb-3 
          p.bg3.p-4 El mantenimiento basado en condición utiliza información sobre el estado real del activo para determinar la necesidad de intervención. La decisión puede sustentarse en inspecciones, mediciones, alarmas, tendencias o resultados de pruebas. En cambio, el mantenimiento predictivo incorpora el análisis de esa información para estimar la evolución de la degradación y anticipar el momento en que podría perderse la función requerida.
          p Por tanto, ambos conceptos se encuentran relacionados, pero no son equivalentes. Detectar que la temperatura del motor supera un límite constituye una decisión basada en condición; analizar una tendencia de temperatura, vibración o corriente para estimar cuándo será necesario intervenir corresponde a un enfoque predictivo. La norma ISO 17359:2018 establece orientaciones generales para estructurar programas de monitoreo y diagnóstico aplicables a diferentes tipos de maquinaria (ISO, 2018a). 
          p En confección industrial, el seguimiento puede apoyarse en variables como temperatura del motor, vibración, ruido, consumo de corriente, presión neumática, frecuencia de alarmas, contaminación del aceite, recurrencia de roturas de hilo, variación de puntada y comportamiento del sistema de alimentación. Sin embargo, un dato aislado no confirma una falla. Para interpretar una desviación se requiere una referencia inicial, condiciones comparables de medición y conocimiento del régimen de trabajo.

        .col-lg-4.col-9.col-md-8
          img(src='@/assets/curso/temas/t3/img03.png', alt='')

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Mantenimiento correctivo

    .row.justify-content-center.mb-3.bg2.g-0(data-aos="zoom-in-left")
        .col-lg-5.p-0
          img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t3/img05.png', alt='')
        .col-lg-7
          .row.mb-0.p-4
            .col-lg-12
              p El mantenimiento correctivo se ejecuta después de reconocer una falla o una pérdida de función. Puede ser inmediato, cuando la condición afecta la seguridad, la calidad o la continuidad del proceso, o diferido, si el equipo puede permanecer fuera de servicio sin generar un riesgo no aceptable. La decisión de aplazar una intervención debe estar documentada y acompañada por controles temporales.
              p Una reparación correctiva no termina al sustituir la pieza dañada. Es necesario identificar la causa, revisar los efectos sobre otros mecanismos, restablecer las configuraciones, ejecutar pruebas y confirmar la calidad del producto. Si se reemplaza una aguja fracturada sin revisar su alineación, el espesor procesado o la relación con el garfio, la falla puede repetirse. Del mismo modo, cambiar una correa deteriorada sin comprobar poleas, tensión y alineación puede reducir la vida útil del repuesto.
    
    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Diferenciación de las estrategias de mantenimiento aplicables a maquinaria de confección


    .tarjeta.fondo1.p-4.mb-4
      SlyderA(tipo="b")
        .row.justify-content-center.align-items-center
          .col-md-6.mb-4.mb-md-0
            p #[b Preventivo predeterminado]
            ul.lista-ul--color
              li.d-flex.mb-2
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Criterio de intervención:] se ejecuta en intervalos definidos por tiempo, utilización, ciclos o recomendación técnica.
              li.d-flex.mb-2
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Aplicaciones representativas:] limpieza, lubricación, cambio de aceite, revisión de correas, inspección de conexiones y sustitución programada de elementos.
              li.d-flex.mb-2
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Ventaja técnica:] reduce la probabilidad de fallas asociadas con degradación conocida.
              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Riesgo de aplicación inadecuada:] puede generar intervenciones innecesarias si la frecuencia no corresponde al uso y condición reales.
          .col-md-6
            figure
              img(src='@/assets/curso/temas/t3/1.png', alt='')

        .row.justify-content-center.align-items-center.my-lg-4
          .col-md-6.mb-4.mb-md-0
            p #[b Basado en condición]
            ul.lista-ul--color
              li.d-flex.mb-2
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Criterio de intervención:] se activa cuando una inspección o medición evidencia que se alcanzó un criterio establecido.
              li.d-flex.mb-2
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Aplicaciones representativas:] cambio de cuchilla por pérdida de capacidad de corte, intervención por temperatura elevada o ajuste por tendencia de puntadas irregulares.
              li.d-flex.mb-2
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Ventaja técnica:] permite intervenir de acuerdo con el estado observado del equipo.
              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Riesgo de aplicación inadecuada:] puede retrasar la intervención si no existen límites, instrumentos o frecuencias de inspección adecuados.
          .col-md-6
            figure
              img(src='@/assets/curso/temas/t3/2.png', alt='')

        .row.justify-content-center.align-items-center.my-lg-4
          .col-md-6.mb-4.mb-md-0
            p #[b Predictivo]
            ul.lista-ul--color
              li.d-flex.mb-2
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Criterio de intervención:] utiliza tendencias y modelos para anticipar la evolución de una condición y estimar la necesidad futura de intervención.
              li.d-flex.mb-2
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Aplicaciones representativas:] seguimiento de vibración, corriente, temperatura, alarmas o degradación progresiva de la calidad.
              li.d-flex.mb-2
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Ventaja técnica:] facilita programar la intervención antes de la pérdida funcional.
              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Riesgo de aplicación inadecuada:] produce conclusiones débiles cuando no existen datos históricos, referencias comparables o suficiente calidad de medición.
          .col-md-6
            figure
              img(src='@/assets/curso/temas/t3/3.png', alt='')

        .row.justify-content-center.align-items-center.my-lg-4
          .col-md-6.mb-4.mb-md-0
            p #[b Correctivo inmediato]
            ul.lista-ul--color
              li.d-flex.mb-2
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Criterio de intervención:] se ejecuta después de una falla que impide operar o genera una condición no aceptable.
              li.d-flex.mb-2
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Aplicaciones representativas:] reparación de un sistema de transmisión, sensor, motor, cortahilos, mecanismo de alimentación o elemento de seguridad.
              li.d-flex.mb-2
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Ventaja técnica:] restablece la función frente a una interrupción crítica.
              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Riesgo de aplicación inadecuada:] puede aumentar tiempos de parada, costos, reprocesos y daños secundarios.
          .col-md-6
            figure
              img(src='@/assets/curso/temas/t3/4.png', alt='')

        .row.justify-content-center.align-items-center.my-lg-4
          .col-md-6.mb-4.mb-md-0
            p #[b Correctivo diferido]
            ul.lista-ul--color
              li.d-flex.mb-2
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Criterio de intervención:] se programa después de detectar una falla que no requiere atención inmediata.
              li.d-flex.mb-2
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Aplicaciones representativas:] sustitución posterior de un indicador secundario o reparación de una función no utilizada temporalmente.
              li.d-flex.mb-2
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Ventaja técnica:] permite coordinar recursos y reducir interferencias con la producción.
              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Riesgo de aplicación inadecuada:] la condición puede agravarse si no se establecen plazo, seguimiento y controles temporales.
          .col-md-6
            figure
              img(src='@/assets/curso/temas/t3/5.png', alt='')

    .cajon.color-acento-contenido.p-4.mb-4
      .h5 Criterio de selección
      p.mb-0 La estrategia no debe asignarse únicamente por costo. También deben considerarse las consecuencias de la falla sobre seguridad, calidad, continuidad, cumplimiento de la ficha técnica, producto en proceso y posibilidad de daño en otros mecanismos. 


    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Selección de la estrategia

    p No todos los componentes requieren el mismo tratamiento. La limpieza de los dientes de alimentación puede programarse de manera preventiva; el estado de una cuchilla puede controlarse mediante la calidad del corte; la temperatura de un motor puede seguirse por tendencia; y una tarjeta electrónica averiada puede requerir una intervención correctiva. La combinación de estrategias permite concentrar recursos en los elementos que presentan mayor criticidad.


    .titulo-franja.mb-4(data-aos="zoom-in-left")
      h3.mb-0 Criterios para seleccionar la estrategia de mantenimiento


    TabsC.color-primario(data-aos="zoom-in-left").mb-3
      .py-3.py-md-4(titulo="Seguridad, calidad y continuidad")
        .row.justify-content-center
          .col-md-4.mb-3.col-8
            figure
              img(src='@/assets/curso/temas/t3/6.png', alt='')
          .col-md-7.mb-4.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Seguridad]
                  p.mb-0 #[b Pregunta técnica:] ¿La falla puede generar contacto con partes móviles, riesgo eléctrico, proyección de fragmentos o accionamiento inesperado?
                  p.mb-0 #[b Orientación para la decisión:] requiere prevención prioritaria, inspecciones definidas y respuesta inmediata ante una desviación.

              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Calidad]
                  p.mb-0 #[b Pregunta técnica:] ¿La degradación puede producir defectos sin detener completamente la máquina?
                  p.mb-0 #[b Orientación para la decisión:] conviene incorporar inspección de condición y relacionar los registros con los defectos observados.

              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Continuidad]
                  p.mb-0 #[b Pregunta técnica:] ¿La falla detiene una operación sin equipo alterno disponible?
                  p.mb-0 #[b Orientación para la decisión:] exige mayor nivel de prevención, seguimiento y preparación de contingencias.

      .py-3.py-md-4(titulo="Detectabilidad y deterioro")
        .row.justify-content-center
          .col-md-4.mb-3.col-8
            figure
              img(src='@/assets/curso/temas/t3/7.png', alt='')
          .col-md-7.mb-4.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Detectabilidad]
                  p.mb-0 #[b Pregunta técnica:] ¿Existen señales medibles antes de la pérdida funcional?
                  p.mb-0 #[b Orientación para la decisión:] favorece la aplicación de mantenimiento basado en condición o predictivo.

              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Patrón de deterioro]
                  p.mb-0 #[b Pregunta técnica:] ¿El desgaste presenta relación conocida con tiempo, ciclos o volumen de trabajo?
                  p.mb-0 #[b Orientación para la decisión:] permite utilizar una frecuencia preventiva sustentada en datos o indicaciones del fabricante.

              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Consecuencia secundaria]
                  p.mb-0 #[b Pregunta técnica:] ¿La falla de una pieza puede dañar agujas, garfios, enlazadores, placas, motores o sistemas electrónicos?
                  p.mb-0 #[b Orientación para la decisión:] justifica una intervención anterior a la falla funcional completa.

      .py-3.py-md-4(titulo="Costos, soporte e historial")
        .row.justify-content-center
          .col-md-4.mb-3.col-8
            figure
              img(src='@/assets/curso/temas/t3/8.png', alt='')
          .col-md-7.mb-4.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Costo de intervención]
                  p.mb-0 #[b Pregunta técnica:] ¿La reparación programada resulta menos costosa que la parada, el reproceso y los daños asociados?
                  p.mb-0 #[b Orientación para la decisión:] permite comparar el costo total, no solamente el precio del repuesto.

              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Disponibilidad de soporte]
                  p.mb-0 #[b Pregunta técnica:] ¿Se cuenta con personal, herramientas, información técnica y asistencia especializada?
                  p.mb-0 #[b Orientación para la decisión:] define si la actividad puede ejecutarse internamente o requiere servicio autorizado.

              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Historial de fallas]
                  p.mb-0 #[b Pregunta técnica:] ¿La desviación es recurrente y presenta causas o condiciones repetidas?
                  p.mb-0 #[b Orientación para la decisión:] exige análisis causal y ajuste del plan, no repetición indefinida de la misma reparación.

    figcaption #[b Fuentes:] IEC (2018, 2025), ISO (2018b, 2024a, 2024b) y Mora Gutiérrez (2009).

    separador
    #t_3_2.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 3.2 Mantenimiento productivo total

    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-8.p-0.col-10
          img(src='@/assets/curso/temas/t3/img06.png', alt='')
        .col-lg-7
          .row.justify-content-center
            .col-lg-2.mb-3.col-4.col-md-2
              img(src='@/assets/curso/temas/t3/img07.svg', alt='')
            .col-lg-10
              p El mantenimiento productivo total (TPM, por su denominación en inglés Total Productive Maintenance) es un sistema de gestión orientado a prevenir pérdidas asociadas con fallas, defectos, paradas, ajustes, velocidad reducida y funcionamiento inestable. Su aplicación requiere la participación coordinada de producción, mantenimiento, calidad, seguridad, ingeniería y gestión administrativa; no consiste únicamente en asignar tareas de limpieza a quien opera la máquina.
          p La propuesta de TPM se consolidó a partir del enfoque desarrollado por el Japan Institute of Plant Maintenance y busca mejorar la eficiencia del sistema productivo mediante participación transversal, prevención de pérdidas y mejora continua (Nakajima, 1988). El enfoque oficial señala como propósito la prevención de fallas, defectos y desperdicios mediante el mantenimiento y mejoramiento continuo de los equipos. 

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Mantenimiento autónomo

    .bloque-texto-g.bloque-texto-g--inverso.bg7.p-3.p-sm-4.p-md-5.mb-3
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/img08.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El mantenimiento autónomo comprende actividades básicas y estandarizadas que pueden realizarse durante la operación cotidiana: limpieza, inspección visual, verificación de niveles, detección de ruidos, reconocimiento de fugas, comprobación de guardas y reporte de anomalías. Su propósito es conservar condiciones básicas y detectar tempranamente las desviaciones.
          br
          br
          p Este enfoque no transfiere reparaciones especializadas a personal no autorizado. La sincronización de garfios o enlazadores, la intervención de sistemas eléctricos, la modificación de parámetros restringidos y el desmontaje de mecanismos continúan bajo responsabilidad técnica. La asignación de tareas debe establecer límites, capacitación, procedimiento, frecuencia, herramientas permitidas y criterio de escalamiento.
       
    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Aplicación de los pilares del TPM en confección industrial


    .fondo01.mb-4.p-4(data-aos="zoom-in-left")
      .row.justify-content-center.align-items-center
        .col-lg-11
          SlyderF(columnas="col-lg-6 col-xl-4")
            .tarjeta.bg5.p-4
              .row.justify-content-center.mb-3
                .col-8.col-md-5.col-lg-7
                  img(src='@/assets/curso/temas/t3/1.svg', alt='')
              h4.text-center Mejora enfocada
              p #[b Propósito:] Identificar y eliminar pérdidas específicas mediante análisis estructurado.
              p #[b Aplicación en maquinaria de confección:] Reducir paradas recurrentes, roturas de hilo, pérdida de velocidad, defectos de puntada y tiempos de ajuste.

            .tarjeta.bg5.p-4
              .row.justify-content-center.mb-3
                .col-8.col-md-5.col-lg-7
                  img(src='@/assets/curso/temas/t3/2.svg', alt='')
              h4.text-center Mantenimiento autónomo
              p #[b Propósito:] Conservar condiciones básicas y detectar anomalías desde la operación cotidiana.
              p #[b Aplicación en maquinaria de confección:] Ejecutar limpieza, inspección visual, verificación autorizada de lubricación y reporte de ruidos, fugas o vibraciones.

            .tarjeta.bg5.p-4
              .row.justify-content-center.mb-3
                .col-8.col-md-5.col-lg-7
                  img(src='@/assets/curso/temas/t3/3.svg', alt='')
              h4.text-center Mantenimiento planificado
              p #[b Propósito:] Definir estrategias, frecuencias y recursos de acuerdo con criticidad e historial.
              p #[b Aplicación en maquinaria de confección:] Programar inspecciones, lubricación, reemplazos, comprobaciones y servicios especializados.

            .tarjeta.bg5.p-4
              .row.justify-content-center.mb-3
                .col-8.col-md-5.col-lg-7
                  img(src='@/assets/curso/temas/t3/4.svg', alt='')
              h4.text-center Mantenimiento de la calidad
              p #[b Propósito:] Prevenir defectos originados por condiciones del equipo.
              p #[b Aplicación en maquinaria de confección:] Relacionar fruncimiento, saltos, variación de puntada, daño de material y corte irregular con variables mecánicas.

            .tarjeta.bg5.p-4
              .row.justify-content-center.mb-3
                .col-8.col-md-5.col-lg-7
                  img(src='@/assets/curso/temas/t3/5.svg', alt='')
              h4.text-center Gestión temprana de equipos
              p #[b Propósito:] Incorporar experiencia de operación y mantenimiento en adquisición e instalación.
              p #[b Aplicación en maquinaria de confección:] Evaluar accesibilidad, disponibilidad de servicio, compatibilidad, seguridad, documentación y facilidad de ajuste.

            .tarjeta.bg5.p-4
              .row.justify-content-center.mb-3
                .col-8.col-md-5.col-lg-7
                  img(src='@/assets/curso/temas/t3/6.svg', alt='')
              h4.text-center Educación y entrenamiento
              p #[b Propósito:] Desarrollar competencias para operar, inspeccionar, diagnosticar e intervenir de manera segura.
              p #[b Aplicación en maquinaria de confección:] Establecer niveles de autorización y formación por tipo de máquina, tecnología y tarea.

            .tarjeta.bg5.p-4
              .row.justify-content-center.mb-3
                .col-8.col-md-5.col-lg-7
                  img(src='@/assets/curso/temas/t3/7.svg', alt='')
              h4.text-center Seguridad, salud y ambiente
              p #[b Propósito:] Prevenir lesiones, incidentes, contaminación y condiciones de trabajo no aceptables.
              p #[b Aplicación en maquinaria de confección:] Controlar energías, guardas, aceites, residuos, ruido, riesgo eléctrico y partes móviles.

            .tarjeta.bg5.p-4
              .row.justify-content-center.mb-3
                .col-8.col-md-5.col-lg-7
                  img(src='@/assets/curso/temas/t3/8.svg', alt='')
              h4.text-center TPM administrativo
              p #[b Propósito:] Extender la prevención de pérdidas a procesos de apoyo y gestión de información.
              p #[b Aplicación en maquinaria de confección:] Controlar órdenes, documentación, compras técnicas, servicios externos, indicadores y cierre de intervenciones.

    .cajon.color-acento-contenido.p-4.mb-4
      .h5 Alcance del mantenimiento autónomo
      p.mb-0 Limpiar, inspeccionar y reportar no equivale a reparar. Las tareas permitidas deben quedar documentadas, mientras que las intervenciones que impliquen desmontaje, riesgo eléctrico, pérdida de garantía o modificación de sincronización permanecen restringidas al personal competente. 

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Condiciones básicas del equipo


    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-8.p-0.col-10
          img(src='@/assets/curso/temas/t3/img09.png', alt='')
        .col-lg-7
          .row.justify-content-center
            .col-lg-2.mb-3.col-4.col-md-2
              img(src='@/assets/curso/temas/t3/img10.svg', alt='')
            .col-lg-10
              p El TPM parte de la recuperación y conservación de condiciones básicas. Una máquina cubierta de pelusa, con fugas, tornillos flojos o guardas incompletas dificulta la detección de anomalías. Antes de aplicar herramientas avanzadas resulta necesario estabilizar limpieza, lubricación, fijación, condiciones ambientales y cumplimiento de parámetros.
          p La inspección puede apoyarse en controles visuales para indicar niveles, sentido de giro, puntos autorizados de lubricación y condiciones normales. Las marcas deben ser claras, resistentes y coherentes con la documentación; no deben ocultar placas, advertencias ni evidencias de deterioro. Cuando se establece una condición de referencia (ruido, temperatura o vibración) conviene registrarla después de verificar que el equipo funciona correctamente.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Pérdidas asociadas con el equipo

    .bloque-texto-g.bloque-texto-g--inverso.bg7.p-3.p-sm-4.p-md-5.mb-3
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t3/img10.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Las pérdidas no se limitan a la avería total. Una máquina puede permanecer encendida y producir por debajo de su condición prevista debido a microparadas, disminución de velocidad, ajustes repetitivos, defectos, recosturas o espera de asistencia. El TPM busca hacer visibles estas desviaciones y relacionarlas con causas verificables.

          br
          br
          p La eficacia global del equipo puede emplearse como indicador integrador de disponibilidad, rendimiento y calidad; sin embargo, su resultado no explica por sí solo la causa de la pérdida. El valor debe analizarse junto con fallas, microparadas, velocidad, unidades defectuosas y condiciones del proceso. La PAS 1918:2022 proporciona orientación para implementar indicadores vinculados con el TPM (British Standards Institution, 2022). 

    separador
    #t_3_3.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 3.3 Programación, registro y contingencias

    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-8.mb-3 
          p.bg3.p-4 La programación convierte la estrategia de mantenimiento en actividades ejecutables. Un plan técnicamente completo debe responder qué equipo será intervenido, qué tarea se realizará, por qué se requiere, con qué frecuencia, quién la ejecutará, cuánto tiempo demandará, qué recursos necesita, qué condiciones de seguridad deben cumplirse y cuál será el criterio de aceptación.
          p La frecuencia inicial puede provenir del fabricante, la experiencia técnica, el nivel de utilización o el análisis de riesgo. Posteriormente debe ajustarse con base en historial, inspecciones, tendencias, cambios de referencia y resultados de las intervenciones. Mantener una periodicidad invariable pese a la recurrencia de fallas o a la ausencia prolongada de deterioro reduce la efectividad del programa.

          p La IEC 60300-3-10:2025 integra la planificación, la ejecución y la gestión de datos de mantenimiento dentro del ciclo de vida del activo. Esta información permite evaluar confiabilidad, disponibilidad, mantenibilidad y necesidades de soporte, siempre que se registre de manera consistente (IEC, 2025). 

        .col-lg-4.col-9.col-md-8
          img(src='@/assets/curso/temas/t3/img12.png', alt='')

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Priorización por criticidad

    p La criticidad permite definir cuáles equipos requieren mayor control. Su valoración puede considerar seguridad, efecto sobre la calidad, impacto en la producción, frecuencia de falla, tiempo de recuperación, disponibilidad de equipo alterno y dificultad de soporte. La clasificación no debe basarse únicamente en el costo de adquisición: una máquina económica puede resultar crítica cuando ejecuta una operación sin alternativa disponible.
    
    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Criterios para programar las actividades de mantenimiento

    TabsC.color-primario(data-aos="zoom-in-left")
      .py-3.py-md-4(titulo="Identificación y planificación")
        .row.justify-content-center
          .col-md-4.mb-3.col-8
            figure
              img(src='@/assets/curso/temas/t3/01.png', alt='')
          .col-md-7.mb-4.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Identificación del activo]
                  p.mb-0 #[b Contenido requerido:] código interno, marca, modelo, subclase, serie y ubicación.
                  p.mb-0 #[b Aplicación:] evita asignar una actividad a un equipo o configuración diferente.

              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Tarea]
                  p.mb-0 #[b Contenido requerido:] acción concreta, alcance, secuencia y criterio técnico.
                  p.mb-0 #[b Aplicación:] permite ejecutar la intervención de manera repetible.

              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Estrategia]
                  p.mb-0 #[b Contenido requerido:] preventiva, basada en condición, predictiva o correctiva planificada.
                  p.mb-0 #[b Aplicación:] aclara el fundamento de la intervención.

              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Frecuencia o disparador]
                  p.mb-0 #[b Contenido requerido:] tiempo, horas, ciclos, condición medida, alarma o evento.
                  p.mb-0 #[b Aplicación:] determina cuándo debe emitirse la orden.

      .py-3.py-md-4(titulo="Ejecución y recursos")
        .row.justify-content-center
          .col-md-4.mb-3.col-8
            figure
              img(src='@/assets/curso/temas/t3/02.png', alt='')
          .col-md-7.mb-4.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Prioridad]
                  p.mb-0 #[b Contenido requerido:] nivel de criticidad, impacto y plazo de atención.
                  p.mb-0 #[b Aplicación:] orienta la asignación de recursos.

              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Responsable]
                  p.mb-0 #[b Contenido requerido:] rol, nivel de autorización y competencia requerida.
                  p.mb-0 #[b Aplicación:] impide asignar trabajos especializados a personal no autorizado.

              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Duración prevista]
                  p.mb-0 #[b Contenido requerido:] tiempo de intervención y tiempo total de indisponibilidad esperado.
                  p.mb-0 #[b Aplicación:] facilita coordinar la parada con el proceso productivo.

              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Recursos]
                  p.mb-0 #[b Contenido requerido:] herramientas, instrumentos, información, consumibles y soporte externo.
                  p.mb-0 #[b Aplicación:] reduce retrasos causados por preparación incompleta.

      .py-3.py-md-4(titulo="Seguridad, aceptación y evidencia")
        .row.justify-content-center
          .col-md-4.mb-3.col-8
            figure
              img(src='@/assets/curso/temas/t3/03.png', alt='')
          .col-md-7.mb-4.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Condiciones de seguridad]
                  p.mb-0 #[b Contenido requerido:] aislamiento, bloqueo, verificación, elementos de protección y control del área.
                  p.mb-0 #[b Aplicación:] previene energización o movimiento inesperados.

              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Criterio de aceptación]
                  p.mb-0 #[b Contenido requerido:] valores, pruebas, tolerancias y requisitos de calidad posteriores.
                  p.mb-0 #[b Aplicación:] permite determinar si el equipo puede liberarse para producción.

              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Evidencia]
                  p.mb-0 #[b Contenido requerido:] mediciones, fotografías autorizadas, repuestos, observaciones y firma de cierre.
                  p.mb-0 #[b Aplicación:] conserva la trazabilidad de la intervención.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Orden de trabajo

    p La orden de trabajo formaliza la intervención y conserva su trazabilidad. Debe abrirse antes de ejecutar una actividad programada o inmediatamente después de controlar una emergencia, cuando la situación no permita su emisión previa. El registro mínimo comprende:


    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-3.mb-3.col-8.col-md-6
        img(src='@/assets/curso/temas/t3/img13.png', alt='')
      .col-lg-9
        .row.justify-content-center.align-items-center.mb-3.bg4.g-0
          .col-lg-5.p-0
            img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t3/img14.svg', alt='')
          .col-lg-7.p-2
            ol.lista-ol--cuadro
              li
                .lista-ol--cuadro__vineta
                  span A
                | Identificación exacta del equipo.
              li
                .lista-ol--cuadro__vineta
                  span B
                | Fecha y hora del reporte.
              li
                .lista-ol--cuadro__vineta
                  span C
                | Descripción verificable de la anomalía.
              li
                .lista-ol--cuadro__vineta
                  span D
                | Condición de operación en la que apareció.
              li
                .lista-ol--cuadro__vineta
                  span E
                | Prioridad y riesgo asociado.
              li
                .lista-ol--cuadro__vineta
                  span F
                | Diagnóstico técnico.
              li
                .lista-ol--cuadro__vineta
                  span G
                | Causa confirmada o estado de la investigación.
              li
                .lista-ol--cuadro__vineta
                  span H
                | Actividades ejecutadas.
              li
                .lista-ol--cuadro__vineta
                  span I
                | Valores anteriores y posteriores al ajuste.
              li
                .lista-ol--cuadro__vineta
                  span J
                | Piezas y consumibles utilizados.
              li
                .lista-ol--cuadro__vineta
                  span K
                | Tiempo de intervención e indisponibilidad.
              li
                .lista-ol--cuadro__vineta
                  span L
                | Pruebas realizadas.
              li
                .lista-ol--cuadro__vineta
                  span M
                | Resultado y criterio de aceptación.
              li
                .lista-ol--cuadro__vineta
                  span N
                | Responsables del trabajo y de la liberación.

      p Conviene diferenciar síntoma, modo de falla y causa. “La máquina no cose” es una manifestación general; “el motor no transmite movimiento” describe con mayor precisión la pérdida funcional; “correa fracturada por desalineación de poleas” incorpora un modo y una causa que deben ser comprobados. Registrar únicamente “se reparó” impide analizar recurrencia, costos y eficacia.

      p Explore el siguiente pódcast y descubra cómo la identificación de las causas de una falla, el registro de las intervenciones y la aplicación de medidas oportunas contribuyen a conservar la seguridad de los equipos y la continuidad del proceso de confección.

    img(src='@/assets/curso/temas/t3/podcast.png', alt='')
    .row.justify-content-center.g-0(data-aos="fade-right").mb-4
      .col-lg-12
        .tarjeta.clr--pink.p-4.rounded-0.h-100.color-primario
          .tarjeta.bg-white.p-4
            TarjetaAudio.color-acento-botones.mb-2.p-3(
            texto="Pódcast: una falla, una decisión: cómo proteger la producción"
            :audio="require_src('@/assets/curso/temas/t1/podcast.png')"
        )
            .indicador--click(v-if="mostrarIndicadorTarjetaAudio")
            p.mb-0 

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Análisis causal

    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-8.p-0.col-10
          img(src='@/assets/curso/temas/t3/img15.png', alt='')
        .col-lg-7
          .row.justify-content-center
            .col-lg-2.mb-3.col-4.col-md-2
              img(src='@/assets/curso/temas/t3/img16.svg', alt='')
            .col-lg-10
              p Las fallas repetitivas no deben cerrarse como eventos independientes. La investigación puede apoyarse en análisis de modo y efecto de falla, diagramas causales, preguntas sucesivas y comparación con el historial. La IEC 60812:2018 proporciona orientación para planificar, documentar y mantener análisis de modos y efectos de falla y su variante de criticidad (IEC, 2018). 
          p La causa no siempre se encuentra en la máquina. Pueden intervenir un repuesto incompatible, una aguja incorrecta, un material fuera de especificación, manipulación inadecuada, falta de limpieza, presión neumática inestable, instalación eléctrica deficiente o una configuración modificada sin registro. Por ello, el análisis requiere evidencia antes de atribuir la falla a desgaste o uso incorrecto.
       
    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Ejemplo de análisis de recurrencia

    p Una máquina presenta roturas continuas de aguja. El reemplazo permite reanudar la operación, pero no resuelve el problema. La revisión debe establecer si existe desviación de la aguja, cambio de espesor, contacto con la placa, presión de manipulación, sistema incompatible, holgura, desajuste del guardaagujas o alteración de la sincronización. Solo después de confirmar la causa puede definirse una acción que evite la repetición.
    
    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Indicadores de gestión del mantenimiento

    p Los indicadores de gestión del mantenimiento deben calcularse con criterios estables y datos comparables. Entre los controles aplicables se encuentran:


    .row.justify-content-center.mb-3.bg2.g-0(data-aos="zoom-in-left")
      .col-lg-5.p-0
        img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t3/img17.png', alt='')
      .col-lg-7
        .row.mb-0.p-4
          .col-lg-12
            p #[b 1. Cumplimiento del plan (%)]
            p Cumplimiento del plan (%) = (Actividades ejecutadas en el plazo / Actividades programadas) × 100

            p.mt-3 #[b 2. Tiempo medio entre fallas (MTBF)]
            p MTBF = Tiempo total de operación / Número de fallas funcionales.

            p.mt-3 #[b 3. Tiempo medio de reparación (MTTR)]
            p MTTR = Tiempo total de mantenimiento correctivo activo / Número de intervenciones correctivas.

    p El tiempo medio entre fallas (MTBF) se aplica a activos reparables y requiere definir qué se considera falla funcional. El tiempo medio de reparación (MTTR) debe indicar si comprende únicamente el trabajo técnico activo o todo el periodo de indisponibilidad. Sin esta delimitación, las comparaciones entre periodos o equipos pueden resultar engañosas.

    p Otros indicadores útiles son la proporción de mantenimiento planificado, el número de fallas repetitivas, el atraso de órdenes, el tiempo de respuesta, el costo por activo y la cantidad de intervenciones que no superaron la prueba inicial. El objetivo no consiste en acumular indicadores, sino en reconocer tendencias que permitan mejorar la estrategia.


    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Gestión de contingencias

    p La contingencia define la respuesta cuando una falla interrumpe o amenaza la operación. Debe establecerse antes del evento para los equipos críticos y contemplar seguridad, producto en proceso, comunicación, capacidad alterna, soporte técnico y recuperación. La norma ISO 22301:2019 aborda la preparación, respuesta y recuperación frente a interrupciones, mientras que la norma ISO 31000:2018 proporciona principios para identificar, analizar, evaluar y tratar riesgos (ISO, 2018b, 2019b). 

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Secuencia de actuación ante una falla de maquinaria


    .row.justify-content-center.align-items-center.mb-4(data-aos="zoom-in-left")
      .col-lg-10
        PasosA.color-primario.mb-5(tipo="n")
          .row.justify-content-center.align-items-center
            .col-md-8.mb-4.mb-md-0
              h4 Detección
              p #[b Actuación requerida:] identificar el síntoma, detener la operación cuando corresponda y evitar nuevos ciclos de costura.
              p #[b Resultado esperado:] condición controlada sin ampliación del daño.
            .col-md-2.col-8
              figure
                img(src='@/assets/curso/temas/t3/aco1.svg', alt='')

          .row.justify-content-center.align-items-center
            .col-md-2.mb-4.mb-md-0.col-8
              figure
                img(src='@/assets/curso/temas/t3/aco2.svg', alt='')
            .col-md-8
              h4.text-izq Protección
              p.text-izq #[b Actuación requerida:] aislar las fuentes de energía y aplicar el procedimiento de seguridad definido.
              p.text-izq #[b Resultado esperado:] equipo protegido contra accionamiento inesperado.

          .row.justify-content-center.align-items-center
            .col-md-8.mb-4.mb-md-0
              h4 Control del producto
              p #[b Actuación requerida:] separar e identificar las unidades elaboradas desde la última verificación conforme.
              p #[b Resultado esperado:] producto potencialmente afectado bajo control.
            .col-md-2.col-8
              figure
                img(src='@/assets/curso/temas/t3/aco3.svg', alt='')

          .row.justify-content-center.align-items-center
            .col-md-2.mb-4.mb-md-0.col-8
              figure
                img(src='@/assets/curso/temas/t3/aco4.svg', alt='')
            .col-md-8
              h4.text-izq Notificación
              p.text-izq #[b Actuación requerida:] informar a producción, mantenimiento, calidad y seguridad según la criticidad del evento.
              p.text-izq #[b Resultado esperado:] responsables activados y decisión coordinada.

          .row.justify-content-center.align-items-center
            .col-md-8.mb-4.mb-md-0
              h4 Diagnóstico inicial
              p #[b Actuación requerida:] revisar alarmas, antecedentes, síntomas y condiciones de operación sin desmontajes no autorizados.
              p #[b Resultado esperado:] clasificación preliminar y prioridad de atención.
            .col-md-2.col-8
              figure
                img(src='@/assets/curso/temas/t3/aco5.svg', alt='')

          .row.justify-content-center.align-items-center
            .col-md-2.mb-4.mb-md-0.col-8
              figure
                img(src='@/assets/curso/temas/t3/aco6.svg', alt='')
            .col-md-8
              h4.text-izq Continuidad operativa
              p.text-izq #[b Actuación requerida:] evaluar equipo alterno, reasignación autorizada o reprogramación de la operación.
              p.text-izq #[b Resultado esperado:] reducción del impacto sin comprometer la especificación técnica.

          .row.justify-content-center.align-items-center
            .col-md-8.mb-4.mb-md-0
              h4 Intervención
              p #[b Actuación requerida:] ejecutar la reparación, ajuste o sustitución conforme al manual y nivel de autorización.
              p #[b Resultado esperado:] función técnica restablecida.
            .col-md-2.col-8
              figure
                img(src='@/assets/curso/temas/t3/aco7.svg', alt='')

          .row.justify-content-center.align-items-center
            .col-md-2.mb-4.mb-md-0.col-8
              figure
                img(src='@/assets/curso/temas/t3/aco8.svg', alt='')
            .col-md-8
              h4.text-izq Validación
              p.text-izq #[b Actuación requerida:] realizar pruebas mecánicas, eléctricas y de costura con material representativo.
              p.text-izq #[b Resultado esperado:] evidencia de funcionamiento y calidad aceptables.

          .row.justify-content-center.align-items-center
            .col-md-8.mb-4.mb-md-0
              h4 Liberación
              p #[b Actuación requerida:] autorizar el retorno a producción y comunicar las condiciones de operación.
              p #[b Resultado esperado:] equipo reintegrado bajo control.
            .col-md-2.col-8
              figure
                img(src='@/assets/curso/temas/t3/aco9.svg', alt='')

          .row.justify-content-center.align-items-center
            .col-md-2.mb-4.mb-md-0.col-8
              figure
                img(src='@/assets/curso/temas/t3/aco10.svg', alt='')
            .col-md-8
              h4.text-izq Cierre y análisis
              p.text-izq #[b Actuación requerida:] registrar tiempos, causa, acciones, repuestos, pruebas y recomendaciones.
              p.text-izq #[b Resultado esperado:] información disponible para prevenir recurrencias.

    figcaption.mb-4 Fuentes: IEC (2018, 2025), ISO (2018b, 2019b, 2024b) y Mora Gutiérrez (2009).

    p La transferencia de una operación hacia otro equipo debe verificarse técnicamente. No basta con que la máquina alterna produzca una puntada visualmente parecida; se requiere confirmar clase de puntada, calibre, aditamentos, capacidad, material, parámetros y resultado de la muestra. La continuidad no justifica modificar la especificación del producto ni operar un equipo fuera de sus límites.

    .cajon.color-acento-contenido.p-4.mb-4
      .h5 Condición de liberación
      p.mb-0 Ninguna máquina debe regresar a producción únicamente porque vuelve a encender o ejecutar movimiento. La liberación requiere comprobar seguridad, estabilidad mecánica, ausencia de alarmas, parámetros, calidad de costura y trazabilidad de la intervención. 
















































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
