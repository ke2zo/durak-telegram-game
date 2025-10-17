import { GameFacade } from "../mvc/GameFacade";

/**
 * Менеджер для интеграции с Telegram Mini Apps
 */
export class TelegramManager {
    private webApp: any;
    private facade: GameFacade;

    constructor() {
        this.webApp = (window as any).Telegram?.WebApp;
        this.facade = GameFacade.getInstance();
    }

    public init(): void {
        if (!this.webApp) {
            console.warn("Telegram WebApp not available, running in development mode");
            this.initDevelopmentMode();
            return;
        }

        this.setupTelegramWebApp();
    }

    private setupTelegramWebApp(): void {
        // Настраиваем Telegram Web App
        this.webApp.ready();
        this.webApp.expand();

        // Настраиваем тему
        this.setupTheme();

        // Настраиваем кнопки
        this.setupButtons();

        // Обрабатываем события
        this.setupEventHandlers();

        console.log("Telegram WebApp initialized");
    }

    private setupTheme(): void {
        const themeParams = this.webApp.themeParams;
        
        // Применяем цвета темы Telegram
        if (themeParams.bg_color) {
            document.body.style.backgroundColor = themeParams.bg_color;
        }
        
        if (themeParams.text_color) {
            document.body.style.color = themeParams.text_color;
        }
    }

    private setupButtons(): void {
        // Настраиваем главную кнопку
        this.webApp.MainButton.setText("Начать игру");
        this.webApp.MainButton.onClick(() => {
            this.startGame();
        });

        // Настраиваем кнопку "Назад"
        this.webApp.BackButton.onClick(() => {
            this.exitGame();
        });
    }

    private setupEventHandlers(): void {
        // Обрабатываем изменения размера окна
        this.webApp.onEvent('viewportChanged', () => {
            this.handleViewportChange();
        });

        // Обрабатываем закрытие приложения
        this.webApp.onEvent('beforeUnload', () => {
            this.saveGameState();
        });
    }

    private initDevelopmentMode(): void {
        console.log("Running in development mode");
        // В режиме разработки можно добавить заглушки для тестирования
    }

    private startGame(): void {
        this.webApp.MainButton.hide();
        this.webApp.BackButton.show();
        
        // Отправляем команду начала игры
        this.facade.sendNotification("START_GAME");
    }

    private exitGame(): void {
        this.webApp.close();
    }

    private handleViewportChange(): void {
        const viewportHeight = this.webApp.viewportHeight;
        const viewportStableHeight = this.webApp.viewportStableHeight;
        
        console.log(`Viewport changed: ${viewportHeight}x${viewportStableHeight}`);
        
        // Можно обновить размеры игрового поля
        this.facade.sendNotification("VIEWPORT_CHANGED", {
            height: viewportHeight,
            stableHeight: viewportStableHeight
        });
    }

    private saveGameState(): void {
        // Сохраняем состояние игры в localStorage
        const gameState = this.getGameState();
        localStorage.setItem('durak_game_state', JSON.stringify(gameState));
    }

    private getGameState(): any {
        // Получаем состояние игры из фасада
        return {
            timestamp: Date.now(),
            // Другие данные о состоянии игры
        };
    }

    public loadGameState(): any {
        const savedState = localStorage.getItem('durak_game_state');
        if (savedState) {
            return JSON.parse(savedState);
        }
        return null;
    }

    public sendDataToBot(data: any): void {
        if (this.webApp) {
            this.webApp.sendData(JSON.stringify(data));
        }
    }

    public showAlert(message: string): void {
        if (this.webApp) {
            this.webApp.showAlert(message);
        } else {
            alert(message);
        }
    }

    public showConfirm(message: string, callback: (confirmed: boolean) => void): void {
        if (this.webApp) {
            this.webApp.showConfirm(message, callback);
        } else {
            const confirmed = confirm(message);
            callback(confirmed);
        }
    }

    public hapticFeedback(type: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft' = 'medium'): void {
        if (this.webApp?.HapticFeedback) {
            this.webApp.HapticFeedback.impactOccurred(type);
        }
    }

    public getUserData(): any {
        if (this.webApp) {
            return {
                id: this.webApp.initDataUnsafe.user?.id,
                username: this.webApp.initDataUnsafe.user?.username,
                firstName: this.webApp.initDataUnsafe.user?.first_name,
                lastName: this.webApp.initDataUnsafe.user?.last_name,
                languageCode: this.webApp.initDataUnsafe.user?.language_code
            };
        }
        return null;
    }

    public isTelegramEnvironment(): boolean {
        return !!this.webApp;
    }
}
