import { DynamicField } from '@fwk/core';

export const LOCAL_READ_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'local_id', label: 'Id', type: 'number', disabled: true, controlType: 'number' },
    { key: 'codigo', labelKey: 'local_codigo', label: 'Código', type: 'string', disabled: true, controlType: 'textbox' },
    { key: 'denominacion', labelKey: 'local_denominacion', label: 'Denominación', type: 'string', disabled: true, controlType: 'textbox' }
];
