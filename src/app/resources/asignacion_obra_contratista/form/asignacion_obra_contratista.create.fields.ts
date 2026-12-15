import { DynamicField } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const ASIGNACION_OBRA_CONTRATISTA_CREATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'idObra', type: 'number', controlType: 'hidden', mappingQuerystring: true },
    {
        key: 'rubro', labelKey: 'asignacion_obra_contratista_create_rubro', label: 'Rubro',
        controlType: 'autocomplete-desplegable', required: true,
        options: {
            transferIdToField: 'idRubro', elementLabel: 'nombre', elementValue: 'id',
            useNativeFilter: false, selectElementOrCleanField: 'Seleccione un rubro'
        },
        apiOptions: { queryString: { name: 'rubro' }, defaultShow: 100, url: PREFIX_DOMAIN_API + 'rubro' }
    },
    { key: 'idRubro', type: 'number', controlType: 'hidden' },
    {
        key: 'contratista', labelKey: 'asignacion_obra_contratista_create_contratista', label: 'Contratista',
        controlType: 'autocomplete-desplegable', required: true,
        options: {
            transferIdToField: 'idContratista', elementLabel: 'nombre', elementValue: 'id',
            useNativeFilter: false, searchOnFocus: true, selectElementOrCleanField: 'Seleccione un contratista'
        },
        apiOptions: {
            queryString: { idRubro: 'idRubro', name: 'contratista' },
            url: PREFIX_DOMAIN_API + 'contratista'
        }
    },
    { key: 'idContratista', type: 'number', controlType: 'hidden' }
];
