export interface PriceSettings {
    id: number,
    userId: number,
    materialCost: number,
    complexity1: number,
    complexity2: number,
    complexity3: number,
    complexity4: number,
    complexity5: number,
    colorMultiplier: number,
    quoteExpirationDays: number,
    isActive: boolean,
    createdAt: Date,
    updatedAt: Date
}