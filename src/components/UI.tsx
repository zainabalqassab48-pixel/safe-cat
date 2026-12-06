import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, fonts, radius } from '../theme';
import { Icon } from './Drawings';

export function Title({ children, size = 26 }: { children: ReactNode; size?: number }) {
  return <Text style={[styles.title, { fontSize: size }]}>{children}</Text>;
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

export function Muted({ children, style }: { children: ReactNode; style?: object }) {
  return <Text style={[styles.muted, style]}>{children}</Text>;
}

export function PrimaryButton({ label, onPress, style }: { label: string; onPress: () => void; style?: ViewStyle }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [styles.button, pressed && { transform: [{ scale: 0.97 }] }, style]}>
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

export function Chip({ label, selected, onPress, bg }: { label: string; selected?: boolean; onPress?: () => void; bg?: string }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      style={[styles.chip, selected ? styles.chipOn : null, { backgroundColor: bg ?? (selected ? colors.lightPink : colors.white) }]}
    >
      <Text style={styles.chipText}>{label}</Text>
    </Pressable>
  );
}

export function Tag({ label, bg = colors.lavender }: { label: string; bg?: string }) {
  return (
    <View style={[styles.tag, { backgroundColor: bg }]}>
      <Text style={styles.tagText}>{label}</Text>
    </View>
  );
}

export function KittenBadge() {
  return (
    <View style={styles.kitten}>
      <Text style={styles.kittenText}>Kitten</Text>
    </View>
  );
}

export function BackHeader({ title }: { title: string }) {
  const router = useRouter();
  return (
    <View style={styles.backRow}>
      <RoundButton icon="back" label="Back" onPress={() => router.back()} />
      <Title size={24}>{title}</Title>
    </View>
  );
}

export function RoundButton({ icon, label, onPress, color }: { icon: 'back' | 'heart' | 'filter' | 'chat'; label: string; onPress: () => void; color?: string }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={styles.round}>
      <Icon name={icon} size={22} color={color} />
    </Pressable>
  );
}

export const card: ViewStyle = {
  backgroundColor: colors.white,
  borderWidth: 1.5,
  borderColor: colors.border,
  borderRadius: radius.lg,
  overflow: 'hidden',
};

const styles = StyleSheet.create({
  title: { fontFamily: fonts.title, color: colors.ink },
  sectionTitle: { fontFamily: fonts.title, fontSize: 19, color: colors.ink },
  muted: { fontFamily: fonts.bold, fontSize: 13, color: colors.muted },
  button: {
    minHeight: 52, paddingHorizontal: 22, alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.pink, borderWidth: 2, borderColor: colors.ink, borderRadius: radius.pill,
  },
  buttonText: { fontFamily: fonts.title, fontSize: 18, color: colors.ink },
  chip: { paddingVertical: 7, paddingHorizontal: 14, borderRadius: radius.pill, borderWidth: 1.5, borderColor: colors.border },
  chipOn: { borderWidth: 2, borderColor: colors.ink },
  chipText: { fontFamily: fonts.extraBold, fontSize: 13, color: colors.ink },
  tag: { paddingVertical: 4, paddingHorizontal: 11, borderRadius: radius.pill },
  tagText: { fontFamily: fonts.extraBold, fontSize: 12, color: colors.ink },
  kitten: {
    position: 'absolute', left: 8, top: 8, backgroundColor: colors.white,
    borderWidth: 1.5, borderColor: colors.ink, borderRadius: radius.pill, paddingHorizontal: 9, paddingVertical: 2,
  },
  kittenText: { fontFamily: fonts.extraBold, fontSize: 11, color: colors.ink },
  backRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  round: {
    width: 44, height: 44, borderRadius: radius.pill, backgroundColor: colors.white,
    borderWidth: 1.5, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
});
