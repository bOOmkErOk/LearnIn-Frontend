import { Component, inject, OnInit, signal } from '@angular/core';
import { Store } from '@ngxs/store';
import { AuthState } from '../../../store/auth/auth.state';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UpdateProfile } from '../../../store/auth/auth.actions';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-edit-profile',
  styleUrl: './edit-profile.scss',
  templateUrl: './edit-profile.html',
})
export class EditProfile implements OnInit {
  private store = inject(Store);


  currentUser = this.store.selectSignal(AuthState.currentUser)
  isSaving = signal(false);
  successMessage = signal('');


  profileForm = new FormGroup({
    firstName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    lastName: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  })

  ngOnInit(): void {
    this.profileForm.patchValue({
      firstName: this.currentUser().firstName ?? ''
    });
  }
  
  onSubmit() {

    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched()
      return
    }

    this.isSaving.set(true);
    this.successMessage.set('');

    this.store.dispatch(new UpdateProfile(this.profileForm.getRawValue())).subscribe({
      next: () => {
        this.isSaving.set(false);
        this.successMessage.set('Profile updated successfully!');

      },
      error: () => {
        this.isSaving.set(false);
      }
    })
  }
}
