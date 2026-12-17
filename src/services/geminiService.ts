// Deprecated: do not call AI providers with a browser-exposed API key.
// Any future assistant must use a server-side endpoint with rate limiting.
export const initializeChat = (): void => {
  throw new Error('AI sales chat is not enabled on this static site.');
};

export const sendMessageToGemini = async (_message: string): Promise<string> => {
  throw new Error('AI sales chat is not enabled on this static site.');
};
