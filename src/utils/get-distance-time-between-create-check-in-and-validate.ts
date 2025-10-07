import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter.js";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore.js";
import type { CheckIns } from "prisma/generate/prisma/index.js";

export function getDistanceInMinutesFromCheckInCreate(checkIn: CheckIns) {
  dayjs.extend(isSameOrBefore);
  dayjs.extend(isSameOrAfter);

  const dateValidate = dayjs(checkIn.validado_em);
  const createCheckInTime = dayjs(checkIn.criado_em);
  const maxTimeToCheckIn = createCheckInTime.add(20, "m");

  const doesPermissionMakeCheckIn =
    dateValidate.isSameOrAfter(createCheckInTime, "m") &&
    dateValidate.isSameOrBefore(maxTimeToCheckIn, "m");

  return doesPermissionMakeCheckIn;
}
