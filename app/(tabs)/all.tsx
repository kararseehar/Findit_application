import { useEffect, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import ItemCard from '../../components/ItemCard';
import { getItems } from '../../utils/storage';

export default function All() {
  const [items, setItems] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try {
      const data = await getItems();

      // Safety check
      if (data && Array.isArray(data)) {
        setItems([...data].reverse()); // latest first
      } else {
        setItems([]);
      }
    } catch (error) {
      console.log('Error loading items:', error);
      setItems([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>All Items</Text>

      <FlatList
        data={items}
        keyExtractor={(item, index) =>
          item?.id ? item.id.toString() : index.toString()
        }
        renderItem={({ item }) => (
          <ItemCard item={item} refresh={load} />
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No items found 😕</Text>
            <Text style={styles.emptySub}>
              Start by posting a lost or found item
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    paddingHorizontal: 15,
    paddingTop: 20,
  },

  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0077FF',
    marginBottom: 15,
    textAlign: 'center', // center fix
  },

  emptyContainer: {
    marginTop: 100,
    alignItems: 'center',
  },

  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },

  emptySub: {
    fontSize: 14,
    color: '#777',
    marginTop: 5,
    textAlign: 'center',
  },
});