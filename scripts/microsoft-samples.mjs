// The official Microsoft GitHub samples that were verified (brief/learn-sources-v3.json, source_type "sample", W43 to
// W57). Beyond the 12 approved dhangerkapil repositories, these exact URLs (origin + path, no deeper path) are the only
// GitHub links the site may carry. scripts/sync-data.mjs keeps them in the Go deeper lists and scripts/validate.mjs
// allows them in both link checks.
export const microsoftSamples = new Set([
  'https://github.com/Azure-Samples/AI-Gateway',
  'https://github.com/Azure-Samples/microsoft-foundry-baseline',
  'https://github.com/Azure-Samples/claude',
  'https://github.com/Azure-Samples/azure-search-openai-demo',
  'https://github.com/Azure-Samples/azure-ai-content-understanding-python',
  'https://github.com/microsoft/agent-framework/tree/main/python/samples/03-workflows',
  'https://github.com/microsoft/finops-toolkit',
  'https://github.com/microsoft/ai-agent-evals',
  'https://github.com/Azure/azure-sdk-for-python/tree/main/sdk/translation/azure-ai-translation-document/samples',
  'https://github.com/Azure/azure-sdk-for-python/tree/main/sdk/ai/azure-ai-projects/samples/finetuning',
  'https://github.com/Azure/azure-sdk-for-python/tree/main/sdk/ai/azure-ai-projects/samples/evaluations',
  'https://github.com/Azure-Samples/azd-ai-starter-basic',
  'https://github.com/Azure/azure-policy',
  'https://github.com/Azure-Samples/AI-Gateway/tree/main/labs/finops-framework',
  'https://github.com/Azure/azure-search-vector-samples',
]);

// True only for an exact allowlisted sample URL (a trailing slash is tolerated; query and fragment are ignored).
export function isMicrosoftSample(href) {
  let url;
  try { url = new URL(href); } catch { return false; }
  if (url.protocol !== 'https:' || url.hostname !== 'github.com' || url.username || url.password) return false;
  return microsoftSamples.has(url.origin + url.pathname.replace(/\/$/, ''));
}
