function moveScenery() {
// the moon stays fixed. The skyline and streetlights scroll at different speeds.
for (var layer of Object.values(scenery)) {
  for (var instance of layer.instances) {
    instance.x -= currentLevel.speed * (instance.scrollFactor ?? 0);
    if (layer.loopWidth > 0 && instance.x + instance.width < 0) {
      instance.x += layer.loopWidth;
   }
  }
 }
}

function generateLevel() {
for (var object of currentlevel.gameObjects) {
  create(object);
 }
}

function create(obj) {
if (obj.type === "obstacle") {
  makeObstacle(obj);
} else if (obj.type === "enemy") {
  makeEnemy(obj);
} else if (obj.type === "powerup") {
  makePowerup(obj);
} else if (obj.type === "platform") {
  makePlatform(obj);
} else if (obj.type === "goal") {
  makeGoal(obj);
} 
}

function filterObjects(type) {
return gameObjects.filter((obj) => obj.type === type);
}

function moveGameObjects(objectList) {
for (var object of objectList) {
object.x += object.speedX - currentLevel.speed;
if (object.type !== "goal" && object.x + object.width < 0) {
  object.toRemove = true;
}
}
}

function handleProjectileCollisions() {
 for (let i = 0; i < projectiles.length; i++) {
  var projectile = projectiles[i];
  if (projectile.toRemove) continue;
  
  for (let j = 0; j < gameObjects.length; j++) {
    var obj = gameObjects[j];
    if (!obj.toRemove && isCollidingWithProjectile(obj, projectile)) {
      handleProjectileObjectCollision(i,j);
      break;
    }
  }
 }
}

function handleHallebotGenericCollisions() {
for (let i = 0; i < gameObjects.length; i++) {
  var obj = gameObjects[i];
  if (obj.toRemove || obj.type === "platform" || obj.type === "goal") continue;

  if (isGenericCollision(obj)) {
    handleHallebotGenericCollisions(i);
  }
}
}

function triggerLevelTransition() {
gameObjects = [];
projectiles = [];
if (currentLevelIndex < LEVELS.length - 1) {
  currentLevelIndex++;
  currentLevel = LEVELS[currentLevelIndex];
  generateLevel();
} else {
  player.winConditionMet = true;
}
}
