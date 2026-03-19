import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CartItem {
    productId: bigint;
    quantity: bigint;
}
export interface Product {
    id: bigint;
    name: string;
    description: string;
    imageUrl: string;
    skinType: SkinType;
    category: ProductCategory;
    rating: number;
    price: number;
}
export enum ProductCategory {
    sunscreen = "sunscreen",
    serum = "serum",
    faceWash = "faceWash",
    moisturizer = "moisturizer"
}
export enum SkinType {
    all = "all",
    dry = "dry",
    oily = "oily",
    sensitive = "sensitive"
}
export interface backendInterface {
    addProduct(id: bigint, name: string, description: string, price: number, rating: number, category: ProductCategory, skinType: SkinType, imageUrl: string): Promise<void>;
    addToCart(sessionId: string, productId: bigint, quantity: bigint): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getCart(sessionId: string): Promise<Array<CartItem>>;
    getProduct(id: bigint): Promise<Product>;
    submitContactForm(name: string, email: string, message: string): Promise<void>;
    subscribeNewsletter(email: string): Promise<void>;
}
