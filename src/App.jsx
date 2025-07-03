
import { useState, useEffect } from 'react';
import QuestionView from './components/QuestionView';
import ResultView from './components/ResultView';
import WelcomeBanner from './components/WelcomeBanner';
import results from './results';

export default function App() {
  const [selected, setSelected] = useState(null);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("selected");
    if (saved) {
      setSelected(saved);
      setShowWelcome(true);
      setTimeout(() => setShowWelcome(false), 2500);
    }
  }, []);

  const handleSelect = (option) => {
    setSelected(option);
    localStorage.setItem("selected", option);
  };

  const handleReset = () => {
    setSelected(null);
    localStorage.removeItem("selected");
  };

  return (
    <>
      {showWelcome && <WelcomeBanner />}
      {selected ? (
        <ResultView result={results[selected]} onReset={handleReset} />
      ) : (
        <QuestionView onSelect={handleSelect} />
      )}
    </>
  );
}
