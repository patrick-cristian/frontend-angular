import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Article } from '../../pages/home/article.model';
import { ActivatedRoute, Route, Router } from '@angular/router';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, CommonModule],
  templateUrl: './article.component.html',
  styleUrl: './article.component.css',
})
export class ArticleComponent implements OnInit {
  @Input()
  article: Article

  constructor(private router: Router) {
  }
  ngOnInit(): void {
    console.log("MY ARTICLE FROM PARENT:", this.article)
  }

  navigateToDetailsPage(id: number) {
    console.log("NAVIGATING TO:", id);
    this.router.navigate(['/details'], {queryParams: {id: id}})
  }
}
