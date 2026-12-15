import { DynamicField } from '@fwk/core';

export const USUARIO_AZIMUT_UPDATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'usuario_azimut_update_id', label: 'Id', type: 'number', controlType: 'hidden' },
    { key: 'username', labelKey: 'usuario_azimut_update_username', label: 'Username', type: 'string', controlType: 'textbox', required: true },
    { key: 'name', labelKey: 'usuario_azimut_update_name', label: 'Nombre', type: 'string', controlType: 'textbox', required: true },
    { key: 'lastname', labelKey: 'usuario_azimut_update_lastname', label: 'Apellido', type: 'string', controlType: 'textbox', required: true },
    { key: 'email', labelKey: 'usuario_azimut_update_email', label: 'Email', type: 'email', controlType: 'email', required: true }
];
