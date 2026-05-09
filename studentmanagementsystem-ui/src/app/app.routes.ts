import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { StudentListComponent } from './components/student-list/student-list';
import { AddStudentComponent } from './components/add-student/add-student';
//import { StudentFormComponent } from './student-form/student-form';

export const routes: Routes = [
  //{ path: '', component: LoginComponent },

   {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent
  },
  

  { path: 'students', component: StudentListComponent },
  { path: 'add-student',component: AddStudentComponent },
  { path: 'edit-student/:id',component: AddStudentComponent }
  
  //{ path: 'add-student', component: StudentFormComponent },
  //{ path: 'edit-student/:id', component: StudentFormComponent }
];