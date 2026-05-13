'use client';

import { FormEvent, useEffect, useMemo, useState, type ReactElement } from 'react';
import { Modal } from '@/components/modal';
import { apiClient } from '@/lib/api-client';
import {
  AdminFormValues,
  AdminRecord,
  AdminResourceConfig,
  AdminResourceField,
} from '@/lib/admin-resource-types';

type AdminResourceManagerProps = {
  eyebrow: string;
  resources: AdminResourceConfig[];
};

function createEmptyFormValues(resource: AdminResourceConfig): AdminFormValues {
  return resource.fields.reduce<AdminFormValues>((values, field) => {
    values[field.key] = '';
    return values;
  }, {});
}

function createFormValuesFromRecord(
  resource: AdminResourceConfig,
  record: AdminRecord,
): AdminFormValues {
  return resource.fields.reduce<AdminFormValues>((values, field) => {
    const value = record[field.key];
    values[field.key] = value === null || value === undefined ? '' : String(value);
    return values;
  }, {});
}

function createPayload(resource: AdminResourceConfig, values: AdminFormValues): Record<string, unknown> {
  return resource.fields.reduce<Record<string, unknown>>((payload, field) => {
    payload[field.key] = convertFieldValue(field, values[field.key] ?? '');
    return payload;
  }, {});
}

function convertFieldValue(field: AdminResourceField, value: string): string | number | boolean | null {
  if (value.trim() === '') {
    return null;
  }
  if (field.type === 'number') {
    return Number(value);
  }
  if (field.type === 'boolean') {
    return value === 'true';
  }
  return value;
}

function formatRecordValue(value: AdminRecord[string]): string {
  if (value === null || value === undefined || value === '') {
    return '-';
  }
  return String(value);
}

function resolveForeignKeyDisplay(
  field: AdminResourceField,
  raw: AdminRecord[string],
  rowsByEndpoint: Record<string, AdminRecord[]>,
): { text: string; title?: string } {
  const spec = field.foreignKeyLookup;
  if (!spec || raw === null || raw === undefined || raw === '') {
    return { text: formatRecordValue(raw), title: undefined };
  }
  const id = typeof raw === 'number' ? raw : Number(raw);
  const titleAttr = Number.isFinite(id) ? `ID: ${id}` : undefined;
  if (!Number.isFinite(id)) {
    return { text: String(raw), title: undefined };
  }
  const rows = rowsByEndpoint[spec.endpoint] ?? [];
  const row = rows.find((item) => item.id === id);
  if (!row) {
    return { text: `Unknown ref (ID ${id})`, title: titleAttr };
  }
  return { text: spec.getLabel(row), title: titleAttr };
}

const EXAMS_RESOURCE_KEY = 'exams';
const MAX_EXAM_IMAGE_URL_DISPLAY_CHARS = 40;

function truncateImageUrlDisplay(url: string, maxChars: number): string {
  if (url.length <= maxChars) {
    return url;
  }
  return `${url.slice(0, maxChars)}.....`;
}

function isAbsoluteHttpUrl(value: string): boolean {
  return /^https?:\/\//i.test(value.trim());
}

function ExamOwnerTableCell({
  displayName,
  adminRow,
}: {
  displayName: string;
  adminRow: AdminRecord | undefined;
}): ReactElement {
  if (!adminRow) {
    return <span>{displayName}</span>;
  }
  const account = adminRow.account;
  const accountIdDisplay =
    typeof adminRow.accountId === 'number' ? String(adminRow.accountId) : '—';
  return (
    <div className="owner-cell-wrap">
      <span className="owner-cell-name">{displayName}</span>
      <div className="owner-hover-card">
        <p className="owner-hover-card-heading">Owner</p>
        <dl className="owner-hover-details">
          <dt>Full name</dt>
          <dd>{account?.name?.trim() ? account.name : '—'}</dd>
          <dt>Email</dt>
          <dd>{account?.email ? account.email : '—'}</dd>
          <dt>Admin ID</dt>
          <dd>{adminRow.id}</dd>
          <dt>Account ID</dt>
          <dd>{accountIdDisplay}</dd>
          <dt>Role</dt>
          <dd>{account?.role ? account.role : '—'}</dd>
          <dt>Profile URL</dt>
          <dd>{account?.url ? account.url : '—'}</dd>
          <dt>Created</dt>
          <dd>{adminRow.createdAt ? String(adminRow.createdAt) : '—'}</dd>
        </dl>
      </div>
    </div>
  );
}

function ExamImageUrlTableCell({ raw }: { raw: AdminRecord[string] }): ReactElement {
  if (raw === null || raw === undefined || raw === '') {
    return <>{'-'}</>;
  }
  const url = String(raw).trim();
  if (url === '') {
    return <>{'-'}</>;
  }
  const truncated = truncateImageUrlDisplay(url, MAX_EXAM_IMAGE_URL_DISPLAY_CHARS);
  const canOpen = isAbsoluteHttpUrl(url);
  const label = canOpen ? (
    <a className="image-url-link" href={url} rel="noopener noreferrer" target="_blank">
      {truncated}
    </a>
  ) : (
    <span className="image-url-text">{truncated}</span>
  );
  return (
    <div className="image-url-cell">
      {label}
      <div aria-hidden className="image-url-preview">
        <img alt="" src={url} />
      </div>
    </div>
  );
}

export function AdminResourceManager({ eyebrow, resources }: AdminResourceManagerProps) {
  const foreignKeyEndpointsKey = useMemo(
    () =>
      [...new Set(
        resources.flatMap((resource) =>
          resource.fields.flatMap((field) =>
            field.foreignKeyLookup ? [field.foreignKeyLookup.endpoint] : [],
          ),
        ),
      )].sort().join('|'),
    [resources],
  );

  const [fkRowsByEndpoint, setFkRowsByEndpoint] = useState<Record<string, AdminRecord[]>>({});
  const [activeResourceKey, setActiveResourceKey] = useState<string>(resources[0].key);
  const activeResource = useMemo(
    () => resources.find((resource) => resource.key === activeResourceKey)!,
    [activeResourceKey, resources],
  );
  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [formValues, setFormValues] = useState<AdminFormValues>(() =>
    createEmptyFormValues(activeResource),
  );
  const [editingRecordId, setEditingRecordId] = useState<number | null>(null);
  const [isRecordModalOpen, setIsRecordModalOpen] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    async function loadForeignRows(): Promise<void> {
      const endpoints = [...new Set(
        resources.flatMap((resource) =>
          resource.fields.flatMap((field) =>
            field.foreignKeyLookup ? [field.foreignKeyLookup.endpoint] : [],
          ),
        ),
      )];
      const next: Record<string, AdminRecord[]> = {};
      await Promise.all(
        endpoints.map(async (endpoint) => {
          try {
            next[endpoint] = await apiClient.get<AdminRecord[]>(endpoint);
          } catch {
            next[endpoint] = [];
          }
        }),
      );
      setFkRowsByEndpoint(next);
    }
    void loadForeignRows();
  }, [foreignKeyEndpointsKey, resources]);

  useEffect(() => {
    setFormValues(createEmptyFormValues(activeResource));
    setEditingRecordId(null);
    setIsRecordModalOpen(false);
    void fetchRecords(activeResource);
  }, [activeResource]);

  async function fetchRecords(resource: AdminResourceConfig): Promise<void> {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const response = await apiClient.get<AdminRecord[]>(resource.endpoint);
      setRecords(response);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load records');
    } finally {
      setIsLoading(false);
    }
  }

  function closeRecordModal(): void {
    setIsRecordModalOpen(false);
    setEditingRecordId(null);
    setFormValues(createEmptyFormValues(activeResource));
  }

  function openCreateModal(): void {
    setEditingRecordId(null);
    setFormValues(createEmptyFormValues(activeResource));
    setMessage('');
    setErrorMessage('');
    setIsRecordModalOpen(true);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    setMessage('');
    try {
      const payload = createPayload(activeResource, formValues);
      if (editingRecordId) {
        await apiClient.patch<AdminRecord>(
          `${activeResource.endpoint}/${editingRecordId}`,
          payload,
        );
        setMessage(`${activeResource.title} record updated`);
      } else {
        await apiClient.post<AdminRecord>(activeResource.endpoint, payload);
        setMessage(`${activeResource.title} record created`);
      }
      closeRecordModal();
      await fetchRecords(activeResource);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to save record');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete(record: AdminRecord): Promise<void> {
    setErrorMessage('');
    setMessage('');
    try {
      await apiClient.delete(`${activeResource.endpoint}/${record.id}`);
      setMessage(`${activeResource.title} record deleted`);
      await fetchRecords(activeResource);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to delete record');
    }
  }

  function handleEdit(record: AdminRecord): void {
    setEditingRecordId(record.id);
    setFormValues(createFormValuesFromRecord(activeResource, record));
    setMessage('');
    setErrorMessage('');
    setIsRecordModalOpen(true);
  }

  const modalTitle: string =
    editingRecordId !== null ? `Edit ${activeResource.title}` : `Create ${activeResource.title}`;

  return (
    <div className="metadata-layout">
      <section className="resource-tabs" aria-label={`${eyebrow} resources`}>
        {resources.map((resource) => (
          <button
            className={resource.key === activeResourceKey ? 'tab-button active' : 'tab-button'}
            key={resource.key}
            onClick={() => setActiveResourceKey(resource.key)}
            type="button"
          >
            {resource.title}
          </button>
        ))}
      </section>
      <section className="hero-panel">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{activeResource.title}</h2>
        <p className="muted-text">{activeResource.description}</p>
      </section>
      {message ? <p className="success-text">{message}</p> : null}
      {errorMessage && !isRecordModalOpen ? <p className="error-text">{errorMessage}</p> : null}

      <div className="table-card">
        <div className="table-header">
          <h3>Records</h3>
          <div className="table-actions">
            <button className="primary-button" onClick={openCreateModal} type="button">
              Add record
            </button>
            <button
              className="secondary-button"
              disabled={isLoading}
              onClick={() => fetchRecords(activeResource)}
              type="button"
            >
              Refresh
            </button>
          </div>
        </div>
        {isLoading ? (
          <p className="muted-text">Loading records...</p>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  {activeResource.fields.map((field) => (
                    <th key={field.key}>{field.label}</th>
                  ))}
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.id}>
                    <td>
                      <span className="fk-cell" title={`ID: ${record.id}`}>
                        {record.id}
                      </span>
                    </td>
                    {activeResource.fields.map((field) => {
                      const raw = record[field.key];
                      if (activeResource.key === EXAMS_RESOURCE_KEY && field.key === 'ownerId') {
                        const resolved = resolveForeignKeyDisplay(field, raw, fkRowsByEndpoint);
                        const spec = field.foreignKeyLookup;
                        const ownerId = typeof raw === 'number' ? raw : Number(raw);
                        const adminRow =
                          spec && Number.isFinite(ownerId)
                            ? (fkRowsByEndpoint[spec.endpoint] ?? []).find(
                                (item) => item.id === ownerId,
                              )
                            : undefined;
                        return (
                          <td key={field.key}>
                            <ExamOwnerTableCell adminRow={adminRow} displayName={resolved.text} />
                          </td>
                        );
                      }
                      if (activeResource.key === EXAMS_RESOURCE_KEY && field.key === 'image') {
                        return (
                          <td key={field.key}>
                            <ExamImageUrlTableCell raw={raw} />
                          </td>
                        );
                      }
                      const resolved = resolveForeignKeyDisplay(field, raw, fkRowsByEndpoint);
                      return (
                        <td key={field.key}>
                          {field.foreignKeyLookup && resolved.title !== undefined ? (
                            <span className="fk-cell" title={resolved.title}>
                              {resolved.text}
                            </span>
                          ) : (
                            resolved.text
                          )}
                        </td>
                      );
                    })}
                    <td>
                      <div className="table-actions">
                        <button className="secondary-button" onClick={() => handleEdit(record)} type="button">
                          Edit
                        </button>
                        <button className="danger-button" onClick={() => handleDelete(record)} type="button">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {records.length === 0 ? (
                  <tr>
                    <td colSpan={activeResource.fields.length + 2}>No records yet.</td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal isOpen={isRecordModalOpen} onClose={closeRecordModal} title={modalTitle}>
        <form className="form-card" onSubmit={handleSubmit}>
          {activeResource.fields.map((field) => {
            const lookup = field.foreignKeyLookup;
            return (
              <label key={field.key}>
                {field.label}
                {field.type === 'boolean' ? (
                  <select
                    onChange={(event) =>
                      setFormValues((currentValues) => ({
                        ...currentValues,
                        [field.key]: event.target.value,
                      }))
                    }
                    value={formValues[field.key] ?? ''}
                  >
                    <option value="">No value</option>
                    <option value="true">True</option>
                    <option value="false">False</option>
                  </select>
                ) : lookup ? (
                  <select
                    onChange={(event) =>
                      setFormValues((currentValues) => ({
                        ...currentValues,
                        [field.key]: event.target.value,
                      }))
                    }
                    value={formValues[field.key] ?? ''}
                  >
                    <option value="">No value</option>
                    {(fkRowsByEndpoint[lookup.endpoint] ?? [])
                      .slice()
                      .sort((first, second) => first.id - second.id)
                      .map((row) => (
                        <option key={row.id} title={`ID: ${row.id}`} value={row.id}>
                          {lookup.getLabel(row)}
                        </option>
                      ))}
                  </select>
                ) : (
                  <input
                    onChange={(event) =>
                      setFormValues((currentValues) => ({
                        ...currentValues,
                        [field.key]: event.target.value,
                      }))
                    }
                    placeholder={field.placeholder}
                    type={field.type}
                    value={formValues[field.key] ?? ''}
                  />
                )}
              </label>
            );
          })}
          <div className="button-row">
            <button className="primary-button" disabled={isSubmitting} type="submit">
              {isSubmitting ? 'Saving...' : editingRecordId ? 'Update' : 'Create'}
            </button>
            <button className="secondary-button" onClick={closeRecordModal} type="button">
              Cancel
            </button>
          </div>
          {errorMessage && isRecordModalOpen ? <p className="error-text">{errorMessage}</p> : null}
        </form>
      </Modal>
    </div>
  );
}
