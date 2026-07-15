import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Lock, Mail } from 'lucide-react-native';
import type { AuthStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { useLoginMutation } from '../../api/auth/useAuth';
import { useToast } from '../../hooks/useToast';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const loginMutation = useLoginMutation();
  const toast = useToast();

  const handleLogin = () => {
    loginMutation.mutate(
      { email, password },
      { onError: () => toast.error('Invalid email or password. Please try again.') }
    );
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={[styles.container, { padding: theme.spacing.lg }]}>
        <ScreenHeader onBack={() => navigation.goBack()} />

        <View style={styles.centerContent}>
          <Text style={[styles.title, { color: theme.colors.textPrimary, fontSize: theme.typography.sizes.xl }]}>
            Welcome back
          </Text>

          <View style={styles.form}>
            <Input
              label="Email"
              icon={Mail}
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            <Input label="Password" icon={Lock} secureTextEntry value={password} onChangeText={setPassword} />
            <Button label="Log In" loading={loginMutation.isPending} onPress={handleLogin} />
          </View>

          <Text
            style={[styles.link, { color: theme.colors.primary }]}
            onPress={() => navigation.navigate('Signup')}
          >
            Don't have an account? Sign up
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontWeight: '700',
    marginBottom: 32,
  },
  form: {
    marginBottom: 24,
  },
  link: {
    textAlign: 'center',
    fontWeight: '500',
  },
});
