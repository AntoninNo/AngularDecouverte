import { Component, signal } from '@angular/core';
import { Ip } from './service/ip';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  constructor(private ip:Ip){
    this.getIP()
  }
  protected readonly title = signal('projet1');
  ipAddress: string = 'Inconnue IP';
getIP()
{
this.ip.getIPAddress().subscribe((res:any)=>{
this.ipAddress=res.ip;
});
}
  
}
