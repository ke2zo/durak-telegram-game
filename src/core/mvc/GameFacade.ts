import { Notification } from "./Notification";
import { NotificationCenter } from "./NotificationCenter";
import { Observer } from "./Observer";
import { Proxy } from "./Proxy";
import { SimpleCommand } from "./SimpleCommand";
import { Mediator } from "./Mediator";

/**
 * Основной Facade для игры Дурак
 */
export class GameFacade {
    private static _instance: GameFacade;
    private _notificationCenter: NotificationCenter;
    private _proxyMap: Map<string, Proxy>;
    private _commandMap: Map<string, Function>;
    private _mediatorMap: Map<string, Mediator>;

    private constructor() {
        this._notificationCenter = NotificationCenter.getInstance();
        this._proxyMap = new Map();
        this._commandMap = new Map();
        this._mediatorMap = new Map();
    }

    public static getInstance(): GameFacade {
        if (!GameFacade._instance) {
            GameFacade._instance = new GameFacade();
        }
        return GameFacade._instance;
    }

    public startup(): void {
        this.registerCommands();
        this.registerProxies();
        this.registerMediators();
        this.sendNotification("STARTUP");
    }

    public registerProxy(proxy: Proxy): void {
        this._proxyMap.set(proxy.proxyName, proxy);
        proxy.onRegister();
    }

    public retrieveProxy(proxyName: string): Proxy | undefined {
        return this._proxyMap.get(proxyName);
    }

    public removeProxy(proxyName: string): Proxy | undefined {
        const proxy = this._proxyMap.get(proxyName);
        if (proxy) {
            this._proxyMap.delete(proxyName);
            proxy.onRemove();
        }
        return proxy;
    }

    public registerCommand(notificationName: string, commandClassRef: Function): void {
        this._commandMap.set(notificationName, commandClassRef);
    }

    public removeCommand(notificationName: string): void {
        this._commandMap.delete(notificationName);
    }

    public registerMediator(mediator: Mediator): void {
        this._mediatorMap.set(mediator.mediatorName, mediator);
        
        // Регистрируем интересы медиатора
        const interests = mediator.listNotificationInterests();
        interests.forEach(notificationName => {
            const observer = new Observer(mediator.handleNotification.bind(mediator), mediator);
            this._notificationCenter.addObserver(notificationName, observer);
        });

        mediator.onRegister();
    }

    public retrieveMediator(mediatorName: string): Mediator | undefined {
        return this._mediatorMap.get(mediatorName);
    }

    public removeMediator(mediatorName: string): Mediator | undefined {
        const mediator = this._mediatorMap.get(mediatorName);
        if (mediator) {
            this._mediatorMap.delete(mediatorName);
            
            // Удаляем интересы медиатора
            const interests = mediator.listNotificationInterests();
            interests.forEach(notificationName => {
                this._notificationCenter.removeObserver(notificationName, mediator);
            });

            mediator.onRemove();
        }
        return mediator;
    }

    public sendNotification(notificationName: string, body?: any, type?: string): void {
        const notification = new Notification(notificationName, body, type);
        
        // Проверяем, есть ли команда для этого уведомления
        const commandClassRef = this._commandMap.get(notificationName);
        if (commandClassRef) {
            const command = new commandClassRef();
            command.execute(notification);
        }

        // Уведомляем всех наблюдателей
        this._notificationCenter.notifyObservers(notification);
    }

    private registerCommands(): void {
        // Команды будут зарегистрированы динамически
    }

    private registerProxies(): void {
        // Прокси будут зарегистрированы динамически
    }

    private registerMediators(): void {
        // Медиаторы будут зарегистрированы динамически при создании сцен
    }
}
