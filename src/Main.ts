import { Laya } from "Laya";
import { Scene } from "laya/display/Scene";
import { Facade } from "./core/mvc/Facade";
import { GameFacade } from "./core/mvc/GameFacade";
import { GameScene } from "./ui/scenes/GameScene";
import { TelegramManager } from "./core/telegram/TelegramManager";

export class Main {
    private facade: GameFacade;
    private telegramManager: TelegramManager;

    constructor() {
        this.init();
    }

    private init(): void {
        // Инициализация Telegram Web App
        this.telegramManager = new TelegramManager();
        this.telegramManager.init();

        // Инициализация PureMVC Facade
        this.facade = GameFacade.getInstance();
        this.facade.startup();

        // Загрузка ресурсов и запуск игры
        this.loadAssets();
    }

    private loadAssets(): void {
        // В демо-версии используем программно созданные ресурсы
        // В реальном проекте здесь должна быть загрузка изображений
        console.log("Loading demo resources...");
        
        // Имитируем загрузку ресурсов
        setTimeout(() => {
            this.onAssetsLoaded();
        }, 100);
    }

    private onAssetsLoaded(): void {
        console.log("Assets loaded successfully");
        
        // Создаем главную сцену игры
        const gameScene = new GameScene();
        Laya.stage.addChild(gameScene);
        
        // Регистрируем все компоненты PureMVC
        this.registerMVCComponents(gameScene);
        
        // Уведомляем фасад о готовности
        this.facade.sendNotification("GAME_READY");
    }

    private async registerMVCComponents(gameScene: GameScene): Promise<void> {
        try {
            // Регистрируем прокси
            const { GameProxy } = await import("./core/mvc/proxy/GameProxy");
            this.facade.registerProxy(new GameProxy());

            // Регистрируем команды
            const { StartGameCommand, PlayerMoveCommand, AIMoveCommand } = await import("./core/mvc/command/GameCommands");
            this.facade.registerCommand("START_GAME", StartGameCommand);
            this.facade.registerCommand("PLAYER_MOVE", PlayerMoveCommand);
            this.facade.registerCommand("AI_MOVE", AIMoveCommand);

            // Регистрируем медиатор
            const { GameSceneMediator } = await import("./core/mvc/mediator/GameSceneMediator");
            const mediator = new GameSceneMediator(gameScene);
            this.facade.registerMediator(mediator);

            console.log("MVC components registered successfully");
        } catch (error) {
            console.error("Error registering MVC components:", error);
        }
    }
}
