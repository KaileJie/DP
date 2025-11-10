import { Trophy, TrendingUp, BarChart3, Sparkles, Star } from 'lucide-react';
import { Card, SimulationResult } from '../utils/poker';
import { CardList } from './CardDisplay';

interface OutputPanelProps {
  result: SimulationResult | null;
  heroCards: Card[];
  communityCards: Card[];
  isRunning: boolean;
}

export default function OutputPanel({
  result,
  heroCards,
  communityCards,
  isRunning,
}: OutputPanelProps) {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 border-2 border-purple-200/50 hover:border-purple-300 transition-all">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-white" />
        </div>
        <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          计算结果 🎉
        </span>
      </h2>

      {/* 牌面显示 */}
      <div className="mb-6 space-y-4">
        <CardList cards={heroCards} title="我的底牌 🎴" size="md" />
        <CardList cards={communityCards} title="公共牌 🌟" size="md" />
      </div>

      {/* 结果展示 */}
      {isRunning ? (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
            <Sparkles className="w-10 h-10 text-pink-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
          </div>
          <p className="mt-6 text-gray-600 font-medium text-lg flex items-center gap-2">
            <span>✨</span>
            <span>正在用魔法计算胜率...</span>
            <span>✨</span>
          </p>
        </div>
      ) : result ? (
        <div className="space-y-5">
          {/* 胜率卡片 */}
          <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 rounded-2xl p-6 border-2 border-green-300 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <span className="text-base font-bold text-gray-700">胜率 🏆</span>
              </div>
              <span className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                {result.winRate.toFixed(2)}%
              </span>
            </div>
            <div className="w-full bg-green-200 rounded-full h-4 mt-3 overflow-hidden shadow-inner">
              <div
                className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 h-4 rounded-full transition-all duration-1000 ease-out shadow-md"
                style={{ width: `${result.winRate}%` }}
              ></div>
            </div>
          </div>

          {/* 平局率卡片 */}
          <div className="bg-gradient-to-br from-blue-50 via-cyan-50 to-sky-50 rounded-2xl p-6 border-2 border-blue-300 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <span className="text-base font-bold text-gray-700">平局率 🤝</span>
              </div>
              <span className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                {result.tieRate.toFixed(2)}%
              </span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-4 mt-3 overflow-hidden shadow-inner">
              <div
                className="bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-400 h-4 rounded-full transition-all duration-1000 ease-out shadow-md"
                style={{ width: `${result.tieRate}%` }}
              ></div>
            </div>
          </div>

          {/* 权益值卡片 */}
          <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 rounded-2xl p-6 border-2 border-purple-300 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <span className="text-base font-bold text-gray-700">权益值 ⭐</span>
              </div>
              <span className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {result.equity.toFixed(2)}%
              </span>
            </div>
            <p className="mt-3 text-xs text-gray-600 bg-white/50 rounded-lg px-3 py-2 border border-purple-200">
              💡 权益值 = 胜率 + (平局率 / 玩家数)
            </p>
          </div>

          {/* 统计信息 */}
          <div className="mt-6 p-5 bg-gradient-to-br from-gray-50 to-purple-50 rounded-2xl border-2 border-purple-200 shadow-md">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-white/70 rounded-xl p-3 border border-purple-100">
                <span className="text-gray-600 flex items-center gap-1">
                  <span>🏆</span>
                  <span>胜率:</span>
                </span>
                <span className="ml-2 font-bold text-gray-800 text-lg">
                  {result.winRate.toFixed(2)}%
                </span>
              </div>
              <div className="bg-white/70 rounded-xl p-3 border border-purple-100">
                <span className="text-gray-600 flex items-center gap-1">
                  <span>🤝</span>
                  <span>平局率:</span>
                </span>
                <span className="ml-2 font-bold text-gray-800 text-lg">
                  {result.tieRate.toFixed(2)}%
                </span>
              </div>
              <div className="col-span-2 bg-white/70 rounded-xl p-3 border border-purple-100">
                <span className="text-gray-600 flex items-center gap-1">
                  <span>⭐</span>
                  <span>权益值:</span>
                </span>
                <span className="ml-2 font-bold text-gray-800 text-lg">
                  {result.equity.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mb-4">
            <BarChart3 className="w-10 h-10 opacity-50" />
          </div>
          <p className="text-lg font-medium">等待开始计算...</p>
          <p className="text-sm mt-2 flex items-center gap-1">
            <span>✨</span>
            <span>输入参数后点击"开始魔法计算"按钮</span>
            <span>✨</span>
          </p>
        </div>
      )}
    </div>
  );
}
