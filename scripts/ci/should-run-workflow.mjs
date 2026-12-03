import { appendFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
const eventName=process.env.CI_EVENT_NAME||"", action=process.env.CI_EVENT_ACTION||"", baseSha=process.env.CI_BASE_SHA||"", targetSha=process.env.CI_TARGET_SHA||"", prNumber=process.env.CI_PR_NUMBER||"", repo=process.env.GITHUB_REPOSITORY||"", workflowFile=process.env.CI_WORKFLOW_FILE||"", token=process.env.GITHUB_TOKEN||"";
const pathFilters=(process.env.CI_PATH_FILTERS||"").split("\n").map(v=>v.trim()).filter(Boolean);
function git(args){return execFileSync("git",args,{encoding:"utf8",stdio:["ignore","pipe","pipe"]}).trim();}
function changedPaths(from,to){return git(["diff","--name-only",from,to,"--",...pathFilters]).split("\n").filter(Boolean);}
function latestRelevantCommit(){if(!baseSha||!targetSha||!pathFilters.length)return "";return git(["log","-1","--format=%H",baseSha+".."+targetSha,"--",...pathFilters]);}
async function hasPriorRunForCommit(sha){
 const url="https://api.github.com/repos/"+repo+"/actions/workflows/"+workflowFile+"/runs?event=pull_request&per_page=100";
 const response=await fetch(url,{headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+token,"X-GitHub-Api-Version":"2022-11-28"}});
 if(!response.ok)throw new Error("GitHub Actions run lookup failed: HTTP "+response.status);
 const data=await response.json();
 return (data.workflow_runs||[]).some(r=>r.head_sha===sha&&(r.pull_requests||[]).some(p=>String(p.number)===String(prNumber)));
}
async function decide(){
 if(eventName==="workflow_dispatch")return true;
 if(eventName==="pull_request"){
  if(!baseSha||!targetSha||!pathFilters.length)return true;
  if(action!=="synchronize")return changedPaths(baseSha,targetSha).length>0;
  const parent=git(["rev-parse",targetSha+"^"]);
  if(changedPaths(parent,targetSha).length>0)return true;
  const runtimeSha=latestRelevantCommit();
  if(!runtimeSha)return false;
  return !(await hasPriorRunForCommit(runtimeSha));
 }
 if(eventName==="push"){
  const before=process.env.CI_BEFORE_SHA||"";
  if(!targetSha||!pathFilters.length)return true;
  if(!before||/^0+$/.test(before))return git(["diff-tree","--no-commit-id","--name-only","-r",targetSha,"--",...pathFilters]).split("\n").filter(Boolean).length>0;
  return changedPaths(before,targetSha).length>0;
 }
 return true;
}
let run=true;try{run=await decide();}catch(e){console.error("CI change gate could not prove validation unnecessary; running validation.",e);run=true;}
const output="run_validation="+String(run)+"\n";if(process.env.GITHUB_OUTPUT)appendFileSync(process.env.GITHUB_OUTPUT,output);console.log(output.trim());
