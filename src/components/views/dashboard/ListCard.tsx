import { useState } from 'react';
import type { AssociationList } from "../../../types";
import { DeleteConfirmationModal } from "../../modals/DeleteConfirmationModal";
import { computeStateBreakdown } from "../../../utils/progress";

interface ListCardProps {
  list: AssociationList;
  onPlay: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ListCard({ list, onPlay, onEdit, onDelete }: ListCardProps) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const allAssociations = list.associations || [];
  const activeAssociations = allAssociations.filter((a) => !a.isArchived);
  const breakdown = computeStateBreakdown(allAssociations);
  const learnedCount = breakdown.aprendidas;
  const totalCount = allAssociations.length;
  const canPlay = activeAssociations.length > 0;
  const achievementPercent =
    totalCount > 0 ? Math.round((learnedCount / totalCount) * 100) : 0;
  const isComplete = achievementPercent === 100;

  const handleDeleteClick = () => {
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    await onDelete(list.id);
    setIsDeleting(false);
    setShowDeleteModal(false);
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
  };

  return (
    <>
      <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition group flex flex-col">
        <div className="flex justify-between items-start gap-2 mb-3 sm:mb-4">
          <span className="bg-indigo-50 text-indigo-600 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider min-w-0 truncate">
            {list.concept}
          </span>
          <button
            onClick={handleDeleteClick}
            aria-label="Delete list"
            className="text-gray-400 hover:text-red-500 transition opacity-100 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 min-w-[40px] min-h-[40px] -mr-2 -mt-2 flex items-center justify-center shrink-0 rounded-lg"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1 truncate" title={list.name}>{list.name}</h3>
        <div className="flex items-center gap-2 mb-2">
          <p className="text-gray-500 text-sm tabular-nums">{activeAssociations.length} pairs</p>
        </div>
        <div className="flex items-center gap-2 mb-4">
          <span
            className={`text-sm font-bold tabular-nums ${isComplete ? "text-emerald-600" : "text-slate-600"}`}
          >
            {learnedCount} / {totalCount}
          </span>
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded tabular-nums ${isComplete ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}
          >
            logro {achievementPercent}%
          </span>
        </div>
        <div className="flex gap-2.5 sm:gap-3 mt-auto">
          <button
            onClick={() => onPlay(list.id)}
            disabled={!canPlay}
            className="flex-1 min-h-[44px] bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
          >
            Study
          </button>
          <button
            onClick={() => onEdit(list.id)}
            className="min-h-[44px] px-4 py-2 border border-gray-200 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
          >
            Edit
          </button>
        </div>
      </div>

      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        itemName={list.name}
        isLoading={isDeleting}
      />
    </>
  );
}