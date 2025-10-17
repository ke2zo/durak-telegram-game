import { Deck } from "./cards/Deck";
import { Card, Suit } from "./cards/Card";
import { Player, PlayerType } from "./players/Player";
import { HumanPlayer } from "./players/HumanPlayer";
import { EasyAIPlayer } from "./ai/EasyAIPlayer";
import { MediumAIPlayer } from "./ai/MediumAIPlayer";
import { HardAIPlayer } from "./ai/HardAIPlayer";

/**
 * Состояния игры
 */
export enum GameState {
    WAITING_FOR_PLAYERS = "waiting_for_players",
    DEALING_CARDS = "dealing_cards",
    PLAYING = "playing",
    ROUND_END = "round_end",
    GAME_END = "game_end"
}

/**
 * Основная игровая логика
 */
export class DurakGame {
    private players: Player[] = [];
    private deck: Deck;
    private trump: Suit;
    private currentPlayerIndex: number = 0;
    private attackingPlayerIndex: number = 0;
    private tableCards: Card[] = [];
    private defendingCards: Card[] = [];
    private state: GameState = GameState.WAITING_FOR_PLAYERS;
    private gameHistory: string[] = [];

    constructor() {
        this.deck = new Deck();
        this.trump = this.deck.getTrump();
    }

    /**
     * Добавляет игрока в игру
     */
    public addPlayer(type: PlayerType, name: string): Player {
        const playerId = `player_${this.players.length + 1}`;
        let player: Player;

        switch (type) {
            case PlayerType.HUMAN:
                player = new HumanPlayer(playerId, name);
                break;
            case PlayerType.AI_EASY:
                player = new EasyAIPlayer(playerId, name);
                break;
            case PlayerType.AI_MEDIUM:
                player = new MediumAIPlayer(playerId, name);
                break;
            case PlayerType.AI_HARD:
                player = new HardAIPlayer(playerId, name);
                break;
            default:
                throw new Error(`Unknown player type: ${type}`);
        }

        this.players.push(player);
        this.addToHistory(`Игрок ${name} присоединился к игре`);
        return player;
    }

    /**
     * Начинает новую игру
     */
    public startGame(): void {
        if (this.players.length < 2) {
            throw new Error("Недостаточно игроков для начала игры");
        }

        this.state = GameState.DEALING_CARDS;
        this.dealCards();
        this.state = GameState.PLAYING;
        this.attackingPlayerIndex = this.findPlayerWithLowestTrump();
        this.currentPlayerIndex = this.attackingPlayerIndex;
        
        this.addToHistory(`Игра началась! Козырь: ${this.getTrumpName()}`);
        this.addToHistory(`Игрок ${this.players[this.attackingPlayerIndex].name} начинает атаку`);
    }

    /**
     * Раздает карты игрокам
     */
    private dealCards(): void {
        // Раздаем по 6 карт каждому игроку
        for (let i = 0; i < 6; i++) {
            for (const player of this.players) {
                const card = this.deck.dealCard();
                if (card) {
                    player.addCard(card);
                }
            }
        }
    }

    /**
     * Находит игрока с младшим козырем
     */
    private findPlayerWithLowestTrump(): number {
        let lowestTrumpValue = 15;
        let playerIndex = 0;

        for (let i = 0; i < this.players.length; i++) {
            const player = this.players[i];
            const trumpCards = player.getHand().filter(card => card.isTrump(this.trump));
            
            if (trumpCards.length > 0) {
                const minTrumpValue = Math.min(...trumpCards.map(card => card.value));
                if (minTrumpValue < lowestTrumpValue) {
                    lowestTrumpValue = minTrumpValue;
                    playerIndex = i;
                }
            }
        }

        return playerIndex;
    }

    /**
     * Обрабатывает ход игрока
     */
    public makeMove(playerId: string, card: Card, action: "attack" | "defend" | "throw"): boolean {
        const player = this.players.find(p => p.id === playerId);
        if (!player) return false;

        if (this.currentPlayerIndex !== this.players.indexOf(player)) {
            return false; // Не очередь этого игрока
        }

        switch (action) {
            case "attack":
                return this.handleAttack(player, card);
            case "defend":
                return this.handleDefense(player, card);
            case "throw":
                return this.handleThrow(player, card);
            default:
                return false;
        }
    }

    /**
     * Обрабатывает атаку
     */
    private handleAttack(player: Player, card: Card): boolean {
        if (!player.hasCard(card)) return false;

        // Проверяем валидность атаки
        if (this.tableCards.length === 0) {
            // Первая атака - любая карта
            this.tableCards.push(card);
            player.removeCard(card);
            this.addToHistory(`${player.name} атакует картой ${card.toString()}`);
            this.nextPlayer();
            return true;
        } else {
            // Проверяем, есть ли на столе карта того же ранга
            const canAttack = this.tableCards.some(tableCard => tableCard.rank === card.rank);
            if (canAttack) {
                this.tableCards.push(card);
                player.removeCard(card);
                this.addToHistory(`${player.name} подкидывает карту ${card.toString()}`);
                this.nextPlayer();
                return true;
            }
        }

        return false;
    }

    /**
     * Обрабатывает защиту
     */
    private handleDefense(player: Player, card: Card): boolean {
        if (!player.hasCard(card)) return false;

        const lastAttackingCard = this.tableCards[this.tableCards.length - 1];
        if (!lastAttackingCard) return false;

        if (card.canBeat(lastAttackingCard, this.trump)) {
            this.defendingCards.push(card);
            player.removeCard(card);
            this.addToHistory(`${player.name} защищается картой ${card.toString()}`);
            
            // Проверяем, закончилась ли защита
            if (this.defendingCards.length === this.tableCards.length) {
                this.endRound();
            } else {
                this.nextPlayer();
            }
            return true;
        }

        return false;
    }

    /**
     * Обрабатывает подкидывание карт
     */
    private handleThrow(player: Player, card: Card): boolean {
        if (!player.hasCard(card)) return false;

        // Проверяем, можно ли подкинуть эту карту
        const canThrow = this.tableCards.some(tableCard => tableCard.rank === card.rank);
        if (canThrow) {
            this.tableCards.push(card);
            player.removeCard(card);
            this.addToHistory(`${player.name} подкидывает карту ${card.toString()}`);
            this.nextPlayer();
            return true;
        }

        return false;
    }

    /**
     * Передает ход следующему игроку
     */
    private nextPlayer(): void {
        this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length;
    }

    /**
     * Завершает раунд
     */
    private endRound(): void {
        this.addToHistory("Раунд завершен");
        
        // Очищаем стол
        this.tableCards = [];
        this.defendingCards = [];

        // Добираем карты игрокам
        this.dealCardsToPlayers();

        // Проверяем условия окончания игры
        if (this.checkGameEnd()) {
            this.state = GameState.GAME_END;
            this.addToHistory("Игра окончена!");
        } else {
            // Определяем следующего атакующего
            this.attackingPlayerIndex = (this.attackingPlayerIndex + 1) % this.players.length;
            this.currentPlayerIndex = this.attackingPlayerIndex;
            this.addToHistory(`Игрок ${this.players[this.attackingPlayerIndex].name} начинает новый раунд`);
        }
    }

    /**
     * Добирает карты игрокам до 6
     */
    private dealCardsToPlayers(): void {
        for (const player of this.players) {
            while (player.getHandSize() < 6 && !this.deck.isEmpty()) {
                const card = this.deck.dealCard();
                if (card) {
                    player.addCard(card);
                }
            }
        }
    }

    /**
     * Проверяет условия окончания игры
     */
    private checkGameEnd(): boolean {
        // Игра заканчивается, когда у кого-то заканчиваются карты
        return this.players.some(player => player.isEmpty());
    }

    /**
     * Получает текущего игрока
     */
    public getCurrentPlayer(): Player {
        return this.players[this.currentPlayerIndex];
    }

    /**
     * Получает всех игроков
     */
    public getPlayers(): Player[] {
        return [...this.players];
    }

    /**
     * Получает карты на столе
     */
    public getTableCards(): Card[] {
        return [...this.tableCards];
    }

    /**
     * Получает карты защиты
     */
    public getDefendingCards(): Card[] {
        return [...this.defendingCards];
    }

    /**
     * Получает козырь
     */
    public getTrump(): Suit {
        return this.trump;
    }

    /**
     * Получает название козыря
     */
    public getTrumpName(): string {
        const suitNames = {
            [Suit.HEARTS]: "Черви",
            [Suit.DIAMONDS]: "Бубны",
            [Suit.CLUBS]: "Трефы",
            [Suit.SPADES]: "Пики"
        };
        return suitNames[this.trump];
    }

    /**
     * Получает текущее состояние игры
     */
    public getState(): GameState {
        return this.state;
    }

    /**
     * Получает историю игры
     */
    public getHistory(): string[] {
        return [...this.gameHistory];
    }

    /**
     * Добавляет запись в историю
     */
    private addToHistory(message: string): void {
        this.gameHistory.push(`${new Date().toLocaleTimeString()}: ${message}`);
    }

    /**
     * Получает колоду карт
     */
    public getDeck(): Deck {
        return this.deck;
    }
}
