export default {
  global: {
    Name: 'Gestión de recursos técnicos, mantenimiento e inventarios',
    Description:
      'Este componente aborda la caracterización de los recursos técnicos utilizados en confección, mediante el reconocimiento de los mecanismos, funciones, parámetros de operación y relaciones de sincronización de las máquinas. Integra la interpretación de manuales, catálogos de partes, simbología y especificaciones, junto con la aplicación de estrategias de mantenimiento preventivo, predictivo, correctivo y productivo total. Finalmente, relaciona los requerimientos establecidos en la ficha técnica con las existencias, suministros pendientes y necesidades de cada orden de producción.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.svg',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.svg',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Recursos técnicos de confección',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Mecanismos y funciones de las máquinas',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Parámetros de operación',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Sincronización y calibración',
            hash: 't_1_3',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Información técnica del equipo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Manuales de operación, despiece y servicio',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Simbología y especificaciones',
            hash: 't_2_2',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Gestión del mantenimiento',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Mantenimiento preventivo, predictivo y correctivo',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Mantenimiento productivo total',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Programación, registro y contingencias',
            hash: 't_3_3',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Gestión de inventarios',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Materias primas, insumos, producto en proceso y terminado',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Unidades, conversiones y conteo físico',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Kardex, trazabilidad y márgenes de error',
            hash: 't_4_3',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Control del suministro',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Requerimientos según ficha técnica',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Existencias, pendientes y orden de producción',
            hash: 't_5_2',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Cadena de custodia',
      significado:
        'sistema documentado que conserva la relación entre el origen, los movimientos, la transformación y el destino de un material o producto.',
    },
    {
      termino: 'Calibración',
      significado:
        'operación metrológica que establece la relación entre las indicaciones de un instrumento y valores de referencia asociados con sus incertidumbres.',
    },
    {
      termino: 'Criticidad',
      significado:
        'valoración del efecto que puede producir la falla o indisponibilidad de un activo sobre la seguridad, calidad, producción y continuidad operativa.',
    },
    {
      termino: 'Disponibilidad',
      significado:
        'capacidad de un equipo para encontrarse en condición de ejecutar la función requerida cuando se necesita.',
    },
    {
      termino: 'Inventario',
      significado:
        'conjunto de materiales, insumos, productos en proceso y productos terminados conservados bajo identificación y control.',
    },
    {
      termino: 'Kardex',
      significado:
        'registro cronológico de entradas, salidas, transferencias y saldos de una referencia de inventario.',
    },
    {
      termino: 'Lote',
      significado:
        'cantidad definida de materiales o productos vinculada con condiciones comunes de fabricación, recepción o procesamiento.',
    },
    {
      termino: 'Mantenimiento correctivo',
      significado:
        'intervención ejecutada después de detectar una falla, con el propósito de restablecer la función requerida.',
    },
    {
      termino: 'Mantenimiento predictivo',
      significado:
        'estrategia que utiliza tendencias y análisis de condición para anticipar la evolución de una degradación.',
    },
    {
      termino: 'Mantenimiento preventivo',
      significado:
        'intervención realizada antes de una falla para reducir su probabilidad o controlar el deterioro.',
    },
    {
      termino: 'Mantenimiento productivo total',
      significado:
        'sistema participativo orientado a prevenir pérdidas, fallas, defectos y paradas mediante el cuidado y mejoramiento de los equipos.',
    },
    {
      termino: 'Orden de trabajo',
      significado:
        'documento que formaliza, describe y registra una intervención de mantenimiento, sus recursos, resultados y responsables.',
    },
    {
      termino: 'Requerimiento neto',
      significado:
        'cantidad pendiente por asegurar después de descontar las existencias utilizables y los recibos confirmados.',
    },
    {
      termino: 'Sincronización',
      significado:
        'relación temporal y espacial entre los mecanismos que intervienen en el ciclo de funcionamiento de una máquina.',
    },
    {
      termino: 'Trazabilidad',
      significado:
        'capacidad de reconstruir la historia, ubicación, utilización y transformación de un material, lote, producto o activo.',
    },
  ],
  referencias: [
    {
      referencia:
        'British Standards Institution. (2022). Total productive maintenance (TPM) Implementing key performance indicators - Guide (PAS 1918:2022).',
    },
    {
      referencia:
        'Bureau International des Poids et Mesures. (2026). The International System of Units (9th ed., version 4.01).',
    },
    {
      referencia:
        'GS1. (2017). GS1 Global Traceability Standard (version 2.0).',
    },
    {
      referencia:
        'International Accounting Standards Board. (2003). NIC 2: Inventarios. IFRS Foundation.',
    },
    {
      referencia:
        'International Electrotechnical Commission. (2015). International Electrotechnical Vocabulary (IEV) - Part 192: Dependability (IEC 60050-192:2015).',
    },
    {
      referencia:
        'International Electrotechnical Commission. (2018). Failure modes and effects analysis (FMEA and FMECA) (IEC 60812:2018).',
    },
    {
      referencia:
        'International Electrotechnical Commission. (2025). Dependability management - Part 3-10: Application guide - Maintainability and maintenance (IEC 60300-3-10:2025).',
    },
    {
      referencia:
        'International Electrotechnical Commission. (2026a). Graphical symbols for use on equipment (IEC 60417:2026 DB).',
    },
    {
      referencia:
        'International Electrotechnical Commission. (2026b). Graphical symbols for diagrams (IEC 60617:2026 DB).',
    },
    {
      referencia:
        'International Electrotechnical Commission, Institute of Electrical and Electronics Engineers, & International Organization for Standardization. (2019). Preparation of information for use (instructions for use) of products - Part 1: Principles and general requirements (IEC/IEEE 82079-1:2019).',
    },
    {
      referencia:
        'International Organization for Standardization. (1977). Textiles - Woven fabrics - Determination of mass per unit length and mass per unit área (ISO 3801:1977).',
    },
    {
      referencia:
        'International Organization for Standardization. (1991). Textiles - Stitch types - Classification and terminology (ISO 4915:1991).',
    },
    {
      referencia:
        'International Organization for Standardization. (2005). Industrial sewing machines - Safety requirements for sewing machines, units and systems (ISO 10821:2005).',
    },
    {
      referencia:
        'International Organization for Standardization. (2006). Textiles - Fabrics - Determination of width and length (ISO 22198:2006).',
    },
    {
      referencia:
        'International Organization for Standardization. (2008). Technical product documentation - Parts lists (ISO 7573:2008).',
    },
    {
      referencia:
        'International Organization for Standardization. (2017). Sustainable procurement - Guidance (ISO 20400:2017).',
    },
    {
      referencia:
        'International Organization for Standardization. (2018a). Condition monitoring and diagnostics of machines - General guidelines (ISO 17359:2018).',
    },
    {
      referencia:
        'International Organization for Standardization. (2018b). Risk management – Guidelines (ISO 31000:2018).',
    },
    {
      referencia:
        'International Organization for Standardization. (2019a). Safety of machinery - Instruction handbook - General drafting principles (ISO 20607:2019).',
    },
    {
      referencia:
        'International Organization for Standardization. (2019b). Security and resilience - Business continuity management systems - Requirements (ISO 22301:2019).',
    },
    {
      referencia:
        'International Organization for Standardization. (2019c). Graphical symbols for use on equipment - Registered symbols (ISO 7000:2019).',
    },
    {
      referencia:
        'International Organization for Standardization. (2019d). Graphical symbols - Safety colours and safety signs - Registered safety signs (ISO 7010:2019).',
    },
    {
      referencia:
        'International Organization for Standardization. (2020). Chain of custody - General terminology and models (ISO 22095:2020).',
    },
    {
      referencia:
        'International Organization for Standardization. (2022a). Technical product documentation - Vocabulary - Terms relating to technical drawings, product definition and related documentation (ISO 10209:2022).',
    },
    {
      referencia:
        'International Organization for Standardization. (2022b). Quantities and units - Part 1: General (ISO 80000-1:2022).',
    },
    {
      referencia:
        'International Organization for Standardization. (2024a). Asset management - Vocabulary, overview and principles (ISO 55000:2024).',
    },
    {
      referencia:
        'International Organization for Standardization. (2024b). Asset management - Asset management system – Requirements (ISO 55001:2024).',
    },
    {
      referencia:
        'International Organization for Standardization. (2026). Sistemas de gestión de la calidad - Requisitos (ISO 9001:2026).',
    },
    {
      referencia:
        'Joint Committee for Guides in Metrology. (2012). JCGM 200:2012. International vocabulary of metrology - Basic and general concepts and associated terms (VIM) (3rd ed.). Bureau International des Poids et Mesures.',
    },
    {
      referencia:
        'JUKI Corporation. (2016). Manual de instrucciones de la serie MO-6800S (No. 03, documento 40159379).',
    },
    {
      referencia:
        'Mercado, E. C. (2007). Hands-on inventory management. Auerbach Publications.',
    },
    {
      referencia:
        'Mora Gutiérrez, L. A. (2009). Mantenimiento: planeación, ejecución y control. Alfaomega.',
    },
    {
      referencia:
        'Nakajima, S. (1988). Introduction to TPM: Total productive maintenance. Productivity Press.',
    },
    {
      referencia:
        'Nayak, R., & Padhye, R. (Eds.). (2015). Garment manufacturing technology. Woodhead Publishing.',
    },
    {
      referencia:
        'Silver, E. A., Pyke, D. F., & Thomas, D. J. (2017). Inventory and production management in supply chains (4th ed.). CRC Press.',
    },
    {
      referencia:
        'Wild, T. (2004). Improving inventory record accuracy. Butterworth-Heinemann.',
    },
    {
      referencia:
        'Wild, T. (2018). Best practice in inventory management (3rd ed.). Routledge.',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Edison Eduardo Mantilla Cuadros',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Paola Angélica Castro Salazar',
          cargo: 'Experta temática',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Angélica Varón Quintero',
          cargo: 'Evaluadora instruccional',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Yazmin Rocio Figueroa Pacheco',
          cargo: 'Diseñadora de contenidos digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Leonardo Castellanos Rodríguez',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Maria Alejandra Vera Briceño',
          cargo: 'Animadora y productora multimedia',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Laura Paola Gelvez Manosalva',
          cargo: 'Validadora y vinculadora de recursos educativos digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Sandra Liliana Cristancho Cruz',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
