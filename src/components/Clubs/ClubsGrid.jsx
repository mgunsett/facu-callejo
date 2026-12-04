import { useRef, useEffect } from 'react'
import { Box, Grid, Flex, Text, Image } from '@chakra-ui/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { playerData } from '../../data/playerData'

gsap.registerPlugin(ScrollTrigger)

// Clubes · Grilla de escudos (opción 2 del rediseño).
// Una baldosa por club con el escudo de fondo, el club actual en amarillo,
// los goles de cada etapa (solo si marcó) y los títulos de goleador
// destacados. Al final, una baldosa de resumen que cierra la grilla.

const BG = '#0A0A0A'
const PANEL = '#161616'
const LINE = 'rgba(224,203,134,0.18)'
const EASE = 'cubic-bezier(0.23,1,0.32,1)'

// Vínculo corto para la etiqueta de arriba; cualquier otra nota va como línea aparte.
function linkLabel(club, i) {
  if (i === 0) return 'Actual'
  if (/selecci/i.test(club.name)) return 'Selección'
  if (/préstamo/i.test(club.info)) return 'Préstamo'
  if (/debut/i.test(club.info)) return 'Debut'
  return ''
}
const extraNote = (club) => {
  const info = (club.info || '').trim()
  if (/^préstamo$/i.test(info)) return ''
  return info
}

function BootIcon(props) {
  return (
    <Box as="svg" viewBox="0 0 24 24" w="14px" h="14px" flex="none" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M7 3h4l1 2h3l1-2h2v3a5 5 0 0 1-3 4.6V13h-2v-2H9v2H7v-2.4A5 5 0 0 1 4 6V3h3Zm3 12h4v2l1 2H9l1-2v-2Zm-2 5h8v1H8v-1Z" />
    </Box>
  )
}

function GoalsBadge({ goals, isCur }) {
  if (!goals || goals <= 0) return null
  return (
    <Box textAlign="right" position="relative" lineHeight={1}>
      <Text
        fontFamily="heading"
        fontSize={{ base: '40px', md: '58px' }}
        lineHeight={0.85}
        color={isCur ? 'brand.ink' : 'brand.amber'}
        sx={{ fontVariantNumeric: 'tabular-nums' }}
      >
        {goals}
      </Text>
      <Text
        mt="4px"
        fontFamily="mono"
        fontWeight={700}
        fontSize={{ base: '10px', md: '11px' }}
        letterSpacing="0.2em"
        textTransform="uppercase"
        color={isCur ? 'rgba(10,10,10,0.7)' : 'brand.gray'}
      >
        {goals === 1 ? 'Gol' : 'Goles'}
      </Text>
    </Box>
  )
}

function TopScorer({ text, isCur }) {
  const [title, detail] = text.split('·').map((s) => s.trim())
  return (
    <Flex
      mt="12px"
      align="flex-start"
      gap="8px"
      px="10px"
      py="8px"
      borderRadius="8px"
      bg={isCur ? 'brand.ink' : 'brand.amber'}
      color={isCur ? 'brand.amber' : 'brand.ink'}
    >
      <BootIcon mt="1px" />
      <Box>
        <Text fontFamily="mono" fontWeight={700} fontSize={{ base: '11px', md: '12px' }} letterSpacing="0.12em" textTransform="uppercase" lineHeight={1.2}>
          {title}
        </Text>
        {detail && (
          <Text fontFamily="mono" fontWeight={600} fontSize={{ base: '11px', md: '12px' }} letterSpacing="0.06em" opacity={0.8} mt="2px">
            {detail}
          </Text>
        )}
      </Box>
    </Flex>
  )
}

function ClubTile({ club, index }) {
  const isCur = index === 0
  const label = linkLabel(club, index)
  const note = extraNote(club)
  const scorer = club.topScorer?.length > 0

  return (
    <Box
      as="article"
      data-tile
      role="group"
      position="relative"
      overflow="hidden"
      bg={isCur ? 'brand.amber' : BG}
      color={isCur ? 'brand.ink' : 'brand.bone'}
      px={{ base: 4, md: 6 }}
      py={{ base: '18px', md: '26px' }}
      minH={{ base: '210px', md: '270px' }}
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      boxShadow={scorer && !isCur ? 'inset 0 3px 0 0 #E0CB86' : 'none'}
      sx={{
        '@media (hover: hover) and (pointer: fine)': isCur ? {} : {
          transition: `background .3s ${EASE}`,
          '&:hover': { bg: PANEL },
          '&:hover .club-crest': { transform: 'scale(1.08)' },
        },
      }}
    >
      {/* Escudo completo, en gris y tenue, de fondo */}
      <Image
        src={club.logo}
        alt=""
        aria-hidden="true"
        position="absolute"
        right={{ base: '-24px', md: '-34px' }}
        bottom={{ base: '-24px', md: '-34px' }}
        boxSize={{ base: '130px', md: '190px' }}
        objectFit="contain"
        pointerEvents="none"
        filter={isCur ? 'grayscale(1)' : 'grayscale(1) contrast(1.1)'}
        opacity={isCur ? 0.22 : 0.12}
        sx={isCur ? { mixBlendMode: 'multiply' } : undefined}
      />

      <Flex justify="space-between" align="flex-start" gap={3} position="relative">
        <Image
          className="club-crest"
          src={club.logo}
          alt={`Escudo de ${club.name}`}
          loading="lazy"
          boxSize={{ base: '50px', md: '72px' }}
          objectFit="contain"
          transition={`transform .4s ${EASE}`}
        />
        <GoalsBadge goals={club.goals} isCur={isCur} />
      </Flex>

      <Box position="relative" mt={4}>
        <Flex align="center" gap={2} wrap="wrap">
          <Text fontFamily="mono" fontSize="12px" fontWeight="bold" letterSpacing="0.16em" color={isCur ? 'rgba(10,10,10,0.75)' : 'brand.gray'}>
            {club.years}
          </Text>
          {label && (
            <Text
              fontFamily="mono"
              fontSize={{ base: '9px', md: '10px' }}
              fontWeight="bold"
              letterSpacing="0.16em"
              textTransform="uppercase"
              px="6px"
              py="2px"
              borderRadius="4px"
              border="1px solid"
              borderColor={isCur ? 'brand.ink' : 'rgba(246,243,236,0.25)'}
              color={isCur ? 'brand.ink' : 'brand.gray'}
            >
              {label}
            </Text>
          )}
        </Flex>
        <Text as="h3" mt={{ base: 2, md: 3 }} fontFamily="heading" fontWeight={400} fontSize={{ base: '21px', md: '28px' }} textTransform="uppercase" lineHeight={1.05}>
          {club.name}
        </Text>
        <Text mt="6px" fontFamily="mono" fontSize="11px" letterSpacing="0.2em" textTransform="uppercase" color={isCur ? 'rgba(10,10,10,0.7)' : 'brand.gray'}>
          {club.country}
        </Text>
        {club.topScorer?.map((t) => <TopScorer key={t} text={t} isCur={isCur} />)}
        {club.titles?.map((t) => (
          <Text key={t} mt="10px" fontFamily="mono" fontWeight={600} fontSize="12px" letterSpacing="0.04em" color={isCur ? 'brand.ink' : 'brand.amber'}>
            ★ {t}
          </Text>
        ))}
        {note && (
          <Text mt="6px" fontSize="12px" color={isCur ? 'brand.ink' : 'brand.gray'}>{note}</Text>
        )}
      </Box>
    </Box>
  )
}

export function ClubsGrid() {
  const wrapRef = useRef(null)
  const clubs = playerData.clubs
  const countries = new Set(clubs.map((c) => c.country)).size
  const titles = clubs.reduce((a, c) => a + (c.titles?.length || 0), 0)
  const goals = clubs.reduce((a, c) => a + (c.goals || 0), 0)
  const scorer = clubs.reduce((a, c) => a + (c.topScorer?.length || 0), 0)

  // Si en el resumen no hay datos, ese número no se muestra.
  const summary = [
    goals ? { n: goals, label: 'Goles en su carrera', strong: true } : null,
    scorer ? { n: scorer, label: scorer === 1 ? 'Vez goleador' : 'Veces goleador', strong: true } : null,
    { n: clubs.length, label: clubs.length === 1 ? 'Club' : 'Clubes' },
    { n: countries, label: countries === 1 ? 'País' : 'Países' },
    titles ? { n: titles, label: titles === 1 ? 'Título' : 'Títulos' } : null,
  ].filter(Boolean)

  // Si la cantidad de baldosas no cierra la grilla, el resumen ocupa el hueco
  const total = clubs.length + 1
  const spanLg = (4 - (total % 4)) % 4 + 1
  const spanBase = total % 2 ? 2 : 1

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        gsap.utils.toArray('[data-tile]', wrapRef.current),
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.05,
          scrollTrigger: { trigger: wrapRef.current, start: 'top 80%', once: true },
        }
      )
    })
    return () => mm.revert()
  }, [])

  return (
    <Box id="clubes" role="region" aria-labelledby="clubes-title" mt={{ base: 16, lg: 24 }} ref={wrapRef}>
      <Box mb={7}>
        <Text fontFamily="mono" fontSize="11px" fontWeight={700} color="brand.bone" textTransform="uppercase" letterSpacing="0.24em">
          Trayectoria
        </Text>
        <Text as="h2" id="clubes-title" fontFamily="heading" fontSize={{ base: '5xl', lg: '6xl' }} color="brand.amber" lineHeight={1}>
          Clubes
        </Text>
      </Box>

      <Grid
        templateColumns={{ base: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }}
        gap="1px"
        bg={LINE}
        border="1px solid"
        borderColor={LINE}
        borderRadius={{ base: '14px', md: '16px' }}
        overflow="hidden"
      >
        {clubs.map((club, i) => <ClubTile key={club.name} club={club} index={i} />)}

        <Flex
          data-tile
          bg={PANEL}
          px={{ base: 5, md: 8 }}
          py={{ base: 6, md: 8 }}
          align="center"
          wrap="wrap"
          gap={{ base: '18px 28px', md: '20px 48px' }}
          gridColumn={{ base: `span ${spanBase}`, lg: `span ${spanLg}` }}
        >
          {summary.map((s) => (
            <Flex key={s.label} align="baseline" gap={3}>
              <Text
                fontFamily="heading"
                fontWeight={400}
                fontSize={s.strong ? { base: '56px', md: '80px' } : { base: '40px', md: '56px' }}
                lineHeight={0.9}
                color={s.strong ? 'brand.amber' : 'brand.bone'}
              >
                {s.n}
              </Text>
              <Text fontFamily="mono" fontWeight={700} fontSize="11px" letterSpacing="0.2em" textTransform="uppercase" color={s.strong ? 'brand.dorado' : 'brand.gray'} maxW="16ch">
                {s.label}
              </Text>
            </Flex>
          ))}
        </Flex>
      </Grid>
    </Box>
  )
}

export default ClubsGrid
