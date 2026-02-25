type TeamDayActivity = {
    id: number | string,
    type: ActivityTypeEnum,
    quantity: number,
    material: ActivityMaterialEnum,
    unit: string,
}
type TeamDay = {
    id: number | string,
    totalMaterialQuantity: number,
    dailyUtilization: number,
    planedNormaHours: number,
    actualNormaHours: number,
    activities: Array<TeamDayActivity>
}
type Team = {
    id: number | string,
    type: string,
    numberOfEmployees: number,
    workHoursPerDay: number,
    acceptedWorkHours: number,
    shiftHours: number,
    activityTypes: Array<ActivityTypeEnum>,
    days: Array<TeamDay>
}
export enum ActivityTypeEnum {
    TOTAL_REBAR_QUANTITY = "total_rebar_quantity",
    TOTAL_DAILY_CONCRETE = "total_daily_concrete",
    HORIZONTAL_ELEMENT_REINFORCEMENT = "horizontal_element_reinforcement",
    FORMWORK_ASSEMBLY_DISASSEMBLY = "formwork_assembly_disassembly"
}

export const activityTypeValues = Object.values(ActivityTypeEnum);

export enum ActivityMaterialEnum {
    REBAR = "rebar",
    CONCRETE = "concrete",
    FORMWORK = "formwork"
}

export const activityMaterialValues = Object.values(ActivityMaterialEnum);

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
type UtilizationOverViewData = {
    teams: Array<Team>,
    actualAverageDailyUtilizations: Array<ActualDailyUtilization>,
    requiredForCycle: Array<RequiredForCycle>,
    totalNumberOfDays: number
}

const tableDummyData: UtilizationOverViewData = {
    teams: [
            {
                id: "team-av",
                type: "Av - armiraci vertikalni AB elementi",
                numberOfEmployees: 2,
                workHoursPerDay: 10,
                acceptedWorkHours: 20,
                shiftHours: 10,
                activityTypes: [ActivityTypeEnum.TOTAL_REBAR_QUANTITY],
                days: [
                    {
                        id: "day-1",
                        totalMaterialQuantity: 602.04,
                        dailyUtilization: 0,
                        planedNormaHours: 20,
                        actualNormaHours: 0,
                        activities: [
                        {
                            id: "act-av-d1",
                            type: ActivityTypeEnum.TOTAL_REBAR_QUANTITY,
                            quantity: 602.04,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    },
                    {
                        id: "day-2",
                        totalMaterialQuantity: 638.89,
                        dailyUtilization: 0,
                        planedNormaHours: 20,
                        actualNormaHours: 0,
                        activities: [
                        {
                            id: "act-av-d2",
                            type: ActivityTypeEnum.TOTAL_REBAR_QUANTITY,
                            quantity: 638.89,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    },
                    {
                        id: "day-3",
                        totalMaterialQuantity: 619.06,
                        dailyUtilization: 0,
                        planedNormaHours: 20,
                        actualNormaHours: 0,
                        activities: [
                        {
                            id: "act-av-d3",
                            type: ActivityTypeEnum.TOTAL_REBAR_QUANTITY,
                            quantity: 619.06,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    },
                    {
                        id: "day-4",
                        totalMaterialQuantity: 598.84,
                        dailyUtilization: 1.048,
                        planedNormaHours: 20,
                        actualNormaHours: 22.36,
                        activities: [
                        {
                            id: "act-av-d4",
                            type: ActivityTypeEnum.TOTAL_REBAR_QUANTITY,
                            quantity: 598.84,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    },
                    {
                        id: "day-5",
                        totalMaterialQuantity: 597.2,
                        dailyUtilization: 1.045,
                        planedNormaHours: 20,
                        actualNormaHours: 20.96,
                        activities: [
                        {
                            id: "act-av-d5",
                            type: ActivityTypeEnum.TOTAL_REBAR_QUANTITY,
                            quantity: 597.2,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    },
                    {
                        id: "day-6",
                        totalMaterialQuantity: 651.46,
                        dailyUtilization: 1.14,
                        planedNormaHours: 20,
                        actualNormaHours: 22.8,
                        activities: [
                        {
                            id: "act-av-d6",
                            type: ActivityTypeEnum.TOTAL_REBAR_QUANTITY,
                            quantity: 651.46,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    },
                    {
                        id: "day-7",
                        totalMaterialQuantity: 426.81,
                        dailyUtilization: 0.8025,
                        planedNormaHours: 20,
                        actualNormaHours: 16.05,
                        activities: [
                        {
                            id: "act-av-d7",
                            type: ActivityTypeEnum.TOTAL_REBAR_QUANTITY,
                            quantity: 426.81,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    },
                    {
                        id: "day-8",
                        totalMaterialQuantity: 577.98,
                        dailyUtilization: 1.0115,
                        planedNormaHours: 20,
                        actualNormaHours: 20.23,
                        activities: [
                        {
                            id: "act-av-d8",
                            type: ActivityTypeEnum.TOTAL_REBAR_QUANTITY,
                            quantity: 577.98,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    }
                ]
            },
            {
                id: "team-tv",
                type: "Tv - tesari vertikalni elementi",
                numberOfEmployees: 7,
                workHoursPerDay: 10,
                acceptedWorkHours: 70,
                shiftHours: 10,
                activityTypes: [ActivityTypeEnum.TOTAL_DAILY_CONCRETE],
                days: [
                    {
                        id: "day-1",
                        totalMaterialQuantity: 4.25,
                        dailyUtilization: 1.0089,
                        planedNormaHours: 70,
                        actualNormaHours: 70.62,
                        activities: [
                        {
                            id: "act-tv-d1",
                            type: ActivityTypeEnum.TOTAL_DAILY_CONCRETE,
                            quantity: 4.25,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        }
                        ]
                    },
                    {
                        id: "day-2",
                        totalMaterialQuantity: 4.79,
                        dailyUtilization: 1.0204,
                        planedNormaHours: 70,
                        actualNormaHours: 71.43,
                        activities: [
                        {
                            id: "act-tv-d2",
                            type: ActivityTypeEnum.TOTAL_DAILY_CONCRETE,
                            quantity: 4.79,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        }
                        ]
                    },
                    {
                        id: "day-3",
                        totalMaterialQuantity: 2.86,
                        dailyUtilization: 1.0066,
                        planedNormaHours: 70,
                        actualNormaHours: 70.46,
                        activities: [
                        {
                            id: "act-tv-d3",
                            type: ActivityTypeEnum.TOTAL_DAILY_CONCRETE,
                            quantity: 2.86,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        }
                        ]
                    },
                    {
                        id: "day-4",
                        totalMaterialQuantity: 8.64,
                        dailyUtilization: 0.9467,
                        planedNormaHours: 70,
                        actualNormaHours: 66.27,
                        activities: [
                        {
                            id: "act-tv-d4",
                            type: ActivityTypeEnum.TOTAL_DAILY_CONCRETE,
                            quantity: 8.64,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        }
                        ]
                    },
                    {
                        id: "day-5",
                        totalMaterialQuantity: 4.44,
                        dailyUtilization: 1.0054,
                        planedNormaHours: 70,
                        actualNormaHours: 70.38,
                        activities: [
                        {
                            id: "act-tv-d5",
                            type: ActivityTypeEnum.TOTAL_DAILY_CONCRETE,
                            quantity: 4.44,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        }
                        ]
                    },
                    {
                        id: "day-6",
                        totalMaterialQuantity: 9.34,
                        dailyUtilization: 0.9514,
                        planedNormaHours: 70,
                        actualNormaHours: 66.6,
                        activities: [
                        {
                            id: "act-tv-d6",
                            type: ActivityTypeEnum.TOTAL_DAILY_CONCRETE,
                            quantity: 9.34,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        }
                        ]
                    },
                    {
                        id: "day-7",
                        totalMaterialQuantity: 0.4,
                        dailyUtilization: 0.9793,
                        planedNormaHours: 70,
                        actualNormaHours: 68.55,
                        activities: [
                        {
                            id: "act-tv-d7",
                            type: ActivityTypeEnum.TOTAL_DAILY_CONCRETE,
                            quantity: 0.4,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        }
                        ]
                    },
                    {
                        id: "day-8",
                        totalMaterialQuantity: 4.45,
                        dailyUtilization: 0.9957,
                        planedNormaHours: 70,
                        actualNormaHours: 69.7,
                        activities: [
                        {
                            id: "act-tv-d8",
                            type: ActivityTypeEnum.TOTAL_DAILY_CONCRETE,
                            quantity: 4.45,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        }
                        ]
                    }
                ]
            },
            {
                id: "team-ah",
                type: "Ah - armiraci horizontalni AB elementi",
                numberOfEmployees: 9,
                workHoursPerDay: 10,
                acceptedWorkHours: 90,
                shiftHours: 10,
                activityTypes: [ActivityTypeEnum.HORIZONTAL_ELEMENT_REINFORCEMENT],
                days: [
                    {
                        id: "day-1",
                        totalMaterialQuantity: 22.44,
                        dailyUtilization: 1,
                        planedNormaHours: 90,
                        actualNormaHours: 90,
                        activities: [
                        {
                            id: "act-ah-d1",
                            type: ActivityTypeEnum.HORIZONTAL_ELEMENT_REINFORCEMENT,
                            quantity: 22.44,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    },
                    {
                        id: "day-2",
                        totalMaterialQuantity: 0,
                        dailyUtilization: 1,
                        planedNormaHours: 90,
                        actualNormaHours: 90,
                        activities: [
                        {
                            id: "act-ah-d2",
                            type: ActivityTypeEnum.HORIZONTAL_ELEMENT_REINFORCEMENT,
                            quantity: 0,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    },
                    {
                        id: "day-3",
                        totalMaterialQuantity: 2454.27,
                        dailyUtilization: 1,
                        planedNormaHours: 90,
                        actualNormaHours: 90,
                        activities: [
                        {
                            id: "act-ah-d3",
                            type: ActivityTypeEnum.HORIZONTAL_ELEMENT_REINFORCEMENT,
                            quantity: 2454.27,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    },
                    {
                        id: "day-4",
                        totalMaterialQuantity: 2454.27,
                        dailyUtilization: 1,
                        planedNormaHours: 90,
                        actualNormaHours: 90,
                        activities: [
                        {
                            id: "act-ah-d4",
                            type: ActivityTypeEnum.HORIZONTAL_ELEMENT_REINFORCEMENT,
                            quantity: 2454.27,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    },
                    {
                        id: "day-5",
                        totalMaterialQuantity: 2454.27,
                        dailyUtilization: 1,
                        planedNormaHours: 90,
                        actualNormaHours: 90,
                        activities: [
                        {
                            id: "act-ah-d5",
                            type: ActivityTypeEnum.HORIZONTAL_ELEMENT_REINFORCEMENT,
                            quantity: 2454.27,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    },
                    {
                        id: "day-6",
                        totalMaterialQuantity: 2454.27,
                        dailyUtilization: 1,
                        planedNormaHours: 90,
                        actualNormaHours: 90,
                        activities: [
                        {
                            id: "act-ah-d6",
                            type: ActivityTypeEnum.HORIZONTAL_ELEMENT_REINFORCEMENT,
                            quantity: 2454.27,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    },
                    {
                        id: "day-7",
                        totalMaterialQuantity: 2454.27,
                        dailyUtilization: 1,
                        planedNormaHours: 90,
                        actualNormaHours: 90,
                        activities: [
                        {
                            id: "act-ah-d7",
                            type: ActivityTypeEnum.HORIZONTAL_ELEMENT_REINFORCEMENT,
                            quantity: 2454.27,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    },
                    {
                        id: "day-8",
                        totalMaterialQuantity: 2457.27,
                        dailyUtilization: 1,
                        planedNormaHours: 90,
                        actualNormaHours: 90,
                        activities: [
                        {
                            id: "act-ah-d8",
                            type: ActivityTypeEnum.HORIZONTAL_ELEMENT_REINFORCEMENT,
                            quantity: 2457.27,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        }
                        ]
                    }
                ]
            },
            {
                id: "team-th",
                type: "Th - tesari grede, ploca i stepenista",
                numberOfEmployees: 18,
                workHoursPerDay: 10,
                acceptedWorkHours: 180,
                shiftHours: 10,
                activityTypes: [ActivityTypeEnum.FORMWORK_ASSEMBLY_DISASSEMBLY],
                days: [
                    {
                        id: "day-1",
                        totalMaterialQuantity: 66.14,
                        dailyUtilization: 1.0437,
                        planedNormaHours: 180,
                        actualNormaHours: 187.87,
                        activities: [
                        {
                            id: "act-th-d1",
                            type: ActivityTypeEnum.FORMWORK_ASSEMBLY_DISASSEMBLY,
                            quantity: 66.14,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        }
                        ]
                    },
                    {
                        id: "day-2",
                        totalMaterialQuantity: 187.87,
                        dailyUtilization: 1.0338,
                        planedNormaHours: 180,
                        actualNormaHours: 186.08,
                        activities: [
                        {
                            id: "act-th-d2",
                            type: ActivityTypeEnum.FORMWORK_ASSEMBLY_DISASSEMBLY,
                            quantity: 187.87,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        }
                        ]
                    },
                    {
                        id: "day-3",
                        totalMaterialQuantity: 62.91,
                        dailyUtilization: 1.0246,
                        planedNormaHours: 180,
                        actualNormaHours: 184.43,
                        activities: [
                        {
                            id: "act-th-d3",
                            type: ActivityTypeEnum.FORMWORK_ASSEMBLY_DISASSEMBLY,
                            quantity: 62.91,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        }
                        ]
                    },
                    {
                        id: "day-4",
                        totalMaterialQuantity: 186.08,
                        dailyUtilization: 1.0326,
                        planedNormaHours: 180,
                        actualNormaHours: 185.87,
                        activities: [
                        {
                            id: "act-th-d4",
                            type: ActivityTypeEnum.FORMWORK_ASSEMBLY_DISASSEMBLY,
                            quantity: 186.08,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        }
                        ]
                    },
                    {
                        id: "day-5",
                        totalMaterialQuantity: 50.68,
                        dailyUtilization: 1.0393,
                        planedNormaHours: 180,
                        actualNormaHours: 187.08,
                        activities: [
                        {
                            id: "act-th-d5",
                            type: ActivityTypeEnum.FORMWORK_ASSEMBLY_DISASSEMBLY,
                            quantity: 50.68,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        }
                        ]
                    },
                    {
                        id: "day-6",
                        totalMaterialQuantity: 184.43,
                        dailyUtilization: 1.0381,
                        planedNormaHours: 180,
                        actualNormaHours: 186.85,
                        activities: [
                        {
                            id: "act-th-d6",
                            type: ActivityTypeEnum.FORMWORK_ASSEMBLY_DISASSEMBLY,
                            quantity: 184.43,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        }
                        ]
                    },
                    {
                        id: "day-7",
                        totalMaterialQuantity: 38.72,
                        dailyUtilization: 1.0389,
                        planedNormaHours: 180,
                        actualNormaHours: 186.01,
                        activities: [
                        {
                            id: "act-th-d7",
                            type: ActivityTypeEnum.FORMWORK_ASSEMBLY_DISASSEMBLY,
                            quantity: 38.72,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        }
                        ]
                    },
                    {
                        id: "day-8",
                        totalMaterialQuantity: 185.87,
                        dailyUtilization: 0,
                        planedNormaHours: 180,
                        actualNormaHours: 0,
                        activities: [
                        {
                            id: "act-th-d8",
                            type: ActivityTypeEnum.FORMWORK_ASSEMBLY_DISASSEMBLY,
                            quantity: 185.87,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        }
                        ]
                    }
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
    ],
    totalNumberOfDays: 8
}

export default tableDummyData;
