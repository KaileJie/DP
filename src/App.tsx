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
        throw new Error('需要选择2张底牌哦～');
      }

      if (communityCards.length > 5) {
        throw new Error('公共牌最多5张呢～');
      }

      // 检查重复
      const allCards = [...heroCards, ...communityCards];
      const cardCodes = allCards.map(c => c.code);
      const uniqueCodes = new Set(cardCodes);
      if (cardCodes.length !== uniqueCodes.size) {
        throw new Error('有重复的牌面啦～');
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
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* 可爱的背景装饰 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        {/* 可爱的星星装饰 */}
        <div className="absolute top-20 left-10 text-4xl animate-bounce" style={{ animationDuration: '3s' }}>✨</div>
        <div className="absolute top-40 right-20 text-3xl animate-bounce" style={{ animationDuration: '2.5s', animationDelay: '1s' }}>⭐</div>
        <div className="absolute bottom-20 left-20 text-3xl animate-bounce" style={{ animationDuration: '2s', animationDelay: '0.5s' }}>💫</div>
      </div>

      <div className="relative container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-10">
          <div className="inline-block mb-4 animate-bounce" style={{ animationDuration: '2s' }}>
            <div className="text-7xl mb-2">🔮</div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-3 drop-shadow-lg">
            🎀 扑克小精灵 🎀
          </h1>
          <p className="text-gray-600 text-lg md:text-xl flex items-center justify-center gap-2">
            <span>✨</span>
            <span>使用魔法计算你的手牌胜率</span>
            <span>✨</span>
          </p>
        </header>

        {error && (
          <div className="mb-6 mx-auto max-w-2xl p-4 bg-red-50 border-2 border-red-300 text-red-700 rounded-3xl shadow-lg flex items-center gap-3 animate-shake">
            <div className="flex-shrink-0 w-8 h-8 bg-red-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
              😢
            </div>
            <span className="font-medium">{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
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

