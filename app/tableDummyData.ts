type TeamDayActivity = {
    id: number | string,
    type: ActivityTypeEnum,
    quantity: number,
    material: ActivityMaterialEnum | "",
    unit: string,
}
type TeamDay = {
    id: number | string,
    planedNormaHours: number,
    actualNormaHours: number,
    activities: Array<TeamDayActivity>
}
type Team = {
    id: number | string,
    type: TeamTypeEnum,
    numberOfEmployees: number,
    workHoursPerDay: number,
    acceptedWorkHours: number,
    totalWorkHours: number,
    activityTypes: Array<ActivityTypeEnum>,
    days: Array<TeamDay>
}
export enum ActivityTypeEnum {
    COLUMN_REINFORCEMENT = "column_reinforcement",
    WALL_REINFORCEMENT = "wall_reinforcement",
    BEAM_REINFORCEMENT = "beam_reinforcement",
    SLAB_REINFORCEMENT = "slab_reinforcement",
    STAIRCASE_REINFORCEMENT = "staircase_reinforcement",
    COLUMN_FORMWORK_ASSEMBLY = "column_formwork_assembly",
    COLUMN_FORMWORK_DISASSEMBLY = "column_formwork_disassembly",
    WALL_CONCRETING = "wall_concreting",
    WALL_FORMWORK_ASSEMBLY = "wall_formwork_assembly",
    WALL_FORMWORK_DISASSEMBLY = "wall_formwork_disassembly",
    COLUMN_CONCRETING = "column_concreting",
    SLAB_FORMWORK_ASSEMBLY = "slab_formwork_assembly",
        SLAB_FORMWORK_DISASSEMBLY = "slab_formwork_disassembly",
    TOTAL_MATERIAL_QUANTITY = "total_material_quantity",
    REQUIRED_EMPLOYEES = "required_employees",
    DAILY_UTILIZATION = "daily_utilization"
}

export const activityTypeValues = Object.values(ActivityTypeEnum);

export enum ActivityMaterialEnum {
    REBAR = "rebar",
    CONCRETE = "concrete",
    FORMWORK = "formwork"
}

export const activityMaterialValues = Object.values(ActivityMaterialEnum);

export enum TeamTypeEnum {
    TEAM_AV = "team_av",
    TEAM_TV = "team_tv",
    TEAM_AH = "team_ah",
    TEAM_TH = "team_th"
}

export const teamTypeValues = Object.values(TeamTypeEnum);

type ActualDailyUtilization = {
    id: number | string,
    teamId: number | string,
    amount: number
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
    totalNumberOfDays: number,
    shiftHours: number
}

const tableDummyData: UtilizationOverViewData = {
    teams: [
        {
            id: "team-av",
            type: TeamTypeEnum.TEAM_AV,
            numberOfEmployees: 2,
            workHoursPerDay: 10,
            acceptedWorkHours: 20,
            totalWorkHours: 160,
            activityTypes: [
                ActivityTypeEnum.COLUMN_REINFORCEMENT,
                ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                ActivityTypeEnum.REQUIRED_EMPLOYEES,
                ActivityTypeEnum.DAILY_UTILIZATION
            ],
            days: [
                {
                    id: "day-1",
                    planedNormaHours: 20,
                    actualNormaHours: 0,
                    activities: [
                        {
                            id: "act-av-d1",
                            type: ActivityTypeEnum.COLUMN_REINFORCEMENT,
                            quantity: 602.04,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-av-d1-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 602.04,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d1-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d1-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 0,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-2",
                    planedNormaHours: 20,
                    actualNormaHours: 0,
                    activities: [
                        {
                            id: "act-av-d2",
                            type: ActivityTypeEnum.COLUMN_REINFORCEMENT,
                            quantity: 638.89,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-av-d2-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 638.89,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d2-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d2-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 0,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-3",
                    planedNormaHours: 20,
                    actualNormaHours: 0,
                    activities: [
                        {
                            id: "act-av-d3",
                            type: ActivityTypeEnum.COLUMN_REINFORCEMENT,
                            quantity: 619.06,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-av-d3-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 619.06,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d3-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d3-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 0,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-4",
                    planedNormaHours: 20,
                    actualNormaHours: 22.36,
                    activities: [
                        {
                            id: "act-av-d4",
                            type: ActivityTypeEnum.COLUMN_REINFORCEMENT,
                            quantity: 598.84,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-av-d4-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 598.84,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d4-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d4-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1.048,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-5",
                    planedNormaHours: 20,
                    actualNormaHours: 20.96,
                    activities: [
                        {
                            id: "act-av-d5",
                            type: ActivityTypeEnum.COLUMN_REINFORCEMENT,
                            quantity: 597.2,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-av-d5-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 597.2,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d5-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d5-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1.045,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-6",
                    planedNormaHours: 20,
                    actualNormaHours: 22.8,
                    activities: [
                        {
                            id: "act-av-d6",
                            type: ActivityTypeEnum.COLUMN_REINFORCEMENT,
                            quantity: 651.46,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-av-d6-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 651.46,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d6-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d6-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1.14,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-7",
                    planedNormaHours: 20,
                    actualNormaHours: 16.05,
                    activities: [
                        {
                            id: "act-av-d7",
                            type: ActivityTypeEnum.COLUMN_REINFORCEMENT,
                            quantity: 426.81,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-av-d7-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 426.81,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d7-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d7-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 0.8025,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-8",
                    planedNormaHours: 20,
                    actualNormaHours: 20.23,
                    activities: [
                        {
                            id: "act-av-d8",
                            type: ActivityTypeEnum.COLUMN_REINFORCEMENT,
                            quantity: 577.98,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-av-d8-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 577.98,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d8-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-av-d8-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1.0115,
                             material: "",
                             unit: "",
                        }
                    ]
                }
            ]
        },
        {
            id: "team-tv",
            type: TeamTypeEnum.TEAM_TV,
            numberOfEmployees: 7,
            workHoursPerDay: 10,
            acceptedWorkHours: 70,
            totalWorkHours: 560,
            activityTypes: [
                ActivityTypeEnum.WALL_CONCRETING,
                ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                ActivityTypeEnum.REQUIRED_EMPLOYEES,
                ActivityTypeEnum.DAILY_UTILIZATION
            ],
            days: [
                {
                    id: "day-1",
                    planedNormaHours: 70,
                    actualNormaHours: 70.62,
                    activities: [
                        {
                            id: "act-tv-d1",
                            type: ActivityTypeEnum.WALL_CONCRETING,
                            quantity: 4.25,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        },
                        {
                             id: "act-tv-d1-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 4.25,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d1-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d1-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1.0089,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-2",
                    planedNormaHours: 70,
                    actualNormaHours: 71.43,
                    activities: [
                        {
                            id: "act-tv-d2",
                            type: ActivityTypeEnum.WALL_CONCRETING,
                            quantity: 4.79,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        },
                        {
                             id: "act-tv-d2-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 4.79,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d2-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d2-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1.0204,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-3",
                    planedNormaHours: 70,
                    actualNormaHours: 70.46,
                    activities: [
                        {
                            id: "act-tv-d3",
                            type: ActivityTypeEnum.WALL_CONCRETING,
                            quantity: 2.86,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        },
                        {
                             id: "act-tv-d3-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 2.86,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d3-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d3-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1.0066,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-4",
                    planedNormaHours: 70,
                    actualNormaHours: 66.27,
                    activities: [
                        {
                            id: "act-tv-d4",
                            type: ActivityTypeEnum.WALL_CONCRETING,
                            quantity: 8.64,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        },
                        {
                             id: "act-tv-d4-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 8.64,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d4-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d4-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 0.9467,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-5",
                    planedNormaHours: 70,
                    actualNormaHours: 70.38,
                    activities: [
                        {
                            id: "act-tv-d5",
                            type: ActivityTypeEnum.WALL_CONCRETING,
                            quantity: 4.44,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        },
                        {
                             id: "act-tv-d5-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 4.44,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d5-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d5-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1.0054,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-6",
                    planedNormaHours: 70,
                    actualNormaHours: 66.6,
                    activities: [
                        {
                            id: "act-tv-d6",
                            type: ActivityTypeEnum.WALL_CONCRETING,
                            quantity: 9.34,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        },
                        {
                             id: "act-tv-d6-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 9.34,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d6-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d6-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 0.9514,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-7",
                    planedNormaHours: 70,
                    actualNormaHours: 68.55,
                    activities: [
                        {
                            id: "act-tv-d7",
                            type: ActivityTypeEnum.WALL_CONCRETING,
                            quantity: 0.4,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        },
                        {
                             id: "act-tv-d7-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 0.4,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d7-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d7-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 0.9793,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-8",
                    planedNormaHours: 70,
                    actualNormaHours: 69.7,
                    activities: [
                        {
                            id: "act-tv-d8",
                            type: ActivityTypeEnum.WALL_CONCRETING,
                            quantity: 4.45,
                            material: ActivityMaterialEnum.CONCRETE,
                            unit: "m3",
                        },
                        {
                             id: "act-tv-d8-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 4.45,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d8-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-tv-d8-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 0.9957,
                             material: "",
                             unit: "",
                        }
                    ]
                }
            ]
        },
        {
            id: "team-ah",
            type: TeamTypeEnum.TEAM_AH,
            numberOfEmployees: 9,
            workHoursPerDay: 10,
            acceptedWorkHours: 90,
            totalWorkHours: 720,
            activityTypes: [
                ActivityTypeEnum.BEAM_REINFORCEMENT,
                ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                ActivityTypeEnum.REQUIRED_EMPLOYEES,
                ActivityTypeEnum.DAILY_UTILIZATION
            ],
            days: [
                {
                    id: "day-1",
                    planedNormaHours: 90,
                    actualNormaHours: 90,
                    activities: [
                        {
                            id: "act-ah-d1",
                            type: ActivityTypeEnum.BEAM_REINFORCEMENT,
                            quantity: 22.44,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-ah-d1-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 22.44,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d1-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d1-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-2",
                    planedNormaHours: 90,
                    actualNormaHours: 90,
                    activities: [
                        {
                            id: "act-ah-d2",
                            type: ActivityTypeEnum.BEAM_REINFORCEMENT,
                            quantity: 0,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-ah-d2-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 0,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d2-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d2-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-3",
                    planedNormaHours: 90,
                    actualNormaHours: 90,
                    activities: [
                        {
                            id: "act-ah-d3",
                            type: ActivityTypeEnum.BEAM_REINFORCEMENT,
                            quantity: 2454.27,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-ah-d3-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 2454.27,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d3-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d3-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-4",
                    planedNormaHours: 90,
                    actualNormaHours: 90,
                    activities: [
                        {
                            id: "act-ah-d4",
                            type: ActivityTypeEnum.BEAM_REINFORCEMENT,
                            quantity: 2454.27,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-ah-d4-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 2454.27,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d4-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d4-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-5",
                    planedNormaHours: 90,
                    actualNormaHours: 90,
                    activities: [
                        {
                            id: "act-ah-d5",
                            type: ActivityTypeEnum.BEAM_REINFORCEMENT,
                            quantity: 2454.27,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-ah-d5-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 2454.27,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d5-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d5-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-6",
                    planedNormaHours: 90,
                    actualNormaHours: 90,
                    activities: [
                        {
                            id: "act-ah-d6",
                            type: ActivityTypeEnum.BEAM_REINFORCEMENT,
                            quantity: 2454.27,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-ah-d6-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 2454.27,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d6-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d6-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-7",
                    planedNormaHours: 90,
                    actualNormaHours: 90,
                    activities: [
                        {
                            id: "act-ah-d7",
                            type: ActivityTypeEnum.BEAM_REINFORCEMENT,
                            quantity: 2454.27,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-ah-d7-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 2454.27,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d7-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d7-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-8",
                    planedNormaHours: 90,
                    actualNormaHours: 90,
                    activities: [
                        {
                            id: "act-ah-d8",
                            type: ActivityTypeEnum.BEAM_REINFORCEMENT,
                            quantity: 2457.27,
                            material: ActivityMaterialEnum.REBAR,
                            unit: "kg",
                        },
                        {
                             id: "act-ah-d8-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 2457.27,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d8-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-ah-d8-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1,
                             material: "",
                             unit: "",
                        }
                    ]
                }
            ]
        },
        {
            id: "team-th",
            type: TeamTypeEnum.TEAM_TH,
            numberOfEmployees: 18,
            workHoursPerDay: 10,
            acceptedWorkHours: 180,
            totalWorkHours: 1440,
            activityTypes: [
                ActivityTypeEnum.SLAB_FORMWORK_ASSEMBLY,
                ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                ActivityTypeEnum.REQUIRED_EMPLOYEES,
                ActivityTypeEnum.DAILY_UTILIZATION
            ],
            days: [
                {
                    id: "day-1",
                    planedNormaHours: 180,
                    actualNormaHours: 187.87,
                    activities: [
                        {
                            id: "act-th-d1",
                            type: ActivityTypeEnum.SLAB_FORMWORK_ASSEMBLY,
                            quantity: 66.14,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        },
                        {
                             id: "act-th-d1-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 66.14,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d1-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d1-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1.0437,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-2",
                    planedNormaHours: 180,
                    actualNormaHours: 186.08,
                    activities: [
                        {
                            id: "act-th-d2",
                            type: ActivityTypeEnum.SLAB_FORMWORK_ASSEMBLY,
                            quantity: 187.87,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        },
                        {
                             id: "act-th-d2-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 187.87,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d2-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d2-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1.0338,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-3",
                    planedNormaHours: 180,
                    actualNormaHours: 184.43,
                    activities: [
                        {
                            id: "act-th-d3",
                            type: ActivityTypeEnum.SLAB_FORMWORK_ASSEMBLY,
                            quantity: 62.91,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        },
                        {
                             id: "act-th-d3-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 62.91,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d3-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d3-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1.0246,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-4",
                    planedNormaHours: 180,
                    actualNormaHours: 185.87,
                    activities: [
                        {
                            id: "act-th-d4",
                            type: ActivityTypeEnum.SLAB_FORMWORK_ASSEMBLY,
                            quantity: 186.08,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        },
                        {
                             id: "act-th-d4-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 186.08,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d4-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d4-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1.0326,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-5",
                    planedNormaHours: 180,
                    actualNormaHours: 187.08,
                    activities: [
                        {
                            id: "act-th-d5",
                            type: ActivityTypeEnum.SLAB_FORMWORK_ASSEMBLY,
                            quantity: 50.68,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        },
                        {
                             id: "act-th-d5-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 50.68,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d5-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d5-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1.0393,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-6",
                    planedNormaHours: 180,
                    actualNormaHours: 186.85,
                    activities: [
                        {
                            id: "act-th-d6",
                            type: ActivityTypeEnum.SLAB_FORMWORK_ASSEMBLY,
                            quantity: 184.43,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        },
                        {
                             id: "act-th-d6-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 184.43,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d6-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d6-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1.0381,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-7",
                    planedNormaHours: 180,
                    actualNormaHours: 186.01,
                    activities: [
                        {
                            id: "act-th-d7",
                            type: ActivityTypeEnum.SLAB_FORMWORK_ASSEMBLY,
                            quantity: 38.72,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        },
                        {
                             id: "act-th-d7-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 38.72,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d7-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d7-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 1.0389,
                             material: "",
                             unit: "",
                        }
                    ]
                },
                {
                    id: "day-8",
                    planedNormaHours: 180,
                    actualNormaHours: 0,
                    activities: [
                        {
                            id: "act-th-d8",
                            type: ActivityTypeEnum.SLAB_FORMWORK_ASSEMBLY,
                            quantity: 185.87,
                            material: ActivityMaterialEnum.FORMWORK,
                            unit: "m2",
                        },
                        {
                             id: "act-th-d8-total-material-quantity",
                             type: ActivityTypeEnum.TOTAL_MATERIAL_QUANTITY,
                             quantity: 185.87,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d8-required-employees",
                             type: ActivityTypeEnum.REQUIRED_EMPLOYEES,
                             quantity: 7,
                             material: "",
                             unit: "",
                        },
                        {
                             id: "act-th-d8-daily-utilization",
                             type: ActivityTypeEnum.DAILY_UTILIZATION,
                             quantity: 0,
                             material: "",
                             unit: "",
                        }
                    ]
                }
            ]
        }
    ],
    actualAverageDailyUtilizations: [
        { id: "util-av", teamId: "team-av", amount: 1.0068 },
        { id: "util-tv", teamId: "team-tv", amount: 0.9893 },
        { id: "util-ah", teamId: "team-ah", amount: 1 },
        { id: "util-th", teamId: "team-th", amount: 1.0314 }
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
    totalNumberOfDays: 8,
    shiftHours: 10
}

export default tableDummyData;


