// load game //
var jsApp = {
  ////////////
  onload: function(){
    if (!me.video.init('jsapp', 320, 240, true, 2.0)){
      alert("html5 canvas is not supported by this browser");
      return;
    }
    me.loader.onload = this.loaded.bind(this);
    me.loader.preload(resources);
    me.state.change(me.state.LOADING);

    me.gamestat.add("coin", 0);
    me.gamestat.add("totalCoin", 4);
  },

  ///////////
  loaded: function(){
    me.entityPool.add("player", PlayerEntity);
    me.entityPool.add("coin", CoinEntity);
    me.entityPool.add("enemy", EnemyEntity);
    me.entityPool.add("boots", BootsEntity);

    me.state.set(me.state.PLAY, new PlayScreen());
    me.state.set(me.state.MENU, new TitleScreen());

    me.state.transition("fade", "#2FA2C2", 250);
    me.state.change(me.state.MENU);
  }
};

// load when window is ready //
window.onReady(function(){
  jsApp.onload();
});