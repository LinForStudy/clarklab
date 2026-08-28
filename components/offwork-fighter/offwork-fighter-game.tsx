/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {useEffect,useRef,useState} from "react";

type PhaserNamespace=typeof import("phaser");
type LoadingStep={progress:number;label:string};

type Fighter={
  name:string;x:number;y:number;vx:number;vy:number;width:number;height:number;facing:1|-1;hp:number;maxHp:number;rage:number;state:string;grounded:boolean;combo:number;comboTimer:number;attackTimer:number;attackActive:boolean;attackHit:boolean;cooldown:number;skillCooldown:number;dodgeCooldown:number;stateTimer:number;damageBoost:number;color:number;accent:number;ai:boolean;wins:number;invincible:number;body:any;label:any;sprite:any;
};

const W=1280;
const H=720;
const groundY=575;
const arenaCenterX=W/2;
const startOffset=250;
const arenaMinX=285;
const arenaMaxX=W-285;
const playerStartX=arenaCenterX-startOffset;
const bossStartX=arenaCenterX+startOffset;
const attacks=[
  {name:"键盘横击",damage:400,startup:90,active:110,recovery:160,range:92,knockback:34,hitstop:36},
  {name:"需求文档拍击",damage:450,startup:85,active:110,recovery:170,range:96,knockback:38,hitstop:40},
  {name:"转身键盘斩",damage:500,startup:95,active:120,recovery:190,range:104,knockback:44,hitstop:44},
  {name:"需求驳回",damage:750,startup:120,active:130,recovery:260,range:118,knockback:78,hitstop:68}
];

function postLoading(step:LoadingStep){
  window.parent?.postMessage({source:"clarklab-loading",type:"loading",...step},window.location.origin);
}

function rectsOverlap(a:{x:number;y:number;width:number;height:number},b:{x:number;y:number;width:number;height:number}){
  return Math.abs(a.x-b.x)*2<a.width+b.width&&Math.abs(a.y-b.y)*2<a.height+b.height;
}

function fighter(name:string,x:number,color:number,accent:number,ai=false):Fighter{
  return {name,x,y:groundY-86,vx:0,vy:0,width:58,height:132,facing:ai?-1:1,hp:10000,maxHp:10000,rage:0,state:"IDLE",grounded:true,combo:0,comboTimer:0,attackTimer:0,attackActive:false,attackHit:false,cooldown:0,skillCooldown:0,dodgeCooldown:0,stateTimer:0,damageBoost:1,color,accent,ai,wins:0,invincible:0,body:null,label:null,sprite:null};
}

function createBattleScene(Phaser:PhaserNamespace){
  return class BattleScene extends Phaser.Scene{
    player=fighter("阿码",playerStartX,0x2563eb,0x67e8f9,false);
    boss=fighter("王总",bossStartX,0xef4444,0xf97316,true);
    cursors:any;
    keys:Record<string,any>={};
    debug=false;
    pausedHitstop=0;
    round=1;
    timeLeft=60;
    roundTimer=0;
    message="ROUND 1";
    messageTimer=1500;
    comboText="";
    comboTimer=0;
    aiTimer=0;
    fightStarted=false;
    matchOver=false;
    isPaused=false;
    graphics:any;
    hud:any;
    bgImage:any;
    debugText:any;
    messageText:any;
    comboLabel:any;
    helpText:any;
    playerPortrait:any;
    bossPortrait:any;

    constructor(){super("battle");}

    preload(){
      this.load.image("officeArena","/projects/offwork-fighter-arena-bg.webp");
      this.load.image("amaSprite","/projects/offwork-fighter-ama.png");
      this.load.image("bossSprite","/projects/offwork-fighter-boss.png");
      this.load.image("amaPortrait","/projects/offwork-fighter-ama-portrait.png");
      this.load.image("bossPortrait","/projects/offwork-fighter-boss-portrait.png");
    }

    create(){
      postLoading({progress:72,label:"正在驳回需求..."});
      this.cameras.main.setBackgroundColor("#050814");
      this.bgImage=this.add.image(W/2,H/2,"officeArena").setDisplaySize(W,H).setDepth(0).setAlpha(1);
      this.graphics=this.add.graphics().setDepth(1);
      this.hud=this.add.graphics().setDepth(30);
      this.debugText=this.add.text(18,180,"",{fontFamily:"monospace",fontSize:"14px",color:"#dbeafe"}).setDepth(30);
      this.messageText=this.add.text(W/2,110,"ROUND 1",{fontFamily:"Arial,Microsoft YaHei,sans-serif",fontSize:"58px",fontStyle:"bold",color:"#ffffff",stroke:"#0f172a",strokeThickness:8}).setOrigin(.5).setDepth(40);
      this.comboLabel=this.add.text(1010,178,"",{fontFamily:"Arial,Microsoft YaHei,sans-serif",fontSize:"44px",fontStyle:"bold",color:"#facc15",stroke:"#7c2d12",strokeThickness:7}).setDepth(40);
      this.helpText=this.add.text(W/2,H-30,"A/D 移动 · W 跳跃 · J 攻击 · K 技能 · L 闪避 · U 必杀 · P 暂停 · F2 Debug",{fontFamily:"Arial,Microsoft YaHei,sans-serif",fontSize:"18px",color:"#dbeafe"}).setOrigin(.5).setDepth(20);
      this.player.body=this.add.rectangle(this.player.x,this.player.y,this.player.width,this.player.height,this.player.color).setDepth(10);
      this.boss.body=this.add.rectangle(this.boss.x,this.boss.y,this.boss.width,this.boss.height,this.boss.color).setDepth(10);
      this.player.sprite=this.add.image(this.player.x,groundY+24,"amaSprite").setOrigin(.5,1).setDepth(11).setDisplaySize(360,360);
      this.boss.sprite=this.add.image(this.boss.x,groundY+26,"bossSprite").setOrigin(.5,1).setDepth(11).setDisplaySize(350,350);
      this.playerPortrait=this.add.image(79,69,"amaPortrait").setOrigin(.5).setDepth(33).setDisplaySize(78,78);
      this.bossPortrait=this.add.image(1201,69,"bossPortrait").setOrigin(.5).setDepth(33).setDisplaySize(78,78);
      this.player.label=this.add.text(this.player.x,this.player.y-88,"阿码",{fontFamily:"Arial,Microsoft YaHei,sans-serif",fontSize:"22px",fontStyle:"bold",color:"#bfdbfe"}).setOrigin(.5).setDepth(12);
      this.boss.label=this.add.text(this.boss.x,this.boss.y-88,"王总",{fontFamily:"Arial,Microsoft YaHei,sans-serif",fontSize:"22px",fontStyle:"bold",color:"#fed7aa"}).setOrigin(.5).setDepth(12);
      this.cursors=this.input.keyboard?.createCursorKeys();
      this.keys={A:this.input.keyboard?.addKey("A"),D:this.input.keyboard?.addKey("D"),W:this.input.keyboard?.addKey("W"),J:this.input.keyboard?.addKey("J"),K:this.input.keyboard?.addKey("K"),L:this.input.keyboard?.addKey("L"),U:this.input.keyboard?.addKey("U"),P:this.input.keyboard?.addKey("P"),R:this.input.keyboard?.addKey("R"),SPACE:this.input.keyboard?.addKey("SPACE"),ENTER:this.input.keyboard?.addKey("ENTER"),F2:this.input.keyboard?.addKey("F2")};
      this.input.keyboard?.on("keydown-F2",()=>{this.debug=!this.debug;});
      this.input.on("pointerdown",(pointer:any)=>this.handleTouch(pointer));
      postLoading({progress:100,label:"下班资格准备完成"});
      window.parent?.postMessage({source:"clarklab-loading",type:"ready",label:"准备开打"},window.location.origin);
    }

    update(_time:number,delta:number){
      const dt=Math.min(delta,34);
      if(this.matchOver&&Phaser.Input.Keyboard.JustDown(this.keys.R)){this.resetMatch();}
      if(!this.matchOver&&Phaser.Input.Keyboard.JustDown(this.keys.P)){this.isPaused=!this.isPaused;this.flashText(this.isPaused?"暂停中":"继续战斗",W/2,330,this.isPaused?"#fde68a":"#bfdbfe",32);}
      if(this.isPaused){this.renderAll();return;}

      if(this.pausedHitstop>0){this.pausedHitstop-=dt;this.renderAll();return;}
      if(this.messageTimer>0)this.messageTimer-=dt;
      if(!this.fightStarted){
        const wantsStart=this.keys.A?.isDown||this.keys.D?.isDown||this.keys.W?.isDown||this.cursors?.left?.isDown||this.cursors?.right?.isDown||this.cursors?.up?.isDown||Phaser.Input.Keyboard.JustDown(this.keys.SPACE)||Phaser.Input.Keyboard.JustDown(this.keys.ENTER)||Phaser.Input.Keyboard.JustDown(this.keys.J)||Phaser.Input.Keyboard.JustDown(this.keys.K)||Phaser.Input.Keyboard.JustDown(this.keys.L)||Phaser.Input.Keyboard.JustDown(this.keys.U);
        if(wantsStart){this.startFight();}
        this.renderAll();return;
      }
      this.roundTimer+=dt;
      if(this.roundTimer>=1000){this.roundTimer-=1000;this.timeLeft=Math.max(0,this.timeLeft-1);if(this.timeLeft<=0)this.finishRound(this.player.hp>=this.boss.hp?this.player:this.boss);}
      this.updatePlayer();
      this.updateAi(dt);
      this.stepFighter(this.player,dt,this.boss);
      this.stepFighter(this.boss,dt,this.player);
      this.keepFacing();
      if(this.comboTimer>0)this.comboTimer-=dt;else this.comboText="";
      this.renderAll();
    }

    updatePlayer(){
      const p=this.player;
      if(p.state==="KO"||p.state==="HIT"||p.state.startsWith("ATTACK")||p.state==="SKILL"||p.state==="ULTIMATE"||p.state==="DODGE"||p.state==="PERFECT_DODGE")return;
      const left=this.keys.A?.isDown||this.cursors?.left?.isDown;
      const right=this.keys.D?.isDown||this.cursors?.right?.isDown;
      p.vx=left?-4.2:right?4.2:0;
      if((this.keys.W?.isDown||this.cursors?.up?.isDown)&&p.grounded){p.vy=-12.5;p.grounded=false;p.state="JUMP";}
      else p.state=p.vx?"WALK":"IDLE";
      if(Phaser.Input.Keyboard.JustDown(this.keys.J))this.startAttack(p);
      if(Phaser.Input.Keyboard.JustDown(this.keys.K))this.startSkill(p);
      if(Phaser.Input.Keyboard.JustDown(this.keys.L))this.startDodge(p);
      if(Phaser.Input.Keyboard.JustDown(this.keys.U))this.startUltimate(p);
    }

    updateAi(dt:number){
      const e=this.boss;
      if(e.state==="KO"||e.state==="HIT"||e.state.startsWith("ATTACK")||e.state==="SKILL"||e.state==="ULTIMATE"||e.state==="DODGE"||e.state==="PERFECT_DODGE")return;
      this.aiTimer-=dt;
      const distance=Math.abs(this.player.x-e.x);
      if(this.aiTimer<=0){
        this.aiTimer=distance<150?520:760;
        if(e.rage>=100&&distance<230){this.startUltimate(e);return;}
        if(distance<120&&Math.random()<.58){this.startAttack(e);return;}
        if(distance<260&&Math.random()<.28){this.startSkill(e);return;}
        if(distance<95&&Math.random()<.18){this.startDodge(e);return;}
      }
      e.vx=distance>125?(this.player.x<e.x?-2.2:2.2):(distance<78?(this.player.x<e.x?2.1:-2.1):0);
      e.state=e.vx?"WALK":"IDLE";
    }

    stepFighter(f:Fighter,dt:number,target:Fighter){
      f.cooldown=Math.max(0,f.cooldown-dt);f.skillCooldown=Math.max(0,f.skillCooldown-dt);f.dodgeCooldown=Math.max(0,f.dodgeCooldown-dt);f.stateTimer=Math.max(0,f.stateTimer-dt);f.invincible=Math.max(0,f.invincible-dt);f.comboTimer=Math.max(0,f.comboTimer-dt);
      f.vy+=.62;f.x+=f.vx;f.y+=f.vy;
      if(f.y>=groundY-f.height/2){f.y=groundY-f.height/2;f.vy=0;f.grounded=true;}else f.grounded=false;
      f.x=Math.max(arenaMinX,Math.min(arenaMaxX,f.x));
      if(f.attackTimer>0){
        f.attackTimer-=dt;
        const data=f.state==="SKILL"?{damage:f.ai?950:1500,startup:100,active:210,recovery:190,range:150,knockback:92,hitstop:82}:f.state==="ULTIMATE"?{damage:f.ai?2200:3000,startup:160,active:420,recovery:260,range:230,knockback:130,hitstop:120}:attacks[Math.max(0,f.combo-1)];
        const elapsed=data.startup+data.active+data.recovery-f.attackTimer;
        f.attackActive=elapsed>=data.startup&&elapsed<=data.startup+data.active;
        if(f.attackActive&&!f.attackHit)this.tryHit(f,target,data);
        if(f.attackTimer<=0){f.attackActive=false;f.attackHit=false;f.state=f.grounded?"IDLE":"JUMP";}
      }
      if((f.state==="DODGE"||f.state==="PERFECT_DODGE")&&f.stateTimer<=0){f.state=f.grounded?"IDLE":"JUMP";f.vx=0;}
      if(f.state==="HIT"&&f.invincible<=240)f.state=f.grounded?"IDLE":"JUMP";
      if(f.hp<=0&&f.state!=="KO"){f.state="KO";this.finishRound(target);}
    }
    startAttack(f:Fighter){
      if(f.cooldown>0||f.state==="KO"||this.matchOver)return;
      f.combo=f.comboTimer>0?Math.min(4,f.combo+1):1;
      f.comboTimer=720;
      const data=attacks[f.combo-1];
      f.state=`ATTACK_${f.combo}`;f.attackTimer=data.startup+data.active+data.recovery;f.attackHit=false;f.cooldown=120;
    }

    startSkill(f:Fighter){
      if(f.cooldown>0||f.skillCooldown>0||f.state==="KO"||this.matchOver)return;
      f.state="SKILL";f.attackTimer=500;f.attackHit=false;f.cooldown=220;f.skillCooldown=5000;f.vx=f.facing*(f.ai?4.8:7.4);this.flashText(f.ai?"简单改一下":"谁动我代码了！",f.x,f.y-130,f.ai?"#fed7aa":"#bfdbfe");
    }

    startDodge(f:Fighter){
      if(f.dodgeCooldown>0||f.state==="KO"||this.matchOver)return;
      const incoming=this.inIncomingWindow(f);
      f.state=incoming?"PERFECT_DODGE":"DODGE";f.stateTimer=incoming?560:280;f.invincible=incoming?560:280;f.dodgeCooldown=2500;f.vx=-f.facing*(incoming?8.2:6.4);f.damageBoost=incoming?1.3:f.damageBoost;f.rage=Math.min(100,f.rage+(incoming?28:8));this.flashText(incoming?"完美摸鱼！":"Ctrl + Z",f.x,f.y-126,incoming?"#67e8f9":"#dbeafe");
    }

    startUltimate(f:Fighter){
      if(f.rage<100||f.state==="KO"||this.matchOver)return;
      f.rage=0;f.state="ULTIMATE";f.attackTimer=840;f.attackHit=false;f.vx=f.facing*5.2;this.cameras.main.zoomTo(1.08,140);this.cameras.main.zoomTo(1,500);this.flashText(f.ai?"今晚辛苦一下":"我要下班！",W/2,250,f.ai?"#fb923c":"#38bdf8",54);
    }

    tryHit(f:Fighter,target:Fighter,data:{damage:number;range:number;knockback:number;hitstop:number}){
      const hitbox={x:f.x+f.facing*(f.width/2+data.range/2),y:f.y-14,width:data.range,height:82};
      const hurtbox={x:target.x,y:target.y,width:target.width,height:target.height};
      if(!rectsOverlap(hitbox,hurtbox)||target.invincible>0)return;
      f.attackHit=true;
      const damage=Math.round(data.damage*f.damageBoost);f.damageBoost=1;
      target.hp=Math.max(0,target.hp-damage);target.rage=Math.min(100,target.rage+12);f.rage=Math.min(100,f.rage+10);target.vx=f.facing*data.knockback/8;target.vy=-Math.min(10,data.knockback/16);target.state="HIT";target.invincible=360;
      this.pausedHitstop=data.hitstop;this.cameras.main.shake(data.hitstop+80,Math.min(.014,data.knockback/7000));
      this.comboText=f.ai?"":""+(f.combo||1)+" HIT";this.comboTimer=700;
      this.flashText(`-${damage}`,target.x,target.y-105,"#fef3c7",28);
      this.hitSpark(target.x-f.facing*24,target.y-18,f.accent);
      if(!f.ai&&f.combo===4)this.flashText("需求驳回！",target.x,target.y-150,"#38bdf8",34);
    }
    inIncomingWindow(f:Fighter){
      const enemy=f.ai?this.player:this.boss;
      return enemy.attackActive&&Math.abs(enemy.x-f.x)<190;
    }

    finishRound(winner:Fighter){
      if(this.messageTimer>900)return;
      winner.wins+=1;
      this.fightStarted=false;
      this.message=winner.wins>=2?`${winner.name} WIN`:`${winner.name} 拿下一局`;
      this.messageTimer=winner.wins>=2?999999:1600;
      if(winner.wins>=2){this.matchOver=true;this.message=`${winner.name} WIN · R 再来一局`;this.flashText(winner===this.player?"下班。":"大家今晚辛苦一下。",W/2,330,"#ffffff",34);return;}
      this.time.delayedCall(1650,()=>this.resetRound());
    }

    resetRound(){
      this.round+=1;this.timeLeft=60;this.roundTimer=0;this.message=`ROUND ${this.round}`;this.messageTimer=1200;this.fightStarted=false;this.player={...this.player,...fighter("阿码",playerStartX,0x2563eb,0x67e8f9,false),wins:this.player.wins,body:this.player.body,label:this.player.label,sprite:this.player.sprite};this.boss={...this.boss,...fighter("王总",bossStartX,0xef4444,0xf97316,true),wins:this.boss.wins,body:this.boss.body,label:this.boss.label,sprite:this.boss.sprite};
    }

    resetMatch(){
      const playerBody=this.player.body;const playerLabel=this.player.label;const playerSprite=this.player.sprite;const bossBody=this.boss.body;const bossLabel=this.boss.label;const bossSprite=this.boss.sprite;
      this.player={...fighter("阿码",playerStartX,0x2563eb,0x67e8f9,false),body:playerBody,label:playerLabel,sprite:playerSprite};
      this.boss={...fighter("王总",bossStartX,0xef4444,0xf97316,true),body:bossBody,label:bossLabel,sprite:bossSprite};
      this.round=1;this.timeLeft=60;this.roundTimer=0;this.aiTimer=0;this.comboText="";this.comboTimer=0;this.matchOver=false;this.isPaused=false;this.fightStarted=false;this.message="ROUND 1";this.messageTimer=1200;
    }

    keepFacing(){this.player.facing=this.player.x<=this.boss.x?1:-1;this.boss.facing=this.boss.x<=this.player.x?1:-1;}

    startFight(){
      if(this.fightStarted||this.matchOver)return;
      this.fightStarted=true;this.message="开打";this.messageTimer=520;
    }

    handleTouch(pointer:any){
      if(this.matchOver){this.resetMatch();return;}
      const x=pointer.x/(this.scale.displaySize.width/W);const y=pointer.y/(this.scale.displaySize.height/H);
      if(x>W-100&&y<100){this.isPaused=!this.isPaused;this.flashText(this.isPaused?"暂停中":"继续战斗",W/2,330,this.isPaused?"#fde68a":"#bfdbfe",32);return;}
      if(this.isPaused)return;
      if(!this.fightStarted){this.startFight();return;}
      if(x<W*.45){this.player.vx=x<185?-4.2:x<360?4.2:0;if(y>H-230&&this.player.grounded){this.player.vy=-12.5;this.player.grounded=false;}}
      else if(x>W-185&&y>H-170)this.startUltimate(this.player);
      else if(x>W-330&&y>H-140)this.startDodge(this.player);
      else if(x>W-310&&y>H-285)this.startSkill(this.player);
      else this.startAttack(this.player);
    }

    flashText(text:string,x:number,y:number,color:string,size=24){
      const label=this.add.text(x,y,text,{fontFamily:"Arial,Microsoft YaHei,sans-serif",fontSize:`${size}px`,fontStyle:"bold",color,stroke:"#020617",strokeThickness:5}).setOrigin(.5).setDepth(50);
      this.tweens.add({targets:label,y:y-44,alpha:0,duration:720,ease:"Cubic.easeOut",onComplete:()=>label.destroy()});
    }

    hitSpark(x:number,y:number,color:number){
      const spark=this.add.star(x,y,8,8,34,color,.9).setDepth(45);
      this.tweens.add({targets:spark,scale:1.8,alpha:0,angle:45,duration:240,ease:"Cubic.easeOut",onComplete:()=>spark.destroy()});
    }

    renderAll(){
      this.graphics.clear();this.hud.clear();
      this.drawOffice();this.drawFighter(this.player);this.drawFighter(this.boss);this.drawHud();this.drawControls();this.drawMatchState();
      this.messageText.setText(this.messageTimer>0&&this.fightStarted?this.message:"");this.comboLabel.setText(this.comboText);
      this.debugText.setText(this.debug?`FPS: ${Math.round(this.game.loop.actualFps)}\nPLAYER state: ${this.player.state} hp: ${this.player.hp} rage: ${Math.round(this.player.rage)} vx: ${this.player.vx.toFixed(1)}\nskillCD: ${Math.ceil(this.player.skillCooldown/1000)} dodgeCD: ${Math.ceil(this.player.dodgeCooldown/1000)}\nAI state: ${this.boss.state} hp: ${this.boss.hp} rage: ${Math.round(this.boss.rage)} distance: ${Math.round(Math.abs(this.player.x-this.boss.x))}\nHitbox: ${this.player.attackActive?"ON":"OFF"}`:"");
    }

    drawOffice(){
      const g=this.graphics;
      g.fillStyle(0x020617,.34).fillRect(0,0,W,136);
      g.fillGradientStyle(0x020617,0x020617,0x020617,0x020617,.05,.08,.34,.44).fillRect(0,groundY-54,W,H-groundY+54);
      g.lineStyle(4,0x93c5fd,.42).lineBetween(0,groundY,W,groundY);
      g.lineStyle(2,0xffffff,.16).lineBetween(arenaCenterX,groundY-20,arenaCenterX,groundY+82);
      g.fillStyle(0x38bdf8,.14).fillEllipse(playerStartX,groundY+8,270,36);
      g.fillStyle(0xfb923c,.14).fillEllipse(bossStartX,groundY+8,270,36);
      g.lineStyle(2,0x38bdf8,.16).strokeEllipse(playerStartX,groundY+8,322,46);
      g.lineStyle(2,0xfb923c,.16).strokeEllipse(bossStartX,groundY+8,322,46);
      for(let y=groundY+36;y<H;y+=38){g.lineStyle(1,0xffffff,.07).lineBetween(0,y,W,y);}
      g.fillGradientStyle(0x38bdf8,0xfb923c,0x38bdf8,0xfb923c,.14,.14,0,0).fillRect(0,groundY-6,W,12);
    }
    addTextOnce(name:string,text:string,x:number,y:number,size:number,color="#111827"){
      const key=`_${name}`;if((this as any)[key])return;(this as any)[key]=this.add.text(x,y,text,{fontFamily:"Arial,Microsoft YaHei,sans-serif",fontSize:`${size}px`,color,align:"center",lineSpacing:6,stroke:"#020617",strokeThickness:color==="#111827"?0:3}).setOrigin(.5,0).setDepth(3);
    }

    drawFighter(f:Fighter){
      f.body.setPosition(f.x,f.y).setSize(f.width,f.height).setAlpha(0);
      f.label.setVisible(false);
      const g=this.graphics;
      if(f.sprite){
        const stateScale=f.state==="HIT"?.96:f.state==="ULTIMATE"?1.06:1;
        const baseSize=f.ai?350:360;
        const lean=f.state==="HIT"?-f.facing*7:f.state.startsWith("ATTACK")||f.state==="SKILL"||f.state==="ULTIMATE"?f.facing*9:0;
        const bob=f.state==="WALK"?Math.sin(this.time.now/105)*3:0;
        g.fillStyle(0x020617,.52).fillEllipse(f.x,groundY+9,(f.ai?150:170)*stateScale,28*stateScale);
        g.lineStyle(5,f.ai?0xfb923c:0x38bdf8,f.state==="IDLE"?.32:.6).strokeEllipse(f.x,groundY+7,(f.ai?178:198)*stateScale,34*stateScale);
        if(f.attackActive){
          const range=f.state==="SKILL"?180:f.state==="ULTIMATE"?280:138;
          const sx=f.x+f.facing*46;
          g.lineStyle(f.state==="ULTIMATE"?18:10,f.accent,.9).lineBetween(sx,f.y-46,sx+f.facing*range,f.y-96);
          g.lineStyle(f.state==="ULTIMATE"?9:5,0xffffff,.75).lineBetween(sx+f.facing*10,f.y-36,sx+f.facing*(range-20),f.y-84);
          g.fillStyle(f.accent,.16).fillTriangle(sx,f.y-22,sx+f.facing*range,f.y-108,sx+f.facing*(range-28),f.y-8);
        }
        f.sprite.setPosition(f.x+lean,groundY+26+bob).setDisplaySize(baseSize*stateScale,baseSize*stateScale).setAlpha(f.state==="HIT"?.82:1).setVisible(true);
        f.sprite.setFlipX(f.ai?f.facing>0:f.facing<0);
        return;
      }
      const s=f.ai?1.42:1.34;
      const lean=f.state==="HIT"?-f.facing*12:f.state.startsWith("ATTACK")||f.state==="SKILL"||f.state==="ULTIMATE"?f.facing*16:0;
      const bob=f.state==="WALK"?Math.sin(this.time.now/105)*4:0;
      const x=f.x;const y=f.y+bob;
      const coat=f.ai?0x111827:0x070b14;
      const shirt=f.ai?0xf8fafc:0x172554;
      const skin=f.ai?0xf3c7a6:0xe8b57a;
      const accent=f.accent;
      const glow=f.ai?0xfb923c:0x38bdf8;

      g.fillStyle(0x020617,.5).fillEllipse(x,groundY+9,138*s,28*s);
      g.lineStyle(5,glow,f.state==="IDLE"?.24:.55).strokeEllipse(x,groundY+7,134*s,26*s);

      if(f.attackActive){
        const range=f.state==="SKILL"?180:f.state==="ULTIMATE"?280:138;
        const sx=x+f.facing*46;
        g.lineStyle(f.state==="ULTIMATE"?18:10,accent,.9).lineBetween(sx,y-46,sx+f.facing*range,y-96);
        g.lineStyle(f.state==="ULTIMATE"?9:5,0xffffff,.75).lineBetween(sx+f.facing*10,y-36,sx+f.facing*(range-20),y-84);
        g.fillStyle(accent,.16).fillTriangle(sx,y-22,sx+f.facing*range,y-108,sx+f.facing*(range-28),y-8);
      }

      g.lineStyle(10,coat,.98).lineBetween(x-18*s+lean,y+46,x-38*s,groundY-6).lineBetween(x+18*s+lean,y+46,x+38*s,groundY-6);
      g.lineStyle(7,0xe5e7eb,.92).lineBetween(x-38*s,groundY-6,x-56*s,groundY).lineBetween(x+38*s,groundY-6,x+58*s,groundY);
      g.fillStyle(coat,1).fillRoundedRect(x-40*s+lean,y-58,80*s,104*s,14);
      g.fillStyle(shirt,1).fillTriangle(x-20*s+lean,y-52,x+20*s+lean,y-52,x+f.facing*4+lean,y+26);
      g.lineStyle(8,coat,1).lineBetween(x-34*s+lean,y-26,x-72*s+f.facing*10,y+12).lineBetween(x+34*s+lean,y-24,x+82*s+f.facing*24,y-8);

      if(!f.ai){
        const kx=x+112*f.facing-(f.facing<0?88:0);
        g.lineStyle(12,accent,.95).lineBetween(x+70*f.facing,y-8,x+146*f.facing,y-24);
        g.fillStyle(0x111827,1).fillRoundedRect(kx,y-48,88,36,4);
        g.lineStyle(2,0x60a5fa,.9).strokeRoundedRect(kx,y-48,88,36,4);
        for(let i=0;i<5;i++)g.fillStyle(0x38bdf8,.75).fillRect(kx+10+i*14,y-36,8,5);
      }else{
        const px=x+62*f.facing-(f.facing<0?76:0);
        g.fillStyle(0x1f2937,1).fillRoundedRect(px,y-44,76,56,4);
        g.lineStyle(2,0xfbbf24,.75).strokeRoundedRect(px,y-44,76,56,4);
        this.addDynamicText("ppt",x+62*f.facing,y-15,"PPT",18,"#fde68a");
      }

      g.fillStyle(skin,1).fillCircle(x+lean,y-104,24*s);
      g.fillStyle(f.ai?0x111827:0x0f172a,1).fillEllipse(x-2*s+lean,y-116,58*s,28*s);
      if(f.ai){g.lineStyle(3,0xfbbf24,.95).strokeCircle(x-11+lean,y-100,8).strokeCircle(x+13+lean,y-100,8).lineBetween(x-3+lean,y-100,x+4+lean,y-100);}
      else{g.lineStyle(3,0x020617,1).lineBetween(x-17+lean,y-104,x+5+lean,y-101).lineBetween(x+3+lean,y-104,x+20+lean,y-100);}
      g.lineStyle(4,accent,.95).strokeRoundedRect(x-46*s+lean,y-62,92*s,112*s,14);
      g.lineStyle(2,0xffffff,.22).lineBetween(x-18+lean,y-58,x-32+lean,y+35);
      if(f.state==="HIT"){
        g.lineStyle(7,0xffffff,.85).lineBetween(x-58,y-116,x-24,y-84).lineBetween(x+56,y-114,x+24,y-80);
        g.fillStyle(0xffffff,.16).fillCircle(x,y-50,72);
      }
    }

    drawHud(){
      const g=this.hud;
      this.hudPanel(18,18,520,118,0x0b3b72,0x38bdf8,false);
      this.hudPanel(742,18,520,118,0x651b1b,0xfb923c,true);
      this.portrait(40,30,78,78,false);
      this.portrait(1162,30,78,78,true);
      this.addDynamicText("pName",136,38,"阿码",29,"#ffffff",0);
      this.addDynamicText("bName",1144,38,"王总",29,"#ffffff",1);
      this.angledBar(136,72,380,27,this.player.hp/this.player.maxHp,0x2563eb,0x67e8f9,"精神值",`${this.player.hp} / ${this.player.maxHp}`,false);
      this.angledBar(764,72,380,27,this.boss.hp/this.boss.maxHp,0xef4444,0xfb923c,"压迫值",`${this.boss.hp} / ${this.boss.maxHp}`,true);
      this.angledBar(136,112,300,16,this.player.rage/100,0xfacc15,0xfde68a,"下班怒气",`${Math.round(this.player.rage)}`,false);
      this.angledBar(844,112,300,16,this.boss.rage/100,0xfacc15,0xfde68a,"下班怒气",`${Math.round(this.boss.rage)}`,true);
      this.drawPips(448,116,this.player.rage/100,false);
      this.drawPips(760,116,this.boss.rage/100,true);

      g.fillStyle(0x020617,.94).fillPoints([{x:W/2-134,y:18},{x:W/2+134,y:18},{x:W/2+108,y:132},{x:W/2-108,y:132}],true);
      g.lineStyle(3,0x60a5fa,.58).strokePoints([{x:W/2-134,y:18},{x:W/2+134,y:18},{x:W/2+108,y:132},{x:W/2-108,y:132}],true);
      g.lineStyle(1,0xffffff,.18).lineBetween(W/2-96,62,W/2+96,62);
      this.addDynamicText("centerHud",W/2,44,`ROUND ${this.round}`,30,"#bfdbfe");
      this.addDynamicText("timerHud",W/2,86,`${this.timeLeft}`,60,"#ffffff");
      this.addDynamicText("scoreHud",W/2,123,`${this.player.wins} : ${this.boss.wins}   距离下班 ${Math.max(0,this.timeLeft)} 分钟`,18,"#fde68a");
    }

    hudPanel(x:number,y:number,w:number,h:number,fill:number,line:number,flip:boolean){
      const g=this.hud;const cut=flip?-34:34;
      const pts=flip?[{x:x+26,y},{x:x+w,y},{x:x+w-26,y:y+h},{x,y:y+h}]:[{x,y},{x:x+w-26,y},{x:x+w,y:y+h},{x:x+26,y:y+h}];
      g.fillStyle(0x020617,.86).fillPoints(pts,true);
      g.fillStyle(fill,.45).fillPoints(pts,true);
      g.lineStyle(3,line,.78).strokePoints(pts,true);
      g.lineStyle(1,0xffffff,.18).lineBetween(x+32,y+34,x+w-32,y+34);
      g.fillStyle(line,.14).fillTriangle(flip?x+w-110:x+110,y+8,flip?x+w-22:x+22,y+8,flip?x+w+cut:x-cut,y+h-10);
    }

    portrait(x:number,y:number,w:number,h:number,boss:boolean){
      const g=this.hud;
      const line=boss?0xfb923c:0x38bdf8;
      const image=boss?this.bossPortrait:this.playerPortrait;
      g.fillStyle(boss?0x7f1d1d:0x075985,.95).fillRoundedRect(x,y,w,h,10);
      g.fillStyle(0x020617,.36).fillRoundedRect(x+5,y+5,w-10,h-10,8);
      g.lineStyle(3,line,.92).strokeRoundedRect(x,y,w,h,10);
      g.lineStyle(1,0xffffff,.28).strokeRoundedRect(x+7,y+7,w-14,h-14,8);
      if(image){
        image.setPosition(x+w/2,y+h/2+1).setDisplaySize(w-10,h-10).setVisible(true);
        image.setFlipX(false);
      }
    }

    angledBar(x:number,y:number,w:number,h:number,ratio:number,color:number,light:number,label:string,value:string,flip:boolean){
      const g=this.hud;const safeRatio=Math.max(0,Math.min(1,ratio));const cut=14;
      const bg=flip?[{x:x+cut,y},{x:x+w,y},{x:x+w-cut,y:y+h},{x,y:y+h}]:[{x,y},{x:x+w-cut,y},{x:x+w,y:y+h},{x:x+cut,y:y+h}];
      const fillW=Math.max(5,w*safeRatio);
      const fx=flip?x+w-fillW:x;
      const fg=flip?[{x:fx+cut,y},{x:x+w,y},{x:x+w-cut,y:y+h},{x:fx,y:y+h}]:[{x,y},{x:x+fillW-cut,y},{x:x+fillW,y:y+h},{x:x+cut,y:y+h}];
      g.fillStyle(0x111827,1).fillPoints(bg,true);
      g.fillGradientStyle(color,light,color,light,1,.92,.74,.9).fillPoints(fg,true);
      g.lineStyle(2,0xe2e8f0,.8).strokePoints(bg,true);
      this.addDynamicText(`bar${x}-${y}Label`,flip?x+w-14:x+14,y+h/2,label,h>20?18:14,"#ffffff",flip?1:0);
      this.addDynamicText(`bar${x}-${y}Value`,flip?x+14:x+w-12,y+h/2,value,h>20?17:13,"#ffffff",flip?0:1);
    }

    drawPips(x:number,y:number,ratio:number,flip:boolean){
      const g=this.hud;const active=Math.floor(Math.max(0,Math.min(1,ratio))*5);
      for(let i=0;i<5;i++){
        const px=flip?x-i*28:x+i*28;
        g.fillStyle(i<active?0xfacc15:0x111827,1).fillRoundedRect(px,y,23,12,3);
        g.lineStyle(1,0xfde68a,.75).strokeRoundedRect(px,y,23,12,3);
      }
    }

    bar(x:number,y:number,w:number,h:number,ratio:number,color:number,label:string,value:string){
      this.angledBar(x,y,w,h,ratio,color,color,label,value,false);
    }

    addDynamicText(key:string,x:number,y:number,text:string,size:number,color:string,origin=.5){
      const slot=`txt_${key}`;if(!(this as any)[slot]){(this as any)[slot]=this.add.text(x,y,text,{fontFamily:"Arial,Microsoft YaHei,sans-serif",fontSize:`${size}px`,fontStyle:"bold",color,stroke:"#020617",strokeThickness:4}).setOrigin(origin,.5).setDepth(32);}else{(this as any)[slot].setText(text).setPosition(x,y).setVisible(true);}
    }

    hideDynamicText(...keys:string[]){
      keys.forEach((key)=>{const item=(this as any)[`txt_${key}`];if(item)item.setVisible(false);});
    }

    drawMatchState(){
      const g=this.hud;
      this.hideDynamicText("introTitle","introSub","introHint","pauseTitle","pauseHint","resultTitle","resultScore","resultHint","resultRestart");
      if(!this.fightStarted&&!this.matchOver){
        g.fillStyle(0x020617,.18).fillRect(0,0,W,H);
        g.fillStyle(0x0b3b72,.78).fillTriangle(W/2-300,H/2-20,W/2-62,H/2-92,W/2-62,H/2+52);
        g.fillStyle(0x651b1b,.78).fillTriangle(W/2+300,H/2-20,W/2+62,H/2-92,W/2+62,H/2+52);
        g.lineStyle(4,0xfde68a,.85).lineBetween(W/2-46,H/2-92,W/2+46,H/2+52);
        g.fillStyle(0x020617,.88).fillRoundedRect(W/2-178,H/2-76,356,152,14);
        g.lineStyle(3,0x60a5fa,.72).strokeRoundedRect(W/2-178,H/2-76,356,152,14);
        this.addDynamicText("introTitle",W/2,H/2-28,"READY",48,"#ffffff");
        this.addDynamicText("introSub",W/2,H/2+20,"拒绝无效加班",24,"#fde68a");
        this.addDynamicText("introHint",W/2,H/2+58,"点击 / 空格 / 回车 / J 开始",17,"#bfdbfe");
      }else if(this.isPaused){
        g.fillStyle(0x020617,.72).fillRect(0,0,W,H);
        g.fillStyle(0x0f172a,.95).fillRoundedRect(W/2-210,H/2-92,420,184,16);
        g.lineStyle(2,0xfde68a,.8).strokeRoundedRect(W/2-210,H/2-92,420,184,16);
        this.addDynamicText("pauseTitle",W/2,H/2-30,"暂 停",46,"#ffffff");
        this.addDynamicText("pauseHint",W/2,H/2+36,"按 P 或点右上角继续",20,"#cbd5e1");
      }else if(this.matchOver){
        g.fillStyle(0x020617,.66).fillRect(0,0,W,H);
        g.fillStyle(this.player.wins>this.boss.wins?0x0b3b72:0x651b1b,.96).fillRoundedRect(W/2-250,H/2-118,500,236,18);
        g.lineStyle(3,this.player.wins>this.boss.wins?0x67e8f9:0xfb923c,.95).strokeRoundedRect(W/2-250,H/2-118,500,236,18);
        this.addDynamicText("resultTitle",W/2,H/2-45,this.player.wins>this.boss.wins?"准 时 下 班":"今晚继续冲刺",46,"#ffffff");
        this.addDynamicText("resultScore",W/2,H/2+12,`${this.player.wins} : ${this.boss.wins}`,32,"#fde68a");
        g.fillStyle(0x2563eb,.94).fillRoundedRect(W/2-90,H/2+46,180,44,10);
        g.lineStyle(2,0x93c5fd,.9).strokeRoundedRect(W/2-90,H/2+46,180,44,10);
        this.addDynamicText("resultRestart",W/2,H/2+68,"再来一局",21,"#ffffff");
        this.addDynamicText("resultHint",W/2,H/2+108,"按 R 或轻触任意位置",18,"#dbeafe");
      }
    }
    drawControls(){
      const g=this.graphics;
      g.lineStyle(3,0x7dd3fc,.45).fillStyle(0x0f172a,.42).strokeCircle(150,602,72).fillCircle(150,602,62);
      g.fillStyle(0x0f172a,.5).fillCircle(150,602,38);
      [[150,544,"▲"],[94,602,"◀"],[206,602,"▶"]].forEach(([x,y,t])=>this.addDynamicText("ctl"+t,x as number,y as number,t as string,24,"#dbeafe"));
      const buttons:Array<[number,number,number,string,string,number]>=[[1060,600,54,"攻击","J",0x075985],[1165,518,48,"技能","K",0x075985],[1010,518,48,"闪避","L",0x075985],[1170,618,64,"必杀","U",0x7c2d12]];
      buttons.forEach(([x,y,r,t,key,fill])=>{const isUlt=t==="必杀";g.lineStyle(4,isUlt?0xfb923c:0x38bdf8,.8).fillStyle(fill,isUlt?.62:.56).strokeCircle(x,y,r).fillCircle(x,y,r-7);g.fillStyle(0x020617,.72).fillRoundedRect(x-16,y-r+7,32,22,6);g.lineStyle(1,isUlt?0xfed7aa:0x93c5fd,.78).strokeRoundedRect(x-16,y-r+7,32,22,6);const cooldown=t==="技能"?Math.ceil(this.player.skillCooldown/1000):t==="闪避"?Math.ceil(this.player.dodgeCooldown/1000):0;this.addDynamicText("btnKey"+t,x,y-r+18,key,15,isUlt?"#fed7aa":"#bfdbfe");this.addDynamicText("btn"+t,x,y+8,cooldown?`${cooldown}s`:t,isUlt?26:21,cooldown?"#94a3b8":"#ffffff");});
      g.lineStyle(2,0xfde68a,.72).fillStyle(0x0f172a,.68).strokeRoundedRect(1176,24,72,48,8).fillRoundedRect(1176,24,72,48,8);this.addDynamicText("pauseBtn",1212,48,this.matchOver?"再来":this.isPaused?"继续":"暂停",17,"#fde68a");
    }
  };
}

export function OffworkFighterGame(){
  const hostRef=useRef<HTMLDivElement>(null);
  const gameRef=useRef<any>(null);
  const [error,setError]=useState("");
  const [ready,setReady]=useState(false);

  useEffect(()=>{
    let destroyed=false;
    document.body.classList.add("offwork-fighter-active");
    postLoading({progress:18,label:"正在加载机械键盘..."});
    import("phaser").then((Phaser)=>{
      if(destroyed||!hostRef.current)return;
      postLoading({progress:48,label:"正在逃离会议室..."});
      const BattleScene=createBattleScene(Phaser);
      gameRef.current=new Phaser.Game({type:Phaser.AUTO,parent:hostRef.current,width:W,height:H,backgroundColor:"#111827",scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},scene:[BattleScene]});
      window.setTimeout(()=>setReady(true),300);
    }).catch((reason)=>{setError(`游戏引擎加载失败，请刷新后重试。${reason instanceof Error?` ${reason.message}`:""}`);window.parent?.postMessage({source:"clarklab-loading",type:"error",label:"游戏引擎加载失败"},window.location.origin);});
    return()=>{destroyed=true;gameRef.current?.destroy(true);gameRef.current=null;document.body.classList.remove("offwork-fighter-active");};
  },[]);

  return <div className="offwork-fighter-page">
    <div className="offwork-orientation"><strong>请旋转手机</strong><span>横屏体验更佳</span></div>
    <div ref={hostRef} className="offwork-fighter-stage" aria-label="下班格斗社游戏画布">{!ready&&!error&&<div className="offwork-fighter-boot">正在加载下班资格...</div>}</div>
    {error&&<div className="offwork-fighter-error">{error}</div>}
  </div>;
}
