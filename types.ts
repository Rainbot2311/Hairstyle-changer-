export enum AppStatus {
    IDLE = 'IDLE',
    LOADING = 'LOADING',
    SUCCESS = 'SUCCESS',
    ERROR = 'ERROR',
}

export type AppState = AppStatus;

export interface HairstyleSuggestion {
    id?: string;
    name: string;
    reasoning: string;
    imageUrl: string;
}
