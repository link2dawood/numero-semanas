/**
 * Unique facts, events, and observances for each week of the year.
 * This adds unique content to week pages to improve SEO and user value.
 *
 * Key: week number (1-53)
 * Content: Spanish-language facts relevant to that week in Spain
 */

export type WeekFact = {
  /** Historical or recurring events */
  events: string[];
  /** Season or period description */
  season: string;
  /** Astronomical or natural phenomena */
  nature?: string;
  /** Typical activities in Spain */
  activities?: string;
  /** International observances (UN, WHO, etc.) */
  observances?: string[];
};

/**
 * Facts and context for each week of the year.
 * Weeks are indexed 1-53 (ISO 8601 week numbers).
 */
export const weekFacts: Record<number, WeekFact> = {
  1: {
    events: [
      "Inicio del año nuevo con los propósitos de Año Nuevo",
      "Cabalgatas de Reyes en toda España",
      "Rebajas de invierno comienzan",
    ],
    season: "Pleno invierno",
    nature: "Días más cortos del año, amanecer tardío",
    activities: "Preparación de los Reyes Magos, roscos y roscones",
    observances: ["Semana de la Paz"],
  },
  2: {
    events: [
      "Día de Reyes (6 de enero) - entrega de regalos",
      "Vuelta al trabajo y colegio tras las fiestas",
      "San Antón (17 enero) - bendición de animales",
    ],
    season: "Invierno",
    nature: "Olas de frío frecuentes en la península",
    activities: "Rebajas de invierno en pleno apogeo",
  },
  3: {
    events: [
      "San Sebastián (20 enero) - fiestas en San Sebastián",
      "Tamborrada de San Sebastián",
    ],
    season: "Invierno",
    nature: "Posibles nevadas en cotas bajas",
    activities: "Deportes de invierno en temporada alta",
    observances: ["Día Mundial de la Religión"],
  },
  4: {
    events: [
      "San Vicente (22 enero) - patrón de Valencia",
      "Día de la Paz (30 enero)",
    ],
    season: "Invierno",
    nature: "Los días empiezan a alargarse ligeramente",
    activities: "Carnavales empiezan a prepararse",
    observances: ["Día de la Educación Ambiental (26 enero)"],
  },
  5: {
    events: [
      "Inicio de febrero",
      "San Blas (3 febrero) - bendición de gargantas",
      "La Candelaria (2 febrero)",
    ],
    season: "Fin del invierno profundo",
    nature: "Primeros almendros en flor en zonas templadas",
    activities: "Preparación de Carnavales",
    observances: ["Día Mundial de los Humedales (2 febrero)"],
  },
  6: {
    events: [
      "Carnavales en muchas ciudades españolas",
      "Santa Águeda (5 febrero) - patrona de las mujeres",
    ],
    season: "Invierno",
    nature: "Almendros en flor en el Mediterráneo",
    activities: "Disfraces, desfiles y murgas de Carnaval",
    observances: ["Día de Internet Segura"],
  },
  7: {
    events: [
      "Carnavales de Cádiz, Tenerife y Las Palmas",
      "San Valentín (14 febrero)",
    ],
    season: "Final del invierno",
    nature: "Días notablemente más largos que en enero",
    activities: "Celebraciones de Carnaval, cenas románticas",
    observances: ["Día Mundial de la Radio (13 febrero)"],
  },
  8: {
    events: [
      "Fin de Carnavales, Miércoles de Ceniza",
      "Inicio de Cuaresma (si Semana Santa es tardía)",
    ],
    season: "Transición invierno-primavera",
    nature: "Primeras flores primaverales",
    activities: "Entierro de la Sardina en muchas localidades",
    observances: ["Día de Andalucía (28 febrero)"],
  },
  9: {
    events: [
      "Fallas de Valencia empiezan (si marzo temprano)",
      "Día de la Mujer (8 marzo)",
    ],
    season: "Inicio de primavera meteorológica",
    nature: "Floración de frutales, aumento de temperatura",
    activities: "Preparación de las Fallas",
    observances: ["Día Internacional de la Mujer (8 marzo)"],
  },
  10: {
    events: [
      "Fallas de Valencia en pleno apogeo",
      "San José (19 marzo) - Día del Padre en España",
    ],
    season: "Primavera temprana",
    nature: "Equinoccio de primavera cerca (20-21 marzo)",
    activities: "Fallas, mascletás y cremá",
    observances: ["Día Mundial del Agua (22 marzo)"],
  },
  11: {
    events: [
      "Equinoccio de primavera (20-21 marzo)",
      "Cambio de hora (último domingo de marzo)",
    ],
    season: "Primavera",
    nature: "Día y noche de igual duración",
    activities: "Semana Santa si es temprana",
    observances: ["Día Mundial de la Poesía (21 marzo)"],
  },
  12: {
    events: [
      "Semana Santa puede caer en esta semana",
      "Cambio al horario de verano",
    ],
    season: "Primavera",
    nature: "Floración masiva, alergias al polen",
    activities: "Procesiones de Semana Santa",
    observances: ["Día Mundial de la Salud (7 abril si cae)"],
  },
  13: {
    events: [
      "Semana Santa (fecha variable)",
      "Feria de Abril de Sevilla puede comenzar",
    ],
    season: "Primavera plena",
    nature: "Temperaturas agradables, días largos",
    activities: "Procesiones, torrijas, vacaciones escolares",
  },
  14: {
    events: [
      "Feria de Abril de Sevilla",
      "San Jorge (23 abril) - Día del Libro en Cataluña",
    ],
    season: "Primavera",
    nature: "Campos verdes, flores silvestres",
    activities: "Ferias, romerías primaverales",
    observances: ["Día de la Tierra (22 abril)", "Día del Libro (23 abril)"],
  },
  15: {
    events: [
      "Día del Trabajo (1 mayo)",
      "Cruces de Mayo en Córdoba y Granada",
    ],
    season: "Primavera avanzada",
    nature: "Temperaturas cálidas, días muy largos",
    activities: "Puentes festivos, escapadas",
    observances: ["Día del Trabajo (1 mayo)"],
  },
  16: {
    events: [
      "Fiestas de San Isidro en Madrid (15 mayo)",
      "Feria del Caballo de Jerez",
    ],
    season: "Pre-verano",
    nature: "Calor moderado, posibles tormentas",
    activities: "Verbenas, chotis en Madrid",
    observances: ["Día de la Familia (15 mayo)"],
  },
  17: {
    events: [
      "San Isidro (15 mayo) - patrón de Madrid",
      "Preparación de fiestas de primavera",
    ],
    season: "Primavera tardía",
    nature: "Días muy largos, atardeceres hacia las 21:00",
    activities: "Romerías, fiestas patronales",
  },
  18: {
    events: [
      "Feria de Córdoba",
      "Inicio de temporada de bodas",
    ],
    season: "Pre-verano",
    nature: "Primeras olas de calor posibles",
    activities: "Comuniones, bodas, eventos al aire libre",
  },
  19: {
    events: [
      "Corpus Christi (fecha variable)",
      "Inicio de exámenes finales universitarios",
    ],
    season: "Inicio del verano meteorológico",
    nature: "Calor establecido en el sur",
    activities: "Procesiones de Corpus, alfombras de flores",
  },
  20: {
    events: [
      "San Juan se acerca (24 junio)",
      "Fin de curso escolar próximo",
    ],
    season: "Pre-solsticio de verano",
    nature: "Días más largos del año aproximándose",
    activities: "Preparación de hogueras de San Juan",
  },
  21: {
    events: [
      "Solsticio de verano (20-21 junio)",
      "Noche de San Juan (23-24 junio)",
    ],
    season: "Inicio oficial del verano",
    nature: "Día más largo del año",
    activities: "Hogueras en playas, saltos sobre el fuego",
    observances: ["Día Europeo de la Música (21 junio)"],
  },
  22: {
    events: [
      "San Pedro y San Pablo (29 junio)",
      "Inicio oficial de vacaciones escolares",
    ],
    season: "Verano",
    nature: "Calor intenso, días largos",
    activities: "Inicio de vacaciones, playas y piscinas",
  },
  23: {
    events: [
      "San Fermín comienza (7 julio)",
      "Inicio de julio, temporada alta turística",
    ],
    season: "Verano pleno",
    nature: "Olas de calor frecuentes",
    activities: "Encierros de Pamplona, turismo de playa",
    observances: ["Semana de San Fermín"],
  },
  24: {
    events: [
      "Sanfermines en pleno (7-14 julio)",
      "Santiago Apóstol se acerca (25 julio)",
    ],
    season: "Verano",
    nature: "Máximo calor del año en muchas zonas",
    activities: "Fiestas populares, verbenas",
  },
  25: {
    events: [
      "Santiago Apóstol (25 julio) - patrón de España",
      "Año Jacobeo si aplica",
    ],
    season: "Verano",
    nature: "Calor intenso en el interior",
    activities: "Peregrinaciones a Santiago de Compostela",
    observances: ["Día de Galicia (25 julio)"],
  },
  26: {
    events: [
      "Inicio de agosto próximo",
      "Semana Grande de San Sebastián (variable)",
    ],
    season: "Pleno verano",
    nature: "Noches cálidas, perseidas aproximándose",
    activities: "Vacaciones en pleno apogeo",
  },
  27: {
    events: [
      "Agosto comienza",
      "Muchas empresas cierran por vacaciones",
    ],
    season: "Verano",
    nature: "Calor persistente, sequía en muchas zonas",
    activities: "Éxodo a playas y pueblos",
  },
  28: {
    events: [
      "Asunción de la Virgen (15 agosto)",
      "Fiestas de la Paloma en Madrid",
    ],
    season: "Verano",
    nature: "Perseidas (lluvia de estrellas) máximo",
    activities: "Fiestas de agosto, verbenas nocturnas",
    observances: ["Día de la Asunción (15 agosto)"],
  },
  29: {
    events: [
      "Tomatina de Buñol (último miércoles de agosto)",
      "Fin de vacaciones para muchos",
    ],
    season: "Final del verano",
    nature: "Noches empiezan a refrescar en el norte",
    activities: "Últimas escapadas de verano",
  },
  30: {
    events: [
      "Vuelta al cole se acerca",
      "La Mercè de Barcelona se prepara",
    ],
    season: "Transición verano-otoño",
    nature: "Días notablemente más cortos",
    activities: "Compras de vuelta al cole",
  },
  31: {
    events: [
      "Vuelta al colegio (primera semana de septiembre)",
      "Fin oficial del verano para muchos",
    ],
    season: "Inicio otoño meteorológico",
    nature: "Temperaturas agradables, últimos baños",
    activities: "Vuelta a la rutina laboral y escolar",
  },
  32: {
    events: [
      "Fiestas de la Mercè (Barcelona, 24 septiembre)",
      "Ferias de otoño comienzan",
    ],
    season: "Otoño temprano",
    nature: "Equinoccio de otoño se acerca",
    activities: "Vendimia en regiones vinícolas",
    observances: ["Día de la Mercè (24 septiembre)"],
  },
  33: {
    events: [
      "Equinoccio de otoño (22-23 septiembre)",
      "Día de la Hispanidad se acerca (12 octubre)",
    ],
    season: "Otoño",
    nature: "Día y noche de igual duración",
    activities: "Recolección de uva, castañas",
  },
  34: {
    events: [
      "Inicio de octubre",
      "Fiestas del Pilar (Zaragoza, 12 octubre)",
    ],
    season: "Otoño",
    nature: "Primeros colores otoñales",
    activities: "Rutas de senderismo, turismo rural",
  },
  35: {
    events: [
      "Día de la Hispanidad (12 octubre) - Fiesta Nacional",
      "Puente de octubre",
    ],
    season: "Otoño pleno",
    nature: "Hojas cambiando de color",
    activities: "Escapadas de puente, magosto",
    observances: ["Fiesta Nacional de España (12 octubre)"],
  },
  36: {
    events: [
      "Halloween se acerca (31 octubre)",
      "Cambio de hora próximo",
    ],
    season: "Otoño",
    nature: "Días cada vez más cortos",
    activities: "Preparación de Halloween, castañadas",
  },
  37: {
    events: [
      "Halloween (31 octubre)",
      "Todos los Santos (1 noviembre)",
    ],
    season: "Otoño avanzado",
    nature: "Primeras heladas en el interior",
    activities: "Disfraces, calabazas, visita a cementerios",
    observances: ["Día de Todos los Santos (1 noviembre)"],
  },
  38: {
    events: [
      "Día de Todos los Santos (1 noviembre)",
      "Cambio al horario de invierno (último domingo octubre)",
    ],
    season: "Otoño tardío",
    nature: "Atardecer antes de las 18:00",
    activities: "Huesos de santo, buñuelos de viento",
  },
  39: {
    events: [
      "San Martín (11 noviembre) - matanza tradicional",
      "Inicio de temporada de matanzas",
    ],
    season: "Pre-invierno",
    nature: "Nieblas matinales frecuentes",
    activities: "Preparación de embutidos tradicionales",
  },
  40: {
    events: [
      "Black Friday (cuarto viernes de noviembre)",
      "Preparación de compras navideñas",
    ],
    season: "Otoño tardío",
    nature: "Primeras nieves en montañas",
    activities: "Compras, ofertas de Black Friday",
  },
  41: {
    events: [
      "Black Friday y Cyber Monday",
      "Inicio no oficial de la temporada navideña",
    ],
    season: "Pre-invierno",
    nature: "Días muy cortos",
    activities: "Compras navideñas, decoración",
  },
  42: {
    events: [
      "Día de la Constitución (6 diciembre)",
      "Puente de diciembre",
    ],
    season: "Inicio de invierno",
    nature: "Posibles nevadas en cotas medias",
    activities: "Puente festivo, mercadillos navideños",
    observances: ["Día de la Constitución (6 diciembre)"],
  },
  43: {
    events: [
      "Inmaculada Concepción (8 diciembre)",
      "Sorteo Lotería de Navidad se acerca",
    ],
    season: "Invierno",
    nature: "Solsticio de invierno próximo",
    activities: "Lotería, belenes, luces navideñas",
  },
  44: {
    events: [
      "Sorteo de la Lotería de Navidad (22 diciembre)",
      "Solsticio de invierno (21-22 diciembre)",
    ],
    season: "Invierno, noche más larga",
    nature: "Día más corto del año",
    activities: "El Gordo, compras de última hora",
  },
  45: {
    events: [
      "Nochebuena (24 diciembre)",
      "Navidad (25 diciembre)",
    ],
    season: "Invierno",
    nature: "Pleno invierno, posibles nevadas",
    activities: "Cenas familiares, regalos de Navidad",
  },
  46: {
    events: [
      "Santos Inocentes (28 diciembre)",
      "Preparación de Nochevieja",
    ],
    season: "Invierno",
    nature: "Días empezando a alargarse mínimamente",
    activities: "Bromas del día de los Inocentes",
  },
  47: {
    events: [
      "Nochevieja (31 diciembre)",
      "Las 12 uvas de la suerte",
    ],
    season: "Invierno",
    nature: "Fin de año astronómico",
    activities: "Cena de fin de año, campanadas",
  },
  // Weeks 48-53 are less common but can occur
  48: {
    events: [
      "Primera semana del año (en años con semana 53)",
    ],
    season: "Invierno",
    nature: "Pleno invierno",
    activities: "Propósitos de año nuevo",
  },
  49: {
    events: ["Semana de transición"],
    season: "Invierno",
    nature: "Días muy cortos",
    activities: "Rebajas, vuelta a la normalidad",
  },
  50: {
    events: ["Semana de transición"],
    season: "Invierno",
    nature: "Pleno invierno",
    activities: "Actividades invernales",
  },
  51: {
    events: ["Semana de transición"],
    season: "Invierno",
    nature: "Pleno invierno",
    activities: "Actividades invernales",
  },
  52: {
    events: [
      "Última semana completa del año",
      "Preparación de fiestas de fin de año",
    ],
    season: "Invierno",
    nature: "Días muy cortos",
    activities: "Celebraciones navideñas",
  },
  53: {
    events: [
      "Semana 53 (solo en algunos años)",
      "Semana de transición entre años",
    ],
    season: "Invierno",
    nature: "Días empezando a alargarse",
    activities: "Celebraciones de fin de año",
  },
};

/**
 * Get facts for a specific week, with fallback for missing weeks.
 */
export function getWeekFacts(week: number): WeekFact {
  return weekFacts[week] ?? {
    events: [],
    season: "Variable según el año",
    nature: undefined,
    activities: undefined,
    observances: undefined,
  };
}

/**
 * Calculate working days (días laborables) in a week.
 * Considers Spanish national holidays only.
 */
export function calculateWorkingDays(
  holidays: { date: string }[]
): { total: number; details: string } {
  // A typical week has 5 working days (Mon-Fri)
  // Subtract holidays that fall on weekdays
  const weekdayHolidays = holidays.filter((h) => {
    const day = new Date(h.date + "T00:00:00").getDay();
    return day >= 1 && day <= 5; // Monday = 1, Friday = 5
  });

  const workingDays = 5 - weekdayHolidays.length;

  if (weekdayHolidays.length === 0) {
    return {
      total: 5,
      details: "Semana laboral completa (5 días)",
    };
  } else {
    return {
      total: workingDays,
      details: `${workingDays} días laborables (${weekdayHolidays.length} festivo${weekdayHolidays.length > 1 ? "s" : ""} en día laboral)`,
    };
  }
}
