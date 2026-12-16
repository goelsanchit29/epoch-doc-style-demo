// assemble: cold open + chapters, the title as card n=0
{ const base = cardK; cardK = (ctx, t, c) => c.n === 0 ? titleCard(ctx, t, c) : base(ctx, t, c); }
finishPlan(); SHOTS[0].start = 0;
