type Team = {
    id: number | string,
    type: string,
    numberOfEmployees: number,
    workHoursPerDay: number,
    acceptedWorkHours: number,
    shiftHours: number
}
type ActivityType = {
    id: number | string,
    name: string,
    quantity: number
}
type Material = {
    id: number | string,
    name: string
}
type Activity = {
    id: number | string,
    teamId: number | string,
    day: number,
    type: ActivityType,
    material: Material,
    totalMaterialQuantity: number,
    dailyUtilization: number
}
type NormaHour = {
    id: number | string,
    teamId: number | string,
    planedNormaHours: number,
    actualNormaHours: number
}
type Day = {
    id: number | string,
    teamIds: Array<number | string>,
    normaHours: Array<NormaHour>

}
type ActualDailyUtilization = {
    id: number | string,
    teamId: number | string,
}
type Measure = {
    id: number | string,
    unit: string,
    amount: number
}
type RequiredForCycle = {
    id: number | string,
    teamId: number | string,
    activityId: number | string,
    quantity: Measure,
    norma: Measure,
    totalWorkHours: number
}
type TableData = {
    cycle: {
        teams: Array<Team>,
        activities: Array<Activity>
    },
    days: Array<Day>,
    actualAverageDailyUtilizations: Array<ActualDailyUtilization>,
    requiredForCycle: Array<RequiredForCycle>
}

const tableDummyData: TableData = {
   cycle: {
        teams: [
            {
                id: "team-av",
                type: "Av - armiraci vertikalni AB elementi",
                numberOfEmployees: 2,
                workHoursPerDay: 10,
                acceptedWorkHours: 20,
                shiftHours: 10
            },
            {
                id: "team-tv",
                type: "Tv - tesari vertikalni elementi",
                numberOfEmployees: 7,
                workHoursPerDay: 10,
                acceptedWorkHours: 70,
                shiftHours: 10
            },
            {
                id: "team-ah",
                type: "Ah - armiraci horizontalni AB elementi",
                numberOfEmployees: 9,
                workHoursPerDay: 10,
                acceptedWorkHours: 90,
                shiftHours: 10
            },
            {
                id: "team-th",
                type: "Th - tesari grede, ploca i stepenista",
                numberOfEmployees: 18,
                workHoursPerDay: 10,
                acceptedWorkHours: 180,
                shiftHours: 10
            }
        ],
        activities: [
            {
                id: "act-av-d1",
                teamId: "team-av",
                day: 1,
                type: { id: "type-av-d1", name: "Ukupna kolicina armature", quantity: 602.04 },
                material: { id: "mat-av-d1", name: "kg" },
                totalMaterialQuantity: 602.04,
                dailyUtilization: 0
            },
            {
                id: "act-av-d2",
                teamId: "team-av",
                day: 2,
                type: { id: "type-av-d2", name: "Ukupna kolicina armature", quantity: 638.89 },
                material: { id: "mat-av-d2", name: "kg" },
                totalMaterialQuantity: 638.89,
                dailyUtilization: 0
            },
            {
                id: "act-av-d3",
                teamId: "team-av",
                day: 3,
                type: { id: "type-av-d3", name: "Ukupna kolicina armature", quantity: 619.06 },
                material: { id: "mat-av-d3", name: "kg" },
                totalMaterialQuantity: 619.06,
                dailyUtilization: 0
            },
            {
                id: "act-av-d4",
                teamId: "team-av",
                day: 4,
                type: { id: "type-av-d4", name: "Ukupna kolicina armature", quantity: 598.84 },
                material: { id: "mat-av-d4", name: "kg" },
                totalMaterialQuantity: 598.84,
                dailyUtilization: 1.048
            },
            {
                id: "act-av-d5",
                teamId: "team-av",
                day: 5,
                type: { id: "type-av-d5", name: "Ukupna kolicina armature", quantity: 597.2 },
                material: { id: "mat-av-d5", name: "kg" },
                totalMaterialQuantity: 597.2,
                dailyUtilization: 1.045
            },
            {
                id: "act-av-d6",
                teamId: "team-av",
                day: 6,
                type: { id: "type-av-d6", name: "Ukupna kolicina armature", quantity: 651.46 },
                material: { id: "mat-av-d6", name: "kg" },
                totalMaterialQuantity: 651.46,
                dailyUtilization: 1.14
            },
            {
                id: "act-av-d7",
                teamId: "team-av",
                day: 7,
                type: { id: "type-av-d7", name: "Ukupna kolicina armature", quantity: 426.81 },
                material: { id: "mat-av-d7", name: "kg" },
                totalMaterialQuantity: 426.81,
                dailyUtilization: 0.8025
            },
            {
                id: "act-av-d8",
                teamId: "team-av",
                day: 8,
                type: { id: "type-av-d8", name: "Ukupna kolicina armature", quantity: 577.98 },
                material: { id: "mat-av-d8", name: "kg" },
                totalMaterialQuantity: 577.98,
                dailyUtilization: 1.0115
            },
            {
                id: "act-tv-d1",
                teamId: "team-tv",
                day: 1,
                type: { id: "type-tv-d1", name: "Ukupno betona dnevno", quantity: 4.25 },
                material: { id: "mat-tv-d1", name: "m3" },
                totalMaterialQuantity: 4.25,
                dailyUtilization: 1.0089
            },
            {
                id: "act-tv-d2",
                teamId: "team-tv",
                day: 2,
                type: { id: "type-tv-d2", name: "Ukupno betona dnevno", quantity: 4.79 },
                material: { id: "mat-tv-d2", name: "m3" },
                totalMaterialQuantity: 4.79,
                dailyUtilization: 1.0204
            },
            {
                id: "act-tv-d3",
                teamId: "team-tv",
                day: 3,
                type: { id: "type-tv-d3", name: "Ukupno betona dnevno", quantity: 2.86 },
                material: { id: "mat-tv-d3", name: "m3" },
                totalMaterialQuantity: 2.86,
                dailyUtilization: 1.0066
            },
            {
                id: "act-tv-d4",
                teamId: "team-tv",
                day: 4,
                type: { id: "type-tv-d4", name: "Ukupno betona dnevno", quantity: 8.64 },
                material: { id: "mat-tv-d4", name: "m3" },
                totalMaterialQuantity: 8.64,
                dailyUtilization: 0.9467
            },
            {
                id: "act-tv-d5",
                teamId: "team-tv",
                day: 5,
                type: { id: "type-tv-d5", name: "Ukupno betona dnevno", quantity: 4.44 },
                material: { id: "mat-tv-d5", name: "m3" },
                totalMaterialQuantity: 4.44,
                dailyUtilization: 1.0054
            },
            {
                id: "act-tv-d6",
                teamId: "team-tv",
                day: 6,
                type: { id: "type-tv-d6", name: "Ukupno betona dnevno", quantity: 9.34 },
                material: { id: "mat-tv-d6", name: "m3" },
                totalMaterialQuantity: 9.34,
                dailyUtilization: 0.9514
            },
            {
                id: "act-tv-d7",
                teamId: "team-tv",
                day: 7,
                type: { id: "type-tv-d7", name: "Ukupno betona dnevno", quantity: 0.4 },
                material: { id: "mat-tv-d7", name: "m3" },
                totalMaterialQuantity: 0.4,
                dailyUtilization: 0.9793
            },
            {
                id: "act-tv-d8",
                teamId: "team-tv",
                day: 8,
                type: { id: "type-tv-d8", name: "Ukupno betona dnevno", quantity: 4.45 },
                material: { id: "mat-tv-d8", name: "m3" },
                totalMaterialQuantity: 4.45,
                dailyUtilization: 0.9957
            },
            {
                id: "act-ah-d1",
                teamId: "team-ah",
                day: 1,
                type: { id: "type-ah-d1", name: "Armiranje horizontalnih elemenata", quantity: 22.44 },
                material: { id: "mat-ah-d1", name: "kg" },
                totalMaterialQuantity: 22.44,
                dailyUtilization: 1
            },
            {
                id: "act-ah-d2",
                teamId: "team-ah",
                day: 2,
                type: { id: "type-ah-d2", name: "Armiranje horizontalnih elemenata", quantity: 0 },
                material: { id: "mat-ah-d2", name: "kg" },
                totalMaterialQuantity: 0,
                dailyUtilization: 1
            },
            {
                id: "act-ah-d3",
                teamId: "team-ah",
                day: 3,
                type: { id: "type-ah-d3", name: "Armiranje horizontalnih elemenata", quantity: 2454.27 },
                material: { id: "mat-ah-d3", name: "kg" },
                totalMaterialQuantity: 2454.27,
                dailyUtilization: 1
            },
            {
                id: "act-ah-d4",
                teamId: "team-ah",
                day: 4,
                type: { id: "type-ah-d4", name: "Armiranje horizontalnih elemenata", quantity: 2454.27 },
                material: { id: "mat-ah-d4", name: "kg" },
                totalMaterialQuantity: 2454.27,
                dailyUtilization: 1
            },
            {
                id: "act-ah-d5",
                teamId: "team-ah",
                day: 5,
                type: { id: "type-ah-d5", name: "Armiranje horizontalnih elemenata", quantity: 2454.27 },
                material: { id: "mat-ah-d5", name: "kg" },
                totalMaterialQuantity: 2454.27,
                dailyUtilization: 1
            },
            {
                id: "act-ah-d6",
                teamId: "team-ah",
                day: 6,
                type: { id: "type-ah-d6", name: "Armiranje horizontalnih elemenata", quantity: 2454.27 },
                material: { id: "mat-ah-d6", name: "kg" },
                totalMaterialQuantity: 2454.27,
                dailyUtilization: 1
            },
            {
                id: "act-ah-d7",
                teamId: "team-ah",
                day: 7,
                type: { id: "type-ah-d7", name: "Armiranje horizontalnih elemenata", quantity: 2454.27 },
                material: { id: "mat-ah-d7", name: "kg" },
                totalMaterialQuantity: 2454.27,
                dailyUtilization: 1
            },
            {
                id: "act-ah-d8",
                teamId: "team-ah",
                day: 8,
                type: { id: "type-ah-d8", name: "Armiranje horizontalnih elemenata", quantity: 2457.27 },
                material: { id: "mat-ah-d8", name: "kg" },
                totalMaterialQuantity: 2457.27,
                dailyUtilization: 1
            },
            {
                id: "act-th-d1",
                teamId: "team-th",
                day: 1,
                type: { id: "type-th-d1", name: "Montaza i demontaza oplate", quantity: 66.14 },
                material: { id: "mat-th-d1", name: "m2" },
                totalMaterialQuantity: 66.14,
                dailyUtilization: 1.0437
            },
            {
                id: "act-th-d2",
                teamId: "team-th",
                day: 2,
                type: { id: "type-th-d2", name: "Montaza i demontaza oplate", quantity: 187.87 },
                material: { id: "mat-th-d2", name: "m2" },
                totalMaterialQuantity: 187.87,
                dailyUtilization: 1.0338
            },
            {
                id: "act-th-d3",
                teamId: "team-th",
                day: 3,
                type: { id: "type-th-d3", name: "Montaza i demontaza oplate", quantity: 62.91 },
                material: { id: "mat-th-d3", name: "m2" },
                totalMaterialQuantity: 62.91,
                dailyUtilization: 1.0246
            },
            {
                id: "act-th-d4",
                teamId: "team-th",
                day: 4,
                type: { id: "type-th-d4", name: "Montaza i demontaza oplate", quantity: 186.08 },
                material: { id: "mat-th-d4", name: "m2" },
                totalMaterialQuantity: 186.08,
                dailyUtilization: 1.0326
            },
            {
                id: "act-th-d5",
                teamId: "team-th",
                day: 5,
                type: { id: "type-th-d5", name: "Montaza i demontaza oplate", quantity: 50.68 },
                material: { id: "mat-th-d5", name: "m2" },
                totalMaterialQuantity: 50.68,
                dailyUtilization: 1.0393
            },
            {
                id: "act-th-d6",
                teamId: "team-th",
                day: 6,
                type: { id: "type-th-d6", name: "Montaza i demontaza oplate", quantity: 184.43 },
                material: { id: "mat-th-d6", name: "m2" },
                totalMaterialQuantity: 184.43,
                dailyUtilization: 1.0381
            },
            {
                id: "act-th-d7",
                teamId: "team-th",
                day: 7,
                type: { id: "type-th-d7", name: "Montaza i demontaza oplate", quantity: 38.72 },
                material: { id: "mat-th-d7", name: "m2" },
                totalMaterialQuantity: 38.72,
                dailyUtilization: 1.0389
            },
            {
                id: "act-th-d8",
                teamId: "team-th",
                day: 8,
                type: { id: "type-th-d8", name: "Montaza i demontaza oplate", quantity: 185.87 },
                material: { id: "mat-th-d8", name: "m2" },
                totalMaterialQuantity: 185.87,
                dailyUtilization: 0
            }
        ]
    },
    days: [
        {
            id: "day-1",
            teamIds: ["team-av", "team-tv", "team-ah", "team-th"],
            normaHours: [
                { id: "nh-day1-av", teamId: "team-av", planedNormaHours: 20, actualNormaHours: 0 },
                { id: "nh-day1-tv", teamId: "team-tv", planedNormaHours: 70, actualNormaHours: 70.62 },
                { id: "nh-day1-ah", teamId: "team-ah", planedNormaHours: 90, actualNormaHours: 90 },
                { id: "nh-day1-th", teamId: "team-th", planedNormaHours: 180, actualNormaHours: 187.87 }
            ]
        },
        {
            id: "day-2",
            teamIds: ["team-av", "team-tv", "team-ah", "team-th"],
            normaHours: [
                { id: "nh-day2-av", teamId: "team-av", planedNormaHours: 20, actualNormaHours: 0 },
                { id: "nh-day2-tv", teamId: "team-tv", planedNormaHours: 70, actualNormaHours: 71.43 },
                { id: "nh-day2-ah", teamId: "team-ah", planedNormaHours: 90, actualNormaHours: 90 },
                { id: "nh-day2-th", teamId: "team-th", planedNormaHours: 180, actualNormaHours: 186.08 }
            ]
        },
        {
            id: "day-3",
            teamIds: ["team-av", "team-tv", "team-ah", "team-th"],
            normaHours: [
                { id: "nh-day3-av", teamId: "team-av", planedNormaHours: 20, actualNormaHours: 0 },
                { id: "nh-day3-tv", teamId: "team-tv", planedNormaHours: 70, actualNormaHours: 70.46 },
                { id: "nh-day3-ah", teamId: "team-ah", planedNormaHours: 90, actualNormaHours: 90 },
                { id: "nh-day3-th", teamId: "team-th", planedNormaHours: 180, actualNormaHours: 184.43 }
            ]
        },
        {
            id: "day-4",
            teamIds: ["team-av", "team-tv", "team-ah", "team-th"],
            normaHours: [
                { id: "nh-day4-av", teamId: "team-av", planedNormaHours: 20, actualNormaHours: 22.36 },
                { id: "nh-day4-tv", teamId: "team-tv", planedNormaHours: 70, actualNormaHours: 66.27 },
                { id: "nh-day4-ah", teamId: "team-ah", planedNormaHours: 90, actualNormaHours: 90 },
                { id: "nh-day4-th", teamId: "team-th", planedNormaHours: 180, actualNormaHours: 185.87 }
            ]
        },
        {
            id: "day-5",
            teamIds: ["team-av", "team-tv", "team-ah", "team-th"],
            normaHours: [
                { id: "nh-day5-av", teamId: "team-av", planedNormaHours: 20, actualNormaHours: 20.96 },
                { id: "nh-day5-tv", teamId: "team-tv", planedNormaHours: 70, actualNormaHours: 70.38 },
                { id: "nh-day5-ah", teamId: "team-ah", planedNormaHours: 90, actualNormaHours: 90 },
                { id: "nh-day5-th", teamId: "team-th", planedNormaHours: 180, actualNormaHours: 187.08 }
            ]
        },
        {
            id: "day-6",
            teamIds: ["team-av", "team-tv", "team-ah", "team-th"],
            normaHours: [
                { id: "nh-day6-av", teamId: "team-av", planedNormaHours: 20, actualNormaHours: 22.8 },
                { id: "nh-day6-tv", teamId: "team-tv", planedNormaHours: 70, actualNormaHours: 66.6 },
                { id: "nh-day6-ah", teamId: "team-ah", planedNormaHours: 90, actualNormaHours: 90 },
                { id: "nh-day6-th", teamId: "team-th", planedNormaHours: 180, actualNormaHours: 186.85 }
            ]
        },
        {
            id: "day-7",
            teamIds: ["team-av", "team-tv", "team-ah", "team-th"],
            normaHours: [
                { id: "nh-day7-av", teamId: "team-av", planedNormaHours: 20, actualNormaHours: 16.05 },
                { id: "nh-day7-tv", teamId: "team-tv", planedNormaHours: 70, actualNormaHours: 68.55 },
                { id: "nh-day7-ah", teamId: "team-ah", planedNormaHours: 90, actualNormaHours: 90 },
                { id: "nh-day7-th", teamId: "team-th", planedNormaHours: 180, actualNormaHours: 186.01 }
            ]
        },
        {
            id: "day-8",
            teamIds: ["team-av", "team-tv", "team-ah", "team-th"],
            normaHours: [
                { id: "nh-day8-av", teamId: "team-av", planedNormaHours: 20, actualNormaHours: 20.23 },
                { id: "nh-day8-tv", teamId: "team-tv", planedNormaHours: 70, actualNormaHours: 69.7 },
                { id: "nh-day8-ah", teamId: "team-ah", planedNormaHours: 90, actualNormaHours: 90 },
                { id: "nh-day8-th", teamId: "team-th", planedNormaHours: 180, actualNormaHours: 0 }
            ]
        }
    ],
    actualAverageDailyUtilizations: [
        { id: "util-av", teamId: "team-av" },
        { id: "util-tv", teamId: "team-tv" },
        { id: "util-ah", teamId: "team-ah" },
        { id: "util-th", teamId: "team-th" }
    ],
    requiredForCycle: [
        {
            id: "req-av",
            teamId: "team-av",
            activityId: "act-av-d1",
            quantity: { id: "measure-qty-av", unit: "kg", amount: 4712.28 },
            norma: { id: "measure-norma-av", unit: "h/kg", amount: 0.0035 },
            totalWorkHours: 16.49
        },
        {
            id: "req-tv",
            teamId: "team-tv",
            activityId: "act-tv-d1",
            quantity: { id: "measure-qty-tv", unit: "m3", amount: 39.17 },
            norma: { id: "measure-norma-tv", unit: "h/m3", amount: 1.8 },
            totalWorkHours: 70.5
        },
        {
            id: "req-ah",
            teamId: "team-ah",
            activityId: "act-ah-d1",
            quantity: { id: "measure-qty-ah", unit: "kg", amount: 14796.79 },
            norma: { id: "measure-norma-ah", unit: "h/kg", amount: 0.0061 },
            totalWorkHours: 90
        },
        {
            id: "req-th",
            teamId: "team-th",
            activityId: "act-th-d1",
            quantity: { id: "measure-qty-th", unit: "m2", amount: 962.7 },
            norma: { id: "measure-norma-th", unit: "h/m2", amount: 0.194 },
            totalWorkHours: 186.78
        }
    ]
}

export default tableDummyData;
