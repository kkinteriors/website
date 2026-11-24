export interface AiDescriptionRequest {
  title: string;
  category: string;
  location: string;
  area: string;
  completionDate?: string;
  materials: string[];
  keyFeatures: string[];
  ownerNotes: string;
}

export interface AiDescriptionResult {
  configured: boolean;
  success: boolean;
  shortOverview?: string;
  description?: string;
  concept?: string;
  error?: string;
}

/**
 * Checks whether an authenticated AI description endpoint is configured in env vars.
 */
export const isAiAssistantConfigured = (): boolean => {
  const endpoint = import.meta.env.VITE_AI_DESCRIPTION_ENDPOINT;
  return Boolean(endpoint && typeof endpoint === 'string' && endpoint.trim().startsWith('http'));
};

/**
 * Generates editorial project copy strictly from owner-supplied facts via the configured AI endpoint.
 * Never fabricates AI output if VITE_AI_DESCRIPTION_ENDPOINT is not configured.
 */
export const generateProjectCopyFromNotes = async (
  input: AiDescriptionRequest
): Promise<AiDescriptionResult> => {
  const endpoint = import.meta.env.VITE_AI_DESCRIPTION_ENDPOINT?.trim();

  if (!endpoint) {
    return {
      configured: false,
      success: false,
      error:
        'AI description API endpoint is not configured (`VITE_AI_DESCRIPTION_ENDPOINT`). Write or refine your project overview, description, and concept manually below.',
    };
  }

  if (!input.ownerNotes.trim()) {
    return {
      configured: true,
      success: false,
      error: 'Please enter the studio owner’s factual project notes before generating copy.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        instruction:
          'Draft a shortOverview (1-2 sentences), description, and concept paragraph for KK Interiors & Designs using ONLY the factual notes, materials, location, area, and keyFeatures supplied. Never invent budgets, timelines, awards, or unmentioned specifications.',
        project: input,
      }),
    });

    if (!response.ok) {
      return {
        configured: true,
        success: false,
        error: `AI service returned HTTP ${response.status}. You can continue editing descriptions manually.`,
      };
    }

    const payload = await response.json();
    return {
      configured: true,
      success: true,
      shortOverview: typeof payload.shortOverview === 'string' ? payload.shortOverview : '',
      description: typeof payload.description === 'string' ? payload.description : '',
      concept: typeof payload.concept === 'string' ? payload.concept : '',
    };
  } catch (err: any) {
    return {
      configured: true,
      success: false,
      error: err?.message || 'Network error reaching the AI description endpoint.',
    };
  }
};
