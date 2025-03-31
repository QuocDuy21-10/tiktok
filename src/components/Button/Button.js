import styles from './Button.module.scss';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import classNames from 'classnames/bind';
const cx = classNames.bind(styles);
// to : link nội bộ
// href: link ngoại bộ
function Button({
    children,
    primary = false,
    color = false,
    outline = false,
    rounded = false,
    xsmall = false,
    xs = false,
    small = false,
    xmedium = false,
    medium = false,
    large = false,
    disable = false,
    to,
    href,
    leftIcon,
    rightIcon,
    className,
    iconClassName,
    textClassName,
    ...props
}) {
    let Component = 'button';
    const btnProps = {
        href,
        to,
        ...props,
    };

    // Remove event listeners when button is disabled
    if (disable) {
        Object.keys(props).forEach((key) => {
            if (key.startsWith('on') && typeof props[key] === 'function') {
                delete props[key];
            }
        });
    }

    if (href) {
        Component = 'a';
    } else if (to) {
        Component = Link;
    }

    const classNames = cx('btn', {
        // btn type
        primary,
        color,
        outline,
        rounded,
        // btn size
        xsmall,
        xs,
        small,
        xmedium,
        medium,
        large,
        // disable style
        disable,
        [className]: className,
    });
    const iconClassNames = cx('icon', {
        [iconClassName]: iconClassName,
    });
    const textClassNames = cx('text', {
        [textClassName]: textClassName,
    });
    return (
        <Component className={classNames} {...btnProps}>
            {leftIcon && <span className={cx('iconClassNames')}>{leftIcon}</span>}
            <span className={textClassNames}>{children}</span>
            {/* Hiển thị nội dung */}
            {rightIcon && <span className={cx('iconClassNames')}>{rightIcon}</span>}
        </Component>
    );
}
Button.propTypes = {
    children: PropTypes.node.isRequired,
    primary: PropTypes.bool,
    color: PropTypes.bool,
    outline: PropTypes.bool,
    rounded: PropTypes.bool,
    xsmall: PropTypes.bool,
    xs: PropTypes.bool,
    small: PropTypes.bool,
    xmedium: PropTypes.bool,
    medium: PropTypes.bool,
    large: PropTypes.bool,
    href: PropTypes.string,
    to: PropTypes.string,
    leftIcon: PropTypes.node,
    rightIcon: PropTypes.node,
    disable: PropTypes.bool,
    className: PropTypes.string,
    iconClassName: PropTypes.string,
    textClassName: PropTypes.string,
};
export default Button;
