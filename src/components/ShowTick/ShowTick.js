import PropTypes from 'prop-types';
import classNames from 'classnames/bind';
import styles from './ShowTick.module.scss';
import SvgIcon from '~/components/SvgIcons';
import { iconTick } from '~/components/SvgIcons/IconsRepo';

const cx = classNames.bind(styles);
function ShowTick({ tick = false, size }) {
    return (
        tick && <SvgIcon className={cx('tick')} icon={iconTick} size={size} />
    );
}
ShowTick.propTypes = {
    tick: PropTypes.bool,
};
export default ShowTick;
