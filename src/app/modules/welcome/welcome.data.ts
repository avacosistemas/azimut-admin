import { WelcomeSection, WelcomeShortcut } from './welcome.types';

export const WELCOME_SHORTCUTS: WelcomeShortcut[] = [
    {
        title: 'welcome_shortcut_gestion_title',
        subtitle: 'welcome_shortcut_gestion_subtitle',
        icon: 'heroicons_outline:users',
        route: '/users',
        color: 'primary',
        permission: 'USUARIOS_READ'
    },
    {
        title: 'welcome_shortcut_seguridad_title',
        subtitle: 'welcome_shortcut_seguridad_subtitle',
        icon: 'heroicons_outline:user-group',
        route: '/seguridadgrupo',
        color: 'primary',
        permission: 'SEGURIDAD_GRUPO_READ'
    },
    {
        title: 'welcome_shortcut_control_title',
        subtitle: 'welcome_shortcut_control_subtitle',
        icon: 'heroicons_outline:key',
        route: '/permiso',
        color: 'primary',
        permission: 'PERMISOS_READ'
    },
    {
        title: 'welcome_shortcut_cuenta_title',
        subtitle: 'welcome_shortcut_cuenta_subtitle',
        icon: 'heroicons_outline:lock-closed',
        route: '/change-password',
        color: 'primary'
    }
];

export const WELCOME_DATA: WelcomeSection[] = [
    {
        title: 'welcome_sec_gestion_title',
        subtitle: 'welcome_sec_gestion_subtitle',
        icon: 'heroicons_outline:shield-check',
        items: [
            {
                title: 'welcome_card_usuarios_title',
                description: 'welcome_card_usuarios_desc',
                icon: 'heroicons_outline:users',
                route: '/users',
                color: 'primary',
                permission: 'USUARIOS_READ',
                badge: 'welcome_card_usuarios_badge'
            },
            {
                title: 'welcome_card_grupos_title',
                description: 'welcome_card_grupos_desc',
                icon: 'heroicons_outline:user-group',
                route: '/seguridadgrupo',
                color: 'primary',
                permission: 'SEGURIDAD_GRUPO_READ',
                badge: 'welcome_card_grupos_badge'
            },
            {
                title: 'welcome_card_permisos_title',
                description: 'welcome_card_permisos_desc',
                icon: 'heroicons_outline:key',
                route: '/permiso',
                color: 'primary',
                permission: 'PERMISOS_READ'
            }
        ]
    },
    {
        title: 'welcome_sec_cuenta_title',
        subtitle: 'welcome_sec_cuenta_subtitle',
        icon: 'heroicons_outline:user-circle',
        items: [
            {
                title: 'welcome_card_password_title',
                description: 'welcome_card_password_desc',
                icon: 'heroicons_outline:lock-closed',
                route: '/change-password',
                color: 'primary'
            },
            {
                title: 'welcome_card_logout_title',
                description: 'welcome_card_logout_desc',
                icon: 'heroicons_outline:arrow-right-on-rectangle',
                route: '/sign-out',
                color: 'rose'
            }
        ]
    }
];
