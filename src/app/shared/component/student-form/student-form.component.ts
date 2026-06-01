import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istudent } from 'src/app/model/student';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit, OnChanges {
@Input() getEdit!:Istudent
 isInEditMode:boolean=false
@ViewChild('studentForm') studentForm!:NgForm
@Output() emitAddTodo:EventEmitter<Istudent>=new EventEmitter<Istudent>()
@Output() emitUpadtestd:EventEmitter<Istudent>=new EventEmitter<Istudent>()
  constructor() { }
 ngOnChanges(changes: SimpleChanges): void {
   if(changes['getEdit'] && this.getEdit){
      this.isInEditMode=true
      this.studentForm.form.patchValue(this.getEdit)
   }
}
  ngOnInit(): void {
  }
  OnSubmit(){
     if(this.studentForm.valid){
      let new_std:Istudent={
        ...this.studentForm.value,
        stdId:Date.now().toString()
      }
      this.emitAddTodo.emit(new_std)
      this.studentForm.reset()
     }
  }
  OnUpdateStd(){
    if(this.studentForm.valid){
      let Std_upd={
        ...this.studentForm.value,
        stdId:this.getEdit.stdId
      }
      this.emitUpadtestd.emit(Std_upd)
      this.studentForm.reset()
      this.isInEditMode=false
    }
  }
}
