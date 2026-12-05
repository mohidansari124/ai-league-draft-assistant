import type { Analysis, Catalog, Draft, SavedDraft } from "./types";
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, {
      ...options,
      signal: AbortSignal.timeout(45000),
    });
  } catch {
    throw new Error(
      "Could not connect to Draftwise. Check your connection and try again. Your draft is still here.",
    );
  }
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    const detail = data?.detail;
    throw new Error(
      typeof detail === "string"
        ? detail
        : Array.isArray(detail)
          ? detail
              .map((d: { msg: string }) => d.msg.replace("Value error, ", ""))
              .join(" ")
          : "The request could not be completed. Please try again.",
    );
  }
  return response.json() as Promise<T>;
}
export const getChampions = () => request<Catalog>("/api/champions");
export const analyzeDraft = (draft: Draft) =>
  request<Analysis>("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(draft),
  });

export const listSavedDrafts = () => request<SavedDraft[]>("/api/drafts");
export const saveDraft = (name: string, draft: Draft) =>
  request<SavedDraft>("/api/drafts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, draft }),
  });
export const deleteSavedDraft = (id: string) =>
  request<{ deleted: boolean }>(`/api/drafts/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
