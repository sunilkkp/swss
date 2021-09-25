import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@save_token';
export default function getToken() {
  AsyncStorage.getItem(STORAGE_KEY);
}
