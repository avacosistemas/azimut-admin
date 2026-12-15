import { DynamicField } from '@fwk/core';

export const RUBRO_FILTER_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'codigo', labelKey: 'rubro_filter_form_fields_def_field_codigo', label: 'Código', type: 'string', controlType: 'textbox' },
    { key: 'nombre', labelKey: 'rubro_filter_form_fields_def_field_nombre', label: 'Nombre', type: 'string', controlType: 'textbox' }
];
