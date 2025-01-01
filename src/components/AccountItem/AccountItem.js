import PropTypes from 'prop-types';
import classNames from 'classnames/bind';
import styles from './AccountItem.module.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import Image from '~/components/Image';
const cx = classNames.bind(styles);
function AccountItem({ data = {} }) {
    if (!data) return null; // Không render gì nếu data không tồn tại
    const { avatar = '', full_name = '', tick = false, nickname = '' } = data;
    return (
        <Link to={`/@${nickname}`} className={cx('wrapper')}>
            <Image className={cx('avatar')} src={avatar} alt={full_name} />
            <div className={cx('info')}>
                <h4 className={cx('name')}>
                    <span>{full_name}</span>
                    {tick && (
                        <FontAwesomeIcon
                            className={cx('check')}
                            icon={faCheckCircle}
                        />
                    )}
                </h4>
                <span className={cx('username')}>{nickname}</span>
            </div>
        </Link>
    );
}
AccountItem.propTypes = {
    data: PropTypes.node.isRequired,
};
export default AccountItem;
