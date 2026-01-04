class Weapon {
    constructor(name, modType, hitSlots, baseDMG, lvl){
        this.name = name;
        this.type = modType;     //STR DEX albo INT
        this.slots = hitSlots;   //od 1 do 5
        this.dmg = baseDMG;
        this.lvl = lvl;             //od 1 do 4
    }
}

/*
class Armor {
    constructor(){
        
    }
}
    */