import { router } from 'expo-router';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { useState } from 'react';
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import Toast from 'react-native-toast-message';

import { auth, db } from '@/lib/firebase';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const isFormValid = email.trim().length > 0 && password.length > 0;

  const showErrorToast = (title: string, message: string) => {
    Toast.show({
      type: 'error',
      text1: title,
      text2: message,
    });
  };

  const handleLogin = async () => {
    if (!isFormValid) {
      return;
    }

    setLoading(true);
    try {
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      await setDoc(
        doc(db, 'users', credential.user.uid),
        {
          uid: credential.user.uid,
          email: credential.user.email,
          lastLoginAt: serverTimestamp(),
        },
        { merge: true }
      );
      router.replace('/consulta');
    } catch (error: any) {
      if (error?.code === 'auth/invalid-credential') {
        showErrorToast('Erro no login', 'E-mail ou senha invalidos.');
      } else if (error?.code === 'auth/user-not-found') {
        showErrorToast('Erro no login', 'Usuario nao encontrado.');
      } else if (error?.code === 'auth/wrong-password') {
        showErrorToast('Erro no login', 'Senha incorreta.');
      } else {
        showErrorToast('Erro no login', error?.message ?? 'Nao foi possivel entrar.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAccount = async () => {
    if (!isFormValid) {
      return;
    }

    setLoading(true);
    try {
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await setDoc(doc(db, 'users', credential.user.uid), {
        uid: credential.user.uid,
        email: credential.user.email,
        createdAt: serverTimestamp(),
        lastLoginAt: serverTimestamp(),
      });
      router.replace('/consulta');
    } catch (error: any) {
      if (error?.code === 'auth/email-already-in-use') {
        showErrorToast('Conta ja cadastrada', 'Esse e-mail ja esta cadastrado.');
      } else {
        showErrorToast('Erro ao criar conta', error?.message ?? 'Nao foi possivel criar a conta.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Login Firebase</Text>
        <TextInput
          autoCapitalize="none"
          keyboardType="email-address"
          onChangeText={setEmail}
          placeholder="E-mail"
          placeholderTextColor="#8A8F98"
          style={styles.input}
          value={email}
        />
        <TextInput
          onChangeText={setPassword}
          placeholder="Senha"
          placeholderTextColor="#8A8F98"
          secureTextEntry
          style={styles.input}
          value={password}
        />

        <Pressable
          disabled={loading || !isFormValid}
          onPress={handleLogin}
          style={[styles.primaryButton, (loading || !isFormValid) && styles.buttonDisabled]}>
          {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryText}>Entrar</Text>}
        </Pressable>

        <Pressable
          disabled={loading || !isFormValid}
          onPress={handleCreateAccount}
          style={[styles.secondaryButton, (loading || !isFormValid) && styles.secondaryButtonDisabled]}>
          <Text style={[styles.secondaryText, (loading || !isFormValid) && styles.secondaryTextDisabled]}>
            Criar conta
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FB',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#20262F',
    marginBottom: 6,
  },
  input: {
    borderColor: '#DDE3EC',
    borderRadius: 10,
    borderWidth: 1,
    color: '#111827',
    fontSize: 16,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: '#0F766E',
    borderRadius: 10,
    marginTop: 4,
    paddingVertical: 12,
  },
  buttonDisabled: {
    backgroundColor: '#94A3B8',
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    alignItems: 'center',
    borderColor: '#0F766E',
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 12,
  },
  secondaryButtonDisabled: {
    borderColor: '#CBD5E1',
  },
  secondaryText: {
    color: '#0F766E',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryTextDisabled: {
    color: '#94A3B8',
  },
});