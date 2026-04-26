import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

export default function Contact() {
  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        {/* Heading aur Sub-header ko center kiya gaya hai */}
        <Text style={styles.headerTitle}>Contact Us</Text>
        <Text style={styles.subHeader}>We are here to help you 24/7</Text>
      </View>

      <View style={styles.infoContainer}>
        {/* Description text ko center kiya gaya hai */}
        <Text style={styles.description}>
          If you are facing any issues using the app or would like to share a suggestion, 
          please reach out to us using the methods below.
        </Text>

        {/* Email Row */}
        <View style={styles.contactRow}>
          <Ionicons name="mail" size={22} color="#0077FF" />
          <Text style={styles.text}>Email: support@findit.com</Text>
        </View>

        {/* Phone Row */}
        <View style={styles.contactRow}>
          <Ionicons name="call" size={22} color="#0077FF" />
          <Text style={styles.text}>Phone: +92 305 2503044</Text>
        </View>

        {/* Response Time Row */}
        <View style={styles.contactRow}>
          <Ionicons name="time" size={22} color="#0077FF" />
          <Text style={styles.text}>Response Time: Within 24 hours</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 25,
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    // Header ke items ko center karne ke liye
    alignItems: 'center', 
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0077FF',
    textAlign: 'center', // Heading center text
  },
  subHeader: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
    textAlign: 'center', // Sub-header center text
  },
  infoContainer: {
    marginTop: 30,
    paddingHorizontal: 25,
  },
  description: {
    fontSize: 15,
    color: '#444',
    lineHeight: 22,
    marginBottom: 30,
    textAlign: 'center', // Description text center
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
  },
  text: {
    fontSize: 16,
    color: '#000000',
    fontWeight: '500',
    marginLeft: 15,
  },
});