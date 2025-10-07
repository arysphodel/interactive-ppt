import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Home, Trophy, Heart } from 'lucide-react';

const InteractivePPT = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [gameScore, setGameScore] = useState(0);
  const [gameAnswered, setGameAnswered] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const foodGameData = [
    { 
      id: 1, 
      image: '🐷', 
      name: 'LECHON', 
      hint: 'Paboritong pagkain tuwing pista at handaan',
      description: 'Inihaw na baboy na puno ng rekado'
    },
    { 
      id: 2, 
      image: '🍜', 
      name: 'PANCIT', 
      hint: 'Simbolo ng mahabang buhay',
      description: 'Noodles na may gulay at karne'
    },
    { 
      id: 3, 
      image: '🍖', 
      name: 'ADOBO', 
      hint: 'Pambansang ulam ng Pilipinas',
      description: 'Karne na may toyo, suka, at bawang'
    },
    { 
      id: 4, 
      image: '🥥', 
      name: 'BIBINGKA', 
      hint: 'Kainin tuwing Pasko at Simbang Gabi',
      description: 'Kakanin na may itlog na pula sa ibabaw'
    },
    { 
      id: 5, 
      image: '🍚', 
      name: 'PUTO', 
      hint: 'Puting kakanin na maliit',
      description: 'Mainit na kakanin na partner ng dinuguan'
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);

  const slides = [
    // Slide 1: Title
    {
      title: "PAGKAIN BILANG KULTURA",
      content: (
        <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-yellow-400 via-orange-400 to-red-500 text-white p-4 md:p-8">
          <div className="text-5xl md:text-8xl mb-4 md:mb-6 animate-bounce">🍽️</div>
          <h1 className="text-3xl md:text-6xl font-bold mb-2 md:mb-4 text-center">PAGKAIN BILANG KULTURA</h1>
          <p className="text-lg md:text-3xl text-center px-4">Isang Paglalakbay sa Pagkaing Pilipino</p>
          <div className="mt-4 md:mt-8 flex gap-2 md:gap-4">
            <span className="text-3xl md:text-5xl">🇵🇭</span>
            <span className="text-3xl md:text-5xl">❤️</span>
            <span className="text-3xl md:text-5xl">🍴</span>
          </div>
        </div>
      )
    },
    // Slide 2: Objectives
    {
      title: "Layunin ng Aralin",
      content: (
        <div className="bg-gradient-to-br from-blue-400 to-purple-500 text-white p-4 md:p-12 h-full overflow-y-auto">
          <h2 className="text-2xl md:text-5xl font-bold mb-6 md:mb-12 text-center">Mga Matututunan Natin Ngayong Araw:</h2>
          <div className="space-y-4 md:space-y-8 text-base md:text-3xl max-w-4xl mx-auto">
            <div className="flex items-start gap-2 md:gap-4 bg-white/20 p-4 md:p-6 rounded-2xl backdrop-blur">
              <span className="text-3xl md:text-5xl">📌</span>
              <p>Makilala ang iba't ibang pagkaing Pilipino</p>
            </div>
            <div className="flex items-start gap-2 md:gap-4 bg-white/20 p-4 md:p-6 rounded-2xl backdrop-blur">
              <span className="text-3xl md:text-5xl">📌</span>
              <p>Maunawaan kung bakit mahalaga ang pagkain sa ating kultura</p>
            </div>
            <div className="flex items-start gap-2 md:gap-4 bg-white/20 p-4 md:p-6 rounded-2xl backdrop-blur">
              <span className="text-3xl md:text-5xl">📌</span>
              <p>Magpakita ng pagpapahalaga sa ating sariling pagkain</p>
            </div>
          </div>
        </div>
      )
    },
    // Slide 3: Review
    {
      title: "Balik-aral",
      content: (
        <div className="bg-gradient-to-br from-green-400 to-teal-500 text-white p-4 md:p-12 h-full overflow-y-auto">
          <h2 className="text-2xl md:text-5xl font-bold mb-4 md:mb-8 text-center">Tandaan Mo! 🤔</h2>
          <div className="bg-white text-gray-800 p-4 md:p-8 rounded-3xl shadow-2xl max-w-4xl mx-auto">
            <h3 className="text-xl md:text-4xl font-bold mb-4 md:mb-6 text-center text-teal-600">Ano ang KULTURANG MATERYAL?</h3>
            <p className="text-base md:text-3xl text-center mb-4 md:mb-8 leading-relaxed">
              Ito ay mga bagay na nakikita at nahahawakan natin na bahagi ng ating kultura.
            </p>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-2 md:gap-4 mt-4 md:mt-6">
              <div className="text-center">
                <div className="text-3xl md:text-6xl mb-1 md:mb-2">🥄</div>
                <p className="text-xs md:text-xl">Kasangkapan</p>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-6xl mb-1 md:mb-2">🚗</div>
                <p className="text-xs md:text-xl">Sasakyan</p>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-6xl mb-1 md:mb-2">🏠</div>
                <p className="text-xs md:text-xl">Bahay</p>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-6xl mb-1 md:mb-2">👕</div>
                <p className="text-xs md:text-xl">Damit</p>
              </div>
              <div className="text-center bg-yellow-400 rounded-xl p-2 col-span-1 md:col-span-1">
                <div className="text-3xl md:text-6xl mb-1 md:mb-2">🍽️</div>
                <p className="text-xs md:text-xl font-bold">PAGKAIN!</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    // Slide 4: Panimula
    {
      title: "Panimula",
      content: (
        <div className="bg-gradient-to-br from-pink-400 to-rose-500 text-white p-4 md:p-12 h-full flex flex-col items-center justify-center">
          <h2 className="text-3xl md:text-6xl font-bold mb-6 md:mb-12 text-center">Tayo ay May Dalang...? 🎒</h2>
          <div className="bg-white text-gray-800 p-6 md:p-12 rounded-3xl shadow-2xl text-center max-w-4xl mx-4">
            <p className="text-xl md:text-4xl mb-4 md:mb-8">Mga bata, ano ang dala ninyo sa inyong bag ngayong araw?</p>
            <div className="text-5xl md:text-8xl mb-4 md:mb-8 animate-pulse">🍱</div>
            <p className="text-xl md:text-4xl font-bold text-rose-600">
              Itaas ang kamay kung may baon kang pagkain! 🙋
            </p>
          </div>
        </div>
      )
    },
    // Slide 5: INTERACTIVE GAME - Guess the Food
    {
      title: "Interactive Game",
      content: (
        <div className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white p-4 md:p-8 h-full overflow-y-auto">
          {!gameStarted ? (
            <div className="flex flex-col items-center justify-center min-h-full py-4">
              <h2 className="text-3xl md:text-6xl font-bold mb-4 md:mb-8 text-center">🎮 HULAAN ANG PAGKAIN! 🎮</h2>
              <div className="bg-white text-gray-800 p-6 md:p-12 rounded-3xl shadow-2xl text-center max-w-3xl mx-4">
                <p className="text-xl md:text-3xl mb-4 md:mb-6">Handa na ba kayo?</p>
                <p className="text-base md:text-2xl mb-4 md:mb-8">Makikita ninyo ang emoji at hint. Hulaan kung anong pagkain ito!</p>
                <p className="text-2xl md:text-4xl mb-4 md:mb-8">🏆 May 5 tanong tayo! 🏆</p>
                <button
                  onClick={() => setGameStarted(true)}
                  className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 md:px-16 py-4 md:py-6 rounded-full text-xl md:text-3xl font-bold hover:scale-110 transform transition shadow-lg"
                >
                  SIMULAN ANG LARO! 🚀
                </button>
              </div>
            </div>
          ) : currentQuestion < foodGameData.length ? (
            <div className="flex flex-col items-center justify-start min-h-full py-4 md:py-8">
              <div className="bg-yellow-400 text-gray-800 px-4 md:px-8 py-2 md:py-4 rounded-full mb-4 md:mb-6">
                <p className="text-lg md:text-2xl font-bold">Tanong {currentQuestion + 1} ng {foodGameData.length}</p>
              </div>
              <div className="bg-white text-gray-800 p-6 md:p-12 rounded-3xl shadow-2xl w-full max-w-4xl mx-4">
                <div className="text-6xl md:text-9xl mb-4 md:mb-8 text-center animate-bounce">
                  {foodGameData[currentQuestion].image}
                </div>
                <p className="text-xl md:text-3xl text-center mb-4 md:mb-8 text-purple-600 font-semibold">
                  💡 {foodGameData[currentQuestion].hint}
                </p>
                <p className="text-base md:text-2xl text-center mb-4 md:mb-8 text-gray-600 italic">
                  "{foodGameData[currentQuestion].description}"
                </p>
                
                {!gameAnswered[currentQuestion] ? (
                  <div className="space-y-3 md:space-y-4">
                    <input
                      type="text"
                      placeholder="Isulat ang sagot dito..."
                      id={`answer-${currentQuestion}`}
                      className="w-full p-4 md:p-6 text-xl md:text-3xl border-4 border-purple-400 rounded-2xl focus:outline-none focus:border-purple-600 text-center uppercase"
                    />
                    <button
                      onClick={() => {
                        const answer = document.getElementById(`answer-${currentQuestion}`).value.toUpperCase().trim();
                        const correct = answer === foodGameData[currentQuestion].name;
                        
                        if (correct) {
                          setGameScore(gameScore + 1);
                          setFeedbackMessage('🎉 TAMA! Ang galing mo!');
                        } else {
                          setFeedbackMessage(`💭 Ang tamang sagot ay: ${foodGameData[currentQuestion].name}`);
                        }
                        
                        setGameAnswered([...gameAnswered, true]);
                        setShowFeedback(true);
                      }}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 md:px-12 py-4 md:py-6 rounded-2xl text-xl md:text-3xl font-bold hover:scale-105 transform transition shadow-lg"
                    >
                      SAGUTIN! ✅
                    </button>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className={`text-xl md:text-4xl mb-4 md:mb-6 p-4 md:p-6 rounded-2xl ${feedbackMessage.includes('TAMA') ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                      {feedbackMessage}
                    </div>
                    <button
                      onClick={() => {
                        setCurrentQuestion(currentQuestion + 1);
                        setShowFeedback(false);
                      }}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 md:px-12 py-4 md:py-6 rounded-2xl text-xl md:text-3xl font-bold hover:scale-105 transform transition shadow-lg"
                    >
                      SUSUNOD NA TANONG! ➡️
                    </button>
                  </div>
                )}
              </div>
              <div className="mt-4 md:mt-6 bg-white/20 backdrop-blur px-4 md:px-8 py-2 md:py-4 rounded-full">
                <p className="text-lg md:text-2xl font-bold">🌟 Puntos: {gameScore} / {foodGameData.length}</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center min-h-full py-4">
              <div className="bg-white text-gray-800 p-6 md:p-12 rounded-3xl shadow-2xl text-center max-w-3xl mx-4">
                <div className="text-5xl md:text-8xl mb-4 md:mb-6">🏆</div>
                <h3 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">TAPOS NA ANG LARO!</h3>
                <p className="text-2xl md:text-4xl mb-4 md:mb-8">Iyong Puntos:</p>
                <p className="text-5xl md:text-7xl font-bold text-purple-600 mb-4 md:mb-8">{gameScore} / {foodGameData.length}</p>
                {gameScore === foodGameData.length && (
                  <p className="text-xl md:text-3xl text-green-600 font-bold mb-4 md:mb-6">🌟 PERPEKTO! Ang galing-galing mo! 🌟</p>
                )}
                {gameScore >= 3 && gameScore < foodGameData.length && (
                  <p className="text-xl md:text-3xl text-blue-600 font-bold mb-4 md:mb-6">👏 MAGALING KA! Keep it up! 👏</p>
                )}
                {gameScore < 3 && (
                  <p className="text-xl md:text-3xl text-orange-600 font-bold mb-4 md:mb-6">💪 Okay lang! Practice pa! 💪</p>
                )}
                <button
                  onClick={() => {
                    setGameStarted(false);
                    setCurrentQuestion(0);
                    setGameScore(0);
                    setGameAnswered([]);
                  }}
                  className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 md:px-12 py-4 md:py-6 rounded-2xl text-lg md:text-2xl font-bold hover:scale-105 transform transition shadow-lg"
                >
                  MAGLARO ULIT! 🔄
                </button>
              </div>
            </div>
          )}
        </div>
      )
    },
    // Slide 6: Pagkaing Pilipino
    {
      title: "Pagkaing Pilipino",
      content: (
        <div className="bg-gradient-to-br from-orange-400 to-red-500 text-white p-4 md:p-12 h-full overflow-y-auto">
          <h2 className="text-2xl md:text-5xl font-bold mb-6 md:mb-12 text-center">Ating Pambansang Pagkain! 🇵🇭</h2>
          <div className="grid grid-cols-1 gap-3 md:gap-6 max-w-5xl mx-auto">
            {[
              { emoji: '🍽️', name: 'LECHON', desc: 'Para sa selebrasyon' },
              { emoji: '🍜', name: 'PANCIT', desc: 'Para sa mahaba ng buhay' },
              { emoji: '🍖', name: 'ADOBO', desc: 'Paboritong ulam' },
              { emoji: '🥥', name: 'BIBINGKA', desc: 'Pasko at pista' },
              { emoji: '🍚', name: 'PUTO', desc: 'Merienda na pampamilya' }
            ].map((food, idx) => (
              <div key={idx} className="bg-white text-gray-800 p-4 md:p-6 rounded-2xl shadow-lg flex items-center gap-3 md:gap-6 hover:scale-105 transform transition">
                <span className="text-4xl md:text-7xl">{food.emoji}</span>
                <div>
                  <h3 className="text-xl md:text-3xl font-bold">{food.name}</h3>
                  <p className="text-base md:text-2xl text-gray-600">{food.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    },
    // Slide 7: Video Time
    {
      title: "Video Time",
      content: (
        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white p-4 md:p-12 h-full flex flex-col items-center justify-center overflow-y-auto">
          <h2 className="text-2xl md:text-5xl font-bold mb-4 md:mb-8 text-center">Manood Tayo ng Awit! 📺</h2>
          <div className="bg-white text-gray-800 p-4 md:p-8 rounded-3xl shadow-2xl max-w-4xl mx-4">
            <h3 className="text-2xl md:text-4xl font-bold text-center mb-4 md:mb-6 text-blue-600">
              "HUWAG PAGLARUAN ANG PAGKAIN"
            </h3>
            <div className="bg-gradient-to-r from-yellow-400 to-orange-400 p-6 md:p-12 rounded-2xl text-center">
              <p className="text-5xl md:text-8xl mb-2 md:mb-4">🎵</p>
              <p className="text-base md:text-2xl text-white">Video ay papanuorin dito</p>
              <p className="text-xs md:text-xl text-white mt-2 md:mt-4 break-all">youtube.com/watch?v=0t-Z80z9Hus</p>
            </div>
            <p className="text-lg md:text-3xl text-center mt-4 md:mt-8 font-bold text-red-600">
              ⚠️ Tandaan: Huwag sayangin ang pagkain! ⚠️
            </p>
          </div>
        </div>
      )
    },
    // Slide 8: Pagtatalakay
    {
      title: "Pag-uusap",
      content: (
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-4 md:p-12 h-full overflow-y-auto">
          <h2 className="text-2xl md:text-5xl font-bold mb-6 md:mb-10 text-center">Mga Tanong Tungkol sa Awit 🤔</h2>
          <div className="space-y-3 md:space-y-6 max-w-5xl mx-auto">
            {[
              '1. Ano ang pangunahing mensahe ng awit?',
              '2. Tungkol saan ang awit?',
              '3. Ano ang sinasabi ng awit tungkol sa pagpapahalaga sa pagkain?',
              '4. Tama ba ang sinabi sa awit?',
              '5. Paano mo ipapakita ang iyong pagpapahalaga sa pagkain?'
            ].map((question, idx) => (
              <div key={idx} className="bg-white/20 backdrop-blur p-4 md:p-6 rounded-2xl text-base md:text-2xl">
                {question}
              </div>
            ))}
          </div>
        </div>
      )
    },
    // Slide 9: Pagkain = Kultura
    {
      title: "Kahalagahan",
      content: (
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-4 md:p-12 h-full overflow-y-auto">
          <h2 className="text-2xl md:text-5xl font-bold mb-6 md:mb-10 text-center">Pagkain = Kultura ❤️</h2>
          <h3 className="text-xl md:text-4xl font-bold mb-4 md:mb-8 text-center">Bakit Mahalaga ang Pagkain?</h3>
          <div className="space-y-3 md:space-y-6 max-w-5xl mx-auto">
            {[
              { icon: '✨', text: 'Bahagi ng ating identidad bilang Pilipino' },
              { icon: '👨‍👩‍👧‍👦', text: 'Nagdudulot ng samahan sa pamilya' },
              { icon: '🎉', text: 'Ginagamit sa selebrasyon at pista' },
              { icon: '💝', text: 'Nagpapakita ng pagmamahal at paggalang' },
              { icon: '🇵🇭', text: 'Ipinagmamalaki natin sa buong mundo' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white text-gray-800 p-4 md:p-6 rounded-2xl shadow-lg flex items-center gap-3 md:gap-6 text-base md:text-2xl hover:scale-105 transform transition">
                <span className="text-4xl md:text-6xl flex-shrink-0">{item.icon}</span>
                <p className="font-semibold">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      )
    },
    // Slide 10: Responsibilidad
    {
      title: "Responsibilidad",
      content: (
        <div className="bg-gradient-to-br from-yellow-400 to-orange-500 text-white p-4 md:p-12 h-full overflow-y-auto">
          <h2 className="text-2xl md:text-5xl font-bold mb-6 md:mb-10 text-center">Mga Paraan ng Pagpapahalaga sa Pagkain 🌟</h2>
          <div className="grid grid-cols-1 gap-3 md:gap-6 max-w-5xl mx-auto">
            {[
              { icon: '🙏', text: 'Magpasalamat sa Maylikha para sa pagkain' },
              { icon: '🍽️', text: 'Kainin ang nakahain sa hapag' },
              { icon: '🚫', text: 'HUWAG magsayang ng pagkain' },
              { icon: '🥘', text: 'Kilalanin ang mga pagkain Pilipino' },
              { icon: '🏪', text: 'Pahalagahan ang lokal na pagkain' },
              { icon: '🌍', text: 'Ipagmalaki ang pagkaing Pilipino sa iba' },
              { icon: '👨‍👩‍👧', text: 'Tumulong sa paghahanda ng pagkain sa pamilya' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white text-gray-800 p-3 md:p-5 rounded-2xl shadow-lg flex items-center gap-3 md:gap-4 text-sm md:text-xl hover:scale-105 transform transition">
                <span className="text-3xl md:text-5xl flex-shrink-0">{item.icon}</span>
                <p className="font-semibold">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      )
    },
    // Slide 11: Paglalahat
    {
      title: "Paglalahat",
      content: (
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-4 md:p-12 h-full flex flex-col justify-center overflow-y-auto">
          <h2 className="text-3xl md:text-6xl font-bold mb-6 md:mb-12 text-center">Ano ang Ating Natutunan? 🎓</h2>
          <div className="space-y-4 md:space-y-8 max-w-4xl mx-auto">
            <div className="bg-white/20 backdrop-blur p-4 md:p-8 rounded-3xl">
              <h3 className="text-xl md:text-3xl font-bold mb-2 md:mb-4">💡 Ano ang kulturang materyal?</h3>
              <p className="text-base md:text-2xl">Mga bagay na nakikita at nahahawakan</p>
            </div>
            <div className="bg-white/20 backdrop-blur p-4 md:p-8 rounded-3xl">
              <h3 className="text-xl md:text-3xl font-bold mb-2 md:mb-4">💡 Magbigay ng tatlong pagkaing Pilipino</h3>
              <p className="text-base md:text-2xl italic">(Sagot ng mga mag-aaral)</p>
            </div>
            <div className="bg-white/20 backdrop-blur p-4 md:p-8 rounded-3xl">
              <h3 className="text-xl md:text-3xl font-bold mb-2 md:mb-4">💡 Paano mo pinapahalagahan ang pagkaing Pilipino?</h3>
              <p className="text-base md:text-2xl italic">(Sagot ng mga mag-aaral)</p>
            </div>
          </div>
        </div>
      )
    },
    // Slide 12: Closing
    {
      title: "Pagtatapos",
      content: (
        <div className="bg-gradient-to-br from-pink-500 to-rose-600 text-white p-12 h-full flex flex-col items-center justify-center">
          <h2 className="text-6xl font-bold mb-8 text-center">Salamat! 🌟</h2>
          <div className="bg-white text-gray-800 p-12 rounded-3xl shadow-2xl text-center max-w-4xl">
            <p className="text-3xl mb-8 font-semibold">Nawa'y naging masaya ang ating aralin ngayong araw!</p>
            <div className="space-y-6 text-2xl">
              <p className="flex items-center justify-center gap-4">
                <span className="text-4xl">💚</span>
                <span>Pahalagahan ang pagkain</span>
              </p>
              <p className="flex items-center justify-center gap-4">
                <span className="text-4xl">🇵🇭</span>
                <span>Ipagmalaki ang pagkaing Pilipino</span>
              </p>
              <p className="flex items-center justify-center gap-4">
                <span className="text-4xl">👨‍👩‍👧‍👦</span>
                <span>Magsama-sama sa hapag-kainan</span>
              </p>
            </div>
            <p className="text-4xl font-bold mt-8 text-rose-600">Paalam at hanggang sa muli!</p>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="w-full h-screen bg-gray-900 flex flex-col">
      {/* Main Slide Area */}
      <div className="flex-1 relative overflow-hidden bg-white">
        {slides[currentSlide].content}
        
        {/* Slide Number */}
        <div className="absolute bottom-4 right-4 bg-black/50 text-white px-4 py-2 rounded-full text-sm">
          {currentSlide + 1} / {slides.length}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="bg-gray-800 p-4 flex items-center justify-between">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
            currentSlide === 0
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          <ChevronLeft size={24} />
          Nakaraang Slide
        </button>

        {/* Slide Indicator */}
        <div className="flex gap-2 overflow-x-auto max-w-md">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition ${
                currentSlide === index ? 'bg-blue-500 w-8' : 'bg-gray-500 hover:bg-gray-400'
              }`}
              title={`Slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
            currentSlide === slides.length - 1
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          Susunod na Slide
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Quick Access Toolbar */}
      <div className="bg-gray-700 px-4 py-2 flex items-center justify-center gap-4 text-white text-sm">
        <button
          onClick={() => goToSlide(0)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-600 rounded hover:bg-gray-500 transition"
        >
          <Home size={16} />
          Simula
        </button>
        <button
          onClick={() => goToSlide(4)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 rounded hover:bg-purple-500 transition"
        >
          <Trophy size={16} />
          Laro
        </button>
        <button
          onClick={() => goToSlide(slides.length - 1)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-600 rounded hover:bg-gray-500 transition"
        >
          <Heart size={16} />
          Wakas
        </button>
      </div>
    </div>
  );
};

export default InteractivePPT;