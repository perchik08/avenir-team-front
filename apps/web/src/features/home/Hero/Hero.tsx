'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { legacyAsset } from '@/features/shared/assets'
import { HOME_HERO } from '@/features/home/content'

const TYPEWRITER_TAGLINE = HOME_HERO.tagline
const SUBTITLE_ROTATION_MS = 2600
const GROUP_COORDS = {
  tr: { top: 0, right: 0, width: 436, height: 355.308 },
  br: { bottom: 0, right: 0, width: 436, height: 355.308 },
  bl: { bottom: 0, left: 0, width: 436, height: 355.308 },
  tl: { top: 0, left: 0, width: 436, height: 355.308 },
}

type GroupCoords = Partial<Record<'top' | 'right' | 'bottom' | 'left', number>> & { width: number; height: number }

function groupStyle(coords: GroupCoords) {
  return coords
}

export function Hero() {
  const [visibleLength, setVisibleLength] = useState(0)
  const [activeSubtitleIndex, setActiveSubtitleIndex] = useState(0)
  const activeSubtitle = HOME_HERO.subtitles[activeSubtitleIndex]

  useEffect(() => {
    if (visibleLength >= TYPEWRITER_TAGLINE.length) return
    const timeout = window.setTimeout(() => setVisibleLength((prev) => prev + 1), 90)
    return () => window.clearTimeout(timeout)
  }, [visibleLength])

  useEffect(() => {
    if (HOME_HERO.subtitles.length < 2) return

    const interval = window.setInterval(() => {
      setActiveSubtitleIndex((prev) => (prev + 1) % HOME_HERO.subtitles.length)
    }, SUBTITLE_ROTATION_MS)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section className="hero">
      <div className="hero__inner">
        {Object.entries(GROUP_COORDS).map(([key, coords]) => (
          <div key={key} className={`hero__group hero__group--${key}`} style={groupStyle(coords)} aria-hidden="true">
            <img src={legacyAsset(`Group 208732701${key === 'tr' ? '0' : key === 'br' ? '1' : key === 'bl' ? '2' : '3'}.png`)} alt="" className="hero__group-img" />
          </div>
        ))}
        <div className="hero__colorized hero__colorized--right" style={{ right: -380, top: '50%', width: 710, height: 1696, transform: 'translateY(-50%) rotate(0deg)' }} aria-hidden="true">
          <img src={legacyAsset('krug krutoi.png')} alt="" className="hero__colorized-img" />
        </div>
        <div className="hero__colorized hero__colorized--left" style={{ left: -380, top: '50%', width: 710, height: 1696, transform: 'translateY(-50%) rotate(0deg)' }} aria-hidden="true">
          <img src={legacyAsset('krug krutoi.png')} alt="" className="hero__colorized-img" />
        </div>
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__frame hero__frame-5595">
            <div className="hero__frame hero__frame-5594">
              <p className="hero__tagline">
                {TYPEWRITER_TAGLINE.slice(0, visibleLength)}
                {visibleLength < TYPEWRITER_TAGLINE.length && <span className="hero__tagline-cursor">|</span>}
              </p>
              <h1 className="hero__title">{HOME_HERO.title}</h1>
              <div className="hero__subtitle-wrap" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeSubtitle}
                    className="hero__subtitle"
                    initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -12, filter: 'blur(8px)' }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {activeSubtitle}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
            <div className="hero__frame hero__frame-5590">
              <a href="#request" className="hero__btn hero__frame-5575 hero__btn--primary">{HOME_HERO.primaryCta}</a>
              <a href="#works" className="hero__btn hero__frame-5575 hero__btn--secondary">{HOME_HERO.secondaryCta}</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
