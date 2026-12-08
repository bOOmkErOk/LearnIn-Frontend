import { inject, Injectable } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';
import { UserRole } from '../../core/models/auth.models';
import { AuthService } from '../../core/services/auth.service';
import { Logout, Login, Register, BecomeTeacher, UpdateProfile, VerifyEmail } from './auth.actions';
import { switchMap, tap } from 'rxjs';
import { UserService } from '../../core/services/user.service';

export interface AuthStateModel {
  token: string | null;
  userId: number | null;
  firstName: string | null;
  role: UserRole | null;
}

@State<AuthStateModel>({
  name: 'auth',
  defaults: {
    token: null,
    userId: null,
    firstName: null,
    role: null
  }
})

@Injectable()
export class AuthState {

  private authService = inject(AuthService);

  private userService = inject(UserService);

  @Selector()
  static token(state: AuthStateModel): string | null {
    return state.token;
  }

  @Selector()
  static isAuthenticated(state: AuthStateModel): boolean {
    return !!state.token;
  }

  @Selector()
  static isTeacher(state: AuthStateModel): boolean {
    return state.role === 'Teacher';
  }

  @Selector()
  static currentUser(state: AuthStateModel) {
    return {
      id: state.userId,
      firstName: state.firstName,
      role: state.role
    };
  }


   @Action(Register)
  register(ctx: StateContext<AuthStateModel>, action: Register) {
    return this.authService.register(action.payload);
  }

  @Action(VerifyEmail)
  verifyEmail(ctx: StateContext<AuthStateModel>, action: VerifyEmail) {
    return this.authService.verifyEmail(action.payload);
  }

  @Action(Login)
  login(ctx: StateContext<AuthStateModel>, action: Login) {
    return this.authService.login(action.payload).pipe(
      tap((response) => {
        ctx.patchState({
          token: response.token,
          userId: response.userId,
          firstName: response.firstName,
          role: response.role
        });
      })
    );
  }

  @Action(BecomeTeacher)
  becomeTeacher(ctx: StateContext<AuthStateModel>) {
    return this.authService.becomeTeacher().pipe(
      tap((response) => {
        ctx.patchState({
          token: response.token,
          userId: response.userId,
          firstName: response.firstName,
          role: response.role
        });
      })
    );
  }

  @Action(UpdateProfile) 
  updateProfile(ctx: StateContext<AuthStateModel>, action: UpdateProfile) {
    return this.userService.updateProfile(action.payload).pipe(
      tap(() => {
        ctx.patchState({
          firstName: action.payload.firstName
        })
      })
    )
  }

  @Action(Logout)
  logout(ctx: StateContext<AuthStateModel>) {
    ctx.setState({
      token: null,
      userId: null,
      firstName: null,
      role: null
    });
  }
}
