import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})

export class ApiService { 

  apiUrl = 'https://localhost:7121/api/';

   constructor(private http: HttpClient) { }

   headers() {
      return {
        headers: new HttpHeaders({
          Authorization: 'Bearer ' + localStorage.getItem('token')
        })
      };
    }     

     login(data: any) {
     return this.http.post(this.apiUrl +'Authentication/login' +'?username=' + data.username + '&password=' + data.password,
      {}
    );    
  }

  getStudents() {    
    console.log(
      this.apiUrl + 'StudentSystem'
    );
    return this.http.get(this.apiUrl +'StudentSystem',this.headers());    
  }  

  addStudent(data: any) {    
    return this.http.post(this.apiUrl + 'StudentSystem',data,this.headers());
  }  

  getStudentById(id: number) {
  return this.http.get(this.apiUrl +'StudentSystem/' + id,this.headers());
  }

  studentDelete(id: number) {    
    return this.http.delete(this.apiUrl + 'StudentSystem/' + id,this.headers());    
  }
  updateStudent(id: number, data: any) {

  return this.http.put(this.apiUrl +'StudentSystem/' + id,data,this.headers());
  }
     
  }

    

    


 




