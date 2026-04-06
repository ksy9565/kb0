<template>
  <h2>콘솔 확인</h2>
</template>

<script setup>
import axios from 'axios';

const listUrl = '/api/todos/1';
const todoUrlPrefix = '/api/todos/';

const requestAPI = async () => {
  let todoList;

  let response = await axios.get(listUrl);
  todoList = response.data;
  console.log('# TodoList : ', todoList);
  for (let i = 0; i < todoList.length; i++) {
    response = await axios.get(todoUrlPrefix + todoList[i].id);
    console.log(`# ${i + 1}번째 Todo : `, response.data);
  }
};
requestAPI();
</script>
