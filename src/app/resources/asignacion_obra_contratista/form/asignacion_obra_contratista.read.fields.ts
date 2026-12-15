import { DynamicField } from '@fwk/core';

export const ASIGNACION_OBRA_CONTRATISTA_READ_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'rubro', labelKey: 'asignacion_obra_contratista_create_rubro', label: 'Rubro', type: 'string', disabled: true, controlType: 'textbox' },
    { key: 'contratista', labelKey: 'asignacion_obra_contratista_create_contratista', label: 'Contratista', type: 'string', disabled: true, controlType: 'textbox' }
];
