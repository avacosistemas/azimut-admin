import { CrudDef } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';
import { ASIGNACION_OBRA_CONTRATISTA_CREATE_FORM_FIELDS_DEF } from './form/asignacion_obra_contratista.create.fields';
import { ASIGNACION_OBRA_CONTRATISTA_FILTER_FORM_FIELDS_DEF } from './form/asignacion_obra_contratista.filter.fields';
import { ASIGNACION_OBRA_CONTRATISTA_READ_FORM_FIELDS_DEF } from './form/asignacion_obra_contratista.read.fields';
import { ASIGNACION_OBRA_CONTRATISTA_GRID_DEF } from './grid/asignacion_obra_contratista.grid';
import { ASIGNACION_OBRA_CONTRATISTA_I18N_DEF } from './i18n/asignacion_obra_contratista.i18n';
import { ASIGNACION_OBRA_CONTRATISTA_NAV_DEF } from './navigation/asignacion_obra_contratista.nav';
import { ASIGNACION_OBRA_CONTRATISTA_SECURITY_DEF } from './security/asignacion_obra_contratista.security';
import { ASIGNACION_OBRA_CONTRATISTA_CREATE_BEHAVIOR } from './form/asignacion_obra_contratista.create.behavior';

export const ASIGNACION_OBRA_CONTRATISTA_DEF: CrudDef = {
    name: 'ASIGNACION_OBRA_CONTRATISTA',
    i18n: ASIGNACION_OBRA_CONTRATISTA_I18N_DEF,
    grid: ASIGNACION_OBRA_CONTRATISTA_GRID_DEF,
    formsDef: { create: { fields: ASIGNACION_OBRA_CONTRATISTA_CREATE_FORM_FIELDS_DEF, showSubmitContinue: true } },
    forms: {
        filter: ASIGNACION_OBRA_CONTRATISTA_FILTER_FORM_FIELDS_DEF,
        create: ASIGNACION_OBRA_CONTRATISTA_CREATE_FORM_FIELDS_DEF,
        createBehavior: ASIGNACION_OBRA_CONTRATISTA_CREATE_BEHAVIOR,
        read: ASIGNACION_OBRA_CONTRATISTA_READ_FORM_FIELDS_DEF
    },
    navigation: ASIGNACION_OBRA_CONTRATISTA_NAV_DEF,
    security: ASIGNACION_OBRA_CONTRATISTA_SECURITY_DEF,
    ws: { key: 'ASIGNACION_OBRA_CONTRATISTA_CRUD_URL', url: PREFIX_DOMAIN_API + 'asignacionObraContratistaRubro' },
    dialogConfig: { width: '500px' },
    filterInMemory: false,
    serverPagination: true,
    pagination: { page: 0, pageSize: 10 },
    cancelInitSearch: false
};
