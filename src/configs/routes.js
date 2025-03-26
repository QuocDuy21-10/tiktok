const routes = {
    home: '/',
    following: '/following',
    profile: '/@:username',
    upload: '/upload',
    search: '/search',
    live: '/live',
    notFound: '*',
    video: '/video/:id',
    hashtag: '/hashtag/:tag',
};

export default routes;
