import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { CITIES, City, hosts } from '../../data';
import { HomeArt, Icon } from '../../components/Drawings';
import { Chip, Muted, Tag, Title, card } from '../../components/UI';
import { colors, fonts, radius } from '../../theme';

export default function Sitters() {
  const router = useRouter();
  const [city, setCity] = useState<City>('Qatif');
  const results = hosts.filter((h) => h.city === city);

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={styles.page}>
        <Title size={24}>Find a cat sitter</Title>

        <View style={styles.row}>
          {CITIES.map((c) => <Chip key={c} label={c} selected={c === city} onPress={() => setCity(c)} />)}
        </View>

        <View style={styles.row}>
          <View style={styles.picker}><Icon name="calendar" size={18} /><Text style={styles.pickerText}>12 – 15 Jan</Text></View>
          <View style={styles.picker}><Icon name="heart" size={18} /><Text style={styles.pickerText}>Luna · 1 cat</Text></View>
        </View>

        <Muted>{results.length} {results.length === 1 ? 'host' : 'hosts'} available in {city}</Muted>

        {results.map((h) => (
          <Pressable key={h.id} style={card} onPress={() => router.push(`/host/${h.id}`)} accessibilityRole="button" accessibilityLabel={h.name}>
            <HomeArt height={104} bg={h.bgColor} cat={h.catColor} />
            <View style={{ padding: 14, paddingTop: 10, gap: 6 }}>
              <View style={styles.between}>
                <Text style={styles.name}>{h.name}</Text>
                <Text style={styles.price}>{h.pricePerNight} SR<Text style={styles.night}> / night</Text></Text>
              </View>
              <View style={[styles.row, { gap: 4, alignItems: 'center' }]}>
                <Icon name="star" size={14} color={colors.star} />
                <Muted>{h.rating.toFixed(1)} · {h.stays} stays · {h.city}</Muted>
              </View>
              <View style={[styles.row, { gap: 6 }]}>{h.tags.map((t) => <Tag key={t} label={t} />)}</View>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 20, gap: 12 },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  picker: {
    flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 46, paddingHorizontal: 12,
    backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.border, borderRadius: radius.sm + 2,
  },
  pickerText: { fontFamily: fonts.extraBold, fontSize: 13.5, color: colors.ink },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 },
  name: { flex: 1, fontFamily: fonts.extraBold, fontSize: 16, color: colors.ink },
  price: { fontFamily: fonts.extraBold, fontSize: 15, color: colors.berry },
  night: { fontSize: 12, color: colors.muted },
});
