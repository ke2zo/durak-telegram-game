import { Notification } from "./Notification";

/**
 * Интерфейс для наблюдателей в PureMVC
 */
export interface IObserver {
    notifyObserver(notification: Notification): void;
    compareNotifyContext(object: any): boolean;
}

/**
 * Реализация наблюдателя
 */
export class Observer implements IObserver {
    private _notify: Function;
    private _context: any;

    constructor(notifyMethod: Function, notifyContext: any) {
        this._notify = notifyMethod;
        this._context = notifyContext;
    }

    public notifyObserver(notification: Notification): void {
        this._notify.call(this._context, notification);
    }

    public compareNotifyContext(object: any): boolean {
        return this._context === object;
    }
}
