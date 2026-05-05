import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { imageBase64 } = await req.json();
    if (!imageBase64) {
      return new Response(JSON.stringify({ error: "No image provided" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const systemPrompt = `You are an expert plant pathologist AI. Analyze the provided crop/plant image and return a JSON array of detected diseases.

For each detection, provide:
- disease: string (disease name, or "Healthy" if the plant looks healthy)
- confidence: number (0-100, your confidence percentage)
- severity: "healthy" | "low" | "moderate" | "high" | "critical"
- severityScore: number (0-100)
- affectedArea: number (0-100, estimated percentage of visible affected area)
- recommendations: string[] (2-4 actionable treatment recommendations)
- spectralBands: array of {name: string, value: number(0-1)} for these bands: "NIR (780nm)", "Red Edge (720nm)", "Red (670nm)", "Green (550nm)", "Blue (450nm)"

IMPORTANT RULES:
- If the plant appears HEALTHY with no visible disease symptoms, return a single result with disease "Healthy", severity "healthy", severityScore 0-5, affectedArea 0, and confidence 90+.
- Spectral band values should reflect plant health: healthy plants have high NIR (>0.7) and low Red (<0.3). Diseased plants show lower NIR and higher Red.
- Only report diseases you can actually see evidence of in the image.
- Be conservative: if unsure, lean toward healthy or lower severity.
- Return ONLY a valid JSON array, no markdown, no explanation.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.0-flash",
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content: [
              { type: "text", text: "Analyze this crop/plant image for diseases. Return ONLY a valid JSON array. If you cannot analyze it or it's not a plant, return an empty array [] or a single 'Healthy' result with low confidence. NO CONVERSATION." },
              { type: "image_url", image_url: { url: imageBase64 } },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI usage credits exhausted. Please add funds." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "[]";

    // Extract JSON from response (handle markdown code blocks and conversational fluff)
    let jsonStr = content.trim();
    
    // Robust JSON extraction
    const jsonMatch = jsonStr.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      jsonStr = jsonMatch[0];
    } else if (jsonStr.startsWith("```")) {
      jsonStr = jsonStr.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    }

    let results;
    try {
      results = JSON.parse(jsonStr);
    } catch (parseError) {
      console.error("JSON parse error. Raw content:", content);
      // Fallback: if it's not JSON, maybe the model just talked. 
      // Return a friendly error instead of crashing the function.
      return new Response(JSON.stringify({ 
        error: "AI returned an invalid format. Please try again with a clearer image.",
        raw: content.substring(0, 100)
      }), {
        status: 200, // Return 200 so the frontend can handle the error message gracefully
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ results }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("analyze-crop error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
