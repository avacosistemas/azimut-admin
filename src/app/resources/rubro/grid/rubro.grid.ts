import { GridDef } from '@fwk/core';

export const RUBRO_GRID_DEF: GridDef = {
    columnsDef: [
        { columnDef: 'id', columnNameKey: 'rubro_grid_def_column_id' },
        { columnDef: 'codigo', columnNameKey: 'rubro_grid_def_column_codigo' },
        { columnDef: 'nombre', columnNameKey: 'rubro_grid_def_column_nombre' }
    ],
    sortAllColumns: true,
    displayedColumns: ['codigo', 'nombre'],
    deleteAction: true
};
