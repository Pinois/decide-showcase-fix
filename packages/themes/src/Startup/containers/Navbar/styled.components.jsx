import React from 'react';
import styled, { css } from 'styled-components';

import * as _ from 'lodash';

import { HamburgerSpin } from 'react-animated-burgers';

import Box from '@pagerland/common/src/components/Box';
import Container from '@pagerland/common/src/components/Container';
import { base } from '@pagerland/common/src/utils';

import Typography from '../../components/Typography';
import { transparentize } from 'polished';

import { colors } from '../../styles';

export const Wrapper = styled(Box)`
  transition: transform 0.3s ease, opacity 0.3s ease, background-color 0.2s ease, box-shadow 0.2s ease;
  background-color: ${props => _.get(props.theme.colors, props.stickyBgColor)};
  box-shadow: 0 36px 64px rgba(34, 39, 43, 0.06);

  ${props =>
    props.hiddenOnHero &&
    css`
      transform: translateY(-100%);
      opacity: 0;
      pointer-events: none;
    `}
`;

export const LogoWrapper = styled.a`
  display: block;
  ${base};
`;

// eslint-disable-next-line jsx-a11y/anchor-has-content
export const NavbarLink = styled(({ activeColor, ...props }) => <a {...props} />)`
  display: block;
  ${Typography.variants.body2};
  transition: color 0.15s ease-out;
  ${base};

  &.active {
    color: ${props => _.get(props.theme.colors, props.activeColor)};
  }
`;

export const ToggleButton = styled(HamburgerSpin)`
  ${base};

  & span,
  & span::after,
  & span::before {
    background-color: ${props => _.get(props.theme.colors, props.color)};
  }
`;

export const MobileWrapper = styled(Box)`
  visibility: hidden;
  opacity: 0;
  transition: opacity 0.2s ease-out, visibility 0.2s ease-out, transform 0.2s ease-out;
  transform: scale(1.2);
  overflow: auto;

  ${props =>
    props.isActive &&
    css`
      opacity: 1;
      visibility: visible;
      transform: scale(1);
      /* Visible tout de suite à l'ouverture, pour recevoir le focus. */
      transition: opacity 0.2s ease-out, visibility 0s, transform 0.2s ease-out;
    `}
`;

/*
 * Menu complet dès 1024 px (au lieu de 1170) : trois zones, logo à gauche,
 * liens centrés, bouton à droite. Sous 1024 px, le hamburger prend le relais.
 */
const desktop = '@media (min-width: 1024px)';
const compact = '@media (min-width: 1024px) and (max-width: 1279px)';

// Barre plus large que le contenu des sections : jusqu'à 1440 px à toute
// largeur (le Container commun plafonne à 960 px entre 768 et 1169 px).
export const NavContainer = styled(Container)`
  && {
    max-width: 1440px;
  }
`;

export const NavRow = styled(Box)`
  display: flex;
  align-items: center;

  ${desktop} {
    display: grid;
    grid-template-columns: auto 1fr auto;
    column-gap: 24px;

    > :first-child {
      justify-self: start;
    }
  }
`;

export const DesktopMenu = styled.div`
  display: none;

  ${desktop} {
    /* Les liens et le bouton deviennent les colonnes 2 et 3 de NavRow. */
    display: contents;

    > ul {
      flex-direction: row;
      justify-self: center;
      gap: 40px;
      margin: 0;
    }

    /* Liens du menu : bleu nuit à 70 %, lien actif plein avec un trait orange. */
    > ul a {
      margin: 0;
      padding: 8px 4px;
      white-space: nowrap;
      color: ${transparentize(0.3, colors.primary)};
      text-decoration: underline 2px transparent;
      text-underline-offset: 8px;
      transition: color 0.15s ease-out, text-decoration-color 0.15s ease-out;
    }

    > ul a:hover {
      color: ${colors.primary};
    }

    > ul a.active {
      color: ${colors.primary};
      text-decoration-color: ${colors.accent};
    }

    > div {
      justify-self: end;
      margin: 0;
    }

    > div a {
      white-space: nowrap;
    }
  }

  ${compact} {
    > ul {
      gap: 20px;
    }

    > ul a {
      font-size: 15px;
    }
  }
`;

export const LongLabel = styled.span`
  ${compact} {
    display: none;
  }
`;

export const ShortLabel = styled.span`
  display: none;

  ${compact} {
    display: inline;
  }
`;

export const BurgerSlot = styled.div`
  /* Transparent pour la mise en page : le bouton reste aligné comme avant. */
  display: contents;

  ${desktop} {
    display: none;
  }
`;

export const MobilePanel = styled(MobileWrapper)`
  /* Hauteur de l'écran visible, barres de Safari déduites. */
  height: 100vh;
  height: 100dvh;

  ${desktop} {
    display: none;
  }
`;

/*
 * Panneau hamburger (sous 1024 px) : piste 1 de docs/menu-mobile-idees.html.
 */
const tablet = '@media (min-width: 600px)';

export const MobileTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;

  ${tablet} {
    padding: 24px 48px;
  }
`;

export const MobileLinks = styled.ul`
  margin: 16px 0 0;
  padding: 0 24px;
  list-style: none;

  ${tablet} {
    margin-top: 40px;
    padding: 0 48px;
  }
`;

export const MobileLink = styled(NavbarLink)`
  && {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 0;
    padding: 12px 0;
    font-size: 24px;
    font-weight: 700;
    line-height: 1.25;
    color: ${colors.primary};
    cursor: pointer;
  }

  &&.active {
    color: ${colors.accent};
  }

  svg {
    flex: none;
    fill: ${colors.accent};
  }

  ${tablet} {
    && {
      padding: 14px 0;
      font-size: 32px;
    }
  }
`;

export const MobileFoot = styled.div`
  display: grid;
  gap: 20px;
  margin-top: auto;
  padding: 32px 24px calc(32px + env(safe-area-inset-bottom));

  > a {
    display: block;
    width: 100%;
    padding: 15px 16px;
    font-size: 15px;
    text-align: center;
  }

  > div {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
  }

  ${tablet} {
    padding: 40px 48px calc(48px + env(safe-area-inset-bottom));

    > a {
      font-size: 17px;
    }
  }
`;

export const MobileContact = styled.div`
  display: grid;
  gap: 8px;
  font-size: 15px;

  a {
    display: flex;
    align-items: center;
    gap: 10px;
    color: ${colors.primary};
    text-decoration: none;
  }

  svg {
    flex: none;
    fill: ${colors.primary};
  }
`;

export const MobileSocials = styled.div`
  display: flex;
  gap: 12px;

  a {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border: 1.5px solid ${colors.primary};
    border-radius: 50%;
    color: ${colors.primary};
  }

  svg {
    fill: ${colors.primary};
  }
`;
