import { Component, OnInit } from '@angular/core';
import { ArticleService } from '../../services/article.service';
import { type Article } from './article.model';
import { CategoryService } from '../../services/category.service';
import { Categories } from '../../module/categories';
import { ArticleComponent } from '../../components/article/article.component';
import { CommonModule, NgFor } from '@angular/common';
import { ActivatedRoute, Route, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  imports: [ArticleComponent, RouterLink, CommonModule, NgFor],
})
export class HomeComponent implements OnInit {
  articles: Article[] = [];
  categories: Categories[] = [];
  category: string = ''

  constructor(private articleService: ArticleService, private categoriService: CategoryService, private route: ActivatedRoute) {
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
      this.articles = response;
    });
  }

  getCategories() {
    this.categoriService.getCategories().subscribe((response) => {
      this.categories = response.categories;
    })
  }
}
