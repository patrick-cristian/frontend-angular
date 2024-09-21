import {Component, OnInit} from '@angular/core';
import {FormBuilder, ReactiveFormsModule} from "@angular/forms";
import {CategoryService} from "../../services/category.service";
import {Categories, CategoryPayload} from "../../module/categories";
import {response} from "express";
import {TableModule} from "primeng/table";
import {Column} from "../../module/table";
import {NgFor} from "@angular/common";
import { TableGenericComponent } from '../common/table/table.component';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { PopUpComponent } from '../common/pop-up/pop-up.component';

@Component({
  selector: 'app-add-category',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TableModule,
    TableGenericComponent,
    NgFor,
  ],
  providers: [DialogService],
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.css'
})
export class AddCategoryComponent implements OnInit{

  columns : Column[]=[]
  categories : Categories[] = []
  categoryForm = this.formBuilder.group({
    name: ""
  })
  ref: DynamicDialogRef | undefined
  constructor(private dialogService: DialogService, private formBuilder: FormBuilder, private service: CategoryService) {
  }

  getAllCategories() {
    this.service.getCategories().subscribe(response => {
      this.columns = response.headers;
      this.categories = response.categories;
    })
  }

  onSubmit() {
    let category: CategoryPayload = {
       name : this.categoryForm.value.name
     }
     this.service.saveCategories(category).subscribe(response => {
       this.categories = response
     })
  }

  editCategories(event: Categories) {
    this.ref = this.dialogService.open(PopUpComponent, {
      data : {
        headers: this.columns
      }
    })
  }

  deleteCategories(event: Categories) {
    this.service.deleteCategories(event.id).subscribe(response => {
      this.categories = this.categories.filter(category => category.id !== response.id)
    })
  }

  ngOnInit(): void {
    this.getAllCategories();
  }

}

