import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
import * as React from 'react';
import { observer } from 'mobx-react';
import LoadingScreen from './loading-screen.js';
import cn from 'classnames';
import { Manager } from './manager.js';
class Loader extends React.Component {
    constructor(props) {
        super(props);
    }
    render() {
        if (this.props.contentStrategy === 'show' || (!this.props.contentStrategy && Manager.contentStrategy === 'show')) {
            return this.renderDone();
        }
        switch (this.props.loadingInformation.status) {
            case 'waiting':
                return this.renderWaiting();
            case 'pending':
                return this.renderPending();
            case 'error':
                return this.renderError();
            case 'canceled':
                return this.renderCanceled();
            case 'done':
                return this.renderDone();
        }
        return this.renderWaiting();
    }
    renderWaiting() {
        return (_jsx(_Fragment, {}));
    }
    renderPending() {
        if (this.props.loadingScreen) {
            return React.createElement(this.props.loadingScreen);
        }
        return (_jsx(LoadingScreen, { progress: this.props.loadingInformation.progress, size: this.props.loaderSize, className: this.props.loadingClassname }));
    }
    renderError() {
        let messages = this.props.loadingInformation.errors;
        if (this.props.translateError) {
            messages = messages.map((message, index) => {
                return _jsx(_Fragment, { children: this.props.translateError ? this.props.translateError(message) : message });
            });
        }
        return (_jsx("div", { className: cn('alert', 'alert-danger'), children: messages }));
    }
    renderCanceled() {
        return (_jsx(_Fragment, {}));
    }
    renderDone() {
        return (_jsx(_Fragment, { children: this.props.children }));
    }
}
export default observer(Loader);
//# sourceMappingURL=loader.js.map