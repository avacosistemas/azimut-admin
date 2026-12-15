import { DynamicField } from '@fwk/core';

export const NIVEL_UPDATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'nivel_update_id', label: 'Id', type: 'number', controlType: 'hidden' },
    { key: 'nombre', labelKey: 'nivel_update_nombre', label: 'Nombre', type: 'string', controlType: 'textbox', required: true }
];
