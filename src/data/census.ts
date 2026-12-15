export type { CensusSector } from './census-santo-domingo';
export { powerLabel, powerColor } from './census-santo-domingo';

import * as SD from './census-santo-domingo';
import * as PP from './census-puerto-plata';
import * as LA from './census-la-altagracia';
import * as SC from './census-san-cristobal';
import * as ST from './census-santiago';
import * as LV from './census-la-vega';
import * as LR from './census-la-romana';

interface CensusModule {
  CENSUS_SECTORS: SD.CensusSector[];
  sectorAt: (point: { lat: number; lon: number }) => SD.CensusSector | null;
  purchasingPowerAt: (point: { lat: number; lon: number }) => number;
}

const MODULES: Record<string, CensusModule> = {
  'santo-domingo': SD,
  'puerto-plata': PP,
  'la-altagracia': LA,
  'san-cristobal': SC,
  'santiago': ST,
  'la-vega': LV,
  'la-romana': LR,
};

function moduleFor(location: string): CensusModule {
  return MODULES[location] ?? SD;
}

/**
 * Cifras definitivas del X Censo Nacional de Población y Vivienda 2022 —
 * Informe General (ONE, ajustado por la Encuesta de Control de Cobertura y
 * Calidad). Santo Domingo suma la provincia Santo Domingo (2,769,588) y el
 * Distrito Nacional (1,029,110) porque el módulo cubre el Gran Santo Domingo.
 * urbanPct = % de la población en zona urbana, del mismo informe.
 */
export interface Census2022 {
  population: number;
  urbanPct: number;
  /** Hogares en viviendas particulares ocupadas (Cuadro 10, Vol. I). */
  hogares: number;
  /** Promedio de personas por hogar (Cuadro 10, Vol. I). */
  avgHogar: number;
  /** Población de 10 años y más ocupada (Cuadro 5, Vol. V). */
  ocupados: number;
  /** Empleadores/patronos — densidad empresarial (Cuadro 5, Vol. V). */
  empleadores: number;
  /** Tasa media anual de crecimiento 2010-2022, % (Cuadro 4, Informe General). */
  growthPct: number;
}

const CENSUS_2022: Record<string, Census2022> = {
  'santo-domingo': {
    population: 3_798_698,
    urbanPct: 87,
    hogares: 1_305_361,
    avgHogar: 2.9,
    ocupados: 1_786_196,
    empleadores: 104_446,
    growthPct: 1.08, // combinado prov. SD (1.30) + DN (0.54)
  },
  'puerto-plata': {
    population: 338_355,
    urbanPct: 58,
    hogares: 125_047,
    avgHogar: 2.7,
    ocupados: 154_261,
    empleadores: 11_503,
    growthPct: 0.43,
  },
  'la-altagracia': {
    population: 446_060,
    urbanPct: 77,
    hogares: 172_419,
    avgHogar: 2.6,
    ocupados: 211_644,
    empleadores: 14_073,
    growthPct: 4.18, // la provincia de mayor crecimiento del país
  },
  'san-cristobal': {
    population: 688_828,
    urbanPct: 52,
    hogares: 223_003,
    avgHogar: 3.1,
    ocupados: 299_041,
    empleadores: 15_243,
    growthPct: 1.6,
  },
  'santiago': {
    population: 1_074_679,
    urbanPct: 73,
    hogares: 376_703,
    avgHogar: 2.8,
    ocupados: 529_049,
    empleadores: 38_209,
    growthPct: 0.92,
  },
  'la-vega': {
    population: 442_719,
    urbanPct: 48,
    hogares: 153_581,
    avgHogar: 2.9,
    ocupados: 203_962,
    empleadores: 15_311,
    growthPct: 0.98,
  },
  'la-romana': {
    population: 287_914,
    urbanPct: 95,
    hogares: 96_383,
    avgHogar: 3.0,
    ocupados: 139_659,
    empleadores: 6_263,
    growthPct: 1.34,
  },
};

export function census2022For(location: string): Census2022 | null {
  return CENSUS_2022[location] ?? null;
}

/**
 * Incidencia de pobreza monetaria general por región, 2025 — Portal
 * Interactivo de Pobreza (PIP, ONE/MEPyD), indicador 1.1.4. La región es la
 * máxima desagregación territorial que publica el PIP.
 */
export interface RegionalPoverty {
  region: string;
  povertyPct: number;
}

const POVERTY_2025: Record<string, RegionalPoverty> = {
  'santo-domingo': { region: 'Metropolitana (Ozama)', povertyPct: 22.0 },
  'puerto-plata': { region: 'Cibao Norte', povertyPct: 11.3 },
  'santiago': { region: 'Cibao Norte', povertyPct: 11.3 },
  'la-vega': { region: 'Cibao Sur', povertyPct: 9.7 },
  'san-cristobal': { region: 'Valdesia', povertyPct: 10.0 },
  'la-altagracia': { region: 'Yuma', povertyPct: 13.5 },
  'la-romana': { region: 'Yuma', povertyPct: 13.5 },
};

export function regionalPovertyFor(location: string): RegionalPoverty | null {
  return POVERTY_2025[location] ?? null;
}

/**
 * Pobreza monetaria general nacional, cifras preliminares enero-septiembre
 * 2026 — "Infografía de seguimiento a cifras preliminares de pobreza
 * monetaria" (Ministerio de Hacienda y Economía, validada por ONE y BCRD):
 * 14.8% general, reducción de 2.9 pts vs. igual período 2025.
 * Referencia de tendencia: ene-mar 2026 fue 15.4%; 2025 cerró en 17.3%.
 */
export const NATIONAL_POVERTY = { pct: 14.8, period: 'ene-sep 2026, preliminar' };

/**
 * Contexto oficial 2025 — Boletín Anual de Estadísticas Oficiales de Pobreza
 * Monetaria ene-dic 2025 (Ministerio de Hacienda y Economía, CTP/ENCFT-BCRD).
 * Líneas de pobreza al T4-2025, en RD$ por persona al mes.
 */
/**
 * Categorías oficiales del Modelo ICV SIUBEN 3 (2024) — Cuadro 4.14, puntos
 * de corte nacionales obtenidos por el método de Dalenius sobre la ENCFT 2020,
 * en la escala ICV 0-100. El índice de poder adquisitivo de la app (0-1) se
 * mapea a estas categorías como APROXIMACIÓN (escala propia alineada a los
 * cortes oficiales), no como medición ICV certificada.
 */
export function icvCategoryOf(power: number): { cat: string; label: string } {
  const icv = power * 100;
  if (icv > 70.37) return { cat: 'ICV-IV', label: 'estrato alto' };
  if (icv > 62.08) return { cat: 'ICV-III', label: 'estrato medio' };
  if (icv > 49.66) return { cat: 'ICV-II', label: 'pobreza moderada' };
  return { cat: 'ICV-I', label: 'pobreza extrema' };
}

/**
 * Hogares por condición de pobreza ICV — dataset oficial "INGRESO PROVINCIA"
 * del portal de datos abiertos de SIUBEN (siuben-open-data-siuben.hub.arcgis.com).
 * pobres = hogares en pobreza extrema + moderada según ICV en el registro
 * SIUBEN; pctHogares = esos hogares como % del total de hogares del censo
 * 2022 (Cuadro 10). Es el piso oficial de pobreza identificada, no una
 * encuesta de toda la población. Gran Santo Domingo suma DN + prov. SD.
 */
const SIUBEN_ICV: Record<string, { pobres: number; pctHogares: number }> = {
  'santo-domingo': { pobres: 339_149, pctHogares: 26.0 }, // DN 69,781 + SD 269,368
  'puerto-plata': { pobres: 26_074, pctHogares: 20.9 },
  'la-altagracia': { pobres: 13_195, pctHogares: 7.7 }, // la extrema más baja del país (1.23%)
  'san-cristobal': { pobres: 59_742, pctHogares: 26.8 },
  'santiago': { pobres: 84_012, pctHogares: 22.3 },
  'la-vega': { pobres: 35_246, pctHogares: 22.9 },
  'la-romana': { pobres: 27_987, pctHogares: 29.0 },
};

export function siubenIcvFor(location: string): { pobres: number; pctHogares: number } | null {
  return SIUBEN_ICV[location] ?? null;
}

export const POVERTY_CONTEXT_2025 = {
  rateGeneral: 17.3,
  rateExtrema: 2.2,
  lineGeneralRD: 8_274,
  lineExtremaRD: 3_943,
  ingresoPerCapitaRD: 20_192,
  gini: 0.389,
};

export function getCensusSectors(location: string): SD.CensusSector[] {
  return moduleFor(location).CENSUS_SECTORS;
}

export function sectorAt(point: { lat: number; lon: number }, location: string): SD.CensusSector | null {
  return moduleFor(location).sectorAt(point);
}

export function purchasingPowerAt(point: { lat: number; lon: number }, location: string): number {
  return moduleFor(location).purchasingPowerAt(point);
}
