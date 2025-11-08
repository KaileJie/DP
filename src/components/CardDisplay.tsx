import { Card } from '../utils/poker';

interface CardDisplayProps {
  card: Card;
  size?: 'sm' | 'md' | 'lg';
}

export function CardDisplay({ card, size = 'md' }: CardDisplayProps) {
  const sizeClasses = {
    sm: 'w-12 h-16 text-xs',
    md: 'w-16 h-24 text-sm',
    lg: 'w-20 h-28 text-base',
  };

  const isRed = card.suit === 'h' || card.suit === 'd';
  const suitSymbols: Record<string, string> = {
    h: '♥',
    d: '♦',
    c: '♣',
    s: '♠',
  };

  const suitColors: Record<string, string> = {
    h: 'text-red-600',
    d: 'text-red-500',
    c: 'text-gray-800',
    s: 'text-gray-900',
  };

  return (
    <div
      className={`${sizeClasses[size]} bg-white rounded-xl shadow-lg border-2 ${
        isRed ? 'border-red-200' : 'border-gray-300'
      } flex flex-col items-center justify-center font-bold transition-all hover:scale-110 hover:shadow-xl hover:z-10 relative overflow-hidden group`}
    >
      {/* 背景装饰 */}
      <div className={`absolute inset-0 opacity-5 ${isRed ? 'bg-red-500' : 'bg-gray-500'}`}></div>
      
      {/* 左上角牌面 */}
      <div className={`absolute top-1 left-1 ${suitColors[card.suit]} text-xs font-bold`}>
        {card.rank}
      </div>
      <div className={`absolute top-3 left-1 ${suitColors[card.suit]} text-xs`}>
        {suitSymbols[card.suit]}
      </div>

      {/* 中心大符号 */}
      <div className={`relative z-10 ${suitColors[card.suit]}`}>
        <div className="text-xl font-bold">{card.rank}</div>
        <div className="text-3xl leading-none mt-1">{suitSymbols[card.suit]}</div>
      </div>

      {/* 右下角牌面（倒置） */}
      <div className={`absolute bottom-1 right-1 ${suitColors[card.suit]} text-xs font-bold transform rotate-180`}>
        {card.rank}
      </div>
      <div className={`absolute bottom-3 right-1 ${suitColors[card.suit]} text-xs transform rotate-180`}>
        {suitSymbols[card.suit]}
      </div>
    </div>
  );
}

interface CardListProps {
  cards: Card[];
  title: string;
  size?: 'sm' | 'md' | 'lg';
}

export function CardList({ cards, title, size = 'md' }: CardListProps) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
        <span className="w-1 h-4 bg-indigo-500 rounded"></span>
        {title}
      </h3>
      <div className="flex flex-wrap gap-3">
        {cards.length > 0 ? (
          cards.map((card, idx) => (
            <CardDisplay key={`${card.code}-${idx}`} card={card} size={size} />
          ))
        ) : (
          <div className="flex items-center justify-center w-full py-8 text-gray-400 text-sm bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
            <span>暂无牌面</span>
          </div>
        )}
      </div>
    </div>
  );
}

