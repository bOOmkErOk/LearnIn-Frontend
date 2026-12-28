import { inject, Injectable } from "@angular/core";
import { Action, Selector, State, StateContext } from "@ngxs/store";
import { AvatarUploaded, UploadAvatar } from "./avatar.actions";
import { UserService } from "../../core/services/user.service";
import { tap } from "rxjs";

export interface AvatarStateModel {
    url: string | null,
    loading: boolean
}

@State<AvatarStateModel>({
    name: 'avatars',
    defaults: {
        url: null,
        loading: false
    }
})

@Injectable()

export class AvatarState {

    private userService = inject(UserService);

    @Selector()
    static uploadedImageUrl(state: AvatarStateModel): string | null {
        return state.url
    }

    @Selector()
    static loadingStatus(state: AvatarStateModel): boolean {
        return state.loading
    }


    @Action(UploadAvatar)
    uploadAvatar(ctx: StateContext<AvatarStateModel>, action: UploadAvatar) {
        ctx.patchState({ loading: true });

        return this.userService.uploadAvatar(action.file).pipe(
            tap({
                next: (res) => ctx.dispatch(new AvatarUploaded(res.url)),
                error: () => ctx.patchState({ loading: false })
            })
        )
    }

    @Action(AvatarUploaded)
    avatarUploaded(ctx: StateContext<AvatarStateModel>, action: AvatarUploaded) {
        ctx.patchState({url: action.url, loading: false})
    }
}