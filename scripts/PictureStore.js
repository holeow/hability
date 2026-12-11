class Picture {
    constructor(name,link,creator,creatorlink){
        this.name = name;
        this.link= link;
        this.creator = creator;
        this.creatorlink = creatorlink;
    }
}

class PictureStore {
    /**
     * @type {Map<string,Picture>}
     */
    byNames = new Map();
    /**
     * @type {Map<string,Array<Picture>>}
     */
    byCreator = new Map();

    /**
     * 
     * @param {Picture} picture 
     */
    addPicture(picture){
        this.byNames.set(picture.name,picture);

        if(this.byCreator.has(picture.creator)){
            this.byCreator.get(picture.creator).push(picture);
        }
        else{
            var arr = [];
            arr.push(picture);
            this.byCreator.set(picture.creator,arr);
        }
    }

    get(name){
        return this.byNames.get(name);
    }
}
/**
 * @type {PictureStore}
 */
const pictureStore = new PictureStore();
let pstore = {};
pstore.currencyRuby = new Picture("currencyRuby","img/dragonruby64.png","CHAT GPT","https://chatgpt.com")
pstore.currencySilver = new Picture("currencySilver","img/dragonsilver64.png","CHAT GPT","https://chatgpt.com")
pstore.currencyGold = new Picture("currencyGold","img/dragongold64.png","CHAT GPT","https://chatgpt.com")
pstore.currencyWood = new Picture("currencyWood","img/dragonwood64.png","CHAT GPT","https://chatgpt.com")

pstore.iconGriffin = new Picture("iconGriffin", "img/griffin.png","flaticon","https://www.flaticon.com/free-icons/griffin")

pstore.questionmark = new Picture("questionMark","img/publicdomain/question-mark64blue.png","Karen Arnold","https://publicdomainpictures.net")

pstore.emptyGoldCoin = new Picture("emptyGold","img/goldCoin.png","CHAT GPT","https://chatgpt.com");

pstore.kcal = new Picture("kcal","img/kcal64.png","CHAT GPT","https://chatgpt.com");
pstore.carbs = new Picture("carbs","img/carbs64.png","CHAT GPT","https://chatgpt.com");
pstore.fats = new Picture("fats","img/fats64.png","CHAT GPT","https://chatgpt.com");
pstore.prots = new Picture("prots","img/prots64.png","CHAT GPT","https://chatgpt.com");
pstore.veggies = new Picture("veggies","img/veggies64.png","CHAT GPT","https://chatgpt.com");
pstore.sugars = new Picture("sugars","img/sugars64.png","CHAT GPT","https://chatgpt.com");
pictureStore.addPicture(pstore.currencyRuby);
pictureStore.addPicture(pstore.currencySilver);
pictureStore.addPicture(pstore.currencyWood);
pictureStore.addPicture(pstore.iconGriffin);
pictureStore.addPicture(pstore.questionmark);
pictureStore.addPicture(pstore.emptyGoldCoin);
pictureStore.addPicture(pstore.kcal);
pictureStore.addPicture(pstore.carbs);
pictureStore.addPicture(pstore.fats);
pictureStore.addPicture(pstore.prots);
pictureStore.addPicture(pstore.veggies);
pictureStore.addPicture(pstore.sugars);