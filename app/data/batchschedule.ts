export type Batch = {
	startDate: string;
	endDate: string;
};

export const BATCH_MONTHS = [
	{ key: "jan2027", label: "JAN 2027", short: "Jan" },
	{ key: "feb2027", label: "FEB 2027", short: "Feb" },
	{ key: "apr2027", label: "APR 2027", short: "Apr" },
	{ key: "may2027", label: "MAY 2027", short: "May" },
	{ key: "jun2027", label: "JUN 2027", short: "Jun" },
	{ key: "aug2027", label: "AUG 2027", short: "Aug" },
] as const;

export type BatchMonthKey = (typeof BATCH_MONTHS)[number]["key"];

export type BatchSchedule = {
	courseName: string;
} & Record<BatchMonthKey, Batch[]>;

const none: Batch[] = [];

const batch = (startDate: string, endDate: string): Batch[] => [
	{ startDate, endDate },
];

export const batchScheduleData: BatchSchedule[] = [
	{
		courseName: "Diploma in Hotel and Tourism Management",
		jan2027: batch("10-Jan-2027", "10-Sep-2027"),
		feb2027: batch("21-Feb-2027", "21-Oct-2027"),
		apr2027: batch("04-Apr-2027", "04-Dec-2027"),
		may2027: batch("16-May-2027", "16-Jan-2028"),
		jun2027: batch("27-Jun-2027", "27-Feb-2028"),
		aug2027: batch("08-Aug-2027", "08-Apr-2028"),
	},
	{
		courseName: "Advanced Diploma in Hospitality Management",
		jan2027: batch("09-Jan-2027", "09-Nov-2027"),
		feb2027: batch("20-Feb-2027", "20-Dec-2027"),
		apr2027: batch("03-Apr-2027", "03-Feb-2028"),
		may2027: batch("15-May-2027", "15-Mar-2028"),
		jun2027: batch("26-Jun-2027", "26-Apr-2028"),
		aug2027: batch("07-Aug-2027", "07-Jun-2028"),
	},
	{
		courseName: "Diploma in Caregiving (AM)",
		jan2027: batch("10-Jan-2027", "10-Sep-2027"),
		feb2027: batch("21-Feb-2027", "21-Oct-2027"),
		apr2027: batch("04-Apr-2027", "04-Dec-2027"),
		may2027: batch("16-May-2027", "16-Jan-2028"),
		jun2027: batch("27-Jun-2027", "27-Feb-2028"),
		aug2027: batch("08-Aug-2027", "08-Apr-2028"),
	},
	{
		courseName: "Diploma in Caregiving (PM)",
		jan2027: batch("10-Jan-2027", "10-Sep-2027"),
		feb2027: batch("21-Feb-2027", "21-Oct-2027"),
		apr2027: batch("04-Apr-2027", "04-Dec-2027"),
		may2027: batch("16-May-2027", "16-Jan-2028"),
		jun2027: batch("27-Jun-2027", "27-Feb-2028"),
		aug2027: batch("08-Aug-2027", "08-Apr-2028"),
	},
	{
		courseName: "Advanced Diploma in Nursing Aide",
		jan2027: batch("10-Jan-2027", "10-Nov-2027"),
		feb2027: batch("21-Feb-2027", "21-Dec-2027"),
		apr2027: batch("04-Apr-2027", "04-Feb-2028"),
		may2027: batch("16-May-2027", "16-Mar-2028"),
		jun2027: batch("27-Jun-2027", "27-Apr-2028"),
		aug2027: batch("08-Aug-2027", "08-Jun-2028"),
	},
	{
		courseName: "International Certificate in Nursing Aide",
		jan2027: [
			{ startDate: "03-Jan-2027", endDate: "03-Apr-2027" },
			{ startDate: "31-Jan-2027", endDate: "30-Apr-2027" },
		],
		feb2027: none,
		apr2027: batch("04-Apr-2027", "04-Jul-2027"),
		may2027: [
			{ startDate: "02-May-2027", endDate: "02-Aug-2027" },
			{ startDate: "30-May-2027", endDate: "30-Aug-2027" },
		],
		jun2027: batch("27-Jun-2027", "27-Sep-2027"),
		aug2027: batch("22-Aug-2027", "22-Nov-2027"),
	},
	{
		courseName: "Diploma in Human Resource Management (E-Learning) — Wed",
		jan2027: none,
		feb2027: batch("03-Feb-2027", "03-Oct-2027"),
		apr2027: batch("28-Apr-2027", "28-Dec-2027"),
		may2027: none,
		jun2027: batch("09-Jun-2027", "09-Feb-2028"),
		aug2027: none,
	},
	{
		courseName: "Advanced Diploma in Nursing Care Assistant (E-Learning) — Sat",
		jan2027: batch("09-Jan-2027", "09-Sep-2027"),
		feb2027: batch("20-Feb-2027", "20-Oct-2027"),
		apr2027: batch("03-Apr-2027", "03-Dec-2027"),
		may2027: batch("15-May-2027", "15-Jan-2028"),
		jun2027: batch("26-Jun-2027", "26-Feb-2028"),
		aug2027: batch("07-Aug-2027", "07-Apr-2028"),
	},
	{
		courseName: "Diploma in Logistics and Supply Chain Management",
		jan2027: batch("30-Jan-2027", "30-Jan-2028"),
		feb2027: none,
		apr2027: none,
		may2027: batch("22-May-2027", "22-May-2028"),
		jun2027: none,
		aug2027: none,
	},
	{
		courseName: "Diploma in Logistics and Supply Chain Management (E-Learning)",
		jan2027: batch("30-Jan-2027", "30-Jan-2028"),
		feb2027: none,
		apr2027: none,
		may2027: batch("22-May-2027", "22-May-2028"),
		jun2027: none,
		aug2027: none,
	},
	{
		courseName: "Diploma in Civil Engineering",
		jan2027: batch("10-Jan-2027", "10-Sep-2027"),
		feb2027: batch("21-Feb-2027", "21-Oct-2027"),
		apr2027: batch("04-Apr-2027", "04-Dec-2027"),
		may2027: batch("16-May-2027", "16-Jan-2028"),
		jun2027: batch("27-Jun-2027", "27-Feb-2028"),
		aug2027: batch("08-Aug-2027", "08-Apr-2028"),
	},
	{
		courseName: "Diploma in Mechanical & Electrical (M&E) Engineering — Sat",
		jan2027: batch("09-Jan-2027", "09-Sep-2027"),
		feb2027: batch("20-Feb-2027", "20-Oct-2027"),
		apr2027: batch("03-Apr-2027", "03-Dec-2027"),
		may2027: batch("15-May-2027", "15-Jan-2028"),
		jun2027: batch("26-Jun-2027", "26-Feb-2028"),
		aug2027: batch("07-Aug-2027", "07-Apr-2028"),
	},
	{
		courseName: "Diploma in Mechanical & Electrical (M&E) Engineering — Sun",
		jan2027: batch("10-Jan-2027", "10-Sep-2027"),
		feb2027: batch("21-Feb-2027", "21-Oct-2027"),
		apr2027: batch("04-Apr-2027", "04-Dec-2027"),
		may2027: batch("16-May-2027", "16-Jan-2028"),
		jun2027: batch("27-Jun-2027", "27-Feb-2028"),
		aug2027: batch("08-Aug-2027", "08-Apr-2028"),
	},
	{
		courseName: "Advanced Diploma in Mechanical & Electrical (M&E) Engineering",
		jan2027: batch("10-Jan-2027", "10-Sep-2027"),
		feb2027: batch("21-Feb-2027", "21-Oct-2027"),
		apr2027: batch("04-Apr-2027", "04-Dec-2027"),
		may2027: batch("16-May-2027", "16-Jan-2028"),
		jun2027: batch("27-Jun-2027", "27-Feb-2028"),
		aug2027: batch("08-Aug-2027", "08-Apr-2028"),
	},
	{
		courseName: "Diploma in Business Administration (E-Learning)",
		jan2027: batch("09-Jan-2027", "09-Sep-2027"),
		feb2027: batch("20-Feb-2027", "20-Oct-2027"),
		apr2027: batch("03-Apr-2027", "03-Dec-2027"),
		may2027: batch("15-May-2027", "15-Jan-2028"),
		jun2027: batch("26-Jun-2027", "26-Feb-2028"),
		aug2027: batch("07-Aug-2027", "07-Apr-2028"),
	},
	{
		courseName:
			"Advanced Diploma in Project Coordinator (Building Services & Fire Safety)",
		jan2027: batch("10-Jan-2027", "10-Jan-2028"),
		feb2027: none,
		apr2027: none,
		may2027: batch("02-May-2027", "02-May-2028"),
		jun2027: batch("27-Jun-2027", "27-Jun-2028"),
		aug2027: batch("22-Aug-2027", "22-Aug-2028"),
	},
];
