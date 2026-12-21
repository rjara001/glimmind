import type { DocsMeta, DocsSection } from '../types/docs';

export const DOCS_META: DocsMeta = {
  badge: 'Manual Completo y Referencia Oficial',
  title: 'Documentación Completa de Glimmind',
  subtitle:
    'Guía detallada sobre qué es Glimmind, cómo empezar desde cero, qué son los mazos y los grupos, cómo funciona el motor de 4 ciclos, los modos de estudio, la tecnología de voz, los límites por plan y las mejores prácticas para memorizar vocabulario y conceptos.',
  fileName: 'glimmind-documentacion',
};

export const DOCS_SECTIONS: DocsSection[] = [
  {
    id: 'que-es',
    number: 1,
    title: '¿Qué es Glimmind?',
    blocks: [
      {
        type: 'paragraph',
        text: 'Glimmind (glimmind.com) es una aplicación web de aprendizaje activo y memorización basada en tarjetas de estudio (flashcards) diseñada bajo una arquitectura Local-First. Su objetivo es ayudarte a recordar vocabulario de idiomas, conceptos técnicos, definiciones o pares de conocimiento mediante un sistema visual de 4 ciclos cognitivos, validación difusa de respuestas escritas y práctica interactiva por voz.',
      },
      {
        type: 'cards',
        columns: 3,
        items: [
          {
            title: 'Local-First y Offline',
            description:
              'Tus mazos y tu progreso se guardan primero en tu navegador para responder al instante y permitirte estudiar sin conexión. Si tienes cuenta, se sincronizan con Firebase en segundo plano.',
            tone: 'neutral',
          },
          {
            title: 'Sin intervalos opacos',
            description:
              'No necesitas calificar manualmente si una tarjeta fue "difícil" o "fácil" con fórmulas ocultas. Ves exactamente en qué ciclo está cada tarjeta dentro de la sesión.',
            tone: 'neutral',
          },
          {
            title: 'Multimodal',
            description:
              'Puedes estudiar escribiendo respuestas exactas o aproximadas, auto-evaluándote en modo rápido, o hablando mediante comandos y dictado de voz.',
            tone: 'neutral',
          },
        ],
      },
    ],
  },
  {
    id: 'como-iniciar',
    number: 2,
    title: 'Cómo iniciar (Primeros pasos)',
    blocks: [
      {
        type: 'paragraph',
        text: 'Al entrar en Glimmind puedes empezar de dos formas según cómo planees usar la plataforma:',
      },
      {
        type: 'cards',
        columns: 2,
        items: [
          {
            title: 'Opción A: Modo Invitado',
            description: 'Te permite entrar y estudiar de inmediato sin registrarte.',
            bullets: [
              'Todo se guarda exclusivamente en el almacenamiento local de tu navegador.',
              'Ideal para probar la dinámica de juego o estudiar en un único equipo.',
              'No incluye sincronización en la nube ni funciones de IA o voces de Google Cloud.',
            ],
            tone: 'neutral',
          },
          {
            title: 'Opción B: Cuenta con Google',
            description: 'Inicias sesión con tu cuenta de Google para desbloquear la nube y la IA.',
            bullets: [
              'Sincronización automática entre computadora, tablet o teléfono.',
              'Acceso al generador de mazos desde YouTube con IA y cuota diaria.',
              'Posibilidad de actualizar al Plan Premium (pago único) cuando lo necesites.',
            ],
            tone: 'indigo',
          },
        ],
      },
      {
        type: 'subheading',
        text: 'Tu primer mazo en el Dashboard',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          {
            text: 'Si tu espacio está vacío, verás la Tienda de Barajas (Onboarding) para explorar mazos preconstruidos, previsualizar sus tarjetas y agregarlos con un clic.',
          },
          {
            text: 'También puedes elegir crear un Mazo personalizado desde cero o importar tus propias listas en texto/CSV.',
          },
          {
            text: 'Una vez creado tu primer mazo, aparecerá en tu Dashboard con el botón para empezar a estudiar o editar.',
          },
        ],
      },
    ],
  },
  {
    id: 'mazos-y-tarjetas',
    number: 3,
    title: '¿Qué son los Mazos y las Tarjetas?',
    blocks: [
      {
        type: 'subheading',
        text: '¿Qué es una Tarjeta?',
      },
      {
        type: 'paragraph',
        text: 'Cada tarjeta representa una asociación de conocimiento. En el editor y en los importadores se compone de los siguientes campos:',
      },
      {
        type: 'cards',
        columns: 2,
        items: [
          {
            title: 'Término (Valor 1)',
            description:
              'La palabra, pregunta o concepto principal que aparece en el frente de la tarjeta.',
            tone: 'neutral',
          },
          {
            title: 'Definición (Valor 2)',
            description:
              'La traducción o respuesta esperada. Soporta múltiples respuestas válidas (multivalor) para aceptar sinónimos.',
            tone: 'neutral',
          },
          {
            title: 'Contexto (opcional)',
            description:
              'Una frase de ejemplo o nota aclaratoria que ayuda a recordar cómo se usa el término en la vida real.',
            tone: 'neutral',
          },
          {
            title: 'Etiquetas y Estado',
            description:
              'Tags para filtrar dentro del editor, más su estado actual en el juego (Nueva, Vista, Reconocida, Frecuente, Aprendida o Archivada).',
            tone: 'neutral',
          },
        ],
      },
      {
        type: 'subheading',
        text: '¿Qué es un Mazo?',
      },
      {
        type: 'paragraph',
        text: 'Un Mazo (o lista de asociaciones) es una colección temática de tarjetas con un nombre, un concepto descriptivo (por ejemplo: Inglés / Español o Verbos Irregulares) y su propia configuración independiente (modo de estudio, umbral de similitud, voces, dirección de tarjeta, etc.).',
      },
      {
        type: 'subheading',
        text: '5 formas de crear o llenar un Mazo',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          {
            title: '1. Creación manual en el editor:',
            text: 'Añade tarjetas una por una, edita términos, definiciones, contextos y etiquetas, o usa la traducción automática en lote para tarjetas seleccionadas (ES, FR, DE, PT).',
          },
          {
            title: '2. Pegar texto o importar CSV:',
            text: 'Desde Importar puedes pegar líneas o subir un archivo .csv usando coma (,), punto y coma (;) o tabulador. Las primeras 3 columnas se mapean en orden estricto: Valor 1, Valor 2 y Contexto.',
          },
          {
            title: '3. Extractor local de Vocabulario (Keywords):',
            text: 'Pega cualquier texto (mínimo 50 caracteres y 3 oraciones; máximo 10,000 caracteres) y el navegador extrae palabras clave relevantes localmente sin consumir cuota de IA ni requerir servidor.',
          },
          {
            title: '4. Generador desde YouTube (IA):',
            text: 'Requiere cuenta iniciada. Pega la URL de un video de YouTube (o su transcripción manual si el video no tiene subtítulos disponibles), elige el idioma destino, el nivel (B1 Intermedio o B2-C1 Avanzado) y el tamaño del mazo.',
          },
          {
            title: '5. Tienda de Barajas:',
            text: 'Mazos preconstruidos listos para estudiar. Antes de confirmar la importación, el sistema compara el contenido contra tus mazos actuales y clasifica las tarjetas en Nuevas, Similares y Existentes para que decidas cuáles importar y evites duplicados.',
          },
        ],
      },
      {
        type: 'tags',
        items: [
          { label: 'Express: 20 términos (15% cuota)', tone: 'emerald' },
          { label: 'Standard: 40 términos (30% cuota)', tone: 'amber' },
          { label: 'Extended: 80 términos (60% cuota)', tone: 'amber' },
          { label: 'Massive: 150 términos (100% cuota)', tone: 'rose' },
        ],
      },
    ],
  },
  {
    id: 'grupos-y-division',
    number: 4,
    title: '¿Qué son los Grupos y cómo se crean?',
    blocks: [
      {
        type: 'paragraph',
        text: 'En Glimmind el estudio está pensado en bloques manejables para no saturar la memoria. Cuando manejas grandes volúmenes de tarjetas, la organización en grupos ocurre de cuatro maneras concretas:',
      },
      {
        type: 'cards',
        columns: 2,
        items: [
          {
            title: '1. División automática en grupos al importar',
            description:
              'Al importar texto, CSV o contenido que supere el límite de tarjetas por mazo (por defecto 100 tarjetas), la pantalla de validación divide automáticamente las tarjetas en múltiples grupos o sub-mazos numerados (por ejemplo: MiMazo, MiMazo-2, MiMazo-3). Puedes ajustar este límite en Ajustes → Máximo de tarjetas por mazo (100, 300, 700 o 1,000).',
            tone: 'indigo',
          },
          {
            title: '2. Listas en digestión (Mazos grandes)',
            description:
              'Si creas o mantienes un único mazo con más de 200 tarjetas activas, el Dashboard lo destaca en la sección especial "Listas en digestión". Allí ves una barra de progreso multicolor por cada estado (Nueva, Vista, Reconocida, Frecuente, Aprendida) e hitos porcentuales de avance.',
            tone: 'neutral',
          },
          {
            title: '3. Agrupación por Etiquetas (Tags)',
            description:
              'Dentro del editor de un mazo puedes asignar etiquetas a cada tarjeta (por ejemplo: viajes, negocios, b2) y usar el filtro de etiquetas en la barra superior para aislar, editar o exportar ese subconjunto.',
            tone: 'neutral',
          },
          {
            title: '4. Agrupación semántica local',
            description:
              'Glimmind integra motores de procesamiento local en el navegador (embeddings multilingües mediante Web Workers y respaldo TF-IDF) para detectar similitud entre términos y evitar duplicados o agrupar vocabulario relacionado sin enviar tus listas a terceros.',
            tone: 'neutral',
          },
        ],
      },
    ],
  },
  {
    id: 'como-se-juega',
    number: 5,
    title: 'Cómo se juega paso a paso',
    blocks: [
      {
        type: 'list',
        ordered: true,
        numberedBadges: true,
        items: [
          {
            title: 'Elige un mazo:',
            text: 'Desde el Dashboard haz clic en estudiar cualquier mazo o usa el banner superior de Continuar para retomar el último mazo jugado.',
          },
          {
            title: 'Observa la tarjeta y su ciclo:',
            text: 'Verás el término (o la definición si activaste Invertir tarjetas), su ciclo actual (Nueva, Vista, Reconocida o Frecuente), el progreso de la cola y, si está habilitado, el botón de audio o pistas.',
          },
          {
            title: 'Responde o evalúate:',
            text: 'En Modo Examen escribe o dicta la respuesta y presiona Enter para validar el porcentaje de similitud. En Modo Entrenamiento piensa la respuesta, revélala y decide si pasar o continuar.',
          },
          {
            title: 'Avanza por los ciclos:',
            text: 'Cada respuesta acertada o tarjeta pasada actualiza la cola del ciclo global actual. Puedes editar una tarjeta sobre la marcha sin perder la partida.',
          },
          {
            title: 'Resumen final y guardado automático:',
            text: 'Cuando la cola activa queda vacía, aparece el resumen con tus tarjetas aprendidas, conocidas, reconocidas y vistas. Si sales antes de terminar, el estado exacto de la partida queda guardado para reanudarlo después.',
          },
        ],
      },
    ],
  },
  {
    id: 'ciclos',
    number: 6,
    title: 'El Sistema de los 4 Ciclos y Reglas de Progresión',
    blocks: [
      {
        type: 'paragraph',
        text: 'A diferencia de aplicaciones con intervalos de días opacos, Glimmind estructura cada sesión en cuatro ciclos visibles más una bolsa de tarjetas aprendidas:',
      },
      {
        type: 'cards',
        columns: 4,
        items: [
          {
            badge: 'Ciclo 1',
            title: 'Nueva',
            description:
              'Primer contacto. Si la aciertas directamente aquí, pasa a Aprendidas y sale del juego. Si usas Siguiente, sube a Ciclo 2.',
            tone: 'blue',
          },
          {
            badge: 'Ciclo 2',
            title: 'Vista',
            description:
              'Reconocimiento inicial. Si aciertas, queda marcada correcta en este ciclo y sale de la cola temporal. Si pasas con Siguiente, sube a Ciclo 3.',
            tone: 'sky',
          },
          {
            badge: 'Ciclo 3',
            title: 'Reconocida',
            description:
              'Consolidación. Si aciertas, queda marcada correcta y sale de la cola temporal. Si pasas con Siguiente, sube a Ciclo 4.',
            tone: 'amber',
          },
          {
            badge: 'Ciclo 4',
            title: 'Frecuente',
            description:
              'Refuerzo final (tope). Tanto al acertar como al pasar, la tarjeta queda validada y sale de la cola activa.',
            tone: 'rose',
          },
        ],
      },
      {
        type: 'table',
        headers: ['Etapa actual', 'Si aciertas', 'Si pasas (Siguiente)'],
        rows: [
          ['Ciclo 1 — Nueva', 'Pasa a Aprendidas (sale del juego)', 'Sube a Ciclo 2 (Vista)'],
          [
            'Ciclo 2 — Vista',
            'Permanece en Vista (validada en este ciclo)',
            'Sube a Ciclo 3 (Reconocida)',
          ],
          [
            'Ciclo 3 — Reconocida',
            'Permanece en Reconocida (validada en este ciclo)',
            'Sube a Ciclo 4 (Frecuente)',
          ],
          [
            'Ciclo 4 — Frecuente',
            'Permanece en Frecuente (validada)',
            'Permanece en Frecuente (validada)',
          ],
        ],
      },
      {
        type: 'callout',
        items: [
          {
            title: 'Validación incorrecta:',
            text: 'Fallar un intento no cambia el ciclo de la tarjeta; registra el intento con su porcentaje de similitud para que veas qué tan cerca estuviste.',
          },
          {
            title: 'Auto-avance tras fallos:',
            text: 'Tras 3 intentos fallidos consecutivos con la tarjeta revelada, el motor ejecuta automáticamente la acción de pasar para evitar que te quedes bloqueado en una sola tarjeta.',
          },
          {
            title: 'Regla de Gating (Ciclo Global + 1):',
            text: 'Una tarjeta nunca puede avanzar más de un ciclo por delante del ciclo global actual del mazo. Por ejemplo, mientras el mazo esté en Ciclo Global 1, ninguna tarjeta puede saltar más allá de Ciclo 2 (Vista) hasta que completes la ronda.',
          },
        ],
      },
    ],
  },
  {
    id: 'modos-y-validacion',
    number: 7,
    title: 'Modos de Estudio, Validación y Ajustes del Mazo',
    blocks: [
      {
        type: 'cards',
        columns: 2,
        items: [
          {
            title: '🎯 Modo Examen (Real)',
            description: 'Exige escritura activa o dictado por voz de la respuesta.',
            bullets: [
              'Evaluación mediante distancia de Levenshtein con porcentaje de similitud visible en pantalla.',
              'Umbral de aprobación configurable entre 50% y 100% (en pasos de 5%) desde los ajustes del mazo.',
              'Ideal para comprobar la memoria productiva y ortografía exacta antes de un examen o entrevista.',
            ],
            tone: 'neutral',
          },
          {
            title: '⚡ Modo Entrenamiento (Training)',
            description: 'Enfocado en repaso rápido y reconocimiento mental sin escritura obligatoria.',
            bullets: [
              'Piensas la respuesta, revelas la tarjeta y avanzas con un toque o con la barra espaciadora.',
              'Recomendado para la primera pasada de un mazo nuevo o sesiones rápidas desde el teléfono.',
            ],
            tone: 'neutral',
          },
        ],
      },
      {
        type: 'cards',
        columns: 3,
        items: [
          {
            title: 'Invertir tarjetas',
            description:
              'Cambia el orden entre Término y Definición (por ejemplo, practicar de Español a Inglés o viceversa) sin duplicar el mazo.',
            tone: 'neutral',
          },
          {
            title: 'Ignorar artículos',
            description:
              'Opción para no penalizar si omites artículos o partículas comunes como the, to, el, la al escribir.',
            tone: 'neutral',
          },
          {
            title: 'Pistas visuales',
            description:
              'Activa o desactiva ayudas parciales (como letras iniciales o enmascaradas) cuando necesitas un empujón sin revelar toda la respuesta.',
            tone: 'neutral',
          },
        ],
      },
    ],
  },
  {
    id: 'voz',
    number: 8,
    title: 'Tecnología de Voz, Reconocimiento y Comandos',
    blocks: [
      {
        type: 'paragraph',
        text: 'Cada mazo puede activar audio tanto para escuchar la pronunciación (TTS) como para dictar respuestas y controlar la sesión con tu voz (STT).',
      },
      {
        type: 'cards',
        columns: 2,
        items: [
          {
            title: 'Síntesis de Voz (Escuchar / TTS)',
            bullets: [
              'Navegador (Web Speech API): Disponible en todos los planes sin costo. Usa las voces instaladas en tu sistema operativo o navegador.',
              'Chirp 3 HD (Google Cloud): Voces neuronales de alta definición con entonación natural. Exclusivo del Plan Premium.',
              'Ajustes independientes: Puedes configurar idioma, velocidad y tono por separado para el Término y para la Definición.',
            ],
            tone: 'neutral',
          },
          {
            title: 'Reconocimiento de Voz (Dictar / STT)',
            bullets: [
              'Web Speech API: Reconocimiento rápido integrado en el navegador sin descargas adicionales.',
              'Vosk (Offline): Descarga un modelo compacto (~41 MB) una sola vez al activarlo y procesa tu voz 100% en tu dispositivo sin enviar grabaciones a servidores.',
              'Fallback y Grabación: En Ajustes generales puedes activar el respaldo tras 3 fallos seguidos del navegador, y (en Premium) guardar temporalmente grabaciones de audio.',
            ],
            tone: 'neutral',
          },
        ],
      },
      {
        type: 'subheading',
        text: 'Comandos de voz configurables durante el juego',
      },
      {
        type: 'paragraph',
        text: 'Puedes decir cualquiera de estas palabras clave (o personalizarlas en los ajustes del mazo) para controlar la sesión sin tocar el teclado:',
      },
      {
        type: 'cards',
        columns: 4,
        items: [
          { title: 'Revelar', description: 'revelar, mostrar, reveal, show', tone: 'neutral' },
          { title: 'Pasar / Siguiente', description: 'pasar, siguiente, next, pass', tone: 'neutral' },
          { title: 'Continuar', description: 'continuar, adelante, continue', tone: 'neutral' },
          { title: 'Detener', description: 'stop, detener, parar, alto', tone: 'neutral' },
        ],
      },
    ],
  },
  {
    id: 'atajos',
    number: 9,
    title: 'Atajos de Teclado para Estudio Ágil',
    blocks: [
      {
        type: 'paragraph',
        text: 'Durante la partida activa (cuando no estás editando una tarjeta ni en el modal de ajustes) puedes controlar el flujo directamente desde el teclado:',
      },
      {
        type: 'shortcuts',
        items: [
          {
            action: 'Modo Entrenamiento: revelar tarjeta o pasar si ya está revelada',
            keys: 'Espacio / Enter',
          },
          {
            action: 'Modo Examen: comprobar respuesta escrita',
            keys: 'Enter',
          },
          {
            action: 'Modo Examen (fuera del campo de texto y tarjeta revelada): pasar tarjeta',
            keys: 'Espacio',
          },
          {
            action: 'Tras acierto en la última tarjeta de la cola: avanzar al cierre',
            keys: 'Enter',
          },
        ],
      },
    ],
  },
  {
    id: 'metas-y-progreso',
    number: 10,
    title: 'Metas Diarias, Racha e Historial',
    blocks: [
      {
        type: 'cards',
        columns: 2,
        items: [
          {
            title: 'Meta diaria y Racha',
            description:
              'En la parte superior del Dashboard encuentras el widget de Meta diaria. Puedes elegir entre 30, 50 o 100 repasos por día. Muestra un anillo de progreso, tu racha de días consecutivos cumpliendo sesiones y el desglose de tarjetas repasadas hoy por estado (Nueva, Vista, Reconocida, Frecuente, Aprendida).',
            tone: 'neutral',
          },
          {
            title: 'Historial de actividad',
            description:
              'Por privacidad y ligereza, el Registro de historial viene desactivado por defecto en Ajustes. Si lo activas, registra movimientos entre listas, ediciones de tarjetas y avances entre ciclos para consultar tu actividad detallada.',
            tone: 'neutral',
          },
        ],
      },
    ],
  },
  {
    id: 'cuentas-y-limites',
    number: 11,
    title: 'Cuentas, Planes y Límites del Sistema',
    blocks: [
      {
        type: 'paragraph',
        text: 'Comparativa exacta entre el Modo Invitado, el Plan Gratuito y el Plan Premium (pago único, sin renovaciones automáticas):',
      },
      {
        type: 'table',
        headers: ['Capacidad / Límite', 'Invitado', 'Plan Gratuito', 'Plan Premium (Pago único)'],
        rows: [
          ['Almacenamiento', 'Solo local (navegador)', 'Local + Nube (Firebase)', 'Local + Nube (Firebase)'],
          ['Máximo de tarjetas', 'Según espacio del navegador', 'Hasta 1,000 tarjetas', 'Hasta 5,000 tarjetas'],
          ['Máximo de mazos', 'Según espacio del navegador', 'Hasta 50 mazos', 'Hasta 200 mazos'],
          ['Generador YouTube IA', 'No disponible', '100 puntos de cuota / día', '1,000 puntos de cuota / día'],
          ['Voces Chirp 3 HD (Nube)', 'No', 'No (usa Web Speech API)', 'Sí incluidas'],
          ['Grabación de audio en nube', 'No', 'No', 'Sí (opcional)'],
          ['Vosk Offline & Extractor local', 'Sí', 'Sí', 'Sí'],
          ['Exportación CSV / JSON', 'Sí', 'Sí', 'Sí'],
        ],
      },
    ],
  },
  {
    id: 'recomendaciones',
    number: 12,
    title: 'Recomendaciones de Uso (Buenas Prácticas)',
    blocks: [
      {
        type: 'cards',
        columns: 2,
        items: [
          {
            title: 'Mantén grupos de 30 a 100 tarjetas',
            description:
              'Es el tamaño ideal para completar los 4 ciclos en sesiones de 10 a 15 minutos sin fatiga mental. Si importas 300 palabras, deja activada la división automática en grupos de 100.',
            tone: 'emerald',
          },
          {
            title: 'Combina Entrenamiento y luego Examen',
            description:
              'Haz la primera vuelta de un mazo nuevo en Modo Entrenamiento para familiarizarte con las palabras y luego cambia el mazo a Modo Examen (umbral 85%–95%) para consolidar ortografía y evocación activa.',
            tone: 'emerald',
          },
          {
            title: 'Usa el campo Contexto y las Etiquetas',
            description:
              'Una palabra aislada se olvida rápido. Agregar una oración breve en Contexto mejora la retención y te permite filtrar por tema más adelante.',
            tone: 'emerald',
          },
          {
            title: 'Aprovecha el extractor local antes de gastar IA',
            description:
              'Si ya tienes un artículo o apuntes en texto, usa Importar → Vocabulario (corre local y gratis). Reserva la cuota diaria de YouTube IA para extraer modismos y phrasal verbs de videos reales.',
            tone: 'emerald',
          },
          {
            title: 'Invierte el sentido al dominar un mazo',
            description:
              'Cuando domines un mazo de idioma extranjero hacia tu lengua materna, activa Invertir tarjetas en los ajustes del mazo para entrenar la producción inversa.',
            tone: 'emerald',
          },
          {
            title: 'Haz respaldo si estudias como Invitado',
            description:
              'Si usas Modo Invitado, exporta tus mazos en CSV o JSON desde el editor o Ajustes antes de limpiar la caché del navegador o cambiar de equipo.',
            tone: 'emerald',
          },
        ],
      },
    ],
  },
  {
    id: 'que-se-puede-y-que-no',
    number: 13,
    title: 'Qué se puede hacer y qué NO se puede hacer',
    blocks: [
      {
        type: 'cards',
        columns: 2,
        items: [
          {
            title: 'Lo que SÍ puedes hacer',
            bullets: [
              'Estudiar sin conexión a internet gracias a la arquitectura Local-First.',
              'Crear, editar, duplicar, archivar, restaurar, traducir en lote y exportar tus mazos en CSV o JSON.',
              'Aceptar múltiples respuestas válidas en una misma tarjeta y ajustar el umbral de similitud Levenshtein.',
              'Usar reconocimiento de voz 100% offline con Vosk y configurar comandos de voz propios.',
              'Dividir importaciones masivas en grupos manejables automáticamente según tu límite configurado.',
              'Eliminar tu cuenta y todos tus datos de forma definitiva desde Ajustes en cualquier momento.',
            ],
            tone: 'emerald',
          },
          {
            title: 'Lo que NO se puede hacer (Límites y reglas)',
            bullets: [
              'No puedes usar YouTube IA, sincronización entre dispositivos ni voces Chirp 3 HD en Modo Invitado.',
              'No puedes usar voces neuronales Chirp 3 HD ni grabación de audio en la nube con el Plan Gratuito.',
              'No puedes superar el tope de tarjetas o mazos de tu plan (1,000 tarjetas / 50 mazos en Free; 5,000 tarjetas / 200 mazos en Premium).',
              'No puedes saltar ciclos manualmente más allá de globalCycle + 1; el motor bloquea saltos para asegurar la retención real.',
              'No puedes estudiar tarjetas marcadas como Archivadas hasta que las restaures en el editor del mazo.',
              'No hay suscripciones mensuales ocultas en Premium (es pago único) ni venta de datos o grabaciones de voz a terceros.',
            ],
            tone: 'rose',
          },
        ],
      },
    ],
  },
];
