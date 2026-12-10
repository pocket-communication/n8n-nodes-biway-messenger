import type { INodeProperties } from 'n8n-workflow';

const showForGet = { show: { resource: ['entry'], operation: ['get'] } };
const showForList = { show: { resource: ['entry'], operation: ['list'] } };

export const entryOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['entry'] } },
		options: [
			{
				name: 'Get',
				value: 'get',
				description:
					'Get a record of your Bi-way account by its type and ID: a booking, a contact, a form entry…',
				action: 'Get an entry',
			},
			{
				name: 'List',
				value: 'list',
				description:
					'List the records of a type, a group or a saved selection, filtered by a list of conditions',
				action: 'List entries',
			},
		],
		default: 'get',
	},
];

export const entryFields: INodeProperties[] = [
	{
		displayName:
			'For a share request received by the Bi-way Trigger, use the type and ID of its <code>entry</code> object: the booking, the record sent through a form, the item chosen in a list or the contact.',
		name: 'entryNotice',
		type: 'notice',
		default: '',
		displayOptions: showForGet,
	},
	{
		displayName: 'Entry Type',
		name: 'entryType',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. booking',
		description: "Type of the record, as Bi-way names it: 'booking', 'contact'…",
		displayOptions: showForGet,
	},
	{
		displayName: 'Entry ID',
		name: 'entryId',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 1234',
		description: 'ID of the record',
		displayOptions: showForGet,
	},

	// ── List ─────────────────────────────────────────────────────────────────────────────────────
	{
		displayName:
			'Lists the records of one source — an entry type, a group or a saved selection — filtered by the conditions below. To read the next appointments of a patient, list the “appointment” type with a condition on the participant and on the date.',
		name: 'listNotice',
		type: 'notice',
		default: '',
		displayOptions: showForList,
	},
	{
		displayName: 'Source',
		name: 'sourceMode',
		type: 'options',
		options: [
			{ name: 'Entry Type', value: 'type' },
			{ name: 'Group', value: 'group' },
			{ name: 'Saved Selection', value: 'selection' },
		],
		default: 'type',
		description: 'What the source ID points to',
		displayOptions: showForList,
	},
	{
		displayName: 'Source ID',
		name: 'sourceId',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. appointment',
		description: 'For a type, its name (\'appointment\', \'contact\'…) or its numeric ID. For a group or a saved selection, the group or selection ID.',
		displayOptions: showForList,
	},
	{
		displayName: 'Column',
		name: 'sourceColumn',
		type: 'string',
		default: 'all',
		description: '\'all\' returns the records themselves; the name of a column holding child records returns those child records instead',
		displayOptions: showForList,
	},
];
