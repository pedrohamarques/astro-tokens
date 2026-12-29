import { camelCase } from './helpers';
import type { Model, ShadowValue } from './model';
import type { Token } from './types';

// 1rem is 16px.
const toNumber = (value: string) => parseFloat(value);
const toRem = (value: string) => (toNumber(value) === 0 ? '0' : `${toNumber(value) / 16}rem`);
const round = (value: number) => Math.round(value * 100) / 100;

const mapValues = <T, R>(object: Record<string, T>, toValue: (value: T, name: string) => R) =>
  Object.fromEntries(Object.entries(object).map(([name, value]) => [name, toValue(value, name)]));

// font.size.16 becomes fontSize16, and font.lineHeight.125 becomes lineHeight125.
function typographyName([, group, step]: string[]) {
  const prefix = ['lineHeight', 'letterSpacing'].includes(group) ? group : `font ${group}`;
  return camelCase(`${prefix} ${step}`);
}

const typography = (model: Model, toValue: (token: Token, group: string) => string | number) =>
  Object.fromEntries(model.font.tokens.map((token) => [typographyName(token.path), toValue(token, token.path[1])]));

const WEIGHT_NAMES: Record<number, string> = {
  300: 'Light',
  400: 'Regular',
  500: 'Medium',
  600: 'SemiBold',
  700: 'Bold',
};

function parseColor(color: string) {
  const [r, g, b, alpha = 1] = color.match(/[\d.]+/g)!.map(Number);
  const hex = [r, g, b].map((channel) => channel.toString(16).padStart(2, '0')).join('');
  return { color: `#${hex}`, opacity: alpha };
}

const boxShadow = ({ offsetX, offsetY, blur, spread, color }: ShadowValue) =>
  `${offsetX} ${offsetY} ${blur} ${spread} ${color}`;

// React Native: unitless numbers, absolute line height and letter spacing, one font family per weight.
function native(model: Model) {
  return {
    colors: model.colors,
    sizes: mapValues(model.sizes, toNumber),
    radius: mapValues(model.radius, toNumber),
    borders: mapValues(model.borders, toNumber),
    typography: typography(model, (token, group) => (group === 'size' ? toNumber(token.$value) : token.$value)),
    shadows: mapValues(model.shadows, (shadow, name) => {
      const { color, opacity } = parseColor(shadow.color);
      return {
        shadowColor: color,
        shadowOffset: { width: toNumber(shadow.offsetX), height: toNumber(shadow.offsetY) },
        shadowOpacity: opacity,
        // A CSS blur radius is about twice the iOS shadow radius.
        shadowRadius: toNumber(shadow.blur) / 2,
        elevation: model.elevations[name],
        boxShadow: boxShadow(shadow),
      };
    }),
    textStyles: mapValues(model.textStyles, (style) => {
      const fontSize = toNumber(style.fontSize);
      return {
        fontFamily: `${style.fontFamily}-${WEIGHT_NAMES[style.fontWeight]}`,
        fontSize,
        lineHeight: round(fontSize * style.lineHeight),
        letterSpacing: round(fontSize * style.letterSpacing),
      };
    }),
    gradients: mapValues(model.gradients, (stops) => ({
      colors: stops.map((stop) => stop.color),
      locations: stops.map((stop) => stop.position),
    })),
    durations: mapValues(model.durations, toNumber),
    // The control points of a cubic Bezier curve: x1, y1, x2, y2.
    easing: model.easing,
    opacity: model.opacity,
    zIndex: model.zIndex,
    themes: model.themes,
  };
}

// Web: values with units.
function web(model: Model) {
  const fontStack = (family: string) => `'${family}', sans-serif`;
  const em = (ratio: number) => (ratio === 0 ? '0' : `${ratio}em`);

  return {
    colors: model.colors,
    sizes: mapValues(model.sizes, toRem),
    radius: model.radius,
    borders: model.borders,
    typography: typography(model, (token, group) => {
      if (group === 'size') return toRem(token.$value);
      if (group === 'family') return fontStack(token.$value);
      if (group === 'letterSpacing') return em(token.$value);
      return token.$value;
    }),
    shadows: mapValues(model.shadows, boxShadow),
    textStyles: mapValues(model.textStyles, (style) => ({
      fontFamily: fontStack(style.fontFamily),
      fontSize: toRem(style.fontSize),
      fontWeight: style.fontWeight,
      lineHeight: style.lineHeight,
      letterSpacing: em(style.letterSpacing),
    })),
    // Bottom left to top right, as the icons draw it.
    gradients: mapValues(
      model.gradients,
      (stops) =>
        `linear-gradient(to top right, ${stops.map((stop) => `${stop.color} ${stop.position * 100}%`).join(', ')})`
    ),
    durations: model.durations,
    easing: mapValues(model.easing, (points) => `cubic-bezier(${points.join(', ')})`),
    opacity: model.opacity,
    zIndex: model.zIndex,
    themes: model.themes,
  };
}

export { native, web };
