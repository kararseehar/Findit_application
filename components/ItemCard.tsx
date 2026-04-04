import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { deleteItem } from '../utils/storage';

export default function ItemCard({ item, refresh }: any) {

  const handleDelete = async () => {
    await deleteItem(item.id);
    refresh();
  };

  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.infoContainer}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.type}>{item.type.toUpperCase()}</Text>

        <Text style={styles.details}>📞 {item.contact}</Text>
        <Text style={styles.details}>📍 {item.location}</Text>

        <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn}>
          <Text style={styles.deleteBtnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { 
    backgroundColor: '#fff', 
    borderRadius: 12, 
    marginBottom: 15, 
    elevation: 3,
    overflow: 'hidden' 
  },
  image: { 
    height: 180, 
    width: '100%' 
  },
  infoContainer: {
    padding: 15,
  },
  title: { 
    fontSize: 20, 
    fontWeight: 'bold',
    color: '#333'
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginVertical: 5
  },
  type: { 
    color: '#0077FF', 
    fontWeight: 'bold',
    marginBottom: 10
  },
  details: {
    fontSize: 14,
    color: '#444',
    marginBottom: 2
  },
  deleteBtn: { 
    backgroundColor: '#FF3B30', 
    padding: 12, 
    marginTop: 15, 
    borderRadius: 10,
    // Text ko center karne ke liye ye properties zaroori hain:
    flexDirection: 'row',
    justifyContent: 'center', 
    alignItems: 'center',
  },
  deleteBtnText: { 
    color: '#fff', 
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center' 
  },
});