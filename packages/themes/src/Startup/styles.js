import { css } from 'styled-components'
import { transparentize } from 'polished'

export const space = [0, 4, 8, 16, 32, 64]

export const colors = {
  primary: '#00303D',
  //'#0C4B5B',
  secondary: '#aebdb4',
  //'#51B3A7',
  accent: '#f2931d',
  //'#F24F28',
  black: '#00303d', // TO DO, change to id blue in every container
  error: '#EB5757',
  success: '#27AE60',
  shades: {
    primary: ['#0C4B5B', '#126F87', '#1895B4', '#1EBAE1'],
    secondary: ['#51B3A7', '#75C3B9', '#98D2CB', '#BCE2DD'],
    accent: ['#F24F28', '#F57557', '#F89D87', '#FBC4B7'],
  },
  gray: [
    //'#3D4042',
    '#00303d',
    '#6E7477',
    '#A2A6A9',
    '#BDC0C2',
    '#D7D9DA',
    '#E4E6E7',
    '#F7F7F8',
    '#FFFFFF',
  ],
}

export const typography = {
  googleFont:
    'https://fonts.googleapis.com/css2?family=Sen:wght@400;700&display=swap',
  fontFamily: "'Sen', sans-serif",
  color: '#00303d', //colors.gray[1],
  sizes: {
    base: 16,
  },
}

export const body = {
  fontSize: typography.sizes.base,
  fontFamily: typography.fontFamily,
  lineHeight: 1.6,
  color: '#00303d', //colors.gray[0],
}

export const transition = {
  base: '.2s ease-in-out',
  all: 'all .2s ease-in-out',
}

export const zIndex = {
  navbar: 1000,
  sticky: 1010,
  menuNav: 1020,
  navbarDropdown: 990,
}

export const borderRadius = {
  small: 12,
  normal: 18,
  large: 24,
  xLarge: 28,
  xxLarge: 32,
  xxxLarge: 64,
}

export const radii = { ...borderRadius }

export const shadows = {
  primary: `0px 24px 32px ${transparentize(0.86, colors.primary)}`,
  secondary: `0px 24px 32px ${transparentize(0.86, colors.secondary)}`,
  accent: `0px 24px 32px ${transparentize(0.86, colors.accent)}`,
  black: `0px 24px 32px ${transparentize(0.86, colors.black)}`,
  // Ombre unique des cartes, au repos et au survol (soulèvement de 4 px).
  card: '0 1px 2px rgba(0, 48, 61, 0.04), 0 8px 24px rgba(0, 48, 61, 0.06)',
  cardHover: '0 2px 4px rgba(0, 48, 61, 0.05), 0 14px 32px rgba(0, 48, 61, 0.10)',
}

// Bord commun des cartes (formations, accompagnements, FAQ, sessions).
export const cardBorder = '1px solid rgba(0, 48, 61, 0.08)'
export const cardLift = 'translateY(-4px)'

// Zone tactile de 44 px de haut sans changer le rendu du lien : un pseudo-élément
// invisible déborde autour du texte. Le parent doit pouvoir accueillir position: relative.
export const tapTarget = `
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: -4px;
    right: -4px;
    height: 44px;
    transform: translateY(-50%);
  }
`

// Anneau de focus clavier : bleu nuit sur fond clair, orange sur fond bleu nuit.
export const focusRing = `
  outline: 2px solid ${colors.primary};
  outline-offset: 2px;
`

export const global = css`
  /* Animation fadeInUp pour remplacer react-reveal */
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-fade-in-up {
    opacity: 0;
    transform: translateY(20px);
    animation: fadeInUp 0.6s ease-out both;
  }

  /* Délais pour les animations en cascade */
  .animate-delay-1 { animation-delay: 0.1s; }
  .animate-delay-2 { animation-delay: 0.2s; }
  .animate-delay-3 { animation-delay: 0.3s; }
  .animate-delay-4 { animation-delay: 0.4s; }
  .animate-delay-5 { animation-delay: 0.5s; }

  /* Respecter les préférences utilisateur pour réduire les animations */
  @media (prefers-reduced-motion: reduce) {
    .animate-fade-in-up,
    .animate-delay-1,
    .animate-delay-2,
    .animate-delay-3,
    .animate-delay-4,
    .animate-delay-5 {
      animation: none;
      opacity: 1;
      transform: none;
    }
  }

  blockquote {
    footer {
      display: flex;
      align-items: center;
      &::before {
        display: block;
        width: 40px;
        height: 1px;
        margin-top: 2px;
        margin-right: 16px;
        content: '';
        background-color: currentColor;
      }
    }
  }

  /* Cibles d'ancre : le titre ne passe pas sous l'en-tête fixe (65 px). */
  [id] {
    scroll-margin-top: 80px;
  }

  /* Titres : approche resserrée et lignes équilibrées. */
  h1 {
    letter-spacing: -0.02em;
    text-wrap: balance;
  }

  h2 {
    letter-spacing: -0.01em;
    text-wrap: balance;
  }

  /* Focus clavier visible partout, sauf règle plus précise. */
  a:focus-visible,
  button:focus-visible,
  [tabindex]:focus-visible {
    ${focusRing}
  }

  /* Sur fond bleu nuit, l'anneau passe en orange. */
  .on-dark a:focus-visible,
  .on-dark button:focus-visible {
    outline-color: ${colors.accent};
  }

  /* Lien d'évitement : caché, visible quand il reçoit le focus. */
  .skip-link {
    position: fixed;
    top: 12px;
    left: 12px;
    z-index: 2000;
    padding: 12px 20px;
    border-radius: 999px;
    background-color: ${colors.primary};
    color: white;
    font-weight: 700;
    text-decoration: none;
    transform: translateY(-200%);
  }

  .skip-link:focus {
    transform: none;
    outline: 2px solid ${colors.accent};
    outline-offset: 2px;
  }

  .hl {
    background: linear-gradient(
      to top,
      ${transparentize(0.55, colors.accent)} 38%,
      transparent 38%
    );
    padding: 0 6px;
    border-radius: 2px;
    white-space: nowrap;
  }
`

export const breakpoints = ['450px', '768px', '1170px', '1440px']
// eslint-disable-next-line prefer-destructuring
breakpoints.sm = breakpoints[0]
// eslint-disable-next-line prefer-destructuring
breakpoints.md = breakpoints[1]
// eslint-disable-next-line prefer-destructuring
breakpoints.lg = breakpoints[2]
// eslint-disable-next-line prefer-destructuring
breakpoints.xl = breakpoints[3]
