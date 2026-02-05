export interface Account {
    owner: string;
    movements: number[];
    interestRate: number;
    pin: number;
    username?: string
    balance?: number;
}