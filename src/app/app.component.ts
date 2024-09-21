import {
  Component,
  ElementRef,
  ViewChild,
  afterNextRender,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';

class SomeChartLibrary {
  constructor(private _element: HTMLElement) {}
}
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  @ViewChild('chart') private _chartRef!: ElementRef;
  chart!: SomeChartLibrary | null;

  constructor() {
    afterNextRender(() => {
      this.chart = new SomeChartLibrary(this._chartRef.nativeElement);
      console.log('One-time initialization');
    });
  }

  title = 'frontend-angular';
}
