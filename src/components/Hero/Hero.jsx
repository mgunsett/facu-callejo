import { useRef, useEffect } from 'react'
import { Box, Flex, Text, Image } from '@chakra-ui/react'
import { gsap } from 'gsap'
import { playerData } from '../../data/playerData'
import useMatches from '../../hooks/useMatches'
import useSeasonStats from '../../hooks/useSeasonStats'


const EASE = 'cubic-bezier(0.23,1,0.32,1)'
const MATCH_H = '84px' // alto de la tarjeta de partidos en mobile

const isNum = (v) => typeof v === 'number' && Number.isFinite(v)
const norm = (s = '') => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const fixed = (label) => playerData.seasonStats.find((s) => norm(s.label) === norm(label))?.value

// Goles (dato principal) y tres secundarios: de API-Football si está
// sincronizado, y si no de playerData.seasonStats (por rótulo).
function heroStats(season) {
  const pick = (v, label) => (v ?? fixed(label))
  const goals = pick(season?.goles, 'Goles')
  const rest = [
    { label: 'Partidos', value: pick(season?.partidos, 'Partidos') },
    { label: 'Asistencias', value: pick(season?.asistencias, 'Asistencias') },
    { label: 'Valoración', value: isNum(season?.rating) ? season.rating.toFixed(1) : fixed('Valoración') },
  ].filter((s) => s.value !== undefined && s.value !== null)
  return { goals, rest, year: season?.temporada ?? new Date().getFullYear() }
}

const code = (name = '') => name.replace(/[^A-Za-zÀ-ÿ ]/g, '').trim().slice(0, 3).toUpperCase()

// Escudo del equipo: el cargado desde el admin; si no hay, el de la trayectoria
// (por nombre); y si tampoco, la abreviatura.
const clean = (s = '') => norm(s).replace(/[^a-z0-9 ]/g, '').trim()
const clubLogo = (name = '') => {
  const n = clean(name)
  if (!n) return null
  const club = playerData.clubs.find((c) => {
    const cn = clean(c.name)
    return cn === n || cn.startsWith(n) || n.startsWith(cn)
  })
  return club?.logo || null
}

function TeamMark({ team }) {
  const src = team?.shield || clubLogo(team?.name)
  if (!src) return <Box as="span">{code(team?.name)}</Box>
  return (
    <Image src={src} alt={team.name} title={team.name} boxSize={{ base: '24px', lg: '30px' }} objectFit="contain" flex="none" />
  )
}

function MatchTitle({ home, away, score }) {
  return (
    <Flex as="span" align="center" gap={{ base: '8px', lg: '10px' }}>
      <TeamMark team={home} />
      <Box as="span" color={score ? 'brand.bone' : 'brand.gray'} fontSize={score ? undefined : { base: '14px', lg: '16px' }}>
        {score || 'vs'}
      </Box>
      <TeamMark team={away} />
    </Flex>
  )
}

function scrollTo(href) {
  const target = document.querySelector(href)
  if (!target) return
  if (window.__lenis) window.__lenis.scrollTo(target, { offset: -20 })
  else target.scrollIntoView({ behavior: 'smooth' })
}

function MatchCell({ label, accent, title, meta }) {
  return (
    <Box px={{ base: 3, lg: '18px' }} py={{ base: '10px', lg: '14px' }} minW={0}>
      <Text fontFamily="mono" fontSize="10px" fontWeight="700" letterSpacing="0.24em" textTransform="uppercase"
        color={accent ? 'brand.amber' : 'brand.gray'} mb="4px">
        {label}
      </Text>
      <Box fontFamily="heading" fontSize={{ base: '20px', lg: '24px' }} lineHeight={1} color="brand.bone"
        letterSpacing="0.06em" sx={{ fontVariantNumeric: 'tabular-nums' }} h={{ base: '24px', lg: '30px' }} display="flex" alignItems="center">
        {title}
      </Box>
      <Text mt="4px" fontFamily="mono" fontSize="11px" color="brand.gray" letterSpacing="0.1em" textTransform="uppercase" noOfLines={1}>
        {meta}
      </Text>
    </Box>
  )
}

function MatchCard({ last, next }) {
  const played = last && last.homeScore !== null && last.awayScore !== null
  return (
    <Box
      className="hs-match"
      role="group"
      aria-label="Partidos"
      position="absolute"
      zIndex={6}
      left={{ base: '20px', lg: 'auto' }}
      right={{ base: '20px', lg: '40px' }}
      bottom={{ base: '20px', lg: '40px' }}
      h={{ base: MATCH_H, lg: 'auto' }}
      display="grid"
      gridTemplateColumns="1fr 1fr"
      bg="rgba(10,10,10,0.92)"
      border="1px solid"
      borderColor="brand.amberLight"
      borderRadius="6px"
      overflow="hidden"
      boxShadow="0 20px 50px rgba(0,0,0,0.5)"
      backdropFilter="blur(6px)"
    >
      {last && (
        <MatchCell
          label="Último"
          title={<MatchTitle home={last.home} away={last.away} score={played ? `${last.homeScore}–${last.awayScore}` : null} />}
          meta={last.date}
        />
      )}
      {next && (
        <Box borderLeft="1px solid" borderColor="brand.amberLight" minW={0}>
          <MatchCell
            label="Próximo"
            accent
            title={<MatchTitle home={next.home} away={next.away} />}
            meta={[next.date, next.stadium].filter(Boolean).join(' · ')}
          />
        </Box>
      )}
    </Box>
  )
}

// Bloque principal: los goles en grande sobre el amarillo de la camiseta
function GoalsBlock({ goals, year }) {
  const numRef = useRef(null)

  // Cuenta de 0 al valor real (si es entero y no hay reduced motion)
  useEffect(() => {
    const el = numRef.current
    const to = Number(goals)
    if (!el || !Number.isInteger(to) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const counter = { v: 0 }
    const tween = gsap.to(counter, {
      v: to, duration: 1.3, delay: 0.7, ease: 'power3.out',
      onStart: () => { el.textContent = '0' },
      onUpdate: () => { el.textContent = Math.round(counter.v) },
    })
    return () => { tween.kill(); el.textContent = goals }
  }, [goals])

  return (
    <Flex
      className="hs-rv"
      position="relative"
      overflow="hidden"
      align="center"
      gap={{ base: '12px', lg: '16px' }}
      py={{ base: '10px', lg: '14px' }}
      pl={{ base: '14px', lg: '20px' }}
      pr={{ base: '16px', lg: '26px' }}
      borderRadius="8px"
      bg="brand.amber"
      color="brand.ink"
      
      sx={{
        '@media (prefers-reduced-motion: no-preference)': {
          '&::after': {
            content: '""', position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'linear-gradient(105deg,transparent 35%,rgba(255,255,255,.35) 50%,transparent 65%)',
            transform: 'translateX(-100%)',
            animation: 'hsShine 1.4s cubic-bezier(0.23,1,0.32,1) 1.6s forwards',
          },
        },
        '@keyframes hsShine': { to: { transform: 'translateX(100%)' } },
      }}
    >
      <Text ref={numRef} fontFamily="heading" lineHeight={0.82} letterSpacing="-0.01em"
        fontSize={{ base: '64px', lg: 'clamp(84px, 7.6vw, 128px)' }} sx={{ fontVariantNumeric: 'tabular-nums' }}>
        {goals}
      </Text>
      <Flex direction="column" gap="6px">
        <Text fontFamily="heading" lineHeight={0.9} letterSpacing="0.04em" textTransform="uppercase"
          fontSize={{ base: '24px', lg: 'clamp(28px, 2.4vw, 38px)' }}>
          Goles
        </Text>
        <Text fontFamily="mono" fontWeight="700" textTransform="uppercase" opacity={0.7}
          fontSize={{ base: '11px', lg: '12px' }} letterSpacing={{ base: '0.12em', lg: '0.2em' }}>
          Temporada {year}
        </Text>
      </Flex>
    </Flex>
  )
}

const btn = {
  as: 'a',
  py: '14px',
  px: '24px',
  borderRadius: '4px',
  fontFamily: 'mono',
  fontSize: '13px',
  fontWeight: '700',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  border: '1.5px solid',
  transition: `transform .25s ${EASE}`,
  sx: { '@media (hover: hover) and (pointer: fine)': { '&:hover': { transform: 'translateY(-2px)' } } },
}

export default function Hero() {
  const rootRef = useRef(null)
  const { matches } = useMatches()
  const season = useSeasonStats()
  const { goals, rest, year } = heroStats(season)

  // Una sola entrada coordinada: panel, recorte, textos en cascada y partidos.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from('.hs-panel', { xPercent: 30, opacity: 0, duration: 1.2 })
        .from('.hs-player', { y: 40, opacity: 0, duration: 1.4 }, 0.3)
        .from('.hs-rv', { y: 28, opacity: 0, duration: 1, stagger: 0.1 }, 0.2)
        .from('.hs-match', { y: 24, opacity: 0, duration: 1 }, 0.9)
    }, rootRef)
    return () => ctx.revert()
  }, [])

  const handleLink = (e, href) => { e.preventDefault(); scrollTo(href) }

  return (
    <Box
      as="section"
      id="hero"
      ref={rootRef}
      position="relative"
      overflow="hidden"
      bg="radial-gradient(60% 70% at 18% 55%,#16150f 0%,#0A0A0A 70%)"
      display="grid"
      gridTemplateColumns={{ base: '1fr', lg: '1.05fr 1fr' }}
      gridTemplateRows={{ base: '50% 50%', lg: '1fr' }}
      minH={{ base: '780px', lg: '640px' }}
      sx={{
        '--sv': '1vh',
        '@supports (height: 1svh)': { '--sv': '1svh' },
        height: 'calc(100 * var(--sv))',
      }}
    >
      {/* Columna de texto */}
      <Flex
        position="relative"
        zIndex={5}
        gridRow={{ base: 2, lg: 1 }}
        direction="column"
        justify={{ base: 'flex-start', lg: 'center' }}
        pt={{ base: 2, lg: '96px' }}
        pb={{ base: `calc(${MATCH_H} + 28px)`, lg: '60px' }}
        pl={{ base: 5, lg: '110px' }}
        pr={{ base: 5, lg: 0 }}
        sx={{
          isolation: 'isolate',
          // Mobile: blur + velo oscuro sobre la parte del recorte que queda detrás del texto
          '@media (max-width: 61.99em)': {
            '&::before': {
              content: '""', position: 'absolute', zIndex: -1, left: 0, right: 0, top: '-56px', bottom: 0,
              backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
              background: 'linear-gradient(180deg,rgba(10,10,10,0) 0%,rgba(10,10,10,.55) 22%,rgba(10,10,10,.85) 60%,#0A0A0A 100%)',
              WebkitMaskImage: 'linear-gradient(180deg,transparent 0,#000 64px)',
              maskImage: 'linear-gradient(180deg,transparent 0,#000 64px)',
            },
          },
        }}
      >
        <Flex className="hs-rv" align="center" gap="10px" alignSelf="flex-start" py="7px" pl="7px" pr="14px"
          borderRadius="full" bg="brand.amberLight" color="brand.amber" fontFamily="mono"
          fontSize={{ base: '11px', lg: '12px' }} fontWeight="700" letterSpacing="0.2em" textTransform="uppercase">
          <Flex as="span" boxSize="26px" borderRadius="full" bg="brand.dorado" color="brand.ink" align="center"
            justify="center" fontSize="12px" letterSpacing={0}>
            {playerData.number}
          </Flex>
          {playerData.position}
        </Flex>

        <Box as="h1" mt={{ base: '14px', lg: '22px' }} fontFamily="heading" fontWeight="400" lineHeight={0.86}>
          <Text as="span" className="hs-rv" display="block" color="brand.gray" letterSpacing="0.08em"
            fontSize={{ base: '9vw', lg: 'clamp(36px, 4.2vw, 72px)' }}>
            {playerData.name}
          </Text>
          <Text as="span" className="hs-rv" display="block" color="brand.amber" ml="-0.03em" whiteSpace="nowrap"
            fontSize={{ base: '22vw', lg: 'clamp(96px, 11vw, 200px)' }}>
            {playerData.fullName}
          </Text>
        </Box>

        <Flex className="hs-rv" align="center" gap={{ base: '10px', lg: '18px' }} mt={{ base: '12px', lg: '18px' }}
          fontFamily="mono" fontSize={{ base: '13px', lg: '15px' }} fontWeight="600" letterSpacing="0.1em"
          textTransform="uppercase" color="brand.bone">
          <Flex align="center" gap="8px">
            <Image src={playerData.logoCurrentClub} alt="" boxSize="24px" objectFit="contain" />
            {playerData.currentClub}
          </Flex>
          <Box w="1px" h="18px" bg="whiteAlpha.300" />
          <Flex align="center" gap="8px">
            <Image src={playerData.nationalityFlag} alt="" boxSize="22px" objectFit="contain" />
            {playerData.nationality}
          </Flex>
        </Flex>

        {/* Los goles mandan; el resto, más chico al costado */}
        <Flex mt={{ base: '16px', lg: '30px' }} gap={{ base: '14px', lg: '28px' }} align="stretch">
          {goals !== undefined && goals !== null && <GoalsBlock goals={goals} year={year} />}
          <Flex className="hs-rv" direction="column" justify="space-between" gap={{ base: '4px', lg: '8px' }}>
            {rest.map((s) => (
              <Flex key={s.label} align="baseline" gap="10px">
                <Text fontFamily="heading" lineHeight={1} color="brand.bone" minW="2.1ch"
                  fontSize={{ base: '22px', lg: '26px', xl: '30px' }} sx={{ fontVariantNumeric: 'tabular-nums' }}>
                  {s.value}
                </Text>
                <Text fontFamily="mono" fontSize={{ base: '11px', lg: '12px' }} letterSpacing={{ base: '0.12em', lg: '0.2em' }}
                  textTransform="uppercase" color="brand.gray">
                  {s.label}
                </Text>
              </Flex>
            ))}
          </Flex>
        </Flex>

        <Flex className="hs-rv" display={{ base: 'none', lg: 'flex' }} gap="12px" mt="34px">
          <Box {...btn} href="#videos" onClick={(e) => handleLink(e, '#videos')} bg="brand.dorado" borderColor="brand.dorado" color="brand.ink">
            Ver jugadas
          </Box>
          <Box {...btn} href="#contact" onClick={(e) => handleLink(e, '#contact')} bg="transparent" borderColor="brand.amber" color="brand.amber">
            Contacto
          </Box>
        </Flex>
      </Flex>

      {/* Panel + recorte. En mobile la columna es estática para que el recorte
          se ubique respecto de todo el hero. */}
      <Box position={{ base: 'static', lg: 'relative' }} gridRow={1} gridColumn={{ base: 1, lg: 2 }}>
        <Box
          className="hs-panel"
          position="absolute"
          top={0}
          left={{ base: 0, lg: '-8%' }}
          right={0}
          bottom={{ base: '50%', lg: 0 }}
          bg="brand.amber"
          overflow="hidden"
          sx={{ clipPath: { base: 'polygon(0 0,100% 0,100% 84%,0 100%)', lg: 'polygon(22% 0,100% 0,100% 100%,0 100%)' } }}
          _after={{ content: '""', display: { base: 'none', lg: 'block' }, position: 'absolute', left: 0, right: 0, bottom: 0, h: '10px', bg: 'brand.dorado' }}
        >
          <Text aria-hidden="true" position="absolute" right={{ base: '-4%', lg: '-2%' }} top="-6%" fontFamily="heading"
            lineHeight={1} color="transparent" fontSize={{ base: '52vh', lg: '104vh' }}
            sx={{ WebkitTextStroke: '2px rgba(255, 255, 255, 0.4)' }}>
            {playerData.number}
          </Text>
        </Box>
        <Image
          className="hs-player"
          src={playerData.heroCutout}
          alt={playerData.heroCutoutAlt}
          fetchpriority="high"
          draggable={false}
          position="absolute"
          zIndex={3}
          left={{ base: '50%', lg: '40%' }}
          transform="translateX(-50%)"
          top={{ base: '96px', lg: 'auto' }}
          bottom={{ base: 'auto', lg: 0 }}
          h={{ base: 'calc(64% - 30px)', lg: '98%' }}
          w="auto"
          maxW="none"
          objectFit="contain"
          filter="drop-shadow(-20px 24px 40px rgba(0,0,0,0.45))"
        />
      </Box>

      <MatchCard last={matches.last} next={matches.next} />
    </Box>
  )
}
