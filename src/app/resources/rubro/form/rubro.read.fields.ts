import { DynamicField } from '@fwk/core';

export const RUBRO_READ_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'codigo', labelKey: 'rubro_read_form_fields_def_field_codigo', label: 'Código', type: 'string', disabled: true, controlType: 'textbox' },
    { key: 'nombre', labelKey: 'rubro_read_form_fields_def_field_nombre', label: 'Nombre', type: 'string', disabled: true, controlType: 'textbox' }
];
