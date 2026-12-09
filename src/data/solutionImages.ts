/** Обложки по идентификатору решения: исходные PNG и новые WebP. */
const imageModules = import.meta.glob<string>(
  ['../assets/solutions/s*.png', '../assets/solutions/*.webp'],
  { eager: true, import: 'default' },
) as Record<string, string>

export function getSolutionImageSrc(id: string): string | undefined {
  return imageModules[`../assets/solutions/${id}.webp`]
    ?? imageModules[`../assets/solutions/${id}.png`]
}
