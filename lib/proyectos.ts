export type Proyecto = {
  slug: string;
  titulo: string;
  anio: string;
  contexto?: string; // individual, en equipo, tesis... (opcional)
  descripcion: string;
  stack: string[];
  repo?: string;
  demo?: string;
};

const gh = (repo: string) => `https://github.com/Alex05ander2004/${repo}`;

// Ordenados por relevancia. El primero se destaca también en la página de inicio.
export const proyectos: Proyecto[] = [
  {
    slug: 'facturacion-sunat',
    titulo: 'Facturación electrónica SUNAT',
    anio: '2026',
    contexto: 'Proyecto individual',
    descripcion:
      'Sistema para emitir facturas, boletas y notas de crédito y débito electrónicas de Perú. Genera el XML UBL 2.1, lo firma digitalmente, lo envía a SUNAT y guarda su respuesta, con PDF y código QR. Cubre bajas, resumen diario, detracciones, ventas al crédito y en dólares, todo probado contra el servicio beta de SUNAT y con pruebas de integración sobre PostgreSQL real.',
    stack: ['C#', '.NET', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Next.js', 'Docker', 'GitHub Actions'],
    repo: gh('Sistema_facturacion_SUNAT'),
  },
  {
    slug: 'airova',
    titulo: 'Airova',
    anio: '2026',
    contexto: 'Proyecto individual',
    descripcion:
      'Plataforma para gestionar buses, rutas, horarios y turnos, y registrar la asistencia del personal transportado. La reescribí por mi cuenta desde la idea de un proyecto grupal, con roles de administrador, conductor y trabajador, pruebas de extremo a extremo y despliegue en producción.',
    stack: ['React', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Docker', 'GitHub Actions'],
    repo: gh('SistemaControlDeBuses'),
    demo: 'https://airova-buses-web.onrender.com/',
  },
  {
    slug: 'monitoreo-postural',
    titulo: 'Monitoreo postural',
    anio: '2026',
    contexto: 'Tesis',
    descripcion:
      'Aplicación de escritorio que detecta en tiempo real, y sin enviar nada a la nube, cabeza adelantada, asimetría de hombros, fatiga ocular y somnolencia usando la cámara. Calibra la postura neutra de cada persona y guarda una bitácora local de eventos.',
    stack: ['Python', 'MediaPipe', 'OpenCV', 'SQLite'],
    repo: gh('Sistema_de_analisis_postural'),
  },
  {
    slug: 'wms-calzado',
    titulo: 'WMS Calzado',
    anio: '2026',
    descripcion:
      'Sistema de gestión de almacén para calzado: inventario por ubicación, movimientos con aprobación en varios niveles y seguridad por rol aplicada en la propia base de datos con Row-Level Security.',
    stack: ['PostgreSQL', 'Supabase', 'JavaScript'],
    repo: gh('PRACTICAS_CALZADO'),
  },
  {
    slug: 'refood',
    titulo: 'ReFood',
    anio: '2026',
    contexto: 'Proyecto de curso en equipo',
    descripcion:
      'Plataforma contra el desperdicio de alimentos: se publican productos próximos a vencer y los clientes los compran desde una app Android, con notificaciones push. Desarrollé el panel web de administración y estuve a cargo de la app Android y del backend.',
    stack: ['Kotlin', 'Jetpack Compose', 'Django REST Framework', 'React', 'PostgreSQL'],
    repo: gh('PROYECTO_FINAL_DANP'),
    demo: 'https://proyecto-final-danp.vercel.app',
  },
  {
    slug: 'parkflow',
    titulo: 'ParkFlow',
    anio: '2026',
    contexto: 'Proyecto en equipo',
    descripcion:
      'Maqueté y programé la landing page del producto, con diseño responsivo para distintos tamaños de pantalla, y contribuí en parte a la app móvil del equipo, que usa geolocalización.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Flutter', 'Supabase'],
    repo: 'https://github.com/AndreRH09/parkflow',
    demo: 'https://parkflow-kappa.vercel.app',
  },
  {
    slug: 'falex',
    titulo: 'Falex',
    anio: '2026',
    contexto: 'Freelance para Empresa de Transportes Falex',
    descripcion:
      'Aplicación móvil a medida para la gestión operativa y financiera de una empresa de transporte. Relevé los requerimientos con el cliente y entregué la app en un plazo corto, con formularios validados y base de datos local en el dispositivo.',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Drift', 'SQLite'],
    repo: gh('app-falex'),
  },
  {
    slug: 'emociones',
    titulo: 'Reconocimiento de emociones',
    anio: '2024',
    descripcion:
      'Reconocimiento facial y clasificación de emociones en tiempo real con una red neuronal entrenada en Keras.',
    stack: ['Python', 'OpenCV', 'TensorFlow', 'Keras'],
    repo: gh('Proyecto_IA'),
  },
];
