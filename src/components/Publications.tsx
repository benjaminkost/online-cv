import { Box, Typography, Chip, Link as MuiLink } from '@mui/material'
import { colors } from '../theme.ts'
import { ArrowIcon } from './Experience.tsx'
import chessboardImg from '../assets/chessboard.jpeg'

interface Publication {
  title: string
  authors: string
  venue: string
  description: string
  link: string
  tags: string[]
  image?: string
}

const defaultPublications: Publication[] = [
  {
    title: 'Web-Applikation zur Digitalisierung von Schach-Partieformularen',
    authors: 'Benjamin Kostka, Sebastian Fischer',
    venue: 'AKWI 2025 · GI Digital Library',
    description:
      'Prototype web application using machine learning, OCR, and transformer models to automatically digitize handwritten chess scoresheets from a photo upload.',
    link: 'https://orcid.org/0009-0009-7181-1736',
    tags: ['AKWI 2025', 'Machine Learning', 'OCR', 'Transformer', 'ORCID'],
    image: chessboardImg,
  },
]

const cardListSx = {
  display: 'flex',
  flexDirection: 'column',
  '&:hover > .card-item': {
    opacity: 0.5,
  },
  '&:hover > .card-item:hover': {
    opacity: '1 !important',
  },
}

const cardSx = {
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', sm: '140px 1fr' },
  gap: { xs: 0.5, sm: 2 },
  p: 3,
  mx: -3,
  borderRadius: 2,
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  '&:hover': {
    bgcolor: 'rgba(30, 41, 59, 0.5)',
    boxShadow: 'inset 0 1px 0 0 rgba(148, 163, 184, 0.1)',
    filter: 'drop-shadow(0 10px 8px rgba(0,0,0,0.04)) drop-shadow(0 4px 3px rgba(0,0,0,0.1))',
  },
}

interface PublicationsProps {
  publications?: Publication[]
}

export function Publications({ publications = defaultPublications }: PublicationsProps) {
  const { slate } = colors

  return (
    <Box sx={cardListSx}>
      {publications.map((pub, idx) => (
        <Box
          className="card-item"
          sx={cardSx}
          key={idx}
          onClick={() => window.open(pub.link, '_blank', 'noopener,noreferrer')}
        >
          {/* Publication thumbnail */}
          {pub.image ? (
            <Box
              component="img"
              src={pub.image}
              alt={`${pub.title} preview`}
              sx={{
                width: '100%',
                objectFit: 'cover',
                borderRadius: 1,
                border: '2px solid',
                borderColor: 'rgba(148, 163, 184, 0.1)',
                transition: 'border-color 0.3s ease',
                '.card-item:hover &': {
                  borderColor: 'rgba(148, 163, 184, 0.3)',
                },
                mt: 0.5,
              }}
            />
          ) : (
            <Box />
          )}
          <Box>
            <Typography variant="h3" component="h3">
              <MuiLink
                href={pub.link}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${pub.title} (opens in a new tab)`}
                onClick={(e: React.MouseEvent) => e.stopPropagation()}
                sx={{
                  color: slate[200],
                  '&:hover': { color: 'primary.main' },
                  display: 'inline-flex',
                  alignItems: 'baseline',
                  fontWeight: 500,
                }}
              >
                <Box component="span" sx={{ display: 'inline-block' }}>
                  {pub.title}
                  <ArrowIcon />
                </Box>
              </MuiLink>
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5, color: slate[400], fontWeight: 500 }}>
              {pub.authors} · {pub.venue}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              {pub.description}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1.5 }}>
              {pub.tags.map((tag, i) => (
                <Chip key={i} label={tag} size="small" />
              ))}
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  )
}
