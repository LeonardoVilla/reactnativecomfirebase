import { router } from 'expo-router';
import { signOut } from 'firebase/auth';
import { collection, getDocs } from 'firebase/firestore';
import { useCallback, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Pressable,
    RefreshControl,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { auth, db } from '@/lib/firebase';

type UserItem = {
  id: string;
  email: string;
};

export default function ConsultaScreen() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const fetchUsers = useCallback(async () => {
    try {
      const snapshot = await Promise.race([
        getDocs(collection(db, 'users')),
        new Promise<never>((_, reject) => {
          setTimeout(() => reject(new Error('Timeout ao consultar usuarios.')), 8000);
        }),
      ]);

      const nextUsers = snapshot.docs.map((userDoc) => {
        const data = userDoc.data() as { email?: string };
        return {
          id: userDoc.id,
          email: data.email ?? 'Sem e-mail',
        };
      });

      setUsers(nextUsers);
      setErrorMessage('');
    } catch (error: any) {
      setUsers([]);
      setErrorMessage(
        error?.message ?? 'Falha ao carregar usuarios. Verifique o Firestore no Firebase Console.'
      );
    }
  }, []);

  useEffect(() => {
    const fallbackTimer = setTimeout(() => {
      setLoading(false);
      setErrorMessage((current) =>
        current || 'Nao foi possivel carregar os usuarios. Verifique se o Firestore esta habilitado.'
      );
    }, 9000);

    const load = async () => {
      try {
        await fetchUsers();
      } finally {
        clearTimeout(fallbackTimer);
        setLoading(false);
      }
    };

    load();

    return () => clearTimeout(fallbackTimer);
  }, [fetchUsers]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace('/login');
    } catch (error: any) {
      Alert.alert('Erro', error?.message ?? 'Não foi possível sair.');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await fetchUsers();
    } finally {
      setRefreshing(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0F766E" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Usuários Cadastrados</Text>
        <Pressable onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Sair</Text>
        </Pressable>
      </View>
      {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}

      <FlatList
        contentContainerStyle={styles.listContent}
        data={users}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl onRefresh={onRefresh} refreshing={refreshing} />}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.email}>{item.email}</Text>
            <Text style={styles.uid}>UID: {item.id}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum usuário cadastrado.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FB',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  logoutButton: {
    backgroundColor: '#EF4444',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  logoutText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#20262F',
  },
  listContent: {
    paddingBottom: 20,
    gap: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  email: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  uid: {
    marginTop: 4,
    fontSize: 12,
    color: '#6B7280',
  },
  empty: {
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 30,
  },
  error: {
    color: '#B91C1C',
    marginBottom: 10,
  },
});