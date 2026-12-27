// Browser-only Markdown download shared by the readiness self-check and the review pack: the file is built in the page
// and saved through a Blob URL, so nothing is sent over the network.
export function downloadMarkdown(filename: string, text: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/markdown' }));
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}
