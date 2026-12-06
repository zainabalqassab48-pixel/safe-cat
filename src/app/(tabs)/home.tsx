import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { cats, hosts, upcomingStay } from '../../data';
import { CatCard } from '../../components/CatCard';
import { CatFace, Icon } from '../../components/Drawings';
import { Muted, SectionTitle, Title } from '../../components/UI';
import { useAuth } from '../../lib/auth';
import { colors, fonts, radius } from '../../theme';

export default function Home() {
  const router = useRouter();
  const { profile } = useAuth();
  const host = hosts.find((h) => h.id === upcomingStay.hostId);

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={styles.page}>
        <View>
          <Muted style={{ fontSize: 14 }}>Hello{profile?.name ? `, ${profile.name}` : ' there'},</Muted>
          <Title>What does your cat need?</Title>
        </View>

        <View style={styles.row}>
          <Pressable onPress={() => router.push('/sitters')} style={[styles.bigCard, { backgroundColor: colors.blue }]} accessibilityRole="button">
            <Icon name="search" size={26} />
            <Text style={styles.bigTitle}>Find a cat sitter</Text>
            <Text style={styles.bigSub}>Trusted homes while you travel</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/adopt')} style={[styles.bigCard, { backgroundColor: colors.lightPink }]} accessibilityRole="button">
            <Icon name="heart" size={26} />
            <Text style={styles.bigTitle}>Adopt a cat</Text>
            <Text style={styles.bigSub}>Free to adopt, forever homes</Text>
          </Pressable>
        </View>

        <Pressable style={styles.banner} accessibilityRole="button" onPress={() => router.push('/profile')}>
          <Icon name="home" />
          <Text style={styles.bannerText}>Become a host and earn from home</Text>
        </Pressable>

        <View style={{ gap: 10 }}>
          <SectionTitle>Upcoming stay</SectionTitle>
          <Pressable style={styles.stay} onPress={() => host && router.push(`/host/${host.id}`)} accessibilityRole="button">
            <View style={styles.stayArt}><CatFace size={50} label={upcomingStay.catName} /></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.stayTitle}>{upcomingStay.catName} at {host?.name.split("'")[0]}'s home</Text>
              <Muted>{upcomingStay.dates} · {upcomingStay.city}</Muted>
            </View>
            <View style={styles.confirmed}><Text style={styles.confirmedText}>Confirmed</Text></View>
          </Pressable>
        </View>

        <View style={{ gap: 10 }}>
          <View style={styles.between}>
            <SectionTitle>Cats looking for a home</SectionTitle>
            <Text style={styles.link} onPress={() => router.push('/adopt')}>See all</Text>
          </View>
          <View style={[styles.row, { gap: 10 }]}>
            {cats.slice(0, 3).map((c) => <CatCard key={c.id} cat={c} small />)}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 20, gap: 16 },
  row: { flexDirection: 'row', gap: 12 },
  bigCard: { flex: 1, minHeight: 150, padding: 14, gap: 8, borderRadius: radius.lg, borderWidth: 2, borderColor: colors.ink },
  bigTitle: { fontFamily: fonts.title, fontSize: 19, color: colors.ink },
  bigSub: { fontFamily: fonts.bold, fontSize: 12.5, color: '#4E3A52' },
  banner: {
    flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: radius.md + 2,
    backgroundColor: colors.peach, borderWidth: 1.5, borderColor: '#EBC9A8',
  },
  bannerText: { flex: 1, fontFamily: fonts.extraBold, fontSize: 14, color: colors.ink },
  stay: {
    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, backgroundColor: colors.white,
    borderWidth: 1.5, borderColor: colors.border, borderRadius: 20,
  },
  stayArt: { width: 64, height: 64, borderRadius: 16, backgroundColor: colors.peach, alignItems: 'center', justifyContent: 'center' },
  stayTitle: { fontFamily: fonts.extraBold, fontSize: 15, color: colors.ink },
  confirmed: { backgroundColor: colors.mint, borderRadius: radius.pill, paddingVertical: 5, paddingHorizontal: 10 },
  confirmedText: { fontFamily: fonts.extraBold, fontSize: 12, color: colors.successText },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  link: { fontFamily: fonts.extraBold, fontSize: 13, color: colors.berry },
});
