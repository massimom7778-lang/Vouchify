/**
 * Hand delivery: no shipping charge on orders Massimo delivers himself.
 *
 * It is switched on by opening /local, never offered in the public checkout,
 * because a free option anyone could tick would simply be a way to skip the
 * shipping fee. The server reads the cookie itself; the browser cannot claim
 * hand delivery on its own say-so.
 */
export const HAND_DELIVERY_COOKIE = 'vouchify_local';
export const HAND_DELIVERY_SECONDS = 2 * 60 * 60;
export const HAND_DELIVERY_LABEL = 'HAND DELIVERY - do not mail';
