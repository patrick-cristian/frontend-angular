import { Component, EventEmitter, NgModule, Output } from '@angular/core';
import { FileHandle } from 'fs/promises';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-add-blog',
  standalone: true,
  imports: [NgModule],
  templateUrl: './add-blog.component.html',
  styleUrl: './add-blog.component.css'
})
export class AddBlogComponent {

  selectedFile: File | null = null;
  isUploading: boolean = false;

  constructor(private fileUploadService: any) {
  }

  @Output()
  onFileUploaded = new EventEmitter<any>();

  onFileSelect(event: Event) {
      this.selectedFile = (event.target as HTMLInputElement).files![0];

      if (this.selectedFile) {
          const formData = new FormData();
          formData.append("file", this.selectedFile);
          this.isUploading = true;
          this.fileUploadService.upload(formData).subscribe({
              next: (response: any) => {
                  console.log(response);
                  this.onFileUploaded.emit(response);
                  this.isUploading = false;
              },
              error: (error: any) => {
                  console.log(error);
                  this.isUploading = false;
              }
          });
      }
  }
}
