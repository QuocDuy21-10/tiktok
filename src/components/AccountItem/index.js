import classNames from 'classnames/bind';
import styles from './AccountItem.module.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';

const cx = classNames.bind(styles);
function AccountItem() {
    return (
        <div className={cx('wrapper')}>
            <img
                className={cx('avatar')}
                src="https://p16-sign-sg.tiktokcdn.com/tos-alisg-avt-0068/5c73398bcd5fc165eef11b467b1d979e~c5_300x300.webp?lk3s=a5d48078&nonce=13330&refresh_token=dcc906d67ff360bc102e8f783e61c71c&x-expires=1732280400&x-signature=7h%2FX5IrgGHJHH0vUVQG7jPjlnrI%3D&shp=a5d48078&shcp=c1333099"
                alt="Hoa"
            />
            <div className={cx('info')}>
                <h4 className={cx('name')}>
                    <span>Dinh Quoc Duy</span>
                    <FontAwesomeIcon
                        className={cx('check')}
                        icon={faCheckCircle}
                    />
                </h4>
                <span className={cx('username')}>dinhquocduy</span>
            </div>
        </div>
    );
}

export default AccountItem;
