"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { getMotionState } from "@/lib/motion-preference";
import { SITE, whatsappUrl } from "@/lib/site";
import { STARTING_PRICES, formatPrice } from "@/lib/prices";
import {
  LIMITS, MAX_WHATSAPP_URL, DRAFT_KEY, DRAFT_TTL, initialData,
  buildMessage, parseDraft, parseFormat, reachableStep, validateAll, validateStep, formatLabels,
  type BriefingData, type BriefingErrors,
} from "@/lib/briefing";

type FieldProps = {
  name: keyof typeof LIMITS; label: string; value: string; placeholder: string;
  rows?: number; error?: string; disabled?: boolean; onChange: (value: string) => void;
};
function Field({ name, label, value, placeholder, rows, error, disabled, onChange }: FieldProps) {
  const common = {
    id: name, value, placeholder, disabled, maxLength: LIMITS[name],
    "aria-invalid": Boolean(error),
    "aria-describedby": `${name}-hint${error ? ` ${name}-error` : ""}`,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(event.target.value),
  };
  return (
    <div className="briefing-field">
      <label htmlFor={name}>{label}</label>
      {rows ? <textarea {...common} rows={rows} /> : <input {...common} type="text" autoComplete="organization" />}
      <p id={`${name}-hint`} className="form-note field-hint">Até {LIMITS[name]} caracteres.</p>
      {error && <p id={`${name}-error`} className="form-error" role="alert">{error}</p>}
    </div>
  );
}

export function ProjectBriefing() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState<"forward" | "back">();
  const [data, setData] = useState<BriefingData>(initialData);
  const [errors, setErrors] = useState<BriefingErrors>({});
  const [referencesOpen, setReferencesOpen] = useState(false);
  const [saveDraft, setSaveDraft] = useState(false);
  const [ready, setReady] = useState(false);
  const [draftStatus, setDraftStatus] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [expiresAt, setExpiresAt] = useState(0);
  const [confirmClear, setConfirmClear] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const restoredDraftRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const routerStateRef = useRef<object | null>(null);
  const goingBackRef = useRef(false);

  useEffect(() => {
    // Next.js keeps its own data in history.state and reloads the page on an entry without it.
    routerStateRef.current = window.history.state;
    const requestedFormat = parseFormat(new URLSearchParams(window.location.search).get("formato"));
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      const draft = parseDraft(raw);
      if (draft) {
        const restored = { ...draft.data, format: requestedFormat || draft.data.format };
        // Skip the first save only when nothing changed: a new format in the URL must reach the draft.
        restoredDraftRef.current = restored.format === draft.data.format;
        setData(restored); setStep(draft.step); setSaveDraft(true);
        setExpiresAt(draft.expiresAt); setReferencesOpen(Boolean(restored.references));
        setDraftStatus("Rascunho recuperado nesta aba.");
      } else {
        if (raw) { sessionStorage.removeItem(DRAFT_KEY); setDraftStatus("O rascunho anterior expirou ou não pôde ser recuperado."); }
        setData({ ...initialData, format: requestedFormat });
      }
    } catch {
      setData({ ...initialData, format: requestedFormat });
      setDraftStatus("O navegador não permite guardar rascunhos. Você pode continuar sem salvar.");
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !saveDraft) return;
    if (restoredDraftRef.current) { restoredDraftRef.current = false; return; }
    try {
      const expiry = Date.now() + DRAFT_TTL;
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ version: 1, expiresAt: expiry, step, data }));
      setExpiresAt(expiry);
      setDraftStatus("Rascunho salvo nesta aba.");
    } catch {
      setSaveDraft(false);
      setDraftStatus("Não foi possível guardar o rascunho. As respostas continuam nesta página.");
    }
  }, [data, step, saveDraft, ready]);

  useEffect(() => {
    if (!saveDraft || !expiresAt) return;
    const timer = window.setTimeout(() => {
      try { sessionStorage.removeItem(DRAFT_KEY); } catch { /* Storage may be blocked after opt-in. */ }
      setSaveDraft(false);
      setDraftStatus("O rascunho salvo expirou. As respostas abertas nesta página continuam disponíveis.");
    }, Math.max(0, expiresAt - Date.now()));
    return () => window.clearTimeout(timer);
  }, [saveDraft, expiresAt]);

  useEffect(() => { if (ready) headingRef.current?.focus({ preventScroll: true }); }, [step, ready]);

  // Each step starts at the top, so the browser must not restore the previous step's scroll.
  useEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => { window.history.scrollRestoration = previous; };
  }, []);

  // Every step is a history entry, so the browser's (and the phone's) back button returns to the
  // previous step instead of leaving the page and losing the answers.
  useEffect(() => {
    function onPopState(event: PopStateEvent) {
      goingBackRef.current = false;
      const wanted: unknown = event.state?.briefingStep;
      if (typeof wanted === "number") moveTo(reachableStep(data, wanted));
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  });

  function update<K extends keyof BriefingData>(key: K, value: BriefingData[K]) {
    setData((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setCopyStatus(""); setConfirmClear(false);
  }
  // Every step change goes through here, so the heading enters from the side it came from.
  function goToStep(nextStep: number) {
    if (nextStep === step) return;
    setDirection(nextStep > step ? "forward" : "back");
    setStep(nextStep);
  }
  function focusInvalid() {
    requestAnimationFrame(() => containerRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
  }
  function validate(all = false) {
    const found = all ? validateAll(data) : validateStep(data, step);
    setErrors(found);
    if (!Object.keys(found).length) return true;
    if (found.businessName || found.businessDescription) goToStep(1);
    else if (found.goal) goToStep(2);
    focusInvalid();
    return false;
  }
  function moveTo(nextStep: number) {
    goToStep(nextStep);
    setErrors({}); setCopyStatus(""); setConfirmClear(false);
    if (nextStep === 3 && data.references) setReferencesOpen(true);
    window.scrollTo({ top: 0, behavior: getMotionState().enabled ? "smooth" : "instant" });
  }
  function next(event: FormEvent) {
    event.preventDefault();
    if (step === 3 || !validate()) return;
    // An entry made by a "#" link has no state of its own; fall back to the router's.
    const state = window.history.state ?? routerStateRef.current;
    window.history.replaceState({ ...state, briefingStep: step, briefingBack: window.history.state?.briefingBack === true }, "");
    window.history.pushState({ ...state, briefingStep: step + 1, briefingBack: true }, "");
    moveTo(step + 1);
  }
  function back() {
    if (goingBackRef.current) return; // back() is asynchronous: a double tap would leave the page.
    // Only walk the history when the entry behind is the previous step (a restored draft has none).
    if (window.history.state?.briefingStep === step && window.history.state.briefingBack) {
      goingBackRef.current = true;
      window.history.back();
    } else moveTo(step - 1);
  }
  function toggleDraft(enabled: boolean) {
    setSaveDraft(enabled);
    // Drop the previous deadline: a past one would expire the draft again as soon as it is turned on.
    setExpiresAt(0);
    if (!enabled) {
      try { sessionStorage.removeItem(DRAFT_KEY); } catch { /* In-memory answers remain usable. */ }
      setDraftStatus("Rascunho salvo removido. As respostas permanecem apenas nesta página.");
    }
  }
  function clearDraft() {
    if (!confirmClear) { setConfirmClear(true); return; }
    setConfirmClear(false);
    try { sessionStorage.removeItem(DRAFT_KEY); } catch { /* No persistence is required for the form. */ }
    setSaveDraft(false); setData(initialData); goToStep(1); setErrors({});
    setReferencesOpen(false); setSummaryOpen(false); setCopyStatus("");
    setDraftStatus("Respostas e rascunho apagados.");
  }

  const message = buildMessage(data);
  const contact = whatsappUrl(message);
  const complete = !Object.keys(validateAll(data)).length;
  const tooLong = contact.length > MAX_WHATSAPP_URL;
  async function copyMessage() {
    if (!validate(true)) return;
    try {
      await navigator.clipboard.writeText(message);
      setCopyStatus("Mensagem copiada. Cole na conversa com Gabriel.");
    } catch {
      setSummaryOpen(true);
      setCopyStatus("A cópia automática não está disponível. Selecione o texto no resumo e copie manualmente.");
      requestAnimationFrame(() => { messageRef.current?.focus(); messageRef.current?.select(); });
    }
  }

  return (
    <div ref={containerRef} className="briefing-card">
      <div className="briefing-progress">
        <div className="briefing-progress-meta"><span>Seu projeto</span><span aria-hidden="true">0{step} / 03</span></div>
        <div className="progress-track" role="progressbar" aria-label="Progresso do briefing" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step} aria-valuetext={`Etapa ${step} de 3`}><span style={{ transform: `scaleX(${step / 3})` }} /></div>
      </div>
      {data.format && <p className="briefing-choice"><strong>{formatLabels[data.format]}</strong>{`, a partir de ${formatPrice(STARTING_PRICES[data.format])}. Valor final e escopo combinados antes do início.`}</p>}
      <form className="briefing-form" onSubmit={next} noValidate>
        {step === 1 && <>
          <div key={step} className="question-heading step-enter" data-direction={direction}><span>01</span><div>
            <h1 ref={headingRef} tabIndex={-1}>Qual é o seu negócio?</h1>
          </div></div>
          <Field name="businessName" label="Nome do negócio" value={data.businessName} placeholder="Ex.: Bella Eventos" error={errors.businessName} disabled={!ready} onChange={(v) => update("businessName", v)} />
          <Field name="businessDescription" label="O que vocês fazem?" value={data.businessDescription} placeholder="Ex.: Alugamos um espaço para aniversários, casamentos e eventos corporativos." rows={5} error={errors.businessDescription} disabled={!ready} onChange={(v) => update("businessDescription", v)} />
          <div className="form-actions single"><button className="button button-primary" type="submit" disabled={!ready}>Continuar</button></div>
        </>}
        {step === 2 && <>
          <div key={step} className="question-heading step-enter" data-direction={direction}><span>02</span><div>
            <h1 ref={headingRef} tabIndex={-1}>O que você quer com o site?</h1>
          </div></div>
          <Field name="goal" label="Objetivo principal" value={data.goal} placeholder="Ex.: Quero receber pedidos de orçamento pelo WhatsApp e apresentar os serviços da empresa." rows={7} error={errors.goal} onChange={(v) => update("goal", v)} />
          <div className="form-actions">
            <button className="button button-secondary" type="button" onClick={back}>Voltar</button>
            <button className="button button-primary" type="submit">Continuar</button>
          </div>
        </>}
        {step === 3 && <>
          <div key={step} className="question-heading step-enter" data-direction={direction}><span>03</span><div>
            <h1 ref={headingRef} tabIndex={-1}>Logo e referências.</h1>
            <p>Compartilhe sites com o estilo que você procura.</p>
          </div></div>
          <fieldset><legend>Você já possui uma logo?</legend>
            <div className="radio-grid">
              <label className={`radio-option${data.hasLogo === "sim" ? " selected" : ""}`}>
                <input type="radio" name="logo" value="sim" checked={data.hasLogo === "sim"} aria-invalid={Boolean(errors.hasLogo)} aria-describedby={errors.hasLogo ? "hasLogo-error" : undefined} onChange={() => update("hasLogo", "sim")} /><span>Sim, já tenho</span>
              </label>
              <label className={`radio-option${data.hasLogo === "nao" ? " selected" : ""}`}>
                <input type="radio" name="logo" value="nao" checked={data.hasLogo === "nao"} aria-invalid={Boolean(errors.hasLogo)} aria-describedby={errors.hasLogo ? "hasLogo-error" : undefined} onChange={() => update("hasLogo", "nao")} /><span>Ainda não</span>
              </label>
            </div>
            {errors.hasLogo && <p id="hasLogo-error" className="form-error" role="alert">{errors.hasLogo}</p>}
          </fieldset>
          <div className="briefing-references">
            <button className="references-toggle" type="button" aria-expanded={referencesOpen} aria-controls="reference-fields" onClick={() => setReferencesOpen((open) => !open)}>Sites de referência <span className="optional">opcional</span></button>
            <div id="reference-fields" hidden={!referencesOpen}>
              <Field name="references" label="Links de referência" value={data.references} placeholder="Cole os links aqui, um por linha." rows={5} error={errors.references} onChange={(v) => update("references", v)} />
            </div>
          </div>
          <p className="form-note">Se tiver logo, envie na conversa do WhatsApp.</p>
          <details className="briefing-summary" open={summaryOpen} onToggle={(event) => setSummaryOpen(event.currentTarget.open)}>
            <summary>Revisar mensagem</summary>
            <label htmlFor="briefing-message">Mensagem</label>
            <textarea id="briefing-message" ref={messageRef} rows={10} readOnly value={message} />
          </details>
          {tooLong && <p className="form-error" role="alert">O texto ficou longo para o link do WhatsApp. Reduza as respostas ou copie a mensagem e cole na conversa.</p>}
          <div className="form-actions">
            <button className="button button-secondary" type="button" onClick={back}>Voltar</button>
            {complete && !tooLong ? <a className="button button-primary" href={contact} target="_blank" rel="noreferrer" onClick={(event) => { if (!validate(true)) event.preventDefault(); }}>Abrir mensagem no WhatsApp</a>
              : <button className="button button-primary" type="button" disabled={complete && tooLong} onClick={() => validate(true)}>Abrir mensagem no WhatsApp</button>}
          </div>
          <button className="button button-secondary briefing-copy" type="button" onClick={copyMessage}>Copiar mensagem</button>
          <p className="form-note" role="status">{copyStatus}</p>
          <p className="form-note">O WhatsApp não abriu? Copie a mensagem e procure Gabriel pelo número <a href={whatsappUrl("Olá, Gabriel! Gostaria de conversar sobre meu projeto.")} target="_blank" rel="noreferrer">{SITE.whatsappDisplay}</a>.</p>
        </>}
      </form>
      <div className="briefing-draft">
        <label className="draft-choice"><input type="checkbox" checked={saveDraft} disabled={!ready} onChange={(event) => toggleDraft(event.target.checked)} /> Guardar rascunho nesta aba</label>
        <p className="form-note">Válido por até 2 horas sem alterações. Sem rascunho, recarregar apaga as respostas.</p>
        <p className="form-note" role="status">{confirmClear ? "Isso apaga todas as respostas e não pode ser desfeito." : draftStatus}</p>
        <button className="editorial-link" type="button" onClick={clearDraft}>{confirmClear ? "Confirmar e apagar tudo" : "Apagar respostas e rascunho"}</button>
      </div>
    </div>
  );
}
