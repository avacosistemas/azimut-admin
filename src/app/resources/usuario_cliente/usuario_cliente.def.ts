import { USUARIO_CLIENTE_CREATE_FORM_FIELDS_DEF } from './form/usuario_cliente.create.fields';
import { USUARIO_CLIENTE_UPDATE_FORM_FIELDS_DEF } from './form/usuario_cliente.update.fields';
import { USUARIO_CLIENTE_READ_FORM_FIELDS_DEF } from './form/usuario_cliente.read.fields';
import { USUARIO_CLIENTE_FILTER_FORM_FIELDS_DEF } from './form/usuario_cliente.filter.fields';
import { USUARIO_CLIENTE_SECURITY_DEF } from './security/usuario_cliente.security';
import { USUARIO_CLIENTE_GRID_DEF } from './grid/usuario_cliente.grid';
import { USUARIO_CLIENTE_I18N_DEF } from './i18n/usuario_cliente.i18n';
import { USUARIO_CLIENTE_NAV_DEF } from './navigation/usuario_cliente.nav';
import { CrudDef } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const USUARIO_CLIENTE_DEF: CrudDef = {
    name: 'USUARIO_CLIENTE',
    i18n: USUARIO_CLIENTE_I18N_DEF,
    grid: USUARIO_CLIENTE_GRID_DEF,
    formsDef: {
        create: { fields: USUARIO_CLIENTE_CREATE_FORM_FIELDS_DEF, showSubmitContinue: true },
        update: { fields: USUARIO_CLIENTE_UPDATE_FORM_FIELDS_DEF, showSubmitContinue: true }
    },
    forms: {
        filter: USUARIO_CLIENTE_FILTER_FORM_FIELDS_DEF,
        create: USUARIO_CLIENTE_CREATE_FORM_FIELDS_DEF,
        update: USUARIO_CLIENTE_UPDATE_FORM_FIELDS_DEF,
        read: USUARIO_CLIENTE_READ_FORM_FIELDS_DEF
    },
    navigation: USUARIO_CLIENTE_NAV_DEF,
    security: USUARIO_CLIENTE_SECURITY_DEF,
    ws: {
        key: 'USUARIO_CLIENTE_CRUD_URL',
        url: PREFIX_DOMAIN_API + 'usuarioCliente'
    },
    dialogConfig: { width: '400px' },
    filterInMemory: false,
    serverPagination: true,
    pagination: { page: 0, pageSize: 10 },
    cancelInitSearch: false
};
