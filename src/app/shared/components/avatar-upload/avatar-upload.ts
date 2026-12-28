import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngxs/store';
import { AvatarState } from '../../../store/avatar/avatar.state';
import { AvatarUploaded, UploadAvatar } from '../../../store/avatar/avatar.actions';
import { UserService } from '../../../core/services/user.service';

@Component({
  imports: [],
  selector: 'app-avatar-upload',
  styleUrl: './avatar-upload.scss',
  templateUrl: './avatar-upload.html',
})
export class AvatarUpload implements OnInit {
  private store = inject(Store);
  private userService = inject(UserService);

  avatarUrl = this.store.selectSignal(AvatarState.uploadedImageUrl);
  isUploading = this.store.selectSignal(AvatarState.loadingStatus);

  ngOnInit(): void {
    if (!this.avatarUrl()) {
      this.userService.getMyProfile().subscribe((profile) => {
        if (profile?.avatarUrl) {
          this.store.dispatch(new AvatarUploaded(profile.avatarUrl));
        }
      });
    }
  }

  public onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    this.store.dispatch(new UploadAvatar(file));
    input.value = '';
  }
}
