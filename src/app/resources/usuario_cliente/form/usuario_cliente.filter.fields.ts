import { DynamicField } from '@fwk/core';

export const USUARIO_CLIENTE_FILTER_FORM_FIELDS_DEF: DynamicField<any>[] = [

    {
        key: 'idCliente',
        controlType: 'hidden'
    },
    {
        key: 'parentTitle',
        controlType: 'hidden'
    },

    { key: 'username', labelKey: 'usuario_cliente_filter_form_fields_def_field_username', label: 'Username', type: 'string', controlType: 'textbox' },
    { key: 'name', labelKey: 'usuario_cliente_filter_form_fields_def_field_name', label: 'Nombre', type: 'string', controlType: 'textbox' },
    { key: 'lastname', labelKey: 'usuario_cliente_filter_form_fields_def_field_lastname', label: 'Apellido', type: 'string', controlType: 'textbox' },
    { key: 'email', labelKey: 'usuario_cliente_filter_form_fields_def_field_email', label: 'Email', type: 'string', controlType: 'textbox' },
    {
        key: 'enabled',
        labelKey: 'usuario_cliente_filter_form_fields_def_field_enabled',
        label: 'Habilitado',
        type: 'select',
        controlType: 'select',
        value: '',
        filterType: 'equals',
        options: {
            handlerSourceData: false,
            elementLabel: 'nombre',
            elementValue: 'id',
            fromData: [
                { id: '', value: '', nombre: 'Todos', label: 'Todos' },
                { id: true, value: true, nombre: 'Habilitado', label: 'Habilitado' },
                { id: false, value: false, nombre: 'No habilitado', label: 'No habilitado' }
            ]
        }
    },
    {
        key: 'admin',
        labelKey: 'usuario_cliente_filter_form_fields_def_field_admin',
        label: 'Admin',
        type: 'select',
        controlType: 'select',
        value: '',
        filterType: 'equals',
        options: {
            handlerSourceData: false,
            elementLabel: 'nombre',
            elementValue: 'id',
            fromData: [
                { id: '', value: '', nombre: 'Todos', label: 'Todos' },
                { id: true, value: true, nombre: 'Admin', label: 'Admin' },
                { id: false, value: false, nombre: 'No admin', label: 'No admin' }
            ]
        }
    }
];
