import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Appointment} from '../../dto/appointment';

@Injectable({
  providedIn: 'root'
})
@Injectable({providedIn: 'root'})
export class AppointmentsService {
  private http = inject(HttpClient);
  findByIdUrl = 'http://localhost:8080/appointment/searchById';
  createUrl = 'http://localhost:8080/appointment/create';
  deleteUrl = 'http://localhost:8080/appointment/delete';
  updateUrl = 'http://localhost:8080/appointment/update';

  create(appointment:Appointment):Observable<Appointment>{
    return this.http.post<Appointment>(this.createUrl, appointment);
  }

  delete(id:number):Observable<any>{
    return this.http.delete<any>(`${this.deleteUrl}/${id}`);
  }

  update(appointment:Appointment):Observable<Appointment>{
    return this.http.put<any>(this.updateUrl, appointment);
  }

  findById(id:number):Observable<Appointment>{
    return this.http.get<Appointment>(`${this.findByIdUrl}/${id}`);
  }
}
