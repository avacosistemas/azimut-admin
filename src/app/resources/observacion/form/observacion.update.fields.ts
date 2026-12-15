import { DynamicField } from '@fwk/core';
import { OBSERVACION_CREATE_FORM_FIELDS_DEF } from './observacion.create.fields';

export const OBSERVACION_UPDATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'observacion_id', label: 'Id', type: 'number', controlType: 'hidden' },
    ...OBSERVACION_CREATE_FORM_FIELDS_DEF
];
