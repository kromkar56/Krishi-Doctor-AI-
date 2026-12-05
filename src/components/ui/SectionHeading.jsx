export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Heading = 'h2',
  id,
  className = '',
  tone = 'light',
}) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'
  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow ? (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${
            tone === 'dark' ? 'bg-white/10 text-mint' : 'bg-mint text-forest'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-leaf" aria-hidden="true" />
          {eyebrow}
        </span>
      ) : null}
      <Heading
        id={id}
        className={`text-3xl font-extrabold leading-[1.12] sm:text-4xl ${
          tone === 'dark' ? 'text-white' : 'text-forest'
        }`}
      >
        {title}
      </Heading>
      {description ? (
        <p className={`text-base leading-relaxed sm:text-[1.0625rem] ${tone === 'dark' ? 'text-mint/85' : 'text-ink-soft'}`}>
          {description}
        </p>
      ) : null}
    </div>
  )
}
