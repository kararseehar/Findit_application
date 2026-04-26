import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { saveItem } from "../../utils/storage";

export default function Post() {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [contact, setContact] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState("");
  const [type, setType] = useState("lost");

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.2, // Quality kam rakhi hai taake data zyada bada na ho
      base64: true, // Yeh sab se zaroori line hai
    });

    if (!result.canceled) {
      // Ab hum image path nahi balkay 'base64' string save karenge
      const base64Image = `data:image/jpeg;base64,${result.assets[0].base64}`;
      setImage(base64Image);
    }
  };

  const handlePost = async () => {
    if (!name || !desc) return Alert.alert("Error", "Details fill karein");

    const userData = await AsyncStorage.getItem("currentUser");
    const user = userData ? JSON.parse(userData) : null;

    const item = {
      id: Date.now().toString(),
      name,
      description: desc,
      contact,
      location,
      type,
      image: image || "https://via.placeholder.com/150",
      userId: user?.id,
    };

    try {
      await saveItem(item);
      Alert.alert("Success", "Item Posted!.");
      // Reset form
      setName("");
      setDesc("");
      setContact("");
      setLocation("");
      setImage("");
    } catch (e) {
      Alert.alert("Error", "Image size is too big, try small one.");
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      <Text style={styles.mainTitle}>Post New Item</Text>

      <TextInput
        placeholder="Item Name"
        placeholderTextColor="#000"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      <TextInput
        placeholder="Description"
        placeholderTextColor="#000"
        style={styles.input}
        value={desc}
        onChangeText={setDesc}
      />
      <TextInput
        placeholder="Contact Info"
        placeholderTextColor="#000"
        style={styles.input}
        value={contact}
        onChangeText={setContact}
      />
      <TextInput
        placeholder="Location"
        placeholderTextColor="#000"
        style={styles.input}
        value={location}
        onChangeText={setLocation}
      />

      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => setType("lost")}
          style={[styles.typeBtn, type === "lost" && styles.active]}
        >
          <Text style={type === "lost" ? styles.activeText : { color: "#000" }}>
            Lost
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setType("found")}
          style={[styles.typeBtn, type === "found" && styles.active]}
        >
          <Text
            style={type === "found" ? styles.activeText : { color: "#000" }}
          >
            Found
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.imageBtn} onPress={pickImage}>
        <Text style={{ color: "#000" }}>
          {image ? "✅ Image Selected" : "+ Select Image"}
        </Text>
      </TouchableOpacity>

      {image ? <Image source={{ uri: image }} style={styles.preview} /> : null}

      <TouchableOpacity style={styles.btn} onPress={handlePost}>
        <Text style={styles.btnText}>Post Item</Text>
      </TouchableOpacity>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  scrollContent: { padding: 20, paddingTop: 60, paddingBottom: 50 },
  mainTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#0077FF",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 15,
    marginVertical: 8,
    borderRadius: 12,
    color: "#000",
  },
  btn: {
    backgroundColor: "#0077FF",
    padding: 18,
    borderRadius: 12,
    marginTop: 20,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 15,
  },
  typeBtn: {
    padding: 15,
    borderWidth: 1,
    borderColor: "#0077FF",
    borderRadius: 12,
    width: "48%",
    alignItems: "center",
  },
  active: { backgroundColor: "#0077FF" },
  activeText: { color: "#fff", fontWeight: "bold" },
  imageBtn: {
    padding: 15,
    borderWidth: 1,
    borderStyle: "dashed",
    borderRadius: 12,
    marginVertical: 10,
    alignItems: "center",
  },
  preview: { height: 200, width: "100%", borderRadius: 12, marginTop: 10 },
});
