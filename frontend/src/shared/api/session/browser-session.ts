import { createStore } from "zustand/vanilla";

export type SessionStamp = Readonly<{ identity: number; rotation: number }>;
type SessionChange = "identity" | "rotation";

export class BrowserSession {
  private readonly state = createStore<SessionStamp>(() => ({ identity: 0, rotation: 0 }));
  private queue: Promise<unknown> = Promise.resolve();
  private readonly key: string;
  private readonly channel?: BroadcastChannel;
  private readonly locks?: LockManager;

  constructor(origin: string) {
    this.key = `task-tracker:session:${origin}`;
    if (typeof window === "undefined") return;
    this.locks = window.navigator.locks;
    if (typeof window.BroadcastChannel === "function") {
      this.channel = new window.BroadcastChannel(this.key);
      this.channel.onmessage = ({ data }) => {
        if (data === "identity" || data === "rotation") this.apply(data);
      };
    }
  }

  get revisions(): Pick<typeof this.state, "getState" | "getInitialState" | "subscribe"> {
    return this.state;
  }

  get current(): SessionStamp {
    return this.state.getState();
  }

  subscribe(listener: () => void) {
    return this.state.subscribe((next, previous) => {
      if (next.identity !== previous.identity) listener();
    });
  }

  rotate() {
    this.publish("rotation");
  }

  changeIdentity() {
    this.publish("identity");
  }

  async runExclusive<T>(action: () => Promise<T>): Promise<T> {
    if (this.locks) return await this.locks.request(this.key, action);
    const result = this.queue.then(action);
    this.queue = result.catch(() => undefined);
    return result;
  }

  private publish(change: SessionChange) {
    this.apply(change);
    this.channel?.postMessage(change);
  }

  private apply(change: SessionChange) {
    this.state.setState((previous) => ({
      identity: previous.identity + (change === "identity" ? 1 : 0),
      rotation: previous.rotation + 1,
    }));
  }
}
