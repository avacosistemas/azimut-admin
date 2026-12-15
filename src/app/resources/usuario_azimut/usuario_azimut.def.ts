import { CrudDef } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';
import { USUARIO_AZIMUT_CREATE_FORM_FIELDS_DEF } from './form/usuario_azimut.create.fields';
import { USUARIO_AZIMUT_UPDATE_FORM_FIELDS_DEF } from './form/usuario_azimut.update.fields';
import { USUARIO_AZIMUT_READ_FORM_FIELDS_DEF } from './form/usuario_azimut.read.fields';
import { USUARIO_AZIMUT_FILTER_FORM_FIELDS_DEF } from './form/usuario_azimut.filter.fields';
import { USUARIO_AZIMUT_GRID_DEF } from './grid/usuario_azimut.grid';
import { USUARIO_AZIMUT_I18N_DEF } from './i18n/usuario_azimut.i18n';
import { USUARIO_AZIMUT_NAV_DEF } from './navigation/usuario_azimut.nav';
import { USUARIO_AZIMUT_SECURITY_DEF } from './security/usuario_azimut.security';

export const USUARIO_AZIMUT_DEF: CrudDef = {
    name: 'USUARIO_AZIMUT', i18n: USUARIO_AZIMUT_I18N_DEF, grid: USUARIO_AZIMUT_GRID_DEF,
    formsDef: {
        create: { fields: USUARIO_AZIMUT_CREATE_FORM_FIELDS_DEF, showSubmitContinue: true },
        update: { fields: USUARIO_AZIMUT_UPDATE_FORM_FIELDS_DEF, showSubmitContinue: true }
    },
    forms: {
        filter: USUARIO_AZIMUT_FILTER_FORM_FIELDS_DEF,
        create: USUARIO_AZIMUT_CREATE_FORM_FIELDS_DEF,
        update: USUARIO_AZIMUT_UPDATE_FORM_FIELDS_DEF,
        read: USUARIO_AZIMUT_READ_FORM_FIELDS_DEF
    },
    navigation: USUARIO_AZIMUT_NAV_DEF,
    security: USUARIO_AZIMUT_SECURITY_DEF,
    ws: { key: 'USUARIO_AZIMUT_CRUD_URL', url: PREFIX_DOMAIN_API + 'usuarioAzimut' },
    dialogConfig: { width: '400px' }, filterInMemory: false, serverPagination: true,
    pagination: { page: 0, pageSize: 10 }, cancelInitSearch: false
};
