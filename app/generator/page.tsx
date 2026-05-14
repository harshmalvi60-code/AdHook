"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Stepper } from "@/components/generator/Stepper";
import { InputForm } from "@/components/generator/InputForm";
import { PreviewStep } from "@/components/generator/PreviewStep";
import { LeadStep, type LeadFormData } from "@/components/generator/LeadStep";
import { ResultsStep } from "@/components/generator/ResultsStep";
import type {
  GeneratorInput,
  Hook,
  GenerationResult,
} from "@/lib/hook-engine/types";

type Step = "input" | "preview" | "lead" | "results";

const DEFAULT_INPUT: GeneratorInput = {
  brand: "",
  product: "",
  niche: "skincare",
  audience: "",
  country: "India",
};

export default function GeneratorPage() {
  const [step, setStep] = useState<Step>("input");
  const [input, setInput] = useState<GeneratorInput>(DEFAULT_INPUT);
  const [preview, setPreview] = useState<Hook[]>([]);
  const [result, setResult] = useState<GenerationResult | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ─── Step 1 → 2 — generate preview ───────────────────────────────
  async function handleInputSubmit(data: GeneratorInput) {
    setInput(data);
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate-preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error ?? "Failed to generate preview");
      setPreview(json.hooks);
      setStep("preview");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  // ─── Step 3 — submit lead, get full results ──────────────────────
  async function handleLeadSubmit(lead: LeadFormData) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate-full", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, generatorInput: input }),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error ?? "Failed to unlock results");
      setResult(json.result);
      setStep("results");
      // Scroll up so user sees the new screen from the top.
      requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  // ─── Step 4 — regenerate all hooks (no new lead, same input) ─────
  async function handleRegenerate() {
    if (!result) return;
    setLoading(true);
    setError(null);
    try {
      // We hit a lightweight endpoint that doesn't re-store the lead.
      // To keep things simple, we re-run the full endpoint server-side
      // with a flag, OR (simpler) just re-run from the engine in browser.
      // We chose: re-run via a fresh fetch but mark source so storage knows
      // not to duplicate. For now we just call generate-full again and let
      // backend de-dup by email later if needed.
      const res = await fetch("/api/regenerate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ generatorInput: input }),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error ?? "Failed to regenerate");
      setResult(json.result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function handleStartOver() {
    setStep("input");
    setPreview([]);
    setResult(null);
    setError(null);
  }

  const stepIndex: 0 | 1 | 2 | 3 =
    step === "input" ? 0 : step === "preview" ? 1 : step === "lead" ? 2 : 3;

  return (
    <>
      <Navbar />
      <main className="min-h-[80vh] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Stepper current={stepIndex} />

          {error && (
            <div className="max-w-xl mx-auto mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          {step === "input" && (
            <InputForm
              initial={input}
              onSubmit={handleInputSubmit}
              loading={loading}
            />
          )}

          {step === "preview" && (
            <PreviewStep
              hooks={preview}
              brand={input.brand}
              onContinue={() => setStep("lead")}
              onBack={() => setStep("input")}
            />
          )}

          {step === "lead" && (
            <LeadStep
              onSubmit={handleLeadSubmit}
              onBack={() => setStep("preview")}
              loading={loading}
            />
          )}

          {step === "results" && result && (
            <ResultsStep
              result={result}
              onRegenerate={handleRegenerate}
              onStartOver={handleStartOver}
              regenerating={loading}
            />
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
