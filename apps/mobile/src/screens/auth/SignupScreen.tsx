import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Lock, Mail, User } from 'lucide-react-native';
import type { AuthStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { useRegisterMutation } from '../../api/auth/useAuth';
import { useToast } from '../../hooks/useToast';

type Props = NativeStackScreenProps<AuthStackParamList, 'Signup'>;

export function SignupScreen({ navigation }: Props) {
  const theme = useTheme();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const registerMutation = useRegisterMutation();
  const toast = useToast();

  const handleSignup = () => {
    registerMutation.mutate(
      { fullName, email, password },
      {
        onSuccess: () => toast.success(`Welcome to eBalance, ${fullName.split(' ')[0]}!`),
        onError: () => toast.error('Could not create your account. The email may already be in use.'),
      }
    );
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView contentContainerStyle={[styles.container, { padding: theme.spacing.lg }]}>
        <ScreenHeader onBack={() => navigation.goBack()} />

        <Text style={[styles.title, { color: theme.colors.textPrimary, fontSize: theme.typography.sizes.xl }]}>
          Create your account
        </Text>

        <View style={styles.form}>
          <Input label="Full name" icon={User} value={fullName} onChangeText={setFullName} />
          <Input
            label="Email"
            icon={Mail}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <Input label="Password" icon={Lock} secureTextEntry value={password} onChangeText={setPassword} />
          <Button label="Create Account" loading={registerMutation.isPending} onPress={handleSignup} />
        </View>

        <Text style={[styles.link, { color: theme.colors.primary }]} onPress={() => navigation.navigate('Login')}>
          Already have an account? Log in
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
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
