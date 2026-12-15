import { GridDef, HTTP_METHODS } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';
import { SEGURIDAD_GRUPO_USUARIO_NAV_DEF } from 'app/resources/seguridad_grupo_usuario/navigation/seguridad_grupo_usuario.nav';

export const USUARIO_AZIMUT_GRID_DEF: GridDef = {
    columnsDef: [
        { columnDef: 'username', columnNameKey: 'usuario_azimut_grid_username' },
        { columnDef: 'name', columnNameKey: 'usuario_azimut_grid_name' },
        { columnDef: 'lastname', columnNameKey: 'usuario_azimut_grid_lastname' },
        { columnDef: 'email', columnNameKey: 'usuario_azimut_grid_email' },
        { columnDef: 'enabled', columnNameKey: 'usuario_azimut_grid_enabled' },
        { columnDef: 'admin', columnNameKey: 'usuario_azimut_grid_admin' }
    ],
    sortAllColumns: true,
    deleteAction: true,
    displayedColumns: ['username', 'name', 'lastname', 'email', 'enabled', 'admin'],
    actions: [
        {
            actionNameKey: 'Permisos', actionType: 'redirect',
            redirect: { url: SEGURIDAD_GRUPO_USUARIO_NAV_DEF.url, querystring: { idUsuario: 'id', parentTitle: 'username' } },
            icon: 'heroicons_outline:key'
        },
        {
            actionNameKey: 'usuario_azimut_action_reset_password', actionType: 'normal',
            icon: 'heroicons_outline:lock-closed',
            confirm: { messageKey: 'usuario_azimut_action_reset_password_confirm' },
            ws: { key: 'RESET_PASSWORD_USER', url: PREFIX_DOMAIN_API + 'password/reset', method: HTTP_METHODS.post }
        }
    ]
};
