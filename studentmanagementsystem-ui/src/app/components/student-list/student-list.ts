import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';
import { RouterModule } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.scss',
})

export class StudentListComponent implements OnInit {

  students: any[] = [];

  constructor(
    private api: ApiService,
    private cd: ChangeDetectorRef

  ) { }   

  ngOnInit(): void {

    this.loadStudents();
  }

  loadStudents() {
    
    this.api.getStudents().subscribe({

      next: (res: any) => {
        

        console.log('API RESPONSE');
        console.log(res);
        this.students = res;
        this.cd.detectChanges();
        //this.students = res;
        //this.students = res.$values;
      },

      error: (err: any) => {
        
        console.log('API ERROR');
        console.log(err);
      }
    });
  }

  deleteStudent(id: number) {

    if (confirm('Are you sure to delete student?')) {

      this.api.studentDelete(id).subscribe({

        next: () => {

          alert('Student Deleted Successfully');

          this.loadStudents();
        },

        error: (err: any) => {

          console.log(err);
        }
      });
    }
  }

}