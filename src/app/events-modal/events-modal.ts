import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatDialogModule} from '@angular/material/dialog';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';

@Component({
  selector: 'app-events-modal',
  imports: [MatButtonModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './events-modal.html',
  styleUrl: './events-modal.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventsModal {

}
