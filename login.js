const { createClient } = window.supabase;
const db = createClient(
  "https://uczcazlvzfelspiuokhu.supabase.co",
  "sb_publishable__oiQkM5u5pWKFcMiVmP0Cw_pA2JtzNw"
);

document.querySelectorAll('.toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.target);
    const hidden = input.type === 'password';
    input.type = hidden ? 'text' : 'password';
    btn.textContent = hidden ? 'Hide' : 'Show';
  });
});

document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = document.getElementById('form-msg');
  const { error } = await db.auth.signInWithPassword({
    email: document.getElementById('email').value.trim(),
    password: document.getElementById('password').value
  });
  if (error) { msg.textContent = error.message; return; }
  window.location.href = 'index.html';
});
