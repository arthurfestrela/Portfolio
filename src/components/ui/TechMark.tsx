import { techIcon } from '@/presentation/techIcons'

interface TechMarkProps {
  name: string
  src?: string
  alt?: string
  size?: 'sm' | 'md' | 'lg'
}

export function TechMark({ name, src, alt = '', size = 'md' }: TechMarkProps) {
  const icon = techIcon(name) ?? src
  const box = { sm: 'size-6 rounded-[5px] p-1', md: 'size-10 rounded-md p-2', lg: 'size-14 rounded-lg p-3 max-sm:size-11 max-sm:p-2.5' }[size]
  if (!icon) return null
  return (
    <span className={`grid shrink-0 place-items-center bg-white ring-1 ring-black/5 ${box}`}>
      <img src={icon} alt={alt} width={24} height={24} loading="lazy" decoding="async" className="size-full object-contain" />
    </span>
  )
}
