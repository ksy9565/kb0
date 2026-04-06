import './assets/main.css';

import { createApp } from 'vue';
import App from './App.vue';
import mitt from 'mitt';

const app = createApp(App);

const emitter = mitt();

// 모든 컴포넌트에서 this.emitter로 접근 가능
app.config.globalProperties.emitter = emitter;

app.mount('#app');
