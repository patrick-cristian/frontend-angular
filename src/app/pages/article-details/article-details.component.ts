import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BlogService } from '../../services/blog.service';
import { Article } from '../home/article.model';

@Component({
  selector: 'app-article-details',
  standalone: true,
  imports: [],
  templateUrl: './article-details.component.html',
  styleUrl: './article-details.component.css'
})
export class ArticleDetailsComponent {

  articleId = null
  article: Article = null
  constructor(private service: BlogService, private route: ActivatedRoute) {
    route.queryParamMap.subscribe(params => {
      this.articleId = params.get('id');
      this.fetchArticleById(this.articleId);
    })
  }

  fetchArticleById(id: number) {
    this.service.getArticleById(id).subscribe(data => {
        this.article = data
        console.log("ARTICLE DATA",this.article)
    })
  }

}
