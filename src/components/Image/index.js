import { useState, forwardRef } from 'react';
import images from '~/assets/images';
import PropTypes from 'prop-types';
import styles from './Image.module.scss';
import classNames from 'classnames';
const Image = forwardRef(
    (
        {
            className,
            src,
            //ES6:  Đổi tên thành customFallback mặc định là images.noImage
            fallback: customFallback = images.noImage,
            alt,
            ...props
        },
        ref,
    ) => {
        const [fallback, setFallback] = useState('');
        const handleError = () => {
            setFallback(customFallback);
        };
        return (
            <img
                // Thay vì dùng cx bằng classnames/bind
                className={classNames(styles.wrapper, className)}
                ref={ref}
                src={fallback || src}
                alt={alt}
                {...props}
                onError={handleError}
            />
        );
    },
);

Image.propTypes = {
    className: PropTypes.string,
    src: PropTypes.string.isRequired,
    fallback: PropTypes.string,
    alt: PropTypes.string,
};

export default Image;
