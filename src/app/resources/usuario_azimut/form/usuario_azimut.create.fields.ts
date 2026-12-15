import { DynamicField } from '@fwk/core';

export const USUARIO_AZIMUT_CREATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'username', labelKey: 'usuario_azimut_create_username', label: 'Username', type: 'string', controlType: 'textbox', required: true },
    { key: 'name', labelKey: 'usuario_azimut_create_name', label: 'Nombre', type: 'string', controlType: 'textbox', required: true },
    { key: 'lastname', labelKey: 'usuario_azimut_create_lastname', label: 'Apellido', type: 'string', controlType: 'textbox', required: true },
    { key: 'email', labelKey: 'usuario_azimut_create_email', label: 'Email', type: 'email', controlType: 'email', required: true }
];
