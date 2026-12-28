import { useState, useCallback, useEffect } from "react";
import { StartButton } from "@/components/hiit/StartButton";
import { ProgressBars } from "@/components/hiit/ProgressBars";
import { ParameterForm } from "@/components/hiit/ParameterForm";
import { TemplateList } from "@/components/hiit/TemplateList";
import RetroWindow from "@/components/retro/RetroWindow";
import { useHiitTimer } from "@/hooks/useHiitTimer";
import { playPhaseSound } from "@/lib/hiit-sound";
import {
  loadTemplates,
  loadLastUsed,
  saveLastUsed,
  createTemplate,
  updateTemplate,
  deleteTemplate,
  type HiitParams,
  type DisplayUnits,
} from "@/lib/hiit-storage";
import { presetTemplates } from "@/data/hiit";
import type { HiitTemplate, HiitPhase } from "@/types";

function templateToParams(t: HiitTemplate): HiitParams {
  return {
    initialDelay: t.initialDelay,
    work: t.work,
    workRest: t.workRest,
    workRepeat: t.workRepeat,
    moduleRest: t.moduleRest,
    moduleRepeat: t.moduleRepeat,
  };
}

const lastUsed = loadLastUsed();

export default function HiitPage() {
  const [templates, setTemplates] = useState<HiitTemplate[]>(loadTemplates);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [displayUnits, setDisplayUnits] = useState<DisplayUnits>(
    () => lastUsed?.units ?? {},
  );
  const [params, setParams] = useState<HiitParams>(
    () => lastUsed?.params ?? templateToParams(presetTemplates[0]),
  );

  const handlePhaseChange = useCallback((phase: HiitPhase) => {
    playPhaseSound(phase);
  }, []);

  const { state, start, abort } = useHiitTimer(params, handlePhaseChange);

  useEffect(() => {
    if (!state.running) {
      saveLastUsed(params, displayUnits);
    }
  }, [params, displayUnits, state.running]);

  const handleParamsChange = (newParams: HiitParams) => {
    setParams(newParams);
    setSelectedId(null);
  };

  const handleUnitsChange = (units: DisplayUnits) => {
    setDisplayUnits(units);
  };

  const handleSelectTemplate = (template: HiitTemplate) => {
    setSelectedId(template.id);
    setParams(templateToParams(template));
    setDisplayUnits(template.units ?? {});
  };

  const handleCreate = (p: HiitParams, name?: string) => {
    const updated = createTemplate(templates, p, name);
    setTemplates(updated);
  };

  const handleUpdate = (
    id: string,
    p: Partial<HiitParams & { name: string }>,
  ) => {
    const updated = updateTemplate(templates, id, p);
    setTemplates(updated);
  };

  const handleDelete = (id: string) => {
    const updated = deleteTemplate(templates, id);
    setTemplates(updated);
    if (selectedId === id) setSelectedId(null);
  };

  return (
    <div className="retro">
      <main className="mx-auto max-w-[48rem] space-y-10 px-5 py-12 md:px-10 md:py-16">
        <h1 className="text-[2rem] md:text-[2.5rem] font-black leading-tight">
          HIIT Timer
        </h1>

        <RetroWindow bodyClassName="space-y-8">
          <StartButton
            running={state.running}
            currentPhase={state.currentPhase}
            phaseRemaining={state.phaseRemaining}
            onStart={start}
            onAbort={abort}
          />

          <ProgressBars
            params={params}
            running={state.running}
            currentPhase={state.running ? state.currentPhase : undefined}
            currentModuleIndex={
              state.running ? state.currentModuleIndex : undefined
            }
            elapsedInModule={state.running ? state.elapsedInModule : undefined}
            elapsedInBreak={state.running ? state.elapsedInBreak : undefined}
          />
        </RetroWindow>

        <RetroWindow bodyClassName="space-y-10">
          <section className="space-y-5">
            <h2 className="text-[1.5rem] md:text-[1.875rem] font-black leading-tight">
              Settings
            </h2>
            <ParameterForm
              params={params}
              onChange={handleParamsChange}
              units={displayUnits}
              onUnitsChange={handleUnitsChange}
              disabled={state.running}
            />
          </section>

          <TemplateList
            templates={templates}
            selectedId={selectedId}
            onSelect={handleSelectTemplate}
            onCreate={handleCreate}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
            currentParams={params}
            disabled={state.running}
          />
        </RetroWindow>
      </main>
    </div>
  );
}
