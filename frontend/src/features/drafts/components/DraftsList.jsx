import React from 'react';

export default function DraftsList({ items = [] }) {
  if (!items.length) return <div>No drafts.</div>;
  return (
    <ul>
      {items.map((it, idx) => (
        <li key={it.id || idx}>{it.name || it.Title || 'Untitled'}</li>
      ))}
    </ul>
  );
}
