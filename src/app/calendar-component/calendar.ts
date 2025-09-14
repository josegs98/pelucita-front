import {Component, inject} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {CalendarOptions} from '@fullcalendar/core';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import {EventsModal} from '../events-modal/events-modal';
import {FullCalendarModule} from '@fullcalendar/angular';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-calendar',
  imports: [
    FullCalendarModule,
    MatButton
  ],
  templateUrl: './calendar.html',
  styleUrl: './calendar.css'
})
export class Calendar {
  readonly modal = inject(MatDialog);

  events = [
    { title: 'Evento inicial', date: '2025-09-08' }
  ];

  calendarOptions: CalendarOptions = {
    initialView: 'timeGridWeek',
    plugins: [timeGridPlugin, interactionPlugin],
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'timeGridWeek,timeGridDay'
    },
    selectable: true,
    selectMirror: true,
    select: this.handleSelectedDate.bind(this),
    events: this.events,
    editable:true
  };

  handleSelectedDate(selectInfo:any){
    const title = prompt('Nombre del evento:');
    const calendarApi = selectInfo.view.calendar;

    calendarApi.unselect();

    if (title) {
      calendarApi.addEvent({
        title,
        start: selectInfo.startStr,
        end: selectInfo.endStr,
        allDay: selectInfo.allDay
      });
    }
  }

  addEvent(){
    console.log("Event added")
    this.events = [
      ...this.events,
      { title: 'Evento agregado', date: new Date().toISOString().split('T')[0] }
    ]
    this.calendarOptions = { ...this.calendarOptions, events: this.events };
  }

  openEventModal(){
    const dialogRef = this.modal.open(EventsModal);

    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
    });
  }
}
