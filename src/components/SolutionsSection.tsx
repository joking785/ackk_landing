import { useLayoutEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { projects, solutions } from '../data/siteContent'
import { industryIdsBySolution, featuredByIndustry } from '../data/solutionIndustries'
import { SolutionCard } from './SolutionCard'
import { SolutionModal } from './SolutionModal'

const INITIAL = 6
const normalizeSearch = (value: string) => value.toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

const secondaryBtnClass =
  'rounded-[80px] border-2 border-[#5B5B5B] px-8 py-5 font-sans text-2xl font-bold leading-[140%] text-white transition hover:border-white/50'

export function SolutionsSection({
  industryId,
  onSelect,
  query,
  onQueryChange,
}: {
  industryId: string | null
  onSelect: (id: string | null) => void
  query: string
  onQueryChange: (value: string) => void
}) {
  const byIndustry = industryId === null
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

  const terms = normalizeSearch(query).split(' ').filter(Boolean)
  const filtered = terms.length === 0 ? byIndustry : byIndustry.filter((solution) => {
    const searchable = normalizeSearch([
      solution.title,
      solution.description,
      solution.modal?.company,
      solution.modal?.operator,
      solution.modal?.industries,
    ].filter(Boolean).join(' '))
    return terms.every((term) => searchable.includes(term))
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
          <p className="section-description max-w-[1200px] text-white">
            Каталог цифровых решений Краснодарского края
          </p>
          <div className="relative w-full max-w-[720px]">
            <Search aria-hidden className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-white/60" />
            <input
              type="search"
              aria-label="Поиск по каталогу решений"
              placeholder="Название, разработчик или оператор"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              className="w-full rounded-full border border-[#5B5B5B] bg-[#171717] py-4 pl-14 pr-14 text-base text-white placeholder:text-white/50 outline-none focus:border-white/80 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button type="button" aria-label="Очистить поиск" onClick={() => onQueryChange('')} className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white">
                <X aria-hidden className="h-5 w-5" />
              </button>
            )}
          </div>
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
        <SolutionResults key={JSON.stringify([industryId, query])} items={filtered} hasQuery={terms.length > 0} onReset={() => { onQueryChange(''); onSelect(null) }} />
      </div>
    </section>
  )
}

function SolutionResults({ items, hasQuery, onReset }: { items: typeof solutions; hasQuery: boolean; onReset: () => void }) {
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
          <div className="flex w-full flex-col items-start gap-4">
            <p className="text-white/80">{hasQuery ? 'По вашему запросу ничего не найдено. Попробуйте другое название или сбросьте фильтры.' : 'В этой отрасли пока нет решений. Выберите другую отрасль или откройте все решения.'}</p>
            <button type="button" onClick={onReset} className="rounded-full border border-[#5B5B5B] px-5 py-3 font-semibold text-white hover:border-white">Сбросить фильтры</button>
          </div>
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
              organization={s.kind === 'gis' ? s.modal?.operator : s.modal?.company}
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
            isRegistry: modalSolution.kind === 'gis',
            modal:
              modalSolution.modal,
          }}
          onClose={() => setModalId(null)}
        />
      ) : null}
    </>
  )
}
