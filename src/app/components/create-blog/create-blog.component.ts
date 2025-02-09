import { NgForOf } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-blog',
  standalone: true,
  imports: [ReactiveFormsModule, NgForOf],
  templateUrl: './create-blog.component.html',
  styleUrl: './create-blog.component.css'
})
export class CreateBlogComponent {
  form: FormGroup;

  categories = [];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      text: ['', Validators.required],
      excerpt: ['', Validators.required],
      category: ['', Validators.required],
      date: ['', Validators.required],
      image: [null],
    });
  }

  onImagePicked(event: Event): void {
    const file = (event.target as HTMLInputElement).files![0];
    this.form.patchValue({ image: file });
    this.form.get('image')!.updateValueAndValidity();
  }

  submitForm(): void {
    if (this.form.valid) {
      console.log(this.form.value);
      // Logic to handle form submission
    }
  }
}
