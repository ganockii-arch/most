"use strict";
(() => {
  // src/session.ts
  var sha256hex = async (s) => {
    const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
  };
  var genPass = (n = 6) => {
    const abc = "23456789abcdefghjkmnpqrstuvwxyz";
    let s = "";
    const a = new Uint32Array(n);
    crypto.getRandomValues(a);
    for (let i = 0; i < n; i++) s += abc[a[i] % abc.length];
    return s;
  };
  var CHUNK = 64 * 1024;
  var AgentSession = class {
    constructor(hooks) {
      this.hooks = hooks;
    }
    ws = null;
    pc = null;
    dc = null;
    stream = null;
    rec = null;
    recChunks = [];
    statsTimer = null;
    opts = null;
    attempt = 0;
    reconnectT = null;
    manualClose = false;
    iceQ = [];
    opId = "";
    sid = 0;
    startedAt = 0;
    incoming = /* @__PURE__ */ new Map();
    id = "";
    oneTimePass = genPass();
    /* ── подключение к брокеру (с автореконнектом каждые 3 с) ── */
    connect(s) {
      this.opts = s;
      this.manualClose = false;
      this.attempt = 0;
      if (this.reconnectT) {
        clearTimeout(this.reconnectT);
        this.reconnectT = null;
      }
      this.open();
    }
    open() {
      if (!this.opts) return;
      this.hooks.onState(this.attempt ? "reconnecting" : "connecting", { attempt: this.attempt });
      let ws;
      try {
        ws = new WebSocket(this.opts.broker);
      } catch {
        this.hooks.onLog("error", "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u0430\u0434\u0440\u0435\u0441 \u0431\u0440\u043E\u043A\u0435\u0440\u0430");
        this.scheduleReconnect();
        return;
      }
      this.ws = ws;
      ws.onopen = () => {
        this.attempt = 0;
        ws.send(JSON.stringify({ t: "hello", role: "agent", name: this.opts.name ?? "\u0410\u0433\u0435\u043D\u0442", uid: this.opts.persistentId || void 0, os: "windows", version: window.most?.version ?? "1.0.0" }));
      };
      ws.onmessage = (e) => this.onSignal(JSON.parse(e.data));
      ws.onclose = () => {
        if (this.ws === ws) this.ws = null;
        this.scheduleReconnect();
      };
      ws.onerror = () => this.hooks.onLog("error", "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F \u0441 \u0431\u0440\u043E\u043A\u0435\u0440\u043E\u043C");
    }
    scheduleReconnect() {
      if (this.manualClose || !this.opts) {
        this.hooks.onState("offline");
        return;
      }
      this.attempt++;
      this.hooks.onState("reconnecting", { attempt: this.attempt });
      this.hooks.onLog("reconnect", `\u0421\u0432\u044F\u0437\u044C \u0441 \u0431\u0440\u043E\u043A\u0435\u0440\u043E\u043C \u043F\u043E\u0442\u0435\u0440\u044F\u043D\u0430 \u2014 \u043F\u0435\u0440\u0435\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435, \u043F\u043E\u043F\u044B\u0442\u043A\u0430 ${this.attempt} (\u0447\u0435\u0440\u0435\u0437 3 \u0441)`);
      this.reconnectT = window.setTimeout(() => {
        this.reconnectT = null;
        this.open();
      }, 3e3);
    }
    send(o) {
      if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify(o));
    }
    dsend(o) {
      if (this.dc?.readyState === "open") this.dc.send(JSON.stringify(o));
    }
    async onSignal(m) {
      switch (m.t) {
        case "hello-ok":
          this.id = m.id;
          this.oneTimePass = genPass();
          this.hooks.onState("online");
          this.hooks.onLog("online", `\u0410\u0433\u0435\u043D\u0442 \u0432 \u0441\u0435\u0442\u0438, ID ${m.id}`);
          window.most?.setTrayText?.(this.id);
          break;
        case "call": {
          this.opId = m.from;
          const settings = await window.most.settings.get();
          let ok = false;
          if (settings.unattended && settings.passHash) {
            ok = await sha256hex(String(m.pass)) === settings.passHash;
            this.hooks.onLog("auth", ok ? "\u041D\u0435\u043A\u043E\u043D\u0442\u0440\u043E\u043B\u0438\u0440\u0443\u0435\u043C\u044B\u0439 \u0434\u043E\u0441\u0442\u0443\u043F: \u043F\u0430\u0440\u043E\u043B\u044C \u0432\u0435\u0440\u0435\u043D" : "\u041D\u0435\u043A\u043E\u043D\u0442\u0440\u043E\u043B\u0438\u0440\u0443\u0435\u043C\u044B\u0439 \u0434\u043E\u0441\u0442\u0443\u043F: \u041D\u0415\u0412\u0415\u0420\u041D\u042B\u0419 \u043F\u0430\u0440\u043E\u043B\u044C");
            if (!ok) {
              this.send({ t: "decline", to: m.from, reason: "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C" });
              break;
            }
          } else {
            this.hooks.onState("request", { from: m.from, name: m.name });
            window.most?.requestAttention?.(`\u0417\u0430\u043F\u0440\u043E\u0441 \u0443\u0434\u0430\u043B\u0451\u043D\u043D\u043E\u0433\u043E \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043E\u0442 \xAB${m.name ?? m.from}\xBB`);
            ok = await Promise.race([
              this.hooks.prompt({ from: m.from, name: m.name ?? m.from }),
              new Promise((res) => setTimeout(() => res(false), 3e4))
            ]);
            if (!ok) {
              this.send({ t: "decline", to: m.from, reason: "\u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u043E \u043D\u0430 \u0445\u043E\u0441\u0442\u0435" });
              this.hooks.onLog("decline", `\u0417\u0430\u043F\u0440\u043E\u0441 \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430 ${m.from} \u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D`);
              break;
            }
          }
          this.send({ t: "accept", to: m.from });
          this.hooks.onLog("accept", `\u0414\u043E\u0441\u0442\u0443\u043F \u0440\u0430\u0437\u0440\u0435\u0448\u0451\u043D \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0443 ${m.from}`);
          break;
        }
        case "offer":
          await this.startAnswer(m.sdp);
          break;
        case "ice":
          if (m.cand) {
            if (this.pc && this.pc.remoteDescription) {
              try {
                await this.pc.addIceCandidate(m.cand);
              } catch {
              }
            } else this.iceQ.push(m.cand);
          }
          break;
        case "session-ack":
          this.sid = m.sid;
          this.hooks.onLog("session", `\u0421\u0435\u0430\u043D\u0441 #${m.sid} \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C`);
          break;
      }
    }
    /* ── WebRTC: ответ, захват экрана ── */
    async startAnswer(sdp) {
      this.hooks.onState("starting");
      this.hooks.onLog("offer", "\u041F\u043E\u043B\u0443\u0447\u0435\u043D offer \u2014 \u0437\u0430\u0445\u0432\u0430\u0442 \u044D\u043A\u0440\u0430\u043D\u0430");
      const settings = await window.most.settings.get();
      let sourceId = settings.monitorId || void 0;
      if (!sourceId) {
        try {
          const sources = await window.electronDesktopCapturer?.getSources({ types: ["screen"], thumbnailSize: { width: 160, height: 90 } }) ?? [];
          sourceId = sources[0]?.id;
        } catch (e) {
          this.hooks.onLog("error", "desktopCapturer: " + (e?.message ?? e) + " \u2014 \u0431\u0435\u0440\u0443 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D");
        }
      }
      const fps = Number(settings.fps ?? 30);
      try {
        this.stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            mandatory: {
              chromeMediaSource: "desktop",
              ...sourceId ? { chromeMediaSourceId: sourceId } : {}
            }
          }
        });
      } catch (e) {
        this.hooks.onLog("error", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0445\u0432\u0430\u0442\u0438\u0442\u044C \u044D\u043A\u0440\u0430\u043D: " + e?.message);
        this.send({ t: "decline", to: this.opId, reason: "\u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A \u044D\u043A\u0440\u0430\u043D\u0443" });
        this.hooks.onState("online");
        return;
      }
      this.hooks.onLog("capture", "\u042D\u043A\u0440\u0430\u043D \u0437\u0430\u0445\u0432\u0430\u0447\u0435\u043D, \u0441\u0442\u0440\u043E\u044E P2P");
      const ice = [{ urls: settings.stun || "stun:127.0.0.1:3478" }];
      if (settings.turnUrl) ice.push({ urls: settings.turnUrl, username: settings.turnUser, credential: settings.turnCred });
      this.pc = new RTCPeerConnection({ iceServers: ice });
      const pc = this.pc, stream = this.stream;
      if (!stream || !pc) return;
      for (const tr of stream.getTracks()) pc.addTrack(tr, stream);
      pc.ondatachannel = (e) => this.bindDataChannel(e.channel);
      pc.onicecandidate = (e) => this.send({ t: "ice", to: this.opId, cand: e.candidate?.toJSON() ?? null });
      pc.onconnectionstatechange = () => {
        const st = pc.connectionState;
        if (st === "connected") this.hooks.onLog("pc", "PC: connected");
        else if (st === "failed" || st === "disconnected") this.hooks.onLog("pc", `PC: ${st}`);
      };
      await pc.setRemoteDescription({ type: "offer", sdp });
      await this.flushIce();
      const ans = await pc.createAnswer();
      await pc.setLocalDescription(ans);
      this.send({ t: "answer", to: this.opId, sdp: ans.sdp });
      this.hooks.onLog("answer", "Answer \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D");
      const kbps = settings.quality === "low" ? 900 : settings.quality === "high" ? 8e3 : 3500;
      for (const s of pc.getSenders()) {
        if (s.track?.kind === "video") {
          const p = s.getParameters();
          p.encodings = [{ maxBitrate: kbps * 1e3, maxFramerate: fps }];
          s.setParameters(p).catch(() => {
          });
        }
      }
    }
    async flushIce() {
      const q = this.iceQ;
      this.iceQ = [];
      for (const c of q) {
        try {
          await this.pc?.addIceCandidate(c);
        } catch {
        }
      }
      this.hooks.onLog("ice", q.length ? `ICE \u043F\u0440\u0438\u043C\u0435\u043D\u0451\u043D (${q.length} \u043A\u0430\u043D\u0434\u0438\u0434\u0430\u0442\u043E\u0432 \u0438\u0437 \u043E\u0447\u0435\u0440\u0435\u0434\u0438)` : "ICE \u043F\u0440\u0438\u043C\u0435\u043D\u0451\u043D");
    }
    bindDataChannel(dc) {
      this.dc = dc;
      dc.onopen = () => {
        this.hooks.onState("active");
        this.hooks.onDataChannel(true);
        this.startedAt = Date.now();
        const v = this.stream?.getVideoTracks()[0]?.getSettings();
        this.dsend({ t: "screen-info", w: v?.width ?? 1920, h: v?.height ?? 1080, mon: "primary" });
        this.send({ t: "session-start", op: this.opId, meta: { w: v?.width, h: v?.height } });
        this.hooks.onLog("dc", "DataChannel \u043E\u0442\u043A\u0440\u044B\u0442");
        this.hooks.onLog("start", "\u0421\u0435\u0430\u043D\u0441 \u0443\u0434\u0430\u043B\u0451\u043D\u043D\u043E\u0433\u043E \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u0430\u043A\u0442\u0438\u0432\u0435\u043D");
        this.statsTimer = window.setInterval(() => this.pushStats(), 2e3);
      };
      dc.onclose = () => {
        this.hooks.onDataChannel(false);
        this.endSession("DataChannel \u0437\u0430\u043A\u0440\u044B\u0442");
      };
      dc.onmessage = (e) => this.onDc(e.data);
    }
    onDc(raw) {
      if (typeof raw !== "string") return;
      const m = JSON.parse(raw);
      switch (m.t) {
        case "input":
          window.most?.input?.(m);
          break;
        case "chat":
          this.hooks.onChat({ from: "operator", msg: m.msg, ts: m.ts });
          break;
        case "cad":
          window.most?.cad?.();
          this.hooks.onLog("cad", "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440 \u0437\u0430\u043F\u0440\u043E\u0441\u0438\u043B Ctrl+Alt+Del");
          break;
        case "sys":
          window.most?.sysAction?.(m.action);
          this.hooks.onLog("sys", `\u0421\u0438\u0441\u0442\u0435\u043C\u043D\u043E\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435: ${m.action}`);
          break;
        case "ping":
          this.dsend({ t: "pong", ts: m.ts });
          break;
        case "file-meta":
          this.incoming.set(m.fid, { meta: { name: m.name, size: m.size }, parts: [], got: 0 });
          this.hooks.onFile({ name: m.name, size: m.size, got: 0, dir: "to-host" });
          break;
        case "file-chunk": {
          const f = this.incoming.get(m.fid);
          if (!f) return;
          f.parts[m.seq] = m.data;
          f.got += m.data.length;
          this.hooks.onFile({ name: f.meta.name, size: f.meta.size, got: f.got, dir: "to-host" });
          this.dsend({ t: "file-ack", fid: m.fid, seq: m.seq });
          break;
        }
        case "file-done": {
          const f = this.incoming.get(m.fid);
          if (!f) return;
          Promise.resolve(window.most?.saveFile?.(f.meta.name, f.parts.join(""), "downloads")).then((p) => {
            if (p) this.hooks.onLog("file", `\u0424\u0430\u0439\u043B \xAB${f.meta.name}\xBB \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D: ${p}`);
            this.hooks.onFile({ name: f.meta.name, size: f.meta.size, got: f.meta.size, dir: "to-host" });
          }).catch((e) => this.hooks.onLog("error", "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0444\u0430\u0439\u043B\u0430: " + (e?.message ?? e)));
          this.incoming.delete(m.fid);
          break;
        }
      }
    }
    async pushStats() {
      if (!this.pc) return;
      try {
        const st = await this.pc.getStats();
        let fps = 0, kbps = 0, last = null;
        st.forEach((r) => {
          if (r.type === "outbound-rtp" && r.kind === "video") last = r;
        });
        if (last) {
          fps = last.framesPerSecond ?? 0;
          kbps = Math.round((last.bytesSent ?? 0) * 8 / Math.max(1, Date.now() - this.startedAt) / 1e3);
        }
        this.dsend({ t: "stats", fps, kbps });
      } catch {
      }
    }
    /* ── файлы: хост → оператор ── */
    async sendFileToOperator() {
      const f = await window.most.openFileDialog();
      if (!f || !this.dc) return;
      this.hooks.onFile({ name: f.name, size: f.size, got: 0, dir: "to-op" });
      const b64 = await window.most.readFileBase64(f.path);
      const fid = Math.random().toString(36).slice(2, 10);
      this.dsend({ t: "file-meta", fid, name: f.name, size: f.size, dir: "to-op" });
      const total = Math.ceil(b64.length / CHUNK);
      for (let seq = 0; seq < total; seq++) {
        const data = b64.slice(seq * CHUNK, (seq + 1) * CHUNK);
        this.dsend({ t: "file-chunk", fid, seq, data });
        this.hooks.onFile({ name: f.name, size: f.size, got: Math.min(f.size, (seq + 1) * CHUNK * 0.75), dir: "to-op" });
        if (seq % 4 === 3) await new Promise((r) => setTimeout(r, 0));
      }
      this.dsend({ t: "file-done", fid, ok: true });
      this.hooks.onLog("file", `\u0424\u0430\u0439\u043B \xAB${f.name}\xBB \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0443`);
    }
    /* ── запись экрана ── */
    toggleRecording() {
      if (this.rec && this.rec.state === "recording") {
        this.rec.stop();
        return false;
      }
      if (!this.stream) return false;
      this.recChunks = [];
      this.rec = new MediaRecorder(this.stream, { mimeType: "video/webm" });
      this.rec.ondataavailable = (e) => e.data.size && this.recChunks.push(e.data);
      this.rec.onstop = async () => {
        const blob = new Blob(this.recChunks, { type: "video/webm" });
        const b64 = await blobToBase64(blob);
        const name = `\u041C\u041E\u0421\u0422-${(/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-")}.webm`;
        const p = await window.most.saveFile(name, b64, "recordings");
        this.hooks.onLog("record", `\u0417\u0430\u043F\u0438\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430: ${p} (${(blob.size / 1048576).toFixed(1)} \u041C\u0411)`);
      };
      this.rec.start(1e3);
      this.hooks.onLog("record", "\u0417\u0430\u043F\u0438\u0441\u044C \u044D\u043A\u0440\u0430\u043D\u0430 \u043D\u0430\u0447\u0430\u0442\u0430");
      return true;
    }
    chat(msg) {
      this.dsend({ t: "chat", from: "agent", msg, ts: Date.now() });
      this.hooks.onChat({ from: "agent", msg, ts: Date.now() });
    }
    endSession(reason) {
      if (this.statsTimer) {
        clearInterval(this.statsTimer);
        this.statsTimer = null;
      }
      if (this.sid) this.send({ t: "session-end", sid: this.sid, reason });
      this.dc?.close();
      this.pc?.close();
      this.stream?.getTracks().forEach((t) => t.stop());
      this.dc = null;
      this.pc = null;
      this.stream = null;
      this.sid = 0;
      this.opId = "";
      this.iceQ = [];
      this.oneTimePass = genPass();
      this.hooks.onState("online");
      this.hooks.onLog("end", `\u0421\u0435\u0430\u043D\u0441 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D: ${reason}`);
    }
    disconnect() {
      this.manualClose = true;
      if (this.reconnectT) {
        clearTimeout(this.reconnectT);
        this.reconnectT = null;
      }
      this.endSession("\u0410\u0433\u0435\u043D\u0442 \u043E\u0442\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0441\u044F");
      this.ws?.close();
      this.ws = null;
      this.hooks.onState("offline");
    }
  };
  function blobToBase64(b) {
    return new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(String(r.result).split(",")[1] ?? "");
      r.onerror = rej;
      r.readAsDataURL(b);
    });
  }

  // src/ui.ts
  var $ = (s) => document.querySelector(s);
  var fmtTime = (ts) => new Date(ts).toLocaleTimeString("ru-RU");
  var logBox = $("#log");
  function log(kind, text) {
    const d = document.createElement("div");
    d.innerHTML = `<span>${fmtTime(Date.now())}</span>${text}`;
    logBox.prepend(d);
    while (logBox.children.length > 20) logBox.lastChild.remove();
  }
  var STATE_TXT = {
    offline: "\u043E\u0444\u043B\u0430\u0439\u043D",
    connecting: "\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026",
    reconnecting: "\u043F\u0435\u0440\u0435\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435",
    online: "\u0432 \u0441\u0435\u0442\u0438",
    request: "\u0432\u0445\u043E\u0434\u044F\u0449\u0438\u0439 \u0437\u0430\u043F\u0440\u043E\u0441",
    starting: "\u0437\u0430\u043F\u0443\u0441\u043A \u0441\u0435\u0430\u043D\u0441\u0430\u2026",
    active: "\u0421\u0415\u0410\u041D\u0421 \u0410\u041A\u0422\u0418\u0412\u0415\u041D"
  };
  var resolvePrompt = null;
  var countTimer = null;
  function promptIncoming(d) {
    $("#m-who").textContent = `\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440 \xAB${d.name}\xBB (${d.from}) \u0437\u0430\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u0442 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u044D\u0442\u0438\u043C \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u043E\u043C.`;
    $("#modal").classList.add("show");
    let left = 30;
    $("#m-bar").style.width = "100%";
    countTimer = window.setInterval(() => {
      left -= 0.3;
      $("#m-bar").style.width = Math.max(0, left / 30 * 100) + "%";
    }, 300);
    return new Promise((res) => {
      resolvePrompt = (v) => {
        if (countTimer) clearInterval(countTimer);
        $("#modal").classList.remove("show");
        resolvePrompt = null;
        res(v);
      };
    });
  }
  $("#m-yes").onclick = () => resolvePrompt?.(true);
  $("#m-no").onclick = () => resolvePrompt?.(false);
  function chatMsg(from, msg) {
    const d = document.createElement("div");
    d.className = "msg " + (from === "agent" ? "me" : "op");
    d.textContent = msg;
    $("#chatbox").appendChild(d);
    $("#chatbox").scrollTop = 1e6;
  }
  function fileLine(p) {
    const pct = Math.min(100, Math.round(p.got / Math.max(1, p.size) * 100));
    const dirTxt = p.dir === "to-host" ? "\u043F\u0440\u0438\u0451\u043C" : "\u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0430";
    $("#files").innerHTML = `${dirTxt}: ${p.name} \u2014 ${pct}% ${"\u25AE".repeat(Math.round(pct / 10))}${"\u25AF".repeat(10 - Math.round(pct / 10))}`;
    if (pct >= 100) setTimeout(() => $("#files").innerHTML = "", 4e3);
  }
  var session = new AgentSession({
    onState: (s, extra) => {
      $("#state").textContent = STATE_TXT[s] + (s === "reconnecting" && extra?.attempt ? `, \u043F\u043E\u043F\u044B\u0442\u043A\u0430 ${extra.attempt}` : "");
      const led = $("#led");
      led.className = "led " + (s === "active" ? "on" : s === "online" ? "on" : s === "offline" ? "" : "warn");
      $("#id").textContent = session.id ? session.id.replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3") : "\u2014 \u2014 \u2014";
      $("#pass").textContent = s === "offline" || s === "connecting" ? "\xB7\xB7\xB7\xB7\xB7\xB7" : session.oneTimePass;
      $("#endbtn").style.display = s === "active" ? "" : "none";
      if (s === "online") window.most?.setTrayText?.(session.id);
    },
    onLog: log,
    onChat: (m) => chatMsg(m.from, m.msg),
    onFile: fileLine,
    prompt: promptIncoming,
    onDataChannel: (open) => {
      $("#rec").classList.toggle("red", open);
    }
  });
  async function boot() {
    const s = await window.most.settings.get();
    $("#s-broker").value = s.broker;
    $("#s-stun").value = s.stun;
    $("#s-turn").value = s.turnUrl;
    $("#s-fps").value = String(s.fps);
    $("#s-fps-v").textContent = s.fps;
    $("#s-q").value = s.quality;
    $("#s-auto").checked = s.autostart;
    $("#s-min").checked = s.startMinimized;
    $("#unatt").checked = s.unattended;
    const host = await window.most.host();
    $("#host").textContent = `${host.hostname} \xB7 ${host.platform}/${host.arch} \xB7 ${host.mem} RAM`;
    try {
      const mons = await window.most.monitors();
      const sel = $("#s-mon");
      sel.innerHTML = "";
      let srcs = [];
      try {
        srcs = await window.electronDesktopCapturer.getSources({ types: ["screen"], thumbnailSize: { width: 64, height: 36 } });
      } catch (e) {
        log("monitor", "desktopCapturer \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D (" + (e?.message ?? e) + ") \u2014 \u0431\u0435\u0440\u0443 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D");
      }
      mons.forEach((m, i) => {
        const src = srcs.find((x) => String(x.display_id) === String(m.id)) ?? srcs[i];
        const o = document.createElement("option");
        o.value = src?.id ?? `screen:${m.id}:0`;
        o.textContent = m.label;
        sel.appendChild(o);
      });
      if (s.monitorId) sel.value = s.monitorId;
    } catch {
    }
    session.connect({ broker: s.broker, persistentId: s.persistentId });
    log("boot", `\u0411\u0440\u043E\u043A\u0435\u0440: ${s.broker}`);
  }
  var sha256hex2 = async (s) => {
    const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
  };
  $("#s-save").onclick = async () => {
    const s = await window.most.settings.get();
    await window.most.settings.set({
      broker: $("#s-broker").value.trim() || s.broker,
      stun: $("#s-stun").value.trim(),
      turnUrl: $("#s-turn").value.trim(),
      fps: Number($("#s-fps").value),
      quality: $("#s-q").value,
      autostart: $("#s-auto").checked,
      startMinimized: $("#s-min").checked,
      monitorId: $("#s-mon").value || void 0
    });
    if ($("#s-auto").checked !== s.autostart) window.most.autostart($("#s-auto").checked);
    log("settings", "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B (\u043F\u0435\u0440\u0435\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0431\u0440\u043E\u043A\u0435\u0440\u0430)");
  };
  $("#unatt-save").onclick = async () => {
    const on = $("#unatt").checked, pass = $("#unatt-pass").value;
    if (on && pass.length < 6) {
      $("#unatt-note").textContent = "\u041F\u0430\u0440\u043E\u043B\u044C \u043A\u043E\u0440\u043E\u0447\u0435 6 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432";
      return;
    }
    await window.most.settings.set({ unattended: on, passHash: on ? await sha256hex2(pass) : "" });
    $("#unatt-note").textContent = on ? "\u0412\u043A\u043B\u044E\u0447\u0435\u043D\u043E: \u043F\u0430\u0440\u043E\u043B\u044C \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0432\u0438\u0434\u0435 \u0445\u044D\u0448\u0430" : "\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E";
    log("unattended", on ? "\u041D\u0435\u043A\u043E\u043D\u0442\u0440\u043E\u043B\u0438\u0440\u0443\u0435\u043C\u044B\u0439 \u0434\u043E\u0441\u0442\u0443\u043F \u0432\u043A\u043B\u044E\u0447\u0451\u043D" : "\u041D\u0435\u043A\u043E\u043D\u0442\u0440\u043E\u043B\u0438\u0440\u0443\u0435\u043C\u044B\u0439 \u0434\u043E\u0441\u0442\u0443\u043F \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D");
  };
  $("#s-fps").addEventListener("input", () => $("#s-fps-v").textContent = $("#s-fps").value);
  $("#copy").onclick = () => {
    navigator.clipboard?.writeText(`ID: ${session.id}
\u041F\u0430\u0440\u043E\u043B\u044C: ${session.oneTimePass}`);
    log("ui", "ID \u0438 \u043F\u0430\u0440\u043E\u043B\u044C \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u044B \u0432 \u0431\u0443\u0444\u0435\u0440");
  };
  $("#reconnect").onclick = async () => {
    const s = await window.most.settings.get();
    session.connect({ broker: s.broker, persistentId: s.persistentId });
  };
  $("#endbtn").onclick = () => session.endSession("\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E \u043D\u0430 \u0445\u043E\u0441\u0442\u0435");
  $("#rec").onclick = () => {
    const on = session.toggleRecording();
    $("#rec").textContent = on ? "\u25A0 \u0421\u0442\u043E\u043F \u0437\u0430\u043F\u0438\u0441\u044C" : "\u25CF \u0417\u0430\u043F\u0438\u0441\u044C \u044D\u043A\u0440\u0430\u043D\u0430";
  };
  $("#sendfile").onclick = () => session.sendFileToOperator();
  $("#chat-send").onclick = () => {
    const v = $("#chat-in").value.trim();
    if (v) {
      session.chat(v);
      $("#chat-in").value = "";
    }
  };
  $("#chat-in").addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("#chat-send").click();
  });
  boot();
})();
