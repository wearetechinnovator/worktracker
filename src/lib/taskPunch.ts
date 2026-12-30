import { NextResponse } from "next/server";
import Attendance from "@/models/Attendance";

export async function checkTaskPunch(user: { _id: unknown, user_role?: unknown }) {
  if (Number(user.user_role) === 1) return null;

  const active = await Attendance.exists({
    user_id: user._id,
    punch_in_on: { $ne: null },
    punch_out_on: null,
  });

  if (active) return null;
  return NextResponse.json(
    { success: false, message: "You have to punch in first" },
    { status: 403 }
  );
}
