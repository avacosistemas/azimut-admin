import { CONTRATISTA_CREATE_FORM_FIELDS_DEF } from './form/contratista.create.fields';
import { CONTRATISTA_UPDATE_FORM_FIELDS_DEF } from './form/contratista.update.fields';
import { CONTRATISTA_READ_FORM_FIELDS_DEF } from './form/contratista.read.fields';
import { CONTRATISTA_FILTER_FORM_FIELDS_DEF } from './form/contratista.filter.fields';
import { CONTRATISTA_SECURITY_DEF } from './security/contratista.security';
import { CONTRATISTA_GRID_DEF } from './grid/contratista.grid';
import { CONTRATISTA_I18N_DEF } from './i18n/contratista.i18n';
import { CONTRATISTA_NAV_DEF } from './navigation/contratista.nav';
import { CrudDef } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const CONTRATISTA_DEF: CrudDef = {
    name: 'CONTRATISTA',
    i18n: CONTRATISTA_I18N_DEF,
    grid: CONTRATISTA_GRID_DEF,
    formsDef: {
        update: { fields: CONTRATISTA_UPDATE_FORM_FIELDS_DEF, showSubmitContinue: true },
        create: { fields: CONTRATISTA_CREATE_FORM_FIELDS_DEF, showSubmitContinue: true }
    },
    forms: {
        filter: CONTRATISTA_FILTER_FORM_FIELDS_DEF,
        create: CONTRATISTA_CREATE_FORM_FIELDS_DEF,
        update: CONTRATISTA_UPDATE_FORM_FIELDS_DEF,
        read: CONTRATISTA_READ_FORM_FIELDS_DEF
    },
    navigation: CONTRATISTA_NAV_DEF,
    security: CONTRATISTA_SECURITY_DEF,
    ws: { key: 'CONTRATISTA_CRUD_URL', url: PREFIX_DOMAIN_API + 'contratista' },
    dialogConfig: { width: '800px' },
    filterInMemory: false,
    serverPagination: true,
    pagination: { page: 0, pageSize: 10 },
    cancelInitSearch: false
};
