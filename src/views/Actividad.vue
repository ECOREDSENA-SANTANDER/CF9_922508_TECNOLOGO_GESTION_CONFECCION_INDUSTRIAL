<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Cuestionario: gestión de recursos técnicos, mantenimiento e inventarios',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> evaluar la identificación de recursos técnicos, la gestión del mantenimiento y el control de inventarios y suministros en confección.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Qué mecanismo captura el bucle del hilo de aguja en una máquina de doble pespunte?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El sistema de dientes que desplaza las capas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El prensatelas que mantiene estable el tejido.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El garfio que enlaza el hilo de la bobina.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'El cortahílos que separa los extremos cosidos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto:
            '¿Cuál ajuste resulta pertinente ante la ondulación del borde en un tejido de punto?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Revisar el diferencial, la presión y la tensión.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Aumentar solamente la velocidad máxima de costura.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Reducir únicamente la frecuencia de lubricación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Modificar exclusivamente la posición del cortahílos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto:
            '¿Qué distingue técnicamente la sincronización de la calibración metrológica?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La sincronización determina el precio de los repuestos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La calibración sustituye las pruebas de funcionamiento.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La sincronización solo identifica el modelo del equipo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La sincronización coordina mecanismos y la calibración compara indicaciones con valores de referencia.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto:
            '¿Qué procedimiento debe preceder un ajuste interno de sincronización?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Aumentar la velocidad para identificar posibles contactos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Aislar las energías y consultar el manual del modelo.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Sustituir directamente el controlador de la máquina.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Modificar varias cotas para reducir el tiempo detenido.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto:
            '¿Qué documento permite identificar códigos y cantidades de repuestos mediante vistas de conjunto?',
          imagen: '@/assets/actividad/imagen05.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El registro de rendimiento diario de producción.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La ficha comercial de un producto terminado.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El catálogo de partes o manual de despiece.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'El boletín de secuencia de operaciones textiles.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto:
            '¿Qué documento orienta el diagnóstico y las cotas internas de sincronización?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El manual de servicio correspondiente al modelo.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'La orden comercial del lote de confección.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La etiqueta de empaque del producto terminado.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La matriz de consumo de insumos por talla.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto:
            '¿Qué debe verificarse antes de utilizar una instrucción técnica de una máquina?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Que el documento utilice colores semejantes al equipo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Que la fotografía muestre una máquina de la misma marca.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Que el archivo contenga la mayor cantidad de páginas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Que coincidan modelo, subclase y revisión documental.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto:
            '¿Cómo debe interpretarse la velocidad máxima indicada en la hoja de especificaciones?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Como el rendimiento exigible para todas las operaciones.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Como un límite técnico sujeto a material y operación.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Como la velocidad mínima establecida para el equipo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Como un valor independiente del hilo y las agujas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto:
            '¿Cuál intervención constituye mantenimiento preventivo predeterminado?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Programar limpieza y lubricación según el manual.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Reparar el motor después de perder funcionamiento.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Esperar una alarma para investigar el daño existente.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Cambiar piezas solo después de una avería total.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto:
            '¿Cuál situación caracteriza un enfoque de mantenimiento predictivo?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Cambiar una correa únicamente cuando se fracture.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Reiniciar el controlador después de cada alarma.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Analizar tendencias de vibración para anticipar deterioro.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Limpiar el cabezal en un horario previamente establecido.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto:
            '¿Qué actividad corresponde al mantenimiento autónomo dentro del TPM?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Desmontar mecanismos internos sin autorización técnica.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Reprogramar parámetros restringidos del controlador.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Cambiar componentes eléctricos de potencia defectuosos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Inspeccionar la limpieza y las guardas, y reportar anomalías.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto:
            '¿Qué condición debe cumplirse antes de liberar una máquina reparada para producción?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Que el cabezal encienda, aunque persistan defectos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Que supere pruebas de seguridad y calidad de costura.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Que los repuestos estén solicitados al proveedor.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Que la operación vuelva a funcionar sin registrar datos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto:
            '¿Cómo se clasifica una prenda ensamblada que aún no supera la inspección final?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Producto liberado y disponible para despacho inmediato.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Materia prima reservada para una nueva orden.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Producto terminado retenido hasta su liberación.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Insumo incorporable almacenado sin restricciones.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto:
            '¿Cuántas unidades se registran al recibir ocho cajas de quinientos botones cada una?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Cuatro mil botones en la unidad base establecida.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Cuatrocientos botones en la unidad base establecida.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Ocho mil botones en la unidad base establecida.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Cinco mil botones en la unidad base establecida.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto:
            '¿Qué saldo final produce un kardex con 300 unidades iniciales, 90 entradas y 120 salidas?',
          imagen: '@/assets/actividad/imagen05.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Un saldo final de doscientas diez unidades.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Un saldo final de trescientas noventa unidades.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Un saldo final de quinientas diez unidades.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Un saldo final de doscientas setenta unidades.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto:
            '¿Cuál medida es adecuada cuando el conteo físico difiere del saldo del sistema?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Modificar inmediatamente el saldo sin documentar diferencias.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Realizar reconteo e investigar movimientos antes del ajuste.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Compensar faltantes con sobrantes de referencias diferentes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Eliminar los documentos pendientes sin comprobar su origen.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto:
            '¿Cuál es el requerimiento bruto para 600 prendas que consumen 1,5 metros de tela cada una?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Se requieren seiscientos cincuenta metros de tela.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Se requieren setecientos cincuenta metros de tela.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Se requieren ochocientos cincuenta metros de tela.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Se requieren novecientos metros de tela.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto:
            '¿Qué cantidad disponible resulta de 900 metros físicos, 50 retenidos y 100 reservados?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Se dispone de setecientos cincuenta metros utilizables.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Se dispone de ochocientos cincuenta metros utilizables.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Se dispone de novecientos cincuenta metros utilizables.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Se dispone de seiscientos cincuenta metros utilizables.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto:
            '¿Qué suministro pendiente puede incluirse como cobertura proyectada de una orden?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Una solicitud interna sin proveedor ni fecha de entrega.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Una cotización verbal sin compromiso documentado.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Una entrega confirmada antes de la fecha requerida.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Un material recibido pero pendiente de inspección.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto:
            '¿Qué debe realizarse con el sobrante utilizable después de entregar materiales a producción?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Registrar una pérdida aunque el material conserve calidad.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Reintegrarlo mediante devolución vinculada con su lote.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Sumarlo como consumo efectivo de la orden cerrada.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Cambiar su código para separar el material almacenado.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: 'Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
