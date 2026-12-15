import { DynamicField } from "@fwk/core";

export const PERMISO_READ_FORM_FIELDS_DEF: DynamicField<any>[] = [
  // {
  //   key: 'id',
  //   labelKey: 'PERMISO_READ_FORM_FIELDS_DEF_FIELD_id',
  //   label: 'Id',
  //   type: 'number',
  //   disabled: true,
  //   controlType: 'number'
  // },
  {
    key: 'code',
    labelKey: 'PERMISO_READ_FORM_FIELDS_DEF_FIELD_codigo',
    label: 'Codigo',
    type: 'string',
    disabled: true,
    controlType: 'textbox'
  },
  {
    key: 'description',
    labelKey: 'PERMISO_READ_FORM_FIELDS_DEF_FIELD_nombre',
    label: 'Nombre',
    type: 'string',
    disabled: true,
    controlType: 'textbox'
  }
];
