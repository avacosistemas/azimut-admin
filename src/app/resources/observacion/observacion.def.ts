import { CrudDef } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';
import { OBSERVACION_CREATE_FORM_FIELDS_DEF } from './form/observacion.create.fields';
import { OBSERVACION_UPDATE_FORM_FIELDS_DEF } from './form/observacion.update.fields';
import { OBSERVACION_READ_FORM_FIELDS_DEF } from './form/observacion.read.fields';
import { OBSERVACION_FILTER_FORM_FIELDS_DEF } from './form/observacion.filter.fields';
import { OBSERVACION_GRID_DEF } from './grid/observacion.grid';
import { OBSERVACION_I18N_DEF } from './i18n/observacion.i18n';
import { OBSERVACION_NAV_DEF } from './navigation/observacion.nav';
import { OBSERVACION_SECURITY_DEF } from './security/observacion.security';

export const OBSERVACION_DEF: CrudDef = {
    name: 'OBSERVACION', i18n: OBSERVACION_I18N_DEF, grid: OBSERVACION_GRID_DEF,
    formsDef: {
        create: { fields: OBSERVACION_CREATE_FORM_FIELDS_DEF, showSubmitContinue: true },
        update: { fields: OBSERVACION_UPDATE_FORM_FIELDS_DEF, showSubmitContinue: true }
    },
    forms: {
        filter: OBSERVACION_FILTER_FORM_FIELDS_DEF,
        create: OBSERVACION_CREATE_FORM_FIELDS_DEF,
        update: OBSERVACION_UPDATE_FORM_FIELDS_DEF,
        read: OBSERVACION_READ_FORM_FIELDS_DEF
    },
    navigation: OBSERVACION_NAV_DEF, security: OBSERVACION_SECURITY_DEF,
    ws: { key: 'OBSERVACION_CRUD_URL', url: PREFIX_DOMAIN_API + 'observacion' },
    dialogConfig: { width: '900px' }, filterInMemory: false, serverPagination: true,
    pagination: { page: 0, pageSize: 10 }, cancelInitSearch: false
};
