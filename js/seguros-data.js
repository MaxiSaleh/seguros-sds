/**
 * Catálogo de seguros de SDS – Silvio Darío Saleh, Productor Asesor de Seguros.
 * Las imágenes están organizadas en ./assets/img/categorias/ para facilitar su reemplazo
 * sin modificar la lógica del sitio.
 */
window.SDS_CONFIG = {
  whatsappNumber: '543515740101',
  whatsappUrl: 'https://wa.me/543515740101',
  displayPhone: '+543515740101',
  advisorName: 'SILVIO DARÍO SALEH',
  roleTitle: 'PRODUCTOR ASESOR DE SEGUROS',
  matricula: 'MP No 95.890',
  matriculaLabel: 'MATRÍCULA DE PRODUCTOR'
};

window.SEGUROS_DATA = [
  {
    id: 'vehiculos',
    nombre: 'VEHÍCULOS',
    imagen: './assets/img/categorias/vehiculos.jpg',
    imagenAlt: 'Vehículo circulando con tranquilidad en ruta',
    descripcionBreve:
      'Opciones de aseguramiento para tu movilidad diaria, vehículos de trabajo y flotas comerciales.',
    descripcionModal:
      'Te asesoramos para elegir la alternativa más adecuada según el uso, modelo y características de tu vehículo o flota, acompañándote en cada consulta.',
    coberturas: [
      'Autos',
      'Motos',
      'Camionetas',
      'Utilitarios',
      'Flotas'
    ],
    whatsappMensaje:
      'Hola Silvio, me gustaría solicitar asesoramiento y cotización para un seguro de VEHÍCULOS.'
  },
  {
    id: 'hogar-propiedades',
    nombre: 'HOGAR Y PROPIEDADES',
    imagen: './assets/img/categorias/hogar.jpg',
    imagenAlt: 'Vivienda residencial protegida al atardecer',
    descripcionBreve:
      'Alternativas orientadas a resguardar tu vivienda, departamento, bienes personales y consorcios.',
    descripcionModal:
      'Evaluamos junto a vos las características de tu propiedad para encontrar una propuesta acorde a tu hogar o edificio.',
    coberturas: [
      'Viviendas',
      'Departamentos',
      'Incendio',
      'Robo',
      'Responsabilidad civil',
      'Consorcios'
    ],
    whatsappMensaje:
      'Hola Silvio, me gustaría consultar por opciones de seguros para HOGAR Y PROPIEDADES.'
  },
  {
    id: 'vida-personas',
    nombre: 'VIDA Y PERSONAS',
    imagen: './assets/img/categorias/vida.jpg',
    imagenAlt: 'Familia caminando tranquila en un entorno natural',
    descripcionBreve:
      'Soluciones pensadas para el cuidado personal y el respaldo económico de tus seres queridos.',
    descripcionModal:
      'Conversamos sobre tus objetivos y situación familiar o laboral para acercarte opciones claras y transparentes de protección personal.',
    coberturas: [
      'Vida individual',
      'Vida colectivo',
      'Accidentes personales',
      'Protección familiar'
    ],
    whatsappMensaje:
      'Hola Silvio, quisiera recibir asesoramiento sobre seguros de VIDA Y PERSONAS.'
  },
  {
    id: 'comercios-emprendimientos',
    nombre: 'COMERCIOS Y EMPRENDIMIENTOS',
    imagen: './assets/img/categorias/comercios.jpg',
    imagenAlt: 'Local comercial moderno con iluminación cálida',
    descripcionBreve:
      'Respaldo para la continuidad de tu actividad comercial, tu espacio de trabajo y tu mercadería.',
    descripcionModal:
      'Analizamos el rubro y la operación de tu local, oficina o emprendimiento para presentarte alternativas adaptadas a tu actividad.',
    coberturas: [
      'Locales comerciales',
      'Oficinas',
      'Pequeños negocios',
      'Equipamiento',
      'Mercadería',
      'Responsabilidad civil'
    ],
    whatsappMensaje:
      'Hola Silvio, necesito asesoramiento para asegurar un COMERCIO O EMPRENDIMIENTO.'
  },
  {
    id: 'campo-agro',
    nombre: 'CAMPO Y AGRO',
    imagen: './assets/img/categorias/agro.svg',
    imagenAlt: 'Tractor trabajando en campo argentino al amanecer',
    descripcionBreve:
      'Asesoramiento específico para maquinaria agrícola, instalaciones rurales y actividad agropecuaria.',
    descripcionModal:
      'Entendemos las particularidades del trabajo rural y te orientamos para resguardar tus equipos e instalaciones productivas.',
    coberturas: [
      'Tractores',
      'Cosechadoras',
      'Maquinaria agrícola',
      'Riesgos agropecuarios',
      'Instalaciones rurales'
    ],
    whatsappMensaje:
      'Hola Silvio, me interesa consultar por seguros para CAMPO Y AGRO.'
  },
  {
    id: 'industria-maquinaria',
    nombre: 'INDUSTRIA Y MAQUINARIA',
    imagen: './assets/img/categorias/industria.svg',
    imagenAlt: 'Instalación industrial moderna con maquinaria técnica',
    descripcionBreve:
      'Alternativas para equipos técnicos, maquinaria industrial y responsabilidad civil empresarial.',
    descripcionModal:
      'Te acompañamos en el análisis de riesgos operativos de tu empresa o taller para encontrar opciones acordes a tu equipamiento.',
    coberturas: [
      'Maquinaria industrial',
      'Equipos técnicos',
      'Equipamiento electrónico',
      'Rotura de maquinaria',
      'Responsabilidad civil empresarial'
    ],
    whatsappMensaje:
      'Hola Silvio, quisiera consultar por seguros para INDUSTRIA Y MAQUINARIA.'
  },
  {
    id: 'tecnologia',
    nombre: 'TECNOLOGÍA',
    imagen: './assets/img/categorias/tecnologia.jpg',
    imagenAlt: 'Notebook, celular y equipamiento electrónico de trabajo',
    descripcionBreve:
      'Opciones para resguardar los dispositivos que utilizás a diario para trabajar, estudiar o comunicarte.',
    descripcionModal:
      'Consultanos según el tipo de equipo y su uso cotidiano o profesional para conocer las alternativas disponibles.',
    coberturas: [
      'Celulares',
      'Notebooks',
      'Computadoras',
      'Equipos electrónicos'
    ],
    whatsappMensaje:
      'Hola Silvio, quiero consultar por seguros para TECNOLOGÍA.'
  },
  {
    id: 'otros-seguros',
    nombre: 'OTROS SEGUROS',
    imagen: './assets/img/categorias/otros.svg',
    imagenAlt: 'Transporte de carga y logística en ruta',
    descripcionBreve:
      'Soluciones específicas para transporte, caución, actividad profesional, movilidad urbana y más.',
    descripcionModal:
      'Si necesitás asegurar un riesgo específico o tenés una consulta particular, te asesoramos de manera personalizada.',
    coberturas: [
      'Transporte',
      'Caución',
      'Responsabilidad civil profesional',
      'Bicicletas',
      'Accidentes personales',
      'Otros riesgos asegurables'
    ],
    whatsappMensaje:
      'Hola Silvio, necesito asesoramiento sobre OTROS SEGUROS.'
  }
];
