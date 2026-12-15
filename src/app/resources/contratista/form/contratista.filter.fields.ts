import { DynamicField } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const CONTRATISTA_FILTER_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'name', labelKey: 'contratista_filter_form_fields_def_field_nombre', label: 'Nombre', type: 'string', controlType: 'textbox' },
    { key: 'email', labelKey: 'contratista_filter_form_fields_def_field_email', label: 'Email', type: 'string', controlType: 'textbox' },
    { key: 'telefono', labelKey: 'contratista_filter_form_fields_def_field_telefono', label: 'Teléfono', type: 'string', controlType: 'textbox' },
    { key: 'domicilio', labelKey: 'contratista_filter_form_fields_def_field_domicilio', label: 'Domicilio', type: 'string', controlType: 'textbox' },
    {
        key: 'rubro', labelKey: 'contratista_filter_form_fields_def_field_rubro', label: 'Rubro',
        controlType: 'autocomplete-desplegable',
        options: {
            transferIdToField: 'idRubro', elementLabel: 'nombre', elementValue: 'id',
            useNativeFilter: false, searchOnFocus: true, selectElementOrCleanField: 'Todos los rubros'
        },
        apiOptions: { queryString: { name: 'rubro' }, url: PREFIX_DOMAIN_API + 'rubro' }
    },
    { key: 'idRubro', type: 'number', controlType: 'hidden' }
];
