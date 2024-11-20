import { load } from 'scriptjs';

load('https://cdn.tamkin.app/app.js', () => {
    console.log('app.js loaded');
});

load('https://cdn.tamkin.app/runtime.js', () => {
    console.log('runtime.js loaded');
});