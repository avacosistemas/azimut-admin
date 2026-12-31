export const PREFIX_DOMAIN_API = 'http://localhost:8080/azimut-api/';
export const PREFIX_DOMAIN_WEB = 'https://www.example.com/';
export const PREFIX_STATS_API = PREFIX_DOMAIN_API + 'estadisticas/';

export const environment = {
    version: '1.0.59',
    production: true,
    security: true,
    dummyServices: false,
    hmr: false,
    appId: 'azimut_admin',

    apiBaseUrl: PREFIX_DOMAIN_API,
    siteInstitucionalUrl: PREFIX_DOMAIN_WEB,
    autocompleteWaitingTime: 700,

    auth: {
        signIn: PREFIX_DOMAIN_API + 'auth',
        signOut: PREFIX_DOMAIN_API + 'user/logout',
        refreshToken: PREFIX_DOMAIN_API + 'refresh',
        forgotPassword: PREFIX_DOMAIN_API + 'password/reset',
        resetPassword: PREFIX_DOMAIN_API + 'password/reset',
        changePassword: PREFIX_DOMAIN_API + 'password/update',
        // signUp: PREFIX_DOMAIN_API + 'auth/sign-up'
    },

    // MOCK API
    // auth: {
    //     signIn: 'assets/mocks/auth.json',
    //     refreshToken: 'assets/mocks/auth.json',
    // },
};

