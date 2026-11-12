import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'yellow' | 'outline' | 'light' | 'ghost'
type Size = 'md' | 'lg'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
}

interface LinkButtonProps extends BaseProps {
  /** Internal route — renders a react-router Link */
  to: string
  href?: never
}

interface AnchorButtonProps extends BaseProps {
  /** External / protocol link — renders an anchor */
  href: string
  to?: never
}

type ButtonProps = LinkButtonProps | AnchorButtonProps

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none'

const sizes: Record<Size, string> = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

const variants: Record<Variant, string> = {
  yellow:
    'bg-yellow text-black hover:bg-yellow/90 hover:-translate-y-0.5',
  light:
    'border border-cream text-cream hover:bg-cream hover:text-black',
  primary:
    'bg-espresso text-cream shadow-[var(--shadow-soft)] hover:bg-coffee hover:shadow-[var(--shadow-lift)] hover:-translate-y-0.5',
  outline:
    'border border-coffee/40 text-coffee hover:border-coffee hover:bg-coffee hover:text-cream hover:-translate-y-0.5',
  ghost: 'text-coffee hover:bg-beige/60',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...rest
}: ButtonProps) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`

  if ('href' in rest && rest.href) {
    const isExternal = /^https?:|^tel:|^mailto:/.test(rest.href)
    return (
      <a
        href={rest.href}
        className={classes}
        {...(isExternal
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
      >
        {children}
      </a>
    )
  }

  return (
    <Link to={(rest as LinkButtonProps).to} className={classes}>
      {children}
    </Link>
  )
}
