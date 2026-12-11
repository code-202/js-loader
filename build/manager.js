export class LoaderManager {
    _contentStrategy = 'wait';
    get contentStrategy() {
        return this._contentStrategy;
    }
    set contentStrategy(v) {
        this._contentStrategy = v;
    }
}
export const Manager = new LoaderManager();
//# sourceMappingURL=manager.js.map