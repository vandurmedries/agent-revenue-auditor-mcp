import {readFileSync} from 'node:fs';
const spec=JSON.parse(readFileSync(new URL('./openapi.json',import.meta.url)));
const tasks = {
  check_openapi:'api_contract_audit',extract_evidence:'evidence_pack',
  research_market:'market_gap_brief',verify_claim:'claim_verify',
  record_integrity:'integrity_receipt',score_lead:'lead_qualification',
  make_dial:'parametric_hirth_dial',make_vessel:'parametric_sculptural_vessel',
  compare_snapshots:'change_risk_score'
};
const [task,budget]=process.argv.slice(2);
if(!task) console.log(JSON.stringify(Object.keys(tasks)));
else {
  const match=Object.values(spec.paths).find(x=>x.post.operationId===tasks[task])?.post;
  const allowed=/^\d+(\.\d{1,6})?$/.test(budget||'') && Number.isFinite(Number(budget));
  console.log(JSON.stringify(!match||!allowed||Number(match['x-price-usdc'])>Number(budget)
    ? {status:'no_match'}
    : {status:'estimate_only',offer:match.operationId.replaceAll('_','-')+'.json',usdc:match['x-price-usdc'],liveQuoteRequired:true}));
}
