import { BmiAnalysis, CartItem, ConsultationRequest, Product } from '../types';
import { COACH_DETAILS } from '../data/nutritionData';

export const formatINR = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

export const calculateBmiAnalysis = (
  weightKg: number,
  heightCm: number,
  age: number,
  gender: 'Male' | 'Female' | 'Other',
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'very_active',
  goal: 'loss' | 'gain' | 'maintain' | 'vitality'
): BmiAnalysis => {
  const heightM = heightCm / 100;
  const rawBmi = weightKg / (heightM * heightM);
  const bmi = Math.round(rawBmi * 10) / 10;

  let category: BmiAnalysis['category'] = 'Normal Weight';
  let color = 'text-emerald-600 bg-emerald-50 border-emerald-200';

  if (bmi < 18.5) {
    category = 'Underweight';
    color = 'text-amber-600 bg-amber-50 border-amber-200';
  } else if (bmi >= 18.5 && bmi < 24.9) {
    category = 'Normal Weight';
    color = 'text-emerald-600 bg-emerald-50 border-emerald-200';
  } else if (bmi >= 25 && bmi < 29.9) {
    category = 'Overweight';
    color = 'text-orange-600 bg-orange-50 border-orange-200';
  } else if (bmi >= 30 && bmi < 34.9) {
    category = 'Obese Class I';
    color = 'text-red-600 bg-red-50 border-red-200';
  } else {
    category = 'Obese Class II';
    color = 'text-rose-700 bg-rose-50 border-rose-200';
  }

  // Ideal weight based on BMI 21.75
  const idealWeightMin = Math.round(18.5 * heightM * heightM);
  const idealWeightMax = Math.round(24.9 * heightM * heightM);

  // Basal Metabolic Rate (Mifflin-St Jeor)
  let bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age);
  if (gender === 'Male') {
    bmr += 5;
  } else {
    bmr -= 161;
  }

  // Activity multiplier
  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    very_active: 1.725
  };

  let tdee = Math.round(bmr * multipliers[activityLevel]);
  let targetCalories = tdee;
  let targetProtein = Math.round(weightKg * 1.4); // 1.4g/kg baseline

  if (goal === 'loss') {
    targetCalories = Math.max(1200, Math.round(tdee - 500));
    targetProtein = Math.round(weightKg * 1.6);
  } else if (goal === 'gain') {
    targetCalories = Math.round(tdee + 400);
    targetProtein = Math.round(weightKg * 1.8);
  } else if (goal === 'vitality') {
    targetCalories = tdee;
    targetProtein = Math.round(weightKg * 1.2);
  }

  const waterIntakeLiters = Math.round((weightKg * 0.04) * 10) / 10; // ~40ml per kg

  const recommendedProducts: string[] = [];
  const healthTips: string[] = [];

  if (bmi >= 25 || goal === 'loss') {
    recommendedProducts.push('Formula 1 Nutritional Shake Mix (Meal Replacement)');
    recommendedProducts.push('Afresh Energy Drink Mix (Boosts Metabolism & Fat Burn)');
    recommendedProducts.push('Personalized Protein Powder (Satiety & Muscle Tone)');
    recommendedProducts.push('Herbal Control Tablets (Visceral Fat Burner)');
    healthTips.push('Replace 2 meals daily (breakfast & dinner) with Formula 1 + PPP shake.');
    healthTips.push(`Drink at least ${waterIntakeLiters} liters of fresh water daily to flush stored toxins.`);
    healthTips.push('Avoid refined white sugar and deep fried snacks after 7 PM.');
  } else if (bmi < 18.5 || goal === 'gain') {
    recommendedProducts.push('Formula 1 Nutritional Shake Mix (Post-meal shake)');
    recommendedProducts.push('Personalized Protein Powder (Extra 20g protein/day)');
    recommendedProducts.push('Dinoshake / Multivitamin Mineral Tablets');
    healthTips.push('Add Formula 1 Shake 2 times daily AFTER regular home meals.');
    healthTips.push('Consume wholesome nuts, paneer, sprouts, and bananas for healthy caloric surplus.');
    healthTips.push('Engage in resistance training to build clean lean muscle mass.');
  } else {
    recommendedProducts.push('Formula 1 Nutritional Shake Mix (Healthy Balanced Breakfast)');
    recommendedProducts.push('Afresh Energy Drink Mix (Zero-Sugar Antioxidant Tea)');
    recommendedProducts.push('Herbal Aloe Concentrate (Gut Cleansing & Digestion)');
    recommendedProducts.push('Formula 2 Multivitamin Mineral Tablets');
    healthTips.push('Maintain optimal micronutrient density with daily multivitamins.');
    healthTips.push('Start your morning with warm Aloe water followed by brisk walking.');
  }

  return {
    bmi,
    category,
    color,
    idealWeightMin,
    idealWeightMax,
    dailyCalories: targetCalories,
    dailyProtein: targetProtein,
    waterIntakeLiters,
    recommendedProducts,
    healthTips
  };
};

export const generateWhatsAppOrderUrl = (cart: CartItem[], notes?: string): string => {
  if (cart.length === 0) {
    const text = encodeURIComponent(
      `Hello Mr. Aman Sir, I visited the *JP & Sons Nutrition* website and would like to inquire about nutrition products and a personalized diet consultation.`
    );
    return `https://wa.me/91${COACH_DETAILS.phoneRaw}?text=${text}`;
  }

  let totalAmount = 0;
  let itemsList = '';

  cart.forEach((item, index) => {
    const itemTotal = item.product.price * item.quantity;
    totalAmount += itemTotal;
    const flavorText = item.selectedFlavor ? ` (${item.selectedFlavor})` : '';
    itemsList += `${index + 1}. *${item.product.name}*${flavorText} × ${item.quantity} = ₹${itemTotal}\n`;
  });

  const message = `🌿 *New Order / Inquiry — JP & Sons Nutrition*
Hello Mr. Aman Sir,

I would like to order the following genuine nutrition products from your Jaunpur Center:

${itemsList}
*Estimated Total:* ₹${totalAmount}
${notes ? `\n*Customer Note:* ${notes}\n` : ''}
Please confirm availability, discount benefits, and delivery / pickup details.

Thank you!`;

  return `https://wa.me/91${COACH_DETAILS.phoneRaw}?text=${encodeURIComponent(message)}`;
};

export const generateSingleProductWhatsAppUrl = (product: Product, flavor?: string): string => {
  const selectedFlavorText = flavor ? ` (Flavor: *${flavor}*)` : '';
  const message = `🌿 *Product Inquiry — JP & Sons Nutrition*
Hello Mr. Aman Sir,

I am interested in ordering:
*${product.name}*${selectedFlavorText}
Price: ₹${product.price} (MRP: ₹${product.mrp})

Please share the diet usage chart, special club discount, and delivery details.

Thank you!`;

  return `https://wa.me/91${COACH_DETAILS.phoneRaw}?text=${encodeURIComponent(message)}`;
};

export const generateStackWhatsAppUrl = (stackName: string, price: number): string => {
  const message = `🌿 *Special Wellness Stack Inquiry — JP & Sons Nutrition*
Hello Mr. Aman Sir,

I want to start the *${stackName}* (Special Price: ₹${price}).
Please guide me with the step-by-step personalized diet chart and how to take these supplements daily.

Looking forward to my transformation!`;

  return `https://wa.me/91${COACH_DETAILS.phoneRaw}?text=${encodeURIComponent(message)}`;
};

export const generateConsultationWhatsAppUrl = (req: ConsultationRequest): string => {
  const message = `🌿 *Free Wellness Consultation Request — JP & Sons Nutrition*
Hello Mr. Aman Sir,

Here are my details for the free diet chart & body analysis:
• *Name:* ${req.fullName}
• *Mobile:* ${req.phone}
• *Age / Gender:* ${req.age} yrs | ${req.gender}
• *City / Location:* ${req.city}
• *Current Weight:* ${req.currentWeight} kg
• *Target Weight:* ${req.targetWeight || 'N/A'} kg
• *Height:* ${req.height}
• *Primary Goal:* ${req.primaryGoal}
${req.message ? `• *Health Concerns:* ${req.message}\n` : ''}
Please review my details and send my personalized nutrition plan. Thank you!`;

  return `https://wa.me/91${COACH_DETAILS.phoneRaw}?text=${encodeURIComponent(message)}`;
};
