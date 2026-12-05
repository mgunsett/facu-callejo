import { useRef } from 'react'
import { Box, Text } from '@chakra-ui/react'
import useScrubReveal from '../../hooks/useScrubReveal'
import { playerData } from '../../data/playerData'
import useSeasonStats from '../../hooks/useSeasonStats'
import { seasonTiles, seasonTitle } from '../../lib/seasonTiles'
import StatsGrid from './StatsGrid.jsx'
import ClubsGrid from '../Clubs/ClubsGrid.jsx'

// Estadísticas (Grilla) + Clubes (Grilla de escudos con goles por club).

export default function StatsSection() {
  // Con totales de la API el título muestra sólo la temporada en curso.
  const season = useSeasonStats()
  const tiles = season ? seasonTiles(season) : playerData.seasonStats
  const sectionRef = useRef(null)
  const titleRef   = useRef(null)

  useScrubReveal(sectionRef, {
    elements: [
      { ref: titleRef, fromVars: { y: 50, opacity: 0 }, vars: { y: 0, opacity: 1 } },
    ],
    start: 'top 80%',
    end:   'top 40%',
  })

  return (
    <Box
      as="section"
      id="estadisticas"
      ref={sectionRef}
      bg="brand.dark"
      pt={{ base: 16, lg: 20 }}
      pb={{ base: 16, lg: 20 }}
      px={{ base: 5, lg: 10 }}
      overflow="clip"
    >
      <Box maxW="1400px" mx="auto">
        <Box ref={titleRef} mb={{ base: 8, lg: 10 }}>
          <Text fontFamily="mono" fontSize="11px" fontWeight={700} color="brand.bone"
                textTransform="uppercase" letterSpacing="0.24em">
            {seasonTitle(season, 'Temporada 2025 / 2026')}
          </Text>
          <Text as="h2" fontFamily="heading" fontSize={{ base: '5xl', lg: '6xl' }}
                color="brand.amber" lineHeight={1}>
            Estadísticas
          </Text>
        </Box>

        <StatsGrid key={season ? 'api' : 'static'} tiles={tiles} />

        <ClubsGrid />
      </Box>
    </Box>
  )
}
