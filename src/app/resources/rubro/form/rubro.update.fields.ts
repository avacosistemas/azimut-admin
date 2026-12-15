import { DynamicField } from '@fwk/core';

export const RUBRO_UPDATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'rubro_update_form_fields_def_field_id', label: 'Id', type: 'number', controlType: 'hidden' },
    { key: 'codigo', labelKey: 'rubro_update_form_fields_def_field_codigo', label: 'Código', type: 'string', controlType: 'textbox', required: true },
    { key: 'nombre', labelKey: 'rubro_update_form_fields_def_field_nombre', label: 'Nombre', type: 'string', controlType: 'textbox', required: true }
];
