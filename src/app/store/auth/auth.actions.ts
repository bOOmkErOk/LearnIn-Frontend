import { LoginRequest, RegisterRequest, VerifyEmailRequest } from '../../core/models/auth.models';
import { UpdateProfileRequest } from '../../core/models/user.models';

export class Login {
  static readonly type = '[Auth] Login';
  constructor(public payload: LoginRequest) {}
}

export class Logout {
  static readonly type = '[Auth] Logout';
}

export class Register {
  static readonly type = '[Auth] Register';
  constructor(public payload: RegisterRequest)  {}
}

export class UpdateProfile {
  static readonly type = '[Auth] Update Profile';
  constructor(public payload: UpdateProfileRequest) {}
}

export class BecomeTeacher {
  static readonly type = '[Auth] Become Teacher';
}

export class VerifyEmail {
  static readonly type = '[Auth] Verify Email';
  constructor(public payload: VerifyEmailRequest) {}
}