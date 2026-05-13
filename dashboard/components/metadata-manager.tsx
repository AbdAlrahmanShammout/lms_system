'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Modal } from '@/components/modal';
import { apiClient } from '@/lib/api-client';
import {
  MetadataFormValues,
  MetadataRecord,
  MetadataResourceConfig,
  metadataResources,
} from '@/lib/metadata-types';

function createEmptyFormValues(resource: MetadataResourceConfig): MetadataFormValues {
  return resource.fields.reduce<MetadataFormValues>((values, field) => {
    values[field.key] = '';
    return values;
  }, {});
}

function createFormValuesFromRecord(
  resource: MetadataResourceConfig,
  record: MetadataRecord,
): MetadataFormValues {
  return resource.fields.reduce<MetadataFormValues>((values, field) => {
    const value = record[field.key];
    values[field.key] = value === null || value === undefined ? '' : String(value);
    return values;
  }, {});
}

export function MetadataManager() {
  const [activeResourceKey, setActiveResourceKey] = useState(metadataResources[0].key);
  const activeResource = useMemo(
    () => metadataResources.find((resource) => resource.key === activeResourceKey)!,
    [activeResourceKey],
  );
  const [records, setRecords] = useState<MetadataRecord[]>([]);
  const [formValues, setFormValues] = useState<MetadataFormValues>(() =>
    createEmptyFormValues(activeResource),
  );
  const [editingRecordId, setEditingRecordId] = useState<number | null>(null);
  const [isRecordModalOpen, setIsRecordModalOpen] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    setFormValues(createEmptyFormValues(activeResource));
    setEditingRecordId(null);
    setIsRecordModalOpen(false);
    void fetchRecords(activeResource);
  }, [activeResource]);

  async function fetchRecords(resource: MetadataResourceConfig): Promise<void> {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const response = await apiClient.get<MetadataRecord[]>(resource.endpoint);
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
      if (editingRecordId) {
        await apiClient.patch<MetadataRecord>(
          `${activeResource.endpoint}/${editingRecordId}`,
          formValues,
        );
        setMessage(`${activeResource.title} record updated`);
      } else {
        await apiClient.post<MetadataRecord>(activeResource.endpoint, formValues);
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

  async function handleDelete(record: MetadataRecord): Promise<void> {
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

  function handleEdit(record: MetadataRecord): void {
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
      <section className="resource-tabs" aria-label="Metadata resources">
        {metadataResources.map((resource) => (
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
        <p className="eyebrow">Admin metadata</p>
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
                    <td>{record.id}</td>
                    {activeResource.fields.map((field) => (
                      <td key={field.key}>{record[field.key] ?? '-'}</td>
                    ))}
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
          {activeResource.fields.map((field) => (
            <label key={field.key}>
              {field.label}
              <input
                onChange={(event) =>
                  setFormValues((currentValues) => ({
                    ...currentValues,
                    [field.key]: event.target.value,
                  }))
                }
                placeholder={field.placeholder}
                type="text"
                value={formValues[field.key] ?? ''}
              />
            </label>
          ))}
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
