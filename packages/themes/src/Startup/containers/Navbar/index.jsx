import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

import { Link } from 'react-scroll';
import { smoothLinkProps } from '@pagerland/common/src/utils';

import Box from '@pagerland/common/src/components/Box';
import List from '@pagerland/common/src/components/List';
import Button from '@pagerland/common/src/components/Button';
import NavbarWrapper from '@pagerland/common/src/components/Navbar';

import { track } from '@pagerland/common/src/utils/track';
import ArrowRight from '@pagerland/icons/src/line/ArrowRight';
import Envelope from '@pagerland/icons/src/line/Envelope';
import Phone from '@pagerland/icons/src/line/Phone';

import LanderPagerLogo from '../../components/Logo';

import data from '../../data';
import {
  BurgerSlot,
  DesktopMenu,
  LogoWrapper,
  LongLabel,
  MobileContact,
  MobileFoot,
  MobileLink,
  MobileLinks,
  MobilePanel,
  MobileSocials,
  MobileTop,
  NavContainer,
  NavbarLink,
  NavRow,
  ShortLabel,
  ToggleButton,
  Wrapper,
} from './styled.components';
import { zIndex } from '../../styles';

const MOBILE_MENU_ID = 'menu-mobile';

// Menu mobile ouvert : focus sur le premier lien, Échap ferme et rend le focus au bouton.
const MobileMenuFocus = ({ isOpen, onClose }) => {
  // onClose change à chaque rendu : on le garde dans une ref pour ne pas refocaliser.
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return undefined;
    const panel = document.getElementById(MOBILE_MENU_ID);
    const first = panel && panel.querySelector('ul a');
    if (first) first.focus();

    const handleKey = (e) => {
      if (e.key !== 'Escape') return;
      closeRef.current();
      const burger = document.querySelector(`[aria-controls="${MOBILE_MENU_ID}"]`);
      if (burger) burger.focus();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen]);
  return null;
};

const Navbar = ({
  WrapperProps,
  ContainerProps,
  MenuItemsListProps,
  LogoProps,
  LinksWrapperProps,
  LinkProps,
  ActionsWrapperProps,
  ActionProps,
  ToggleButtonProps,
  MobileMenuProps,
  MobileMenuToggleProps,
  Logo,
  links,
  actions,
  contact,
  socialLinks,
}) => {
  const [hiddenOnHero, setHiddenOnHero] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleScroll = () => {
      setHiddenOnHero(window.scrollY < 80);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menu = onClick => (
    <>
      {links && (
        <List {...LinksWrapperProps}>
          {links.map(({ label, ...link }, i) => (
            <List.Item key={i}>
              <NavbarLink {...LinkProps} onClick={onClick} href={`#${link.to}`} {...link}>
                {label}
              </NavbarLink>
            </List.Item>
          ))}
        </List>
      )}
      {actions && <Box {...ActionsWrapperProps}>{renderActions(onClick)}</Box>}
    </>
  );

  const renderActions = (onClick, { long = false } = {}) =>
    actions.map(({ label, shortLabel, ...link }, i) => (
      <Button
        {...ActionProps}
        {...link}
        key={i}
        onClick={(e) => {
          if (link.href && link.href.includes('calendly.com')) {
            track('cta_calendly_click', { source: 'navbar' });
          }
          if (onClick) onClick(e);
        }}
      >
        {shortLabel && !long ? (
          <>
            <LongLabel>{label}</LongLabel>
            <ShortLabel>{shortLabel}</ShortLabel>
          </>
        ) : (
          label
        )}
      </Button>
    ));

  // Panneau plein écran sous 1024 px (piste 1 de docs/menu-mobile-idees.html) :
  // logo en haut, grands liens alignés à gauche, bouton et contacts en bas.
  const mobileMenu = (onToggle, isOpen, onClose) => (
    <>
      <MobileTop>
        {Logo && (
          <LogoWrapper {...LogoProps} ml={0} mr={0} onClick={onClose}>
            <Logo />
          </LogoWrapper>
        )}
        <ToggleButton
          isActive={isOpen}
          toggleButton={onToggle}
          aria-expanded={isOpen}
          aria-controls={MOBILE_MENU_ID}
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          {...MobileMenuToggleProps}
        />
      </MobileTop>
      {links && (
        <MobileLinks>
          {links.map(({ label, ...link }, i) => (
            <li key={i}>
              <MobileLink {...LinkProps} onClick={onClose} href={`#${link.to}`} {...link}>
                {label}
                <ArrowRight width={28} height={28} aria-hidden="true" />
              </MobileLink>
            </li>
          ))}
        </MobileLinks>
      )}
      <MobileFoot>
        {actions && renderActions(onClose, { long: true })}
        <div>
          {contact && (
            <MobileContact>
              {contact.email && (
                <a href={`mailto:${contact.email}`}>
                  <Envelope width={20} height={20} aria-hidden="true" />
                  {contact.email}
                </a>
              )}
              {contact.phone && (
                <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}>
                  <Phone width={20} height={20} aria-hidden="true" />
                  {contact.phone}
                </a>
              )}
            </MobileContact>
          )}
          {socialLinks && (
            <MobileSocials>
              {socialLinks.map(({ icon: Icon, href, title }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={title}>
                  <Icon width={20} height={20} />
                </a>
              ))}
            </MobileSocials>
          )}
        </div>
      </MobileFoot>
    </>
  );

  return (
    <NavbarWrapper
      rwdMenu={({ onToggle, isOpen, onClose }) => (
        <MobilePanel id={MOBILE_MENU_ID} isActive={isOpen} {...MobileMenuProps}>
          <MobileMenuFocus isOpen={isOpen} onClose={onClose} />
          {mobileMenu(onToggle, isOpen, onClose)}
        </MobilePanel>
      )}
    >
      {({ onToggle, isOpen, onClose }) => (
        <Wrapper {...WrapperProps} hiddenOnHero={hiddenOnHero}>
          <NavContainer {...ContainerProps}>
            <NavRow>
              {Logo && (
                <LogoWrapper {...LogoProps}>
                  <Logo />
                </LogoWrapper>
              )}
              <DesktopMenu {...MenuItemsListProps}>{menu(onClose)}</DesktopMenu>
              <BurgerSlot>
                <ToggleButton
                  isActive={isOpen}
                  toggleButton={onToggle}
                  aria-expanded={isOpen}
                  aria-controls={MOBILE_MENU_ID}
                  aria-label="Ouvrir le menu"
                  {...ToggleButtonProps}
                />
              </BurgerSlot>
            </NavRow>
          </NavContainer>
        </Wrapper>
      )}
    </NavbarWrapper>
  );
};

Navbar.propTypes = {
  /**
   * Main wrapper props
   * @See @pagerland/common/src/components/Box
   */
  WrapperProps: PropTypes.object,
  /**
   * Navbar container props
   * @See @pagerland/common/src/components/Container
   */
  ContainerProps: PropTypes.object,
  /**
   * Props of menu container
   * @See @pagerland/common/src/components/Box
   */
  MenuItemsListProps: PropTypes.object,
  /**
   * Main wrapper props
   * @See @pagerland/common/src/components/Box
   */
  LinksWrapperProps: PropTypes.object,
  /**
   * Single link props
   */
  LinkProps: PropTypes.object,
  /**
   * Logo element props
   */
  LogoProps: PropTypes.object,
  /**
   * Additional buttons wrapper props
   */
  ActionsWrapperProps: PropTypes.object,
  /**
   * Additional button props
   */
  ActionProps: PropTypes.object,
  /**
   * Toggle RWD menu props
   */
  ToggleButtonProps: PropTypes.object,
  /**
   * Props of mobile menu wrapper
   */
  MobileMenuProps: PropTypes.object,
  /**
   * Props of mobile menu toggle
   */
  MobileMenuToggleProps: PropTypes.object,
  /**
   * Logo element
   */
  Logo: PropTypes.elementType,
  /**
   * List of links
   */
  links: PropTypes.arrayOf(
    PropTypes.shape({
      as: PropTypes.elementType,
      to: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
      label: PropTypes.node.isRequired,
    }),
  ),
  /**
   * List of action buttons
   */
  actions: PropTypes.arrayOf(
    PropTypes.shape({
      as: PropTypes.elementType,
      to: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
      label: PropTypes.node.isRequired,
      shortLabel: PropTypes.node,
    }),
  ),
};

Navbar.defaultProps = {
  WrapperProps: {
    stickyBgColor: 'gray.7',
  },
  ContainerProps: {
    py: 3,
    px: {
      _: 3,
      md: 4,
    },
  },
  MenuItemsListProps: {},
  LogoProps: {
    as: Link,
    to: '',
    ...smoothLinkProps,
    ml: {
      _: 'auto',
      md: 0,
    },
    mr: {
      _: 'auto',
      md: 4,
    },
  },
  LinksWrapperProps: {
    display: 'flex',
    flexDirection: {
      _: 'column',
      lg: 'row',
    },
    alignItems: 'center',
    ml: {
      _: 0,
      lg: 'auto',
    },
  },
  LinkProps: {
    mx: {
      _: 0,
      lg: 2,
    },
    my: {
      _: 3,
      lg: 0,
    },
    whiteSpace: 'nowrap',
    as: Link,
    activeColor: 'secondary',
    ...smoothLinkProps,
  },
  ActionsWrapperProps: {
    mt: {
      _: 2,
      lg: 0,
    },
    ml: {
      _: 0,
      lg: 3,
    },
  },
  ActionProps: {
    variant: 'accent',
    as: 'a',
    px: 3,
    py: 2,
    fontSize: '14px',
    whiteSpace: 'nowrap',
  },
  ToggleButtonProps: {
    buttonWidth: 24,
    position: 'absolute',
    right: 3,
    color: 'gray.0',
  },
  MobileMenuProps: {
    display: 'flex',
    position: 'fixed',
    backgroundColor: 'gray.7',
    left: 0,
    top: 0,
    bottom: 0,
    right: 0,
    zIndex: zIndex.menuNav,
    flexDirection: 'column',
  },
  MobileMenuToggleProps: {
    buttonWidth: 24,
    color: 'primary',
  },
  Logo: LanderPagerLogo,
  links: data.navbar.links,
  actions: data.navbar.actions,
  contact: data.newFooter.contact,
  socialLinks: data.newFooter.socialLinks,
};

export default Navbar;
