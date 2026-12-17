interface Result {
  success: boolean;
  message?: string;
  errors?: Record<string, string>;
}

const FAILED = 'Došlo je do pogreške prilikom obrade vašeg zahtjeva. Pokušajte ponovno kasnije.';

export function initForm() {
  const form = document.querySelector<HTMLFormElement>('#contact-form')!;
  const button = form.querySelector<HTMLButtonElement>('[type=submit]')!;
  const status = form.querySelector<HTMLElement>('.form-status')!;

  const clear = () => {
    status.textContent = '';
    form.querySelectorAll('.field-error').forEach((error) => error.remove());
    form.querySelectorAll('[aria-invalid]').forEach((field) => {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    });
  };

  const showErrors = (errors: Record<string, string>) => {
    const fields = Object.entries(errors).map(([name, message]) => {
      const field = form.elements.namedItem(name) as HTMLInputElement;
      const error = document.createElement('p');
      error.className = 'field-error';
      error.id = `error-${name}`;
      error.textContent = message;
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', error.id);
      field.after(error);
      return field;
    });
    fields[0]?.focus();
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clear();
    button.disabled = true;
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      const result: Result = await response.json();
      if (result.success) {
        status.classList.add('success');
        status.textContent = result.message!;
        form.querySelectorAll('.field, .trap').forEach((element) => element.remove());
        button.remove();
      } else if (result.errors) {
        showErrors(result.errors);
      } else {
        status.textContent = result.message ?? FAILED;
      }
    } catch {
      status.textContent = FAILED;
    } finally {
      button.disabled = false;
    }
  });
}
