// --- Supabase connection ---
const { createClient } = window.supabase;
const db = createClient(
  "https://hshyqacczyrihbfviwhn.supabase.co",
  "sb_publishable_Nyx_U3bIoFoggwy9Xd2VRA_7TLutCR4"
);

// --- Show / Hide buttons (works for any button with data-target) ---
document.querySelectorAll('.toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.target);
    const hidden = input.type === 'password';
    input.type = hidden ? 'text' : 'password';
    btn.textContent = hidden ? 'Hide' : 'Show';
  });
});

// --- Signup ---
document.getElementById('signup-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = document.getElementById('form-msg');

  const displayName = document.getElementById('displayName').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirm = document.getElementById('confirmPassword').value;

  if (password !== confirm) {
    msg.textContent = "Passwords don't match.";
    return;
  }

  const { error } = await db.auth.signUp({
    email,
    password,
    options: {
      data: { display_name: displayName },
      emailRedirectTo: "https://campfirechats.group/index.html"
    }
  });

  msg.textContent = error
    ? error.message
    : "Check your email to confirm your account 🔥";
});
