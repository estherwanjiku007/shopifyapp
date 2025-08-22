import { Product } from "../../types/types";
export interface FilterComponentProps{
    products:Product[],
}
export type filterType="All Products"|"$200 - $250"|"L"|"M"|"S"|"XS";
export type SortType="Alphabetically,A-Z"|"Featured"|"Best selling"|"Alphabetically Z-A"|"Price , low to high"|"Price high to Low" |"Date old to new"|"Date new to old"
export default function FilterComponent({products}:FilterComponentProps){
  
}