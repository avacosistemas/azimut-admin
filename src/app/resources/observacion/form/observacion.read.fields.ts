import { DynamicField } from '@fwk/core';
import { OBSERVACION_UPDATE_FORM_FIELDS_DEF } from './observacion.update.fields';

export const OBSERVACION_READ_FORM_FIELDS_DEF: DynamicField<any>[] = OBSERVACION_UPDATE_FORM_FIELDS_DEF.map(field => ({ ...field, disabled: true }));
