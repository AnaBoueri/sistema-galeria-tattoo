import { QuoteStatus } from "../types/quotesStatus.type";

export interface QuotesModel {
    id: number,
    userId: number,
    clientId: number,
    desciption: string,
    tattooStyle: string,
    bodyLocation: string,
    widthCm: number,
    heightCm: number,
    complexit: number,
    hasColor: boolean,
    calculatedPrive: number,
    finalPrice: number,
    depositAmount: number,
    depositPaydAt: Date,
    status: QuoteStatus,
    validUntil: Date,
    createdAt: Date,
    updatedAt: Date
}