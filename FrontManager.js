const FrontManager = {
    refresh(gameState) {
        const app = document.getElementById('app');
        if (!app) return;
        app.innerHTML = ''; 

        // WYBÓR POSTACI
        if (!gameState.player) {
            app.innerHTML = `
                <div class="start-screen">
                    <h1>Wybierz swojego bohatera</h1>
                    <div class="class-selector">
                        <button onclick="game.start('Fighter')">WOJOWNIK (STR)</button>
                        <button onclick="game.start('Archer')">ŁOWCA (DEX)</button>
                        <button onclick="game.start('Mage')">MAG (INT)</button>
                    </div>
                </div>`;
            return;
        }

        // AKTYWNY POKÓJ
        if (gameState.activeRoom) {
            const roomType = gameState.activeRoom.type;
            const room = gameState.activeRoom.data;

            // HANDLER DLA ITEMU ZAGADKI / SKRZYNI
            if (room && room.status === "TAKE") {
                const newItem = room.foundItem;
                const curItem = gameState.player.weapon;

                app.innerHTML = `
                    <div class="room-view decision-screen">
                        <h2>Znalazłeś przedmiot!</h2>
                        <div class="comparison">
                            <div class="item-card current">
                                <h3>Twoja broń:</h3>
                                <p><strong>${curItem ? curItem.name : "Brak"}</strong></p>
                                <p>DMG: ${curItem ? curItem.dmg : 0} | Slots: ${curItem ? curItem.slots : 0}</p>
                                <p>Lvl: ${curItem ? curItem.lvl : 0}</p>
                            </div>
                            <div class="item-card next gold-text">
                                <h3>Nowa broń:</h3>
                                <p><strong>${newItem.name}</strong></p>
                                <p>DMG: ${newItem.dmg} | Slots: ${newItem.slots}</p>
                                <p>Lvl: ${newItem.lvl}</p>
                            </div>
                        </div>
                        <div class="action-group">
                            <button onclick="game.take()">Zabierz i wyposaż</button>
                            <button class="btn-secondary" onclick="game.leave()">Zostaw przedmiot</button>
                        </div>
                    </div>`;
                return;
            }

            // ZAGADKA
            if (roomType === ROOM_TYPES.MYSTERY) {
                if (room.status === "SKIP") {
                    app.innerHTML = `<div class="room-view"><h1 class="fade-out">Nie dziś....</h1></div>`;
                    return;
                }

                if (room.status === "PLAY" || room.status === "RESULTS") {
                    const slotsHTML = room.rolls.map(h => h ? '<span class="hit">X</span>' : '<span class="miss">O</span>').join(" ");
                    app.innerHTML = `
                        <div class="room-view">
                            <div class="dice-slots">${slotsHTML}</div>
                            <p class="result-text">${room.resultText}</p>
                            <small>Powrót na mapę za chwilę...</small>
                        </div>`;
                    return;
                }

                //poczatkowy tutaj
                app.innerHTML = `
                    <div class="room-view">
                        <p class="scenario-desc">${room.desc}</p>
                        <div class="action-group">
                            <button onclick="game.tryMystery()">Próbuj! (Test ${room.stat.toUpperCase()})</button>
                            <button class="btn-secondary" onclick="game.skipMystery()">Odpuść!</button>
                        </div>
                    </div>`;
            } 

            // SKRZYNIA
            else if (roomType === ROOM_TYPES.CHEST) {
                if (!room.isOpened) {
                    app.innerHTML = `
                        <div class="room-view">
                            <h2>Znalazłeś skrzynię!</h2>
                            <p>Wygląda na to, że w środku coś jest...</p>
                            <button onclick="game.openChest()">Otwórz kufer</button>
                        </div>`;
                } else {
                    app.innerHTML = `
                        <div class="room-view">
                            <p class="result-text">${room.resultText || "Skrzynia jest już pusta."}</p>
                            <small>Wracasz na mapę...</small>
                        </div>`;
                }
            }

            //WALKA
            else if (roomType === ROOM_TYPES.FIGHT) {
                const room = gameState.activeRoom.data;
                if (!room) {
                    gameState.activeRoom.data = FightRoom.generate();
                    this.refresh(gameState);
                    return;
                }

                app.innerHTML = `
                    <div class="room-view fight-screen">
                        <div class="enemy-area">
                            <h2>${room.enemy.name}</h2>
                            <div class="hp-bar">HP: ${room.enemy.hp} / ${room.enemy.hpMax}</div>
                            <small>Broń: ${room.enemy.weapon.name} (Lvl: ${room.enemy.weapon.lvl})</small>
                        </div>

                        <div class="combat-log">
                            ${room.logs.slice(-4).map(log => {
                                const formatted = log.replace(/X/g, '<span class="hit">X</span>')
                                                    .replace(/O/g, '<span class="miss">O</span>');
                                return `<p>${formatted}</p>`;
                            }).join('')}
                        </div>

                        <div class="player-area">
                            <div class="hp-bar player-hp">Twoje HP: ${gameState.player.hp} / ${gameState.player.hpMax}</div>
                            <div class="action-group">
                                ${room.turn === "START" ? `<button onclick="game.startFight()">ROZPOCZNIJ WALKĘ</button>` : ""}
                                ${room.turn === "PLAYER" ? `<button onclick="game.playerAttack()">ATAKUJ!</button>` : ""}
                                ${room.turn === "ENEMY" ? `<button disabled>Tura wroga...</button>` : ""}
                                ${room.turn === "WIN" ? `<p class="gold-text">WYGRAŁEŚ!</p>` : ""}
                            </div>
                        </div>
                    </div>`;
            }
            
            // CAŁA RESZTA - testy
            else {
                app.innerHTML = `
                    <div class="room-view">
                        <h1>Pokój: ${roomType}</h1>
                        <p>Przygotuj się na wyzwanie...</p>
                        <button onclick="game.finishRoom()">IDŹ DALEJ</button>
                    </div>`;
            }
            return;
        }

        // MAPA
        app.innerHTML = `
            <div class="header">
                <h1>Mapa Lochu</h1>
                <div class="stats-bar">
                    <div class="player-info">
                        <strong>${gameState.player.name} (${gameState.player.constructor.name})</strong><br>
                        HP: ${gameState.player.hp}/${gameState.player.hpMax} | 
                        S: ${gameState.player.str} | D: ${gameState.player.dex} | I: ${gameState.player.int}
                    </div>
                    <div class="weapon-info">
                        <b>Aktualna broń:</b><br>
                        ${gameState.player.weapon.name} (Lvl: ${gameState.player.weapon.lvl})
                    </div>
                </div>
            </div>
            <div id="map-container"></div>`;

        const mapContainer = document.getElementById('map-container');

        // rowsy na mapie lochu
        gameState.dungeonPath.forEach((step, index) => {
            const stageDiv = document.createElement('div');
            let statusClass = 'locked';
            if (index === gameState.currentStage) statusClass = 'active';
            if (index < gameState.currentStage) statusClass = 'completed';
            
            stageDiv.className = `stage ${statusClass}`;
            
            const label = document.createElement('span');
            label.innerText = `Poziom ${index + 1}: `;
            stageDiv.appendChild(label);

            step.options.forEach(option => {
                const btn = document.createElement('button');
                btn.innerText = option.type;
                
                if (index === gameState.currentStage) {
                    btn.onclick = () => game.selectRoom(option);
                } else {
                    btn.disabled = true;
                }
                stageDiv.appendChild(btn);
            });

            mapContainer.appendChild(stageDiv);
        });
    }
};