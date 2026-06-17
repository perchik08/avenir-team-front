export const LEGACY_PROJECT_REDIRECTS = {
  '1': 'winbi',
  '2': 'pinme',
  '3': 'gata-platform',
  '4': 'tennis-courts-booking',
  '5': 'kubsu-economics-faculty',
  '6': 'kolyma-travel-agency',
  '7': 'aipsound',
  '8': 'vk-random-winner',
  '9': 'task-tracker',
  '10': 'okidoki',
  '11': 'soup-avenir',
  '12': 'cl-app-redesign',
  '13': 'clear-vision',
  '14': 'russpass-product-extension',
  '15': 'na-kolesakh',
  '16': 'aibuild',
  '17': 'nayom',
  '18': 'a-education',
  '19': 'anapolis',
  '20': 'wildlife-recognition-ai',
  '21': 'minzdrav-nutrition-survey',
} as const

export type LegacyProjectId = keyof typeof LEGACY_PROJECT_REDIRECTS

export function getLegacyProjectRedirectDestination(id: string) {
  const slug = LEGACY_PROJECT_REDIRECTS[id as LegacyProjectId]

  return slug ? `/cases/${slug}` : '/cases'
}
