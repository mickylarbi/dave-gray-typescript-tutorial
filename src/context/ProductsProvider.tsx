import { createContext, useEffect, useState, type ReactElement } from "react";
import type { ChildrenType } from "../types/ChildrenType";

export type ProductType = {
  sku: string;
  name: string;
  price: number;
};

// const initState: ProductType[] = [];
const initState: ProductType[] = [
  {
    sku: "item0001",
    name: "Widget",
    price: 9.99,
  },
  {
    sku: "item0002",
    name: "Premium Widget",
    price: 19.99,
  },
  {
    sku: "item0003",
    name: "Deluxe Widget",
    price: 29.99,
  },
];

export type UserProductContextType = { products: ProductType[] };

const initContextState: UserProductContextType = { products: [] };

const ProductsContext = createContext<UserProductContextType>(initContextState);



export const ProductsProvider = ({ children }: ChildrenType) => {
  const [products, setProducts] = useState<ProductType[]>(initState);

  // useEffect(() => {
  //   const fetchProducts = async () => {
  //     try {
  //       const response = await fetch("http://localhost:3500/products");
  //       return response.json();
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };

  //   fetchProducts().then(setProducts).catch(error=>{})
  // }, []);

  return (
    <ProductsContext.Provider value={{ products }}>
      {children}
    </ProductsContext.Provider>
  );
};

export default ProductsContext;
