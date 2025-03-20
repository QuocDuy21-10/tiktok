import PropTypes from 'prop-types';
import classNames from 'classnames/bind';
import styles from './ShowTick.module.scss';
import SvgIcon from '~/components/SvgIcons';
import { iconTick } from '~/components/SvgIcons/IconsRepo';

const cx = classNames.bind(styles);
function ShowTick({ tick }) {
    return tick && <SvgIcon icon={iconTick} className={cx('icon')} />;
}
ShowTick.propTypes = {
    tick: PropTypes.bool.isRequired,
};
export default ShowTick;
