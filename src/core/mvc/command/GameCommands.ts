import { SimpleCommand } from "../SimpleCommand";
import { Notification } from "../Notification";
import { GameProxy } from "./GameProxy";

/**
 * Команда для начала новой игры
 */
export class StartGameCommand extends SimpleCommand {
    public execute(notification: Notification): void {
        const gameProxy = this.facade.retrieveProxy(GameProxy.NAME) as GameProxy;
        if (gameProxy) {
            // Игра уже инициализирована в прокси
            this.sendNotification("GAME_STARTED");
        }
    }
}

/**
 * Команда для обработки хода игрока
 */
export class PlayerMoveCommand extends SimpleCommand {
    public execute(notification: Notification): void {
        const gameProxy = this.facade.retrieveProxy(GameProxy.NAME) as GameProxy;
        if (gameProxy) {
            const { card, action } = notification.body;
            const success = gameProxy.makePlayerMove(card, action);
            
            if (success) {
                this.sendNotification("PLAYER_MOVE_SUCCESS", { card, action });
            } else {
                this.sendNotification("PLAYER_MOVE_FAILED", { card, action });
            }
        }
    }
}

/**
 * Команда для обработки хода AI
 */
export class AIMoveCommand extends SimpleCommand {
    public execute(notification: Notification): void {
        const gameProxy = this.facade.retrieveProxy(GameProxy.NAME) as GameProxy;
        if (gameProxy) {
            const game = gameProxy.getGame();
            const currentPlayer = game.getCurrentPlayer();
            
            // Если это AI игрок, делаем автоматический ход
            if (currentPlayer.type !== "human") {
                this.makeAIMove(gameProxy, currentPlayer);
            }
        }
    }

    private makeAIMove(gameProxy: GameProxy, aiPlayer: any): void {
        const game = gameProxy.getGame();
        const tableCards = game.getTableCards();
        const defendingCards = game.getDefendingCards();
        const trump = game.getTrump();

        let moveMade = false;

        // Если это атака
        if (tableCards.length === defendingCards.length) {
            const attackCard = aiPlayer.getAttackCard(trump, tableCards);
            if (attackCard) {
                game.makeMove(aiPlayer.id, attackCard, "attack");
                moveMade = true;
            }
        }
        // Если это защита
        else if (tableCards.length > defendingCards.length) {
            const attackingCard = tableCards[defendingCards.length];
            const defenseCard = aiPlayer.getDefenseCard(attackingCard, trump);
            
            if (defenseCard) {
                game.makeMove(aiPlayer.id, defenseCard, "defend");
                moveMade = true;
            } else {
                // AI решает взять карты
                if (aiPlayer.shouldTakeCards()) {
                    // Логика взятия карт
                    this.takeCards(gameProxy, aiPlayer);
                    moveMade = true;
                }
            }
        }

        if (moveMade) {
            this.sendNotification("AI_MOVE_COMPLETED");
        }
    }

    private takeCards(gameProxy: GameProxy, aiPlayer: any): void {
        // Логика взятия карт AI
        const game = gameProxy.getGame();
        const tableCards = game.getTableCards();
        const defendingCards = game.getDefendingCards();
        
        // AI берет все карты со стола
        for (const card of tableCards) {
            aiPlayer.addCard(card);
        }
        for (const card of defendingCards) {
            aiPlayer.addCard(card);
        }
        
        // Очищаем стол
        game.getTableCards().length = 0;
        game.getDefendingCards().length = 0;
        
        this.sendNotification("AI_TOOK_CARDS");
    }
}
