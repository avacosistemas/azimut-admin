import { GridDef } from '@fwk/core';
import { USUARIO_CONTRATISTA_NAV_DEF } from 'app/resources/usuario_contratista/navigation/usuario_contratista.nav';

export const CONTRATISTA_GRID_DEF: GridDef = {
    columnsDef: [
        { columnDef: 'id', columnNameKey: 'contratista_grid_def_column_id' },
        { columnDef: 'nombre', columnNameKey: 'contratista_grid_def_column_nombre' },
        { columnDef: 'email', columnNameKey: 'contratista_grid_def_column_email' },
        { columnDef: 'telefono', columnNameKey: 'contratista_grid_def_column_telefono' },
        { columnDef: 'domicilio', columnNameKey: 'contratista_grid_def_column_domicilio' }
    ],
    sortAllColumns: true,
    displayedColumns: ['nombre', 'email', 'telefono', 'domicilio'],
    deleteAction: true,
    actions: [
        {
            actionNameKey: 'Usuarios',
            actionType: 'redirect',
            redirect: {
                url: USUARIO_CONTRATISTA_NAV_DEF.url,
                querystring: {
                    idContratista: 'id',
                    parentTitle: 'nombre'
                }
            },
            icon: 'heroicons_outline:lock-closed'
        }
    ]
};
