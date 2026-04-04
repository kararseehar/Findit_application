import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { saveItem } from '../../utils/storage';

export default function Post() {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [contact, setContact] = useState('');
  const [location, setLocation] = useState('');
  const [image, setImage] = useState('');
  const [type, setType] = useState('lost');

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({});
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handlePost = async () => {
    if(!name || !desc) return alert("Please fill details");
    const item = {
      id: Date.now().toString(),
      name,
      description: desc,
      contact,
      location,
      type,
      image: image || 'https://via.placeholder.com/150',
    };

    await saveItem(item);
    alert('Item Posted Successfully!');
  };

  return (
    // ScrollView use kiya gaya hai taake screen move ho sake
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.scrollContent} // Niche space ke liye style
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.mainTitle}>Post New Item</Text>
      
      <TextInput placeholder="Item Name" style={styles.input} onChangeText={setName} />
      <TextInput placeholder="Description" style={styles.input} onChangeText={setDesc} />
      <TextInput placeholder="Contact Info" style={styles.input} onChangeText={setContact} />
      <TextInput placeholder="Location" style={styles.input} onChangeText={setLocation} />

      <View style={styles.row}>
        <TouchableOpacity onPress={() => setType('lost')} style={[styles.typeBtn, type==='lost' && styles.active]}>
          <Text style={type === 'lost' ? styles.activeText : null}>Lost</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setType('found')} style={[styles.typeBtn, type==='found' && styles.active]}>
          <Text style={type === 'found' ? styles.activeText : null}>Found</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.imageBtn} onPress={pickImage}>
        <Text>+ Select Image</Text>
      </TouchableOpacity>

      {image ? <Image source={{ uri: image }} style={styles.preview} /> : null}

      <TouchableOpacity style={styles.btn} onPress={handlePost}>
        <Text style={styles.btnText}>Post Item</Text>
      </TouchableOpacity>

      {/* Aap yahan ek khali View bhi daal sakte hain mazeed space ke liye */}
      <View style={{ height: 50 }} /> 
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  scrollContent: {
    padding: 20, 
    paddingTop: 70, 
    paddingBottom: 150, // <--- Ye property niche 150px ki blank space degi
  },
  mainTitle: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    marginBottom: 25, 
    color: '#0077FF',
    textAlign: 'center' 
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#eee', 
    padding: 15, 
    marginVertical: 8, 
    borderRadius: 12, 
    backgroundColor: '#f9f9f9' 
  },
  btn: { 
    backgroundColor: '#0077FF', 
    padding: 18, 
    borderRadius: 12, 
    marginTop: 20 
  },
  btnText: { 
    color: '#fff', 
    textAlign: 'center', 
    fontWeight: 'bold', 
    fontSize: 16 
  },
  row: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginVertical: 15 
  },
  typeBtn: { 
    padding: 15, 
    borderWidth: 1, 
    borderColor: '#0077FF', 
    borderRadius: 12, 
    width: '48%', 
    alignItems: 'center' 
  },
  active: { 
    backgroundColor: '#0077FF' 
  },
  activeText: { 
    color: '#fff', 
    fontWeight: 'bold' 
  },
  imageBtn: { 
    padding: 15, 
    borderWidth: 1, 
    borderStyle: 'dashed', 
    borderRadius: 12, 
    marginVertical: 10, 
    alignItems: 'center' 
  },
  preview: { 
    height: 200, 
    width: '100%', 
    borderRadius: 12, 
    marginTop: 10 
  }
});