import React, { useState } from 'react';
import BMICalculator from './components/BMICalculator';
import ResultDisplay from './components/ResultDisplay';
import DietRecommendation from './components/DietRecommendation';
import { DIET_PLANS } from './data/dietPlans';
import { Leaf } from 'lucide-react';

function App() {
    const [result, setResult] = useState(null);

    const handleCalculate = (data) => {
        setResult(data);
    };

    const reset = () => setResult(null);

    return (
        <div className="min-h-screen bg-[#0f0f13] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-[#0f0f13] to-[#0f0f13] text-white p-4 md:p-8 overflow-x-hidden">

            {/* Header */}
            <header className="flex items-center justify-center gap-3 mb-12 pt-4">
                <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400">
                    <Leaf size={28} />
                </div>
                <h1 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
                    NutriLife
                </h1>
            </header>

            <main className="container mx-auto pb-12">
                {!result ? (
                    <div className="flex flex-col items-center justify-center space-y-8 animate-fade-in">
                        <div className="text-center max-w-lg mx-auto space-y-4 mb-4">
                            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                                Eat Smarter,<br />
                                <span className="text-indigo-400">Live Better.</span>
                            </h2>
                            <p className="text-gray-400 text-lg">
                                Discover your perfect Indian diet plan based on your body metrics instantly.
                            </p>
                        </div>
                        <BMICalculator onCalculate={handleCalculate} />
                    </div>
                ) : (
                    <div className="space-y-8 animate-fade-in">
                        <button
                            onClick={reset}
                            className="mx-auto block text-sm text-gray-500 hover:text-white transition-colors mb-6 underline decoration-transparent hover:decoration-white"
                        >
                            ← Calculate Again
                        </button>

                        <ResultDisplay
                            bmi={result.bmi}
                            category={result.category}
                            color={DIET_PLANS[result.category]?.color}
                        />

                        <DietRecommendation category={result.category} />
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;
