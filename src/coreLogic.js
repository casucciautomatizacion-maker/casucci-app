import appData from './data.json';

/**
 * Constantes físicas y de materiales extraídas del sistema legacy.
 * Rt = Resistencia a la tracción (aprox. en unidades base del sistema original).
 */
const RTR_VALUES = {
  1: 11000,  // Aluminio
  2: 46225,  // Acero al Carbono
  3: 76950,  // Acero Inox 316
  4: 42000,  // Bronce 65/35
  5: 22000,  // Cobre
  6: 1200,   // Polietileno
  7: 2500,   // Poliamida
  8: 3000,   // Polipropileno
  9: 3500,   // Poliuretano
  10: 2000   // Teflon
};

/**
 * Factor de seguridad según la condición operativa.
 * CO-1: Muy pequeños picos de presión y vibraciones mecánicas despreciables.
 * CO-2: Picos de presión medianos y considerables vibraciones mecánicas.
 * CO-3: Grandes picos de presión y muy fuertes vibraciones mecánicas.
 */
const FACTOR_SEGURIDAD = {
  1: 4,
  2: 6,
  3: 8
};

/**
 * Módulo de Tuberías
 * Contiene la lógica pura para el cálculo de presiones y pesos de tubos.
 */
export const Tuberias = {
  /**
   * Calcula la presión máxima de trabajo y de ruptura de un tubo.
   * 
   * Física del cálculo:
   * Utiliza una adaptación de la fórmula de Barlow (P = 2*S*t/D) para determinar 
   * la presión interna de ruptura (Pr) de un tubo cilíndrico, donde 'S' es la 
   * resistencia a la tracción del material (Rt), 't' es el espesor de pared (e) 
   * y 'D' es el diámetro exterior. El factor 1408 ajusta las unidades a Kg/cm².
   * La presión de trabajo (Pt) se obtiene aplicando un factor de seguridad (FS) 
   * según la severidad de la condición operativa (CO).
   * 
   * @param {number} materialId - ID del material según catálogo.
   * @param {number} diametroExt - Diámetro exterior en mm.
   * @param {number} espesor - Espesor de la pared en mm.
   * @param {number} condicionOperativa - Nivel de exigencia (1, 2 o 3).
   * @param {number} temperatura - Temperatura de operación en °C.
   * @returns {Object} Resultado con presiones o mensaje de error.
   */
  calcularPresiones: (materialId, diametroExt, espesor, condicionOperativa, temperatura) => {
    if (diametroExt <= 0 || espesor <= 0) {
      return { success: false, error: "El diámetro y el espesor deben ser mayores a 0." };
    }
    
    // Validación física: el espesor no puede ser mayor o igual al radio del tubo
    if (espesor >= diametroExt / 2) {
      return { success: false, error: "El espesor es físicamente imposible para ese diámetro exterior (el diámetro interior sería <= 0)." };
    }

    const material = appData.materiales.find(m => m.id === materialId);
    if (!material) {
      return { success: false, error: "Material no encontrado en la base de datos." };
    }

    if (temperatura > material.temp_max_c) {
      return { success: false, error: `Temperatura máxima superada. El material ${material.nombre} soporta hasta ${material.temp_max_c}°C.` };
    }

    const fs = FACTOR_SEGURIDAD[condicionOperativa];
    if (!fs) {
      return { success: false, error: "Condición operativa inválida. Debe ser 1, 2 o 3." };
    }

    const rt = RTR_VALUES[materialId];
    if (!rt) {
      return { success: false, error: "Resistencia a la tracción no definida para este material." };
    }

    // Fórmula de Barlow adaptada (según código legacy)
    const presionRuptura = ((2 * espesor * 100 * rt) / diametroExt) / 1408;
    const presionTrabajo = presionRuptura / fs;

    return {
      success: true,
      data: {
        presionRupturaKgCm2: Number(presionRuptura.toFixed(2)),
        presionTrabajoKgCm2: Number(presionTrabajo.toFixed(2)),
        factorSeguridad: fs,
        material: material.nombre
      }
    };
  },

  /**
   * Calcula el peso lineal de un tubo estándar (acero/aleaciones base).
   * 
   * Física del cálculo:
   * El peso se calcula determinando el volumen de material por metro lineal 
   * y multiplicándolo por la densidad estándar. La fórmula simplificada 
   * P = 0.02466 * (D - e) * e es una aproximación industrial clásica para el acero.
   * 
   * @param {number} diametroExt - Diámetro exterior en mm.
   * @param {number} espesor - Espesor de la pared en mm.
   * @returns {Object} Peso en Kg por metro lineal o error.
   */
  calcularPesoPorMetro: (diametroExt, espesor) => {
    if (diametroExt <= 0 || espesor <= 0) {
      return { success: false, error: "El diámetro y el espesor deben ser mayores a 0." };
    }
    if (espesor >= diametroExt / 2) {
      return { success: false, error: "Geometría inválida: el espesor colapsa el diámetro interior." };
    }

    const peso = 0.02466 * (diametroExt - espesor) * espesor;
    
    return {
      success: true,
      data: {
        pesoKgM: Number(peso.toFixed(3))
      }
    };
  }
};

/**
 * Módulo de O-Rings
 * Lógica para el dimensionamiento de alojamientos de sellos elastoméricos.
 */
export const ORings = {
  /**
   * Calcula las dimensiones recomendadas para el alojamiento de un O-Ring en un pistón.
   * 
   * Física del cálculo:
   * Para asegurar un sellado hermético, el O-Ring debe sufrir una deformación 
   * (compresión o "squeeze") inicial. El diámetro interior del O-Ring debe ser 
   * igual o ligeramente menor al diámetro del eje para garantizar ajuste (aprox 1% de stretch).
   * La profundidad de la ranura determina la compresión, y el ancho de la ranura debe 
   * permitir la expansión térmica y el hinchamiento por fluidos sin extrusión.
   * 
   * @param {number} diametroEje - Diámetro del eje o vástago en mm.
   * @param {number} seccionORing - Diámetro de la sección transversal del O-Ring en mm (W).
   * @returns {Object} Dimensiones del alojamiento o error.
   */
  calcularAlojamiento: (diametroEje, seccionORing) => {
    if (diametroEje <= 0 || seccionORing <= 0) {
      return { success: false, error: "Las dimensiones deben ser mayores a 0." };
    }

    const seccionesValidas = appData.orings.secciones_mm;
    // Permitimos un pequeño margen de error por flotantes
    const seccionValida = seccionesValidas.find(s => Math.abs(s - seccionORing) < 0.01);
    
    if (!seccionValida) {
      return { success: false, error: `Sección de O-Ring no estándar. Valores válidos: ${seccionesValidas.join(', ')} mm.` };
    }

    // Tabla de diseño empírico para O-Rings (Alojamiento dinámico estándar)
    const parametrosRanura = {
      1.78: { profundidad: 1.30, ancho: 2.40 },
      2.62: { profundidad: 2.00, ancho: 3.60 },
      3.53: { profundidad: 2.70, ancho: 4.80 },
      5.33: { profundidad: 4.30, ancho: 7.10 },
      6.99: { profundidad: 5.80, ancho: 9.50 }
    };

    const params = parametrosRanura[seccionValida];
    
    // El diámetro interior del O-ring debe ser ligeramente menor o igual al eje (stretch ~1%)
    const diametroInteriorRecomendado = diametroEje * 0.99; 
    
    // Diámetro del fondo de la ranura (asumiendo ranura en el pistón)
    const diametroFondoRanura = diametroEje - (2 * params.profundidad);

    return {
      success: true,
      data: {
        diametroInteriorORing: Number(diametroInteriorRecomendado.toFixed(2)),
        profundidadRanura: params.profundidad,
        anchoRanura: params.ancho,
        diametroFondoRanura: Number(diametroFondoRanura.toFixed(2))
      }
    };
  }
};

/**
 * Módulo de Corrosión
 * Lógica para verificar la resistencia química de los materiales.
 */
export const Corrosion = {
  /**
   * Verifica la compatibilidad química entre un fluido y un material.
   * 
   * Física del cálculo:
   * La corrosión depende de la reactividad química entre el medio (fluido) 
   * y la red cristalina o polimérica del material. La tabla de compatibilidad 
   * es una matriz empírica que clasifica esta reactividad en niveles desde 
   * "Excelente" (sin reacción significativa) hasta "No Recomendable" (degradación 
   * rápida, pérdida de masa o hinchamiento severo).
   * 
   * @param {string} nombreFluido - Nombre exacto del fluido.
   * @param {string} nombreMaterial - Nombre del material (ej. "Acero", "Teflon").
   * @returns {Object} Nivel de compatibilidad o error.
   */
  verificarCompatibilidad: (nombreFluido, nombreMaterial) => {
    if (!nombreFluido || !nombreMaterial) {
      return { success: false, error: "Debe proveer un fluido y un material." };
    }

    const fluido = appData.corrosion.fluidos.find(f => f.nombre.toLowerCase() === nombreFluido.toLowerCase());
    if (!fluido) {
      return { success: false, error: "Fluido no encontrado en la base de datos de corrosión." };
    }

    const materialIndex = appData.corrosion.materiales_columnas.findIndex(m => m.toLowerCase() === nombreMaterial.toLowerCase());
    if (materialIndex === -1) {
      return { success: false, error: "Material no encontrado en la base de datos de corrosión." };
    }

    const codigoCompatibilidad = fluido.compatibilidad[materialIndex];
    const resultado = appData.corrosion.niveles_compatibilidad[codigoCompatibilidad];

    if (!resultado) {
      return { success: false, error: "Error al interpretar el código de compatibilidad." };
    }

    return {
      success: true,
      data: {
        fluido: fluido.nombre,
        material: appData.corrosion.materiales_columnas[materialIndex],
        nivel: resultado,
        codigo: codigoCompatibilidad,
        esRecomendado: codigoCompatibilidad === "1" || codigoCompatibilidad === "2"
      }
    };
  }
};
