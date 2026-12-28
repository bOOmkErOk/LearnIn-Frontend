export class UploadAvatar {
    static readonly type = '[avatar] Upload Avatar'
    constructor(public file: File) { }
}

export class AvatarUploaded {
    static readonly type = '[avatar] Avatar Uploaded'
    constructor(public url: string | null) {}
}