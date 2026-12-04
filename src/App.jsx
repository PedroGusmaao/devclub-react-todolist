import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

import { Container, ToDoList, Input, Button, ListItem, Trash, Check, EmptyList } from "./styles.js";

function App() {
  const [list, setList] = useState([]);
  const [task, setTask] = useState("");

  function inputMudou(event) {
    setTask(event.target.value);
  }

  function cliqueiNoBotao() {

    if (task.trim() === '') {
      return;
    }

    setList([...list, { id: uuidv4(), task: task, finished: false }]);

    setTask('');
  }

  function finalizarTarefa(id) {
    const newList = list.map(item => (
      item.id === id ? { ...item, finished: !item.finished } : item
    ));

    setList(newList)

  }

  function deletarTarefa(id) {
    const newList = list.filter(item => item.id !== id);

    setList(newList);
  }

  return (
    <Container>
      <ToDoList>
        <Input
          value={task}
          onChange={inputMudou}
          placeholder="O que tenho para fazer..."
        ></Input>
        <Button onClick={cliqueiNoBotao}>Adicionar</Button>

        <ul>
          {

            list.length > 0 ? (

              list.map((item) => (
                <ListItem $isFinished={item.finished} key={item.id}>
                  <Check onClick={() => finalizarTarefa(item.id)} />
                  <li>{item.task}</li>
                  <Trash onClick={() => deletarTarefa(item.id)} />
                </ListItem>
              ))
            ) : (
              <EmptyList>Não há itens na lista</EmptyList>
            )
          }
        </ul>
      </ToDoList>
    </Container>
  );
}

export default App;
