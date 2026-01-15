export const DIET_PLANS = {
    underweight: {
        title: "Healthy Weight Gain",
        color: "text-blue-400",
        description: "Focus on nutrient-dense foods to build muscle and mass healthily.",
        meals: [
            { type: "Breakfast", items: ["2 Aloo Parathas with Curd", "1 Glass Full Cream Milk", "Handful of Almonds"] },
            { type: "Lunch", items: ["3 Chapatis with Ghee", "1 Bowl Dal Tadka", "1 Bowl Seasonal Sabzi", "Rice"] },
            { type: "Snack", items: ["Banana Shake or Mango Shake", "Roasted Peanuts/Chana"] },
            { type: "Dinner", items: ["Paneer Curry", "2 Chapatis", "Salad"] }
        ]
    },
    normal: {
        title: "Balanced Maintenance",
        color: "text-green-400",
        description: "Maintain your healthy weight with a balanced diet of proteins and fibers.",
        meals: [
            { type: "Breakfast", items: ["Poha with Peanuts and Veggies", "1 Cup Tea/Coffee (Low Sugar)"] },
            { type: "Lunch", items: ["2 Chapatis", "1 Bowl Dal", "Green Veggie Sabzi", "Salad", "Curd"] },
            { type: "Snack", items: ["Fruit Chat", "Green Tea"] },
            { type: "Dinner", items: ["1-2 Multigrain Roti", "Dal or Vegetable Soup", "Salad"] }
        ]
    },
    overweight: {
        title: "Weight Management",
        color: "text-orange-400",
        description: "Sample calorie deficit plan to help reach a healthier weight.",
        meals: [
            { type: "Breakfast", items: ["Oats Upma with Vegetables", "1 Cup Skimmed Milk"] },
            { type: "Lunch", items: ["2 Bran/Multigrain Roti", "1 Bowl Dal (Less Oil)", "Salad (Cucumber/Tomato)"] },
            { type: "Snack", items: ["Roasted Makhana", "Green Tea"] },
            { type: "Dinner", items: ["1 Roti or Brown Rice", "Boiled Dal/Pulse", "Lots of Salad"] }
        ]
    },
    obese: {
        title: "Strict Weight Loss",
        color: "text-red-400",
        description: "Low calorie, high fiber diet to boost metabolism and burn fat.",
        meals: [
            { type: "Breakfast", items: ["Moong Dal Chilla (2 pcs) with Mint Chutney", "Black Coffee"] },
            { type: "Lunch", items: ["1 Jowar/Bajra Roti", "Boiled Ghia/Tinda/Lauki", "Bowl of Curd", "Salad"] },
            { type: "Snack", items: ["Cucumber Slices", "Lemon Water"] },
            { type: "Dinner", items: ["Papaya Bowl", "Vegetable Soup (No Cream)"] }
        ]
    }
};
