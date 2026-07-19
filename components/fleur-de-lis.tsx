type FleurDeLisProps = {
  size?: number
  className?: string
  title?: string
}

/**
 * Casa Volponi brand mark — metallic gold fleur-de-lis.
 */
export function FleurDeLis({ size = 48, className, title }: FleurDeLisProps) {
  return (
    <img
      src="/images/fleur-de-lis.png"
      alt={title ?? ''}
      width={size}
      height={Math.round(size * (653 / 503))}
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : true}
      className={className}
      style={{
        width: size,
        height: 'auto',
        display: 'block',
      }}
    />
  )
}
