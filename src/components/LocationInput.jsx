import { useEffect, useId, useState } from 'react';
import { suggestLocations } from '../api';

const MIN_CHARS = 3;
const DEBOUNCE_MS = 350;

/**
 * Autocomplete field. `selected` is the chosen { label, lat, lon } (or null);
 * `onSelect` is called with a place when one is picked and with null when the user edits the text.
 */
export default function LocationInput({ label, placeholder, selected, onSelect }) {
  const listId = useId();
  const [text, setText] = useState(selected?.label ?? '');
  const [options, setOptions] = useState([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [status, setStatus] = useState('idle'); // idle | loading | empty | error
  const [errorMessage, setErrorMessage] = useState('');
  const [touched, setTouched] = useState(false);

  // Debounced search; the previous request is aborted whenever the text changes.
  useEffect(() => {
    if (selected || text.trim().length < MIN_CHARS) {
      setOptions([]);
      setStatus('idle');
      return undefined;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setStatus('loading');
      setErrorMessage('');
      try {
        const results = await suggestLocations(text.trim(), controller.signal);
        setOptions(results);
        setActive(-1);
        setStatus(results.length ? 'idle' : 'empty');
        setOpen(true);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setStatus('error');
          setErrorMessage(err.message);
        }
      }
    }, DEBOUNCE_MS);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [text, selected]);

  function handleChange(event) {
    setText(event.target.value);
    if (selected) onSelect(null);
  }

  function choose(place) {
    setText(place.label);
    onSelect(place);
    setOpen(false);
  }

  function clear() {
    setText('');
    onSelect(null);
    setOptions([]);
    setOpen(false);
  }

  function handleKeyDown(event) {
    if (!open || !options.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((i) => (i + 1) % options.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => (i <= 0 ? options.length - 1 : i - 1));
    } else if (event.key === 'Enter' && active >= 0) {
      event.preventDefault();
      choose(options[active]);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  const showHint = touched && !selected && !open && text.trim().length > 0;

  return (
    <div className="relative">
      <label className="label-text">{label}</label>
      <div className="relative mt-1.5">
        <input
          required
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          autoComplete="off"
          className={`input-field mt-0 pr-9 ${
            selected ? 'border-emerald-400/60 bg-emerald-50/40' : ''
          }`}
          placeholder={placeholder}
          value={text}
          onChange={handleChange}
          onFocus={() => options.length && setOpen(true)}
          onBlur={() => {
            setOpen(false);
            setTouched(true);
          }}
          onKeyDown={handleKeyDown}
        />
        {text ? (
          <button
            type="button"
            aria-label={`Clear ${label}`}
            onClick={clear}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-secondary/50 transition hover:bg-primary/5 hover:text-secondary"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        ) : null}
      </div>

      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-[1100] mt-1.5 max-h-60 w-full overflow-auto rounded-xl border border-primary/8 bg-white py-1 shadow-card"
        >
          {options.map((place, index) => (
            <li
              key={`${place.label}-${index}`}
              role="option"
              aria-selected={index === active}
              onMouseDown={(event) => {
                event.preventDefault();
                choose(place);
              }}
              onMouseEnter={() => setActive(index)}
              className={`cursor-pointer px-3.5 py-2.5 text-sm ${
                index === active ? 'bg-cream text-primary' : 'text-secondary hover:bg-surface'
              }`}
            >
              {place.label}
            </li>
          ))}
          {status === 'empty' && (
            <li className="px-3.5 py-2.5 text-sm text-secondary/70">No places found. Try a city or address.</li>
          )}
        </ul>
      )}

      {status === 'loading' && <p className="mt-1.5 text-xs text-secondary/70">Searching…</p>}
      {status === 'error' && <p className="mt-1.5 text-xs text-red-600">{errorMessage}</p>}
      {showHint && status !== 'error' && (
        <p className="mt-1.5 text-xs text-red-600">Pick a place from the suggestions.</p>
      )}
    </div>
  );
}
