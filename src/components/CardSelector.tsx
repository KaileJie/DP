import { useState } from 'react';
import { Card } from '../utils/poker';
import { CardDisplay } from './CardDisplay';
import { X } from 'lucide-react';

interface CardSelectorProps {
  selectedCards: Card[];
  onCardsChange: (cards: Card[]) => void;
  maxCards: number;
  title: string;
}

const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', 'T', 'J', 'Q', 'K'];
const SUITS = [
  { code: 'h', name: '红心', symbol: '♥', color: 'text-red-600' },
  { code: 'd', name: '方块', symbol: '♦', color: 'text-red-500' },
  { code: 'c', name: '梅花', symbol: '♣', color: 'text-gray-800' },
  { code: 's', name: '黑桃', symbol: '♠', color: 'text-gray-900' },
];

export default function CardSelector({
  selectedCards,
  onCardsChange,
  maxCards,
  title,
}: CardSelectorProps) {
  const [showSelector, setShowSelector] = useState(false);

  const handleCardClick = (rank: string, suit: string) => {
    const newCard: Card = { rank, suit, code: `${rank}${suit}` };
    
    // 检查是否已选择
    const isSelected = selectedCards.some(c => c.code === newCard.code);
    
    if (isSelected) {
      // 如果已选择，则移除
      onCardsChange(selectedCards.filter(c => c.code !== newCard.code));
    } else {
      // 如果未选择且未达到上限，则添加
      if (selectedCards.length < maxCards) {
        onCardsChange([...selectedCards, newCard]);
      }
    }
  };

  const removeCard = (index: number) => {
    onCardsChange(selectedCards.filter((_, i) => i !== index));
  };

  const getCardString = () => {
    return selectedCards.map(c => c.code).join(' ');
  };

  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {title} {selectedCards.length > 0 && `(${selectedCards.length}/${maxCards})`}
      </label>

      {/* 已选择的牌面显示 */}
      {selectedCards.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {selectedCards.map((card, index) => (
            <div key={`${card.code}-${index}`} className="relative group">
              <CardDisplay card={card} size="sm" />
              <button
                onClick={() => removeCard(index)}
                className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 选择器按钮 */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setShowSelector(!showSelector)}
          className={`flex-1 px-4 py-2 rounded-xl border-2 transition-all ${
            showSelector
              ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
              : 'border-gray-200 bg-white text-gray-700 hover:border-indigo-300'
          }`}
        >
          {showSelector ? '隐藏选择器' : '选择牌面'}
        </button>
        {selectedCards.length > 0 && (
          <button
            type="button"
            onClick={() => onCardsChange([])}
            className="px-4 py-2 rounded-xl border-2 border-red-200 text-red-600 hover:bg-red-50 transition-all"
          >
            清空
          </button>
        )}
      </div>

      {/* 隐藏的文本输入（用于兼容） */}
      <input
        type="hidden"
        value={getCardString()}
        readOnly
      />

      {/* 牌面选择器 */}
      {showSelector && (
        <div className="mt-4 p-4 bg-gray-50 rounded-xl border-2 border-gray-200 max-h-96 overflow-y-auto">
          <div className="mb-3 text-xs text-gray-600">
            点击牌面进行选择（最多 {maxCards} 张）
          </div>
          
          {/* 按花色分组显示 */}
          {SUITS.map((suit) => (
            <div key={suit.code} className="mb-4 last:mb-0">
              <div className="text-xs font-semibold text-gray-600 mb-2 flex items-center gap-2">
                <span className={suit.color}>{suit.symbol}</span>
                <span>{suit.name}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {RANKS.map((rank) => {
                  const card: Card = { rank, suit: suit.code, code: `${rank}${suit.code}` };
                  const isSelected = selectedCards.some(c => c.code === card.code);
                  const isDisabled = !isSelected && selectedCards.length >= maxCards;
                  
                  return (
                    <button
                      key={card.code}
                      type="button"
                      onClick={() => handleCardClick(rank, suit.code)}
                      disabled={isDisabled}
                      className={`
                        relative w-10 h-12 rounded-md transition-all border-2
                        ${isSelected
                          ? 'bg-indigo-500 border-indigo-600 ring-2 ring-indigo-300 ring-offset-1 scale-105'
                          : isDisabled
                          ? 'opacity-30 cursor-not-allowed border-gray-200 bg-gray-50'
                          : 'bg-white border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 hover:scale-105 active:scale-95'
                        }
                      `}
                    >
                      <div className={`text-xs font-bold ${suit.color} flex flex-col items-center justify-center h-full`}>
                        <div className="leading-tight">{rank}</div>
                        <div className="text-sm leading-none">{suit.symbol}</div>
                      </div>
                      {isSelected && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-white border-2 border-indigo-600 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

