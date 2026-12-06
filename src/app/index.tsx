// Welcome screen: sign up or log in with email and password (Supabase Auth).
import { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Redirect } from 'expo-router';
import { CITIES, City } from '../data';
import { CatFace, Icon, IconName } from '../components/Drawings';
import { Chip, Muted, PrimaryButton, Title } from '../components/UI';
import { useAuth, Role } from '../lib/auth';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { colors, fonts, radius } from '../theme';

const ROLES: { id: Role; label: string; icon: IconName; bg: string }[] = [
  { id: 'owner', label: 'Find a sitter for my cat', icon: 'search', bg: colors.blue },
  { id: 'host', label: 'Host cats at my home', icon: 'home', bg: colors.peach },
  { id: 'adopter', label: 'Adopt a cat', icon: 'heart', bg: colors.lightPink },
];

export default function Welcome() {
  const { session, loading } = useAuth();
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [roles, setRoles] = useState<Role[]>(['owner']);
  const [name, setName] = useState('');
  const [city, setCity] = useState<City>('Qatif');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  if (loading) {
    return <View style={styles.center}><ActivityIndicator color={colors.berry} /></View>;
  }
  if (session) return <Redirect href="/home" />;

  const toggle = (id: Role) => setRoles((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]));

  const submit = async () => {
    if (!isSupabaseConfigured) {
      Alert.alert('Supabase not set up', 'Add your Supabase URL and publishable key to the .env file, then restart with: npx expo start -c');
      return;
    }
    if (!email.trim() || password.length < 6) {
      Alert.alert('Almost there', 'Enter your email and a password of at least 6 characters.');
      return;
    }
    setBusy(true);
    if (mode === 'signup') {
      if (roles.length === 0) {
        setBusy(false);
        Alert.alert('Pick at least one', 'Choose what you want to use Safe Cat for.');
        return;
      }
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { data: { name: name.trim() || null, city, roles } }, // saved into your profile
      });
      setBusy(false);
      if (error) return Alert.alert('Could not sign up', error.message);
      if (!data.session) {
        Alert.alert('Check your email', 'We sent you a link to confirm your account. Confirm it, then log in here.');
        setMode('login');
      }
      // If there is a session, the app moves to Home automatically.
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      setBusy(false);
      if (error) Alert.alert('Could not log in', error.message);
    }
  };

  const signup = mode === 'signup';

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={{ paddingBottom: 32 }} keyboardShouldPersistTaps="handled">
      <View style={styles.hero}>
        <SafeAreaView edges={['top']} style={{ alignItems: 'center', gap: 6 }}>
          <CatFace size={104} label="Safe Cat mascot" />
          <Text style={styles.logo}>Safe Cat</Text>
        </SafeAreaView>
      </View>

      <View style={styles.body}>
        <View>
          <Title size={25}>{signup ? 'A safe home for every cat' : 'Welcome back'}</Title>
          <Muted style={{ fontSize: 14, marginTop: 6 }}>
            {signup
              ? 'Find a trusted cat sitter in Qatif, Dammam and Khobar, or give a cat a forever home.'
              : 'Log in to see your cats, bookings and adoption requests.'}
          </Muted>
        </View>

        {signup && (
          <>
            <Text style={styles.label}>I'm here to…</Text>
            {ROLES.map((r) => {
              const on = roles.includes(r.id);
              return (
                <Pressable
                  key={r.id}
                  onPress={() => toggle(r.id)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: on }}
                  style={[styles.role, { backgroundColor: r.bg }, on && styles.roleOn]}
                >
                  <Icon name={r.icon} />
                  <Text style={styles.roleText}>{r.label}</Text>
                  <View style={[styles.box, on && { backgroundColor: colors.white }]}>
                    {on && <Icon name="check" size={16} color={colors.berry} />}
                  </View>
                </Pressable>
              );
            })}

            <Text style={styles.label}>Your name</Text>
            <TextInput value={name} onChangeText={setName} placeholder="e.g. Sara" placeholderTextColor={colors.muted} style={styles.input} accessibilityLabel="Your name" />

            <Text style={styles.label}>City</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {CITIES.map((c) => <Chip key={c} label={c} selected={c === city} onPress={() => setCity(c)} />)}
            </View>
          </>
        )}

        <Text style={styles.label}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          placeholderTextColor={colors.muted}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          style={styles.input}
          accessibilityLabel="Email"
        />
        <Text style={styles.label}>Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="At least 6 characters"
          placeholderTextColor={colors.muted}
          secureTextEntry
          autoCapitalize="none"
          autoComplete={signup ? 'new-password' : 'current-password'}
          style={styles.input}
          accessibilityLabel="Password"
        />

        {busy ? (
          <View style={[styles.center, { minHeight: 52 }]}><ActivityIndicator color={colors.berry} /></View>
        ) : (
          <PrimaryButton label={signup ? 'Create account' : 'Log in'} onPress={submit} />
        )}

        <Text style={styles.switch}>
          {signup ? 'Already have an account? ' : 'New to Safe Cat? '}
          <Text style={styles.link} onPress={() => setMode(signup ? 'login' : 'signup')}>
            {signup ? 'Log in' : 'Create an account'}
          </Text>
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  hero: {
    backgroundColor: colors.lightPink, borderBottomLeftRadius: 40, borderBottomRightRadius: 40,
    paddingTop: 24, paddingBottom: 28, alignItems: 'center',
  },
  logo: { fontFamily: fonts.title, fontSize: 34, color: colors.ink },
  body: { padding: 24, gap: 12 },
  label: { fontFamily: fonts.extraBold, fontSize: 13, color: colors.ink, marginTop: 4 },
  role: {
    flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 50, paddingHorizontal: 14,
    borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.border,
  },
  roleOn: { borderWidth: 2, borderColor: colors.ink },
  roleText: { flex: 1, fontFamily: fonts.extraBold, fontSize: 15, color: colors.ink },
  box: { width: 24, height: 24, borderRadius: 8, borderWidth: 2, borderColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  input: {
    height: 48, paddingHorizontal: 14, borderWidth: 1.5, borderColor: '#D9BFCB', borderRadius: 14,
    backgroundColor: colors.white, fontFamily: fonts.body, fontSize: 15, color: colors.ink,
  },
  switch: { textAlign: 'center', fontFamily: fonts.bold, fontSize: 14, color: colors.muted },
  link: { fontFamily: fonts.extraBold, color: colors.berry },
});
