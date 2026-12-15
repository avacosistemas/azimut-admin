import { RUBRO_CREATE_FORM_FIELDS_DEF } from './form/rubro.create.fields';
import { RUBRO_UPDATE_FORM_FIELDS_DEF } from './form/rubro.update.fields';
import { RUBRO_READ_FORM_FIELDS_DEF } from './form/rubro.read.fields';
import { RUBRO_FILTER_FORM_FIELDS_DEF } from './form/rubro.filter.fields';
import { RUBRO_SECURITY_DEF } from './security/rubro.security';
import { RUBRO_GRID_DEF } from './grid/rubro.grid';
import { RUBRO_I18N_DEF } from './i18n/rubro.i18n';
import { RUBRO_NAV_DEF } from './navigation/rubro.nav';
import { CrudDef } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const RUBRO_DEF: CrudDef = {
    name: 'RUBRO',
    i18n: RUBRO_I18N_DEF,
    grid: RUBRO_GRID_DEF,
    formsDef: {
        update: { fields: RUBRO_UPDATE_FORM_FIELDS_DEF, showSubmitContinue: true },
        create: { fields: RUBRO_CREATE_FORM_FIELDS_DEF, showSubmitContinue: true }
    },
    forms: {
        filter: RUBRO_FILTER_FORM_FIELDS_DEF,
        create: RUBRO_CREATE_FORM_FIELDS_DEF,
        update: RUBRO_UPDATE_FORM_FIELDS_DEF,
        read: RUBRO_READ_FORM_FIELDS_DEF
    },
    navigation: RUBRO_NAV_DEF,
    security: RUBRO_SECURITY_DEF,
    ws: { key: 'RUBRO_CRUD_URL', url: PREFIX_DOMAIN_API + 'rubro' },
    dialogConfig: { width: '400px' },
    filterInMemory: true,
    serverPagination: false,
    pagination: { page: 0, pageSize: 10 },
    cancelInitSearch: false
};
