import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Auth() {
  const router = useRouter();
  const [name, setName] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FindIt</Text>

      <TextInput
        placeholder="Enter Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace('/(tabs)/home')}
      >
        <Text style={styles.btnText}>Enter Your Name</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 32, fontWeight: 'bold', color: 'blue', textAlign: 'center' },
  input: { borderWidth: 1, padding: 12, borderRadius: 10, marginVertical: 20 },
  button: { backgroundColor: 'blue', padding: 15, borderRadius: 10 },
  btnText: { color: '#fff', textAlign: 'center' },
});