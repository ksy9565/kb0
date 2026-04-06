<!-- <script setup>
import { useCounterStore } from '@/stores/counter.js';
import { computed } from 'vue';

// 분해할당으로 액션함수는 받을 수 있음
// 상태는 반응성을 잃어버림(값이 복사됨)
// const { count, doubleCount, increment } = useCounterStore();
const { increment } = useCounterStore();
const store = useCounterStore();
const doubleCount = computed(() => store.doubleCount);

// const store = useCounterStore();
// console.log(store);
// console.log(store.count);
// store.count = 10;
</script> -->

<!-- <template>
  <div>
    <h2>TodoList 테스트(Composition API)</h2>
    <hr />
    할일 추가 :
    <input type="text" v-model="todo" />
    <button @click="addTodoHandler">추가</button>
    <hr />
    <ul>
      <li v-for="todoItem in todoList">
        <span style="cursor: pointer" @click="toggleDone(todoItem.id)">
          {{ todoItem.todo }} {{ todoItem.done ? '(완료)' : '' }}
        </span>
        &nbsp;&nbsp;&nbsp;
        <button @click="deleteTodo(todoItem.id)">삭제</button>
      </li>
    </ul>
    <div>완료된 할일 수 : {{ doneCount }}</div>
  </div>
</template>

<script setup>
import { useTodoListStore } from '@/stores/todoList.js';
import { ref, computed } from 'vue';

const todo = ref('');
const todoListStore = useTodoListStore();
//todoList는 참조 데이터 -> 반응성 유지
//number type인 doneCount는 분해할당으로 안받고 computed로 할당
const { todoList, addTodo, deleteTodo, toggleDone } = todoListStore;
// 기본 타입에 대해서는 계산된 속성을 다시 작성
const doneCount = computed(() => todoListStore.doneCount);

const addTodoHandler = () => {
  addTodo(todo.value);
  todo.value = '';
};
</script>
-->
<template>
  <div class="container">
    <Header />
    <router-view />
    <!-- <Loading v-if="isLoading" /> -->
  </div>
</template>

<script setup>
import { computed } from 'vue';
import Header from '@/components/Header.vue';
import { useTodoListStore } from './stores/todoList';
// import Loading from '@/components/Loading.vue';

const todoListStore = useTodoListStore();
const isLoading = computed(() => todoListStore.isLoading);
const fetchTodoList = todoListStore.fetchTodoList;

fetchTodoList();
</script>
