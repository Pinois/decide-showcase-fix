import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

import { Link } from 'react-scroll';
import { smoothLinkProps } from '@pagerland/common/src/utils';

import Box from '@pagerland/common/src/components/Box';
import List from '@pagerland/common/src/components/List';
import Button from '@pagerland/common/src/components/Button';
import NavbarWrapper from '@pagerland/common/src/components/Navbar';

import { track } from '@pagerland/common/src/utils/track';

import LanderPagerLogo from '../../components/Logo';

import data from '../../data';
import {
  BurgerSlot,
  DesktopMenu,
  LogoWrapper,
  LongLabel,
  MobilePanel,
  NavContainer,
  NavbarLink,
  NavRow,
  ShortLabel,
  ToggleButton,
  Wrapper,
} from './styled.components';
import { zIndex } from '../../styles';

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
              <NavbarLink {...LinkProps} onClick={onClick} {...link}>
                {label}
              </NavbarLink>
            </List.Item>
          ))}
        </List>
      )}
      {actions && (
        <Box {...ActionsWrapperProps}>
          {actions.map(({ label, shortLabel, ...link }, i) => (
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
              {shortLabel ? (
                <>
                  <LongLabel>{label}</LongLabel>
                  <ShortLabel>{shortLabel}</ShortLabel>
                </>
              ) : (
                label
              )}
            </Button>
          ))}
        </Box>
      )}
    </>
  );

  return (
    <NavbarWrapper
      rwdMenu={({ onToggle, isOpen, onClose }) => (
        <MobilePanel isActive={isOpen} {...MobileMenuProps}>
          <ToggleButton isActive={isOpen} toggleButton={onToggle} {...MobileMenuToggleProps} />
          {menu(onClose)}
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
                <ToggleButton isActive={isOpen} toggleButton={onToggle} {...ToggleButtonProps} />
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
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },
  MobileMenuToggleProps: {
    buttonWidth: 24,
    color: 'primary',
    position: 'absolute',
    right: 3,
    top: 3,
  },
  Logo: LanderPagerLogo,
  links: data.navbar.links,
  actions: data.navbar.actions,
};

export default Navbar;
