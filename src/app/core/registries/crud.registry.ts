import { CrudModuleDefinition, CrudDef } from '@avacosistemas/core';

export const CRUD_MODULES: CrudModuleDefinition[] = [
    {
        path: 'permiso',
        loader: () => import('app/resources/permiso/permiso.def')
    },
    {
        path: 'sector',
        loader: () => import('../../resources/sector/sector.def')
    },
    {
        path: 'nivel',
        loader: () => import('../../resources/nivel/nivel.def')
    },
    {
        path: 'local',
        loader: () => import('../../resources/local/local.def')
    },
    {
        path: 'cliente',
        loader: () => import('../../resources/cliente/cliente.def')
    },
    {
        path: 'obra',
        loader: () => import('../../resources/obra/obra.def')
    },
    {
        path: 'visita',
        loader: () => import('../../resources/visita/visita.def')
    },
    {
        path: 'observacion',
        loader: () => import('../../resources/observacion/observacion.def')
    },
    {
        path: 'asignacionobracontratista',
        loader: () => import('../../resources/asignacion_obra_contratista/asignacion_obra_contratista.def')
    },
    {
        path: 'contratista',
        loader: () => import('../../resources/contratista/contratista.def')
    },
    {
        path: 'rubro',
        loader: () => import('../../resources/rubro/rubro.def')
    },
    {
        path: 'seguridadgrupo',
        loader: () => import('app/resources/seguridad_grupo/seguridad_grupo.def')
    },
    {
        path: 'seguridadgrupopermiso',
        loader: () => import('app/resources/seguridad_grupo_permiso/seguridad_grupo_permiso.def')
    },
    {
        path: 'seguridadgrupousuario',
        loader: () => import('app/resources/seguridad_grupo_usuario/seguridad_grupo_usuario.def')
    },
    {
        path: 'users',
        loader: () => import('app/resources/usuarios/usuarios.def')
    },
    {
        path: 'usuariocliente',
        loader: () => import('../../resources/usuario_cliente/usuario_cliente.def')
    },
    {
        path: 'usuariocontratista',
        loader: () => import('../../resources/usuario_contratista/usuario_contratista.def')
    },
    {
        path: 'usuarioazimut',
        loader: () => import('../../resources/usuario_azimut/usuario_azimut.def')
    },
];

export function loadAllCrudDefs(): Promise<any[]> {
  return Promise.all(CRUD_MODULES.map(m => m.loader().then((mod: any) => {
    const key = Object.keys(mod).find(k => k.endsWith('_DEF'));
    return key ? mod[key] : null;
  })));
}

export async function loadCrudDefByPath(path: string): Promise<CrudDef | null> {
    const moduleDefinition = CRUD_MODULES.find(m => m.path === path);
    if (!moduleDefinition) {
        return null;
    }
    const loadedModule = await moduleDefinition.loader();
    const defKey = Object.keys(loadedModule).find(key => key.endsWith('_DEF'));
    return defKey ? (loadedModule as any)[defKey] : null;
}
