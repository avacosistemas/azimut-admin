import { GridDef } from '@fwk/core';

export const ASIGNACION_OBRA_CONTRATISTA_GRID_DEF: GridDef = {
    columnsDef: [
        { columnDef: 'rubro', columnNameKey: 'asignacion_obra_contratista_grid_rubro' },
        { columnDef: 'contratista', columnNameKey: 'asignacion_obra_contratista_grid_contratista' }
    ],
    displayedColumns: ['rubro', 'contratista'],
    sortAllColumns: true,
    deleteAction: true
};
