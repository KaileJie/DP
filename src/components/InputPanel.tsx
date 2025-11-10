import { Users, Settings, Play, Sparkles } from 'lucide-react';
import { Card } from '../utils/poker';
import CardSelector from './CardSelector';

interface InputPanelProps {
  numPlayers: number;
  setNumPlayers: (value: number) => void;
  heroCards: Card[];
  setHeroCards: (value: Card[]) => void;
  communityCards: Card[];
  setCommunityCards: (value: Card[]) => void;
  iterations: number;
  setIterations: (value: number) => void;
  seed: string;
  setSeed: (value: string) => void;
  onSimulate: () => void;
  isRunning: boolean;
}

export default function InputPanel({
  numPlayers,
  setNumPlayers,
  heroCards,
  setHeroCards,
  communityCards,
  setCommunityCards,
  iterations,
  setIterations,
  seed,
  setSeed,
  onSimulate,
  isRunning,
}: InputPanelProps) {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 border-2 border-pink-200/50 hover:border-pink-300 transition-all">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center">
          <Settings className="w-5 h-5 text-white" />
        </div>
        <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
          设置参数 ✨
        </span>
      </h2>

      <div className="space-y-6">
        {/* 玩家数量 */}
        <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-4 border-2 border-pink-100">
          <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <div className="w-6 h-6 bg-pink-400 rounded-full flex items-center justify-center">
              <Users className="w-4 h-4 text-white" />
            </div>
            <span>玩家数量 👥</span>
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="2"
              max="12"
              value={numPlayers}
              onChange={(e) => setNumPlayers(parseInt(e.target.value))}
              className="flex-1 h-3 bg-pink-200 rounded-full appearance-none cursor-pointer accent-pink-500"
            />
            <span className="text-xl font-bold text-pink-600 min-w-[3.5rem] text-center bg-white px-4 py-2 rounded-full shadow-md border-2 border-pink-200">
              {numPlayers}
            </span>
          </div>
        </div>

        {/* 英雄底牌 */}
        <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl p-4 border-2 border-red-100">
          <CardSelector
            selectedCards={heroCards}
            onCardsChange={setHeroCards}
            maxCards={2}
            title="我的底牌 🎴"
          />
        </div>

        {/* 公共牌 */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4 border-2 border-blue-100">
          <CardSelector
            selectedCards={communityCards}
            onCardsChange={setCommunityCards}
            maxCards={5}
            title="公共牌 🌟"
          />
        </div>

        {/* 模拟次数 */}
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-4 border-2 border-purple-100">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span>模拟次数 🔢</span>
            </span>
          </label>
          <div className="flex gap-2 mb-2">
            {[1000, 5000, 10000, 50000].map((val) => (
              <button
                key={val}
                onClick={() => setIterations(val)}
                className={`flex-1 px-3 py-2 rounded-xl font-medium transition-all text-sm ${
                  iterations === val
                    ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-pink-50 border-2 border-purple-100'
                }`}
              >
                {val.toLocaleString()}
              </button>
            ))}
          </div>
          <input
            type="number"
            value={iterations}
            onChange={(e) => setIterations(parseInt(e.target.value) || 10000)}
            min="100"
            max="1000000"
            step="100"
            className="w-full px-4 py-3 border-2 border-purple-200 rounded-2xl focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-200 transition-all text-gray-800 bg-white"
          />
        </div>

        {/* 随机种子（可选） */}
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-4 border-2 border-yellow-100">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            <span className="flex items-center gap-2">
              <span>🎲</span>
              <span>随机种子（可选）</span>
            </span>
          </label>
          <input
            type="text"
            value={seed}
            onChange={(e) => setSeed(e.target.value)}
            placeholder="留空使用随机种子～"
            className="w-full px-4 py-3 border-2 border-yellow-200 rounded-2xl focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200 transition-all text-gray-800 placeholder-gray-400 bg-white"
          />
        </div>

        {/* 开始模拟按钮 */}
        <button
          onClick={onSimulate}
          disabled={isRunning}
          className={`w-full py-5 rounded-2xl font-bold text-lg md:text-xl transition-all transform shadow-xl ${
            isRunning
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98]'
          } flex items-center justify-center gap-3`}
        >
          {isRunning ? (
            <>
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>正在计算中... ✨</span>
            </>
          ) : (
            <>
              <Play className="w-6 h-6" />
              <span>开始魔法计算 🪄</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
