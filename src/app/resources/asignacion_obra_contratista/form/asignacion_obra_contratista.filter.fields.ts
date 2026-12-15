import { DynamicField } from '@fwk/core';

export const ASIGNACION_OBRA_CONTRATISTA_FILTER_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'idObra', type: 'number', controlType: 'hidden', mappingQuerystring: true }
];
