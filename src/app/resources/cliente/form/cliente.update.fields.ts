import { DynamicField } from '@fwk/core';

export const CLIENTE_UPDATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'cliente_update_form_fields_def_field_id', label: 'Id', type: 'number', controlType: 'hidden' },
    { key: 'nombre', labelKey: 'cliente_update_form_fields_def_field_nombre', label: 'Nombre', type: 'string', controlType: 'textbox', required: true },
    { key: 'email', labelKey: 'cliente_update_form_fields_def_field_email', label: 'Email', type: 'string', controlType: 'textbox', required: true },
    { key: 'telefono', labelKey: 'cliente_update_form_fields_def_field_telefono', label: 'Teléfono', type: 'string', controlType: 'textbox', required: true }
];
