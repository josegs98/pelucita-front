import {Customer} from './customer';
import {Treatment} from './treatment';
import {Employee} from './employee';

export interface Appointment {
  id:number;
  customer:Customer;
  treatment:Treatment;
  employee:Employee;
  date:Date;
  startHour:Date;
  endHour:Date;
  status:string;
}
