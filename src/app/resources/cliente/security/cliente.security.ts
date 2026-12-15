import { SecurityDef } from '@fwk/core';

export const CLIENTE_SECURITY_DEF: SecurityDef = {
    readAccess: 'CLIENTE_READ',
    updateAccess: 'CLIENTE_UPDATE',
    createAccess: 'CLIENTE_CREATE',
    deleteAccess: 'CLIENTE_DELETE'
};
