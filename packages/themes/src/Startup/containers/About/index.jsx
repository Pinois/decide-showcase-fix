import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { transparentize } from 'polished';

import Box from '@pagerland/common/src/components/Box';
import Typography from '@pagerland/common/src/components/Typography';
import Container from '@pagerland/common/src/components/Container';
import Grid from '@pagerland/common/src/components/Grid';
import Button from '@pagerland/common/src/components/Button';

import { track } from '@pagerland/common/src/utils/track';

import data from '../../data';
import { cardBorder, cardLift, colors, shadows } from '../../styles';

import Background from './Background';

// Cartes claires numérotées (piste A de docs/about-idees.html).
const ServiceCard = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 40px 32px 32px;
  text-align: left;
  background-color: white;
  border: ${cardBorder};
  border-radius: 32px;
  box-shadow: ${shadows.card};
  transition: transform 0.2s ease-out, box-shadow 0.2s ease-out;

  &:hover {
    transform: ${cardLift};
    box-shadow: ${shadows.cardHover};
  }

  @media (max-width: 450px) {
    padding: 32px 24px 24px;
  }
`;

const CardNumber = styled.span`
  font-size: 56px;
  font-weight: 700;
  line-height: 1;
  color: ${colors.accent};
`;

const CardIcon = styled.span`
  position: absolute;
  top: 40px;
  right: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: ${transparentize(0.65, colors.secondary)};

  svg {
    fill: ${colors.primary};
  }

  @media (max-width: 450px) {
    top: 32px;
    right: 24px;
  }
`;

const CardTitle = styled.h3`
  margin: 20px 0 8px;
  font-size: 20px;
  line-height: 1.35;
  font-weight: 700;
  color: ${colors.primary};
`;

const CardText = styled.p`
  margin: 0 0 24px;
  font-size: 16px;
  line-height: 1.6;
  color: ${colors.gray[1]};
`;

const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: auto 0 0;
  padding: 20px 0 0;
  list-style: none;
  border-top: 1px solid ${colors.gray[5]};

  li {
    padding: 4px 12px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 700;
    color: ${colors.primary};
    background-color: ${transparentize(0.86, colors.accent)};
  }
`;

// Ligne de faits sous le titre (même style que les cartes formations).
const CardFacts = styled.p`
  margin: 0 0 16px;
  font-size: 14px;
  color: ${colors.gray[1]};
`;

// Bloc méthode (piste 4) : photo d'équipe en fond sous un voile bleu nuit dense,
// pour garder le texte blanc lisible quelle que soit la zone de la photo.
const MethodBlock = styled.div`
  position: relative;
  z-index: 0;
  overflow: hidden;
  margin: 96px 0 40px;
  padding: 48px 24px;
  border-radius: 32px;
  text-align: center;
  color: white;
  background: ${colors.primary} url(${(props) => props.$image}) center / cover no-repeat;

  /* Sur le voile bleu nuit, l'anneau de focus passe en orange. */
  a:focus-visible {
    outline-color: ${colors.accent};
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background-color: ${transparentize(0.12, colors.primary)};
  }

  @media (min-width: 768px) {
    padding: 80px 64px;
  }
`;

const MethodTitle = styled.h2`
  margin: 0 0 40px;
  font-size: 28px;
  line-height: 1.3;
  color: white;

  @media (min-width: 768px) {
    font-size: 40px;
    margin-bottom: 56px;
  }
`;

const MethodSteps = styled.ol`
  display: grid;
  gap: 28px;
  margin: 0 0 48px;
  padding: 0;
  list-style: none;
  text-align: left;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 48px;
  }

  li {
    padding-top: 20px;
    border-top: 2px solid ${transparentize(0.75, 'white')};
  }

  .num {
    display: block;
    margin-bottom: 12px;
    font-size: 40px;
    font-weight: 700;
    line-height: 1;
    color: ${colors.accent};
  }

  h3 {
    margin: 0 0 6px;
    font-size: 20px;
    color: white;
  }

  p {
    margin: 0;
    font-size: 16px;
    line-height: 1.6;
    color: ${transparentize(0.12, 'white')};
  }
`;

const CtaNote = styled.p`
  margin: 12px 0 0;
  font-size: 14px;
  color: ${transparentize(0.2, 'white')};
`;

const About = ({
  name,
  title,
  text,
  services,
  method,
  cta,
  ctaNote,
  WrapperProps,
  ContainerProps,
  CaptionProps,
  TitleProps,
  TextProps,
  ServicesGridProps,
  CtaProps,
}) => (
  <Box name={name} {...WrapperProps}>
    <Background />
    <Container {...ContainerProps}>
      <Box {...CaptionProps} className="animate-fade-in-up">
        <Typography {...TitleProps} dangerouslySetInnerHTML={{ __html: title }} />
        <Typography {...TextProps} dangerouslySetInnerHTML={text} />
      </Box>

      <Grid {...ServicesGridProps}>
        {services.map((service, key) => {
          const Icon = service.icon;
          return (
            <ServiceCard
              key={key}
              className={`animate-fade-in-up animate-delay-${key + 1}`}
            >
              <CardNumber>{String(key + 1).padStart(2, '0')}</CardNumber>
              {Icon && (
                <CardIcon>
                  <Icon width={24} height={24} />
                </CardIcon>
              )}
              <CardTitle>{service.title}</CardTitle>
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
              <CardText>{service.description}</CardText>
              <Tags>
                {service.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </Tags>
            </ServiceCard>
          );
        })}
      </Grid>

      <MethodBlock $image={method.image && method.image.src} className="animate-fade-in-up">
        <MethodTitle>{method.title}</MethodTitle>
        <MethodSteps>
          {method.steps.map((step, i) => (
            <li key={step.label}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.label}</h3>
              <p>{step.text.charAt(0).toUpperCase() + step.text.slice(1)}</p>
            </li>
          ))}
        </MethodSteps>
        <Button
          {...CtaProps}
          {...cta}
          onClick={() => {
            if (cta.href && cta.href.includes('calendly.com')) {
              track('cta_calendly_click', { source: 'about_cta' });
            }
          }}
        >
          {cta.label}
        </Button>
        {ctaNote && <CtaNote>{ctaNote}</CtaNote>}
      </MethodBlock>
    </Container>
  </Box>
);

About.propTypes = {
  name: PropTypes.string.isRequired,
  WrapperProps: PropTypes.object,
  ContainerProps: PropTypes.object,
  ImageWrapperProps: PropTypes.object,
  ImageProps: PropTypes.object,
  CaptionProps: PropTypes.object,
  ValuesProps: PropTypes.object,
  TitleProps: PropTypes.object,
  TextProps: PropTypes.object,
  CtaProps: PropTypes.object,
  img: PropTypes.object,
  title: PropTypes.node,
  text: PropTypes.node,
  cta: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.node,
    })
  ),
  SecondContainerProps: PropTypes.object,
  SecondImageWrapperProps: PropTypes.object,
  SecondCaptionProps: PropTypes.object,
};

About.defaultProps = {
  WrapperProps: {
    overflow: {
      _: 'hidden',
      sm: 'visible',
    },
    position: 'relative',
    py: {
      _: 56,
      md: 64,
      lg: 96,
    },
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
    mb: 4,
  },
  TextProps: {
    variant: 'body1',
    color: 'gray.1',
    maxWidth: 720,
    mx: 'auto',
    mb: 4,
  },
  ServicesGridProps: {
    gridTemplateColumns: {
      _: '1fr',
      md: 'repeat(2, 1fr)',
      lg: 'repeat(3, 1fr)',
    },
    gridGap: '32px',
    mb: 0,
    alignItems: 'stretch',
  },
  CtaProps: {
    as: 'a',
    variant: 'accent',
  },
  ...data.about,
};

export default About;
