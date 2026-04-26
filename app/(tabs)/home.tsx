import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getItems, saveItem } from "../../utils/storage";

type Item = {
  id: string;
  name: string;
  description: string;
  image: string;
  contact: string;
  location: string;
  type: string;
};

export default function Home() {
  const router = useRouter();
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const featuredItems: Item[] = [
    {
      id: "f1",
      name: "Lost Wallet",
      description:
        "Brown leather wallet with ID cards and cash. Lost near the central park jogging track.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfx7wBi7FghLIJrqyjavymR78flJDD8YwImg&s",
      contact: "0300-1234567",
      location: "Central Park",
      type: "lost",
    },
    {
      id: "f2",
      name: "Found Keys",
      description:
        "A bunch of keys with a blue keychain. Found on the second floor near the elevator.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhhK9I5_81vyFV_lOmOP05WneaPHuBPCmWMg&s",
      contact: "0321-9876543",
      location: "City Mall",
      type: "found",
    },
    {
      id: "f3",
      name: "Lost Backpack",
      description:
        "Black Adidas backpack containing a laptop and books. Please return if found.",
      image:
        "https://media.istockphoto.com/id/1419611657/photo/lost-backpack-with-no-one-around.jpg?s=612x612&w=0&k=20&c=LICytFvJzvS36NCiUXSNXbFpnSDXL-myi3W-TTzrL8A=",
      contact: "0345-5554443",
      location: "University Library",
      type: "lost",
    },
  ];

  // Featured items ko All Items mein add karne ka logic (Sirf ek baar chale)
  useEffect(() => {
    const syncFeatured = async () => {
      const existingItems = await getItems();
      for (let item of featuredItems) {
        const alreadyExists = existingItems.find((i: any) => i.id === item.id);
        if (!alreadyExists) {
          await saveItem(item);
        }
      }
    };
    syncFeatured();
  }, []);

  const openDetails = (item: Item) => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <Text style={styles.header}>Welcome to FindIt</Text>

        <Image
          source={{
            uri: "https://i.ibb.co/TMpMfgjN/homepage1stscr-removebg-preview.png",
          }}
          style={styles.banner}
        />

        <Text style={styles.sectionTitle}>Featured Items</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.horizontalScroll}
        >
          {featuredItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => openDetails(item)}
            >
              <Image source={{ uri: item.image }} style={styles.cardImage} />
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardType}>{item.type.toUpperCase()}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>How It Works</Text>
        <View style={styles.stepsContainer}>
          <TouchableOpacity
            style={styles.step}
            onPress={() => router.push("/post")}
          >
            <Image
              source={{ uri: "https://i.ibb.co/G4CWhYws/post.png" }}
              style={styles.stepImage}
            />
            <Text style={styles.stepText}>Post a lost item</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.step}
            onPress={() => router.push("/found")}
          >
            <Image
              source={{ uri: "https://i.ibb.co/Vc26jXpY/search.png" }}
              style={styles.stepImage}
            />
            <Text style={styles.stepText}>Search for items</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.step}
            onPress={() => router.push("/all")}
          >
            <Image
              source={{ uri: "https://i.ibb.co/0yXpMCqB/help.png" }}
              style={styles.stepImage}
            />
            <Text style={styles.stepText}>Help others</Text>
          </TouchableOpacity>
        </View>

        {/* DETAIL MODAL */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              {selectedItem && (
                <>
                  <Image
                    source={{ uri: selectedItem.image }}
                    style={styles.modalImage}
                  />
                  <Text style={styles.modalTitle}>{selectedItem.name}</Text>
                  <Text style={styles.modalType}>
                    {selectedItem.type.toUpperCase()}
                  </Text>
                  <Text style={styles.modalDesc}>
                    {selectedItem.description}
                  </Text>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>📍 Location:</Text>
                    <Text style={styles.infoText}>{selectedItem.location}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>📞 Contact:</Text>
                    <Text style={styles.infoText}>{selectedItem.contact}</Text>
                  </View>

                  <TouchableOpacity
                    style={styles.closeBtn}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text style={styles.closeBtnText}>Close</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#F9F9F9" },
  header: {
    fontSize: 35,
    fontWeight: "bold",
    color: "#0077FF",
    marginBottom: 15,
    textAlign: "center",
  },
  banner: { width: "100%", height: 220, borderRadius: 15, marginBottom: 20 },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 10,
    color: "#0077FF",
  },
  horizontalScroll: { marginBottom: 25 },
  card: {
    width: 150,
    marginRight: 15,
    borderRadius: 15,
    backgroundColor: "#fff",
    elevation: 5,
    padding: 10,
    alignItems: "center",
  },
  cardImage: { width: 120, height: 120, borderRadius: 10, marginBottom: 5 },
  cardTitle: { fontSize: 16, fontWeight: "bold", color: "#333" },
  cardType: { fontSize: 12, color: "#0077FF", fontWeight: "bold" },
  stepsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  step: { alignItems: "center", width: "30%" },
  stepImage: { width: 80, height: 80, borderRadius: 40, marginBottom: 8 },
  stepText: {
    textAlign: "center",
    color: "#555",
    fontSize: 14,
    fontWeight: "500",
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
  },
  modalImage: {
    width: "100%",
    height: 200,
    borderRadius: 15,
    marginBottom: 15,
  },
  modalTitle: { fontSize: 24, fontWeight: "bold", color: "#333" },
  modalType: { color: "#0077FF", fontWeight: "bold", marginBottom: 10 },
  modalDesc: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
  },
  infoRow: { flexDirection: "row", width: "100%", marginBottom: 10 },
  infoLabel: { fontWeight: "bold", width: 100, color: "#333" },
  infoText: { color: "#555" },
  closeBtn: {
    marginTop: 20,
    backgroundColor: "#0077FF",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  closeBtnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
