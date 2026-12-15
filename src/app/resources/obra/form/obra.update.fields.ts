import { OBRA_CREATE_FORM_FIELDS_DEF } from './obra.create.fields';
import { DynamicField } from '@fwk/core';

export const OBRA_UPDATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'obra_update_id', label: 'Id', type: 'number', controlType: 'hidden' },
    ...OBRA_CREATE_FORM_FIELDS_DEF
];
