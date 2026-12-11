import { makeObservable, observable, action } from 'mobx';
export class PrivateLoader {
    status;
    progress;
    uploadProgress;
    errors;
    _request;
    constructor(request) {
        makeObservable(this, {
            status: observable,
            progress: observable,
            uploadProgress: observable,
            errors: observable,
        });
        this.status = 'waiting';
        this.progress = 0;
        this.uploadProgress = 0;
        this.errors = [];
        this._request = request;
        this._request.onProgress(action((progress, direction) => {
            if (direction === 'down') {
                this.progress = progress;
            }
            else {
                this.uploadProgress = progress;
            }
        }));
        this._request.onStatusChange(action((status) => {
            this.status = status;
            this.errors.splice(0);
            if (status === 'error') {
                for (const err of this._request.errors) {
                    this.errors.push(err);
                }
            }
        }));
    }
    normalize() {
        return {
            status: this.status,
            progress: this.progress,
            uploadProgress: this.uploadProgress,
            errors: this.errors,
            request: this._request.normalize(),
        };
    }
    denormalize(data) {
        try {
            this.status = data.status;
            this.progress = data.progress;
            this.uploadProgress = data.uploadProgress;
            this.errors = data.errors;
            this._request.denormalize(data.request);
        }
        catch (e) {
            console.error('Impossible to deserialize : bad data');
        }
    }
}
//# sourceMappingURL=private-loader.js.map