class QuestComponent extends Component {
    constructor(id, cssclass, quest) {
        super(id, "div", cssclass, "",false);
        /**@type {Quest} */
        this.quest = quest;
        
        this.questName = null;
        this.questDescription = null;
        this.infoDiv = null;
        this.questLength = null;
        this.questRubyReward = null;
        this.sideQuest = null;
        this.createElement();
    }
    /**@type {ButtonComponent}*/startQuestButton = null;
    /**@type {ButtonComponent} */restartQuest = null;
    /**@type {QuestBarComponent} */questBar= null;

    createElement() {
        const cpn = super.createElement();
        // Create and add components for quest details
        this.questName = new SpanComponent("questName", "questName", this.quest.questName);
        this.questDescription = new TextBlockComponent("questDescription", "questDescription", this.quest.questDescription);

        this.infoDiv = new DivComponent("questInfoDiv","questInfoDiv","");
        this.questLength = new SpanComponent("questLength", "questLength", `Length: ${this.formatTime(this.quest.length)}`);
        this.questRubyReward = new SpanComponent("questRubyReward", "questRubyReward", `${this.quest.rubyReward}`);
        this.questRubyReward.addComponent(new EmojiComponent("rubyRewardquestdisplay","rubyrewardquestdisplay",pstore.currencyRuby.name))

        this.infoDiv.addComponent(this.questLength);
        this.infoDiv.addComponent(this.questRubyReward);
        // Add components to the QuestComponent
        cpn.addComponent(this.questName);
        cpn.addComponent(new BrComponent());
        cpn.addComponent(this.questDescription);
        cpn.addComponent(new BrComponent());
        cpn.addComponent(this.infoDiv);
        let d = new DivComponent("questStartButtonDiv","startQuestButtonDiv","");
        cpn.addComponent(d);
        this.startQuestButton = new ButtonComponent("startQuestButton","startQuestButton", () => this.startQuest(cpn),"");
        this.startQuestButton.addComponent(new SpanComponent("startText","","").setText("START: "+ questHandler.questTravelPrice));
        this.startQuestButton.addComponent(new EmojiComponent("silveremoji","",pstore.currencySilver.name))
        this.startQuestButton.addComponent(new SpanComponent("questTaxAmount","questTaxAmount","").setText("(" + Math.ceil((habilityData.questTaxMultiplier-1)*100) + "% Tax)"));
        this.restartQuest = new ButtonComponent("newQuestButton","startQuestButton",()=> {this.reloadQuest(cpn)}, "RELOAD")
        d.addComponent(this.startQuestButton);
        d.addComponent(new BrComponent());
        d.addComponent(this.restartQuest);
        
        this.questBar = new QuestBarComponent("questBar","questBar");
        this.sideQuest = (new SideQuestComponent(sideQuestStore.getQuestWithCode(sideQuestStore.questCode)))
        cpn.addComponent(this.sideQuest);
        cpn.addComponent(cpn.questBar);
        
        return cpn;
    }

    /**
     * 
     * @param {QuestComponent} cpn 
     */
    startQuest(cpn){
        questHandler.startCurrentQuest()
        cpn.questBar.setQuest()
    }
    formatTime(milliseconds) {
        const minutes = Math.floor(milliseconds / 60000);
        const seconds = ((milliseconds % 60000) / 1000).toFixed(0);
        return `${minutes}m ${seconds}s`;
    }
    reloadQuest(cpn){
        questHandler.loadNewRandomQuest();
        cpn.setNewQuest(questHandler.currentQuest);
        cpn.questBar.setQuest();
    }

    setNewQuest(/**@type {Quest} */quest){
        this.quest = quest;
        this.questName.setText(quest.questName);
        this.questDescription.setText(quest.questDescription);
        this.questLength.setText(`Length: ${this.formatTime(quest.length)}`);
        this.questRubyReward.clearComponents();
        this.questRubyReward.setText("");
        this.questRubyReward.addComponent(new SpanComponent("rrrr","","").setText(quest.rubyReward));
        this.questRubyReward.addComponent(new EmojiComponent("rubyRewardquestdisplay","rubyrewardquestdisplay",pstore.currencyRuby.name));
        this.startQuestButton.clearComponents();
        this.startQuestButton.addComponent(new SpanComponent("startText","","").setText("START: "+ questHandler.questTravelPrice));
        this.startQuestButton.addComponent(new EmojiComponent("silveremoji","",pstore.currencySilver.name))
        this.startQuestButton.addComponent(new SpanComponent("questTaxAmount","questTaxAmount","").setText("(" + Math.ceil((habilityData.questTaxMultiplier-1)*100) + "% Tax)"));
        this.sideQuest.regen(sideQuestStore.getQuestWithCode(sideQuestStore.questCode));
    }
}

class SideQuestComponent extends Component{
    /**
     * 
     * @param {SideQuest} sideQuest 
     */
    constructor(sideQuest){
        super("sidequestcomponent","div","sideQuest","",false);
        
        /**@type {SideQuest} */
        this.sideQuest = sideQuest;
        this.sideQuestName = null;
        this.sideQuestIcon = null;
        this.descriptionSpan = null;
        this.starsDiv = null;
        this.oneStar = null;
        this.twoStar = null;
        this.threeStar = null;
        this.fourStar = null;
        this.unapplicableStar = null;





        this.createElement();
    }
    createElement(){
        super.createElement();
        this.sideQuestName = new SpanComponent("sidequestname","sidequestname","").setText("Side Quest: "+this.sideQuest.questName);
        this.addComponent(this.sideQuestName);
        this.sideQuestIcon = new PictureComponent("sidequesticon","sidequesticon",pstore.questionmark.name);
        this.addComponent(this.sideQuestIcon);
        this.descriptionSpan = new SpanComponent("sidequestdescription","sidequestdescription","").setText(this.sideQuest.questDescription);
        this.addComponent(this.descriptionSpan);
        this.starsDiv = new DivComponent("sidequestrewarddiv","sidequestrewarddiv","");
        this.addComponent(this.starsDiv);
        this.oneStar=(new SideQuestStarComponent("oneStar",this,"★",1));
        this.twoStar=(new SideQuestStarComponent("twoStar",this,"★★",2));
        this.threeStar=(new SideQuestStarComponent("threeStar",this,"★★★",3));
        this.fourStar=(new SideQuestStarComponent("fourStar",this,"★★★★",4));
        this.unapplicableStar=(new SideQuestStarComponent("zeroStar",this,"☆",0));
        this.starsDiv.addComponent(this.oneStar)
        this.starsDiv.addComponent(this.twoStar)
        this.starsDiv.addComponent(this.threeStar)
        this.starsDiv.addComponent(this.fourStar)
        this.starsDiv.addComponent(this.unapplicableStar)

        
    }
    regen(sideQuest){
        this.sideQuest = sideQuest;
        this.sideQuestName.setText("Side Quest: "+this.sideQuest.questName)
        this.descriptionSpan.setText(this.sideQuest.questDescription)
    }

    star(starAmount){
        console.log(starAmount);
        sideQuestStore.testApplying(starAmount);
    }
}

class SideQuestStarComponent extends Component{
    constructor(id,sideQuestComponent,starsString, starAmount){
        super(id,"div","starsComponent","",false);
        this.sqc = sideQuestComponent;
        this.starsString = starsString;//★★★★
        this.starAmount = starAmount;//1 to 4


        this.createElement();
    }

    createElement(){
        super.createElement();
        this.setOnClick(()=> this.sqc.star(this.starAmount));
        this.addComponent(new SpanComponent("starDisplay","starDisplay","").setText(this.starsString));

    }
}