import { Notification } from "./Notification";
import { NotificationCenter } from "./NotificationCenter";
import { Observer } from "./Observer";

/**
 * Базовый класс для всех команд в PureMVC
 */
export class SimpleCommand {
    public execute(notification: Notification): void {
        // Переопределить в наследниках
    }
}
