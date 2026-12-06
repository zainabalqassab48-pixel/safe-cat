import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ageLabel, cats, isKitten } from '../../data';
import { CatFace, Icon } from '../../components/Drawings';
import { KittenBadge, Muted, PrimaryButton, RoundButton, SectionTitle, Tag, Title } from '../../components/UI';
import { colors, fonts } from '../../theme';

const TAG_COLORS = [colors.mint, colors.blue, colors.peach, colors.lavender];

export default function CatProfile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const cat = cats.find((c) => c.id === id);

  if (!cat) return <Muted style={{ padding: 20 }}>Cat not found.</Muted>;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={[styles.hero, { backgroundColor: cat.bgColor }]}>
          {isKitten(cat) && <View style={{ position: 'absolute', left: 70, top: 56 }}><KittenBadge /></View>}
          <CatFace size={170} fur={cat.furColor} label={cat.name} />
          <SafeAreaView edges={['top']} style={styles.topButtons}>
            <RoundButton icon="back" label="Back" onPress={() => router.back()} />
            <RoundButton
              icon="heart"
              label={saved ? 'Remove from favorites' : 'Save to favorites'}
              color={saved ? colors.berry : colors.ink}
              onPress={() => setSaved((s) => !s)}
            />
          </SafeAreaView>
        </View>

        <View style={styles.body}>
          <View>
            <Title size={28}>{cat.name}</Title>
            <View style={styles.metaRow}>
              <Muted style={{ fontSize: 14 }}>{cat.gender} · {ageLabel(cat.ageMonths)} ·</Muted>
              <Icon name="pin" size={14} color={colors.muted} />
              <Muted style={{ fontSize: 14 }}>{cat.city}</Muted>
            </View>
          </View>

          <View style={styles.tags}>
            {cat.tags.map((t, i) => <Tag key={t} label={t} bg={TAG_COLORS[i % TAG_COLORS.length]} />)}
          </View>

          <View>
            <SectionTitle>About {cat.name}</SectionTitle>
            <Text style={styles.about}>{cat.about}</Text>
          </View>

          <View style={styles.lister}>
            <View style={styles.initial}><Text style={styles.initialText}>{cat.listedBy[0]}</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.listerName}>Listed by {cat.listedBy}</Text>
              <Muted style={{ fontSize: 12 }}>{cat.listedNote}</Muted>
            </View>
            <RoundButton icon="chat" label={`Message ${cat.listedBy}`} onPress={() => router.push('/messages')} />
          </View>
        </View>
      </ScrollView>

      <SafeAreaView edges={['bottom']} style={styles.bar}>
        <View>
          <Text style={styles.free}>Free to adopt</Text>
          <Muted style={{ fontSize: 12 }}>No fees for adopters</Muted>
        </View>
        <PrimaryButton
          label="Request to adopt"
          onPress={() => Alert.alert('Request sent', `${cat.listedBy} will review your request. (Saved in a later step.)`)}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { height: 270, borderBottomLeftRadius: 36, borderBottomRightRadius: 36, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 20 },
  topButtons: { position: 'absolute', left: 16, right: 16, top: 12, flexDirection: 'row', justifyContent: 'space-between' },
  body: { padding: 20, paddingTop: 16, gap: 12 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  about: { marginTop: 4, fontFamily: fonts.body, fontSize: 14, lineHeight: 21, color: '#4E3A52' },
  lister: {
    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, backgroundColor: colors.white,
    borderWidth: 1.5, borderColor: colors.border, borderRadius: 18,
  },
  initial: { width: 44, height: 44, borderRadius: 999, backgroundColor: colors.lightPink, alignItems: 'center', justifyContent: 'center' },
  initialText: { fontFamily: fonts.title, fontSize: 18, color: colors.ink },
  listerName: { fontFamily: fonts.extraBold, fontSize: 14, color: colors.ink },
  bar: {
    position: 'absolute', left: 0, right: 0, bottom: 0, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', gap: 12, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 14,
    backgroundColor: colors.white, borderTopWidth: 1.5, borderTopColor: colors.border,
  },
  free: { fontFamily: fonts.extraBold, fontSize: 17, color: colors.ink },
});
