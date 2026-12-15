import { DynamicField } from '@fwk/core';

export const SECTOR_CREATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    {
        key: 'nombre',
        labelKey: 'sector_create_form_fields_def_field_nombre',
        label: 'Nombre',
        type: 'string',
        controlType: 'textbox'
    }
];
