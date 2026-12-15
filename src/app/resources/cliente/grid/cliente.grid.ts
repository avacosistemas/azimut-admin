import { GridDef } from '@fwk/core';
import { USUARIO_CLIENTE_NAV_DEF } from 'app/resources/usuario_cliente/navigation/usuario_cliente.nav';

export const CLIENTE_GRID_DEF: GridDef = {
    columnsDef: [
        { columnDef: 'id', columnNameKey: 'cliente_grid_def_column_id' },
        { columnDef: 'nombre', columnNameKey: 'cliente_grid_def_column_nombre' },
        { columnDef: 'email', columnNameKey: 'cliente_grid_def_column_email' },
        { columnDef: 'telefono', columnNameKey: 'cliente_grid_def_column_telefono' }
    ],
    sortAllColumns: true,
    displayedColumns: ['nombre', 'email', 'telefono'],
    deleteAction: true,
     actions: [
        {
          actionNameKey: 'Usuarios',
          actionType: 'redirect',
          redirect: {
            url: USUARIO_CLIENTE_NAV_DEF.url,
            querystring: {
              idCliente : 'id',
              parentTitle: 'name'
            }
          },
          icon: 'heroicons_outline:lock-closed'
        },
      ]
};
