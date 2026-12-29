const { createClient } = window.supabase;
const db = createClient(
  "https://hshyqacczyrihbfviwhn.supabase.co",
  "sb_publishable_Nyx_U3bIoFoggwy9Xd2VRA_7TLutCR4"
);
const { fire, replies } = document.currentScript.dataset;
const list = document.getElementById('posts');
const msg = document.getElementById('post-msg');

async function send(body, parent_id) {
  const { error } = await db.from('posts').insert({ fire, body: body.trim(), parent_id });
  msg.textContent = error ? "Couldn't post. Are you logged in?" : '';
  if (!error) load();
  return !error;
}

function el(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

function show(p, all) {
  const item = el('li');
  const who = el('strong', p.profiles.display_name + ': ');
  who.style.color = p.profiles.flame_color;
  item.append(who, p.body);
  if (replies && !p.parent_id) {
    const thread = el('ul');
    thread.append(...all.filter(r => r.parent_id === p.id).reverse().map(r => show(r, all)));
    const button = el('button', 'Reply');
    button.onclick = async () => {
      const text = prompt('Your reply:');
      if (text && text.trim()) send(text, p.id);
    };
    item.append(' ', button, thread);
  }
  return item;
}

async function load() {
  const { data, error } = await db.from('posts')
    .select('id, parent_id, body, profiles(display_name, flame_color)')
    .eq('fire', fire)
    .order('created_at', { ascending: false })
    .limit(200);
  if (error) { msg.textContent = error.message; return; }
  list.replaceChildren(...data.filter(p => !p.parent_id).map(p => show(p, data)));
}

document.getElementById('post-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const box = document.getElementById('post-body');
  if (await send(box.value, null)) box.value = '';
});

load();
db.auth.getSession().then(({ data }) => {
  msg.textContent = data.session
    ? "🔥 Logged in as " + data.session.user.user_metadata.display_name
    : "Log in to post.";
});
