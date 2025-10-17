import { Player, PlayerType } from "./Player";
import { Card, Suit } from "../cards/Card";

/**
 * Игрок-человек
 */
export class HumanPlayer extends Player {
    constructor(id: string, name: string) {
        super(id, name, PlayerType.HUMAN);
    }

    public getAttackCard(trump: Suit, tableCards: Card[]): Card | null {
        // Для игрока-человека выбор карты происходит через UI
        // Этот метод вызывается только для проверки валидности
        return null;
    }

    public getDefenseCard(attackingCard: Card, trump: Suit): Card | null {
        // Для игрока-человека выбор карты происходит через UI
        return null;
    }

    public shouldThrowCards(tableCards: Card[], trump: Suit): Card[] {
        // Для игрока-человека решение принимается через UI
        return [];
    }

    public shouldTakeCards(): boolean {
        // Для игрока-человека решение принимается через UI
        return false;
    }

    /**
     * Проверяет, может ли игрок атаковать указанной картой
     */
    public canAttackWithCard(card: Card, tableCards: Card[]): boolean {
        if (tableCards.length === 0) {
            return true; // Первая атака - любая карта
        }

        // Проверяем, есть ли на столе карта того же ранга
        return tableCards.some(tableCard => tableCard.rank === card.rank);
    }

    /**
     * Проверяет, может ли игрок защититься указанной картой
     */
    public canDefendWithCard(card: Card, attackingCard: Card, trump: Suit): boolean {
        return card.canBeat(attackingCard, trump);
    }

    /**
     * Проверяет, может ли игрок подкинуть указанную карту
     */
    public canThrowCard(card: Card, tableCards: Card[]): boolean {
        return tableCards.some(tableCard => tableCard.rank === card.rank);
    }
}
