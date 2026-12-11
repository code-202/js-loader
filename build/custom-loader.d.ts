import { Request, Response } from '@code-202/agent';
import { PrivateLoader } from './private-loader.js';
import * as LoaderRequest from './loader-request.js';
export declare class CustomLoader extends PrivateLoader implements LoaderRequest.Request {
    constructor(request: Request.Request, autoLoad?: boolean);
    get request(): Request.Request;
    get responseData(): any | null;
    load(): Promise<Response.Response>;
}
//# sourceMappingURL=custom-loader.d.ts.map