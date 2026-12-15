import { DynamicField } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const USUARIO_CONTRATISTA_UPDATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'usuario_contratista_update_form_fields_def_field_id', label: 'Id', type: 'number', controlType: 'hidden' },
    { key: 'username', labelKey: 'usuario_contratista_update_form_fields_def_field_username', label: 'Username', type: 'string', controlType: 'textbox' },
    { key: 'name', labelKey: 'usuario_contratista_update_form_fields_def_field_name', label: 'Nombre', type: 'string', controlType: 'textbox' },
    { key: 'lastname', labelKey: 'usuario_contratista_update_form_fields_def_field_lastname', label: 'Apellido', type: 'string', controlType: 'textbox' },
    { key: 'email', labelKey: 'usuario_contratista_update_form_fields_def_field_email', label: 'Email', type: 'string', controlType: 'textbox' },
    {
        key: 'contratista',
        labelKey: 'usuario_contratista_create_form_fields_def_field_contratista',
        controlType: 'autocomplete-desplegable',
        required: true,
        options: {
            transferIdToField: 'idContratista',
            elementLabel: 'nombre',
            elementValue: 'id',
            useNativeFilter: false,
            selectElementOrCleanField: 'Debe seleccionar un contratista'
        },
        apiOptions: {
            queryString: { name: 'contratista' },
            defaultShow: 20,
            url: PREFIX_DOMAIN_API + 'contratista'
        }
    },
    { key: 'idContratista', controlType: 'hidden' }
];
