import { useLayoutEffect, useRef } from 'react'

// Textarea que cresce com o conteúdo. Na impressão vira texto corrido.
export default function CampoTexto({ value, onChange, placeholder, id, minHeight = 90 }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.max(el.scrollHeight + 2, minHeight)}px`
  }, [value, minHeight])

  return (
    <>
      <textarea
        id={id}
        ref={ref}
        className="input no-print"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        style={{ minHeight }}
      />
      <div className="print-only print-text">{value}</div>
    </>
  )
}
