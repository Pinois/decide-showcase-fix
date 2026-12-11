import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { transparentize } from 'polished';

import Box from '@pagerland/common/src/components/Box';
import Typography from '@pagerland/common/src/components/Typography';
import Container from '@pagerland/common/src/components/Container';
import Grid from '@pagerland/common/src/components/Grid';

import Linkedin from '@pagerland/icons/src/monochrome/Linkedin';
import EnvelopeAlt from '@pagerland/icons/src/line/EnvelopeAlt';

import data from '../../data';
import { colors } from '../../styles';
import Background from '../Pricing/Background';
import {
  MemberCard,
  MemberImageWrapper,
  RoleChip,
  Description,
  SocialActions,
  SocialIconLink,
} from './styled.components';

// Ligne discrète en bas de section, avec un lien vers le conseil d'administration du pied de page.
const AsblNote = styled.p`
  margin: 48px 0 0;
  font-size: 14px;
  color: ${colors.gray[1]};

  a {
    color: ${colors.primary};
    font-weight: 700;
    text-decoration: none;
    white-space: nowrap;
    border-bottom: 1px solid ${transparentize(0.6, colors.accent)};
  }

  a:hover {
    border-bottom-color: ${colors.accent};
  }
`;

const Team = ({
  name,
  title,
  text,
  members,
  asblNote,
  asblLink,
  WrapperProps,
  ContainerProps,
  CaptionProps,
  TitleProps,
  TextProps,
  TeamGridProps,
  MemberNameProps,
}) => (
  <Box name={name} {...WrapperProps}>
    <Background />
    <Container {...ContainerProps}>
      <Box {...CaptionProps} className="animate-fade-in-up">
        <Typography {...TitleProps} dangerouslySetInnerHTML={{ __html: title }} />
        <Typography {...TextProps} dangerouslySetInnerHTML={text} />
      </Box>

      <Grid {...TeamGridProps}>
        {members.map((member, index) => (
          <MemberCard
            key={index}
            className={`animate-fade-in-up animate-delay-${Math.min(index + 1, 5)}`}
          >
            <MemberImageWrapper>
              <img
                src={member.image.src}
                alt={member.name}
              />
            </MemberImageWrapper>
            <Typography {...MemberNameProps}>{member.name}</Typography>
            <RoleChip>{member.position}</RoleChip>
            <Description>{member.description}</Description>
            <SocialActions>
              {member.email && (
                <SocialIconLink
                  href={`mailto:${member.email}`}
                  aria-label={`Envoyer un mail à ${member.name}`}
                >
                  <EnvelopeAlt width={20} height={20} />
                </SocialIconLink>
              )}
              <SocialIconLink
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Profil LinkedIn de ${member.name}`}
              >
                <Linkedin width={22} height={22} />
              </SocialIconLink>
            </SocialActions>
          </MemberCard>
        ))}
      </Grid>
      {asblNote && (
        <AsblNote>
          {asblNote}{' '}
          {asblLink && <a href={asblLink.href}>{asblLink.label} →</a>}
        </AsblNote>
      )}
    </Container>
  </Box>
);

Team.propTypes = {
  name: PropTypes.string.isRequired,
  WrapperProps: PropTypes.object,
  ContainerProps: PropTypes.object,
  CaptionProps: PropTypes.object,
  TitleProps: PropTypes.object,
  TextProps: PropTypes.object,
  TeamGridProps: PropTypes.object,
  MemberNameProps: PropTypes.object,
  title: PropTypes.node,
  text: PropTypes.node,
  members: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string,
      position: PropTypes.string,
      description: PropTypes.string,
      linkedin: PropTypes.string,
      image: PropTypes.object,
    })
  ),
};

Team.defaultProps = {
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
    mb: 3,
  },
  TextProps: {
    variant: 'body1',
    color: 'gray.1',
    maxWidth: 760,
    mx: 'auto',
    mb: 4,
  },
  TeamGridProps: {
    gridTemplateColumns: {
      _: '1fr',
      md: 'repeat(2, 1fr)',
      lg: 'repeat(3, 1fr)',
    },
    gridGap: '32px',
    alignItems: 'stretch',
  },
  MemberNameProps: {
    as: 'h3',
    variant: 'h4',
    color: 'black',
    mb: 2,
  },
  ...data.team,
};

export default Team;
