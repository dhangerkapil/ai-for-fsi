import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownToLine, ArrowLeftRight, ArrowRight, ArrowUpRight, BookOpen, Calculator, Check,
  ChevronDown, CircleAlert, CircleCheck, CircleHelp, ClipboardCopy, Code2, FileSearch, Link2, MessageSquareText,
  Printer, RotateCcw, ScanText, UserRound,
} from 'lucide-react';
import { sectors, type CaseFile } from '../data/cases';
import { base, caseUrl, learn, workshopUrl } from '../lib/routes';
import { draftPrompt, evaluationSet, makeBrief, reviewSteps, type Lesson } from '../lib/brief';

interface Props {
  item: CaseFile;
  siblings: Pick<CaseFile, 'id' | 'sector' | 'topic' | 'title'>[];
  related: Lesson[];
}

function DraftExample({ item, changed }: Pick<Props, 'item'> & { changed: boolean }) {
  const example = draftPrompt(item, changed);
  const [status, setStatus] = useState('');
  const field = useRef<HTMLTextAreaElement>(null);

  async function copyExample() {
    try {
      await navigator.clipboard.writeText(example);
      setStatus('Prompt copied');
    } catch {
      field.current?.select();
      setStatus('Copy the selected prompt manually.');
    }
  }

  return (
    <details className="challenge experiment">
      <summary><Code2 size={20}/><span><strong>Try this case in Microsoft Foundry.</strong> Start with a draft, not an action.</span><span className="reveal">View prompt</span><ChevronDown size={18}/></summary>
      <div>
        <p>Use the current synthetic file in an approved test environment. The rule result is supplied. Check whether the draft cites the right evidence and leaves unsupported conclusions open.</p>
        <textarea ref={field} readOnly value={example} aria-label="Example prompt with synthetic inputs" rows={10}/>
        <div className="prompt-buttons">
          <button className="button secondary" type="button" onClick={copyExample}><ClipboardCopy size={17}/> Copy prompt</button>
          <span role="status">{status}</span>
          <a className="text-link" href={learn.evaluate}>Evaluate in Foundry <ArrowUpRight size={15}/></a>
        </div>
        <p>For a repeatable comparison, use the <a href="#test-set">test set below</a>. Send only the input to your model. When drafting is unavailable, bypass the model and check the manual handoff.</p>
      </div>
    </details>
  );
}

function Architecture({ item, changed }: Pick<Props, 'item'> & { changed: boolean }) {
  const [step, setStep] = useState(1);
  const stages = [
    { icon: ScanText, label: 'Read', owner: 'Authorized sources', body: `Use read-only copies of ${item.evidence.map((line) => line.label.toLowerCase()).join(', ')}. Keep the record ID, version and source excerpt together. Omit any record the reviewer cannot see.` },
    { icon: Calculator, label: 'Check', owner: 'Deterministic rule', body: item.rule },
    { icon: MessageSquareText, label: 'Draft', owner: 'Optional AI assistance', body: item.assist },
    { icon: UserRound, label: 'Decide', owner: item.owner, body: item.limit },
  ];
  const current = stages[step];
  const state = changed ? item.changed : item.original;
  return (
    <section id="architecture" className="guide-section" aria-labelledby="design-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Architecture · {item.topic}</p>
          <h2 id="design-title">Where AI fits</h2>
        </div>
        <p>Follow the handoff from source to reviewer. This is an illustrative design, not a running model.</p>
      </div>
      <div className="flow card">
        <div className="flow-buttons" role="group" aria-label="Explore the architecture">
          {stages.map(({ icon: Icon, label }, index) => (
            <button key={label} type="button" aria-pressed={index === step} aria-controls="step-detail" onClick={() => setStep(index)}>
              <Icon size={21}/><span>{label}</span><span className="step-number">0{index + 1}</span>
              {index !== stages.length - 1 && <ArrowRight className="connector" size={18}/>}
            </button>
          ))}
        </div>
        <div className="flow-body">
          <div id="step-detail" aria-live="polite">
            <h3>{current.owner}</h3>
            <p>{current.body}</p>
            <p className="current-result">
              {step === 0 && <><strong>Source lines:</strong> {item.evidence.map((line, index) => `E${index+1} ${line.label}: ${changed && line.alternate ? line.alternate : line.value}`).join(' · ')}</>}
              {step === 1 && <><strong>In this file:</strong> {state.note}</>}
              {step === 2 && <><strong>Illustrative draft:</strong> “{state.note} {state.next}”</>}
              {step === 3 && <><strong>Next action:</strong> {state.next}</>}
            </p>
          </div>
          <div className="alternative">
            <p className="label">Compare without AI</p>
            <p>{item.baseline} Keep it if drafting adds review work or hides errors.</p>
            <a className="text-link" href={learn.choose}>Choose a Foundry capability <ArrowUpRight size={15}/></a>
          </div>
        </div>
      </div>
      <details className="challenge">
        <summary><CircleHelp size={20}/><span><strong>Check the draft.</strong> “{item.trap}”</span><span className="reveal">Check evidence</span><ChevronDown size={18}/></summary>
        <p><strong>Unsupported.</strong> {item.correction}</p>
      </details>
      <DraftExample key={String(changed)} item={item} changed={changed}/>
    </section>
  );
}

function estimate(values: string[]) {
  if (values.some((value) => !value)) return '';
  const [files, before, after] = values.map(Number);
  if (!Number.isInteger(files) || files < 1 || files > 1e7 || [before, after].some((n) => !Number.isFinite(n) || n < 0.01 || n > 1e5)) {
    return 'invalid';
  }
  const hours = files * (before - after) / 60;
  const magnitude = Math.abs(hours);
  const display = magnitude < 0.1 ? 'Less than 0.1' : magnitude.toLocaleString('en-US', { maximumFractionDigits: 1 });
  return `${files.toLocaleString('en-US')} files/month at ${before} vs ${after} min/file: ${hours === 0 ? 'no change in reviewer time.' : `${display} ${magnitude === 1 ? 'hour' : 'hours'} ${hours > 0 ? 'less' : 'more'} review per month.`}`;
}

function CaseDesk({ item, siblings, related }: Props) {
  const steps = reviewSteps(item);
  const [checks, setChecks] = useState(() => steps.map(() => false));
  const [storageNotice, setStorageNotice] = useState('');
  const [changed, setChanged] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [times, setTimes] = useState(['', '', '']);
  const [copy, setCopy] = useState('');
  const [manualLink, setManualLink] = useState('');
  const menu = useRef<HTMLDetailsElement>(null);
  const storageKey = `fsi:pilot:v1:${item.id}`;
  const result = changed ? item.changed : item.original;
  const target = item.evidence.find((line) => line.alternate)!;
  const openCount = checks.filter((value) => !value).length;
  const time = estimate(times);
  const downloadName = `${item.id}-${changed ? 'changed' : 'original'}-brief.md`;

  useEffect(() => {
    const sync = () => setChanged(new URLSearchParams(location.search).get('fact') === 'changed');
    sync();
    window.addEventListener('popstate', sync);
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved !== null) {
        const parsed: unknown = JSON.parse(saved);
        if (!Array.isArray(parsed) || parsed.length !== checks.length || parsed.some((v) => typeof v !== 'boolean')) {
          throw new Error('Unrecognized saved review');
        }
        setChecks(parsed);
      }
    } catch (error) {
      console.warn('Could not load the pilot checklist.', error);
      setStorageNotice('Saved progress is unavailable. Download a brief to keep your review.');
    }
    return () => window.removeEventListener('popstate', sync);
  }, [storageKey, checks.length]);

  function updateReview(next: boolean[]) {
    setChecks(next);
    try {
      if (next.some(Boolean)) localStorage.setItem(storageKey, JSON.stringify(next));
      else localStorage.removeItem(storageKey);
      setStorageNotice('');
    } catch (error) {
      console.warn('Could not save the pilot checklist.', error);
      setStorageNotice('Browser storage is unavailable. Download a brief to keep your review.');
    }
  }

  function permalink() {
    const url = new URL(caseUrl(item), location.origin);
    if (changed) url.searchParams.set('fact', 'changed');
    return url.href;
  }

  function toggle() {
    const url = new URL(location.href);
    if (changed) url.searchParams.delete('fact');
    else url.searchParams.set('fact', 'changed');
    history.replaceState(history.state, '', url);
    setChanged(!changed);
    setSelected(null);
    setCopy('');
    setManualLink('');
    if (matchMedia('(max-width: 740px)').matches) {
      requestAnimationFrame(() => document.querySelector('.export-row')?.scrollIntoView({ block: 'nearest' }));
    }
  }

  function download() {
    const text = makeBrief(item, changed, checks, related, permalink(), time === 'invalid' ? '' : time);
    saveFile(text, downloadName, 'text/markdown');
  }

  function saveFile(text: string, name: string, type: string) {
    const url = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  async function share() {
    const url = permalink();
    try {
      await navigator.clipboard.writeText(url);
      setCopy('Case link copied');
      setTimeout(() => setCopy(''), 2400);
    } catch {
      setManualLink(url);
      setCopy('Copy the link below');
    }
  }

  function showLine(index: number) {
    setSelected(index === selected ? null : index);
    document.getElementById(`evidence-${index}`)?.scrollIntoView({ block: 'nearest' });
  }

  return <>
    <article className={`case-file card${changed ? ' changed' : ''}`} aria-labelledby="case-title">
      <div className="case-head">
        <div>
          <p className="case-id"><span>Case {siblings.findIndex((other) => other.id === item.id) + 1} of {siblings.length}</span><i/>{item.topic}</p>
          <h2 id="case-title">{item.title}</h2>
          <p className="intro">{item.intro}</p>
        </div>
        <details ref={menu} className="case-picker"
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false; }}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && menu.current) {
              menu.current.open = false;
              menu.current.querySelector('summary')?.focus();
            }
          }}>
          <summary>Switch case <ChevronDown size={16}/></summary>
          <div>
            <p className="label">{sectors[item.sector]}</p>
            {siblings.map((other) => <a key={other.id} href={`${caseUrl(other)}#cases`} aria-current={other.id === item.id ? 'page' : undefined}>
              {other.topic}{other.id === item.id && <Check size={16}/>}
            </a>)}
          </div>
        </details>
      </div>
      <div className="case-columns">
        <div className="records">
          <div className="row-label"><h3 className="label">Source records</h3><span>Synthetic data</span></div>
          {item.evidence.map((line, i) => (
            <div id={`evidence-${i}`} className={`record${selected === i ? ' selected' : ''}`} key={line.label}>
              <span className="source-id">E{i + 1}</span>
              <div><strong>{line.label}</strong><span>{line.detail}</span></div>
              <span className="record-value">{changed && line.alternate ? <><del>{line.value}</del><ins>{line.alternate}</ins></> : line.value}</span>
            </div>
          ))}
          <div className="change-control">
            <button type="button" className="button primary" onClick={toggle} aria-controls="finding">
              {changed ? <RotateCcw size={17}/> : <ArrowLeftRight size={18}/>}
              {changed ? 'Reset the case' : 'Change one fact'}
            </button>
            <span>{changed ? target.alternate : target.value} <ArrowRight size={14}/> {changed ? target.value : target.alternate}</span>
          </div>
        </div>
        <div className="finding">
          <div className="row-label">
            <h3 className="label">Review note</h3>
            <div className="citations" aria-label="Highlight supporting records">
              {item.evidence.map((line, i) => <button type="button" key={i} title={`Highlight ${line.label}`} aria-label={`Highlight E${i+1}: ${line.label}`} aria-pressed={selected === i} onClick={() => showLine(i)}>E{i+1}</button>)}
            </div>
          </div>
          <div id="finding" role="status" aria-atomic="true">
            <h3>{changed ? <CircleAlert size={23}/> : ['insurance', 'card-dispute'].includes(item.id) ? <FileSearch size={23}/> : <CircleCheck size={23}/>}{result.title}</h3>
            <p>{result.note}</p>
            <p className="owner"><strong>{item.owner}:</strong> {result.next}</p>
          </div>
          <div className="export-row">
            <button type="button" className="button secondary" onClick={download}><ArrowDownToLine size={18}/>Download brief</button>
            <button type="button" className="icon-button" onClick={() => window.print()} aria-label="Print case brief" title="Print case brief"><Printer size={19}/></button>
            <button type="button" className="icon-button" onClick={share} aria-label="Copy case link" title="Copy case link">{copy === 'Case link copied' ? <Check size={19}/> : <Link2 size={19}/>}</button>
            <span role="status">{copy}</span>
          </div>
          {manualLink && <input readOnly className="manual-link" aria-label="Case link" value={manualLink} onFocus={(e) => e.target.select()} />}
        </div>
      </div>
    </article>
    <Architecture item={item} changed={changed}/>
    <section className="guide-section" id="pilot-review" aria-labelledby="pilot-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Pilot review · {item.topic}</p>
          <h2 id="pilot-title">What would block a pilot?</h2>
        </div>
        <p>Mark only what you have evidence for. Checks are saved for this case on this device, not shared in the link.</p>
      </div>
      <div className="review-grid card">
        <div className="checklist">
          <div className="row-label">
            <h3 aria-live="polite">{openCount ? `${openCount} open ${openCount === 1 ? 'item' : 'items'}` : 'Checklist complete, not an approval'}</h3>
            <button type="button" className="text-link" onClick={() => updateReview(steps.map(() => false))}>Clear checks</button>
          </div>
          {steps.map((step, i) => (
            <label key={step.title}>
              <input type="checkbox" checked={checks[i]} onChange={(e) => updateReview(checks.map((value, j) => j === i ? e.target.checked : value))}/>
              <span><strong>{step.title}</strong><span>{step.task}</span></span>
            </label>
          ))}
          {storageNotice && <p role="status">{storageNotice}</p>}
        </div>
        <div className="pilot-plan">
          <p className="label">Measure the difference</p>
          <h3>Does the draft help the reviewer?</h3>
          <p>{item.metric}</p>
          <details>
            <summary>Estimate reviewer time <ChevronDown size={16}/></summary>
            <p>Use hypothetical numbers. Include verification and corrections in the assisted time. The brief includes your estimate.</p>
            {['Files per month', 'Current min / file', 'Assisted min / file'].map((label, i) => (
              <label key={label}>{label}<input type="number" inputMode={i === 0 ? 'numeric' : 'decimal'} min={i === 0 ? 1 : 0.01} max={i === 0 ? 1e7 : 1e5} step={i === 0 ? 1 : 'any'} value={times[i]}
                onChange={(e) => setTimes(times.map((value, j) => i === j ? e.target.value : value))} /></label>
            ))}
            <output>{time === 'invalid' ? 'Use positive values and a whole number of files within the input limits.' : time}</output>
            <p>Time difference = files × (current − assisted) ÷ 60. This excludes model and platform costs. <a href={workshopUrl('usage-metering')}>Measure cost per reviewed case</a>.</p>
          </details>
          <button type="button" className="button primary" onClick={download}><ArrowDownToLine size={17}/>Download pilot brief</button>
          <small>Editable Markdown with the current facts, open items, estimates and stop conditions.</small>
          <div className="test-set" id="test-set">
            <button type="button" className="text-link" onClick={() => saveFile(evaluationSet(item), `${item.id}-test-set.jsonl`, 'application/x-ndjson')}>
              <ArrowDownToLine size={17}/>Get 4 synthetic test cases
            </button>
            <small>JSONL with separate inputs and answer keys: original, changed, missing source and unavailable draft. Keep the answer key out of the prompt.</small>
          </div>
        </div>
      </div>
    </section>
    <section className="guide-section related" aria-labelledby="resources-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Related work</p>
          <h2 id="resources-title">Try the pattern</h2>
        </div>
        <a className="text-link" href={`${base}workshops/?industry=${item.sector}`}>All {sectors[item.sector]} resources <ArrowRight size={16}/></a>
      </div>
      <p>These exercises teach parts of the workflow. They do not implement this case end to end.</p>
      <div className="lesson-links">
        {related.map((lesson) => <a key={lesson.href} href={lesson.href}>
          <BookOpen size={23}/><span><span className="label">{lesson.kind}</span><strong>{lesson.title}</strong></span><ArrowRight size={19}/>
        </a>)}
      </div>
      {item.reference && <p className="reference">{item.reference.context} <a href={item.reference.url}>{item.reference.title} <ArrowUpRight size={14}/></a></p>}
      <div className="more-cases">
        <span className="label">More in {sectors[item.sector]}</span>
        {siblings.filter((other) => other.id !== item.id).map((other) => <a href={`${caseUrl(other)}#cases`} key={other.id}>{other.topic} <ArrowRight size={15}/></a>)}
      </div>
    </section>
    <section className="print-brief">
      <h1>{item.output}</h1>
      <p>{sectors[item.sector]} / {item.topic} / {changed ? 'Changed fact' : 'Original file'} / Synthetic case</p>
      <h2>{item.title}</h2>
      <p>{item.intro}</p>
      {item.evidence.map((line, i) => <p key={line.label}><b>E{i+1} · {line.label}</b> · {line.detail}: {changed && line.alternate ? `${line.alternate} (was ${line.value})` : line.value}</p>)}
      <h2>{result.title}</h2>
      <p>{result.note}</p><p><b>{item.owner}:</b> {result.next}</p>
      <h2>Pilot proposal</h2>
      <p><b>Rule:</b> {item.rule}</p><p><b>Assistance:</b> {item.assist}</p><p><b>Authority:</b> {item.limit}</p>
      <p><b>Measure:</b> {item.metric} {time !== 'invalid' && time}</p>
      <h2>Review before a pilot</h2>
      {steps.map((entry, i) => <p key={entry.title}><b>{checks[i] ? '[x]' : '[ ]'} {entry.title}:</b> {entry.task}</p>)}
      <p>Threshold: _______________ Reviewer: _______________ Date: _______________</p>
      <p>Educational case only. Not a deployment approval. {item.id} v1</p>
      <a href={caseUrl(item) + (changed ? '?fact=changed' : '')}>Open the case and source links</a>
    </section>
  </>;
}

export default CaseDesk;
