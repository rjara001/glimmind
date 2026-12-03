import React, { useEffect, useCallback } from "react";
import type { AssociationList, Association } from "../types";
import { useGameStore } from "../store/gameStore";
import { useToast } from "../components/layout/Toast";
import { QuotaAlert } from "../components/layout/QuotaAlert";

import {
  ListEditorHeader,
  ListEditorNameSection,
  ListEditorToolbar,
  ListEditorTagFilter,
  ListEditorBulkImport,
  ListEditorTranslationBar,
  AssociationTable,
  ListEditorFooter,
  ValidationScreen,
} from "../components/list-editor";
import { useListEditorState } from "../hooks/dashboard/useListEditorState";
import { useListEditorActions } from "../hooks/dashboard/useListEditorActions";
import { useListEditorQuota } from "../hooks/dashboard/useListEditorQuota";
import { useListEditorTranslation } from "../hooks/dashboard/useListEditorTranslation";
import type { BulkCreateHandler } from "../types/list-service";

interface ListEditorProps {
  list: AssociationList;
  initialEditId?: string | null;
  onInitialEditConsumed?: () => void;
  onSave: (list: AssociationList) => Promise<void>;
  onBack: () => void;
  onBackLabel: string;
  onCreateMultiple?: (
    groups: { name: string; associations: Association[] }[],
    realListId?: string
  ) => void;
  isCreateMode?: boolean;
  onCreateList?: (
    name: string,
    concept: string,
    associations: Association[],
    settings?: Partial<AssociationList["settings"]>
  ) => Promise<string | null>;
  onBulkCreate?: BulkCreateHandler;
  isSaving?: boolean;
  isCreating?: boolean;
  isSplitting?: boolean;
}

export const ListEditor: React.FC<ListEditorProps> = ({
  list,
  initialEditId,
  onInitialEditConsumed,
  onSave,
  onBack,
  onBackLabel = "Volver al dashboard",
  onCreateMultiple,
  isCreateMode = false,
  onCreateList,
  onBulkCreate,
  isSaving,
  isCreating,
  isSplitting,
}) => {
  const { showToast } = useToast();
  const quota = useGameStore((state) => state.quota);
  const lists = useGameStore((state) => state.lists);
  const isPremium = quota?.tier === "premium";

  const state = useListEditorState(list, initialEditId ?? null);
  const quotaData = useListEditorQuota(state.editList);

  const translation = useListEditorTranslation({
    editList: state.editList,
    selectedIds: state.selectedIds,
    onSave,
    showToast,
    translateLang: state.translateLang,
    setEditList: state.setEditList,
    setIsTranslating: state.setIsTranslating,
    setTranslationUsed: state.setTranslationUsed,
  });

  // Wrapped onSave: para listas existentes llama a onSave.
  // En create mode, onCreateList solo se dispara desde handleSaveClick (Guardar mazo).
  const wrappedOnSave = useCallback(
    async (listToSave: AssociationList) => {
      if (isCreateMode) return;
      await onSave(listToSave);
    },
    [isCreateMode, onSave]
  );

  const actions = useListEditorActions({
    editList: state.editList,
    setEditList: state.setEditList,
    selectedIds: state.selectedIds,
    selectedArchivedIds: state.selectedArchivedIds,
    onSave: wrappedOnSave,
    onCreateMultiple: onCreateMultiple ?? (() => {}),
    isCreateMode,
    onBulkCreate,
    showToast,
    translateLang: state.translateLang,
    lists,
    isSaving: state.isSaving,
    setIsSaving: state.setIsSaving,
    setNameError: state.setNameError,
    validationResult: state.validationResult,
    setValidationResult: state.setValidationResult,
    setShowValidationScreen: state.setShowValidationScreen,
    setSelectedIds: state.setSelectedIds,
    setSelectedArchivedIds: state.setSelectedArchivedIds,
    onBack,
    csvHeader: state.csvHeader,
    setTranslationUsed: state.setTranslationUsed,
    setIsTranslating: state.setIsTranslating,
    isImporting: state.isImporting,
    setIsImporting: state.setIsImporting,
    importLimit: state.importLimit,
    setImportLimit: state.setImportLimit,
    isValidating: state.isValidating,
    setIsValidating: state.setIsValidating,
    setValidationProgress: state.setValidationProgress,
  });

  useEffect(() => {
    if (initialEditId) {
      onInitialEditConsumed?.();
    }
  }, [initialEditId, onInitialEditConsumed]);

  const handleFileName = useCallback(
    (fileName: string) => {
      if (!state.editList.name.trim()) {
        const nameWithoutExt = fileName.replace(/\.[^/.]+$/, "");
        state.setEditList((current) => ({ ...current, name: nameWithoutExt }));
      }
    },
    [state.setEditList, state.editList.name]
  );

  const handleSaveClick = useCallback(async () => {
    if (!state.hasName) {
      state.setNameError(true);
      document.getElementById("list-name")?.focus();
      showToast("⚠️ Ponle un nombre a tu mazo antes de guardar.", "error");
      return;
    }

    if (isCreateMode && onCreateList) {
      // Create new list in Firestore
      const id = await onCreateList(
        state.editList.name,
        state.editList.concept,
        state.editList.associations,
        state.editList.settings
      );
      if (id) {
        showToast("Mazo creado", "success");
        onBack();
      }
    } else {
      // Update existing list
      actions.handleSave();
    }
  }, [
    state.hasName,
    state.setNameError,
    state.editList,
    isCreateMode,
    onCreateList,
    actions.handleSave,
    showToast,
    onBack,
  ]);

  return (
    <div className="max-w-4xl mx-auto p-1 sm:p-4 md:p-6">
      <QuotaAlert status={quotaData.quotaStatus} />
      {state.showValidationScreen && (
        <ValidationScreen
          validationResult={state.validationResult}
          onConfirmImport={actions.importSelectedCards}
          onBack={actions.handleBackToEditor}
          deckName={state.editList.name}
          showToast={showToast as (message: string, type?: string) => void}
          isImporting={state.isImporting}
          importLimit={state.importLimit}
        />
      )}

      <div className="bg-white rounded-2xl sm:rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden relative">
        <ListEditorHeader
          onBack={actions.handleBack}
          onBackLabel={onBackLabel}
        />
        <ListEditorNameSection
          name={state.editList.name}
          onRename={actions.handleRename}
          onRenameBlur={actions.handleRenameBlur}
          nameError={state.nameError}
          hasName={state.hasName}
        />
        <ListEditorToolbar
          searchTerm={state.searchTerm}
          onSearchChange={state.setSearchTerm}
          selectedCount={state.selectedIds.size}
          translateLang={state.translateLang}
          onTranslateLangChange={state.setTranslateLang}
          isTranslating={state.isTranslating}
          onTranslate={translation.handleTranslateSelected}
          onDelete={actions.handleDeleteSelected}
          onExport={actions.handleExportSelected}
          onAddRow={actions.handleAddRow}
          isAddRowDisabled={
            !isPremium && quotaData.quotaStatus?.level === "blocked"
          }
          onToggleBulk={() => state.setShowBulk((prev) => !prev)}
          isLoading={isSaving || isCreating || isSplitting}
        />
        <ListEditorTagFilter
          tags={quotaData.uniqueTags}
          activeFilter={state.activeTagFilter}
          onFilterChange={state.setActiveTagFilter}
          activeCount={state.activeAssociations.length}
        />
        {state.showBulk && (
          <ListEditorBulkImport
            onBulkAdd={actions.handleBulkAdd}
            onFileName={handleFileName}
            isValidating={state.isValidating}
            validatingPercent={state.validationProgress}
            extractText={state.extractText}
            setExtractText={state.setExtractText}
            extractedKeywords={state.extractedKeywords}
            selectedKeywords={state.selectedKeywords}
            toggleKeyword={state.toggleKeyword}
            selectAllKeywords={state.selectAllKeywords}
            clearSelection={state.clearSelection}
            isExtracting={state.isExtracting}
            runExtraction={state.runExtraction}
            getSelectedAssociations={state.getSelectedAssociations}
          />
        )}
        
        <ListEditorTranslationBar
          selectedCount={state.selectedIds.size}
          translationUsed={quotaData.translationUsed}
          translationLimit={quotaData.translationLimit}
          translationPercentage={quotaData.translationPercentage}
          translationState={quotaData.translationState}
        />
        <AssociationTable
          associations={state.sortedActive}
          sort={state.activeSort}
          onSort={(sort) => state.setActiveSort(sort as { field: 'term' | 'definition'; direction: 'asc' | 'desc' })}
          termHeader={state.termHeader}
          definitionHeader={state.definitionHeader}
          onUpdateField={actions.handleUpdateField}
          onUpdateTags={actions.handleUpdateTags}
          onRemoveRow={actions.handleRemoveRow}
          onBlurRow={actions.handleBlurRow}
          selectable
          autoOpenId={state.autoOpenActiveId}
          selectedIds={state.selectedIds}
          onToggleSelect={(id) => {
            state.setSelectedIds((prev) => {
              const next = new Set(prev);
              if (next.has(id)) next.delete(id);
              else next.add(id);
              return next;
            });
          }}
        />
        {state.archivedAssociations.length > 0 && (
          <div className="pt-4 sm:pt-6">
            <div className="px-4 sm:px-8 pb-3 sm:pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-800">
                    Tarjetas Archivadas
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Estas tarjetas ya no aparecen en tus partidas. Puedes
                    restaurarlas en cualquier momento.
                  </p>
                </div>
                {state.selectedArchivedIds.size > 0 && (
                  <button
                    onClick={actions.handleRestoreSelected}
                    className="w-full sm:w-auto min-h-[42px] bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-emerald-700 transition shadow-sm shrink-0"
                  >
                    Restaurar {state.selectedArchivedIds.size} seleccionado
                    {state.selectedArchivedIds.size > 1 ? "s" : ""}
                  </button>
                )}
              </div>
            </div>
            <AssociationTable
              associations={state.sortedArchived}
              sort={state.archivedSort}
              onSort={(sort) => state.setArchivedSort(sort as { field: 'term' | 'definition'; direction: 'asc' | 'desc' })}
              termHeader={state.termHeader}
              definitionHeader={state.definitionHeader}
              onUpdateField={actions.handleUpdateField}
              onUpdateTags={actions.handleUpdateTags}
              onRemoveRow={actions.handleRemoveRow}
              onRestoreRow={actions.handleRestoreRow}
              onBlurRow={actions.handleBlurRow}
              isArchived
              selectable
              selectedIds={state.selectedArchivedIds}
              onToggleSelect={(id) => {
                state.setSelectedArchivedIds((prev) => {
                  const next = new Set(prev);
                  if (next.has(id)) next.delete(id);
                  else next.add(id);
                  return next;
                });
              }}
              autoOpenId={state.autoOpenArchivedId}
            />
          </div>
        )}
        <ListEditorFooter
          totalCards={state.editList.associations.length}
          isSaving={state.isSaving}
          onSave={handleSaveClick}
          hasName={state.hasName}
          onNameFocus={() => document.getElementById("list-name")?.focus()}
          showToast={showToast}
          isCreating={isCreating}
          isSplitting={isSplitting}
        />
      </div>
    </div>
  );
};
