export type Status = "available" | "borrowed";

export interface Equipment {
    id: number;
    name: string;
    status: Status;
    borrowedBy?: string;
}


