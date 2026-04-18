const GAP = 8;

let activeTooltip = null;
let activeTrigger = null;

function hideActiveTooltip() {
  if (activeTooltip) {
    activeTooltip.remove();
    activeTooltip = null;
    activeTrigger = null;
  }
}

function positionTooltip(tooltip, trigger) {
  const rect = trigger.getBoundingClientRect();
  const tipRect = tooltip.getBoundingClientRect();
  const position = trigger.dataset.position || 'top';

  let top;
  let left;

  switch (position) {
    case 'bottom':
      top = rect.bottom + GAP;
      left = rect.left;
      break;
    case 'left':
      top = rect.top + (rect.height - tipRect.height) / 2;
      left = rect.left - tipRect.width - GAP;
      break;
    case 'right':
      top = rect.top + (rect.height - tipRect.height) / 2;
      left = rect.right + GAP;
      break;
    case 'top':
    default:
      top = rect.top - tipRect.height - GAP;
      left = rect.left;
      break;
  }

  tooltip.style.top = `${top}px`;
  tooltip.style.left = `${left}px`;
}

function showTooltip(trigger) {
  const tooltip = document.createElement('div');
  tooltip.className = 'tooltip tooltip_active';
  tooltip.textContent = trigger.getAttribute('title');
  document.body.appendChild(tooltip);

  activeTooltip = tooltip;
  activeTrigger = trigger;

  positionTooltip(tooltip, trigger);
}

document.querySelectorAll('.has-tooltip').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();

    if (activeTrigger === trigger) {
      hideActiveTooltip();
      return;
    }

    hideActiveTooltip();
    showTooltip(trigger);
  });
});
