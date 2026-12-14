import { css } from 'styled-components';
import { variant } from '@pagerland/common/src/utils';

import { transparentize } from 'polished';
import { borderRadius, colors } from '../../styles';
import Typography from '../Typography';

export default {
  main: css`
    ${Typography.main};
    ${Typography.variants.button2};

    padding: 11px 48px 12px;
    white-space: normal;
    text-align: center;
    border-radius: ${borderRadius.large}px;

    @media (max-width: 480px) {
      padding: 11px 24px 12px;
    }
    transition: background-color 0.15s ease-out, color 0.15s ease-out, box-shadow 0.15s ease-out,
      transform 0.15s ease-out;

    &:focus-visible {
      outline: 2px solid ${colors.primary};
      outline-offset: 2px;
    }

    &:active {
      transform: scale(0.97);
    }

    ${variant({
      prop: 'variant',
      scale: 'Button.variants',
    })}
    ${variant({
      prop: 'size',
      scale: 'Button.sizes',
    })}
    ${variant({
      prop: 'disabled',
      scale: 'Button.disabled',
    })}
  `,
  variants: {
    default: css`
      color: ${colors.primary};
      background: transparent;
      box-shadow: none;

      &:hover {
        color: ${colors.shades.primary[1]};
      }

      &:active {
        color: ${colors.shades.primary[2]};
      }
    `,
    ...['primary', 'secondary', 'accent'].reduce(
      (variants, color) => ({
        ...variants,
        [color]: css`
          color: ${colors.gray[7]};
          background: ${colors[color]};
          box-shadow: 0 24px 32px ${transparentize(0.86, colors[color])};

          &:hover {
            background: color-mix(in oklch, ${colors[color]} 88%, black);
          }

          &:active {
            background: color-mix(in oklch, ${colors[color]} 80%, black);
            box-shadow: none;
          }
        `,
      }),
      {},
    ),
  },
  sizes: {
    small: css`
      padding: 6px 48px 7px;
      border-radius: ${borderRadius.normal}px;
      ${Typography.variants.button};
    `,
    large: css`
      padding: 15px 48px;
      ${Typography.variants.button1};
      border-radius: ${borderRadius.xLarge}px;
    `,
  },
  disabled: {
    true: css`
      color: ${props => (props.variant === 'default' ? colors.gray[4] : colors.gray[7])} !important;
      cursor: default;
      background-color: ${props =>
        props.variant === 'default' ? colors.gray[6] : colors.gray[5]} !important;
      box-shadow: none !important;
    `,
  },
};
