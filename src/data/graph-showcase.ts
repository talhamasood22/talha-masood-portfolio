/** Copy for the interactive task-run graph demo (Proxima Fusion work sample). */
export const graphShowcase = {
  title: "Task-run graph: 1,388 nodes → 52",
  /** The experience entry this was built in; its logo, role and dates are shown. */
  companyId: "proxima-fusion",
  lede: "The task-run graph I redesigned and shipped at Proxima Fusion, rebuilt here on mock data so you can try it. Switch to Before to see the problem it solved.",
  points: [
    {
      label: "Problem",
      text: "One busy object could fan out into 100+ nodes. Every task run was drawn separately, and zoomed to fit, nothing was readable.",
    },
    {
      label: "Approach",
      text: "Isolated rendering and state layers with a lineage-preserving aggregation algorithm: runs of the same task type collapse into one node you can step through, and task groups expand on demand from a + menu.",
    },
    {
      label: "Result",
      text: "Cut visible complexity by 96% on Proxima's worst-case production graph (1,388 → 52 nodes, 1,888 → 53 edges), letting scientists trace a failed run in seconds.",
    },
  ],
};
