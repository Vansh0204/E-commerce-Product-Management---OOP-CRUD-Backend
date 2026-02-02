export interface IProduct {
    id?: string;
    name: string;
    description: string;
    price: number;
    category: string;
    stockQuantity: number;
    brand: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IUser {
    id?: string;
    name: string;
    email: string;
    password?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IQuery {
    search?: string;
    sort?: string;
    page?: string;
    limit?: string;
    [key: string]: any;
}

export interface IPaginatedResult<T> {
    total: number;
    page: number;
    limit: number;
    data: T[];
}
