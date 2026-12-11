import { jsx as _jsx } from "react/jsx-runtime";
import * as React from 'react';
import { observer } from 'mobx-react';
import cn from 'classnames';
import { Manager } from './manager.js';
class LoaderIndicator extends React.Component {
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
        if (this.props.waiting === false) {
            return null;
        }
        return (_jsx("i", { className: cn(this.props.waiting ? this.props.waiting : 'mdi mdi-loading mdi-spin'), "aria-hidden": "true" }));
    }
    renderPending() {
        if (this.props.pending === false) {
            return null;
        }
        return (_jsx("i", { className: cn(this.props.pending ? this.props.pending : 'mdi mdi-loading mdi-spin text-primary'), "aria-hidden": "true" }));
    }
    renderError() {
        if (this.props.error === false) {
            return null;
        }
        return (_jsx("i", { className: cn(this.props.error ? this.props.error : 'mdi mdi-exclamation-thick text-danger'), "aria-hidden": "true" }));
    }
    renderCanceled() {
        if (this.props.canceled === false) {
            return null;
        }
        return (_jsx("i", { className: cn(this.props.canceled ? this.props.canceled : 'mdi mdi-close text-warning'), "aria-hidden": "true" }));
    }
    renderDone() {
        if (this.props.done === false) {
            return null;
        }
        return (_jsx("i", { className: cn(this.props.done ? this.props.done : 'mdi mdi-check text-success'), "aria-hidden": "true" }));
    }
}
export default observer(LoaderIndicator);
//# sourceMappingURL=loader-indicator.js.map