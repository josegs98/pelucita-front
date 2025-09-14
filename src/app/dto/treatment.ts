import {Employee} from './employee';

export interface Treatment{
  id:number;
  name:string;
  length:number;
  price:number;
  employees:Employee[];
}
