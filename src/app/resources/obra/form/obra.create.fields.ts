import { DATEPICKER, DATETIMEPICKER, DynamicField } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const OBRA_CREATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    {
        key: "codigo",
        labelKey: 'obra_create_codigo',
        label: 'Código',
        type: 'string',
        controlType: 'textbox',
        required: true
    },
    {
        key: 'nombre',
        labelKey: 'obra_create_nombre', 
        label: 'Nombre', 
        type: 'string', 
        controlType: 'textbox', 
        required: true
    },
    {
        key: 'cliente', 
        labelKey: 'obra_create_cliente', 
        label: 'Cliente', 
        controlType: 'autocomplete-desplegable', 
        required: true,
        options: { 
            transferIdToField: 'idCliente',
            elementLabel: 'nombre', 
            elementValue: 'id', useNativeFilter: false, 
            selectElementOrCleanField: 'Seleccione un cliente' 
        },
        apiOptions: { 
            queryString: { 
                name: 'cliente' 
            }, 
            defaultShow: 20, 
            url: PREFIX_DOMAIN_API + 'cliente' 
        }
    },
    { key: 'idCliente', controlType: 'hidden' },
    { key: 'domcilio', labelKey: 'obra_create_domicilio', label: 'Domicilio', type: 'string', controlType: 'textbox' },
    { key: 'coordenadasGPS', labelKey: 'obra_create_coordenadas', label: 'Coordenadas GPS', type: 'string', controlType: 'textbox' },
    {
        key: 'directorObra', 
        labelKey: 'obra_create_director', 
        label: 'Director de obra',
        controlType: 'autocomplete-desplegable', 
        options: { 
            transferIdToField: 'idDirectorObra',
            elementLabel: 'name', 
            elementValue: 'id', 
            useNativeFilter: false, 
            selectElementOrCleanField: 
            'Seleccione un director' 
        },
        apiOptions: { 
            queryString: {
                nombre: 'directorObra',
                idCliente: 'idCliente'
            }, 
            defaultShow: 20, 
            url: PREFIX_DOMAIN_API + 'usuarioCliente' 
        }
    },
    { key: 'idDirectorObra', controlType: 'hidden' },
    { key: 'permisoSupervisor', value: 'SUPERVISOR', controlType: 'hidden' },
    {
        key: 'supervisor', labelKey: 'obra_create_supervisor', label: 'Supervisor Azimut', controlType: 'autocomplete-desplegable', required: true,
        options: { transferIdToField: 'idSupervisor', elementLabel: 'name', elementValue: 'id', useNativeFilter: false, selectElementOrCleanField: 'Seleccione un supervisor' },
        apiOptions: { queryString: { name: 'supervisor', permiso: 'permisoSupervisor' }, defaultShow: 20, url: PREFIX_DOMAIN_API + 'usuarioAzimut' }
    },
    { key: 'idSupervisor', controlType: 'hidden' },
    {
        key: 'niveles', labelKey: 'obra_create_niveles', label: 'Niveles', controlType: 'pick-list',
        options: {
            compositeKey: ['id'], elementLabel: 'nombre',
            titleFrom: 'Niveles disponibles', titleTo: 'Niveles de la obra',
            fromWs: { key: 'niveles_ws', url: PREFIX_DOMAIN_API + 'nivel' }
        }
    },
    {
        key: 'locales', labelKey: 'obra_create_locales', label: 'Locales', controlType: 'pick-list',
        options: {
            compositeKey: ['id'], elementLabel: 'denominacion',
            titleFrom: 'Locales disponibles', titleTo: 'Locales de la obra',
            fromWs: { key: 'locales_ws', url: PREFIX_DOMAIN_API + 'local' }
        }
    },
    // {
    //     key: 'estado', labelKey: 'obra_create_estado', label: 'Estado', type: 'select', controlType: 'select', required: true,
    //     options: {
    //         handlerSourceData: false, elementLabel: 'label', elementValue: 'id', fromData: [
    //             { id: 'ACTIVA', label: 'Activa' }, { id: 'FINALIZADA', label: 'Finalizada' }, { id: 'SUSPENDIDA', label: 'Suspendida' }
    //         ]
    //     }
    // },
    { 
        key: 'fechaInicio', 
        labelKey: 'obra_create_fecha_inicio', 
        label: 'Fecha de inicio', 
        controlType: DATEPICKER
    },
    { 
        key: 'fechaFinPrevista', 
        labelKey: 'obra_create_fecha_fin', 
        label: 'Fecha fin prevista', 
        controlType: DATEPICKER 
    },
    { 
        key: 'notas', 
        labelKey: 'obra_create_notas', 
        label: 'Notas', 
        controlType: 'textarea' 
    }
];
