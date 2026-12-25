import { getDripState } from "./_lib/drip-schedule.js";

export async function onRequestGet() {
  const state = getDripState();
  return new Response(
    JSON.stringify(
      {
        schedule: "1 tool page every 2 hours (max 10 new tool pages per day)",
        day: state.day,
        releasedToday: state.releasedToday,
        maxPerDay: state.maxPerDay,
        unlockedCount: state.unlockedCount,
        totalTools: state.totalTools,
        remainingTools: state.remainingTools,
        nextUnlockAt: state.nextUnlockAt,
        unlockedSlugs: state.unlockedSlugs
      },
      null,
      2
    ),
    {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow",
        "Cache-Control": "no-store"
      }
    }
  );
}
