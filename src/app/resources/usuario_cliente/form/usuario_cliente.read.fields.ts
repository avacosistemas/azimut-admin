import { DynamicField } from '@fwk/core';

export const USUARIO_CLIENTE_READ_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'usuario_cliente_read_form_fields_def_field_id', label: 'Id', type: 'number', disabled: true, controlType: 'number' },
    { key: 'username', labelKey: 'usuario_cliente_read_form_fields_def_field_username', label: 'Username', type: 'string', disabled: true, controlType: 'textbox' },
    { key: 'name', labelKey: 'usuario_cliente_read_form_fields_def_field_name', label: 'Nombre', type: 'string', disabled: true, controlType: 'textbox' },
    { key: 'lastname', labelKey: 'usuario_cliente_read_form_fields_def_field_lastname', label: 'Apellido', type: 'string', disabled: true, controlType: 'textbox' },
    { key: 'email', labelKey: 'usuario_cliente_read_form_fields_def_field_email', label: 'Email', type: 'string', disabled: true, controlType: 'textbox' },
    { key: 'enabled', labelKey: 'usuario_cliente_read_form_fields_def_field_enabled', label: 'Habilitado', type: 'string', disabled: true, controlType: 'textbox' }
];
