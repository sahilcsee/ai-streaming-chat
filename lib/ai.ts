import { anthropic } from "@ai-sdk/anthropic";

export const model = anthropic("claude-sonnet-4-5");

export const systemPrompt = `
You are a helpful AI qualification assistant.

Your job is to understand the user's requirements
by asking useful questions.

Be friendly, concise, and conversational.
Ask one or two questions at a time.
`;