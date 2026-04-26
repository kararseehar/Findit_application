import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { deleteItem } from "../utils/storage";

export default function ItemCard({ item, refresh }: any) {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const data = await AsyncStorage.getItem("currentUser");
      if (data) setCurrentUser(JSON.parse(data));
    };
    getUser();
  }, []);

  const canDelete =
    currentUser?.role === "admin" || currentUser?.id === item.userId;

  const handleDelete = async () => {
    await deleteItem(item.id);
    refresh();
  };

  // Agar image path 'file://' se shuru ho raha hai aur user owner nahi hai,
  // toh woh dusron ko nazar nahi aayegi. Is liye placeholder set karein.
  const displayImage =
    imageError || !item.image || item.image.startsWith("file/")
      ? "https://via.placeholder.com/150"
      : item.image;

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: displayImage }}
        style={styles.image}
        onError={() => setImageError(true)} // Agar load na ho toh placeholder show karein
      />
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.type}>{item.type.toUpperCase()}</Text>
        <Text style={styles.details}>📍 {item.location}</Text>

        {canDelete && (
          <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn}>
            <Text style={styles.deleteBtnText}>Delete</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
    overflow: "hidden",
  },
  image: { height: 180, width: "100%", backgroundColor: "#eee" },
  infoContainer: { padding: 15 },
  title: { fontSize: 18, fontWeight: "bold", color: "#333" },
  type: { color: "#0077FF", fontWeight: "bold", marginBottom: 5 },
  details: { fontSize: 14, color: "#666" },
  deleteBtn: {
    backgroundColor: "red",
    padding: 10,
    marginTop: 10,
    borderRadius: 8,
  },
  deleteBtnText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});
