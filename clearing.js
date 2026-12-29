const { createClient } = window.supabase;
const db = createClient(
  "https://hshyqacczyrihbfviwhn.supabase.co",
  "sb_publishable_Nyx_U3bIoFoggwy9Xd2VRA_7TLutCR4"
);
const list = document.getElementById('posts');
const msg = document.getElementById('post-msg');

async function load() {
  const { data, error } = await db.from('posts')
    .select('body, created_at, profiles(display_name, flame_color)')
    .eq('fire', 'clearing')
    .order('created_at', { ascending: false })
    .limit(50);
  if (error) { msg.textContent = error.message; return; }
  list.replaceChildren(...data.map(p => {
    const item = document.createElement('li');
    const who = document.createElement('strong');
    who.textContent = p.profiles.display_name + ': ';
    who.style.color = p.profiles.flame_color;
    item.append(who, p.body);
    return item;
  }));
}

document.getElementById('post-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const box = document.getElementById('post-body');
  const { error } = await db.from('posts')
    .insert({ fire: 'clearing', body: box.value.trim() });
  msg.textContent = error ? "Couldn't post. Are you logged in?" : '';
  if (!error) { box.value = ''; load(); }
});

load();

db.auth.getSession().then(({ data }) => {
  msg.textContent = data.session
    ? "🔥 Logged in as " + data.session.user.user_metadata.display_name
    : "Log in to post.";
});
