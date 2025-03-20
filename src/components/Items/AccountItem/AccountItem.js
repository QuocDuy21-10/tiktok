import PropTypes from 'prop-types';
import { Fragment, memo } from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames/bind';

import styles from './AccountItem.module.scss';
import Image from '~/components/Img';
import AccountPreview from './AccountPreview';
import ShowTick from '~/components/ShowTick';

const cx = classNames.bind(styles);
function AccountItem({ accountInfo, hoverActive = false, customTippy }) {
    const {
        avatar: avatarUrl,
        nickname: username,
        first_name: firstName,
        last_name: lastName,
        tick,
        followers_count: followersCount,
        likes_count: likeCount,
    } = accountInfo;
    const fullName = `${firstName} ${lastName}`;
    // default component wrap
    let CompWrapper = Fragment;
    const comProps = {};
    // change default wrap if hoverActive is true
    if (hoverActive) {
        CompWrapper = AccountPreview;
        const accountPopperProps = {
            classNames: cx('preview-container'),
            avatarUrl,
            username,
            fullName,
            followersCount,
            likeCount,
            tick,
            customTippy,
        };
        Object.assign(comProps, accountPopperProps);
    }

    return (
        <CompWrapper {...comProps}>
            <Link to={`/@${username}`} className={cx('wrapper')}>
                <Image
                    className={cx('avatar')}
                    src={avatarUrl}
                    alt={fullName}
                />
                <div className={cx('body')}>
                    <h4 className={cx('username')}>
                        {username}
                        {<ShowTick tick={tick} />}
                    </h4>
                    <p className={cx('name')}>{fullName}</p>
                </div>
            </Link>
        </CompWrapper>
    );
}
AccountItem.propTypes = {
    accountInfo: PropTypes.shape({
        avatar: PropTypes.string,
        nickname: PropTypes.string,
        first_name: PropTypes.string,
        last_name: PropTypes.string,
        tick: PropTypes.bool,
        followers_count: PropTypes.number,
        likes_count: PropTypes.number,
    }),
    hoverActive: PropTypes.bool,
    customTippy: PropTypes.object,
};
export default memo(AccountItem);
