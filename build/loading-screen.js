import { jsx as _jsx } from "react/jsx-runtime";
import * as React from 'react';
import cn from 'classnames';
import { Icon } from '@mdi/react';
import { mdiLoading } from '@mdi/js';
export default class LoadingScreen extends React.Component {
    render() {
        const { progress, className, size, ...otherProps } = this.props;
        return (_jsx("div", { className: cn('loading-screen', 'text-center', className), children: _jsx("div", { className: "loading-screen-indicator", children: (progress === 0 || progress === undefined) ? (_jsx(Icon, { path: mdiLoading, size: this.determineIconSize(size), spin: true })) : (_jsx("div", { className: "progress", style: { height: '1px' }, children: _jsx("div", { className: cn('progress-bar', 'bg-primary'), role: "progressbar", style: { width: progress + '%' } }) })) }) }));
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