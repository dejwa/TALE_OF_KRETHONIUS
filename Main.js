const game = {
    player: null,
    dungeonPath: [],
    currentStage: 0,
    activeRoom: null,

    start(heroType) {
        if (heroType === 'Fighter') this.player = new Fighter();
        if (heroType === 'Archer') this.player = new Archer();
        if (heroType === 'Mage') this.player = new Mage();

        this.dungeonPath = DungeonFactory.generatePath(5);
        this.currentStage = 0;
        this.activeRoom = null;

        this.render();
    },

    selectRoom(room) {
        this.activeRoom = room;
        this.render();
    },

    finishRoom() {
        this.dungeonPath[this.currentStage].completed = true;
        this.currentStage++;
        this.activeRoom = null;

        if (this.currentStage >= this.dungeonPath.length) {
            alert("WYGRAŁEŚ GRĘ!");
            this.player = null;
            FrontManager.refresh(game);
        } else {
            this.render();
        }
    },

    render() {
        FrontManager.refresh(this);
    },

    //ZAGADKI
    tryMystery(){
        this.activeRoom.data = MysteryRoom.resolve(this.activeRoom.data, this.player);
        this.render();

        if (this.activeRoom.data.status === "TAKE") return;

        setTimeout(()=>{
            if (!this.player.isAlive()){
                alert("Krethonius poległ!");
                location.reload();  //to z JS - przeładowanie strony
            } else {
                this.finishRoom();
            }
        }, 5000);
        
    },

    skipMystery(){
        this.activeRoom.data.status = "SKIP";
        this.render();

        setTimeout(()=>{this.finishRoom()}, 2000);
    },

    //SKRZYNIA
    openChest(isElite = false){
        if (!this.activeRoom.data) {
            this.activeRoom.data = ChestRoom.generate();
        }
        this.activeRoom.data = ChestRoom.open(this.activeRoom.data, this.player, isElite);
        this.render();

        //setTimeout(() => this.finishRoom(), 4000);
    },

    take(){
        this.player.weapon = this.activeRoom.data.foundItem;
        this.activeRoom.data.status = "RESULTS";   //PLAY?
        this.activeRoom.data.resultText = "Nowa broń :" + this.player.weapon.name + "!";
        this.render();
        setTimeout(() => this.finishRoom(), 3000);
    },

    leave(){
        this.activeRoom.data.status = "RESULTS";   //SKIP?
        this.render();
        setTimeout(() => this.finishRoom(), 2000);
    },

    //WALKI
    startFight() {
        const room = this.activeRoom.data;
        if (this.player.dex >= room.enemy.dex) {    //tury po DEX
            room.turn = "PLAYER";
            room.logs.push("Jesteś szybszy! Twoja tura.");
        } else {
            room.turn = "ENEMY";
            room.logs.push(`${room.enemy.name} atakuje pierwszy!`);
            setTimeout(() => this.enemyAttack(), 1000);
        }
        this.render();
    },

    playerAttack() {
        const room = this.activeRoom.data;
        if (room.turn !== "PLAYER") return;

        const dmgResult = this.calculateDamage(this.player);
        room.enemy.hp -= dmgResult.value;
        
        let resp = `Atak [${dmgResult.visuals}] -> ${dmgResult.value} DMG!`;
        if (dmgResult.isCrit === true){
            resp = "Krytyk! " + resp;
        }

        room.logs.push(resp);

        if (!room.enemy.isAlive()) {
            room.turn = "WIN";
            room.logs.push("Wróg pokonany!");
            this.render();
            setTimeout(() => this.finishRoom(), 2000);
        } else {
            room.turn = "ENEMY";
            this.render();
            setTimeout(() => this.enemyAttack(), 1000);
        }
    },

    enemyAttack() {
        const room = this.activeRoom.data;
        const dmgResult = this.calculateDamage(room.enemy);
        this.player.hp -= dmgResult.value;
        
        room.logs.push(`${room.enemy.name}: [${dmgResult.visuals}] -> ${dmgResult.value} DMG!`);

        if (!this.player.isAlive()) {
            this.render();
            setTimeout(() => { alert("Koniec przygody..."); location.reload(); }, 2000);
        } else {
            room.turn = "PLAYER";
            this.render();
        }
    },

    calculateDamage(attacker) {
        const weapon = attacker.weapon;
        const statName = weapon.type.toLowerCase(); // 'str', 'dex' lub 'int'
        const statValue = attacker[statName];
        
        const chance = statValue / 6; 
        let totalDmg = 0;
        let rolls = [];
        let hitsCount = 0
        let isCrit = false

       
        for (let i = 0; i < weapon.slots; i++) {
            const hit = Math.random() <= chance;
            rolls.push(hit);
            if (hit) { hitsCount++; };
        }

        totalDmg = Math.ceil(weapon.dmg * (hitsCount / weapon.slots));
        if (hitsCount > 0){ totalDmg += weapon.lvl; }
        if (hitsCount === weapon.slots && weapon.slots > 0) {
            if (Math.random() <= 0.5) {
                isCrit = true;
                totalDmg = Math.ceil(totalDmg*1.5);
            }
        }

        return {
            value: totalDmg,
            visuals: rolls.map(r => r ? 'X' : 'O').join(' '),
            isCrit: isCrit
        };
    }

};

FrontManager.refresh(game)