/**
 * Rich unique content for each week of the year.
 * This provides differentiated content for SEO purposes.
 */

export type ZodiacSign = {
  name: string;
  symbol: string;
  dates: string;
};

export type WeekUniqueContent = {
  /** Detailed description of this time of year */
  timeOfYear: string;
  /** Spanish proverb or saying for this season */
  proverb?: { text: string; meaning: string };
  /** Historical events that happened around this week */
  historicalEvents: { year: number; event: string }[];
  /** Fun facts about this week */
  funFacts: string[];
  /** Active zodiac signs */
  zodiac: ZodiacSign[];
  /** Average daylight hours (approximate for Madrid) */
  daylightHours: string;
  /** Typical weather in Spain */
  weather: string;
  /** Recommended activities */
  recommendations: string[];
};

/**
 * Spanish proverbs by season/month
 */
const spanishProverbs: Record<string, { text: string; meaning: string }[]> = {
  january: [
    { text: "En enero, bufanda, capa y sombrero", meaning: "Hace mucho frío y hay que abrigarse bien" },
    { text: "Enero mojado, bueno para el campo y malo para el ganado", meaning: "La lluvia de enero es buena para los cultivos" },
  ],
  february: [
    { text: "Febrerillo loco, un día peor que otro", meaning: "El tiempo en febrero es muy variable" },
    { text: "En febrero busca la sombra el perro", meaning: "Algunos días de febrero ya empiezan a ser soleados" },
  ],
  march: [
    { text: "Marzo ventoso y abril lluvioso hacen a mayo florido y hermoso", meaning: "El tiempo de primavera prepara la floración" },
    { text: "En marzo, la veleta ni buen día ni mala hora", meaning: "El tiempo es muy cambiante en marzo" },
  ],
  april: [
    { text: "En abril, aguas mil", meaning: "Abril suele ser muy lluvioso" },
    { text: "Abril, abrilero, cada día dos aguaceros", meaning: "Las lluvias de abril son frecuentes" },
  ],
  may: [
    { text: "Hasta el cuarenta de mayo no te quites el sayo", meaning: "No hay que dejar la ropa de abrigo hasta bien entrado junio" },
    { text: "Mayo frío, mucho trigo", meaning: "Un mayo fresco es bueno para las cosechas" },
  ],
  june: [
    { text: "Por San Juan, el sol sale más temprano", meaning: "Los días más largos del año" },
    { text: "En junio, hoz en puño", meaning: "Comienza la época de siega" },
  ],
  july: [
    { text: "En julio, beber y sudar, y el fresco en el portal buscar", meaning: "Hace mucho calor en julio" },
    { text: "Julio caliente, quema al más valiente", meaning: "El calor de julio es muy intenso" },
  ],
  august: [
    { text: "En agosto, frío en rostro", meaning: "Las noches de agosto empiezan a refrescar" },
    { text: "Agua de agosto, azafrán, miel y mosto", meaning: "La lluvia de agosto es beneficiosa" },
  ],
  september: [
    { text: "En septiembre, el que no tenga ropa que tiemble", meaning: "Empiezan a bajar las temperaturas" },
    { text: "Septiembre, o lleva los puentes o seca las fuentes", meaning: "Septiembre puede ser muy lluvioso o muy seco" },
  ],
  october: [
    { text: "En octubre, la hoja cae y cubre", meaning: "Es la época de caída de hojas" },
    { text: "Por los Santos, la nieve en los altos", meaning: "Las primeras nieves llegan a finales de octubre" },
  ],
  november: [
    { text: "Por San Martín, mata tu guarrín", meaning: "Época tradicional de matanza del cerdo" },
    { text: "Noviembre, mes de las hojas caídas", meaning: "El otoño está en pleno apogeo" },
  ],
  december: [
    { text: "En diciembre, leña y duerme", meaning: "Es tiempo de quedarse en casa junto al fuego" },
    { text: "Diciembre tiritando, buen enero y mejor año", meaning: "Un diciembre frío presagia buen año" },
  ],
};

/**
 * Zodiac signs with date ranges
 */
const zodiacSigns: ZodiacSign[] = [
  { name: "Capricornio", symbol: "♑", dates: "22 dic - 19 ene" },
  { name: "Acuario", symbol: "♒", dates: "20 ene - 18 feb" },
  { name: "Piscis", symbol: "♓", dates: "19 feb - 20 mar" },
  { name: "Aries", symbol: "♈", dates: "21 mar - 19 abr" },
  { name: "Tauro", symbol: "♉", dates: "20 abr - 20 may" },
  { name: "Géminis", symbol: "♊", dates: "21 may - 20 jun" },
  { name: "Cáncer", symbol: "♋", dates: "21 jun - 22 jul" },
  { name: "Leo", symbol: "♌", dates: "23 jul - 22 ago" },
  { name: "Virgo", symbol: "♍", dates: "23 ago - 22 sep" },
  { name: "Libra", symbol: "♎", dates: "23 sep - 22 oct" },
  { name: "Escorpio", symbol: "♏", dates: "23 oct - 21 nov" },
  { name: "Sagitario", symbol: "♐", dates: "22 nov - 21 dic" },
];

function getZodiacForWeek(week: number): ZodiacSign[] {
  // Approximate mapping of weeks to zodiac signs
  const weekToZodiac: Record<number, number[]> = {
    1: [0, 1], // Capricornio/Acuario
    2: [0, 1],
    3: [0, 1],
    4: [1], // Acuario
    5: [1, 2], // Acuario/Piscis
    6: [1, 2],
    7: [1, 2],
    8: [2], // Piscis
    9: [2, 3], // Piscis/Aries
    10: [2, 3],
    11: [3], // Aries
    12: [3],
    13: [3, 4], // Aries/Tauro
    14: [3, 4],
    15: [4], // Tauro
    16: [4],
    17: [4, 5], // Tauro/Géminis
    18: [4, 5],
    19: [5], // Géminis
    20: [5],
    21: [5, 6], // Géminis/Cáncer
    22: [5, 6],
    23: [6], // Cáncer
    24: [6],
    25: [6, 7], // Cáncer/Leo
    26: [6, 7],
    27: [7], // Leo
    28: [7],
    29: [7, 8], // Leo/Virgo
    30: [7, 8],
    31: [8], // Virgo
    32: [8],
    33: [8, 9], // Virgo/Libra
    34: [8, 9],
    35: [9], // Libra
    36: [9],
    37: [9, 10], // Libra/Escorpio
    38: [9, 10],
    39: [10], // Escorpio
    40: [10],
    41: [10, 11], // Escorpio/Sagitario
    42: [10, 11],
    43: [11], // Sagitario
    44: [11],
    45: [11, 0], // Sagitario/Capricornio
    46: [11, 0],
    47: [0], // Capricornio
    48: [0],
    49: [0],
    50: [0],
    51: [0],
    52: [0],
    53: [0],
  };

  const indices = weekToZodiac[week] ?? [0];
  return indices.map(i => zodiacSigns[i]);
}

function getMonthForWeek(week: number): string {
  const monthMap: Record<number, string> = {
    1: "january", 2: "january", 3: "january", 4: "january",
    5: "february", 6: "february", 7: "february", 8: "february",
    9: "march", 10: "march", 11: "march", 12: "march", 13: "march",
    14: "april", 15: "april", 16: "april", 17: "april",
    18: "may", 19: "may", 20: "may", 21: "may", 22: "may",
    23: "june", 24: "june", 25: "june", 26: "june",
    27: "july", 28: "july", 29: "july", 30: "july", 31: "july",
    32: "august", 33: "august", 34: "august", 35: "august",
    36: "september", 37: "september", 38: "september", 39: "september",
    40: "october", 41: "october", 42: "october", 43: "october", 44: "october",
    45: "november", 46: "november", 47: "november", 48: "november",
    49: "december", 50: "december", 51: "december", 52: "december", 53: "december",
  };
  return monthMap[week] ?? "january";
}

/**
 * Detailed content for each week
 */
const weekContent: Record<number, Partial<WeekUniqueContent>> = {
  1: {
    timeOfYear: "La primera semana del año marca el inicio de un nuevo ciclo. Es momento de propósitos y nuevos comienzos. En España, esta semana está dominada por la celebración de los Reyes Magos, una de las tradiciones más queridas del país.",
    historicalEvents: [
      { year: 1959, event: "Triunfo de la Revolución Cubana (1 enero)" },
      { year: 1785, event: "Se publica el primer número del diario The Times de Londres" },
      { year: 1999, event: "El euro entra en vigor como moneda de cuenta" },
    ],
    funFacts: [
      "La semana 1 siempre contiene el 4 de enero según ISO 8601",
      "Es la semana con más propósitos de Año Nuevo incumplidos",
      "Las ventas de gimnasios aumentan un 40% esta semana",
    ],
    daylightHours: "9h 15min",
    weather: "Frío intenso con posibles heladas. Temperaturas entre 2°C y 10°C en el centro peninsular.",
    recommendations: [
      "Visitar las cabalgatas de Reyes",
      "Aprovechar las rebajas de enero",
      "Disfrutar del roscón de Reyes",
      "Planificar los objetivos del año",
    ],
  },
  2: {
    timeOfYear: "La segunda semana del año marca la vuelta a la normalidad tras las fiestas navideñas. Los niños vuelven al colegio y los adultos retoman sus rutinas laborales. Es el momento de poner en práctica los propósitos de Año Nuevo.",
    historicalEvents: [
      { year: 1929, event: "Nace Martin Luther King Jr. (15 enero)" },
      { year: 2001, event: "Se funda Wikipedia (15 enero)" },
      { year: 1759, event: "Abre el Museo Británico en Londres" },
    ],
    funFacts: [
      "Es la semana en que más gente abandona los propósitos de Año Nuevo",
      "San Antón (17 enero) es el patrón de los animales domésticos",
      "Las rebajas de invierno alcanzan su punto álgido",
    ],
    daylightHours: "9h 30min",
    weather: "Pleno invierno con olas de frío frecuentes. Posibilidad de nevadas en cotas bajas.",
    recommendations: [
      "Llevar a bendecir mascotas por San Antón",
      "Aprovechar las rebajas de invierno",
      "Esquiar en las estaciones españolas",
      "Visitar pueblos con encanto nevados",
    ],
  },
  3: {
    timeOfYear: "La tercera semana de enero es una de las más frías del año en España. Los días empiezan a alargarse muy lentamente y la naturaleza permanece en reposo invernal.",
    historicalEvents: [
      { year: 1793, event: "Ejecución de Luis XVI de Francia" },
      { year: 1973, event: "Se firma el alto el fuego en Vietnam" },
      { year: 2009, event: "Toma de posesión de Barack Obama" },
    ],
    funFacts: [
      "El tercer lunes de enero es conocido como Blue Monday, supuestamente el día más triste del año",
      "San Sebastián celebra su Tamborrada (20 enero)",
      "Es una de las semanas más baratas para viajar",
    ],
    daylightHours: "9h 45min",
    weather: "Invierno riguroso. Heladas matinales frecuentes en el interior.",
    recommendations: [
      "Visitar San Sebastián durante la Tamborrada",
      "Disfrutar de deportes de invierno",
      "Aprovechar ofertas de viajes en temporada baja",
      "Preparar comidas reconfortantes de cuchara",
    ],
  },
  4: {
    timeOfYear: "La cuarta semana de enero marca el final del primer mes del año. Los días son notablemente más largos que a principios de mes y se empiezan a notar los primeros signos de que el invierno no durará para siempre.",
    historicalEvents: [
      { year: 1788, event: "Primera flota británica llega a Australia (26 enero)" },
      { year: 1945, event: "Liberación del campo de Auschwitz (27 enero)" },
      { year: 1986, event: "Desastre del transbordador Challenger" },
    ],
    funFacts: [
      "El 30 de enero se celebra el Día Escolar de la No Violencia y la Paz",
      "San Vicente Mártir (22 enero) es patrón de Valencia",
      "Finaliza el mes con más gimnasios llenos del año",
    ],
    daylightHours: "10h",
    weather: "Continúa el frío invernal. Posibles borrascas atlánticas.",
    recommendations: [
      "Participar en actividades del Día de la Paz",
      "Visitar Valencia por San Vicente",
      "Planificar escapadas de Carnaval",
      "Degustar cocidos y potajes tradicionales",
    ],
  },
  5: {
    timeOfYear: "La primera semana de febrero trae consigo la festividad de La Candelaria y la cercanía de San Blas. Es época de preparación para los carnavales y los almendros empiezan a florecer en las zonas más templadas.",
    historicalEvents: [
      { year: 1959, event: "Buddy Holly muere en un accidente de avión (3 febrero)" },
      { year: 2004, event: "Se funda Facebook (4 febrero)" },
      { year: 1917, event: "Alemania reanuda la guerra submarina sin restricciones" },
    ],
    funFacts: [
      "La Candelaria (2 febrero) marca 40 días desde Navidad",
      "Por San Blas (3 febrero) se bendicen las gargantas",
      "Los almendros empiezan a florecer en Mallorca",
    ],
    daylightHours: "10h 15min",
    weather: "Invierno con días más largos. Posible llegada de primavera temprana en el sur.",
    recommendations: [
      "Ver la floración de almendros en Mallorca o Alicante",
      "Preparar disfraces de Carnaval",
      "Disfrutar de torrijas anticipadas",
      "Visitar mercados tradicionales",
    ],
  },
  6: {
    timeOfYear: "La segunda semana de febrero está marcada por la cercanía del Carnaval. En muchas localidades empiezan los pregones y las primeras actividades carnavalescas. Santa Águeda se celebra como patrona de las mujeres.",
    historicalEvents: [
      { year: 1990, event: "Nelson Mandela es liberado (11 febrero)" },
      { year: 1858, event: "Apariciones de Lourdes comienzan" },
      { year: 2013, event: "Renuncia del Papa Benedicto XVI" },
    ],
    funFacts: [
      "Santa Águeda (5 febrero) es patrona de las mujeres",
      "En Zamarramala (Segovia) las mujeres mandan por Santa Águeda",
      "Es la semana del Día de Internet Segura",
    ],
    daylightHours: "10h 30min",
    weather: "Tiempo variable típico de febrero. Posibles días soleados y templados.",
    recommendations: [
      "Participar en fiestas de Santa Águeda",
      "Buscar vuelos baratos para Semana Santa",
      "Disfrutar de los pregones de Carnaval",
      "Pasear por parques con primeros brotes",
    ],
  },
  7: {
    timeOfYear: "La semana de San Valentín trae el romance y la cercanía del Carnaval. Los grandes carnavales de Cádiz y Canarias entran en su fase más intensa. Es una semana de contrastes entre el amor y la fiesta.",
    historicalEvents: [
      { year: 1929, event: "Matanza de San Valentín en Chicago" },
      { year: 1990, event: "La sonda Voyager 1 toma la foto Pale Blue Dot" },
      { year: 2005, event: "Se funda YouTube (14 febrero)" },
    ],
    funFacts: [
      "San Valentín (14 febrero) es el día más romántico del año",
      "España gasta más de 300 millones de euros en San Valentín",
      "El Carnaval de Cádiz tiene más de 500 años de historia",
    ],
    daylightHours: "10h 45min",
    weather: "Febrero variable. Mañanas frías y tardes más templadas.",
    recommendations: [
      "Celebrar San Valentín con una cena especial",
      "Visitar el Carnaval de Cádiz o Tenerife",
      "Escapada romántica a ciudades con encanto",
      "Disfrutar de las chirigotas y comparsas",
    ],
  },
  8: {
    timeOfYear: "La semana final de febrero marca el clímax del Carnaval con sus desfiles más espectaculares y el tradicional Entierro de la Sardina. El Miércoles de Ceniza pone fin a la fiesta e inicia la Cuaresma.",
    historicalEvents: [
      { year: 1980, event: "Milagro de Lake Placid en hockey sobre hielo" },
      { year: 1848, event: "Se publica el Manifiesto Comunista" },
      { year: 1953, event: "Watson y Crick descubren la estructura del ADN" },
    ],
    funFacts: [
      "El Entierro de la Sardina simboliza el fin de los excesos",
      "El 28 de febrero es el Día de Andalucía",
      "Es el mejor momento para comer filloas en Galicia",
    ],
    daylightHours: "11h",
    weather: "Transición invernal. Los días se alargan notablemente.",
    recommendations: [
      "Asistir al Entierro de la Sardina",
      "Celebrar el Día de Andalucía",
      "Degustar filloas y orejas de Carnaval",
      "Preparar la operación bikini post-Carnaval",
    ],
  },
  9: {
    timeOfYear: "La primera semana de marzo trae el Día Internacional de la Mujer y los primeros indicios firmes de primavera. Las Fallas de Valencia empiezan a animarse y los campos se llenan de flores.",
    historicalEvents: [
      { year: 1917, event: "Revolución de Febrero en Rusia (8 marzo)" },
      { year: 1876, event: "Alexander Graham Bell patenta el teléfono" },
      { year: 1974, event: "Se descubre el Ejército de Terracota en China" },
    ],
    funFacts: [
      "El 8 de marzo es el Día Internacional de la Mujer",
      "Las Fallas comienzan oficialmente el 1 de marzo",
      "Es la semana en que más aumenta la alergia al polen",
    ],
    daylightHours: "11h 30min",
    weather: "Primavera meteorológica. Días cada vez más cálidos pero noches frescas.",
    recommendations: [
      "Participar en actos del Día de la Mujer",
      "Visitar Valencia para ver el montaje de las Fallas",
      "Hacer rutas de senderismo primaverales",
      "Disfrutar de las terrazas al sol",
    ],
  },
  10: {
    timeOfYear: "La semana de San José y las Fallas es una de las más festivas del calendario valenciano. Las mascletàs retumban cada día y la ciudad se llena de monumentos falleros antes de la cremà final.",
    historicalEvents: [
      { year: 1916, event: "Albert Einstein publica la Teoría de la Relatividad General" },
      { year: 2003, event: "Comienza la invasión de Irak" },
      { year: 1815, event: "Napoleón escapa de Elba" },
    ],
    funFacts: [
      "San José (19 marzo) es el Día del Padre en España",
      "Las Fallas mueven más de 100 millones de euros",
      "Cada año se queman más de 700 monumentos falleros",
    ],
    daylightHours: "12h",
    weather: "Equinoccio cercano. Día y noche casi iguales. Temperaturas agradables.",
    recommendations: [
      "Celebrar el Día del Padre",
      "Visitar las Fallas de Valencia",
      "Disfrutar de buñuelos de calabaza",
      "Ver la Nit del Foc y la Cremà",
    ],
  },
  11: {
    timeOfYear: "La semana del equinoccio de primavera marca el inicio oficial de la estación. Los días empiezan a ser más largos que las noches y la naturaleza explota en colores. El cambio de hora al horario de verano se acerca.",
    historicalEvents: [
      { year: 1965, event: "Primera caminata espacial por Alexéi Leónov" },
      { year: 2006, event: "Se lanza Twitter" },
      { year: 1933, event: "Se inaugura Dachau, primer campo de concentración nazi" },
    ],
    funFacts: [
      "El equinoccio de primavera ocurre el 20 o 21 de marzo",
      "El Día Mundial de la Poesía es el 21 de marzo",
      "Las grullas migran hacia el norte esta semana",
    ],
    daylightHours: "12h 15min",
    weather: "Primavera establecida. Lluvias primaverales frecuentes.",
    recommendations: [
      "Observar la migración de aves",
      "Visitar jardines botánicos en flor",
      "Prepararse para el cambio de hora",
      "Celebrar el Día Mundial del Agua",
    ],
  },
  12: {
    timeOfYear: "La última semana de marzo trae el cambio al horario de verano, con una hora más de luz por las tardes. La Semana Santa puede caer en esta época, llenando las calles de procesiones y el aire de incienso.",
    historicalEvents: [
      { year: 1958, event: "Elvis Presley ingresa en el ejército" },
      { year: 1979, event: "Accidente nuclear de Three Mile Island" },
      { year: 1930, event: "Constantinopla cambia su nombre a Estambul" },
    ],
    funFacts: [
      "El cambio al horario de verano ahorra energía... o no",
      "Es una de las semanas más populares para viajar",
      "Las procesiones de Semana Santa atraen millones de visitantes",
    ],
    daylightHours: "12h 45min",
    weather: "Primavera variable. Posibles tormentas de primavera.",
    recommendations: [
      "Ajustar el reloj para el horario de verano",
      "Ver procesiones si es Semana Santa",
      "Degustar torrijas y pestiños",
      "Hacer escapadas de puente",
    ],
  },
  // ... continuing with remaining weeks
  13: {
    timeOfYear: "Abril comienza con la tradición de las bromas del April Fools y, frecuentemente, la Semana Santa. Es época de procesiones, vacaciones escolares y los primeros días realmente primaverales.",
    historicalEvents: [
      { year: 1976, event: "Se funda Apple Computer (1 abril)" },
      { year: 1968, event: "Asesinato de Martin Luther King Jr. (4 abril)" },
      { year: 2010, event: "Se lanza el iPad" },
    ],
    funFacts: [
      "El Día de los Inocentes anglosajón es el 1 de abril",
      "Es la semana más común para Semana Santa",
      "El polen alcanza niveles máximos",
    ],
    daylightHours: "13h",
    weather: "Abril lluvioso. Tiempo cambiante con chubascos frecuentes.",
    recommendations: [
      "Visitar Sevilla, Málaga o Zamora en Semana Santa",
      "Disfrutar de las vacaciones escolares",
      "Probar el bacalao de Semana Santa",
      "Hacer rutas por la España verde",
    ],
  },
  14: {
    timeOfYear: "La segunda semana de abril trae el Día del Libro y San Jorge, especialmente celebrado en Cataluña con rosas y libros. La Feria de Abril de Sevilla puede caer en esta época.",
    historicalEvents: [
      { year: 1912, event: "El Titanic choca con un iceberg (14 abril)" },
      { year: 1616, event: "Mueren Cervantes y Shakespeare (23 abril)" },
      { year: 1990, event: "El telescopio Hubble es lanzado al espacio" },
    ],
    funFacts: [
      "El 23 de abril es el Día del Libro y de Sant Jordi",
      "Es el día con más ventas de libros del año en España",
      "Se regalan más de 6 millones de rosas en Cataluña",
    ],
    daylightHours: "13h 30min",
    weather: "Primavera establecida. Días cálidos y agradables.",
    recommendations: [
      "Regalar un libro y una rosa por Sant Jordi",
      "Visitar la Feria de Abril de Sevilla",
      "Disfrutar de las terrazas al aire libre",
      "Celebrar el Día de la Tierra (22 abril)",
    ],
  },
  15: {
    timeOfYear: "La semana del Día del Trabajo marca el puente de mayo, uno de los más esperados del año. Las Cruces de Mayo adornan Córdoba y Granada, y el buen tiempo ya está establecido.",
    historicalEvents: [
      { year: 1886, event: "Revuelta de Haymarket, origen del 1 de mayo" },
      { year: 1945, event: "Hitler se suicida en su búnker (30 abril)" },
      { year: 1994, event: "Muere Ayrton Senna en Imola" },
    ],
    funFacts: [
      "El 1 de mayo es festivo en casi todo el mundo excepto EE.UU.",
      "Las Cruces de Mayo de Córdoba datan del siglo XVII",
      "Es la semana con más escapadas de puente",
    ],
    daylightHours: "14h",
    weather: "Mayo florido. Temperaturas muy agradables entre 15°C y 25°C.",
    recommendations: [
      "Hacer una escapada de puente",
      "Visitar las Cruces de Mayo en Córdoba",
      "Disfrutar de los patios cordobeses",
      "Aprovechar las terrazas y chiringuitos",
    ],
  },
  16: {
    timeOfYear: "La semana de San Isidro transforma Madrid en una gran verbena. Los chotis, los trajes de chulapos y las rosquillas tontas y listas invaden la capital mientras los madrileños celebran a su patrón.",
    historicalEvents: [
      { year: 1940, event: "Primera actuación de McDonald's" },
      { year: 2018, event: "Boda del Príncipe Harry y Meghan Markle" },
      { year: 1902, event: "Alfonso XIII alcanza la mayoría de edad" },
    ],
    funFacts: [
      "San Isidro (15 mayo) es el patrón de Madrid y de los agricultores",
      "La pradera de San Isidro reúne a miles de madrileños",
      "Es la semana de la Feria del Libro de Madrid",
    ],
    daylightHours: "14h 30min",
    weather: "Pre-verano. Días cálidos y soleados, noches frescas.",
    recommendations: [
      "Bailar el chotis en la verbena de San Isidro",
      "Probar rosquillas tontas, listas y de Santa Clara",
      "Visitar la Feria del Libro de Madrid",
      "Disfrutar de las verbenas madrileñas",
    ],
  },
  17: {
    timeOfYear: "La segunda quincena de mayo trae días largos y cálidos. Es época de comuniones, bodas y celebraciones al aire libre. Los campos están en su máximo esplendor verde antes del verano.",
    historicalEvents: [
      { year: 1927, event: "Charles Lindbergh completa el primer vuelo transatlántico" },
      { year: 1980, event: "El Monte Santa Elena entra en erupción" },
      { year: 1990, event: "La OMS retira la homosexualidad de la lista de enfermedades" },
    ],
    funFacts: [
      "Es la semana con más comuniones del año",
      "Los días duran ya más de 15 horas",
      "Es temporada alta de alergias al olivo",
    ],
    daylightHours: "14h 45min",
    weather: "Clima ideal. Temperaturas entre 20°C y 28°C.",
    recommendations: [
      "Asistir a comuniones y celebraciones familiares",
      "Hacer excursiones a la montaña",
      "Disfrutar de los últimos campos verdes",
      "Preparar las vacaciones de verano",
    ],
  },
  18: {
    timeOfYear: "La última semana de mayo anticipa el verano. La temporada de bodas está en pleno apogeo y las primeras olas de calor pueden aparecer. Los exámenes finales están a la vuelta de la esquina.",
    historicalEvents: [
      { year: 1431, event: "Juana de Arco es quemada en la hoguera" },
      { year: 1953, event: "Edmund Hillary y Tenzing Norgay coronan el Everest" },
      { year: 2011, event: "Movimiento 15-M acampa en Sol" },
    ],
    funFacts: [
      "Es la semana más popular para bodas en España",
      "Los estudiantes empiezan a preparar exámenes finales",
      "Las piscinas públicas empiezan a abrir",
    ],
    daylightHours: "15h",
    weather: "Pre-verano cálido. Posibles primeras olas de calor en el sur.",
    recommendations: [
      "Asistir a bodas y celebraciones",
      "Inaugurar la temporada de piscinas",
      "Visitar pueblos con encanto",
      "Planificar el verano con antelación",
    ],
  },
  19: {
    timeOfYear: "Junio comienza con la preparación de exámenes finales y la cuenta atrás para las vacaciones. El Corpus Christi llena de flores las calles de ciudades como Toledo y Granada.",
    historicalEvents: [
      { year: 1944, event: "Desembarco de Normandía (6 junio)" },
      { year: 1989, event: "Masacre de Tiananmén" },
      { year: 2004, event: "Inauguración del Fórum de las Culturas en Barcelona" },
    ],
    funFacts: [
      "El Corpus Christi de Toledo es Patrimonio Inmaterial",
      "Es la semana de más estrés estudiantil del año",
      "Los días duran ya más de 15 horas",
    ],
    daylightHours: "15h 15min",
    weather: "Verano en el sur, pre-verano en el norte. Calor establecido.",
    recommendations: [
      "Ver las alfombras de flores del Corpus",
      "Apoyar a estudiantes en exámenes",
      "Reservar vacaciones de última hora",
      "Disfrutar de las noches cálidas",
    ],
  },
  20: {
    timeOfYear: "La segunda semana de junio marca la recta final del curso escolar. Las noches son cortas y cálidas, perfectas para cenas al aire libre y paseos vespertinos.",
    historicalEvents: [
      { year: 1942, event: "Ana Frank comienza su diario" },
      { year: 1963, event: "Valentina Tereshkova, primera mujer en el espacio" },
      { year: 2002, event: "España gana la Copa Davis de tenis" },
    ],
    funFacts: [
      "Es la semana más corta de noches del año",
      "Los estudiantes terminan exámenes finales",
      "San Antonio (13 junio) es patrón de los enamorados en Portugal",
    ],
    daylightHours: "15h 30min",
    weather: "Verano establecido. Noches cada vez más cálidas.",
    recommendations: [
      "Cenar en terrazas hasta tarde",
      "Preparar la noche de San Juan",
      "Celebrar fin de curso",
      "Disfrutar de chiringuitos de playa",
    ],
  },
  21: {
    timeOfYear: "La semana del solsticio de verano y la noche de San Juan es mágica. El día más largo del año da paso a las hogueras en las playas, los baños de medianoche y las celebraciones hasta el amanecer.",
    historicalEvents: [
      { year: 1960, event: "Se inventa el láser" },
      { year: 1948, event: "Se presenta el disco de vinilo de 33 RPM" },
      { year: 1969, event: "El río Cuyahoga arde, impulsando el movimiento ecologista" },
    ],
    funFacts: [
      "El solsticio de verano ocurre el 20 o 21 de junio",
      "Las hogueras de San Juan son tradición desde tiempos prerromanos",
      "Saltar 7 veces las olas trae buena suerte según la tradición",
    ],
    daylightHours: "15h 45min (máximo del año)",
    weather: "Inicio oficial del verano. Días muy largos y calurosos.",
    recommendations: [
      "Ir a la playa para la noche de San Juan",
      "Saltar las hogueras para purificarse",
      "Bañarse a medianoche",
      "Disfrutar de la coca de Sant Joan",
    ],
  },
  22: {
    timeOfYear: "La última semana de junio marca el inicio oficial del verano para estudiantes y muchos trabajadores. Las vacaciones comienzan y España se prepara para el éxodo vacacional.",
    historicalEvents: [
      { year: 1997, event: "Se publica Harry Potter y la Piedra Filosofal" },
      { year: 2007, event: "Se lanza el primer iPhone" },
      { year: 1914, event: "Asesinato del Archiduque Francisco Fernando" },
    ],
    funFacts: [
      "San Pedro y San Pablo (29 junio) cierra el mes",
      "Es la semana con más inicio de vacaciones del año",
      "Los precios de vuelos y hoteles empiezan a subir",
    ],
    daylightHours: "15h 40min",
    weather: "Verano pleno. Temperaturas altas en toda España.",
    recommendations: [
      "Iniciar las vacaciones de verano",
      "Visitar playas antes de la saturación de agosto",
      "Disfrutar de fiestas de fin de curso",
      "Explorar destinos de interior menos masificados",
    ],
  },
  23: {
    timeOfYear: "Los Sanfermines explotan en Pamplona con encierros, peñas y fiesta continua. Julio comienza con España en modo vacacional y los termómetros marcando máximos.",
    historicalEvents: [
      { year: 1776, event: "Declaración de Independencia de Estados Unidos (4 julio)" },
      { year: 1985, event: "Conciertos de Live Aid" },
      { year: 1947, event: "Supuesto aterrizaje OVNI en Roswell" },
    ],
    funFacts: [
      "San Fermín (7 julio) inicia 9 días de fiesta en Pamplona",
      "El chupinazo congrega a 100.000 personas",
      "Los encierros duran apenas 3-4 minutos",
    ],
    daylightHours: "15h 30min",
    weather: "Olas de calor frecuentes. Máximas de 35°C-40°C en el interior.",
    recommendations: [
      "Vivir los Sanfermines al menos una vez",
      "Madrugar para ver el encierro",
      "Hidratarse bien contra el calor",
      "Buscar refugio en playas del norte",
    ],
  },
  24: {
    timeOfYear: "La segunda semana de julio es pleno verano en España. Los Sanfermines continúan, las playas se llenan y la siesta se convierte en necesidad vital.",
    historicalEvents: [
      { year: 1969, event: "El Apolo 11 despega hacia la Luna" },
      { year: 1789, event: "Toma de la Bastilla (14 julio)" },
      { year: 2006, event: "Se lanza Twitter al público" },
    ],
    funFacts: [
      "Es una de las semanas más calurosas del año",
      "Las terrazas nocturnas están a rebosar",
      "Los festivales de música están en su apogeo",
    ],
    daylightHours: "15h 20min",
    weather: "Verano intenso. Noches tropicales (mínimas sobre 20°C).",
    recommendations: [
      "Ir a festivales de música",
      "Buscar refugio en la montaña o el norte",
      "Hacer vida nocturna para evitar el calor",
      "Disfrutar de chiringuitos playeros",
    ],
  },
  25: {
    timeOfYear: "La semana de Santiago Apóstol, patrón de España, es especialmente festiva en Galicia. El Camino de Santiago alcanza su punto álgido de peregrinos.",
    historicalEvents: [
      { year: 1969, event: "El hombre pisa la Luna (20 julio)" },
      { year: 1992, event: "Inauguración de los Juegos Olímpicos de Barcelona" },
      { year: 1978, event: "Nace el primer bebé probeta" },
    ],
    funFacts: [
      "Santiago Apóstol (25 julio) es el patrón de España",
      "Es fiesta en Galicia y País Vasco",
      "Miles de peregrinos llegan a Santiago esta semana",
    ],
    daylightHours: "15h 10min",
    weather: "Verano consolidado. Tiempo seco y caluroso.",
    recommendations: [
      "Completar el Camino de Santiago",
      "Ver los fuegos del Apóstol en Santiago",
      "Disfrutar de mariscos gallegos",
      "Visitar playas gallegas menos masificadas",
    ],
  },
  // ... continuing with more weeks
  26: {
    timeOfYear: "La última semana de julio marca la transición hacia agosto. Las vacaciones están en pleno apogeo y España vive su momento más festivo y relajado del año.",
    historicalEvents: [
      { year: 1890, event: "Van Gogh muere tras dispararse (29 julio)" },
      { year: 1958, event: "Se crea la NASA" },
      { year: 1981, event: "Boda del Príncipe Carlos y Diana" },
    ],
    funFacts: [
      "Es la semana previa al mes más vacacional",
      "Las carreteras empiezan a congestionarse con el éxodo",
      "Los precios de alojamiento alcanzan máximos",
    ],
    daylightHours: "15h",
    weather: "Calor intenso persistente. Precaución con incendios forestales.",
    recommendations: [
      "Reservar restaurantes con antelación",
      "Evitar desplazamientos en horas punta",
      "Disfrutar de fiestas de pueblo",
      "Preparar la operación salida de agosto",
    ],
  },
  27: {
    timeOfYear: "Agosto comienza y España entera parece estar de vacaciones. Las grandes ciudades se vacían mientras costas y pueblos se llenan. Es la semana del éxodo masivo.",
    historicalEvents: [
      { year: 1981, event: "MTV emite por primera vez" },
      { year: 1944, event: "Ana Frank y su familia son descubiertos" },
      { year: 2007, event: "Puente I-35W colapsa en Minneapolis" },
    ],
    funFacts: [
      "Es la semana con más desplazamientos por carretera del año",
      "Muchos negocios en ciudades cierran por vacaciones",
      "Las playas alcanzan ocupación máxima",
    ],
    daylightHours: "14h 45min",
    weather: "Máximo calor del año. Noches tropicales generalizadas.",
    recommendations: [
      "Salir de madrugada para evitar atascos",
      "Hidratarse constantemente",
      "Disfrutar de fiestas de pueblo",
      "Buscar calas escondidas",
    ],
  },
  28: {
    timeOfYear: "La semana de la Asunción de la Virgen (15 agosto) es el corazón del verano español. Las fiestas patronales se suceden y las Perseidas iluminan las noches.",
    historicalEvents: [
      { year: 1945, event: "Japón se rinde, fin de la Segunda Guerra Mundial" },
      { year: 1969, event: "Festival de Woodstock" },
      { year: 2017, event: "Atentado en Las Ramblas de Barcelona" },
    ],
    funFacts: [
      "La Asunción (15 agosto) es festivo en toda España",
      "Las Perseidas alcanzan su máximo (12-13 agosto)",
      "Es la semana más festiva del verano en muchos pueblos",
    ],
    daylightHours: "14h 30min",
    weather: "Calor persistente. Noches ideales para ver estrellas fugaces.",
    recommendations: [
      "Ver las Perseidas lejos de ciudades",
      "Disfrutar de fiestas de la Virgen de Agosto",
      "Celebrar la Asunción en familia",
      "Hacer turismo rural en zonas frescas",
    ],
  },
  29: {
    timeOfYear: "La tercera semana de agosto marca el inicio del fin del verano para muchos. La Tomatina de Buñol tiñe de rojo las calles y el ambiente empieza a oler a vuelta al cole.",
    historicalEvents: [
      { year: 79, event: "Erupción del Vesubio destruye Pompeya" },
      { year: 1963, event: "Martin Luther King da su discurso 'I Have a Dream'" },
      { year: 1991, event: "Tim Berners-Lee anuncia la World Wide Web" },
    ],
    funFacts: [
      "La Tomatina de Buñol atrae a 20.000 participantes",
      "Se lanzan más de 100 toneladas de tomates",
      "Es la semana en que muchos empiezan a pensar en la vuelta",
    ],
    daylightHours: "14h 15min",
    weather: "El calor empieza a remitir ligeramente, especialmente en el norte.",
    recommendations: [
      "Participar en la Tomatina de Buñol",
      "Aprovechar los últimos días de vacaciones",
      "Preparar la vuelta al cole",
      "Disfrutar de las últimas noches de verano",
    ],
  },
  30: {
    timeOfYear: "La última semana de agosto trae la melancolía del fin del verano. Las vacaciones terminan para muchos, pero el buen tiempo sigue presente.",
    historicalEvents: [
      { year: 1997, event: "Muere la princesa Diana de Gales" },
      { year: 1963, event: "Se establece el teléfono rojo entre URSS y EE.UU." },
      { year: 2005, event: "El huracán Katrina devasta Nueva Orleans" },
    ],
    funFacts: [
      "Es la semana de más retornos de vacaciones",
      "Las tiendas de material escolar hacen su agosto",
      "Los chiringuitos empiezan a vaciar",
    ],
    daylightHours: "13h 45min",
    weather: "Verano tardío. Mañanas más frescas, tardes aún cálidas.",
    recommendations: [
      "Hacer las compras de vuelta al cole",
      "Disfrutar de las últimas playas semivacías",
      "Aprovechar ofertas de fin de temporada",
      "Preparar la vuelta a la rutina",
    ],
  },
  31: {
    timeOfYear: "Septiembre comienza con la vuelta al colegio y al trabajo. El verano oficialmente continúa pero el ambiente ya es de nueva temporada. Las temperaturas siguen siendo agradables.",
    historicalEvents: [
      { year: 1939, event: "Comienza la Segunda Guerra Mundial" },
      { year: 1985, event: "Se descubre el pecio del Titanic" },
      { year: 1969, event: "Gadafi toma el poder en Libia" },
    ],
    funFacts: [
      "Es la semana de más estrés del año por la vuelta a la rutina",
      "Las playas se vacían pero el tiempo sigue siendo bueno",
      "Es temporada perfecta para viajar: buen tiempo y menos gente",
    ],
    daylightHours: "13h 15min",
    weather: "Veranillo tardío. Temperaturas ideales para turismo.",
    recommendations: [
      "Viajar aprovechando temporada baja",
      "Disfrutar de playas sin aglomeraciones",
      "Establecer nuevas rutinas",
      "Planificar el curso/año laboral",
    ],
  },
  32: {
    timeOfYear: "La segunda semana de septiembre consolida la vuelta a la normalidad. La Diada de Cataluña (11 septiembre) y el inicio de la vendimia marcan esta época.",
    historicalEvents: [
      { year: 2001, event: "Atentados del 11-S en Estados Unidos" },
      { year: 1973, event: "Golpe de estado en Chile" },
      { year: 1978, event: "Se publica la primera guía de programación de TV" },
    ],
    funFacts: [
      "La Diada (11 septiembre) es la fiesta nacional de Cataluña",
      "Comienza la vendimia en las principales zonas vinícolas",
      "Es temporada perfecta para enoturismo",
    ],
    daylightHours: "12h 45min",
    weather: "Inicio del otoño meteorológico. Días cálidos, noches frescas.",
    recommendations: [
      "Visitar bodegas durante la vendimia",
      "Celebrar la Diada en Barcelona",
      "Hacer senderismo con temperaturas ideales",
      "Aprovechar ofertas post-verano",
    ],
  },
  33: {
    timeOfYear: "La semana del equinoccio de otoño marca el cambio de estación. Los días acortan notablemente y los primeros colores otoñales aparecen en los árboles.",
    historicalEvents: [
      { year: 480, event: "Batalla de las Termópilas (fecha aproximada)" },
      { year: 1869, event: "Se estrena Das Rheingold de Wagner" },
      { year: 2017, event: "Referéndum del 1-O en Cataluña" },
    ],
    funFacts: [
      "El equinoccio de otoño ocurre el 22 o 23 de septiembre",
      "Los árboles empiezan a cambiar de color",
      "Es la semana perfecta para turismo rural",
    ],
    daylightHours: "12h 15min",
    weather: "Otoño comienza. Lluvias más frecuentes.",
    recommendations: [
      "Visitar hayedos y bosques con colores otoñales",
      "Hacer rutas micológicas",
      "Disfrutar de la gastronomía de temporada",
      "Prepararse para el cambio de armario",
    ],
  },
  34: {
    timeOfYear: "Octubre comienza con el otoño establecido. Los colores ocres dominan el paisaje y las temperaturas invitan a paseos y rutas de senderismo.",
    historicalEvents: [
      { year: 1949, event: "Se funda la República Popular China" },
      { year: 1946, event: "Se dictan sentencias en los juicios de Núremberg" },
      { year: 1989, event: "Cae el telón de acero en Hungría" },
    ],
    funFacts: [
      "Es la semana perfecta para ver la berrea del ciervo",
      "Los bosques lucen sus mejores colores otoñales",
      "Comienza la temporada de castañas",
    ],
    daylightHours: "11h 45min",
    weather: "Otoño pleno. Mañanas frescas, tardes agradables.",
    recommendations: [
      "Escuchar la berrea en la Sierra de la Culebra",
      "Recolectar castañas y setas",
      "Visitar pueblos con encanto otoñal",
      "Disfrutar de asados y guisos",
    ],
  },
  35: {
    timeOfYear: "La semana del 12 de octubre trae la Fiesta Nacional de España y el Día de la Hispanidad. Es puente festivo para muchos y oportunidad de escapada otoñal.",
    historicalEvents: [
      { year: 1492, event: "Cristóbal Colón llega a América" },
      { year: 1968, event: "Inauguración de los Juegos Olímpicos de México" },
      { year: 2019, event: "Se concede el Nobel de Literatura a Peter Handke" },
    ],
    funFacts: [
      "El 12 de octubre es la Fiesta Nacional de España",
      "Se celebra también como Día de la Hispanidad",
      "Las Fiestas del Pilar en Zaragoza están en su apogeo",
    ],
    daylightHours: "11h 15min",
    weather: "Otoño avanzado. Primeras heladas en zonas de montaña.",
    recommendations: [
      "Hacer una escapada de puente",
      "Visitar las Fiestas del Pilar en Zaragoza",
      "Disfrutar de magostos y castañadas",
      "Ver el desfile del 12 de octubre",
    ],
  },
  36: {
    timeOfYear: "La segunda quincena de octubre prepara Halloween. Los días acortan rápidamente y el cambio de hora se acerca. Los cementerios empiezan a prepararse para Todos los Santos.",
    historicalEvents: [
      { year: 1805, event: "Batalla de Trafalgar" },
      { year: 1962, event: "Crisis de los misiles de Cuba" },
      { year: 2011, event: "Se declara oficialmente muerto a Gadafi" },
    ],
    funFacts: [
      "Halloween ha crecido enormemente en España en los últimos años",
      "Se preparan los cementerios para Todos los Santos",
      "Es temporada alta de calabazas decorativas",
    ],
    daylightHours: "10h 45min",
    weather: "Otoño avanzado. Lluvias más frecuentes.",
    recommendations: [
      "Preparar disfraces de Halloween",
      "Visitar pueblos abandonados por Halloween",
      "Disfrutar de castañas asadas",
      "Hacer turismo de cementerios históricos",
    ],
  },
  37: {
    timeOfYear: "La semana de Halloween y Todos los Santos es de las más especiales del año. Las calabazas, los disfraces, las visitas a cementerios y los huesos de santo marcan estos días.",
    historicalEvents: [
      { year: 1517, event: "Lutero publica sus 95 tesis (31 octubre)" },
      { year: 1926, event: "Muere Harry Houdini" },
      { year: 2000, event: "Lanzamiento de la Estación Espacial Internacional" },
    ],
    funFacts: [
      "Halloween (31 octubre) es cada vez más popular en España",
      "Todos los Santos (1 noviembre) es festivo nacional",
      "Los huesos de santo son dulces típicos de esta época",
    ],
    daylightHours: "10h 30min",
    weather: "Pre-invierno. Posibles primeras heladas en el interior.",
    recommendations: [
      "Celebrar Halloween con disfraces",
      "Visitar cementerios el 1 de noviembre",
      "Degustar buñuelos de viento y huesos de santo",
      "Hacer rutas de pueblos misteriosos",
    ],
  },
  38: {
    timeOfYear: "El cambio al horario de invierno marca esta semana. Anochece una hora antes y el otoño se hace más presente. Es momento de preparar el invierno.",
    historicalEvents: [
      { year: 1917, event: "Revolución de Octubre en Rusia" },
      { year: 1956, event: "Revolución húngara" },
      { year: 2008, event: "Barack Obama gana las elecciones presidenciales" },
    ],
    funFacts: [
      "El cambio de hora se hace el último domingo de octubre",
      "El cuerpo tarda unos días en adaptarse al nuevo horario",
      "Es la semana en que más se nota que llega el invierno",
    ],
    daylightHours: "10h",
    weather: "Otoño tardío. Nieblas matinales frecuentes.",
    recommendations: [
      "Ajustar el reloj al horario de invierno",
      "Preparar el armario de invierno",
      "Disfrutar de los últimos paseos otoñales",
      "Hacer conservas y mermeladas",
    ],
  },
  39: {
    timeOfYear: "San Martín (11 noviembre) marca tradicionalmente el inicio de las matanzas del cerdo. Es época de embutidos tradicionales, morcillas y el primer frío serio.",
    historicalEvents: [
      { year: 1918, event: "Fin de la Primera Guerra Mundial (11 noviembre)" },
      { year: 1989, event: "Cae el Muro de Berlín (9 noviembre)" },
      { year: 1942, event: "Alemania ocupa la Francia de Vichy" },
    ],
    funFacts: [
      "Por San Martín se mata el guarín (cerdo) tradicional",
      "El veranillo de San Martín puede traer días cálidos",
      "Es época de probar los nuevos vinos de la cosecha",
    ],
    daylightHours: "9h 45min",
    weather: "Pre-invierno. Posible veranillo de San Martín con días suaves.",
    recommendations: [
      "Asistir a matanzas tradicionales",
      "Probar el vino nuevo",
      "Disfrutar del veranillo de San Martín",
      "Preparar conservas para el invierno",
    ],
  },
  40: {
    timeOfYear: "El Black Friday americano ha conquistado España. Es la semana de las grandes ofertas y el inicio no oficial de las compras navideñas.",
    historicalEvents: [
      { year: 1963, event: "Asesinato de JFK (22 noviembre)" },
      { year: 1859, event: "Darwin publica El Origen de las Especies" },
      { year: 1990, event: "Margaret Thatcher dimite" },
    ],
    funFacts: [
      "El Black Friday es el día con más compras online del año",
      "Los españoles gastan de media 200€ en Black Friday",
      "Es el inicio oficioso de la temporada de compras navideñas",
    ],
    daylightHours: "9h 30min",
    weather: "Otoño tardío. Días cortos y frescos.",
    recommendations: [
      "Aprovechar ofertas de Black Friday",
      "Comparar precios antes de comprar",
      "Adelantar compras navideñas",
      "Evitar compras compulsivas",
    ],
  },
  41: {
    timeOfYear: "La última semana de noviembre marca la transición hacia diciembre. Las luces navideñas empiezan a encenderse y el ambiente festivo se palpa en el aire.",
    historicalEvents: [
      { year: 1942, event: "Se estrena Casablanca" },
      { year: 1983, event: "Se emite The Day After en TV" },
      { year: 2001, event: "El iPod revoluciona la música portátil" },
    ],
    funFacts: [
      "El Cyber Monday cierra la semana de ofertas",
      "Las ciudades empiezan a instalar decoración navideña",
      "Es temporada de adviento para muchos cristianos",
    ],
    daylightHours: "9h 15min",
    weather: "Pre-invierno. Días muy cortos.",
    recommendations: [
      "Aprovechar el Cyber Monday",
      "Ver el encendido de luces navideñas",
      "Preparar calendarios de adviento",
      "Planificar eventos navideños",
    ],
  },
  42: {
    timeOfYear: "La semana de la Constitución y la Inmaculada trae el primer gran puente de diciembre. Es el inicio oficial de la temporada navideña con mercadillos y villancicos.",
    historicalEvents: [
      { year: 1978, event: "Se aprueba la Constitución española (6 diciembre)" },
      { year: 1941, event: "Ataque a Pearl Harbor (7 diciembre)" },
      { year: 1991, event: "Se disuelve la Unión Soviética" },
    ],
    funFacts: [
      "El puente de diciembre es el más largo del año",
      "El 6 de diciembre es el Día de la Constitución",
      "El 8 de diciembre es la Inmaculada Concepción",
    ],
    daylightHours: "9h",
    weather: "Invierno. Posibles nevadas en montañas.",
    recommendations: [
      "Hacer escapada de puente",
      "Visitar mercadillos navideños",
      "Esquiar si hay nieve",
      "Montar el belén y el árbol",
    ],
  },
  43: {
    timeOfYear: "La segunda semana de diciembre es de preparación navideña intensa. Las compras se aceleran, las empresas celebran cenas de Navidad y el sorteo de lotería se acerca.",
    historicalEvents: [
      { year: 1946, event: "Se funda UNICEF" },
      { year: 2000, event: "El Tribunal Supremo de EEUU decide Bush vs Gore" },
      { year: 1911, event: "Amundsen llega al Polo Sur" },
    ],
    funFacts: [
      "Es la semana de más cenas de empresa del año",
      "Las colas en tiendas de juguetes son kilométricas",
      "El sorteo de Navidad genera expectación máxima",
    ],
    daylightHours: "9h",
    weather: "Pleno invierno. Días más cortos del año cercanos.",
    recommendations: [
      "Cerrar las compras navideñas",
      "Asistir a cenas de empresa",
      "Comprobar los décimos de lotería",
      "Disfrutar de chocolate con churros",
    ],
  },
  44: {
    timeOfYear: "La semana del sorteo de lotería y el solsticio de invierno es mágicamente intensa. El día más corto del año da paso al sorteo de El Gordo, el evento televisivo más visto.",
    historicalEvents: [
      { year: 1620, event: "Los peregrinos del Mayflower desembarcan" },
      { year: 1891, event: "Se juega el primer partido de baloncesto" },
      { year: 1968, event: "Apolo 8 orbita la Luna por primera vez" },
    ],
    funFacts: [
      "El sorteo de Navidad (22 diciembre) es el más visto de la TV",
      "El solsticio de invierno es el 21 o 22 de diciembre",
      "España gasta más de 2.500 millones en lotería de Navidad",
    ],
    daylightHours: "9h (mínimo del año)",
    weather: "Solsticio de invierno. Día más corto del año.",
    recommendations: [
      "Ver el sorteo de lotería",
      "Celebrar si toca El Gordo",
      "Ultimar preparativos navideños",
      "Disfrutar del ambiente navideño",
    ],
  },
  45: {
    timeOfYear: "La semana de Nochebuena y Navidad es el corazón de las fiestas. Las familias se reúnen, se intercambian regalos y España se llena de villancicos y espíritu navideño.",
    historicalEvents: [
      { year: 800, event: "Carlomagno es coronado emperador" },
      { year: 1914, event: "Tregua de Navidad en la Primera Guerra Mundial" },
      { year: 1991, event: "Gorbachov dimite como presidente de la URSS" },
    ],
    funFacts: [
      "Es la semana con más reuniones familiares del año",
      "El marisco se dispara de precio en Nochebuena",
      "Los villancicos suenan en cada rincón",
    ],
    daylightHours: "9h 05min",
    weather: "Pleno invierno. Posibles nevadas en muchas zonas.",
    recommendations: [
      "Disfrutar de la cena de Nochebuena en familia",
      "Abrir regalos de Navidad",
      "Cantar villancicos",
      "Saborear turrones y polvorones",
    ],
  },
  46: {
    timeOfYear: "La semana entre Navidad y Fin de Año es de transición festiva. Los Santos Inocentes (28 diciembre) traen bromas y la expectación por Nochevieja crece.",
    historicalEvents: [
      { year: 1065, event: "Se consagra la Abadía de Westminster" },
      { year: 1895, event: "Primera proyección del cinematógrafo Lumière" },
      { year: 2004, event: "Tsunami del Océano Índico" },
    ],
    funFacts: [
      "El 28 de diciembre es el Día de los Inocentes",
      "Las inocentadas son tradición en medios de comunicación",
      "Es semana de liquidación de stocks navideños",
    ],
    daylightHours: "9h 10min",
    weather: "Invierno consolidado. Días empezando a alargarse mínimamente.",
    recommendations: [
      "Gastar bromas el Día de los Inocentes",
      "Preparar el outfit de Nochevieja",
      "Comprar las uvas de la suerte",
      "Hacer planes para Fin de Año",
    ],
  },
  47: {
    timeOfYear: "La última semana del año trae Nochevieja y las 12 uvas de la suerte. Es momento de despedir el año, hacer balance y preparar propósitos para el año nuevo.",
    historicalEvents: [
      { year: 1879, event: "Edison demuestra públicamente la bombilla incandescente" },
      { year: 1999, event: "Pánico mundial por el efecto Y2K" },
      { year: 2019, event: "Se reporta el primer caso de COVID-19" },
    ],
    funFacts: [
      "Las uvas de la suerte es tradición desde 1909",
      "Es la noche con más cava/champán consumido del año",
      "Las Campanadas tienen más de 10 millones de espectadores",
    ],
    daylightHours: "9h 15min",
    weather: "Pleno invierno. Noches de fiesta frías.",
    recommendations: [
      "Preparar las 12 uvas",
      "Elegir con quién ver las Campanadas",
      "Hacer propósitos de Año Nuevo",
      "Despedir el año con alegría",
    ],
  },
  48: {
    timeOfYear: "Esta semana solo existe en años con 53 semanas ISO. Es una semana de transición entre años, típicamente la última de diciembre o primera de enero.",
    historicalEvents: [
      { year: 2020, event: "Semana 53 en año de pandemia" },
    ],
    funFacts: [
      "Solo algunos años tienen semana 53",
      "Es una semana puente entre años",
      "Perfecta para descansar de las fiestas",
    ],
    daylightHours: "9h 15min",
    weather: "Pleno invierno.",
    recommendations: [
      "Descansar de las fiestas",
      "Preparar el nuevo año",
      "Disfrutar de los últimos días de vacaciones",
    ],
  },
  49: {
    timeOfYear: "Semana de transición invernal.",
    historicalEvents: [],
    funFacts: ["Semana poco común en el calendario ISO"],
    daylightHours: "Variable",
    weather: "Invierno",
    recommendations: ["Disfrutar del descanso invernal"],
  },
  50: {
    timeOfYear: "Semana de transición invernal.",
    historicalEvents: [],
    funFacts: ["Semana poco común en el calendario ISO"],
    daylightHours: "Variable",
    weather: "Invierno",
    recommendations: ["Disfrutar del descanso invernal"],
  },
  51: {
    timeOfYear: "Semana de transición invernal.",
    historicalEvents: [],
    funFacts: ["Semana poco común en el calendario ISO"],
    daylightHours: "Variable",
    weather: "Invierno",
    recommendations: ["Disfrutar del descanso invernal"],
  },
  52: {
    timeOfYear: "Semana habitual de fin de año que puede incluir Navidad o preparativos de Fin de Año.",
    historicalEvents: [
      { year: 1991, event: "Disolución oficial de la URSS (26 diciembre)" },
    ],
    funFacts: [
      "Es una de las semanas más festivas del año",
      "Las familias están reunidas",
      "Tiempo de reflexión y propósitos",
    ],
    daylightHours: "9h 10min",
    weather: "Pleno invierno festivo",
    recommendations: [
      "Disfrutar de la familia",
      "Hacer balance del año",
      "Preparar el nuevo año",
    ],
  },
  53: {
    timeOfYear: "La semana 53 solo existe en ciertos años según ISO 8601. Es una semana especial que marca la transición entre años.",
    historicalEvents: [
      { year: 2020, event: "Año bisiesto con semana 53" },
      { year: 2015, event: "Año con semana 53" },
    ],
    funFacts: [
      "Solo 1 de cada 5-7 años tiene semana 53",
      "Ocurre cuando el año empieza en jueves (o miércoles en bisiesto)",
      "Es matemáticamente especial",
    ],
    daylightHours: "9h 15min",
    weather: "Pleno invierno, días empezando a alargarse.",
    recommendations: [
      "Celebrar tener una semana extra",
      "Aprovechar para más propósitos",
      "Disfrutar de esta rareza calendárica",
    ],
  },
};

/**
 * Get complete unique content for a week
 */
export function getWeekUniqueContent(week: number): WeekUniqueContent {
  const content = weekContent[week] ?? {};
  const month = getMonthForWeek(week);
  const proverbs = spanishProverbs[month] ?? [];
  const proverb = proverbs[Math.floor(Math.random() * proverbs.length)];

  return {
    timeOfYear: content.timeOfYear ?? `Semana ${week} del año calendario.`,
    proverb,
    historicalEvents: content.historicalEvents ?? [],
    funFacts: content.funFacts ?? [`La semana ${week} según ISO 8601`],
    zodiac: getZodiacForWeek(week),
    daylightHours: content.daylightHours ?? "Variable",
    weather: content.weather ?? "Consulta la previsión meteorológica local.",
    recommendations: content.recommendations ?? ["Disfrutar de cada día"],
  };
}
