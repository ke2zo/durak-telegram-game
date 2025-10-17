import { Player, PlayerType } from "../players/Player";
import { Card, Suit, Rank } from "../cards/Card";

/**
 * Средний AI бот
 */
export class MediumAIPlayer extends Player {
    constructor(id: string, name: string) {
        super(id, name, PlayerType.AI_MEDIUM);
    }

    public getAttackCard(trump: Suit, tableCards: Card[]): Card | null {
        if (this.hand.length === 0) return null;

        // Средний AI предпочитает атаковать некозырными картами
        const nonTrumpCards = this.hand.filter(card => !card.isTrump(trump));
        if (nonTrumpCards.length > 0) {
            // Выбираем самую младшую некозырную карту
            return nonTrumpCards.reduce((min, card) => card.value < min.value ? card : min);
        }

        // Если только козыри, выбираем самый младший
        return this.hand.reduce((min, card) => card.value < min.value ? card : min);
    }

    public getDefenseCard(attackingCard: Card, trump: Suit): Card | null {
        const possibleCards = this.hand.filter(card => card.canBeat(attackingCard, trump));
        
        if (possibleCards.length === 0) return null;

        // Предпочитаем бить некозырными картами
        const nonTrumpCards = possibleCards.filter(card => !card.isTrump(trump));
        if (nonTrumpCards.length > 0) {
            return nonTrumpCards.reduce((min, card) => card.value < min.value ? card : min);
        }

        // Если только козыри, выбираем самый младший
        return possibleCards.reduce((min, card) => card.value < min.value ? card : min);
    }

    public shouldThrowCards(tableCards: Card[], trump: Suit): Card[] {
        const cardsToThrow: Card[] = [];
        
        // Средний AI подкидывает карты с вероятностью 60%
        for (const tableCard of tableCards) {
            if (Math.random() < 0.6) {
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
        // Средний AI берет карты, если у него много карт или мало козырей
        const trumpCount = this.hand.filter(card => card.isTrump(this.getTrumpFromHand())).length;
        return this.hand.length > 6 || trumpCount < 2;
    }

    private getTrumpFromHand(): Suit {
        // Простая эвристика для определения козыря
        // В реальной игре козырь передается извне
        return Suit.SPADES; // Заглушка
    }
}
