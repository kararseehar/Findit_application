import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import ItemCard from '../../components/ItemCard';
import { getItems } from '../../utils/storage';

export default function Found() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');

  const load = async () => {
    const data = await getItems();
    setItems(data);
  };

  useEffect(() => { load(); }, []);

  const filtered = items.filter((item: any) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Search Heading Centered */}
      <Text style={styles.header}>Search</Text>
      
      <TextInput
        placeholder="Type item name here..."
        style={styles.searchBar}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item: any) => item.id}
        renderItem={({ item }) => <ItemCard item={item} refresh={load} />}
        showsVerticalScrollIndicator={false}
        // Niche extra space dene ke liye paddingBottom:
        contentContainerStyle={styles.scrollContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    paddingHorizontal: 20, 
    paddingTop: 60, 
    backgroundColor: '#F5F7FB' 
  },
  header: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    color: '#0077FF', 
    marginBottom: 15,
    textAlign: 'center' 
  },
  searchBar: { 
    borderWidth: 1, 
    borderColor: '#ddd',
    padding: 15, 
    borderRadius: 12, 
    backgroundColor: '#fff',
    marginBottom: 20,
    elevation: 2
  },
  scrollContent: {
    paddingBottom: 150, // <--- Ye property niche blank space degi
  }
});