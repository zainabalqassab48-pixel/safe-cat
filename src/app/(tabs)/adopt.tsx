import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FEES, cats, isKitten } from '../../data';
import { CatCard } from '../../components/CatCard';
import { Icon } from '../../components/Drawings';
import { Chip, Muted, Title } from '../../components/UI';
import { colors, fonts, radius } from '../../theme';

type Filter = 'All' | 'Kittens' | 'Adults';

export default function Adopt() {
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>('All');

  const shown = cats.filter((c) =>
    filter === 'All' ? true : filter === 'Kittens' ? isKitten(c) : !isKitten(c),
  );

  // Put cats in rows of two for the grid.
  const rows: (typeof cats)[] = [];
  for (let i = 0; i < shown.length; i += 2) rows.push(shown.slice(i, i + 2));

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={styles.page}>
        <View>
          <Title>Adopt a cat</Title>
          <Muted>Free to adopt · no fees for adopters</Muted>
        </View>

        <View style={styles.row}>
          {(['All', 'Kittens', 'Adults'] as Filter[]).map((f) => (
            <Chip key={f} label={f} selected={f === filter} onPress={() => setFilter(f)} />
          ))}
        </View>
        <Muted style={{ fontSize: 12, marginTop: -4 }}>Kittens are under 1 year old; adults are 1 year and up.</Muted>

        <Pressable style={styles.banner} onPress={() => router.push('/list-cat')} accessibilityRole="button">
          <Icon name="heart" size={20} />
          <Text style={styles.bannerText}>Need to rehome a cat? Post an ad</Text>
          <Text style={styles.fee}>{FEES.adoptionAd} SR</Text>
        </Pressable>

        {rows.map((pair, i) => (
          <View key={i} style={{ flexDirection: 'row', gap: 12 }}>
            {pair.map((c) => <CatCard key={c.id} cat={c} />)}
            {pair.length === 1 && <View style={{ flex: 1 }} />}
          </View>
        ))}
        {shown.length === 0 && <Muted>No cats here yet.</Muted>}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 20, gap: 12 },
  row: { flexDirection: 'row', gap: 8 },
  banner: {
    flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44, paddingHorizontal: 14, paddingVertical: 10,
    backgroundColor: colors.peach, borderWidth: 1.5, borderColor: '#EBC9A8', borderRadius: radius.md,
  },
  bannerText: { flex: 1, fontFamily: fonts.extraBold, fontSize: 13.5, color: colors.ink },
  fee: { fontFamily: fonts.extraBold, fontSize: 12.5, color: colors.berry },
});
