import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldSetBadge: false,
  }),
});

export async function requestPermissaoNotificacao() {
  const { status } = await Notifications.requestPermissionsAsync();

  return status === 'granted';
}

export async function definirNotificacao(data: Date) {
  const agora = new Date();
  const dataAlarme = new Date(data);

  if (dataAlarme <= agora) {
    dataAlarme.setDate(dataAlarme.getDate() + 1);
  }

  const hora = dataAlarme.getHours().toString().padStart(2, '0');
  const minuto = dataAlarme.getMinutes().toString().padStart(2, '0');

  const trigger: Notifications.NotificationTriggerInput = {
    type: Notifications.SchedulableTriggerInputTypes.DATE,
    date: dataAlarme,
  };

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Alarme',
      body: `Esse é o alarme das ${hora}:${minuto}.`,
      sound: true,
    },
    trigger,
  });
}