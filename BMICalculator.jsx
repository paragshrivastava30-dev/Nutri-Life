import React, { useState } from 'react';
import Card from './Card';
import { calculateBMI, getBMICategory } from '../utils/bmiCalculator';
import { Calculator } from 'lucide-react';

const BMICalculator = ({ onCalculate }) => {
    const [weight, setWeight] = useState('');
    const [height, setHeight] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const bmi = calculateBMI(Number(weight), Number(height));
        const category = getBMICategory(bmi);
        onCalculate({ bmi, category });
    };

    return (
        <Card className="w-full max-w-md mx-auto transform transition-all hover:scale-[1.02]">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-indigo-500/20 rounded-xl text-indigo-400">
                    <Calculator size={24} />
                </div>
                <h2 className="text-xl font-semibold text-white">BMI Calculator</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Weight (kg)</label>
                    <input
                        type="number"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                        placeholder="e.g. 70"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Height (cm)</label>
                    <input
                        type="number"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                        placeholder="e.g. 175"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium py-3 rounded-lg shadow-lg shadow-indigo-500/25 transition-all active:scale-[0.98] mt-2"
                >
                    Calculate Diet Plan
                </button>
            </form>
        </Card>
    );
};

export default BMICalculator;
