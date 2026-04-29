export interface NotificationService {
  send(message: string): string;
}

export default function notify(service: NotificationService, message: string): string {
  if (!service || typeof service.send !== "function") {
    throw new Error("Servizio di notifica non compatibile");
  }

  return service.send(message);
}
