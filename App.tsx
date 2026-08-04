import React, { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker";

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
  const [horario, setHorario] = useState(new Date());
  const [horaAtual, setHoraAtual] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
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
    const granted = await requestPermissaoNotificacao();

    if (!granted) {
      Alert.alert(
        "Permissão",
        "Permissão de notificação negada."
      );
      return;
    }

    await adicionarAlarme(horario);
    await carregarListaAlarmes();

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
        <Pressable
          style={styles.timeButton}
          onPress={() => setShowPicker(true)}
        >
          <Text style={styles.time}>
            {horario.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
        </Pressable>

        <Text style={styles.subtitle}>
          Hora do alarme
        </Text>
      </View>

      {showPicker && (
        <DateTimePicker
          value={horario}
          mode="time"
          is24Hour
          display="spinner"
          onChange={(event, date) => {
            setShowPicker(false);

            if (date) {
              setHorario(date);
            }
          }}
        />
      )}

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