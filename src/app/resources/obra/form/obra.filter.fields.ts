import { DynamicField } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const OBRA_FILTER_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'codigo', labelKey: 'obra_filter_codigo', label: 'Código', type: 'string', controlType: 'textbox' },
    { key: 'nombre', labelKey: 'obra_filter_nombre', label: 'Nombre', type: 'string', controlType: 'textbox' },
    {
        key: 'cliente', labelKey: 'obra_filter_cliente', label: 'Cliente', controlType: 'autocomplete-desplegable',
        options: { transferIdToField: 'idCliente', elementLabel: 'nombre', elementValue: 'id', useNativeFilter: false },
        apiOptions: { queryString: { name: 'cliente' }, defaultShow: 20, url: PREFIX_DOMAIN_API + 'cliente' }
    },
    { key: 'idCliente', controlType: 'hidden' },
    { key: 'estado', labelKey: 'obra_filter_estado', label: 'Estado', type: 'select', controlType: 'select', value: '', filterType: 'equals', options: {
        handlerSourceData: false, elementLabel: 'label', elementValue: 'id', fromData: [
            { id: '', label: 'Todos' }, { id: 'ACTIVA', label: 'Activa' }, { id: 'FINALIZADA', label: 'Finalizada' }, { id: 'SUSPENDIDA', label: 'Suspendida' }
        ]
    } }
];
