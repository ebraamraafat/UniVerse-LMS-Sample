import React, { useEffect, useState } from 'react';
export const modal = (m) => window.dispatchEvent(new CustomEvent('uv:modal', { detail: m }));
const read = (k) => { try { return JSON.parse(localStorage.getItem('uv-' + k)) || [] } catch { return [] } };
const write = (k, v) => { try { localStorage.setItem('uv-' + k, JSON.stringify(v)) } catch {} window.dispatchEvent(new Event('uv:data')) };
export const add = (k, v) => write(k, [{ ...v, id: Date.now() }, ...read(k)]);
export const flip = (k, v) => write(k, read(k).includes(v) ? read(k).filter(x => x !== v) : [...read(k), v]);
export function useItems(k) { const [, tick] = useState(0); useEffect(() => { const f = () => tick(n => n + 1); window.addEventListener('uv:data', f); return () => window.removeEventListener('uv:data', f) }, []); return read(k) }
export function download(name, rows) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.join(',')).join('\n')], { type: 'text/plain' })); a.download = name; a.click() }
export function form(title, fields, key, notify, extra = {}) { modal({ title, fields, save: v => { add(key, { ...extra, ...v }); notify('Saved (preview, this browser only).') } }) }
export function ModalHost() {
  const [m, set] = useState(null);
  useEffect(() => { const f = e => set(e.detail); window.addEventListener('uv:modal', f); return () => window.removeEventListener('uv:modal', f) }, []);
  if (!m) return null;
  const submit = e => { e.preventDefault(); const v = {}; new FormData(e.target).forEach((x, n) => v[n] = x instanceof File ? x.name : x); m.save?.(v); set(null) };
  return <div className="modal-backdrop" onClick={() => set(null)}><form className="submission-dialog" onClick={e => e.stopPropagation()} onSubmit={submit}><h2>{m.title}</h2>
    {m.lines?.map(l => <p key={l}>{l}</p>)}
    {m.fields?.map(f => { const [name, type = 'text'] = f.split(':'); return <label className="submission-comments" key={name}>{name}{type === 'area' ? <textarea name={name} rows="3" required /> : <input name={name} type={type} required={type !== 'file'} />}</label> })}
    <div className="submission-actions"><button type="button" className="btn secondary" onClick={() => set(null)}>Close</button>{m.save && <button type="submit" className="btn primary">Save</button>}</div></form></div>;
}
export function Added({ k, title }) { const items = useItems(k); return items.length ? <section className="panel"><h3>{title}</h3>{items.map(({ id, ...v }) => <p key={id}>{Object.values(v).filter(Boolean).join(' · ')}</p>)}</section> : null }
