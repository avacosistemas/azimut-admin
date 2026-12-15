import { DynamicField } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const CONTRATISTA_READ_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'id', labelKey: 'contratista_read_form_fields_def_field_id', label: 'Id', type: 'number', disabled: true, controlType: 'hidden' },
    { key: 'nombre', labelKey: 'contratista_read_form_fields_def_field_nombre', label: 'Nombre', type: 'string', disabled: true, controlType: 'textbox', colSpan: 2 },
    { key: 'email', labelKey: 'contratista_read_form_fields_def_field_email', label: 'Email', type: 'string', disabled: true, controlType: 'textbox' , colSpan: 2},
    { key: 'telefono', labelKey: 'contratista_read_form_fields_def_field_telefono', label: 'Teléfono', type: 'string', disabled: true, controlType: 'textbox' , colSpan: 3},
    { key: 'domicilio', labelKey: 'contratista_read_form_fields_def_field_domicilio', label: 'Domicilio', type: 'string', disabled: true, controlType: 'textbox' , colSpan: 1},
    {
        key: 'rubros',
        labelKey: 'Rubros',
        controlType: 'pick-list',
        readonly: true,
        disabled: true,
        options: {
          compositeKey: ['id'],
          elementLabel: 'nombre',
          titleFrom: 'Seleccione los rubros',
          titleTo: 'Rubros asignados',
          fromWs: {
            key: 'sections_ws',
            url: PREFIX_DOMAIN_API + 'rubro'
          }
        }
      }
];
