/** Every internal link goes through here, so the site works from / and from /Aurora/. */
export const link = (path = '') => `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${path}`;
