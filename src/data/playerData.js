import { FaInstagram, FaEnvelope } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { IoMdStats } from 'react-icons/io'

//Hero
import polaco1 from '@assets/polaco1.webp'
import polaco3 from '@assets/polaco3-stats.webp'

import argentina from '@assets/argentina.webp'
import cusco from '@assets/escudo_cusco.webp'
//Escudos trayectoria
import escudoAllboys from '@assets/escudos/escudo_allboys.webp'
import escudoAucas from '@assets/escudos/escudo_aucas.webp'
import escudoCarabobo from '@assets/escudos/escudo_carabobo.webp'
import escudoColon from '@assets/escudos/escudo_colon.webp'
import escudoGimnasiaJujuy from '@assets/escudos/escudo_gimnasiajujuy.webp'
import escudoLigaLoja from '@assets/escudos/escudo_ligaloja.webp'
import escudoMacara from '@assets/escudos/escudo_macara.webp'
import escudoPatronato from '@assets/escudos/escudo_patronato.webp'
import escudoPotosi from '@assets/escudos/escudo_potosi.webp'
import escudoSantamarina from '@assets/escudos/escudo_santamarina.png'
import escudoTemperley from '@assets/escudos/escudo_temperley.webp'
//Gallery
import image1 from '@assets/gallery/image1.webp'
import image2 from '@assets/gallery/image2.webp'
import image3 from '@assets/gallery/image3.webp'
import image4 from '@assets/gallery/image4.webp'
import image5 from '@assets/gallery/image5.webp'
import image6 from '@assets/gallery/image6.webp'
import image7 from '@assets/gallery/image7.webp'
import image8 from '@assets/gallery/image8.webp'
import image9 from '@assets/gallery/image9.webp'
import image10 from '@assets/gallery/image10.webp'
import image11 from '@assets/gallery/image11.webp'
import image12 from '@assets/gallery/image12.webp'
import image13 from '@assets/gallery/image13.webp'
import image14 from '@assets/gallery/image14.webp'
import image15 from '@assets/gallery/image15.webp'
import image16 from '@assets/gallery/image16.webp'
import image17 from '@assets/gallery/image17.webp'
import image18 from '@assets/gallery/image18.webp'
import image19 from '@assets/gallery/image19.webp'
import image20 from '@assets/gallery/image20.webp'
import image21 from '@assets/gallery/image21.webp'
import image22 from '@assets/gallery/image22.webp'
//Video
import photoGraph from '@assets/perfil_video.webp'
//Prensa
import logo1 from '@assets/logos/logo1.webp'
import logo2 from '@assets/logos/logo2.webp'
import logo3 from '@assets/logos/logo3.webp'
//Redes
import transfermkt from '@assets/contact2.svg'
import ledsports from '@assets/contact3.webp'
import moon from '@assets/contact4.webp'


const name = 'FACUNDO'
const fullName = 'CALLEJO'

export const playerData = {
  name,
  fullName,
  menuPortrait: image8,
  initials: `${name[0]}${fullName[0]}`, // iniciales para logos (PF)
  displayName: `${name} ${fullName}`,   // nombre completo para textos legales / alt
  number: 9,
  position: 'Delantero',
  positionShort: 'DEL',
  nationality: 'Argentino',
  nationalityFlag: argentina,
  age: 34,
  height: '1.78m',
  weight: '68kg',
  foot: 'Derecho',
  birthDate: '02 / 07 / 1992',
  birthPlace: 'Tandil, Argentina',
  currentClub: 'Cusco FC',
  logoCurrentClub: cusco,
  image: polaco1,
  heroCutout: polaco1,
  statsCutout: polaco3,
  statsCutoutAlt: 'Facundo Callejo sonríe arrodillado con la camiseta de Cusco FC',
  heroCutoutAlt: 'Facundo Callejo festeja un gol con el dedo en alto y la camiseta de Cusco FC',
  

  stats: [
    { label: 'Velocidad',      value: 91 },
    { label: 'Definición',     value: 94 },
    { label: 'Regate',         value: 86 },
    { label: 'Pases Completos',    value: 81 },
    { label: 'Presión Alta',   value: 87 },
    { label: 'Visión de Juego',value: 85 },
  ],

  seasonStats: [
    { label: 'Partidos',    value: 52 },
    { label: 'Goles',       value: 33 },
    { label: 'Asistencias', value: 4  },
    { label: 'Tiros al árco', value: 37 },
    { label: 'Min / Part.', value: "2,531'" },
    { label: 'Valoración', value: 9.1  },

  ],

  clubs: [
    {
      name:    'Cusco FC',
      country: 'Perú',
      years:   '2025 — Actualidad',
      logo:    cusco,
      goals:   41,
      topScorer: ['Goleador Liga 1 Perú 2025 · 25 goles'],
      titles:  [],
      info:    '',
    },
    {
      name:    'S.D Aucas',
      country: 'Ecuador',
      years:   '2024',
      logo:    escudoAucas,
      goals:   3,
      topScorer: [],
      titles:  [],
      info:    '',
    },
    {
      name:    'Nacional Potosí',
      country: 'Bolivia',
      years:   '2024',
      logo:    escudoPotosi,
      goals:   6,
      topScorer: [],
      titles:  [],
      info:    '',
    },
    {
      name:    'Macará',
      country: 'Ecuador',
      years:   '2023',
      logo:    escudoMacara,
      goals:   18,
      topScorer: ['Goleador Serie B Ecuador 2023 · 18 goles'],
      titles:  ['Ascenso a Serie A Ecuador 2023'],
      info:    '',
    },
    {
      name:    'Temperley',
      country: 'Argentina',
      years:   '2021 — 2022',
      logo:    escudoTemperley,
      goals:   6,
      topScorer: [],
      titles:  [],
      info:    '',
    },
    {
      name:    'All Boys',
      country: 'Argentina',
      years:   '2019 — 2020',
      logo:    escudoAllboys,
      goals:   1,
      topScorer: [],
      titles:  [],
      info:    '',
    },
    {
      name:    'Gimnasia de Jujuy',
      country: 'Argentina',
      years:   '2014 / 2018 — 2019',
      logo:    escudoGimnasiaJujuy,
      goals:   9,
      topScorer: [],
      titles:  [],
      info:    '',
    },
    {
      name:    'Carabobo FC',
      country: 'Venezuela',
      years:   '2018',
      logo:    escudoCarabobo,
      goals:   1,
      topScorer: [],
      titles:  [],
      info:    '',
    },
    {
      name:    'Santamarina de Tandil',
      country: 'Argentina',
      years:   '2016 — 2017',
      logo:    escudoSantamarina,
      goals:   2,
      topScorer: [],
      titles:  [],
      info:    'Préstamo',
    },
    {
      name:    'Patrónato',
      country: 'Argentina',
      years:   '2016',
      logo:    escudoPatronato,
      goals:   0,
      topScorer: [],
      titles:  [],
      info:    'Préstamo',
    },
    {
      name:    'Liga de Loja',
      country: 'Ecuador',
      years:   '2015',
      logo:    escudoLigaLoja,
      goals:   5,
      topScorer: [],
      titles:  [],
      info:    'Préstamo',
    },
    {
      name:    'Colón de Santa Fe',
      country: 'Argentina',
      years:   '2013 — 2017',
      logo:    escudoColon,
      goals:   3,
      topScorer: [],
      titles:  [],
      info:    'Debut profesional vs Arsenal de Sarandí 2013',
    },
  ],

  // ─── VIDEOS (Transmisión) ───────────────────────────────────────
  // El principal se ve como una repetición de TV y se reproduce en el lugar
  // (embed del reel de Instagram); abajo, los reels como posteos.
  instagram: { user: 'facu.callejo19', url: 'https://www.instagram.com/facu.callejo19/' },
  highlight: {
    title:       'Highlights',
    source:      'Cusco FC · Temporada 25/26',
    duration:    '9',
    cover:       image15,
    pos:         '50% 25%',
    instagramId: 'DZN8RUSh3lg',
  },
  reels: [
    { title: "Goleador Torneo '25", tag: 'Compilado de goles', cover: image10, pos: '50% 30%', url: 'https://www.instagram.com/reel/DTjD4rUEXrh/' },
    { title: 'Gol de la fecha 4',    tag: 'Liga 1 Perú',        cover: image9,  pos: '50% 35%', url: 'https://www.instagram.com/reel/DVHk567kTIT/' },
    { title: 'Highlights 25/26',     tag: 'Jugadas destacadas', cover: image3,  pos: '40% 30%', url: 'https://www.instagram.com/reel/DZN8RUSh3lg/' },
  ],

  // ─── PRENSA (Zócalo) ────────────────────────────────────────────
  // headline: titular corto del zócalo · stat / statLabel: el dato del recuadro amarillo.
  press: [
    {
      media:     'Liga 1 Te Apuesto',
      logo:      logo3,
      title:     'El dueño del área: Facundo Callejo posa con su premio de Goleador de la Liga 1 Te Apuesto 2025',
      headline:  'El dueño del área',
      date:      'Ene 2026',
      photo:     image5,
      photoPos:  '50% 30%',
      stat:      '25',
      statLabel: 'goles en la Liga 1 2025',
      featured:  true,
      url:       'https://www.instagram.com/p/DTbFwb2lNrQ/',
    },
    {
      media:     'FC26 Perú',
      logo:      logo2,
      title:     'Team of the Year Liga 1 2025: Facundo Callejo dentro del 11 ideal de la Liga 1',
      headline:  'En el 11 ideal de la Liga 1',
      date:      'Ene 2026',
      photo:     image7,
      photoPos:  '50% 25%',
      stat:      '11',
      statLabel: 'ideal del año',
      url:       'https://www.instagram.com/p/DTZYetHjeLH/',
    },
    {
      media:     'ESPN',
      logo:      logo1,
      title:     'Facundo Callejo alcanzó el Top 5 de máximos goleadores de Cusco FC (ex Real Garcilaso) con 25 anotaciones',
      headline:  'Top 5 histórico de Cusco FC',
      date:      'Dic 2025',
      photo:     image11,
      photoPos:  '50% 30%',
      stat:      'Top 5',
      statLabel: 'goleadores del club',
      url:       'https://www.espn.com.ar/futbol/peru/nota/_/id/15678024/facundo-callejo-vs-jhonny-vidales-goleador-de-la-liga-1-de-peru',
    },
  ],

  // ─── GALERÍA (Mosaico) ──────────────────────────────────────────
  // Las primeras fotos son las que se ven sin abrir "Ver más": poner ahí las mejores.
  galleryCats: [
    { key: 'cus', label: 'Cusco FC' },
    { key: 'lib', label: 'Copa Libertadores' },
    { key: 'ent', label: 'Entrenamiento' },
  ],
  gallery: [
    { id: 11, src: image11, cat: 'cus', alt: 'Festejo de gol de Cusco FC frente a la tribuna' },
    { id: 8,  src: image8,  cat: 'cus', alt: 'Festejo con la camiseta negra de Cusco FC' },
    { id: 3,  src: image3,  cat: 'lib', alt: 'Salto en el área ante Estudiantes por la Copa Libertadores' },
    { id: 5,  src: image5,  cat: 'cus', alt: 'Festejo de rodillas con la cinta de capitán' },
    { id: 10, src: image10, cat: 'cus', alt: 'Festejo señalando al cielo ante Universitario' },
    { id: 1,  src: image1,  cat: 'lib', alt: 'Conducción ante Estudiantes en la Copa Libertadores' },
    { id: 7,  src: image7,  cat: 'cus', alt: 'Corre a festejar con el dedo en alto' },
    { id: 2,  src: image2,  cat: 'lib', alt: 'Formación con la terna arbitral en la Copa Libertadores' },
    { id: 9,  src: image9,  cat: 'cus', alt: 'Grito de gol de rodillas en el estadio' },
    { id: 12, src: image12, cat: 'cus', alt: 'Festejo en el campo con la camiseta 9 de Cusco FC' },
    { id: 6,  src: image6,  cat: 'cus', alt: 'Llegada al estadio con el equipo de Cusco FC' },
    { id: 4,  src: image4,  cat: 'ent', alt: 'Entrada en calor antes del partido de Copa Libertadores' },
    { id: 13, src: image13, cat: 'ent', alt: 'Conducción en el entrenamiento con la camiseta de Cusco FC' },
    { id: 14, src: image14, cat: 'ent', alt: 'Festejo de gol en el entrenamiento con el equipo' },
    { id: 15, src: image15, cat: 'ent', alt: 'Tiro al arco en el entrenamiento con la camiseta de Cusco FC' },
    { id: 16, src: image16, cat: 'ent', alt: 'Conducción en el entrenamiento con la camiseta de Cusco FC' },
    { id: 17, src: image17, cat: 'ent', alt: 'Festejo de gol en el entrenamiento con el equipo' },
    { id: 18, src: image18, cat: 'ent', alt: 'Tiro al arco en el entrenamiento con la camiseta de Cusco FC' },
    { id: 19, src: image19, cat: 'ent', alt: 'Conducción en el entrenamiento con la camiseta de Cusco FC' },
    { id: 20, src: image20, cat: 'ent', alt: 'Festejo de gol en el entrenamiento con el equipo' },
    { id: 21, src: image21, cat: 'ent', alt: 'Tiro al arco en el entrenamiento con la camiseta de Cusco FC' },
    { id: 22, src: image22, cat: 'ent', alt: 'Conducción en el entrenamiento con la camiseta de Cusco FC' },
  ],

  socialMedia: [
    {
      label: 'Instagram',
      icon: FaInstagram,
      iconBg: FaInstagram,
      handle: '@facu.callejo19',
      url: 'https://www.instagram.com/facu.callejo19/',
      hoverColor: '#E1306C',
      hoverGradient: 'insta-gradient',
    },
    {
      label: 'TransferMarkt',
      image: transfermkt,
      iconBg: IoMdStats,
      handle: '@facundo-callejo',
      url: 'https://www.transfermarkt.com.ar/facundo-callejo/profil/spieler/268031',
      hoverColor: '#3d7aec',
    },
  ],

  contact: [
    {
      title:      'Representante Deportivo',
      label:      'Moon Sports Group',
      image:       moon,
      handle:     '@moonsportsgroup_',
      url:        'https://www.instagram.com/moonsportsgroup_/',
      hoverColor: 'rgba(224,203,134,0.18)',
      for:        'Clubes y transferencias',
    },
    {
      title:      'Contacto Marketing',
      label:      'LED Sports',
      image: ledsports,
      handle:     '@_ledsports',
      url:        'https://www.instagram.com/_ledsports/',
      hoverColor: 'rgba(239,227,194,0.14)',
      for:        'Marcas y acciones comerciales',
    },
  ],
}
