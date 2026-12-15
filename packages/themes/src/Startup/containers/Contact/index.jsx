import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { transparentize } from 'polished';

import Box from '@pagerland/common/src/components/Box';
import Container from '@pagerland/common/src/components/Container';
import { Form, Formik } from 'formik';
import Input from '@pagerland/common/src/components/Formik/Input';
import Button from '@pagerland/common/src/components/Button';

import { track } from '@pagerland/common/src/utils/track';

import { colors } from '../../styles';
import data from '../../data';

// Mélange des variantes 2b et 2d de docs/contact-idees-2.html :
// fond beige très clair, pas de carte, formulaire à gauche à champs soulignés,
// appel découverte et Marion à droite (et en premier sur téléphone).
const Section = styled(Box)`
  background-color: ${transparentize(0.93, colors.accent)};
`;

const Grid = styled.div`
  display: grid;
  gap: 56px;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: 96px;
    align-items: center;
  }
`;

const FormCol = styled.div`
  order: 2;

  @media (min-width: 1024px) {
    order: 0;
  }

  /* Champs soulignés : on remplace la boîte du composant Input par une ligne. */
  && label + div {
    background: none;
    border-radius: 0;
    box-shadow: inset 0 -1.5px 0 ${transparentize(0.7, colors.primary)};
  }

  && label + div:hover {
    box-shadow: inset 0 -1.5px 0 ${transparentize(0.5, colors.primary)};
  }

  && .focused label + div {
    box-shadow: inset 0 -2px 0 ${colors.primary};
  }

  && .error label + div {
    box-shadow: inset 0 -2px 0 ${colors.error};
  }

  && input,
  && textarea {
    padding-left: 0;
    padding-right: 0;
    color: ${colors.primary};
  }

  && textarea {
    min-height: 120px;
  }
`;

const FormTitle = styled.h3`
  margin: 0 0 24px;
  font-size: 22px;
  color: ${colors.primary};
`;

// Seul bouton du formulaire : plein, bleu nuit (l'orange reste à « Réserver un appel »),
// pleine largeur et 48 px de haut sur téléphone.
const SendLink = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  margin-top: 28px;
  padding: 0 32px;
  font-family: inherit;
  font-size: 16px;
  font-weight: 700;
  color: white;
  background-color: ${colors.primary};
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.15s ease-out, color 0.15s ease-out, transform 0.15s ease-out;

  @media (max-width: 599px) {
    width: 100%;
  }

  &:hover {
    background-color: color-mix(in oklch, ${colors.primary} 85%, white);
  }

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

  /* Envoi en cours : couleurs dédiées plutôt qu'une opacité. */
  &:disabled {
    color: ${colors.gray[2]};
    background-color: ${colors.gray[5]};
    cursor: default;
    transform: none;
  }

  &:disabled span {
    transform: none;
  }
`;

const Title = styled.h2`
  margin: 0 0 12px;
  font-size: 30px;
  line-height: 1.25;
  color: ${colors.primary};

  @media (min-width: 768px) {
    font-size: 40px;
  }
`;

const Lead = styled.p`
  margin: 0 0 28px;
  font-size: 17px;
  line-height: 1.6;
  color: ${colors.gray[1]};
`;

const Facts = styled.ul`
  margin: 28px 0;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 10px;
    color: ${colors.primary};
  }

  li::before {
    content: '✓';
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    font-size: 12px;
    font-weight: 700;
    background-color: ${transparentize(0.8, colors.accent)};
  }
`;

const Person = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding-top: 20px;
  border-top: 1px solid ${transparentize(0.85, colors.primary)};

  img {
    width: 64px;
    height: 64px;
    flex-shrink: 0;
    border-radius: 50%;
    object-fit: cover;
    object-position: center 20%;
  }

  p {
    margin: 0;
    font-size: 14px;
    color: ${colors.gray[1]};
  }

  b {
    display: block;
    font-size: 16px;
    color: ${colors.primary};
  }
`;

const Contact = ({ name, mailer, cta, WrapperProps }) => (
  <Section name={name} {...WrapperProps}>
    <Container>
      <Grid>
        <FormCol className="animate-fade-in-up animate-delay-2">
          <FormTitle>{mailer.title}</FormTitle>
          <Formik
            validationSchema={mailer.validationSchema}
            onSubmit={mailer.onSubmit}
            initialValues={mailer.fields.reduce(
              (acc, field) => ({
                ...acc,
                [field.name]: field.initialValue,
              }),
              { message: '' },
            )}
          >
            {({ isSubmitting }) => (
              <Form name="contact" method="POST" data-netlify={true}>
                {mailer.fields.map((field) => (
                  <Input key={field.name} name={field.name} {...field} />
                ))}
                <Input multiline name="message" label="Message" placeholder="Votre message" />
                <SendLink type="submit" disabled={isSubmitting}>
                  {mailer.cta} <span>→</span>
                </SendLink>
              </Form>
            )}
          </Formik>
        </FormCol>

        <div className="animate-fade-in-up animate-delay-1">
          <Title>{cta.title}</Title>
          <Lead>{cta.text}</Lead>
          <Button
            as="a"
            variant="accent"
            href={cta.button.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('cta_calendly_click', { source: 'contact_cta' })}
          >
            {cta.button.label}
          </Button>
          <Facts>
            {cta.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </Facts>
          {cta.person && (
            <Person>
              <img src={cta.person.photo} alt={cta.person.name} />
              <p>
                <b>{cta.person.label}</b>
                {cta.person.role}
              </p>
            </Person>
          )}
        </div>
      </Grid>
    </Container>
  </Section>
);

Contact.propTypes = {
  name: PropTypes.string.isRequired,
  WrapperProps: PropTypes.object,
  cta: PropTypes.shape({
    title: PropTypes.node,
    text: PropTypes.node,
    features: PropTypes.arrayOf(PropTypes.string),
    button: PropTypes.shape({ label: PropTypes.node, href: PropTypes.string }),
    person: PropTypes.shape({
      name: PropTypes.string,
      label: PropTypes.string,
      role: PropTypes.string,
      photo: PropTypes.string,
    }),
  }),
  mailer: PropTypes.shape({
    title: PropTypes.node,
    cta: PropTypes.node,
    validationSchema: PropTypes.object,
    onSubmit: PropTypes.func,
    fields: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string.isRequired,
        type: PropTypes.string,
        placeholder: PropTypes.string,
        initialValue: PropTypes.string,
      }),
    ),
  }),
};

Contact.defaultProps = {
  WrapperProps: {
    py: {
      _: 56,
      md: 80,
      lg: 112,
    },
  },
  ...data.contact,
};

export default Contact;
