/**
 * Базовый класс для всех уведомлений в PureMVC
 */
export class Notification {
    private _name: string;
    private _body: any;
    private _type: string;

    constructor(name: string, body?: any, type?: string) {
        this._name = name;
        this._body = body;
        this._type = type;
    }

    public get name(): string {
        return this._name;
    }

    public get body(): any {
        return this._body;
    }

    public get type(): string {
        return this._type;
    }

    public toString(): string {
        return `Notification: ${this._name}`;
    }
}
