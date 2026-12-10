interface StarProps {
  className?: string
  points?: 4 | 8
}

export function Star({ className = '', points = 4 }: StarProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      {points === 4 ? (
        <path d="M12 0C12.6 6.6 17.4 11.4 24 12 17.4 12.6 12.6 17.4 12 24 11.4 17.4 6.6 12.6 0 12 6.6 11.4 11.4 6.6 12 0Z" fill="currentColor" />
      ) : (
        <path d="M12 0l2.3 6.4L20.5 3.5l-2.9 6.2L24 12l-6.4 2.3 2.9 6.2-6.2-2.9L12 24l-2.3-6.4-6.2 2.9 2.9-6.2L0 12l6.4-2.3L3.5 3.5l6.2 2.9Z" fill="currentColor" />
      )}
    </svg>
  )
}
