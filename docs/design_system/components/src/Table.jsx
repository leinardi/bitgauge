/*
 * This file is part of BitGauge.
 *
 * Copyright (c) 2026 Roberto Leinardi
 *
 * BitGauge is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * BitGauge is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with BitGauge.  If not, see <http://www.gnu.org/licenses/>.
 */

import React from 'react';
import { Icon } from './Icon.jsx';
// Table — the one definition of `.tbl` markup. Simple tables pass columns + rows; richer ones (History results,
// Compare, Result-detail data tables) use the per-column hooks: `head` (custom header content), `headProps`
// (attributes for the <th>: style, scope, aria-sort), `cellProps(row)` (attributes for the cell), `render(row)`
// (cell content) and `rowHeader` (the cell is a <th scope="row">). `rowProps(row, i)` adds attributes to a row;
// `groups` renders the groups in one <tbody>, each under a row whose cell is a column header spanning the table.
// Sortable columns: give a column `sort` ('none' | 'ascending' | 'descending'); its header becomes a button that calls
// `onSort(column)`, the <th> gets aria-sort, and the sorted column shows a chevron.
export function Table({ columns, rows = [], groups, selected = [], onRowClick, onSort, flip = false, label, fixed = false, className, style, rowProps }) {
  const cls = 'tbl' + (flip ? ' flip' : '') + (className ? ' ' + className : '');
  const tStyle = fixed ? Object.assign({ tableLayout: 'fixed' }, style) : style;
  const head = <thead><tr>{columns.map((c, j) => {
    const hp = c.headProps || {};
    const st = c.width ? Object.assign({ width: c.width }, hp.style) : hp.style;
    const text = c.head !== undefined ? c.head : c.label;
    const on = c.sort === 'ascending' || c.sort === 'descending';
    const content = c.sort ? <button type="button" className="sort" onClick={onSort ? () => onSort(c) : undefined}>{text}{on ? <Icon name={c.sort === 'ascending' ? 'chevron-up' : 'chevron-down'} size={12} stroke={2} /> : null}</button> : text;
    return <th key={c.key ?? j} aria-sort={c.sort} {...hp} className={c.num ? 'num' : hp.className} style={st}>{content}</th>;
  })}</tr></thead>;
  const row = (r, i) => {
    const rp = rowProps ? rowProps(r, i) : {};
    const id = r && r.id !== undefined ? r.id : i;
    const rc = [rp.className, onRowClick ? 'rowlink' : '', selected.includes(id) ? 'sel' : ''].filter(Boolean).join(' ');
    return <tr key={r && r.id !== undefined ? r.id : i} {...rp} className={rc || undefined} onClick={onRowClick ? () => onRowClick(r) : rp.onClick}>
      {columns.map((c, j) => {
        const cp = c.cellProps ? c.cellProps(r, i) : {};
        const content = c.render ? c.render(r, i) : r[c.key];
        if (c.rowHeader) return <th key={c.key ?? j} scope="row" {...cp}>{content}</th>;
        return <td key={c.key ?? j} data-label={typeof c.label === 'string' ? c.label : undefined} {...cp} className={c.num ? 'num' + (cp.className ? ' ' + cp.className : '') : cp.className}>{content}</td>;
      })}
    </tr>;
  };
  const bodies = groups
    ? <tbody>{groups.map((g, gi) => <React.Fragment key={g.key ?? gi}><tr><th colSpan={columns.length} scope="colgroup" {...(g.headProps || {})}>{g.label}</th></tr>{(g.rows || []).map(row)}</React.Fragment>)}</tbody>
    : <tbody>{rows.map(row)}</tbody>;
  return <table className={cls} aria-label={label} style={tStyle}>{head}{bodies}</table>;
}
