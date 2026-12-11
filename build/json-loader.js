import { ApiRequest } from '@code-202/agent';
import { CustomLoader } from './custom-loader.js';
export class JsonLoader extends CustomLoader {
    constructor(url, autoLoad = true) {
        super(new ApiRequest(url), autoLoad);
    }
}
//# sourceMappingURL=json-loader.js.map