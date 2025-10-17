import { Card, Suit } from "./Card";

/**
 * Типы игроков
 */
export enum PlayerType {
    HUMAN = "human",
    AI_EASY = "ai_easy",
    AI_MEDIUM = "ai_medium",
    AI_HARD = "ai_hard"
}

/**
 * Базовый класс игрока
 */
export abstract class Player {
    public readonly id: string;
    public readonly name: string;
    public readonly type: PlayerType;
    protected hand: Card[] = [];
    protected isAttacking: boolean = false;

    constructor(id: string, name: string, type: PlayerType) {
        this.id = id;
        this.name = name;
        this.type = type;
    }

    public addCard(card: Card): void {
        this.hand.push(card);
        this.sortHand();
    }

    public addCards(cards: Card[]): void {
        this.hand.push(...cards);
        this.sortHand();
    }

    public removeCard(card: Card): boolean {
        const index = this.hand.findIndex(c => c.equals(card));
        if (index !== -1) {
            this.hand.splice(index, 1);
            return true;
        }
        return false;
    }

    public getHand(): Card[] {
        return [...this.hand];
    }

    public getHandSize(): number {
        return this.hand.length;
    }

    public hasCard(card: Card): boolean {
        return this.hand.some(c => c.equals(card));
    }

    public isEmpty(): boolean {
        return this.hand.length === 0;
    }

    public setAttacking(attacking: boolean): void {
        this.isAttacking = attacking;
    }

    public isAttackingPlayer(): boolean {
        return this.isAttacking;
    }

    protected sortHand(): void {
        // Сортируем карты по масти, затем по рангу
        this.hand.sort((a, b) => {
            if (a.suit !== b.suit) {
                return a.suit.localeCompare(b.suit);
            }
            return a.value - b.value;
        });
    }

    /**
     * Абстрактный метод для получения карты для атаки
     */
    public abstract getAttackCard(trump: Suit, tableCards: Card[]): Card | null;

    /**
     * Абстрактный метод для получения карты для защиты
     */
    public abstract getDefenseCard(attackingCard: Card, trump: Suit): Card | null;

    /**
     * Абстрактный метод для принятия решения о подкидывании карт
     */
    public abstract shouldThrowCards(tableCards: Card[], trump: Suit): Card[];

    /**
     * Абстрактный метод для принятия решения о взятии карт
     */
    public abstract shouldTakeCards(): boolean;
}
