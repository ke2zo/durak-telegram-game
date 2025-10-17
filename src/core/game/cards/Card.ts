/**
 * Масти карт
 */
export enum Suit {
    HEARTS = "hearts",    // Черви
    DIAMONDS = "diamonds", // Бубны
    CLUBS = "clubs",      // Трефы
    SPADES = "spades"     // Пики
}

/**
 * Ранги карт
 */
export enum Rank {
    SIX = 6,
    SEVEN = 7,
    EIGHT = 8,
    NINE = 9,
    TEN = 10,
    JACK = 11,
    QUEEN = 12,
    KING = 13,
    ACE = 14
}

/**
 * Класс карты
 */
export class Card {
    public readonly suit: Suit;
    public readonly rank: Rank;
    public readonly value: number; // Значение для сравнения карт

    constructor(suit: Suit, rank: Rank) {
        this.suit = suit;
        this.rank = rank;
        this.value = this.calculateValue();
    }

    private calculateValue(): number {
        // В дураке карты сравниваются по рангу, масть не важна для сравнения
        return this.rank;
    }

    /**
     * Проверяет, может ли эта карта побить другую карту
     */
    public canBeat(other: Card, trump: Suit): boolean {
        // Если карты одной масти, сравниваем по рангу
        if (this.suit === other.suit) {
            return this.value > other.value;
        }
        
        // Если наша карта козырь, а чужая нет - можем побить
        if (this.suit === trump && other.suit !== trump) {
            return true;
        }
        
        // Если чужая карта козырь, а наша нет - не можем побить
        if (other.suit === trump && this.suit !== trump) {
            return false;
        }
        
        // Если обе карты не козыри разных мастей - не можем побить
        return false;
    }

    /**
     * Проверяет, является ли карта козырем
     */
    public isTrump(trump: Suit): boolean {
        return this.suit === trump;
    }

    public toString(): string {
        const rankNames = {
            [Rank.SIX]: "6",
            [Rank.SEVEN]: "7",
            [Rank.EIGHT]: "8",
            [Rank.NINE]: "9",
            [Rank.TEN]: "10",
            [Rank.JACK]: "J",
            [Rank.QUEEN]: "Q",
            [Rank.KING]: "K",
            [Rank.ACE]: "A"
        };

        const suitSymbols = {
            [Suit.HEARTS]: "♥",
            [Suit.DIAMONDS]: "♦",
            [Suit.CLUBS]: "♣",
            [Suit.SPADES]: "♠"
        };

        return `${rankNames[this.rank]}${suitSymbols[this.suit]}`;
    }

    public equals(other: Card): boolean {
        return this.suit === other.suit && this.rank === other.rank;
    }
}
