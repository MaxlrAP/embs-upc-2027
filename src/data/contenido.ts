// Todo el texto de la página está aquí: para actualizar un dato, edita este archivo.
import marcos from '../assets/fotos/marcos-pari.jpg';
import rosangela from '../assets/fotos/rosangela-yampufe.jpg';
import carla from '../assets/fotos/carla-vilchez.jpg';
import jose from '../assets/fotos/jose-barrera.jpg';
import sami from '../assets/fotos/sami-figueroa.jpg';
import andrea from '../assets/fotos/andrea-paz.jpg';
import sergio from '../assets/fotos/sergio-salas.jpg';
import arduino from '../assets/fotos/arduino.jpg';
import resonancia from '../assets/fotos/resonancia.jpg';
import protesis from '../assets/fotos/protesis.jpg';

export const sitio = {
  titulo: 'IEEE EMBS UPC 2027 · Plan de trabajo',
  descripcion:
    'Plan de trabajo 2027 de la lista encabezada por Rosángela Yampufé para IEEE EMBS UPC: formación técnica, proyectos reales, vínculos con la industria y gestión transparente.',
  planPdf: 'https://drive.google.com/file/d/1bqsqGhh_22LBEM7OxAij-iFPlw9AruEh/view',
  // Completa cuando se confirme
  fechaVotacion: '22 y 23 de diciembre de 2026',
  enlaceVotacion: 'https://voting.vtools.ieee.org/',
  lista: 'Lista N.º 1',
};

export const navegacion = [
  { texto: 'Inicio', href: '#inicio' },
  { texto: 'Nuestro equipo', href: '#equipo' },
  { texto: 'Propuestas', href: '#propuestas' },
];

export const inicio = {
  descripcion:
    'Conoce al equipo y las propuestas de IEEE EMBS UPC 2027: investigación, formación técnica, innovación biomédica y oportunidades para nuestra comunidad estudiantil.',
};

// Íconos: investigacion, formacion, eventos, oportunidades, comunidad (dibujados en Propuestas.astro)
export const propuestas = [
  { numero: '01', icono: 'investigacion', titulo: 'Investigación e innovación', texto: 'Desarrollar dos proyectos biomédicos aplicados, con mentorías especializadas, seguimiento técnico y resultados documentados.' },
  { numero: '02', icono: 'formacion', titulo: 'Formación académica', texto: 'Promover talleres especializados, webinars y un bootcamp de Python, Git y procesamiento de bioseñales.' },
  { numero: '03', icono: 'eventos', titulo: 'Congresos y eventos', texto: 'Impulsar BioMotion IV, Neuralia II y National Biomechanics Day 2027, fortaleciendo la divulgación científica y la colaboración académica.' },
  { numero: '04', icono: 'oportunidades', titulo: 'Oportunidades profesionales', texto: 'Gestionar visitas técnicas a empresas del sector biomédico y clínicas, promover el networking y concretar al menos seis alianzas o colaboraciones con instituciones académicas, empresas y profesionales.' },
  { numero: '05', icono: 'comunidad', titulo: 'Comunidad e impacto social', texto: 'Alcanzar al menos 50 miembros IEEE EMBS activos, fortalecer el voluntariado y desarrollar jornadas educativas STEM para escolares.' },
];

export const plan = {
  titulo: 'Conoce nuestro Plan de Trabajo 2027',
  texto: 'Nuestra propuesta reúne objetivos medibles, actividades académicas, proyectos de investigación, alianzas estratégicas e iniciativas para fortalecer IEEE EMBS UPC.',
};

export const cifrasHero = [
  { valor: '12–16', texto: 'actividades académicas' },
  { valor: '3', texto: 'eventos emblemáticos' },
  { valor: '2', texto: 'proyectos aplicados' },
  { valor: '50+', texto: 'miembros EMBS vigentes' },
];

export const mision =
  'Promover la formación integral de estudiantes de Ingeniería Biomédica y carreras STEM afines con actividades académicas, científicas y profesionales de calidad. Impulsamos la investigación, la innovación tecnológica y el liderazgo estudiantil, y fortalecemos los vínculos con la academia, la industria y el sector salud.';

export const vision =
  'Consolidar a IEEE EMBS UPC como un capítulo estudiantil referente en el Perú, reconocido por la excelencia de sus actividades, su liderazgo y su aporte a la innovación biomédica, y que alcance reconocimientos nacionales e internacionales.';

export const valores = [
  'Responsabilidad',
  'Compromiso',
  'Transparencia',
  'Trabajo en equipo',
  'Excelencia académica',
  'Innovación y compromiso social',
];

export const metas = [
  { valor: '12–16', texto: 'conferencias, webinars, charlas y talleres' },
  { valor: '6', texto: 'alianzas con instituciones y empresas' },
  { valor: '2+', texto: 'visitas técnicas a la industria' },
  { valor: '2', texto: 'proyectos aplicados con mentor' },
  { valor: '2', texto: 'jornadas STEM, una en provincia' },
  { valor: '50+', texto: 'miembros IEEE EMBS vigentes' },
  { valor: '80+', texto: 'integrantes en la comunidad' },
  { valor: '2', texto: 'postulaciones a fondos IEEE' },
];

export const lineas = [
  {
    numero: '01',
    titulo: 'Tecnologías y dispositivos biomédicos',
    corto: 'Dispositivos biomédicos',
    texto: 'Diseño, prototipado y evaluación de tecnologías para monitoreo, diagnóstico y tratamiento.',
    temas: 'Instrumentación · Embebidos · Biomateriales · Ingeniería de tejidos',
    foto: arduino,
    alt: 'Placa Arduino con protoboard y componentes electrónicos',
  },
  {
    numero: '02',
    titulo: 'Inteligencia artificial y salud digital',
    corto: 'IA y salud digital',
    texto: 'Procesamiento e interpretación de información biomédica con herramientas computacionales.',
    temas: 'ECG, EEG, EMG y PPG · Imágenes médicas · Telemedicina · IoT médico',
    foto: resonancia,
    alt: 'Dos especialistas revisando una resonancia magnética de cerebro',
  },
  {
    numero: '03',
    titulo: 'Biomecánica e innovación clínica',
    corto: 'Biomecánica e innovación clínica',
    texto: 'Movimiento humano, rehabilitación y soluciones de ingeniería en entornos clínicos.',
    temas: 'Marcha y postura · Prótesis y órtesis · Ingeniería clínica',
    foto: protesis,
    alt: 'Ingeniero ajustando una prótesis de brazo a un paciente',
  },
];

export const eventos = [
  { fecha: 'Octubre · Congreso', titulo: 'BioMotion IV', texto: 'Congreso Internacional de Biomecánica con 6 a 10 ponentes nacionales e internacionales.' },
  { fecha: 'Agosto · Congreso', titulo: 'Neuralia II', texto: 'Congreso de Neurociencias: interfaces cerebro-computadora, neuroimagen y neurorrehabilitación.' },
  { fecha: 'Abril · STEM', titulo: 'National Biomechanics Day 2027', texto: 'Talleres y demostraciones para 80 a 100 escolares en UPC Monterrico.' },
  { fecha: 'Mayo–junio · Formación', titulo: 'Bootcamp computacional', texto: 'Python orientado a objetos, Git y GitHub, y procesamiento de bioseñales.' },
  { fecha: 'Marzo y julio · Competencias', titulo: 'PASKA y BioSolve 2027', texto: 'Equipos interdisciplinarios del capítulo en hackathons de innovación biomédica.' },
  { fecha: 'Marzo y agosto · Networking', titulo: 'Integración y BioMed Connect', texto: 'Encuentros entre estudiantes, egresados, investigadores y empresas del sector.' },
];

export const visitas = ['ROCA S.A.C.', 'AUNA', 'IDISAC', 'Jornada STEM en provincia'];

export const finanzas = [
  { titulo: 'Autogestión', texto: 'Merchandising institucional, certificados opcionales y talleres con aporte para recuperar costos.' },
  { titulo: 'Patrocinios', texto: 'Dossier institucional para obtener aportes económicos y en especie de empresas del sector.' },
  { titulo: 'Fondos IEEE', texto: 'TryEngineering STEM Grants, EPICS in IEEE, IEEE SPAx, Tech4Good y programas de EMBS.' },
  { titulo: 'Proyectos de investigación', texto: 'Laboratorios y asesoría UPC, más convocatorias conjuntas con otros capítulos.' },
];

// Para agregar una foto: guárdala en src/assets/fotos e impórtala arriba, como la de Marcos.
export const equipo = [
  { cargo: 'Presidenta', nombre: 'Rosángela Yampufé Pacheco', bio: 'Vicepresidenta de IEEE EMBS UPC 2026, subdirectora de RAS Insight y finalista de PASKA y BioSolve 2025. Comprometida con la investigación, innovación biomédica y el liderazgo estudiantil.', foto: rosangela, linkedin: 'https://www.linkedin.com/in/ros%C3%A1ngela-yampuf%C3%A9-pacheco-280542288/' },
  { cargo: 'Vicepresidenta', nombre: 'Carla Vílchez Lapa', bio: 'Secretaria y coordinadora de Logística de IEEE EMBS UPC 2026, ganadora del Best Poster en el ISC R9 2026. Busca unir hardware, software y práctica clínica para crear soluciones biomédicas con impacto real.', linkedin: 'https://www.linkedin.com/in/carla-alessandra-vilchez-lapa-7849a52b8/', foto: carla },
  { cargo: 'Vicepresidente', nombre: 'José Barrera Escobar', bio: 'Más de tres años en IEEE; fue vicepresidente y director de Proyectos de la Rama Estudiantil IEEE UPC.', foto: jose, linkedin: 'https://www.linkedin.com/in/jose-eduardo-barrera-escobar/' },
  { cargo: 'Secretaria', nombre: 'Sami Figueroa López', bio: 'Voluntaria de Proyectos en IEEE EMBS UPC 2026, expositora en IEEE ISC R9 y finalista de PASKA 2026. Enfocada en biomateriales, biofabricación e investigación biomédica aplicada con impacto real.', linkedin: 'https://www.linkedin.com/in/sami-danna-victoria-figueroa-l%C3%B3pez-859595376/', foto: sami },
  { cargo: 'Tesorero', nombre: 'Marcos Pari Menéndez', bio: 'Coordinador de Proyectos e Investigación de IEEE EMBS UPC 2026, becario de Beca 18 y fundador de KUBO Studio, startup de prótesis. Impulsará una tesorería transparente, ordenada y sostenible.', linkedin: 'https://www.linkedin.com/in/alejandroparimenendez/', foto: marcos },
  { cargo: 'Webmaster', nombre: 'Andrea Paz Gómez', bio: 'Subcoordinadora de Marketing en IEEE EMBS UPC 2026. Postula a Webmaster en IEEE UPC 2027 con el objetivo de fortalecer la comunidad estudiantil, impulsar nuevos talentos y generar oportunidades reales.', linkedin: 'https://www.linkedin.com/in/andrea-paz-2598133a0/', foto: andrea },
];

export const advisor = {
  nombre: 'Sergio Salas Arriarán',
  bio: 'Director de Ingeniería Biomédica UPC, magíster en Ingeniería Biomédica y candidato a doctor en Educación. Investigador y docente con trayectoria en innovación tecnológica y liderazgo académico.',
  linkedin: 'https://www.linkedin.com/in/sergio-salas-arriar%C3%A1n-23256b88/',
  foto: sergio,
};

export const hojaDeRuta = [
  {
    periodo: '2027-I',
    etapa: 'Activar',
    hitos: ['Presentación de la directiva y voluntariado', 'Campaña de membresía y PASKA 2027', 'National Biomechanics Day (abril)', 'Selección de 2 proyectos y mentores', 'Bootcamp y visitas a ROCA y AUNA'],
  },
  {
    periodo: '2027-II',
    etapa: 'Consolidar',
    hitos: ['BioSolve 2027 y segunda convocatoria', 'BioMed Connect y Neuralia II (agosto)', 'Visita a IDISAC y portafolio web', 'BioMotion IV (octubre) y EMBS Day Perú', 'Jornada STEM en provincia y balance anual'],
  },
];

export const pasosVotar = [
  { titulo: 'Ingresa a IEEE vTools Voting', texto: 'voting.vtools.ieee.org', enlace: 'https://voting.vtools.ieee.org/' },
  { titulo: 'Inicia sesión', texto: 'Usa tu cuenta de IEEE.' },
  { titulo: 'Selecciona la Lista N.º 1', texto: 'En la elección de la Directiva IEEE EMBS UPC, periodo 2027.' },
  { titulo: 'Guarda tu selección', texto: '¡Contamos contigo!' },
];

export const redes = [
  { texto: 'Instagram', href: 'https://www.instagram.com/ieeeembsupc' },
  { texto: 'LinkedIn', href: 'https://www.linkedin.com/company/ieee-embs-upc/' },
  { texto: 'Facebook', href: 'https://www.facebook.com/EMBSupc' },
  { texto: 'Web institucional', href: 'https://edu.ieee.org/pe-upcembs/' },
];

export const creditos = {
  fotos: 'Fotos: Unsplash y Pexels (licencias gratuitas)',
  diseno: 'Designed by Alejandro Pari - Maxl',
  github: 'https://github.com/MaxlrAP',
  githubUsuario: '@MaxlrAP',
};
