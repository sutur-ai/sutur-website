import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { SUPPORT_PHONES, telHref } from '../../lib/contact';
import styles from './Legal.module.css';

export const COMPANY = 'Sutur Inc.';
export const ADDRESS = '1755 Highway 24 East, Vittoria, ON N0E 1W0, Canada';
export const SUPPORT_EMAIL = 'g.cronkwright@sutur.ai';

export function Mail() {
  return <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;
}

export function Phones() {
  return <>{SUPPORT_PHONES.map((phone, index) => <Fragment key={phone}>{index > 0 ? ' · ' : null}<a className="nowrap" href={telHref(phone)}>{phone}</a></Fragment>)}</>;
}

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return <div className="sx"><main className={`wrap ${styles.page}`}>
    <Link className={styles.home} href="/">← Sutur home</Link>
    <article className={styles.text}>
      <h1>{title}</h1>
      {children}
    </article>
  </main></div>;
}

export function Table({ head, rows }: { head: [string, string]; rows: [ReactNode, ReactNode][] }) {
  return <table className={styles.table}>
    <thead><tr><th scope="col">{head[0]}</th><th scope="col">{head[1]}</th></tr></thead>
    <tbody>{rows.map((row, index) => <tr key={index}><td>{row[0]}</td><td>{row[1]}</td></tr>)}</tbody>
  </table>;
}
