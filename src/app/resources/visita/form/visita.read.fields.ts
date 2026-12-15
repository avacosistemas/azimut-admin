import { DynamicField } from '@fwk/core';
import { VISITA_UPDATE_FORM_FIELDS_DEF } from './visita.update.fields';

export const VISITA_READ_FORM_FIELDS_DEF: DynamicField<any>[] = VISITA_UPDATE_FORM_FIELDS_DEF.map(field => ({ ...field, disabled: true }));
