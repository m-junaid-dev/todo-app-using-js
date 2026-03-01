 const todoForm = document.getElementById('todoForm');
        const todoInput = document.getElementById('todoInput');
        const taskList = document.getElementById('taskList');
        const progressBar = document.getElementById('progressBar');
        const counter = document.getElementById('counter');

        let tasks = [];

        function renderTasks() {
            taskList.innerHTML = '';
            
            if (tasks.length === 0) {
                const emptyLi = document.createElement('li');
                emptyLi.className = 'task-item empty-message';
                emptyLi.textContent = 'No tasks yet. Add one above!';
                taskList.appendChild(emptyLi);
                return;
            }
            
            tasks.forEach(task => {
                const li = document.createElement('li');
                li.className = 'task-item';
                li.dataset.id = task.id;
                
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.checked = task.completed;
                checkbox.dataset.id = task.id;
                
                const span = document.createElement('span');
                span.textContent = task.text;
                span.title = 'Click to edit';
                
                if (task.completed) {
                    span.style.textDecoration = 'line-through';
                    span.style.color = '#888';
                }
                
                const buttonGroup = document.createElement('div');
                buttonGroup.className = 'button-group';
                
                const editBtn = document.createElement('button');
                editBtn.className = 'edit-btn';
                editBtn.innerHTML = '✏️';
                editBtn.title = 'Edit task';
                
                const deleteBtn = document.createElement('button');
                deleteBtn.className = 'delete-btn';
                deleteBtn.innerHTML = '🗑️';
                deleteBtn.title = 'Delete task';
                
                checkbox.addEventListener('change', function(e) {
                    task.completed = e.target.checked;
                    
                    if (task.completed) {
                        span.style.textDecoration = 'line-through';
                        span.style.color = '#888';
                    } else {
                        span.style.textDecoration = 'none';
                        span.style.color = '';
                    }
                    
                    updateProgress();
                });
                
                editBtn.addEventListener('click', function() {
                    editTask(task, span);
                });
                
                span.addEventListener('click', function() {
                    editTask(task, span);
                });
                
                deleteBtn.addEventListener('click', function() {
                    tasks = tasks.filter(t => t.id !== task.id);
                    renderTasks();
                    updateProgress();
                });
                
                buttonGroup.appendChild(editBtn);
                buttonGroup.appendChild(deleteBtn);
                
                li.appendChild(checkbox);
                li.appendChild(span);
                li.appendChild(buttonGroup);
                
                taskList.appendChild(li);
            });
            
            updateProgress();
        }

        function editTask(task, spanElement) {
            const currentText = task.text;
            
            const input = document.createElement('input');
            input.type = 'text';
            input.value = currentText;
            input.className = 'edit-input';
            input.placeholder = 'Edit task...';
            
            spanElement.style.display = 'none';
            spanElement.parentNode.insertBefore(input, spanElement.nextSibling);
            
            input.focus();
            input.select();
            
            function saveEdit() {
                const newText = input.value.trim();
                
                if (newText !== '') {
                    task.text = newText;
                    spanElement.textContent = newText;
                }
                
                spanElement.style.display = 'inline';
                input.remove();
                updateProgress();
            }
            
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    saveEdit();
                }
            });
            
            input.addEventListener('blur', saveEdit);
        }

        function updateProgress() {
            const totalTasks = tasks.length;
            const completedTasks = tasks.filter(task => task.completed).length;
            
            counter.textContent = `${completedTasks}/${totalTasks}`;
            
            const percentage = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;
            progressBar.style.width = `${percentage}%`;
        }

        function addNewTask(taskText) {
            if (taskText.trim() === '') {
                alert('Please write a task!');
                return;
            }
            
            const newTask = {
                id: Date.now(),
                text: taskText,
                completed: false
            };
            
            tasks.push(newTask);
            renderTasks();
            todoInput.value = '';
        }

        todoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addNewTask(todoInput.value);
        });

        renderTasks();
