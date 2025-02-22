import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ArticleService } from '../../services/article.service';
import { type Article } from './article.model';
import { CategoryService } from '../../services/category.service';
import { Categories } from '../../module/categories';
import { ArticleComponent } from '../../components/article/article.component';
import { CommonModule, NgFor } from '@angular/common';
import { ActivatedRoute, Route, RouterLink } from '@angular/router';
import { CreateBlogComponent } from '../../components/create-blog/create-blog.component';
import { ModalComponent } from '../../components/modal/modal.component';
import e from 'express';
import { BlogService } from '../../services/blog.service';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  imports: [ArticleComponent,
            CreateBlogComponent, 
            RouterLink, 
            CommonModule, 
            NgFor,
          ModalComponent],
  providers: [],
})
export class HomeComponent implements OnInit {
  articles: Article[] = [];
  categories: Categories[] = [];
  category: string = ''
  isModalVisible = false;


  constructor(private articleService: BlogService, private categoriService: CategoryService, private route: ActivatedRoute) {
    route.queryParamMap.subscribe(params => {
      this.category = params.get('category');
      this.fetchArticle(this.category)
    })
  }

  ngOnInit(): void {
    this.getCategories();
  }

  fetchArticle(category: string) {
    this.articleService.getArticles(category).subscribe((response) => {
      this.articles = response.map( (element) => {
        const imageSrc = `data:image/jpeg;base64,${btoa(
          new Uint8Array(element.image).reduce((data, byte) => data + String.fromCharCode(byte), '')
        )}`;
        return {
          id: element.id,
          imageToShow: imageSrc,
          image: element.image,
          title: element.title,
          content: element.content,
          author: element.author,
          date: element.date,
          excerpt: element.excerpt,
          categories: element.categories
        }
      })
    });
  }

  getCategories() {
    this.categoriService.getCategories().subscribe((response) => {
      this.categories = response.categories;
    })
  }

  openModal() {
    this.isModalVisible = true;
  }

  closeModal() {
    console.log("THE DATA IS SAVED");
    this.isModalVisible = false;
    this.fetchArticle(this.category);
  }
}
