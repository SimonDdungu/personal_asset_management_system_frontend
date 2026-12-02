export interface CategoryCount {
    category: string;
    currency: string;
    count: number;
}

export interface CategoryTotal {
    category: string;
    total: number;
}

export interface CurrencyAverage {
    currency: string;
    average: number;
}

export interface CurrencyTotal {
    currency: string;
    total: number;
}

export interface LargestAsset {
    id: string;
    name: string;
    category: string;
    currency: string;
    currentValue: number;
}

export interface MonthlyPortfolioValue {
    month: string;
    total: number;
}

export interface PortfolioMonthlyTrends {
    year: number;
    currency: string;
    monthlyValues: MonthlyPortfolioValue[];
}
