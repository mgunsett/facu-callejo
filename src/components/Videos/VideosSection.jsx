// Videos · Transmisión (opción 4 del rediseño).
// Datos en playerData: highlight = {title, source, duration, cover, pos, instagramId},
// reels = [{title, tag, cover, pos, url}], instagram = {user, url}, menuPortrait (avatar).
import { useEffect, useRef, useState } from 'react'
import { Box, Flex, Text, Image } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { FiHeart, FiMessageCircle, FiSend, FiMoreHorizontal } from 'react-icons/fi'
import { FaInstagram, FaPlay } from 'react-icons/fa6'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { playerData } from '../../data/playerData'
import SectionHeading from '../UI/SectionHeading'

gsap.registerPlugin(ScrollTrigger)

// Videos · Transmisión: el highlight como una repetición de TV (rótulo REPLAY y zócalo con el escudo,
// el título y la duración) que se reproduce en el lugar, y abajo los 3 reels como posteos de Instagram.

const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)'
const HOVER = '@media (hover: hover) and (pointer: fine)'

const blink = keyframes`
  50% { opacity: 0.25; }
`

function Screen({ video }) {
  const [playing, setPlaying] = useState(false)
  const play = () => setPlaying(true)

  return (
    <Box
      data-screen
      position="relative"
      borderRadius="10px"
      overflow="hidden"
      bg="black"
      cursor={playing ? 'default' : 'pointer'}
      role={playing ? undefined : 'button'}
      tabIndex={playing ? -1 : 0}
      aria-label={playing ? undefined : `Reproducir ${video.title}`}
      onClick={playing ? undefined : play}
      onKeyDown={(e) => {
        if (!playing && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          play()
        }
      }}
      sx={{
        aspectRatio: { base: '4 / 5', md: '16 / 9' },
        [HOVER]: {
          '&:hover [data-play]': {
            transform: 'translate(-50%, -50%) scale(1.07)',
            bg: 'brand.amber',
            color: 'brand.ink',
            borderColor: 'transparent',
          },
        },
      }}
    >
      <Image
        src={video.cover}
        alt={video.title}
        position="absolute"
        inset={0}
        w="100%"
        h="100%"
        objectFit="cover"
        objectPosition={video.pos || '50% 30%'}
        filter="brightness(.78)"
      />
      <Box
        position="absolute"
        inset={0}
        bg="linear-gradient(180deg, transparent 55%, rgba(0,0,0,.65))"
        pointerEvents="none"
      />

      {/* REPLAY */}
      <Flex
        position="absolute"
        left={{ base: 4, md: 6 }}
        top={{ base: 4, md: 5 }}
        zIndex={2}
        align="center"
        gap="10px"
        fontFamily="mono"
        fontWeight={700}
        fontSize={{ base: '12px', md: '14px' }}
        letterSpacing="0.3em"
        color="white"
      >
        <Box
          w="10px"
          h="10px"
          borderRadius="full"
          bg="brand.amber"
          animation={`${blink} 1.6s ease-in-out infinite`}
          sx={{ '@media (prefers-reduced-motion: reduce)': { animation: 'none' } }}
        />
        REPLAY
      </Flex>

      {/* Play */}
      <Flex
        data-play
        aria-hidden="true"
        position="absolute"
        left="50%"
        top="44%"
        transform="translate(-50%, -50%)"
        zIndex={2}
        w={{ base: '76px', md: '88px' }}
        h={{ base: '76px', md: '88px' }}
        borderRadius="full"
        border="2px solid rgba(246,243,236,.8)"
        bg="rgba(10,10,10,.35)"
        backdropFilter="blur(6px)"
        color="white"
        align="center"
        justify="center"
        transition={`transform .25s ${EASE}, background .25s ease, color .25s ease`}
      >
        <Box as={FaPlay} fontSize={{ base: '24px', md: '28px' }} ml="4px" />
      </Flex>

      {/* Zócalo */}
      <Flex
        data-lt
        position="absolute"
        left={{ base: 3, md: 6 }}
        right={{ base: 3, md: 6 }}
        bottom={{ base: 3, md: 6 }}
        zIndex={3}
        h={{ base: '62px', md: '66px', xl: '74px' }}
        borderRadius="6px"
        overflow="hidden"
        boxShadow="0 18px 40px rgba(0,0,0,.55)"
      >
        <Flex flex="none" w={{ base: '58px', md: '74px' }} bg="brand.bone" align="center" justify="center">
          <Image
            src={playerData.logoCurrentClub}
            alt={playerData.currentClub}
            w={{ base: '38px', md: '48px' }}
            h={{ base: '38px', md: '48px' }}
            objectFit="contain"
          />
        </Flex>
        <Flex flex="1" minW={0} direction="column" justify="center" px={{ base: '14px', md: '22px' }} bg="brand.amber" color="brand.ink">
          <Text
            fontFamily="mono"
            fontWeight={700}
            fontSize={{ base: '11px', md: '12px' }}
            letterSpacing={{ base: '0.12em', md: '0.24em' }}
            textTransform="uppercase"
            opacity={0.8}
            noOfLines={1}
          >
            {video.source}
          </Text>
          <Text fontFamily="heading" fontSize={{ base: '28px', md: '36px' }} lineHeight={0.95} noOfLines={1}>
            {video.title}
          </Text>
        </Flex>
        <Flex flex="none" px={{ base: '14px', md: '24px' }} bg="brand.ink" align="center" fontFamily="heading" fontSize={{ base: '24px', md: '34px' }} color="brand.amber" textTransform="uppercase">
          {video.duration}
        </Flex>
      </Flex>

      {/* Video en el lugar: el reel de Instagram embebido, centrado sobre la portada */}
      {playing && (
        <Flex position="absolute" inset={0} zIndex={6} bg="rgba(10,10,10,.92)" justify="center" align="stretch">
          <Box
            as="iframe"
            src={`https://www.instagram.com/reel/${video.instagramId}/embed/`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            w={{ base: '100%', md: '420px' }}
            h="100%"
            border={0}
            bg="white"
          />
        </Flex>
      )}
    </Box>
  )
}

function ReelPost({ reel, user }) {
  const icon = { boxSize: '22px' }
  return (
    <Box
      data-post
      as="a"
      href={reel.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Reel: ${reel.title} (abre Instagram)`}
      display="block"
      borderRadius="12px"
      bg="#111111"
      border="1px solid rgba(246,243,236,.12)"
      overflow="hidden"
      color="brand.bone"
      transition="border-color .3s ease"
      flex={{ base: '0 0 78vw', md: 'initial' }}
      sx={{
        scrollSnapAlign: 'center',
        [HOVER]: {
          '&:hover': { borderColor: 'rgba(224,203,134,.35)' },
          '&:hover [data-cover]': { transform: 'scale(1.05)' },
        },
      }}
    >
      <Flex align="center" gap="10px" px="14px" py="12px">
        <Image
          src={playerData.menuPortrait || playerData.image}
          alt=""
          w="32px"
          h="32px"
          borderRadius="full"
          objectFit="cover"
          objectPosition="50% 15%"
          outline="2px solid"
          outlineColor="brand.amber"
          outlineOffset="2px"
        />
        <Text fontFamily="mono" fontWeight={700} fontSize="14px">
          {user}
        </Text>
        <Box as={FiMoreHorizontal} ml="auto" opacity={0.8} />
      </Flex>

      <Box position="relative" overflow="hidden" sx={{ aspectRatio: '4 / 5' }}>
        <Image
          data-cover
          src={reel.cover}
          alt=""
          loading="lazy"
          w="100%"
          h="100%"
          objectFit="cover"
          objectPosition={reel.pos}
          transition={`transform 1s ${EASE}`}
        />
        <Flex
          position="absolute"
          right="12px"
          top="12px"
          w="30px"
          h="30px"
          borderRadius="8px"
          bg="rgba(10,10,10,.65)"
          align="center"
          justify="center"
        >
          <Box as={FaPlay} fontSize="12px" ml="2px" />
        </Flex>
      </Box>

      <Flex gap="16px" px="14px" pt="12px" pb="4px" aria-hidden="true">
        <Box as={FiHeart} {...icon} />
        <Box as={FiMessageCircle} {...icon} />
        <Box as={FiSend} {...icon} />
      </Flex>
      <Box px="14px" pt="4px" pb="16px">
        <Text fontSize="14px" lineHeight={1.4} color="rgba(246,243,236,.85)">
          <Box as="span" fontWeight={500} color="brand.bone" mr="6px">
            {user}
          </Box>
          {reel.title}
        </Text>
        <Text
          mt="4px"
          fontFamily="mono"
          fontWeight={700}
          fontSize="12px"
          letterSpacing="0.2em"
          textTransform="uppercase"
          color="brand.amber"
        >
          {reel.tag}
        </Text>
      </Box>
    </Box>
  )
}

export function VideosTransmision() {
  const video = playerData.highlight
  const reels = playerData.reels || []
  const ig = playerData.instagram
  const wrapRef = useRef(null)

  useEffect(() => {
    const el = wrapRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.set('[data-screen]', { opacity: 0, y: 24 })
      gsap.set('[data-lt]', { clipPath: 'inset(0 100% 0 0)' })
      gsap.set('[data-post]', { opacity: 0, y: 26 })
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: 'top 80%', once: true }, defaults: { ease: 'power3.out' } })
        .to('[data-screen]', { opacity: 1, y: 0, duration: 1 })
        .to('[data-lt]', { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power4.out' }, 0.45)
        .to('[data-post]', { opacity: 1, y: 0, duration: 0.9, stagger: 0.09 }, 0.6)
    }, el)
    return () => ctx.revert()
  }, [])

  if (!video) return null

  return (
    <Box
      as="section"
      id="videos"
      position="relative"
      bg="brand.dark"
      px={{ base: 5, md: 12, lg: 20 }}
      py={{ base: 16, md: 20 }}
      overflow="clip"
    >
      {/* En escritorio el ancho sale del alto de la pantalla: título + video 16:9
          entran juntos en el viewport, y los reels acompañan el mismo ancho. */}
      <Box
        position="relative"
        zIndex={1}
        maxW="1240px"
        mx="auto"
        ref={wrapRef}
        sx={{ '@media (min-width: 48em)': { width: 'min(100%, calc((100svh - 240px) * 16 / 9))', minWidth: 'min(100%, 720px)' } }}
      >
        <SectionHeading eyebrow={`Temporada ${new Date().getFullYear()}`} title="Videos" />

        <Screen video={video} />

        {reels.length > 0 && (
          <>
            <Flex justify="space-between" align="center" gap={4} mt={{ base: 10, md: 12 }} mb={{ base: 4, md: 5 }}>
              <Text fontFamily="mono" fontWeight={700} fontSize="15px" letterSpacing="0.42em" textTransform="uppercase">
                En Instagram
              </Text>
              <Flex
                as="a"
                href={ig.url}
                target="_blank"
                rel="noopener noreferrer"
                align="center"
                gap={2}
                h="42px"
                px="18px"
                borderRadius="full"
                border="1px solid rgba(246,243,236,.12)"
                fontFamily="mono"
                fontWeight={700}
                fontSize="13px"
                letterSpacing="0.14em"
                textTransform="uppercase"
                transition="border-color .2s ease"
                sx={{ [HOVER]: { '&:hover': { borderColor: 'rgba(224,203,134,.5)' } } }}
              >
                <Box as={FaInstagram} />
                <Box as="span" display={{ base: 'none', md: 'inline' }}>
                  Seguir a
                </Box>
                @{ig.user}
              </Flex>
            </Flex>

            <Box
              display={{ base: 'flex', md: 'grid' }}
              gridTemplateColumns={{ md: 'repeat(3, 1fr)' }}
              gap={{ base: 3, md: 5 }}
              overflowX={{ base: 'auto', md: 'visible' }}
              mx={{ base: -5, md: 0 }}
              px={{ base: 5, md: 0 }}
              pb={{ base: 2, md: 0 }}
              sx={{ scrollSnapType: { base: 'x mandatory', md: 'none' }, scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}
            >
              {reels.map((r) => (
                <ReelPost key={r.title} reel={r} user={ig.user} />
              ))}
            </Box>
          </>
        )}
      </Box>
    </Box>
  )
}

export default VideosTransmision
