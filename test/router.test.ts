import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test } from "node:test";

// what the router uses of a browser, with a history that can be gone back through
const page = new EventTarget(),
  entries = [{ state: null as any, url: "http://test/app/one" }],
  asked: string[] = [];
let now = 0,
  answer = true;
const location = {
    get href() {
      return entries[now].url;
    },
    origin: "http://test",
    assign: () => {},
    replace: () => {},
  },
  // the browser's own popstate is trusted, which one made here can't be
  moveTo = (to: number) => {
    now = to;
    const event = new Event("popstate");
    Object.defineProperty(event, "isTrusted", { value: true });
    page.dispatchEvent(event);
  },
  history = {
    get state() {
      return entries[now].state;
    },
    pushState: (state: any, _: string, url: URL) => {
      entries.splice(++now, Infinity, { state, url: String(url) });
    },
    replaceState: (state: any, _: string, url: URL | string = location.href) => {
      entries[now] = { state, url: String(url) };
    },
    go: (by: number) => moveTo(now + by),
  };
Object.assign(globalThis, {
  location,
  history,
  document: new EventTarget(),
  addEventListener: page.addEventListener.bind(page),
  removeEventListener: page.removeEventListener.bind(page),
  dispatchEvent: page.dispatchEvent.bind(page),
  confirm: (message: string) => {
    asked.push(message);
    return answer;
  },
});

registerHooks({
  // node's build of solid is for servers
  resolve: (specifier, context, next) =>
    next(
      specifier,
      specifier === "solid-js" ? { ...context, conditions: ["browser", "import"] } : context,
    ),
  // as vite replaces it
  load: (url, context, next) => {
    const loaded = next(url, context);
    if (!url.endsWith("/src/router.ts")) return loaded;
    const source = String(loaded.source).replace("import.meta.env.BASE_URL", '"/app/"');
    return { ...loaded, source };
  },
});
const { flush } = await import("solid-js"),
  { beforeNavigate, navigate, route } = await import("../src/router.ts"),
  at = () => {
    flush();
    return [new URL(location.href).pathname, route().pathname];
  },
  // whether the browser is told to ask before the tab's closed
  unloadAsks = () => !page.dispatchEvent(new Event("beforeunload", { cancelable: true }));
page.dispatchEvent(new Event("popstate"));

test("a page is left without asking, unless something on it asks", () => {
  navigate("/two");
  assert.deepEqual(at(), ["/app/two", "/two"]);
  assert.equal(unloadAsks(), false);
  assert.deepEqual(asked, []);
});

test("asks once before leaving, and stays if it's refused", () => {
  const release = [beforeNavigate("Leave?"), beforeNavigate("Leave?")];
  answer = false;
  navigate("/three");
  assert.deepEqual([at(), asked], [["/app/two", "/two"], ["Leave?"]]);
  assert.equal(unloadAsks(), true);
  // a query parameter or the same page isn't leaving it
  navigate("/two?tab=a");
  assert.deepEqual([at(), asked.length], [["/app/two", "/two"], 1]);
  answer = true;
  navigate("/three");
  assert.deepEqual([at(), asked.length], [["/app/three", "/three"], 2]);
  // each lets go of its own
  release[0]();
  assert.equal(unloadAsks(), true);
  release[1]();
  assert.equal(unloadAsks(), false);
  navigate("/two");
  assert.equal(asked.length, 2);
});

test("going back asks too, and returns to the page if it's refused", () => {
  const before = asked.length,
    release = beforeNavigate("Leave?");
  answer = false;
  history.go(-1);
  assert.deepEqual([at(), asked.length], [["/app/two", "/two"], before + 1]);
  answer = true;
  history.go(-1);
  assert.deepEqual([at(), asked.length], [["/app/three", "/three"], before + 2]);
  release();
  // and forward again, unasked
  history.go(1);
  assert.deepEqual([at(), asked.length], [["/app/two", "/two"], before + 2]);
});
