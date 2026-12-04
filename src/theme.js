import { extendTheme } from '@chakra-ui/react'

// Paleta de marca — fuente única de verdad para los colores del proyecto
// Basada en la identidad de Cusco FC: amarillo claro de la camiseta + negro + beige
const brand = {
  brown:      '#161616', // panel oscuro (cajas, footer, tarjetas)
  brownDark:  '#0F0F0F', // panel más profundo (fondos de secciones internas)
  brownLight: '#EFE3C2', // beige claro (acentos suaves, admin)
  amber:      '#E0CB86', // amarillo claro de la camiseta — acento principal
  amber2:     '#e0cb868e', // amarillo con transparencia media (overlays)
  amberDark:  '#A8913F', // amarillo profundo (bordes, sombras de acento)
  amberLight: '#e0cb862e', // amarillo con transparencia suave (glows, bordes)
  dorado:     '#EFE3C2', // beige de la camiseta (highlights)
  orange:     '#EBDCA8', // amarillo más claro (hover de botones)
  orangeDark: '#A8913F', // amarillo profundo (hover de botones, active)
  orangeLight:'#EFE3C2', // beige (hover de botones, texto destacado)
  dark:       '#0A0A0A', // negro (fondo principal)
  dark3:      '#0a0a0ab3', // negro (navbar con blur)
  dark2:      '#B5B5B5', // gris claro (texto terciario)
  gray:       '#9A9A9A', // gris neutro (texto secundario)
  gray2:      '#3A3A3A', // gris oscuro (bordes, divisores)
  bone:       '#F6F3EC', // blanco hueso (texto principal)
  boneWarm:   '#EFE3C2', // beige (detalles, subtítulos)
  rec:        '#E5484D', // rojo del indicador REC
  bgRef:      '#e0cb861a', // bg de hover en cajas (amarillo muy tenue)
  accent:     '#E0CB86', // alias del acento (scrollbar, detalles)
  accentMid:  '#D4BD72', // amarillo medio (gradientes de stats)
  accentDeep: '#A8913F', // amarillo profundo (gradientes de stats)
  panel:      '#161616', // alias de panel oscuro (PressSection)
  rose:       '#EFE3C2', // acento suave de galería (beige)
  ink:        '#0A0A0A', // texto sobre los bloques amarillos
}

// Colores de la firma del desarrollador (crédito en el footer)
const dev = {
  green: '#2D5A47',
  cream: '#E8D5A3',
}

const theme = extendTheme({
  colors: { brand, dev },
  fonts: {
    heading:   `'Bebas Neue', sans-serif`,
    body:      `'Barlow', sans-serif`,
    mono:      `'Barlow Condensed', sans-serif`,
  },
  styles: {
    global: {
      'html, body': {
        bg: '#0A0A0A',
        color: brand.bone,
        overflowX: 'hidden',
      },
      '::-webkit-scrollbar': { width: '4px' },
      '::-webkit-scrollbar-track': { bg: '#0A0A0A' },
      '::-webkit-scrollbar-thumb': { bg: brand.accent, borderRadius: '2px' },
    },
  },
  config: {
    initialColorMode: 'dark',
    useSystemColorMode: false,
  },
})

export default theme
