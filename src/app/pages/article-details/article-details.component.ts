import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BlogService } from '../../services/blog.service';
import { Article } from '../home/article.model';
import { ArticleComponent } from '../../components/article/article.component';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-article-details',
  standalone: true,
  imports: [ArticleComponent,NgFor],
  templateUrl: './article-details.component.html',
  styleUrl: './article-details.component.css'
})
export class ArticleDetailsComponent implements OnInit{

  articleId = null
  article: Article = null
  relatedArticles: Article[] = []
  aritcleImage: any;
  constructor(private service: BlogService, private route: ActivatedRoute) {
    route.queryParamMap.subscribe(params => {
      this.articleId = params.get('id');
      this.fetchArticleById(this.articleId);
    })
  }
  ngOnInit(): void {
    //this.fetchRelatedArticles();
  }

  fetchArticleById(id: number) {
    this.service.getArticleById(id).subscribe(data => {
      console.log('DATA',data)
        this.article = data
        this.aritcleImage = data.image
        console.log("ARTICLS:", this.article)
        this.fetchRelatedArticles();
    })
  }

  fetchRelatedArticles() {
    console.log("CATEGORY:",this.article.categories)
    this.service.getArticles("Test2").subscribe(data => {
      console.log("Related articles", data);
      this.relatedArticles = data;
    })
  }

}
