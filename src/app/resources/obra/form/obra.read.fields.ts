import { OBRA_UPDATE_FORM_FIELDS_DEF } from './obra.update.fields';
import { DynamicField } from '@fwk/core';

export const OBRA_READ_FORM_FIELDS_DEF: DynamicField<any>[] = OBRA_UPDATE_FORM_FIELDS_DEF.map(field => ({ ...field, disabled: true }));
