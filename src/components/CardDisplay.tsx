import { Card } from '../utils/poker';

interface CardDisplayProps {
  card: Card;
  size?: 'sm' | 'md' | 'lg';
}

export function CardDisplay({ card, size = 'md' }: CardDisplayProps) {
  const sizeClasses = {
    sm: 'w-12 h-20 text-xs',
    md: 'w-16 h-28 text-sm',
    lg: 'w-20 h-36 text-base',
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

  // 根据尺寸调整元素大小
  const cornerRankSize = size === 'sm' ? 'text-[10px]' : size === 'md' ? 'text-xs' : 'text-sm';
  const cornerSuitSize = size === 'sm' ? 'text-[8px]' : size === 'md' ? 'text-[10px]' : 'text-xs';
  const centerRankSize = size === 'sm' ? 'text-sm' : size === 'md' ? 'text-base' : 'text-lg';
  const centerSuitSize = size === 'sm' ? 'text-lg' : size === 'md' ? 'text-xl' : 'text-2xl';

  // 显示时将 T 转换为 10
  const displayRank = card.rank === 'T' ? '10' : card.rank;

  return (
    <div
      className={`${sizeClasses[size]} bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl border-2 ${
        isRed ? 'border-red-300 shadow-red-100' : 'border-gray-300 shadow-gray-100'
      } flex flex-col items-center justify-center font-bold transition-all hover:scale-110 hover:shadow-2xl hover:z-10 relative overflow-hidden group`}
    >
      {/* 可爱的背景装饰 */}
      <div className={`absolute inset-0 opacity-10 ${isRed ? 'bg-gradient-to-br from-red-200 to-pink-200' : 'bg-gradient-to-br from-gray-200 to-blue-200'}`}></div>
      
      {/* 左上角牌面 - 增加间距 */}
      <div className={`absolute top-2 left-2 ${suitColors[card.suit]} ${cornerRankSize} font-bold leading-none z-20`}>
        {displayRank}
      </div>
      <div className={`absolute top-4 left-2 ${suitColors[card.suit]} ${cornerSuitSize} leading-none z-20`}>
        {suitSymbols[card.suit]}
      </div>

      {/* 中心大符号 - 减小大小，增加间距 */}
      <div className={`relative z-10 ${suitColors[card.suit]} flex flex-col items-center justify-center -mt-1`}>
        <div className={`${centerRankSize} font-bold leading-tight mb-0.5`}>{displayRank}</div>
        <div className={`${centerSuitSize} leading-none`}>{suitSymbols[card.suit]}</div>
      </div>

      {/* 右下角牌面（倒置） - 增加间距 */}
      <div className={`absolute bottom-2 right-2 ${suitColors[card.suit]} ${cornerRankSize} font-bold leading-none transform rotate-180 z-20`}>
        {displayRank}
      </div>
      <div className={`absolute bottom-4 right-2 ${suitColors[card.suit]} ${cornerSuitSize} leading-none transform rotate-180 z-20`}>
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
      <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
        <span className="w-1.5 h-5 bg-gradient-to-b from-pink-400 to-purple-400 rounded-full"></span>
        <span>{title}</span>
      </h3>
      <div className="flex flex-wrap gap-3">
        {cards.length > 0 ? (
          cards.map((card, idx) => (
            <CardDisplay key={`${card.code}-${idx}`} card={card} size={size} />
          ))
        ) : (
          <div className="flex items-center justify-center w-full py-8 text-gray-400 text-sm bg-gradient-to-br from-gray-50 to-purple-50 rounded-2xl border-2 border-dashed border-purple-200">
            <span className="flex items-center gap-2">
              <span>💭</span>
              <span>还没有选择牌面呢～</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

