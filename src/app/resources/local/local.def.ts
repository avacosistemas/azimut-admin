import { CrudDef } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';
import { LOCAL_CREATE_FORM_FIELDS_DEF } from './form/local.create.fields';
import { LOCAL_UPDATE_FORM_FIELDS_DEF } from './form/local.update.fields';
import { LOCAL_READ_FORM_FIELDS_DEF } from './form/local.read.fields';
import { LOCAL_FILTER_FORM_FIELDS_DEF } from './form/local.filter.fields';
import { LOCAL_GRID_DEF } from './grid/local.grid';
import { LOCAL_I18N_DEF } from './i18n/local.i18n';
import { LOCAL_NAV_DEF } from './navigation/local.nav';
import { LOCAL_SECURITY_DEF } from './security/local.security';

export const LOCAL_DEF: CrudDef = {
    name: 'LOCAL',
    i18n: LOCAL_I18N_DEF,
    grid: LOCAL_GRID_DEF,
    formsDef: {
        create: { fields: LOCAL_CREATE_FORM_FIELDS_DEF, showSubmitContinue: true },
        update: { fields: LOCAL_UPDATE_FORM_FIELDS_DEF, showSubmitContinue: true }
    },
    forms: {
        filter: LOCAL_FILTER_FORM_FIELDS_DEF,
        create: LOCAL_CREATE_FORM_FIELDS_DEF,
        update: LOCAL_UPDATE_FORM_FIELDS_DEF,
        read: LOCAL_READ_FORM_FIELDS_DEF
    },
    navigation: LOCAL_NAV_DEF,
    security: LOCAL_SECURITY_DEF,
    ws: { key: 'LOCAL_CRUD_URL', url: PREFIX_DOMAIN_API + 'local' },
    dialogConfig: { width: '400px' },
    filterInMemory: true,
    serverPagination: false,
    pagination: { page: 0, pageSize: 10 },
    cancelInitSearch: false
};
