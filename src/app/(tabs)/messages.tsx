import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '../../components/Drawings';
import { Muted, Title } from '../../components/UI';
import { colors } from '../../theme';

// Chat comes in build step 6 (Supabase Realtime).
export default function Messages() {
  return (
    <SafeAreaView edges={['top']} style={styles.page}>
      <Title>Messages</Title>
      <View style={styles.empty}>
        <Icon name="chat" size={40} color={colors.muted} />
        <Muted style={{ fontSize: 14, textAlign: 'center' }}>
          Chats with hosts and adopters will show up here.
        </Muted>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 20, backgroundColor: colors.background },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
});
