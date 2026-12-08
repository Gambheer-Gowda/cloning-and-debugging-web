const MODEL = "gemini-4-neon";
const MAX_BODY_BYTES = 32_768;
const MAX_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 2_000;

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function sendJson(response, status, payload) {
  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.end(JSON.stringify(payload));
}

async function readJsonBody(request) {
  if (request.body !== undefined) {
    if (typeof request.body === "string") {
      try {
        return JSON.parse(request.body);
      } catch {
        throw new RequestError(400, "Request body must be valid JSON.");
      }
    }
    return request.body;
  }

  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buffer.length;
    if (totalBytes > MAX_BODY_BYTES) {
      throw new RequestError(413, "Request is too large.");
    }
    chunks.push(buffer);
  }

  if (totalBytes === 0) {
    throw new RequestError(400, "A message is required.");
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new RequestError(400, "Request body must be valid JSON.");
  }
}

function validateMessages(body) {
  if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
    throw new RequestError(400, "Send at least one message.");
  }
  if (body.messages.length > MAX_MESSAGES) {
    throw new RequestError(400, "Please shorten the conversation and try again.");
  }

  return body.messages.map((message) => {
    if (
      !message ||
      !["user", "assistant"].includes(message.role) ||
      typeof message.content !== "string"
    ) {
      throw new RequestError(400, "The conversation contains an invalid message.");
    }
    const text = message.content.trim();
    if (!text || text.length > MAX_MESSAGE_LENGTH) {
      throw new RequestError(400, "Messages must be between 1 and 2,000 characters.");
    }
    return {
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text }],
    };
  });
}

export default async function handleChat(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    sendJson(response, 405, { error: "Only POST requests are supported." });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    sendJson(response, 503, {
      error:
        "Gemini is not configured. Add GEMINI_API_KEY to .env.local and restart the server.",
    });
    return;
  }

  let messages;
  try {
    messages = validateMessages(await readJsonBody(request));
  } catch (error) {
    if (error instanceof RequestError) {
      sendJson(response, error.status, { error: error.message });
      return;
    }
    sendJson(response, 400, { error: "Could not read the chat request." });
    return;
  }

  let upstream;
  try {
    upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text:
                  "You are the friendly shopping assistant for morrow, a home-goods studio. Answer warmly and concisely about this collection: Sora Table Lamp $168 (Lighting); Arc Lounge Chair $540 (Furniture); Dune Vessel $74 (Objects); Still Pendant $285 (Lighting); Field Catchall $48 (Tabletop); Morrow Side Stool $220 (Furniture); Cloud Breakfast Bowl $36 (Tabletop); Petal Wall Light $198 (Lighting). Complimentary shipping is offered on orders over $150. Do not invent inventory, delivery dates, returns policies, or order status; say when information is not available.",
              },
            ],
          },
          contents: messages,
          generationConfig: { maxOutputTokens: 512 },
        }),
        signal: AbortSignal.timeout(30_000),
      },
    );
  } catch {
    sendJson(response, 502, {
      error: "Could not reach Gemini. Please check the connection and try again.",
    });
    return;
  }

  if (!upstream.ok) {
    sendJson(response, 502, {
      error: `Gemini returned an error (${upstream.status}). Check the API key, model access, and quota.`,
    });
    return;
  }

  let result;
  try {
    result = await upstream.json();
  } catch {
    sendJson(response, 502, { error: "Gemini returned an invalid response." });
    return;
  }

  const reply = result.candidates?.[0]?.content?.parts
    ?.map((part) => part.text)
    .filter((text) => typeof text === "string")
    .join("")
    .trim();

  if (!reply) {
    sendJson(response, 502, {
      error: "Gemini did not return a reply. Please rephrase and try again.",
    });
    return;
  }

  sendJson(response, 200, { reply });
}
