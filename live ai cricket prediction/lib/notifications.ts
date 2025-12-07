// Push notification service
export interface NotificationOptions {
  title: string
  body: string
  icon?: string
  badge?: string
  tag?: string
  data?: any
}

export class NotificationService {
  private static instance: NotificationService
  private enabled: boolean = false

  private constructor() {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      this.enabled = Notification.permission === 'granted'
    }
  }

  static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService()
    }
    return NotificationService.instance
  }

  async requestPermission(): Promise<boolean> {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return false
    }

    if (Notification.permission === 'granted') {
      this.enabled = true
      return true
    }

    if (Notification.permission === 'default') {
      const permission = await Notification.requestPermission()
      this.enabled = permission === 'granted'
      return this.enabled
    }

    return false
  }

  async sendNotification(options: NotificationOptions): Promise<void> {
    if (!this.enabled || typeof window === 'undefined' || !('Notification' in window)) {
      return
    }

    if (Notification.permission === 'granted') {
      new Notification(options.title, {
        body: options.body,
        icon: options.icon || '/icon-192x192.png',
        badge: options.badge || '/badge-72x72.png',
        tag: options.tag,
        data: options.data,
      })
    }
  }

  sendMatchStart(matchTitle: string, teams: string[]) {
    this.sendNotification({
      title: '🏏 Match Started!',
      body: `${teams[0]} vs ${teams[1]} has begun`,
      tag: `match-${matchTitle}`,
      data: { type: 'match-start', matchTitle },
    })
  }

  sendWicket(matchTitle: string, batsman: string) {
    this.sendNotification({
      title: '🎯 Wicket!',
      body: `${batsman} is out in ${matchTitle}`,
      tag: `wicket-${matchTitle}`,
      data: { type: 'wicket', matchTitle, batsman },
    })
  }

  sendPrediction(matchTitle: string, prediction: string) {
    this.sendNotification({
      title: '🤖 New Prediction',
      body: `${matchTitle}: ${prediction}`,
      tag: `prediction-${matchTitle}`,
      data: { type: 'prediction', matchTitle, prediction },
    })
  }

  sendMilestone(matchTitle: string, milestone: string) {
    this.sendNotification({
      title: '⭐ Milestone Reached!',
      body: `${matchTitle}: ${milestone}`,
      tag: `milestone-${matchTitle}`,
      data: { type: 'milestone', matchTitle, milestone },
    })
  }
}

