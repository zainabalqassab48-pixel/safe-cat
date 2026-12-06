import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { CITIES, City, FEES } from '../data';
import { CatFace, Icon } from '../components/Drawings';
import { BackHeader, Chip, KittenBadge, Muted, PrimaryButton } from '../components/UI';
import { colors, fonts, radius } from '../theme';

const HEALTH = ['Vaccinated', 'Spayed / neutered', 'Litter trained'];

export default function ListCat() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [years, setYears] = useState('');
  const [months, setMonths] = useState('');
  const [gender, setGender] = useState<'Female' | 'Male'>('Female');
  const [city, setCity] = useState<City>('Qatif');
  const [health, setHealth] = useState<string[]>(['Vaccinated']);
  const [about, setAbout] = useState('');

  const totalMonths = (parseInt(years, 10) || 0) * 12 + (parseInt(months, 10) || 0);
  const hasAge = years !== '' || months !== '';
  const kitten = hasAge && totalMonths < 12; // under 1 year = kitten

  const toggleHealth = (h: string) =>
    setHealth((list) => (list.includes(h) ? list.filter((x) => x !== h) : [...list, h]));

  const post = () => {
    if (!name.trim() || !hasAge) {
      Alert.alert('Almost there', "Please add the cat's name and age.");
      return;
    }
    Alert.alert(
      `Post ${name.trim()}'s ad?`,
      `The ad posting fee is ${FEES.adoptionAd} SR. Online payment is added in a later step.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Post ad', onPress: () => router.back() },
      ],
    );
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
        <BackHeader title="List a cat for adoption" />

        <View style={styles.row}>
          <Pressable style={styles.addPhoto} accessibilityRole="button" onPress={() => Alert.alert('Photos', 'Photo upload comes with Supabase Storage.')}>
            <Icon name="camera" size={26} color={colors.berry} />
            <Text style={styles.addPhotoText}>Add photos</Text>
          </Pressable>
          <View style={styles.preview}>
            {kitten && <KittenBadge />}
            <CatFace size={66} label="Cat photo preview" />
          </View>
        </View>

        <Field label="Cat name" value={name} onChange={setName} placeholder="e.g. Mishmish" />
        <View style={styles.row}>
          <View style={{ flex: 1 }}><Field label="Age (years)" value={years} onChange={setYears} placeholder="0" numeric /></View>
          <View style={{ flex: 1 }}><Field label="Age (months)" value={months} onChange={setMonths} placeholder="4" numeric /></View>
        </View>
        <Muted style={{ fontSize: 12, marginTop: -6 }}>
          {hasAge ? (kitten ? 'This cat will show as a kitten.' : 'This cat will show as an adult.') : 'Under 1 year shows as a kitten.'}
        </Muted>

        <Text style={styles.label}>Gender</Text>
        <View style={styles.row}>
          {(['Female', 'Male'] as const).map((g) => <Chip key={g} label={g} selected={g === gender} onPress={() => setGender(g)} />)}
        </View>

        <Text style={styles.label}>City</Text>
        <View style={styles.row}>
          {CITIES.map((c) => <Chip key={c} label={c} selected={c === city} onPress={() => setCity(c)} />)}
        </View>

        <Text style={styles.label}>Health</Text>
        <View style={[styles.row, { flexWrap: 'wrap', gap: 6 }]}>
          {HEALTH.map((h) => {
            const on = health.includes(h);
            return (
              <Pressable key={h} onPress={() => toggleHealth(h)} accessibilityRole="checkbox" accessibilityState={{ checked: on }} style={styles.check}>
                <View style={[styles.box, on && { backgroundColor: colors.berry, borderColor: colors.berry }]}>
                  {on && <Icon name="check" size={12} color={colors.white} />}
                </View>
                <Text style={styles.checkText}>{h}</Text>
              </Pressable>
            );
          })}
        </View>

        <Field label="About the cat" value={about} onChange={setAbout} placeholder="Personality, habits, why you're rehoming…" multiline />
      </ScrollView>

      <SafeAreaView edges={['bottom']} style={styles.bar}>
        <View style={styles.feeRow}>
          <View>
            <Text style={styles.feeTitle}>Ad posting fee</Text>
            <Muted style={{ fontSize: 12 }}>Adopters pay nothing</Muted>
          </View>
          <Text style={styles.fee}>{FEES.adoptionAd} SR</Text>
        </View>
        <PrimaryButton label={`Pay ${FEES.adoptionAd} SR and post ad`} onPress={post} />
      </SafeAreaView>
    </SafeAreaView>
  );
}

function Field({ label, value, onChange, placeholder, numeric, multiline }: {
  label: string; value: string; onChange: (v: string) => void; placeholder: string; numeric?: boolean; multiline?: boolean;
}) {
  return (
    <View style={{ gap: 5 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={(v) => onChange(numeric ? v.replace(/[^0-9]/g, '') : v)}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        keyboardType={numeric ? 'number-pad' : 'default'}
        multiline={multiline}
        accessibilityLabel={label}
        style={[styles.input, multiline && { height: 80, paddingTop: 10, textAlignVertical: 'top' }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { padding: 20, gap: 12, paddingBottom: 180 },
  row: { flexDirection: 'row', gap: 10 },
  addPhoto: {
    flex: 1, height: 92, borderWidth: 2, borderStyle: 'dashed', borderColor: '#D9BFCB', borderRadius: 18,
    backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', gap: 4,
  },
  addPhotoText: { fontFamily: fonts.extraBold, fontSize: 12.5, color: colors.muted },
  preview: { width: 92, height: 92, borderRadius: 18, backgroundColor: colors.peach, alignItems: 'center', justifyContent: 'center' },
  label: { fontFamily: fonts.extraBold, fontSize: 13, color: colors.ink },
  input: {
    height: 44, paddingHorizontal: 12, borderWidth: 1.5, borderColor: '#D9BFCB', borderRadius: radius.sm,
    backgroundColor: colors.white, fontFamily: fonts.body, fontSize: 14, color: colors.ink,
  },
  check: {
    flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 7, paddingHorizontal: 12,
    backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.border, borderRadius: radius.pill,
  },
  box: { width: 16, height: 16, borderRadius: 4, borderWidth: 1.5, borderColor: colors.muted, alignItems: 'center', justifyContent: 'center' },
  checkText: { fontFamily: fonts.extraBold, fontSize: 12.5, color: colors.ink },
  bar: {
    position: 'absolute', left: 0, right: 0, bottom: 0, gap: 10, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 12,
    backgroundColor: colors.white, borderTopWidth: 1.5, borderTopColor: colors.border,
  },
  feeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  feeTitle: { fontFamily: fonts.extraBold, fontSize: 14, color: colors.ink },
  fee: { fontFamily: fonts.extraBold, fontSize: 20, color: colors.berry },
});
