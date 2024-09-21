import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Column } from '../../../module/table';
import { CommonModule } from '@angular/common';
import { Categories } from '../../../module/categories';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableGenericComponent {
  @Input() headers : Column [];
  @Input() rows : any[];
  @Output() onEdit = new EventEmitter<any>();
  @Output() onDelete = new EventEmitter<any>();

  constructor() {}

  edit(row: any) {
    this.onEdit.emit(row);
  }

  delete(row: any) {
    this.onDelete.emit(row);
  }


}
