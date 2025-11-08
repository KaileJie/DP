import { Users, Settings, Play } from 'lucide-react';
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
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Settings className="w-6 h-6 text-indigo-600" />
        输入参数
      </h2>

      <div className="space-y-5">
        {/* 玩家数量 */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <Users className="w-4 h-4 text-indigo-500" />
            玩家数量
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="2"
              max="12"
              value={numPlayers}
              onChange={(e) => setNumPlayers(parseInt(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <span className="text-lg font-bold text-indigo-600 min-w-[3rem] text-center bg-indigo-50 px-3 py-1 rounded-lg">
              {numPlayers}
            </span>
          </div>
        </div>

        {/* 英雄底牌 */}
        <div>
          <CardSelector
            selectedCards={heroCards}
            onCardsChange={setHeroCards}
            maxCards={2}
            title="英雄底牌"
          />
        </div>

        {/* 公共牌 */}
        <div>
          <CardSelector
            selectedCards={communityCards}
            onCardsChange={setCommunityCards}
            maxCards={5}
            title="公共牌"
          />
        </div>

        {/* 模拟次数 */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            模拟次数
          </label>
          <div className="flex gap-2">
            {[1000, 5000, 10000, 50000].map((val) => (
              <button
                key={val}
                onClick={() => setIterations(val)}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                  iterations === val
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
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
            className="w-full mt-2 px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all text-gray-800"
          />
        </div>

        {/* 随机种子（可选） */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            随机种子（可选）
          </label>
          <input
            type="text"
            value={seed}
            onChange={(e) => setSeed(e.target.value)}
            placeholder="留空使用随机种子"
            className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all text-gray-800 placeholder-gray-400"
          />
        </div>

        {/* 开始模拟按钮 */}
        <button
          onClick={onSimulate}
          disabled={isRunning}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all transform ${
            isRunning
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]'
          } flex items-center justify-center gap-2`}
        >
          {isRunning ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>计算中...</span>
            </>
          ) : (
            <>
              <Play className="w-5 h-5" />
              <span>开始模拟</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
