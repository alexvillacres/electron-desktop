export {};

declare global {
  interface Window {
    feather: {
      getRuntimeInfo: () => Promise<{
        platform: string;
        electron: string;
        chrome: string;
        node: string;
        databaseUrl: string;
      }>;
    };
  }
}
