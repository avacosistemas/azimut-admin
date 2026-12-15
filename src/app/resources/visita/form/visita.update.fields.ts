import { DynamicField } from '@fwk/core';
import { VISITA_CREATE_FORM_FIELDS_DEF } from './visita.create.fields';

export const VISITA_UPDATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'visita_id', label: 'Id', type: 'number', controlType: 'hidden' },
    ...VISITA_CREATE_FORM_FIELDS_DEF
];
