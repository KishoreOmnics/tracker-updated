export interface Plan {
  id: number;
  name: string;
  min_age?: number;
  min_investment?: number;
  max_investment?: number;

  max_age?: number;
  premium?: number;
  sum_insured?: number;
  term?: string;
  description: string;
  benefits?: string[];
  risk?: string;
  expected_return?: string;
  interest_rate?: string;
  link: string;
  badge?: "Best Seller" | "Popular" | "New";
}

export interface Category {
  category: string;
  plans: Plan[];
}

export interface PoliciesData {
  policies: Category[];
}

export interface Investment {
  amount: number;
  rate: number;
  years: number;
}

export interface ManualData {
  goal: number;
  investments: Investment[];
}
