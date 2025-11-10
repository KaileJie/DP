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
  { code: 'h', name: '红心', symbol: '♥', color: 'text-red-600', bgColor: 'bg-red-50', borderColor: 'border-red-300' },
  { code: 'd', name: '方块', symbol: '♦', color: 'text-red-500', bgColor: 'bg-red-50', borderColor: 'border-red-300' },
  { code: 'c', name: '梅花', symbol: '♣', color: 'text-gray-800', bgColor: 'bg-gray-50', borderColor: 'border-gray-300' },
  { code: 's', name: '黑桃', symbol: '♠', color: 'text-gray-900', bgColor: 'bg-gray-50', borderColor: 'border-gray-300' },
];

// 显示时将 T 转换为 10
const getDisplayRank = (rank: string) => rank === 'T' ? '10' : rank;

export default function CardSelector({
  selectedCards,
  onCardsChange,
  maxCards,
  title,
}: CardSelectorProps) {
  const [showSelector, setShowSelector] = useState(false);
  const [selectedSuit, setSelectedSuit] = useState<string | null>(null);

  const handleSuitClick = (suit: string) => {
    if (selectedSuit === suit) {
      setSelectedSuit(null);
    } else {
      setSelectedSuit(suit);
    }
  };

  const handleRankClick = (rank: string) => {
    if (!selectedSuit) return;
    
    const newCard: Card = { rank, suit: selectedSuit, code: `${rank}${selectedSuit}` };
    
    // 检查是否已选择
    const isSelected = selectedCards.some(c => c.code === newCard.code);
    
    if (isSelected) {
      // 如果已选择，则移除
      onCardsChange(selectedCards.filter(c => c.code !== newCard.code));
    } else {
      // 如果未选择且未达到上限，则添加
      if (selectedCards.length < maxCards) {
        onCardsChange([...selectedCards, newCard]);
        // 重置选择，准备选择下一张牌
        setSelectedSuit(null);
      }
    }
  };

  const removeCard = (index: number) => {
    onCardsChange(selectedCards.filter((_, i) => i !== index));
  };

  const getCardString = () => {
    return selectedCards.map(c => c.code).join(' ');
  };

  const isCardSelected = (rank: string, suit: string) => {
    return selectedCards.some(c => c.code === `${rank}${suit}`);
  };

  const canAddMore = selectedCards.length < maxCards;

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
          onClick={() => {
            setShowSelector(!showSelector);
            if (showSelector) {
              setSelectedSuit(null);
            }
          }}
          className={`flex-1 px-4 py-2.5 rounded-xl border-2 transition-all font-medium ${
            showSelector
              ? 'border-pink-500 bg-gradient-to-r from-pink-100 to-purple-100 text-pink-700 shadow-md'
              : 'border-gray-200 bg-white text-gray-700 hover:border-pink-300 hover:bg-pink-50'
          }`}
        >
          {showSelector ? '✨ 隐藏选择器' : '🎴 选择牌面'}
        </button>
        {selectedCards.length > 0 && (
          <button
            type="button"
            onClick={() => onCardsChange([])}
            className="px-4 py-2.5 rounded-xl border-2 border-red-300 text-red-600 hover:bg-red-50 transition-all font-medium shadow-sm hover:shadow-md"
          >
            🗑️ 清空
          </button>
        )}
      </div>

      {/* 隐藏的文本输入（用于兼容） */}
      <input
        type="hidden"
        value={getCardString()}
        readOnly
      />

      {/* 牌面选择器 - 分两栏显示 */}
      {showSelector && (
        <div className="mt-4 p-5 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 rounded-2xl border-2 border-pink-200 shadow-lg">
          {!canAddMore && (
            <div className="mb-3 p-3 bg-gradient-to-r from-yellow-100 to-orange-100 border-2 border-yellow-300 rounded-xl text-xs text-yellow-700 text-center font-medium">
              <span className="flex items-center justify-center gap-2">
                <span>⚠️</span>
                <span>已达到最大选择数量 ({maxCards} 张) 啦～</span>
              </span>
            </div>
          )}
          
          <div className="grid grid-cols-2 gap-4">
            {/* 左侧：花色选择 */}
            <div>
              <div className="text-xs font-bold text-gray-700 mb-3 flex items-center gap-2">
                <span>🎨</span>
                <span>选择花色</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {SUITS.map((suit) => {
                  const isSelected = selectedSuit === suit.code;
                  return (
                    <button
                      key={suit.code}
                      type="button"
                      onClick={() => handleSuitClick(suit.code)}
                      className={`
                        px-4 py-4 rounded-2xl border-2 transition-all font-medium shadow-md
                        ${isSelected
                          ? `${suit.bgColor} ${suit.borderColor} border-2 ring-2 ring-pink-300 ring-offset-2 scale-105 shadow-xl`
                          : 'bg-white border-gray-200 hover:border-pink-300 hover:bg-pink-50 hover:scale-105 active:scale-95'
                        }
                      `}
                    >
                      <div className={`text-2xl ${suit.color} mb-1`}>
                        {suit.symbol}
                      </div>
                      <div className="text-xs text-gray-700 font-bold">
                        {suit.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 右侧：数字选择 */}
            <div>
              <div className="text-xs font-bold text-gray-700 mb-3">
                {selectedSuit ? (
                  <span className="flex items-center gap-2">
                    <span>🔢</span>
                    <span>选择数字 ({SUITS.find(s => s.code === selectedSuit)?.name})</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <span>👆</span>
                    <span>先选择花色～</span>
                  </span>
                )}
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {RANKS.map((rank) => {
                  const suit = selectedSuit ? SUITS.find(s => s.code === selectedSuit) : null;
                  const isSelected = suit ? isCardSelected(rank, suit.code) : false;
                  const isDisabled = !selectedSuit || (!isSelected && !canAddMore);
                  
                  return (
                    <button
                      key={rank}
                      type="button"
                      onClick={() => handleRankClick(rank)}
                      disabled={isDisabled}
                      className={`
                        px-2 py-2.5 rounded-xl border-2 transition-all text-sm font-bold shadow-sm
                        ${isDisabled
                          ? 'opacity-40 cursor-not-allowed bg-gray-100 border-gray-200'
                          : isSelected
                          ? 'bg-gradient-to-br from-pink-500 to-purple-500 border-pink-600 text-white ring-2 ring-pink-300 ring-offset-1 scale-105 shadow-lg'
                          : selectedSuit
                          ? `bg-white ${suit?.borderColor} hover:${suit?.bgColor} hover:scale-105 active:scale-95 ${suit?.color} shadow-md`
                          : 'bg-gray-100 border-gray-200 text-gray-400'
                        }
                      `}
                    >
                      {getDisplayRank(rank)}
                    </button>
                  );
                })}
              </div>
              {selectedSuit && (
                <div className="mt-3 text-xs text-gray-500 text-center bg-white/50 rounded-lg px-2 py-1 border border-purple-200">
                  <span className="flex items-center justify-center gap-1">
                    <span>✨</span>
                    <span>点击数字添加到已选牌面</span>
                    <span>✨</span>
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

