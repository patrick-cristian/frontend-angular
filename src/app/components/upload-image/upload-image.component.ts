import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Blog } from '../../module/blog';
import { BlogService } from '../../services/blog.service';
import { response } from 'express';

@Component({
  selector: 'app-upload-image',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './upload-image.component.html',
  styleUrl: './upload-image.component.css'
})

export class UploadImageComponent {
  selectedFile: File | null = null;

  formData: Blog = {
    title: '',
    content: '',
    author: '',
    date: '',
    excerpt: '',
    image: '',
  };

  constructor(private service: BlogService) { }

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

        this.service.saveBlog(this.formData).subscribe((response) => {

          console.log(response);

        });
      }
    }
  }
}