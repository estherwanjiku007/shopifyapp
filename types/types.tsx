
export interface ProductImage{
    admin_graphql_api_id:string;
    alt?:string;
    created_at:string;
    height:number;
    id:number;
    position:number;
    product_id:number;
    src:string;
    updated_at:string;
    variant_ids:number[],
    width:number;
}

export interface ProductOption{
    id:number;
    name:string;
    position:number;
    product_id:number;
    values:string[],

}

export interface ProductVariants{
    admin_graphql_api_id:string;
    barcode?:string;
    compare_at_price?:string;
    fulfillment_service:string;
    grams:number;
    id:number;
    image_id:number;
    inventory_item_id:number;
    inventory_management?:string;
    inventory_policy:string,
    inventory_quantity:number;
    old_inventory_quantity:number;
    option1?:string
option2?:string;
option3?:string
position:number;
price:string;
product_id:number
requires_shipping:boolean
sku?:string|null
taxable:boolean;
title:string;
updated_at:string;
weight:number;
weight_unit:string

}

export interface Product{ 
admin_graphql_api_id:string;
body_html:string;
created_at:string;
handle:string;
id:string;
vendor:string;
image:ProductImage,
images:ProductImage[];
options:ProductOption[],
variants:ProductVariants[]
}

