import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html'
})
export class LoginComponent { 

  model:any = {};
  message = '';
  success = false;

  constructor(
    private api:ApiService,
    private router:Router){}

  login() {    
    this.message = '';
    this.api.login(this.model).subscribe({ next:(res:any)=>{        
      console.log(res);
        localStorage.setItem('token', res.token);        

        this.success = true;
        this.message = 'Login Successfully';

         alert('Login Successfully');

         this.router.navigate(['/students']);

        //setTimeout(() => {

        //this.router.navigate(['/students']);}, 1000);
      },
      
      error:()=>{
        this.success = false;
        this.message = 'Invalid Username or Password';
        alert('Invalid Username or Password');
      }
    });

  }
}








