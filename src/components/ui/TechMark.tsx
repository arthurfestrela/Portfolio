import { techIcon } from '@/presentation/techIcons'

interface TechMarkProps {
  name: string
  src?: string
  alt?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const BOX = {
  sm: 'size-6 rounded-[5px] p-1',
  md: 'size-10 rounded-md p-2',
  lg: 'size-14 rounded-lg p-3 max-sm:size-11 max-sm:p-2.5',
  xl: 'size-30 rounded-2xl p-7',
}

export function TechMark({ name, src, alt = '', size = 'md' }: TechMarkProps) {
  const icon = techIcon(name) ?? src
  if (!icon) return null
  return (
    <img
      src={icon}
      alt={alt}
      width={24}
      height={24}
      decoding="async"
      className={`shrink-0 bg-white object-contain ring-1 ring-black/5 ${BOX[size]}`}
    />
  )
}
