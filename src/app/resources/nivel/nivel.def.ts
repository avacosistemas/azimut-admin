import { CrudDef } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';
import { NIVEL_CREATE_FORM_FIELDS_DEF } from './form/nivel.create.fields';
import { NIVEL_UPDATE_FORM_FIELDS_DEF } from './form/nivel.update.fields';
import { NIVEL_READ_FORM_FIELDS_DEF } from './form/nivel.read.fields';
import { NIVEL_FILTER_FORM_FIELDS_DEF } from './form/nivel.filter.fields';
import { NIVEL_SECURITY_DEF } from './security/nivel.security';
import { NIVEL_GRID_DEF } from './grid/nivel.grid';
import { NIVEL_I18N_DEF } from './i18n/nivel.i18n';
import { NIVEL_NAV_DEF } from './navigation/nivel.nav';

export const NIVEL_DEF: CrudDef = {
    name: 'NIVEL',
    i18n: NIVEL_I18N_DEF,
    grid: NIVEL_GRID_DEF,
    formsDef: {
        update: { fields: NIVEL_UPDATE_FORM_FIELDS_DEF, showSubmitContinue: true },
        create: { fields: NIVEL_CREATE_FORM_FIELDS_DEF, showSubmitContinue: true }
    },
    forms: {
        filter: NIVEL_FILTER_FORM_FIELDS_DEF,
        create: NIVEL_CREATE_FORM_FIELDS_DEF,
        update: NIVEL_UPDATE_FORM_FIELDS_DEF,
        read: NIVEL_READ_FORM_FIELDS_DEF
    },
    navigation: NIVEL_NAV_DEF,
    security: NIVEL_SECURITY_DEF,
    ws: { key: 'NIVEL_CRUD_URL', url: PREFIX_DOMAIN_API + 'nivel' },
    dialogConfig: { width: '400px' },
    filterInMemory: true,
    serverPagination: false,
    pagination: { page: 0, pageSize: 10 },
    cancelInitSearch: false
};
