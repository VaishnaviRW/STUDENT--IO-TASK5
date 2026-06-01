import { Component, Input, OnInit } from '@angular/core';
import { Istudent } from 'src/app/model/student';
import { StudentService } from 'src/app/service/student.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
 editObj:any = null
  @Input() getEdit!:Array<Istudent> 

StdArr:Array<Istudent>= [
      {

            fname: "Ketaki",
            lname: "Devila",
            email: "Ketaki@gmail.com",
            contact: "98750264",
            stdId: '121'
        },
        {
            fname: "Tinu",
            lname: "Doe",
            email: "Tinu@gmail.com",
            contact: "8753456780",
            stdId: '122',
        },
        {

            fname: "May",
            lname: "Doe",
            email: "May@gmail.com",
            contact: "8688276655",
            stdId: '123'
        },
        {

            fname: "Priyaa",
            lname: "sharma",
            email: "Priya@gmail.com",
            contact: "9612345678",
            stdId: '124',
        }
    ];
  constructor(
    private _snackbar:StudentService
  ) { }
  ngOnInit(): void {
  }

  getAddStd(todo:Istudent){
    this.StdArr.push(todo)
    this._snackbar.openSnackBar(`The Student ${todo.fname} is Added Successfully!!!`)
  }

  getRemoveStd(removestd:string){
    let get_index=this.StdArr.findIndex(t=>t.stdId===removestd)
    let removestds=this.StdArr.splice(get_index,1)
    this._snackbar.openSnackBar(`The student ${removestds[0].fname} is removed successfully!!!`)
  }

  getEditStd(Editstd:Istudent){
     this.editObj=Editstd
    // console.log(Editstd);
     }
  getUpdateStd(Upadtestd:Istudent){
    let get_index=this.StdArr.findIndex(t=>t.stdId===Upadtestd.stdId)
    this.StdArr[get_index]=Upadtestd
  }
}