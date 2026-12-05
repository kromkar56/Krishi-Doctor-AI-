import { Link } from 'react-router-dom'

const BASE =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-leaf/25 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60'

const VARIANTS = {
  primary: 'bg-forest text-white shadow-[0_10px_24px_-12px_rgba(20,83,45,0.9)] hover:bg-forest-deep',
  secondary: 'bg-leaf text-white shadow-[0_10px_24px_-12px_rgba(22,163,74,0.9)] hover:bg-leaf-strong',
  outline: 'border border-[#d3dcc9] bg-white text-forest hover:border-leaf hover:bg-mint-soft',
  ghost: 'text-forest hover:bg-mint',
  light: 'bg-white text-forest hover:bg-mint',
  harvest: 'bg-harvest text-[#3d2f00] hover:bg-[#d9a507]',
}

const SIZES = {
  sm: 'min-h-10 px-4 text-sm',
  md: 'min-h-12 px-5 text-[0.95rem]',
  lg: 'min-h-14 px-7 text-base',
}

export function buttonClass(variant = 'primary', size = 'md', className = '') {
  return [BASE, VARIANTS[variant] || VARIANTS.primary, SIZES[size] || SIZES.md, className]
    .filter(Boolean)
    .join(' ')
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }) {
  return (
    <button className={buttonClass(variant, size, className)} {...props}>
      {children}
    </button>
  )
}

export function ButtonLink({ to, variant = 'primary', size = 'md', className = '', children, ...props }) {
  return (
    <Link to={to} className={buttonClass(variant, size, className)} {...props}>
      {children}
    </Link>
  )
}
