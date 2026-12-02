import { defineConfig, resolveAvatars, tierPresets } from "sponsorkit";

export default defineConfig({
  async onSponsorsReady(sponsors) {
    /* SyntaxFM supports on thanks.dev also */
    const syntaxfm = sponsors.find((s) => s.sponsor.login === "syntaxfm");
    if (syntaxfm) {
      syntaxfm.monthlyDollars = 25;
    }
    const existing = sponsors.find((s) => s.sponsor.login === "trybyteful");
    if (existing) {
      existing.monthlyDollars = Math.max(existing.monthlyDollars, 100);
    } else {
      const byteful = {
        sponsor: {
          type: "Organization" as const,
          login: "trybyteful",
          name: "Byteful",
          avatarUrl: "https://avatars.githubusercontent.com/u/141250689?v=4",
          linkUrl: "https://github.com/trybyteful",
        },
        monthlyDollars: 100,
      };
      await resolveAvatars([byteful], undefined);
      sponsors.push(byteful);
    }
    return sponsors;
  },
  tiers: [
    {
      title: "Past Supporters",
      monthlyDollars: -1,
      preset: tierPresets.base,
    },
    {
      title: "Backers",
      preset: tierPresets.medium,
    },
    {
      title: "Sponsors",
      monthlyDollars: 10,
      preset: tierPresets.large,
    },
    {
      title: "Silver Sponsors",
      monthlyDollars: 50,
      preset: tierPresets.xl,
    },
    {
      title: "Corporate Sponsors",
      monthlyDollars: 100,
      preset: tierPresets.xl,
    },
  ],
});
