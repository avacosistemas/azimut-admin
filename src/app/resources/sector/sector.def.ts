import { SECTOR_CREATE_FORM_FIELDS_DEF } from './form/sector.create.fields';
import { SECTOR_UPDATE_FORM_FIELDS_DEF } from './form/sector.update.fields';
import { SECTOR_READ_FORM_FIELDS_DEF } from './form/sector.read.fields';
import { SECTOR_FILTER_FORM_FIELDS_DEF } from './form/sector.filter.fields';
import { SECTOR_SECURITY_DEF } from './security/sector.security';
import { SECTOR_GRID_DEF } from './grid/sector.grid';
import { SECTOR_I18N_DEF } from './i18n/sector.i18n';
import { SECTOR_NAV_DEF } from './navigation/sector.nav';
import { CrudDef } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const SECTOR_DEF: CrudDef = {
    name: 'SECTOR',
    i18n: SECTOR_I18N_DEF,
    grid: SECTOR_GRID_DEF,
    formsDef: {
        update: { fields: SECTOR_UPDATE_FORM_FIELDS_DEF, showSubmitContinue: true },
        create: { fields: SECTOR_CREATE_FORM_FIELDS_DEF, showSubmitContinue: true }
    },
    forms: {
        filter: SECTOR_FILTER_FORM_FIELDS_DEF,
        create: SECTOR_CREATE_FORM_FIELDS_DEF,
        update: SECTOR_UPDATE_FORM_FIELDS_DEF,
        read: SECTOR_READ_FORM_FIELDS_DEF
    },
    navigation: SECTOR_NAV_DEF,
    security: SECTOR_SECURITY_DEF,
    ws: { key: 'SECTOR_CRUD_URL', url: PREFIX_DOMAIN_API + 'sector' },
    dialogConfig: { width: '400px' },
    filterInMemory: true,
    serverPagination: false,
    pagination: { page: 0, pageSize: 10 },
    cancelInitSearch: false
};
