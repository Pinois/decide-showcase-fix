import styled from 'styled-components';
import { transparentize } from 'polished';
import Box from '@pagerland/common/src/components/Box';
import { colors } from '../../styles';

export const MemberCard = styled(Box)`
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 12px;
  transition: transform 0.2s ease-out;

  &:hover {
    transform: translateY(-4px);
  }
`;

export const MemberImageWrapper = styled(Box)`
  width: 100%;
  aspect-ratio: 1 / 1;
  margin-bottom: 24px;
  border-radius: 48px;
  overflow: hidden;
  background-color: ${colors.gray[5]};
  box-shadow: 0 12px 28px ${transparentize(0.84, colors.primary)};

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }

  /* Téléphone : portrait 4:5 de 320 px au plus, centré. */
  @media (max-width: 599px) {
    max-width: 320px;
    aspect-ratio: 4 / 5;
    margin-left: auto;
    margin-right: auto;
    border-radius: 32px;
  }
`;

export const RoleChip = styled.span`
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background-color: ${transparentize(0.88, colors.accent)};
  color: ${colors.accent};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 16px;
`;

export const Description = styled.p`
  margin: 0 0 24px 0;
  color: ${colors.gray[1]};
  font-size: 15px;
  line-height: 1.6;
  text-align: center;
`;

export const SocialActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: auto;
`;

export const SocialIconLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid ${transparentize(0.78, colors.primary)};
  color: ${colors.gray[1]};
  text-decoration: none;
  transition: color 0.15s ease-out, background-color 0.15s ease-out, border-color 0.15s ease-out;

  svg {
    display: block;
    fill: currentColor;
  }

  &:hover {
    color: white;
    background-color: ${colors.primary};
    border-color: ${colors.primary};
  }
`;
