import type { Product } from "../types/product";

export type RootStackParamList = {
  MainTabs: undefined;
  ProductDetail: { productId: number; product?: Product };
};

export type MainTabParamList = {
  Home: undefined;
  Shop: undefined;
  Cart: undefined;
  Profile: undefined;
};
