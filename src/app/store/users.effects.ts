import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { UserService } from "../services/user.service";
import { addUser, addUsersSuccess, loadUsers, loadUsersFail, loadUsersSuccess, updateUsers, updateUsersSuccess } from "./users.actions";
import { catchError, map, of, switchMap } from "rxjs";

@Injectable()
export class UserEffect {
  constructor(private action$: Actions, private userService: UserService) {}
  loadusers$ = createEffect(() =>
    this.action$.pipe(
      ofType(loadUsers),
      switchMap(() =>
        this.userService.getUsers().pipe(
          map((res) => loadUsersSuccess({ users: res })),
          catchError((err) => of(loadUsersFail({ error: err.error })))
        )
      )
    )
  );
  addUser$ = createEffect(() =>
    this.action$.pipe(
      ofType(addUser),
      switchMap((action) =>
        this.userService.postUser(action.user).pipe(
          map((res) => addUsersSuccess({ user: res })),
          catchError((err) => of(loadUsersFail({ error: err.error })))
        )
      )
    )
  );
  updateUser$ = createEffect(() =>
    this.action$.pipe(
      ofType(updateUsers),
      switchMap((action) =>
        this.userService.updateUser(action.id,action.user).pipe(
          map((res) => updateUsersSuccess({ user: res })),
          catchError((err) => of(loadUsersFail({ error: err.error })))
        )
      )
    )
  );
}