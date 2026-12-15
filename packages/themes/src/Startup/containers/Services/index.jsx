import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { transparentize } from 'polished';

import Box from '@pagerland/common/src/components/Box';
import Typography from '@pagerland/common/src/components/Typography';
import Container from '@pagerland/common/src/components/Container';

import Button from '@pagerland/common/src/components/Button';

import Clock from '@pagerland/icons/src/line/Clock';
import UsersAlt from '@pagerland/icons/src/line/UsersAlt';

import { track } from '@pagerland/common/src/utils/track';

import data from '../../data';
import { cardBorder, cardLift, colors, focusRing, shadows, tapTarget } from '../../styles';
import Background from '../About/Background';

// Image à ratio fixe : 5:4 comme la prod en desktop, 16:10 sur téléphone.
const ServiceImage = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;

  @media (min-width: 768px) {
    aspect-ratio: 5 / 4;
  }
`;

/*
 * Grille des cartes, comme la prod : 1 colonne, 2 dès 768 px, 3 dès 1170 px,
 * dernière rangée centrée. Dès 2 colonnes, grid-auto-rows: 1fr donne la même
 * hauteur à toutes les cartes, d'une rangée à l'autre. Sur une seule colonne,
 * chaque carte garde sa hauteur : pas de vide à défiler.
 */
const CardGrid = styled.div`
  display: grid;
  gap: 24px;
  margin-bottom: 48px;

  @media (min-width: 768px) {
    gap: 32px;
    margin-bottom: 64px;
    grid-auto-rows: 1fr;
    grid-template-columns: repeat(4, 1fr);

    > * {
      grid-column: span 2;
    }

    > :last-child:nth-child(odd) {
      grid-column: 2 / span 2;
    }
  }

  @media (min-width: 1170px) {
    grid-template-columns: repeat(6, 1fr);

    > :last-child:nth-child(odd) {
      grid-column: auto / span 2;
    }

    > :nth-child(3n + 1):nth-last-child(2) {
      grid-column: 2 / span 2;
    }

    > :nth-child(3n + 1):last-child {
      grid-column: 3 / span 2;
    }
  }
`;

// Ligne de faits sous le titre : format, durée, taille du groupe.
const CardFacts = styled.p`
  margin: 0 0 16px 0;
  font-size: 14px;
  color: ${colors.gray[1]};
  text-align: center;
`;

const CardBadge = styled.span`
  align-self: center;
  margin-bottom: 12px;
  padding: 4px 12px;
  border-radius: 999px;
  background-color: ${transparentize(0.8, colors.accent)};
  color: ${colors.primary};
  font-size: 13px;
  font-weight: 700;
`;

// Lien texte sous le bouton de fin de section, vers la brochure PDF.
const BrochureLink = styled.a`
  ${tapTarget}
  display: table;
  margin: 20px auto 0;
  padding-bottom: 2px;
  font-size: 15px;
  font-weight: 700;
  color: ${colors.primary};
  text-decoration: none;
  border-bottom: 2px solid ${transparentize(0.4, colors.accent)};

  &:hover {
    border-bottom-color: ${colors.accent};
  }
`;

const ServiceCard = styled.article`
  background-color: white;
  border-radius: 64px;
  overflow: hidden;
  box-shadow: ${shadows.card};
  border: ${cardBorder};
  position: relative;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease-out, box-shadow 0.2s ease-out;

  /* Carte mise en avant (spectacle) : fond et bord orange léger. */
  ${(props) =>
    props.$featured &&
    `
    background-color: ${transparentize(0.94, colors.accent)};
    border-color: ${transparentize(0.5, colors.accent)};
  `}

  &:hover {
    transform: ${cardLift};
    box-shadow: ${shadows.cardHover};
  }

  /* Sur téléphone, un rayon de 64 px mangerait les coins de la carte. */
  @media (max-width: 599px) {
    border-radius: 32px;
  }

  /* Le focus du bouton « En savoir plus » s'affiche sur toute la carte. */
  &:has(:focus-visible) {
    ${focusRing}
  }
`;

const Subtitle = styled.p`
  font-size: 15px;
  font-weight: 600;
  color: ${colors.accent};
  margin: 0 0 24px 0;
  letter-spacing: 0.3px;
  text-align: center;
`;

const CardFooter = styled.button`
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  /* Zone tactile de 44 px au moins ; le padding bas de la carte compense. */
  padding: 24px 8px 12px;
  font-size: 14px;
  font-weight: 700;
  color: ${colors.primary};
  background-color: transparent;
  border: none;
  cursor: pointer;
  font-family: inherit;
  transition: color 0.15s ease-out;

  /* Toute la carte est cliquable : la zone du bouton s'étend sur la carte. */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  &:focus-visible {
    outline: none;
  }

  &:hover {
    color: ${colors.shades.primary[1]};

    span.arrow {
      transform: translateX(4px);
    }
  }

  span.arrow {
    display: inline-block;
    transition: transform 0.15s ease-out;
  }
`;

// Promesse sous le bouton de fin de section, comme dans le bloc méthode.
const CtaNote = styled.p`
  margin: 12px 0 0;
  font-size: 14px;
  color: ${colors.gray[1]};
  text-align: center;
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(0, 48, 61, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
  animation: fadeIn 0.2s ease;

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;

const ModalContent = styled.div`
  background-color: white;
  border-radius: 24px;
  max-width: 920px;
  width: 100%;
  max-height: 92vh;
  overflow-y: auto;
  position: relative;
  animation: slideUp 0.25s ease;

  @keyframes slideUp {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
`;

const ModalCloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background-color: rgba(255, 255, 255, 0.9);
  color: ${colors.primary};
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 48, 61, 0.15);
  z-index: 1;
  transition: background-color 0.15s ease-out;

  &:hover {
    background-color: white;
  }
`;

const ModalImage = styled.img`
  display: block;
  width: 100%;
  height: 380px;
  object-fit: cover;
  object-position: ${(props) => props.objectPosition || 'center'};
  border-radius: 24px 24px 0 0;
`;

const ModalBody = styled.div`
  padding: 40px 48px;
`;

const ModalTitle = styled.h3`
  margin: 0 0 16px 0;
  color: ${colors.primary};
  font-size: 28px;
`;

const ModalText = styled.p`
  margin: 0 0 16px 0;
  color: ${colors.gray[1]};
  line-height: 1.6;
  font-size: 16px;
`;

const ModalInfoGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 24px 0;
`;

const ModalInfoChip = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  background-color: ${transparentize(0.9, colors.primary)};
  border-radius: 999px;
  font-size: 14px;
  font-weight: 500;
  color: ${colors.primary};

  svg {
    fill: ${colors.primary};
  }
`;

const ModalSectionTitle = styled.h4`
  margin: 24px 0 8px 0;
  font-size: 13px;
  font-weight: 700;
  color: ${colors.accent};
  text-transform: uppercase;
  letter-spacing: 1.5px;
`;

const ModalNote = styled.p`
  margin: 0 0 12px 0;
  color: ${colors.gray[1]};
  font-size: 14px;
  line-height: 1.6;
`;

const ModalLink = styled.a`
  display: inline-block;
  margin-top: 8px;
  color: ${colors.primary};
  font-weight: 600;
  font-size: 14px;
  text-decoration: none;
  border-bottom: 1px solid ${transparentize(0.7, colors.primary)};
  transition: border-color 0.15s ease-out;

  &:hover {
    border-bottom-color: ${colors.primary};
  }
`;

const ModalActions = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 32px;
  flex-wrap: wrap;
`;

const ModalCtaPrimary = styled.a`
  flex: 1 1 200px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 24px;
  background-color: ${colors.primary};
  color: white;
  border-radius: 999px;
  font-weight: 700;
  font-size: 14px;
  text-decoration: none;
  transition: background-color 0.15s ease-out, transform 0.15s ease-out;
  white-space: nowrap;

  &:active {
    transform: scale(0.97);
  }

  &:hover {
    background-color: ${colors.shades.primary[1]};
    transform: translateY(-1px);
  }
`;

const ModalCtaSecondary = styled.a`
  flex: 1 1 200px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 24px;
  background-color: transparent;
  color: ${colors.primary};
  border: 1.5px solid ${colors.gray[5]};
  border-radius: 999px;
  font-weight: 700;
  font-size: 14px;
  text-decoration: none;
  transition: border-color 0.15s ease-out, background-color 0.15s ease-out, transform 0.15s ease-out;
  white-space: nowrap;

  &:active {
    transform: scale(0.97);
  }

  &:hover {
    border-color: ${colors.primary};
    background-color: ${transparentize(0.95, colors.primary)};
  }
`;

const Services = ({
  name,
  title,
  subtitle,
  text,
  cta,
  ctaNote,
  brochure,
  services,
  WrapperProps,
  ContainerProps,
  CaptionProps,
  TitleProps,
  TextProps,
  GridProps,
  ServiceItemProps,
  ServiceTitleProps,
  ServiceTextProps,
  CtaProps,
}) => {
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    if (openIndex === null) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpenIndex(null);
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [openIndex]);

  const openService = openIndex !== null ? services[openIndex] : null;

  const openModal = (key) => {
    setOpenIndex(key);
    const service = services[key];
    if (service) track('formation_modal_open', { formation: service.title });
  };

  return (
    <Box name={name} {...WrapperProps}>
      <Background />
      <Container {...ContainerProps}>
        <Box {...CaptionProps} className="animate-fade-in-up">
          <Typography {...TitleProps} dangerouslySetInnerHTML={{ __html: title }} />
          {subtitle && <Subtitle>{subtitle}</Subtitle>}
          <Typography {...TextProps} dangerouslySetInnerHTML={text} />
        </Box>
        <CardGrid>
          {services.map((service, key) => (
            <ServiceCard
              {...ServiceItemProps}
              key={key}
              $featured={service.featured}
              className={`animate-fade-in-up animate-delay-${Math.min(key + 1, 5)}`}
            >
              <ServiceImage src={service.icon} alt={service.alt || ''} loading="lazy" />
              <Box
                px={{ _: '24px', md: '40px' }}
                pt={{ _: '28px', md: '40px' }}
                pb={{ _: '12px', md: '28px' }}
                display="flex"
                flexDirection="column"
                flex={1}
              >
                {service.badge && <CardBadge>{service.badge}</CardBadge>}
                <Typography {...ServiceTitleProps}>
                  {service.title}
                </Typography>
                {service.facts && (
                  <CardFacts>
                    {/* Chaque fait reste sur une ligne, seul le séparateur peut couper. */}
                    {service.facts.split(' · ').map((fact, i) => (
                      <React.Fragment key={fact}>
                        {i > 0 && ' · '}
                        <span style={{ whiteSpace: 'nowrap' }}>{fact}</span>
                      </React.Fragment>
                    ))}
                  </CardFacts>
                )}
                <Typography
                  {...ServiceTextProps}
                  dangerouslySetInnerHTML={service.text}
                />
                <CardFooter
                  type="button"
                  onClick={() => openModal(key)}
                >
                  En savoir plus
                  <span className="arrow">→</span>
                </CardFooter>
              </Box>
            </ServiceCard>
          ))}
        </CardGrid>
        {cta && (
          <Button
            {...CtaProps}
            {...cta}
            className="animate-fade-in-up"
            onClick={() => track('cta_calendly_click', { source: 'services_cta' })}
          >
            {cta.label}
          </Button>
        )}
        {ctaNote && <CtaNote>{ctaNote}</CtaNote>}
        {brochure && (
          <BrochureLink
            href={brochure.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('brochure_download', { source: 'services_cta' })}
          >
            {brochure.label}
          </BrochureLink>
        )}
      </Container>

      {openService && (
        <ModalOverlay onClick={() => setOpenIndex(null)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalCloseButton
              type="button"
              onClick={() => setOpenIndex(null)}
              aria-label="Fermer"
            >
              ×
            </ModalCloseButton>
            <ModalImage
              src={openService.icon}
              alt={openService.alt || openService.title}
              objectPosition={openService.details && openService.details.imagePosition}
            />
            <ModalBody>
              <ModalTitle>{openService.title}</ModalTitle>
              {openService.details && openService.details.longDescription ? (
                <ModalText>{openService.details.longDescription}</ModalText>
              ) : (
                <ModalText dangerouslySetInnerHTML={openService.text} />
              )}

              {openService.details && (openService.details.duration || openService.details.participants) && (
                <ModalInfoGrid>
                  {openService.details.duration && (
                    <ModalInfoChip>
                      <Clock width={16} height={16} />
                      {openService.details.duration}
                    </ModalInfoChip>
                  )}
                  {openService.details.participants && (
                    <ModalInfoChip>
                      <UsersAlt width={16} height={16} />
                      {openService.details.participants}
                    </ModalInfoChip>
                  )}
                </ModalInfoGrid>
              )}

              {openService.details && openService.details.partnership && (
                <>
                  <ModalSectionTitle>Partenariat</ModalSectionTitle>
                  <ModalNote>{openService.details.partnership}</ModalNote>
                </>
              )}

              {openService.details && openService.details.format && (
                <>
                  <ModalSectionTitle>Format</ModalSectionTitle>
                  <ModalNote>{openService.details.format}</ModalNote>
                </>
              )}

              {openService.details && openService.details.logistics && (
                <>
                  <ModalSectionTitle>Logistique</ModalSectionTitle>
                  <ModalNote>{openService.details.logistics}</ModalNote>
                </>
              )}

              {openService.details && openService.details.link && (
                <ModalLink
                  href={openService.details.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  En savoir plus sur le site officiel →
                </ModalLink>
              )}

              <ModalActions>
                <ModalCtaPrimary
                  href={`mailto:contact@decideetvous.com?subject=${encodeURIComponent(
                    `Demande de réservation : ${openService.title}`
                  )}`}
                  onClick={() =>
                    track('formation_book_click', { formation: openService.title })
                  }
                >
                  Réserver cette formation →
                </ModalCtaPrimary>
                <ModalCtaSecondary
                  href="https://github.com/Pinois/files/raw/main/Catalogue-DECIDE-2025.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    track('brochure_download', {
                      source: 'service_modal',
                      formation: openService.title,
                    })
                  }
                >
                  Télécharger la brochure ↓
                </ModalCtaSecondary>
              </ModalActions>
            </ModalBody>
          </ModalContent>
        </ModalOverlay>
      )}
    </Box>
  );
};

Services.propTypes = {
  /**
   * Name of container, can be used for anchors
   */
  name: PropTypes.string.isRequired,
  /**
   * Wrapper props
   * @See @pagerland/common/src/components/Box
   */
  WrapperProps: PropTypes.object,
  /**
   * Component container props
   * @See @pagerland/common/src/components/Container
   */
  ContainerProps: PropTypes.object,
  /**
   * Caption props
   * @See @pagerland/common/src/components/Box
   */
  CaptionProps: PropTypes.object,
  /**
   * Title text props
   * @See @pagerland/common/src/components/Typography
   */
  TitleProps: PropTypes.object,
  /**
   * Main text props
   * @See @pagerland/common/src/components/Typography
   */
  TextProps: PropTypes.object,
  /**
   * Props of services grid wrapper
   * @See @pagerland/common/src/components/Grid
   */
  GridProps: PropTypes.object,
  /**
   * Props of single service item
   * @See @pagerland/common/src/components/Box
   */
  ServiceItemProps: PropTypes.object,
  /**
   * Props of single service title
   * @See @pagerland/common/src/components/Typography
   */
  ServiceTitleProps: PropTypes.object,
  /**
   * Props of single service text
   * @See @pagerland/common/src/components/Typography
   */
  ServiceTextProps: PropTypes.object,
  /**
   * Props of button below grid
   * @See @pagerland/common/src/components/Button
   */
  CtaProps: PropTypes.object,
  /**
   * Title node of component
   */
  title: PropTypes.node,
  /**
   * Main description
   */
  text: PropTypes.node,
  /**
   * List of services
   */
  services: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.string,
      title: PropTypes.node,
      text: PropTypes.node,
    })
  ),
  /**
   * Cta button details
   */
  ctaNote: PropTypes.string,
  cta: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.node,
    })
  ),
};

Services.defaultProps = {
  WrapperProps: {
    py: {
      _: 56,
      md: 64,
      lg: 96,
    },
    position: 'relative',
    overflow: 'hidden',
  },
  ContainerProps: {
    textAlign: 'center',
  },
  CaptionProps: {
    mb: 5,
  },
  TitleProps: {
    as: 'h2',
    variant: 'h2',
    color: 'black',
    mb: 1,
    textAlign: 'center',
  },
  TextProps: {
    variant: 'body1',
    color: 'gray.1',
    maxWidth: 720,
    mx: 'auto',
    mb: 4,
  },
  GridProps: {
    gridTemplateColumns: {
      _: '1fr',
      md: 'repeat(2, 1fr)',
      lg: 'repeat(3, 1fr)',
    },
    gridGap: '40px',
    mb: 4,
    justifyItems: 'center',
  },
  ServiceTitleProps: {
    textAlign: 'center',
    as: 'h3',
    variant: 'h4',
    mb: 1,
    mt: 0,
    color: 'black',
  },
  ServiceTextProps: {
    color: 'gray.1',
    textAlign: 'center',
    variant: 'body2',
  },
  CtaProps: {
    textAlign: 'center',
    mx: 'auto',
    as: 'a',
  },
  ...data.services,
};

export default Services;
