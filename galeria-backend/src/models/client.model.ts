export interface ClientsModel {
    id: number;
    createdBy: number;
    name: string;
    phone: string;
    instagram: string | null;
    notes: string | null;
    createdAt: Date;
    updatedAt: Date;
}