import PropTypes from 'prop-types';
import { useState, forwardRef } from 'react';
import classNames from 'classnames/bind';

import styles from './Img.module.scss';
import { assetImages } from '~/assets/images/';

const cx = classNames.bind(styles);

const Img = forwardRef(function (
    { className, src, alt = '', fallback = assetImages.noImage, ...props },
    REF,
) {
    const [error, setError] = useState(false);
    const handleImageError = () => {
        setError(fallback);
    };
    return (
        <img
            className={cx('img', { [className]: className })}
            ref={REF}
            src={error || src}
            alt={alt}
            {...props}
            onError={handleImageError}
        />
    );
});

Image.propTypes = {
    src: PropTypes.string.isRequired,
    fallback: PropTypes.string,
    alt: PropTypes.string,
};

export default Image;
