"use client"
import { useContext, useMemo, useState } from "react";
import { FilterIcon, Loader, LoaderCircle } from "lucide-react";
import InfiniteScroll from "react-infinite-scroll-component";
import ProductCard from "@/components/layout/ProductCard";
import { GlobalAppContext } from "@/app/GlobalShopifyContext";
import { Product } from "../../../../types/types";
export type ProductsFilterType="AllProducts"|"$200-$300"|"L"|"M"|"S"|"XS";
export type ProductSortType="Featured"|"Best Selling"|"Alphabetically A-Z"|"Alphabetically Z-A"|"Price low to high"|"Price high to low"|"Date old to new"|"Date new to old";

export default function ProductsPage(){
  const {    
    ProductHasNextPage,
    ProductsFetchNextPage,    
     ProductsIsLoading,
   allFlattennedProducts,
   productRefetch
  }=useContext(GlobalAppContext)
  const [searchValue, setSearchValue] = useState<string>("");
  const [productsFilterType,setProductsFilterType]=useState<ProductsFilterType>("AllProducts")
  const [productSortType,setProductSortType]=useState<ProductSortType|"all">("all")
  const productsfilterValue:ProductsFilterType[]=[
    "AllProducts",
    "$200-$300",
     "L",
     "M",
      "S",
      "XS"
  ]
  const productSortValues:ProductSortType[]=[
     "Featured" , "Best Selling" , "Alphabetically A-Z" , "Alphabetically Z-A" , "Price low to high" , "Price high to low" , "Date old to new" , "Date new to old"
  ]
  // console.log("allFlattennedProducts",allFlattennedProducts)
  const trimmedLowerCase =
    searchValue && searchValue.length > 0
      ? searchValue.trim().toLowerCase()
      : ""
      const getProp=({product,key}:{product:Product,key:ProductSortType|"admin_graphql_api_id"})=>{
   if(key==="admin_graphql_api_id"){
    return product && product.admin_graphql_api_id?product.admin_graphql_api_id:""
   }
   else{
   const foundKey=product[key as keyof Product]
   return foundKey?foundKey:""
   }
  }
  const productsToRender=useMemo(()=>{
    if(allFlattennedProducts && allFlattennedProducts.length>0 ){
      // clone to avoid mutating context array     
      const allFlattennedProductsClone=[...allFlattennedProducts]
      // filter by what a user is searching  for
      const foundProducts=allFlattennedProductsClone && allFlattennedProductsClone.length>0 && trimmedLowerCase && trimmedLowerCase.length>0?
        allFlattennedProductsClone.filter((product)=>{
          const id=String(product && product.admin_graphql_api_id && product.admin_graphql_api_id.length>0?product.admin_graphql_api_id.trim().toLowerCase():"")
           const handle=String(product && product.handle && product.handle.length>0?product.handle.trim().toLowerCase():"")
           const vendor=String(product && product.vendor && product.vendor.length>0?product.vendor.trim().toLowerCase():"")
          
           return (
            id && id.includes(trimmedLowerCase) || handle && handle.includes(trimmedLowerCase) || vendor && vendor.includes(trimmedLowerCase)
           )
        }        
      ) 
        :allFlattennedProductsClone && allFlattennedProductsClone.length>0?allFlattennedProductsClone:[]
               
      const numericKeys: ProductSortType[] = [
        "Featured" , "Best Selling" , "Alphabetically A-Z" , "Alphabetically Z-A" , "Price low to high" , "Price high to low" , "Date old to new" , "Date new to old"
      ]
      
       const sortedHotels=foundProducts && foundProducts.length>1 && productSortType?foundProducts.sort
       ((firstProduct,secondProduct)=>{
            const firstHotelValue=getProp({
              product:firstProduct,key:productSortType
            })
            const secondHotelValue=getProp({product:secondProduct,key:productSortType})
           
        if (numericKeys.includes(productSortType)){
             const firstHotelValueNumber=Number(firstHotelValue?firstHotelValue:0)
             const secondHotelValueNumber=Number(secondHotelValue?secondHotelValue:0)
             return firstHotelValueNumber-secondHotelValueNumber
        }
        else{
          // if any of them is not a string or either the firstHotelValue or the secondHotelValue length,do not apply any sorting
          const compareResult=firstHotelValue && typeof firstHotelValue==="string" && firstHotelValue.length>0 && secondHotelValue && typeof secondHotelValue==="string" && secondHotelValue.length>0?firstHotelValue.localeCompare(secondHotelValue):0
          return compareResult
        }
           }):foundProducts && foundProducts && foundProducts.length>0?foundProducts:[]
        return sortedHotels
      
      
      
    }
    else{
      return allFlattennedProducts
    }
  },[allFlattennedProducts, searchValue, productsFilterType, productSortType])
  const firstProduct=allFlattennedProducts && allFlattennedProducts.length>0?allFlattennedProducts[0]:null

  return (
    <div className="w-full h-full flex flex-col">
         <div className="flex flex-col sm:flex-col md:flex-row lg:flex-row">           
            <div className="flex flex-col w-full h-full sm:w-full md:w-[50%] lg:w-[50%]">              
              <div className=" flex  flex-col sm:flex-col md:flex-row lg:flex-row w-[100%]">
                  <div className="w-full h-full sm:w-full  flex flex-row  md:w-[50%] lg:w-[50%] space-x-4">
                    <div className=" w-[10%] h-8 flex items-center justify-center">
                         <FilterIcon className=" w-8 h-8 rounded-full"/>
                    </div>
                    <select  className="w-[85%] rounded-lg h-12 p-2 text-sm border border-gray-100 shadow-lg  focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition" onChange={(e)=>setProductsFilterType(e.target.value as ProductsFilterType)} name="hotelFilters" value={productsFilterType}>
                      <option className=""  value="all">Select a filter value</option>
                      {productsfilterValue.map((productFilterType:ProductsFilterType,index)=>(<option key={index} value={productFilterType}>{productFilterType}</option>))}
                    </select>
                  </div>              

                  <div className="w-full h-full sm:w-[100%] md:w-[50%] lg:w-[50%] flex flex-col sm:flex-col md:flex-row lg:flex-row">
                      
                      <div className="w-[100%] h-full flex items-center justify-center p-2">
                        <input className=" w-full h-12 rounded-lg border shadow-lg" value={searchValue} name="searchValue" 
                        onChange={(e)=>setSearchValue(e.target.value)} type="text" id="searchValue"
                        placeholder="search by title ,location"
                        />
                      </div>
                  </div> 
                  
              </div>
              
            </div>         
            <div className="w-full h-full flex flex-col sm:flex-col md:flex-row lg:flex-row sm:w-full md:w-[50%] lg:w-[50%] justify-between">
              <div className="w-full sm:w-full md:w-[70%] lg:w-[70%] h-full flex flex-col m-2">
                     <select  name="sortType" value={productSortType} type="text" onChange={(e)=>setProductSortType(e.target.value as ProductSortType)} id="sortType"
                     className="w-full rounded-lg px-4 h-12 text-sm border border-gray-100 shadow-lg  focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition"
                     >
                      <option className="">Select a sort type</option>
                      {productSortValues.map((sortValue,index)=><option key={index} value={sortValue}>{sortValue}</option>)}
                     </select>
              </div>
               <div className="w-full flex sm:w-full items-center justify-center md:w-[30%] lg:w-[30%] rounded-lg px-4 text-sm border border-gray-100 shadow-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition">
                <button className="w-12 h-12 rounded-lg" onClick={()=>productRefetch()}>
                  <LoaderCircle className="w-12 h-12 rounded-full" />
                </button>
                
                </div>             
              

            </div>

      </div>
        {ProductsIsLoading?
          <div className="w-full p-3 h-full flex flex-col items-center justify-center gap-2">
                <LoaderCircle className="w-12 h-12 rounded-full animate-spin text-blue-500 mt-4 "/>
        </div>:

          <div className="w-full h-full flex flex-col bg-white">
            <h3>Products</h3>
            {firstProduct?
            <ProductCard product={firstProduct}/>
            //   <InfiniteScroll dataLength={productsToRender.length} hasMore={ProductHasNextPage} next={ProductsFetchNextPage} loader={<Loader className="w-12 h-12 rounded-full animate-spin text-blue-500" />}>
            //       <div className="w-full h-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 bg-white">
            //         {productsToRender.map((product)=><ProductCard key={product.admin_graphql_api_id} product={product}/>)}
            //       </div>
            // </InfiniteScroll>
            :
            <div className="w-full h-full flex"></div>
            }
          </div>
        }
    </div>
  )
}
