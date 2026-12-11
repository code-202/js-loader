import { Request } from '@code-202/agent';
import { Normalizable, Denormalizable } from '@code-202/serializer';
import * as LoaderRequest from './loader-request.js';
export declare class PrivateLoader implements LoaderRequest.Informations, Normalizable<PrivateLoaderNormalized>, Denormalizable<PrivateLoaderNormalized> {
    status: LoaderRequest.Status;
    progress: number;
    uploadProgress: number;
    errors: string[];
    protected _request: Request.Request;
    constructor(request: Request.Request);
    normalize(): PrivateLoaderNormalized;
    denormalize(data: PrivateLoaderNormalized): void;
}
export interface PrivateLoaderNormalized {
    status: LoaderRequest.Status;
    progress: number;
    uploadProgress: number;
    errors: string[];
    request: Request.RequestNormalized;
}
//# sourceMappingURL=private-loader.d.ts.map