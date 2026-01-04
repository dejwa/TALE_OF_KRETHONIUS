/*class Enemy{
   constructor(name,hpMax,str,dex,int){
      this.hpMax = hpMax;
      this.hp = hpMax;
      this.str = str;
      this.dex = dex;
      this.int = int;
   }
}*/

class Enemy {
    constructor(name, hp, str, dex, int) {
        this.name = name;
        this.hpMax = hp;
        this.hp = hp;
        this.str = str;
        this.dex = dex;
        this.int = int;
        this.weapon = null;
    }
    isAlive() { return this.hp > 0; }
}

class SkeletonFighter extends Enemy {
   constructor(){
      const lvl = Math.floor(Math.random() * 2) + 1
      super("Szkielet Wojownik",9,2,3,2);
      this.weapon = new Weapon("Short Sword","STR", 2, 4, lvl);
   }
}

class GoblinSlingshot extends Enemy {
   constructor(){
      const lvl = Math.floor(Math.random() * 2) + 1
      super("Goblin z Procą",10,1,4,1);
      this.weapon = new Weapon("Slingshot","DEX", 4, 6, lvl);
   }
}