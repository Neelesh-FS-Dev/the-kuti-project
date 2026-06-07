import {
  Coffee,
  Leaf,
  PawPrint,
  Laptop,
  Trees,
  Wifi,
  Armchair,
  Users,
  UsersRound,
  Dice5,
  BookOpen,
  Accessibility,
  Heart,
  CircleParking,
  type LucideProps,
} from 'lucide-react'

/** Registry of every icon referenced by feature data. */
const registry = {
  Coffee,
  Leaf,
  PawPrint,
  Laptop,
  Trees,
  Wifi,
  Armchair,
  Users,
  UsersRound,
  Dice5,
  BookOpen,
  Accessibility,
  Heart,
  CircleParking,
} as const

export type IconName = keyof typeof registry

interface IconProps extends LucideProps {
  name: string
}

/** Looks up a lucide icon by name; falls back to Coffee if unknown. */
export default function Icon({ name, ...props }: IconProps) {
  const Cmp = registry[name as IconName] ?? Coffee
  return <Cmp {...props} />
}
