import { DynamicField } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const OBSERVACION_FILTER_FORM_FIELDS_DEF: DynamicField<any>[] = [
    {
        key: 'obra', labelKey: 'observacion_obra', label: 'Obra', controlType: 'autocomplete-desplegable',
        options: { transferIdToField: 'idObra', elementLabel: 'nombre', elementValue: 'id', useNativeFilter: false },
        apiOptions: { queryString: { nombre: 'obra' }, defaultShow: 100, url: PREFIX_DOMAIN_API + 'obra' }
    },
    { key: 'idObra', controlType: 'hidden' },
    { key: 'estado', labelKey: 'observacion_estado', label: 'Estado', controlType: 'select', filterType: 'equals', options: { handlerSourceData: false, elementLabel: 'label', elementValue: 'id', fromData: [
        { id: '', label: 'Todos' }, { id: 'CONFORME', label: 'Conforme' }, { id: 'OBSERVADA', label: 'Observada' },
        { id: 'EN_CORRECCION', label: 'En corrección' }, { id: 'RESUELTA', label: 'Resuelta' }, { id: 'CERRADA', label: 'Cerrada' }
    ] } },
    { key: 'prioridad', labelKey: 'observacion_prioridad', label: 'Prioridad', controlType: 'select', filterType: 'equals', options: { handlerSourceData: false, elementLabel: 'label', elementValue: 'id', fromData: [
        { id: '', label: 'Todas' }, { id: 'BAJA', label: 'Baja' }, { id: 'MEDIA', label: 'Media' }, { id: 'ALTA', label: 'Alta' }, { id: 'CRITICA', label: 'Crítica' }
    ] } },
    {
        key: 'rubro', labelKey: 'observacion_rubro', label: 'Rubro', controlType: 'autocomplete-desplegable',
        options: { transferIdToField: 'idRubro', elementLabel: 'nombre', elementValue: 'id', useNativeFilter: false },
        apiOptions: { queryString: { name: 'rubro' }, defaultShow: 100, url: PREFIX_DOMAIN_API + 'rubro' }
    },
    { key: 'idRubro', controlType: 'hidden' },
    {
        key: 'contratista', labelKey: 'observacion_contratista', label: 'Contratista', controlType: 'autocomplete-desplegable',
        options: { transferIdToField: 'idContratista', elementLabel: 'nombre', elementValue: 'id', useNativeFilter: false },
        apiOptions: { queryString: { name: 'contratista' }, defaultShow: 100, url: PREFIX_DOMAIN_API + 'contratista' }
    },
    { key: 'idContratista', controlType: 'hidden' }
];
