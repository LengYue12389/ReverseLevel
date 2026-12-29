(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
    if (typeof require === 'function' && require.main === module) {
      var ok = api.verify(typeof process.argv[2] === 'string' ? process.argv[2] : '');
      console.log(ok ? 'true' : 'false');
      process.exitCode = ok ? 0 : 1;
    }
  } else {
    root.VMPGuard = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var code = [
    22, 0, 0, 17, 45, 0, 21, 0, 0, 2, 1, 0, 0, 14, 0, 1, 1, 0,
    8, 0, 0, 2, 2, 0, 0, 0, 0, 2, 0, 0, 0, 30, 79, 2, 3, 0,
    1, 0, 0, 1, 1, 0, 12, 0, 0, 17, 41, 0, 1, 0, 0, 20, 0, 0,
    1, 0, 0, 4, 0, 0, 8, 0, 0, 1, 3, 0, 8, 0, 0, 1, 0, 0,
    4, 14, 0, 5, 0, 0, 0, 255, 255, 9, 0, 0, 2, 3, 0, 1, 3, 0,
    1, 0, 0, 4, 28, 0, 8, 0, 0, 1, 2, 0, 10, 0, 0, 2, 2, 0,
    0, 1, 0, 1, 0, 0, 5, 0, 0, 2, 0, 0, 16, 12, 0, 1, 2, 0,
    0, 0, 0, 14, 0, 0, 23, 0, 0, 0, 0, 0, 23, 0, 0,
  ];
  var C = [
    18444, 57902, 41700, 23412, 13247, 28559, 56377, 37778, 20463, 26974, 27978, 35561, 41897, 57366,
    48790, 30559, 6271, 22483, 13859, 35096, 62063, 42246, 42386, 25554, 50241, 52632, 16596, 6030,
    50702, 39845, 20980, 25228, 34670, 29123, 41018, 55535, 15554, 47522, 39145, 57342, 48401, 29934,
  ];
  function exec(input) {
    var s = input;
    var stack = [];
    var locals = [0, 0, 0, 0, 0, 0, 0, 0];
    var pc = 0;
    var steps = 0;
    while (pc >= 0 && pc + 2 < code.length) {
      if (++steps > 100000) return 0;
      var op = code[pc], a = code[pc + 1], b = code[pc + 2];
      pc += 3;
      switch (op) {
        case 0: stack.push(a | (b << 8)); break;
        case 1: stack.push(locals[a]); break;
        case 2: locals[a] = stack.pop(); break;
        case 3: stack.push(C[a]); break;
        case 4: stack.push(C[a + stack.pop()]); break;
        case 5: var y = stack.pop(); stack.push((stack.pop() + y)); break;
        case 6: var y = stack.pop(); stack.push((stack.pop() - y)); break;
        case 7: var y = stack.pop(); stack.push((stack.pop() * y)); break;
        case 8: var y = stack.pop(); stack.push((stack.pop() ^ y)); break;
        case 9: var y = stack.pop(); stack.push((stack.pop() & y)); break;
        case 10: var y = stack.pop(); stack.push((stack.pop() | y)); break;
        case 11: stack.push(~stack.pop()); break;
        case 12: var y = stack.pop(); stack.push(stack.pop() < y ? 1 : 0); break;
        case 13: var y = stack.pop(); stack.push(stack.pop() > y ? 1 : 0); break;
        case 14: var y = stack.pop(); stack.push(stack.pop() === y ? 1 : 0); break;
        case 15: var y = stack.pop(); stack.push(stack.pop() !== y ? 1 : 0); break;
        case 16: pc = (a | (b << 8)) * 3; break;
        case 17: if (!stack.pop()) pc = (a | (b << 8)) * 3; break;
        case 18: stack.push(stack[stack.length - 1]); break;
        case 19: stack.pop(); break;
        case 20: stack.push(s.charCodeAt(stack.pop())); break;
        case 21: stack.push(s.length); break;
        case 22: stack.push(typeof s === 'string' ? 1 : 0); break;
        case 23: return stack.pop() ? 1 : 0;
        default: return 0;
      }
    }
    return 0;
  }
  function verify(password) {
    return exec(password) === 1;
  }
  return { verify: verify, check: verify };
});
