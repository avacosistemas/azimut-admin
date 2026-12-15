import { DynamicField } from '@fwk/core';

export const LOCAL_FILTER_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'codigo', labelKey: 'local_codigo', label: 'Código', type: 'string', controlType: 'textbox' },
    { key: 'denominacion', labelKey: 'local_denominacion', label: 'Denominación', type: 'string', controlType: 'textbox' }
];
