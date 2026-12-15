import { DynamicField } from '@fwk/core';

export const CLIENTE_READ_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'cliente_read_form_fields_def_field_id', label: 'Id', type: 'number', disabled: true, controlType: 'number' },
    { key: 'nombre', labelKey: 'cliente_read_form_fields_def_field_nombre', label: 'Nombre', type: 'string', disabled: true, controlType: 'textbox' },
    { key: 'email', labelKey: 'cliente_read_form_fields_def_field_email', label: 'Email', type: 'string', disabled: true, controlType: 'textbox' },
    { key: 'telefono', labelKey: 'cliente_read_form_fields_def_field_telefono', label: 'Teléfono', type: 'string', disabled: true, controlType: 'textbox' }
];
