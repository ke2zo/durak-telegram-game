import { Player, PlayerType } from "../players/Player";
import { Card, Suit, Rank } from "../cards/Card";

/**
 * Сложный AI бот
 */
export class HardAIPlayer extends Player {
    private memory: Map<string, Card[]> = new Map(); // Память о картах других игроков

    constructor(id: string, name: string) {
        super(id, name, PlayerType.AI_HARD);
    }

    public getAttackCard(trump: Suit, tableCards: Card[]): Card | null {
        if (this.hand.length === 0) return null;

        // Сложный AI анализирует ситуацию
        const nonTrumpCards = this.hand.filter(card => !card.isTrump(trump));
        
        if (nonTrumpCards.length > 0) {
            // Выбираем карту, которая может создать проблемы соперникам
            return this.selectStrategicAttackCard(nonTrumpCards, trump);
        }

        // Если только козыри, выбираем стратегически
        return this.selectStrategicAttackCard(this.hand, trump);
    }

    public getDefenseCard(attackingCard: Card, trump: Suit): Card | null {
        const possibleCards = this.hand.filter(card => card.canBeat(attackingCard, trump));
        
        if (possibleCards.length === 0) return null;

        // Анализируем, стоит ли бить или лучше взять карты
        if (this.shouldTakeCards()) {
            return null;
        }

        // Выбираем оптимальную карту для защиты
        return this.selectOptimalDefenseCard(possibleCards, attackingCard, trump);
    }

    public shouldThrowCards(tableCards: Card[], trump: Suit): Card[] {
        const cardsToThrow: Card[] = [];
        
        // Сложный AI подкидывает карты с вероятностью 80%
        for (const tableCard of tableCards) {
            if (Math.random() < 0.8) {
                const sameRankCard = this.hand.find(card => card.rank === tableCard.rank);
                if (sameRankCard) {
                    cardsToThrow.push(sameRankCard);
                }
            }
        }

        return cardsToThrow;
    }

    public shouldTakeCards(): boolean {
        // Сложный AI принимает сложные решения
        const trumpCount = this.hand.filter(card => card.isTrump(this.getTrumpFromHand())).length;
        const highCardsCount = this.hand.filter(card => card.value >= Rank.JACK).length;
        
        // Берем карты, если:
        // 1. У нас много карт (>7)
        // 2. Мало козырей (<2) и много старших карт
        // 3. Случайный фактор для непредсказуемости
        return this.hand.length > 7 || 
               (trumpCount < 2 && highCardsCount > 3) ||
               Math.random() < 0.1;
    }

    private selectStrategicAttackCard(cards: Card[], trump: Suit): Card {
        // Предпочитаем атаковать младшими картами, чтобы сохранить старшие
        return cards.reduce((min, card) => card.value < min.value ? card : min);
    }

    private selectOptimalDefenseCard(cards: Card[], attackingCard: Card, trump: Suit): Card {
        // Выбираем минимальную карту, которой можно побить
        return cards.reduce((min, card) => card.value < min.value ? card : min);
    }

    private getTrumpFromHand(): Suit {
        // В реальной игре козырь передается извне
        return Suit.SPADES; // Заглушка
    }

    public updateMemory(playerId: string, cards: Card[]): void {
        this.memory.set(playerId, [...cards]);
    }

    public getMemory(playerId: string): Card[] {
        return this.memory.get(playerId) || [];
    }
}
