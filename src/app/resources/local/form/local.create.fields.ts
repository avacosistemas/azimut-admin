import { DynamicField } from '@fwk/core';

export const LOCAL_CREATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'codigo', labelKey: 'local_codigo', label: 'Código', type: 'string', controlType: 'textbox', required: true },
    { key: 'denominacion', labelKey: 'local_denominacion', label: 'Denominación', type: 'string', controlType: 'textbox', required: true }
];
