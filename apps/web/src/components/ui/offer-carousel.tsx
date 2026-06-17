'use client'

/* eslint-disable @next/next/no-img-element */
import * as React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, Tag } from 'lucide-react'
import { cn } from '@/lib/utils'
import styles from './offer-carousel.module.css'

export interface Offer {
  id: string | number
  imageSrc: string
  imageAlt: string
  tag: string
  title: string
  description: string
  brandLogoSrc?: string
  brandName: string
  promoCode?: string
  href: string
}

interface OfferCardProps {
  offer: Offer
}

const OfferCard = React.forwardRef<HTMLAnchorElement, OfferCardProps>(({ offer }, ref) => (
  <motion.a
    ref={ref}
    href={offer.href}
    className={styles.card}
    whileHover={{ y: -8 }}
    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    style={{ perspective: '1000px' }}
  >
    <img src={offer.imageSrc} alt={offer.imageAlt} className={styles.image} />

    <div className={styles.content}>
      <div>
        <div className={styles.tag}>
          <Tag className={styles.tagIcon} aria-hidden />
          <span>{offer.tag}</span>
        </div>
        <h3 className={styles.title}>{offer.title}</h3>
        <p className={styles.description}>{offer.description}</p>
      </div>

      <div className={styles.footer}>
        <div className={styles.brand}>
          <span className={styles.brandLogo} aria-hidden={!offer.brandLogoSrc}>
            {offer.brandLogoSrc ? (
              <img src={offer.brandLogoSrc} alt={`${offer.brandName} logo`} className={styles.brandLogoImage} />
            ) : (
              offer.brandName.slice(0, 1)
            )}
          </span>
          <div>
            <p className={styles.brandName}>{offer.brandName}</p>
            {offer.promoCode && <p className={styles.promoCode}>{offer.promoCode}</p>}
          </div>
        </div>
        <div className={styles.arrow}>
          <ArrowRight className={styles.arrowIcon} aria-hidden />
        </div>
      </div>
    </div>
  </motion.a>
))
OfferCard.displayName = 'OfferCard'

export interface OfferCarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  offers: Offer[]
}

const OfferCarousel = React.forwardRef<HTMLDivElement, OfferCarouselProps>(
  ({ offers, className, ...props }, ref) => {
    const scrollContainerRef = React.useRef<HTMLDivElement>(null)

    const scroll = (direction: 'left' | 'right') => {
      if (!scrollContainerRef.current) {
        return
      }

      const { current } = scrollContainerRef
      const scrollAmount = current.clientWidth * 0.8

      current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }

    return (
      <div ref={ref} className={cn(styles.carousel, className)} {...props}>
        <button
          type="button"
          onClick={() => scroll('left')}
          className={cn(styles.scrollButton, styles.scrollButtonLeft)}
          aria-label="Прокрутить влево"
        >
          <ChevronLeft className={styles.scrollIcon} aria-hidden />
        </button>

        <div ref={scrollContainerRef} className={styles.viewport}>
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll('right')}
          className={cn(styles.scrollButton, styles.scrollButtonRight)}
          aria-label="Прокрутить вправо"
        >
          <ChevronRight className={styles.scrollIcon} aria-hidden />
        </button>
      </div>
    )
  },
)
OfferCarousel.displayName = 'OfferCarousel'

export { OfferCarousel, OfferCard }
