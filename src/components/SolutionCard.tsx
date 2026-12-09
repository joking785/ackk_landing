type SolutionCardProps = {
  title: string
  description: string
  /** Frame 1321318300: заливка верхней зоны 351px (макет Figma) */
  topColor: string
  /** `src/assets/solutions/{id}.png` — если файла нет, только подложка */
  image?: string
  isRegistry?: boolean
  organization?: string
  companyCover?: string
  onOpen: () => void
}

export function SolutionCard({
  title,
  description,
  topColor,
  image,
  isRegistry = false,
  organization,
  companyCover,
  onOpen,
}: SolutionCardProps) {
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen()
        }
      }}
      className="flex h-full min-w-0 w-full cursor-pointer flex-col overflow-hidden rounded-[28px] transition outline-none ring-offset-2 ring-offset-black hover:ring-1 hover:ring-white/30 focus-visible:ring-2 focus-visible:ring-white/50"
      style={{ backgroundColor: topColor }}
    >
      <div className="relative aspect-[880/351] w-full shrink-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0"
          style={{ backgroundColor: topColor }}
        />
        {image ? (
          <img
            src={image}
            alt=""
            className="relative z-[1] h-full w-full object-cover object-center"
            loading="lazy"
          />
        ) : isRegistry || companyCover ? (
          <div className="relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-br from-white/10 via-transparent to-black/30 p-4 sm:p-5">
            <div className="absolute -right-20 -top-24 h-96 w-96 rounded-full border border-white/10" />
            <div className="absolute -right-4 -top-8 h-72 w-72 rounded-full border border-white/10" />
            <span className="relative text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80">Краснодарский край</span>
            <div className="relative">
              <div className="mb-2 h-1 w-10 rounded-full bg-[#E51924]" />
              <p className={isRegistry ? "text-4xl font-semibold tracking-tight text-white sm:text-5xl" : "line-clamp-2 max-w-full break-words text-xl font-semibold tracking-tight text-white sm:text-2xl"}>{isRegistry ? "ГИС" : companyCover}</p>
              <p className="mt-1 max-w-sm text-xs font-medium text-white/80 sm:text-sm">{isRegistry ? "Государственные информационные системы" : "Цифровые решения"}</p>
            </div>
          </div>
        ) : null}
      </div>
      <div className="solution-card-bottom flex min-h-[260px] flex-1 flex-col gap-3 rounded-[28px] p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-white/25 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white/90">{isRegistry ? 'ГИС' : 'Решение'}</span>
        </div>
        <h3 className="shrink-0 text-pretty line-clamp-3 text-xl font-semibold leading-snug text-white">
          {title}
        </h3>
        {organization && (
          <p className="text-sm leading-snug text-white/75">
            <span className="text-white/55">{isRegistry ? 'Оператор: ' : 'Разработчик: '}</span>{organization}
          </p>
        )}
        {description && (
          <p className="min-h-0 overflow-hidden text-pretty line-clamp-4 text-base leading-relaxed text-white/80">
            {description}
          </p>
        )}
        <span className="mt-auto pt-2 text-sm font-semibold text-white/90">Подробнее →</span>
      </div>
    </article>
  )
}
