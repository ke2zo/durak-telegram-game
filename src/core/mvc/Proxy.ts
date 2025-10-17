import { Notification } from "./Notification";
import { NotificationCenter } from "./NotificationCenter";
import { Observer } from "./Observer";

/**
 * Базовый класс для всех прокси в PureMVC
 */
export class Proxy {
    private _proxyName: string;
    private _data: any;

    constructor(proxyName?: string, data?: any) {
        this._proxyName = proxyName || this.constructor.name;
        this._data = data;
    }

    public get proxyName(): string {
        return this._proxyName;
    }

    public get data(): any {
        return this._data;
    }

    public set data(value: any) {
        this._data = value;
    }

    public onRegister(): void {
        // Переопределить в наследниках
    }

    public onRemove(): void {
        // Переопределить в наследниках
    }
}
