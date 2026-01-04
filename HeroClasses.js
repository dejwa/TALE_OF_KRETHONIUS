class Hero {
    constructor(hpMax,str,dex,int){
        this.name = "Krethonius";
        this.hpMax = hpMax;
        this.hp = hpMax;
        this.str = str; //od 1 do 6 dla wsz.
        this.dex = dex;
        this.int = int;
        this.weapon = null;
    }

    isAlive(){
        return this.hp>0;
    }   
}

class Fighter extends Hero {
    constructor(){
        super(30,4,2,1);
        this.type = "Wojownik"
        this.description = "Krethonius - master of shiny weapons.";
        this.weapon = { name: "Miecz", type: "str", slots: 3, dmg: 6, lvl: 1 };
    }
}

class Archer extends Hero {
    constructor(){
        super(25,2,4,2);
        this.type = "Łowca"
        this.description = "Krethonius - hunter of hunters.";
        this.weapon = { name: "Łuk", type: "dex", slots: 4, dmg: 7, lvl: 1 };
    }
}

class Mage extends Hero {
    constructor(){
        super(20,1,3,4);
        this.type = "Mag"
        this.description = "Krethonius and his all-knowing mind.";
        this.weapon = { name: "Kostur", type: "int", slots: 2, dmg: 5, lvl: 1 };
    }
}