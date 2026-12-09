/** Явная классификация действующих карточек по шести отраслям сайта.
 * Основана на описаниях и применимости решений; это редакционная разметка,
 * а не подтверждение внедрения в каждой отрасли.
 */
export const industryIdsBySolution: Record<string, readonly string[]> = {
  s25: ['2', '3', '5'],
  s1: [],
  s2: ['6'],
  s3: ['6'],
  s4: ['4'],
  s5: ['4'],
  s6: ['1', '5'],
  s7: ['3'],
  s8: [],
  s9: ['4', '5'],
  s10: ['3', '5'],
  s11: ['1', '3', '4', '6'],
  s12: ['4', '5'],
  s13: ['6'],
  s14: ['4'],
  s16: [],
  s17: ['4'],
  s18: [],
  s20: ['4'],
  s21: [],
  s22: ['3', '4', '5', '6'],
  s23: ['2', '4', '6'],
  s24: [],
}

/** Редакционный порядок: специализированные решения перед межотраслевыми. */
export const featuredByIndustry: Record<string, readonly string[]> = {
  '1': ['s6', 'gis-686', 'gis-676', 's11'],
  '2': ['s25', 's23'],
  '3': ['s7', 'digi-1618-gateways', 'digi-1618-relays', 'digi-1618-leaks', 'digi-1618-interfaces', 'digi-1618-android', 's25'],
  '4': ['s4', 's5', 's14', 'digi-1618-gateways', 'digi-1618-relays', 'digi-1618-interfaces'],
  '5': ['s6', 'gis-126', 's10', 's9'],
  '6': ['gis-2619', 's13', 'digi-616-quattroplex', 'digi-616-genome', 'digi-616-vascular', 'digi-616-micro', 'digi-616-lung', 'digi-616-prediction'],
}
