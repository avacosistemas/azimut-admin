import { GridDef } from '@fwk/core';

export const OBSERVACION_GRID_DEF: GridDef = {
    columnsDef: [
        { columnDef: 'codigo', columnNameKey: 'observacion_codigo' },
        { columnDef: 'titulo', columnNameKey: 'observacion_titulo' },
        { columnDef: 'obraNombre', columnNameKey: 'observacion_obra' },
        { columnDef: 'estado', columnNameKey: 'observacion_estado' },
        { columnDef: 'prioridad', columnNameKey: 'observacion_prioridad' },
        { columnDef: 'rubroNombre', columnNameKey: 'observacion_rubro' },
        { columnDef: 'contratistaNombre', columnNameKey: 'observacion_contratista' }
    ],
    sortAllColumns: true,
    displayedColumns: ['codigo', 'titulo', 'obraNombre', 'estado', 'prioridad', 'rubroNombre', 'contratistaNombre'],
    deleteAction: true
};
