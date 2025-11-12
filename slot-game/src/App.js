import React, { useState, useEffect } from 'react';
import './App.css';

const SYMBOLS = ['🍒', '🍋', '🍊', '🍇', '💎', '7️⃣', '⭐', '🔔'];
const INITIAL_BALANCE = 1000;

function App() {
  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [bet, setBet] = useState(10);
  const [reels, setReels] = useState([SYMBOLS[0], SYMBOLS[0], SYMBOLS[0]]);
  const [spinning, setSpinning] = useState(false);
  const [message, setMessage] = useState('Selamat datang! Mulai bermain!');
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({
    totalSpins: 0,
    totalWins: 0,
    totalLosses: 0,
    biggestWin: 0
  });
  const [showHistory, setShowHistory] = useState(false);

  const getRandomSymbol = () => {
    return SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
  };

  const calculateWin = (reel1, reel2, reel3) => {
    if (reel1 === reel2 && reel2 === reel3) {
      const symbolIndex = SYMBOLS.indexOf(reel1);
      const multipliers = [5, 10, 15, 20, 50, 100, 75, 30];
      return bet * multipliers[symbolIndex];
    }
    
    if (reel1 === reel2 || reel2 === reel3 || reel1 === reel3) {
      return bet * 2;
    }
    
    return 0;
  };

  const spin = () => {
    if (spinning) return;
    if (balance < bet) {
      setMessage('❌ Saldo tidak cukup! Tambah saldo atau kurangi taruhan.');
      return;
    }

    setSpinning(true);
    setBalance(balance - bet);
    setMessage('🎰 Berputar...');

    let spinCount = 0;
    const spinInterval = setInterval(() => {
      setReels([getRandomSymbol(), getRandomSymbol(), getRandomSymbol()]);
      spinCount++;
      
      if (spinCount >= 20) {
        clearInterval(spinInterval);
        
        const finalReels = [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()];
        setReels(finalReels);
        
        const winAmount = calculateWin(finalReels[0], finalReels[1], finalReels[2]);
        
        if (winAmount > 0) {
          setBalance(prev => prev + winAmount);
          setMessage(`🎉 MENANG! Anda memenangkan ${winAmount} kredit!`);
          setStats(prev => ({
            ...prev,
            totalSpins: prev.totalSpins + 1,
            totalWins: prev.totalWins + 1,
            biggestWin: Math.max(prev.biggestWin, winAmount)
          }));
        } else {
          setMessage('😔 Coba lagi! Semoga beruntung!');
          setStats(prev => ({
            ...prev,
            totalSpins: prev.totalSpins + 1,
            totalLosses: prev.totalLosses + 1
          }));
        }
        
        setHistory(prev => [{
          time: new Date().toLocaleTimeString('id-ID'),
          bet: bet,
          result: finalReels,
          win: winAmount,
          balance: balance - bet + winAmount
        }, ...prev.slice(0, 9)]);
        
        setSpinning(false);
      }
    }, 100);
  };

  const resetGame = () => {
    setBalance(INITIAL_BALANCE);
    setReels([SYMBOLS[0], SYMBOLS[0], SYMBOLS[0]]);
    setMessage('Game direset! Selamat bermain!');
    setHistory([]);
    setStats({
      totalSpins: 0,
      totalWins: 0,
      totalLosses: 0,
      biggestWin: 0
    });
  };

  const addBalance = (amount) => {
    setBalance(prev => prev + amount);
    setMessage(`💰 Saldo ditambahkan ${amount} kredit!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-yellow-400 mb-2 drop-shadow-lg">
            🎰 SLOT GAME ONLINE 🎰
          </h1>
          <p className="text-white text-lg">Putar dan Menangkan Jackpot!</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-3xl p-8 shadow-2xl">
              <div className="bg-purple-900 rounded-2xl p-6 mb-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="bg-green-500 rounded-lg px-6 py-3 shadow-lg">
                    <p className="text-white text-sm font-semibold">SALDO</p>
                    <p className="text-white text-3xl font-bold">{balance}</p>
                  </div>
                  <div className="bg-blue-500 rounded-lg px-6 py-3 shadow-lg">
                    <p className="text-white text-sm font-semibold">TARUHAN</p>
                    <p className="text-white text-3xl font-bold">{bet}</p>
                  </div>
                </div>

                <div className="bg-black rounded-xl p-8 mb-4">
                  <div className="flex justify-center items-center gap-4">
                    {reels.map((symbol, index) => (
                      <div
                        key={index}
                        className={`bg-white rounded-xl w-32 h-32 flex items-center justify-center text-7xl shadow-xl transform transition-all ${
                          spinning ? 'animate-spin-slow' : 'scale-100'
                        }`}
                      >
                        {symbol}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-yellow-300 rounded-lg p-4 mb-4 text-center">
                  <p className="text-purple-900 font-bold text-lg">{message}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <button
                    onClick={spin}
                    disabled={spinning || balance < bet}
                    className={`py-4 px-8 rounded-xl font-bold text-xl shadow-lg transform transition-all ${
                      spinning || balance < bet
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-green-500 hover:bg-green-600 hover:scale-105 active:scale-95'
                    } text-white`}
                  >
                    {spinning ? '⏳ BERPUTAR...' : '🎰 PUTAR'}
                  </button>
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="bg-blue-500 hover:bg-blue-600 text-white py-4 px-8 rounded-xl font-bold text-xl shadow-lg transform transition-all hover:scale-105 active:scale-95"
                  >
                    📊 HISTORY
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {[5, 10, 25, 50].map(amount => (
                    <button
                      key={amount}
                      onClick={() => setBet(amount)}
                      className={`py-2 px-4 rounded-lg font-bold shadow-md transform transition-all hover:scale-105 ${
                        bet === amount
                          ? 'bg-yellow-400 text-purple-900'
                          : 'bg-white text-purple-900 hover:bg-yellow-200'
                      }`}
                    >
                      {amount}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <button
                  onClick={() => addBalance(100)}
                  className="bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-bold shadow-lg transform transition-all hover:scale-105 active:scale-95"
                >
                  💰 +100
                </button>
                <button
                  onClick={() => addBalance(500)}
                  className="bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-bold shadow-lg transform transition-all hover:scale-105 active:scale-95"
                >
                  💰 +500
                </button>
                <button
                  onClick={resetGame}
                  className="bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded-lg font-bold shadow-lg transform transition-all hover:scale-105 active:scale-95"
                >
                  🔄 RESET
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-2xl">
              <h2 className="text-2xl font-bold text-purple-900 mb-4">📈 STATISTIK</h2>
              <div className="space-y-3">
                <div className="bg-purple-100 rounded-lg p-3">
                  <p className="text-purple-900 font-semibold">Total Putaran</p>
                  <p className="text-3xl font-bold text-purple-900">{stats.totalSpins}</p>
                </div>
                <div className="bg-green-100 rounded-lg p-3">
                  <p className="text-green-900 font-semibold">Total Menang</p>
                  <p className="text-3xl font-bold text-green-900">{stats.totalWins}</p>
                </div>
                <div className="bg-red-100 rounded-lg p-3">
                  <p className="text-red-900 font-semibold">Total Kalah</p>
                  <p className="text-3xl font-bold text-red-900">{stats.totalLosses}</p>
                </div>
                <div className="bg-yellow-100 rounded-lg p-3">
                  <p className="text-yellow-900 font-semibold">Kemenangan Terbesar</p>
                  <p className="text-3xl font-bold text-yellow-900">{stats.biggestWin}</p>
                </div>
                <div className="bg-blue-100 rounded-lg p-3">
                  <p className="text-blue-900 font-semibold">Win Rate</p>
                  <p className="text-3xl font-bold text-blue-900">
                    {stats.totalSpins > 0 ? Math.round((stats.totalWins / stats.totalSpins) * 100) : 0}%
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-2xl">
              <h2 className="text-2xl font-bold text-purple-900 mb-4">💎 TABEL PEMBAYARAN</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center bg-yellow-100 rounded p-2">
                  <span className="font-semibold">7️⃣ 7️⃣ 7️⃣</span>
                  <span className="font-bold text-yellow-900">100x</span>
                </div>
                <div className="flex justify-between items-center bg-purple-100 rounded p-2">
                  <span className="font-semibold">⭐ ⭐ ⭐</span>
                  <span className="font-bold text-purple-900">75x</span>
                </div>
                <div className="flex justify-between items-center bg-blue-100 rounded p-2">
                  <span className="font-semibold">💎 💎 💎</span>
                  <span className="font-bold text-blue-900">50x</span>
                </div>
                <div className="flex justify-between items-center bg-green-100 rounded p-2">
                  <span className="font-semibold">🔔 🔔 🔔</span>
                  <span className="font-bold text-green-900">30x</span>
                </div>
                <div className="flex justify-between items-center bg-orange-100 rounded p-2">
                  <span className="font-semibold">🍇 🍇 🍇</span>
                  <span className="font-bold text-orange-900">20x</span>
                </div>
                <div className="flex justify-between items-center bg-red-100 rounded p-2">
                  <span className="font-semibold">2 Sama</span>
                  <span className="font-bold text-red-900">2x</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {showHistory && (
          <div className="mt-6 bg-white rounded-2xl p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-purple-900">📜 RIWAYAT PERMAINAN</h2>
              <button
                onClick={() => setShowHistory(false)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-bold"
              >
                ✕ Tutup
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-purple-900 text-white">
                    <th className="px-4 py-2 text-left">Waktu</th>
                    <th className="px-4 py-2 text-left">Taruhan</th>
                    <th className="px-4 py-2 text-left">Hasil</th>
                    <th className="px-4 py-2 text-left">Menang</th>
                    <th className="px-4 py-2 text-left">Saldo</th>
                  </tr>
                </thead>
                <tbody>
                  {history.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-8 text-gray-500">
                        Belum ada riwayat permainan
                      </td>
                    </tr>
                  ) : (
                    history.map((item, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="px-4 py-2">{item.time}</td>
                        <td className="px-4 py-2 font-semibold">{item.bet}</td>
                        <td className="px-4 py-2 text-2xl">{item.result.join(' ')}</td>
                        <td className={`px-4 py-2 font-bold ${item.win > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {item.win > 0 ? `+${item.win}` : '0'}
                        </td>
                        <td className="px-4 py-2 font-semibold">{item.balance}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="mt-6 text-center text-white text-sm">
          <p>⚠️ Ini adalah game simulasi untuk hiburan saja. Tidak menggunakan uang sungguhan.</p>
        </div>
      </div>
    </div>
  );
}

export default App;
