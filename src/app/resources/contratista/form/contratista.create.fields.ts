import { DynamicField } from '@fwk/core';
import { PREFIX_DOMAIN_API } from 'environments/environment';

export const CONTRATISTA_CREATE_FORM_FIELDS_DEF: DynamicField<any>[] = [
    { key: 'nombre', labelKey: 'contratista_create_form_fields_def_field_nombre', label: 'Nombre', type: 'string', controlType: 'textbox', colSpan: 2, required: true },
    { key: 'email', labelKey: 'contratista_create_form_fields_def_field_email', label: 'Email', type: 'string', controlType: 'textbox', colSpan: 2, required: true},
    { key: 'domicilio', labelKey: 'contratista_create_form_fields_def_field_domicilio', label: 'Domicilio', type: 'string', controlType: 'textbox', colSpan: 3 },
    { key: 'telefono', labelKey: 'contratista_create_form_fields_def_field_telefono', label: 'Teléfono', type: 'string', controlType: 'textbox', colSpan: 1, required: true },

    {
    key: 'rubros',
    labelKey: 'Rubros',
    controlType: 'pick-list',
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
