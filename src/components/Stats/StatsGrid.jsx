import { useEffect, useRef } from 'react'
import { Box, Flex, Grid, Image, Text } from '@chakra-ui/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { playerData } from '../../data/playerData'

gsap.registerPlugin(ScrollTrigger)

// Estadísticas · Grilla (opción 8 del rediseño).
// Arriba: la tarjeta grande con el recorte y los goles de la temporada, y el
// resto de los números en tarjetas (la valoración en el amarillo del club).
// Abajo: el perfil con el dorsal en contorno y los atributos en radar.
// Los números llegan de API-Football (seasonTiles) o de playerData.seasonStats,
// así que la grilla se acomoda a la cantidad que haya sin dejar huecos.

const BORDER = 'rgba(246,243,236,0.12)'
const CARD_BG = '#111111'
const AMBER_RGB = '224,203,134'

const norm = (s = '') => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const isLabel = (t, word) => norm(t.label).startsWith(word)

// "2.661'" o "2,531'" → contar hacia arriba respetando el separador de miles
function parseValue(value) {
  const m = String(value ?? '').match(/^([\d.,]+)(.*)$/)
  if (!m) return null
  const raw = m[1]
  const sep = /^\d{1,3}([.,])\d{3}$/.exec(raw)?.[1] || (/^\d{1,3}(\.\d{3})+$/.test(raw) ? '.' : null)
  const clean = sep ? raw.split(sep).join('') : raw.replace(',', '.')
  const to = parseFloat(clean)
  if (!Number.isFinite(to)) return null
  const dec = sep ? 0 : (clean.split('.')[1] || '').length
  return { to, dec, sep, suffix: m[2] }
}
function formatValue(n, p) {
  if (p.sep) return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, p.sep) + p.suffix
  return n.toFixed(p.dec) + p.suffix
}

const LONG_LABEL = { minutos: 'Minutos jugados', valoracion: 'Valoración promedio' }

function BigNumber({ value, ...rest }) {
  return (
    <Text
      data-count={value}
      fontFamily="heading"
      lineHeight={0.85}
      letterSpacing="0.01em"
      sx={{ fontVariantNumeric: 'tabular-nums' }}
      {...rest}
    >
      {value}
    </Text>
  )
}

function Label({ children, ...rest }) {
  return (
    <Text
      fontFamily="mono"
      fontWeight={700}
      fontSize={{ base: '12px', md: '13px' }}
      letterSpacing="0.22em"
      textTransform="uppercase"
      color="brand.gray"
      {...rest}
    >
      {children}
    </Text>
  )
}

function Card({ children, ...rest }) {
  return (
    <Box
      data-card
      position="relative"
      overflow="hidden"
      border="1px solid"
      borderColor={BORDER}
      borderRadius={{ base: '14px', md: '16px' }}
      bg={CARD_BG}
      p={{ base: '18px', md: '24px' }}
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      minH={{ base: '128px', md: '190px' }}
      transition="border-color 0.3s cubic-bezier(0.23,1,0.32,1)"
      sx={{ '@media (hover:hover) and (pointer:fine)': { '&:hover': { borderColor: `rgba(${AMBER_RGB},0.45)` } } }}
      {...rest}
    >
      {children}
    </Box>
  )
}

function SeasonTile({ tile, span }) {
  const key = norm(tile.label)
  const accent = key.startsWith('valoracion')
  return (
    <Card
      gridColumn={{ base: span.base, lg: span.lg }}
      bg={accent ? 'brand.amber' : CARD_BG}
      borderColor={accent ? 'transparent' : BORDER}
    >
      <BigNumber value={tile.value} fontSize={{ base: '52px', md: '64px', xl: '84px' }} color={accent ? 'brand.ink' : 'brand.bone'} />
      <Label mt={4} color={accent ? 'rgba(10,10,10,0.72)' : 'brand.gray'}>
        {LONG_LABEL[key.split(' ')[0]] || tile.label}
      </Label>
    </Card>
  )
}

function ProfileCard() {
  const rows = [
    ['Posición', playerData.position],
    ['Pie hábil', playerData.foot],
    ['Edad', `${playerData.age} años`],
    ['Altura y peso', `${playerData.height} · ${playerData.weight}`],
    ['Origen', playerData.birthPlace, playerData.nationalityFlag
      ? <Image src={playerData.nationalityFlag} alt="" w="22px" h="15px" objectFit="cover" borderRadius="2px" />
      : null],
    ['Club actual', playerData.currentClub, <Image src={playerData.logoCurrentClub} alt="" w="22px" h="22px" objectFit="contain" />],
  ]
  return (
    <Card justifyContent="flex-start" p={{ base: '22px', md: '30px' }}>
      <Text fontFamily="mono" fontWeight={700} fontSize="15px" letterSpacing="0.42em" textTransform="uppercase" color="brand.bone">
        Perfil
      </Text>
      <Grid templateColumns="1fr 1fr" gap={{ base: '20px 14px', md: '26px 24px' }} mt={{ base: 6, md: 8 }} position="relative" zIndex={1}>
        {rows.map(([label, value, icon]) => (
          <Box key={label}>
            <Label fontSize="12px" letterSpacing="0.2em" color="brand.amber">{label}</Label>
            <Flex align="center" gap={2} mt={1.5} fontFamily="mono" fontWeight={600} fontSize={{ base: '16px', md: '18px' }} letterSpacing="0.02em" color="brand.bone">
              {icon}
              <Text as="span">{value}</Text>
            </Flex>
          </Box>
        ))}
      </Grid>
      <Text
        aria-hidden="true"
        position="absolute"
        right="4%"
        bottom={{ base: '-12%', md: '-18%' }}
        fontFamily="heading"
        fontSize={{ base: '200px', md: '260px', xl: '360px' }}
        lineHeight={0.8}
        color="transparent"
        pointerEvents="none"
        sx={{ WebkitTextStroke: `1.5px rgba(${AMBER_RGB},0.25)` }}
      >
        {playerData.number}
      </Text>
    </Card>
  )
}

function Radar({ attrs }) {
  const C = [180, 160]
  const R = 110
  const ang = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / attrs.length
  const pt = (i, v) => [C[0] + R * v * Math.cos(ang(i)), C[1] + R * v * Math.sin(ang(i))]
  const poly = (v) => attrs.map((_, i) => pt(i, v).join(',')).join(' ')
  return (
    <Box
      as="svg"
      viewBox="0 0 360 320"
      w="100%"
      maxW="360px"
      mx="auto"
      overflow="visible"
      role="img"
      aria-label={`Atributos: ${attrs.map((a) => `${a.label} ${a.value}`).join(', ')}`}
    >
      {[0.25, 0.5, 0.75, 1].map((v) => (
        <polygon key={v} points={poly(v)} fill="none" stroke="rgba(246,243,236,0.12)" />
      ))}
      {attrs.map((_, i) => {
        const [x, y] = pt(i, 1)
        return <line key={i} x1={C[0]} y1={C[1]} x2={x} y2={y} stroke="rgba(246,243,236,0.08)" />
      })}
      <polygon
        data-radar
        points={attrs.map((a, i) => pt(i, a.value / 100).join(',')).join(' ')}
        fill={`rgba(${AMBER_RGB},0.2)`}
        stroke="#E0CB86"
        strokeWidth="2"
        style={{ transformOrigin: `${C[0]}px ${C[1]}px` }}
      />
      {attrs.map((a, i) => {
        const [x, y] = pt(i, a.value / 100)
        return <circle key={i} data-dot cx={x} cy={y} r="3.5" fill="#F6F3EC" />
      })}
      {attrs.map((a, i) => {
        const [x, y] = pt(i, 1.2)
        const anchor = Math.abs(x - C[0]) < 5 ? 'middle' : x > C[0] ? 'start' : 'end'
        return (
          <text key={i} x={x} y={y + 4} textAnchor={anchor} fill="#9A9A9A" style={{ font: "700 10px 'Barlow Condensed', sans-serif", letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            {a.label}
          </text>
        )
      })}
    </Box>
  )
}

function AttributesCard() {
  const attrs = playerData.stats
  const best = Math.max(...attrs.map((a) => a.value))
  return (
    <Card justifyContent="flex-start" p={{ base: '22px', md: '30px' }}>
      <Text fontFamily="mono" fontWeight={700} fontSize="15px" letterSpacing="0.42em" textTransform="uppercase" color="brand.bone">
        Atributos
      </Text>
      <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={5} alignItems="center" mt={3}>
        <Radar attrs={attrs} />
        <Box>
          {attrs.map((a, i) => (
            <Flex
              key={a.label}
              justify="space-between"
              align="baseline"
              py={3}
              borderBottom={i === attrs.length - 1 ? 'none' : '1px solid rgba(246,243,236,0.12)'}
            >
              <Label color={a.value === best ? 'brand.bone' : 'brand.gray'}>{a.label}</Label>
              <Text fontFamily="heading" fontSize="26px" lineHeight={1} color="brand.amber">
                {a.value}
              </Text>
            </Flex>
          ))}
        </Box>
      </Grid>
    </Card>
  )
}

// Reparte columnas para que la grilla cierre sin huecos.
// lg: 3 columnas a la derecha de la tarjeta grande (2 filas = 6 lugares).
// base: 2 columnas; la valoración va a lo ancho.
function spans(rest) {
  const lgFree = Math.max(0, (3 - (rest.length % 3)) % 3)
  const wideFirst = rest.findIndex((t) => isLabel(t, 'min'))
  const order = rest.map((_, i) => i).sort((a, b) => (a === wideFirst ? -1 : b === wideFirst ? 1 : 0))
  const lgWide = new Set(order.slice(0, lgFree))
  const narrow = rest.filter((t) => !isLabel(t, 'valoracion')).length
  return rest.map((t, i) => {
    const accent = isLabel(t, 'valoracion')
    const lastNarrow = !accent && narrow % 2 === 1 && i === rest.map((x) => !isLabel(x, 'valoracion')).lastIndexOf(true)
    return {
      base: accent || lastNarrow ? '1 / -1' : 'auto',
      lg: lgWide.has(i) ? 'span 2' : 'auto',
    }
  })
}

export default function StatsGrid({ tiles }) {
  const ref = useRef(null)

  // El número fuerte va en la tarjeta grande: goles si están, si no el primero.
  const heroIdx = Math.max(0, tiles.findIndex((t) => isLabel(t, 'goles')))
  const hero = tiles[heroIdx]
  // Partidos y minutos primero y la valoración enseguida; el resto después.
  const rank = (t) => (isLabel(t, 'partidos') ? 0 : isLabel(t, 'min') ? 1 : isLabel(t, 'valoracion') ? 2 : 3)
  const rest = tiles
    .filter((_, i) => i !== heroIdx)
    .map((t, i) => [t, i])
    .sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1])
    .map(([t]) => t)
  const restSpans = spans(rest)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 80%', once: true } })
      tl.from('[data-card]', { y: 18, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.07 })
      tl.from('[data-cutout]', { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out' }, 0.15)
      tl.from('[data-radar]', { scale: 0, duration: 1.1, ease: 'expo.out' }, 0.4)
      tl.from('[data-dot]', { opacity: 0, duration: 0.4, stagger: 0.05 }, 1)
      root.querySelectorAll('[data-count]').forEach((el) => {
        const p = parseValue(el.dataset.count)
        if (!p) return
        const o = { n: 0 }
        tl.to(o, { n: p.to, duration: 1.3, ease: 'power3.out', onUpdate: () => { el.textContent = formatValue(o.n, p) } }, 0.1)
      })
    }, root)
    return () => mm.revert()
  }, [tiles])

  if (!hero) return null

  return (
    <Box ref={ref}>
      <Grid
        templateColumns={{ base: '1fr 1fr', lg: '1.35fr 1fr 1fr 1fr' }}
        gap={{ base: '10px', md: '12px' }}
      >
        <Card
          gridRow={{ base: 'auto', lg: 'span 2' }}
          gridColumn={{ base: '1 / -1', lg: 'auto' }}
          minH={{ base: '360px', md: '400px' }}
          bg="brand.ink"
          borderColor={`rgba(${AMBER_RGB},0.35)`}
          sx={{
            '&::before': {
              content: '""', position: 'absolute', inset: 0, pointerEvents: 'none',
              bg: `radial-gradient(120% 80% at 80% 100%, rgba(${AMBER_RGB},0.22), transparent 60%)`,
            },
            '&::after': {
              content: '""', position: 'absolute', inset: 'auto 0 0 0', h: '38%', pointerEvents: 'none',
              bg: 'linear-gradient(transparent, rgba(10,10,10,0.92))',
            },
          }}
        >
          <Box position="relative" zIndex={2}>
            <Label color="brand.amber" fontSize={{ base: '11px', md: '12px' }}>Temporada</Label>
            <BigNumber
              value={hero.value}
              mt={2}
              fontSize={{ base: '150px', md: '180px', xl: '210px' }}
              color="brand.amber"
              sx={{ fontVariantNumeric: 'tabular-nums', textShadow: '0 10px 40px rgba(0,0,0,0.6)' }}
            />
          </Box>
          <Image
            data-cutout
            src={playerData.statsCutout || playerData.image}
            alt={playerData.statsCutoutAlt || `${playerData.displayName} con la camiseta de ${playerData.currentClub}`}
            position="absolute"
            right={{ base: '-14%', lg: '-22%' }}
            bottom={0}
            h={{ base: '78%', lg: '74%' }}
            w="auto"
            maxW="none"
            zIndex={1}
            filter="drop-shadow(0 20px 40px rgba(0,0,0,0.8))"
            loading="lazy"
          />
          <Text position="relative" zIndex={2} maxW="12ch" fontFamily="mono" fontWeight={700} fontSize={{ base: '18px', md: '21px' }} lineHeight={1.15} textTransform="uppercase" letterSpacing="0.06em" color="brand.bone">
            {hero.label} en la temporada
          </Text>
        </Card>
        {rest.map((t, i) => (
          <SeasonTile key={t.label} tile={t} span={restSpans[i]} />
        ))}
      </Grid>

      <Grid templateColumns={{ base: '1fr', lg: '1fr 1.25fr' }} gap={{ base: '10px', md: '12px' }} mt={{ base: '10px', md: '12px' }}>
        <ProfileCard />
        <AttributesCard />
      </Grid>
    </Box>
  )
}
