import type { AnchorHTMLAttributes } from 'react'

import { navigate } from '../lib/router'

// Enlace interno: navega sin recargar la página
export default function Link({ href, onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <a
      href={href}
      onClick={event => {
        onClick?.(event)
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
        event.preventDefault()
        navigate(href)
        if (!href.includes('#')) window.scrollTo(0, 0)
      }}
      {...props}
    />
  )
}
