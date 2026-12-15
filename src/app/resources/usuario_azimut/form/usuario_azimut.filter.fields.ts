import { DynamicField } from '@fwk/core';

export const USUARIO_AZIMUT_FILTER_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'username', labelKey: 'usuario_azimut_filter_username', label: 'Username', type: 'string', controlType: 'textbox' },
    { key: 'name', labelKey: 'usuario_azimut_filter_name', label: 'Nombre', type: 'string', controlType: 'textbox' },
    { key: 'lastname', labelKey: 'usuario_azimut_filter_lastname', label: 'Apellido', type: 'string', controlType: 'textbox' },
    { key: 'email', labelKey: 'usuario_azimut_filter_email', label: 'Email', type: 'string', controlType: 'textbox' }
];
