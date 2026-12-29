const db = window.supabase.createClient(
  "https://hshyqacczyrihbfviwhn.supabase.co",
  "sb_publishable_Nyx_U3bIoFoggwy9Xd2VRA_7TLutCR4");
const { fire, replies } = document.currentScript.dataset;
const $ = id => document.getElementById(id);
const el = (tag, text) => { const n = document.createElement(tag); if (text) n.textContent = text; return n; };

async function send(body, parent_id) {
  const { error } = await db.from('posts').insert({ fire, body: body.trim(), parent_id });
  $('post-msg').textContent = error ? "Couldn't post: " + error.message : '';
  if (!error) load();
  return !error;
}
function show(p, all) {
  const item = el('li'), who = el('strong', p.profiles.display_name + ': ');
  item.style.whiteSpace = 'pre-wrap';
  who.style.color = p.profiles.flame_color;
  if (p.body.length > 200) {
    const more = el('details');
    more.append(el('summary', p.body.slice(0, 200) + '…'), '…' + p.body.slice(200));
    item.append(who, more);
  } else item.append(who, p.body);
  if (replies && !p.parent_id) {
    const thread = el('ul'), button = el('button', 'Reply');
    thread.append(...all.filter(r => r.parent_id === p.id).reverse().map(r => show(r, all)));
    button.onclick = () => { const t = prompt('Your reply:'); if (t && t.trim()) send(t, p.id); };
    item.append(' ', button, thread);
  }
  return item;
}
async function load() {
  const { data, error } = await db.from('posts')
    .select('id, parent_id, body, profiles(display_name, flame_color)')
    .eq('fire', fire).order('created_at', { ascending: false }).limit(200);
  if (error) return $('post-msg').textContent = error.message;
  $('posts').replaceChildren(...data.filter(p => !p.parent_id).map(p => show(p, data)));
}
$('post-form').addEventListener('submit', async e => {
  e.preventDefault();
  if (await send($('post-body').value, null)) $('post-body').value = '';
});
load();
db.auth.getSession().then(({ data }) => {
  const name = data.session?.user.user_metadata.display_name;
  $('post-msg').textContent = name ? "🔥 Logged in as " + name : "Log in to post.";
  const link = document.querySelector('.nav a[href="login.html"]');
  if (name && link) link.textContent = '🔥 ' + name;
});
