import { Box, Text } from '@chakra-ui/react'

// Rótulo chico arriba y título de sección en Bebas Neue amarillo,
// igual en todas las secciones (Estadísticas, Clubes, Videos, Galería, Prensa y Contacto).
export default function SectionHeading({ eyebrow, title, id, ...rest }) {
  return (
    <Box mb={{ base: 8, lg: 10 }} {...rest}>
      {eyebrow && (
        <Text fontFamily="mono" fontSize="11px" fontWeight={700} color="brand.bone" textTransform="uppercase" letterSpacing="0.24em">
          {eyebrow}
        </Text>
      )}
      <Text as="h2" id={id} fontFamily="heading" fontSize={{ base: '5xl', lg: '6xl' }} color="brand.amber" lineHeight={1}>
        {title}
      </Text>
    </Box>
  )
}
