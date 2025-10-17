import { Mediator } from "../Mediator";
import { Notification } from "../Notification";
import { GameProxy } from "../proxy/GameProxy";
import { GameScene } from "../../ui/scenes/GameScene";
import { Card } from "../../core/game/cards/Card";

/**
 * Медиатор для игровой сцены
 */
export class GameSceneMediator extends Mediator {
    public static readonly NAME: string = "GameSceneMediator";

    constructor(viewComponent: GameScene) {
        super(GameSceneMediator.NAME, viewComponent);
    }

    public listNotificationInterests(): string[] {
        return [
            "GAME_STATE_CHANGED",
            "PLAYER_MOVE_SUCCESS",
            "PLAYER_MOVE_FAILED",
            "AI_MOVE_COMPLETED",
            "AI_TOOK_CARDS",
            "GAME_STARTED"
        ];
    }

    public handleNotification(notification: Notification): void {
        const gameProxy = this.facade.retrieveProxy(GameProxy.NAME) as GameProxy;
        if (!gameProxy) return;

        switch (notification.name) {
            case "GAME_STATE_CHANGED":
                this.updateGameState(gameProxy);
                break;
            case "PLAYER_MOVE_SUCCESS":
                this.onPlayerMoveSuccess(notification.body);
                break;
            case "PLAYER_MOVE_FAILED":
                this.onPlayerMoveFailed(notification.body);
                break;
            case "AI_MOVE_COMPLETED":
                this.onAIMoveCompleted(gameProxy);
                break;
            case "AI_TOOK_CARDS":
                this.onAITookCards(gameProxy);
                break;
            case "GAME_STARTED":
                this.onGameStarted(gameProxy);
                break;
        }
    }

    private updateGameState(gameProxy: GameProxy): void {
        const scene = this.viewComponent as GameScene;
        if (scene) {
            scene.updateGameState(gameProxy);
        }
    }

    private onPlayerMoveSuccess(data: any): void {
        const scene = this.viewComponent as GameScene;
        if (scene) {
            scene.onPlayerMoveSuccess(data);
        }
    }

    private onPlayerMoveFailed(data: any): void {
        const scene = this.viewComponent as GameScene;
        if (scene) {
            scene.onPlayerMoveFailed(data);
        }
    }

    private onAIMoveCompleted(gameProxy: GameProxy): void {
        const scene = this.viewComponent as GameScene;
        if (scene) {
            scene.onAIMoveCompleted(gameProxy);
        }
    }

    private onAITookCards(gameProxy: GameProxy): void {
        const scene = this.viewComponent as GameScene;
        if (scene) {
            scene.onAITookCards(gameProxy);
        }
    }

    private onGameStarted(gameProxy: GameProxy): void {
        const scene = this.viewComponent as GameScene;
        if (scene) {
            scene.onGameStarted(gameProxy);
        }
    }

    public onRegister(): void {
        super.onRegister();
        console.log("GameSceneMediator registered");
    }

    public onRemove(): void {
        super.onRemove();
        console.log("GameSceneMediator removed");
    }
}
