import { DynamicField } from '@fwk/core';

export const CLIENTE_FILTER_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'nombre', labelKey: 'cliente_filter_form_fields_def_field_nombre', label: 'Nombre', type: 'string', controlType: 'textbox' },
    { key: 'email', labelKey: 'cliente_filter_form_fields_def_field_email', label: 'Email', type: 'string', controlType: 'textbox' },
    { key: 'telefono', labelKey: 'cliente_filter_form_fields_def_field_telefono', label: 'Teléfono', type: 'string', controlType: 'textbox' }
];
