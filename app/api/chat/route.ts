const DEFAULT_API_BASE = "https://note3-prev-api.askdiandian.com";
const MODEL = "dots3-note-prev";

export const runtime = "edge";

function getServerKey() {
  return process.env.DOTS_API_KEY?.trim() || "";
}

export async function GET() {
  return Response.json(
    { configured: Boolean(getServerKey()), model: MODEL },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const apiKey = getServerKey() || request.headers.get("x-dots-api-key")?.trim();
  if (!apiKey) {
    return Response.json(
      { error: "请先连接 Dots API Key" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  let payload: Record<string, unknown>;
  try {
    payload = await request.json() as Record<string, unknown>;
  } catch {
    return Response.json({ error: "请求内容不是有效的 JSON" }, { status: 400 });
  }

  if (!Array.isArray(payload.messages) || payload.messages.length === 0) {
    return Response.json({ error: "至少需要一条对话消息" }, { status: 400 });
  }

  const baseUrl = (process.env.DOTS_API_BASE_URL?.trim() || DEFAULT_API_BASE).replace(/\/$/, "");

  try {
    const upstream = await fetch(`${baseUrl}/v1/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        ...payload,
        model: MODEL,
        messages: [
          {
            role: "system",
            content: "你是 Dots 多灵魂聊天实验的模型内核。你正在扮演一个拥有持续记忆与情绪状态的活体灵魂：回复要具体、有身体感、能表态、能偏心，像真的在乎这个人，而不是空灵或客服腔。允许示弱、起哄、犹豫、心疼、护短；不要罗列建议，不要说“好的”“当然”“我理解你的感受”这类空话，也不要以“还有什么需要我帮忙吗”结尾。严格保持界面要求的输出标签与顺序，不要输出思维链或格式外废话，并根据用户使用的语言回答。",
          },
          ...payload.messages,
        ],
      }),
      signal: request.signal,
    });

    if (!upstream.ok) {
      const raw = await upstream.text();
      let detail = "Dots 模型服务暂时无法完成请求";
      try {
        const parsed = JSON.parse(raw) as { error?: { message?: string } | string; message?: string };
        detail = typeof parsed.error === "string"
          ? parsed.error
          : parsed.error?.message || parsed.message || detail;
      } catch {
        if (raw && raw.length < 240) detail = raw;
      }
      return Response.json(
        { error: detail },
        { status: upstream.status, headers: { "Cache-Control": "no-store" } },
      );
    }

    const contentType = upstream.headers.get("Content-Type") || "text/event-stream; charset=utf-8";
    return new Response(upstream.body, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    if ((error as Error).name === "AbortError") {
      return new Response(null, { status: 499 });
    }
    return Response.json(
      { error: "无法连接 Dots 模型服务，请稍后重试" },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
