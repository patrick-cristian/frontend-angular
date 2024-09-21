import { Component, Input, TemplateRef, ViewChild, viewChild } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Column } from '../../../module/table';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { DialogModule } from 'primeng/dialog';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-pop-up',
  standalone: true,
  imports: [ButtonModule, InputTextModule,DialogModule, CommonModule],
  templateUrl: './pop-up.component.html',
  styleUrl: './pop-up.component.css'
})
export class PopUpComponent {
  
  headers : Column[]
  
  constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig){
    this.headers = config.data.headers
  }

  save(){
    console.log("HEADER ID", this.headers[1].headerName)
  }
}
