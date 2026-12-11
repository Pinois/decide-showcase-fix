import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { transparentize } from 'polished';

import Box from '@pagerland/common/src/components/Box';
import Typography from '@pagerland/common/src/components/Typography';
import Container from '@pagerland/common/src/components/Container';
import Grid from '@pagerland/common/src/components/Grid';
import Button from '@pagerland/common/src/components/Button';

import Check from '@pagerland/icons/src/line/Check';
import Lightbulb from '@pagerland/icons/src/line/Lightbulb';

import { track } from '@pagerland/common/src/utils/track';

import data from '../../data';
import { colors } from '../../styles';
import { RoundedImage } from './styled.components';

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
  border: 1px solid ${colors.gray[5]};
  border-radius: 32px;
  box-shadow: 0 8px 24px ${transparentize(0.94, colors.primary)};
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 18px 40px ${transparentize(0.88, colors.primary)};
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

const ExpertiseRow = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
  color: ${colors.gray[1]};
  font-size: 18px;
  line-height: 1.6;
`;

const ExpertiseCheckCircle = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: ${transparentize(0.92, colors.primary)};

  svg {
    fill: ${colors.primary};
  }
`;

const HighlightCallout = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 32px;
  padding: 20px 24px;
  background-color: ${transparentize(0.92, colors.accent)};
  border-radius: 24px;
  color: ${colors.primary};
  font-size: 16px;
  font-weight: 600;
  line-height: 1.5;
`;

const HighlightIconCircle = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: ${transparentize(0.78, colors.accent)};

  svg {
    fill: ${colors.accent};
  }
`;

const About = ({
  name,
  title,
  text,
  services,
  expertise,
  cta,
  WrapperProps,
  ContainerProps,
  CaptionProps,
  TitleProps,
  TextProps,
  ServicesGridProps,
  ExpertiseContainerProps,
  ExpertiseCaptionProps,
  ExpertiseImageProps,
  ExpertiseImageWrapperProps,
  ExpertiseItemProps,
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

      <Grid {...ExpertiseContainerProps} className="animate-fade-in-up">
        <Box {...ExpertiseCaptionProps}>
          <Typography {...TitleProps}>{expertise.title}</Typography>
          <Box>
            {expertise.items && expertise.items.map((item, index) => (
              <ExpertiseRow key={index}>
                <ExpertiseCheckCircle>
                  <Check width={16} height={16} />
                </ExpertiseCheckCircle>
                <span>{item}</span>
              </ExpertiseRow>
            ))}
          </Box>
          {expertise.highlightText && (
            <HighlightCallout>
              <HighlightIconCircle>
                <Lightbulb width={20} height={20} />
              </HighlightIconCircle>
              <span>{expertise.highlightText}</span>
            </HighlightCallout>
          )}
        </Box>
        <Box {...ExpertiseImageWrapperProps}>
          <RoundedImage {...ExpertiseImageProps} {...expertise.image} />
        </Box>
      </Grid>

      <Box textAlign="center" mt="80px" mb="40px">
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
      </Box>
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
    mb: 4,
  },
  ServicesGridProps: {
    gridTemplateColumns: {
      _: '1fr',
      md: 'repeat(2, 1fr)',
      lg: 'repeat(3, 1fr)',
    },
    gridGap: '32px',
    mb: '120px',
    alignItems: 'stretch',
  },
  ExpertiseItemProps: {
    variant: 'body1',
    color: 'gray.1',
    mb: 2,
    textAlign: {
      _: 'center',
      lg: 'left',
    },
    lineHeight: 1.6,
  },
  ExpertiseContainerProps: {
    gridTemplateColumns: {
      _: '1fr',
      lg: '1fr 1fr',
    },
    gridGap: '48px',
    alignItems: 'center',
    mt: '80px',
    mb: '40px',
  },
  ExpertiseCaptionProps: {
    textAlign: {
      _: 'center',
      lg: 'left',
    },
  },
  ExpertiseImageWrapperProps: {
    display: 'flex',
    justifyContent: 'center',
  },
  ExpertiseImageProps: {
    maxWidth: '100%',
    width: '100%',
  },
  CtaProps: {
    as: 'a',
    variant: 'primary',
  },
  ...data.about,
};

export default About;
