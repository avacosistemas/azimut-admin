import { DATEPICKER, DynamicField } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const OBSERVACION_CREATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'codigo', labelKey: 'observacion_codigo', label: 'Código', type: 'string', controlType: 'textbox', required: true },
    { key: 'titulo', labelKey: 'observacion_titulo', label: 'Título', type: 'string', controlType: 'textbox', required: true },
    { key: 'fotoPath', labelKey: 'observacion_foto', label: 'Ruta de foto principal', type: 'string', controlType: 'textbox', required: true },
    {
        key: 'obra', labelKey: 'observacion_obra', label: 'Obra', controlType: 'autocomplete-desplegable', required: true,
        options: { elementLabel: 'nombre', elementValue: 'id', useNativeFilter: false },
        apiOptions: { queryString: { nombre: 'obra' }, defaultShow: 100, url: PREFIX_DOMAIN_API + 'obra' }
    },
    { key: 'estado', labelKey: 'observacion_estado', label: 'Estado', controlType: 'select', required: true, options: { handlerSourceData: false, elementLabel: 'label', elementValue: 'id', fromData: [
        { id: 'OBSERVADA', label: 'Observada' }, { id: 'CONFORME', label: 'Conforme' }, { id: 'EN_CORRECCION', label: 'En corrección' }, { id: 'RESUELTA', label: 'Resuelta' }, { id: 'CERRADA', label: 'Cerrada' }
    ] } },
    { key: 'prioridad', labelKey: 'observacion_prioridad', label: 'Prioridad', controlType: 'select', required: true, options: { handlerSourceData: false, elementLabel: 'label', elementValue: 'id', fromData: [
        { id: 'BAJA', label: 'Baja' }, { id: 'MEDIA', label: 'Media' }, { id: 'ALTA', label: 'Alta' }, { id: 'CRITICA', label: 'Crítica' }
    ] } },
    {
        key: 'rubro', labelKey: 'observacion_rubro', label: 'Rubro', controlType: 'autocomplete-desplegable', required: true,
        options: { elementLabel: 'nombre', elementValue: 'id', useNativeFilter: false },
        apiOptions: { queryString: { name: 'rubro' }, defaultShow: 100, url: PREFIX_DOMAIN_API + 'rubro' }
    },
    {
        key: 'contratista', labelKey: 'observacion_contratista', label: 'Contratista', controlType: 'autocomplete-desplegable',
        options: { elementLabel: 'nombre', elementValue: 'id', useNativeFilter: false },
        apiOptions: { queryString: { name: 'contratista' }, defaultShow: 100, url: PREFIX_DOMAIN_API + 'contratista' }
    },
    { key: 'fechaCompromiso', labelKey: 'observacion_fecha_compromiso', label: 'Fecha compromiso', controlType: DATEPICKER },
    { key: 'fechaCierre', labelKey: 'observacion_fecha_cierre', label: 'Fecha cierre', controlType: DATEPICKER },
    { key: 'accionRecomendada', labelKey: 'observacion_accion', label: 'Acción recomendada', type: 'string', controlType: 'textarea' },
    { key: 'comentariosInternos', labelKey: 'observacion_comentarios', label: 'Comentarios internos', type: 'string', controlType: 'textarea' }
];
