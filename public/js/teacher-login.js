(function () {
  "use strict";

  let mode = "login"; // 'login' | 'register'

  const form = document.getElementById("teacher-login-form");
  const errEl = document.getElementById("tl-error");
  const dnWrap = document.getElementById("tl-displayname-wrap");
  const invWrap = document.getElementById("tl-invite-wrap");
  const submitBtn = document.getElementById("tl-submit-btn");
  const userInp = document.getElementById("tl-username");
  const passInp = document.getElementById("tl-password");

  function setMode(nextMode) {
    mode = nextMode;
    errEl.textContent = "";
    document.querySelectorAll("[data-t-tab]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.tTab === mode);
    });
    const isReg = mode === "register";
    dnWrap.classList.toggle("hidden", !isReg);
    invWrap.classList.toggle("hidden", !isReg);
    submitBtn.textContent = isReg ? "Tạo tài khoản & Vào lớp ➔" : "Đăng nhập Bảng điều khiển ➔";
    if (isReg) {
      if (userInp.value === "teacher") userInp.value = "";
      if (passInp.value === "esmart2026") passInp.value = "";
    } else {
      if (!userInp.value) userInp.value = "teacher";
      if (!passInp.value) passInp.value = "esmart2026";
    }
  }

  document.querySelectorAll("[data-t-tab]").forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.tTab));
  });

  // Check existing session
  fetch("/api/teacher/me")
    .then((r) => r.json())
    .then((res) => {
      if (res.authenticated) {
        const banner = document.getElementById("t-already-banner");
        const nameEl = document.getElementById("t-already-name");
        if (banner) banner.classList.remove("hidden");
        if (nameEl) {
          const label = res.teacher?.displayName || res.teacher?.username || "Giảng viên";
          nameEl.textContent = `Đang đăng nhập: ${label} (${res.roomCode || "ESMART-S1"})`;
        }
      }
    })
    .catch(() => {});

  document.getElementById("btn-t-logout-switch")?.addEventListener("click", async () => {
    await fetch("/api/teacher/logout", { method: "POST" });
    document.getElementById("t-already-banner")?.classList.add("hidden");
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errEl.textContent = "";
    const username = userInp.value.trim();
    const password = passInp.value.trim();

    try {
      const endpoint = mode === "register" ? "/api/teacher/register" : "/api/teacher/login";
      const payload =
        mode === "register"
          ? {
              username,
              password,
              displayName: document.getElementById("tl-displayname").value.trim(),
              inviteCode: document.getElementById("tl-invite").value.trim(),
            }
          : { username, password, pin: password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        errEl.textContent = data.error || "Đăng nhập thất bại";
        return;
      }
      window.location.href = "/teacher";
    } catch {
      errEl.textContent = "Không kết nối được tới máy chủ ESmart-Learning.";
    }
  });
})();
