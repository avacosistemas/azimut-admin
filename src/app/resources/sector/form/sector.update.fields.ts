import { DynamicField } from '@fwk/core';

export const SECTOR_UPDATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'sector_update_form_fields_def_field_id', label: 'Id', type: 'number', controlType: 'hidden' },
    { key: 'nombre', labelKey: 'sector_update_form_fields_def_field_nombre', label: 'Nombre', type: 'string', controlType: 'textbox' }
];
