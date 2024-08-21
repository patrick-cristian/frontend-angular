import { Component, OnInit } from '@angular/core';
import { ArticleComponent } from '../article/article.component';
import { ArticleService } from '../../services/article.service';
import { type Article } from './article.model';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  imports: [ArticleComponent],
})
export class HomeComponent implements OnInit {
  articles: Article[] = [];

  constructor(private articleService: ArticleService) {}

  ngOnInit(): void {
    // this.fetchArticle();
  }

  fetchArticle() {
    this.articleService.getArticles().subscribe((response) => {
      this.articles = response;
      console.log(response, ' , ', this.articles);
    });
  }
}
