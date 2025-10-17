// Заглушки для ресурсов игры
// В реальном проекте эти изображения должны быть созданы или загружены

// Создаем простые заглушки для карт
function createCardTexture(suit: string, rank: string, color: string): string {
    const canvas = document.createElement('canvas');
    canvas.width = 50;
    canvas.height = 80;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return '';
    
    // Фон карты
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 50, 80);
    
    // Рамка
    ctx.strokeStyle = '#000000';
    ctx.strokeRect(0, 0, 50, 80);
    
    // Ранг
    ctx.fillStyle = color;
    ctx.font = '16px Arial';
    ctx.fillText(rank, 5, 20);
    
    // Масть
    ctx.font = '24px Arial';
    ctx.fillText(suit, 15, 50);
    
    return canvas.toDataURL();
}

// Создаем текстуры для всех карт
const cardTextures: { [key: string]: string } = {};

const suits = ['♥', '♦', '♣', '♠'];
const ranks = ['6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
const colors = ['#FF0000', '#FF0000', '#000000', '#000000'];

suits.forEach((suit, suitIndex) => {
    ranks.forEach(rank => {
        const key = `${suit}_${rank}`;
        cardTextures[key] = createCardTexture(suit, rank, colors[suitIndex]);
    });
});

// Экспортируем текстуры
export { cardTextures };
