import { SecurityDef } from '@fwk/core';

export const USUARIO_CLIENTE_SECURITY_DEF: SecurityDef = {
    readAccess: 'USUARIO_CLIENTE_READ',
    updateAccess: 'USUARIO_CLIENTE_UPDATE',
    createAccess: 'USUARIO_CLIENTE_CREATE',
    deleteAccess: 'USUARIO_CLIENTE_DELETE'
};
