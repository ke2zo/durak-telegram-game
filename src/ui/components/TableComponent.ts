import { Sprite } from "laya/display/Sprite";
import { Card } from "../../core/game/cards/Card";
import { CardComponent } from "./CardComponent";

/**
 * Компонент для отображения стола с картами
 */
export class TableComponent extends Sprite {
    private attackingCards: CardComponent[] = [];
    private defendingCards: CardComponent[] = [];

    constructor() {
        super();
        this.init();
    }

    private init(): void {
        // Создаем фон стола
        this.graphics.drawRect(0, 0, 650, 400, "#1B5E20");
        this.graphics.drawRect(5, 5, 640, 390, "#2E7D32");
    }

    public updateTable(tableCards: Card[], defendingCards: Card[]): void {
        this.clearCards();
        this.displayAttackingCards(tableCards);
        this.displayDefendingCards(defendingCards);
    }

    private clearCards(): void {
        this.attackingCards.forEach(card => card.removeSelf());
        this.defendingCards.forEach(card => card.removeSelf());
        this.attackingCards = [];
        this.defendingCards = [];
    }

    private displayAttackingCards(cards: Card[]): void {
        const startX = 50;
        const startY = 100;
        const cardWidth = 60;
        const cardHeight = 90;
        const spacing = 10;

        cards.forEach((card, index) => {
            const cardComponent = new CardComponent(card);
            cardComponent.pos(
                startX + index * (cardWidth + spacing),
                startY
            );
            this.addChild(cardComponent);
            this.attackingCards.push(cardComponent);
        });
    }

    private displayDefendingCards(cards: Card[]): void {
        const startX = 50;
        const startY = 220;
        const cardWidth = 60;
        const cardHeight = 90;
        const spacing = 10;

        cards.forEach((card, index) => {
            const cardComponent = new CardComponent(card);
            cardComponent.pos(
                startX + index * (cardWidth + spacing),
                startY
            );
            this.addChild(cardComponent);
            this.defendingCards.push(cardComponent);
        });
    }
}
