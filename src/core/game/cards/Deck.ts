import { Card, Suit, Rank } from "./Card";

/**
 * Колода карт для игры в дурака
 */
export class Deck {
    private cards: Card[] = [];
    private trump: Suit;

    constructor() {
        this.createDeck();
        this.shuffle();
        this.trump = this.cards[0].suit; // Первая карта определяет козырь
    }

    private createDeck(): void {
        const suits = [Suit.HEARTS, Suit.DIAMONDS, Suit.CLUBS, Suit.SPADES];
        const ranks = [Rank.SIX, Rank.SEVEN, Rank.EIGHT, Rank.NINE, Rank.TEN, 
                      Rank.JACK, Rank.QUEEN, Rank.KING, Rank.ACE];

        for (const suit of suits) {
            for (const rank of ranks) {
                this.cards.push(new Card(suit, rank));
            }
        }
    }

    public shuffle(): void {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        }
    }

    public dealCard(): Card | null {
        return this.cards.pop() || null;
    }

    public dealCards(count: number): Card[] {
        const dealtCards: Card[] = [];
        for (let i = 0; i < count && this.cards.length > 0; i++) {
            const card = this.dealCard();
            if (card) {
                dealtCards.push(card);
            }
        }
        return dealtCards;
    }

    public getTrump(): Suit {
        return this.trump;
    }

    public getRemainingCards(): number {
        return this.cards.length;
    }

    public isEmpty(): boolean {
        return this.cards.length === 0;
    }

    public getCards(): Card[] {
        return [...this.cards];
    }
}
