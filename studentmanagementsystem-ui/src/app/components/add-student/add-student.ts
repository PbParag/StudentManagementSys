import { Component,OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-add-student',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './add-student.html',

  styleUrls: ['./add-student.scss']
})

export class AddStudentComponent {

  student: any = {};

   id = 0;

   isEdit = false;
   message = '';
   success = false;

  constructor( private api: ApiService,
  private router: Router,
  private route: ActivatedRoute  
  ) { }

   ngOnInit(): void {
    

    this.id = Number(
      this.route.snapshot.paramMap.get('id')

    );

    if (this.id) {

      this.isEdit = true;

      this.getStudent();
    }
  }

  

  getStudent() {
    

    this.api.getStudentById(this.id).subscribe({

      next: (res: any) => {

        console.log(res);

        this.student = res;
      },

      error: (err: any) => {

        console.log(err);
      }
    });
  }


 

  saveStudent() {

    this.message = '';

    if (this.isEdit) {

      this.updateStudent();

    } else {

      this.addStudent();
    }
  }

  

  addStudent() {

    this.api.addStudent(this.student).subscribe({

      next: (res: any) => {

        console.log(res);

        this.success = true;

        this.message =
          'Student Added Successfully';

        alert('Student Added Successfully');

        this.router.navigate(['/students']);
      },

      error: (err: any) => {

        console.log(err);

        this.success = false;

        if (err.error) {

          this.message = err.error;

        } else {

          this.message =
            'Student Insert Failed';

          alert('Student Insert Failed');
        }
      }
    });
  }
  

  updateStudent() {

    this.api.updateStudent(

      this.id,

      this.student

    ).subscribe({

      next: (res: any) => {

        console.log(res);

        this.success = true;

        this.message =
          'Student Updated Successfully';

        alert('Student Updated Successfully');

        this.router.navigate(['/students']);
      },

      error: (err: any) => {

        console.log(err);

        this.success = false;

        this.message =
          'Student Update Failed';

        alert('Student Update Failed');
      }
    });
  }
}