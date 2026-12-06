export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export interface IApi {
    get<T extends object>(uri: string): Promise<T>;
    post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

export type TPayment = 'card' | 'cash';

export interface IProduct {
    id: string;
    description: string;
    image: string;
    title: string;
    category: string;
    price: number | null;
}

export interface IBuyer {
    payment: TPayment;
    email: string;
    phone: string;
    address: string;
}

// Ответ сервера с каталогом товаров
export interface IProductsResponse {
    total: number;
    items: IProduct[];
}

// Данные заказа для отправки на сервер
export interface IOrder extends IBuyer {
    total: number;
    items: string[];
}

// Ответ сервера после оформления заказа
export interface IOrderResult {
    id: string;
    total: number;
}