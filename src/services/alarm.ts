import AsyncStorage from '@react-native-async-storage/async-storage';
import { definirNotificacao } from './notifications';

const STORAGE_KEY = '@alarmes';

export type Alarme = {
  id: string;
  horario: string;
};

export async function carregarAlarmes(): Promise<Alarme[]> {
  const valor = await AsyncStorage.getItem(STORAGE_KEY);

  if (!valor) return [];

  return JSON.parse(valor);
}

export async function salvarAlarmes(alarmes: Alarme[]) {
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(alarmes)
  );
}

export async function adicionarAlarme(data: Date) {
  const alarmes = await carregarAlarmes();

  const novoAlarme: Alarme = {
    id: Date.now().toString(),
    horario: data.toISOString(),
  };

  alarmes.push(novoAlarme);

  await salvarAlarmes(alarmes);
  await definirNotificacao(data);

  return novoAlarme;
}

export async function removerAlarme(id: string) {
  const alarmes = await carregarAlarmes();

  const novos = alarmes.filter((alarme) => alarme.id !== id);

  await salvarAlarmes(novos);
}