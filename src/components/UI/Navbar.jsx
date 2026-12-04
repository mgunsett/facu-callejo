import { useState, useEffect, useRef, useCallback } from 'react'
import { Box, Flex, Text, Image, chakra } from '@chakra-ui/react'
import { playerData } from '../../data/playerData'

// ─── Navbar "Botón flotante" (comparador: Navbar C7) ──────────────────
// Sin barra: arriba a la izquierda el logo (iniciales · dorsal + apellido,
// con mix-blend difference para leerse sobre cualquier fondo) y arriba a la
// derecha un botón MENÚ flotante. Al tocarlo, una burbuja crece desde el
// botón hasta tapar la pantalla y aparecen la foto (cambia según el link),
// las secciones numeradas y los contactos. La sección activa se marca sola.
// Mobile: el botón queda arriba a la derecha, a la altura del logo.

const EASE = 'cubic-bezier(0.23,1,0.32,1)'

const LINKS = [
  { label: 'Inicio',       href: '#hero' },
  { label: 'Videos',       href: '#videos' },
  { label: 'Estadísticas', href: '#estadisticas' },
  { label: 'Galería',      href: '#galeria' },
  { label: 'Prensa',       href: '#prensa' },
  { label: 'Contacto',     href: '#contact' },
]

// Una foto por link para el panel del menú (retrato primero, después la galería)
const PICS = [playerData.menuPortrait, ...playerData.gallery.map((g) => g.src)].filter(Boolean)

function scrollTo(href) {
  const target = document.querySelector(href)
  if (!target) return
  if (window.__lenis) window.__lenis.scrollTo(target, { offset: href === '#hero' ? 0 : -20 })
  else target.scrollIntoView({ behavior: 'smooth' })
}

const instagram = playerData.socialMedia.find((s) => /instagram/i.test(s.label))

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#hero')
  const [pic, setPic] = useState(0)
  const [k, setK] = useState(30)
  const circleRef = useRef(null)
  const buttonRef = useRef(null)

  // Escala de la burbuja: lo justo para cubrir la esquina más lejana
  const fit = useCallback(() => {
    const c = circleRef.current
    if (!c) return
    const h = c.offsetWidth / 2
    const cx = c.offsetLeft + h
    const cy = c.offsetTop + h
    const w = window.innerWidth
    const H = window.innerHeight
    const d = Math.max(Math.hypot(cx, cy), Math.hypot(w - cx, cy), Math.hypot(cx, H - cy), Math.hypot(w - cx, H - cy))
    setK(d / h + 0.2)
  }, [])

  useEffect(() => {
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [fit])

  // Bloquea el scroll con el menú abierto y cierra con Escape
  useEffect(() => {
    if (open) window.__lenis?.stop()
    else window.__lenis?.start()
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); buttonRef.current?.focus() } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Sección activa (scroll spy)
  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          const href = `#${e.target.id}`
          setActive(href)
          setPic(Math.max(0, LINKS.findIndex((l) => l.href === href)))
        }
      }),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    // Espera a que se libere el scroll antes de moverse
    setTimeout(() => scrollTo(href), 60)
  }

  const canHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

  return (
    <>
      {/* Logo */}
      <chakra.a
        href="#hero"
        onClick={(e) => go(e, '#hero')}
        aria-label={`Inicio · ${playerData.name} ${playerData.fullName}`}
        position="fixed"
        zIndex={96}
        top={{ base: '16px', lg: '22px' }}
        left={{ base: '18px', lg: '40px' }}
        color="white"
        mixBlendMode="difference"
        textDecoration="none"
        fontFamily="heading"
        fontSize={{ base: '24px', lg: '28px' }}
        letterSpacing="0.06em"
        lineHeight={1}
      >
        {playerData.initials}·{playerData.number}
        <Text as="small" display="block" mt="3px" fontFamily="mono" fontSize="10px" fontWeight="600" letterSpacing="0.3em" textTransform="uppercase" opacity={0.8}>
          {playerData.fullName}
        </Text>
      </chakra.a>

      {/* Botón flotante */}
      <chakra.button
        ref={buttonRef}
        type="button"
        onClick={() => { fit(); setOpen((v) => !v) }}
        aria-expanded={open}
        aria-controls="menu-burbuja"
        position="fixed"
        zIndex={96}
        top={{ base: '12px', lg: '20px' }}
        right={{ base: '16px', lg: '32px' }}
        display="flex"
        alignItems="center"
        gap="12px"
        h={{ base: '48px', lg: '56px' }}
        pl={{ base: '16px', lg: '20px' }}
        pr={{ base: '6px', lg: '8px' }}
        borderRadius="full"
        bg={open ? 'brand.bone' : 'brand.amber'}
        color="brand.ink"
        boxShadow="0 10px 30px rgba(0,0,0,0.35)"
        fontFamily="mono"
        fontSize="12px"
        fontWeight="700"
        letterSpacing="0.24em"
        textTransform="uppercase"
        transition={`background .4s ${EASE}, transform .16s ease-out`}
        _active={{ transform: 'scale(0.97)' }}
        _focusVisible={{ outline: '2px solid', outlineColor: 'brand.bone', outlineOffset: '3px' }}
      >
        {open ? 'Cerrar' : 'Menú'}
        <Box
          as="span"
          aria-hidden="true"
          position="relative"
          display="grid"
          placeItems="center"
          boxSize={{ base: '36px', lg: '40px' }}
          borderRadius="full"
          bg="brand.ink"
          color={open ? 'brand.bone' : 'brand.amber'}
          transform={open ? 'rotate(180deg)' : 'none'}
          transition={`transform .5s ${EASE}`}
        >
          {[0, 1].map((i) => (
            <Box
              key={i}
              as="i"
              position="absolute"
              left="11px"
              right="11px"
              h="2px"
              bg="currentColor"
              transition={`transform .5s ${EASE}`}
              transform={open ? `rotate(${i ? -45 : 45}deg)` : `translateY(${i ? 4 : -4}px)`}
            />
          ))}
        </Box>
      </chakra.button>

      {/* Burbuja que crece desde el botón */}
      <Box
        ref={circleRef}
        aria-hidden="true"
        position="fixed"
        zIndex={90}
        top={{ base: '12px', lg: '26px' }}
        right={{ base: '16px', lg: '40px' }}
        boxSize={{ base: '48px', lg: '100px' }}
        borderRadius="full"
        bg="#111111"
        pointerEvents="none"
        transform={open ? `scale(${k})` : 'scale(0)'}
        transition={`transform .8s ${EASE}`}
      />

      {/* Menú */}
      <Box
        id="menu-burbuja"
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        position="fixed"
        inset={0}
        zIndex={92}
        display="grid"
        gridTemplateColumns={{ base: '1fr', lg: '1fr 1.1fr' }}
        gridTemplateRows={{ base: 'auto 1fr', lg: 'auto' }}
        alignItems={{ base: 'start', lg: 'center' }}
        gap={{ base: 0, lg: '40px' }}
        pt={{ base: '76px', lg: '110px' }}
        pb={{ base: '32px', lg: '56px' }}
        px={{ base: '22px', lg: '72px' }}
        color="brand.bone"
        overflowY="auto"
        visibility={open ? 'visible' : 'hidden'}
        opacity={open ? 1 : 0}
        transition={open ? 'opacity .3s .25s' : 'opacity .3s, visibility 0s .4s'}
      >
        {/* Foto */}
        <Box
          position="relative"
          h={{ base: '26vh', lg: 'min(64vh, 600px)' }}
          minH={{ base: '170px', lg: 0 }}
          mb={{ base: '22px', lg: 0 }}
          borderRadius={{ base: '18px', lg: '24px' }}
          overflow="hidden"
          opacity={open ? 1 : 0}
          transform={open ? 'none' : 'translateY(30px) scale(.96)'}
          transition={`transform .9s ${EASE} .3s, opacity .6s .3s`}
          _after={{ content: '""', position: 'absolute', inset: 0, bg: 'linear-gradient(0deg, rgba(10,10,10,.8), transparent 50%)' }}
        >
          {PICS.slice(0, LINKS.length).map((src, i) => (
            <Image key={src} src={src} alt="" loading="lazy" position="absolute" inset={0} w="100%" h="100%"
              objectFit="cover" objectPosition="50% 25%" opacity={i === pic ? 1 : 0} transition={`opacity .5s ${EASE}`} />
          ))}
          <Text aria-hidden="true" position="absolute" zIndex={2} left="22px" bottom="4px" fontFamily="heading"
            fontSize={{ base: '110px', lg: '180px' }} lineHeight={0.8} color="transparent"
            sx={{ WebkitTextStroke: '2px rgba(246,243,236,0.8)' }}>
            {playerData.number}
          </Text>
          <Flex position="absolute" zIndex={2} right="22px" bottom="22px" align="center" gap="10px" fontFamily="mono"
            fontSize="12px" fontWeight="700" letterSpacing="0.2em" textTransform="uppercase">
            <Image src={playerData.logoCurrentClub} alt="" boxSize="34px" objectFit="contain" />
            {playerData.currentClub}
          </Flex>
        </Box>

        <Box as="nav" aria-label="Principal">
          <Box role="list" sx={canHover ? { '&:hover a span': { opacity: 0.35 }, '& a:hover span': { opacity: 1 } } : undefined}>
            {LINKS.map((l, i) => {
              const cur = active === l.href
              return (
                <chakra.a
                  key={l.href}
                  role="listitem"
                  href={l.href}
                  onClick={(e) => go(e, l.href)}
                  onMouseEnter={canHover ? () => setPic(i) : undefined}
                  onFocus={() => setPic(i)}
                  aria-current={cur ? 'true' : undefined}
                  display="flex"
                  alignItems="baseline"
                  gap={{ base: '12px', lg: '18px' }}
                  overflow="hidden"
                  textDecoration="none"
                  fontFamily="heading"
                  textTransform="uppercase"
                  lineHeight={1.02}
                  fontSize={{ base: '13vw', lg: 'clamp(52px, 6vw, 96px)' }}
                  _focusVisible={{ outline: '2px solid', outlineColor: 'brand.amber', outlineOffset: '2px' }}
                >
                  <Text as="small" flexShrink={0} w="30px" fontFamily="mono" fontSize="12px" fontWeight="600" letterSpacing="0.2em" color="brand.amber">
                    0{i + 1}
                  </Text>
                  <Text
                    as="span"
                    display="inline-block"
                    color={cur ? 'brand.amber' : 'brand.bone'}
                    transform={open ? 'none' : 'translateY(110%)'}
                    transition={`transform .8s ${EASE} ${0.3 + i * 0.05}s, opacity .3s`}
                  >
                    {l.label}
                  </Text>
                </chakra.a>
              )
            })}
          </Box>

          <Flex wrap="wrap" gap={{ base: '12px 22px', lg: '28px' }} mt={{ base: '22px', lg: '34px' }} fontSize="13px"
            letterSpacing="0.08em" color="whiteAlpha.700" opacity={open ? 1 : 0} transition="opacity .5s .5s">
            {playerData.contact.map((c) => (
              <Box key={c.label}>
                <Text as="small" display="block" mb="4px" fontFamily="mono" fontSize="10px" letterSpacing="0.24em" textTransform="uppercase">{c.title}</Text>
                <chakra.a href={c.url} target="_blank" rel="noopener noreferrer" color="brand.bone" fontWeight="700" textDecoration="none">{c.label}</chakra.a>
              </Box>
            ))}
            {instagram && (
              <Box>
                <Text as="small" display="block" mb="4px" fontFamily="mono" fontSize="10px" letterSpacing="0.24em" textTransform="uppercase">Instagram</Text>
                <chakra.a href={instagram.url} target="_blank" rel="noopener noreferrer" color="brand.bone" fontWeight="700" textDecoration="none">{instagram.handle}</chakra.a>
              </Box>
            )}
          </Flex>
        </Box>
      </Box>
    </>
  )
}
