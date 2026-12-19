import { motion } from 'motion/react'
import { IconTile } from './IconTile.jsx'

const GLASS_PILL_SPRINGS = {
  hover: { type: 'spring', stiffness: 480, damping: 36, mass: 0.55 },
  active: { type: 'spring', stiffness: 340, damping: 28, mass: 0.85 },
  icon: { type: 'spring', stiffness: 420, damping: 26 },
  glint: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
}

export function GlassPillContent({
  label,
  icon,
  tone = 'ink',
  isActive = false,
  isHovered = false,
  activeLayoutId,
  hoverLayoutId,
  glintKey,
  showHover = true,
  animateIcon = true,
}) {
  return (
    <>
      {showHover && isHovered ? (
        <motion.span
          layoutId={hoverLayoutId}
          aria-hidden="true"
          transition={GLASS_PILL_SPRINGS.hover}
          className="glass-pill-hover absolute inset-0 rounded-full"
        />
      ) : null}

      {isActive ? (
        <motion.span
          layoutId={activeLayoutId}
          aria-hidden="true"
          transition={GLASS_PILL_SPRINGS.active}
          className="glass-pill-active-lens absolute inset-0 rounded-full"
        >
          <motion.span
            key={glintKey}
            initial={{ x: '-110%', opacity: 0 }}
            animate={{ x: '110%', opacity: [0, 0.75, 0] }}
            transition={GLASS_PILL_SPRINGS.glint}
            className="glass-pill-glint"
          />
        </motion.span>
      ) : null}

      {icon ? (
        animateIcon ? (
          <motion.span
            className="relative z-10 inline-flex shrink-0"
            animate={{
              scale: isActive ? 1.04 : isHovered ? 0.96 : 0.88,
              opacity: isActive ? 1 : isHovered ? 0.92 : 0.72,
            }}
            transition={GLASS_PILL_SPRINGS.icon}
          >
            <IconTile tone={tone} size="xs">
              {icon}
            </IconTile>
          </motion.span>
        ) : (
          <span className="relative z-10 inline-flex shrink-0">
            <IconTile tone={tone} size="xs">
              {icon}
            </IconTile>
          </span>
        )
      ) : null}

      <span className="relative z-10">{label}</span>
    </>
  )
}
