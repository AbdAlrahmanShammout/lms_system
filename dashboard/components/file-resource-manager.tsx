'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Modal } from '@/components/modal';
import { TableCellPopover } from '@/components/table-cell-popover';
import { apiClient } from '@/lib/api-client';
import { AdminRecord, FileResourceConfig } from '@/lib/admin-resource-types';

type FileResourceManagerProps = {
  resources: FileResourceConfig[];
};

function formatRecordValue(value: AdminRecord[string]): string {
  if (value === null || value === undefined || value === '') {
    return '-';
  }

  return String(value);
}

function getFilePath(record: AdminRecord): string | null {
  const path = record.path;
  if (typeof path !== 'string' || path.trim() === '') {
    return null;
  }

  return path;
}

function resolveParentDisplay(
  resource: FileResourceConfig,
  raw: AdminRecord[string],
  rowsByEndpoint: Record<string, AdminRecord[]>,
): { text: string; title?: string } {
  const lookup = resource.parentForeignKeyLookup;
  if (!lookup || raw === null || raw === undefined || raw === '') {
    return { text: formatRecordValue(raw) };
  }
  const id = typeof raw === 'number' ? raw : Number(raw);
  const titleAttr = Number.isFinite(id) ? `ID: ${id}` : undefined;
  if (!Number.isFinite(id)) {
    return { text: String(raw) };
  }
  const rows = rowsByEndpoint[lookup.endpoint] ?? [];
  const row = rows.find((item) => item.id === id);
  if (!row) {
    return { text: `Unknown ref (ID ${id})`, title: titleAttr };
  }

  return { text: lookup.getLabel(row), title: titleAttr };
}

export function FileResourceManager({ resources }: FileResourceManagerProps) {
  const parentLookupKey = useMemo(
    () =>
      [...new Set(
        resources
          .map((resource) => resource.parentForeignKeyLookup?.endpoint)
          .filter((endpoint): endpoint is string => typeof endpoint === 'string'),
      )].sort().join('|'),
    [resources],
  );

  const [fkRowsByEndpoint, setFkRowsByEndpoint] = useState<Record<string, AdminRecord[]>>({});
  const [recordsByEndpoint, setRecordsByEndpoint] = useState<Record<string, AdminRecord[]>>({});
  const [parentValues, setParentValues] = useState<Record<string, string>>({});
  const [filesByEndpoint, setFilesByEndpoint] = useState<Record<string, File | null>>({});
  const [message, setMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeUploadEndpoint, setActiveUploadEndpoint] = useState<string | null>(null);
  const activeUploadResource = useMemo(
    () => resources.find((resource) => resource.endpoint === activeUploadEndpoint) ?? null,
    [activeUploadEndpoint, resources],
  );

  useEffect(() => {
    async function loadParents(): Promise<void> {
      const endpoints = [...new Set(
        resources
          .map((resource) => resource.parentForeignKeyLookup?.endpoint)
          .filter((endpoint): endpoint is string => typeof endpoint === 'string'),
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

    void loadParents();
  }, [parentLookupKey, resources]);

  async function fetchAllRecords(): Promise<void> {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const responses = await Promise.all(
        resources.map(async (resource) => ({
          endpoint: resource.endpoint,
          records: await apiClient.get<AdminRecord[]>(resource.endpoint),
        })),
      );
      setRecordsByEndpoint(
        responses.reduce<Record<string, AdminRecord[]>>((acc, entry) => {
          acc[entry.endpoint] = entry.records;

          return acc;
        }, {}),
      );
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to load files');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void fetchAllRecords();
  }, []);

  async function handleUpload(
    event: FormEvent<HTMLFormElement>,
    resource: FileResourceConfig,
  ): Promise<void> {
    event.preventDefault();
    setErrorMessage('');
    setMessage('');
    const file = filesByEndpoint[resource.endpoint];
    const parentValue = parentValues[resource.endpoint] ?? '';
    if (!file || parentValue.trim() === '') {
      setErrorMessage(`Choose a file and select ${resource.parentLabel}.`);

      return;
    }
    try {
      const formData = new FormData();
      formData.append(resource.parentKey, parentValue);
      formData.append('file', file);
      await apiClient.postForm<AdminRecord>(`${resource.endpoint}/upload`, formData);
      setMessage(`${resource.title} upload completed`);
      setParentValues((currentValues) => ({ ...currentValues, [resource.endpoint]: '' }));
      setFilesByEndpoint((currentFiles) => ({ ...currentFiles, [resource.endpoint]: null }));
      setActiveUploadEndpoint(null);
      await fetchAllRecords();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to upload file');
    }
  }

  async function handleDelete(resource: FileResourceConfig, record: AdminRecord): Promise<void> {
    setErrorMessage('');
    setMessage('');
    try {
      await apiClient.delete(`${resource.endpoint}/${record.id}`);
      setMessage(`${resource.title} record deleted`);
      await fetchAllRecords();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to delete file');
    }
  }

  function handleCloseUpload(): void {
    setActiveUploadEndpoint(null);
  }

  const activeParentLookup = activeUploadResource?.parentForeignKeyLookup;
  const activeParentRows = activeParentLookup
    ? fkRowsByEndpoint[activeParentLookup.endpoint] ?? []
    : [];

  return (
    <section className="file-grid">
      {resources.map((resource) => {
        const records = recordsByEndpoint[resource.endpoint] ?? [];
        const parentLookup = resource.parentForeignKeyLookup;

        return (
          <div className="table-card" key={resource.endpoint}>
            <div className="table-header">
              <div>
                <h3>{resource.title}</h3>
                <p className="muted-text">{resource.description}</p>
              </div>
              <div className="table-actions">
                <button className="primary-button" onClick={() => setActiveUploadEndpoint(resource.endpoint)} type="button">
                  Upload file
                </button>
                <button
                  className="secondary-button"
                  disabled={isLoading}
                  onClick={fetchAllRecords}
                  type="button"
                >
                  Refresh
                </button>
              </div>
            </div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>{resource.parentLabel}</th>
                    <th>Path</th>
                    <th>Preview</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((record) => {
                    const parentDisp = resolveParentDisplay(
                      resource,
                      record[resource.parentKey],
                      fkRowsByEndpoint,
                    );
                    const filePath = getFilePath(record);
                    const fileUrl = filePath ? apiClient.createFileUrl(filePath) : null;

                    const pathFull: string = formatRecordValue(record.path);
                    const parentFull: string = [parentDisp.text, parentDisp.title]
                      .filter((part) => part !== undefined && part !== '')
                      .join(' · ');
                    return (
                      <tr key={record.id}>
                        <td>
                          <TableCellPopover fullText={`ID: ${record.id}`}>
                            <span className="fk-cell">{record.id}</span>
                          </TableCellPopover>
                        </td>
                        <td>
                          <TableCellPopover fullText={parentFull}>
                            {parentLookup && parentDisp.title !== undefined ? (
                              <span className="fk-cell">{parentDisp.text}</span>
                            ) : (
                              parentDisp.text
                            )}
                          </TableCellPopover>
                        </td>
                        <td>
                          <TableCellPopover fullText={pathFull}>{pathFull}</TableCellPopover>
                        </td>
                        <td>
                          {fileUrl ? (
                            <TableCellPopover fullText={fileUrl}>
                              <a className="inline-link" href={fileUrl} rel="noreferrer" target="_blank">
                                Preview
                              </a>
                            </TableCellPopover>
                          ) : (
                            '-'
                          )}
                        </td>
                        <td>
                          <button className="danger-button" onClick={() => handleDelete(resource, record)} type="button">
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {records.length === 0 ? (
                    <tr>
                      <td colSpan={5}>No files yet.</td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
      <Modal
        isOpen={activeUploadResource !== null}
        onClose={handleCloseUpload}
        title={activeUploadResource ? `Upload ${activeUploadResource.title}` : 'Upload file'}
      >
        {activeUploadResource ? (
          <form className="form-card" onSubmit={(event) => handleUpload(event, activeUploadResource)}>
            <label>
              {activeUploadResource.parentLabel}
              {activeParentLookup ? (
                <select
                  onChange={(event) =>
                    setParentValues((currentValues) => ({
                      ...currentValues,
                      [activeUploadResource.endpoint]: event.target.value,
                    }))
                  }
                  value={parentValues[activeUploadResource.endpoint] ?? ''}
                >
                  <option value="">Select...</option>
                  {activeParentRows
                    .slice()
                    .sort((first, second) => first.id - second.id)
                    .map((row) => (
                      <option key={row.id} title={`ID: ${row.id}`} value={row.id}>
                        {activeParentLookup.getLabel(row)}
                      </option>
                    ))}
                </select>
              ) : (
                <input
                  onChange={(event) =>
                    setParentValues((currentValues) => ({
                      ...currentValues,
                      [activeUploadResource.endpoint]: event.target.value,
                    }))
                  }
                  placeholder={activeUploadResource.parentPlaceholder}
                  type="number"
                  value={parentValues[activeUploadResource.endpoint] ?? ''}
                />
              )}
            </label>
            <label>
              File
              <input
                onChange={(event) =>
                  setFilesByEndpoint((currentFiles) => ({
                    ...currentFiles,
                    [activeUploadResource.endpoint]: event.target.files?.[0] ?? null,
                  }))
                }
                type="file"
              />
            </label>
            <div className="button-row">
              <button className="primary-button" type="submit">
                Upload
              </button>
              <button className="secondary-button" onClick={handleCloseUpload} type="button">
                Cancel
              </button>
            </div>
          </form>
        ) : null}
      </Modal>
      {message ? <p className="success-text">{message}</p> : null}
      {errorMessage ? <p className="error-text">{errorMessage}</p> : null}
    </section>
  );
}
