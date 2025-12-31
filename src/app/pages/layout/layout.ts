import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterLink,RouterModule],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {

  loggedUserData:any;

  constructor(){
    const localData=localStorage.getItem("batchuser");
    if(localData !=null)
    {
      this.loggedUserData=JSON.parse(localData);
    }
  }

  onLogOff(){
    localStorage.removeItem("batchuser")
  }
  
}
