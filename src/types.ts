export interface Product {
  id: string;
  name: string;
  hindiName?: string;
  category: 'weight-management' | 'energy-fitness' | 'daily-wellness' | 'digestive-health' | 'skin-targeted';
  subcategory: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  image: string;
  defaultFlavor?: string;
  flavors?: string[];
  size: string;
  servings: number;
  price: number;
  mrp: number;
  benefits: string[];
  description: string;
  howToUse: string;
  ingredients: string[];
  nutritionHighlights: {
    label: string;
    value: string;
  }[];
  goalTags: string[];
  inStock: boolean;
}

export interface CategoryInfo {
  id: string;
  name: string;
  hindiName: string;
  description: string;
  iconName: string;
  count: number;
}

export interface TransformationStory {
  id: string;
  name: string;
  age: number;
  location: string;
  duration: string;
  weightChange: string;
  beforeWeight: string;
  afterWeight: string;
  story: string;
  coachNote: string;
  imageBefore: string;
  imageAfter: string;
  program: string;
  rating: number;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  selectedFlavor?: string;
  quantity: number;
}

export interface ConsultationRequest {
  fullName: string;
  phone: string;
  age: string;
  gender: 'Male' | 'Female' | 'Other';
  city: string;
  currentWeight: string;
  targetWeight: string;
  height: string;
  primaryGoal: string;
  message?: string;
}

export interface BmiAnalysis {
  bmi: number;
  category: 'Underweight' | 'Normal Weight' | 'Overweight' | 'Obese Class I' | 'Obese Class II';
  color: string;
  idealWeightMin: number;
  idealWeightMax: number;
  dailyCalories: number;
  dailyProtein: number;
  waterIntakeLiters: number;
  recommendedProducts: string[];
  healthTips: string[];
}
