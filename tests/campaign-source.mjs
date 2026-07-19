import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const sourceCampaign = readFileSync(join(root, "campaign.html"), "utf8");
const publicCampaign = readFileSync(join(root, "public", "campaign.html"), "utf8");
const campaignRoute = readFileSync(join(root, "app", "campaign", "page.jsx"), "utf8");

assert.equal(
  publicCampaign,
  sourceCampaign,
  "public/campaign.html must exactly match the attached campaign.html",
);
assert.match(campaignRoute, /src=["']\/campaign\.html["']/);
assert.doesNotMatch(campaignRoute, /const questions\s*=/);
assert.match(sourceCampaign, /START를 누르면 시작됩니다/);
