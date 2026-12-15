import { GridDef } from '@fwk/core';

export const LOCAL_GRID_DEF: GridDef = {
    columnsDef: [
        { columnDef: 'id', columnNameKey: 'local_id' },
        { columnDef: 'codigo', columnNameKey: 'local_codigo' },
        { columnDef: 'denominacion', columnNameKey: 'local_denominacion' }
    ],
    sortAllColumns: true,
    displayedColumns: ['codigo', 'denominacion'],
    deleteAction: true
};
