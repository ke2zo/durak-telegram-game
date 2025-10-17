import { Sprite } from "laya/display/Sprite";
import { Text } from "laya/display/Text";
import { Handler } from "laya/utils/Handler";
import { Card, Suit, Rank } from "../../core/game/cards/Card";

/**
 * Компонент для отображения отдельной карты
 */
export class CardComponent extends Sprite {
    private card: Card;
    private cardText: Text;
    private suitText: Text;
    public onClick: Handler;

    constructor(card: Card) {
        super();
        this.card = card;
        this.init();
    }

    private init(): void {
        this.size(50, 80);
        this.createCardBackground();
        this.createCardContent();
        this.addEventListeners();
    }

    private createCardBackground(): void {
        // Создаем фон карты
        this.graphics.drawRect(0, 0, 50, 80, "#FFFFFF");
        this.graphics.drawRect(2, 2, 46, 76, "#F5F5F5");
        
        // Добавляем рамку
        this.graphics.drawRect(0, 0, 50, 80, "#000000", true);
    }

    private createCardContent(): void {
        // Создаем текст ранга
        this.cardText = new Text();
        this.cardText.fontSize = 16;
        this.cardText.color = this.getCardColor();
        this.cardText.text = this.getRankSymbol();
        this.cardText.pos(5, 5);
        this.addChild(this.cardText);

        // Создаем символ масти
        this.suitText = new Text();
        this.suitText.fontSize = 20;
        this.suitText.color = this.getCardColor();
        this.suitText.text = this.getSuitSymbol();
        this.suitText.pos(15, 30);
        this.addChild(this.suitText);
    }

    private addEventListeners(): void {
        this.on("click", this, this.onCardClick);
        this.on("mouseover", this, this.onCardHover);
        this.on("mouseout", this, this.onCardOut);
    }

    private onCardClick(): void {
        if (this.onClick) {
            this.onClick.runWith(this.card);
        }
    }

    private onCardHover(): void {
        this.y -= 10;
        this.scale(1.1, 1.1);
    }

    private onCardOut(): void {
        this.y += 10;
        this.scale(1, 1);
    }

    private getCardColor(): string {
        return (this.card.suit === Suit.HEARTS || this.card.suit === Suit.DIAMONDS) ? "#FF0000" : "#000000";
    }

    private getRankSymbol(): string {
        const rankSymbols = {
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
        return rankSymbols[this.card.rank];
    }

    private getSuitSymbol(): string {
        const suitSymbols = {
            [Suit.HEARTS]: "♥",
            [Suit.DIAMONDS]: "♦",
            [Suit.CLUBS]: "♣",
            [Suit.SPADES]: "♠"
        };
        return suitSymbols[this.card.suit];
    }

    public getCard(): Card {
        return this.card;
    }

    public highlight(highlight: boolean): void {
        if (highlight) {
            this.graphics.drawRect(0, 0, 50, 80, "#FFD700");
        } else {
            this.graphics.drawRect(0, 0, 50, 80, "#FFFFFF");
        }
    }
}
