'use strict';

let addTask, deleteTask, getTasks, generateId;

beforeEach(() => {
  jest.resetModules();
  ({ addTask, deleteTask, getTasks, generateId } = require('./app'));
});

describe('generateId', () => {
  test('returns a string starting with underscore', () => {
    const id = generateId();
    expect(typeof id).toBe('string');
    expect(id.startsWith('_')).toBe(true);
  });

  test('generates unique ids across many calls', () => {
    const ids = new Set(Array.from({ length: 200 }, () => generateId()));
    expect(ids.size).toBe(200);
  });
});

describe('addTask', () => {
  test('returns a task object with matching text for valid input', () => {
    const task = addTask('Buy milk');
    expect(task).not.toBeNull();
    expect(task).toHaveProperty('id');
    expect(task).toHaveProperty('text', 'Buy milk');
  });

  test('trims leading and trailing whitespace from input', () => {
    const task = addTask('  hello world  ');
    expect(task.text).toBe('hello world');
  });

  test('returns null for an empty string', () => {
    expect(addTask('')).toBeNull();
  });

  test('returns null for a whitespace-only string', () => {
    expect(addTask('     ')).toBeNull();
  });

  test('does not add task to list when input is empty', () => {
    addTask('');
    expect(getTasks()).toHaveLength(0);
  });

  test('assigns a unique id to each new task', () => {
    const t1 = addTask('First');
    const t2 = addTask('Second');
    expect(t1.id).not.toBe(t2.id);
  });

  test('persists multiple tasks in order', () => {
    addTask('Alpha');
    addTask('Beta');
    addTask('Gamma');
    const tasks = getTasks();
    expect(tasks).toHaveLength(3);
    expect(tasks.map(t => t.text)).toEqual(['Alpha', 'Beta', 'Gamma']);
  });
});

describe('deleteTask', () => {
  test('returns true and removes the task when id exists', () => {
    const task = addTask('To delete');
    expect(deleteTask(task.id)).toBe(true);
    expect(getTasks()).toHaveLength(0);
  });

  test('returns false for a non-existent id', () => {
    expect(deleteTask('id-that-does-not-exist')).toBe(false);
  });

  test('only removes the targeted task, leaving others intact', () => {
    const t1 = addTask('Keep me');
    const t2 = addTask('Delete me');
    const t3 = addTask('Keep me too');
    deleteTask(t2.id);
    const remaining = getTasks();
    expect(remaining).toHaveLength(2);
    expect(remaining.map(t => t.id)).toEqual([t1.id, t3.id]);
  });

  test('returns false when called again with the same id', () => {
    const task = addTask('Once');
    deleteTask(task.id);
    expect(deleteTask(task.id)).toBe(false);
  });
});

describe('getTasks', () => {
  test('returns an empty array when no tasks have been added', () => {
    expect(getTasks()).toEqual([]);
  });

  test('returns a shallow copy, not the internal array reference', () => {
    addTask('Task A');
    const snapshot1 = getTasks();
    const snapshot2 = getTasks();
    expect(snapshot1).not.toBe(snapshot2);
  });

  test('mutating the returned array does not affect internal state', () => {
    addTask('Task B');
    const copy = getTasks();
    copy.pop();
    expect(getTasks()).toHaveLength(1);
  });

  test('reflects tasks added after a previous call', () => {
    addTask('First');
    expect(getTasks()).toHaveLength(1);
    addTask('Second');
    expect(getTasks()).toHaveLength(2);
  });
});
