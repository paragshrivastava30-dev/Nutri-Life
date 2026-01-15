export const calculateBMI = (weightKg, heightCm) => {
    if (!weightKg || !heightCm) return 0;
    const heightM = heightCm / 100;
    return (weightKg / (heightM * heightM)).toFixed(1);
};

export const getBMICategory = (bmi) => {
    if (bmi < 18.5) return 'underweight';
    if (bmi < 24.9) return 'normal';
    if (bmi < 29.9) return 'overweight';
    return 'obese';
};
