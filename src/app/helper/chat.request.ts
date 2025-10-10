
export async function makeChatRequest(
  message: string,
  onChunk: (data: StreamResponse) => void
) {
  try {
    const response = await fetch(
      "https://intern-test-frontend-mbcr.onrender.com/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const reader = response.body?.getReader();
    if (!reader) return;

    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split("\n").filter((line) => line.trim());

      for (const line of lines) {
        try {
          const data = JSON.parse(line) as StreamResponse;
          onChunk(data);
        } catch (e) {}
      }
    }
  } catch (err) {
    console.error("Error making chat request:", err);
  }
}
