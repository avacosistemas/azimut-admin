import { DynamicField } from '@fwk/core';
import { LOCAL_CREATE_FORM_FIELDS_DEF } from './local.create.fields';

export const LOCAL_UPDATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'local_id', label: 'Id', type: 'number', controlType: 'hidden' },
    ...LOCAL_CREATE_FORM_FIELDS_DEF
];
