import AsyncStorage from '@react-native-async-storage/async-storage';

export const storage = {
  getToken: () => AsyncStorage.getItem('token'),
  setToken: (token) => AsyncStorage.setItem('token', token),
  clearToken: () => AsyncStorage.removeItem('token'),
};