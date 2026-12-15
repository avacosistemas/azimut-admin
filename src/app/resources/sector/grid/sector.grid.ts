import { GridDef } from '@fwk/core';

export const SECTOR_GRID_DEF: GridDef = {
    columnsDef: [
        { columnDef: 'id', columnNameKey: 'sector_grid_def_column_id' },
        { columnDef: 'nombre', columnNameKey: 'sector_grid_def_column_nombre' }
    ],
    sortAllColumns: true,
    displayedColumns: ['nombre'],
    deleteAction: true
};
