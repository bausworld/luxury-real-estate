const Airtable = require('airtable');

const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY })
    .base(process.env.AIRTABLE_BASE_ID);

// ── Generic helpers ───────────────────────────────────────────────────────────

const getAll = (tableName, filterFormula = '') => {
    return new Promise((resolve, reject) => {
        const records = [];
        const options = { view: 'Grid view' };
        if (filterFormula) options.filterByFormula = filterFormula;
        base(tableName).select(options).eachPage(
            (pageRecords, fetchNextPage) => {
                pageRecords.forEach(r => records.push(flattenRecord(r)));
                fetchNextPage();
            },
            err => { if (err) reject(err); else resolve(records); }
        );
    });
};

const getById = (tableName, id) =>
    new Promise((resolve, reject) =>
        base(tableName).find(id, (err, record) => {
            if (err) reject(err); else resolve(flattenRecord(record));
        })
    );

const create = (tableName, fields) =>
    new Promise((resolve, reject) =>
        base(tableName).create([{ fields }], (err, records) => {
            if (err) reject(err); else resolve(flattenRecord(records[0]));
        })
    );

const update = (tableName, id, fields) =>
    new Promise((resolve, reject) =>
        base(tableName).update([{ id, fields }], (err, records) => {
            if (err) reject(err); else resolve(flattenRecord(records[0]));
        })
    );

const destroy = (tableName, id) =>
    new Promise((resolve, reject) =>
        base(tableName).destroy([id], (err, records) => {
            if (err) reject(err); else resolve(records[0]);
        })
    );

const findOne = (tableName, filterFormula) =>
    new Promise((resolve, reject) =>
        base(tableName).select({ filterByFormula: filterFormula, maxRecords: 1 })
            .firstPage((err, records) => {
                if (err) reject(err);
                else resolve(records.length ? flattenRecord(records[0]) : null);
            })
    );

const flattenRecord = (record) => ({ id: record.id, ...record.fields });

// ── Properties ────────────────────────────────────────────────────────────────

const Properties = {
    getAll: (activeOnly = true) =>
        getAll('Properties', activeOnly ? '{IsActive}=1' : ''),
    getById: (id) => getById('Properties', id),
    create: (fields) => create('Properties', fields),
    update: (id, fields) => update('Properties', id, fields),
    delete: (id) => destroy('Properties', id)
};

// ── Leads ─────────────────────────────────────────────────────────────────────

const Leads = {
    getAll: () => getAll('Leads'),
    getById: (id) => getById('Leads', id),
    findByEmail: (email) => {
        return findOne('Leads', `{Email}="${email}"`);
    },
    create: (fields) => create('Leads', fields),
    update: (id, fields) => update('Leads', id, fields)
};

// ── Pages (GrapesJS) ──────────────────────────────────────────────────────────

const Pages = {
    getByName: (pageName) => findOne('Pages', `{PageName}="${pageName}"`),
    save: async (pageName, html, css) => {
        const existing = await Pages.getByName(pageName);
        if (existing) return update('Pages', existing.id, { HTML: html, CSS: css });
        return create('Pages', { PageName: pageName, HTML: html, CSS: css });
    }
};

// ── Settings ──────────────────────────────────────────────────────────────────

const Settings = {
    getAll: () => getAll('Settings'),
    getValue: async (key) => {
        const setting = await findOne('Settings', `{Key}="${key}"`);
        return setting?.Value || null;
    }
};

module.exports = { Properties, Leads, Pages, Settings, base };
