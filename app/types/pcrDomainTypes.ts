export const TEAM_TYPE_VALUES = [
  "team_av",
  "team_tv",
  "team_ah",
  "team_th",
] as const;

export type TeamType = (typeof TEAM_TYPE_VALUES)[number];

export enum TeamTypeEnum {
  TEAM_AV = "team_av",
  TEAM_TV = "team_tv",
  TEAM_AH = "team_ah",
  TEAM_TH = "team_th",
}

export const ACTIVITY_TYPE_VALUES = [
  "column_reinforcement",
  "wall_reinforcement",
  "beam_reinforcement",
  "slab_reinforcement",
  "staircase_reinforcement",
  "column_formwork_assembly",
  "column_formwork_disassembly",
  "wall_concreting",
  "wall_formwork_assembly",
  "wall_formwork_disassembly",
  "column_concreting",
  "slab_formwork_assembly",
  "slab_formwork_disassembly",
  "total_material_quantity",
  "required_employees",
  "daily_utilization",
] as const;

export type ActivityType = (typeof ACTIVITY_TYPE_VALUES)[number];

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
  DAILY_UTILIZATION = "daily_utilization",
}

export enum ActivityMaterialEnum {
  REBAR = "rebar",
  CONCRETE = "concrete",
  FORMWORK = "formwork",
}

export interface DayRecord {
  id: string;
  teamId: string;
  plannedNormaHours: number;
  actualNormaHours: number;
}

export interface TeamRecord {
  id: string;
  projectId: string;
  type: TeamType;
  numberOfEmployees: number;
  workHoursPerDay: number;
  acceptedWorkHours: number;
  totalWorkHours: number;
  actualAverageDailyUtilizations: number;
  activityTypes: ActivityType[];
}

export interface ProjectRecord {
  id: string;
  name: string;
  totalNumberOfDays: number;
  shiftHours: number;
  startDate: string | null;
  endDate: string | null;
}
