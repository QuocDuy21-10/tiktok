import PropTypes from 'prop-types';
import { useState, forwardRef } from 'react';
import { assetImages } from '~/assets/images/';

const Image = forwardRef(
    ({ src, alt = '', fallback = assetImages.noImage, ...props }, REF) => {
        const [error, setError] = useState(false);
        const handleImageError = () => {
            setError(fallback);
        };
        return (
            <img
                ref={REF}
                src={error || src}
                alt={alt}
                {...props}
                onError={handleImageError}
            />
        );
    },
);

Image.propTypes = {
    src: PropTypes.string.isRequired,
    fallback: PropTypes.string,
    alt: PropTypes.string,
};

export default Image;
