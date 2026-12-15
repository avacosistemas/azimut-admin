import { DynamicField } from '@fwk/core';

export const USUARIO_AZIMUT_READ_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'usuario_azimut_read_id', label: 'Id', type: 'number', disabled: true, controlType: 'number' },
    { key: 'username', labelKey: 'usuario_azimut_read_username', label: 'Username', type: 'string', disabled: true, controlType: 'textbox' },
    { key: 'name', labelKey: 'usuario_azimut_read_name', label: 'Nombre', type: 'string', disabled: true, controlType: 'textbox' },
    { key: 'lastname', labelKey: 'usuario_azimut_read_lastname', label: 'Apellido', type: 'string', disabled: true, controlType: 'textbox' },
    { key: 'email', labelKey: 'usuario_azimut_read_email', label: 'Email', type: 'email', disabled: true, controlType: 'email' },
    { key: 'enabled', labelKey: 'usuario_azimut_read_enabled', label: 'Habilitado', type: 'string', disabled: true, controlType: 'textbox' }
];
