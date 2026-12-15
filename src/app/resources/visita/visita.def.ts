import { CrudDef } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';
import { VISITA_CREATE_FORM_FIELDS_DEF } from './form/visita.create.fields';
import { VISITA_UPDATE_FORM_FIELDS_DEF } from './form/visita.update.fields';
import { VISITA_READ_FORM_FIELDS_DEF } from './form/visita.read.fields';
import { VISITA_FILTER_FORM_FIELDS_DEF } from './form/visita.filter.fields';
import { VISITA_GRID_DEF } from './grid/visita.grid';
import { VISITA_I18N_DEF } from './i18n/visita.i18n';
import { VISITA_NAV_DEF } from './navigation/visita.nav';
import { VISITA_SECURITY_DEF } from './security/visita.security';

export const VISITA_DEF: CrudDef = {
    name: 'VISITA', i18n: VISITA_I18N_DEF, grid: VISITA_GRID_DEF,
    formsDef: {
        // create: { fields: VISITA_CREATE_FORM_FIELDS_DEF, showSubmitContinue: true },
        // update: { fields: VISITA_UPDATE_FORM_FIELDS_DEF, showSubmitContinue: true }
    },
    forms: {
        filter: VISITA_FILTER_FORM_FIELDS_DEF,
        // create: VISITA_CREATE_FORM_FIELDS_DEF,
        // update: VISITA_UPDATE_FORM_FIELDS_DEF,
        read: VISITA_READ_FORM_FIELDS_DEF
    },
    navigation: VISITA_NAV_DEF, security: VISITA_SECURITY_DEF,
    ws: { key: 'VISITA_CRUD_URL', url: PREFIX_DOMAIN_API + 'visita' },
    dialogConfig: { width: '800px' }, filterInMemory: false, serverPagination: true,
    pagination: { page: 0, pageSize: 10 }, cancelInitSearch: false
};
