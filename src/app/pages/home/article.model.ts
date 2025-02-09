import { Categories } from "../../module/categories";

export interface Article {
  id:number;
  title: string;
  content: string;
  author: string;
  date: string;
  excerpt: string;
  image: number[];
  imageToShow?: string;
  categories: Categories[]
}
