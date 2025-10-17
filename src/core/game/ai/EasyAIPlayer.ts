import { Player, PlayerType } from "./Player";
import { Card, Suit, Rank } from "../cards/Card";

/**
 * Легкий AI бот
 */
export class EasyAIPlayer extends Player {
    constructor(id: string, name: string) {
        super(id, name, PlayerType.AI_EASY);
    }

    public getAttackCard(trump: Suit, tableCards: Card[]): Card | null {
        if (this.hand.length === 0) return null;

        // Легкий AI просто выбирает случайную карту
        const randomIndex = Math.floor(Math.random() * this.hand.length);
        return this.hand[randomIndex];
    }

    public getDefenseCard(attackingCard: Card, trump: Suit): Card | null {
        // Ищем карту, которой можно побить атакующую
        for (const card of this.hand) {
            if (card.canBeat(attackingCard, trump)) {
                return card;
            }
        }
        return null;
    }

    public shouldThrowCards(tableCards: Card[], trump: Suit): Card[] {
        const cardsToThrow: Card[] = [];
        
        // Легкий AI подкидывает карты с вероятностью 30%
        for (const tableCard of tableCards) {
            if (Math.random() < 0.3) {
                // Ищем карту того же ранга
                const sameRankCard = this.hand.find(card => card.rank === tableCard.rank);
                if (sameRankCard) {
                    cardsToThrow.push(sameRankCard);
                }
            }
        }

        return cardsToThrow;
    }

    public shouldTakeCards(): boolean {
        // Легкий AI всегда берет карты, если не может побить
        return true;
    }
}
