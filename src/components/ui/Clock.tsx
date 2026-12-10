import { useClock } from '@/hooks/useClock'

export function Clock() {
  return <>{useClock()}</>
}
