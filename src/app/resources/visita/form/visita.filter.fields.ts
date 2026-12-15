import { DATEPICKER, DynamicField } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const VISITA_FILTER_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'fechaDesde', labelKey: 'visita_fecha_desde', label: 'Fecha desde', controlType: DATEPICKER },
    { key: 'fechaHasta', labelKey: 'visita_fecha_hasta', label: 'Fecha hasta', controlType: DATEPICKER },
    {
        key: 'obra', labelKey: 'visita_obra', label: 'Obra', controlType: 'autocomplete-desplegable',
        options: { transferIdToField: 'idObra', elementLabel: 'nombre', elementValue: 'id', useNativeFilter: false },
        apiOptions: { queryString: { nombre: 'obra' }, defaultShow: 100, url: PREFIX_DOMAIN_API + 'obra' }
    },
    { key: 'idObra', controlType: 'hidden' },
    {
        key: 'inspector', labelKey: 'visita_inspector', label: 'Inspector', controlType: 'autocomplete-desplegable',
        options: { transferIdToField: 'idInspector', elementLabel: 'name', elementValue: 'id', useNativeFilter: false },
        apiOptions: { queryString: { name: 'inspector' }, defaultShow: 100, url: PREFIX_DOMAIN_API + 'usuarioAzimut' }
    },
    { key: 'idInspector', controlType: 'hidden' }
];
