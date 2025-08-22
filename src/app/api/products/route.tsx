"use server"
import { showNextPage } from "@/components/lib/util";
import { NextRequest, NextResponse } from "next/server";
export  async function GET(req:NextRequest){
try {       const url=new URL(req.url)
     const searchParams=url.searchParams?url.searchParams:null;
     const page=parseInt( searchParams && searchParams.get("page")||"1")// get the current page i am fetchig data from
     const adminToken =process && process.env && process.env.ADMIN_TOKEN_SECRET? process.env.ADMIN_TOKEN_SECRET:null
     
     if ( !adminToken) {
      return NextResponse.json(
        { error: "Missing Shopify credentials",data:null,message:"Invlaid credentials",nextPage:null },
        { status: 401,statusText:"Sorry invalid credentials" }
      )
    }
    else{      
    const apiUrl = "https://qb0nhq-1i.myshopify.com/admin/api/2025-01/products.json?limit=12";   
    const res=await fetch(`${apiUrl}`,{
        method:"GET",
        headers:{
             "Content-Type": "application/json",
             "X-Shopify-Access-Token": adminToken,
        }        
    })
    const data=await res.json()    
    const nextPage=showNextPage(res)
    const correctedNextPage=nextPage &&nextPage.length>page?nextPage[page]:null

    if(res.ok){
         const products=data && data.products?data.products:[]   
        return NextResponse.json({
            data:products,
            error:null,
            message:"Products fetched successfully",
            nextPage:correctedNextPage
        },{
            status:200,
            statusText:"Products fetched successfully"
        })
    }
    else{
        return NextResponse.json({
            data,
            error:`Error retreiving products ${data && data.errors?data.errors:""}`,
            message:`Error fetching products ${data && data.errors?data.errors:""}`,
            nextPage:correctedNextPage
        },{
            status:res.status,
            statusText:`Error retreiving products`
        })
    }
    }
   
} catch (error:any|Error) {
    return NextResponse.json({
            data:null,
            error:`Error retreiving products ${error && error.message?error.message:""}`,
            message:`Error fetching products`,
            nextPage:null
        },{
            status:500,
            statusText:`Error retreiving products`
        })
}
}


