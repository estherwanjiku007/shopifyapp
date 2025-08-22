"use client"
import React ,{ createContext } from "react";
import { Product } from "../../types/types";
import { FetchNextPageOptions, InfiniteData, InfiniteQueryObserverResult, QueryObserverResult, RefetchOptions, useInfiniteQuery } from "@tanstack/react-query";

export interface GlobalAppContextType{    
    allProducts:InfiniteData<{
    data: Product|null;
    error: string|null;
    message: string;
    nextPage: number|null;
} | {
    data: null;
    error: string;
    message: string;
    nextPage: number|null;
}, unknown> | undefined;
ProductHasNextPage:boolean;
ProductsFetchNextPage:(options?: FetchNextPageOptions | undefined) => Promise<InfiniteQueryObserverResult<InfiniteData<{
    data: Product[];
    error: string|null;
    message: string;
    nextPage: number|null;
} | {
    data: null;
    error: string;
    message: string;
    nextPage: number|null;
}, unknown>, Error>>
fetchProductError: Error | null;
fetchProducHasError:boolean;
ProductsIsLoading:boolean;
ProducsIsLoadingError:boolean;
productRefetch:(options?: RefetchOptions | undefined) => Promise<QueryObserverResult<InfiniteData<{
    data: Product[];
    error: string|null;
    message: string;
    nextPage: number|null;
} | {
    data: null;
    error: string;
    message: string;
    nextPage: number|null;
}, unknown>, Error>>
productIsFetchingNextPage:boolean;
productFetchStatus:"error" | "success" | "pending";
allFlattennedProducts:Product[]
}
export const GlobalAppContext=createContext<GlobalAppContextType>({} as GlobalAppContextType);

export  function GlobalAppProvider({children}:{children:React.ReactNode}){    
      const fetchAllProducts=async({pageParam=1})=>{
    try {
       const res=await fetch(`/api/products?page=${pageParam}`)  
       const data=await res.json()            
       if(res.ok){
           return {
            data:data && data.data?data:[],
            error:null,
            message:"Products fetched successsfully",
            nextPage:data && data.nextPage?data.nextPage:null
           }
       }
       else{
        return {
            data:null,
            error:`${data && data.error?data.error:null}`,
            message:`Error fetching products ${data && data.error?data.error:null}`,
            nextPage:data && data.nextPage?data.nextPage:null
           }
       }
    } catch (error:any|Error) {
        return {
             data:null,
            error:`${error && error.message?error.message:null}`,
            message:`Error fetching products ${error && error.message?error.message:null}`,
            nextPage:`Error fetching products ${error && error.message?error.message:null}`
        }
    }
  }
const {data: allProducts,
    hasNextPage: ProductHasNextPage,
    fetchNextPage: ProductsFetchNextPage,
    error: fetchProductError,
    isError: fetchProducHasError,
    isLoading: ProductsIsLoading,
    isLoadingError: ProducsIsLoadingError,
    refetch: productRefetch,
    isFetchingNextPage:productIsFetchingNextPage,
    status:productFetchStatus}=useInfiniteQuery({
   queryKey:["allProducts"],
   queryFn:fetchAllProducts,
   getNextPageParam:(lastPage)=>lastPage && lastPage.nextPage?lastPage.nextPage:null,
   initialPageParam:1,
   refetchOnMount:false,
   refetchOnWindowFocus:false
})
const allFlattennedResponses=allProducts && allProducts.pages && allProducts.pages.length>0?allProducts.pages.flatMap((page)=>page && page.data?page.data:{}):[]
const allFlattennedProducts:Product[]=allFlattennedResponses && allFlattennedResponses.length>0?allFlattennedResponses.flatMap((response)=>response && response.data?response.data:{}):[]
   return (
    <GlobalAppContext.Provider value={{
     allProducts,
    ProductHasNextPage,
    ProductsFetchNextPage,
    fetchProductError,
     fetchProducHasError,
     ProductsIsLoading,
    ProducsIsLoadingError,
    productRefetch,
    productIsFetchingNextPage,
    productFetchStatus,
    allFlattennedProducts
    }}>
        {children}
    </GlobalAppContext.Provider>
   )
}