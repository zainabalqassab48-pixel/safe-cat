import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { FEES, hosts } from '../../data';
import { HomeArt, Icon, IconName } from '../../components/Drawings';
import { Muted, PrimaryButton, RoundButton, Title } from '../../components/UI';
import { colors, fonts } from '../../theme';

const DETAIL_ICONS: IconName[] = ['home', 'heart', 'check', 'camera'];

export default function HostProfile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const host = hosts.find((h) => h.id === id);

  if (!host) return <Muted style={{ padding: 20 }}>Host not found.</Muted>;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View>
          <HomeArt height={230} bg={host.bgColor} cat={host.catColor} />
          <SafeAreaView edges={['top']} style={styles.backWrap}>
            <RoundButton icon="back" label="Back" onPress={() => router.back()} />
          </SafeAreaView>
        </View>

        <View style={styles.body}>
          <View>
            <Title>{host.name}</Title>
            <View style={styles.metaRow}>
              <Icon name="pin" size={15} color={colors.muted} /><Muted>{host.city}</Muted>
              <Icon name="star" size={15} color={colors.star} /><Muted>{host.rating.toFixed(1)} · {host.stays} stays</Muted>
            </View>
          </View>

          {host.verified && (
            <View style={styles.verified}>
              <Icon name="shield" size={18} color={colors.successText} />
              <Text style={styles.verifiedText}>Verified host · ID and home checked</Text>
            </View>
          )}

          <Text style={styles.about}>{host.about}</Text>

          <View style={styles.grid}>
            {host.details.map((d, i) => (
              <View key={d} style={styles.detail}>
                <Icon name={DETAIL_ICONS[i % DETAIL_ICONS.length]} size={18} color={colors.berry} />
                <Text style={styles.detailText}>{d}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.about}><Text style={styles.bold}>House rules:</Text> {host.rules}</Text>
          <Muted>Cats stay at the host's home. You drop your cat off.</Muted>
        </View>
      </ScrollView>

      <SafeAreaView edges={['bottom']} style={styles.bar}>
        <View>
          <Text style={styles.price}>{host.pricePerNight} SR <Text style={styles.night}>/ night</Text></Text>
          <Muted style={{ fontSize: 12 }}>+ {FEES.booking} SR Safe Cat fee</Muted>
        </View>
        <PrimaryButton
          label="Request booking"
          onPress={() => Alert.alert('Booking request sent', `${host.name.split("'")[0]} will reply soon. (Bookings are saved in a later step.)`)}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  backWrap: { position: 'absolute', left: 16, top: 12 },
  body: { padding: 20, paddingTop: 16, gap: 12 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  verified: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.mint, borderRadius: 14, padding: 10 },
  verifiedText: { fontFamily: fonts.extraBold, fontSize: 13, color: colors.successText },
  about: { fontFamily: fonts.body, fontSize: 14, lineHeight: 21, color: '#4E3A52' },
  bold: { fontFamily: fonts.extraBold, color: colors.ink },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  detail: {
    width: '48.5%', flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10,
    backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.border, borderRadius: 14,
  },
  detailText: { flex: 1, fontFamily: fonts.extraBold, fontSize: 13, color: colors.ink },
  bar: {
    position: 'absolute', left: 0, right: 0, bottom: 0, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', gap: 12, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 14,
    backgroundColor: colors.white, borderTopWidth: 1.5, borderTopColor: colors.border,
  },
  price: { fontFamily: fonts.extraBold, fontSize: 20, color: colors.berry },
  night: { fontSize: 13, color: colors.muted },
});
