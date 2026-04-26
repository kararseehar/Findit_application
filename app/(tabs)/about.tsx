// app/(tabs)/about.tsx
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function About() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>About FindIt</Text>
        
        <Image 
          source={{ uri: 'https://i.ibb.co/TMpMfgjN/homepage1stscr-removebg-preview.png' }} 
          style={styles.logo}
        />

        <View style={styles.card}>
          <Text style={styles.description}>
            FindIt helps people find lost items easily. 
            Whether you've lost your keys or found someone's wallet, 
            our community-driven platform connects people to reunite 
            belongings with their rightful owners.
          </Text>
        </View>

        {/* In dono ko center kar diya gaya hai */}
        <Text style={styles.subTitle}>Our Mission</Text>
        <Text style={styles.text}>
          Building a helpful community where honesty and helping others 
          is just one post away.
        </Text>

        <View style={styles.footer}>
          <Text style={styles.version}>Version 1.0.0</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB' },
  content: { padding: 25, alignItems: 'center', paddingTop: 60 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0077FF', marginBottom: 20 },
  logo: { width: 150, height: 150, marginBottom: 20, borderRadius: 75 },
  card: { 
    backgroundColor: '#fff', 
    padding: 20, 
    borderRadius: 15, 
    elevation: 3, 
    marginBottom: 20 
  },
  description: { fontSize: 16, color: '#333', lineHeight: 24, textAlign: 'center' },
  
  // Iska 'alignSelf' flex-start se hata kar center kar diya hai
  subTitle: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#0077FF', 
    marginBottom: 10, 
    textAlign: 'center', // Text center karne ke liye
    width: '100%' 
  },
  
  // Ismein 'textAlign' center add kiya gaya hai
  text: { 
    fontSize: 15, 
    color: '#666', 
    lineHeight: 22, 
    marginBottom: 30, 
    textAlign: 'center' // Description ki tarah center kar diya
  },
  
  footer: { marginTop: 20, borderTopWidth: 1, borderTopColor: '#ddd', width: '100%', paddingTop: 15 },
  version: { textAlign: 'center', color: '#999', fontSize: 12 }
});