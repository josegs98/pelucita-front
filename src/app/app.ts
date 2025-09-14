import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {Calendar} from './calendar-component/calendar';


@Component({
  selector: 'app-root',
  imports: [CommonModule, Calendar],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {

}
