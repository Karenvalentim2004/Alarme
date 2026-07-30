import * as Notifications from 'expo-notifications'

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldSetBadge: false,
  }),
})

export async function requestPermissaoNotificacao() {
  const { status } = await Notifications.requestPermissionsAsync()

  return status === 'granted'
}

export async function definirAlarme(data: Date) {
  const hora = data.getHours().toString().padStart(2, '0')
  const minuto = data.getMinutes().toString().padStart(2, '0')

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Alarme',
      body: `Esse é o alarme das ${hora}:${minuto}.`,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: data,
    },
  })
}