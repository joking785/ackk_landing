import { projects } from '../data/siteContent'
import { getIndustryImageSrc } from '../data/industryImages'
import { ProjectCard } from './ProjectCard'

const directions = [
  ...projects,
  {
    id: 'gis',
    title: 'Государственные информационные системы',
    image: getIndustryImageSrc('gis') ?? 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/NOIRLab_HQ_Server_Racks_%286V6A0402-CC%29.jpg/1280px-NOIRLab_HQ_Server_Racks_%286V6A0402-CC%29.jpg',
  },
]

export function Industries({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <section id="projects" className="bg-black px-4 py-16 md:px-8 md:py-20">
      <div className="mx-auto flex max-w-[1792px] flex-col items-center gap-12">
        <div className="flex w-full flex-col items-center gap-8 text-center">
          <p className="w-full font-sans text-2xl font-semibold leading-[29px] text-white">
            Отрасли и направления цифровизации
          </p>
          <h2 className="section-description max-w-[1325px] text-white">
            Цифровые решения для бизнеса и государственного сектора
          </h2>
        </div>
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-12">
          {directions.map((p) => (
            <div
              key={p.id}
              className={p.id === 'gis'
                ? 'min-w-0 md:col-span-6 md:col-start-4 xl:col-span-4 xl:col-start-5'
                : 'min-w-0 md:col-span-6 xl:col-span-4'}
            >
              <ProjectCard title={p.title} image={p.image} onSelect={() => onSelect(p.id)} />
              {p.id === 'gis' && (
                <p className="mt-2 text-center text-xs text-white/55">
                  Фото: <a href="https://commons.wikimedia.org/wiki/File:NOIRLab_HQ_Server_Racks_(6V6A0402-CC).jpg" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">NOIRLab/NSF/AURA/T. Slovinský</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">CC BY 4.0</a> · кадрирование и затемнение
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
