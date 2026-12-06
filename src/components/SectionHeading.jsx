export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  index,
  compact = false,
}) {
  const classes = [
    'section-heading-modern',
    `section-heading-modern--${align}`,
    compact ? 'section-heading-modern--compact' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      <div className="section-heading-modern__eyebrow">
        {index && (
          <span className="section-heading-modern__index">
            {String(index).padStart(2, '0')}
          </span>
        )}
        <span>{eyebrow}</span>
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}
