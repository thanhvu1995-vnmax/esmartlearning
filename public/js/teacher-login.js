(function () {
  "use strict";

  let mode = "login"; // 'login' | 'register'

  const form = document.getElementById("teacher-login-form");
  const errEl = document.getElementById("tl-error");
  const dnWrap = document.getElementById("tl-displayname-wrap");
  const invWrap = document.getElementById("tl-invite-wrap");
  const invInp = document.getElementById("tl-invite");
  const submitBtn = document.getElementById("tl-submit-btn");
  const userInp = document.getElementById("tl-username");
  const passInp = document.getElementById("tl-password");
  const passHint = document.getElementById("tl-pass-hint");

  function setMode(nextMode) {
    mode = nextMode;
    errEl.textContent = "";
    document.querySelectorAll("[data-t-tab]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.tTab === mode);
    });
    const isReg = mode === "register";
    dnWrap.classList.toggle("hidden", !isReg);
    invWrap.classList.toggle("hidden", !isReg);
    passHint?.classList.toggle("hidden", !isReg);
    if (isReg) {
      passInp.setAttribute("minlength", "12");
      invInp.setAttribute("required", "required");
      passInp.setAttribute("autocomplete", "new-password");
    } else {
      passInp.removeAttribute("minlength");
      invInp.removeAttribute("required");
      passInp.setAttribute("autocomplete", "current-password");
    }
    submitBtn.textContent = isReg ? "Tạo tài khoản & Vào lớp ➔" : "Đăng nhập Bảng điều khiển ➔";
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
          const icon = res.teacher?.role === "center_admin" ? "👑" : "👩‍🏫";
          const label = res.teacher?.displayName || res.teacher?.username || "Giảng viên";
          nameEl.textContent = `Đang đăng nhập: ${icon} ${label} (${res.roomCode || "ESMART-S1"})`;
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

    if (!username || !password) {
      errEl.textContent = "Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.";
      return;
    }

    if (mode === "register") {
      const inviteCode = invInp.value.trim();
      if (!inviteCode) {
        errEl.textContent = "Vui lòng nhập mã xác thực trung tâm do Quản trị viên cấp.";
        return;
      }
      if (
        password.length < 12 ||
        password.length > 128 ||
        !/[A-Z]/.test(password) ||
        !/[a-z]/.test(password) ||
        !/[^A-Za-z0-9\s]/.test(password)
      ) {
        errEl.textContent =
          "Mật khẩu phải có tối thiểu 12 ký tự, bao gồm chữ hoa, chữ thường và ít nhất 1 ký tự đặc biệt (ví dụ: !@#$%^&*).";
        return;
      }
    }

    try {
      const endpoint = mode === "register" ? "/api/teacher/register" : "/api/teacher/login";
      const payload =
        mode === "register"
          ? {
              username,
              password,
              displayName: document.getElementById("tl-displayname").value.trim(),
              inviteCode: invInp.value.trim(),
            }
          : { username, password };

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
