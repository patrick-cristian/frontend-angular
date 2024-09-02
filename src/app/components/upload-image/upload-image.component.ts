import {Component, OnInit} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Blog } from '../../module/blog';
import { BlogService } from '../../services/blog.service';
import { DropdownModule } from 'primeng/dropdown';
import {response} from "express";
import {CommonModule} from "@angular/common";
import {CategoryService} from "../../services/category.service";
import {Categories} from "../../module/categories";
import {Router} from "@angular/router";
import {routes} from "../../app.routes";

@Component({
  selector: 'app-upload-image',
  standalone: true,
  imports: [FormsModule, DropdownModule, CommonModule],
  templateUrl: './upload-image.component.html',
  styleUrl: './upload-image.component.css'
})

export class UploadImageComponent implements OnInit{
  selectedFile: File | null = null;
  categories: Categories[] | undefined;


  selectedCategories: Categories | undefined;

  formData: Blog = {
    title: '',
    content: '',
    author: '',
    date: '',
    excerpt: '',
    image: '',
  };

  constructor(private service: BlogService, private categoriesService : CategoryService, private router: Router) { }

  onFileSelected(event: any) {
    console.log(event);
    if (event.target)
      this.selectedFile = event.target.files[0];
  }

  upload() {
    if (this.selectedFile) {
      const reader = new FileReader();
      reader.readAsDataURL(this.selectedFile);
      reader.onload = () => {
        this.formData.image = (reader.result as string).split(',')[1];

        console.log((reader.result as string).split(',')[1].length);
        console.log(reader.result);

        console.log("MY SELECTED CATEGORY",this.selectedCategories);
        this.service.saveBlog(this.formData).subscribe((response) => {

          console.log(response);

        });
      }
    }
  }

  ngOnInit(): void {
    this.categoriesService.getCategories().subscribe( response => {
      this.categories = response.categories
    })
  }

  navigateToAddCategory() {
    console.log("clicked on navigate")
    this.router.navigate(["add-category"])
  }
}
