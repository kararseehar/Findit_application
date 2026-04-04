// Yeh code aapki us file mein jayega jahan Tabs define hain (e.g., app/(tabs)/_layout.tsx)
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#0077FF',
        tabBarStyle: {
          position: 'absolute', // Floating effect ke liye
          bottom: 20,           // Niche se 20px upar kar diya
          left: 20,
          right: 20,
          elevation: 5,         // Shadow ke liye
          backgroundColor: '#ffffff',
          borderRadius: 15,     // Corners round kar diye
          height: 70,           // Height thodi barha di taake icons clear hon
          paddingBottom: 10,    // Icons ko thoda center karne ke liye
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="post"
        options={{
          title: 'Post',
          tabBarIcon: ({ color }) => <Ionicons name="add-circle" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="found"
        options={{
          title: 'Search',
          tabBarIcon: ({ color }) => <Ionicons name="search" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="all"
        options={{
          title: 'All',
          tabBarIcon: ({ color }) => <Ionicons name="list" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}