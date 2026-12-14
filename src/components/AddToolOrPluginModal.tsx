import React, { useState, useEffect } from 'react';
import { X, Save, PlusCircle, CheckCircle2, Trash2 } from 'lucide-react';
import { ToolItem } from '../types';

export interface AddToolOrPluginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newTool: ToolItem) => void;
}

export const AddToolOrPluginModal: React.FC<AddToolOrPluginModalProps> = ({
  isOpen,
  onClose,
  onSave
}) => {
  const [category, setCategory] = useState<
    'Text & Reasoning' | 'Spreadsheets & Docs' | 'Visual & Creative' | 'Research & Notes'
  >('Text & Reasoning');
  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [features, setFeatures] = useState<string[]>([]);
  const [tempFeature, setTempFeature] = useState('');
  const [recommendedFor, setRecommendedFor] = useState<string[]>([]);

  const occupations = [
    'Strategist',
    'Creative Director',
    'Data Scientist',
    'Account Manager',
    'Media Planner',
    'Operations',
    'Copywriter',
    'Designer',
    'Technologist'
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSaveAndClose = (e: React.FormEvent) => {
    e.preventDefault();

    const formatText = (text: string) => {
      return text.match(/.{1,55}/g)?.join('\n') || text;
    };

    const newTool: ToolItem = {
      id: `tool-${Date.now()}`,
      name: name.trim(),
      tagline: formatText(tagline.trim()),
      description: formatText(description.trim()),
      category,
      agencyApproval: 'Approved Enterprise',
      iconType: 'generic',
      guideUrl: '#',
      features,
      recommendedFor
    };
    onSave(newTool);
    onClose();
  };

  if (!isOpen) return null;

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-lg surface-page border border-hairline-strong text-[13px] text-primary focus:outline-none focus:border-[var(--accent)] transition-colors';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-tool-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 animate-unslop-enter overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="surface-card rounded-[18px] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-float border border-hairline-strong relative text-primary"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-primary hover:bg-[var(--bg-raised)] transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>

        <div className="pb-4 mb-5 border-b border-hairline pr-8">
          <h3 id="add-tool-modal-title" className="text-xl font-medium tracking-[-0.02em] text-primary">
            Add tool or plugin
          </h3>
          <p className="text-xs text-secondary mt-0.5">
            Register an agency-approved tool to the directory.
          </p>
        </div>

        <form onSubmit={handleSaveAndClose} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-secondary mb-1.5">Category</label>
            <select
              value={category}
              onChange={(e) =>
                setCategory(
                  e.target.value as
                    | 'Text & Reasoning'
                    | 'Spreadsheets & Docs'
                    | 'Visual & Creative'
                    | 'Research & Notes'
                )
              }
              className={inputClass}
            >
              <option value="Text & Reasoning">Text & Reasoning</option>
              <option value="Spreadsheets & Docs">Spreadsheets & Docs</option>
              <option value="Visual & Creative">Visual & Creative</option>
              <option value="Research & Notes">Research & Notes</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-secondary mb-1.5">Tool name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Gemini Enterprise"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-secondary mb-1.5">Summary</label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              required
              placeholder="Short description of primary workflow use"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-secondary mb-1.5">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={3}
              placeholder="Explain governance, approved data scope, and agency usage."
              className={`${inputClass} resize-none`}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-secondary mb-1.5">Standout features</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={tempFeature}
                onChange={(e) => setTempFeature(e.target.value)}
                placeholder="Add a capability"
                className={`flex-1 ${inputClass}`}
              />
              <button
                type="button"
                onClick={() => {
                  if (!tempFeature.trim()) return;
                  setFeatures([...features, tempFeature.trim()]);
                  setTempFeature('');
                }}
                className="btn-primary h-10 px-3.5 rounded-lg inline-flex items-center justify-center cursor-pointer"
                aria-label="Add feature"
              >
                <PlusCircle className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
            {features.length > 0 && (
              <ul className="mt-2.5 space-y-1.5">
                {features.map((feat, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg surface-raised border border-hairline text-xs text-primary"
                  >
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" strokeWidth={1.5} />
                      <span>{feat}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setFeatures(features.filter((_, idx) => idx !== i))}
                      className="text-muted hover:text-[var(--negative)] cursor-pointer p-0.5"
                      aria-label="Remove feature"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-secondary mb-1.5">Recommended roles</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {occupations.map((occ) => (
                <label
                  key={occ}
                  className="flex items-center gap-2 px-2.5 py-2 rounded-lg surface-raised border border-hairline text-xs text-primary cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={recommendedFor.includes(occ)}
                    onChange={(e) => {
                      if (e.target.checked) setRecommendedFor([...recommendedFor, occ]);
                      else setRecommendedFor(recommendedFor.filter((r) => r !== occ));
                    }}
                    className="accent-[var(--accent)]"
                  />
                  <span>{occ}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-hairline flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary h-9 px-4 rounded-lg text-xs font-medium cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary h-9 px-4 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-4 h-4" strokeWidth={1.5} />
              <span>Save & close</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
