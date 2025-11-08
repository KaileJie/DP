import { Trophy, TrendingUp, BarChart3, Sparkles } from 'lucide-react';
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
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <BarChart3 className="w-6 h-6 text-purple-600" />
        计算结果
      </h2>

      {/* 牌面显示 */}
      <div className="mb-6 space-y-4">
        <CardList cards={heroCards} title="英雄底牌" size="md" />
        <CardList cards={communityCards} title="公共牌" size="md" />
      </div>

      {/* 结果展示 */}
      {isRunning ? (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            <Sparkles className="w-8 h-8 text-indigo-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
          </div>
          <p className="mt-6 text-gray-600 font-medium">正在计算胜率...</p>
        </div>
      ) : result ? (
        <div className="space-y-4">
          {/* 胜率卡片 */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Trophy className="w-6 h-6 text-yellow-500" />
                <span className="text-sm font-semibold text-gray-700">胜率</span>
              </div>
              <span className="text-3xl font-bold text-green-600">
                {result.winRate.toFixed(2)}%
              </span>
            </div>
            <div className="w-full bg-green-200 rounded-full h-3 mt-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${result.winRate}%` }}
              ></div>
            </div>
          </div>

          {/* 平局率卡片 */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-blue-500" />
                <span className="text-sm font-semibold text-gray-700">平局率</span>
              </div>
              <span className="text-3xl font-bold text-blue-600">
                {result.tieRate.toFixed(2)}%
              </span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-3 mt-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${result.tieRate}%` }}
              ></div>
            </div>
          </div>

          {/* 权益值卡片 */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-purple-500" />
                <span className="text-sm font-semibold text-gray-700">权益值</span>
              </div>
              <span className="text-3xl font-bold text-purple-600">
                {result.equity.toFixed(2)}%
              </span>
            </div>
            <p className="mt-2 text-xs text-gray-600">
              权益值 = 胜率 + (平局率 / 玩家数)
            </p>
          </div>

          {/* 统计信息 */}
          <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">胜率:</span>
                <span className="ml-2 font-semibold text-gray-800">
                  {result.winRate.toFixed(2)}%
                </span>
              </div>
              <div>
                <span className="text-gray-600">平局率:</span>
                <span className="ml-2 font-semibold text-gray-800">
                  {result.tieRate.toFixed(2)}%
                </span>
              </div>
              <div className="col-span-2">
                <span className="text-gray-600">权益值:</span>
                <span className="ml-2 font-semibold text-gray-800">
                  {result.equity.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
          <BarChart3 className="w-16 h-16 mb-4 opacity-50" />
          <p className="text-lg">等待开始模拟...</p>
          <p className="text-sm mt-2">输入参数后点击"开始模拟"按钮</p>
        </div>
      )}
    </div>
  );
}
