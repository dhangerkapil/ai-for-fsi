import sources from '../src/data/sources.json' with { type: 'json' };

for (const [name, { revision, exclude }] of Object.entries(sources)) {
  if (!/^[a-z][a-z0-9-]*$/.test(name) || !/^[a-f0-9]{40}$/.test(revision)) {
    throw new Error(`Invalid source record: ${name}`);
  }
  const url = `https://api.github.com/repos/dhangerkapil/${name}/commits/main`;
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(20000) });
  if (!response.ok) {
    console.error(`Could not verify ${name}: HTTP ${response.status}. Review manually.`);
    process.exitCode = 1;
    continue;
  }
  const { sha } = await response.json();
  if (!/^[a-f0-9]{40}$/.test(sha)) throw new Error(`No commit SHA returned for ${name}`);
  const message = revision === sha ? 'unchanged' : `review ${revision.slice(0, 8)} -> ${sha.slice(0, 8)}`;
  console.log(`${name}: ${message}${exclude ? ' (excluded)' : ''}`);
}
