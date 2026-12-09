type SolutionCardProps = {
  title: string
  description: string
  /** Frame 1321318300: заливка верхней зоны 351px (макет Figma) */
  topColor: string
  /** `src/assets/solutions/{id}.png` — если файла нет, только подложка */
  image?: string
  isRegistry?: boolean
  companyCover?: string
  onOpen: () => void
}

export function SolutionCard({
  title,
  description,
  topColor,
  image,
  isRegistry = false,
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
      className="flex h-[653px] w-full max-w-[880px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-[40px] transition outline-none ring-offset-2 ring-offset-black focus-visible:ring-2 focus-visible:ring-white/50"
      style={{ backgroundColor: topColor }}
    >
      <div className="relative h-[351px] shrink-0 overflow-hidden" aria-hidden>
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
          <div className="relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-br from-white/10 via-transparent to-black/30 p-10 md:p-12">
            <div className="absolute -right-20 -top-24 h-96 w-96 rounded-full border border-white/10" />
            <div className="absolute -right-4 -top-8 h-72 w-72 rounded-full border border-white/10" />
            <span className="relative text-xs font-semibold uppercase tracking-[0.18em] text-white/80">Краснодарский край</span>
            <div className="relative">
              <div className="mb-4 h-1 w-16 rounded-full bg-[#E51924]" />
              <p className={isRegistry ? "text-6xl font-semibold tracking-tight text-white md:text-8xl" : "line-clamp-3 max-w-full break-words text-3xl font-semibold tracking-tight text-white md:text-5xl"}>{isRegistry ? "ГИС" : companyCover}</p>
              <p className="mt-3 max-w-sm text-base font-medium text-white/80 md:text-lg">{isRegistry ? "Государственные информационные системы" : "Цифровые решения"}</p>
            </div>
          </div>
        ) : null}
      </div>
      <div className="solution-card-bottom flex min-h-0 h-[302px] flex-col gap-8 rounded-[40px] p-12">
        <h3 className="member-card-name shrink-0 text-pretty line-clamp-2">
          {title}
        </h3>
        <p className="member-card-field-text min-h-0 overflow-hidden text-pretty line-clamp-6">
          {description}
        </p>
      </div>
    </article>
  )
}
