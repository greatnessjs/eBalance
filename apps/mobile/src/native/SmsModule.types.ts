export interface BankSmsPayload {
  sender: string;
  body: string;
  timestampMs: number;
}

export type SmsPermissionResult = 'granted' | 'denied' | 'never_ask_again';

export interface SmsReceiverModuleInterface {
  startListening(): Promise<void>;
  stopListening(): Promise<void>;
  getInitialSms(): Promise<BankSmsPayload | null>;
}
