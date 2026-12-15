import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { transparentize } from 'polished';

import Box from '@pagerland/common/src/components/Box';
import Container from '@pagerland/common/src/components/Container';

import { track } from '@pagerland/common/src/utils/track';

import data from '../../data';
import { cardBorder, colors, shadows } from '../../styles';

// Variante 4a de docs/agenda-idees-2.html : colonne bleu nuit à gauche,
// une ligne par formation à droite, avec son propre lien d'action.
const Panel = styled.div`
  display: grid;
  overflow: hidden;
  border-radius: 24px;
  border: ${cardBorder};
  background-color: white;
  box-shadow: ${shadows.card};

  @media (min-width: 1024px) {
    grid-template-columns: 380px 1fr;
  }
`;

const Side = styled.div`
  padding: 40px 28px;
  background-color: ${colors.primary};
  color: white;

  /* Sur fond bleu nuit, l'anneau de focus passe en orange. */
  a:focus-visible {
    outline-color: ${colors.accent};
  }

  @media (min-width: 768px) {
    padding: 56px 48px;
  }
`;

const Kicker = styled.h2`
  margin: 0 0 8px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: ${colors.accent};
`;

const Heading = styled.p`
  margin: 0 0 16px;
  font-size: 30px;
  font-weight: 700;
  line-height: 1.25;
  color: white;

  @media (min-width: 768px) {
    font-size: 36px;
  }
`;

const Summary = styled.p`
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: ${transparentize(0.18, 'white')};
`;

const InfoList = styled.dl`
  margin: 28px 0 0;

  div {
    padding: 12px 0;
    border-top: 1px solid ${transparentize(0.82, 'white')};
  }

  dt {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: ${transparentize(0.4, 'white')};
  }

  dd {
    margin: 0;
    font-size: 15px;
  }

  a {
    color: white;
    text-decoration: none;
    border-bottom: 1px solid ${transparentize(0.5, colors.accent)};
  }
`;

const Rows = styled.ul`
  margin: 0;
  padding: 8px 28px;
  list-style: none;

  @media (min-width: 768px) {
    padding: 16px 48px;
  }
`;

const Row = styled.li`
  display: grid;
  gap: 8px;
  padding: 24px 0;
  border-bottom: 1px solid ${colors.gray[5]};
  text-align: left;

  &:last-child {
    border-bottom: 0;
  }

  @media (min-width: 768px) {
    grid-template-columns: 150px 1fr auto;
    gap: 32px;
    align-items: center;
  }
`;

const When = styled.div`
  color: ${colors.accent};
  line-height: 1.2;

  b {
    display: block;
    font-size: 22px;
  }

  span {
    font-size: 14px;
  }
`;

// Pas encore de date : une pastille discrète, le titre de la session reste en avant.
const DatePill = styled.span`
  justify-self: start;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
  white-space: nowrap;
  background-color: rgba(0, 48, 61, 0.06);
  color: ${colors.gray[1]};
`;

const RowTitle = styled.h3`
  margin: 0 0 4px;
  font-size: 18px;
  line-height: 1.35;
  color: ${colors.primary};
`;

const RowText = styled.p`
  margin: 0;
  font-size: 15px;
  line-height: 1.6;
  color: ${colors.gray[1]};
`;

const RowMeta = styled.p`
  margin: 6px 0 0;
  font-size: 13px;
  color: ${colors.gray[1]};
`;

const RowLink = styled.a`
  justify-self: start;
  display: inline-block;
  padding: 12px 4px;
  margin: -12px -4px;
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
  text-decoration: none;
  color: ${(props) => (props.$accent ? colors.accent : colors.primary)};

  transition: transform 0.15s ease-out;

  span {
    display: inline-block;
    transition: transform 0.15s ease-out;
  }

  &:hover span {
    transform: translateX(4px);
  }

  &:active {
    transform: scale(0.97);
  }
`;

const isUpcoming = (session) => {
  if (!session.endDate) return true;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(session.endDate) >= today;
};

const Agenda = ({
  name,
  title,
  heading,
  text,
  sessions,
  sessionCtaLabel,
  sessionCtaHref,
  info,
  notifyLabel,
  notifyEmail,
  contact,
  WrapperProps,
}) => {
  const upcoming = sessions.filter(isUpcoming);
  // Aucune date à venir : on montre toutes les thématiques, sans date.
  const noDates = upcoming.length === 0;
  const rows = noDates ? sessions : upcoming;

  return (
    <Box name={name} {...WrapperProps}>
      <Container>
        <Panel className="animate-fade-in-up">
          <Side>
            <Kicker>{title}</Kicker>
            <Heading>{heading}</Heading>
            <Summary dangerouslySetInnerHTML={text} />
            <InfoList>
              <div>
                <dt>Lieu</dt>
                <dd>{info.location}</dd>
              </div>
              <div>
                <dt>Groupe</dt>
                <dd>{info.group}</dd>
              </div>
              {contact && (
                <div>
                  <dt>{contact.label}</dt>
                  <dd>
                    {contact.name},{' '}
                    <a
                      href={`mailto:${contact.email}`}
                      onClick={() =>
                        track('mailto_click', { source: 'agenda', address: contact.email })
                      }
                    >
                      {contact.email}
                    </a>
                  </dd>
                </div>
              )}
            </InfoList>
          </Side>

          <Rows>
            {rows.map((session) => (
              <Row key={session.title}>
                {noDates ? (
                  <DatePill>Dates à venir</DatePill>
                ) : (
                  <When>
                    <b>
                      {session.days} {session.month.toLowerCase()}
                    </b>
                    <span>{session.year}</span>
                  </When>
                )}
                <div>
                  <RowTitle>{session.title}</RowTitle>
                  <RowText>{session.summary}</RowText>
                  <RowMeta>
                    {info.location} · {info.places}
                  </RowMeta>
                </div>
                {noDates ? (
                  <RowLink
                    href={`mailto:${notifyEmail}?subject=${encodeURIComponent(
                      `Prochaines dates : ${session.title}`
                    )}`}
                    onClick={() =>
                      track('mailto_click', { source: 'agenda_notify', address: notifyEmail })
                    }
                  >
                    {notifyLabel} <span>→</span>
                  </RowLink>
                ) : (
                  <RowLink
                    $accent
                    href={session.href || sessionCtaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      track('agenda_session_click', {
                        month: session.month,
                        year: session.year,
                      })
                    }
                  >
                    {sessionCtaLabel} <span>→</span>
                  </RowLink>
                )}
              </Row>
            ))}
          </Rows>
        </Panel>
      </Container>
    </Box>
  );
};

Agenda.propTypes = {
  name: PropTypes.string.isRequired,
  WrapperProps: PropTypes.object,
  title: PropTypes.node,
  heading: PropTypes.node,
  text: PropTypes.object,
  sessions: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string,
      summary: PropTypes.string,
      month: PropTypes.string,
      year: PropTypes.string,
      days: PropTypes.string,
      endDate: PropTypes.string,
      href: PropTypes.string,
    })
  ),
  sessionCtaLabel: PropTypes.string,
  sessionCtaHref: PropTypes.string,
  info: PropTypes.shape({
    location: PropTypes.string,
    group: PropTypes.string,
    places: PropTypes.string,
  }),
  notifyLabel: PropTypes.string,
  notifyEmail: PropTypes.string,
  contact: PropTypes.shape({
    label: PropTypes.string,
    name: PropTypes.string,
    email: PropTypes.string,
  }),
};

Agenda.defaultProps = {
  WrapperProps: {
    py: {
      _: 56,
      md: 64,
      lg: 80,
    },
    position: 'relative',
  },
  ...data.agenda,
};

export default Agenda;
