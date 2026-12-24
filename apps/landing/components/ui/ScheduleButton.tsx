import { ExternalButton, type ExternalButtonProps } from "./ExternalButton";

export const SCHEDULE_URL = "https://cal.com/vicente-pareja/agenda-con-vicente";

/** Books a 30-minute call with Vicente on Cal.com, from the contact panel. */
export function ScheduleButton(props: Omit<ExternalButtonProps, "href">) {
  return <ExternalButton href={SCHEDULE_URL} {...props} />;
}
