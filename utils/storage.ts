import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveItem = async (item: any) => {
  const existing = await AsyncStorage.getItem("items");
  const items = existing ? JSON.parse(existing) : [];
  items.push(item);
  await AsyncStorage.setItem("items", JSON.stringify(items));
};

export const getItems = async () => {
  const data = await AsyncStorage.getItem("items");
  return data ? JSON.parse(data) : [];
};

export const deleteItem = async (id: string) => {
  const items = await getItems();
  const filtered = items.filter((item: any) => item.id !== id);
  await AsyncStorage.setItem("items", JSON.stringify(filtered));
};
