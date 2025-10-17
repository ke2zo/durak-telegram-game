import { Notification } from "./Notification";
import { NotificationCenter } from "./NotificationCenter";
import { Observer } from "./Observer";

/**
 * Базовый класс для всех медиаторов в PureMVC
 */
export class Mediator {
    private _mediatorName: string;
    private _viewComponent: any;

    constructor(mediatorName?: string, viewComponent?: any) {
        this._mediatorName = mediatorName || this.constructor.name;
        this._viewComponent = viewComponent;
    }

    public get mediatorName(): string {
        return this._mediatorName;
    }

    public get viewComponent(): any {
        return this._viewComponent;
    }

    public set viewComponent(value: any) {
        this._viewComponent = value;
    }

    public listNotificationInterests(): string[] {
        return [];
    }

    public handleNotification(notification: Notification): void {
        // Переопределить в наследниках
    }

    public onRegister(): void {
        // Переопределить в наследниках
    }

    public onRemove(): void {
        // Переопределить в наследниках
    }
}
