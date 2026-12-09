import { useLayoutEffect, useRef, useState } from 'react'
import { projects, solutions } from '../data/siteContent'
import { industryIdsBySolution, featuredByIndustry } from '../data/solutionIndustries'
import { SolutionCard } from './SolutionCard'
import { SolutionModal } from './SolutionModal'

const INITIAL = 6

const secondaryBtnClass =
  'rounded-[80px] border-2 border-[#5B5B5B] px-8 py-5 font-sans text-2xl font-bold leading-[140%] text-white transition hover:border-white/50'

export function SolutionsSection({
  industryId,
  onSelect,
}: {
  industryId: string | null
  onSelect: (id: string | null) => void
}) {
  const filtered = industryId === null
    ? solutions
    : industryId === 'gis'
      ? solutions.filter((solution) => solution.kind === 'gis')
      : solutions.filter((solution) =>
          (solution.industryIds ?? industryIdsBySolution[solution.id])?.includes(industryId),
        ).sort((a, b) => {
          const priority = featuredByIndustry[industryId] ?? []
          const rank = (id: string) => {
            const index = priority.indexOf(id)
            return index === -1 ? priority.length : index
          }
          return rank(a.id) - rank(b.id)
        })

  const selectedTitle = industryId === 'gis'
    ? 'Государственные системы'
    : projects.find((project) => project.id === industryId)?.title ?? 'Все решения'

  return (
    <section id="solutions" className="scroll-mt-24 bg-black px-4 py-16 md:px-8 md:py-20">
      <div className="mx-auto flex max-w-[1792px] flex-col items-center gap-12">
        <div className="flex w-full flex-col items-start gap-8">
          <p className="w-full font-sans text-2xl font-semibold leading-[29px] text-white">
            Решения
          </p>
          <p className="section-description max-w-[882px] text-white">
            Технологии для реальных задач бизнеса
          </p>
          <div role="group" aria-label="Фильтр решений по отраслям" className="flex flex-wrap gap-3">
            {[{ id: null, title: 'Все решения' }, ...projects, { id: 'gis', title: 'Государственные системы' }].map((item) => (
              <button
                key={item.id ?? 'all'}
                type="button"
                aria-pressed={industryId === item.id}
                onClick={() => onSelect(item.id)}
                className={`rounded-full border px-5 py-3 text-base font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${industryId === item.id ? 'border-white bg-white text-black' : 'border-[#5B5B5B] text-white hover:border-white'}`}
              >
                {item.title}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="text-base text-white/70">{selectedTitle} · Найдено решений: {filtered.length}</p>
        </div>
        <SolutionResults key={industryId ?? 'all'} items={filtered} />
      </div>
    </section>
  )
}

function SolutionResults({ items }: { items: typeof solutions }) {
  const [visible, setVisible] = useState(INITIAL)
  const [modalId, setModalId] = useState<string | null>(null)
  const showMoreBtnRef = useRef<HTMLDivElement>(null)
  const scrollToShowMoreAfterCollapse = useRef(false)

  useLayoutEffect(() => {
    if (
      !scrollToShowMoreAfterCollapse.current ||
      !showMoreBtnRef.current
    ) {
      return
    }
    scrollToShowMoreAfterCollapse.current = false
    showMoreBtnRef.current.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    })
  }, [visible])
  const modalSolution = modalId
    ? items.find((s) => s.id === modalId)
    : null
  const showMore = visible < items.length
  const showCollapse = visible > INITIAL

  return (
    <>
        {items.length === 0 && (
          <p className="w-full text-white/80">В этой отрасли пока нет решений. Выберите другую отрасль или откройте все решения.</p>
        )}
        <div className="grid w-full grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.slice(0, visible).map((s) => (
            <SolutionCard
              key={s.id}
              title={s.title}
              description={s.description}
              topColor={s.topColor}
              image={s.image}
              isRegistry={s.kind === 'gis'}
              companyCover={s.kind === 'digimap' ? s.modal?.company : undefined}
              onOpen={() => setModalId(s.id)}
            />
          ))}
        </div>
        {showMore && (
          <div ref={showMoreBtnRef} className="flex justify-center">
            <button
              type="button"
              onClick={() => setVisible((count) => Math.min(count + 12, items.length))}
              className={secondaryBtnClass}
            >
              Показать ещё
            </button>
          </div>
        )}
        {showCollapse && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                scrollToShowMoreAfterCollapse.current = true
                setVisible(INITIAL)
              }}
              className={secondaryBtnClass}
            >
              Свернуть
            </button>
          </div>
        )}
      {modalSolution ? (
        <SolutionModal
          solution={{
            title: modalSolution.title,
            description: modalSolution.description,
            modal:
              modalSolution.modal,
          }}
          onClose={() => setModalId(null)}
        />
      ) : null}
    </>
  )
}
