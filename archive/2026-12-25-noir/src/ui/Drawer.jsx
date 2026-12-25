import { useEffect, useLayoutEffect, useRef } from 'react'
import { animate, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { ease } from '../motion/presets.ts'

/**
 * Floating side drawer on a native <dialog>: focus trap, inert page and focus return come
 * from the browser. `onClose` runs after the drawer has left, so its content stays until then.
 */
export default function Drawer({ open, onClose, labelledBy, glow = 'transparent', actions, children }) {
  const reduced = useReducedMotion()
  const dialogRef = useRef(null)
  const panelRef = useRef(null)
  const scrimRef = useRef(null)
  const closing = useRef(false)

  // animate() is imperative, so MotionConfig does not reach it: handle reduced motion here.
  const slide = (visible) => {
    animate(scrimRef.current, { opacity: visible ? [0, 1] : 0 }, { duration: 0.35 })
    if (reduced) return animate(panelRef.current, { opacity: visible ? [0, 1] : 0 }, { duration: 0.15 })
    return visible
      ? animate(panelRef.current, { x: ['105%', '0%'], rotate: [3, 0] }, { duration: 0.8, ease })
      : animate(panelRef.current, { x: '105%', rotate: 2 }, { duration: 0.35, ease: [0.5, 0, 0.75, 0] })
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
          <div ref={scrimRef} onClick={close} className="absolute inset-0 bg-ground/75" />
          <div
            ref={panelRef}
            tabIndex={-1}
            style={{ '--glow': glow, '--lx': '50%', '--ly': '0%' }}
            className="lit absolute! inset-y-2 right-2 flex w-[calc(100%-1rem)] max-w-3xl origin-bottom-right flex-col outline-none sm:inset-y-3 sm:right-3"
          >
            <div className="flex items-center justify-between px-3 py-2 sm:px-6 sm:py-3">
              <div className="flex">{actions}</div>
              <button type="button" aria-label="Close" onClick={close} className="link size-11 justify-center">
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-2 pb-8 sm:px-8">{children}</div>
          </div>
        </>
      )}
    </dialog>
  )
}
