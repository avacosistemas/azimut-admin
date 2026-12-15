import { USUARIO_CONTRATISTA_CREATE_FORM_FIELDS_DEF } from './form/usuario_contratista.create.fields';
import { USUARIO_CONTRATISTA_UPDATE_FORM_FIELDS_DEF } from './form/usuario_contratista.update.fields';
import { USUARIO_CONTRATISTA_READ_FORM_FIELDS_DEF } from './form/usuario_contratista.read.fields';
import { USUARIO_CONTRATISTA_FILTER_FORM_FIELDS_DEF } from './form/usuario_contratista.filter.fields';
import { USUARIO_CONTRATISTA_SECURITY_DEF } from './security/usuario_contratista.security';
import { USUARIO_CONTRATISTA_GRID_DEF } from './grid/usuario_contratista.grid';
import { USUARIO_CONTRATISTA_I18N_DEF } from './i18n/usuario_contratista.i18n';
import { USUARIO_CONTRATISTA_NAV_DEF } from './navigation/usuario_contratista.nav';
import { CrudDef } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const USUARIO_CONTRATISTA_DEF: CrudDef = {
    name: 'USUARIO_CONTRATISTA',
    i18n: USUARIO_CONTRATISTA_I18N_DEF,
    grid: USUARIO_CONTRATISTA_GRID_DEF,
    formsDef: {
        create: { fields: USUARIO_CONTRATISTA_CREATE_FORM_FIELDS_DEF, showSubmitContinue: true },
        update: { fields: USUARIO_CONTRATISTA_UPDATE_FORM_FIELDS_DEF, showSubmitContinue: true }
    },
    forms: {
        filter: USUARIO_CONTRATISTA_FILTER_FORM_FIELDS_DEF,
        create: USUARIO_CONTRATISTA_CREATE_FORM_FIELDS_DEF,
        update: USUARIO_CONTRATISTA_UPDATE_FORM_FIELDS_DEF,
        read: USUARIO_CONTRATISTA_READ_FORM_FIELDS_DEF
    },
    navigation: USUARIO_CONTRATISTA_NAV_DEF,
    security: USUARIO_CONTRATISTA_SECURITY_DEF,
    ws: {
        key: 'USUARIO_CONTRATISTA_CRUD_URL',
        url: PREFIX_DOMAIN_API + 'usuarioContratista'
    },
    dialogConfig: { width: '400px' },
    filterInMemory: false,
    serverPagination: true,
    pagination: { page: 0, pageSize: 10 },
    cancelInitSearch: false
};
