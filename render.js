// ============================================================
// render.js — 答题界面渲染与交互
// ============================================================

// 渲染当前题目（使用 shuffledOrder 映射）
function renderQuestions(index) {
    const realIndex = shuffledOrder[index];
    const container = document.getElementById('question-container');
    container.innerHTML = '';

    const item = document.createElement('div');
    item.className = 'question-item';

    const title = document.createElement('p');
    title.textContent = `${index + 1}. ${questions[realIndex]}`;

    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'options';

    for (let score = -3; score <= 3; score++) {
        const wrapper = document.createElement('div');
        wrapper.className = 'option-wrapper';

        const input = document.createElement('input');
        input.type = 'radio';
        input.name = `q${index}`;
        input.value = score;
        input.id = `q${index}_score${score}`;

        if (answers[realIndex] === score) {
            input.checked = true;
        }

        const label = document.createElement('label');
        label.htmlFor = input.id;
        label.textContent = '';

        wrapper.appendChild(input);
        wrapper.appendChild(label);
        optionsDiv.appendChild(wrapper);
    }

    item.appendChild(title);
    item.appendChild(optionsDiv);
    container.appendChild(item);

    const submitBtn = document.getElementById('submit-btn');
    if (index === questions.length - 1) {
        submitBtn.style.visibility = 'visible';
    } else {
        submitBtn.style.visibility = 'hidden';
    }

    document.getElementById('progress-text').textContent = `${index + 1} / ${questions.length}`;
    document.getElementById('progress-bar').value = index;
}

// 处理圆点点击（存储答案到原始索引）
function handleOptionChange(event) {
    if (event.target.type === 'radio') {
        const realIndex = shuffledOrder[currentIndex];
        answers[realIndex] = Number(event.target.value);

        if (currentIndex < questions.length - 1) {
            setTimeout(() => {
                currentIndex++;
                renderQuestions(currentIndex);
            }, 400);
        }
    }
}