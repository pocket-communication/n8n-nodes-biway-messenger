import type { INodeProperties, INodePropertyOptions } from 'n8n-workflow';

/** Shown by the read operations that share the Bi-way filter grammar: Contact › Find, Entry › List. */
const showFor = { show: { resource: ['contact', 'entry'], operation: ['find', 'list'] } };

/**
 * The tests Bi-way accepts on COLLECTION /file/entry, in the service's own grammar. Kept in
 * alphabetical order of their label, as the n8n community scanner requires for option lists.
 */
const precisions: INodePropertyOptions[] = [
	{ name: 'Between', value: 'between', description: 'Between two values separated by a comma (e.g. 2026-01-01,2026-12-31)' },
	{ name: 'Contains', value: 'contains' },
	{ name: 'Does Not Contain', value: 'not_contains' },
	{ name: 'Does Not End With', value: 'not_end_with' },
	{ name: 'Does Not Match (LIKE)', value: 'not_equal', description: 'SQL LIKE where % and _ are wildcards' },
	{ name: 'Does Not Match Regex', value: 'not_match' },
	{ name: 'Does Not Start With', value: 'not_start_with' },
	{ name: 'Ends With', value: 'end_with' },
	{ name: 'Greater Than', value: 'superior' },
	{ name: 'Greater Than Or Equal', value: 'superior_equal' },
	{ name: 'Has A Value', value: 'exists', description: 'The column holds any value (no value needed)' },
	{ name: 'Has No Value', value: 'not_exists', description: 'The column holds no value at all (no value needed)' },
	{ name: 'Is Empty', value: 'empty', description: 'The column is an empty string (no value needed)' },
	{ name: 'Is Exactly', value: 'same_as' },
	{ name: 'Is In The Future', value: 'is_in_the_future', description: 'The date in the column is after now (no value needed)' },
	{ name: 'Is In The Past', value: 'is_in_the_past', description: 'The date in the column is before now (no value needed)' },
	{ name: 'Is Not Empty', value: 'not_empty', description: 'The column is not an empty string (no value needed)' },
	{ name: 'Is Not Exactly', value: 'not_same_as' },
	{ name: 'Is One Of', value: 'is_in', description: 'One of several values separated by commas' },
	{ name: 'Less Than', value: 'inferior' },
	{ name: 'Less Than Or Equal', value: 'inferior_equal' },
	{ name: 'Matches (LIKE)', value: 'equal', description: 'SQL LIKE where % and _ are wildcards' },
	{ name: 'Matches Regex', value: 'match' },
	{ name: 'Starts With', value: 'start_with' },
];

export const filterConditions: INodeProperties[] = [
	{
		displayName: 'Conditions',
		name: 'conditions',
		type: 'fixedCollection',
		typeOptions: { multipleValues: true, sortable: true },
		placeholder: 'Add Condition',
		default: {},
		description:
			'Conditions the records must meet. Each one tests a column; they are chained with the “Combine With” of each (the first is always a plain match). Leave empty to return every record of the source.',
		displayOptions: showFor,
		options: [
			{
				name: 'condition',
				displayName: 'Condition',
				values: [
					{
						displayName: 'Column Name',
						name: 'name',
						type: 'string',
						default: '',
						required: true,
						placeholder: 'e.g. phone, email, appointment.begin',
						description:
							'Name of a column, optionally prefixed with the entry type (e.g. appointment.begin) to compare it as a date, a date and time, or a whole number. Letters, digits, _ and - only.',
					},
					{
						displayName: 'Combine With',
						name: 'comparison',
						type: 'options',
						options: [
							{ name: 'And', value: 'and' },
							{ name: 'Or', value: 'or' },
						],
						default: 'and',
						description: 'How this condition links to the one above it. Ignored on the first condition.',
					},
					{
						displayName: 'Test',
						name: 'precision',
						type: 'options',
						options: precisions,
						default: 'same_as',
						description: 'The comparison applied to the column',
					},
					{
						displayName: 'Value',
						name: 'value',
						type: 'string',
						default: '',
						description:
							'Value compared with. For “Is One Of”, a comma-separated list. For “Between”, two values separated by a comma.',
						displayOptions: {
							hide: {
								precision: [
									'exists',
									'not_exists',
									'empty',
									'not_empty',
									'is_in_the_future',
									'is_in_the_past',
								],
							},
						},
					},
				],
			},
		],
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		description: 'Max number of results to return',
		hint: 'Bi-way applies no default limit, so one is always sent.',
		displayOptions: showFor,
	},
	{
		displayName: 'Options',
		name: 'queryOptions',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: showFor,
		options: [
			{
				displayName: 'Filters (JSON)',
				name: 'filtersJson',
				type: 'json',
				default: '',
				description:
					'Advanced: the whole filters object as Bi-way expects it ({ "comparison": "and", "fields": [ … ] }), or a bare array of conditions. When set, it replaces the conditions above and allows nested groups.',
			},
			{
				displayName: 'Sort By',
				name: 'sortBy',
				type: 'string',
				default: '',
				placeholder: 'e.g. begin',
				description:
					'Column to sort on. Ignored for a name that is not a stored column of the entry type.',
			},
			{
				displayName: 'Sort Direction',
				name: 'sortDir',
				type: 'options',
				options: [
					{ name: 'Ascending', value: 'asc' },
					{ name: 'Descending', value: 'desc' },
				],
				default: 'asc',
				description: 'Direction of the sort',
			},
		],
	},
];
