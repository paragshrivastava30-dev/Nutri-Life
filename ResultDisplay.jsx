import React from 'react';
import Card from './Card';
import { Activity } from 'lucide-react';

const ResultDisplay = ({ bmi, category, color }) => {
    return (
        <Card className="w-full max-w-md mx-auto animate-fade-in text-center">
            <div className="flex justify-center mb-4">
                <div className={`p-4 rounded-full bg-white/5 ${color || 'text-white'}`}>
                    <Activity size={32} />
                </div>
            </div>

            <h3 className="text-gray-400 font-medium uppercase tracking-wider text-sm mb-2">Your BMI Score</h3>
            <div className="text-5xl font-bold text-white mb-2">{bmi}</div>
            <div className={`text-xl font-medium capitalize ${color || 'text-white'} mb-1`}>
                {category}
            </div>
        </Card>
    );
};

export default ResultDisplay;
