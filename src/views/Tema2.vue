<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Información técnica del equipo
      
    .row.justify-content-center.mb-3.bg2.g-0(data-aos="zoom-in-left")
        .col-lg-5.p-0
          img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t2/img01.png', alt='')
        .col-lg-7
          .row.mb-0.p-4
            .col-lg-2.mb-3.col-4.col-md-3
              img.wid15(src='@/assets/curso/temas/t2/img02.svg', alt='')
            .col-lg-12
              p La información técnica permite identificar las condiciones de instalación, operación, ajuste, conservación y reparación de una máquina de confección. Su consulta evita que las decisiones se basen únicamente en la experiencia previa o en la semejanza física entre equipos, puesto que las cotas de sincronización, los parámetros electrónicos, los sistemas de aguja y las referencias de los repuestos pueden variar entre modelos pertenecientes a una misma familia.

    p El conjunto documental debe conservar correspondencia con la marca, el modelo, la subclase, el número de serie, la configuración instalada y, cuando corresponda, la versión del software. Antes de utilizar una instrucción es necesario comprobar el código del documento, su fecha, el idioma, el nivel de revisión y el intervalo de equipos al cual resulta aplicable. La norma ISO 20607:2019 establece principios para estructurar la información de uso relacionada con la seguridad durante las distintas fases del ciclo de vida de una máquina (ISO, 2019a). 

    separador
    #t_2_1.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 2.1 Manuales de operación, despiece y servicio

    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-8.p-0.col-10
          img(src='@/assets/curso/temas/t2/img03.png', alt='')
        .col-lg-7
          .row.justify-content-center
            .col-lg-2.mb-3.col-4.col-md-2
              img(src='@/assets/curso/temas/t2/img04.svg', alt='')
            .col-lg-10
              p La documentación suministrada para una máquina industrial no constituye un archivo único. Cada documento responde a una finalidad, un nivel de detalle y un perfil de consulta determinado. Confundir sus alcances puede ocasionar intervenciones incorrectas; por ejemplo, el catálogo de partes permite identificar un repuesto, pero no necesariamente explica el procedimiento para desmontarlo, instalarlo o ajustarlo.
          p El manual de operación reúne la información necesaria para utilizar el equipo dentro de las condiciones previstas por el fabricante. Generalmente incorpora instrucciones de instalación básica, conexión, enhebrado, colocación de la aguja, lubricación, programación de funciones, regulación de parámetros accesibles, limpieza, inspecciones rutinarias y medidas de seguridad. También debe informar sobre usos previstos, limitaciones, riesgos residuales y acciones que deben ejecutarse antes de intervenir las zonas móviles (ISO, 2019a; International Electrotechnical Commission, Institute of Electrical and Electronics Engineers, & International Organization for Standardization [IEC, IEEE, & ISO], 2019).
    p El denominado manual de despiece corresponde técnicamente a un catálogo o lista de partes acompañado por ilustraciones de conjunto. Su finalidad consiste en mostrar la ubicación relativa de los componentes y relacionarlos con números de referencia, códigos de pieza, denominaciones y cantidades. La norma ISO 7573:2008 (revisada y confirmada en 2023) establece requisitos mínimos para las listas de partes destinadas a actividades como producción, adquisición y mantenimiento (ISO, 2008).
    p Por su parte, el manual de servicio está dirigido a intervenciones técnicas especializadas. Puede contener secuencias de diagnóstico, cotas de sincronización, procedimientos de desmontaje y montaje, valores de comprobación, diagramas eléctricos o neumáticos, códigos de error, parámetros restringidos y métodos de ajuste. El acceso a esta información no implica autorización automática para intervenir el equipo: las operaciones deben asignarse conforme al nivel de competencia requerido, los procedimientos de seguridad y las condiciones de garantía.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Alcance y utilización de la documentación técnica de la máquina


    TabsC.color-primario(data-aos="zoom-in-left")
      .py-3.py-md-4(titulo="Manuales de operación e instalación")
        .row.justify-content-center
          .col-md-4.mb-3.col-8
            figure
              img(src='@/assets/curso/temas/t2/1.png', alt='')
          .col-md-7.mb-4.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Manual de operación]
                  p.mb-0 #[b Contenido característico:] describe instalación, enhebrado, lubricación, controles, parámetros accesibles, limpieza, seguridad y solución de anomalías básicas.
                  p.mb-0 #[b Aplicación principal:] orientar el uso correcto del equipo y las verificaciones rutinarias anteriores al funcionamiento.
                  p.mb-0 #[b Limitación de uso:] no sustituye los procedimientos de reparación ni autoriza ajustes internos especializados.

              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Manual de instalación]
                  p.mb-0 #[b Contenido característico:] presenta requisitos de montaje, alimentación eléctrica, puesta a tierra, aire comprimido, nivelación, sentido de giro y condiciones ambientales.
                  p.mb-0 #[b Aplicación principal:] asegurar que el equipo quede instalado conforme a sus requerimientos técnicos.
                  p.mb-0 #[b Limitación de uso:] debe complementarse con las disposiciones eléctricas, locativas y de seguridad aplicables.

      .py-3.py-md-4(titulo="Despiece y servicio")
        .row.justify-content-center
          .col-md-4.mb-3.col-8
            figure
              img(src='@/assets/curso/temas/t2/2.png', alt='')
          .col-md-7.mb-4.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Catálogo de partes o despiece]
                  p.mb-0 #[b Contenido característico:] incluye vistas de conjunto, números de referencia, códigos de pieza, descripciones, cantidades y variantes de configuración.
                  p.mb-0 #[b Aplicación principal:] identificar componentes y respaldar solicitudes de repuestos.
                  p.mb-0 #[b Limitación de uso:] no determina por sí solo la causa de una falla ni el procedimiento de sustitución.

              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Manual de servicio]
                  p.mb-0 #[b Contenido característico:] contiene diagnóstico, sincronización, desmontaje, montaje, valores de ajuste, códigos de error y pruebas funcionales.
                  p.mb-0 #[b Aplicación principal:] orientar intervenciones ejecutadas por personal técnico autorizado.
                  p.mb-0 #[b Limitación de uso:] sus procedimientos no deben aplicarse a modelos, subclases o versiones diferentes.

      .py-3.py-md-4(titulo="Diagramas técnicos")
        .row.justify-content-center
          .col-md-4.mb-3.col-8
            figure
              img(src='@/assets/curso/temas/t2/3.png', alt='')
          .col-md-7.mb-4.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Diagrama eléctrico o electrónico]
                  p.mb-0 #[b Contenido característico:] representa alimentación, conexiones, dispositivos de protección, sensores, actuadores, controladores y terminales.
                  p.mb-0 #[b Aplicación principal:] localizar circuitos y verificar relaciones funcionales durante el diagnóstico.
                  p.mb-0 #[b Limitación de uso:] su interpretación requiere formación técnica y aplicación de medidas para el control del riesgo eléctrico.

              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Diagrama neumático]
                  p.mb-0 #[b Contenido característico:] representa fuentes de aire, unidades de mantenimiento, válvulas, reguladores, cilindros y conexiones.
                  p.mb-0 #[b Aplicación principal:] comprobar el funcionamiento de dispositivos neumáticos y localizar pérdidas o bloqueos.
                  p.mb-0 #[b Limitación de uso:] no debe utilizarse sin verificar presión residual y aislamiento de la fuente de suministro.

      .py-3.py-md-4(titulo="Especificaciones y controladores")
        .row.justify-content-center
          .col-md-4.mb-3.col-8
            figure
              img(src='@/assets/curso/temas/t2/4.png', alt='')
          .col-md-7.mb-4.mb-md-0
            ul.lista-ul--color
              li.d-flex.mb-3
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Hoja de especificaciones]
                  p.mb-0 #[b Contenido característico:] resume capacidad, velocidad, puntada, aguja, elevación del prensatelas, lubricación, potencia, dimensiones y condiciones de servicio.
                  p.mb-0 #[b Aplicación principal:] comparar los requerimientos del proceso con las capacidades declaradas del equipo.
                  p.mb-0 #[b Limitación de uso:] los valores máximos no representan necesariamente la condición apropiada para todas las operaciones.

              li.d-flex.mb-0
                i.fas.fa-angle-right3
                div
                  p.mb-0 #[b Manual del panel o controlador]
                  p.mb-0 #[b Contenido característico:] explica navegación, programación, parámetros, memorias, alarmas, sensores y funciones automáticas.
                  p.mb-0 #[b Aplicación principal:] configurar y verificar equipos con control electrónico.
                  p.mb-0 #[b Limitación de uso:] debe corresponder a la versión del panel, firmware y accesorios instalados.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Control de identificación documental

    p La primera comprobación debe realizarse sobre la placa de identificación del equipo. El registro de máquina plana, fileteadora o recubridora resulta insuficiente, porque no diferencia subclases, distancias entre agujas, tipos de alimentación, sistemas de corte, dispositivos automáticos ni variantes destinadas a determinados materiales. Una identificación técnicamente útil incluye, como mínimo:


    .row.justify-content-center.align-items-center.mb-3(data-aos="zoom-in-left")
      .col-lg-3.mb-3.col-8.col-md-6
        img(src='@/assets/curso/temas/t2/img05.png', alt='')
      .col-lg-9
        .row.justify-content-center.align-items-center.mb-3.bg4.g-0
          .col-lg-5.p-0
            img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t2/img06.svg', alt='')
          .col-lg-7.p-2
            ol.lista-ol--cuadro
              li
                .lista-ol--cuadro__vineta
                  span A
                | Fabricante y marca.
              li
                .lista-ol--cuadro__vineta
                  span B
                | Modelo y subclase.
              li
                .lista-ol--cuadro__vineta
                  span C
                | Número de serie.
              li
                .lista-ol--cuadro__vineta
                  span D
                | Código interno del activo.
              li
                .lista-ol--cuadro__vineta
                  span E
                | Tipo y versión del controlador.
              li
                .lista-ol--cuadro__vineta
                  span F
                | Tensión, frecuencia y potencia nominal.
              li
                .lista-ol--cuadro__vineta
                  span G
                | Configuración de agujas, puntada y dispositivos instalados.
              li
                .lista-ol--cuadro__vineta
                  span H
                | Código, fecha y revisión de los documentos asociados.



        p Los datos anteriores deben quedar vinculados en el registro técnico del equipo. Si se reemplaza el panel, se instala un dispositivo automático o se modifica la configuración de costura, la documentación también requiere actualización. Mantener un manual que corresponda al cabezal, pero no al controlador instalado, puede conducir a utilizar parámetros inexistentes o códigos de error diferentes.

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Verificación de correspondencia entre el equipo y su documentación


    AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="zoom-in-left")
      .row.justify-content-center(titulo="Marca y modelo")
        .col-lg-6.mb-2.mb-md-0
          ul.lista-ul--color
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p.mb-0 #[b Verificación requerida:] comparar la información de la placa con la portada o campo de aplicación del documento.
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p #[b Evidencia esperada:] coincidencia exacta de fabricante y denominación del equipo.
        .col-lg-5.col-md-9
          figure
            img(src='@/assets/curso/temas/t2/01.png', alt='')

      .row.justify-content-center(titulo="Subclase")
        .col-lg-6.mb-2.mb-md-0
          ul.lista-ul--color
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p.mb-0 #[b Verificación requerida:] confirmar letras, números y sufijos que identifican la configuración particular.
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p #[b Evidencia esperada:] correspondencia con puntada, número de agujas, calibre, alimentación y dispositivos instalados.
        .col-lg-5.col-md-9
          figure
            img(src='@/assets/curso/temas/t2/02.png', alt='')

      .row.justify-content-center(titulo="Número de serie")
        .col-lg-6.mb-2.mb-md-0
          ul.lista-ul--color
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p.mb-0 #[b Verificación requerida:] revisar si el documento establece intervalos de fabricación o modificaciones por serie.
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p #[b Evidencia esperada:] registro del intervalo o boletín técnico aplicable.
        .col-lg-5.col-md-9
          figure
            img(src='@/assets/curso/temas/t2/03.png', alt='')

      .row.justify-content-center(titulo="Código documental")
        .col-lg-6.mb-2.mb-md-0
          ul.lista-ul--color
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p.mb-0 #[b Verificación requerida:] comprobar el número de publicación asignado por el fabricante.
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p #[b Evidencia esperada:] documento trazable y diferenciable de otras versiones.
        .col-lg-5.col-md-9
          figure
            img(src='@/assets/curso/temas/t2/04.png', alt='')

      .row.justify-content-center(titulo="Fecha y revisión")
        .col-lg-6.mb-2.mb-md-0
          ul.lista-ul--color
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p.mb-0 #[b Verificación requerida:] verificar que se utiliza la edición aprobada y que las páginas modificadas se encuentran incorporadas.
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p #[b Evidencia esperada:] revisión vigente dentro del sistema documental de la organización.
        .col-lg-5.col-md-9
          figure
            img(src='@/assets/curso/temas/t2/05.png', alt='')

      .row.justify-content-center(titulo="Idioma")
        .col-lg-6.mb-2.mb-md-0
          ul.lista-ul--color
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p.mb-0 #[b Verificación requerida:] confirmar que las instrucciones y advertencias puedan interpretarse sin ambigüedad.
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p #[b Evidencia esperada:] versión autorizada en un idioma comprensible para el personal responsable.
        .col-lg-5.col-md-9
          figure
            img(src='@/assets/curso/temas/t2/06.png', alt='')

      .row.justify-content-center(titulo="Controlador y software")
        .col-lg-6.mb-2.mb-md-0
          ul.lista-ul--color
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p.mb-0 #[b Verificación requerida:] comparar el modelo del panel y la versión del programa con el manual correspondiente.
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p #[b Evidencia esperada:] coincidencia de menús, parámetros, alarmas y funciones disponibles.
        .col-lg-5.col-md-9
          figure
            img(src='@/assets/curso/temas/t2/07.png', alt='')

      .row.justify-content-center(titulo="Aditamentos instalados")
        .col-lg-6.mb-2.mb-md-0
          ul.lista-ul--color
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p.mb-0 #[b Verificación requerida:] verificar si cada dispositivo posee manual, despiece o suplemento independiente.
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p #[b Evidencia esperada:] documentación complementaria vinculada al registro del equipo.
        .col-lg-5.col-md-9
          figure
            img(src='@/assets/curso/temas/t2/08.png', alt='')

      .row.justify-content-center(titulo="Modificaciones técnicas")
        .col-lg-6.mb-2.mb-md-0
          ul.lista-ul--color
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p.mb-0 #[b Verificación requerida:] revisar cambios, repuestos equivalentes, boletines y actualizaciones autorizadas.
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              p #[b Evidencia esperada:] historial de intervención y documentación actualizada.
        .col-lg-5.col-md-9
          figure
            img(src='@/assets/curso/temas/t2/09.png', alt='')

    .cajon.color-acento-contenido.p-4.mb-4
      .h5 Criterio documental
      p La semejanza entre dos máquinas no autoriza el uso indistinto de sus manuales. Una variación en la subclase puede modificar el sistema de aguja, el ancho de costura, la trayectoria del enlazador, las cotas de sincronización, el mecanismo de alimentación o la programación electrónica. 

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Lectura del catálogo de partes

    p La vista de despiece representa la relación física entre los componentes de un conjunto. Cada pieza aparece asociada con un número de referencia que conduce a la lista correspondiente. Esa referencia gráfica no debe confundirse con el código comercial del repuesto: la primera permite localizar la pieza dentro de la ilustración; el segundo identifica el componente en el sistema del fabricante. La norma ISO 10209 distingue entre la referencia de una parte, utilizada dentro del documento, y el número de parte, asignado por una organización para identificarla de manera única (ISO, 2022a).

    .titulo-franja.mb-4(data-aos="zoom-in-left")
      h3.mb-0 Secuencia para interpretar un catálogo de partes

    p Para interpretar correctamente un despiece se recomienda seguir esta secuencia:


    .row.justify-content-center.align-items-center.mb-2(data-aos="zoom-in-left")
      .col-lg-10
        PasosA.color-primario.mb-5(tipo="n")
          .row.justify-content-center.align-items-center
            .col-md-9.mb-4.mb-md-0
              h4 Identificar el conjunto funcional
              p Localizar el mecanismo de alimentación, tensión, barra de aguja, enlazador, lubricación, corte o accionamiento al cual pertenece la pieza.
            .col-md-2.col-8
              figure
                img(src='@/assets/curso/temas/t2/1.svg', alt='')

          .row.justify-content-center.align-items-center
            .col-md-2.mb-4.mb-md-0.col-8
              figure
                img(src='@/assets/curso/temas/t2/2.svg', alt='')
            .col-md-9
              h4.text-izq Ubicar la referencia gráfica
              p.text-izq Seguir el número señalado en la ilustración sin deducir el código por la apariencia del componente.

          .row.justify-content-center.align-items-center
            .col-md-9.mb-4.mb-md-0
              h4 Consultar la lista de partes
              p Relacionar la referencia con el número de pieza, la descripción, la cantidad y las observaciones.
            .col-md-2.col-8
              figure
                img(src='@/assets/curso/temas/t2/3.svg', alt='')

          .row.justify-content-center.align-items-center
            .col-md-2.mb-4.mb-md-0.col-8
              figure
                img(src='@/assets/curso/temas/t2/4.svg', alt='')
            .col-md-9
              h4.text-izq Revisar las notas de aplicabilidad
              p.text-izq Confirmar modelo, subclase, calibre, opción, intervalo de serie y posibles restricciones.

          .row.justify-content-center.align-items-center
            .col-md-9.mb-4.mb-md-0
              h4 Verificar el conjunto y sus componentes
              p Determinar si el fabricante suministra la pieza individualmente o como parte de un ensamble.
            .col-md-2.col-8
              figure
                img(src='@/assets/curso/temas/t2/5.svg', alt='')

          .row.justify-content-center.align-items-center
            .col-md-2.mb-4.mb-md-0.col-8
              figure
                img(src='@/assets/curso/temas/t2/6.svg', alt='')
            .col-md-9
              h4.text-izq Confirmar la revisión documental
              p.text-izq Comprobar que el catálogo corresponde a la configuración actual del equipo.

          .row.justify-content-center.align-items-center
            .col-md-9.mb-4.mb-md-0
              h4 Validar antes de solicitar
              p Contrastar la información con el repuesto instalado, sin desmontar elementos críticos cuando no exista autorización.
            .col-md-2.col-8
              figure
                img(src='@/assets/curso/temas/t2/7.svg', alt='')

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Ejemplo de identificación de un repuesto

    .row.justify-content-center.align-items-center.mb-4(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-10
          img(src='@/assets/curso/temas/t2/img10.png', alt='')
        .col-lg-7 
          p Si se requiere sustituir un prensatelas, no basta con solicitar uno compatible con una máquina fileteadora. Deben verificarse el modelo, la subclase, el número de agujas, el ancho de sobrehilado, el tipo de alimentación y los dispositivos instalados. Después se localiza el prensatelas en la vista de despiece, se identifica la referencia, se consulta el número de parte y se revisan las notas. Este procedimiento evita adquirir un componente físicamente parecido que modifique el ancho, interfiera con la cuchilla o no coincida con los dientes de alimentación.
          p El catálogo oficial de partes de una máquina industrial organiza los componentes por conjuntos funcionales y relaciona cada posición ilustrada con campos como referencia, número de parte, descripción y cantidad. Esta estructura favorece la trazabilidad, pero no reemplaza el manual de servicio cuando la sustitución exige ajuste o sincronización. 

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Consulta del manual de servicio


    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-8.mb-3 
          p.bg3.p-4 El diagnóstico técnico debe comenzar por el síntoma y continuar con las verificaciones propuestas por el fabricante. Desmontar el equipo antes de revisar aguja, enhebrado, limpieza, conexiones, sensores o códigos de error puede aumentar el tiempo de intervención y generar nuevas desviaciones. Por esa razón, los procedimientos de servicio suelen organizarse mediante secuencias que incluyen condición inicial, herramientas, valores de referencia, pasos de ajuste, precauciones y prueba final.
          p Cuando una instrucción prescribe una dimensión, el valor debe interpretarse junto con su punto de medición, la posición mecánica de referencia y la tolerancia. La indicación “ajustar la altura de la aguja” carece de utilidad si no se identifica desde qué superficie se mide, en qué posición debe encontrarse la barra y para cuál subclase se establece la cota. De igual forma, un parámetro electrónico solo resulta reproducible si se registran su código, valor inicial, valor final y versión del controlador.
        .col-lg-4.col-9.col-md-8
          img(src='@/assets/curso/temas/t2/img11.png', alt='')

    .cajon.color-acento-contenido.p-4.mb-4
      .h5 Condición de intervención
      p.mb-0 La consulta del manual de servicio no sustituye el aislamiento de las fuentes de energía. Antes de retirar guardas, acceder a mecanismos, desconectar actuadores o modificar cotas internas, deben aplicarse los procedimientos de seguridad definidos para impedir el accionamiento inesperado. 

    separador
    #t_2_2.titulo-segundo.mb-4(data-aos="zoom-in-left")
      h2 2.2 Simbología y especificaciones

    p La simbología técnica condensa instrucciones, estados, riesgos y relaciones funcionales. Su interpretación depende del contexto en el cual aparece: un símbolo colocado sobre el panel identifica una función de mando; uno incorporado en una señal comunica una condición de seguridad; otro incluido en un esquema representa un componente o una conexión. Aunque puedan parecer semejantes, no son intercambiables.

    .bloque-texto-g.bloque-texto-g--inverso.bg7.p-3.p-sm-4.p-md-5.mb-3
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/img12.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Los símbolos destinados a equipos se encuentran normalizados principalmente en las normas ISO 7000 e IEC 60417. Se utilizan para identificar partes, estados funcionales, conexiones o instrucciones de operación. En cambio, la norma IEC 60617 reúne símbolos aplicables a diagramas electrotécnicos. Las señales de prevención, obligación, prohibición, emergencia y protección contra incendios se tratan en la norma ISO 7010:2019 (ISO, 2019c, 2019d; International Electrotechnical Commission [IEC], 2026a, 2026b). 
          br
       
    .titulo-sexto.color-acento-contenido(data-aos='fade-right')
      h5 Tabla 1. 
      span Clasificación de la simbología presente en la documentación y el equipo

    .tabla-a.color-primario.mb-4
      table
        thead
          tr
            th Categoría
            th Finalidad
            th Ubicación habitual
            th Criterio de interpretación
        tbody
          tr
            td Símbolos funcionales del equipo
            td Identifican mandos, estados, conexiones o funciones operativas.
            td Paneles, botones, pantallas, cubiertas y puntos de conexión.
            td Deben interpretarse conforme a ISO 7000, IEC 60417 o la leyenda específica del fabricante.

          tr
            td Señales de seguridad
            td Comunican prohibiciones, advertencias, obligaciones, condiciones de emergencia o equipos contra incendio.
            td Cabezal, mesa, caja de control, motor, guardas y área de instalación.
            td La forma, el color y el pictograma actúan conjuntamente para comunicar el mensaje.

          tr
            td Símbolos electrotécnicos
            td Representan conductores, conexiones, interruptores, sensores, motores, protecciones y otros componentes.
            td Diagramas eléctricos, electrónicos y de control.
            td Deben leerse según IEC 60617 y junto con las designaciones del circuito.

          tr
            td Símbolos neumáticos
            td Representan válvulas, actuadores, reguladores, fuentes y líneas de aire.
            td Diagramas neumáticos y manuales de servicio.
            td La posición, las conexiones y el sentido de flujo determinan la función representada.

          tr
            td Símbolos de magnitudes y unidades
            td Expresan variables físicas y sus unidades de medida.
            td Placas, hojas técnicas, procedimientos y registros de comprobación.
            td Deben conservar la notación y las unidades establecidas para la magnitud correspondiente.

          tr
            td Iconos del fabricante
            td Identifican funciones propias del panel, software o dispositivo instalado.
            td Pantallas, menús, teclas programables y aplicaciones de diagnóstico.
            td Requieren consulta de la leyenda incluida en el manual de la versión correspondiente.

          tr
            td Referencias de despiece
            td Vinculan cada componente ilustrado con su registro en la lista de partes.
            td Vistas explotadas, dibujos de conjunto y catálogos.
            td No deben confundirse con el número comercial o código definitivo del repuesto.

          tr
            td Códigos de advertencia y alarma
            td Informan anomalías, bloqueos o condiciones de protección detectadas por el sistema.
            td Pantallas, indicadores luminosos y manuales de diagnóstico.
            td Su significado debe consultarse en la tabla de alarmas del modelo y versión instalados.


    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Lectura de los símbolos

    .row.justify-content-center.mb-3(data-aos="zoom-in-left")
        .col-lg-5.mb-3.col-md-8.p-0.col-10
          img(src='@/assets/curso/temas/t2/img13.png', alt='')
        .col-lg-7
          .row.justify-content-center
            .col-lg-2.mb-3.col-4.col-md-2
              img(src='@/assets/curso/temas/t2/img14.svg', alt='')
            .col-lg-10
              p Un pictograma no debe interpretarse de manera aislada cuando se encuentra acompañado por una palabra de advertencia, un código o una instrucción complementaria. El triángulo señala una advertencia, pero el pictograma interior permite reconocer la naturaleza del peligro. De forma semejante, una flecha puede representar dirección de movimiento, sentido de ajuste, circulación de lubricante o navegación dentro de un menú; su significado depende del elemento sobre el cual se encuentra y de la explicación suministrada en el manual.

          p En los controles eléctricos, los símbolos de conexión, desconexión y espera no significan necesariamente que el equipo se encuentre aislado de toda fuente de energía. Un mando puede detener el movimiento operativo y conservar energizados determinados circuitos. Por ello, la posición de un botón no reemplaza la desconexión, la comprobación de ausencia de energía ni los procedimientos establecidos para una intervención técnica.
    p Los códigos de alarma tampoco deben traducirse a partir de otro modelo. Un mismo código alfanumérico puede representar fallas diferentes según el controlador, la versión del software o la configuración del equipo. El diagnóstico exige consultar la tabla correspondiente, verificar la condición indicada y registrar la acción realizada, sin limitarse a eliminar el mensaje mediante reinicio.

    .cajon.color-acento-contenido.p-4.mb-4
      .h5 Regla de interpretación
      p Cuando un símbolo no se encuentre identificado con certeza, no debe asignársele un significado por semejanza visual. La consulta debe realizarse en el manual correspondiente, la leyenda del diagrama o la norma técnica aplicable. 

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Lectura de las especificaciones

    p Las especificaciones describen los límites y capacidades declarados para el equipo. Su revisión permite establecer si la máquina resulta técnicamente compatible con el material, la puntada, la operación y las condiciones de instalación. Los datos deben analizarse como un sistema: la velocidad máxima, por ejemplo, puede estar condicionada por la longitud de puntada, el tipo de material, los dispositivos instalados o el periodo de funcionamiento.
    
    .titulo-franja.mb-4(data-aos="zoom-in-left")
      h3.mb-0 Campos para la interpretación de las especificaciones técnicas


    AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="zoom-in-left")
      .row.justify-content-center(titulo="Aplicación y puntada")
        .col-lg-6.mb-2.mb-md-0
          ul.lista-ul--color
            li.d-flex.mb-3
              i.fas.fa-angle-right2
              div
                p.mb-0 #[b Aplicación prevista]
                p.mb-0 #[b Información que proporciona:] identifica los materiales, operaciones o intervalos de trabajo contemplados por el fabricante.
                p.mb-0 #[b Aplicación técnica:] permite determinar si el equipo corresponde al proceso sin exceder su uso previsto.

            li.d-flex.mb-0
              i.fas.fa-angle-right2
              div
                p.mb-0 #[b Clase o tipo de puntada]
                p.mb-0 #[b Información que proporciona:] define la estructura de entrelazamiento que puede formar la máquina.
                p.mb-0 #[b Aplicación técnica:] facilita la correspondencia con la ficha técnica y el requisito funcional de la costura.

        .col-lg-5.col-md-9
          figure
            img(src='@/assets/curso/temas/t2/sly1.png', alt='')
          ul.lista-ul--color
            li.d-flex.mb-0
              i.fas.fa-angle-right2
              div
                p.mb-0 #[b Número de agujas e hilos]
                p.mb-0 #[b Información que proporciona:] describe la configuración básica de formación de puntada.
                p.mb-0 #[b Aplicación técnica:] permite comprobar enhebrado, calibre, separación entre agujas y consumo de hilo.

      .row.justify-content-center(titulo="Parámetros de costura")
        .col-lg-6.mb-2.mb-md-0
          ul.lista-ul--color
            li.d-flex.mb-3
              i.fas.fa-angle-right2
              div
                p.mb-0 #[b Velocidad máxima]
                p.mb-0 #[b Información que proporciona:] indica el límite superior declarado para el funcionamiento del modelo.
                p.mb-0 #[b Aplicación técnica:] sirve como restricción técnica, no como velocidad obligatoria de producción.

            li.d-flex.mb-3
              i.fas.fa-angle-right2
              div
                p.mb-0 #[b Longitud de puntada]
                p.mb-0 #[b Información que proporciona:] establece el intervalo de regulación disponible.
                p.mb-0 #[b Aplicación técnica:] permite verificar si puede obtenerse la densidad exigida por el producto.

            li.d-flex.mb-0
              i.fas.fa-angle-right2
              div
                p.mb-0 #[b Sistema y calibre de aguja]
                p.mb-0 #[b Información que proporciona:] identifica la geometría de aguja compatible y el intervalo admitido.
                p.mb-0 #[b Aplicación técnica:] evita instalar agujas con longitud, talón o calibre incompatibles.

        .col-lg-5.col-md-9
          figure
            img(src='@/assets/curso/temas/t2/sly2.png', alt='')
          ul.lista-ul--color
            li.d-flex.mb-3
              i.fas.fa-angle-right2
              div
                p.mb-0 #[b Altura del prensatelas]
                p.mb-0 #[b Información que proporciona:] indica la apertura disponible para introducir o liberar el material.
                p.mb-0 #[b Aplicación técnica:] orienta la valoración del número de capas y los cambios de espesor.

            li.d-flex.mb-0
              i.fas.fa-angle-right2
              div
                p.mb-0 #[b Ancho o calibre de costura]
                p.mb-0 #[b Información que proporciona:] define separaciones entre agujas, anchura de sobrehilado o configuración de la galga.
                p.mb-0 #[b Aplicación técnica:] permite comprobar correspondencia con márgenes, dimensiones y apariencia requerida.

      .row.justify-content-center(titulo="Alimentación y lubricación")
        .col-lg-6.mb-2.mb-md-0
          ul.lista-ul--color
            li.d-flex.mb-3
              i.fas.fa-angle-right2
              div
                p.mb-0 #[b Tipo de alimentación]
                p.mb-0 #[b Información que proporciona:] informa si el avance es inferior, diferencial, por aguja, doble, superior u otro.
                p.mb-0 #[b Aplicación técnica:] permite valorar el control de capas y la respuesta frente a materiales difíciles de transportar.

            li.d-flex.mb-0
              i.fas.fa-angle-right2
              div
                p.mb-0 #[b Sistema de lubricación]
                p.mb-0 #[b Información que proporciona:] indica el método y el lubricante requerido para los mecanismos.
                p.mb-0 #[b Aplicación técnica:] orienta la inspección del nivel, suministro y compatibilidad del aceite.

        .col-lg-5.col-md-9
          figure
            img(src='@/assets/curso/temas/t2/sly3.png', alt='')

      .row.justify-content-center(titulo="Instalación y condiciones de servicio")
        .col-lg-6.mb-2.mb-md-0
          ul.lista-ul--color
            li.d-flex.mb-3
              i.fas.fa-angle-right2
              div
                p.mb-0 #[b Alimentación eléctrica]
                p.mb-0 #[b Información que proporciona:] especifica tensión, frecuencia, fases, potencia y condiciones de conexión.
                p.mb-0 #[b Aplicación técnica:] permite comprobar compatibilidad con la instalación y los dispositivos de protección.

            li.d-flex.mb-3
              i.fas.fa-angle-right2
              div
                p.mb-0 #[b Suministro neumático]
                p.mb-0 #[b Información que proporciona:] establece presión, calidad y consumo de aire cuando existen actuadores neumáticos.
                p.mb-0 #[b Aplicación técnica:] permite dimensionar y verificar la fuente, el regulador y las conexiones.

            li.d-flex.mb-0
              i.fas.fa-angle-right2
              div
                p.mb-0 #[b Dimensiones y masa]
                p.mb-0 #[b Información que proporciona:] indica requerimientos físicos de ubicación y manipulación.
                p.mb-0 #[b Aplicación técnica:] facilita la planificación del espacio, la mesa, el transporte y la estabilidad.

        .col-lg-5.col-md-9
          figure
            img(src='@/assets/curso/temas/t2/sly4.png', alt='')
          ul.lista-ul--color
            li.d-flex.mb-3
              i.fas.fa-angle-right2
              div
                p.mb-0 #[b Condiciones ambientales]
                p.mb-0 #[b Información que proporciona:] define intervalos de temperatura, humedad u otras restricciones de funcionamiento.
                p.mb-0 #[b Aplicación técnica:] permite prevenir fallas asociadas con ambientes no contemplados por el fabricante.

            li.d-flex.mb-0
              i.fas.fa-angle-right2
              div
                p.mb-0 #[b Nivel de ruido o emisiones]
                p.mb-0 #[b Información que proporciona:] informa los valores declarados y las condiciones bajo las cuales fueron determinados.
                p.mb-0 #[b Aplicación técnica:] apoya la evaluación de exposición y la definición de controles complementarios.

    .row.justify-content-center.mb-3.bg2.g-0(data-aos="zoom-in-left")
        .col-lg-5.p-0
          img.w-100.h-100.d-block.object-fit-cover(src='@/assets/curso/temas/t2/img01.png', alt='')
        .col-lg-7
          .row.mb-0.p-4
            p La velocidad máxima merece una interpretación cuidadosa. Representa una capacidad límite obtenida bajo condiciones definidas por el fabricante; no constituye por sí misma el valor adecuado para cada operación. El material, el hilo, la aguja, el número de capas, la precisión requerida y los aditamentos instalados pueden exigir una reducción. Del mismo modo, la máxima elevación del prensatelas no confirma que el equipo pueda coser de manera estable todo material que físicamente pueda introducirse bajo este elemento.
            p Las unidades deben conservarse tal como se especifican y convertirse mediante relaciones documentadas cuando resulte necesario. La ISO 80000-1 establece principios generales sobre magnitudes, unidades y símbolos; su aplicación reduce errores producidos por confundir milímetros con pulgadas, revoluciones por minuto con puntadas por minuto o presión nominal con presión de trabajo (ISO, 2022b). 

    .subt.mb-4(data-aos='fade-right')
        img(src='@/assets/curso/temas/t1/ico.svg', alt='')
        h3.mb-0.mx-3 Ejemplo de lectura integrada


    .bloque-texto-g.bloque-texto-g--inverso.bg7.p-3.p-sm-4.p-md-5.mb-3
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/img15.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Una hoja técnica indica que una máquina admite cierta velocidad máxima, una longitud de puntada determinada y un sistema específico de aguja. Antes de asignarla a una operación se verifica la clase de puntada requerida, el material, el número de capas, la configuración instalada y el aditamento. Posteriormente se consulta el manual para establecer la velocidad de prueba, el enhebrado, la lubricación y los parámetros iniciales. La muestra resultante confirma si la capacidad declarada puede utilizarse sin afectar dimensiones, apariencia, resistencia o estabilidad de la costura.
          br
    p La lectura técnica final debe integrar placa, hoja de especificaciones, manual de operación, catálogo de partes, manual de servicio y registros internos. Ninguno de estos documentos, considerado por separado, describe completamente la condición actual del equipo. La trazabilidad se alcanza cuando la identificación de la máquina coincide con la versión documental, los parámetros registrados y los dispositivos realmente instalados.










</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
