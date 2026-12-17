'use client'

import { useRef, useSyncExternalStore, type ReactNode, type CSSProperties } from 'react'
import { Maximize, Minimize } from 'lucide-react'

// Fullscreen state is owned by the browser, so read it through
// useSyncExternalStore rather than mirroring it into state inside an effect.
function subscribeFullscreen(onChange: () => void) {
  document.addEventListener('fullscreenchange', onChange)
  return () => document.removeEventListener('fullscreenchange', onChange)
}
const getIsFull = () => Boolean(document.fullscreenElement)
const getServerFalse = () => false
const noopSubscribe = () => () => {}
const getCanFull = () => typeof document !== 'undefined' && document.fullscreenEnabled

const OUTER: CSSProperties = {
  width: '100%',
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem',
}

const FS_BTN: CSSProperties = {
  position: 'absolute',
  top: '0.75rem',
  right: '0.75rem',
  zIndex: 2,
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.375rem',
  padding: '0.4rem 0.75rem',
  borderRadius: '0.5rem',
  border: '1px solid var(--border-color)',
  backgroundColor: 'var(--bg-card)',
  color: 'var(--text-secondary)',
  fontSize: '0.8125rem',
  fontWeight: 600,
  cursor: 'pointer',
}

// Shared wide wrapper so the tool is the first big thing on the page.
// Pass `fullscreen` to add a Fullscreen toggle that targets the stage element
// (FPS Meter, UFO Test, Frame Comparison). In fullscreen the stage keeps the
// site's dark background.
export default function ToolStage({
  children,
  fullscreen = false,
}: {
  children: ReactNode
  fullscreen?: boolean
}) {
  const stageRef = useRef<HTMLDivElement>(null)
  const isFull = useSyncExternalStore(subscribeFullscreen, getIsFull, getServerFalse)
  const canFull = useSyncExternalStore(noopSubscribe, getCanFull, getServerFalse)

  const toggle = () => {
    const el = stageRef.current
    if (!el) return
    if (document.fullscreenElement) {
      document.exitFullscreen?.()
    } else {
      el.requestFullscreen?.()
    }
  }

  return (
    <div style={OUTER}>
      <div
        ref={stageRef}
        style={{
          position: 'relative',
          backgroundColor: 'var(--bg-primary)',
          display: isFull ? 'flex' : 'block',
          flexDirection: 'column',
          justifyContent: 'center',
          height: isFull ? '100%' : 'auto',
        }}
      >
        {fullscreen && canFull && (
          <button
            type="button"
            onClick={toggle}
            aria-label={isFull ? 'Exit fullscreen' : 'Fullscreen'}
            style={FS_BTN}
          >
            {isFull ? <Minimize size={16} /> : <Maximize size={16} />}
            {isFull ? 'Exit fullscreen' : 'Fullscreen'}
          </button>
        )}
        {children}
      </div>
    </div>
  )
}
