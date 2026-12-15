import { DynamicFieldBehavior } from '@fwk/core';

export const ASIGNACION_OBRA_CONTRATISTA_CREATE_BEHAVIOR: DynamicFieldBehavior[] = [
    {
        fieldKey: 'rubro',
        condition: {
            if: [
                {
                    key: 'idRubro',
                    compare: 'HAS-VALUE'
                }
            ],
            then: [
                { key: 'contratista', controlType: 'autocomplete-desplegable', disabled: false, value: null },
                { key: 'idContratista', controlType: 'hidden', value: null }
            ],
            else: [
                { key: 'contratista', controlType: 'autocomplete-desplegable', disabled: true, value: null },
                { key: 'idContratista', controlType: 'hidden', value: null }
            ]
        }
    }
];
