import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { colors } from '../theme';

const INK = colors.ink;

/** The cute cat face used across the app instead of photos (for now). */
export function CatFace({ size = 80, fur = '#FFD9A8', label = 'Cat' }: { size?: number; fur?: string; label?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" accessibilityLabel={label}>
      <Path d="M17 44 L22 8 L45 27 Z" fill={fur} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Path d="M83 44 L78 8 L55 27 Z" fill={fur} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Ellipse cx={50} cy={58} rx={38} ry={33} fill={fur} stroke={INK} strokeWidth={4} />
      <Circle cx={36} cy={55} r={5} fill={INK} />
      <Circle cx={64} cy={55} r={5} fill={INK} />
      <Path d="M45 65 L55 65 L50 71 Z" fill="#E2506F" />
      <Path
        d="M50 71 C48 77 42 77 40 74 M50 71 C52 77 58 77 60 74 M6 60 H27 M8 71 L27 67 M94 60 H73 M92 71 L73 67"
        fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round"
      />
    </Svg>
  );
}

/** Illustration of a host's home (sofa, window, plant, a cat on the sofa). */
export function HomeArt({ height = 110, bg = colors.peach, cat = '#FFD9A8' }: { height?: number; bg?: string; cat?: string }) {
  return (
    <Svg width="100%" height={height} viewBox="0 0 300 160" preserveAspectRatio="xMidYMid slice" accessibilityLabel="Host home">
      <Rect x={0} y={0} width={300} height={160} fill={bg} />
      <Rect x={0} y={122} width={300} height={38} fill="#FFFFFF" opacity={0.6} />
      <Rect x={190} y={22} width={70} height={56} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
      <Path d="M225 22 V78 M190 50 H260" stroke={INK} strokeWidth={3} />
      <Path d="M40 122 V92 C40 84 46 80 54 80 H146 C154 80 160 84 160 92 V122 Z" fill={colors.pink} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <Rect x={30} y={98} width={20} height={30} rx={8} fill={colors.pink} stroke={INK} strokeWidth={3} />
      <Rect x={150} y={98} width={20} height={30} rx={8} fill={colors.pink} stroke={INK} strokeWidth={3} />
      <G transform="translate(80 54) scale(0.42)">
        <Path d="M17 44 L22 8 L45 27 Z" fill={cat} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <Path d="M83 44 L78 8 L55 27 Z" fill={cat} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <Ellipse cx={50} cy={58} rx={38} ry={33} fill={cat} stroke={INK} strokeWidth={7} />
        <Circle cx={36} cy={55} r={6} fill={INK} />
        <Circle cx={64} cy={55} r={6} fill={INK} />
      </G>
      <Path d="M236 122 C236 104 250 100 252 88 M252 88 C262 92 266 102 258 108 M252 88 C242 90 238 98 244 104" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Rect x={236} y={112} width={32} height={14} rx={3} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
    </Svg>
  );
}

const ICONS = {
  home: 'M3 11 L12 4 L21 11 V20 H14 V14 H10 V20 H3 Z',
  search: 'M11 4 A7 7 0 1 1 10.99 4 Z M16 16 L21 21',
  heart: 'M12 20 C5 15 3 11 3 8 A4.5 4.5 0 0 1 12 6 A4.5 4.5 0 0 1 21 8 C21 11 19 15 12 20 Z',
  chat: 'M4 5 H20 V16 H10 L6 20 V16 H4 Z',
  user: 'M12 4 A4 4 0 1 1 11.99 4 Z M4 21 C4 16 8 14 12 14 C16 14 20 16 20 21',
  back: 'M15 5 L8 12 L15 19',
  pin: 'M12 21 C12 21 5 14.5 5 9.5 A7 7 0 0 1 19 9.5 C19 14.5 12 21 12 21 Z M12 7 A2.5 2.5 0 1 1 11.99 7 Z',
  calendar: 'M5 5 H19 A2 2 0 0 1 21 7 V19 A2 2 0 0 1 19 21 H5 A2 2 0 0 1 3 19 V7 A2 2 0 0 1 5 5 Z M3 10 H21 M8 3 V7 M16 3 V7',
  star: 'M12 3 L14.6 8.6 L20.6 9.2 L16 13.3 L17.4 19.3 L12 16.2 L6.6 19.3 L8 13.3 L3.4 9.2 L9.4 8.6 Z',
  check: 'M5 12 L10 17 L19 7',
  shield: 'M12 3 L20 6 V12 C20 16.5 16.5 19.8 12 21 C7.5 19.8 4 16.5 4 12 V6 Z M8.5 12 L11 14.5 L15.5 9.5',
  camera: 'M4 8 H8 L10 5 H14 L16 8 H20 V19 H4 Z M12 9.5 A3.5 3.5 0 1 1 11.99 9.5 Z',
  filter: 'M4 6 H20 M7 12 H17 M10 18 H14',
  plus: 'M12 5 V19 M5 12 H19',
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 22, color = INK }: { name: IconName; size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <Path d={ICONS[name]} />
    </Svg>
  );
}
