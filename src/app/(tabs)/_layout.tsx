import { View } from 'react-native';
import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { useAuth } from '../../lib/auth';
import { Icon, IconName } from '../../components/Drawings';
import { colors, fonts } from '../../theme';

function TabIcon({ name, color, focused }: { name: IconName; color: string; focused: boolean }) {
  return (
    <View
      style={{
        width: 52, height: 30, borderRadius: 999, alignItems: 'center', justifyContent: 'center',
        backgroundColor: focused ? colors.lightPink : 'transparent',
      }}
    >
      <Icon name={name} color={color} />
    </View>
  );
}

const TABS: { name: string; title: string; icon: IconName }[] = [
  { name: 'home', title: 'Home', icon: 'home' },
  { name: 'sitters', title: 'Sitters', icon: 'search' },
  { name: 'adopt', title: 'Adopt', icon: 'heart' },
  { name: 'messages', title: 'Messages', icon: 'chat' },
  { name: 'profile', title: 'Profile', icon: 'user' },
];

export default function TabsLayout() {
  const { session, loading } = useAuth();
  // Logged out (or just logged out): go back to the welcome screen.
  if (!loading && !session) return <Redirect href="/" />;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.berry,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.white, borderTopColor: colors.border, borderTopWidth: 1.5, height: 84, paddingTop: 8 },
        tabBarLabelStyle: { fontFamily: fonts.extraBold, fontSize: 11.5 },
      }}
    >
      {TABS.map((t) => (
        <Tabs.Screen
          key={t.name}
          name={t.name}
          options={{
            title: t.title,
            tabBarIcon: ({ color, focused }) => <TabIcon name={t.icon} color={String(color ?? colors.muted)} focused={focused} />,
          }}
        />
      ))}
    </Tabs>
  );
}
