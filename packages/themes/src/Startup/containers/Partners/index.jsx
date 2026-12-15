import React from 'react';
import PropTypes from 'prop-types';
import Box from '@pagerland/common/src/components/Box';
import Typography from '@pagerland/common/src/components/Typography';
import Container from '@pagerland/common/src/components/Container';
import { track } from '@pagerland/common/src/utils/track';
import data from '../../data';
import { LogoGrid, LogoItem, PartnerLink, OthersText } from './styled.components';

/*
 * Bande de logos clients, fixe (plus de carrousel) : une ligne principale de
 * 8 logos, puis une phrase et une petite ligne pour les autres organisations.
 */
const Partners = ({ name, title, partners, othersText, others, WrapperProps, ContainerProps, TitleProps }) => {
  const renderLogos = (list, listName, small) => (
    <LogoGrid $small={small}>
      {list.map((partner) => (
        <LogoItem key={partner.name} $small={small}>
          <PartnerLink
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('partner_click', { partner: partner.name, list: listName })}
          >
            <img src={partner.logo} alt={partner.name} loading="lazy" />
          </PartnerLink>
        </LogoItem>
      ))}
    </LogoGrid>
  );

  return (
    <Box name={name} {...WrapperProps}>
      <Container {...ContainerProps}>
        {title && <Typography {...TitleProps} dangerouslySetInnerHTML={{ __html: title }} />}
        {renderLogos(partners, 'main', false)}
        {othersText && <OthersText>{othersText}</OthersText>}
        {others && others.length > 0 && renderLogos(others, 'secondary', true)}
      </Container>
    </Box>
  );
};

const partnerShape = PropTypes.shape({
  name: PropTypes.string,
  logo: PropTypes.string,
  url: PropTypes.string,
});

Partners.propTypes = {
  name: PropTypes.string.isRequired,
  WrapperProps: PropTypes.object,
  ContainerProps: PropTypes.object,
  TitleProps: PropTypes.object,
  title: PropTypes.node,
  partners: PropTypes.arrayOf(partnerShape),
  othersText: PropTypes.node,
  others: PropTypes.arrayOf(partnerShape),
};

Partners.defaultProps = {
  WrapperProps: {
    py: {
      _: 64,
      lg: 100,
    },
  },
  ContainerProps: {
    textAlign: 'center',
  },
  TitleProps: {
    as: 'h2',
    variant: 'h2',
    color: 'black',
    mb: 5,
  },
  ...data.partners,
};

export default Partners;
