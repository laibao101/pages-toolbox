(() => {
  const toast = document.querySelector('.toast');
  const dialog = document.getElementById('copy-dialog');
  const manualText = document.getElementById('copy-text');
  let toastTimer;

  const showToast = (message) => {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
  };

  document.querySelectorAll('[data-copy], [data-copy-id]').forEach((button) => {
    button.addEventListener('click', async () => {
      const target = button.dataset.copyId && document.getElementById(button.dataset.copyId);
      const text = button.dataset.copy || (target && target.textContent.trim());
      if (!text) return;
      button.disabled = true;
      try {
        if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(text);
        showToast(button.dataset.copyId ? '安装命令已复制' : '调用示例已复制，可粘贴到 Codex');
      } catch {
        manualText.value = text;
        dialog.showModal();
        manualText.focus();
        manualText.select();
      } finally {
        button.disabled = false;
      }
    });
  });
})();
