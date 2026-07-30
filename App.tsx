import { StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';

import Button from '@/components/Button';
import {
  requestPermissaoNotificacao,
  definirAlarme,
} from '@/services/notifications';

import {
  definirAlarmes,
  carregarAlarme
} from '@/services/alarm';

import { colors } from '@/theme/colors';

export default function App() {
  const [horario, setHorario] = useState(new Date());

  async function fnExecutar() {
    const granted = await requestPermissaoNotificacao();

    if (!granted) {
      alert('Permissão de notificação negada');
      return;
    }

    await definirAlarme(horario);
  }

  return (
    <View style={styles.container}>
      <DateTimePicker
        value={horario}
        mode="time"
        is24Hour={true}
        onChange={(event, date) => {
          if (date) setHorario(date);
        }}
      />

      <Button
        title="🕐 Definir Alarme"
        color={colors.purple[400]}
        onPress={fnExecutar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    gap: 20,
  },
});