import { createFeatureSelector, createSelector } from "@ngrx/store";
import { UserState } from "./users.reducer";

const userFeatureSelector=createFeatureSelector<UserState>("user")
export const userSelector=createSelector(userFeatureSelector,(state)=>state.users)