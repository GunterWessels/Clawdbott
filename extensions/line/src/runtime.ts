import type { ClawdbotPluginRuntime } from "clawdbot/plugin-sdk";

let runtime: ClawdbotPluginRuntime | null = null;

export function setLineRuntime(r: ClawdbotPluginRuntime): void {
  runtime = r;
}

export function getLineRuntime(): ClawdbotPluginRuntime {
  if (!runtime) {
    throw new Error("LINE runtime not initialized - plugin not registered");
  }
  return runtime;
}
