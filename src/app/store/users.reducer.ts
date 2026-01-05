import { createReducer, on } from "@ngrx/store";
import { User } from "../models/user";
import { addUsersFail, addUsersSuccess, loadUsersFail, loadUsersSuccess, updateUsersFail, updateUsersSuccess } from "./users.actions";

export interface UserState{
    users:Array<User>
    error:string    
}
const initState:UserState={
    users:[],
    error:""
}
export const userReducer=createReducer(initState,
    on(loadUsersSuccess,((state,{users})=>({...state,users}))),
    on(loadUsersFail,((state,{error})=>({...state,error}))),
    on(addUsersSuccess,((state,{user})=>({...state,users:[...state.users,user]}))),
    on(addUsersFail,(state,{error})=>({...state,error})),
    on(updateUsersSuccess,((state,{user})=>({...state,users:state.users.map(u=>u.id==user.id?user:u)}))),
    on(updateUsersFail,(state,{error})=>({...state,error})),
)