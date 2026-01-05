import { createAction, props } from "@ngrx/store";
import { User } from "../models/user";
import { AddUserModel } from "../models/add.user.model";

export const loadUsers=createAction("[Users] load users");
export const loadUsersSuccess=createAction("[Users] load user success",props<{users:Array<User>}>())
export const loadUsersFail=createAction("[users] load user fail",props<{error:string}>())

export const addUser=createAction("[Users] add users",props<{user:AddUserModel}>());
export const addUsersSuccess=createAction("[Users] add user success",props<{user:User}>())
export const addUsersFail=createAction("[users] add user fail",props<{error:string}>())

export const updateUsers=createAction("[Users] update users",props<{user:AddUserModel,id:number}>());
export const updateUsersSuccess=createAction("[Users] update user success",props<{user:User}>())
export const updateUsersFail=createAction("[users] update user fail",props<{error:string}>())

