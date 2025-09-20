import styles from './App.module.css';
import data from './data.json';
import { useState } from 'react';

const App = () => {
	// Можно задать 2 состояния — steps и activeIndex
	const [steps, setSteps] = useState(data);
	const [activeIndex, setActiveIndex] = useState(0)

	// И определить 3 обработчика: Клик назад, Клик вперед, Начать сначала
	const moveForwardStep = () => {
		if (!isLastStep) {
			setActiveIndex(activeIndex + 1);
		}
	}

	const moveBackStep = () => {
		if (!isFirstStep) {
			setActiveIndex(activeIndex - 1);
		}
	}

	const resetSteps = () => {
		setActiveIndex(0);
	}

	const setActiveStep = (index) => {
		setActiveIndex(index);
	}

	// И 2 переменных-флага — находимся ли мы на первом шаге, и находимся ли на последнем
	const isFirstStep = activeIndex === 0;
	const isLastStep = activeIndex === steps.length - 1;

	return (
		<div className={styles.container}>
			<div className={styles.card}>
				<h1>Инструкция по готовке пельменей</h1>
				<div className={styles.steps}>
					<div className={styles['steps-content']}>
						{steps[activeIndex].content}
					</div>
					<ul className={styles['steps-list']}>
						{steps.map((step, index) => {
							const isActive = index === activeIndex;
    						const isDone = index <= activeIndex;

							return (
								<li
									key={step.id}
									className={`
										${styles['steps-item']} 
										${isDone ? styles.done : ''}
										${isActive ? styles.active : ''}
									`}
								>
									<button
										className={styles['steps-item-button']}
										onClick={() => setActiveStep(index)}
										>
										{index + 1}
									</button>
									{step.title}
								</li>
							);
						})}
					</ul>
					<div className={styles['buttons-container']}>
					<button 
						className={styles.button} 
						onClick={moveBackStep}
						disabled={isFirstStep}
					>
						Назад
					</button>

					{!isLastStep ? (
						<button className={styles.button} onClick={moveForwardStep}>
						Далее
						</button>
					) : (
						<button className={styles.button} onClick={resetSteps}>
						Начать сначала
						</button>
					)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default App