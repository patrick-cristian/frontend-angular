import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CreateBlogComponent } from '../create-blog/create-blog.component';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgForOf } from '@angular/common';
import { CategoryService } from '../../services/category.service';
import { Categories } from '../../module/categories';
import { BlogService } from '../../services/blog.service';
import { Blog } from '../../module/blog';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CreateBlogComponent, ReactiveFormsModule, NgForOf],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css'
})
export class ModalComponent implements OnInit{
  form: FormGroup;
  selectedFile: any;

  categories: Categories[] = [];

  @Output() close = new EventEmitter<void>();

  constructor(private fb: FormBuilder, private categoriService: CategoryService, private blogService: BlogService) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      text: ['', Validators.required],
      excerpt: ['', Validators.required],
      category: ['', Validators.required],
      image: [null],
    });
  }
  ngOnInit(): void {
    this.getCategories();
  }

  onImagePicked(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input?.files?.[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.selectedFile = input.files[0];
      }
      reader.readAsDataURL(file);
    }
  }

  submitForm(): void {
    if (this.form.valid) {
      const formData = new FormData();
      formData.append('blog', new Blob([JSON.stringify(
        {
          title:this.form.value.title,
          content:this.form.value.text,
          author:'sdfdsf',
          excerpt:this.form.value.excerpt,
          categories: [this.form.value.category]
        }
      )])); 
      
      formData.append('image', this.selectedFile);

      this.blogService.saveBlog(formData).subscribe(data=>{
        this.closeModal();
      })
    }
  }

  closeModal(): void {
	this.close.emit();
  }

  getCategories() {
    this.categoriService.getCategories().subscribe((response) => {
      this.categories = response.categories;
    })
  }
}
