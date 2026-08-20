const LOCAL_ONLY_MESSAGE =
  "远程对话存储在当前部署目标下未启用，请使用浏览器本地存档。";

function localOnlyResponse() {
  return Response.json(
    { error: LOCAL_ONLY_MESSAGE },
    { status: 401, headers: { "Cache-Control": "no-store" } },
  );
}

export async function GET() {
  return localOnlyResponse();
}

export async function POST() {
  return localOnlyResponse();
}

export async function DELETE() {
  return localOnlyResponse();
}
