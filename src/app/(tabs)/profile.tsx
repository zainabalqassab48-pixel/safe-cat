import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { CatFace, Icon, IconName } from '../../components/Drawings';
import { Muted, Tag, Title } from '../../components/UI';
import { useAuth, Role } from '../../lib/auth';
import { colors, fonts, radius } from '../../theme';

const ROLE_LABELS: Record<Role, { label: string; bg: string }> = {
  owner: { label: 'Cat owner', bg: colors.blue },
  host: { label: 'Host', bg: colors.peach },
  adopter: { label: 'Adopter', bg: colors.lightPink },
};

const ITEMS: { label: string; icon: IconName; bg: string; to?: '/list-cat' }[] = [
  { label: 'My cats', icon: 'heart', bg: colors.lightPink },
  { label: 'Become a host', icon: 'home', bg: colors.peach },
  { label: 'My bookings', icon: 'calendar', bg: colors.blue },
  { label: 'List a cat for adoption', icon: 'plus', bg: colors.mint, to: '/list-cat' },
];

export default function Profile() {
  const router = useRouter();
  const { session, profile, signOut } = useAuth();

  const logOut = () =>
    Alert.alert('Log out?', 'You can log back in any time.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: () => signOut() },
    ]);

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.header}>
          <View style={styles.avatar}><CatFace size={56} label="Profile picture" /></View>
          <View style={{ flex: 1 }}>
            <Title size={22}>{profile?.name || 'My profile'}</Title>
            <Muted>{session?.user.email}{profile?.city ? ` · ${profile.city}` : ''}</Muted>
          </View>
        </View>

        {!!profile?.roles.length && (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 6 }}>
            {profile.roles.map((r) => <Tag key={r} label={ROLE_LABELS[r]?.label ?? r} bg={ROLE_LABELS[r]?.bg} />)}
          </View>
        )}

        {ITEMS.map((it) => (
          <Pressable
            key={it.label}
            style={styles.item}
            accessibilityRole="button"
            onPress={() => (it.to ? router.push(it.to) : Alert.alert(it.label, 'Coming in the next build steps.'))}
          >
            <View style={[styles.icon, { backgroundColor: it.bg }]}><Icon name={it.icon} size={20} /></View>
            <Text style={styles.itemText}>{it.label}</Text>
          </Pressable>
        ))}

        <Pressable style={styles.item} accessibilityRole="button" onPress={logOut}>
          <View style={[styles.icon, { backgroundColor: colors.lavender }]}><Icon name="back" size={20} /></View>
          <Text style={styles.itemText}>Log out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 20, gap: 10 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 6 },
  avatar: { width: 72, height: 72, borderRadius: 999, backgroundColor: colors.peach, alignItems: 'center', justifyContent: 'center' },
  item: {
    flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingHorizontal: 12,
    backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.border, borderRadius: radius.md,
  },
  icon: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  itemText: { fontFamily: fonts.extraBold, fontSize: 15, color: colors.ink },
});
