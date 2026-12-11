import styled from 'styled-components';
import { colors } from '../../styles';

// Ligne principale : 8 colonnes sur ordinateur, 4 x 2 sur tablette et mobile.
// Ligne secondaire : 10 colonnes, puis 5 x 2.
export const LogoGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(${props => (props.$small ? 5 : 4)}, minmax(0, 1fr));
  gap: ${props => (props.$small ? '16px 20px' : '28px 24px')};
  align-items: center;
  max-width: ${props => (props.$small ? '960px' : 'none')};
  margin: 0 auto;
  padding: 0;
  list-style: none;

  @media (min-width: 1024px) {
    grid-template-columns: repeat(${props => (props.$small ? 10 : 8)}, minmax(0, 1fr));
    gap: ${props => (props.$small ? '24px' : '40px')};
  }
`;

export const LogoItem = styled.li`
  display: flex;
  justify-content: center;

  img {
    display: block;
    width: 100%;
    max-width: ${props => (props.$small ? '88px' : '150px')};
    height: ${props => (props.$small ? '32px' : '64px')};
    object-fit: contain;
    filter: grayscale(100%);
    opacity: ${props => (props.$small ? 0.6 : 0.85)};
    transition: filter 0.3s ease, opacity 0.3s ease;
  }

  a:hover img,
  a:focus-visible img {
    filter: grayscale(0%);
    opacity: 1;
  }

  @media (max-width: 767px) {
    img {
      height: ${props => (props.$small ? '28px' : '48px')};
    }
  }
`;

export const PartnerLink = styled.a`
  display: flex;
  justify-content: center;
  width: 100%;
  text-decoration: none;
  outline: none;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 4px;
    border-radius: 4px;
  }
`;

export const OthersText = styled.p`
  margin: 48px 0 20px;
  font-size: 15px;
  color: ${colors.gray[1]};
`;
