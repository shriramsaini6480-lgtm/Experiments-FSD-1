const EventEmitter = require('events');

const customEmitter = new EventEmitter();

// Custom events
customEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
});

customEmitter.on('exit', (code) => {
    console.log(`Exit event received with code ${code}.`);
});

// DOM-like click event
const button = new EventEmitter();

button.on('click', () => {
    console.log('Listener 1: button clicked');
});

button.on('click', () => {
    console.log('Listener 2: update interface');
});

// Event loop demonstration
console.log('1. Synchronous start');

process.nextTick(() => {
    console.log('2. process.nextTick callback');
});

setTimeout(() => {
    console.log('3. setTimeout callback');
}, 0);

setImmediate(() => {
    console.log('4. setImmediate callback');
});

// Trigger events
customEmitter.emit('greet', 'Student');
customEmitter.emit('exit', 0);

button.emit('click');

console.log('5. Synchronous end');