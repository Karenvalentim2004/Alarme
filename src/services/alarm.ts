import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  definirAlarme,
} from './notifications';

const STORAGE_KEY = '@alarme';

export async function salvarAlarme(data: Date) {
  await AsyncStorage.setItem(STORAGE_KEY, data.toISOString());
}

export async function carregarAlarme() {
  const value = await AsyncStorage.getItem(STORAGE_KEY);

  if (!value) {
    return null;
  }

  return new Date(value);
}

export async function definirAlarmes(data: Date) {
  await salvarAlarme(data);
  await definirAlarme(data);
}