import { useState } from 'react';
import { DEFAULT_TAGS } from '../utils/constants';
import styles from './TagInput.module.css';

/**
 * Выбор тегов фильма: готовые пастельные "чипсы" + возможность
 * ввести и добавить собственный тег по Enter.
 */
export default function TagInput({ value, onChange }) {
  const [draft, setDraft] = useState('');
  const allSuggestions = Array.from(new Set([...DEFAULT_TAGS, ...value]));

  function toggleTag(tag) {
    if (value.includes(tag)) {
      onChange(value.filter((t) => t !== tag));
    } else {
      onChange([...value, tag]);
    }
  }

  function addCustomTag(e) {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    if (!value.includes(trimmed)) {
      onChange([...value, trimmed]);
    }
    setDraft('');
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.chips}>
        {allSuggestions.map((tag) => (
          <button
            type="button"
            key={tag}
            className={`${styles.chip} ${value.includes(tag) ? styles.chipActive : ''}`}
            onClick={() => toggleTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
      <form className={styles.addRow} onSubmit={addCustomTag}>
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Свой тег и Enter…"
          className={styles.input}
        />
        <button type="submit" className={styles.addButton} disabled={!draft.trim()}>
          Добавить
        </button>
      </form>
    </div>
  );
}
