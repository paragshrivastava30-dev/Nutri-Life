import React from 'react';
import Card from './Card';
import { DIET_PLANS } from '../data/dietPlans';
import { Utensils, Clock, CheckCircle2 } from 'lucide-react';

const DietRecommendation = ({ category }) => {
    const plan = DIET_PLANS[category];

    if (!plan) return null;

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6 animate-slide-up">
            <div className="text-center space-y-2">
                <h2 className={`text-3xl font-bold ${plan.color}`}>{plan.title}</h2>
                <p className="text-gray-400 max-w-lg mx-auto">{plan.description}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {plan.meals.map((meal, index) => (
                    <Card key={index} className="h-full hover:bg-white/15 transition-colors">
                        <div className="flex items-center gap-3 mb-3 border-b border-white/10 pb-3">
                            <Clock size={18} className="text-indigo-400" />
                            <h3 className="font-semibold text-white">{meal.type}</h3>
                        </div>
                        <ul className="space-y-2">
                            {meal.items.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                                    <CheckCircle2 size={14} className="mt-1 shrink-0 text-emerald-500/70" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </Card>
                ))}
            </div>

            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mt-8">
                <Utensils size={14} />
                <span>Balanced Indian Diet Recommendation</span>
            </div>
        </div>
    );
};

export default DietRecommendation;
