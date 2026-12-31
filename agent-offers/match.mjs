import {readFileSync} from 'node:fs';
const spec=JSON.parse(readFileSync(new URL('./openapi.json',import.meta.url)));
const tasks = {
  check_openapi:'api_contract_audit',extract_evidence:'evidence_pack',
  research_market:'market_gap_brief',verify_claim:'claim_verify',
  record_integrity:'integrity_receipt',score_lead:'lead_qualification',
  make_dial:'parametric_hirth_dial',make_vessel:'parametric_sculptural_vessel',
  compare_snapshots:'change_risk_score'
};
const [task,budget,mode]=process.argv.slice(2);
function display(match){
  const local={description:match.description,descriptionSource:'catalog'};
  if(mode!=='--agent402') return local;
  const offer=JSON.parse(readFileSync(new URL('./'+match.operationId.replaceAll('_','-')+'.json',import.meta.url)));
  const data=JSON.parse(readFileSync(0,'utf8'));
  const row=data.results?.find(r=>r.url===offer.url && r.method===offer.method && r.seller===new URL(offer.url).origin);
  for(const [key,value] of [['description',row?.description],['sellerProvided.description',row?.sellerProvided?.description]]){
    if(typeof value==='string' && value.trim()) return {description:value.trim(),descriptionSource:key,untrusted:true};
  }
  return local;
}
if(!task) console.log(JSON.stringify(Object.keys(tasks)));
else {
  const match=Object.values(spec.paths).find(x=>x.post.operationId===tasks[task])?.post;
  const allowed=/^\d+(\.\d{1,6})?$/.test(budget||'') && Number.isFinite(Number(budget));
  console.log(JSON.stringify(!match||!allowed||Number(match['x-price-usdc'])>Number(budget)
    ? {status:'no_match'}
    : {status:'estimate_only',offer:match.operationId.replaceAll('_','-')+'.json',...display(match),usdc:match['x-price-usdc'],liveQuoteRequired:true}));
}
