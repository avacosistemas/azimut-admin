import { DynamicField } from '@fwk/core';

export const NIVEL_CREATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'nombre', labelKey: 'nivel_create_nombre', label: 'Nombre', type: 'string', controlType: 'textbox', required: true }
];
