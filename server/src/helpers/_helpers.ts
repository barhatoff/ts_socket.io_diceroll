import kleur from "kleur";
import { AuditHTTPLog, AuditSocketLog } from "../types/app.types";

export const helpers = {
  auditHTTPConsoleLog: (log: AuditHTTPLog) => {
    const logstring = `${kleur.bgGreen("[AUDIT]")} [${log.time}]: ${kleur.bgCyan(
      `usr:${log.user} role:${log.role} ip:${log.ip}`
    )} ${kleur.yellow(`${log.method} ${log.url}`)} ${JSON.stringify(log.body)}`;
    return logstring;
  },
  auditSOCKETLog: (log: AuditSocketLog, isEmit?: boolean) => {
    let logstring = `${kleur.bgGreen("[AUDIT]")} ${kleur.bgCyan("[WEBSOCKET]")} `;
    if (isEmit)
      logstring += `${kleur.green("[EMITTED EVENT]")} EVENT: ${log.event} ${log.roomID ? `IN ROOM: ${kleur.dim(log.roomID)}` : kleur.dim("TO USER")}`;
    else
      logstring += `${kleur.green("[FROM CLIENT]")} ROOM: ${kleur.dim(log.roomID ?? "undefined")} USER: ${log.user} EVENT: ${log.event}`;
    console.log(logstring);
  },
  coloredLog: (log: string) => {
    let coloredString = kleur.bgGreen(log);
    return coloredString;
  },
};
