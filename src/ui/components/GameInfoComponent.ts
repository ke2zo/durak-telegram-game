import { Sprite } from "laya/display/Sprite";
import { Text } from "laya/display/Text";
import { Card, Suit } from "../../core/game/cards/Card";
import { GameProxy } from "../../core/mvc/proxy/GameProxy";

/**
 * Компонент для отображения информации об игре
 */
export class GameInfoComponent extends Sprite {
    private trumpText: Text;
    private currentPlayerText: Text;
    private deckSizeText: Text;

    constructor() {
        super();
        this.init();
    }

    private init(): void {
        this.trumpText = new Text();
        this.trumpText.fontSize = 18;
        this.trumpText.color = "#FFFFFF";
        this.trumpText.pos(0, 0);
        this.addChild(this.trumpText);

        this.currentPlayerText = new Text();
        this.currentPlayerText.fontSize = 16;
        this.currentPlayerText.color = "#FFFFFF";
        this.currentPlayerText.pos(0, 30);
        this.addChild(this.currentPlayerText);

        this.deckSizeText = new Text();
        this.deckSizeText.fontSize = 14;
        this.deckSizeText.color = "#FFFFFF";
        this.deckSizeText.pos(0, 60);
        this.addChild(this.deckSizeText);
    }

    public updateGameState(gameProxy: GameProxy): void {
        const trump = gameProxy.getTrump();
        const trumpName = this.getSuitName(trump);
        this.trumpText.text = `Козырь: ${trumpName}`;

        const currentPlayer = gameProxy.getCurrentPlayer();
        this.currentPlayerText.text = `Ход: ${currentPlayer.name}`;

        const game = gameProxy.getGame();
        this.deckSizeText.text = `Карт в колоде: ${game.getDeck().getRemainingCards()}`;
    }

    private getSuitName(suit: Suit): string {
        const suitNames = {
            [Suit.HEARTS]: "Черви ♥",
            [Suit.DIAMONDS]: "Бубны ♦",
            [Suit.CLUBS]: "Трефы ♣",
            [Suit.SPADES]: "Пики ♠"
        };
        return suitNames[suit];
    }
}
