/* The GenAI engineering course: chapters of lessons. Edit this file; tools/build.mjs splits it per chapter (assets/gen/ai.js + assets/gen/ai/<chapter>.json).
   A lesson: key (its web address), name, line (one-sentence summary), points (key ideas), optional flow (one diagram row per line, boxes joined by → or ⇄),
   optional table ([header row, ...rows]) with tableTitle, mistakes, tip (what interviewers look for), code ([{ title, note, src, run }] — run: true only for
   plain Python that works in the browser playground), asks ([question, answer] flashcards), practice (a task) and answer (what a strong answer covers).
   All text and code here is original to YourTechBuddy. */
window.YTBAITopics = { sections: [
{
  key: 'llm-foundations', title: 'LLMs, prompting and APIs',
  intro: 'How large language models work, how to talk to them well, and how to call them from code: prompts, APIs, structured output, conversations, tools and evaluation.',
  items: [
    {
      key: 'how-llms-work', name: 'How LLMs actually work',
      line: 'An LLM predicts the next token, again and again. Everything else (chat, tools, reasoning) is built on that one loop.',
      flow: 'Your text → Tokenizer → Token IDs → Transformer model → Probabilities for the next token\nSampling (temperature, top-p) → Next token → Appended to the text → Repeat until done',
      points: [
        'A large language model is a neural network trained to predict the next piece of text. Given "The capital of France is", it gives a probability to every possible next token, and " Paris" gets most of it.',
        'Text is split into tokens, not words. A token is a common chunk of characters: "unbelievable" may be "un" + "believ" + "able". Roughly, 1 token ≈ 4 characters of English, or about 3/4 of a word. Hindi and code usually take more tokens per word.',
        'Generation is a loop: predict a distribution, pick one token, append it, predict again. That is why answers stream out word by word and why longer answers cost more time and money.',
        'Pre-training teaches the model language and facts by predicting the next token over a huge amount of text. Instruction tuning and preference training (RLHF or similar) then teach it to follow instructions and answer helpfully. That is the difference between a raw "base" model and a chat model.',
        'The context window is how many tokens the model can see at once: your instructions, the conversation, documents you paste in and its own answer. Anything outside the window does not exist for the model.',
        'Temperature controls randomness when picking the next token. Near 0 the model almost always takes the most likely token (good for extraction and code). Higher values spread the choice out (good for brainstorming). Top-p keeps only the smallest set of tokens whose probabilities add up to p.',
        'The model has no memory between calls. Each API call is independent: a "chat" works because your app sends the whole conversation again every time.',
        'Models know only what was in their training data up to a cutoff date, plus whatever you put in the prompt. Facts after the cutoff, or your private data, must be given to it (this is what RAG and tools are for).',
        'LLMs hallucinate: they produce fluent text that is wrong, because they are optimised to produce likely text, not true text. Design every system assuming some answers will be confidently wrong.',
      ],
      table: [['Term', 'What it means', 'Why you care'], ['Token', 'A chunk of text the model reads and writes', 'You pay per token and limits are in tokens'], ['Context window', 'Max tokens in one request (input + output)', 'Decides how much history or how many documents fit'], ['Temperature', 'Randomness of token choice', 'Low for facts and code, higher for ideas'], ['Max output tokens', 'Cap on the answer length', 'Stops runaway answers and cost'], ['Knowledge cutoff', 'Last date in the training data', 'Newer facts must come from your prompt or tools']],
      tableTitle: 'Words you will hear every day',
      mistakes: ['Assuming the model remembers earlier calls. It does not; you resend the history.', 'Counting words instead of tokens when estimating cost or limits.', 'Using a high temperature for tasks that need one right answer, like JSON or SQL.', 'Trusting a fluent answer as a correct one.'],
      tip: 'Explain the loop in one breath: tokenize, predict a probability for every next token, sample one, append, repeat. Then mention context window, temperature and that there is no memory between calls. That covers 80% of "how do LLMs work" questions.',
      code: [
        { title: 'The generation loop, in miniature', run: true, note: 'A toy "model" that only knows a few word pairs. Real models do the same loop with a neural network and ~100k possible tokens.',
          src: `import math, random

# A tiny "language model": for each word, how likely each next word is (made-up numbers)
model = {
    "<start>": {"the": 5.0, "a": 2.0},
    "the": {"cat": 3.0, "dog": 2.5, "model": 1.0},
    "a": {"cat": 1.0, "dog": 1.0},
    "cat": {"sat": 3.0, "ran": 1.0, "<end>": 0.5},
    "dog": {"ran": 3.0, "sat": 1.0, "<end>": 0.5},
    "model": {"predicts": 4.0},
    "predicts": {"<end>": 1.0},
    "sat": {"<end>": 1.0},
    "ran": {"<end>": 1.0},
}

def softmax(scores, temperature):
    # turn scores into probabilities; temperature reshapes them
    t = max(temperature, 1e-6)
    exps = {w: math.exp(s / t) for w, s in scores.items()}
    total = sum(exps.values())
    return {w: e / total for w, e in exps.items()}

def generate(temperature, seed):
    random.seed(seed)
    word, out = "<start>", []
    while True:
        probs = softmax(model[word], temperature)
        word = random.choices(list(probs), weights=list(probs.values()))[0]
        if word == "<end>":
            return " ".join(out)
        out.append(word)

for temp in [0.01, 1.0, 3.0]:
    print(f"temperature {temp}:", [generate(temp, seed) for seed in range(4)])` },
        { title: 'Rough token counting', run: true, note: 'Real tokenizers (BPE) learn their chunks from data. This rule of thumb is what you use for quick cost estimates.',
          src: `def estimate_tokens(text):
    # rule of thumb for English: about 4 characters per token
    return max(1, round(len(text) / 4))

prompt = "Summarise this customer review in one line: The delivery was late but the support team fixed it fast."
answer_budget = 60  # max tokens we allow for the answer

inp = estimate_tokens(prompt)
print("input tokens  ~", inp)
print("output tokens <=", answer_budget)

# prices are per million tokens and change often; these are placeholders
price_in, price_out = 0.50, 2.00
cost = inp / 1e6 * price_in + answer_budget / 1e6 * price_out
print("worst-case cost per call ~ USD", format(cost, ".6f"))
print("for 1 million calls a day ~ USD", format(cost * 1e6, ",.0f"))` },
      ],
      asks: [
        ['What does an LLM actually do when it "answers" a question?', 'It repeatedly predicts a probability distribution over the next token given all the text so far, picks one token, appends it and repeats until it emits a stop token or hits the output limit.'],
        ['What is a token and why does it matter?', 'A chunk of text from the model\'s vocabulary, often part of a word. Pricing, rate limits, context windows and output limits are all measured in tokens, so you estimate cost and fit in tokens, not words.'],
        ['What does temperature do?', 'It scales the scores before sampling. Low temperature makes the most likely token dominate (more deterministic); high temperature flattens the distribution (more varied, more mistakes). Use low for extraction, code and classification.'],
        ['If an LLM has no memory, how does ChatGPT remember the conversation?', 'The application stores the conversation and sends the earlier messages again with every new request, inside the context window. When it gets too long, apps trim or summarise older turns.'],
        ['Why do LLMs hallucinate?', 'They are trained to produce likely continuations, not verified facts. When the answer is not well supported by training data or the prompt, the most likely-sounding text can still be false. Grounding (RAG, tools) and checks reduce it.'],
        ['Base model vs chat model?', 'A base model only continues text. A chat (instruct) model is further trained on instructions and human preferences so it follows requests, uses a conversation format and refuses unsafe asks.'],
      ],
      practice: 'Your manager asks why the same prompt gave two different answers on two runs, and how to make a classification feature return the same label every time. Explain in 4–5 lines.',
      answer: ['Generation samples from a probability distribution, so with temperature > 0 runs can differ.', 'Set temperature to 0 (or very low) for classification, and keep the prompt identical.', 'Constrain the output: list the allowed labels and use structured output so only those can come back.', 'Even at temperature 0 tiny differences can happen across model versions or infrastructure, so pin the model version and test.', 'For important decisions, add a validation step or majority vote over a few runs.'],
    },
    {
      key: 'genai-landscape', name: 'Choosing a model: the GenAI landscape',
      line: 'Closed vs open models, big vs small, text vs multimodal: how to pick the right model for a job and the trade-offs you are making.',
      points: [
        'Closed (hosted) models are used through a provider\'s API: OpenAI GPT, Anthropic Claude, Google Gemini and others. You get the strongest quality and no servers to run, but you send data to a third party and pay per token.',
        'Open-weight models (Llama, Mistral, Qwen, Gemma, DeepSeek and others) can be downloaded and run on your own hardware or a cloud GPU. You control data and cost at scale, but you own serving, scaling and updates.',
        'Bigger models are usually smarter but slower and more expensive. Small models (a few billion parameters) are fast and cheap and often good enough for narrow tasks like classification, extraction or routing.',
        'Reasoning models spend extra tokens "thinking" before answering. They are much better at maths, code and multi-step problems, and slower and pricier for simple tasks.',
        'Multimodal models accept images, audio or PDFs as input, and some produce images or speech. Use them when the input is not plain text, for example reading an invoice photo.',
        'Embedding models are a different kind of model: they turn text into a vector of numbers for search and similarity. You will use them for RAG; they do not generate text.',
        'Choose with a small evaluation, not a leaderboard: collect 20–50 real examples of your task, run 2–3 candidate models, and compare quality, latency and cost per request.',
        'Common production pattern: a cheap fast model for most requests, and a stronger model only when the task is hard or the cheap one is unsure (model routing or cascading).',
        'Platforms matter too: provider APIs (direct), cloud platforms (Azure OpenAI, Google Vertex AI, AWS Bedrock) for enterprise contracts and data residency, and local runners (Ollama, llama.cpp, vLLM) for open models.',
      ],
      table: [['Need', 'Usually pick', 'Why'], ['Best quality, little ops', 'Hosted frontier model', 'Strongest reasoning, pay per use'], ['Data cannot leave your servers', 'Open-weight model, self-hosted', 'Full control of data'], ['Millions of simple calls', 'Small or mid model', 'Latency and cost'], ['Hard maths, code, planning', 'Reasoning model', 'Thinks step by step internally'], ['Search over documents', 'Embedding model + a generator', 'Vectors for retrieval, LLM for the answer'], ['Images, PDFs, audio in', 'Multimodal model', 'Reads non-text input directly']],
      tableTitle: 'Which kind of model for which job',
      mistakes: ['Picking the biggest model for everything and then being surprised by latency and cost.', 'Choosing from public benchmarks instead of testing on your own examples.', 'Hard-coding one provider so switching later means rewriting the app.', 'Forgetting data privacy and residency rules until legal asks.'],
      tip: 'Interviewers like a trade-off answer: "I would start with a hosted model to prove value, measure on 50 real examples, then move high-volume simple paths to a smaller or open model and keep the strong model for the hard cases."',
      code: [
        { title: 'A tiny model router', run: true, note: 'Route each request to the cheapest model that is likely good enough. Real routers often use a small classifier model instead of rules.',
          src: `MODELS = {
    "small": {"cost_per_1k": 0.0002, "good_for": {"classify", "extract", "short"}},
    "large": {"cost_per_1k": 0.0050, "good_for": {"reason", "code", "long", "classify", "extract", "short"}},
}

def task_type(request):
    text = request.lower()
    if any(w in text for w in ["prove", "plan", "step by step", "debug", "write code"]):
        return "reason"
    if text.startswith(("classify", "label", "is this")):
        return "classify"
    if text.startswith(("extract", "pull out", "get the")):
        return "extract"
    return "short" if len(text) < 200 else "long"

def route(request):
    t = task_type(request)
    for name in ["small", "large"]:          # cheapest first
        if t in MODELS[name]["good_for"]:
            return name, t
    return "large", t

for r in ["Classify this ticket: refund not received",
          "Extract the order id from: my order #A1234 is late",
          "Plan a 3-step migration of our database, step by step",
          "Summarise: the meeting moved to Friday"]:
    print(route(r), "<-", r)` },
      ],
      asks: [
        ['Closed vs open-weight models: what are you trading?', 'Closed: top quality and zero ops, but data leaves your system, per-token cost and vendor dependence. Open-weight: data control and lower cost at high volume, but you run GPUs, serving, scaling and upgrades yourself.'],
        ['When would you choose a small model over a large one?', 'For narrow, high-volume tasks like classification, extraction or routing, where a small model meets the quality bar with much lower latency and cost. Measure it on real examples first.'],
        ['What is model routing or cascading?', 'Sending each request to the cheapest model likely to handle it, and escalating to a stronger model only when the task is hard or the first answer fails a check. It cuts cost a lot without hurting quality much.'],
        ['How do you choose between three candidate models?', 'Build a small evaluation set from real inputs with expected outputs, run each model, and compare quality (by checks or a judge), latency (p50/p95) and cost per request. Pick the cheapest that meets the bar.'],
        ['What is an embedding model and how is it different from a chat model?', 'It maps text to a fixed-size vector so similar meanings land close together. It is used for search, clustering and RAG retrieval; it does not generate text.'],
      ],
      practice: 'A bank wants an assistant that answers questions about a customer\'s own transactions. Which kind of model and platform would you propose, and why?',
      answer: ['Data sensitivity first: customer data may not be allowed to leave the bank or the region.', 'Options: a hosted model through an enterprise cloud contract with data residency and no training on inputs, or a self-hosted open-weight model.', 'Do not send raw account data in bulk: fetch only the needed transactions through a tool with access checks.', 'Start with a strong model to prove quality, then consider a smaller model for simple lookups.', 'Evaluate on real anonymised questions and log every answer for review.'],
    },
    {
      key: 'prompt-basics', name: 'Prompt engineering basics',
      line: 'A good prompt is a clear brief: who the model is, what to do, the context it needs, the format you want and what to avoid.',
      flow: 'Role → Task → Context → Rules → Output format → (Examples) → Model → Answer',
      points: [
        'Write prompts like a brief to a smart new colleague who knows nothing about your project. Most bad outputs come from missing context, not from a weak model.',
        'A reliable structure: role (who it should act as), task (one clear goal), context (the data or background), rules (constraints, tone, what not to do), output format (exactly how the answer should look).',
        'Be specific: "Summarise in 3 bullet points for a busy manager, each under 15 words" beats "Summarise this".',
        'Separate instructions from data with clear markers (headings, XML-style tags or triple quotes). This stops the model from confusing the text you want processed with the instructions, and helps against prompt injection.',
        'Say what to do, not only what not to do. "Reply in plain English without jargon" works better than "Don\'t be technical".',
        'Give the model a way out: "If the answer is not in the text, say I don\'t know." This sharply reduces made-up answers.',
        'The system prompt (or "instructions") sets the standing behaviour for the whole conversation; user messages carry the request. Put stable rules in the system prompt.',
        'Iterate like code: keep prompts in version control, test them on a fixed set of examples, and change one thing at a time.',
      ],
      table: [['Weak prompt', 'Better prompt'], ['Write about our product', 'Write a 120-word product description of [product] for first-time buyers. Mention price and 2 benefits. Friendly tone, no exclamation marks.'], ['Fix this code', 'This Python function should return the median of a list but fails for even-length lists. Explain the bug in one line, then give the corrected function.'], ['Answer the question', 'Answer using only the document between <doc> tags. If it is not there, reply "Not in the document".']],
      tableTitle: 'Vague vs specific',
      mistakes: ['Cramming five tasks into one prompt; split them or number them.', 'Mixing the data and the instructions with no separator.', 'Asking for "JSON" without showing the exact shape.', 'Changing the prompt in production without re-running your test examples.'],
      tip: 'Show a before/after: a vague prompt, then the same prompt with role, context, format and a fallback. Mention that you version prompts and test them against examples like any other code.',
      code: [
        { title: 'A prompt template you can reuse', run: true, note: 'Keeping the structure in code makes prompts consistent and testable.',
          src: `PROMPT = """You are a support assistant for an online bookstore.

Task: reply to the customer message below.

Rules:
- Use only the facts in <policy>. If the answer is not there, say you will pass it to a human.
- Be polite and brief: at most 3 sentences.
- Do not promise refunds; say what the policy allows.

<policy>
{policy}
</policy>

<customer_message>
{message}
</customer_message>

Reply format: plain text, no greeting line."""

policy = "Refunds within 7 days of delivery for unopened books. Delivery takes 3-5 working days."
message = "I got my book 10 days ago and it's unopened. Can I get my money back?"

prompt = PROMPT.format(policy=policy, message=message)
print(prompt)
print("\\n--- approx tokens:", len(prompt) // 4)` },
        { title: 'Calling a model with a system prompt (OpenAI Python SDK)', note: 'Needs: pip install openai, and OPENAI_API_KEY set. Model names change often: use one your account has. Some reasoning models do not accept temperature; drop it for those.',
          src: `import os
from openai import OpenAI

client = OpenAI()  # reads OPENAI_API_KEY from the environment
MODEL = os.getenv("LLM_MODEL", "gpt-6.3-astra")

response = client.responses.create(
    model=MODEL,
    instructions="You are a concise assistant for an online bookstore. "
                 "Answer only from the policy given. If unsure, say you will ask a human.",
    input="Policy: refunds within 7 days for unopened books.\\n\\n"
          "Customer: It's been 10 days and the book is unopened. Refund?",
    temperature=0,
)
print(response.output_text)` },
      ],
      asks: [
        ['What are the parts of a well-structured prompt?', 'Role, task, context or data, rules and constraints, the exact output format, and optionally a few examples. Plus a fallback for when the answer is unknown.'],
        ['Why put the data inside tags or delimiters?', 'So the model can tell instructions apart from content. It improves accuracy and reduces prompt injection, where text inside the data tries to act as new instructions.'],
        ['System prompt vs user prompt?', 'The system prompt sets standing behaviour and rules for the whole conversation; user messages carry each request. Rules that must always hold belong in the system prompt.'],
        ['How do you reduce made-up answers with just the prompt?', 'Give the source material, tell the model to answer only from it, and give an explicit way out like "say Not in the document". Ask for quotes or citations from the source.'],
        ['How do you manage prompts in a real codebase?', 'Keep them as templates in version control, separate from user data, test them on a fixed set of examples before each change, and log which prompt version produced each answer.'],
      ],
      practice: 'Rewrite this prompt so it is production-ready: "Read the email and tell me if it\'s urgent."',
      answer: ['Role and task: you triage support emails; decide urgency.', 'Define urgent precisely, e.g. money lost, account locked, security issue, deadline within 24 hours.', 'Put the email between clear tags so it is treated as data.', 'Fixed output: a label from a closed set (urgent / normal) plus a one-line reason, ideally as JSON.', 'A fallback: if the email is unclear, return normal with reason "unclear".', 'Temperature 0 and a test set of labelled emails to check it.'],
    },
    {
      key: 'prompt-advanced', name: 'Advanced prompting techniques',
      line: 'Few-shot examples, step-by-step reasoning, self-consistency, decomposition and prompt chaining: when each one helps and what it costs.',
      flow: 'Hard task → Split into steps (chain) → Step 1 prompt → Step 2 prompt → Step 3 prompt → Check → Answer',
      points: [
        'Zero-shot means just instructions. Few-shot adds 2–5 worked examples of input → output. Examples are the strongest way to show format, tone and edge cases, because the model copies patterns.',
        'Pick examples that cover the tricky cases (an empty input, an ambiguous one) and vary them, or the model will over-copy one style. Keep the same format in every example.',
        'Chain-of-thought: asking the model to reason step by step before the final answer improves maths, logic and multi-step questions. Ask for the reasoning and the final answer in separate, labelled parts so your code can read just the answer.',
        'Reasoning models already think internally. For them, give the goal and constraints clearly and skip "think step by step"; it adds little.',
        'Self-consistency: run the same question several times at a higher temperature and take the majority answer. It improves accuracy on reasoning tasks at the cost of more calls.',
        'Decomposition: break a big task into smaller ones the model does well, e.g. "list the claims", then "check each claim", then "write the verdict".',
        'Prompt chaining connects prompts in code: the output of one becomes the input of the next. Each step is simpler, easier to test and can use a different model.',
        'Role or persona prompts ("You are a senior security reviewer") steer vocabulary and focus, but they do not add knowledge. Pair them with real context.',
        'Every technique costs tokens or calls. Use the simplest prompt that passes your tests, and add techniques only where the tests show a gain.',
      ],
      table: [['Technique', 'Best for', 'Cost'], ['Few-shot examples', 'Format, tone, labels, edge cases', 'More input tokens'], ['Step-by-step reasoning', 'Maths, logic, multi-step', 'More output tokens'], ['Self-consistency (vote)', 'High-stakes reasoning answers', 'N times the calls'], ['Decomposition / chaining', 'Long or mixed tasks', 'More calls, but each is simpler'], ['Persona', 'Style and focus', 'Almost free']],
      mistakes: ['Few-shot examples that all look the same, so the model copies their quirks.', 'Parsing an answer out of free-form reasoning text instead of a labelled final-answer field.', 'Adding chain-of-thought to simple lookups, paying for tokens with no gain.', 'One giant prompt doing extraction, analysis and writing at once.'],
      tip: 'When asked "how would you improve accuracy", give a ladder: clearer instructions → few-shot examples → step-by-step or a reasoning model → split into a chain with a check step → self-consistency for the hardest cases, each justified by measured gains.',
      code: [
        { title: 'Building a few-shot prompt', run: true,
          src: `EXAMPLES = [
    ("The app crashes when I upload a photo", "bug"),
    ("Can you add dark mode?", "feature_request"),
    ("How do I reset my password?", "how_to"),
    ("", "unclear"),                      # an edge case on purpose
]

def few_shot_prompt(ticket):
    lines = ["Label each support ticket as one of: bug, feature_request, how_to, unclear.", ""]
    for text, label in EXAMPLES:
        lines.append(f"Ticket: {text or '(empty)'}")
        lines.append(f"Label: {label}")
        lines.append("")
    lines.append(f"Ticket: {ticket}")
    lines.append("Label:")
    return "\\n".join(lines)

print(few_shot_prompt("The checkout button does nothing on my phone"))` },
        { title: 'Self-consistency: majority vote over several answers', run: true, note: 'Here the "model" is simulated with random noise to show the idea; with a real model you would call it N times at temperature around 0.7.',
          src: `import random
from collections import Counter

def fake_model_answer(question, seed):
    # pretend the model gets the right answer 65% of the time
    random.seed(seed)
    return "42" if random.random() < 0.65 else random.choice(["40", "44", "24"])

def self_consistent(question, n=7):
    answers = [fake_model_answer(question, s) for s in range(n)]
    best, votes = Counter(answers).most_common(1)[0]
    return best, votes, answers

single = [fake_model_answer("q", s) == "42" for s in range(1000)]
print("one call is right:", sum(single) / len(single))

wins = 0
for trial in range(300):
    answers = [fake_model_answer("q", trial * 100 + s) for s in range(7)]
    wins += Counter(answers).most_common(1)[0][0] == "42"
print("majority of 7 is right:", wins / 300)` },
        { title: 'A prompt chain (OpenAI Python SDK)', note: 'Each step is a small, testable prompt. Needs pip install openai and OPENAI_API_KEY.',
          src: `import os
from openai import OpenAI

client = OpenAI()
MODEL = os.getenv("LLM_MODEL", "gpt-6.3-astra")

def ask(instructions, text):
    r = client.responses.create(model=MODEL, instructions=instructions, input=text, temperature=0)
    return r.output_text.strip()

review = "Battery life is great but the camera is blurry at night and the charger broke in a week."

aspects = ask("List each product aspect mentioned, one per line, as aspect: positive|negative.", review)
summary = ask("Write one sentence a product manager can act on, from these aspects.", aspects)
reply = ask("Write a 2-sentence polite reply to the customer that addresses the negatives.", review)

print(aspects, "\\n\\n", summary, "\\n\\n", reply)` },
      ],
      asks: [
        ['Zero-shot vs few-shot?', 'Zero-shot gives only instructions; few-shot adds a handful of worked input→output examples. Few-shot is the most reliable way to lock in format, labels and edge-case handling.'],
        ['What is chain-of-thought prompting and when does it help?', 'Asking the model to reason step by step before answering. It helps multi-step maths, logic and planning; it adds tokens and latency and does little for simple lookups.'],
        ['What is self-consistency?', 'Sampling several answers to the same question at non-zero temperature and taking the most common final answer. It raises accuracy on reasoning tasks at N times the cost.'],
        ['Why chain prompts instead of one big prompt?', 'Smaller prompts are easier to get right, test and debug; you can validate between steps, use cheaper models for easy steps and retry only the step that failed.'],
        ['How do you pick few-shot examples?', 'Real, varied examples that cover common and tricky cases, all in the same format, balanced across labels so the model does not learn a bias. Keep them few enough to fit the budget.'],
      ],
      practice: 'An LLM gets about 70% of multi-step pricing questions right ("3 items at ₹499 with 10% off the second, total?"). Propose how you would push accuracy above 95%.',
      answer: ['Measure first on a labelled set of real questions.', 'Better prompt: clear rules for discounts, plus 3 worked examples.', 'Ask for step-by-step working with a separate final-answer field, or use a reasoning model.', 'Better still: have the model only extract the numbers and rules as JSON, and compute the total in Python (tools beat the model at arithmetic).', 'Add a check step or majority vote for low-confidence cases, and re-measure after each change.'],
    },
    {
      key: 'llm-apis', name: 'Calling LLM APIs',
      line: 'Requests, messages, parameters, tokens and cost, streaming, rate limits and retries: everything you need to call a model from real code.',
      flow: 'Your app → HTTPS request (model, messages, settings, API key) → Provider API → Model\nModel → Response (text, tool calls, usage tokens) → Your app → Log tokens and cost',
      points: [
        'Every provider exposes an HTTPS API and official SDKs. A request carries the model name, the input (instructions plus messages), settings like temperature and max output tokens, and optional tools or an output schema.',
        'Messages have roles: system or developer (standing instructions), user (what the person said), assistant (what the model said earlier) and tool (results of tool calls). You resend earlier turns to give the model context.',
        'Keep the API key on the server, in an environment variable or a secrets manager. Never put it in browser or mobile code: anyone can read it there and spend your money.',
        'The response tells you the text, any tool calls, why it stopped (finished, hit the token limit, refused) and token usage. Log usage on every call: it is your cost and your best debugging signal.',
        'Cost = input tokens × input price + output tokens × output price. Output tokens usually cost several times more, so long answers are the expensive part. Prompt caching makes repeated long prefixes (like a big system prompt) much cheaper.',
        'Streaming sends tokens as they are generated. The total time is similar, but the user sees the first words in under a second, which feels far faster. Use it for any chat-like screen.',
        'Expect failures: rate limits (HTTP 429), timeouts, server errors (5xx) and overloaded models. Retry with exponential backoff and jitter, set a timeout, and cap the number of retries.',
        'Do not retry blindly on 400-type errors (bad request, invalid schema, content refused); fix the request instead.',
        'Wrap the provider behind your own small function or class. Then switching providers, adding logging, caching or a fallback model is a change in one place.',
      ],
      table: [['Setting', 'What it does', 'Typical value'], ['model', 'Which model answers', 'Pin an exact version in production'], ['instructions / system', 'Standing rules', 'Short, stable, versioned'], ['temperature', 'Randomness', '0–0.3 for facts, 0.7–1 for ideas'], ['max output tokens', 'Caps answer length', 'Just above what you need'], ['stream', 'Send tokens as they come', 'On for chat UIs'], ['tools / schema', 'Let it call functions or return JSON', 'When you need actions or structured data']],
      tableTitle: 'Request settings you will use',
      mistakes: ['Shipping the API key in front-end code.', 'No timeout, so one slow call hangs a request thread.', 'Retrying 400 errors forever.', 'Not logging token usage, then getting a surprise bill.', 'Calling the SDK all over the codebase instead of through one wrapper.'],
      tip: 'Say you would put one thin client wrapper in front of the provider with timeouts, retries with backoff, token and cost logging, and a fallback model. That single sentence signals production experience.',
      code: [
        { title: 'Retries with exponential backoff and jitter', run: true, note: 'The flaky_call function simulates an API that is rate-limited half the time.',
          src: `import random, time

class RateLimited(Exception): pass
class BadRequest(Exception): pass

def flaky_call(prompt):
    if random.random() < 0.5:
        raise RateLimited("429 too many requests")
    return f"answer to: {prompt}"

def call_with_retry(fn, *args, max_tries=5, base=0.2, cap=3.0):
    for attempt in range(1, max_tries + 1):
        try:
            return fn(*args)
        except BadRequest:
            raise                      # our bug: retrying will not help
        except RateLimited as e:
            if attempt == max_tries:
                raise
            delay = min(cap, base * 2 ** (attempt - 1))
            delay = random.uniform(0, delay)   # full jitter spreads retries out
            print(f"attempt {attempt} failed ({e}); waiting {delay:.2f}s")
            time.sleep(delay)

random.seed(3)
print(call_with_retry(flaky_call, "hello"))` },
        { title: 'Cost per call from token usage', run: true,
          src: `# prices per 1M tokens change often: keep them in config, not code
PRICES = {"small-model": (0.15, 0.60), "large-model": (2.50, 10.00)}

def cost(model, input_tokens, output_tokens):
    pin, pout = PRICES[model]
    return input_tokens / 1e6 * pin + output_tokens / 1e6 * pout

calls_per_day = 200_000
for model in PRICES:
    c = cost(model, input_tokens=1_200, output_tokens=300)
    print(f"{model}: USD {c:.5f} per call, USD {c * calls_per_day:,.0f} per day")` },
        { title: 'Streaming a response (OpenAI Python SDK)', note: 'Needs pip install openai and OPENAI_API_KEY. Prints text as it arrives.',
          src: `import os
from openai import OpenAI

client = OpenAI(timeout=30, max_retries=2)   # the SDK can retry for you too
MODEL = os.getenv("LLM_MODEL", "gpt-6.3-astra")

stream = client.responses.create(
    model=MODEL,
    input="Explain what a context window is in 3 short sentences.",
    stream=True,
)
for event in stream:
    if event.type == "response.output_text.delta":
        print(event.delta, end="", flush=True)
    elif event.type == "response.completed":
        usage = event.response.usage
        print(f"\\n\\n[tokens in={usage.input_tokens} out={usage.output_tokens}]")` },
      ],
      asks: [
        ['Where should the LLM API key live?', 'Only on the server, in environment variables or a secrets manager. Browser or app code is public, so a key there can be stolen and used to run up your bill.'],
        ['How is the cost of an LLM call calculated?', 'Input tokens times the input price plus output tokens times the output price (output is usually pricier). Cached prompt prefixes are cheaper. Log usage on every call to track it.'],
        ['Why stream responses?', 'The first tokens appear within a second, so the app feels fast even if the whole answer takes several seconds. It also lets you stop early.'],
        ['How do you handle a 429 rate-limit error?', 'Retry with exponential backoff and jitter up to a cap, respect any retry-after header, and reduce pressure with queues, batching, caching or a higher quota. Do not retry 400 errors.'],
        ['Why wrap the provider SDK in your own client?', 'One place for timeouts, retries, logging, cost tracking, caching and fallbacks, and switching models or providers does not touch the rest of the code.'],
      ],
      practice: 'Design the small Python class your team will use for every LLM call. List its methods and what it must handle.',
      answer: ['A single generate(prompt or messages, options) entry point, plus stream() for chat UIs.', 'Timeouts, retries with backoff for 429/5xx only, and a fallback model when the primary fails.', 'Logs: model, prompt version, token usage, latency, cost and a request id; never log secrets.', 'Optional cache for identical requests, and a rate limiter per user or tenant.', 'Config for model names and prices, not hard-coded values.', 'A fake implementation for tests so unit tests never call the real API.'],
    },
    {
      key: 'structured-outputs', name: 'Structured outputs and handling responses',
      line: 'Make the model return data your code can trust: JSON with a schema, validation, retries and safe parsing.',
      flow: 'Prompt + JSON schema → Model → JSON text → Parse → Validate against schema\nValidate → OK → Use in code\nValidate → Fails → Retry with the error message → Model',
      points: [
        'When code consumes the answer, never parse free text with regex. Ask for JSON that matches an exact schema: field names, types, allowed values and which fields are required.',
        'Modern APIs offer structured outputs: you pass a JSON schema (or a Pydantic model in Python) and the model is constrained to produce valid JSON that matches it. Use this whenever it is available.',
        'Still validate on your side. Schemas guarantee shape, not truth: a field can be well-formed and still wrong. Check business rules too (dates in range, totals add up, IDs exist).',
        'Use enums for labels ("bug" | "feature" | "question") so the model cannot invent a new category.',
        'Allow "unknown" or null for fields the input may not contain, or the model will invent values to fill required fields.',
        'If validation fails, retry once or twice and include the validation error in the new request ("field price must be a number"). Most failures fix themselves this way.',
        'Handle refusals and cut-offs: check why generation stopped. An answer cut off at the token limit is invalid JSON; a refusal has no data at all.',
        'Keep schemas small and flat. Big nested schemas cost more tokens and fail more often; split the extraction into steps if needed.',
      ],
      mistakes: ['Asking for "JSON" in words and parsing whatever comes back.', 'Required fields with no way to say "not present", so the model invents data.', 'Trusting schema-valid output as correct output.', 'Ignoring the stop reason, so truncated JSON crashes the parser.'],
      tip: 'Say: schema-constrained output where supported, Pydantic validation in code, enums for labels, nullable fields for missing data, and a retry that feeds the validation error back. Then mention business-rule checks beyond the schema.',
      code: [
        { title: 'Validate, then retry with the error', run: true, note: 'The fake model returns broken JSON first, then a fixed version when told what was wrong. No libraries needed.',
          src: `import json

SCHEMA = {"order_id": str, "issue": ["late", "damaged", "wrong_item", "other"], "refund_requested": bool}

def validate(data):
    errors = []
    for field, rule in SCHEMA.items():
        if field not in data:
            errors.append(f"missing field {field}")
        elif isinstance(rule, list):
            if data[field] not in rule:
                errors.append(f"{field} must be one of {rule}")
        elif not isinstance(data[field], rule):
            errors.append(f"{field} must be {rule.__name__}")
    return errors

attempts = iter([
    '{"order_id": "A1234", "issue": "broken", "refund_requested": "yes"}',
    '{"order_id": "A1234", "issue": "damaged", "refund_requested": true}',
])

def fake_model(prompt):
    return next(attempts)

prompt = "Extract order_id, issue and refund_requested from: Order A1234 arrived broken, I want my money back."
for attempt in range(3):
    raw = fake_model(prompt)
    try:
        data = json.loads(raw)
        errors = validate(data)
    except json.JSONDecodeError as e:
        errors = [f"invalid JSON: {e}"]
    if not errors:
        print("valid:", data)
        break
    print("attempt", attempt + 1, "errors:", errors)
    prompt += "\\nYour last answer had these problems, fix them: " + "; ".join(errors)` },
        { title: 'Schema-constrained output with Pydantic (OpenAI Python SDK)', note: 'Needs pip install openai pydantic and OPENAI_API_KEY.',
          src: `import os
from typing import Literal, Optional
from pydantic import BaseModel
from openai import OpenAI

class Ticket(BaseModel):
    order_id: Optional[str]          # None when the message has no order id
    issue: Literal["late", "damaged", "wrong_item", "other"]
    refund_requested: bool
    summary: str

client = OpenAI()
MODEL = os.getenv("LLM_MODEL", "gpt-6.3-astra")

response = client.responses.parse(
    model=MODEL,
    input=[
        {"role": "system", "content": "Extract the ticket fields. Use null for anything not stated."},
        {"role": "user", "content": "Order A1234 arrived broken. I want my money back."},
    ],
    text_format=Ticket,
)
ticket = response.output_parsed     # a Ticket object, already validated
print(ticket.model_dump())` },
      ],
      asks: [
        ['How do you get reliable JSON from an LLM?', 'Use the API\'s structured output mode with a JSON schema or Pydantic model, validate the result in code, use enums for categories and nullable fields for missing data, and retry with the validation error if it still fails.'],
        ['Does a valid schema mean the data is correct?', 'No. It guarantees shape and types, not truth. Add business-rule checks and, for important data, compare against sources or ask for evidence.'],
        ['Why include a way to say a field is missing?', 'If every field is required and non-null, the model fills gaps with invented values. Nullable or "unknown" lets it be honest.'],
        ['What should you check besides the content?', 'The stop reason: a response cut off by the token limit is incomplete JSON, and a refusal has no data. Handle both explicitly.'],
        ['How would you extract 40 fields from a long contract?', 'Split it: group related fields into a few smaller schemas or steps, possibly per section of the document, validate each, then merge. One huge schema is slow and error-prone.'],
      ],
      practice: 'You need to turn free-text restaurant orders ("2 paneer tikka, one without onion, and a coke") into structured data for the kitchen system. Design the schema and the safeguards.',
      answer: ['Schema: list of items, each with name, quantity (int ≥ 1), modifiers (list of strings) and notes; plus a needs_clarification flag.', 'Map names to the real menu: pass the menu in the prompt and use an enum or validate names in code.', 'Use structured output, then validate quantities and menu items; on failure retry with the error.', 'If anything is ambiguous, set needs_clarification and ask the customer instead of guessing.', 'Log raw text and parsed result, and test on 50 real orders including messy ones.'],
    },
    {
      key: 'conversational-apps', name: 'Conversations, memory and context windows',
      line: 'Build chat features that remember what matters without blowing the context window: history, trimming, summaries and long-term memory.',
      flow: 'User message → App loads history → Trim or summarise old turns → Model → Reply\nReply → Save turn to history store → Next message',
      points: [
        'The model is stateless. Your app stores every turn and sends the relevant part of the conversation with each request.',
        'Context grows with every turn, and so do cost and latency. You need a policy for what stays in the window.',
        'Sliding window: keep the system prompt plus the last N turns. Simple and cheap, but the bot forgets early details (like the user\'s name).',
        'Summary memory: when the history gets long, ask the model to summarise older turns into a short running summary and keep that instead of the raw turns.',
        'Token budgeting: decide a budget per part, for example system prompt 1k tokens, retrieved documents 4k, history 2k, answer 1k, and trim each part to fit.',
        'Long-term memory stores facts across sessions (preferences, past orders) in a database, and retrieves only the relevant ones for each new message. This is the same idea as RAG, applied to the user\'s own history.',
        'Keep important facts structured: a small profile object (name, language, plan) is more reliable than hoping a summary keeps them.',
        'Very long contexts are possible with modern models, but models pay less attention to the middle of very long inputs and cost goes up. Put the most important instructions at the start or end.',
        'Store conversations with a session id and user id, and respect privacy: let users delete history, and do not keep sensitive data longer than needed.',
      ],
      table: [['Strategy', 'Good', 'Bad'], ['Send everything', 'Simple, nothing lost', 'Cost and latency grow; eventually overflows'], ['Last N turns', 'Cheap, predictable', 'Forgets early facts'], ['Running summary', 'Keeps the gist of long chats', 'Loses detail; extra model calls'], ['Retrieved memories', 'Scales across sessions', 'Needs storage and retrieval logic']],
      mistakes: ['Sending the full history forever until requests fail.', 'Trimming that cuts the system prompt or splits a tool call from its result.', 'Relying only on a free-text summary for facts like names or order IDs.', 'Keeping personal data in logs with no retention policy.'],
      tip: 'Describe layered memory: system prompt, structured profile facts, a running summary of older turns, the last few raw turns, and retrieved long-term memories, all within a token budget.',
      code: [
        { title: 'Trim history to a token budget', run: true, note: 'Keeps the system prompt, then adds the newest turns until the budget is used.',
          src: `def tokens(text):
    return max(1, len(text) // 4)

def fit_to_budget(system, history, budget):
    used = tokens(system)
    kept = []
    for turn in reversed(history):          # newest first
        t = tokens(turn["content"])
        if used + t > budget:
            break
        kept.append(turn)
        used += t
    return [{"role": "system", "content": system}] + list(reversed(kept)), used

system = "You are a helpful travel assistant. Answer briefly."
history = []
for i in range(1, 21):
    history.append({"role": "user", "content": f"Question {i}: what about city number {i}? " * 3})
    history.append({"role": "assistant", "content": f"Answer {i}: city {i} is nice in spring. " * 3})

messages, used = fit_to_budget(system, history, budget=400)
print(f"kept {len(messages) - 1} of {len(history)} turns, ~{used} tokens")
print("oldest kept:", messages[1]["content"][:40])` },
        { title: 'Running summary of older turns', run: true, note: 'summarise() stands in for a model call that condenses old turns.',
          src: `def summarise(old_summary, turns):
    # in a real app: ask the model "update this summary with these turns, keep names, ids and decisions"
    facts = [t["content"] for t in turns if t["role"] == "user"]
    return (old_summary + " | " if old_summary else "") + "; ".join(f[:30] for f in facts)

KEEP_RAW = 4
summary, history = "", []

def add_turn(role, content):
    global summary, history
    history.append({"role": role, "content": content})
    if len(history) > KEEP_RAW * 2:
        old, history = history[:-KEEP_RAW], history[-KEEP_RAW:]
        summary = summarise(summary, old)

for i, msg in enumerate(["I'm Riya, flying to Goa", "Budget is 20k", "Prefer beach hotels",
                         "Travelling on 12 March", "Need airport pickup", "Vegetarian food please"]):
    add_turn("user", msg)
    add_turn("assistant", f"Noted ({i})")

print("summary:", summary)
print("raw turns kept:", [t["content"] for t in history])` },
      ],
      asks: [
        ['How does a chat app "remember" previous messages?', 'It stores the conversation and sends the relevant turns again with each request; the model itself keeps nothing between calls.'],
        ['What happens as a conversation grows, and how do you handle it?', 'Cost and latency rise and eventually the context overflows. Use a sliding window, summarise older turns, keep key facts in structured memory and retrieve long-term memories only when relevant.'],
        ['Sliding window vs summary memory?', 'Sliding window keeps the last N turns verbatim, cheap but forgets early details. Summary memory compresses older turns into a short summary, keeping the gist at the cost of detail and extra calls. Often combined.'],
        ['What is long-term memory for a chatbot?', 'Facts saved across sessions in a database (preferences, past issues) and retrieved by relevance for each new message, usually with embeddings, so only what matters is put in the prompt.'],
        ['Where should the most important instructions go in a long prompt?', 'At the start (system prompt) and, for very long inputs, repeated or summarised near the end. Models attend less reliably to the middle of long contexts.'],
      ],
      practice: 'Design memory for a travel-booking assistant used over several days by the same user. What do you store, where, and what goes into each request?',
      answer: ['A structured profile (name, home city, dietary needs, budget) in a database, updated when the user states a fact.', 'Per-trip state: destination, dates, bookings made, open questions.', 'Raw recent turns plus a running summary of older ones for the current session.', 'Past trips and preferences retrieved by relevance for the current request.', 'A token budget for each part, and user controls to view and delete what is stored.'],
    },
    {
      key: 'function-calling', name: 'Function calling and tool use',
      line: 'Let the model ask your code to do things (look up an order, search, calculate) and use the results in its answer.',
      flow: 'User question → Model (with tool list) → Tool call: name + JSON arguments\nYour code → Runs the function (with permission checks) → Tool result → Model → Final answer',
      points: [
        'Function calling (tool use) lets the model request an action instead of only writing text. You describe tools with a name, a description and a JSON schema for the arguments.',
        'The model never runs anything itself. It returns "call get_order with {order_id: A1234}". Your code decides whether to run it, runs it, and sends the result back.',
        'The loop: send the question and tool list → if the model asks for tools, run them and append the results → call the model again → repeat until it gives a final answer. Cap the number of rounds.',
        'Tool descriptions are prompts. Say exactly when to use the tool and what each argument means; vague descriptions cause wrong or missing calls.',
        'Validate arguments before running anything, and check permissions in your code, not in the prompt: the user can only see their own orders, no matter what the model asks for.',
        'Keep tools small and specific (get_order, cancel_order) rather than one "run_sql" tool. Narrow tools are safer and easier for the model to use correctly.',
        'Separate read tools from write tools. For actions with real effects (refunds, emails, deletes), require confirmation from the user or a human, and make them idempotent.',
        'Return tool results that are short and structured. Errors should be returned as results too ("order not found") so the model can explain or try something else.',
        'Tools are how LLMs get fresh or private data and do exact work (maths, dates, database lookups). They are the foundation of agents.',
      ],
      mistakes: ['Letting the model decide permissions ("only show your own orders") instead of enforcing them in code.', 'One giant tool that runs arbitrary SQL or shell commands.', 'No limit on tool-call rounds, so a confused model loops forever.', 'Throwing exceptions on tool errors instead of returning them to the model.'],
      tip: 'Walk through the loop with a concrete example and stress that the model only proposes calls; your code validates arguments, enforces permissions, confirms risky actions and caps the rounds.',
      code: [
        { title: 'The tool-calling loop, with a scripted model', run: true, note: 'scripted_model plays the model: first it asks for a tool, then it answers using the result. The loop is exactly what you write for a real model.',
          src: `import json

ORDERS = {"A1234": {"user": "u1", "status": "shipped", "eta": "2 days"},
          "B9999": {"user": "u2", "status": "delivered", "eta": None}}

def get_order(order_id, current_user):
    order = ORDERS.get(order_id)
    if not order:
        return {"error": "order not found"}
    if order["user"] != current_user:          # permission check lives in code
        return {"error": "not your order"}
    return {"order_id": order_id, "status": order["status"], "eta": order["eta"]}

TOOLS = {"get_order": get_order}

def scripted_model(messages):
    last = messages[-1]
    if last["role"] == "user":
        return {"tool_call": {"name": "get_order", "arguments": json.dumps({"order_id": "A1234"})}}
    result = json.loads(last["content"])
    if "error" in result:
        return {"text": "Sorry, I couldn't find that order for your account."}
    return {"text": f"Your order {result['order_id']} is {result['status']}, arriving in {result['eta']}."}

def run(question, user, max_rounds=5):
    messages = [{"role": "user", "content": question}]
    for _ in range(max_rounds):
        out = scripted_model(messages)
        if "text" in out:
            return out["text"]
        call = out["tool_call"]
        args = json.loads(call["arguments"])
        result = TOOLS[call["name"]](**args, current_user=user)
        print("tool", call["name"], args, "->", result)
        messages.append({"role": "tool", "content": json.dumps(result)})
    return "Stopped: too many tool calls."

print(run("Where is my order A1234?", user="u1"))
print(run("Where is my order A1234?", user="u2"))` },
        { title: 'Real tool calling (OpenAI Python SDK, Responses API)', note: 'Needs pip install openai and OPENAI_API_KEY.',
          src: `import json, os
from openai import OpenAI

client = OpenAI()
MODEL = os.getenv("LLM_MODEL", "gpt-6.3-astra")

tools = [{
    "type": "function",
    "name": "get_order",
    "description": "Look up the status of one of the current user's orders by its id, e.g. A1234.",
    "parameters": {
        "type": "object",
        "properties": {"order_id": {"type": "string", "description": "The order id"}},
        "required": ["order_id"],
        "additionalProperties": False,
    },
    "strict": True,
}]

def get_order(order_id):
    return {"order_id": order_id, "status": "shipped", "eta": "2 days"}   # your database here

history = [{"role": "user", "content": "Where is my order A1234?"}]
for _ in range(5):                                   # cap the rounds
    response = client.responses.create(model=MODEL, tools=tools, input=history)
    history += response.output
    calls = [item for item in response.output if item.type == "function_call"]
    if not calls:
        print(response.output_text)
        break
    for call in calls:
        args = json.loads(call.arguments)
        result = get_order(**args)                   # validate + check permissions here
        history.append({"type": "function_call_output", "call_id": call.call_id, "output": json.dumps(result)})` },
      ],
      asks: [
        ['Does the model execute the function?', 'No. It returns the function name and JSON arguments; your application validates them, checks permissions, runs the function and sends the result back for the final answer.'],
        ['Where should permission checks live?', 'In your code that executes the tool, using the authenticated user\'s identity, never in the prompt. Prompts can be bypassed or injected.'],
        ['How do you make tool use safe for actions like refunds?', 'Narrow tools, validated arguments, server-side permission checks, user or human confirmation before irreversible actions, idempotency keys, limits on amounts and full audit logs.'],
        ['How do you stop infinite tool loops?', 'Cap the number of rounds and total tokens or time, detect repeated identical calls, and return a graceful message when limits are hit.'],
        ['What makes a good tool description?', 'A clear name, when to use it and when not to, what each argument means with an example format, and what the result contains. It is effectively a prompt for that tool.'],
      ],
      practice: 'Design the tools for a food-delivery support bot that can check order status, cancel an order within 2 minutes of placing it, and raise a complaint. Note the safety rules for each.',
      answer: ['get_order_status(order_id): read-only; only the signed-in user\'s orders.', 'cancel_order(order_id): checks in code that the order is the user\'s and within the 2-minute window; asks the user to confirm first; idempotent.', 'create_complaint(order_id, category, description): validates category from an enum; rate-limited per user.', 'All tools return structured results and errors; the loop is capped; every call is logged with user id.', 'The prompt explains when to use each tool, but rules are enforced in code.'],
    },
    {
      key: 'evaluating-outputs', name: 'Evaluating LLM outputs and hallucinations',
      line: 'How to know your LLM feature works: test sets, automatic checks, LLM-as-judge, human review, and catching hallucinations before users do.',
      flow: 'Real examples → Test set (input + what good looks like) → Run prompt or model version → Scores (checks, judge, humans)\nScores → Compare with the last version → Ship only if better and no regressions',
      points: [
        'Treat prompts and model choices like code: every change is tested against a fixed evaluation set before it ships. Without evals you are guessing.',
        'Start an eval set with 30–100 real inputs, including the hard and weird ones from production. Add every bug you find as a new case.',
        'Deterministic checks first: valid JSON, label in the allowed set, required facts present, no banned phrases, length limits. They are free, fast and exact.',
        'Reference-based scoring: compare with a known correct answer (exact match for labels, similarity or key-fact overlap for text).',
        'LLM-as-judge: a strong model grades outputs against a clear rubric ("Is every claim supported by the source? yes/no + reason"). Use specific yes/no criteria, not a vague 1–10 score, and check the judge against human labels.',
        'Hallucination checks for grounded answers: is each claim supported by the given documents? Ask for citations and verify that the cited text actually says it.',
        'Human review is the ground truth. Sample real traffic weekly, label it, and use those labels to calibrate your automatic checks.',
        'Track quality, latency and cost together. A version that is 2% better but twice as slow or expensive may be a worse product.',
        'In production, add guardrails: input checks (prompt injection, PII), output checks (format, policy), and user feedback buttons that flow back into the eval set.',
      ],
      table: [['Method', 'Speed / cost', 'Catches'], ['Rule checks', 'Instant, free', 'Format, labels, banned content, length'], ['Reference match', 'Fast', 'Wrong labels or missing key facts'], ['LLM-as-judge', 'Medium', 'Faithfulness, helpfulness, tone (with a rubric)'], ['Human review', 'Slow, costly', 'Everything; the ground truth'], ['User feedback', 'Free, noisy', 'Real-world failures you did not think of']],
      mistakes: ['Testing a prompt on two examples by eye and shipping it.', 'A judge prompt that asks for "a score from 1 to 10" with no rubric.', 'Never checking the judge against human labels.', 'Measuring only quality and ignoring latency and cost.'],
      tip: 'Describe an eval loop: a versioned test set from real traffic, cheap rule checks, a rubric-based judge validated against human labels, regression comparison before every release, and production feedback feeding new cases.',
      code: [
        { title: 'A small evaluation harness', run: true, note: 'Two "prompt versions" are simulated as functions. The harness scores them on the same test set and compares.',
          src: `TEST_SET = [
    {"input": "App crashes on login", "expected": "bug"},
    {"input": "Please add UPI payments", "expected": "feature_request"},
    {"input": "How do I change my email?", "expected": "how_to"},
    {"input": "Payment failed but money was deducted", "expected": "bug"},
    {"input": "Love the new design!", "expected": "other"},
]
ALLOWED = {"bug", "feature_request", "how_to", "other"}

def prompt_v1(text):                       # stands in for model + prompt version 1
    t = text.lower()
    return "bug" if "crash" in t else "feature_request" if "add" in t else "how_to"

def prompt_v2(text):                       # version 2 handles more cases
    t = text.lower()
    if any(w in t for w in ["crash", "failed", "error", "deducted"]): return "bug"
    if any(w in t for w in ["add", "please support"]): return "feature_request"
    if t.startswith(("how", "where", "can i")): return "how_to"
    return "other"

def evaluate(fn):
    correct, invalid, failures = 0, 0, []
    for case in TEST_SET:
        out = fn(case["input"])
        if out not in ALLOWED:
            invalid += 1
        if out == case["expected"]:
            correct += 1
        else:
            failures.append((case["input"], out, case["expected"]))
    return correct / len(TEST_SET), invalid, failures

for name, fn in [("v1", prompt_v1), ("v2", prompt_v2)]:
    acc, invalid, failures = evaluate(fn)
    print(f"{name}: accuracy {acc:.0%}, invalid {invalid}")
    for f in failures:
        print("   wrong:", f)` },
        { title: 'An LLM-as-judge rubric', run: true, note: 'The judge prompt is what matters: specific yes/no questions, the source text, and a fixed output format.',
          src: `JUDGE_PROMPT = """You are grading an answer for factual grounding.

<source>
{source}
</source>

<answer>
{answer}
</answer>

For each question reply yes or no, then one short reason:
1. Is every factual claim in the answer supported by the source?
2. Does the answer avoid adding facts that are not in the source?
3. Does it answer the user's question directly?

Return JSON: {{"supported": "yes|no", "no_extra_facts": "yes|no", "direct": "yes|no", "reason": "..."}}"""

print(JUDGE_PROMPT.format(
    source="Refunds are allowed within 7 days of delivery for unopened books.",
    answer="You can get a refund within 30 days, even if opened."))` },
      ],
      asks: [
        ['How do you evaluate an LLM feature before shipping?', 'Run it on a versioned test set of real examples with rule checks, reference comparisons and a rubric-based LLM judge, compare against the current version for regressions, and review a sample by hand.'],
        ['What is LLM-as-judge and what are its risks?', 'Using a model to grade outputs against a rubric. Risks: bias toward longer or its own style, inconsistency, and blind spots. Mitigate with specific yes/no criteria and by checking agreement with human labels.'],
        ['How do you detect hallucinations in a RAG answer?', 'Check each claim against the retrieved sources (by a judge or entailment check), require citations and verify the cited passages, and flag answers with unsupported claims.'],
        ['Where do good test cases come from?', 'Real user inputs, especially failures and edge cases from production logs and feedback, plus a few synthetic cases for known risks. Every bug becomes a new test.'],
        ['Why track latency and cost in evals?', 'Because product quality includes speed and unit cost; a slightly more accurate version that is much slower or more expensive can be the wrong choice.'],
      ],
      practice: 'Your team changed the system prompt of a customer-support bot and complaints went up. Describe the evaluation process that would have caught this, and what you set up now.',
      answer: ['A versioned eval set from real conversations, including past complaints and tricky cases.', 'Rule checks (format, policy phrases), a rubric judge for correctness and tone, calibrated with human labels.', 'Run old vs new prompt on the same set before release and block on regressions.', 'Roll out gradually (a percentage of traffic) and watch feedback, escalation rate and complaint rate.', 'Feed new failures back into the eval set.'],
    },
    {
      key: 'project-ticket-triage', name: 'Project: a support-ticket triage assistant',
      line: 'Put the chapter together: classify incoming tickets, extract details as JSON, look up the order with a tool, draft a reply, and evaluate it.',
      flow: 'New ticket → Classify (label + urgency) → Extract fields (JSON) → Tool: look up order\nLook up order → Draft reply (grounded in policy) → Checks → Agent reviews and sends',
      points: [
        'Goal: help a support team handle tickets faster without letting the bot send anything unchecked. The model drafts; a human approves.',
        'Step 1, classify: label (bug, billing, delivery, how_to, other) and urgency (high, normal) with a closed set, temperature 0 and a few examples.',
        'Step 2, extract: order id, product, amount and what the customer wants, as schema-validated JSON with nulls for missing fields.',
        'Step 3, look up: if there is an order id, call a get_order tool (read-only, checked against the customer\'s account) to fetch status and dates.',
        'Step 4, draft: write a reply using only the policy text and the order facts, with a fallback line when the policy does not cover the case.',
        'Step 5, check: rule checks on the draft (no promises of refunds beyond policy, no internal notes, length) before it reaches an agent.',
        'Evaluation: 50 real past tickets with the agent\'s final reply as reference; measure label accuracy, field accuracy, and judge-rated correctness of drafts.',
        'Ship behind a flag: drafts shown to agents only, track how often they send it unchanged, edit it, or discard it. That number is your real quality metric.',
      ],
      mistakes: ['Letting the bot reply directly to customers on day one.', 'One prompt doing classification, extraction and writing.', 'Letting the draft invent policy.'],
      tip: 'Describe it as a pipeline of small steps with a human in the loop, and name the metric you would watch in production (drafts sent unchanged vs edited vs discarded).',
      code: [
        { title: 'The whole pipeline with stand-in steps', run: true, note: 'Each function is where a model call or a real system goes. The structure, checks and hand-off are the real lesson.',
          src: `import json, re

POLICY = "Refunds within 7 days of delivery. Late deliveries over 3 days get a ₹100 coupon."
ORDERS = {"A1234": {"customer": "c1", "status": "delivered", "days_since_delivery": 2, "late_by_days": 4}}

def classify(text):                                   # model call: closed labels, temperature 0
    t = text.lower()
    label = "delivery" if "late" in t or "deliver" in t else "billing" if "refund" in t else "other"
    urgency = "high" if any(w in t for w in ["urgent", "angry", "deducted"]) else "normal"
    return {"label": label, "urgency": urgency}

def extract(text):                                    # model call: schema-validated JSON
    m = re.search(r"\\b([A-Z]\\d{4})\\b", text)
    return {"order_id": m.group(1) if m else None, "wants_refund": "refund" in text.lower()}

def get_order(order_id, customer):                    # tool: read-only, permission checked
    o = ORDERS.get(order_id)
    return o if o and o["customer"] == customer else None

def draft_reply(fields, order):                       # model call: grounded in POLICY + order facts
    if not order:
        return "Thanks for writing in. Could you share your order id so we can check?"
    parts = []
    if order["late_by_days"] and order["late_by_days"] > 3:
        parts.append("Sorry your order arrived late; we've added a ₹100 coupon to your account.")
    if fields["wants_refund"] and order["days_since_delivery"] <= 7:
        parts.append("You're within the 7-day refund window, so we can start a refund for you.")
    return " ".join(parts) or "Thanks for reaching out, we're looking into it."

def checks(reply):
    problems = []
    if re.search(r"refund.*(guarantee|always|any time)", reply, re.I): problems.append("over-promises refunds")
    if len(reply) > 400: problems.append("too long")
    return problems

ticket = {"customer": "c1", "text": "Order A1234 came 4 days late. I want a refund, this is urgent."}
c = classify(ticket["text"]); f = extract(ticket["text"])
order = get_order(f["order_id"], ticket["customer"]) if f["order_id"] else None
reply = draft_reply(f, order)
print(json.dumps({"class": c, "fields": f, "draft": reply, "checks": checks(reply) or "ok"}, indent=2, ensure_ascii=False))
print("-> sent to an agent for approval")` },
      ],
      asks: [
        ['Why split the triage into several model calls?', 'Each step is simpler, testable on its own, can use a cheaper model and can be validated before the next step, so errors are caught early and easy to locate.'],
        ['Why keep a human in the loop at first?', 'Drafts can be wrong or off-policy; a human approval step protects customers while you measure real quality, and the agent edits become training and test data.'],
        ['What production metric tells you the assistant is good?', 'The share of drafts agents send unchanged vs edited vs discarded, plus time saved per ticket and customer satisfaction, tracked over time.'],
        ['How do you stop the draft from inventing policy?', 'Give the exact policy text, instruct it to answer only from that with a fallback, and run checks on the draft for promises not in the policy.'],
      ],
      practice: 'Extend the project: the support team also wants the bot to merge duplicate tickets from the same customer about the same order. How would you add that safely?',
      answer: ['Detect candidates in code first: same customer and order id within a time window.', 'Use the model (or embeddings similarity) only to confirm the two tickets are about the same issue.', 'Suggest the merge to an agent rather than merging automatically.', 'Log decisions and measure precision on past tickets before turning it on.'],
    },
  ],
},
] };
