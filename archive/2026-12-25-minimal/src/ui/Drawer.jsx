import { useEffect, useLayoutEffect, useRef } from 'react'
import { animate, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { ease } from '../motion/presets.ts'

/**
 * Side drawer on a native <dialog>: focus trap, inert page and focus return come from the
 * browser. `onClose` runs after the drawer has left, so its content stays put until then.
 */
export default function Drawer({ open, onClose, labelledBy, actions, children }) {
  const reduced = useReducedMotion()
  const dialogRef = useRef(null)
  const panelRef = useRef(null)
  const scrimRef = useRef(null)
  const closing = useRef(false)

  // animate() is imperative, so MotionConfig does not reach it: handle reduced motion here.
  const slide = (visible) => {
    animate(scrimRef.current, { opacity: visible ? [0, 1] : 0 }, { duration: 0.3 })
    return reduced
      ? animate(panelRef.current, { opacity: visible ? [0, 1] : 0 }, { duration: 0.15 })
      : animate(panelRef.current, { x: visible ? ['100%', '0%'] : '100%' }, { duration: visible ? 0.5 : 0.3, ease })
  }

  useLayoutEffect(() => {
    if (!open) return
    closing.current = false
    dialogRef.current.showModal()
    panelRef.current.focus({ preventScroll: true })
    slide(true)
    // Runs once per open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    dialog.addEventListener('close', onClose)
    return () => dialog.removeEventListener('close', onClose)
  }, [onClose])

  const close = async () => {
    if (closing.current) return
    closing.current = true
    await slide(false)
    dialogRef.current?.close()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      className="drawer"
    >
      {open && (
        <>
          <div ref={scrimRef} onClick={close} className="absolute inset-0 bg-black/60" />
          <div
            ref={panelRef}
            tabIndex={-1}
            className="absolute inset-y-0 right-0 flex w-full max-w-2xl flex-col border-line bg-panel outline-none sm:border-l"
          >
            <div className="flex items-center justify-between border-b border-line px-3 py-2 sm:px-6">
              <div className="flex">{actions}</div>
              <button type="button" aria-label="Close" onClick={close} className="link size-11 justify-center">
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-8">{children}</div>
          </div>
        </>
      )}
    </dialog>
  )
}
