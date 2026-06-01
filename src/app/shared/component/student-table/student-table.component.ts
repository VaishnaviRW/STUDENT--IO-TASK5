import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Istudent } from 'src/app/model/student';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {
@Input() getstd!:Array<Istudent>
@Output() emitRemovestd:EventEmitter<string>=new EventEmitter<string>()
@Output() emitEditStd:EventEmitter<Istudent>=new EventEmitter<Istudent>()

  constructor(
    private _matDialog:MatDialog
  ) { }
  ngOnInit(): void {
  }
  trackby(index:number,item:Istudent){
    return item.stdId
  }
  OnRemoveStd(removestd:string){
    let matconfig=new MatDialogConfig()
      matconfig.width='400px',
      matconfig.disableClose=true,
      matconfig.data=`Are you sure do you want to remove this student!!!`
      let newconfig=this._matDialog.open(GetConfirmComponent,matconfig)
      newconfig.afterClosed()
      .subscribe(isconfirm=>{
        if(isconfirm){
          this.emitRemovestd.emit(removestd)
        }
      })
  }

  OnEditStd(edittodo:Istudent){
    this.emitEditStd.emit(edittodo)
  }
}
