const createProtectedUser = (name, age) => {
  // 원본 객체는 이 함수 스코프 안에 갇힘 (외부 접근 불가)
  const target = { name, age };

  const handler = {
    get: (obj, prop) => {
      console.log(`${prop} 조회 중...`);
      return obj[prop];
    },
    set: (obj, prop, value) => {
      if (prop === 'age' && value < 0)
        throw new Error('나이는 음수일 수 없습니다.');
      obj[prop] = value;
      return true;
    },
  };

  return new Proxy(target, handler);
};

const user = createProtectedUser('Alice', 25);

// 이제 user는 Proxy이며, 원본 target 객체에 접근할 변수 자체가 없습니다.
console.log(user.name); // 정상 작동
user.age = 5; // 에러 발생 (검증 로직 작동)
console.log(target.name);
