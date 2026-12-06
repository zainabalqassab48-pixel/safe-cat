import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Cat, ageLabel, isKitten } from '../data';
import { colors, fonts } from '../theme';
import { CatFace, Icon } from './Drawings';
import { KittenBadge, card } from './UI';

/** A cat card used on Home (small) and Adopt (grid). */
export function CatCard({ cat, small }: { cat: Cat; small?: boolean }) {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => router.push(`/cat/${cat.id}`)}
      accessibilityRole="button"
      accessibilityLabel={`${cat.name}, ${isKitten(cat) ? 'kitten' : 'adult'}`}
      style={[card, { flex: 1 }]}
    >
      <View style={[styles.art, { height: small ? 82 : 104, backgroundColor: cat.bgColor }]}>
        {isKitten(cat) && <KittenBadge />}
        <CatFace size={small ? 62 : 78} fur={cat.furColor} label={cat.name} />
      </View>
      <View style={{ padding: small ? 8 : 10, gap: 1 }}>
        <Text style={styles.name}>{cat.name}</Text>
        <Text style={styles.meta}>
          {small ? `${ageLabel(cat.ageMonths)} · ${cat.city}` : `${cat.gender} · ${ageLabel(cat.ageMonths)}`}
        </Text>
        {!small && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
            <Icon name="pin" size={12} color={colors.muted} />
            <Text style={styles.meta}>{cat.city}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  art: { alignItems: 'center', justifyContent: 'center' },
  name: { fontFamily: fonts.extraBold, fontSize: 15, color: colors.ink },
  meta: { fontFamily: fonts.bold, fontSize: 12, color: colors.muted },
});
