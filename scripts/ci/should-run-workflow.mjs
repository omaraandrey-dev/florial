import { appendFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const eventName = process.env.CI_EVENT_NAME || "";
const action = process.env.CI_EVENT_ACTION || "";
const baseSha = process.env.CI_BASE_SHA || "";
const targetSha = process.env.CI_TARGET_SHA || "";
const prNumber = process.env.CI_PR_NUMBER || "";
const repository = process.env.GITHUB_REPOSITORY || "";
const workflowFile = process.env.CI_WORKFLOW_FILE || "";
const token = process.env.GITHUB_TOKEN || "";
const pathFilters = (process.env.CI_PATH_FILTERS || "")
  .split("\n")
  .map((value) => value.trim())
  .filter(Boolean);

function git(args) {
  return execFileSync("git", args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

function changedPaths(from, to) {
  return git(["diff", "--name-only", from, to, "--", ...pathFilters])
    .split("\n")
    .filter(Boolean);
}

function latestRelevantCommit() {
  if (!baseSha || !targetSha || pathFilters.length === 0) return "";
  return git([
    "log",
    "-1",
    "--format=%H",
    baseSha + ".." + targetSha,
    "--",
    ...pathFilters,
  ]);
}

async function hasPriorRunForCommit(commitSha) {
  const validationJob = process.env.CI_VALIDATION_JOB || "";
  if (!validationJob) {
    throw new Error("CI_VALIDATION_JOB is required to verify completed validation");
  }

  const url =
    "https://api.github.com/repos/" +
    repository +
    "/actions/workflows/" +
    workflowFile +
    "/runs?event=pull_request&per_page=100";

  const headers = {
    Accept: "application/vnd.github+json",
    Authorization: "Bearer " + token,
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const response = await fetch(url, { headers });

  if (!response.ok) {
    throw new Error("GitHub Actions run lookup failed: HTTP " + response.status);
  }

  const payload = await response.json();
  const matchingRuns = (payload.workflow_runs || []).filter((run) => {
    const belongsToThisPr = (run.pull_requests || []).some(
      (pullRequest) => String(pullRequest.number) === String(prNumber),
    );
    return run.head_sha === commitSha && belongsToThisPr;
  });

  // A workflow run is reusable only when its actual expensive validation job
  // succeeded or is still running. A failed, cancelled, timed-out or skipped
  // job must never suppress a retry on a documentation-only synchronize event.
  for (const run of matchingRuns) {
    const jobsUrl =
      "https://api.github.com/repos/" +
      repository +
      "/actions/runs/" +
      run.id +
      "/jobs?per_page=100";
    const jobsResponse = await fetch(jobsUrl, { headers });
    if (!jobsResponse.ok) {
      throw new Error(
        "GitHub Actions job lookup failed for run " + run.id + ": HTTP " + jobsResponse.status,
      );
    }

    const jobsPayload = await jobsResponse.json();
    const job = (jobsPayload.jobs || []).find((item) => item.name === validationJob);
    if (
      job &&
      (job.status === "in_progress" ||
        (job.status === "completed" && job.conclusion === "success"))
    ) {
      return true;
    }
  }

  return false;
}

async function decide() {
  if (eventName === "workflow_dispatch") return true;

  if (eventName === "pull_request") {
    if (!baseSha || !targetSha || pathFilters.length === 0) return true;

    // New/reopened/Ready PRs validate their complete relevant diff.
    if (action !== "synchronize") {
      return changedPaths(baseSha, targetSha).length > 0;
    }

    // A code-bearing head commit starts validation. A docs-only update must
    // not cancel an earlier gate or repeat an existing code validation.
    const parentSha = git(["rev-parse", targetSha + "^"]);
    if (changedPaths(parentSha, targetSha).length > 0) return true;

    const runtimeSha = latestRelevantCommit();
    if (!runtimeSha) return false;

    // A batched push may end with docs commits. Run unless the latest
    // relevant code commit already has a non-cancelled run for this PR.
    return !(await hasPriorRunForCommit(runtimeSha));
  }

  if (eventName === "push") {
    const beforeSha = process.env.CI_BEFORE_SHA || "";
    if (!targetSha || pathFilters.length === 0) return true;

    if (!beforeSha || /^0+$/.test(beforeSha)) {
      return git([
        "diff-tree",
        "--no-commit-id",
        "--name-only",
        "-r",
        targetSha,
        "--",
        ...pathFilters,
      ])
        .split("\n")
        .filter(Boolean).length > 0;
    }

    return changedPaths(beforeSha, targetSha).length > 0;
  }

  return true;
}

let runValidation = true;
try {
  runValidation = await decide();
} catch (error) {
  // Fail closed: lookup problems must never suppress validation.
  console.error(
    "CI change gate could not prove validation unnecessary; running validation.",
    error,
  );
  runValidation = true;
}

const output = "run_validation=" + String(runValidation) + "\n";
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, output);
console.log(output.trim());
