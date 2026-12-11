import { jsx as _jsx } from "react/jsx-runtime";
import * as React from 'react';
import cn from 'classnames';
export default class LoadingScreen extends React.Component {
    render() {
        const { progress, className, size, ...otherProps } = this.props;
        return (_jsx("div", { className: cn('loading-screen', 'text-center', className), children: _jsx("div", { className: "loading-screen-indicator", children: (progress === 0 || progress === undefined) ? (this.renderIcon(size)) : (_jsx("div", { className: "progress", style: { height: '1px' }, children: _jsx("div", { className: cn('progress-bar', 'bg-primary'), role: "progressbar", style: { width: progress + '%' } }) })) }) }));
    }
    renderIcon(size) {
        return _jsx("i", { className: "mdi mdi-loading mdi-spin", style: { fontSize: `${this.determineIconSize(size)}em` }, "aria-hidden": "true" });
    }
    determineIconSize(size) {
        switch (size) {
            case 'xl':
                return 5;
            case 'lg':
                return 3;
            case 'md':
                return 2;
            case 'sm':
            default:
                return 1;
        }
    }
}
//# sourceMappingURL=loading-screen.js.map