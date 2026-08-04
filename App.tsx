import React, { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import Button from "@/components/Button";
import {
  Alarme,
  adicionarAlarme,
  carregarAlarmes,
  removerAlarme,
} from "@/services/alarm";
import { requestPermissaoNotificacao } from "@/services/notifications";

import { styles } from "./AppStyles";

export default function App() {
  const [horaAtual, setHoraAtual] = useState(new Date());
  const [horaTexto, setHoraTexto] = useState("");
  const [alarmes, setAlarmes] = useState<Alarme[]>([]);

  useEffect(() => {
    carregarListaAlarmes();

    const intervalo = setInterval(() => {
      setHoraAtual(new Date());
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  async function carregarListaAlarmes() {
    const lista = await carregarAlarmes();
    setAlarmes(lista);
  }

  async function fnExecutar() {
    const partes = horaTexto.split(":");

    if (partes.length !== 2) {
      Alert.alert(
        "Erro",
        "Digite a hora no formato HH:MM."
      );
      return;
    }

    const hora = Number(partes[0]);
    const minuto = Number(partes[1]);

    if (
      isNaN(hora) ||
      isNaN(minuto) ||
      hora < 0 ||
      hora > 23 ||
      minuto < 0 ||
      minuto > 59
    ) {
      Alert.alert(
        "Erro",
        "Horário inválido."
      );
      return;
    }

    const data = new Date();
    data.setHours(hora);
    data.setMinutes(minuto);
    data.setSeconds(0);
    data.setMilliseconds(0);

    const granted = await requestPermissaoNotificacao();

    if (!granted) {
      Alert.alert(
        "Permissão",
        "Permissão de notificação negada."
      );
      return;
    }

    await adicionarAlarme(data);
    await carregarListaAlarmes();

    setHoraTexto("");

    Alert.alert(
      "Sucesso",
      "Alarme definido com sucesso!"
    );
  }

  async function fnRemover(id: string) {
    await removerAlarme(id);
    await carregarListaAlarmes();
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.nowCard}>
        <Text style={styles.nowText}>
          🕐 Agora é{" "}
          {horaAtual.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>
      </View>

      <View style={styles.center}>
        <TextInput
          style={styles.inputHora}
          placeholder="00:00"
          value={horaTexto}
          onChangeText={setHoraTexto}
          keyboardType="numbers-and-punctuation"
          maxLength={5}
        />

        <Text style={styles.subtitle}>
          Hora do alarme
        </Text>
      </View>

      <Button
        title="🕐 Definir Alarme"
        onPress={fnExecutar}
      />

      <Text style={styles.listaTitulo}>
        Alarmes
      </Text>

      {alarmes.length === 0 ? (
        <Text style={styles.empty}>
          Nenhum alarme cadastrado.
        </Text>
      ) : (
        alarmes.map((item) => {
          const data = new Date(item.horario);

          return (
            <View
              key={item.id}
              style={styles.item}
            >
              <Text style={styles.itemHora}>
                🕐{" "}
                {data.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>

              <Pressable
                onPress={() => fnRemover(item.id)}
              >
                <Text style={styles.remover}>
                  Remover
                </Text>
              </Pressable>
            </View>
          );
        })
      )}
    </ScrollView>
  );
}