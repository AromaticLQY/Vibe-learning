// Run in an isolated worker. The runtime resolves WASM paths against baseURI.
self.document = { baseURI: self.location.href };
let model;
const base = "https://cdn.jsdelivr.net/npm/@wllama/wllama@2.3.7/esm/";
const weights =
  "https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/9217f5db79a29953eb74d5343926648285ec7e67/qwen2.5-0.5b-instruct-q4_k_m.gguf";
async function download() {
  const response = await fetch(weights, {
    credentials: "omit",
    referrerPolicy: "no-referrer",
  });
  if (!response.ok) throw Error("Weights unavailable");
  const total = Number(response.headers.get("content-length")) || 491400032;
  const reader = response.body.getReader(),
    chunks = [];
  let loaded = 0,
    prev = -1;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    loaded += value.byteLength;
    const percent = Math.min(99, Math.floor((100 * loaded) / total));
    if (percent !== prev) {
      postMessage({ percent });
      prev = percent;
    }
  }
  return new Blob(chunks);
}
self.onmessage = async ({ data }) => {
  try {
    if (data.load) {
      const { Wllama } = await import(base + "index.js");
      model = new Wllama({
        "single-thread/wllama.wasm": base + "single-thread/wllama.wasm",
      });
      await model.loadModel([await download()], {
        n_ctx: 2048,
        n_threads: 1,
        n_batch: 128,
      });
      postMessage({ ready: true });
      return;
    }
    const prompt =
      data.messages
        .map(
          ({ role, content }) =>
            "<|im_start|>" +
            role +
            "\n" +
            content.replaceAll("<|", "‹|").slice(0, 600) +
            "<|im_end|>\n",
        )
        .join("") + "<|im_start|>assistant\n";

    const answer = await model.createCompletion(prompt, {
      nPredict: 108,
      sampling: {
        temp: 0.2,
        top_p: 0.9,
        penalty_repeat: 1.12,
        penalty_last_n: 48,
      },
      onNewToken(_token, _bytes, text, ctrl) {
        postMessage({ chunk: text.replace(/\uFFFD$/u, "") });
        if (text.length >= 55 && /[。！？.!?]$/u.test(text.trim()))
          ctrl.abortSignal();
      },
    });
    if (!answer.trim()) throw Error("Empty response");
    const clean = answer.replace(/\uFFFD+$/u, "").trim();
    const boundary = Math.max(
      ...["。", "？", "！", ". ", "!", "?", "\n"].map((mark) =>
        clean.lastIndexOf(mark),
      ),
    );
    postMessage({
      answer:
        boundary > 25 && !/[。！？.!?]$/u.test(clean)
          ? clean.slice(0, boundary + 1).trim()
          : clean,
    });
  } catch (error) {
    console.warn(error.message);
    postMessage({ failed: true });
  }
};
