import { GridDef } from '@fwk/core';

export const VISITA_GRID_DEF: GridDef = {
    columnsDef: [
        { columnDef: 'numero', columnNameKey: 'visita_numero' },
        { columnDef: 'fecha', columnNameKey: 'visita_fecha' },
        { columnDef: 'horaInicio', columnNameKey: 'visita_hora_inicio' },
        { columnDef: 'obraNombre', columnNameKey: 'visita_obra' },
        { columnDef: 'inspectorNombre', columnNameKey: 'visita_inspector' }
    ],
    sortAllColumns: true,
    displayedColumns: ['numero', 'fecha', 'horaInicio', 'obraNombre', 'inspectorNombre'],
    deleteAction: true
};
