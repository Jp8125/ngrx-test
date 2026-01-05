import { addUser, updateUsers } from './../../store/users.actions';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable, of } from 'rxjs';
import { AddUserModel } from 'src/app/models/add.user.model';
import { User } from 'src/app/models/user';
import { loadUsers } from 'src/app/store/users.actions';
import { UserState } from 'src/app/store/users.reducer';
import { userSelector } from 'src/app/store/users.selectors';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit{
users$:Observable<Array<User>>=of([])
userObj!:AddUserModel
userId:number=0
userUpdateForm!:FormGroup
constructor(private userState:Store<UserState>,private fb:FormBuilder){}
  ngOnInit(): void {
    this.userState.dispatch(loadUsers())
    this.users$=this.userState.select(userSelector)
    this.userUpdateForm = this.fb.group({
      name: [],
      email: [],
      gender: [],
      status: [],
    });
  }
  onUpdate(user:User){
    this.userId=user.id;
    this.userObj={...user}
    this.userUpdateForm.patchValue(this.userObj)
  }
  UpdateUserDetails(){
    this.userState.dispatch(updateUsers({user:this.userUpdateForm.value,id:this.userId}))
  }
}
