import { useEffect, useRef, type ReactNode } from 'react'

export function Dialog({
  open,
  onOpenChange,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const el = dialogRef.current
    if (!el) return
    if (open && !el.open) {
      el.showModal()
    } else if (!open && el.open) {
      el.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      onClose={() => onOpenChange(false)}
      onClick={(e) => {
        if (e.target === dialogRef.current) onOpenChange(false)
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-white/15 bg-[#141416] p-6 text-white shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-xs sm:p-8"
    >
      {children}
    </dialog>
  )
}
