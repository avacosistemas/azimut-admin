import { GridDef } from '@fwk/core';

export const NIVEL_GRID_DEF: GridDef = {
    columnsDef: [
        { columnDef: 'id', columnNameKey: 'nivel_grid_id' },
        { columnDef: 'nombre', columnNameKey: 'nivel_grid_nombre' }
    ],
    sortAllColumns: true,
    displayedColumns: ['nombre'],
    deleteAction: true
};
