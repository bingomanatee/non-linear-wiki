import { Player } from './player.mjs';
import { element, lexical, render_unit } from './render.mjs';
import { story_id, gateway } from './config.mjs';
import './style.css';

const title = document.querySelector('#title');
const content = document.querySelector('#content');
const controls = document.querySelector('#controls');
const error = document.querySelector('#error');
const restart = document.querySelector('#restart');
const retry = document.querySelector('#retry');
const config = { story_id };
let rendered = [];
const player = new Player({ story_id, gateway, on_change: render });
function button(label, action, disabled) {
  const node = element('button'); node.type = 'button';
  node.append(lexical(label, config.story_id));
  node.disabled = disabled; node.addEventListener('click', action);
  return node;
}
function render(state) {
  title.textContent = state.title || 'Your story player';
  document.title = title.textContent + ' · Non Linear';
  error.textContent = state.error; error.hidden = !state.error;
  retry.hidden = !state.error || Boolean(state.page);
  restart.disabled = state.busy || !player.user_id;
  content.setAttribute('aria-busy', String(state.busy));
  if (rendered !== state.units) {
    content.replaceChildren(...state.units.map(unit =>
      render_unit(unit, config.story_id)));
    rendered = state.units;
  }
  controls.replaceChildren();
  if (state.page?.next_from !== null &&
    Number.isSafeInteger(state.page?.next_from)) {
    controls.append(button('Continue reading', () => player.more(),
      state.busy));
    return;
  }
  const actions = player.actions();
  for (const action of actions) {
    if (action.kind === 'select_avatar' || Array.isArray(action.options)) {
      for (const option of action.options ?? [])
        controls.append(button(option.title ?? option.label ?? 'Choose',
          () => player.action(action.id, { avatar_id: option.id }),
        state.busy));
    } else controls.append(button(player.action_text(action),
    () => player.action(action.id), state.busy));
  }
  if (!actions.length && !state.page?.session)
    for (const choice of state.units.at(-1)?.content?.choices ?? [])
      controls.append(button(choice.label ?? choice.title ?? 'Choose',
        () => player.choice(choice.id), state.busy));
}
restart.addEventListener('click', () => player.restart());
retry.addEventListener('click', () => player.start());
await player.start();
