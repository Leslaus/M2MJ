function handleOptionChange(event) {
        if (event.target.type === 'radio') {
            const realIndex = shuffledOrder[index];
            answers[realIndex] = Number(event.target.value);
            setTimeout(() => {
                currentIndex++;
                renderQuestions(currentIndex);
            }, 400);
        }
    }