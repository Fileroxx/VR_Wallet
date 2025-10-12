export interface Card {
  id: string;
  number: string;
  validate: string;
  cvv: string;
  name: string;
}

export enum AddCardStep {
  FORM = 'FORM',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}