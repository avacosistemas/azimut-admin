import { DATEPICKER, DynamicField } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const VISITA_CREATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'numero', labelKey: 'visita_numero', label: 'Número', type: 'number', controlType: 'number', required: true },
    { key: 'fecha', labelKey: 'visita_fecha', label: 'Fecha', controlType: DATEPICKER, required: true },
    { key: 'horaInicio', labelKey: 'visita_hora_inicio', label: 'Hora de inicio', type: 'string', controlType: 'textbox' },
    { key: 'horaFin', labelKey: 'visita_hora_fin', label: 'Hora de fin', type: 'string', controlType: 'textbox' },
    { key: 'condicionesClimaticas', labelKey: 'visita_condiciones', label: 'Condiciones climáticas', type: 'string', controlType: 'textbox' },
    { key: 'comentarios', labelKey: 'visita_comentarios', label: 'Comentarios', type: 'string', controlType: 'textarea' },
    {
        key: 'obra', labelKey: 'visita_obra', label: 'Obra', controlType: 'autocomplete-desplegable', required: true,
        options: { elementLabel: 'nombre', elementValue: 'id', useNativeFilter: false, selectElementOrCleanField: 'Seleccione una obra' },
        apiOptions: { queryString: { nombre: 'obra' }, defaultShow: 100, url: PREFIX_DOMAIN_API + 'obra' }
    },
    {
        key: 'inspector', labelKey: 'visita_inspector', label: 'Inspector', controlType: 'autocomplete-desplegable', required: true,
        options: { elementLabel: 'name', elementValue: 'id', useNativeFilter: false, selectElementOrCleanField: 'Seleccione un inspector' },
        apiOptions: { queryString: { name: 'inspector' }, defaultShow: 100, url: PREFIX_DOMAIN_API + 'usuarioAzimut' }
    }
];
