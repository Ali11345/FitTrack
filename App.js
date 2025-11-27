let foodData = {
    breakfast: [],
    lunch: [],
    dinner: [],
    snack: []
};

let exerciseData = [
    {
        name: "Bicep Curl",
        date: "Nov 27",
        weight: 16,
        reps: 6,
        sets: 2,
        sessions: 1,
        bestWeight: 16,
        est1RM: 19.2
    },
    {
        name: "Bench Press",
        date: "Jan 15",
        weight: 65,
        reps: 8,
        sets: 4,
        sessions: 3,
        bestWeight: 65,
        est1RM: 82.3
    },
    {
        name: "Deadlift",
        date: "Jan 14",
        weight: 105,
        reps: 5,
        sets: 3,
        sessions: 4,
        bestWeight: 105,
        est1RM: 121.9
    }
];

const pages = document.querySelectorAll('.page');
const navItems = document.querySelectorAll('.nav-item');
const addFoodButtons = document.querySelectorAll('.add-food');
const addFoodModal = document.getElementById('add-food-modal');
const addLiftModal = document.getElementById('add-lift-modal');
const logLiftButton = document.getElementById('log-lift-button');
const closeButtons = document.querySelectorAll('.close-button');
const cancelButtons = document.querySelectorAll('.cancel-button');
const saveFoodButton = document.getElementById('save-food');
const saveLiftButton = document.getElementById('save-lift');

navItems.forEach(item => {
    item.addEventListener('click', function() {
        navItems.forEach(nav => {
            nav.classList.remove('active');
        });
        
        this.classList.add('active');
        
        pages.forEach(page => {
            page.classList.remove('active');
        });
        
        const pageId = this.getAttribute('data-page');
        document.getElementById(pageId).classList.add('active');
    });
});

addFoodButtons.forEach(button => {
    button.addEventListener('click', function() {
        const mealType = this.getAttribute('data-meal');
        document.getElementById('food-meal').value = mealType;
        addFoodModal.classList.add('active');
    });
});

logLiftButton.addEventListener('click', function() {
    addLiftModal.classList.add('active');
});

closeButtons.forEach(button => {
    button.addEventListener('click', function() {
        addFoodModal.classList.remove('active');
        addLiftModal.classList.remove('active');
    });
});

cancelButtons.forEach(button => {
    button.addEventListener('click', function() {
        addFoodModal.classList.remove('active');
        addLiftModal.classList.remove('active');
    });
});

saveFoodButton.addEventListener('click', function() {
    const foodName = document.getElementById('food-name').value;
    const foodCalories = parseInt(document.getElementById('food-calories').value);
    const mealType = document.getElementById('food-meal').value;
    
    if (foodName && foodCalories) {
        foodData[mealType].push({
            name: foodName,
            calories: foodCalories
        });
        
        updateFoodUI();
        
        addFoodModal.classList.remove('active');
        
        document.getElementById('food-name').value = '';
        document.getElementById('food-calories').value = '';
    }
});

saveLiftButton.addEventListener('click', function() {
    const exerciseName = document.getElementById('exercise-name').value;
    const exerciseWeight = parseInt(document.getElementById('exercise-weight').value);
    const exerciseReps = parseInt(document.getElementById('exercise-reps').value);
    const exerciseSets = parseInt(document.getElementById('exercise-sets').value);
    
    if (exerciseName && exerciseWeight && exerciseReps && exerciseSets) {
        const est1RM = Math.round(exerciseWeight * (1 + (exerciseReps / 30)) * 10) / 10;
        
        const existingExerciseIndex = exerciseData.findIndex(ex => ex.name === exerciseName);
        
        if (existingExerciseIndex !== -1) {
            const existingExercise = exerciseData[existingExerciseIndex];
            existingExercise.weight = exerciseWeight;
            existingExercise.reps = exerciseReps;
            existingExercise.sets = exerciseSets;
            existingExercise.sessions += 1;
            existingExercise.date = getCurrentDate();
            
            if (exerciseWeight > existingExercise.bestWeight) {
                existingExercise.bestWeight = exerciseWeight;
            }
            
            existingExercise.est1RM = est1RM;
        } else {
            exerciseData.push({
                name: exerciseName,
                date: getCurrentDate(),
                weight: exerciseWeight,
                reps: exerciseReps,
                sets: exerciseSets,
                sessions: 1,
                bestWeight: exerciseWeight,
                est1RM: est1RM
            });
        }
        
        updateExercisesUI();
        
        addLiftModal.classList.remove('active');
        
        document.getElementById('exercise-name').value = '';
        document.getElementById('exercise-weight').value = '';
        document.getElementById('exercise-reps').value = '';
        document.getElementById('exercise-sets').value = '';
    }
});

function updateFoodUI() {
    let totalEaten = 0;
    
    for (const mealType in foodData) {
        const mealItems = foodData[mealType];
        const mealContainer = document.getElementById(`${mealType}-items`);
        const mealTotalElement = document.getElementById(`${mealType}-total`);
        
        mealContainer.innerHTML = '';
        
        let mealTotal = 0;
        
        mealItems.forEach((item, index) => {
            mealTotal += item.calories;
            
            const foodItem = document.createElement('div');
            foodItem.className = 'food-item';
            foodItem.innerHTML = `
                <div class="food-info">
                    <div class="food-name">${item.name}</div>
                </div>
                <div class="food-calories">${item.calories} kcal</div>
                <button class="delete-button" data-meal="${mealType}" data-index="${index}">×</button>
            `;
            
            mealContainer.appendChild(foodItem);
        });
        
        mealTotalElement.textContent = `${mealTotal} kcal`;
        totalEaten += mealTotal;
    }
    
    document.getElementById('eaten-calories').textContent = totalEaten;
    
    const remainingCalories = 2200 - totalEaten;
    document.getElementById('remaining-calories').textContent = remainingCalories.toLocaleString();
    
    document.querySelectorAll('.delete-button').forEach(button => {
        button.addEventListener('click', function() {
            const mealType = this.getAttribute('data-meal');
            const index = parseInt(this.getAttribute('data-index'));
            
            foodData[mealType].splice(index, 1);
            
            updateFoodUI();
        });
    });
}

function updateExercisesUI() {
    const exercisesContainer = document.getElementById('exercises-container');
    
    exercisesContainer.innerHTML = '';
    
    exerciseData.forEach(exercise => {
        const exerciseItem = document.createElement('div');
        exerciseItem.className = 'exercise-item';
        exerciseItem.innerHTML = `
            <div class="exercise-header">
                <div class="exercise-name">${exercise.name}</div>
                <div class="exercise-date">${exercise.date}</div>
            </div>
            <div class="exercise-details">
                <div class="exercise-weight">${exercise.weight} kg ${exercise.sets}×${exercise.reps}</div>
                <div class="exercise-sessions">${exercise.sessions} sessions logged</div>
            </div>
            ${exercise.name === 'Bench Press' ? '<div class="exercise-details"><div class="exercise-weight">2.5kg</div></div>' : ''}
            <div class="exercise-best">
                <div class="best-label">Best</div>
                <div class="best-value">${exercise.bestWeight} kg</div>
            </div>
            <div class="exercise-best">
                <div class="best-label">Est. 1RM: ${exercise.est1RM}kg</div>
            </div>
        `;
        
        exercisesContainer.appendChild(exerciseItem);
    });
    
    document.getElementById('exercise-count').textContent = exerciseData.length;
    
    let totalSessions = 0;
    exerciseData.forEach(exercise => {
        totalSessions += exercise.sessions;
    });
    
    document.getElementById('session-count').textContent = totalSessions;
}

function getCurrentDate() {
    const now = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[now.getMonth()]} ${now.getDate()}`;
}

updateExercisesUI();