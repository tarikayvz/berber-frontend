import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'
export function Button({ className, type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={cn('rounded-xl bg-ink px-4 py-2.5 font-semibold text-white transition hover:opacity-85 disabled:opacity-50 dark:bg-brand dark:text-ink', className)} {...props} />
}
