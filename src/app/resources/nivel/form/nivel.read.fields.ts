import { DynamicField } from '@fwk/core';

export const NIVEL_READ_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'nivel_read_id', label: 'Id', type: 'number', disabled: true, controlType: 'number' },
    { key: 'nombre', labelKey: 'nivel_read_nombre', label: 'Nombre', type: 'string', disabled: true, controlType: 'textbox' }
];
