import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Auth() {
  const router = useRouter();
  const [name, setName] = useState("");

  const handleLogin = async () => {
    // 3 Users aur 1 Admin ka logic
    const users = [
      { id: "u1", name: "Karar", role: "user" },
      { id: "u2", name: "Akbar", role: "user" },
      { id: "u3", name: "Hussain", role: "user" },
      { id: "admin1", name: "Admin", role: "admin" },
    ];

    const foundUser = users.find(
      (u) => u.name.toLowerCase() === name.toLowerCase(),
    );

    if (foundUser) {
      await AsyncStorage.setItem("currentUser", JSON.stringify(foundUser));
      router.replace("/(tabs)/home");
    } else {
      Alert.alert(
        "Access Denied",
        "Username is incorrect. (Try: Karar, Akbar, Hussain, or Admin)",
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FindIt</Text>
      <TextInput
        placeholder="Enter Name"
        placeholderTextColor="#000"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.btnText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "blue",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
    marginVertical: 20,
    color: "#000",
    borderColor: "#ccc",
  },
  button: { backgroundColor: "blue", padding: 15, borderRadius: 10 },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});
