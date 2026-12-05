import { useEffect, useRef } from 'react'
import { Box, Flex, Text, Link } from '@chakra-ui/react'
import { gsap } from 'gsap'
import { LiaLaptopCodeSolid } from 'react-icons/lia'
import { FiArrowUp } from 'react-icons/fi'
import { playerData } from '../../data/playerData'

// Footer · Clásico con firma (K3): una fila simple (logo, derechos, crédito y
// "Volver arriba") y el apellido con el dorsal gigante en contorno amarillo,
// cortado por el borde de abajo, como cierre de la página.

const EASE = 'cubic-bezier(0.23,1,0.32,1)'
const HOVER = '@media (hover: hover) and (pointer: fine)'

const SIGN = playerData.fullName.toUpperCase()
const SIGN_SIZE = `${Math.min(34, 240 / (SIGN.length + String(playerData.number).length))}vw`

function scrollTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (window.__lenis) window.__lenis.scrollTo(0, { immediate: reduce })
  else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}

export default function Footer() {
  const ref = useRef(null)
  const signRef = useRef(null)
  const year = new Date().getFullYear()

  // Entrada de la firma con IntersectionObserver y no con ScrollTrigger: el footer es lo
  // último de la página y su posición cambia cuando cargan las secciones de arriba.
  useEffect(() => {
    const el = signRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.set(el, { yPercent: 18, opacity: 0 })
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      gsap.to(el, { yPercent: 0, opacity: 1, duration: 1.2, ease: 'expo.out' })
      io.disconnect()
    }, { threshold: 0.1 })
    io.observe(ref.current)
    return () => { io.disconnect(); gsap.killTweensOf(el) }
  }, [])

  return (
    <Box
      ref={ref}
      as="footer"
      bg="black"
      borderTop="1px solid"
      borderColor="rgba(246,243,236,0.10)"
      overflow="hidden"
      role="group"
    >
      <Box maxW="1400px" mx="auto" px={{ base: 5, md: 10 }}>
        <Flex
          direction={{ base: 'column', md: 'row' }}
          justify="space-between"
          align={{ base: 'flex-start', md: 'center' }}
          gap={{ base: 4, md: 5 }}
          pt={{ base: 8, md: 9 }}
          wrap="wrap"
        >
          <Box
            as="a"
            href="#hero"
            aria-label={`${playerData.displayName}, ir al inicio`}
            onClick={(e) => { e.preventDefault(); scrollTop() }}
            fontFamily="heading"
            fontSize="36px"
            lineHeight={1}
            letterSpacing="0.08em"
            color="brand.amber"
            textDecoration="none"
          >
            {playerData.initials}
            <Box as="span" color="brand.gray" ml="1px">_</Box>
          </Box>

          <Text fontFamily="mono" fontWeight={500} fontSize="14px" color="brand.gray">
            © {year} {playerData.displayName.charAt(0)}{playerData.displayName.slice(1).toLowerCase().replace(/ (\w)/g, (m) => m.toUpperCase())}. Todos los derechos reservados.
          </Text>

          <Flex direction={{ base: 'column', md: 'row' }} align={{ base: 'flex-start', md: 'center' }} gap={{ base: 4, md: '22px' }}>
            <Text fontFamily="mono" fontWeight={500} fontSize="13px" color="brand.gray">
              Desarrollo web:{' '}
              <Link
                href="https://matiasgunsett.netlify.app/"
                isExternal
                aria-label="Matias Gunsett, desarrollador web. Se abre en otra pestaña"
                display="inline-flex"
                alignItems="center"
                gap="6px"
                color="dev.cream"
                fontWeight={600}
                fontSize="14px"
                borderBottom="1px solid rgba(45,90,71,.9)"
                pb="1px"
                transition="border-color .2s ease"
                _hover={{ textDecoration: 'none' }}
                sx={{ [HOVER]: { '&:hover': { borderColor: 'dev.cream' } } }}
              >
                Matias Gunsett
                <Box as={LiaLaptopCodeSolid} boxSize="18px" color="#4f9a7a" />
              </Link>
            </Text>

            <Flex
              as="button"
              type="button"
              onClick={scrollTop}
              align="center"
              gap="8px"
              fontFamily="mono"
              fontWeight={600}
              fontSize="14px"
              color="brand.bone"
              pl="16px"
              pr="14px"
              py="10px"
              border="1px solid rgba(246,243,236,0.18)"
              borderRadius="full"
              transition={`border-color .2s ease, transform .16s ${EASE}`}
              _active={{ transform: 'scale(.97)' }}
              _focusVisible={{ outline: '2px solid', outlineColor: 'brand.amber', outlineOffset: '3px' }}
              sx={{
                '& svg': { transition: `transform .25s ${EASE}` },
                [HOVER]: { '&:hover': { borderColor: 'brand.amber' }, '&:hover svg': { transform: 'translateY(-2px)' } },
              }}
            >
              Volver arriba <Box as={FiArrowUp} boxSize="16px" />
            </Flex>
          </Flex>
        </Flex>
      </Box>

      {/* Firma: el apellido a todo el ancho, en contorno amarillo, cortado por el borde inferior */}
      <Text
        ref={signRef}
        aria-hidden="true"
        mt="18px"
        mb="-6.4vw"
        fontFamily="heading"
        fontSize={SIGN_SIZE}
        lineHeight={0.78}
        letterSpacing="-0.005em"
        textAlign="center"
        whiteSpace="nowrap"
        userSelect="none"
        color="transparent"
        transition="-webkit-text-stroke-color .4s ease"
        sx={{
          WebkitTextStroke: { base: '1px rgba(168,145,63,.38)', md: '1.5px rgba(168,145,63,.38)' },
          '& span': { WebkitTextStrokeColor: 'rgba(224,203,134,.55)' },
          [HOVER]: { 'footer:hover &': { WebkitTextStrokeColor: 'rgba(168,145,63,.6)' } },
        }}
      >
        {SIGN}
        <span>{playerData.number}</span>
      </Text>
    </Box>
  )
}
