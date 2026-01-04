window.ROOM_TYPES = {       //global
    FIGHT: 'Walka',
    CHEST: 'Skrzynia',
    MYSTERY: 'Zagadka',
    BOSS: 'BOSS'
};

const MYSTERY_REWARDS = {
    DMG_4: 'DMG_4',
    DMG_8: 'DMG_8',
    STR_UP: 'STR_UP',
    INT_UP: 'INT_UP',
    DEX_UP: 'DEX_UP',
    RAND_UP: 'RAND_UP',
    ALL_UP: 'ALL_UP',
    HP_UP_5: 'HP_UP_5',
    HP_UP_9: 'HP_UP_9',
    ELITE_ITEM: 'ELITE_ITEM',
    EMPTY: 'EMPTY'
};

const DungeonFactory = {
    generatePath(length) {
        let path = [];
        for (let i = 0; i < length; i++) {
            path.push({
                id: i,
                options: [this.createRoom(i), this.createRoom(i)],
                completed: false
            });
        }
        path.push({ id: length, options: [{ type: ROOM_TYPES.BOSS }], completed: false });
        return path;
    },

    createRoom() {
        const types = [ROOM_TYPES.FIGHT, ROOM_TYPES.CHEST, ROOM_TYPES.MYSTERY];
        const randomType = types[Math.floor(Math.random() * types.length)];
    
        let data = null;
        if (randomType === ROOM_TYPES.MYSTERY) {
            data = MysteryRoom.generate();
        }
        if (randomType === ROOM_TYPES.CHEST) {
            data = ChestRoom.generate();
        }
        if (randomType === ROOM_TYPES.FIGHT) {
            data = FightRoom.generate();
        }

        return { 
            type: randomType, 
            data: data 
        };
    }
};

const MysteryRoom = {
    scenarios: [
        { desc: "Stara Biblioteka: Kurz, mrok... oraz wiele ksiąg. Przejrzyj je szybko!",
            stat: "dex", slots: 3 
            , hit0: "Byłeś w bibliotece zbyt długo. Dopada Cię uczulenie na kurz! -4hp"
            , hit0out: MYSTERY_REWARDS.DMG_4 
            , hit1: "Romanse i książki kucharskie. Strata czasu...."
            , hit1out: MYSTERY_REWARDS.EMPTY
            , hit2: "Znajdujesz jedną przydatną księgę! Losowa statystyka +1"
            , hit2out: MYSTERY_REWARDS.RAND_UP
            , hit3: "Znajdujesz wiele ciekawych ksiąg! Staty +1"
            , hit3out: MYSTERY_REWARDS.ALL_UP
        },
        { 
        desc: "Skrzynia Skarbów: Wygląda podejrzanie... Czy to na pewno zwykły kufer?", 
            stat: "int", slots: 2
            , hit0: "To Mimik! Dziabnął Cię i zwiał. -4 HP."
            , hit0out: MYSTERY_REWARDS.DMG_4
            , hit1: "Identyfikujesz Mimika! Wygrywasz walkę, lecz skrzynia jest pusta. +1 STR."
            , hit1out: MYSTERY_REWARDS.STR_UP
            , hit2: "Czytanie Bestiariusza nie poszło na marne. Z łatwością wykrywasz Mimika - zawartość jest Twoja!"
            , hit2out: MYSTERY_REWARDS.ELITE_ITEM
        },
        { 
        desc: "Skrzynia po drugiej stronie mostu: Deski są przegniłe - musisz szybko i sprawnie przebiec na drugą stronę.", 
            stat: "dex", slots: 4
            , hit0: "Most zerwał się pod Tobą! Upadek był bolesny. -8 HP."
            , hit0out: MYSTERY_REWARDS.DMG_8
            , hit1: "Most się urywa! Ledwo łapiesz się krawędzi. -4 HP."
            , hit1out: MYSTERY_REWARDS.DMG_4
            , hit2: "Przebiegasz sprawnie. Skrzynia zawiera bandaże. +5 HP."
            , hit2out: MYSTERY_REWARDS.HP_UP_5
            , hit3: "Akrobatyczny popis! Skrzynia zawiera bandaże i mikstury leczące... +9 HP."
            , hit3out: MYSTERY_REWARDS.HP_UP_9
            , hit4: "Skrzynia jest Twoja! Elitarny przedmiot!"
            , hit4out: MYSTERY_REWARDS.ELITE_ITEM
        },
        { 
        desc: "Zardzewiała Brama: Wygląda na to, że jedynym sposobem jest użycie siły mięśni.", 
            stat: "str", slots: 2
            , hit0: "Ceną za wywarzoną bramę jest wybity bark. -4 HP."
            , hit0out: MYSTERY_REWARDS.DMG_4
            , hit1: "Ledwo, ledwo... Przechodzisz dalej."
            , hit1out: MYSTERY_REWARDS.EMPTY
            , hit2: "Brama wylatuje z zawiasów! Cóż za siła! +1 STR."
            , hit2out: MYSTERY_REWARDS.STR_UP
        },
        { 
        desc: "Posąg Czarodzieja-Kota: Twe uszy uderza pytanie - zagadka o sens życia i lochów.", 
            stat: "int", slots: 1
            , hit0: "Błąd! Klątwa wolframowych kul! -8 HP."
            , hit0out: MYSTERY_REWARDS.DMG_8
            , hit1: "Sukcess... Czarodziej jest pod wrażeniem Twojej mądrości. Staty w górę!"
            , hit1out: MYSTERY_REWARDS.ALL_UP
        },
        { 
        desc: "Magiczna Fontanna: Woda jarzy się błękitnym światłem. Napijesz się?", 
            stat: "str", slots: 2
            , hit0: "Woda jest zatruta! -4 HP."
            , hit0out: MYSTERY_REWARDS.DMG_4
            , hit1: "Orzeźwiająca! Odzyskujesz odrobinę siły. +5 HP."
            , hit1out: MYSTERY_REWARDS.HP_UP_5
            , hit2: "Morska bryza wspiera Twą witalność! +9 HP."
            , hit2out: MYSTERY_REWARDS.HP_UP_9
        },
        { 
        desc: "Ołtarz Ofiarny: Czujesz mroczną energię. Tylko jeden sposób by przekonać się czy da się ją ujarzmić....", 
            stat: "int", slots: 3
            , hit0: "Mrok Cię pochłonął! -8 HP."
            , hit0out: MYSTERY_REWARDS.DMG_8
            , hit1: "Niewidzialna siła zrzuca Cię od ołtarza. -4 HP."
            , hit1out: MYSTERY_REWARDS.DMG_4
            , hit2: "Mroczna moc Ci sprzyja. +1 losowa stat."
            , hit2out: MYSTERY_REWARDS.RAND_UP
            , hit3: "TY jesteś Krethonius! +1 do wszystkich stat."
            , hit3out: MYSTERY_REWARDS.ALL_UP
        }
    ],

    generate() {
        const base = this.scenarios[Math.floor(Math.random() * this.scenarios.length)];
        return {
            ...base,
            rolls: [],
            resolved: false,
            resultText: "",
            status: "INIT" // INIT / PLAY /TAKE / SKIP / RESULTS
        };
    },

    resolve(room, player) {
        const chance = player[room.stat] / 6;
        let hits = 0;
        room.rolls = [];

        for (let i = 0; i < room.slots; i++) {
            const success = Math.random() <= chance;
            if (success) hits++;
            room.rolls.push(success);
        }

        //dynamiczne pobieranie opisu i wyniku scenariusza
        room.resultText = room["hit" + hits];
        const rewardType = room["hit" + hits + "out"];

        switch (rewardType) {
            case MYSTERY_REWARDS.DMG_4:
                player.hp -= 4;
                break;
            case MYSTERY_REWARDS.DMG_8:
                player.hp -= 8;
                break;
            case MYSTERY_REWARDS.HP_UP_5:
                player.hp = Math.min(player.hpMax, player.hp + 5);
                break;
            case MYSTERY_REWARDS.HP_UP_9:
                player.hp = Math.min(player.hpMax, player.hp + 9);
                break;
            case MYSTERY_REWARDS.STR_UP:
                player.str++;
                break;
            case MYSTERY_REWARDS.INT_UP:
                player.int++;
                break;
            case MYSTERY_REWARDS.DEX_UP:
                player.dex++;
                break;
            case MYSTERY_REWARDS.ALL_UP: 
                player.str++;
                player.dex++;
                player.int++; 
                break;
            case MYSTERY_REWARDS.RAND_UP:
                const stats = ['str', 'dex', 'int'];
                player[stats[Math.floor(Math.random() * 3)]]++;
                break;
            case MYSTERY_REWARDS.ELITE_ITEM:
                room.foundItem = ChestRoom.createWeapon(true); 
                room.status = "TAKE";
                break;
            case MYSTERY_REWARDS.EMPTY:
                break;
            default:
                break;
        }

        if (room.status !== "TAKE") {
            room.status = "PLAY";
        }
        room.resolved = true;
        return room;
    }
};

const ChestRoom = {
    weapons: [
        { name: "Miecz", type: "str", slots: 3, dmg: 4 },
        { name: "Topór", type: "str", slots: 5, dmg: 10 },

        { name: "Różdżka", type: "int", slots: 1, dmg: 3 },
        { name: "Kostur", type: "int", slots: 3, dmg: 9 },

        { name: "Łuk", type: "dex", slots: 3, dmg: 5 },
        { name: "Kusza", type: "dex", slots: 4, dmg: 8 }
    ],

    generate(){
        return {
            item: null,
            isOpened: false,
            status: "INIT"
        };
    },

    createWeapon(isElite = false){
        const base = this.weapons[Math.floor(Math.random() * this.weapons.length)];
        let wepLvl = isElite ? 4 : Math.floor(Math.random() * 3) + 2;

        return new Weapon(
            base.name,
            base.type,
            base.slots,
            base.dmg,
            wepLvl
        );
    },

    open(room, isElite = false){
        if (room.isOpened) { return room; }

        room.foundItem = this.createWeapon(isElite);
        room.isOpened = true;
        room.status = "TAKE";

        return room;
    }

}

const FightRoom = {
    generate() {
        const enemies = [SkeletonFighter, GoblinSlingshot];
        const SelectedEnemy = enemies[Math.floor(Math.random() * enemies.length)];
        return {
            enemy: new SelectedEnemy(),
            logs: ["Pojawia się przeciwnik!"],
            turn: "START" // START, PLAYER, ENEMY, WIN, LOSS
        };
    }
}
