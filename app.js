(function () {
  var tasks = [];

  function generateId() {
    return '_' + Math.random().toString(36).slice(2, 11);
  }

  function addTask(text) {
    var trimmed = text.trim();
    if (!trimmed) return null;
    var task = { id: generateId(), text: trimmed };
    tasks.push(task);
    return task;
  }

  function deleteTask(id) {
    var index = tasks.findIndex(function (t) { return t.id === id; });
    if (index === -1) return false;
    tasks.splice(index, 1);
    return true;
  }

  function getTasks() {
    return tasks.slice();
  }

  function renderTask(task) {
    var li = document.createElement('li');
    li.classList.add('task-item');
    li.dataset.id = task.id;

    var span = document.createElement('span');
    span.classList.add('task-text');
    span.textContent = task.text;

    var btn = document.createElement('button');
    btn.classList.add('delete-btn');
    btn.setAttribute('aria-label', 'Delete task');
    btn.textContent = '✕';
    btn.addEventListener('click', function () {
      deleteTask(task.id);
      li.remove();
    });

    li.appendChild(span);
    li.appendChild(btn);
    return li;
  }

  function showError(show) {
    var msg = document.getElementById('error-msg');
    if (!msg) return;
    if (show) {
      msg.classList.remove('hidden');
    } else {
      msg.classList.add('hidden');
    }
  }

  function handleAdd() {
    var input = document.getElementById('task-input');
    var list = document.getElementById('task-list');
    if (!input || !list) return;

    var task = addTask(input.value);
    if (!task) {
      showError(true);
      input.focus();
      return;
    }

    showError(false);
    list.appendChild(renderTask(task));
    input.value = '';
    input.focus();
  }

  function init() {
    var addBtn = document.getElementById('add-btn');
    var input = document.getElementById('task-input');
    if (!addBtn || !input) return;

    addBtn.addEventListener('click', handleAdd);

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') handleAdd();
    });

    input.addEventListener('input', function () {
      if (input.value.trim()) showError(false);
    });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { addTask, deleteTask, getTasks, generateId };
  }
})();
