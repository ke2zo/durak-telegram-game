import { Proxy } from "../mvc/Proxy";
import { DurakGame, GameState } from "../game/DurakGame";
import { Player, PlayerType } from "../game/players/Player";
import { Card, Suit } from "../game/cards/Card";

/**
 * Прокси для управления игровым состоянием
 */
export class GameProxy extends Proxy {
    public static readonly NAME: string = "GameProxy";
    
    private game: DurakGame;
    private currentPlayerId: string = "";

    constructor() {
        super(GameProxy.NAME);
        this.game = new DurakGame();
    }

    public onRegister(): void {
        super.onRegister();
        this.initializeGame();
    }

    private initializeGame(): void {
        // Добавляем игрока-человека
        const humanPlayer = this.game.addPlayer(PlayerType.HUMAN, "Вы");
        this.currentPlayerId = humanPlayer.id;

        // Добавляем AI ботов
        this.game.addPlayer(PlayerType.AI_EASY, "Легкий бот");
        this.game.addPlayer(PlayerType.AI_MEDIUM, "Средний бот");
        this.game.addPlayer(PlayerType.AI_HARD, "Сложный бот");

        // Начинаем игру
        this.game.startGame();
    }

    public getGame(): DurakGame {
        return this.game;
    }

    public getCurrentPlayerId(): string {
        return this.currentPlayerId;
    }

    public getCurrentPlayer(): Player {
        return this.game.getPlayers().find(p => p.id === this.currentPlayerId) || this.game.getPlayers()[0];
    }

    public getOtherPlayers(): Player[] {
        return this.game.getPlayers().filter(p => p.id !== this.currentPlayerId);
    }

    public getTableCards(): Card[] {
        return this.game.getTableCards();
    }

    public getDefendingCards(): Card[] {
        return this.game.getDefendingCards();
    }

    public getTrump(): Suit {
        return this.game.getTrump();
    }

    public getGameState(): GameState {
        return this.game.getState();
    }

    public getGameHistory(): string[] {
        return this.game.getHistory();
    }

    public makePlayerMove(card: Card, action: "attack" | "defend" | "throw"): boolean {
        const success = this.game.makeMove(this.currentPlayerId, card, action);
        if (success) {
            this.sendNotification("GAME_STATE_CHANGED");
        }
        return success;
    }

    public canPlayerAttackWithCard(card: Card): boolean {
        const player = this.getCurrentPlayer();
        const tableCards = this.getTableCards();
        
        if (tableCards.length === 0) {
            return true; // Первая атака - любая карта
        }

        return tableCards.some(tableCard => tableCard.rank === card.rank);
    }

    public canPlayerDefendWithCard(card: Card): boolean {
        const player = this.getCurrentPlayer();
        const tableCards = this.getTableCards();
        const defendingCards = this.getDefendingCards();
        
        if (tableCards.length === 0 || defendingCards.length >= tableCards.length) {
            return false;
        }

        const attackingCard = tableCards[defendingCards.length];
        return card.canBeat(attackingCard, this.getTrump());
    }

    public canPlayerThrowCard(card: Card): boolean {
        const tableCards = this.getTableCards();
        return tableCards.some(tableCard => tableCard.rank === card.rank);
    }

    public getPlayerHand(): Card[] {
        return this.getCurrentPlayer().getHand();
    }

    public isPlayerTurn(): boolean {
        const currentGamePlayer = this.game.getCurrentPlayer();
        return currentGamePlayer.id === this.currentPlayerId;
    }
}
