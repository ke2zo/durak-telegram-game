import { Scene } from "laya/display/Scene";
import { Sprite } from "laya/display/Sprite";
import { Text } from "laya/display/Text";
import { Button } from "laya/ui/Button";
import { Image } from "laya/ui/Image";
import { Handler } from "laya/utils/Handler";
import { GameProxy } from "../../core/mvc/proxy/GameProxy";
import { Card, Suit } from "../../core/game/cards/Card";
import { Player } from "../../core/game/players/Player";
import { CardComponent } from "../components/CardComponent";
import { PlayerHandComponent } from "../components/PlayerHandComponent";
import { TableComponent } from "../components/TableComponent";
import { GameInfoComponent } from "../components/GameInfoComponent";

/**
 * Главная игровая сцена
 */
export class GameScene extends Scene {
    private gameProxy: GameProxy;
    private background: Sprite;
    private gameInfo: GameInfoComponent;
    private table: TableComponent;
    private playerHand: PlayerHandComponent;
    private actionButtons: Sprite;
    private passButton: Button;
    private takeButton: Button;
    private gameLog: Text;

    constructor() {
        super();
        this.init();
    }

    private init(): void {
        this.createBackground();
        this.createGameInfo();
        this.createTable();
        this.createPlayerHand();
        this.createActionButtons();
        this.createGameLog();
        this.layoutComponents();
    }

    private createBackground(): void {
        this.background = new Sprite();
        this.background.graphics.drawRect(0, 0, 750, 1334, "#2E7D32");
        this.addChild(this.background);
    }

    private createGameInfo(): void {
        this.gameInfo = new GameInfoComponent();
        this.addChild(this.gameInfo);
    }

    private createTable(): void {
        this.table = new TableComponent();
        this.addChild(this.table);
    }

    private createPlayerHand(): void {
        this.playerHand = new PlayerHandComponent();
        this.playerHand.onCardSelected = Handler.create(this, this.onCardSelected);
        this.addChild(this.playerHand);
    }

    private createActionButtons(): void {
        this.actionButtons = new Sprite();
        
        this.passButton = new Button();
        this.passButton.label = "Пас";
        this.passButton.size(120, 50);
        this.passButton.pos(200, 1200);
        this.passButton.on(Button.CLICK, this, this.onPassClicked);
        this.actionButtons.addChild(this.passButton);

        this.takeButton = new Button();
        this.takeButton.label = "Взять";
        this.takeButton.size(120, 50);
        this.takeButton.pos(400, 1200);
        this.takeButton.on(Button.CLICK, this, this.onTakeClicked);
        this.actionButtons.addChild(this.takeButton);

        this.addChild(this.actionButtons);
    }

    private createGameLog(): void {
        this.gameLog = new Text();
        this.gameLog.fontSize = 16;
        this.gameLog.color = "#FFFFFF";
        this.gameLog.pos(20, 20);
        this.gameLog.size(710, 200);
        this.gameLog.wordWrap = true;
        this.addChild(this.gameLog);
    }

    private layoutComponents(): void {
        // Располагаем компоненты на экране
        this.gameInfo.pos(20, 240);
        this.table.pos(50, 350);
        this.playerHand.pos(50, 1000);
    }

    private onCardSelected(card: Card): void {
        if (!this.gameProxy) return;

        const currentPlayer = this.gameProxy.getCurrentPlayer();
        const tableCards = this.gameProxy.getTableCards();
        const defendingCards = this.gameProxy.getDefendingCards();

        // Определяем возможные действия с картой
        const canAttack = this.gameProxy.canPlayerAttackWithCard(card);
        const canDefend = this.gameProxy.canPlayerDefendWithCard(card);
        const canThrow = this.gameProxy.canPlayerThrowCard(card);

        if (canAttack && tableCards.length === defendingCards.length) {
            // Можно атаковать
            this.gameProxy.makePlayerMove(card, "attack");
        } else if (canDefend && tableCards.length > defendingCards.length) {
            // Можно защищаться
            this.gameProxy.makePlayerMove(card, "defend");
        } else if (canThrow && tableCards.length > 0) {
            // Можно подкинуть
            this.gameProxy.makePlayerMove(card, "throw");
        }
    }

    private onPassClicked(): void {
        // Логика паса
        console.log("Player passed");
    }

    private onTakeClicked(): void {
        // Логика взятия карт
        console.log("Player took cards");
    }

    public updateGameState(gameProxy: GameProxy): void {
        this.gameProxy = gameProxy;
        
        // Обновляем информацию об игре
        this.gameInfo.updateGameState(gameProxy);
        
        // Обновляем стол
        this.table.updateTable(gameProxy.getTableCards(), gameProxy.getDefendingCards());
        
        // Обновляем руку игрока
        this.playerHand.updateHand(gameProxy.getPlayerHand());
        
        // Обновляем лог игры
        this.updateGameLog(gameProxy.getGameHistory());
        
        // Обновляем состояние кнопок
        this.updateActionButtons();
    }

    private updateGameLog(history: string[]): void {
        const recentHistory = history.slice(-5); // Показываем последние 5 записей
        this.gameLog.text = recentHistory.join("\n");
    }

    private updateActionButtons(): void {
        if (!this.gameProxy) return;

        const isPlayerTurn = this.gameProxy.isPlayerTurn();
        const tableCards = this.gameProxy.getTableCards();
        const defendingCards = this.gameProxy.getDefendingCards();

        // Показываем кнопки только когда ход игрока
        this.actionButtons.visible = isPlayerTurn;
        
        // Кнопка "Взять" доступна только при защите
        this.takeButton.visible = isPlayerTurn && tableCards.length > defendingCards.length;
    }

    public onPlayerMoveSuccess(data: any): void {
        console.log("Player move successful:", data);
        // Можно добавить анимацию или звук
    }

    public onPlayerMoveFailed(data: any): void {
        console.log("Player move failed:", data);
        // Можно показать сообщение об ошибке
    }

    public onAIMoveCompleted(gameProxy: GameProxy): void {
        console.log("AI move completed");
        this.updateGameState(gameProxy);
    }

    public onAITookCards(gameProxy: GameProxy): void {
        console.log("AI took cards");
        this.updateGameState(gameProxy);
    }

    public onGameStarted(gameProxy: GameProxy): void {
        console.log("Game started");
        this.updateGameState(gameProxy);
    }
}
