import { CrudDef } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';
import { OBRA_CREATE_FORM_FIELDS_DEF } from './form/obra.create.fields';
import { OBRA_UPDATE_FORM_FIELDS_DEF } from './form/obra.update.fields';
import { OBRA_READ_FORM_FIELDS_DEF } from './form/obra.read.fields';
import { OBRA_FILTER_FORM_FIELDS_DEF } from './form/obra.filter.fields';
import { OBRA_GRID_DEF } from './grid/obra.grid';
import { OBRA_I18N_DEF } from './i18n/obra.i18n';
import { OBRA_NAV_DEF } from './navigation/obra.nav';
import { OBRA_SECURITY_DEF } from './security/obra.security';

export const OBRA_DEF: CrudDef = {
    name: 'OBRA', i18n: OBRA_I18N_DEF, grid: OBRA_GRID_DEF,
    formsDef: {
        create: { fields: OBRA_CREATE_FORM_FIELDS_DEF, showSubmitContinue: true },
        update: { fields: OBRA_UPDATE_FORM_FIELDS_DEF, showSubmitContinue: true }
    },
    forms: { filter: OBRA_FILTER_FORM_FIELDS_DEF, create: OBRA_CREATE_FORM_FIELDS_DEF, update: OBRA_UPDATE_FORM_FIELDS_DEF, read: OBRA_READ_FORM_FIELDS_DEF },
    navigation: OBRA_NAV_DEF, security: OBRA_SECURITY_DEF,
    ws: { key: 'OBRA_CRUD_URL', url: PREFIX_DOMAIN_API + 'obra' },
    dialogConfig: { width: '800px' }, filterInMemory: false, serverPagination: true,
    pagination: { page: 0, pageSize: 10 }, cancelInitSearch: false
};
