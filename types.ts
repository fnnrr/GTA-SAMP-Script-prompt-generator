
export enum ScriptType {
  LUA = 'lua',
  CLEO = 'cleo',
  ASI = 'asi',
}

export enum Platform {
  PC_MOONLOADER = 'pc_moonloader',
  MOBILE_MONETLOADER = 'mobile_monetloader',
}

export enum TriggerType {
  COMMAND = 'command',
  KEY_PRESS = 'key_press',
  EVENT = 'event',
  AUTO = 'auto',
  OTHER = 'other',
}

export interface ScriptDetails {
  scriptName: string;
  scriptType: ScriptType;
  platform: Platform[]; // Changed to array
  purpose: string;
  triggerType: TriggerType[]; // Changed to array
  triggerDetails: string;
  features: string; // Comma-separated or bullet points
  dependencies: string;
  configuration: string;
  exampleUsage: string;
  uiElements: string;
  errorHandling: string;
  optimizations: string;
  notes: string;
}

export interface PromptContent {
  raw: string;
  formatted: string;
}
