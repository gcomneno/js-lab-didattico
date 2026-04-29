import { EmailNotification, PushNotification, SMSNotification } from "./products";

export type NotificationType = "email" | "sms" | "push";

export default function createNotification(type: NotificationType) {
  switch (type) {
    case "email":
      return new EmailNotification();
    case "sms":
      return new SMSNotification();
    case "push":
      return new PushNotification();
  }
}
