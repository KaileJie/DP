import { useState } from 'react';
import InputPanel from './components/InputPanel';
import OutputPanel from './components/OutputPanel';
import { Card, SimulationResult, monteCarloSimulation } from './utils/poker';

function App() {
  const [numPlayers, setNumPlayers] = useState<number>(6);
  const [heroCards, setHeroCards] = useState<Card[]>([]);
  const [communityCards, setCommunityCards] = useState<Card[]>([]);
  const [iterations, setIterations] = useState<number>(10000);
  const [seed, setSeed] = useState<string>('');
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleSimulate = () => {
    setError('');
    setIsRunning(true);
    setResult(null);

    try {
      // 验证输入
      if (heroCards.length !== 2) {
        throw new Error('英雄底牌必须是2张');
      }

      if (communityCards.length > 5) {
        throw new Error('公共牌最多5张');
      }

      // 检查重复
      const allCards = [...heroCards, ...communityCards];
      const cardCodes = allCards.map(c => c.code);
      const uniqueCodes = new Set(cardCodes);
      if (cardCodes.length !== uniqueCodes.size) {
        throw new Error('存在重复的牌面');
      }

      // 使用 setTimeout 让 UI 更新，然后执行模拟
      setTimeout(() => {
        const seedNum = seed ? parseInt(seed) : undefined;
        const simulationResult = monteCarloSimulation(
          heroCards,
          communityCards,
          numPlayers,
          iterations,
          seedNum
        );
        setResult(simulationResult);
        setIsRunning(false);
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : '发生未知错误');
      setIsRunning(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* 背景装饰 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-10">
          <div className="inline-block mb-4">
            <div className="text-6xl mb-2">🃏</div>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
            德州扑克胜率计算器
          </h1>
          <p className="text-gray-600 text-lg">
            使用蒙特卡洛模拟精确计算你的手牌胜率
          </p>
        </header>

        {error && (
          <div className="mb-6 mx-auto max-w-2xl p-4 bg-red-50 border-2 border-red-300 text-red-700 rounded-xl shadow-lg flex items-center gap-3 animate-shake">
            <div className="flex-shrink-0 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
              !
            </div>
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <InputPanel
            numPlayers={numPlayers}
            setNumPlayers={setNumPlayers}
            heroCards={heroCards}
            setHeroCards={setHeroCards}
            communityCards={communityCards}
            setCommunityCards={setCommunityCards}
            iterations={iterations}
            setIterations={setIterations}
            seed={seed}
            setSeed={setSeed}
            onSimulate={handleSimulate}
            isRunning={isRunning}
          />

          <OutputPanel
            result={result}
            heroCards={heroCards}
            communityCards={communityCards}
            isRunning={isRunning}
          />
        </div>
      </div>
    </div>
  );
}

export default App;

