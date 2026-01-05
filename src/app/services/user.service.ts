import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { AddUserModel } from '../models/add.user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  url:string="https://gorest.co.in/public/v2"
  constructor(private http:HttpClient) { }
  getUsers(){
    return this.http.get<Array<User>>(this.url+`/users`)
  }
  postUser(user:AddUserModel){
    return this.http.post<User>(this.url+"/users",user)
  }
  updateUser(id:number,user:AddUserModel){
    return this.http.put<User>(this.url+`/users/${id}`,user)
  }
  deleteUser(id:number){
    return this.http.delete(this.url+"/users/"+id)
  }
}