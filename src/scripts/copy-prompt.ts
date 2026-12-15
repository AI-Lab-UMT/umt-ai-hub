/**
 * Copying a prompt, shared by the prompt card of the units (CopyPrompt) and the "Kopjo" button
 * of the core prompts (CopyButton): the label says "U kopjua", or "Kopjojeni me dorë" when the
 * browser refuses, and goes back after a moment. The button has the class `done` meanwhile.
 */
interface CopyOptions {
  button: HTMLButtonElement;
  label: Element;
  text: () => string;
  /** How long the result stays, in ms. */
  duration: number;
  /** A live region that announces the result to screen readers. */
  status?: Element | null;
}

export function bindCopy({ button, label, text, duration, status }: CopyOptions) {
  const idle = label.textContent;
  let timer: number | undefined;
  button.addEventListener('click', async () => {
    let copied = true;
    try {
      await navigator.clipboard.writeText(text());
    } catch {
      copied = false;
    }
    const result = copied ? 'U kopjua' : 'Kopjojeni me dorë';
    label.textContent = result;
    if (status) status.textContent = result;
    button.classList.add('done');
    button.classList.toggle('failed', !copied);
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      label.textContent = idle;
      if (status) status.textContent = '';
      button.classList.remove('done', 'failed');
    }, duration);
  });
}
