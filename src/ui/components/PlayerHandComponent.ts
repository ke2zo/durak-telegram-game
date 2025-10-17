import { Sprite } from "laya/display/Sprite";
import { Handler } from "laya/utils/Handler";
import { Card } from "../../core/game/cards/Card";
import { CardComponent } from "./CardComponent";

/**
 * Компонент для отображения руки игрока
 */
export class PlayerHandComponent extends Sprite {
    private cards: CardComponent[] = [];
    public onCardSelected: Handler;

    constructor() {
        super();
        this.init();
    }

    private init(): void {
        // Создаем фон для руки игрока
        this.graphics.drawRect(0, 0, 700, 120, "#1B5E20");
        this.graphics.drawRect(5, 5, 690, 110, "#2E7D32");
    }

    public updateHand(hand: Card[]): void {
        this.clearCards();
        this.displayCards(hand);
    }

    private clearCards(): void {
        this.cards.forEach(card => card.removeSelf());
        this.cards = [];
    }

    private displayCards(hand: Card[]): void {
        const cardWidth = 50;
        const cardHeight = 80;
        const spacing = 5;
        const startX = 20;
        const startY = 20;

        // Рассчитываем общую ширину и центрируем
        const totalWidth = hand.length * cardWidth + (hand.length - 1) * spacing;
        const offsetX = (700 - totalWidth) / 2;

        hand.forEach((card, index) => {
            const cardComponent = new CardComponent(card);
            cardComponent.pos(
                offsetX + index * (cardWidth + spacing),
                startY
            );
            cardComponent.onClick = Handler.create(this, () => {
                if (this.onCardSelected) {
                    this.onCardSelected.runWith(card);
                }
            });
            this.addChild(cardComponent);
            this.cards.push(cardComponent);
        });
    }
}
