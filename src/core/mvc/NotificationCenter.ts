import { Notification } from "./Notification";
import { Observer } from "./Observer";

/**
 * Менеджер уведомлений для PureMVC
 */
export class NotificationCenter {
    private static _instance: NotificationCenter;
    private _observerMap: Map<string, Observer[]>;

    private constructor() {
        this._observerMap = new Map();
    }

    public static getInstance(): NotificationCenter {
        if (!NotificationCenter._instance) {
            NotificationCenter._instance = new NotificationCenter();
        }
        return NotificationCenter._instance;
    }

    public addObserver(notificationName: string, observer: Observer): void {
        if (!this._observerMap.has(notificationName)) {
            this._observerMap.set(notificationName, []);
        }
        
        const observers = this._observerMap.get(notificationName)!;
        observers.push(observer);
    }

    public removeObserver(notificationName: string, notifyContext: any): void {
        const observers = this._observerMap.get(notificationName);
        if (observers) {
            const index = observers.findIndex(observer => 
                observer.compareNotifyContext(notifyContext)
            );
            if (index !== -1) {
                observers.splice(index, 1);
            }
        }
    }

    public notifyObservers(notification: Notification): void {
        const observers = this._observerMap.get(notification.name);
        if (observers) {
            observers.forEach(observer => {
                observer.notifyObserver(notification);
            });
        }
    }

    public hasObserver(notificationName: string, notifyContext: any): boolean {
        const observers = this._observerMap.get(notificationName);
        if (observers) {
            return observers.some(observer => 
                observer.compareNotifyContext(notifyContext)
            );
        }
        return false;
    }
}
