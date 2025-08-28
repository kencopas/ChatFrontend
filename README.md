# Chat Frontend

This is a simple **Next.js + TailwindCSS** chatbot frontend that mimics the chatgpt.com interface. It supports **Markdown rendering** (including headers, lists, code blocks) for AI responses, and is designed to plug into **any chatbot backend**.

---

## Quick Setup

### 1. Install Dependencies
```bash
npm install
npm install react-markdown remark-gfm
```

### 2. Run Frontend
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to verify success.

### 3. Setup Backend

To use your own endpoint, change the url [here](src/app/page.tsx#L26) (if the link doesn't work, it's in src/app/page.tsx on line 26).

This POST request sends this payload:

```json
{"userQuery": "This is the user query"}
```

And it expects this response:

```json
{"markdown": "Metacognition is blah blah blah..."}
```
