// Idioma preferido del cliente enviado por el servidor al iniciar sesión
// (cookie de un solo uso): se guarda como preferencia y se elimina.
(function () {
  try {
    var m = document.cookie.match(/(?:^|; )xs_login_lang=(es|en)(?:;|$)/);
    if (m) {
      localStorage.setItem('preferredLanguage', m[1]);
      document.cookie = 'xs_login_lang=; Max-Age=0; path=/';
    }
  } catch (e) { /* localStorage no disponible */ }
})();

/**
 * Sistema de internacionalización (i18n) para Xservicios
 * Maneja la traducción de contenido entre español e inglés
 */

// Evitar cargar dos veces el mismo archivo
if (typeof window.i18nLoaded !== 'undefined' && window.i18nLoaded) {
  console.log('⚠️ i18n.js ya está cargado - omitiendo duplicado');
} else {
  window.i18nLoaded = true;

const translations = {
  es: {
    // Navegación
    'nav.home': 'Inicio',
    'nav.fleet': 'Ver flota',
    'nav.services': 'Servicios',
    'nav.about': 'Nosotros',
    'nav.trips': 'Viajes',
    'nav.messages': 'Mensajes',
    
    // Común
    'common.loading': 'Cargando...',
    
    // Autenticación
    'auth.login': 'Iniciar sesión',
    'auth.user': 'Usuario',
    'auth.signUp': 'Crear cuenta',
    'auth.rememberMe': 'Recordarme',
    'auth.forgotPassword': '¿Olvidaste tu contraseña?',
    'auth.loginTitle': 'Inicia Sesión',
    'auth.loginSubtitle': 'Inicia sesión en cualquiera de tus cuentas existentes',
    'auth.signUpTitle': 'Crea una cuenta',
    'auth.signUpSubtitle': 'Regístrate para continuar',
    'auth.changePasswordTitle': 'Cambiar Contraseña',
    'auth.changePasswordSubtitle': 'Actualiza tu contraseña de acceso de forma segura',
    'auth.currentPassword': 'Contraseña actual',
    'auth.newPassword': 'Nueva contraseña',
    'auth.confirmPassword': 'Confirmar nueva contraseña',
    'auth.updatePassword': 'Actualizar Contraseña',
    'auth.username': 'Nombre de Usuario',
    'auth.noAccount': '¿No tienes una cuenta?',
    'auth.haveAccount': '¿Ya tienes cuenta?',
    
    // Perfil de usuario
    'profile.myProfile': 'Mi Perfil',
    'profile.myReservations': 'Mis Reservas',
    'profile.settings': 'Configuración',
    'profile.logout': 'Cerrar Sesión',
    'profile.status': 'Estado',
    'profile.personalInfo': 'Información Personal',
    'profile.accountInfo': 'Información de Cuenta',
    'profile.name': 'Nombre',
    'profile.username': 'Usuario',
    'profile.email': 'Email',
    'profile.phone': 'Teléfono',
    'profile.role': 'Rol',
    'profile.active': 'Activo',
    'profile.inactive': 'Inactivo',
    'profile.editProfile': 'Editar Perfil',
    'profile.changePassword': 'Cambiar Contraseña',
    'profile.back': 'Volver',
    'profile.infoSection.alwaysPunctual': 'Siempre Puntuales',
    'profile.infoSection.safe': '100% Seguro',
    'profile.infoSection.premiumService': 'Servicio Premium',
    'profile.infoSection.satisfiedCustomers': 'Clientes Satisfechos',
    'profile.edit.title': 'Editar Mi Perfil',
    'profile.edit.subtitle': 'Gestiona tu información personal y de contacto',
    'profile.edit.personalInfo': 'Información Personal',
    'profile.edit.fullName': 'Nombre Completo',
    'profile.edit.fullNamePlaceholder': 'Ej: Juan Carlos Pérez',
    'profile.edit.fullNameHelp': 'Tu nombre completo',
    'profile.edit.username': 'Usuario',
    'profile.edit.usernamePlaceholder': 'Ej: juancperez',
    'profile.edit.usernameHelp': 'Tu nombre de usuario único',
    'profile.edit.contactInfo': 'Información de Contacto',
    'profile.edit.email': 'Correo Electrónico',
    'profile.edit.emailPlaceholder': 'Ej: juan@ejemplo.com',
    'profile.edit.emailHelp': 'Tu correo electrónico de contacto',
    'profile.edit.phone': 'Teléfono',
    'profile.edit.phonePlaceholder': 'Ej: +507 6000 0000',
    'profile.edit.phoneHelp': 'Tu número para contacto directo',
    'profile.edit.address': 'Dirección',
    'profile.edit.addressPlaceholder': 'Ej: Calle Principal 123',
    'profile.edit.city': 'Ciudad',
    'profile.edit.cityPlaceholder': 'Ej: Panamá',
    'profile.edit.state': 'Provincia',
    'profile.edit.statePlaceholder': 'Ej: Panamá Oeste',
    'profile.edit.zipCode': 'Código Postal',
    'profile.edit.zipCodePlaceholder': 'Ej: 00000',
    'profile.edit.country': 'País',
    'profile.edit.countryPlaceholder': 'Ej: Panamá',
    'profile.edit.countryDefault': 'Panamá',
    'profile.edit.save': 'Guardar Cambios',
    'profile.edit.cancel': 'Cancelar',
    'profile.edit.required': '*',
    'hero.titlePart1': 'Transporte Turístico',
    'hero.titlePart2': 'de Lujo',
    'hero.bookNow': 'Reservar Ahora',
    
    // Hero Section - Home Public
    'homeHero.title': 'VISITA<br><span>BOCAS DEL TORO</span>',
    'homeHero.desc1': '<strong>Experiencia única.</strong> Descubre destinos increíbles con el mejor servicio de transporte turístico.',
    'homeHero.desc2': '<strong>Confort garantizado.</strong> Viaja con seguridad y estilo en nuestros vehículos de lujo.',
    'homeHero.desc3': '<strong>Guías expertos.</strong> Personal capacitado para hacer tu experiencia inolvidable.',
    
    // Hero Section - Home Login
    'homeLogin.heroTitle': 'Transporte turístico de lujo en Chiriquí',
    'homeLogin.heroDesc': 'Reserva un traslado seguro, puntual y de alta calidad con Xservicios.',
    'homeLogin.newReservation': 'Nueva Reserva',
    'homeLogin.quickSummary': 'Resumen Rápido',
    'homeLogin.myReservations': 'Mis Reservas',
    'homeLogin.rateService': 'Valorar Servicio',
    'homeLogin.serviceHistory': 'Historial de Servicios',
    'homeLogin.seeMore': 'Ver Más',
    'homeLogin.emptyRecent': 'No hay reservas recientes.',

    // Home Public
    'homePublic.heroTitle': 'Transporte turístico de lujo en Chiriquí',
    'homePublic.heroDesc': 'Reserva un traslado seguro, puntual y de alta calidad con Xservicios.',
    'homePublic.newReservation': 'Nueva Reserva',
    'homePublic.learnMore': 'Conocer Más',
    'homePublic.feature1Title': 'Disponibles 24/7',
    'homePublic.feature1Desc': 'Servicio disponible todo el día, todos los días. Contáctanos cuando nos necesites.',
    'homePublic.feature2Title': 'Puntual y Seguro',
    'homePublic.feature2Desc': 'Llegamos a tiempo con conductores profesionales y vehículos impecables.',
    'homePublic.feature3Title': 'Calidad Garantizada',
    'homePublic.feature3Desc': 'Vehículos de lujo mantenidos en excelentes condiciones.',
    'homePublic.ctaTitle': '¿Listo para tu próximo viaje?',
    'homePublic.ctaDesc': 'Reserva ahora y disfruta del transporte turístico más elegante de Chiriquí.',
    'homePublic.bookNow': 'Reservar Ahora',
    'homePublic.support': 'Hablar con Soporte',
    
    // About Section
    'about.title': 'Quiénes Somos',
    'about.description': 'En Xservicios somos un sistema de transporte turístico de lujo enfocado en ofrecer traslados seguros, eficientes y de alta calidad. Nuestra operación está diseñada para atender a clientes que valoran el confort, la puntualidad y un servicio confiable, brindando una experiencia de movilidad alineada con estándares premium en cada recorrido.',
    'about.button': 'Conoce Nuestra Historia',
    
    // Gallery Section
    'gallery.title': 'Nuestros Destinos',
    'gallery.subtitle': 'Descubre los lugares más hermosos de Chiriquí con nosotros',
    'gallery.button': 'Ver más',
    
    // Fleet Section
    'fleet.title': 'Acerca de Nuestra Flota',
    'fleet.description': 'Nuestra flota está compuesta por unidades modernas y cuidadosamente mantenidas, pensadas para garantizar comodidad y seguridad en todo momento. Contamos con dos buses tipo Coaster y dos buses con capacidad para 15 pasajeros, lo que nos permite atender traslados turísticos y corporativos con eficiencia, adaptándonos a diferentes necesidades sin comprometer la calidad del servicio.',
    'fleet.viewDetails': 'Ver Detalles',
    'fleet.capacity': 'Capacidad',
    'fleet.passengers': 'pasajeros',
    'fleet.available': 'Disponible',
    
    // Team Section
    'team.title': 'Nuestros Colaboradores',
    'team.description': 'Nuestros choferes son profesionales responsables, transparentes y comprometidos con su labor. Cada colaborador representa los valores de Xservicios, destacándose por su puntualidad, trato respetuoso y enfoque en la seguridad, asegurando que cada traslado se realice con el profesionalismo y la confianza que nuestros clientes esperan.',
    'team.button': 'Conocer al Equipo',
    
    // Features Section
    'features.premium': 'Servicio Premium',
    'features.satisfied': 'Clientes Satisfechos',
    'features.punctual': 'Siempre Puntuales',
    'features.luxury': 'Lujo y confort',
    'features.quality': 'Alta Calidad',
    
    // Services Section
    'services.title': 'Servicios exclusivos <span>de transporte turístico</span>',
    'services.card1Title': 'Traslados Privados',
    'services.card1Desc': 'Recogidas y traslados privados a cualquier hotel resort o destino turístico. Comodidad y puntualidad aseguradas.',
    'services.card2Title': 'Traslados desde y hacia el Aeropuerto',
    'services.card2Desc': 'Traslados puntuales y seguros predilados, y hacia el aeropuerto, puerta a puerta y sin esperas.',
    'services.card3Title': 'Tours por la Ciudad',
    'services.card3Desc': 'Explora Chiriquí con nuestros tours personalizables. Conoce los mejores lugares turísticos con estilo.',
    'services.card4Title': 'Excursiones',
    'services.card4Desc': 'Descubre playas paradisíacas, montañas y cascadas con nuestros choferes expertos.',
    'services.card5Title': 'Servicio por Hora',
    'services.card5Desc': 'Disposición por horas para negocios, eventos o recorridos personalizados a tu ritmo.',
    'services.card6Title': 'Eventos Especiales',
    'services.card6Desc': 'Traslados elegantes para bodas, cenas, reuniones o cualquier evento especial.',
    'services.from': 'desde',
    'services.defaultName': 'Servicio',
    'services.defaultDesc': 'Servicio disponible.',
    'services.consult': 'Consultar',
    'services.none': 'No hay servicios disponibles.',
    'services.loading': 'Cargando servicios...',
    'services.description': 'Descripción',
    'services.variants': 'Variantes',
    'services.lead': 'Explora experiencias pensadas para reservar rápido: precio base, disponibilidad y detalles claros antes de elegir.',
    'services.cardTitle': 'Reserva con confianza',
    'services.cardText': 'Compara opciones, revisa condiciones y asegura tu servicio en menos pasos.',
    'services.pill1': 'Confirmación rápida',
    'services.pill2': 'Precios claros',
    'services.pill3': 'Soporte 24/7',
    'services.detailIntro': 'Información detallada sobre el servicio',
    'services.reserveTitle': 'Reserva este servicio',
    'services.reserveText': 'Acepta los terminos y condiciones para solicitar tu reserva.',
    'services.customizeTitle': 'Personaliza tu servicio',
    'services.customizeText': 'Cuéntanos cambios de ruta, variantes o condiciones especiales. Te enviamos una propuesta a medida.',
    'btn.backServices': 'Volver a Servicios',

    
    // Service Detail
    'service.basePrice': 'Precio base',
    'service.status': 'Estado',
    'service.active': 'Disponible',
    'service.inactive': 'No disponible',

    // Service Descriptions and Variants
    'service.2.description': 'Servicio puerta a puerta al aeropuerto. Traslado seguro, puntual y cómodo en vehículos de lujo.',
    'service.2.variants': 'Traslado sencillo; Traslado con espera; Servicio compartido',
    'service.3.description': 'Excursión guiada a destinos de montaña. Descubre la belleza natural de Chiriquí con paradas fotográficas y guía experto.',
    'service.3.variants': 'Tour de medio día; Tour de día completo; Tour privado',
    'service.4.description': 'Servicio para eventos y viajes de empresa. Transporte seguro y profesional para tus grupos corporativos.',
    'service.4.variants': 'Transporte simple; Transporte con almuerzo; Paquete completo',
    'service.5.description': 'Ruta escolar segura y puntual. Recogida y entrega puntuales con máximas medidas de seguridad.',
    'service.5.variants': 'Ruta simple ida y vuelta; Ruta con actividades; Paquete semestral',
    'service.6.description': 'Recorrido por playas y puntos panorámicos de la costa chiriquense. Disfruta de vistas espectaculares.',
    'service.6.variants': 'Tour matutino; Tour vespertino; Tour nocturno',
    'service.7.description': 'Traslado entre David y Boquete. Servicio rápido y cómodo por carretera en vehículos de primera clase.',
    'service.7.variants': 'Traslado privado; Compartido; Ida y vuelta',
    'service.8.description': 'Tour completo de Boquete con paradas en los mejores lugares. Vistas del Volcán Barú y fincas de café.',
    'service.8.variants': 'Tour regular; Tour VIP con almuerzo; Tour fotográfico',
    'service.9.description': 'Ascenso al Volcán Barú en 4x4 seguido de caminata. Experiencia única al punto más alto de Panamá.',
    'service.9.variants': 'Ascenso amanecer; Ascenso nocturno; Tour completo dos días',
    'service.10.description': 'Tour a las aguas termales naturales en Caldera. Relájate en aguas cálidas rodeado de naturaleza.',
    'service.10.variants': 'Tour semi privado; Grupo reducido; Tour con almuerzo',
    'service.11.description': 'Recorrido por Volcán y Tierras Altas. Descubre pueblos pintorescos, miradores y flora nativa.',
    'service.11.variants': 'Tour regular; Tour VIP; Tour con estadía',
    'service.12.description': 'Traslado a la hermosa Playa Las Lajas. Arena blanca y aguas tranquilas del Pacífico.',
    'service.12.variants': 'Solo ida; Ida y vuelta en el día; Paquete fin de semana',
    
    // Reservations
    'reservations.title': 'Mis Reservas',
    'reservations.new': 'Nueva Reserva',
    'reservations.status': 'Estado',
    'reservations.pending': 'Pendiente',
    'reservations.confirmed': 'Confirmada',
    'reservations.completed': 'Completada',
    'reservations.cancelled': 'Cancelada',
    'reservations.date': 'Fecha',
    'reservations.time': 'Hora',
    'reservations.pickup': 'Recogida',
    'reservations.destination': 'Destino',
    'reservations.driver': 'Chofer',
    'reservations.vehicle': 'Vehículo',
    'reservations.cancel': 'Cancelar',
    'reservations.details': 'Ver Detalles',
    'reservations.pageTitle': 'Mis <span>Reservas</span>',
    'reservations.subtitle': 'Gestiona y visualiza tus reservas de transporte',
    'reservations.upcoming': 'Próximos Viajes',
    'reservations.completed': 'Completadas',
    'reservations.cancelled': 'Canceladas',
    'reservations.current': 'Reservas Actuales',
    'reservations.future': 'Futuras Reservas',
    'reservations.history': 'Historial de Reservas',
    'reservations.empty': 'No hay reservas en esta categoría',
    'reservations.bookNow': 'Crea tu primera reserva',
    'reservations.origin': 'Origen',
    'reservations.destination': 'Destino',
    'reservations.receiptTitle': 'Comprobante de Reserva',
    'reservations.tripDetails': 'Detalles del Viaje',
    'reservations.pickupTime': 'Hora de recogida',
    'reservations.duration': 'Duración',
    'reservations.transports': 'Transportes Utilizados',
    'reservations.unitDriver': 'Unidad y Conductor',
    'reservations.plate': 'Placa',
    'reservations.capacity': 'Capacidad',
    'reservations.passengers': 'pasajeros',
    'reservations.color': 'Color',
    'reservations.experience': 'Experiencia',
    'reservations.trips': 'Viajes completados',
    'reservations.totalAmount': 'Monto Total',
    'reservations.total': 'Total',
    'reservations.basePrice': 'Precio Base',
    'reservations.itbms': 'ITBMS',
    'reservations.serviceInfo': 'Información del Servicio',
    'reservations.service': 'Servicio',
    'reservations.pricing': 'Precios',
    'reservations.paymentStatus': 'Estado de Pago',
    'reservations.notes': 'Notas',
    'reservations.status.pendiente': 'Pendiente',
    'reservations.status.confirmada': 'Confirmada',
    'reservations.status.completada': 'Completada',
    'reservations.status.cancelada': 'Cancelada',
    'reservations.error': 'Error al cargar las reservas',
    'reservations.errorMessage': 'Intenta nuevamente en unos momentos',

    'reservations.empty': 'No hay reservas en esta sección',
    'reservations.origin': 'Origen',
    'reservations.receiptTitle': 'Comprobante de Reserva',
    'reservations.tripDetails': 'Detalles del Viaje',
    'reservations.pickupTime': 'Hora de recogida',
    'reservations.duration': 'Duración',
    'reservations.transports': 'Transportes Utilizados',
    'reservations.unitDriver': 'Unidad y Conductor',
    'reservations.plate': 'Placa',
    'reservations.capacity': 'Capacidad',
    'reservations.passengers': 'pasajeros',
    'reservations.color': 'Color',
    'reservations.experience': 'Experiencia',
    'reservations.trips': 'Viajes',
    'reservations.totalAmount': 'Monto Total',

    // Rate Service
    'rate.title': 'Valorar Servicio',
    'rate.pastRatings': 'Valoraciones Pasadas',
    'rate.filterAll': 'Todos',
    'rate.filterDrivers': 'Choferes',
    'rate.filterBuses': 'Buses',
    'rate.filterService': 'Servicio',
    'rate.pendingTrips': '{count} viaje(s) pendientes de valorar',
    'rate.ratingsCount': '{count} valoraciones',
    'rate.emptyPending': 'No tienes viajes pendientes de valorar',
    'rate.emptyRatings': 'No hay valoraciones para mostrar',
    'rate.thanks': 'Gracias por preferirnos',
    'rate.opinionHelp': 'Tu opinión nos ayuda a mejorar',
    'rate.rateDriver': 'Valorar Chofer',
    'rate.rateBus': 'Valorar Bus',
    'rate.rateService': 'Valorar Servicio General',
    'rate.commentDriver': 'Escribe tu comentario sobre el chofer (opcional)...',
    'rate.commentBus': 'Escribe tu comentario sobre el bus (opcional)...',
    'rate.commentService': 'Escribe tu comentario sobre el servicio (opcional)...',
    'rate.sendDriver': 'Enviar valoración del chofer',
    'rate.sendBus': 'Enviar valoración del bus',
    'rate.sendService': 'Enviar valoración del servicio',
    'rate.finishTrip': 'Finalizar valoración de este viaje',
    'rate.selectRating': 'Por favor selecciona una calificación antes de enviar',
    'rate.sending': 'Enviando...',
    'rate.sent': '✓ Enviada',
    'rate.saveError': 'Error al guardar valoración',
    'rate.sendError': 'Error al enviar la valoración. Intenta de nuevo.',
    'rate.sendOneBeforeFinish': 'Por favor envía al menos una valoración antes de finalizar',
    'rate.driver': 'Chofer',
    'rate.bus': 'Bus',
    'rate.service': 'Servicio',
    'rate.ratingOf': 'Valoración de',
    'rate.ratedOn': 'Valorado el',
    'rate.tripLabel': 'Viaje:',
    'rate.commentLabel': 'Comentario:',
    'rate.noComment': 'Sin comentario',
    'rate.nextPage': 'Siguiente',

    // Fleet (Full Page)
    'fleet.heroSubtitle': 'Transporte Premium',
    'fleet.heroTitle': 'Nuestra Flota',
    'fleet.heroDesc': 'Unidades modernas, cuidadosamente mantenidas para garantizar comodidad y seguridad en cada viaje.',
    'fleet.quoteTitle': 'Solicita tu Cotización',
    'fleet.quoteSubtitle': 'Completa el formulario y te contactaremos pronto',
    'fleet.quoteName': 'Tu nombre completo',
    'fleet.quoteEmail': 'Correo electrónico',
    'fleet.quoteDestination': 'Destino deseado',
    'fleet.quotePassengers': 'Número de pasajeros',
    'fleet.quoteNotes': 'Notas adicionales (opcional)',
    'fleet.quotePassengersError': 'Mínimo 1 pasajero requerido',
    'fleet.quoteSubmit': 'Solicitar Cotización',
    'fleet.feature1Title': 'Cobertura Regional',
    'fleet.feature1Desc': 'Ofrecemos servicios de transporte desde traslados privados hasta viajes grupales a cualquier destino en la región de Chiriquí.',
    'fleet.feature2Title': '100% Seguro',
    'fleet.feature2Desc': 'Nuestras unidades cuentan con todas las medidas de seguridad y nuestros choferes están capacitados profesionalmente.',
    'fleet.feature3Title': 'Flota Moderna',
    'fleet.feature3Desc': 'Contamos con buses tipo Coaster y unidades de 15 pasajeros equipados con aire acondicionado y asientos reclinables.',
    'fleet.moreInfo': 'Más información',
    'fleet.vehicleTitle': 'Flota <span>Vehicular</span>',
    'fleet.driversTitle': 'Nuestros <span>Choferes</span>',
    'fleet.driversSubtitle': 'Profesionales responsables, transparentes y comprometidos con brindar el mejor servicio',
    'fleet.noPicture': 'Sin foto',
    'fleet.since': 'Desde',
    'fleet.noDrivers': 'No hay choferes disponibles',
    'fleet.viewMore': 'Ver más',
    'fleet.alwaysPunctual': 'Siempre Puntuales',
    'fleet.safe': '100% Seguro',
    'fleet.premiumService': 'Servicio Premium',
    'fleet.satisfiedCustomers': 'Clientes Satisfechos',

    // New Reservation
    'newReservation.back': 'Volver',
    'newReservation.new': 'Nueva Reserva',
    'newReservation.myReservations': 'Mis Reservas',
    'newReservation.rateService': 'Valorar Servicio',
    'newReservation.detailTitle': 'Detalle del servicio',
    'newReservation.detailSubtitle': 'Revisa la informacion completa antes de reservar.',
    'newReservation.priceBaseLabel': 'Precio base',
    'newReservation.variantsLabel': 'Variantes',
    'newReservation.variantsEmpty': 'Sin variantes registradas.',
    'newReservation.statusActive': 'Activo',
    'newReservation.statusInactive': 'Inactivo',
    'newReservation.noServiceTitle': 'Servicio no disponible',
    'newReservation.noServiceDesc': 'Selecciona un servicio para ver sus detalles.',
    'newReservation.goToServices': 'Ver servicios',
    'newReservation.reserveNow': 'Reservar ahora',
    'newReservation.mapTitle': 'Mapa Interactivo',
    'newReservation.mapSubtitle': 'Haz clic para marcar tu destino en el mapa',
    'newReservation.selectBus': 'Seleccionar Bus',
    'newReservation.selectDriver': 'Seleccionar Chofer',
    'newReservation.pickupLocation': 'Ubicación de recogida',
    'newReservation.pickupPlaceholder': 'Ingresa ubicación de origen',
    'newReservation.destinationLocation': 'Ubicación de destino',
    'newReservation.destinationPlaceholder': 'Ingresa ubicación de destino',
    'newReservation.date': 'Fecha de la reserva',
    'newReservation.durationLabel': 'Duración estimada del recorrido',
    'newReservation.pickupTime': 'Hora de recogida',
    'newReservation.transportIncluded': 'Medios de transporte incluidos',
    'newReservation.totalPrice': 'Precio Total',
    'newReservation.priceBreakdown': 'Coaster + Taxi Acuático incluidos',
    'newReservation.schedule': 'Agendar Reserva',
    'newReservation.included': 'incluidos',
    'newReservation.selectDate': 'Por favor selecciona una fecha',
    'newReservation.scheduled': 'Reserva agendada:',
    'newReservation.dateLabel': 'Fecha',
    'newReservation.at': 'a las',
    
    // Destinations
    'destinations.discover': 'Descubre',
    'destinations.subtitle': 'La tierra de la eterna primavera te espera. Explora los destinos mas impresionantes del occidente de Panama con nuestro servicio de transporte de lujo.',
    'destinations.tags.emblematic': 'Destino Emblematico',
    'destinations.tags.popular': 'Mas Popular',
    'destinations.tags.adventure': 'Aventura',
    'destinations.tags.beach': 'Playa',
    'destinations.tags.islands': 'Islas',
    'destinations.tags.mountain': 'Montana',
    'destinations.bookTransfer': 'Reservar Traslado',
    'destinations.book': 'Reservar',
    'destinations.volcanBaru.name': 'Volcan Baru',
    'destinations.volcanBaru.desc': 'El punto mas alto de Panama (3,475 m). Desde su cumbre puedes ver ambos oceanos en un dia despejado. Ideal para senderismo y avistamiento de estrellas.',
    'destinations.boquete.name': 'Boquete',
    'destinations.boquete.desc': 'Pueblo de montana famoso por su cafe de clase mundial, clima primaveral y el Sendero de los Quetzales.',
    'destinations.cangilones.name': 'Los Cangilones',
    'destinations.cangilones.desc': 'Canon natural de aguas cristalinas perfecto para nadar y saltar desde las rocas.',
    'destinations.barqueta.name': 'Playa La Barqueta',
    'destinations.barqueta.desc': 'Extensa playa de arena oscura ideal para surfear y observar tortugas marinas.',
    'destinations.bocaChica.name': 'Boca Chica',
    'destinations.bocaChica.desc': 'Puerta de entrada al Parque Nacional Marino Golfo de Chiriqui y sus islas paradisiacas.',
    'destinations.cerroPunta.name': 'Cerro Punta',
    'destinations.cerroPunta.desc': 'El pueblo mas alto de Panama, conocido por sus fresas, hortalizas y clima fresco todo el ano.',
    'destinations.highlight.title': 'Tu aventura en',
    'destinations.highlight.titleEnd': 'comienza aqui',
    'destinations.highlight.desc': 'Chiriqui es conocida como la "Tierra de los Valles y las Flores", ofreciendo una diversidad unica de paisajes: desde playas virgenes en el Pacifico hasta bosques nubosos en las tierras altas. Con Xservicios, viaja con la comodidad y seguridad que mereces.',
    'destinations.highlight.feature1': 'Conductores locales expertos',
    'destinations.highlight.feature2': 'Vehiculos climatizados',
    'destinations.highlight.feature3': 'Rutas personalizadas',
    'destinations.highlight.feature4': 'Servicio 24/7',
    
    // Modal
    'modal.ok': 'OK',
    'modal.success': '¡Éxito!',
    'modal.error': 'Error',
    'modal.invalidName': 'Por favor ingresa un nombre válido (mínimo 3 caracteres)',
    'modal.invalidEmail': 'Por favor ingresa un correo electrónico válido',
    'modal.invalidPassengers': 'Por favor ingresa un número válido de pasajeros (1-99)',
    'modal.missingDestination': 'Por favor ingresa un destino deseado',
    'modal.missingPickupDropoff': 'Por favor ingresa punto de recogida y destino',
    'modal.quoteSuccess': '¡Cotización enviada exitosamente! Te contactaremos pronto.',
    'modal.quoteError': 'Hubo un error al enviar tu cotización. Por favor intenta de nuevo.',
    
    // Forms
    'form.name': 'Nombre',
    'form.lastname': 'Apellido',
    'form.email': 'Correo Electrónico',
    'form.password': 'Contraseña',
    'form.confirmPassword': 'Confirmar Contraseña',
    'form.phone': 'Teléfono',
    'form.address': 'Dirección',
    'form.submit': 'Enviar',
    'form.save': 'Guardar',
    'form.cancel': 'Cancelar',
    'form.edit': 'Editar',
    'form.delete': 'Eliminar',
    
    // Password Requirements
    'password.requirements': 'La contraseña debe contener:',
    'password.minLength': 'Mínimo 8 caracteres',
    'password.uppercase': 'Al menos una mayúscula',
    'password.number': 'Al menos un número',
    'password.special': 'Al menos un carácter especial (!@#$%^&*)',
    'password.match': 'Las contraseñas coinciden',
    'password.noMatch': 'Las contraseñas no coinciden',

    // Errors
    'errors.invalidCredentials': 'Usuario o contraseña incorrectos',
    'errors.mustLoginProfile': 'Debe iniciar sesión para ver el perfil',
    'errors.passwordMismatch': 'Las contraseñas no coinciden',
    'errors.passwordMinLength': 'La contraseña debe tener al menos 8 caracteres',
    'errors.passwordRequirements': 'La contraseña debe contener al menos una mayúscula y un número',
    'errors.passwordInvalid': 'La contraseña no es válida',
    'errors.usernameTaken': 'El nombre de usuario ya está en uso',
    'errors.usernameInvalid': 'El nombre de usuario no es válido',
    'errors.emailInvalid': 'Debe ingresar un correo electrónico válido',
    'errors.emailTaken': 'Este correo electrónico ya está registrado',
    'errors.emailRequired': 'El correo electrónico es requerido',
    'errors.registerFailed': 'No se pudo crear la cuenta',
    'errors.mustLoginChangePassword': 'Debe iniciar sesión para cambiar la contraseña.',
    'errors.currentPasswordIncorrect': 'La contraseña actual es incorrecta.',
    'errors.newPasswordMismatch': 'La nueva contraseña y la confirmación no coinciden.',
    'errors.passwordUpdateFailed': 'No se pudo actualizar la contraseña, intente de nuevo.',

    // Success
    'success.login': 'Inicio de sesión exitoso',
    'success.register': 'Cuenta creada correctamente',
    'success.passwordUpdated': 'Contraseña actualizada con éxito.',
    
    // Buttons
    'btn.reserve': 'Reservar',
    'btn.book': 'Reservar Ahora',
    'btn.viewMore': 'Ver Más',
    'btn.loadMore': 'Cargar más servicios',
    'btn.back': 'Volver',
    'btn.next': 'Siguiente',
    'btn.previous': 'Anterior',
    'btn.confirm': 'Confirmar',
    
    // Footer
    'footer.text': '© 2026 <span>Xservicios</span> - Transporte Turístico de Lujo. Todos los derechos reservados.',
    
    // Page Titles
    'page.title.home': 'Xservicios - Transporte Turístico de Lujo en Chiriquí',
    'page.title.about': 'Xservicios - Quiénes Somos | Transporte Turístico de Lujo',
    'page.title.fleet': 'Xservicios - Nuestra Flota | Vehículos de Lujo',
    'page.title.services': 'Xservicios - Nuestros Servicios | Tours y Traslados',
    'page.title.login': 'Xservicios - Iniciar Sesión',
    'page.title.signup': 'Xservicios - Crear Cuenta',
    'page.title.changePassword': 'Xservicios - Cambiar Contraseña',
    'page.title.newReservation': 'Xservicios - Nueva Reserva',
    'page.title.myReservations': 'Xservicios - Mis Reservas',
    'page.title.profile': 'Xservicios - Mi Perfil',
    'page.title.dashboard': 'Xservicios - Panel de Control',
    'page.title.rateService': 'Xservicios - Valorar Servicio',
    'page.title.busDetails': 'Xservicios - Detalles del Vehículo',
    'page.title.driverDetails': 'Xservicios - Información del Conductor'
  },
  
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.fleet': 'View Fleet',
    'nav.services': 'Services',
    'nav.about': 'About Us',
    'nav.trips': 'Trips',
    'nav.messages': 'Messages',
    
    // Common
    'common.loading': 'Loading...',
    
    // Authentication
    'auth.login': 'Log In',
    'auth.user': 'User',
    'auth.signUp': 'Sign Up',
    'auth.rememberMe': 'Remember me',
    'auth.forgotPassword': 'Forgot your password?',
    'auth.loginTitle': 'Log In',
    'auth.loginSubtitle': 'Log in to any of your existing accounts',
    'auth.signUpTitle': 'Create an account',
    'auth.signUpSubtitle': 'Sign up to continue',
    'auth.changePasswordTitle': 'Change Password',
    'auth.changePasswordSubtitle': 'Update your account password securely',
    'auth.currentPassword': 'Current password',
    'auth.newPassword': 'New password',
    'auth.confirmPassword': 'Confirm new password',
    'auth.updatePassword': 'Update Password',
    'auth.username': 'Username',
    'auth.noAccount': "Don't have an account?",
    'auth.haveAccount': 'Already have an account?',
    
    // User Profile
    'profile.myProfile': 'My Profile',
    'profile.myReservations': 'My Reservations',
    'profile.settings': 'Settings',
    'profile.logout': 'Log Out',
    'profile.status': 'Status',
    'profile.personalInfo': 'Personal Information',
    'profile.accountInfo': 'Account Information',
    'profile.name': 'Name',
    'profile.username': 'Username',
    'profile.email': 'Email',
    'profile.phone': 'Phone',
    'profile.role': 'Role',
    'profile.active': 'Active',
    'profile.inactive': 'Inactive',
    'profile.editProfile': 'Edit Profile',
    'profile.changePassword': 'Change Password',
    'profile.back': 'Back',
    'profile.infoSection.alwaysPunctual': 'Always Punctual',
    'profile.infoSection.safe': '100% Safe',
    'profile.infoSection.premiumService': 'Premium Service',
    'profile.infoSection.satisfiedCustomers': 'Satisfied Customers',
    'profile.edit.title': 'Edit My Profile',
    'profile.edit.subtitle': 'Manage your personal and contact information',
    'profile.edit.personalInfo': 'Personal Information',
    'profile.edit.fullName': 'Full Name',
    'profile.edit.fullNamePlaceholder': 'E.g: John Carlos Perez',
    'profile.edit.fullNameHelp': 'Your full name',
    'profile.edit.username': 'Username',
    'profile.edit.usernamePlaceholder': 'E.g: johnperez',
    'profile.edit.usernameHelp': 'Your unique username',
    'profile.edit.contactInfo': 'Contact Information',
    'profile.edit.email': 'Email Address',
    'profile.edit.emailPlaceholder': 'E.g: john@example.com',
    'profile.edit.emailHelp': 'Your contact email',
    'profile.edit.phone': 'Phone',
    'profile.edit.phonePlaceholder': 'E.g: +507 6000 0000',
    'profile.edit.phoneHelp': 'Your phone number for direct contact',
    'profile.edit.address': 'Address',
    'profile.edit.addressPlaceholder': 'E.g: Main Street 123',
    'profile.edit.city': 'City',
    'profile.edit.cityPlaceholder': 'E.g: Panama',
    'profile.edit.state': 'Province',
    'profile.edit.statePlaceholder': 'E.g: Panama West',
    'profile.edit.zipCode': 'Postal Code',
    'profile.edit.zipCodePlaceholder': 'E.g: 00000',
    'profile.edit.country': 'Country',
    'profile.edit.countryPlaceholder': 'E.g: Panama',
    'profile.edit.countryDefault': 'Panama',
    'profile.edit.save': 'Save Changes',
    'profile.edit.cancel': 'Cancel',
    'profile.edit.required': '*',
    'hero.titlePart1': 'Luxury Tourist',
    'hero.titlePart2': 'Transportation',
    'hero.bookNow': 'Book Now',
    
    // Hero Section - Home Public
    'homeHero.title': 'VISIT<br><span>BOCAS DEL TORO</span>',
    'homeHero.desc1': '<strong>Unique experience.</strong> Discover amazing destinations with the best tourist transportation service.',
    'homeHero.desc2': '<strong>Guaranteed comfort.</strong> Travel safely and in style in our luxury vehicles.',
    'homeHero.desc3': '<strong>Expert guides.</strong> Trained staff to make your experience unforgettable.',
    
    // Hero Section - Home Login
    'homeLogin.heroTitle': 'Luxury tourist transportation in Chiriquí',
    'homeLogin.heroDesc': 'Book a safe, punctual and high quality transfer with Xservicios.',
    'homeLogin.newReservation': 'New Reservation',
    'homeLogin.quickSummary': 'Quick Summary',
    'homeLogin.myReservations': 'My Reservations',
    'homeLogin.rateService': 'Rate Service',
    'homeLogin.serviceHistory': 'Service History',
    'homeLogin.seeMore': 'See More',
    'homeLogin.emptyRecent': 'No recent reservations.',

    // Home Public
    'homePublic.heroTitle': 'Luxury tourist transportation in Chiriquí',
    'homePublic.heroDesc': 'Book a safe, punctual, and high-quality transfer with Xservicios.',
    'homePublic.newReservation': 'New Reservation',
    'homePublic.learnMore': 'Learn More',
    'homePublic.feature1Title': 'Available 24/7',
    'homePublic.feature1Desc': 'Service available all day, every day. Contact us whenever you need us.',
    'homePublic.feature2Title': 'Punctual and Safe',
    'homePublic.feature2Desc': 'We arrive on time with professional drivers and impeccable vehicles.',
    'homePublic.feature3Title': 'Guaranteed Quality',
    'homePublic.feature3Desc': 'Luxury vehicles maintained in excellent condition.',
    'homePublic.ctaTitle': 'Ready for your next trip?',
    'homePublic.ctaDesc': 'Book now and enjoy the most elegant tourist transport in Chiriquí.',
    'homePublic.bookNow': 'Book Now',
    'homePublic.support': 'Contact Support',
    
    // About Section
    'about.title': 'Who We Are',
    'about.description': 'At Xservicios, we are a luxury tourist transportation system focused on providing safe, efficient, and high-quality transfers. Our operation is designed to serve customers who value comfort, punctuality, and reliable service, providing a mobility experience aligned with premium standards on every journey.',
    'about.button': 'Learn Our Story',
    
    // Gallery Section
    'gallery.title': 'Our Destinations',
    'gallery.subtitle': 'Discover the most beautiful places in Chiriquí with us',
    'gallery.button': 'View More',
    
    // Fleet Section
    'fleet.title': 'About Our Fleet',
    'fleet.description': 'Our fleet consists of modern and carefully maintained units, designed to guarantee comfort and safety at all times. We have two Coaster-type buses and two buses with capacity for 15 passengers, which allows us to efficiently handle tourist and corporate transfers, adapting to different needs without compromising service quality.',
    'fleet.viewDetails': 'View Details',
    'fleet.capacity': 'Capacity',
    'fleet.passengers': 'passengers',
    'fleet.available': 'Available',
    
    // Team Section
    'team.title': 'Our Team',
    'team.description': 'Our drivers are responsible, transparent professionals committed to their work. Each collaborator represents the values of Xservicios, standing out for their punctuality, respectful treatment and focus on safety, ensuring that each transfer is carried out with the professionalism and trust that our clients expect.',
    'team.button': 'Meet the Team',
    
    // Features Section
    'features.premium': 'Premium Service',
    'features.satisfied': 'Satisfied Customers',
    'features.punctual': 'Always On Time',
    'features.luxury': 'Luxury and comfort',
    'features.quality': 'High Quality',
    
    // Services Section
    'services.title': 'Exclusive <span>tourist transport services</span>',
    'services.card1Title': 'Private Transfers',
    'services.card1Desc': 'Private pickups and transfers to any resort hotel or tourist destination. Comfort and punctuality guaranteed.',
    'services.card2Title': 'Airport Transfers',
    'services.card2Desc': 'Timely and safe transfers to and from the airport, door to door and without waiting.',
    'services.card3Title': 'City Tours',
    'services.card3Desc': 'Explore Chiriquí with our customizable tours. Visit the best tourist spots in style.',
    'services.card4Title': 'Excursions',
    'services.card4Desc': 'Discover paradisiacal beaches, mountains, and waterfalls with our expert drivers.',
    'services.card5Title': 'Hourly Service',
    'services.card5Desc': 'Hourly availability for business, events, or personalized trips at your pace.',
    'services.card6Title': 'Special Events',
    'services.card6Desc': 'Elegant transfers for weddings, dinners, meetings, or any special event.',
    'services.from': 'from',
    'services.defaultName': 'Service',
    'services.defaultDesc': 'Service available.',
    'services.consult': 'Consult',
    'services.none': 'No services available.',
    'services.loading': 'Loading services...',
    'services.description': 'Description',
    'services.variants': 'Variants',
    'services.lead': 'Explore experiences designed for quick bookings: base price, availability and clear details before you choose.',
    'services.cardTitle': 'Book with confidence',
    'services.cardText': 'Compare options, review conditions and secure your service in fewer steps.',
    'services.pill1': 'Fast confirmation',
    'services.pill2': 'Clear prices',
    'services.pill3': '24/7 Support',
    'services.detailIntro': 'Detailed information about the service',
    'services.reserveTitle': 'Reserve this service',
    'services.reserveText': 'Accept the terms and conditions to request your reservation.',
    'services.customizeTitle': 'Customize your service',
    'services.customizeText': 'Tell us about route changes, variants or special conditions. We send you a tailor-made proposal.',
    'btn.backServices': 'Back to Services',
    
    // Service Detail
    'service.basePrice': 'Base price',
    'service.status': 'Status',
    'service.active': 'Available',
    'service.inactive': 'Unvailable',

    // Service Descriptions and Variants
    'service.2.description': 'Door-to-door airport service. Safe, punctual and comfortable transfer in luxury vehicles.',
    'service.2.variants': 'Simple transfer; Transfer with wait; Shared service',
    'service.3.description': 'Guided excursion to mountain destinations. Discover the natural beauty of Chiriquí with photo stops and expert guide.',
    'service.3.variants': 'Half-day tour; Full-day tour; Private tour',
    'service.4.description': 'Service for events and company trips. Safe and professional transport for your corporate groups.',
    'service.4.variants': 'Simple transport; Transport with lunch; Complete package',
    'service.5.description': 'Safe and punctual school route. Pickup and delivery with maximum safety measures.',
    'service.5.variants': 'Simple round trip route; Route with activities; Semester package',
    'service.6.description': 'Tour of beaches and scenic viewpoints on the Chiriquí coast. Enjoy spectacular views.',
    'service.6.variants': 'Morning tour; Afternoon tour; Night tour',
    'service.7.description': 'Transfer between David and Boquete. Quick and comfortable service on first-class vehicles.',
    'service.7.variants': 'Private transfer; Shared; Round trip',
    'service.8.description': 'Complete tour of Boquete with stops at the best places. Views of Barú Volcano and coffee farms.',
    'service.8.variants': 'Regular tour; VIP tour with lunch; Photography tour',
    'service.9.description': 'Ascent to Barú Volcano by 4x4 followed by hiking. Unique experience at the highest point in Panama.',
    'service.9.variants': 'Sunrise ascent; Night ascent; Two-day complete tour',
    'service.10.description': 'Tour to natural hot springs in Caldera. Relax in warm waters surrounded by nature.',
    'service.10.variants': 'Semi-private tour; Small group; Tour with lunch',
    'service.11.description': 'Tour of Volcán and Highlands. Discover picturesque towns, viewpoints and native flora.',
    'service.11.variants': 'Regular tour; VIP tour; Tour with lodging',
    'service.12.description': 'Transfer to beautiful Las Lajas Beach. White sand and calm Pacific waters.',
    'service.12.variants': 'One way only; Round trip same day; Weekend package',
    
    // Reservations
    'reservations.title': 'My Reservations',
    'reservations.new': 'New Reservation',
    'reservations.status': 'Status',
    'reservations.pending': 'Pending',
    'reservations.confirmed': 'Confirmed',
    'reservations.completed': 'Completed',
    'reservations.cancelled': 'Cancelled',
    'reservations.date': 'Date',
    'reservations.time': 'Time',
    'reservations.pickup': 'Pickup',
    'reservations.destination': 'Destination',
    'reservations.driver': 'Driver',
    'reservations.vehicle': 'Vehicle',
    'reservations.cancel': 'Cancel',
    'reservations.details': 'View Details',
    'reservations.pageTitle': 'My <span>Reservations</span>',
    'reservations.subtitle': 'Manage and view your transport reservations',
    'reservations.upcoming': 'Upcoming Trips',
    'reservations.completed': 'Completed',
    'reservations.cancelled': 'Cancelled',
    'reservations.current': 'Current Reservations',
    'reservations.future': 'Upcoming Reservations',
    'reservations.history': 'Reservation History',
    'reservations.empty': 'No reservations in this category',
    'reservations.bookNow': 'Create your first reservation',
    'reservations.origin': 'Origin',
    'reservations.destination': 'Destination',
    'reservations.receiptTitle': 'Reservation Receipt',
    'reservations.tripDetails': 'Trip Details',
    'reservations.pickupTime': 'Pickup time',
    'reservations.duration': 'Duration',
    'reservations.transports': 'Transports Used',
    'reservations.unitDriver': 'Vehicle and Driver',
    'reservations.plate': 'Plate',
    'reservations.capacity': 'Capacity',
    'reservations.passengers': 'passengers',
    'reservations.color': 'Color',
    'reservations.experience': 'Experience',
    'reservations.trips': 'Completed trips',
    'reservations.totalAmount': 'Total Amount',
    'reservations.total': 'Total',
    'reservations.basePrice': 'Base Price',
    'reservations.itbms': 'ITBMS',
    'reservations.serviceInfo': 'Service Information',
    'reservations.service': 'Service',
    'reservations.pricing': 'Pricing',
    'reservations.paymentStatus': 'Payment Status',
    'reservations.notes': 'Notes',
    'reservations.status.pendiente': 'Pending',
    'reservations.status.confirmada': 'Confirmed',
    'reservations.status.completada': 'Completed',
    'reservations.status.cancelada': 'Cancelled',
    'reservations.error': 'Error loading reservations',
    'reservations.errorMessage': 'Try again in a few moments',

    'reservations.empty': 'No reservations in this section',
    'reservations.origin': 'Origin',
    'reservations.receiptTitle': 'Reservation Receipt',
    'reservations.tripDetails': 'Trip Details',
    'reservations.pickupTime': 'Pickup time',
    'reservations.duration': 'Duration',
    'reservations.transports': 'Transports Used',
    'reservations.unitDriver': 'Vehicle and Driver',
    'reservations.plate': 'Plate',
    'reservations.capacity': 'Capacity',
    'reservations.passengers': 'passengers',
    'reservations.color': 'Color',
    'reservations.experience': 'Experience',
    'reservations.trips': 'Trips',
    'reservations.totalAmount': 'Total Amount',

    // Rate Service
    'rate.title': 'Rate Service',
    'rate.pastRatings': 'Past Ratings',
    'rate.filterAll': 'All',
    'rate.filterDrivers': 'Drivers',
    'rate.filterBuses': 'Buses',
    'rate.filterService': 'Service',
    'rate.pendingTrips': '{count} pending trip(s) to rate',
    'rate.ratingsCount': '{count} ratings',
    'rate.emptyPending': 'You have no trips pending rating',
    'rate.emptyRatings': 'No ratings to show',
    'rate.thanks': 'Thanks for choosing us',
    'rate.opinionHelp': 'Your feedback helps us improve',
    'rate.rateDriver': 'Rate Driver',
    'rate.rateBus': 'Rate Bus',
    'rate.rateService': 'Rate General Service',
    'rate.commentDriver': 'Write your comment about the driver (optional)...',
    'rate.commentBus': 'Write your comment about the bus (optional)...',
    'rate.commentService': 'Write your comment about the service (optional)...',
    'rate.sendDriver': 'Send driver rating',
    'rate.sendBus': 'Send bus rating',
    'rate.sendService': 'Send service rating',
    'rate.finishTrip': 'Finish rating this trip',
    'rate.selectRating': 'Please select a rating before sending',
    'rate.sending': 'Sending...',
    'rate.sent': '✓ Sent',
    'rate.saveError': 'Error saving rating',
    'rate.sendError': 'Error sending rating. Please try again.',
    'rate.sendOneBeforeFinish': 'Please send at least one rating before finishing',
    'rate.driver': 'Driver',
    'rate.bus': 'Bus',
    'rate.service': 'Service',
    'rate.ratingOf': 'Rating of',
    'rate.ratedOn': 'Rated on',
    'rate.tripLabel': 'Trip:',
    'rate.commentLabel': 'Comment:',
    'rate.noComment': 'No comment',
    'rate.nextPage': 'Next',

    // Fleet (Full Page)
    'fleet.heroSubtitle': 'Premium Transport',
    'fleet.heroTitle': 'Our Fleet',
    'fleet.heroDesc': 'Modern units, carefully maintained to ensure comfort and safety on every trip.',
    'fleet.quoteTitle': 'Request a Quote',
    'fleet.quoteSubtitle': 'Complete the form and we will contact you soon',
    'fleet.quoteName': 'Your full name',
    'fleet.quoteEmail': 'Email address',
    'fleet.quoteDestination': 'Desired destination',
    'fleet.quotePassengers': 'Number of passengers',
    'fleet.quoteNotes': 'Additional notes (optional)',
    'fleet.adittionalNote': 'Additional notes (optional)',
    'fleet.quotePassengersError': 'Minimum 1 passenger required',
    'fleet.quoteSubmit': 'Request Quote',
    'fleet.feature1Title': 'Regional Coverage',
    'fleet.feature1Desc': 'We provide transport services from private transfers to group trips to any destination in the Chiriquí region.',
    'fleet.feature2Title': '100% Safe',
    'fleet.feature2Desc': 'Our units meet all safety measures and our drivers are professionally trained.',
    'fleet.feature3Title': 'Modern Fleet',
    'fleet.feature3Desc': 'We have Coaster buses and 15-passenger units equipped with air conditioning and reclining seats.',
    'fleet.moreInfo': 'More information',
    'fleet.vehicleTitle': 'Vehicle <span>Fleet</span>',
    'fleet.driversTitle': 'Our <span>Drivers</span>',
    'fleet.driversSubtitle': 'Responsible, transparent professionals committed to providing the best service',
    'fleet.noPicture': 'No photo',
    'fleet.since': 'Since',
    'fleet.noDrivers': 'No drivers available',
    'fleet.viewMore': 'View More',
    'fleet.alwaysPunctual': 'Always Punctual',
    'fleet.safe': '100% Safe',
    'fleet.premiumService': 'Premium Service',
    'fleet.satisfiedCustomers': 'Satisfied Customers',

    // New Reservation
    'newReservation.back': 'Back',
    'newReservation.new': 'New Reservation',
    'newReservation.myReservations': 'My Reservations',
    'newReservation.rateService': 'Rate Service',
    'newReservation.detailTitle': 'Service details',
    'newReservation.detailSubtitle': 'Review the full information before booking.',
    'newReservation.priceBaseLabel': 'Base price',
    'newReservation.variantsLabel': 'Variants',
    'newReservation.variantsEmpty': 'No variants available.',
    'newReservation.statusActive': 'Active',
    'newReservation.statusInactive': 'Inactive',
    'newReservation.noServiceTitle': 'Service unavailable',
    'newReservation.noServiceDesc': 'Select a service to view its details.',
    'newReservation.goToServices': 'View services',
    'newReservation.reserveNow': 'Book now',
    'newReservation.mapTitle': 'Interactive Map',
    'newReservation.mapSubtitle': 'Click to mark your destination on the map',
    'newReservation.selectBus': 'Select Bus',
    'newReservation.selectDriver': 'Select Driver',
    'newReservation.pickupLocation': 'Pickup location',
    'newReservation.pickupPlaceholder': 'Enter pickup location',
    'newReservation.destinationLocation': 'Destination location',
    'newReservation.destinationPlaceholder': 'Enter destination location',
    'newReservation.date': 'Reservation date',
    'newReservation.durationLabel': 'Estimated trip duration',
    'newReservation.pickupTime': 'Pickup time',
    'newReservation.transportIncluded': 'Included transport modes',
    'newReservation.totalPrice': 'Total Price',
    'newReservation.priceBreakdown': 'Coaster + Water Taxi included',
    'newReservation.schedule': 'Schedule Reservation',
    'newReservation.included': 'included',
    'newReservation.selectDate': 'Please select a date',
    'newReservation.scheduled': 'Reservation scheduled:',
    'newReservation.dateLabel': 'Date',
    'newReservation.at': 'at',
    
    // Destinations
    'destinations.discover': 'Discover',
    'destinations.subtitle': 'The land of eternal spring awaits you. Explore the most impressive destinations in western Panama with our luxury transportation service.',
    'destinations.tags.emblematic': 'Iconic Destination',
    'destinations.tags.popular': 'Most Popular',
    'destinations.tags.adventure': 'Adventure',
    'destinations.tags.beach': 'Beach',
    'destinations.tags.islands': 'Islands',
    'destinations.tags.mountain': 'Mountain',
    'destinations.bookTransfer': 'Book Transfer',
    'destinations.book': 'Book',
    'destinations.volcanBaru.name': 'Baru Volcano',
    'destinations.volcanBaru.desc': 'The highest point in Panama (3,475 m). From its summit you can see both oceans on a clear day. Ideal for hiking and stargazing.',
    'destinations.boquete.name': 'Boquete',
    'destinations.boquete.desc': 'Mountain town famous for its world-class coffee, spring climate, and the Quetzal Trail.',
    'destinations.cangilones.name': 'Los Cangilones',
    'destinations.cangilones.desc': 'Natural canyon with crystal-clear waters perfect for swimming and jumping off rocks.',
    'destinations.barqueta.name': 'La Barqueta Beach',
    'destinations.barqueta.desc': 'Extensive dark sand beach ideal for surfing and observing sea turtles.',
    'destinations.bocaChica.name': 'Boca Chica',
    'destinations.bocaChica.desc': 'Gateway to the Gulf of Chiriqui Marine National Park and its paradise islands.',
    'destinations.cerroPunta.name': 'Cerro Punta',
    'destinations.cerroPunta.desc': 'The highest town in Panama, known for its strawberries, vegetables, and cool climate year-round.',
    'destinations.highlight.title': 'Your adventure in',
    'destinations.highlight.titleEnd': 'starts here',
    'destinations.highlight.desc': 'Chiriqui is known as the "Land of Valleys and Flowers", offering a unique diversity of landscapes: from pristine Pacific beaches to cloud forests in the highlands. With Xservicios, travel with the comfort and safety you deserve.',
    'destinations.highlight.feature1': 'Expert local drivers',
    'destinations.highlight.feature2': 'Air-conditioned vehicles',
    'destinations.highlight.feature3': 'Personalized routes',
    'destinations.highlight.feature4': '24/7 Service',
    
    // Modal
    'modal.ok': 'OK',
    'modal.success': 'Success!',
    'modal.error': 'Error',
    'modal.invalidName': 'Please enter a valid name (minimum 3 characters)',
    'modal.invalidEmail': 'Please enter a valid email address',
    'modal.invalidPassengers': 'Please enter a valid number of passengers (1-99)',
    'modal.missingDestination': 'Please enter a desired destination',
    'modal.missingPickupDropoff': 'Please enter pickup and drop-off locations',
    'modal.quoteSuccess': 'Quote sent successfully! We will contact you soon.',
    'modal.quoteError': 'There was an error sending your quote. Please try again.',
    
    // Forms
    'form.name': 'Name',
    'form.lastname': 'Last Name',
    'form.email': 'Email',
    'form.password': 'Password',
    'form.confirmPassword': 'Confirm Password',
    'form.phone': 'Phone',
    'form.address': 'Address',
    'form.submit': 'Submit',
    'form.save': 'Save',
    'form.cancel': 'Cancel',
    'form.edit': 'Edit',
    'form.delete': 'Delete',
    
    // Password Requirements
    'password.requirements': 'The password must contain:',
    'password.minLength': 'Minimum 8 characters',
    'password.uppercase': 'At least one uppercase letter',
    'password.number': 'At least one number',
    'password.special': 'At least one special character (!@#$%^&*)',
    'password.match': 'Passwords match',
    'password.noMatch': 'Passwords do not match',

    // Errors
    'errors.invalidCredentials': 'Incorrect username or password',
    'errors.mustLoginProfile': 'You must sign in to view your profile',
    'errors.passwordMismatch': 'Passwords do not match',
    'errors.passwordMinLength': 'Password must be at least 8 characters',
    'errors.passwordRequirements': 'Password must contain at least one uppercase letter and one number',
    'errors.passwordInvalid': 'Password is not valid',
    'errors.usernameTaken': 'Username is already in use',
    'errors.usernameInvalid': 'Username is not valid',
    'errors.emailInvalid': 'Please enter a valid email address',
    'errors.emailTaken': 'This email address is already registered',
    'errors.emailRequired': 'Email address is required',
    'errors.registerFailed': 'Account could not be created',
    'errors.mustLoginChangePassword': 'You must sign in to change your password.',
    'errors.currentPasswordIncorrect': 'Current password is incorrect.',
    'errors.newPasswordMismatch': 'New password and confirmation do not match.',
    'errors.passwordUpdateFailed': 'Password could not be updated. Please try again.',

    // Success
    'success.login': 'Signed in successfully',
    'success.register': 'Account created successfully',
    'success.passwordUpdated': 'Password updated successfully.',
    
    // Buttons
    'btn.reserve': 'Reserve',
    'btn.book': 'Book Now',
    'btn.viewMore': 'View More',
    'btn.loadMore': 'Load More Services',
    'btn.back': 'Back',
    'btn.next': 'Next',
    'btn.previous': 'Previous',
    'btn.confirm': 'Confirm',
    
    // Footer
    'footer.text': '© 2026 <span>Xservicios</span> - Luxury Tourist Transportation. All rights reserved.',
    
    // Page Titles
    'page.title.home': 'Xservicios - Luxury Tourist Transportation in Chiriquí',
    'page.title.about': 'Xservicios - About Us | Luxury Tourist Transportation',
    'page.title.fleet': 'Xservicios - Our Fleet | Luxury Vehicles',
    'page.title.services': 'Xservicios - Our Services | Tours and Transfers',
    'page.title.login': 'Xservicios - Log In',
    'page.title.signup': 'Xservicios - Sign Up',
    'page.title.changePassword': 'Xservicios - Change Password',
    'page.title.newReservation': 'Xservicios - New Reservation',
    'page.title.myReservations': 'Xservicios - My Reservations',
    'page.title.profile': 'Xservicios - My Profile',
    'page.title.dashboard': 'Xservicios - Dashboard',
    'page.title.rateService': 'Xservicios - Rate Service',
    'page.title.busDetails': 'Xservicios - Vehicle Details',
    'page.title.driverDetails': 'Xservicios - Driver Information'
  }
};

/**
 * Clase para manejar la internacionalización
 */
class I18n {
  constructor() {
    // Prioridad: localStorage > preload > default
    this.currentLang = this.getStoredLanguage() || window.__i18nPreloadLang || 'es';
    
    // Almacenar referencias a los handlers para poder removerlos
    this.handlers = {
      langToggle: null,
      langToggleMobile: null
    };
    
    this.init();
  }

  /**
   * Inicializa el sistema de traducción
   */
  init() {
    console.log(`🌐 Inicializando i18n con idioma: ${this.currentLang}`);
    
    // Aplicar idioma actual
    this.setLanguage(this.currentLang, false);
    
    // Agregar eventos a los botones de idioma
    this.attachLanguageButtons();
    
    // Actualizar estado activo de los botones
    this.updateActiveLanguage();

    // Mostrar contenido después de aplicar traducciones
    if (document.body) {
      document.body.classList.add('i18n-ready');
      console.log('✅ i18n inicializado - contenido visible');
      // Remover el estilo de preload después de un momento
      setTimeout(() => {
        const preloadStyle = document.getElementById('i18n-preload-style');
        if (preloadStyle) {
          preloadStyle.remove();
        }
      }, 300);
    }
  }

  /**
   * Obtiene el idioma almacenado en localStorage
   */
  getStoredLanguage() {
    const lang = localStorage.getItem('preferredLanguage');
    if (lang) {
      console.log(`📖 Idioma leído de localStorage: ${lang}`);
    }
    return lang;
  }

  /**
   * Almacena el idioma preferido en localStorage
   */
  setStoredLanguage(lang) {
    localStorage.setItem('preferredLanguage', lang);
    console.log(`💾 Idioma guardado en localStorage: ${lang}`);
  }

  /**
   * Cambia el idioma de la página
   */
  setLanguage(lang, store = true) {
    if (!translations[lang]) {
      console.error(`Language ${lang} not found`);
      return;
    }

    this.currentLang = lang;
    
    if (store) {
      this.setStoredLanguage(lang);
    }

    // Actualizar atributo lang del HTML
    document.documentElement.setAttribute('lang', lang);

    // Traducir todos los elementos con data-i18n
    this.translatePage();

    // Actualizar estado activo de los botones
    this.updateActiveLanguage();

    // Disparar evento personalizado
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
  }

  /**
   * Traduce todos los elementos de la página
   */
  translatePage() {
    // Traducir el título de la página si tiene data-i18n
    const titleElement = document.querySelector('title[data-i18n]');
    if (titleElement) {
      const key = titleElement.getAttribute('data-i18n');
      const translation = translations[this.currentLang][key];
      if (translation) {
        document.title = translation;
      }
    }

    // Traducir elementos con data-i18n
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(element => {
      const key = element.getAttribute('data-i18n');
      const translation = translations[this.currentLang][key];
      
      if (translation) {
        // Si el contenido tiene HTML (como el span en footer), usar innerHTML
        if (translation.includes('<')) {
          element.innerHTML = translation;
        } else {
          element.textContent = translation;
        }
      } else {
        console.warn(`Translation key "${key}" not found for language "${this.currentLang}"`);
      }
    });

    // Traducir placeholders con data-i18n-placeholder
    const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
    
    placeholderElements.forEach(element => {
      const key = element.getAttribute('data-i18n-placeholder');
      const translation = translations[this.currentLang][key];
      
      if (translation) {
        element.placeholder = translation;
      } else {
        console.warn(`Placeholder translation key "${key}" not found for language "${this.currentLang}"`);
      }
    });
  }

  /**
   * Actualiza el estado activo de los botones de idioma
   */
  updateActiveLanguage() {
    // Actualizar botón de idioma de desktop
    const langButton = document.getElementById('langToggle');
    if (langButton) {
      const langCodeSpan = langButton.querySelector('.lang-code');
      if (langCodeSpan) {
        // Mostrar el idioma actual (no el opuesto)
        langCodeSpan.textContent = this.currentLang === 'es' ? 'ES' : 'EN';
      }
    }

    // Actualizar botón de idioma del sidebar mobile
    const langButtonMobile = document.getElementById('langToggleMobile');
    if (langButtonMobile) {
      const langCodeSpan = langButtonMobile.querySelector('.lang-code');
      if (langCodeSpan) {
        // Mostrar el idioma actual (no el opuesto)
        langCodeSpan.textContent = this.currentLang === 'es' ? 'ES' : 'EN';
      }
    }

    // Mantener compatibilidad con botones antiguos (si existen)
    const langButtons = document.querySelectorAll('.lang-text');
    langButtons.forEach(button => {
      const lang = button.getAttribute('data-lang');
      if (lang === this.currentLang) {
        button.classList.add('active');
      } else {
        button.classList.remove('active');
      }
    });
  }

  /**
   * Agrega eventos de clic a los botones de idioma
   */
  attachLanguageButtons() {
    // Manejar botón de idioma del header (desktop)
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
      // Remover listener anterior si existe
      if (this.handlers.langToggle) {
        langToggle.removeEventListener('click', this.handlers.langToggle);
      }
      
      // Crear y almacenar el nuevo handler
      this.handlers.langToggle = () => {
        const newLang = this.currentLang === 'es' ? 'en' : 'es';
        this.setLanguage(newLang);
        
        // Animación visual de feedback
        langToggle.style.transform = 'scale(0.95)';
        setTimeout(() => {
          langToggle.style.transform = 'scale(1)';
        }, 150);
      };
      
      langToggle.addEventListener('click', this.handlers.langToggle);
    }

    // Manejar botón de idioma del sidebar mobile
    const langToggleMobile = document.getElementById('langToggleMobile');
    if (langToggleMobile) {
      // Remover listener anterior si existe
      if (this.handlers.langToggleMobile) {
        langToggleMobile.removeEventListener('click', this.handlers.langToggleMobile);
      }
      
      // Crear y almacenar el nuevo handler
      this.handlers.langToggleMobile = (e) => {
        e.stopPropagation();
        const newLang = this.currentLang === 'es' ? 'en' : 'es';
        this.setLanguage(newLang);
        
        // Animación visual de feedback
        langToggleMobile.style.transform = 'scale(0.95)';
        setTimeout(() => {
          langToggleMobile.style.transform = 'scale(1)';
          
          // Cerrar el sidebar después del cambio de idioma en mobile
          const navSidebar = document.getElementById('navSidebar');
          const sidebarOverlay = document.getElementById('sidebarOverlay');
          if (navSidebar && window.innerWidth <= 1115) {
            navSidebar.classList.remove('open');
            sidebarOverlay?.classList.remove('active');
            document.body.style.overflow = '';
          }
        }, 200);
      };
      
      langToggleMobile.addEventListener('click', this.handlers.langToggleMobile);
    }

    // Mantener compatibilidad con botones antiguos (si existen)
    const langButtons = document.querySelectorAll('.lang-text');
    langButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        const lang = e.target.getAttribute('data-lang');
        if (lang && lang !== this.currentLang) {
          this.setLanguage(lang);
          
          // Animación visual de feedback
          button.style.transform = 'scale(1.1)';
          setTimeout(() => {
            button.style.transform = 'scale(1)';
          }, 200);
        }
      });
    });
  }

  /**
   * Obtiene una traducción específica por clave
   */
  t(key) {
    return translations[this.currentLang][key] || key;
  }

  /**
   * Obtiene el idioma actual
   */
  getCurrentLanguage() {
    return this.currentLang;
  }
}

// Inicializar el sistema de traducción cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.i18n = new I18n();
  });
} else {
  window.i18n = new I18n();
}

/**
 * Función global de traducción que funciona inmediatamente
 * No depende de que la clase I18n se haya inicializado
 */
window.__translate = (key) => {
  // Obtener idioma preferido o usar español por defecto
  const lang = localStorage.getItem('preferredLanguage') || window.__i18nPreloadLang || 'es';
  
  // Si el objeto translations existe, usarlo
  if (typeof translations !== 'undefined' && translations[lang] && translations[lang][key]) {
    return translations[lang][key];
  }
  
  // Fallback a español si el idioma actual no tiene la traducción
  if (typeof translations !== 'undefined' && translations['es'] && translations['es'][key]) {
    return translations['es'][key];
  }
  
  // Si nada funciona, retornar la clave (nunca debería pasar)
  return key;
};

// Exponer funciones útiles globalmente
window.setLanguage = (lang) => {
  if (window.i18n) {
    window.i18n.setLanguage(lang);
  }
};

window.getCurrentLanguage = () => {
  return window.i18n ? window.i18n.getCurrentLanguage() : (localStorage.getItem('preferredLanguage') || 'es');
};

window.translate = (key) => {
  return window.i18n ? window.i18n.t(key) : window.__translate(key);
};

// Alias corto para facilitar el uso
window.t = window.__translate;

} // Cierre del condicional if (!window.i18nLoaded)
