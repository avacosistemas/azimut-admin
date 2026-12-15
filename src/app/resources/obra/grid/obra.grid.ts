import { GridDef } from '@fwk/core';
import { ASIGNACION_OBRA_CONTRATISTA_NAV_DEF } from 'app/resources/asignacion_obra_contratista/navigation/asignacion_obra_contratista.nav';

export const OBRA_GRID_DEF: GridDef = {
    columnsDef: [
        { columnDef: 'codigo', columnNameKey: 'obra_grid_codigo' },
        { columnDef: 'nombre', columnNameKey: 'obra_grid_nombre' },
        { columnDef: 'clienteNombre', columnNameKey: 'obra_grid_cliente' },
        { columnDef: 'estado', columnNameKey: 'obra_grid_estado' },
        { columnDef: 'fechaUltimaVisita', columnNameKey: 'obra_grid_ultima_visita' }
    ],
    sortAllColumns: true,
    displayedColumns: ['codigo', 'nombre', 'clienteNombre', 'estado', 'fechaUltimaVisita'],
    deleteAction: true,
    actions: [
        {
            actionNameKey: 'obra_action_contratistas',
            actionType: 'redirect',
            redirect: {
                url: ASIGNACION_OBRA_CONTRATISTA_NAV_DEF.url,
                querystring: { idObra: 'id', parentTitle: 'nombre' }
            },
            icon: 'heroicons_outline:user-group'
        }
    ]
};
