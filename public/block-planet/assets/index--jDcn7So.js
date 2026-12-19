(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function Pc(n){const t=Object.create(null);for(const e of n.split(","))t[e]=1;return e=>e in t}const _e={},ts=[],Jn=()=>{},Ch=()=>!1,aa=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),la=n=>n.startsWith("onUpdate:"),Le=Object.assign,Dc=(n,t)=>{const e=n.indexOf(t);e>-1&&n.splice(e,1)},Wp=Object.prototype.hasOwnProperty,se=(n,t)=>Wp.call(n,t),zt=Array.isArray,Ni=n=>Ks(n)==="[object Map]",xi=n=>Ks(n)==="[object Set]",Su=n=>Ks(n)==="[object Date]",qt=n=>typeof n=="function",Ae=n=>typeof n=="string",mn=n=>typeof n=="symbol",me=n=>n!==null&&typeof n=="object",Ph=n=>(me(n)||qt(n))&&qt(n.then)&&qt(n.catch),Dh=Object.prototype.toString,Ks=n=>Dh.call(n),Xp=n=>Ks(n).slice(8,-1),Lh=n=>Ks(n)==="[object Object]",ca=n=>Ae(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,mr=Pc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),qp=1e4,ua=n=>{let t=Object.create(null),e=0;return(i=>{const s=t[i];return s!==void 0?s:(++e>qp&&(t=Object.create(null),e=1),t[i]=n(i))})},$p=/-\w/g,Ln=ua(n=>n.replace($p,t=>t.slice(1).toUpperCase())),Yp=/\B([A-Z])/g,us=ua(n=>n.replace(Yp,"-$1").toLowerCase()),Ih=ua(n=>n.charAt(0).toUpperCase()+n.slice(1)),Pa=ua(n=>n?`on${Ih(n)}`:""),Xn=(n,t)=>!Object.is(n,t),Do=(n,...t)=>{for(let e=0;e<n.length;e++)n[e](...t)},Uh=(n,t,e,i=!1)=>{Object.defineProperty(n,t,{configurable:!0,enumerable:!1,writable:i,value:e})},Hr=n=>{const t=parseFloat(n);return isNaN(t)?n:t};let Eu;const fa=()=>Eu||(Eu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function is(n){if(zt(n)){const t={};for(let e=0;e<n.length;e++){const i=n[e],s=Ae(i)?Jp(i):is(i);if(s)for(const r in s)t[r]=s[r]}return t}else if(Ae(n)||me(n))return n}const jp=/;(?![^(]*\))/g,Kp=/:([^]+)/,Zp=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Jp(n){const t={};return n.replace(Zp,e=>e.startsWith("/*")?"":e).split(jp).forEach(e=>{if(e){const i=e.split(Kp);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function gi(n){let t="";if(Ae(n))t=n;else if(zt(n))for(let e=0;e<n.length;e++){const i=gi(n[e]);i&&(t+=i+" ")}else if(me(n))for(const e in n)n[e]&&(t+=e+" ");return t.trim()}const Qp="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",tm=Pc(Qp);function Nh(n){return!!n||n===""}function em(n,t,e){if(n.length!==t.length)return!1;let i=!0;for(let s=0;i&&s<n.length;s++)i=Mi(n[s],t[s],e);return i}function bu(n,t,e){if(n.size!==t.size)return!1;const i=Array.from(t),s=new Uint8Array(i.length);for(const r of n){let o=-1;for(let a=0;a<i.length;a++)if(!s[a]&&Mi(r,i[a],e)){o=a;break}if(o<0)return!1;s[o]=1}return!0}function nm(n,t,e){let i=Ni(n),s=Ni(t);if(i||s||(i=xi(n),s=xi(t),i||s))return i&&s?bu(n,t,e):!1;const r=Object.keys(n).length,o=Object.keys(t).length;if(r!==o)return!1;for(const a in n){const l=se(n,a),c=se(t,a);if(l&&!c||!l&&c||!Mi(n[a],t[a],e))return!1}return Au(n)===Au(t)}function Tu(n,t,e,i){e||(e=[new Map,new Map]);const[s,r]=e;if(s.has(n)||r.has(t))return s.get(n)===t&&r.get(t)===n;s.set(n,t),r.set(t,n);const o=i(n,t,e);return s.delete(n),r.delete(t),o}function Mi(n,t,e){if(n===t)return!0;let i=Su(n),s=Su(t);return i||s?i&&s?n.getTime()===t.getTime():!1:(i=mn(n),s=mn(t),i||s?n===t:(i=zt(n),s=zt(t),i||s?i&&s?Tu(n,t,e,em):!1:(i=me(n),s=me(t),i||s?!i||!s?!1:Tu(n,t,e,nm):String(n)===String(t))))}function Lc(n,t){return n.findIndex(e=>Mi(e,t))}function Au(n){return Object.getPrototypeOf(n)===null&&n[Symbol.toPrimitive]==null&&typeof n.toString!="function"&&typeof n.valueOf!="function"?Ks(n):String(n)}const Fh=n=>!!(n&&n.__v_isRef===!0),Ot=n=>Ae(n)?n:n==null?"":zt(n)||me(n)&&(n.toString===Dh||!qt(n.toString))?Fh(n)?Ot(n.value):JSON.stringify(n,Oh,2):String(n),Oh=(n,t)=>Fh(t)?Oh(n,t.value):Ni(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[i,s],r)=>(e[Da(i,r)+" =>"]=s,e),{})}:xi(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>Da(e))}:mn(t)?Da(t):me(t)&&!zt(t)&&!Lh(t)?String(t):t,Da=(n,t="")=>{var e;return mn(n)?`Symbol(${(e=n.description)!=null?e:t})`:n};let Re;class Ic{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Re&&(Re.active?(this.parent=Re,this.index=(Re.scopes||(Re.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,e;if(this.scopes){const i=this.scopes.slice();for(t=0,e=i.length;t<e;t++)i[t].pause()}for(t=0,e=this.effects.length;t<e;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,e;if(this.scopes){const s=this.scopes.slice();for(t=0,e=s.length;t<e;t++)s[t].resume()}const i=this.effects.slice();for(t=0,e=i.length;t<e;t++)i[t].resume()}}run(t){if(this._active){const e=Re;try{return Re=this,t()}finally{Re=e}}}on(){++this._on===1&&(this.prevScope=Re,Re=this)}off(){if(this._on>0&&--this._on===0){if(Re===this)Re=this.prevScope;else{let t=Re;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let e,i;for(e=0,i=this.effects.length;e<i;e++)this.effects[e].stop();for(this.effects.length=0,e=0,i=this.cleanups.length;e<i;e++)this.cleanups[e]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(e=0,i=s.length;e<i;e++)s[e].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function Bh(n){return new Ic(n)}function Uc(){return Re}function zh(n,t=!1){Re&&(Re.active?Re.cleanups.push(n):n())}let Me;const La=new WeakSet;class kh{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Re&&(Re.active?Re.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,La.has(this)&&(La.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Vh(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,wu(this),Gh(this);const t=Me,e=In;Me=this,In=!0;try{return this.fn()}finally{Wh(this),Me=t,In=e,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Oc(t);this.deps=this.depsTail=void 0,wu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?La.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Al(this)&&this.run()}get dirty(){return Al(this)}}let Hh=0,gr,_r;function Vh(n,t=!1){if(n.flags|=8,t){n.next=_r,_r=n;return}n.next=gr,gr=n}function Nc(){Hh++}function Fc(){if(--Hh>0)return;if(_r){let t=_r;for(_r=void 0;t;){const e=t.next;t.next=void 0,t.flags&=-9,t=e}}let n;for(;gr;){let t=gr;for(gr=void 0;t;){const e=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){n||(n=i)}t=e}}if(n)throw n}function Gh(n){for(let t=n.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Wh(n){let t,e=n.depsTail,i=e;for(;i;){const s=i.prevDep;i.version===-1?(i===e&&(e=s),Oc(i),im(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=t,n.depsTail=e}function Al(n){for(let t=n.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Xh(t.dep.computed)||t.dep.version!==t.version))return!0;return!!n._dirty}function Xh(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===wr)||(n.globalVersion=wr,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Al(n))))return;n.flags|=2;const t=n.dep,e=Me,i=In;Me=n,In=!0;try{Gh(n);const s=n.fn(n._value);(t.version===0||Xn(s,n._value))&&(n.flags|=128,n._value=s,t.version++)}catch(s){throw t.version++,s}finally{Me=e,In=i,Wh(n),n.flags&=-3}}function Oc(n,t=!1){const{dep:e,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),e.subs===n&&(e.subs=i,!i&&e.computed)){e.computed.flags&=-5;for(let r=e.computed.deps;r;r=r.nextDep)Oc(r,!0)}!t&&!--e.sc&&e.map&&e.map.delete(e.key)}function im(n){const{prevDep:t,nextDep:e}=n;t&&(t.nextDep=e,n.prevDep=void 0),e&&(e.prevDep=t,n.nextDep=void 0)}let In=!0;const qh=[];function Qn(){qh.push(In),In=!1}function ti(){const n=qh.pop();In=n===void 0?!0:n}function wu(n){const{cleanup:t}=n;if(n.cleanup=void 0,t){const e=Me;Me=void 0;try{t()}finally{Me=e}}}let wr=0;class sm{constructor(t,e){this.sub=t,this.dep=e,this.version=e.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Bc{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Me||!In||Me===this.computed)return;let e=this.activeLink;if(e===void 0||e.sub!==Me)e=this.activeLink=new sm(Me,this),Me.deps?(e.prevDep=Me.depsTail,Me.depsTail.nextDep=e,Me.depsTail=e):Me.deps=Me.depsTail=e,$h(e);else if(e.version===-1&&(e.version=this.version,e.nextDep)){const i=e.nextDep;i.prevDep=e.prevDep,e.prevDep&&(e.prevDep.nextDep=i),e.prevDep=Me.depsTail,e.nextDep=void 0,Me.depsTail.nextDep=e,Me.depsTail=e,Me.deps===e&&(Me.deps=i)}return e}trigger(t){this.version++,wr++,this.notify(t)}notify(t){Nc();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{Fc()}}}function $h(n){if(n.dep.sc++,n.sub.flags&4){const t=n.dep.computed;if(t&&!n.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)$h(i)}const e=n.dep.subs;e!==n&&(n.prevSub=e,e&&(e.nextSub=n)),n.dep.subs=n}}const $o=new WeakMap,ss=Symbol(""),wl=Symbol(""),ks=Symbol("");function He(n,t,e){if(In&&Me){let i=$o.get(n);i||$o.set(n,i=new Map);let s=i.get(e);s||(i.set(e,s=new Bc),s.map=i,s.key=e),s.track()}}function pi(n,t,e,i,s,r){const o=$o.get(n);if(!o){wr++;return}const a=l=>{l&&l.trigger()};if(Nc(),t==="clear")o.forEach(a);else{const l=zt(n),c=l&&ca(e);if(l&&e==="length"){const u=Number(i);o.forEach((f,h)=>{(h==="length"||h===ks||!mn(h)&&h>=u)&&a(f)})}else switch((e!==void 0||o.has(void 0))&&a(o.get(e)),c&&a(o.get(ks)),t){case"add":l?c&&a(o.get("length")):(a(o.get(ss)),Ni(n)&&a(o.get(wl)));break;case"delete":l||(a(o.get(ss)),Ni(n)&&a(o.get(wl)));break;case"set":Ni(n)&&a(o.get(ss));break}}Fc()}function rm(n,t){const e=$o.get(n);return e&&e.get(t)}function ms(n){const t=ie(n);return t===n||(He(t,"iterate",ks),sn(n))?t:Fn(n)?Un(n)?t.map(e=>Bi(gn(e))):t.map(Bi):t.map(gn)}function ha(n){return He(n=ie(n),"iterate",ks),n}const om=n=>Bi(gn(n));function hi(n){return Fn(n)?Un(n)?om:Bi:gn}const am={__proto__:null,[Symbol.iterator](){return Ia(this,Symbol.iterator,hi(this))},concat(...n){return ms(this).concat(...n.map(t=>zt(t)?ms(t):t))},entries(){const n=hi(this);return Ia(this,"entries",t=>(t[1]=n(t[1]),t))},every(n,t){return si(this,"every",n,t,void 0,arguments)},filter(n,t){return si(this,"filter",n,t,e=>e.map(hi(this)),arguments)},find(n,t){return si(this,"find",n,t,e=>hi(this)(e),arguments)},findIndex(n,t){return si(this,"findIndex",n,t,void 0,arguments)},findLast(n,t){return si(this,"findLast",n,t,e=>hi(this)(e),arguments)},findLastIndex(n,t){return si(this,"findLastIndex",n,t,void 0,arguments)},forEach(n,t){return si(this,"forEach",n,t,void 0,arguments)},includes(...n){return Ua(this,"includes",n)},indexOf(...n){return Ua(this,"indexOf",n)},join(n){return ms(this).join(n)},lastIndexOf(...n){return Ua(this,"lastIndexOf",n)},map(n,t){return si(this,"map",n,t,void 0,arguments)},pop(){return er(this,"pop")},push(...n){return er(this,"push",n)},reduce(n,...t){return Cu(this,"reduce",n,t)},reduceRight(n,...t){return Cu(this,"reduceRight",n,t)},shift(){return er(this,"shift")},some(n,t){return si(this,"some",n,t,void 0,arguments)},splice(...n){return er(this,"splice",n)},toReversed(){return ms(this).toReversed()},toSorted(n){return ms(this).toSorted(n)},toSpliced(...n){return ms(this).toSpliced(...n)},unshift(...n){return er(this,"unshift",n)},values(){return Ia(this,"values",hi(this))}};function Ia(n,t,e){const i=ha(n),s=i[t],r=s.call(i);if(i!==n&&!sn(n)){if(r[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(r));return o.next=()=>Ru(r.next(),e),s!==Yh[t]&&Object.defineProperties(o,{return:{get(){const a=r.return;return typeof a=="function"?a.bind(r):a}},throw:{get(){const a=r.throw;return typeof a=="function"?a.bind(r):a}}}),o}r._next=r.next,r.next=()=>Ru(r._next(),e)}return r}function Ru(n,t){return n.done||(n.value=t(n.value)),n}const Yh=Array.prototype;function si(n,t,e,i,s,r){const o=ha(n),a=o!==n&&!sn(n),l=o[t];if(l!==Yh[t]){const f=l.apply(n,r);return a?gn(f):f}let c=e;if(o!==n)if(a){const f=hi(n);c=function(h,p){return e.call(this,f(h),p,n)}}else e.length>2&&(c=function(f,h){return e.call(this,f,h,n)});const u=l.call(o,c,i);return a&&s?s(u):u}function Cu(n,t,e,i){const s=ha(n),r=s!==n&&!sn(n);let o=e,a=!1;if(s!==n)if(r){const c=hi(n);a=i.length===0,o=function(u,f,h){return a&&(a=!1,u=c(u)),e.call(this,u,c(f),h,n)}}else e.length>3&&(o=function(c,u,f){return e.call(this,c,u,f,n)});const l=s[t](o,...i);return a?hi(n)(l):l}function Ua(n,t,e){const i=ie(n);He(i,"iterate",ks);const s=i[t](...e);return(s===-1||s===!1)&&pa(e[0])?(e[0]=ie(e[0]),i[t](...e)):s}function er(n,t,e=[]){Qn(),Nc();const i=ie(n)[t].apply(n,e);return Fc(),ti(),i}const lm=Pc("__proto__,__v_isRef,__isVue"),jh=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(mn));function cm(n){mn(n)||(n=String(n));const t=ie(this);return He(t,"has",n),t.hasOwnProperty(n)}class Kh{constructor(t=!1,e=!1){this._isReadonly=t,this._isShallow=e}get(t,e,i){if(e==="__v_skip")return t.__v_skip;const s=this._isReadonly,r=this._isShallow;if(e==="__v_isReactive")return!s;if(e==="__v_isReadonly")return s;if(e==="__v_isShallow")return r;if(e==="__v_raw")return i===(s?r?xm:td:r?Qh:Jh).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;const o=zt(t);if(!s){let l;if(o&&(l=am[e]))return l;if(e==="hasOwnProperty")return cm}const a=Reflect.get(t,e,be(t)?t:i);if((mn(e)?jh.has(e):lm(e))||(s||He(t,"get",e),r))return a;if(be(a)){const l=o&&ca(e)?a:a.value;return s&&me(l)?Cl(l):l}return me(a)?s?Cl(a):da(a):a}}class Zh extends Kh{constructor(t=!1){super(!1,t)}set(t,e,i,s){let r=t[e];const o=zt(t)&&ca(e);if(!this._isShallow){const c=Fn(r);if(!sn(i)&&!Fn(i)&&(r=ie(r),i=ie(i)),!o&&be(r)&&!be(i))return c||(r.value=i),!0}const a=o?Number(e)<t.length:se(t,e),l=Reflect.set(t,e,i,be(t)?t:s);return t===ie(s)&&l&&(a?Xn(i,r)&&pi(t,"set",e,i):pi(t,"add",e,i)),l}deleteProperty(t,e){const i=se(t,e);t[e];const s=Reflect.deleteProperty(t,e);return s&&i&&pi(t,"delete",e,void 0),s}has(t,e){const i=Reflect.has(t,e);return(!mn(e)||!jh.has(e))&&He(t,"has",e),i}ownKeys(t){return He(t,"iterate",zt(t)?"length":ss),Reflect.ownKeys(t)}}class um extends Kh{constructor(t=!1){super(!0,t)}set(t,e){return!0}deleteProperty(t,e){return!0}}const fm=new Zh,hm=new um,dm=new Zh(!0);const Rl=n=>n,jr=n=>Reflect.getPrototypeOf(n);function pm(n,t,e){return function(...i){const s=this.__v_raw,r=ie(s),o=Ni(r),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=s[n](...i),u=e?Rl:t?Bi:gn;return!t&&He(r,"iterate",l?wl:ss),Le(Object.create(c),{next(){const{value:f,done:h}=c.next();return h?{value:f,done:h}:{value:a?[u(f[0]),u(f[1])]:u(f),done:h}}})}}function Kr(n){return function(...t){return n==="delete"?!1:n==="clear"?void 0:this}}function mm(n,t){const e={get(s){const r=this.__v_raw,o=ie(r),a=ie(s);n||(Xn(s,a)&&He(o,"get",s),He(o,"get",a));const{has:l}=jr(o),c=t?Rl:n?Bi:gn;if(l.call(o,s))return c(r.get(s));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!n&&He(ie(s),"iterate",ss),s.size},has(s){const r=this.__v_raw,o=ie(r),a=ie(s);return n||(Xn(s,a)&&He(o,"has",s),He(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=ie(a),c=t?Rl:n?Bi:gn;return!n&&He(l,"iterate",ss),a.forEach((u,f)=>s.call(r,c(u),c(f),o))}};return Le(e,n?{add:Kr("add"),set:Kr("set"),delete:Kr("delete"),clear:Kr("clear")}:{add(s){const r=ie(this),o=jr(r),a=ie(s),l=!t&&!sn(s)&&!Fn(s)?a:s;return o.has.call(r,l)||Xn(s,l)&&o.has.call(r,s)||Xn(a,l)&&o.has.call(r,a)||(r.add(l),pi(r,"add",l,l)),this},set(s,r){!t&&!sn(r)&&!Fn(r)&&(r=ie(r));const o=ie(this),{has:a,get:l}=jr(o);let c=a.call(o,s);c||(s=ie(s),c=a.call(o,s));const u=l.call(o,s);return o.set(s,r),c?Xn(r,u)&&pi(o,"set",s,r):pi(o,"add",s,r),this},delete(s){const r=ie(this),{has:o,get:a}=jr(r);let l=o.call(r,s);l||(s=ie(s),l=o.call(r,s)),a&&a.call(r,s);const c=r.delete(s);return l&&pi(r,"delete",s,void 0),c},clear(){const s=ie(this),r=s.size!==0,o=s.clear();return r&&pi(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{e[s]=pm(s,n,t)}),e}function zc(n,t){const e=mm(n,t);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_isShallow"?t:s==="__v_raw"?i:Reflect.get(se(e,s)&&s in i?e:i,s,r)}const gm={get:zc(!1,!1)},_m={get:zc(!1,!0)},vm={get:zc(!0,!1)};const Jh=new WeakMap,Qh=new WeakMap,td=new WeakMap,xm=new WeakMap;function Mm(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function da(n){return Fn(n)?n:kc(n,!1,fm,gm,Jh)}function ym(n){return kc(n,!1,dm,_m,Qh)}function Cl(n){return kc(n,!0,hm,vm,td)}function kc(n,t,e,i,s){if(!me(n)||n.__v_raw&&!(t&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const r=s.get(n);if(r)return r;const o=Mm(Xp(n));if(o===0)return n;const a=new Proxy(n,o===2?i:e);return s.set(n,a),a}function Un(n){return Fn(n)?Un(n.__v_raw):!!(n&&n.__v_isReactive)}function Fn(n){return!!(n&&n.__v_isReadonly)}function sn(n){return!!(n&&n.__v_isShallow)}function pa(n){return n?!!n.__v_raw:!1}function ie(n){const t=n&&n.__v_raw;return t?ie(t):n}function Hc(n){return!se(n,"__v_skip")&&Object.isExtensible(n)&&Uh(n,"__v_skip",!0),n}const gn=n=>me(n)?da(n):n,Bi=n=>me(n)?Cl(n):n;function be(n){return n?n.__v_isRef===!0:!1}function ze(n){return ed(n,!1)}function Sm(n){return ed(n,!0)}function ed(n,t){return be(n)?n:new Em(n,t)}class Em{constructor(t,e){this.dep=new Bc,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=e?t:ie(t),this._value=e?t:gn(t),this.__v_isShallow=e}get value(){return this.dep.track(),this._value}set value(t){const e=this._rawValue,i=this.__v_isShallow||sn(t)||Fn(t);t=i?t:ie(t),Xn(t,e)&&(this._rawValue=t,this._value=i?t:gn(t),this.dep.trigger())}}function At(n){return be(n)?n.value:n}const bm={get:(n,t,e)=>t==="__v_raw"?n:At(Reflect.get(n,t,e)),set:(n,t,e,i)=>{const s=n[t];return be(s)&&!be(e)?(s.value=e,!0):Reflect.set(n,t,e,i)}};function nd(n){return Un(n)?n:new Proxy(n,bm)}function Tm(n){const t=zt(n)?new Array(n.length):{};for(const e in n)t[e]=wm(n,e);return t}class Am{constructor(t,e,i){this._object=t,this._defaultValue=i,this.__v_isRef=!0,this._value=void 0,this._key=mn(e)?e:String(e),this._raw=ie(t);let s=!0,r=t;if(!zt(t)||mn(this._key)||!ca(this._key))do s=!pa(r)||sn(r);while(s&&(r=r.__v_raw));this._shallow=s}get value(){let t=this._object[this._key];return this._shallow&&(t=At(t)),this._value=t===void 0?this._defaultValue:t}set value(t){if(this._shallow&&be(this._raw[this._key])){const e=this._object[this._key];if(be(e)){e.value=t;return}}this._object[this._key]=t}get dep(){return rm(this._raw,this._key)}}function wm(n,t,e){return new Am(n,t,e)}class Rm{constructor(t,e,i){this.fn=t,this.setter=e,this._value=void 0,this.dep=new Bc(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=wr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!e,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Me!==this)return Vh(this,!0),!0}get value(){const t=this.dep.track();return Xh(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Cm(n,t,e=!1){let i,s;return qt(n)?i=n:(i=n.get,s=n.set),new Rm(i,s,e)}const Zr={},Yo=new WeakMap;let ji;function Pm(n,t=!1,e=ji){if(e){let i=Yo.get(e);i||Yo.set(e,i=[]),i.push(n)}}function Dm(n,t,e=_e){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l,onStop:c}=e,u=w=>s?w:sn(w)||s===!1||s===0?Hn(w,1):Hn(w);let f,h,p,g,_=!1,m=!1;if(be(n)?(h=()=>n.value,_=sn(n)):Un(n)?(h=()=>u(n),_=!0):zt(n)?(m=!0,_=n.some(w=>Un(w)||sn(w)),h=()=>n.map(w=>{if(be(w))return w.value;if(Un(w))return u(w);if(qt(w))return l?l(w,2):w()})):qt(n)?t?h=l?()=>l(n,2):n:h=()=>{if(p){Qn();try{p()}finally{ti()}}const w=ji;ji=f;try{return l?l(n,3,[g]):n(g)}finally{ji=w}}:h=Jn,t&&s){const w=h,R=s===!0?1/0:s;h=()=>Hn(w(),m?R+1:R)}const d=Uc(),T=()=>{f.stop(),d&&d.active&&Dc(d.effects,f)};let M=!1;if(r&&t){const w=t;t=(...R)=>{M=!0;try{return w(...R)}finally{T()}}}let E=m?new Array(n.length).fill(Zr):Zr;const C=w=>{if(!(M||!(f.flags&1)||!f.dirty&&!w))if(t){const R=f.run();if(w||s||_||(m?R.some((L,x)=>Xn(L,E[x])):Xn(R,E))){const L=ji;Qn();try{p&&p(),ji=f;const x=[R,E===Zr?void 0:m&&E[0]===Zr?[]:E,g];E=R,l?l(t,3,x):t(...x)}finally{ji=L,ti()}}}else f.run()};return a&&a(C),f=new kh(h),f.scheduler=o?()=>o(C,!1):C,g=w=>Pm(w,!1,f),p=f.onStop=()=>{const w=Yo.get(f);if(w){if(l)l(w,4);else for(const R of w)R();Yo.delete(f)}},c&&(f.onStop=()=>{p(),c()}),t?i?C(!0):E=f.run():o?o(C.bind(null,!0),!0):f.run(),T.pause=f.pause.bind(f),T.resume=f.resume.bind(f),T.stop=T,T}function Hn(n,t=1/0,e){if(t<=0||!me(n)||n.__v_skip||(e=e||new Map,(e.get(n)||0)>=t))return n;if(e.set(n,t),t--,be(n))Hn(n.value,t,e);else if(zt(n))if(Un(n)&&!Fn(n)&&!sn(n)){const i=ie(n);He(i,"iterate",ks);for(let s=0;s<i.length;s++){const r=i[s];Hn(be(r)?r:gn(r),t,e)}}else for(let i=0;i<n.length;i++)Hn(n[i],t,e);else if(xi(n)||Ni(n))n.forEach(i=>{Hn(i,t,e)});else if(Lh(n)){for(const s in n)Hn(n[s],t,e);const i=ie(n);for(const s of Object.getOwnPropertySymbols(i))Object.prototype.propertyIsEnumerable.call(i,s)&&Hn(n[s],t,e)}return n}function Vr(n,t,e,i){try{return i?n(...i):n()}catch(s){ma(s,t,e)}}function On(n,t,e,i){if(qt(n)){const s=Vr(n,t,e,i);return s&&Ph(s)&&s.catch(r=>{ma(r,t,e,void 0,!0)}),s}if(zt(n)){const s=[];for(let r=0;r<n.length;r++)s.push(On(n[r],t,e,i));return s}}function ma(n,t,e,i=!0,s=!1){const r=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||_e;if(t){let l=t.parent;const c=t.proxy,u=`https://vuejs.org/error-reference/#runtime-${e}`;for(;l;){const f=l.ec;if(f&&!l.isUnmounted&&(!s||l.scope.active)){for(let h=0;h<f.length;h++)if(f[h](n,c,u)===!1)return}l=l.parent}if(o){Qn(),Vr(o,null,10,[n,c,u]),ti();return}}Lm(n,e,r,i,a)}function Lm(n,t,e,i=!0,s=!1){if(s)throw n;console.error(n)}const Ze=[];let Cn=-1;const Vn=[];let Li=null,Is=0;const id=Promise.resolve();let jo=null;function Vc(n){const t=jo||id;return n?t.then(this?n.bind(this):n):t}function Im(n){let t=Cn+1,e=Ze.length;for(;t<e;){const i=t+e>>>1,s=Ze[i],r=Rr(s);r<n||r===n&&s.flags&2?t=i+1:e=i}return t}function Gc(n){if(!(n.flags&1)){const t=Rr(n),e=Ze[Ze.length-1];!e||!(n.flags&2)&&t>=Rr(e)?Ze.push(n):Ze.splice(Im(t),0,n),n.flags|=1,sd()}}function sd(){jo||(jo=id.then(ad))}function Um(n){if(!zt(n))Li&&n.id===-1?Li.splice(Is+1,0,n):n.flags&1||(Vn.push(n),n.flags|=1);else for(let t=0;t<n.length;t++)Vn.push(n[t]);sd()}function rd(n,t,e,i=Cn+1){for(;i<Ze.length;i++){const s=Ze[i];if(s&&s.flags&2){if(n&&s.id!==n.uid||t!==void 0&&!(s.id>=t))continue;Ze.splice(i,1),i=n?i-1:Cn,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function od(n,t,e=0){if(Vn.length){let i=Vn,s=0;if(t){i=[];for(let o=0;o<Vn.length;o++){const a=Vn[o];(a.i!==void 0?!a.i||a.i.uid<e:t.has(a))?Vn[s++]=a:i.push(a)}}const r=[...new Set(i)].sort((o,a)=>Rr(o)-Rr(a));if(Vn.length=s,Li){for(let o=0;o<r.length;o++)Li.push(r[o]);return}for(Li=r,Is=0;Is<Li.length;Is++){const o=Li[Is];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}Li=null,Is=0}}let Na=!1;function Nm(n,t){if(Na){n();return}const e=t===void 0?void 0:new Set(Vn);n(),Na=!0;try{rd(void 0,t),od(void 0,e,t)}finally{Na=!1}}const Rr=n=>n.id==null?n.flags&2?-1:1/0:n.id;function ad(n){try{for(Cn=0;Cn<Ze.length;Cn++){const t=Ze[Cn];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Vr(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Cn<Ze.length;Cn++){const t=Ze[Cn];t&&(t.flags&=-2)}Cn=-1,Ze.length=0,od(),jo=null,(Ze.length||Vn.length)&&ad()}}let We=null,ld=null;function Ko(n){const t=We;return We=n,ld=n&&n.type.__scopeId||null,t}function cd(n,t=We,e){if(!t||n._n)return n;const i=(...s)=>{i._d&&ku(-1);const r=Ko(t),o=_i.length;let a;try{a=n(...s)}finally{for(let l=_i.length;l>o;l--)Yc();Ko(r),i._d&&ku(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function nn(n,t){if(We===null)return n;const e=ya(We),i=n.dirs||(n.dirs=[]);for(let s=0;s<t.length;s++){let[r,o,a,l=_e]=t[s];r&&(qt(r)&&(r={mounted:r,updated:r}),r.deep&&Hn(o),i.push({dir:r,instance:e,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function Hi(n,t,e,i){let s=n;if(i==="beforeMount")n._mount=n;else if(i==="beforeUpdate"){const a=t&&t._mount;a&&(a._latest=n,n._mount=a)}else if(i==="mounted"){const a=n._latest;n._mount=n._latest=void 0,a&&(s=a,a._mount=void 0)}const r=s.dirs,o=t&&t.dirs;for(let a=0;a<r.length;a++){let l=r[a];o?l.oldValue=o[a].value:i==="mounted"&&l.oldValue!==void 0&&(l=Le({},l,{oldValue:void 0}));let c=l.dir[i];c&&(Qn(),On(c,e,8,[n.el,l,s,t]),ti())}}function Fm(n,t){if(Qe){let e=Qe.provides;const i=Qe.parent&&Qe.parent.provides;i===e&&(e=Qe.provides=Object.create(i)),e[n]=t}}function vr(n,t,e=!1){const i=Fd();if(i||rs){let s=rs?rs._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return e&&qt(t)?t.call(i&&i.proxy):t}}function Om(){return!!(Fd()||rs)}const Bm=Symbol.for("v-scx"),zm=()=>vr(Bm);function km(n,t){return Wc(n,null,t)}function Lo(n,t,e){return Wc(n,t,e)}function Wc(n,t,e=_e){const{immediate:i,deep:s,flush:r,once:o}=e,a=Le({},e),l=t&&i||!t&&r!=="post";let c;if(Lr){if(r==="sync"){const g=zm();c=g.__watcherHandles||(g.__watcherHandles=[])}else if(!l){const g=()=>{};return g.stop=Jn,g.resume=Jn,g.pause=Jn,g}}let u=Qe,f;if(u&&Uc()!==u.scope)if(u.scope.active){const g=u.scope.run(()=>new Ic);g.run(()=>zh(()=>Promise.resolve().then(()=>{u=null,f&&(f.i=null)}))),a.onStop=()=>g.stop()}else u=null;a.call=(g,_,m)=>On(g,u,_,m);let h=!1;r==="post"?a.scheduler=g=>{g.i=u,je(g,u&&u.suspense)}:r!=="sync"&&(h=!0,a.scheduler=(g,_)=>{_?g():Gc(g)}),a.augmentJob=g=>{f=g,t&&(g.flags|=4),h&&(g.flags|=2,u&&(g.id=u.uid,g.i=u))};const p=Dm(n,t,a);return Lr&&(c?c.push(p):l&&p()),p}function Hm(n,t,e){const i=this.proxy,s=Ae(n)?n.includes(".")?ud(i,n):()=>i[n]:n.bind(i,i);let r;qt(t)?r=t:(r=t.handler,e=t);const o=Gr(this),a=Wc(s,r.bind(i),e);return o(),a}function ud(n,t){const e=t.split(".");return()=>{let i=n;for(let s=0;s<e.length&&i;s++)i=i[e[s]];return i}}const Vm=Symbol("_vte"),ga=n=>n.__isTeleport,Fa=Symbol("_leaveCb");function Gm(n){let t=n[0];if(n.length>1){for(const e of n)if(e.type!==Tn){t=e;break}}return t}function fd(n){if(!Xc(n))return ga(n.type)&&n.children?Gm(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:t,children:e}=n;if(e){if(t&16)return e[0];if(t&32&&qt(e.default))return e.default()}}function xr(n,t){if(n.shapeFlag&6&&n.component){n.transition=t;const e=n.component.subTree;xr(ga(e.type)&&fd(e)||e,t)}else if(n.shapeFlag&128){const e=n.suspense;if(e){const i=e.isHydrating?e.pendingBranch:e.activeBranch;i&&xr(i,t.clone(i))}else n.ssContent.transition=t.clone(n.ssContent),n.ssFallback.transition=t.clone(n.ssFallback)}else if(n.transition=t,n.type===ve&&zt(n.children)){const e=xd(n.children,!1);e&&xr(e,t)}}function Pl(n){if(n.component)return Pl(n.component.subTree);if(n.type===ve){const t=zt(n.children)&&xd(n.children,!1);return t?Pl(t):void 0}if(n.type!==Tn)return n}function _a(n,t){return qt(n)?Le({name:n.name},t,{setup:n}):n}function hd(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Pu(n,t){let e;return!!((e=Object.getOwnPropertyDescriptor(n,t))&&!e.configurable)}const Zo=new WeakMap;function Mr(n,t,e,i,s=!1){if(zt(n)){n.forEach((_,m)=>Mr(_,t&&(zt(t)?t[m]:t),e,i,s));return}if(Fs(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Mr(n,t,e,i.component.subTree);return}const r=i.shapeFlag&4?ya(i.component):i.el,o=s?null:r,{i:a,r:l}=n,c=t&&t.r,u=a.refs===_e?a.refs={}:a.refs,f=a.setupState,h=ie(f),p=f===_e?Ch:_=>Pu(u,_)?!1:se(h,_),g=(_,m)=>!(m&&Pu(u,m));if(c!=null&&c!==l){if(Du(t),Ae(c))u[c]=null,p(c)&&(f[c]=null);else if(be(c)){const _=t;g(c,_.k)&&(c.value=null),_.k&&(u[_.k]=null)}}if(qt(l))Vr(l,a,12,[o,u]);else{const _=Ae(l),m=be(l);if(_||m){const d=()=>{if(n.f){const T=_?p(l)?f[l]:u[l]:g()||!n.k?l.value:u[n.k];if(s)zt(T)&&Dc(T,r);else if(zt(T))T.includes(r)||T.push(r);else if(_)u[l]=[r],p(l)&&(f[l]=u[l]);else{const M=[r];g(l,n.k)&&(l.value=M),n.k&&(u[n.k]=M)}}else _?(u[l]=o,p(l)&&(f[l]=o)):m&&(g(l,n.k)&&(l.value=o),n.k&&(u[n.k]=o))};if(o){const T=()=>{d(),Zo.delete(n)};T.id=-1,Zo.set(n,T),je(T,e)}else Du(n),d()}}}function Du(n){const t=Zo.get(n);t&&(t.flags|=8,Zo.delete(n))}fa().requestIdleCallback;fa().cancelIdleCallback;const Fs=n=>!!n.type.__asyncLoader,Xc=n=>n.type.__isKeepAlive;function Wm(n,t){dd(n,"a",t)}function Xm(n,t){dd(n,"da",t)}function dd(n,t,e=Qe){const i=n.__wdc||(n.__wdc=()=>{let s=e;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(Cr(t,i,e),e){let s=e.parent;for(;s&&s.parent;)Xc(s.parent.vnode)&&qm(i,t,e,s),s=s.parent}}function qm(n,t,e,i){const s=Cr(t,n,i,!0),r=Cr("um",()=>Dc(i[t],s),e);r.flags=16}function Cr(n,t,e=Qe,i=!1){if(e){const s=e[n]||(e[n]=[]),r=t.__weh||(t.__weh=(...o)=>{Qn();const a=Gr(e),l=On(t,e,n,o);return a(),ti(),l});return i?s.unshift(r):s.push(r),r}}const Ei=n=>(t,e=Qe)=>{(!Lr||n==="sp")&&Cr(n,(...i)=>t(...i),e)},$m=Ei("bm"),Io=Ei("m"),Ym=Ei("bu"),jm=Ei("u"),Km=Ei("bum"),Uo=Ei("um"),Zm=Ei("sp"),Jm=Ei("rtg"),Qm=Ei("rtc");function tg(n,t=Qe){Cr("ec",n,t)}const eg=Symbol.for("v-ndc");function Pn(n,t,e,i){let s;const r=e,o=zt(n);if(o||Ae(n)){const a=o&&Un(n);let l=!1,c=!1;a&&(l=!sn(n),c=Fn(n),n=ha(n)),s=new Array(n.length);for(let u=0,f=n.length;u<f;u++)s[u]=t(l?c?Bi(gn(n[u])):gn(n[u]):n[u],u,void 0,r)}else if(typeof n=="number")if(!Number.isInteger(n)||n<0)s=[];else{s=new Array(n);for(let a=0;a<n;a++)s[a]=t(a+1,a,void 0,r)}else if(me(n))if(n[Symbol.iterator])s=Array.from(n,(a,l)=>t(a,l,void 0,r));else{const a=Object.keys(n);s=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];s[l]=t(n[u],u,l,r)}}else s=[];return s}function ng(n,t,e,i,s,r){if(e==null&&(e={}),We.ce||We.parent&&Fs(We.parent)&&We.parent.ce){const c=e,u=Object.keys(c).length>0;return wt(),Hs(ve,null,[Nn("slot",c,i)],u?-2:64)}let o=n[t];o&&o._c&&(o._d=!1);const a=_i.length;wt();let l;try{const c=o&&pd(o(e)),u=e.key||r||c&&c.key;l=Hs(ve,{key:(u&&!mn(u)?u:`_${t}`)+(!c&&i?"_fb":"")},c||(i?i():[]),c&&n._===1?64:-2)}catch(c){for(let u=_i.length;u>a;u--)Yc();throw c}finally{o&&o._c&&(o._d=!0)}return l}function pd(n){return n.some(t=>Ma(t)?!(t.type===Tn||t.type===ve&&!pd(t.children)):!0)?n:null}const Dl=n=>n?Od(n)?ya(n):Dl(n.parent):null,yr=Le(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Dl(n.parent),$root:n=>Dl(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>gd(n),$forceUpdate:n=>n.f||(n.f=()=>{Gc(n.update)}),$nextTick:n=>n.n||(n.n=Vc.bind(n.proxy)),$watch:n=>Hm.bind(n)}),Oa=(n,t)=>n!==_e&&!n.__isScriptSetup&&se(n,t),ig={get({_:n},t){if(t==="__v_skip")return!0;const{ctx:e,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=n;if(t[0]!=="$"){const h=o[t];if(h!==void 0)switch(h){case 1:return i[t];case 2:return s[t];case 4:return e[t];case 3:return r[t]}else{if(Oa(i,t))return o[t]=1,i[t];if(s!==_e&&se(s,t))return o[t]=2,s[t];if(se(r,t))return o[t]=3,r[t];if(e!==_e&&se(e,t))return o[t]=4,e[t];Ll&&(o[t]=0)}}const c=yr[t];let u,f;if(c)return t==="$attrs"&&He(n.attrs,"get",""),c(n);if((u=a.__cssModules)&&(u=u[t]))return u;if(e!==_e&&se(e,t))return o[t]=4,e[t];if(f=l.config.globalProperties,se(f,t))return f[t]},set({_:n},t,e){const{data:i,setupState:s,ctx:r}=n;return Oa(s,t)?(s[t]=e,!0):i!==_e&&se(i,t)?(i[t]=e,!0):se(n.props,t)||t[0]==="$"&&t.slice(1)in n?!1:(r[t]=e,!0)},has({_:{data:n,setupState:t,accessCache:e,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(e[a]||n!==_e&&a[0]!=="$"&&se(n,a)||Oa(t,a)||se(r,a)||se(i,a)||se(yr,a)||se(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,t,e){return e.get!=null?n._.accessCache[t]=0:se(e,"value")&&this.set(n,t,e.value,null),Reflect.defineProperty(n,t,e)}};function Lu(n){return zt(n)?n.reduce((t,e)=>(t[e]=null,t),{}):n}let Ll=!0;function sg(n){const t=gd(n),e=n.proxy,i=n.ctx;Ll=!1,t.beforeCreate&&Iu(t.beforeCreate,n,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:f,mounted:h,beforeUpdate:p,updated:g,activated:_,deactivated:m,beforeDestroy:d,beforeUnmount:T,destroyed:M,unmounted:E,render:C,renderTracked:w,renderTriggered:R,errorCaptured:L,serverPrefetch:x,expose:S,inheritAttrs:I,components:H,directives:W,filters:V}=t;if(c&&rg(c,i,null),o)for(const J in o){const G=o[J];qt(G)&&(i[J]=G.bind(e))}if(s){const J=s.call(e,e);me(J)&&(n.data=da(J))}if(Ll=!0,r)for(const J in r){const G=r[J],pt=qt(G)?G.bind(e,e):qt(G.get)?G.get.bind(e,e):Jn,xt=!qt(G)&&qt(G.set)?G.set.bind(e):Jn,Ct=mi({get:pt,set:xt});Object.defineProperty(i,J,{enumerable:!0,configurable:!0,get:()=>Ct.value,set:kt=>Ct.value=kt})}if(a)for(const J in a)md(a[J],i,e,J);if(l){const J=qt(l)?l.call(e):l;Reflect.ownKeys(J).forEach(G=>{Fm(G,J[G])})}u&&Iu(u,n,"c");function N(J,G){zt(G)?G.forEach(pt=>J(pt.bind(e))):G&&J(G.bind(e))}if(N($m,f),N(Io,h),N(Ym,p),N(jm,g),N(Wm,_),N(Xm,m),N(tg,L),N(Qm,w),N(Jm,R),N(Km,T),N(Uo,E),N(Zm,x),zt(S))if(S.length){const J=n.exposed||(n.exposed={});S.forEach(G=>{Object.defineProperty(J,G,{get:()=>e[G],set:pt=>e[G]=pt,enumerable:!0})})}else n.exposed||(n.exposed={});C&&n.render===Jn&&(n.render=C),I!=null&&(n.inheritAttrs=I),H&&(n.components=H),W&&(n.directives=W),x&&hd(n)}function rg(n,t,e=Jn){zt(n)&&(n=Il(n));for(const i in n){const s=n[i];let r;me(s)?"default"in s?r=vr(s.from||i,s.default,!0):r=vr(s.from||i):r=vr(s),be(r)?Object.defineProperty(t,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):t[i]=r}}function Iu(n,t,e){On(zt(n)?n.map(i=>i.bind(t.proxy)):n.bind(t.proxy),t,e)}function md(n,t,e,i){let s=i.includes(".")?ud(e,i):()=>e[i];if(Ae(n)){const r=t[n];qt(r)&&Lo(s,r)}else if(qt(n))Lo(s,n.bind(e));else if(me(n))if(zt(n))n.forEach(r=>md(r,t,e,i));else{const r=qt(n.handler)?n.handler.bind(e):t[n.handler];qt(r)&&Lo(s,r,n)}}function gd(n){const t=n.type,{mixins:e,extends:i}=t,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=n.appContext,a=r.get(t);let l;return a?l=a:!s.length&&!e&&!i?l=t:(l={},s.length&&s.forEach(c=>Jo(l,c,o,!0)),Jo(l,t,o)),me(t)&&r.set(t,l),l}function Jo(n,t,e,i=!1){const{mixins:s,extends:r}=t;r&&Jo(n,r,e,!0),s&&s.forEach(o=>Jo(n,o,e,!0));for(const o in t)if(!(i&&o==="expose")){const a=og[o]||e&&e[o];n[o]=a?a(n[o],t[o]):t[o]}return n}const og={data:Uu,props:Nu,emits:Nu,methods:hr,computed:hr,beforeCreate:$e,created:$e,beforeMount:$e,mounted:$e,beforeUpdate:$e,updated:$e,beforeDestroy:$e,beforeUnmount:$e,destroyed:$e,unmounted:$e,activated:$e,deactivated:$e,errorCaptured:$e,serverPrefetch:$e,components:hr,directives:hr,watch:lg,provide:Uu,inject:ag};function Uu(n,t){return t?n?function(){return Le(qt(n)?n.call(this,this):n,qt(t)?t.call(this,this):t)}:t:n}function ag(n,t){return hr(Il(n),Il(t))}function Il(n){if(zt(n)){const t={};for(let e=0;e<n.length;e++)t[n[e]]=n[e];return t}return n}function $e(n,t){return n?[...new Set([].concat(n,t))]:t}function hr(n,t){return n?Le(Object.create(null),n,t):t}function Nu(n,t){return n?zt(n)&&zt(t)?[...new Set([...n,...t])]:Le(Object.create(null),Lu(n),Lu(t??{})):t}function lg(n,t){if(!n)return t;if(!t)return n;const e=Le(Object.create(null),n);for(const i in t)e[i]=$e(n[i],t[i]);return e}function _d(){return{app:null,config:{isNativeTag:Ch,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let cg=0;function ug(n,t){return function(i,s=null){qt(i)||(i=Le({},i)),s!=null&&!me(s)&&(s=null);const r=_d(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:cg++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:Hg,get config(){return r.config},set config(u){},use(u,...f){return o.has(u)||(u&&qt(u.install)?(o.add(u),u.install(c,...f)):qt(u)&&(o.add(u),u(c,...f))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,f){return f?(r.components[u]=f,c):r.components[u]},directive(u,f){return f?(r.directives[u]=f,c):r.directives[u]},mount(u,f,h){if(!l){const p=c._ceVNode||Nn(i,s);return p.appContext=r,h===!0?h="svg":h===!1&&(h=void 0),n(p,u,h),l=!0,c._container=u,u.__vue_app__=c,ya(p.component)}},onUnmount(u){a.push(u)},unmount(){l&&(On(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,f){return r.provides[u]=f,c},runWithContext(u){const f=rs;rs=c;try{return u()}finally{rs=f}}};return c}}let rs=null;const fg=(n,t)=>t==="modelValue"||t==="model-value"?n.modelModifiers:n[`${t}Modifiers`]||n[`${Ln(t)}Modifiers`]||n[`${us(t)}Modifiers`];function hg(n,t,...e){if(n.isUnmounted)return;const i=n.vnode.props||_e;let s=e;const r=t.startsWith("update:"),o=r&&fg(i,t.slice(7));o&&(o.trim&&(s=e.map(u=>Ae(u)?u.trim():u)),o.number&&(s=s.map(Hr)));let a,l=i[a=Pa(t)]||i[a=Pa(Ln(t))];!l&&r&&(l=i[a=Pa(us(t))]),l&&On(l,n,6,s);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,On(c,n,6,s)}}const dg=new WeakMap;function vd(n,t,e=!1){const i=e?dg:t.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let o={},a=!1;if(!qt(n)){const l=c=>{const u=vd(c,t,!0);u&&(a=!0,Le(o,u))};!e&&t.mixins.length&&t.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!a?(me(n)&&i.set(n,null),null):(zt(r)?r.forEach(l=>o[l]=null):Le(o,r),me(n)&&i.set(n,o),o)}function va(n,t){return!n||!aa(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),se(n,t[0].toLowerCase()+t.slice(1))||se(n,us(t))||se(n,t))}function Fu(n){const{type:t,vnode:e,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:f,data:h,setupState:p,ctx:g,inheritAttrs:_}=n,m=Ko(n);let d,T;try{if(e.shapeFlag&4){const E=s||i,C=E;d=Gn(c.call(C,E,u,f,p,h,g)),T=a}else{const E=t;d=Gn(E.length>1?E(f,{attrs:a,slots:o,emit:l}):E(f,null)),T=t.props?a:pg(a)}}catch(E){_i.length=0,ma(E,n,1),d=Nn(Tn)}let M=d;if(T&&_!==!1){const E=Object.keys(T),{shapeFlag:C}=M;E.length&&C&7&&(r&&E.some(la)&&(T=mg(T,r)),M=Vs(M,T,!1,!0))}if(e.dirs&&(M=Vs(M,null,!1,!0),M.dirs=M.dirs?M.dirs.concat(e.dirs):e.dirs),e.transition){const E=ga(M.type)&&fd(M)||M;xr(E,e.transition)}return d=M,Ko(m),d}function xd(n,t=!0){let e;for(let i=0;i<n.length;i++){const s=n[i];if(Ma(s)){if(s.type!==Tn||s.children==="v-if"){if(e)return;e=s}}else return}return e}const pg=n=>{let t;for(const e in n)(e==="class"||e==="style"||aa(e))&&((t||(t={}))[e]=n[e]);return t},mg=(n,t)=>{const e={};for(const i in n)(!la(i)||!(i.slice(9)in t))&&(e[i]=n[i]);return e};function gg(n,t,e){const{props:i,children:s,component:r}=n,{props:o,children:a,patchFlag:l}=t,c=r.emitsOptions;if(t.dirs||t.transition)return!0;if(e&&l>=0){if(l&1024)return!0;if(l&16)return i?Ou(i,o,c):!!o;if(l&8){const u=t.dynamicProps;for(let f=0;f<u.length;f++){const h=u[f];if(Md(o,i,h)&&!va(c,h))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?Ou(i,o,c):!0:!!o;return!1}function Ou(n,t,e){const i=Object.keys(t);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(!se(n,r)||Md(t,n,r)&&!va(e,r))return!0}return!1}function Md(n,t,e){const i=n[e],s=t[e];return e==="style"&&me(i)&&me(s)?!Mi(i,s):i!==s}function _g({vnode:n,parent:t,suspense:e},i){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=t.vnode).el=i,t=t.parent;else break}e&&e.activeBranch===n&&(e.vnode.el=i)}const yd={},Sd=()=>Object.create(yd),Ed=n=>Object.getPrototypeOf(n)===yd;function vg(n,t,e,i=!1){const s={},r=Sd();n.propsDefaults=Object.create(null),bd(n,t,s,r);for(const o in n.propsOptions[0])o in s||(s[o]=void 0);e?n.props=i?s:ym(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function xg(n,t,e,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=n,a=ie(s),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let f=0;f<u.length;f++){let h=u[f];if(va(n.emitsOptions,h))continue;const p=t[h];if(l)if(se(r,h))p!==r[h]&&(r[h]=p,c=!0);else{const g=Ln(h);s[g]=Ul(l,a,g,p,n,!1)}else p!==r[h]&&(r[h]=p,c=!0)}}}else{bd(n,t,s,r)&&(c=!0);let u;for(const f in a)(!t||!se(t,f)&&((u=us(f))===f||!se(t,u)))&&(l?e&&(e[f]!==void 0||e[u]!==void 0)&&(s[f]=Ul(l,a,f,void 0,n,!0)):delete s[f]);if(r!==a)for(const f in r)(!t||!se(t,f))&&(delete r[f],c=!0)}c&&pi(n.attrs,"set","")}function bd(n,t,e,i){const[s,r]=n.propsOptions;let o=!1,a;if(t)for(let l in t){if(mr(l))continue;const c=t[l];let u;s&&se(s,u=Ln(l))?!r||!r.includes(u)?e[u]=c:(a||(a={}))[u]=c:va(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(r){const l=ie(e),c=a||_e;for(let u=0;u<r.length;u++){const f=r[u];e[f]=Ul(s,l,f,c[f],n,!se(c,f))}}return o}function Ul(n,t,e,i,s,r){const o=n[e];if(o!=null){const a=se(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&qt(l)){const{propsDefaults:c}=s;if(e in c)i=c[e];else{const u=Gr(s);i=c[e]=l.call(null,t),u()}}else i=l;s.ce&&s.ce._setProp(e,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===us(e))&&(i=!0))}return i}const Mg=new WeakMap;function Td(n,t,e=!1){const i=e?Mg:t.propsCache,s=i.get(n);if(s)return s;const r=n.props,o={},a=[];let l=!1;if(!qt(n)){const u=f=>{l=!0;const[h,p]=Td(f,t,!0);Le(o,h),p&&a.push(...p)};!e&&t.mixins.length&&t.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!r&&!l)return me(n)&&i.set(n,ts),ts;if(zt(r))for(let u=0;u<r.length;u++){const f=Ln(r[u]);Bu(f)&&(o[f]=_e)}else if(r)for(const u in r){const f=Ln(u);if(Bu(f)){const h=r[u],p=o[f]=zt(h)||qt(h)?{type:h}:Le({},h),g=p.type;let _=!1,m=!0;if(zt(g))for(let d=0;d<g.length;++d){const T=g[d],M=qt(T)&&T.name;if(M==="Boolean"){_=!0;break}else M==="String"&&(m=!1)}else _=qt(g)&&g.name==="Boolean";p[0]=_,p[1]=m,(_||se(p,"default"))&&a.push(f)}}const c=[o,a];return me(n)&&i.set(n,c),c}function Bu(n){return n[0]!=="$"&&!mr(n)}const qc=n=>n==="_"||n==="_ctx"||n==="$stable",$c=n=>zt(n)?n.map(Gn):[Gn(n)],yg=(n,t,e)=>{if(t._n)return t;const i=cd((...s)=>$c(t(...s)),e);return i._c=!1,i},Ad=(n,t,e)=>{const i=n._ctx;for(const s in n){if(qc(s))continue;const r=n[s];if(qt(r))t[s]=yg(s,r,i);else if(r!=null){const o=$c(r);t[s]=()=>o}}},wd=(n,t)=>{const e=$c(t);n.slots.default=()=>e},Rd=(n,t,e)=>{for(const i in t)(e||!qc(i))&&(n[i]=t[i])},Sg=(n,t,e)=>{const i=n.slots=Sd();if(n.vnode.shapeFlag&32){const s=t._;s?(Rd(i,t,e),e&&Uh(i,"_",s,!0)):Ad(t,i)}else t&&wd(n,t)},Eg=(n,t,e)=>{const{vnode:i,slots:s}=n;let r=!0,o=_e;if(i.shapeFlag&32){const a=t._;a?e&&a===1?r=!1:Rd(s,t,e):(r=!t.$stable,Ad(t,s)),o=t}else t&&(wd(n,t),o={default:1});if(r)for(const a in s)!qc(a)&&o[a]==null&&delete s[a]},je=Cg;function bg(n){return Tg(n)}function Tg(n,t){const e=fa();e.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:h,setScopeId:p=Jn,insertStaticContent:g}=n,_=(P,U,y,st=null,X=null,q=null,Q=void 0,at=null,K=!!U.dynamicChildren)=>{if(P===U)return;P&&!nr(P,U)&&(st=rt(P),kt(P,X,q,!0),P=null),U.patchFlag===-2&&(K=!1,U.dynamicChildren=null),U.dynamicChildren&&P&&P.dynamicChildren&&P.dynamicChildren.hasOnce&&(U.dynamicChildren===ts&&(U.dynamicChildren=[]),U.dynamicChildren.hasOnce=!0);const{type:$,ref:_t,shapeFlag:lt}=U;switch($){case xa:m(P,U,y,st);break;case Tn:d(P,U,y,st);break;case No:P==null&&T(U,y,st,Q);break;case ve:H(P,U,y,st,X,q,Q,at,K);break;default:lt&1?C(P,U,y,st,X,q,Q,at,K):lt&6?W(P,U,y,st,X,q,Q,at,K):(lt&64||lt&128)&&$.process(P,U,y,st,X,q,Q,at,K,Bt)}_t!=null&&X?Mr(_t,P&&P.ref,q,U||P,!U):_t==null&&P&&P.ref!=null&&Mr(P.ref,null,q,P,!0)},m=(P,U,y,st)=>{if(P==null)i(U.el=a(U.children),y,st);else{const X=U.el=P.el;U.children!==P.children&&c(X,U.children)}},d=(P,U,y,st)=>{P==null?i(U.el=l(U.children||""),y,st):U.el=P.el},T=(P,U,y,st)=>{[P.el,P.anchor]=g(P.children,U,y,st,P.el,P.anchor)},M=({el:P,anchor:U},y,st)=>{let X;for(;P&&P!==U;)X=h(P),i(P,y,st),P=X;i(U,y,st)},E=({el:P,anchor:U})=>{let y;for(;P&&P!==U;)y=h(P),s(P),P=y;s(U)},C=(P,U,y,st,X,q,Q,at,K)=>{if(U.type==="svg"?Q="svg":U.type==="math"&&(Q="mathml"),P==null)w(U,y,st,X,q,Q,at,K);else{const $=P.el&&P.el._isVueCE?P.el:null;try{$&&$._beginPatch(),x(P,U,X,q,Q,at,K)}finally{$&&$._endPatch()}}},w=(P,U,y,st,X,q,Q,at)=>{let K,$;const{props:_t,shapeFlag:lt,transition:A,dirs:v}=P;if(K=P.el=o(P.type,q,_t&&_t.is,_t),lt&8?u(K,P.children):lt&16&&L(P.children,K,null,st,X,Ba(P,q),Q,at),v&&Hi(P,null,st,"created"),R(K,P,P.scopeId,Q,st),_t){for(const Y in _t)Y!=="value"&&!mr(Y)&&r(K,Y,null,_t[Y],q,st);"value"in _t&&r(K,"value",null,_t.value,q),($=_t.onVnodeBeforeMount)&&zn($,st,P)}v&&Hi(P,null,st,"beforeMount");const O=Ag(X,A);O?A.beforeEnter(K):A&&!A.persisted&&(K[Rg]=!0),i(K,U,y),(($=_t&&_t.onVnodeMounted)||O||v)&&je(()=>{$&&zn($,st,P),O&&A.enter(K),v&&Hi(P,null,st,"mounted")},X)},R=(P,U,y,st,X)=>{if(y&&p(P,y),st)for(let q=0;q<st.length;q++)p(P,st[q]);if(X){let q=X.subTree;if(U===q||Dd(q.type)&&(q.ssContent===U||q.ssFallback===U)){const Q=X.vnode;R(P,Q,Q.scopeId,Q.slotScopeIds,X.parent)}}},L=(P,U,y,st,X,q,Q,at,K=0)=>{for(let $=K;$<P.length;$++){const _t=P[$]=at?di(P[$]):Gn(P[$]);_(null,_t,U,y,st,X,q,Q,at)}},x=(P,U,y,st,X,q,Q)=>{const at=U.el=P.el;let{patchFlag:K,dynamicChildren:$,dirs:_t}=U;K|=P.patchFlag&16;const lt=P.props||_e,A=U.props||_e;let v;if(y&&Vi(y,!1),(v=A.onVnodeBeforeUpdate)&&zn(v,y,U,P),_t&&Hi(U,P,y,"beforeUpdate"),y&&Vi(y,!0),$&&(!P.dynamicChildren||P.dynamicChildren.length!==$.length)&&(K=0,Q=!1,$=null),(lt.innerHTML&&A.innerHTML==null||lt.textContent&&A.textContent==null)&&u(at,""),$?S(P.dynamicChildren,$,at,y,st,Ba(U,X),q):Q||G(P,U,at,null,y,st,Ba(U,X),q,!1),K>0){if(K&16)I(at,lt,A,y,X);else if(K&2&&lt.class!==A.class&&r(at,"class",null,A.class,X),K&4&&r(at,"style",lt.style,A.style,X),K&8){const O=U.dynamicProps;for(let Y=0;Y<O.length;Y++){const nt=O[Y],j=lt[nt],yt=A[nt];(yt!==j||nt==="value")&&r(at,nt,j,yt,X,y)}}K&1&&P.children!==U.children&&u(at,U.children)}else!Q&&$==null&&I(at,lt,A,y,X);((v=A.onVnodeUpdated)||_t)&&je(()=>{v&&zn(v,y,U,P),_t&&Hi(U,P,y,"updated")},st)},S=(P,U,y,st,X,q,Q)=>{for(let at=0;at<U.length;at++){const K=P[at],$=U[at],_t=K.el||Sr(K),lt=_t&&(K.type===ve||!nr(K,$)||K.shapeFlag&198)?f(_t):y;_(K,$,lt,null,st,X,q,Q,!0)}},I=(P,U,y,st,X)=>{if(U!==y){if(U!==_e)for(const q in U)!mr(q)&&!(q in y)&&r(P,q,U[q],null,X,st);for(const q in y){if(mr(q))continue;const Q=y[q],at=U[q];Q!==at&&q!=="value"&&r(P,q,at,Q,X,st)}"value"in y&&r(P,"value",U.value,y.value,X)}},H=(P,U,y,st,X,q,Q,at,K)=>{const $=U.el=P?P.el:a(""),_t=U.anchor=P?P.anchor:a("");let{patchFlag:lt,dynamicChildren:A,slotScopeIds:v}=U;v&&(at=at?at.concat(v):v),P==null?(i($,y,st),i(_t,y,st),L(U.children||[],y,_t,X,q,Q,at,K)):lt>0&&lt&64&&A&&P.dynamicChildren&&P.dynamicChildren.length===A.length?(S(P.dynamicChildren,A,y,X,q,Q,at),(U.key!=null||X&&U===X.subTree)&&Cd(P,U,!0)):G(P,U,y,_t,X,q,Q,at,K)},W=(P,U,y,st,X,q,Q,at,K)=>{U.slotScopeIds=at,P==null?U.shapeFlag&512?X.ctx.activate(U,y,st,Q,K):V(U,y,st,X,q,Q,K):D(P,U,K)},V=(P,U,y,st,X,q,Q)=>{const at=P.component=Ng(P,st,X);if(Xc(P)&&(at.ctx.renderer=Bt),Fg(at,!1,Q),at.asyncDep){if(X&&X.registerDep(at,N,Q,q),!P.el){const K=at.subTree=Nn(Tn);d(null,K,U,y),P.placeholder=K.el}}else N(at,P,U,y,X,q,Q)},D=(P,U,y)=>{const st=U.component=P.component;if(gg(P,U,y))if(st.asyncDep&&!st.asyncResolved){U.el=P.el,U.placeholder=P.placeholder,J(st,U,y);return}else st.next=U,st.update();else U.el=P.el,U.placeholder=P.placeholder,st.vnode=U},N=(P,U,y,st,X,q,Q)=>{const at=()=>{if(P.isMounted){let{next:lt,bu:A,u:v,parent:O,vnode:Y}=P;{const Tt=Pd(P);if(Tt){lt&&(lt.el=Y.el,J(P,lt,Q)),Tt.asyncDep.then(()=>{const Rt=()=>{P.job.flags&8||(X&&X.pendingBranch?je(Rt,X):$())};Rt.flags=48,je(Rt,X)});return}}let nt=lt,j;Vi(P,!1),lt?(lt.el=Y.el,J(P,lt,Q)):lt=Y,A&&Do(A),(j=lt.props&&lt.props.onVnodeBeforeUpdate)&&zn(j,O,lt,Y),Vi(P,!0);const yt=Fu(P),ct=P.subTree;P.subTree=yt,_(ct,yt,f(ct.el||Sr(ct)),rt(ct),P,X,q),lt.el=yt.el,nt===null&&_g(P,yt.el),v&&je(v,X),(j=lt.props&&lt.props.onVnodeUpdated)&&je(()=>zn(j,O,lt,Y),X)}else{let lt;const{el:A,props:v}=U,{bm:O,m:Y,parent:nt,root:j,type:yt}=P,ct=Fs(U);Vi(P,!1),O&&Do(O),!ct&&(lt=v&&v.onVnodeBeforeMount)&&zn(lt,nt,U),Vi(P,!0);{j.ce&&j.ce._hasShadowRoot()&&j.ce._injectChildStyle(yt,P.parent?P.parent.type:void 0);const Tt=P.subTree=Fu(P);_(null,Tt,y,st,P,X,q),U.el=Tt.el}if(Y&&je(Y,X),!ct&&(lt=v&&v.onVnodeMounted)){const Tt=U;je(()=>zn(lt,nt,Tt),X)}(U.shapeFlag&256||nt&&Fs(nt.vnode)&&nt.vnode.shapeFlag&256)&&P.a&&je(P.a,X),P.isMounted=!0,U=y=st=null}};P.scope.on();const K=P.effect=new kh(at);P.scope.off();const $=P.update=K.run.bind(K),_t=P.job=K.runIfDirty.bind(K);_t.i=P,_t.id=P.uid,K.scheduler=()=>Gc(_t),Vi(P,!0),$()},J=(P,U,y)=>{U.component=P;const st=P.vnode.props;P.vnode=U,P.next=null,xg(P,U.props,st,y),Eg(P,U.children,y),Qn(),rd(P),ti()},G=(P,U,y,st,X,q,Q,at,K=!1)=>{const $=P&&P.children,_t=P?P.shapeFlag:0,lt=U.children,{patchFlag:A,shapeFlag:v}=U;if(A>0){if(A&128){xt($,lt,y,st,X,q,Q,at,K);return}else if(A&256){pt($,lt,y,st,X,q,Q,at,K);return}}v&8?(_t&16&&it($,X,q),lt!==$&&u(y,lt)):_t&16?v&16?xt($,lt,y,st,X,q,Q,at,K):it($,X,q,!0):(_t&8&&u(y,""),v&16&&L(lt,y,st,X,q,Q,at,K))},pt=(P,U,y,st,X,q,Q,at,K)=>{P=P||ts,U=U||ts;const $=P.length,_t=U.length,lt=Math.min($,_t);let A;for(A=0;A<lt;A++){const v=U[A]=K?di(U[A]):Gn(U[A]);_(P[A],v,y,null,X,q,Q,at,K)}$>_t?it(P,X,q,!0,!1,lt):L(U,y,st,X,q,Q,at,K,lt)},xt=(P,U,y,st,X,q,Q,at,K)=>{let $=0;const _t=U.length;let lt=P.length-1,A=_t-1;for(;$<=lt&&$<=A;){const v=P[$],O=U[$]=K?di(U[$]):Gn(U[$]);if(nr(v,O))_(v,O,y,null,X,q,Q,at,K);else break;$++}for(;$<=lt&&$<=A;){const v=P[lt],O=U[A]=K?di(U[A]):Gn(U[A]);if(nr(v,O))_(v,O,y,null,X,q,Q,at,K);else break;lt--,A--}if($>lt){if($<=A){const v=A+1,O=v<_t?U[v].el:st;for(;$<=A;)_(null,U[$]=K?di(U[$]):Gn(U[$]),y,O,X,q,Q,at,K),$++}}else if($>A)for(;$<=lt;)kt(P[$],X,q,!0),$++;else{const v=$,O=$,Y=new Map;for($=O;$<=A;$++){const mt=U[$]=K?di(U[$]):Gn(U[$]);mt.key!=null&&Y.set(mt.key,$)}let nt,j=0;const yt=A-O+1;let ct=!1,Tt=0;const Rt=new Array(yt);for($=0;$<yt;$++)Rt[$]=0;for($=v;$<=lt;$++){const mt=P[$];if(j>=yt){kt(mt,X,q,!0);continue}let Ft;if(mt.key!=null)Ft=Y.get(mt.key);else for(nt=O;nt<=A;nt++)if(Rt[nt-O]===0&&nr(mt,U[nt])){Ft=nt;break}Ft===void 0?kt(mt,X,q,!0):(Rt[Ft-O]=$+1,Ft>=Tt?Tt=Ft:ct=!0,_(mt,U[Ft],y,null,X,q,Q,at,K),j++)}const ut=ct?wg(Rt):ts;for(nt=ut.length-1,$=yt-1;$>=0;$--){const mt=O+$,Ft=U[mt],Ut=U[mt+1],vt=mt+1<_t?Ut.el||Sr(Ut):st;Rt[$]===0?_(null,Ft,y,vt,X,q,Q,at,K):ct&&(nt<0||$!==ut[nt]?Ct(Ft,y,vt,2):nt--)}}},Ct=(P,U,y,st,X=null)=>{const{el:q,type:Q,transition:at,children:K,shapeFlag:$}=P;if($&6){Ct(P.component.subTree,U,y,st);return}if($&128){P.suspense.move(U,y,st);return}if($&64){Q.move(P,U,y,Bt);return}if(Q===ve){i(q,U,y);for(let lt=0;lt<K.length;lt++)Ct(K[lt],U,y,st);i(P.anchor,U,y);return}if(Q===No){M(P,U,y);return}if(st!==2&&$&1&&at)if(st===0)at.persisted&&!q[Fa]?i(q,U,y):(at.beforeEnter(q),i(q,U,y),je(()=>at.enter(q),X));else{const{leave:lt,delayLeave:A,afterLeave:v}=at,O=()=>{P.ctx.isUnmounted?s(q):i(q,U,y)},Y=()=>{const nt=q._isLeaving||!!q[Fa];q._isLeaving&&q[Fa](!0),at.persisted&&!nt?O():lt(q,()=>{O(),v&&v()})};A?A(q,O,Y):Y()}else i(q,U,y)},kt=(P,U,y,st=!1,X=!1)=>{const{type:q,props:Q,ref:at,children:K,dynamicChildren:$,shapeFlag:_t,patchFlag:lt,dirs:A,cacheIndex:v,memo:O}=P;if((lt===-2||$&&$.hasOnce)&&(X=!1),at!=null&&(Qn(),Mr(at,null,y,P,!0),ti()),v!=null&&(!P.ctx||P.ctx===U)&&(U.renderCache[v]=void 0),_t&256&&U.ctx.deactivate(P))return;const Y=_t&1&&A,nt=!Fs(P);let j;if(nt&&(j=Q&&Q.onVnodeBeforeUnmount)&&zn(j,U,P),_t&6)Qt(P.component,y,st);else{if(_t&128){P.suspense.unmount(y,st);return}Y&&Hi(P,null,U,"beforeUnmount"),_t&64?P.type.remove(P,U,y,Bt,st):$&&!$.hasOnce&&(q!==ve||lt>0&&lt&64)?it($,U,y,!1,!0):(q===ve&&lt&384||!X&&_t&16)&&it(K,U,y),st&&ne(P)}const yt=O!=null&&v==null;(nt&&(j=Q&&Q.onVnodeUnmounted)||Y||yt)&&je(()=>{j&&zn(j,U,P),Y&&Hi(P,null,U,"unmounted"),yt&&(P.el=null)},y)},ne=P=>{const{type:U,el:y,anchor:st,transition:X}=P,q=U===ve;if(q&&!X){re(y,st);return}if(U===No){E(P),X&&!X.persisted&&X.afterLeave&&X.afterLeave();return}const Q=q?Pl(P):P,at=()=>{q?f(y)&&re(y,st):s(y),X&&!X.persisted&&X.afterLeave&&X.afterLeave()};if(Q&&Q.shapeFlag&1&&X&&!X.persisted){const{leave:K,delayLeave:$}=X,_t=Q.el,lt=()=>K(_t,at);$?$(_t,at,lt):lt()}else at()},re=(P,U)=>{let y;for(;P!==U;)y=h(P),s(P),P=y;s(U)},Qt=(P,U,y)=>{const{bum:st,scope:X,job:q,subTree:Q,um:at,m:K,a:$}=P;zu(K),zu($),st&&Do(st),X.stop(),q?(q.flags|=8,kt(Q,P,U,y)):Q&&(Q.transition=P.vnode.transition,kt(Q,P,U,y)),at&&je(at,U);const _t=()=>{P.isUnmounted=!0};_t.flags=16,je(_t,U)},it=(P,U,y,st=!1,X=!1,q=0)=>{for(let Q=q;Q<P.length;Q++)kt(P[Q],U,y,st,X)},rt=P=>{if(P.shapeFlag&6)return rt(P.component.subTree);if(P.shapeFlag&128)return P.suspense.next();const U=h(P.anchor||P.el),y=U&&U[Vm];return y?h(y):U},bt=(P,U,y)=>{const st=P&&U._vnode?void 0:P&&P.component?P.component.uid:Ug();Nm(()=>{P==null?U._vnode&&kt(U._vnode,null,null,!0):_(U._vnode||null,P,U,null,null,null,y),U._vnode=P},st)},Bt={p:_,um:kt,m:Ct,r:ne,mt:V,mc:L,pc:G,pbc:S,n:rt,o:n};return{render:bt,hydrate:void 0,createApp:ug(bt)}}function Ba({type:n,props:t},e){return e==="svg"&&n==="foreignObject"||e==="mathml"&&n==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:e}function Vi({effect:n,job:t},e){e?(n.flags|=32,t.flags|=4):(n.flags&=-33,t.flags&=-5)}function Ag(n,t){return(!n||n&&!n.pendingBranch)&&t&&!t.persisted}function Cd(n,t,e=!1){const i=n.children,s=t.children;if(zt(i)&&zt(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=di(s[r]),a.el=o.el),!e&&a.patchFlag!==-2&&Cd(o,a)),a.type===xa&&(a.patchFlag===-1&&(a=s[r]=di(a)),a.el=o.el),a.type===Tn&&!a.el&&(a.el=o.el)}}function wg(n){const t=n.slice(),e=[0];let i,s,r,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(s=e[e.length-1],n[s]<c){t[i]=s,e.push(i);continue}for(r=0,o=e.length-1;r<o;)a=r+o>>1,n[e[a]]<c?r=a+1:o=a;c<n[e[r]]&&(r>0&&(t[i]=e[r-1]),e[r]=i)}}for(r=e.length,o=e[r-1];r-- >0;)e[r]=o,o=t[o];return e}function Pd(n){const t=n.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Pd(t)}function zu(n){if(n)for(let t=0;t<n.length;t++)n[t].flags|=8}function Sr(n){if(n.placeholder)return n.placeholder;const t=n.component;if(t)return Sr(t.subTree);const e=n.suspense;return e&&e.activeBranch?Sr(e.activeBranch):null}const Dd=n=>n.__isSuspense,Rg=Symbol("_deferredEnter");function Cg(n,t){t&&t.pendingBranch?zt(n)?t.effects.push(...n):t.effects.push(n):Um(n)}const ve=Symbol.for("v-fgt"),xa=Symbol.for("v-txt"),Tn=Symbol.for("v-cmt"),No=Symbol.for("v-stc"),_i=[];let dn=null;function wt(n=!1){_i.push(dn=n?null:[])}function Yc(){_i.pop(),dn=_i[_i.length-1]||null}let Pr=1;function ku(n,t=!1){Pr+=n,n<0&&dn&&t&&(dn.hasOnce=!0)}function Ld(n){return n.dynamicChildren=Pr>0?dn||ts:null,Yc(),Pr>0&&dn&&dn.push(n),n}function Lt(n,t,e,i,s,r){return Ld(et(n,t,e,i,s,r,!0))}function Hs(n,t,e,i,s){return Ld(Nn(n,t,e,i,s,!0))}function Ma(n){return n?n.__v_isVNode===!0:!1}function nr(n,t){return n.type===t.type&&n.key===t.key}const Id=({key:n})=>n??null,Fo=({ref:n,ref_key:t,ref_for:e})=>(typeof n=="number"&&(n=""+n),n!=null?Ae(n)||be(n)||qt(n)?{i:We,r:n,k:t,f:!!e}:n:null);function et(n,t=null,e=null,i=0,s=null,r=n===ve?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:t,key:t&&Id(t),ref:t&&Fo(t),scopeId:ld,slotScopeIds:null,children:e,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:We};return a?(Qo(l,e),r&128&&n.normalize(l)):e&&(l.shapeFlag|=Ae(e)?8:16),Pr>0&&!o&&dn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&dn.push(l),l}const Nn=Pg;function Pg(n,t=null,e=null,i=0,s=null,r=!1){if((!n||n===eg)&&(n=Tn),Ma(n)){const a=Vs(n,t,!0);return e&&Qo(a,e),Pr>0&&!r&&dn&&(a.shapeFlag&6?dn[dn.indexOf(n)]=a:dn.push(a)),a.patchFlag=-2,a}if(kg(n)&&(n=n.__vccOpts),t){t=Dg(t);let{class:a,style:l}=t;a&&!Ae(a)&&(t.class=gi(a)),me(l)&&(pa(l)&&!zt(l)&&(l=Le({},l)),t.style=is(l))}const o=Ae(n)?1:Dd(n)?128:ga(n)?64:me(n)?4:qt(n)?2:0;return et(n,t,e,i,s,o,r,!0)}function Dg(n){return n?pa(n)?Le({},n):Ed(n)?Le({},n[zd]||n):n:null}function Vs(n,t,e=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=n,c=t?Lg(s||{},t):s,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Id(c),ref:t&&t.ref?e&&r?zt(r)?r.concat(Fo(t)):[r,Fo(t)]:Fo(t):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:t&&n.type!==ve?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Vs(n.ssContent),ssFallback:n.ssFallback&&Vs(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return l&&i&&xr(u,l.clone(u)),u}function Pe(n=" ",t=0){return Nn(xa,null,n,t)}function Ud(n,t){const e=Nn(No,null,n);return e.staticCount=t,e}function Je(n="",t=!1){return t?(wt(),Hs(Tn,null,n)):Nn(Tn,null,n)}function Gn(n){return n==null||typeof n=="boolean"?Nn(Tn):zt(n)?Nn(ve,null,n.slice()):Ma(n)?di(n):Nn(xa,null,String(n))}function di(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Vs(n)}function Qo(n,t){let e=0;const{shapeFlag:i}=n;if(t==null)t=null;else if(zt(t))e=16;else if(typeof t=="object")if(i&65){const s=t.default;s&&(s._c&&(s._d=!1),Qo(n,s()),s._c&&(s._d=!0));return}else{e=32;const s=t._;!s&&!Ed(t)?t._ctx=We:s===3&&We&&(We.slots._===1?t._=1:(t._=2,n.patchFlag|=1024))}else if(qt(t)){if(i&65){Qo(n,{default:t});return}t={default:t,_ctx:We},e=32}else t=String(t),i&64?(e=16,t=[Pe(t)]):e=8;n.children=t,n.shapeFlag|=e}function Lg(...n){const t={};for(let e=0;e<n.length;e++){const i=n[e];for(const s in i)if(s==="class")t.class!==i.class&&(t.class=gi([t.class,i.class]));else if(s==="style")t.style=is([t.style,i.style]);else if(aa(s)){const r=t[s],o=i[s];o&&r!==o&&!(zt(r)&&r.includes(o))?t[s]=r?[].concat(r,o):o:o==null&&r==null&&!la(s)&&(t[s]=o)}else s!==""&&(t[s]=i[s])}return t}function zn(n,t,e,i=null){On(n,t,7,[e,i])}const Ig=_d();let Nd=0;function Ug(){return Nd}function Ng(n,t,e){const i=n.type,s=(t?t.appContext:n.appContext)||Ig,r={uid:Nd++,vnode:n,type:i,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ic(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Td(i,s),emitsOptions:vd(i,s),emit:null,emitted:null,propsDefaults:_e,inheritAttrs:i.inheritAttrs,ctx:_e,data:_e,props:_e,attrs:_e,slots:_e,refs:_e,setupState:_e,setupContext:null,suspense:e,suspenseId:e?e.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=hg.bind(null,r),n.ce&&n.ce(r),r}let Qe=null;const Fd=()=>Qe||We;let ta,Dr;{const n=fa(),t=(e,i)=>{let s;return(s=n[e])||(s=n[e]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};ta=t("__VUE_INSTANCE_SETTERS__",e=>Qe=e),Dr=t("__VUE_SSR_SETTERS__",e=>Lr=e)}const Gr=n=>{const t=Qe;return ta(n),n.scope.on(),()=>{n.scope.off(),ta(t)}},Hu=()=>{Qe&&Qe.scope.off(),ta(null)};function Od(n){return n.vnode.shapeFlag&4}let Lr=!1;function Fg(n,t=!1,e=!1){t&&Dr(t);const{props:i,children:s}=n.vnode,r=Od(n);vg(n,i,r,t),Sg(n,s,e||t);const o=r?Og(n,t):void 0;return t&&Dr(!1),o}function Og(n,t){const e=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,ig);const{setup:i}=e;if(i){Qn();const s=n.setupContext=i.length>1?zg(n):null,r=Gr(n),o=Vr(i,n,0,[n.props,s]),a=Ph(o);if(ti(),r(),(a||n.sp)&&!Fs(n)&&hd(n),a){if(o.then(Hu,Hu),t)return o.then(l=>{Dr(!0);try{Vu(n,l,t)}finally{Dr(!1)}}).catch(l=>{ma(l,n,0,void 0,!0),n.ssrRender=(c,u)=>u("<!---->")});n.asyncDep=o}else Vu(n,o)}else Bd(n)}function Vu(n,t,e){qt(t)?n.type.__ssrInlineRender?n.ssrRender=t:n.render=t:me(t)&&(n.setupState=nd(t)),Bd(n)}function Bd(n,t,e){const i=n.type;n.render||(n.render=i.render||Jn);{const s=Gr(n);Qn();try{sg(n)}finally{ti(),s()}}}const zd=Symbol(),Bg={get(n,t){return He(n,"get",""),t===zd?n:n[t]}};function zg(n){const t=e=>{n.exposed=e||{}};return{attrs:new Proxy(n.attrs,Bg),slots:n.slots,emit:n.emit,expose:t}}function ya(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(nd(Hc(n.exposed)),{get(t,e){if(e in t)return t[e];if(e in yr)return yr[e](n)},has(t,e){return e in t||e in yr}})):n.proxy}function kg(n){return qt(n)&&"__vccOpts"in n}const mi=(n,t)=>Cm(n,t,Lr),Hg="3.5.47";let Nl;const Gu=typeof window<"u"&&window.trustedTypes;if(Gu)try{Nl=Gu.createPolicy("vue",{createHTML:n=>n})}catch{}const kd=Nl?n=>Nl.createHTML(n):n=>n,Vg="http://www.w3.org/2000/svg",Gg="http://www.w3.org/1998/Math/MathML",fi=typeof document<"u"?document:null,Wu=fi&&fi.createElement("template"),Wg={insert:(n,t,e)=>{t.insertBefore(n,e||null)},remove:n=>{const t=n.parentNode;t&&t.removeChild(n)},createElement:(n,t,e,i)=>{const s=t==="svg"?fi.createElementNS(Vg,n):t==="mathml"?fi.createElementNS(Gg,n):e?fi.createElement(n,{is:e}):fi.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>fi.createTextNode(n),createComment:n=>fi.createComment(n),setText:(n,t)=>{n.nodeValue=t},setElementText:(n,t)=>{n.textContent=t},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>fi.querySelector(n),setScopeId(n,t){n.setAttribute(t,"")},insertStaticContent(n,t,e,i,s,r){const o=e?e.previousSibling:t.lastChild;if(s&&(s===r||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),e),!(s===r||!(s=s.nextSibling)););else{Wu.innerHTML=kd(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=Wu.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,e)}return[o?o.nextSibling:t.firstChild,e?e.previousSibling:t.lastChild]}},Xg=Symbol("_vtc");function qg(n,t,e){const i=n[Xg];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?n.removeAttribute("class"):e?n.setAttribute("class",t):n.className=t}const Xu=Symbol("_vod"),$g=Symbol("_vsh"),Yg=Symbol(""),jg=/(?:^|;)\s*display\s*:/;function Kg(n,t,e){const i=n.style,s=Ae(e);let r=!1;if(e&&!s){if(t)if(Ae(t))for(const o of t.split(";")){const a=o.slice(0,o.indexOf(":")).trim();e[a]==null&&dr(i,a,"")}else for(const o in t)e[o]==null&&dr(i,o,"");for(const o in e){o==="display"&&(r=!0);const a=e[o];a!=null?Jg(n,o,!Ae(t)&&t?t[o]:void 0,a)||dr(i,o,a):dr(i,o,"")}}else if(s){if(t!==e){const o=i[Yg];o&&(e+=";"+o),i.cssText=e,r=jg.test(e)}}else t&&n.removeAttribute("style");Xu in n&&((!s||t!==e)&&(n[Xu]=r?i.display:""),n[$g]&&(i.display="none"))}const Jr=/\s*!important$/;function dr(n,t,e){if(zt(e))e.forEach(i=>dr(n,t,i));else if(e==null&&(e=""),t.startsWith("--"))Jr.test(e)?n.setProperty(t,e.replace(Jr,""),"important"):n.setProperty(t,e);else{const i=Zg(n,t);Jr.test(e)?n.setProperty(us(i),e.replace(Jr,""),"important"):n[i]=e}}const qu=["Webkit","Moz","ms"],za={};function Zg(n,t){const e=za[t];if(e)return e;let i=Ln(t);if(i!=="filter"&&i in n)return za[t]=i;i=Ih(i);for(let s=0;s<qu.length;s++){const r=qu[s]+i;if(r in n)return za[t]=r}return t}function Jg(n,t,e,i){return n.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Ae(i)&&e===i}const $u="http://www.w3.org/1999/xlink";function Yu(n,t,e,i,s,r=tm(t)){i&&t.startsWith("xlink:")?e==null?n.removeAttributeNS($u,t.slice(6,t.length)):n.setAttributeNS($u,t,e):e==null||r&&!Nh(e)?n.removeAttribute(t):n.setAttribute(t,r?"":mn(e)?String(e):e)}function ju(n,t,e,i,s){if(t==="innerHTML"||t==="textContent"){e!=null&&(n[t]=t==="innerHTML"?kd(e):e);return}const r=n.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?n.getAttribute("value")||"":n.value,l=e==null?n.type==="checkbox"?"on":"":String(e);(a!==l||!("_value"in n))&&(n.value=l),e==null&&n.removeAttribute(t),n._value=e;return}let o=!1;if(e===""||e==null){const a=typeof n[t];a==="boolean"?e=Nh(e):e==null&&a==="string"?(e="",o=!0):a==="number"&&(e=0,o=!0)}try{n[t]=e}catch{}o&&n.removeAttribute(s||t)}function Ii(n,t,e,i){n.addEventListener(t,e,i)}function Qg(n,t,e,i){n.removeEventListener(t,e,i)}const Ku=Symbol("_vei");function t_(n,t,e,i,s=null){const r=n[Ku]||(n[Ku]={}),o=r[t];if(i&&o)o.value=i;else{const[a,l]=i_(t);if(i){const c=r[t]=o_(i,s);Ii(n,a,c,l)}else o&&(Qg(n,a,o,l),r[t]=void 0)}}const e_=/(Once|Passive|Capture)$/,n_=/^on:?(?:Once|Passive|Capture)$/;function i_(n){let t,e;for(;(e=n.match(e_))&&!n_.test(n);)t||(t={}),n=n.slice(0,n.length-e[1].length),t[e[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):us(n.slice(2)),t]}let ka=0;const s_=Promise.resolve(),r_=()=>ka||(s_.then(()=>ka=0),ka=Date.now());function o_(n,t){const e=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=e.attached)return;const s=e.value;if(zt(s)){const r=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{r.call(i),i._stopped=!0};const o=s.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const c=o[l];c&&On(c,t,5,a)}}else On(s,t,5,[i])};return e.value=n,e.attached=r_(),e}const Zu=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,a_=(n,t,e,i,s,r)=>{const o=s==="svg";t==="class"?qg(n,i,o):t==="style"?Kg(n,e,i):aa(t)?la(t)||t_(n,t,e,i,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):l_(n,t,i,o))?(ju(n,t,i),!n.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Yu(n,t,i,o,r,t!=="value")):n._isVueCE&&(c_(n,t)||n._def.__asyncLoader&&(/[A-Z]/.test(t)||!Ae(i)))?ju(n,Ln(t),i,r,t):(t==="true-value"?n._trueValue=i:t==="false-value"&&(n._falseValue=i),Yu(n,t,i,o))};function l_(n,t,e,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in n&&Zu(t)&&qt(e));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&n.tagName==="IFRAME"||t==="form"||t==="list"&&n.tagName==="INPUT"||t==="type"&&n.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Zu(t)&&Ae(e)?!1:t in n}function c_(n,t){const e=n._def.props;if(!e)return!1;const i=Ln(t);return Array.isArray(e)?e.some(s=>Ln(s)===i):Object.keys(e).some(s=>Ln(s)===i)}const Gs=n=>{const t=n.props["onUpdate:modelValue"]||!1;return zt(t)?e=>Do(t,e):t};function u_(n){n.target.composing=!0}function Ju(n){const t=n.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const $n=Symbol("_assign"),Qr=Symbol("_initialValue");function Ha(n,t,e){return t&&(n=n.trim()),e&&(n=Hr(n)),n}const Pi={created(n,{modifiers:{lazy:t,trim:e,number:i}},s){n.parentNode&&(n.type==="text"?n[Qr]=n.defaultValue.replace(/[\r\n]/g,""):n.type==="textarea"&&(n[Qr]=n.defaultValue.replace(/\r\n?/g,`
`))),n[$n]=Gs(s);const r=i||s.props&&s.props.type==="number";Ii(n,t?"change":"input",o=>{o.target.composing||n[$n](Ha(n.value,e,r))}),(e||r)&&Ii(n,"change",()=>{n.value=Ha(n.value,e,r)}),t||(Ii(n,"compositionstart",u_),Ii(n,"compositionend",Ju),Ii(n,"change",Ju))},mounted(n,{value:t,modifiers:{trim:e,number:i}}){const s=t??"",r=n[Qr];delete n[Qr],r!==void 0&&(n.type==="text"||n.type==="textarea")&&n.value!==r?n[$n](Ha(n.value,e,i)):n.value=s},beforeUpdate(n,{value:t,oldValue:e,modifiers:{lazy:i,trim:s,number:r}},o){if(n[$n]=Gs(o),n.composing)return;const a=(r||n.type==="number")&&!/^0\d/.test(n.value)?Hr(n.value):n.value,l=t??"";if(a===l)return;const c=n.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===n&&n.type!=="range"&&(i&&t===e||s&&n.value.trim()===l)||(n.value=l)}},Qu={deep:!0,created(n,t,e){n[$n]=Gs(e),Ii(n,"change",()=>{const i=n._modelValue,s=Ir(n),r=n.checked,o=n[$n];if(zt(i)){const a=Lc(i,s),l=a!==-1;if(r&&!l)o(i.concat(s));else if(!r&&l){const c=[...i];c.splice(a,1),o(c)}}else if(xi(i)){const a=new Set(i);r?a.add(s):a.delete(s),o(a)}else o(Hd(n,r))})},mounted:tf,beforeUpdate(n,t,e){n[$n]=Gs(e),tf(n,t,e)}};function tf(n,{value:t,oldValue:e},i){n._modelValue=t;let s;if(zt(t))s=Lc(t,i.props.value)>-1;else if(xi(t))s=t.has(i.props.value);else{if(t===e)return;s=Mi(t,Hd(n,!0))}n.checked!==s&&(n.checked=s)}const Oo={deep:!0,created(n,{value:t,modifiers:{number:e}},i){n._modelValue=t,Ii(n,"change",()=>{const s=Array.prototype.filter.call(n.options,l=>l.selected).map(l=>e?Hr(Ir(l)):Ir(l)),r=n.multiple,o=r?xi(n._modelValue)?new Set(s):s:s[0],a=n._pendingValue=[r,r?zt(o)?s.slice():s:o];try{n[$n](o)}finally{Vc(()=>{n._pendingValue===a&&(n._pendingValue=void 0)})}}),n[$n]=Gs(i)},mounted(n,{value:t,modifiers:{number:e}}){ef(n,t,e)},beforeUpdate(n,{value:t},e){n._modelValue=t,n[$n]=Gs(e)},updated(n,{value:t,modifiers:{number:e}}){const i=n._pendingValue;n._pendingValue=void 0,(!i||i[0]!==n.multiple||!f_(t,i[1],i[0]))&&ef(n,t,e)}};function f_(n,t,e){if(!e||zt(n))return Mi(n,t);if(xi(n)){if(n.size!==t.length)return!1;for(const i of t)if(!n.has(i))return!1;return!0}return!1}function ef(n,t,e=!1){const i=n.multiple,s=zt(t);if(!(i&&!s&&!xi(t))){for(let r=0,o=n.options.length;r<o;r++){const a=n.options[r],l=Ir(a);if(i)if(s){const c=typeof l;c==="string"||c==="number"?a.selected=t.some(u=>String(u)===String(l)):a.selected=Lc(t,l)>-1}else a.selected=t.has(l)||e&&typeof l=="string"&&t.has(Hr(l));else if(Mi(Ir(a),t)){n.selectedIndex!==r&&(n.selectedIndex=r);return}}!i&&n.selectedIndex!==-1&&(n.selectedIndex=-1)}}function Ir(n){return"_value"in n?n._value:n.value}function Hd(n,t){const e=t?"_trueValue":"_falseValue";return e in n?n[e]:t}const h_=["ctrl","shift","alt","meta"],d_={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,t)=>h_.some(e=>n[`${e}Key`]&&!t.includes(e))},En=(n,t)=>{if(!n)return n;const e=n._withMods||(n._withMods={}),i=t.join(".");return e[i]||(e[i]=((s,...r)=>{for(let o=0;o<t.length;o++){const a=d_[t[o]];if(a&&a(s,t))return}return n(s,...r)}))},p_=Le({patchProp:a_},Wg);let nf;function m_(){return nf||(nf=bg(p_))}const g_=((...n)=>{const t=m_().createApp(...n),{mount:e}=t;return t.mount=i=>{const s=v_(i);if(!s)return;const r=t._component;!qt(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=e(s,!1,__(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},t});function __(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function v_(n){return Ae(n)?document.querySelector(n):n}let Vd;const Sa=n=>Vd=n,Gd=Symbol();function Fl(n){return n&&typeof n=="object"&&Object.prototype.toString.call(n)==="[object Object]"&&typeof n.toJSON!="function"}var Er;(function(n){n.direct="direct",n.patchObject="patch object",n.patchFunction="patch function"})(Er||(Er={}));function x_(){const n=Bh(!0),t=n.run(()=>ze({}));let e=[],i=[];const s=Hc({install(r){Sa(s),s._a=r,r.provide(Gd,s),r.config.globalProperties.$pinia=s,i.forEach(o=>e.push(o)),i=[]},use(r){return this._a?e.push(r):i.push(r),this},_p:e,_a:null,_e:n,_s:new Map,state:t});return s}const Wd=()=>{};function sf(n,t,e,i=Wd){n.add(t);const s=()=>{n.delete(t)&&i()};return!e&&Uc()&&zh(s),s}function gs(n,...t){n.forEach(e=>{e(...t)})}const M_=n=>n(),rf=Symbol(),Va=Symbol();function Ol(n,t){n instanceof Map&&t instanceof Map?t.forEach((e,i)=>n.set(i,e)):n instanceof Set&&t instanceof Set&&t.forEach(n.add,n);for(const e in t){if(!t.hasOwnProperty(e))continue;const i=t[e],s=n[e];Fl(s)&&Fl(i)&&n.hasOwnProperty(e)&&!be(i)&&!Un(i)?n[e]=Ol(s,i):n[e]=i}return n}const y_=Symbol();function S_(n){return!Fl(n)||!Object.prototype.hasOwnProperty.call(n,y_)}const{assign:Di}=Object;function E_(n){return!!(be(n)&&n.effect)}function b_(n,t,e,i){const{state:s,actions:r,getters:o}=t,a=e.state.value[n];let l;function c(){a||(e.state.value[n]=s?s():{});const u=Tm(e.state.value[n]);return Di(u,r,Object.keys(o||{}).reduce((f,h)=>(f[h]=Hc(mi(()=>{Sa(e);const p=e._s.get(n);return o[h].call(p,p)})),f),{}))}return l=Xd(n,c,t,e,i,!0),l}function Xd(n,t,e={},i,s,r){let o;const a=Di({actions:{}},e),l={deep:!0};let c,u,f=new Set,h=new Set,p;const g=i.state.value[n];!r&&!g&&(i.state.value[n]={});let _;function m(L){let x;c=u=!1,typeof L=="function"?(L(i.state.value[n]),x={type:Er.patchFunction,storeId:n,events:p}):(Ol(i.state.value[n],L),x={type:Er.patchObject,payload:L,storeId:n,events:p});const S=_=Symbol();Vc().then(()=>{_===S&&(c=!0)}),u=!0,gs(f,x,i.state.value[n])}const d=r?function(){const{state:x}=e,S=x?x():{};this.$patch(I=>{Di(I,S)})}:Wd;function T(){o.stop(),f.clear(),h.clear(),i._s.delete(n)}const M=(L,x="")=>{if(rf in L)return L[Va]=x,L;const S=function(){Sa(i);const I=Array.from(arguments),H=new Set,W=new Set;function V(J){H.add(J)}function D(J){W.add(J)}gs(h,{args:I,name:S[Va],store:C,after:V,onError:D});let N;try{N=L.apply(this&&this.$id===n?this:C,I)}catch(J){throw gs(W,J),J}return N instanceof Promise?N.then(J=>(gs(H,J),J)).catch(J=>(gs(W,J),Promise.reject(J))):(gs(H,N),N)};return S[rf]=!0,S[Va]=x,S},E={_p:i,$id:n,$onAction:sf.bind(null,h),$patch:m,$reset:d,$subscribe(L,x={}){const S=sf(f,L,x.detached,()=>I()),I=o.run(()=>Lo(()=>i.state.value[n],H=>{(x.flush==="sync"?u:c)&&L({storeId:n,type:Er.direct,events:p},H)},Di({},l,x)));return S},$dispose:T},C=da(E);i._s.set(n,C);const R=(i._a&&i._a.runWithContext||M_)(()=>i._e.run(()=>(o=Bh()).run(()=>t({action:M}))));for(const L in R){const x=R[L];if(be(x)&&!E_(x)||Un(x))r||(g&&S_(x)&&(be(x)?x.value=g[L]:Ol(x,g[L])),i.state.value[n][L]=x);else if(typeof x=="function"){const S=M(x,L);R[L]=S,a.actions[L]=x}}return Di(C,R),Di(ie(C),R),Object.defineProperty(C,"$state",{get:()=>i.state.value[n],set:L=>{m(x=>{Di(x,L)})}}),i._p.forEach(L=>{Di(C,o.run(()=>L({store:C,app:i._a,pinia:i,options:a})))}),g&&r&&e.hydrate&&e.hydrate(C.$state,g),c=!0,u=!0,C}function T_(n,t,e){let i;const s=typeof t=="function";i=s?e:t;function r(o,a){const l=Om();return o=o||(l?vr(Gd,null):null),o&&Sa(o),o=Vd,o._s.has(n)||(s?Xd(n,t,i,o):b_(n,i,o)),o._s.get(n)}return r.$id=n,r}const ea=["草原","森林","沙漠","雪山","沼泽"],of=new WeakMap;function Bo(n){const t=of.get(n);if(t)return t;const e=[];for(let i=1;i<=110&&e.length<5;i++)for(let s=-i;s<=i;s++)for(const r of[-i,i]){const o=s*15+6,a=r*15+4,{h:l,biome:c}=n.sample(o,a);l<=40||!ea.includes(c)||e.some(u=>u.region===c)||[-1,1].some(u=>[-1,1].some(f=>Math.abs(n.sample(o+u,a+f).h-l)>1))||e.push({x:o,y:l+2,z:a,region:c})}return of.set(n,e),e}function qd(n,t,e,i){const s=r=>Math.hypot(e-r.x,i-r.z);return n.filter(r=>!t.includes(r.region)).sort((r,o)=>s(r)-s(o))[0]}const $d={x:0,z:0},Yd=()=>({target:"auto"});function jc(n){if(n===void 0)return Yd();if(!n||typeof n!="object")throw Error("地图标记损坏");const{target:t,flag:e}=n;if(!["auto","spawn","flag",...ea].includes(t))throw Error("地图目标损坏");if(e===void 0&&t!=="flag")return{target:t};if(!e||![e.x,e.z].every(i=>Number.isInteger(i)&&Math.abs(i)<=1e8))throw Error("地图标记坐标损坏");return{target:t,flag:{x:e.x,z:e.z}}}function jd(n,t,e,i){if(n.target==="spawn")return{...$d,name:"出生点"};if(n.target==="flag"&&n.flag)return{...n.flag,name:"我的旗帜"};const s=t.find(r=>r.region===n.target)??qd(t,e,i.x,i.z);return s&&{...s,name:s.region+"信标"}}function Kd(n,t){return Math.hypot(t.x+.5-n.x,t.z+.5-n.z)}function A_(n,t,e,i,s){const r=Kd(n,e),o=e.y===void 0?0:e.y-n.y,a=e.region&&!i.includes(e.region),l=a?Math.hypot(r,o)<=4:r<=2,c=Math.atan2(e.x+.5-n.x,n.z-e.z-.5)+t,u=Math.atan2(Math.sin(c),Math.cos(c)),f=Math.abs(u)<.16?"正前方":Math.abs(u)>2.75?"身后":u<0?"向左":"向右",h=Math.abs(o)>=2?(o>0?"上方 ":"下方 ")+Math.round(Math.abs(o))+" 格":"",p=l?a?s?"按 R 点亮":"还缺 1 枚星晶":"已抵达":[r<1?"":f,h].filter(Boolean).join(" · ");return{name:e.name,angle:u,range:Math.round(r),close:l,hint:p}}function w_(n,t,e,i){if(!t)return{x:n.x-128,z:n.z-128,width:256};const s=[$d,...e,...i?[i]:[]],r=[n.x,...s.map(h=>h.x+.5)],o=[n.z,...s.map(h=>h.z+.5)],a=Math.min(...r),l=Math.max(...r),c=Math.min(...o),u=Math.max(...o),f=Math.max(96,Math.ceil(Math.max(l-a,u-c)*1.23));return{x:(a+l-f)/2,z:(c+u-f)/2,width:f}}function af(n,t){return{x:(t.x-n.x)/n.width,z:(t.z-n.z)/n.width}}function R_(n,t,e){const i=s=>Math.min(1e8,Math.max(-1e8,Math.floor(s)));return{x:i(n.x+t*n.width),z:i(n.z+e*n.width)}}function de(n,t,e,i,s,r,o){return[n/16,t/16,e/16,i/16,s/16,r/16,o]}function zo(n,t){return n.map(e=>{let[i,s,r,o,a,l,c]=e;for(let u=0;u<t;u++)[i,r,o,l]=[r,1-o,l,1-i];return[i,s,r,o,a,l,c]})}const os={26:[de(1,0,1,15,9,15,26),de(1,9,1,15,10,15,9),de(1,10,1,15,13,15,18),de(7,7,15,9,11,16,14)],28:[de(3,0,3,13,2,13,9),de(4,2,4,12,11,12,28),de(3,11,3,13,13,13,9),de(7,13,6,9,16,10,13)],34:[de(7,0,7,9,9,9,5),de(6,9,6,10,12,10,34),de(7,12,7,9,14,9,32)],35:[de(6,0,6,10,16,10,5)],36:[de(0,0,0,16,16,3,36)],37:[de(0,0,0,16,8,16,18)],66:[de(0,12,0,16,15,16,18)],67:[de(2,7,2,14,9,14,18),de(2,9,2,14,16,4,5)]};for(const n of[66,67])for(const t of[2,12])for(const e of[2,12])os[n].push(de(t,0,e,t+2,n===66?12:7,e+2,5));for(let n=0;n<4;n++){os[46+n]=zo([de(0,0,0,16,8,16,18),de(0,8,0,16,16,8,18)],n);for(let t=0;t<2;t++){const e=50+n+4*t,i=(n+3*t)%4;os[e]=zo([de(0,0,0,16,16,2,36),de(12,12,2,14,14,4,14)],i),os[e+8]=zo([de(0,0,0,16,4,2,36),de(0,4,0,3,13,2,36),de(13,4,0,16,13,2,36),de(0,13,0,16,16,2,36),de(3,4,0,13,13,2,11)],i)}}const C_=Array.from({length:16},(n,t)=>{const e=os[35].slice();for(let i=0;i<4;i++)if(t&1<<i)for(const s of[5,12])e.push(...zo([de(7,s,0,9,s+3,6,35)],i));return e});function P_(n,t,e,i){const s=r=>r!==0&&r!==4&&r!==34;return C_[+s(n)+2*+s(t)+4*+s(e)+8*+s(i)]}const D_=n=>n>=50&&n<=65,L_=n=>(Math.round(n/(Math.PI/2))%4+4)%4;function Zd(n,t,e,i,s){return n===35?P_(s(t,e,i-1),s(t-1,e,i),s(t,e,i+1),s(t+1,e,i)):os[n]}const Oe=[];function $t(n,t,e,i=1){const s=n===4,r=[0,4,6,11,17].includes(n),o=n!==0&&!s;Oe[n]={id:n,name:t,color:e,hardness:i,solid:o,transparent:r,liquid:s,mineable:n>0&&!s,dropItem:n,texture:n,collisionType:o?"cube":"none",renderLayer:s?"water":r?"cutout":"solid"}}$t(0,"空气","ffffff");$t(1,"草地","92c94c",.45);$t(2,"泥土","a77047",.4);$t(3,"岩石","858797",1.6);$t(4,"水","36bdda");$t(5,"橡木","875235");$t(6,"橡树叶","4b9d41",.2);$t(7,"沙","f5d88f",.4);$t(8,"雪","eefaff",.35);$t(9,"松木","563a35");$t(10,"桦木","ede6ca");$t(11,"玻璃","b4ecff");$t(12,"煤矿","423e49",2);$t(13,"铁矿","dc9465",2);$t(14,"金矿","ffcb47",3);$t(15,"钻石矿","35eee8",4);$t(16,"星晶","ad70ff",3);$t(17,"松针","206953");$t(18,"木板","dba567");$t(19,"石砖","8a8e97");$t(20,"苔石","667c58");$t(21,"仙人掌","6fa340");$t(22,"砂砾","c9af90");$t(23,"冰","8cd8ff");$t(24,"黏土","ac765e");$t(25,"红砖","c7694a");$t(26,"木箱","bc7139");$t(27,"工作台","b87e47");$t(28,"灯笼","ffbe42");$t(29,"柳木","674835");$t(30,"砂岩","e2b978");$t(31,"白石","ddd4c6");$t(32,"琥珀","ff8e22");$t(34,"火把","ffb632");$t(35,"栅栏","ad8042");$t(36,"木门","90552b");$t(37,"木台阶","dfaf74");$t(38,"星光信标","6753b5");Oe[38].mineable=!1;$t(39,"星光砖","ffdb58");for(let n=46;n<=49;n++)$t(n,"木楼梯","c28c56");for(let n=50;n<=65;n++)$t(n,"木门","90552b");$t(66,"木桌","c88b4f");$t(67,"木椅","af7035");for(const n of Oe)!n||!os[n.id]||(n.transparent=!0,n.collisionType=n.id===34?"none":"compound",n.solid=n.id!==34,n.dropItem=n.id>=50&&n.id<=65?36:n.id>=46&&n.id<=49?46:n.id);const ko=n=>n>=40&&n<=45||!!Oe[n]&&Oe[n].dropItem===n&&n!==38,I_=["木棍","木镐","石镐","铁镐","斧头","铲子"],Be=n=>n?Oe[n]?.name||I_[n-40]:"";function Ne(n,t,e,i=!1){return{id:n,n:t,cost:e,bench:i}}const Ho=[...[5,9,10,29].map(n=>Ne(18,4,[[n,1]])),Ne(40,4,[[18,2]]),Ne(27,1,[[18,4]]),...[18,3,13].map((n,t)=>Ne(41+t,1,[[n,3],[40,2]],!0)),Ne(44,1,[[18,3],[40,2]],!0),Ne(45,1,[[18,1],[40,2]]),Ne(26,1,[[18,8]],!0),Ne(34,4,[[12,1],[40,1]]),Ne(11,3,[[7,3],[12,1]]),Ne(19,4,[[3,4]]),Ne(35,3,[[40,2],[18,4]],!0),Ne(36,1,[[18,6]],!0),Ne(28,1,[[34,1],[13,2]],!0),Ne(25,4,[[24,3],[12,1]]),Ne(37,2,[[18,3]]),Ne(46,4,[[18,6]],!0),Ne(66,1,[[18,3],[40,4]],!0),Ne(67,1,[[18,2],[40,3]],!0)];function Jd(n){const t=n==="创造"?[1,5,18,19,11,25,28,7,8]:[];return Array.from({length:36},(e,i)=>({id:t[i]||0,n:t[i]?64:0}))}function Ws(n,t=1){n.n-=t,n.n||(n.id=0)}function as(n,t,e=1){if(n.reduce((i,s)=>i+(!s.id||s.id===t?64-s.n:0),0)<e)return!1;for(const i of[t,0])for(const s of n)if(s.id===i){const r=Math.min(e,64-s.n);if(s.id=t,s.n+=r,e-=r,!e)return!0}return!1}function U_(n,t,e){if(t.bench&&!e)return"请先靠近工作台";const i=n.map(s=>({...s}));for(const[s,r]of t.cost){let o=r;for(const a of i)if(a.id===s&&o){const l=Math.min(o,a.n);Ws(a,l),o-=l}if(o)return"还缺 "+Be(s)+" × "+o}return as(i,t.id,t.n)?(n.splice(0,36,...i),"获得 "+Be(t.id)+" × "+t.n):"背包已满"}function lf(n,t,e,i=!1){if(t===e||!n[t]?.id||!n[e])return;const s=n[t],r=n[e];if(!r.id||s.id===r.id){const o=Math.min(i?Math.ceil(s.n/2):s.n,64-r.n);r.id=s.id,r.n+=o,Ws(s,o)}else i||(n[t]=r,n[e]=s)}function N_(n,t){const e=n===15||n===16?43:n===13||n===14?42:n===12?41:0,i=t>=41&&t<=43;if(e&&(!i||t<e))return 1/0;const s=i&&[3,12,13,14,15,16,19].includes(n)||t===44&&[5,9,10,18,29].includes(n)||t===45&&[1,2,7,8].includes(n);return Oe[n].hardness/(s?4:1)}function F_(n,t,e){const i=n.player;return{version:3,...n.ui.route.target!=="auto"||n.ui.route.flag?{route:jc(n.ui.route)}:{},kind:n.world.kind,chests:n.ui.chests.map(s=>({address:s.address,items:s.items.map(r=>({...r}))})),friends:Array.from(n.life.friends.values(),s=>({...s})),drops:n.sandbox.drops.snapshot(),id:t,name:e,updated:Date.now(),seed:n.world.seed,mode:n.ui.mode,bag:n.ui.bag.map(s=>({...s})),slot:n.ui.slot,flying:i.flying,position:i.p.toArray(),yaw:i.yaw,pitch:i.pitch,third:i.third,seconds:n.climate.seconds,weather:n.climate.weather,edits:Array.from(n.world.edits.values()),visited:[...n.ui.visited],beacons:[...n.ui.beacons],energy:n.ui.energy}}function O_(n,t){n.start(t.seed,t.mode,t.kind),n.ui.chests=t.chests.map(e=>({address:e.address,items:e.items.map(i=>({...i}))}));for(const e of t.friends)n.life.friends.set(e.home,{...e});for(const e of t.drops)n.sandbox.drops.add({...e});n.ui.bag=t.bag.map(e=>({...e})),n.ui.slot=t.slot,n.ui.visited=t.visited.slice(),n.ui.beacons=t.beacons.slice(),n.ui.energy=t.energy,n.ui.route=jc(t.route),n.player.flying=t.mode==="创造"&&t.flying===!0,n.player.p.fromArray(t.position),n.player.yaw=t.yaw,n.player.pitch=t.pitch,n.player.third=t.third,n.climate.seconds=t.seconds,n.climate.weather=t.weather;for(const e of t.edits)n.world.record([...e])}const yn=(n,t,e)=>Number.isInteger(n)&&n>=t&&n<=e;function Kc(n){if(n?.version===1&&(n={...n,version:2,drops:[]}),n?.version===2&&(n={...n,version:3,chests:[],friends:[],kind:"大陆"}),n?.version!==3)throw Error("存档版本不兼容");jc(n.route);const t=i=>i&&yn(i.id,0,67)&&ko(i.id)&&(i.id===0?i.n===0:!!Be(i.id)&&yn(i.n,1,64));if(!Array.isArray(n.chests)||!n.chests.every(i=>i&&/^-?\d+,\d+,-?\d+$/.test(i.address)&&Array.isArray(i.items)&&i.items.length===18&&i.items.every(t))||new Set(n.chests.map(i=>i.address)).size!==n.chests.length||!Array.isArray(n.friends)||!n.friends.every(i=>i&&/^-?\d+,-?\d+$/.test(i.home)&&yn(i.type,0,7)&&[i.x,i.y,i.z].every(s=>Number.isFinite(s)&&Math.abs(s)<1e8)&&yn(i.y,0,128)&&typeof i.follow=="boolean")||new Set(n.friends.map(i=>i.home)).size!==n.friends.length)throw Error("伙伴或木箱数据损坏");const e=i=>typeof i=="string"&&i.length>0&&i.length<=80;if(!Array.isArray(n.drops)||!n.drops.every(i=>i&&[i.x,i.y,i.z,i.delay].every(Number.isFinite)&&i.delay>=0&&i.delay<=2&&Math.abs(i.x)<1e8&&Math.abs(i.z)<1e8&&i.y>=0&&i.y<260&&yn(i.id,1,67)&&ko(i.id))||!["大陆","群岛","高原"].includes(n.kind)||!e(n.id)||!e(n.name)||!e(n.seed)||!["创造","探索","和平生存"].includes(n.mode)||!Array.isArray(n.position)||n.position.length!==3||!n.position.every(i=>Number.isFinite(i)&&Math.abs(i)<1e8)||n.position[1]<0||n.position[1]>256||![n.yaw,n.pitch,n.seconds,n.energy,n.updated].every(Number.isFinite)||typeof n.third!="boolean"||!e(n.weather)||!yn(n.slot,0,8)||!Array.isArray(n.bag)||n.bag.length!==36||!n.bag.every(i=>yn(i.id,0,67)&&ko(i.id)&&(i.id===0?i.n===0:Be(i.id)&&yn(i.n,1,64)))||!Array.isArray(n.edits)||!n.edits.every(i=>Array.isArray(i)&&i.length===4&&yn(i[0],-1e8,1e8)&&yn(i[1],0,127)&&yn(i[2],-1e8,1e8)&&yn(i[3],0,67)&&Oe[i[3]])||![n.visited,n.beacons].every(i=>Array.isArray(i)&&i.every(e)))throw Error("存档内容损坏");return n}let cf;async function Zc(n,t=!1){cf??=new Promise((i,s)=>{const r=indexedDB.open("block-planet",1);r.onupgradeneeded=()=>r.result.createObjectStore("worlds",{keyPath:"id"}),r.onerror=()=>s(r.error),r.onsuccess=()=>i(r.result)});const e=await cf;return new Promise((i,s)=>{const r=e.transaction("worlds",t?"readwrite":"readonly"),o=n(r.objectStore("worlds"));r.oncomplete=()=>i(o.result),r.onabort=()=>s(r.error),r.onerror=()=>s(r.error)})}const Qd=n=>Zc(t=>t.put(Kc(n)),!0),B_=n=>Zc(t=>t.delete(n),!0);async function z_(){return(await Zc(t=>t.getAll())).sort((t,e)=>e.updated-t.updated)}async function k_(n){const t=document.createElement("a");let e=new Blob([JSON.stringify(n)],{type:"application/json"});const i=typeof CompressionStream<"u";i&&(e=await new Response(e.stream().pipeThrough(new CompressionStream("gzip"))).blob()),t.href=URL.createObjectURL(e),t.download=n.name+(i?".planet.json.gz":".planet.json"),t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)}async function H_(n){if(n.size>32*1024*1024)throw Error("文件超过 32 MB");const t=new Uint8Array(await n.slice(0,2).arrayBuffer());let e=n.stream();t[0]===31&&t[1]===139&&(e=e.pipeThrough(new DecompressionStream("gzip")));const i=e.getReader(),s=new TextDecoder("utf-8",{fatal:!0});let r=0,o="";for(;;){const{value:l,done:c}=await i.read();if(c)break;if(r+=l.byteLength,r>32*1024*1024)throw await i.cancel(),Error("解压后超过 32 MB");o+=s.decode(l,{stream:!0})}const a=Kc(JSON.parse(o+s.decode()));await Qd({...a,id:crypto.randomUUID(),updated:Date.now()})}const uf={sensitivity:2,fov:68,cameraDistance:4.5,radius:5,shadows:!0,quality:1,volume:.25,third:!1};function tp(){try{return{...uf,...JSON.parse(localStorage.getItem("planet.config")||"{}")}}catch{return{...uf}}}let _s;function ep(n){if(!n||!window.AudioContext)return;_s??=new AudioContext;const t=_s.createOscillator(),e=_s.createGain();t.frequency.value=590,e.gain.value=n*.18,e.gain.exponentialRampToValueAtTime(1e-4,_s.currentTime+.16),t.connect(e).connect(_s.destination),t.start(),t.stop(_s.currentTime+.17)}const np=Math.sqrt(3),V_=.5*(np-1),ir=(3-np)/6,G_=1/3,kn=1/6,br=n=>Math.floor(n)|0,ff=new Float64Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,1,0,-1,0,0,1,0,-1,0,1,0,-1]),Ga=new Float64Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]);function W_(n=Math.random){const t=ip(n),e=new Float64Array(t).map(s=>ff[s%12*2]),i=new Float64Array(t).map(s=>ff[s%12*2+1]);return function(r,o){let a=0,l=0,c=0;const u=(r+o)*V_,f=br(r+u),h=br(o+u),p=(f+h)*ir,g=f-p,_=h-p,m=r-g,d=o-_;let T,M;m>d?(T=1,M=0):(T=0,M=1);const E=m-T+ir,C=d-M+ir,w=m-1+2*ir,R=d-1+2*ir,L=f&255,x=h&255;let S=.5-m*m-d*d;if(S>=0){const W=L+t[x],V=e[W],D=i[W];S*=S,a=S*S*(V*m+D*d)}let I=.5-E*E-C*C;if(I>=0){const W=L+T+t[x+M],V=e[W],D=i[W];I*=I,l=I*I*(V*E+D*C)}let H=.5-w*w-R*R;if(H>=0){const W=L+1+t[x+1],V=e[W],D=i[W];H*=H,c=H*H*(V*w+D*R)}return 70*(a+l+c)}}function hf(n=Math.random){const t=ip(n),e=new Float64Array(t).map(r=>Ga[r%12*3]),i=new Float64Array(t).map(r=>Ga[r%12*3+1]),s=new Float64Array(t).map(r=>Ga[r%12*3+2]);return function(o,a,l){let c,u,f,h;const p=(o+a+l)*G_,g=br(o+p),_=br(a+p),m=br(l+p),d=(g+_+m)*kn,T=g-d,M=_-d,E=m-d,C=o-T,w=a-M,R=l-E;let L,x,S,I,H,W;C>=w?w>=R?(L=1,x=0,S=0,I=1,H=1,W=0):C>=R?(L=1,x=0,S=0,I=1,H=0,W=1):(L=0,x=0,S=1,I=1,H=0,W=1):w<R?(L=0,x=0,S=1,I=0,H=1,W=1):C<R?(L=0,x=1,S=0,I=0,H=1,W=1):(L=0,x=1,S=0,I=1,H=1,W=0);const V=C-L+kn,D=w-x+kn,N=R-S+kn,J=C-I+2*kn,G=w-H+2*kn,pt=R-W+2*kn,xt=C-1+3*kn,Ct=w-1+3*kn,kt=R-1+3*kn,ne=g&255,re=_&255,Qt=m&255;let it=.6-C*C-w*w-R*R;if(it<0)c=0;else{const St=ne+t[re+t[Qt]];it*=it,c=it*it*(e[St]*C+i[St]*w+s[St]*R)}let rt=.6-V*V-D*D-N*N;if(rt<0)u=0;else{const St=ne+L+t[re+x+t[Qt+S]];rt*=rt,u=rt*rt*(e[St]*V+i[St]*D+s[St]*N)}let bt=.6-J*J-G*G-pt*pt;if(bt<0)f=0;else{const St=ne+I+t[re+H+t[Qt+W]];bt*=bt,f=bt*bt*(e[St]*J+i[St]*G+s[St]*pt)}let Bt=.6-xt*xt-Ct*Ct-kt*kt;if(Bt<0)h=0;else{const St=ne+1+t[re+1+t[Qt+1]];Bt*=Bt,h=Bt*Bt*(e[St]*xt+i[St]*Ct+s[St]*kt)}return 32*(c+u+f+h)}}function ip(n){const e=new Uint8Array(512);for(let i=0;i<512/2;i++)e[i]=i;for(let i=0;i<512/2-1;i++){const s=i+~~(n()*(256-i)),r=e[i];e[i]=e[s],e[s]=r}for(let i=256;i<512;i++)e[i]=e[i-256];return e}const Bl={base:45,sea:39,continent:17,ridge:27,detail:4,min:8,max:112};function Wa(n){return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),(n^n>>>16)>>>0}const to=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function X_(n,t="大陆"){let e=17;for(const p of n)e=Wa(e^p.charCodeAt(0));let i=e;const s=()=>Wa(++i)/4294967296,r=(p,g)=>Wa(e^Math.imul(p,73856093)^Math.imul(g,19349663)),o=W_(s),a=hf(s),l=hf(s),c=(p,g)=>o(p,g)*.66+o(2*p,2*g)*.24+o(4*p,4*g)*.1,u=Bl;function f(p,g){const _=p+11*o(p/91,g/91),m=g+13*o(p/88+7,g/88),d=to((Math.hypot(p,g)-9)/54),T=c(_/133+41,m/133),M=c(_/110,m/110+71),E=Math.abs(Math.sin((g+19+9*o(p/48,g/96)+20*d*o(p/104,g/118))/50))*50,C=Math.max(0,.56-Math.abs(o(_/83,m/83)))*2,w=u.base+d*((t==="群岛"?-8:t==="高原"?8:0)+c(_/(t==="群岛"?85:170),m/(t==="群岛"?85:170))*u.continent+C*C*u.ridge*to((.18-T)*2.6))+u.detail*c(p/31,g/31),R=to((E-3)/13),L=to((Math.hypot(p,g)-5)/9),x=Math.round(Math.max(u.min,Math.min(u.max,45*(1-L)+L*((u.sea-3+E*.35)*(1-R)+R*w)))),S=x<u.sea&&E>12?"海洋":x>62||T<-.44&&d>.7?"雪山":d>.6&&T>.24&&M<.1?"沙漠":x<44&&M>.29?"沼泽":M>.03&&d>.12?"森林":"草原",I=S==="雪山"?8:S==="沙漠"||x<=40?7:S==="沼泽"?20:1;return{h:x,biome:S,top:I}}function h(p,g,_,m){if(g<2)return 3;const d=a(p*.041,g*.062,_*.041);if(d>.52||Math.abs(d)<.065&&a(p*.065+30,g*.065,_*.065)>.52)return g<9?4:0;const T=l(p*.17,g*.23,_*.17);return d>.42&&T>.55?16:T>.68?g<13?15:g<22?14:g<36?13:12:T<-.73&&g<m-4?12:3}return{sample:f,hash:r,underground:h}}const Tr={草原:"#a7cc70",森林:"#468d5d",沼泽:"#709d88",沙漠:"#edc980",雪山:"#e6f4fd",海洋:"#439dc4"};function q_(n,t,e){const i=n.getContext("2d"),s=224,r=n.width/s,o=e.width/s,a=new Float32Array(s);for(let l=0;l<s;l++){let c=0;for(let u=0;u<s;u++){const f=t.sample(Math.floor(e.x+(u+.5)*o),Math.floor(e.z+(l+.5)*o)),h=f.h<Bl.sea,p=h?(Bl.sea-f.h)*-.025:((u?f.h-c:0)+(l?f.h-a[u]:0))*.07/Math.max(1,o),g=u*r,_=l*r;i.fillStyle=h?Tr.海洋:Tr[f.biome],i.fillRect(g,_,r,r),p&&(i.globalAlpha=Math.min(.27,Math.abs(p)),i.fillStyle=p>0?"#ffffde":"#102b45",i.fillRect(g,_,r,r),i.globalAlpha=1),c=a[u]=f.h}}i.fillStyle="#152e4125";for(let l=1;l<8;l++)i.fillRect(l*n.width/8,0,1,n.height),i.fillRect(0,l*n.height/8,n.width,1)}const Jc=T_("game",{state:()=>({mode:"创造",bag:Jd("创造"),slot:0,target:"",bench:!1,loading:0,chests:[],container:"",visited:[],beacons:[],energy:100,quest:"",route:Yd(),guide:void 0})}),$_={class:"atlas-backdrop"},Y_={class:"atlas",role:"dialog","aria-label":"探险地图"},j_={class:"chart"},K_={class:"toolbar"},Z_={class:"zoom"},J_=["aria-pressed"],Q_=["aria-pressed"],t0={class:"sheet"},e0={key:0,viewBox:"0 0 100 100",class:"path"},n0=["x1","y1","x2","y2"],i0=["x1","y1","x2","y2"],s0=["aria-label","title","aria-pressed","onClick"],r0={class:"scale"},o0={class:"legend"},a0={class:"guide"},l0={class:"progress"},c0={class:"cost"},u0=["aria-pressed","onClick"],f0={class:"distance"},h0={class:"status"},d0={class:"pair"},p0=["aria-pressed"],m0=["aria-pressed"],g0={class:"pair"},_0=["aria-pressed"],v0={class:"journal"},x0={class:"stamps"},M0={class:"summary"},y0={key:0},S0={key:1},E0=_a({__name:"Atlas",props:{terrain:{},player:{}},emits:["close"],setup(n,{emit:t}){const e=n,i=t,s=Jc(),r=ze(),o=ze(!0),a=[...Bo(e.terrain)].sort((C,w)=>ea.indexOf(C.region)-ea.indexOf(w.region)),l=e.player.p,c=mi(()=>w_(l,o.value,a,s.route.flag)),u=mi(()=>af(c.value,l)),f=mi(()=>jd(s.route,a,s.beacons,l)),h=mi(()=>s.bag.reduce((C,w)=>C+(w.id===16?w.n:0),0));km(()=>{r.value&&q_(r.value,e.terrain,c.value)});const p=C=>Math.floor(C.x)+", "+Math.floor(C.z),g=C=>af(c.value,{x:C.x+.5,z:C.z+.5}),_=C=>({left:C.x*100+"%",top:C.z*100+"%"}),m=C=>C.x>=0&&C.x<=1&&C.z>=0&&C.z<=1,d=mi(()=>[...a.map((C,w)=>({id:C.region,title:C.region+"信标",pos:g(C),icon:String(w+1),lit:s.beacons.includes(C.region),selected:f.value?.region===C.region})),{id:"spawn",title:"出生点",pos:g({x:0,z:0}),icon:"⌂",lit:!1,selected:s.route.target==="spawn"},...s.route.flag?[{id:"flag",title:"我的旗帜",pos:g(s.route.flag),icon:"⚑",lit:!1,selected:s.route.target==="flag"}]:[]].filter(C=>m(C.pos)));function T(C){const w=r.value.getBoundingClientRect();s.route={target:"flag",flag:R_(c.value,(C.clientX-w.left)/w.width,(C.clientY-w.top)/w.height)}}function M(){s.route={target:"flag",flag:{x:Math.floor(l.x),z:Math.floor(l.z)}}}function E(){s.route={target:s.route.target==="flag"?"auto":s.route.target}}return(C,w)=>(wt(),Lt("div",$_,[et("div",Y_,[et("div",j_,[et("div",K_,[w[6]||(w[6]=et("h3",null,"探险地图",-1)),et("div",Z_,[et("button",{"aria-pressed":o.value,onClick:w[0]||(w[0]=R=>o.value=!0)},"信标全览",8,J_),et("button",{"aria-pressed":!o.value,onClick:w[1]||(w[1]=R=>o.value=!1)},"周边 256 格",8,Q_)])]),et("div",t0,[et("canvas",{ref_key:"canvas",ref:r,width:"672",height:"672","aria-label":"地形，点击空白处插旗",onClick:T},null,512),f.value?(wt(),Lt("svg",e0,[et("line",{x1:u.value.x*100,y1:u.value.z*100,x2:g(f.value).x*100,y2:g(f.value).z*100,stroke:"#19354b","stroke-width":"1.15"},null,8,n0),et("line",{x1:u.value.x*100,y1:u.value.z*100,x2:g(f.value).x*100,y2:g(f.value).z*100,stroke:"#ffed86","stroke-width":".63","stroke-dasharray":"1.5 .9"},null,8,i0)])):Je("",!0),(wt(!0),Lt(ve,null,Pn(d.value,R=>(wt(),Lt("button",{key:R.id,class:gi(["marker",{lit:R.lit}]),style:is(_(R.pos)),"aria-label":"地图上的"+R.title,title:R.title,"aria-pressed":R.selected,onClick:L=>At(s).route.target=R.id},Ot(R.icon),15,s0))),128)),(wt(),Lt("svg",{viewBox:"0 0 24 24",class:"me",style:is({..._(u.value),transform:"translate(-50%, -50%) rotate("+-n.player.yaw+"rad)"})},[...w[7]||(w[7]=[et("path",{d:"M12 2 22 22 12 18 2 22Z",fill:"#ff6841",stroke:"#fff","stroke-width":"2"},null,-1)])],4)),w[8]||(w[8]=et("span",{class:"north"},"↑ 北",-1)),et("span",r0,Ot(Math.round(c.value.width/4))+" 格",1)]),et("div",o0,[(wt(!0),Lt(ve,null,Pn(At(Tr),(R,L)=>(wt(),Lt("span",{key:L,style:is({"--biome":R})},Ot(L),5))),128))]),w[9]||(w[9]=et("div",{class:"tip"},"橙色箭头是你 · 虚线仅指方向，不会绕开障碍",-1))]),et("div",a0,[et("div",l0,[w[10]||(w[10]=Pe(" 星光信标 ",-1)),et("strong",null,Ot(At(s).beacons.length)+" / "+Ot(At(a).length),1)]),et("div",c0,Ot(At(s).mode==="创造"?"靠近未亮的信标，按 R 免费点亮":"按 R 消耗 1 枚星晶 · 持有 "+h.value+" 枚"),1),(wt(!0),Lt(ve,null,Pn(At(a),(R,L)=>(wt(),Lt("button",{key:R.region,class:"site","aria-pressed":f.value?.region===R.region,onClick:x=>At(s).route.target=R.region},[et("span",{class:gi(["badge",{lit:At(s).beacons.includes(R.region)}])},Ot(L+1),3),Pe(" "+Ot(R.region)+" ",1),et("span",f0,Ot(Math.round(At(Kd)(At(l),R)))+" 格",1),et("span",h0,Ot(At(s).beacons.includes(R.region)?"已点亮":"未点亮"),1)],8,u0))),128)),et("div",d0,[et("button",{"aria-pressed":At(s).route.target==="auto",onClick:w[2]||(w[2]=R=>At(s).route.target="auto")}," 自动就近 ",8,p0),et("button",{"aria-pressed":At(s).route.target==="spawn",onClick:w[3]||(w[3]=R=>At(s).route.target="spawn")}," ⌂ 出生点 ",8,m0)]),et("div",g0,[et("button",{onClick:M},"在脚下插旗"),At(s).route.flag?(wt(),Lt(ve,{key:0},[et("button",{"aria-pressed":At(s).route.target==="flag",onClick:w[4]||(w[4]=R=>At(s).route.target="flag")}," 去旗帜 ",8,_0),et("button",{"aria-label":"清除旗帜",title:"清除旗帜",class:"clear",onClick:E},"×")],64)):Je("",!0)]),et("div",v0,[et("div",null," 探索足迹　"+Ot(Object.keys(At(Tr)).filter(R=>At(s).visited.includes(R)).length)+" / 6 ",1),et("div",x0,[(wt(!0),Lt(ve,null,Pn(At(Tr),(R,L)=>(wt(),Lt("span",{key:L,class:gi({seen:At(s).visited.includes(L)})},Ot(At(s).visited.includes(L)?"✓":"·")+" "+Ot(L),3))),128))])]),et("div",M0,[et("div",null,"当前位置　"+Ot(p(At(l))),1),f.value?(wt(),Lt("strong",y0,"→ "+Ot(f.value.name)+"　"+Ot(p(f.value)),1)):(wt(),Lt("strong",S0,"当前没有可追踪的信标")),w[11]||(w[11]=et("div",null,"点地图空白处插旗或移动已有旗帜",-1))]),et("button",{class:"back",onClick:w[5]||(w[5]=R=>i("close"))},"返回游戏　M")])])]))}}),sp=(n,t)=>{const e=n.__vccOpts||n;for(const[i,s]of t)e[i]=s;return e},b0=sp(E0,[["__scopeId","data-v-fa30e338"]]),T0={class:"portrait"},A0={viewBox:"0 0 100 140","aria-label":"探险者装备预览"},w0={key:0,transform:"rotate(-18 20 91)"},R0={key:0,fill:"#d7e8ef",d:"M4 62h32v8H4z"},C0=["fill"],P0=_a({__name:"Portrait",props:{id:{}},setup(n){return(t,e)=>(wt(),Lt("div",T0,[(wt(),Lt("svg",A0,[e[2]||(e[2]=Ud('<ellipse cx="50" cy="130" rx="40" ry="6" fill="#102234" data-v-7ae0431d></ellipse><path fill="#2f4c6a" d="M30 85h18v44H30zM52 85h18v44H52z" data-v-7ae0431d></path><path fill="#9e4e2c" d="M27 118h21v12H27zM52 118h21v12H52z" data-v-7ae0431d></path><path fill="#206570" d="M29 56h42v39H29z" data-v-7ae0431d></path><path fill="#31bfa8" d="M15 58h14v36H15zM71 58h14v36H71z" data-v-7ae0431d></path><path fill="#ffcf52" d="M27 55h46v9H27zM55 64h10v15H55z" data-v-7ae0431d></path><path fill="#ffbc8a" d="M28 18h44v37H28zM15 89h14v9H15zM71 89h14v9H71z" data-v-7ae0431d></path><path fill="#293444" d="M36 32h5v8h-5zM59 32h5v8h-5z" data-v-7ae0431d></path><path fill="#f46b29" d="M25 5h50v18H25z" data-v-7ae0431d></path><path fill="#ffb545" d="M21 19h58v6H21z" data-v-7ae0431d></path>',10)),n.id>=40&&n.id<=45?(wt(),Lt("g",w0,[e[0]||(e[0]=et("path",{fill:"#b97137",d:"M17 65h6v44h-6z"},null,-1)),n.id!==40?(wt(),Lt("path",R0)):Je("",!0)])):n.id?(wt(),Lt("g",{key:1,fill:"#"+At(Oe)[n.id].color},[...e[1]||(e[1]=[et("path",{d:"M5 82l14-7 14 7v17l-14 7-14-7z"},null,-1),et("path",{fill:"#fff4",d:"M5 82l14-7 14 7-14 7z"},null,-1),et("path",{fill:"#0003",d:"M19 89l14-7v17l-14 7z"},null,-1)])],8,C0)):Je("",!0)])),ng(t.$slots,"default",{},void 0),et("p",null,"主手 · "+Ot(At(Be)(n.id)||"空手"),1)]))}}),D0=sp(P0,[["__scopeId","data-v-7ae0431d"]]);function L0(n,t,e){let i=n.find(s=>s.address===t);if(!i){const s=Array.from({length:18},()=>({id:0,n:0}));e&&(as(s,16,1),as(s,34,4),as(s,13,3)),n.push({address:t,items:s}),i=n[n.length-1]}return i.items}function df(n,t){return!n.id||!as(t,n.id,n.n)?!1:(n.id=0,n.n=0,!0)}const I0={18:["a"],40:["a","a"],27:["aa","aa"],41:["aaa"," b "," b "],42:["aaa"," b "," b "],43:["aaa"," b "," b "],44:["aa","ab"," b"],45:["a ","bb"],26:["aaa","a a","aaa"],34:["a","b"],11:["aa","ab"],19:["aa","aa"],35:["bab","bab"],36:["aa","aa","aa"],28:["bab"],25:["ab","aa"],37:["aa","a "],46:["a  ","aa ","aaa"],66:["aaa","b b","b b"],67:["a  ","ab ","b b"]};function U0(n){const t=n.filter(r=>r.trim());if(!t.length)return"";const e=Math.min(...t.map(r=>r.search(/\S/))),i=Math.max(...t.map(r=>r.trimEnd().length));return n.slice(n.indexOf(t[0]),n.lastIndexOf(t.at(-1))+1).map(r=>r.slice(e,i)).join("/")}function rp(n,t){const e=Array(t*t).fill(0),i=I0[n.id];return i.length>t||i[0].length>t||n.bench&&t<3||i.forEach((s,r)=>[...s].forEach((o,a)=>{o!==" "&&(e[r*t+a]=n.cost[o==="a"?0:1][0])})),e}function pf(n,t){const e=[];for(let i=0;i<t;i++)e.push(n.slice(i*t,i*t+t).map(s=>s?String.fromCharCode(s+64):" ").join(""));return U0(e)}function N0(n,t){const e=pf(n,t);if(e)return Ho.find(i=>pf(rp(i,t),t)===e)}const F0={class:"bag"},O0={class:"grid"},B0=["onDragstart","onClick","onDrop","onContextmenu"],z0={key:0},k0={key:0},H0={key:1,class:"storage"},V0={class:"grid"},G0=["disabled","onClick"],W0={key:0},X0={key:2},q0={key:0,class:"craft"},$0=["onDrop","onClick","onContextmenu"],Y0={key:1},j0=["onClick"],K0=["onClick"],Z0=_a({__name:"Bag",props:{bag:{},chest:{},creative:{type:Boolean},bench:{type:Boolean},slot:{}},emits:["close","discard"],setup(n){const t=n,e=ze(""),i=ze("全部"),s=ze(""),r=ze(-1),o=_=>Be(_)?.includes(e.value)&&(i.value==="全部"||(i.value==="工具"?_>=40&&_<=45:!!Oe[_])),a=mi(()=>[...Oe.filter(_=>_.id&&ko(_.id)).map(_=>_.id),40,41,42,43,44,45].filter(o)),l=t.bench?3:2,c=ze(Array(l*l).fill(0)),u=mi(()=>N0(c.value,l));function f(_){const m=t.bag[r.value]?.id;m&&(c.value[_]=m),s.value=""}function h(_){const m=Ho[_];if(m.bench&&!t.bench){s.value="请先靠近工作台";return}c.value=rp(m,l);const d=m.cost.find(([T,M])=>t.bag.reduce((E,C)=>E+(C.id===T?C.n:0),0)<M);s.value=d?"还缺 "+Be(d[0]):"点击下方结果制作"}function p(){if(r.value<0||r.value===t.slot)return;const _=t.bag,m=_[t.slot];_[t.slot]=_[r.value],_[r.value]=m,r.value=-1}function g(_,m=!1){const d=t.bag;if(t.chest&&!m){d[_].n&&(s.value=df(d[_],t.chest)?"已存入":"箱子空间不足");return}const T=d.findIndex((M,E)=>E!==_&&(m?!M.id:E<9!=_<9&&(!M.id||M.id===d[_].id&&M.n<64)));T>=0&&lf(d,_,T,m)}return(_,m)=>(wt(),Lt("div",F0,[n.chest?Je("",!0):(wt(),Hs(D0,{key:0,id:n.bag[n.slot].id},{default:cd(()=>[et("button",{class:"equip",onDragover:m[0]||(m[0]=En(()=>{},["prevent"])),onDrop:p,onClick:p},"装备选中项",32)]),_:1},8,["id"])),et("div",null,[m[9]||(m[9]=et("h3",null,"探险背包",-1)),nn(et("input",{"onUpdate:modelValue":m[1]||(m[1]=d=>e.value=d),placeholder:"搜索物品"},null,512),[[Pi,e.value]]),nn(et("select",{"onUpdate:modelValue":m[2]||(m[2]=d=>i.value=d)},[...m[8]||(m[8]=[et("option",null,"全部",-1),et("option",null,"方块",-1),et("option",null,"工具",-1)])],512),[[Oo,i.value]]),et("div",O0,[(wt(!0),Lt(ve,null,Pn(n.bag,(d,T)=>(wt(),Lt("button",{key:T,draggable:"true",onDragstart:M=>r.value=T,onClick:[En(M=>n.chest?g(T):r.value=T,["exact"]),En(M=>g(T),["shift"])],onDragover:m[3]||(m[3]=En(()=>{},["prevent"])),onDrop:M=>At(lf)(n.bag,r.value,T),onContextmenu:En(M=>g(T,!0),["prevent"]),class:gi({dim:d.id&&!o(d.id),chosen:T===n.slot,source:r.value===T})},[Pe(Ot(At(Be)(d.id)),1),d.n?(wt(),Lt("small",z0,Ot(d.n),1)):Je("",!0)],42,B0))),128))]),n.chest?Je("",!0):(wt(),Lt("p",k0,"拖动换位 · 右键拆分 · Shift 点击快速移动")),!n.chest&&n.bag[n.slot].id?(wt(),Lt("button",{key:1,class:"sub",onClick:m[4]||(m[4]=d=>_.$emit("discard"))}," 丢弃 1 个"+Ot(At(Be)(n.bag[n.slot].id)),1)):Je("",!0),et("button",{onClick:m[5]||(m[5]=d=>_.$emit("close"))},"回到世界　E")]),n.chest?(wt(),Lt("div",H0,[et("h3",null,"木箱 · "+Ot(n.chest.filter(d=>d.id).length)+" / 18",1),et("p",null,Ot(s.value||"点击背包物品存入，点击箱内物品取回"),1),et("div",V0,[(wt(!0),Lt(ve,null,Pn(n.chest,(d,T)=>(wt(),Lt("button",{key:T,disabled:!d.n,onClick:M=>s.value=At(df)(d,n.bag)?"已取回":"背包空间不足"},[Pe(Ot(At(Be)(d.id)),1),d.n?(wt(),Lt("small",W0,Ot(d.n),1)):Je("",!0)],8,G0))),128))])])):(wt(),Lt("div",X0,[et("h3",null,Ot(n.creative?"创造物品库":n.bench?"工作台 · 3×3":"随身合成 · 2×2"),1),et("p",null,Ot(n.creative?"点击替换当前快捷格":s.value||"靠近工作台可解锁更多配方"),1),n.creative?Je("",!0):(wt(),Lt("div",q0,[et("div",{class:"pattern",style:is({gridTemplateColumns:"repeat("+At(l)+", 51px)"})},[(wt(!0),Lt(ve,null,Pn(c.value,(d,T)=>(wt(),Lt("button",{key:T,onDragover:m[6]||(m[6]=En(()=>{},["prevent"])),onDrop:M=>f(T),onClick:M=>f(T),onContextmenu:En(M=>c.value[T]=0,["prevent"])},Ot(At(Be)(d)),41,$0))),128))],4),u.value?(wt(),Lt("button",{key:0,onClick:m[7]||(m[7]=d=>s.value=At(U_)(n.bag,u.value,n.bench))},"制作 "+Ot(At(Be)(u.value.id))+" × "+Ot(u.value.n),1)):(wt(),Lt("p",Y0,"拖入材料或选择配方，右键清格"))])),et("div",{class:gi(["recipes",{short:!n.creative}])},[n.creative?(wt(!0),Lt(ve,{key:0},Pn(a.value,d=>(wt(),Lt("button",{key:d,onClick:T=>n.bag[n.slot]={id:d,n:64}},Ot(At(Be)(d)),9,j0))),128)):(wt(!0),Lt(ve,{key:1},Pn(At(Ho).filter(d=>o(d.id)),(d,T)=>(wt(),Lt("button",{key:T,onClick:M=>h(At(Ho).indexOf(d))},[Pe(Ot(At(Be)(d.id))+" × "+Ot(d.n)+"　"+Ot(d.bench?"⚒":""),1),m[10]||(m[10]=et("br",null,null,-1)),et("small",null,Ot(d.cost.map(([M,E])=>At(Be)(M)+" × "+E).join(" + ")),1)],8,K0))),128))],2)]))]))}});const Qc="180",J0=0,mf=1,Q0=2,tu=1,tv=2,ui=3,yi=0,tn=1,qn=2,Fi=0,Os=1,gf=2,_f=3,vf=4,ev=5,Ji=100,nv=101,iv=102,sv=103,rv=104,ov=200,av=201,lv=202,cv=203,zl=204,kl=205,uv=206,fv=207,hv=208,dv=209,pv=210,mv=211,gv=212,_v=213,vv=214,Hl=0,Vl=1,Gl=2,Xs=3,Wl=4,Xl=5,ql=6,$l=7,eu=0,xv=1,Mv=2,Oi=0,yv=1,Sv=2,Ev=3,bv=4,Tv=5,Av=6,wv=7,op=300,qs=301,$s=302,Yl=303,jl=304,Ea=306,Kl=1e3,es=1001,Zl=1002,rn=1003,Rv=1004,eo=1005,Yn=1006,Xa=1007,ns=1008,ei=1009,ap=1010,lp=1011,Ur=1012,nu=1013,ls=1014,jn=1015,Wr=1016,iu=1017,su=1018,Nr=1020,cp=35902,up=35899,fp=1021,hp=1022,Dn=1023,Fr=1026,Or=1027,ru=1028,ou=1029,dp=1030,au=1031,lu=1033,Vo=33776,Go=33777,Wo=33778,Xo=33779,Jl=35840,Ql=35841,tc=35842,ec=35843,nc=36196,ic=37492,sc=37496,rc=37808,oc=37809,ac=37810,lc=37811,cc=37812,uc=37813,fc=37814,hc=37815,dc=37816,pc=37817,mc=37818,gc=37819,_c=37820,vc=37821,xc=36492,Mc=36494,yc=36495,Sc=36283,Ec=36284,bc=36285,Tc=36286,Cv=3200,Pv=3201,pp=0,Dv=1,Ui="",fn="srgb",Ys="srgb-linear",na="linear",he="srgb",vs=7680,xf=519,Lv=512,Iv=513,Uv=514,mp=515,Nv=516,Fv=517,Ov=518,Bv=519,Mf=35044,yf="300 es",Kn=2e3,ia=2001;class Zs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sf=1234567;const Bs=Math.PI/180,Br=180/Math.PI;function Js(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function cu(n,t){return(n%t+t)%t}function zv(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function kv(n,t,e){return n!==t?(e-n)/(t-n):0}function Ar(n,t,e){return(1-e)*n+e*t}function Hv(n,t,e,i){return Ar(n,t,1-Math.exp(-e*i))}function Vv(n,t=1){return t-Math.abs(cu(n,t*2)-t)}function Gv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Wv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Xv(n,t){return n+Math.floor(Math.random()*(t-n+1))}function qv(n,t){return n+Math.random()*(t-n)}function $v(n){return n*(.5-Math.random())}function Yv(n){n!==void 0&&(Sf=n);let t=Sf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jv(n){return n*Bs}function Kv(n){return n*Br}function Zv(n){return(n&n-1)===0&&n!==0}function Jv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tx(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),f=r((t-i)/2),h=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*f,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Us(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ac={DEG2RAD:Bs,RAD2DEG:Br,generateUUID:Js,clamp:ee,euclideanModulo:cu,mapLinear:zv,inverseLerp:kv,lerp:Ar,damp:Hv,pingpong:Vv,smoothstep:Gv,smootherstep:Wv,randInt:Xv,randFloat:qv,randFloatSpread:$v,seededRandom:Yv,degToRad:jv,radToDeg:Kv,isPowerOfTwo:Zv,ceilPowerOfTwo:Jv,floorPowerOfTwo:Qv,setQuaternionFromProperEuler:tx,normalize:Ye,denormalize:Us};class le{constructor(t=0,e=0){le.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3];const h=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(f!==_||l!==h||c!==p||u!==g){let m=1-a;const d=l*h+c*p+u*g+f*_,T=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const C=Math.sqrt(M),w=Math.atan2(C,d*T);m=Math.sin(m*w)/C,a=Math.sin(a*w)/C}const E=a*T;if(l=l*m+h*E,c=c*m+p*E,u=u*m+g*E,f=f*m+_*E,m===1-a){const C=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=C,c*=C,u*=C,f*=C}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*f+l*p-c*h,t[e+1]=l*g+u*h+c*f-a*p,t[e+2]=c*g+u*p+a*h-l*f,t[e+3]=u*g-a*f-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),h=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"YZX":this._x=h*u*f+c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f-h*p*g;break;case"XZY":this._x=h*u*f-c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,i=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ef.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ef.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qa.copy(this).projectOnVector(t),this.sub(qa)}reflect(t){return this.sub(qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qa=new B,Ef=new Xr;class jt{constructor(t,e,i,s,r,o,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],g=i[8],_=s[0],m=s[3],d=s[6],T=s[1],M=s[4],E=s[7],C=s[2],w=s[5],R=s[8];return r[0]=o*_+a*T+l*C,r[3]=o*m+a*M+l*w,r[6]=o*d+a*E+l*R,r[1]=c*_+u*T+f*C,r[4]=c*m+u*M+f*w,r[7]=c*d+u*E+f*R,r[2]=h*_+p*T+g*C,r[5]=h*m+p*M+g*w,r[8]=h*d+p*E+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,h=a*l-u*r,p=c*r-o*l,g=e*f+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(s*c-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=h*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($a.makeScale(t,e)),this}rotate(t){return this.premultiply($a.makeRotation(-t)),this}translate(t,e){return this.premultiply($a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $a=new jt;function gp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ex(){const n=sa("canvas");return n.style.display="block",n}const bf={};function zr(n){n in bf||(bf[n]=!0,console.warn(n))}function nx(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Tf=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ix(){const n={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ys]:{primaries:t,whitePoint:i,transfer:na,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:i,transfer:he,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}const ae=ix();function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let xs;class sx{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{xs===void 0&&(xs=sa("canvas")),xs.width=t.width,xs.height=t.height;const s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=sa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vi(e[i]/255)*255):e[i]=vi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rx=0;class uu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ya(s[o].image)):r.push(Ya(s[o]))}else r=Ya(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ya(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ox=0;const ja=new B;class Xe extends Zs{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,i=es,s=es,r=Yn,o=ns,a=Dn,l=ei,c=Xe.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Js(),this.name="",this.source=new uu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ja).x}get height(){return this.source.getSize(ja).y}get depth(){return this.source.getSize(ja).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==op)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kl:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case Zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kl:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case Zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=op;Xe.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,i=0,s=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,E=(p+1)/2,C=(d+1)/2,w=(u+h)/4,R=(f+_)/4,L=(g+m)/4;return M>E&&M>C?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=R/i):E>C?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=w/s,r=L/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=R/r,s=L/r),this.set(i,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(f-_)/T,this.z=(h-u)/T,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ax extends Zs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Xe(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new uu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cs extends ax{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class _p extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class lx extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fs{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),no.copy(i.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),io.subVectors(this.max,sr),Ms.subVectors(t.a,sr),ys.subVectors(t.b,sr),Ss.subVectors(t.c,sr),bi.subVectors(ys,Ms),Ti.subVectors(Ss,ys),Gi.subVectors(Ms,Ss);let e=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-Gi.z,Gi.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,Gi.z,0,-Gi.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-Gi.y,Gi.x,0];return!Ka(e,Ms,ys,Ss,io)||(e=[1,0,0,0,1,0,0,0,1],!Ka(e,Ms,ys,Ss,io))?!1:(so.crossVectors(bi,Ti),e=[so.x,so.y,so.z],Ka(e,Ms,ys,Ss,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ri=[new B,new B,new B,new B,new B,new B,new B,new B],An=new B,no=new fs,Ms=new B,ys=new B,Ss=new B,bi=new B,Ti=new B,Gi=new B,sr=new B,io=new B,so=new B,Wi=new B;function Ka(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Wi.fromArray(n,r);const a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),u=i.dot(Wi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const cx=new fs,rr=new B,Za=new B;class hs{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):cx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);const e=rr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(rr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(Za)),this.expandByPoint(rr.copy(t.center).sub(Za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const oi=new B,Ja=new B,ro=new B,Ai=new B,Qa=new B,oo=new B,tl=new B;class fu{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ja.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(Ja);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ro),a=Ai.dot(this.direction),l=-Ai.dot(ro),c=Ai.lengthSq(),u=Math.abs(1-o*o);let f,h,p,g;if(u>0)if(f=o*l-a,h=o*a-l,g=r*u,f>=0)if(h>=-g)if(h<=g){const _=1/u;f*=_,h*=_,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ja).addScaledVector(ro,h),p}intersectSphere(t,e){oi.subVectors(t.center,this.origin);const i=oi.dot(this.direction),s=oi.dot(oi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,i,s,r){Qa.subVectors(e,t),oo.subVectors(i,t),tl.crossVectors(Qa,oo);let o=this.direction.dot(tl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,t);const l=a*this.direction.dot(oo.crossVectors(Ai,oo));if(l<0)return null;const c=a*this.direction.dot(Qa.cross(Ai));if(c<0||l+c>o)return null;const u=-a*Ai.dot(tl);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,i,s,r,o,a,l,c,u,f,h,p,g,_,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,f,h,p,g,_,m)}set(t,e,i,s,r,o,a,l,c,u,f,h,p,g,_,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const h=o*u,p=o*f,g=a*u,_=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=h-_*c,e[9]=-a*l,e[2]=_-h*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*u,p=l*f,g=c*u,_=c*f;e[0]=h+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=_+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*u,p=l*f,g=c*u,_=c*f;e[0]=h-_*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=_-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*u,p=o*f,g=a*u,_=a*f;e[0]=l*u,e[4]=g*c-p,e[8]=h*c+_,e[1]=l*f,e[5]=_*c+h,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-h*f,e[8]=g*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*f+g,e[10]=h-_*f}else if(t.order==="XZY"){const h=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+_,e[5]=o*u,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*u,e[10]=_*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ux,t,fx)}lookAt(t,e,i){const s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),wi.crossVectors(i,cn),wi.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),wi.crossVectors(i,cn)),wi.normalize(),ao.crossVectors(cn,wi),s[0]=wi.x,s[4]=ao.x,s[8]=cn.x,s[1]=wi.y,s[5]=ao.y,s[9]=cn.y,s[2]=wi.z,s[6]=ao.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],g=i[2],_=i[6],m=i[10],d=i[14],T=i[3],M=i[7],E=i[11],C=i[15],w=s[0],R=s[4],L=s[8],x=s[12],S=s[1],I=s[5],H=s[9],W=s[13],V=s[2],D=s[6],N=s[10],J=s[14],G=s[3],pt=s[7],xt=s[11],Ct=s[15];return r[0]=o*w+a*S+l*V+c*G,r[4]=o*R+a*I+l*D+c*pt,r[8]=o*L+a*H+l*N+c*xt,r[12]=o*x+a*W+l*J+c*Ct,r[1]=u*w+f*S+h*V+p*G,r[5]=u*R+f*I+h*D+p*pt,r[9]=u*L+f*H+h*N+p*xt,r[13]=u*x+f*W+h*J+p*Ct,r[2]=g*w+_*S+m*V+d*G,r[6]=g*R+_*I+m*D+d*pt,r[10]=g*L+_*H+m*N+d*xt,r[14]=g*x+_*W+m*J+d*Ct,r[3]=T*w+M*S+E*V+C*G,r[7]=T*R+M*I+E*D+C*pt,r[11]=T*L+M*H+E*N+C*xt,r[15]=T*x+M*W+E*J+C*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*l*f-s*c*f-r*a*h+i*c*h+s*a*p-i*l*p)+_*(+e*l*p-e*c*h+r*o*h-s*o*p+s*c*u-r*l*u)+m*(+e*c*f-e*a*p-r*o*f+i*o*p+r*a*u-i*c*u)+d*(-s*a*u-e*l*f+e*a*h+s*o*f-i*o*h+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],T=f*m*c-_*h*c+_*l*p-a*m*p-f*l*d+a*h*d,M=g*h*c-u*m*c-g*l*p+o*m*p+u*l*d-o*h*d,E=u*_*c-g*f*c+g*a*p-o*_*p-u*a*d+o*f*d,C=g*f*l-u*_*l-g*a*h+o*_*h+u*a*m-o*f*m,w=e*T+i*M+s*E+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return t[0]=T*R,t[1]=(_*h*r-f*m*r-_*s*p+i*m*p+f*s*d-i*h*d)*R,t[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*d+i*l*d)*R,t[3]=(f*l*r-a*h*r-f*s*c+i*h*c+a*s*p-i*l*p)*R,t[4]=M*R,t[5]=(u*m*r-g*h*r+g*s*p-e*m*p-u*s*d+e*h*d)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*R,t[7]=(o*h*r-u*l*r+u*s*c-e*h*c-o*s*p+e*l*p)*R,t[8]=E*R,t[9]=(g*f*r-u*_*r-g*i*p+e*_*p+u*i*d-e*f*d)*R,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*d+e*a*d)*R,t[11]=(u*a*r-o*f*r-u*i*c+e*f*c+o*i*p-e*a*p)*R,t[12]=C*R,t[13]=(u*_*s-g*f*s+g*i*h-e*_*h-u*i*m+e*f*m)*R,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*m-e*a*m)*R,t[15]=(o*f*s-u*a*s+u*i*l-e*f*l-o*i*h+e*a*h)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,h=r*c,p=r*u,g=r*f,_=o*u,m=o*f,d=a*f,T=l*c,M=l*u,E=l*f,C=i.x,w=i.y,R=i.z;return s[0]=(1-(_+d))*C,s[1]=(p+E)*C,s[2]=(g-M)*C,s[3]=0,s[4]=(p-E)*w,s[5]=(1-(h+d))*w,s[6]=(m+T)*w,s[7]=0,s[8]=(g+M)*R,s[9]=(m-T)*R,s[10]=(1-(h+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Es.set(s[0],s[1],s[2]).length();const o=Es.set(s[4],s[5],s[6]).length(),a=Es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wn.copy(this);const c=1/r,u=1/o,f=1/a;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=f,wn.elements[9]*=f,wn.elements[10]*=f,e.setFromRotationMatrix(wn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Kn,l=!1){const c=this.elements,u=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),p=(i+s)/(i-s);let g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Kn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ia)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Kn,l=!1){const c=this.elements,u=2/(e-t),f=2/(i-s),h=-(e+t)/(e-t),p=-(i+s)/(i-s);let g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Kn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===ia)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Es=new B,wn=new ce,ux=new B(0,0,0),fx=new B(1,1,1),wi=new B,ao=new B,cn=new B,wf=new ce,Rf=new Xr;class ni{constructor(t=0,e=0,i=0,s=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class vp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let hx=0;const Cf=new B,bs=new Xr,ai=new ce,lo=new B,or=new B,dx=new B,px=new Xr,Pf=new B(1,0,0),Df=new B(0,1,0),Lf=new B(0,0,1),If={type:"added"},mx={type:"removed"},Ts={type:"childadded",child:null},el={type:"childremoved",child:null};class De extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new B,e=new ni,i=new Xr,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new jt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Pf,t)}rotateY(t){return this.rotateOnAxis(Df,t)}rotateZ(t){return this.rotateOnAxis(Lf,t)}translateOnAxis(t,e){return Cf.copy(t).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pf,t)}translateY(t){return this.translateOnAxis(Df,t)}translateZ(t){return this.translateOnAxis(Lf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?lo.copy(t):lo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(or,lo,this.up):ai.lookAt(lo,or,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ai),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(If),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mx),el.child=t,this.dispatchEvent(el),el.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(If),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,dx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,px,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}De.DEFAULT_UP=new B(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new B,li=new B,nl=new B,ci=new B,As=new B,ws=new B,Uf=new B,il=new B,sl=new B,rl=new B,ol=new pe,al=new pe,ll=new pe;class bn{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Rn.subVectors(t,e),s.cross(Rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Rn.subVectors(s,e),li.subVectors(i,e),nl.subVectors(t,e);const o=Rn.dot(Rn),a=Rn.dot(li),l=Rn.dot(nl),c=li.dot(li),u=li.dot(nl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,p=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ol.setScalar(0),al.setScalar(0),ll.setScalar(0),ol.fromBufferAttribute(t,e),al.fromBufferAttribute(t,i),ll.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ol,r.x),o.addScaledVector(al,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(t,e,i,s){return Rn.subVectors(i,e),li.subVectors(t,e),Rn.cross(li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Rn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return bn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;As.subVectors(s,i),ws.subVectors(r,i),il.subVectors(t,i);const l=As.dot(il),c=ws.dot(il);if(l<=0&&c<=0)return e.copy(i);sl.subVectors(t,s);const u=As.dot(sl),f=ws.dot(sl);if(u>=0&&f<=u)return e.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(As,o);rl.subVectors(t,r);const p=As.dot(rl),g=ws.dot(rl);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(ws,a);const m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Uf.subVectors(r,s),a=(f-u)/(f-u+(p-g)),e.copy(s).addScaledVector(Uf,a);const d=1/(m+_+h);return o=_*d,a=h*d,e.copy(i).addScaledVector(As,o).addScaledVector(ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},co={h:0,s:0,l:0};function cl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=cu(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=cl(o,r,t+1/3),this.g=cl(o,r,t),this.b=cl(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){const i=xp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return ae.workingToColorSpace(Ge.copy(this),t),Math.round(ee(Ge.r*255,0,255))*65536+Math.round(ee(Ge.g*255,0,255))*256+Math.round(ee(Ge.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Ge.copy(this),e);const i=Ge.r,s=Ge.g,r=Ge.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=fn){ae.workingToColorSpace(Ge.copy(this),t);const e=Ge.r,i=Ge.g,s=Ge.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(co);const i=Ar(Ri.h,co.h,e),s=Ar(Ri.s,co.s,e),r=Ar(Ri.l,co.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new Zt;Zt.NAMES=xp;let gx=0;class ds extends Zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Os,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=kl,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(i.blending=this.blending),this.side!==yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zl&&(i.blendSrc=this.blendSrc),this.blendDst!==kl&&(i.blendDst=this.blendDst),this.blendEquation!==Ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class kr extends ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new B,uo=new le;let _x=0;class on{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_x++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Mf,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Us(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Us(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Us(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Us(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mf&&(t.usage=this.usage),t}}class Mp extends on{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class yp extends on{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class pn extends on{constructor(t,e,i){super(new Float32Array(t),e,i)}}let vx=0;const Sn=new ce,ul=new De,Rs=new B,un=new fs,ar=new fs,Fe=new B;class vn extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gp(t)?yp:Mp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,i){return Sn.makeTranslation(t,e,i),this.applyMatrix4(Sn),this}scale(t,e,i){return Sn.makeScale(t,e,i),this.applyMatrix4(Sn),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pn(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(un.min,ar.min),un.expandByPoint(Fe),Fe.addVectors(un.max,ar.max),un.expandByPoint(Fe)):(un.expandByPoint(ar.min),un.expandByPoint(ar.max))}un.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Fe.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(t,c),Fe.add(Rs)),s=Math.max(s,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new B,l[L]=new B;const c=new B,u=new B,f=new B,h=new le,p=new le,g=new le,_=new B,m=new B;function d(L,x,S){c.fromBufferAttribute(i,L),u.fromBufferAttribute(i,x),f.fromBufferAttribute(i,S),h.fromBufferAttribute(r,L),p.fromBufferAttribute(r,x),g.fromBufferAttribute(r,S),u.sub(c),f.sub(c),p.sub(h),g.sub(h);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),a[L].add(_),a[x].add(_),a[S].add(_),l[L].add(m),l[x].add(m),l[S].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let L=0,x=T.length;L<x;++L){const S=T[L],I=S.start,H=S.count;for(let W=I,V=I+H;W<V;W+=3)d(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const M=new B,E=new B,C=new B,w=new B;function R(L){C.fromBufferAttribute(s,L),w.copy(C);const x=a[L];M.copy(x),M.sub(C.multiplyScalar(C.dot(x))).normalize(),E.crossVectors(w,x);const I=E.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,I)}for(let L=0,x=T.length;L<x;++L){const S=T[L],I=S.start,H=S.count;for(let W=I,V=I+H;W<V;W+=3)R(t.getX(W+0)),R(t.getX(W+1)),R(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,u=new B,f=new B;if(t)for(let h=0,p=t.count;h<p;h+=3){const g=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let d=0;d<u;d++)h[g++]=c[p++]}return new on(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new vn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],p=t(h,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nf=new ce,Xi=new fu,fo=new hs,Ff=new B,ho=new B,po=new B,mo=new B,fl=new B,go=new B,Of=new B,_o=new B;class Ce extends De{constructor(t=new vn,e=new kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],f=r[l];u!==0&&(fl.fromBufferAttribute(f,t),o?go.addScaledVector(fl,u):go.addScaledVector(fl.sub(e),u))}e.add(go)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(fo.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(fo,Ff)===null||Xi.origin.distanceToSquared(Ff)>(t.far-t.near)**2))&&(Nf.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(Nf),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],d=o[m.materialIndex],T=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let E=T,C=M;E<C;E+=3){const w=a.getX(E),R=a.getX(E+1),L=a.getX(E+2);s=vo(this,d,t,i,c,u,f,w,R,L),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const T=a.getX(m),M=a.getX(m+1),E=a.getX(m+2);s=vo(this,o,t,i,c,u,f,T,M,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],d=o[m.materialIndex],T=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let E=T,C=M;E<C;E+=3){const w=E,R=E+1,L=E+2;s=vo(this,d,t,i,c,u,f,w,R,L),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const T=m,M=m+1,E=m+2;s=vo(this,o,t,i,c,u,f,T,M,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function xx(n,t,e,i,s,r,o,a){let l;if(t.side===tn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===yi,a),l===null)return null;_o.copy(a),_o.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(_o);return c<e.near||c>e.far?null:{distance:c,point:_o.clone(),object:n}}function vo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ho),n.getVertexPosition(l,po),n.getVertexPosition(c,mo);const u=xx(n,t,e,i,ho,po,mo,Of);if(u){const f=new B;bn.getBarycoord(Of,ho,po,mo,f),s&&(u.uv=bn.getInterpolatedAttribute(s,a,l,c,f,new le)),r&&(u.uv1=bn.getInterpolatedAttribute(r,a,l,c,f,new le)),o&&(u.normal=bn.getInterpolatedAttribute(o,a,l,c,f,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new B,materialIndex:0};bn.getNormal(ho,po,mo,h.normal),u.face=h,u.barycoord=f}return u}class _n extends vn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new pn(c,3)),this.setAttribute("normal",new pn(u,3)),this.setAttribute("uv",new pn(f,2));function g(_,m,d,T,M,E,C,w,R,L,x){const S=E/R,I=C/L,H=E/2,W=C/2,V=w/2,D=R+1,N=L+1;let J=0,G=0;const pt=new B;for(let xt=0;xt<N;xt++){const Ct=xt*I-W;for(let kt=0;kt<D;kt++){const ne=kt*S-H;pt[_]=ne*T,pt[m]=Ct*M,pt[d]=V,c.push(pt.x,pt.y,pt.z),pt[_]=0,pt[m]=0,pt[d]=w>0?1:-1,u.push(pt.x,pt.y,pt.z),f.push(kt/R),f.push(1-xt/L),J+=1}}for(let xt=0;xt<L;xt++)for(let Ct=0;Ct<R;Ct++){const kt=h+Ct+D*xt,ne=h+Ct+D*(xt+1),re=h+(Ct+1)+D*(xt+1),Qt=h+(Ct+1)+D*xt;l.push(kt,ne,Qt),l.push(ne,re,Qt),G+=6}a.addGroup(p,G,x),p+=G,h+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function js(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ke(n){const t={};for(let e=0;e<n.length;e++){const i=js(n[e]);for(const s in i)t[s]=i[s]}return t}function Mx(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Sp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const yx={clone:js,merge:Ke};var Sx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Si extends ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sx,this.fragmentShader=Ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=Mx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Ep extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new B,Bf=new le,zf=new le;class hn extends Ep{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Bf,zf),e.subVectors(zf,Bf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Bs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Cs=-90,Ps=1;class bx extends De{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(Cs,Ps,t,e);s.layers=this.layers,this.add(s);const r=new hn(Cs,Ps,t,e);r.layers=this.layers,this.add(r);const o=new hn(Cs,Ps,t,e);o.layers=this.layers,this.add(o);const a=new hn(Cs,Ps,t,e);a.layers=this.layers,this.add(a);const l=new hn(Cs,Ps,t,e);l.layers=this.layers,this.add(l);const c=new hn(Cs,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class bp extends Xe{constructor(t=[],e=qs,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Tx extends cs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new bp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _n(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Fi});r.uniforms.tEquirect.value=e;const o=new Ce(s,r),a=e.minFilter;return e.minFilter===ns&&(e.minFilter=Yn),new bx(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Zn extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ax={type:"move"};class hl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ax)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class hu{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=i}clone(){return new hu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class wx extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Rx extends Xe{constructor(t=null,e=1,i=1,s,r,o,a,l,c=rn,u=rn,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kf extends on{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ds=new ce,Hf=new ce,xo=[],Vf=new fs,Cx=new ce,lr=new Ce,cr=new hs;class ba extends Ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ds),Vf.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(Vf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ds),cr.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(i),t.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),Hf.multiplyMatrices(i,Ds),lr.matrixWorld=Hf,lr.raycast(t,xo);for(let o=0,a=xo.length;o<a;o++){const l=xo[o];l.instanceId=r,l.object=this,e.push(l)}xo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rx(new Float32Array(s*this.count),s,this.count,ru,jn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const dl=new B,Px=new B,Dx=new jt;class Ki{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=dl.subVectors(i,e).cross(Px.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(dl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Dx.getNormalMatrix(t),s=this.coplanarPoint(dl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new hs,Lx=new le(.5,.5),Mo=new B;class du{constructor(t=new Ki,e=new Ki,i=new Ki,s=new Ki,r=new Ki,o=new Ki){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Kn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],g=r[8],_=r[9],m=r[10],d=r[11],T=r[12],M=r[13],E=r[14],C=r[15];if(s[0].setComponents(c-o,p-u,d-g,C-T).normalize(),s[1].setComponents(c+o,p+u,d+g,C+T).normalize(),s[2].setComponents(c+a,p+f,d+_,C+M).normalize(),s[3].setComponents(c-a,p-f,d-_,C-M).normalize(),i)s[4].setComponents(l,h,m,E).normalize(),s[5].setComponents(c-l,p-h,d-m,C-E).normalize();else if(s[4].setComponents(c-l,p-h,d-m,C-E).normalize(),e===Kn)s[5].setComponents(c+l,p+h,d+m,C+E).normalize();else if(e===ia)s[5].setComponents(l,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);const e=Lx.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Mo.x=s.normal.x>0?t.max.x:t.min.x,Mo.y=s.normal.y>0?t.max.y:t.min.y,Mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Tp extends ds{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ra=new B,oa=new B,Gf=new ce,ur=new fu,yo=new hs,pl=new B,Wf=new B;class Ix extends De{constructor(t=new vn,e=new Tp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ra.fromBufferAttribute(e,s-1),oa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ra.distanceTo(oa);t.setAttribute("lineDistance",new pn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;Gf.copy(s).invert(),ur.copy(t.ray).applyMatrix4(Gf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){const d=u.getX(_),T=u.getX(_+1),M=So(this,t,ur,l,d,T,_);M&&e.push(M)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(p),d=So(this,t,ur,l,_,m,g-1);d&&e.push(d)}}else{const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){const d=So(this,t,ur,l,_,_+1,_);d&&e.push(d)}if(this.isLineLoop){const _=So(this,t,ur,l,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function So(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(ra.fromBufferAttribute(a,s),oa.fromBufferAttribute(a,r),e.distanceSqToSegment(ra,oa,pl,Wf)>i)return;pl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(pl);if(!(c<t.near||c>t.far))return{distance:c,point:Wf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Xf=new B,qf=new B;class Ux extends Ix{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Xf.fromBufferAttribute(e,s),qf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Xf.distanceTo(qf);t.setAttribute("lineDistance",new pn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ap extends ds{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const $f=new ce,wc=new fu,Eo=new hs,bo=new B;class Nx extends De{constructor(t=new vn,e=new Ap){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;$f.copy(s).invert(),wc.copy(t.ray).applyMatrix4($f);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=h,_=p;g<_;g++){const m=c.getX(g);bo.fromBufferAttribute(f,m),Yf(bo,m,l,s,t,e,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=h,_=p;g<_;g++)bo.fromBufferAttribute(f,g),Yf(bo,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yf(n,t,e,i,s,r,o){const a=wc.distanceSqToPoint(n);if(a<e){const l=new B;wc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Fx extends Xe{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wp extends Xe{constructor(t,e,i=ls,s,r,o,a=rn,l=rn,c,u=Fr,f=1){if(u!==Fr&&u!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new uu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Rp extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}const To=new B,Ao=new B,ml=new B,wo=new bn;class Ox extends vn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(Bs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),h={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:m,c:d}=wo;if(_.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),wo.getNormal(ml),f[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let T=0;T<3;T++){const M=(T+1)%3,E=f[T],C=f[M],w=wo[u[T]],R=wo[u[M]],L=`${E}_${C}`,x=`${C}_${E}`;x in h&&h[x]?(ml.dot(h[x].normal)<=r&&(p.push(w.x,w.y,w.z),p.push(R.x,R.y,R.z)),h[x]=null):L in h||(h[L]={index0:c[T],index1:c[M],normal:ml.clone()})}}for(const g in h)if(h[g]){const{index0:_,index1:m}=h[g];To.fromBufferAttribute(a,_),Ao.fromBufferAttribute(a,m),p.push(To.x,To.y,To.z),p.push(Ao.x,Ao.y,Ao.z)}this.setAttribute("position",new pn(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Ta extends vn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=t/a,h=e/l,p=[],g=[],_=[],m=[];for(let d=0;d<u;d++){const T=d*h-o;for(let M=0;M<c;M++){const E=M*f-r;g.push(E,-T,0),_.push(0,0,1),m.push(M/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let T=0;T<a;T++){const M=T+c*d,E=T+c*(d+1),C=T+1+c*(d+1),w=T+1+c*d;p.push(M,E,w),p.push(E,C,w)}this.setIndex(p),this.setAttribute("position",new pn(g,3)),this.setAttribute("normal",new pn(_,3)),this.setAttribute("uv",new pn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.width,t.height,t.widthSegments,t.heightSegments)}}class pu extends vn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new B,h=new B,p=[],g=[],_=[],m=[];for(let d=0;d<=i;d++){const T=[],M=d/i;let E=0;d===0&&o===0?E=.5/e:d===i&&l===Math.PI&&(E=-.5/e);for(let C=0;C<=e;C++){const w=C/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(w+E,1-M),T.push(c++)}u.push(T)}for(let d=0;d<i;d++)for(let T=0;T<e;T++){const M=u[d][T+1],E=u[d][T],C=u[d+1][T],w=u[d+1][T+1];(d!==0||o>0)&&p.push(M,E,w),(d!==i-1||l<Math.PI)&&p.push(E,C,w)}this.setIndex(p),this.setAttribute("position",new pn(g,3)),this.setAttribute("normal",new pn(_,3)),this.setAttribute("uv",new pn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pu(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qr extends ds{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pp,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bx extends ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zx extends ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Aa extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Cp extends Aa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const gl=new ce,jf=new B,Kf=new B;class Pp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new du,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;jf.setFromMatrixPosition(t.matrixWorld),e.position.copy(jf),Kf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kf),e.updateMatrixWorld(),gl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Zf=new ce,fr=new B,_l=new B;class kx extends Pp{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),fr.setFromMatrixPosition(t.matrixWorld),i.position.copy(fr),_l.copy(i.position),_l.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(_l),i.updateMatrixWorld(),s.makeTranslation(-fr.x,-fr.y,-fr.z),Zf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zf,i.coordinateSystem,i.reversedDepth)}}class Hx extends Aa{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new kx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Dp extends Ep{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Vx extends Pp{constructor(){super(new Dp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gx extends Aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Vx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Lp extends Aa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Wx extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Jf(n,t,e,i){const s=Xx(i);switch(e){case fp:return n*t;case ru:return n*t/s.components*s.byteLength;case ou:return n*t/s.components*s.byteLength;case dp:return n*t*2/s.components*s.byteLength;case au:return n*t*2/s.components*s.byteLength;case hp:return n*t*3/s.components*s.byteLength;case Dn:return n*t*4/s.components*s.byteLength;case lu:return n*t*4/s.components*s.byteLength;case Vo:case Go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ql:case ec:return Math.max(n,16)*Math.max(t,8)/4;case Jl:case tc:return Math.max(n,8)*Math.max(t,8)/2;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case xc:case Mc:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Sc:case Ec:return Math.ceil(n/4)*Math.ceil(t/4)*8;case bc:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xx(n){switch(n){case ei:case ap:return{byteLength:1,components:1};case Ur:case lp:case Wr:return{byteLength:2,components:1};case iu:case su:return{byteLength:2,components:4};case ls:case nu:case jn:return{byteLength:4,components:1};case cp:case up:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qc);function Ip(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function qx(n){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){const g=f[h],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,f[h]=_)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){const _=f[p];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,jx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,tM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,nM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,oM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,aM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,lM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,cM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,gM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_M=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,xM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,MM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,SM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,EM="gl_FragColor = linearToOutputTexel( gl_FragColor );",bM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,AM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,RM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,CM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,PM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,DM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,LM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,IM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,NM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,zM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,kM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,HM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,WM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,XM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$M=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,YM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,KM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ty=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ey=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ny=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ry=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ay=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,py=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,my=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,gy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,My=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Sy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,by=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ty=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Cy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Dy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Uy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ny=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Fy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,By=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ky=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Hy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$y=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Qy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,tS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,eS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,nS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,oS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,aS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,fS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,pS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_S=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,SS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ES=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,TS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kt={alphahash_fragment:$x,alphahash_pars_fragment:Yx,alphamap_fragment:jx,alphamap_pars_fragment:Kx,alphatest_fragment:Zx,alphatest_pars_fragment:Jx,aomap_fragment:Qx,aomap_pars_fragment:tM,batching_pars_vertex:eM,batching_vertex:nM,begin_vertex:iM,beginnormal_vertex:sM,bsdfs:rM,iridescence_fragment:oM,bumpmap_pars_fragment:aM,clipping_planes_fragment:lM,clipping_planes_pars_fragment:cM,clipping_planes_pars_vertex:uM,clipping_planes_vertex:fM,color_fragment:hM,color_pars_fragment:dM,color_pars_vertex:pM,color_vertex:mM,common:gM,cube_uv_reflection_fragment:_M,defaultnormal_vertex:vM,displacementmap_pars_vertex:xM,displacementmap_vertex:MM,emissivemap_fragment:yM,emissivemap_pars_fragment:SM,colorspace_fragment:EM,colorspace_pars_fragment:bM,envmap_fragment:TM,envmap_common_pars_fragment:AM,envmap_pars_fragment:wM,envmap_pars_vertex:RM,envmap_physical_pars_fragment:zM,envmap_vertex:CM,fog_vertex:PM,fog_pars_vertex:DM,fog_fragment:LM,fog_pars_fragment:IM,gradientmap_pars_fragment:UM,lightmap_pars_fragment:NM,lights_lambert_fragment:FM,lights_lambert_pars_fragment:OM,lights_pars_begin:BM,lights_toon_fragment:kM,lights_toon_pars_fragment:HM,lights_phong_fragment:VM,lights_phong_pars_fragment:GM,lights_physical_fragment:WM,lights_physical_pars_fragment:XM,lights_fragment_begin:qM,lights_fragment_maps:$M,lights_fragment_end:YM,logdepthbuf_fragment:jM,logdepthbuf_pars_fragment:KM,logdepthbuf_pars_vertex:ZM,logdepthbuf_vertex:JM,map_fragment:QM,map_pars_fragment:ty,map_particle_fragment:ey,map_particle_pars_fragment:ny,metalnessmap_fragment:iy,metalnessmap_pars_fragment:sy,morphinstance_vertex:ry,morphcolor_vertex:oy,morphnormal_vertex:ay,morphtarget_pars_vertex:ly,morphtarget_vertex:cy,normal_fragment_begin:uy,normal_fragment_maps:fy,normal_pars_fragment:hy,normal_pars_vertex:dy,normal_vertex:py,normalmap_pars_fragment:my,clearcoat_normal_fragment_begin:gy,clearcoat_normal_fragment_maps:_y,clearcoat_pars_fragment:vy,iridescence_pars_fragment:xy,opaque_fragment:My,packing:yy,premultiplied_alpha_fragment:Sy,project_vertex:Ey,dithering_fragment:by,dithering_pars_fragment:Ty,roughnessmap_fragment:Ay,roughnessmap_pars_fragment:wy,shadowmap_pars_fragment:Ry,shadowmap_pars_vertex:Cy,shadowmap_vertex:Py,shadowmask_pars_fragment:Dy,skinbase_vertex:Ly,skinning_pars_vertex:Iy,skinning_vertex:Uy,skinnormal_vertex:Ny,specularmap_fragment:Fy,specularmap_pars_fragment:Oy,tonemapping_fragment:By,tonemapping_pars_fragment:zy,transmission_fragment:ky,transmission_pars_fragment:Hy,uv_pars_fragment:Vy,uv_pars_vertex:Gy,uv_vertex:Wy,worldpos_vertex:Xy,background_vert:qy,background_frag:$y,backgroundCube_vert:Yy,backgroundCube_frag:jy,cube_vert:Ky,cube_frag:Zy,depth_vert:Jy,depth_frag:Qy,distanceRGBA_vert:tS,distanceRGBA_frag:eS,equirect_vert:nS,equirect_frag:iS,linedashed_vert:sS,linedashed_frag:rS,meshbasic_vert:oS,meshbasic_frag:aS,meshlambert_vert:lS,meshlambert_frag:cS,meshmatcap_vert:uS,meshmatcap_frag:fS,meshnormal_vert:hS,meshnormal_frag:dS,meshphong_vert:pS,meshphong_frag:mS,meshphysical_vert:gS,meshphysical_frag:_S,meshtoon_vert:vS,meshtoon_frag:xS,points_vert:MS,points_frag:yS,shadow_vert:SS,shadow_frag:ES,sprite_vert:bS,sprite_frag:TS},Mt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Wn={basic:{uniforms:Ke([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Ke([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Ke([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Ke([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Ke([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Ke([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Ke([Mt.points,Mt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Ke([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Ke([Mt.common,Mt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Ke([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Ke([Mt.sprite,Mt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Ke([Mt.common,Mt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Ke([Mt.lights,Mt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Wn.physical={uniforms:Ke([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const Ro={r:0,b:0,g:0},$i=new ni,AS=new ce;function wS(n,t,e,i,s,r,o){const a=new Zt(0);let l=r===!0?0:1,c,u,f=null,h=0,p=null;function g(M){let E=M.isScene===!0?M.background:null;return E&&E.isTexture&&(E=(M.backgroundBlurriness>0?e:t).get(E)),E}function _(M){let E=!1;const C=g(M);C===null?d(a,l):C&&C.isColor&&(d(C,1),E=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,E){const C=g(E);C&&(C.isCubeTexture||C.mapping===Ea)?(u===void 0&&(u=new Ce(new _n(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:js(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),$i.copy(E.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(AS.makeRotationFromEuler($i)),u.material.toneMapped=ae.getTransfer(C.colorSpace)!==he,(f!==C||h!==C.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=C,h=C.version,p=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Ce(new Ta(2,2),new Si({name:"BackgroundMaterial",uniforms:js(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=ae.getTransfer(C.colorSpace)!==he,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||h!==C.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=C,h=C.version,p=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,E){M.getRGB(Ro,Sp(n)),i.buffers.color.setClear(Ro.r,Ro.g,Ro.b,E,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),l=E,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(a,l)},render:_,addToRenderList:m,dispose:T}}function RS(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,o=!1;function a(S,I,H,W,V){let D=!1;const N=f(W,H,I);r!==N&&(r=N,c(r.object)),D=p(S,W,H,V),D&&g(S,W,H,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,E(S,I,H,W),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function f(S,I,H){const W=H.wireframe===!0;let V=i[S.id];V===void 0&&(V={},i[S.id]=V);let D=V[I.id];D===void 0&&(D={},V[I.id]=D);let N=D[W];return N===void 0&&(N=h(l()),D[W]=N),N}function h(S){const I=[],H=[],W=[];for(let V=0;V<e;V++)I[V]=0,H[V]=0,W[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:W,object:S,attributes:{},index:null}}function p(S,I,H,W){const V=r.attributes,D=I.attributes;let N=0;const J=H.getAttributes();for(const G in J)if(J[G].location>=0){const xt=V[G];let Ct=D[G];if(Ct===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(Ct=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(Ct=S.instanceColor)),xt===void 0||xt.attribute!==Ct||Ct&&xt.data!==Ct.data)return!0;N++}return r.attributesNum!==N||r.index!==W}function g(S,I,H,W){const V={},D=I.attributes;let N=0;const J=H.getAttributes();for(const G in J)if(J[G].location>=0){let xt=D[G];xt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(xt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(xt=S.instanceColor));const Ct={};Ct.attribute=xt,xt&&xt.data&&(Ct.data=xt.data),V[G]=Ct,N++}r.attributes=V,r.attributesNum=N,r.index=W}function _(){const S=r.newAttributes;for(let I=0,H=S.length;I<H;I++)S[I]=0}function m(S){d(S,0)}function d(S,I){const H=r.newAttributes,W=r.enabledAttributes,V=r.attributeDivisors;H[S]=1,W[S]===0&&(n.enableVertexAttribArray(S),W[S]=1),V[S]!==I&&(n.vertexAttribDivisor(S,I),V[S]=I)}function T(){const S=r.newAttributes,I=r.enabledAttributes;for(let H=0,W=I.length;H<W;H++)I[H]!==S[H]&&(n.disableVertexAttribArray(H),I[H]=0)}function M(S,I,H,W,V,D,N){N===!0?n.vertexAttribIPointer(S,I,H,V,D):n.vertexAttribPointer(S,I,H,W,V,D)}function E(S,I,H,W){_();const V=W.attributes,D=H.getAttributes(),N=I.defaultAttributeValues;for(const J in D){const G=D[J];if(G.location>=0){let pt=V[J];if(pt===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(pt=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(pt=S.instanceColor)),pt!==void 0){const xt=pt.normalized,Ct=pt.itemSize,kt=t.get(pt);if(kt===void 0)continue;const ne=kt.buffer,re=kt.type,Qt=kt.bytesPerElement,it=re===n.INT||re===n.UNSIGNED_INT||pt.gpuType===nu;if(pt.isInterleavedBufferAttribute){const rt=pt.data,bt=rt.stride,Bt=pt.offset;if(rt.isInstancedInterleavedBuffer){for(let St=0;St<G.locationSize;St++)d(G.location+St,rt.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let St=0;St<G.locationSize;St++)m(G.location+St);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let St=0;St<G.locationSize;St++)M(G.location+St,Ct/G.locationSize,re,xt,bt*Qt,(Bt+Ct/G.locationSize*St)*Qt,it)}else{if(pt.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)d(G.location+rt,pt.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let rt=0;rt<G.locationSize;rt++)m(G.location+rt);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let rt=0;rt<G.locationSize;rt++)M(G.location+rt,Ct/G.locationSize,re,xt,Ct*Qt,Ct/G.locationSize*rt*Qt,it)}}else if(N!==void 0){const xt=N[J];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(G.location,xt);break;case 3:n.vertexAttrib3fv(G.location,xt);break;case 4:n.vertexAttrib4fv(G.location,xt);break;default:n.vertexAttrib1fv(G.location,xt)}}}}T()}function C(){L();for(const S in i){const I=i[S];for(const H in I){const W=I[H];for(const V in W)u(W[V].object),delete W[V];delete I[H]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const I=i[S.id];for(const H in I){const W=I[H];for(const V in W)u(W[V].object),delete W[V];delete I[H]}delete i[S.id]}function R(S){for(const I in i){const H=i[I];if(H[S.id]===void 0)continue;const W=H[S.id];for(const V in W)u(W[V].object),delete W[V];delete H[S.id]}}function L(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:x,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function CS(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),e.update(u,i,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];e.update(p,i,1)}function l(c,u,f,h){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*h[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function PS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Dn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const L=R===Wr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ei&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==jn&&!L)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:E,vertexTextures:C,maxSamples:w}}function DS(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Ki,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||s;return s=h,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){const g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const T=r?0:i,M=T*4;let E=d.clippingState||null;l.value=E,E=u(g,h,M,p);for(let C=0;C!==M;++C)E[C]=e[C];d.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,p,g){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const d=p+_*4,T=h.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,E=p;M!==_;++M,E+=4)o.copy(f[M]).applyMatrix4(T,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function LS(n){let t=new WeakMap;function e(o,a){return a===Yl?o.mapping=qs:a===jl&&(o.mapping=$s),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Yl||a===jl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Tx(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Ns=4,Qf=[.125,.215,.35,.446,.526,.582],Qi=20,vl=new Dp,th=new Zt;let xl=null,Ml=0,yl=0,Sl=!1;const Zi=(1+Math.sqrt(5))/2,Ls=1/Zi,eh=[new B(-Zi,Ls,0),new B(Zi,Ls,0),new B(-Ls,0,Zi),new B(Ls,0,Zi),new B(0,Zi,-Ls),new B(0,Zi,Ls),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],IS=new B;class nh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=IS}=r;xl=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xl,Ml,yl),this._renderer.xr.enabled=Sl,t.scissorTest=!1,Co(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xl=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:Wr,format:Dn,colorSpace:Ys,depthBuffer:!1},s=ih(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=US(r)),this._blurMaterial=NS(r,t,e)}return s}_compileMaterial(t){const e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,vl)}_sceneToCubeUV(t,e,i,s,r){const l=new hn(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(th),f.toneMapping=Oi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const _=new kr({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new Ce(new _n,_);let d=!1;const T=t.background;T?T.isColor&&(_.color.copy(T),t.background=null,d=!0):(_.color.copy(th),d=!0);for(let M=0;M<6;M++){const E=M%3;E===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):E===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));const C=this._cubeSize;Co(s,E*C,M>2?C:0,C,C),f.setRenderTarget(s),d&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=h,t.background=T}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===qs||t.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Co(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,vl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=eh[(s-r-1)%eh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Ce(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Qi;m>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qi}`);const d=[];let T=0;for(let R=0;R<Qi;++R){const L=R/_,x=Math.exp(-L*L/2);d.push(x),R===0?T+=x:R<m&&(T+=2*x)}for(let R=0;R<d.length;R++)d[R]=d[R]/T;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-i;const E=this._sizeLods[s],C=3*E*(s>M-Ns?s-M+Ns:0),w=4*(this._cubeSize-E);Co(e,C,w,3*E,2*E),l.setRenderTarget(e),l.render(f,vl)}}function US(n){const t=[],e=[],i=[];let s=n;const r=n-Ns+1+Qf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ns?l=Qf[o-n+Ns-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,_=3,m=2,d=1,T=new Float32Array(_*g*p),M=new Float32Array(m*g*p),E=new Float32Array(d*g*p);for(let w=0;w<p;w++){const R=w%3*2/3-1,L=w>2?0:-1,x=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];T.set(x,_*g*w),M.set(h,m*g*w);const S=[w,w,w,w,w,w];E.set(S,d*g*w)}const C=new vn;C.setAttribute("position",new on(T,_)),C.setAttribute("uv",new on(M,m)),C.setAttribute("faceIndex",new on(E,d)),t.push(C),s>Ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ih(n,t,e){const i=new cs(n,t,e);return i.texture.mapping=Ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Co(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function NS(n,t,e){const i=new Float32Array(Qi),s=new B(0,1,0);return new Si({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function sh(){return new Si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function rh(){return new Si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function mu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function FS(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Yl||l===jl,u=l===qs||l===$s;if(c||u){let f=t.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new nh(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new nh(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function OS(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function BS(n,t,e,i){const s={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];const p=r.get(h);p&&(t.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(f){const h=f.attributes;for(const p in h)t.update(h[p],n.ARRAY_BUFFER)}function c(f){const h=[],p=f.index,g=f.attributes.position;let _=0;if(p!==null){const T=p.array;_=p.version;for(let M=0,E=T.length;M<E;M+=3){const C=T[M+0],w=T[M+1],R=T[M+2];h.push(C,w,w,R,R,C)}}else if(g!==void 0){const T=g.array;_=g.version;for(let M=0,E=T.length/3-1;M<E;M+=3){const C=M+0,w=M+1,R=M+2;h.push(C,w,w,R,R,C)}}else return;const m=new(gp(h)?yp:Mp)(h,1);m.version=_;const d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){const h=r.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function zS(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,p){n.drawElements(i,p,r,h*o),e.update(p,i,1)}function c(h,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,h*o,g),e.update(p,i,g))}function u(h,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function f(h,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)c(h[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,_,0,g);let d=0;for(let T=0;T<g;T++)d+=p[T]*_[T];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function kS(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function HS(n,t,e){const i=new WeakMap,s=new pe;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let x=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",x)};h!==void 0&&h.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let E=a.attributes.position.count*M,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const w=new Float32Array(E*C*4*f),R=new _p(w,E,C,f);R.type=jn,R.needsUpdate=!0;const L=M*4;for(let S=0;S<f;S++){const I=m[S],H=d[S],W=T[S],V=E*C*4*S;for(let D=0;D<I.count;D++){const N=D*L;p===!0&&(s.fromBufferAttribute(I,D),w[V+N+0]=s.x,w[V+N+1]=s.y,w[V+N+2]=s.z,w[V+N+3]=0),g===!0&&(s.fromBufferAttribute(H,D),w[V+N+4]=s.x,w[V+N+5]=s.y,w[V+N+6]=s.z,w[V+N+7]=0),_===!0&&(s.fromBufferAttribute(W,D),w[V+N+8]=s.x,w[V+N+9]=s.y,w[V+N+10]=s.z,w[V+N+11]=W.itemSize===4?s.w:1)}}h={count:f,texture:R,size:new le(E,C)},i.set(a,h),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function VS(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Up=new Xe,oh=new wp(1,1),Np=new _p,Fp=new lx,Op=new bp,ah=[],lh=[],ch=new Float32Array(16),uh=new Float32Array(9),fh=new Float32Array(4);function Qs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=ah[s];if(r===void 0&&(r=new Float32Array(s),ah[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ue(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wa(n,t){let e=lh[t];e===void 0&&(e=new Int32Array(t),lh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function GS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function WS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),Ue(e,t)}}function XS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),Ue(e,t)}}function qS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),Ue(e,t)}}function $S(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ie(e,i))return;fh.set(i),n.uniformMatrix2fv(this.addr,!1,fh),Ue(e,i)}}function YS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ie(e,i))return;uh.set(i),n.uniformMatrix3fv(this.addr,!1,uh),Ue(e,i)}}function jS(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ie(e,i))return;ch.set(i),n.uniformMatrix4fv(this.addr,!1,ch),Ue(e,i)}}function KS(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ZS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),Ue(e,t)}}function JS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),Ue(e,t)}}function QS(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),Ue(e,t)}}function tE(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function eE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),Ue(e,t)}}function nE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),Ue(e,t)}}function iE(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),Ue(e,t)}}function sE(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(oh.compareFunction=mp,r=oh):r=Up,e.setTexture2D(t||r,s)}function rE(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Fp,s)}function oE(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Op,s)}function aE(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Np,s)}function lE(n){switch(n){case 5126:return GS;case 35664:return WS;case 35665:return XS;case 35666:return qS;case 35674:return $S;case 35675:return YS;case 35676:return jS;case 5124:case 35670:return KS;case 35667:case 35671:return ZS;case 35668:case 35672:return JS;case 35669:case 35673:return QS;case 5125:return tE;case 36294:return eE;case 36295:return nE;case 36296:return iE;case 35678:case 36198:case 36298:case 36306:case 35682:return sE;case 35679:case 36299:case 36307:return rE;case 35680:case 36300:case 36308:case 36293:return oE;case 36289:case 36303:case 36311:case 36292:return aE}}function cE(n,t){n.uniform1fv(this.addr,t)}function uE(n,t){const e=Qs(t,this.size,2);n.uniform2fv(this.addr,e)}function fE(n,t){const e=Qs(t,this.size,3);n.uniform3fv(this.addr,e)}function hE(n,t){const e=Qs(t,this.size,4);n.uniform4fv(this.addr,e)}function dE(n,t){const e=Qs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function pE(n,t){const e=Qs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function mE(n,t){const e=Qs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function gE(n,t){n.uniform1iv(this.addr,t)}function _E(n,t){n.uniform2iv(this.addr,t)}function vE(n,t){n.uniform3iv(this.addr,t)}function xE(n,t){n.uniform4iv(this.addr,t)}function ME(n,t){n.uniform1uiv(this.addr,t)}function yE(n,t){n.uniform2uiv(this.addr,t)}function SE(n,t){n.uniform3uiv(this.addr,t)}function EE(n,t){n.uniform4uiv(this.addr,t)}function bE(n,t,e){const i=this.cache,s=t.length,r=wa(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Up,r[o])}function TE(n,t,e){const i=this.cache,s=t.length,r=wa(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Fp,r[o])}function AE(n,t,e){const i=this.cache,s=t.length,r=wa(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Op,r[o])}function wE(n,t,e){const i=this.cache,s=t.length,r=wa(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Np,r[o])}function RE(n){switch(n){case 5126:return cE;case 35664:return uE;case 35665:return fE;case 35666:return hE;case 35674:return dE;case 35675:return pE;case 35676:return mE;case 5124:case 35670:return gE;case 35667:case 35671:return _E;case 35668:case 35672:return vE;case 35669:case 35673:return xE;case 5125:return ME;case 36294:return yE;case 36295:return SE;case 36296:return EE;case 35678:case 36198:case 36298:case 36306:case 35682:return bE;case 35679:case 36299:case 36307:return TE;case 35680:case 36300:case 36308:case 36293:return AE;case 36289:case 36303:case 36311:case 36292:return wE}}class CE{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=lE(e.type)}}class PE{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=RE(e.type)}}class DE{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const El=/(\w+)(\])?(\[|\.)?/g;function hh(n,t){n.seq.push(t),n.map[t.id]=t}function LE(n,t,e){const i=n.name,s=i.length;for(El.lastIndex=0;;){const r=El.exec(i),o=El.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hh(e,c===void 0?new CE(a,n,t):new PE(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new DE(a),hh(e,f)),e=f}}}class qo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);LE(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function dh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const IE=37297;let UE=0;function NE(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const ph=new jt;function FE(n){ae._getMatrix(ph,ae.workingColorSpace,n);const t=`mat3( ${ph.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case na:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function mh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+NE(n.getShaderSource(t),a)}else return r}function OE(n,t){const e=FE(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function BE(n,t){let e;switch(t){case yv:e="Linear";break;case Sv:e="Reinhard";break;case Ev:e="Cineon";break;case bv:e="ACESFilmic";break;case Av:e="AgX";break;case wv:e="Neutral";break;case Tv:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Po=new B;function zE(){ae.getLuminanceCoefficients(Po);const n=Po.x.toFixed(4),t=Po.y.toFixed(4),e=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function HE(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function VE(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function pr(n){return n!==""}function gh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _h(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const GE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(n){return n.replace(GE,XE)}const WE=new Map;function XE(n,t){let e=Kt[t];if(e===void 0){const i=WE.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Rc(e)}const qE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(n){return n.replace(qE,$E)}function $E(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function YE(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===tu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===tv?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function jE(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qs:case $s:t="ENVMAP_TYPE_CUBE";break;case Ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function KE(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===$s&&(t="ENVMAP_MODE_REFRACTION"),t}function ZE(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case eu:t="ENVMAP_BLENDING_MULTIPLY";break;case xv:t="ENVMAP_BLENDING_MIX";break;case Mv:t="ENVMAP_BLENDING_ADD";break}return t}function JE(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function QE(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=YE(e),c=jE(e),u=KE(e),f=ZE(e),h=JE(e),p=kE(e),g=HE(r),_=s.createProgram();let m,d,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pr).join(`
`),d.length>0&&(d+=`
`)):(m=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),d=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Oi?BE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,OE("linearToOutputTexel",e.outputColorSpace),zE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),o=Rc(o),o=gh(o,e),o=_h(o,e),a=Rc(a),a=gh(a,e),a=_h(a,e),o=vh(o),a=vh(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=T+m+o,E=T+d+a,C=dh(s,s.VERTEX_SHADER,M),w=dh(s,s.FRAGMENT_SHADER,E);s.attachShader(_,C),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(I){if(n.debug.checkShaderErrors){const H=s.getProgramInfoLog(_)||"",W=s.getShaderInfoLog(C)||"",V=s.getShaderInfoLog(w)||"",D=H.trim(),N=W.trim(),J=V.trim();let G=!0,pt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,w);else{const xt=mh(s,C,"vertex"),Ct=mh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+xt+`
`+Ct)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||J==="")&&(pt=!1);pt&&(I.diagnostics={runnable:G,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:J,prefix:d}})}s.deleteShader(C),s.deleteShader(w),L=new qo(s,_),x=VE(s,_)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let x;this.getAttributes=function(){return x===void 0&&R(this),x};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,IE)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=UE++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=w,this}let tb=0;class eb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new nb(t),e.set(t,i)),i}}class nb{constructor(t){this.id=tb++,this.code=t,this.usedTimes=0}}function ib(n,t,e,i,s,r,o){const a=new vp,l=new eb,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,S,I,H,W){const V=H.fog,D=W.geometry,N=x.isMeshStandardMaterial?H.environment:null,J=(x.isMeshStandardMaterial?e:t).get(x.envMap||N),G=J&&J.mapping===Ea?J.image.height:null,pt=g[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const xt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Ct=xt!==void 0?xt.length:0;let kt=0;D.morphAttributes.position!==void 0&&(kt=1),D.morphAttributes.normal!==void 0&&(kt=2),D.morphAttributes.color!==void 0&&(kt=3);let ne,re,Qt,it;if(pt){const ue=Wn[pt];ne=ue.vertexShader,re=ue.fragmentShader}else ne=x.vertexShader,re=x.fragmentShader,l.update(x),Qt=l.getVertexShaderID(x),it=l.getFragmentShaderID(x);const rt=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),Bt=W.isInstancedMesh===!0,St=W.isBatchedMesh===!0,P=!!x.map,U=!!x.matcap,y=!!J,st=!!x.aoMap,X=!!x.lightMap,q=!!x.bumpMap,Q=!!x.normalMap,at=!!x.displacementMap,K=!!x.emissiveMap,$=!!x.metalnessMap,_t=!!x.roughnessMap,lt=x.anisotropy>0,A=x.clearcoat>0,v=x.dispersion>0,O=x.iridescence>0,Y=x.sheen>0,nt=x.transmission>0,j=lt&&!!x.anisotropyMap,yt=A&&!!x.clearcoatMap,ct=A&&!!x.clearcoatNormalMap,Tt=A&&!!x.clearcoatRoughnessMap,Rt=O&&!!x.iridescenceMap,ut=O&&!!x.iridescenceThicknessMap,mt=Y&&!!x.sheenColorMap,Ft=Y&&!!x.sheenRoughnessMap,Ut=!!x.specularMap,vt=!!x.specularColorMap,Yt=!!x.specularIntensityMap,F=nt&&!!x.transmissionMap,dt=nt&&!!x.thicknessMap,gt=!!x.gradientMap,Dt=!!x.alphaMap,ft=x.alphaTest>0,ot=!!x.alphaHash,Nt=!!x.extensions;let Xt=Oi;x.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Xt=n.toneMapping);const xe={shaderID:pt,shaderType:x.type,shaderName:x.name,vertexShader:ne,fragmentShader:re,defines:x.defines,customVertexShaderID:Qt,customFragmentShaderID:it,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:St,batchingColor:St&&W._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&W.instanceColor!==null,instancingMorph:Bt&&W.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ys,alphaToCoverage:!!x.alphaToCoverage,map:P,matcap:U,envMap:y,envMapMode:y&&J.mapping,envMapCubeUVHeight:G,aoMap:st,lightMap:X,bumpMap:q,normalMap:Q,displacementMap:h&&at,emissiveMap:K,normalMapObjectSpace:Q&&x.normalMapType===Dv,normalMapTangentSpace:Q&&x.normalMapType===pp,metalnessMap:$,roughnessMap:_t,anisotropy:lt,anisotropyMap:j,clearcoat:A,clearcoatMap:yt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Tt,dispersion:v,iridescence:O,iridescenceMap:Rt,iridescenceThicknessMap:ut,sheen:Y,sheenColorMap:mt,sheenRoughnessMap:Ft,specularMap:Ut,specularColorMap:vt,specularIntensityMap:Yt,transmission:nt,transmissionMap:F,thicknessMap:dt,gradientMap:gt,opaque:x.transparent===!1&&x.blending===Os&&x.alphaToCoverage===!1,alphaMap:Dt,alphaTest:ft,alphaHash:ot,combine:x.combine,mapUv:P&&_(x.map.channel),aoMapUv:st&&_(x.aoMap.channel),lightMapUv:X&&_(x.lightMap.channel),bumpMapUv:q&&_(x.bumpMap.channel),normalMapUv:Q&&_(x.normalMap.channel),displacementMapUv:at&&_(x.displacementMap.channel),emissiveMapUv:K&&_(x.emissiveMap.channel),metalnessMapUv:$&&_(x.metalnessMap.channel),roughnessMapUv:_t&&_(x.roughnessMap.channel),anisotropyMapUv:j&&_(x.anisotropyMap.channel),clearcoatMapUv:yt&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:ct&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(x.sheenRoughnessMap.channel),specularMapUv:Ut&&_(x.specularMap.channel),specularColorMapUv:vt&&_(x.specularColorMap.channel),specularIntensityMapUv:Yt&&_(x.specularIntensityMap.channel),transmissionMapUv:F&&_(x.transmissionMap.channel),thicknessMapUv:dt&&_(x.thicknessMap.channel),alphaMapUv:Dt&&_(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Q||lt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!D.attributes.uv&&(P||Dt),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:bt,skinning:W.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:kt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:P&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===he,decodeVideoTextureEmissive:K&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===he,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qn,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Nt&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&x.extensions.multiDraw===!0||St)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function d(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(T(S,x),M(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function T(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function M(x,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),x.push(a.mask)}function E(x){const S=g[x.type];let I;if(S){const H=Wn[S];I=yx.clone(H.uniforms)}else I=x.uniforms;return I}function C(x,S){let I;for(let H=0,W=u.length;H<W;H++){const V=u[H];if(V.cacheKey===S){I=V,++I.usedTimes;break}}return I===void 0&&(I=new QE(n,S,x,r),u.push(I)),I}function w(x){if(--x.usedTimes===0){const S=u.indexOf(x);u[S]=u[u.length-1],u.pop(),x.destroy()}}function R(x){l.remove(x)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:E,acquireProgram:C,releaseProgram:w,releaseShaderCache:R,programs:u,dispose:L}}function sb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function rb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Mh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,h,p,g,_,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=_,d.group=m),t++,d}function a(f,h,p,g,_,m){const d=o(f,h,p,g,_,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(f,h,p,g,_,m){const d=o(f,h,p,g,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,h){e.length>1&&e.sort(f||rb),i.length>1&&i.sort(h||Mh),s.length>1&&s.sort(h||Mh)}function u(){for(let f=t,h=n.length;f<h;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function ob(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new yh,n.set(i,[o])):s>=r.length?(o=new yh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ab(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Zt};break;case"SpotLight":e={position:new B,direction:new B,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function lb(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let cb=0;function ub(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fb(n){const t=new ab,e=lb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const s=new B,r=new ce,o=new ce;function a(c){let u=0,f=0,h=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,T=0,M=0,E=0,C=0,w=0,R=0;c.sort(ub);for(let x=0,S=c.length;x<S;x++){const I=c[x],H=I.color,W=I.intensity,V=I.distance,D=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=H.r*W,f+=H.g*W,h+=H.b*W;else if(I.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(I.sh.coefficients[N],W);R++}else if(I.isDirectionalLight){const N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const J=I.shadow,G=e.get(I);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=D,i.directionalShadowMatrix[p]=I.shadow.matrix,T++}i.directional[p]=N,p++}else if(I.isSpotLight){const N=t.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(H).multiplyScalar(W),N.distance=V,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,i.spot[_]=N;const J=I.shadow;if(I.map&&(i.spotLightMap[C]=I.map,C++,J.updateMatrices(I),I.castShadow&&w++),i.spotLightMatrix[_]=J.matrix,I.castShadow){const G=e.get(I);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=D,E++}_++}else if(I.isRectAreaLight){const N=t.get(I);N.color.copy(H).multiplyScalar(W),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=N,m++}else if(I.isPointLight){const N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){const J=I.shadow,G=e.get(I);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=N,g++}else if(I.isHemisphereLight){const N=t.get(I);N.skyColor.copy(I.color).multiplyScalar(W),N.groundColor.copy(I.groundColor).multiplyScalar(W),i.hemi[d]=N,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const L=i.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==T||L.numPointShadows!==M||L.numSpotShadows!==E||L.numSpotMaps!==C||L.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=E+C-w,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=T,L.numPointShadows=M,L.numSpotShadows=E,L.numSpotMaps=C,L.numLightProbes=R,i.version=cb++)}function l(c,u){let f=0,h=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let d=0,T=c.length;d<T;d++){const M=c[d];if(M.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(M.isSpotLight){const E=i.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const E=i.rectArea[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const E=i.point[h];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){const E=i.hemi[_];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Sh(n){const t=new fb(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hb(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Sh(n),t.set(s,[a])):r>=o.length?(a=new Sh(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function mb(n,t,e){let i=new du;const s=new le,r=new le,o=new pe,a=new Bx({depthPacking:Pv}),l=new zx,c={},u=e.maxTextureSize,f={[yi]:tn,[tn]:yi,[qn]:qn},h=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:db,fragmentShader:pb}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new vn;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ce(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tu;let d=this.type;this.render=function(w,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const x=n.getRenderTarget(),S=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Fi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const W=d!==ui&&this.type===ui,V=d===ui&&this.type!==ui;for(let D=0,N=w.length;D<N;D++){const J=w[D],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const pt=G.getFrameExtents();if(s.multiply(pt),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/pt.x),s.x=r.x*pt.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/pt.y),s.y=r.y*pt.y,G.mapSize.y=r.y)),G.map===null||W===!0||V===!0){const Ct=this.type!==ui?{minFilter:rn,magFilter:rn}:{};G.map!==null&&G.map.dispose(),G.map=new cs(s.x,s.y,Ct),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const xt=G.getViewportCount();for(let Ct=0;Ct<xt;Ct++){const kt=G.getViewport(Ct);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),H.viewport(o),G.updateMatrices(J,Ct),i=G.getFrustum(),E(R,L,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===ui&&T(G,L),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(x,S,I)};function T(w,R){const L=t.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new cs(s.x,s.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,L,h,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,L,p,_,null)}function M(w,R,L,x){let S=null;const I=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)S=I;else if(S=L.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const H=S.uuid,W=R.uuid;let V=c[H];V===void 0&&(V={},c[H]=V);let D=V[W];D===void 0&&(D=S.clone(),V[W]=D,R.addEventListener("dispose",C)),S=D}if(S.visible=R.visible,S.wireframe=R.wireframe,x===ui?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:f[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=n.properties.get(S);H.light=L}return S}function E(w,R,L,x,S){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===ui)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const W=t.update(w),V=w.material;if(Array.isArray(V)){const D=W.groups;for(let N=0,J=D.length;N<J;N++){const G=D[N],pt=V[G.materialIndex];if(pt&&pt.visible){const xt=M(w,pt,x,S);w.onBeforeShadow(n,w,R,L,W,xt,G),n.renderBufferDirect(L,null,W,xt,w,G),w.onAfterShadow(n,w,R,L,W,xt,G)}}}else if(V.visible){const D=M(w,V,x,S);w.onBeforeShadow(n,w,R,L,W,D,null),n.renderBufferDirect(L,null,W,D,w,null),w.onAfterShadow(n,w,R,L,W,D,null)}}const H=w.children;for(let W=0,V=H.length;W<V;W++)E(H[W],R,L,x,S)}function C(w){w.target.removeEventListener("dispose",C);for(const L in c){const x=c[L],S=w.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}const gb={[Hl]:Vl,[Gl]:ql,[Wl]:$l,[Xs]:Xl,[Vl]:Hl,[ql]:Gl,[$l]:Wl,[Xl]:Xs};function _b(n,t){function e(){let F=!1;const dt=new pe;let gt=null;const Dt=new pe(0,0,0,0);return{setMask:function(ft){gt!==ft&&!F&&(n.colorMask(ft,ft,ft,ft),gt=ft)},setLocked:function(ft){F=ft},setClear:function(ft,ot,Nt,Xt,xe){xe===!0&&(ft*=Xt,ot*=Xt,Nt*=Xt),dt.set(ft,ot,Nt,Xt),Dt.equals(dt)===!1&&(n.clearColor(ft,ot,Nt,Xt),Dt.copy(dt))},reset:function(){F=!1,gt=null,Dt.set(-1,0,0,0)}}}function i(){let F=!1,dt=!1,gt=null,Dt=null,ft=null;return{setReversed:function(ot){if(dt!==ot){const Nt=t.get("EXT_clip_control");ot?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),dt=ot;const Xt=ft;ft=null,this.setClear(Xt)}},getReversed:function(){return dt},setTest:function(ot){ot?rt(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(ot){gt!==ot&&!F&&(n.depthMask(ot),gt=ot)},setFunc:function(ot){if(dt&&(ot=gb[ot]),Dt!==ot){switch(ot){case Hl:n.depthFunc(n.NEVER);break;case Vl:n.depthFunc(n.ALWAYS);break;case Gl:n.depthFunc(n.LESS);break;case Xs:n.depthFunc(n.LEQUAL);break;case Wl:n.depthFunc(n.EQUAL);break;case Xl:n.depthFunc(n.GEQUAL);break;case ql:n.depthFunc(n.GREATER);break;case $l:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Dt=ot}},setLocked:function(ot){F=ot},setClear:function(ot){ft!==ot&&(dt&&(ot=1-ot),n.clearDepth(ot),ft=ot)},reset:function(){F=!1,gt=null,Dt=null,ft=null,dt=!1}}}function s(){let F=!1,dt=null,gt=null,Dt=null,ft=null,ot=null,Nt=null,Xt=null,xe=null;return{setTest:function(ue){F||(ue?rt(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(ue){dt!==ue&&!F&&(n.stencilMask(ue),dt=ue)},setFunc:function(ue,ii,Bn){(gt!==ue||Dt!==ii||ft!==Bn)&&(n.stencilFunc(ue,ii,Bn),gt=ue,Dt=ii,ft=Bn)},setOp:function(ue,ii,Bn){(ot!==ue||Nt!==ii||Xt!==Bn)&&(n.stencilOp(ue,ii,Bn),ot=ue,Nt=ii,Xt=Bn)},setLocked:function(ue){F=ue},setClear:function(ue){xe!==ue&&(n.clearStencil(ue),xe=ue)},reset:function(){F=!1,dt=null,gt=null,Dt=null,ft=null,ot=null,Nt=null,Xt=null,xe=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,p=[],g=null,_=!1,m=null,d=null,T=null,M=null,E=null,C=null,w=null,R=new Zt(0,0,0),L=0,x=!1,S=null,I=null,H=null,W=null,V=null;const D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,J=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=J>=2);let pt=null,xt={};const Ct=n.getParameter(n.SCISSOR_BOX),kt=n.getParameter(n.VIEWPORT),ne=new pe().fromArray(Ct),re=new pe().fromArray(kt);function Qt(F,dt,gt,Dt){const ft=new Uint8Array(4),ot=n.createTexture();n.bindTexture(F,ot),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<gt;Nt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,Dt,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(dt+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return ot}const it={};it[n.TEXTURE_2D]=Qt(n.TEXTURE_2D,n.TEXTURE_2D,1),it[n.TEXTURE_CUBE_MAP]=Qt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[n.TEXTURE_2D_ARRAY]=Qt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),it[n.TEXTURE_3D]=Qt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(Xs),q(!1),Q(mf),rt(n.CULL_FACE),st(Fi);function rt(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function bt(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Bt(F,dt){return f[F]!==dt?(n.bindFramebuffer(F,dt),f[F]=dt,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=dt),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=dt),!0):!1}function St(F,dt){let gt=p,Dt=!1;if(F){gt=h.get(dt),gt===void 0&&(gt=[],h.set(dt,gt));const ft=F.textures;if(gt.length!==ft.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Nt=ft.length;ot<Nt;ot++)gt[ot]=n.COLOR_ATTACHMENT0+ot;gt.length=ft.length,Dt=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,Dt=!0);Dt&&n.drawBuffers(gt)}function P(F){return g!==F?(n.useProgram(F),g=F,!0):!1}const U={[Ji]:n.FUNC_ADD,[nv]:n.FUNC_SUBTRACT,[iv]:n.FUNC_REVERSE_SUBTRACT};U[sv]=n.MIN,U[rv]=n.MAX;const y={[ov]:n.ZERO,[av]:n.ONE,[lv]:n.SRC_COLOR,[zl]:n.SRC_ALPHA,[pv]:n.SRC_ALPHA_SATURATE,[hv]:n.DST_COLOR,[uv]:n.DST_ALPHA,[cv]:n.ONE_MINUS_SRC_COLOR,[kl]:n.ONE_MINUS_SRC_ALPHA,[dv]:n.ONE_MINUS_DST_COLOR,[fv]:n.ONE_MINUS_DST_ALPHA,[mv]:n.CONSTANT_COLOR,[gv]:n.ONE_MINUS_CONSTANT_COLOR,[_v]:n.CONSTANT_ALPHA,[vv]:n.ONE_MINUS_CONSTANT_ALPHA};function st(F,dt,gt,Dt,ft,ot,Nt,Xt,xe,ue){if(F===Fi){_===!0&&(bt(n.BLEND),_=!1);return}if(_===!1&&(rt(n.BLEND),_=!0),F!==ev){if(F!==m||ue!==x){if((d!==Ji||E!==Ji)&&(n.blendEquation(n.FUNC_ADD),d=Ji,E=Ji),ue)switch(F){case Os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gf:n.blendFunc(n.ONE,n.ONE);break;case _f:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _f:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}T=null,M=null,C=null,w=null,R.set(0,0,0),L=0,m=F,x=ue}return}ft=ft||dt,ot=ot||gt,Nt=Nt||Dt,(dt!==d||ft!==E)&&(n.blendEquationSeparate(U[dt],U[ft]),d=dt,E=ft),(gt!==T||Dt!==M||ot!==C||Nt!==w)&&(n.blendFuncSeparate(y[gt],y[Dt],y[ot],y[Nt]),T=gt,M=Dt,C=ot,w=Nt),(Xt.equals(R)===!1||xe!==L)&&(n.blendColor(Xt.r,Xt.g,Xt.b,xe),R.copy(Xt),L=xe),m=F,x=!1}function X(F,dt){F.side===qn?bt(n.CULL_FACE):rt(n.CULL_FACE);let gt=F.side===tn;dt&&(gt=!gt),q(gt),F.blending===Os&&F.transparent===!1?st(Fi):st(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Dt=F.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),K(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function q(F){S!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),S=F)}function Q(F){F!==J0?(rt(n.CULL_FACE),F!==I&&(F===mf?n.cullFace(n.BACK):F===Q0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),I=F}function at(F){F!==H&&(N&&n.lineWidth(F),H=F)}function K(F,dt,gt){F?(rt(n.POLYGON_OFFSET_FILL),(W!==dt||V!==gt)&&(n.polygonOffset(dt,gt),W=dt,V=gt)):bt(n.POLYGON_OFFSET_FILL)}function $(F){F?rt(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function _t(F){F===void 0&&(F=n.TEXTURE0+D-1),pt!==F&&(n.activeTexture(F),pt=F)}function lt(F,dt,gt){gt===void 0&&(pt===null?gt=n.TEXTURE0+D-1:gt=pt);let Dt=xt[gt];Dt===void 0&&(Dt={type:void 0,texture:void 0},xt[gt]=Dt),(Dt.type!==F||Dt.texture!==dt)&&(pt!==gt&&(n.activeTexture(gt),pt=gt),n.bindTexture(F,dt||it[F]),Dt.type=F,Dt.texture=dt)}function A(){const F=xt[pt];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(F){ne.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),ne.copy(F))}function Ft(F){re.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),re.copy(F))}function Ut(F,dt){let gt=c.get(dt);gt===void 0&&(gt=new WeakMap,c.set(dt,gt));let Dt=gt.get(F);Dt===void 0&&(Dt=n.getUniformBlockIndex(dt,F.name),gt.set(F,Dt))}function vt(F,dt){const Dt=c.get(dt).get(F);l.get(dt)!==Dt&&(n.uniformBlockBinding(dt,Dt,F.__bindingPointIndex),l.set(dt,Dt))}function Yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},pt=null,xt={},f={},h=new WeakMap,p=[],g=null,_=!1,m=null,d=null,T=null,M=null,E=null,C=null,w=null,R=new Zt(0,0,0),L=0,x=!1,S=null,I=null,H=null,W=null,V=null,ne.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:bt,bindFramebuffer:Bt,drawBuffers:St,useProgram:P,setBlending:st,setMaterial:X,setFlipSided:q,setCullFace:Q,setLineWidth:at,setPolygonOffset:K,setScissorTest:$,activeTexture:_t,bindTexture:lt,unbindTexture:A,compressedTexImage2D:v,compressedTexImage3D:O,texImage2D:Rt,texImage3D:ut,updateUBOMapping:Ut,uniformBlockBinding:vt,texStorage2D:ct,texStorage3D:Tt,texSubImage2D:Y,texSubImage3D:nt,compressedTexSubImage2D:j,compressedTexSubImage3D:yt,scissor:mt,viewport:Ft,reset:Yt}}function vb(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,u=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return p?new OffscreenCanvas(A,v):sa("canvas")}function _(A,v,O){let Y=1;const nt=lt(A);if((nt.width>O||nt.height>O)&&(Y=O/Math.max(nt.width,nt.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const j=Math.floor(Y*nt.width),yt=Math.floor(Y*nt.height);f===void 0&&(f=g(j,yt));const ct=v?g(j,yt):f;return ct.width=j,ct.height=yt,ct.getContext("2d").drawImage(A,0,0,j,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+j+"x"+yt+")."),ct}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(A,v,O,Y,nt=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=v;if(v===n.RED&&(O===n.FLOAT&&(j=n.R32F),O===n.HALF_FLOAT&&(j=n.R16F),O===n.UNSIGNED_BYTE&&(j=n.R8)),v===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.R8UI),O===n.UNSIGNED_SHORT&&(j=n.R16UI),O===n.UNSIGNED_INT&&(j=n.R32UI),O===n.BYTE&&(j=n.R8I),O===n.SHORT&&(j=n.R16I),O===n.INT&&(j=n.R32I)),v===n.RG&&(O===n.FLOAT&&(j=n.RG32F),O===n.HALF_FLOAT&&(j=n.RG16F),O===n.UNSIGNED_BYTE&&(j=n.RG8)),v===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RG8UI),O===n.UNSIGNED_SHORT&&(j=n.RG16UI),O===n.UNSIGNED_INT&&(j=n.RG32UI),O===n.BYTE&&(j=n.RG8I),O===n.SHORT&&(j=n.RG16I),O===n.INT&&(j=n.RG32I)),v===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGB8UI),O===n.UNSIGNED_SHORT&&(j=n.RGB16UI),O===n.UNSIGNED_INT&&(j=n.RGB32UI),O===n.BYTE&&(j=n.RGB8I),O===n.SHORT&&(j=n.RGB16I),O===n.INT&&(j=n.RGB32I)),v===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),O===n.UNSIGNED_INT&&(j=n.RGBA32UI),O===n.BYTE&&(j=n.RGBA8I),O===n.SHORT&&(j=n.RGBA16I),O===n.INT&&(j=n.RGBA32I)),v===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),v===n.RGBA){const yt=nt?na:ae.getTransfer(Y);O===n.FLOAT&&(j=n.RGBA32F),O===n.HALF_FLOAT&&(j=n.RGBA16F),O===n.UNSIGNED_BYTE&&(j=yt===he?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function E(A,v){let O;return A?v===null||v===ls||v===Nr?O=n.DEPTH24_STENCIL8:v===jn?O=n.DEPTH32F_STENCIL8:v===Ur&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ls||v===Nr?O=n.DEPTH_COMPONENT24:v===jn?O=n.DEPTH_COMPONENT32F:v===Ur&&(O=n.DEPTH_COMPONENT16),O}function C(A,v){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==rn&&A.minFilter!==Yn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function w(A){const v=A.target;v.removeEventListener("dispose",w),L(v),v.isVideoTexture&&u.delete(v)}function R(A){const v=A.target;v.removeEventListener("dispose",R),S(v)}function L(A){const v=i.get(A);if(v.__webglInit===void 0)return;const O=A.source,Y=h.get(O);if(Y){const nt=Y[v.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&x(A),Object.keys(Y).length===0&&h.delete(O)}i.remove(A)}function x(A){const v=i.get(A);n.deleteTexture(v.__webglTexture);const O=A.source,Y=h.get(O);delete Y[v.__cacheKey],o.memory.textures--}function S(A){const v=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let nt=0;nt<v.__webglFramebuffer[Y].length;nt++)n.deleteFramebuffer(v.__webglFramebuffer[Y][nt]);else n.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)n.deleteFramebuffer(v.__webglFramebuffer[Y]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const O=A.textures;for(let Y=0,nt=O.length;Y<nt;Y++){const j=i.get(O[Y]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(O[Y])}i.remove(A)}let I=0;function H(){I=0}function W(){const A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function V(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function D(A,v){const O=i.get(A);if(A.isVideoTexture&&$(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){const Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(O,A,v);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+v)}function N(A,v){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){it(O,A,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+v)}function J(A,v){const O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){it(O,A,v);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+v)}function G(A,v){const O=i.get(A);if(A.version>0&&O.__version!==A.version){rt(O,A,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+v)}const pt={[Kl]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[Zl]:n.MIRRORED_REPEAT},xt={[rn]:n.NEAREST,[Rv]:n.NEAREST_MIPMAP_NEAREST,[eo]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[Xa]:n.LINEAR_MIPMAP_NEAREST,[ns]:n.LINEAR_MIPMAP_LINEAR},Ct={[Lv]:n.NEVER,[Bv]:n.ALWAYS,[Iv]:n.LESS,[mp]:n.LEQUAL,[Uv]:n.EQUAL,[Ov]:n.GEQUAL,[Nv]:n.GREATER,[Fv]:n.NOTEQUAL};function kt(A,v){if(v.type===jn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Yn||v.magFilter===Xa||v.magFilter===eo||v.magFilter===ns||v.minFilter===Yn||v.minFilter===Xa||v.minFilter===eo||v.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,pt[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,pt[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,pt[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,xt[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,xt[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ct[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===rn||v.minFilter!==eo&&v.minFilter!==ns||v.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ne(A,v){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",w));const Y=v.source;let nt=h.get(Y);nt===void 0&&(nt={},h.set(Y,nt));const j=V(v);if(j!==A.__cacheKey){nt[j]===void 0&&(nt[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),nt[j].usedTimes++;const yt=nt[A.__cacheKey];yt!==void 0&&(nt[A.__cacheKey].usedTimes--,yt.usedTimes===0&&x(v)),A.__cacheKey=j,A.__webglTexture=nt[j].texture}return O}function re(A,v,O){return Math.floor(Math.floor(A/O)/v)}function Qt(A,v,O,Y){const j=A.updateRanges;if(j.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,O,Y,v.data);else{j.sort((ut,mt)=>ut.start-mt.start);let yt=0;for(let ut=1;ut<j.length;ut++){const mt=j[yt],Ft=j[ut],Ut=mt.start+mt.count,vt=re(Ft.start,v.width,4),Yt=re(mt.start,v.width,4);Ft.start<=Ut+1&&vt===Yt&&re(Ft.start+Ft.count-1,v.width,4)===vt?mt.count=Math.max(mt.count,Ft.start+Ft.count-mt.start):(++yt,j[yt]=Ft)}j.length=yt+1;const ct=n.getParameter(n.UNPACK_ROW_LENGTH),Tt=n.getParameter(n.UNPACK_SKIP_PIXELS),Rt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let ut=0,mt=j.length;ut<mt;ut++){const Ft=j[ut],Ut=Math.floor(Ft.start/4),vt=Math.ceil(Ft.count/4),Yt=Ut%v.width,F=Math.floor(Ut/v.width),dt=vt,gt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Yt),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),e.texSubImage2D(n.TEXTURE_2D,0,Yt,F,dt,gt,O,Y,v.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ct),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function it(A,v,O){let Y=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=n.TEXTURE_3D);const nt=ne(A,v),j=v.source;e.bindTexture(Y,A.__webglTexture,n.TEXTURE0+O);const yt=i.get(j);if(j.version!==yt.__version||nt===!0){e.activeTexture(n.TEXTURE0+O);const ct=ae.getPrimaries(ae.workingColorSpace),Tt=v.colorSpace===Ui?null:ae.getPrimaries(v.colorSpace),Rt=v.colorSpace===Ui||ct===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let ut=_(v.image,!1,s.maxTextureSize);ut=_t(v,ut);const mt=r.convert(v.format,v.colorSpace),Ft=r.convert(v.type);let Ut=M(v.internalFormat,mt,Ft,v.colorSpace,v.isVideoTexture);kt(Y,v);let vt;const Yt=v.mipmaps,F=v.isVideoTexture!==!0,dt=yt.__version===void 0||nt===!0,gt=j.dataReady,Dt=C(v,ut);if(v.isDepthTexture)Ut=E(v.format===Or,v.type),dt&&(F?e.texStorage2D(n.TEXTURE_2D,1,Ut,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,Ut,ut.width,ut.height,0,mt,Ft,null));else if(v.isDataTexture)if(Yt.length>0){F&&dt&&e.texStorage2D(n.TEXTURE_2D,Dt,Ut,Yt[0].width,Yt[0].height);for(let ft=0,ot=Yt.length;ft<ot;ft++)vt=Yt[ft],F?gt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,vt.width,vt.height,mt,Ft,vt.data):e.texImage2D(n.TEXTURE_2D,ft,Ut,vt.width,vt.height,0,mt,Ft,vt.data);v.generateMipmaps=!1}else F?(dt&&e.texStorage2D(n.TEXTURE_2D,Dt,Ut,ut.width,ut.height),gt&&Qt(v,ut,mt,Ft)):e.texImage2D(n.TEXTURE_2D,0,Ut,ut.width,ut.height,0,mt,Ft,ut.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){F&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Ut,Yt[0].width,Yt[0].height,ut.depth);for(let ft=0,ot=Yt.length;ft<ot;ft++)if(vt=Yt[ft],v.format!==Dn)if(mt!==null)if(F){if(gt)if(v.layerUpdates.size>0){const Nt=Jf(vt.width,vt.height,v.format,v.type);for(const Xt of v.layerUpdates){const xe=vt.data.subarray(Xt*Nt/vt.data.BYTES_PER_ELEMENT,(Xt+1)*Nt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Xt,vt.width,vt.height,1,mt,xe)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,vt.width,vt.height,ut.depth,mt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Ut,vt.width,vt.height,ut.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,vt.width,vt.height,ut.depth,mt,Ft,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Ut,vt.width,vt.height,ut.depth,0,mt,Ft,vt.data)}else{F&&dt&&e.texStorage2D(n.TEXTURE_2D,Dt,Ut,Yt[0].width,Yt[0].height);for(let ft=0,ot=Yt.length;ft<ot;ft++)vt=Yt[ft],v.format!==Dn?mt!==null?F?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,vt.width,vt.height,mt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Ut,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?gt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,vt.width,vt.height,mt,Ft,vt.data):e.texImage2D(n.TEXTURE_2D,ft,Ut,vt.width,vt.height,0,mt,Ft,vt.data)}else if(v.isDataArrayTexture)if(F){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Ut,ut.width,ut.height,ut.depth),gt)if(v.layerUpdates.size>0){const ft=Jf(ut.width,ut.height,v.format,v.type);for(const ot of v.layerUpdates){const Nt=ut.data.subarray(ot*ft/ut.data.BYTES_PER_ELEMENT,(ot+1)*ft/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,ut.width,ut.height,1,mt,Ft,Nt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,mt,Ft,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,ut.width,ut.height,ut.depth,0,mt,Ft,ut.data);else if(v.isData3DTexture)F?(dt&&e.texStorage3D(n.TEXTURE_3D,Dt,Ut,ut.width,ut.height,ut.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,mt,Ft,ut.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,ut.width,ut.height,ut.depth,0,mt,Ft,ut.data);else if(v.isFramebufferTexture){if(dt)if(F)e.texStorage2D(n.TEXTURE_2D,Dt,Ut,ut.width,ut.height);else{let ft=ut.width,ot=ut.height;for(let Nt=0;Nt<Dt;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,Ut,ft,ot,0,mt,Ft,null),ft>>=1,ot>>=1}}else if(Yt.length>0){if(F&&dt){const ft=lt(Yt[0]);e.texStorage2D(n.TEXTURE_2D,Dt,Ut,ft.width,ft.height)}for(let ft=0,ot=Yt.length;ft<ot;ft++)vt=Yt[ft],F?gt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,mt,Ft,vt):e.texImage2D(n.TEXTURE_2D,ft,Ut,mt,Ft,vt);v.generateMipmaps=!1}else if(F){if(dt){const ft=lt(ut);e.texStorage2D(n.TEXTURE_2D,Dt,Ut,ft.width,ft.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Ft,ut)}else e.texImage2D(n.TEXTURE_2D,0,Ut,mt,Ft,ut);m(v)&&d(Y),yt.__version=j.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function rt(A,v,O){if(v.image.length!==6)return;const Y=ne(A,v),nt=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);const j=i.get(nt);if(nt.version!==j.__version||Y===!0){e.activeTexture(n.TEXTURE0+O);const yt=ae.getPrimaries(ae.workingColorSpace),ct=v.colorSpace===Ui?null:ae.getPrimaries(v.colorSpace),Tt=v.colorSpace===Ui||yt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const Rt=v.isCompressedTexture||v.image[0].isCompressedTexture,ut=v.image[0]&&v.image[0].isDataTexture,mt=[];for(let ot=0;ot<6;ot++)!Rt&&!ut?mt[ot]=_(v.image[ot],!0,s.maxCubemapSize):mt[ot]=ut?v.image[ot].image:v.image[ot],mt[ot]=_t(v,mt[ot]);const Ft=mt[0],Ut=r.convert(v.format,v.colorSpace),vt=r.convert(v.type),Yt=M(v.internalFormat,Ut,vt,v.colorSpace),F=v.isVideoTexture!==!0,dt=j.__version===void 0||Y===!0,gt=nt.dataReady;let Dt=C(v,Ft);kt(n.TEXTURE_CUBE_MAP,v);let ft;if(Rt){F&&dt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Yt,Ft.width,Ft.height);for(let ot=0;ot<6;ot++){ft=mt[ot].mipmaps;for(let Nt=0;Nt<ft.length;Nt++){const Xt=ft[Nt];v.format!==Dn?Ut!==null?F?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt,0,0,Xt.width,Xt.height,Ut,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt,Yt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt,0,0,Xt.width,Xt.height,Ut,vt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt,Yt,Xt.width,Xt.height,0,Ut,vt,Xt.data)}}}else{if(ft=v.mipmaps,F&&dt){ft.length>0&&Dt++;const ot=lt(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Yt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ut){F?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,mt[ot].width,mt[ot].height,Ut,vt,mt[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Yt,mt[ot].width,mt[ot].height,0,Ut,vt,mt[ot].data);for(let Nt=0;Nt<ft.length;Nt++){const xe=ft[Nt].image[ot].image;F?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt+1,0,0,xe.width,xe.height,Ut,vt,xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt+1,Yt,xe.width,xe.height,0,Ut,vt,xe.data)}}else{F?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ut,vt,mt[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Yt,Ut,vt,mt[ot]);for(let Nt=0;Nt<ft.length;Nt++){const Xt=ft[Nt];F?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt+1,0,0,Ut,vt,Xt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt+1,Yt,Ut,vt,Xt.image[ot])}}}m(v)&&d(n.TEXTURE_CUBE_MAP),j.__version=nt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function bt(A,v,O,Y,nt,j){const yt=r.convert(O.format,O.colorSpace),ct=r.convert(O.type),Tt=M(O.internalFormat,yt,ct,O.colorSpace),Rt=i.get(v),ut=i.get(O);if(ut.__renderTarget=v,!Rt.__hasExternalTextures){const mt=Math.max(1,v.width>>j),Ft=Math.max(1,v.height>>j);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,j,Tt,mt,Ft,v.depth,0,yt,ct,null):e.texImage2D(nt,j,Tt,mt,Ft,0,yt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),K(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,nt,ut.__webglTexture,0,at(v)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,nt,ut.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(A,v,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){const Y=v.depthTexture,nt=Y&&Y.isDepthTexture?Y.type:null,j=E(v.stencilBuffer,nt),yt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=at(v);K(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,j,v.width,v.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,j,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,j,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,A)}else{const Y=v.textures;for(let nt=0;nt<Y.length;nt++){const j=Y[nt],yt=r.convert(j.format,j.colorSpace),ct=r.convert(j.type),Tt=M(j.internalFormat,yt,ct,j.colorSpace),Rt=at(v);O&&K(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,Tt,v.width,v.height):K(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,Tt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),D(v.depthTexture,0);const nt=Y.__webglTexture,j=at(v);if(v.depthTexture.format===Fr)K(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(v.depthTexture.format===Or)K(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function P(A){const v=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const Y=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){const nt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",nt)};Y.addEventListener("dispose",nt),v.__depthDisposeCallback=nt}v.__boundDepthTexture=Y}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const Y=A.texture.mipmaps;Y&&Y.length>0?St(v.__webglFramebuffer[0],A):St(v.__webglFramebuffer,A)}else if(O){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=n.createRenderbuffer(),Bt(v.__webglDepthbuffer[Y],A,!1);else{const nt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,j)}}else{const Y=A.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Bt(v.__webglDepthbuffer,A,!1);else{const nt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,j)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function U(A,v,O){const Y=i.get(A);v!==void 0&&bt(Y.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&P(A)}function y(A){const v=A.texture,O=i.get(A),Y=i.get(v);A.addEventListener("dispose",R);const nt=A.textures,j=A.isWebGLCubeRenderTarget===!0,yt=nt.length>1;if(yt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=v.version,o.memory.textures++),j){O.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[ct]=[];for(let Tt=0;Tt<v.mipmaps.length;Tt++)O.__webglFramebuffer[ct][Tt]=n.createFramebuffer()}else O.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let ct=0;ct<v.mipmaps.length;ct++)O.__webglFramebuffer[ct]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(yt)for(let ct=0,Tt=nt.length;ct<Tt;ct++){const Rt=i.get(nt[ct]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&K(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ct=0;ct<nt.length;ct++){const Tt=nt[ct];O.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ct]);const Rt=r.convert(Tt.format,Tt.colorSpace),ut=r.convert(Tt.type),mt=M(Tt.internalFormat,Rt,ut,Tt.colorSpace,A.isXRRenderTarget===!0),Ft=at(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,mt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,O.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Bt(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),kt(n.TEXTURE_CUBE_MAP,v);for(let ct=0;ct<6;ct++)if(v.mipmaps&&v.mipmaps.length>0)for(let Tt=0;Tt<v.mipmaps.length;Tt++)bt(O.__webglFramebuffer[ct][Tt],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Tt);else bt(O.__webglFramebuffer[ct],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(v)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ct=0,Tt=nt.length;ct<Tt;ct++){const Rt=nt[ct],ut=i.get(Rt);let mt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(mt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,ut.__webglTexture),kt(mt,Rt),bt(O.__webglFramebuffer,A,Rt,n.COLOR_ATTACHMENT0+ct,mt,0),m(Rt)&&d(mt)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ct=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,Y.__webglTexture),kt(ct,v),v.mipmaps&&v.mipmaps.length>0)for(let Tt=0;Tt<v.mipmaps.length;Tt++)bt(O.__webglFramebuffer[Tt],A,v,n.COLOR_ATTACHMENT0,ct,Tt);else bt(O.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,ct,0);m(v)&&d(ct),e.unbindTexture()}A.depthBuffer&&P(A)}function st(A){const v=A.textures;for(let O=0,Y=v.length;O<Y;O++){const nt=v[O];if(m(nt)){const j=T(A),yt=i.get(nt).__webglTexture;e.bindTexture(j,yt),d(j),e.unbindTexture()}}}const X=[],q=[];function Q(A){if(A.samples>0){if(K(A)===!1){const v=A.textures,O=A.width,Y=A.height;let nt=n.COLOR_BUFFER_BIT;const j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(A),ct=v.length>1;if(ct)for(let Rt=0;Rt<v.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer);const Tt=A.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Rt=0;Rt<v.length;Rt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[Rt]);const ut=i.get(v[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,O,Y,0,0,O,Y,nt,n.NEAREST),l===!0&&(X.length=0,q.length=0,X.push(n.COLOR_ATTACHMENT0+Rt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(X.push(j),q.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,X))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let Rt=0;Rt<v.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,yt.__webglColorRenderbuffer[Rt]);const ut=i.get(v[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function at(A){return Math.min(s.maxSamples,A.samples)}function K(A){const v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function $(A){const v=o.render.frame;u.get(A)!==v&&(u.set(A,v),A.update())}function _t(A,v){const O=A.colorSpace,Y=A.format,nt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Ys&&O!==Ui&&(ae.getTransfer(O)===he?(Y!==Dn||nt!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}function lt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=H,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=U,this.setupRenderTarget=y,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=P,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=K}function xb(n,t){function e(i,s=Ui){let r;const o=ae.getTransfer(s);if(i===ei)return n.UNSIGNED_BYTE;if(i===iu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===su)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===up)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ap)return n.BYTE;if(i===lp)return n.SHORT;if(i===Ur)return n.UNSIGNED_SHORT;if(i===nu)return n.INT;if(i===ls)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===Wr)return n.HALF_FLOAT;if(i===fp)return n.ALPHA;if(i===hp)return n.RGB;if(i===Dn)return n.RGBA;if(i===Fr)return n.DEPTH_COMPONENT;if(i===Or)return n.DEPTH_STENCIL;if(i===ru)return n.RED;if(i===ou)return n.RED_INTEGER;if(i===dp)return n.RG;if(i===au)return n.RG_INTEGER;if(i===lu)return n.RGBA_INTEGER;if(i===Vo||i===Go||i===Wo||i===Xo)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===Ql||i===tc||i===ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===ic||i===sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nc||i===ic)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rc||i===oc||i===ac||i===lc||i===cc||i===uc||i===fc||i===hc||i===dc||i===pc||i===mc||i===gc||i===_c||i===vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ac)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_c)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xc||i===Mc||i===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===xc)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sc||i===Ec||i===bc||i===Tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Sb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Rp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Si({vertexShader:Mb,fragmentShader:yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new Ta(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Eb extends Zs{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Sb,d={},T=e.getContextAttributes();let M=null,E=null;const C=[],w=[],R=new le;let L=null;const x=new hn;x.viewport=new pe;const S=new hn;S.viewport=new pe;const I=[x,S],H=new Wx;let W=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let rt=C[it];return rt===void 0&&(rt=new hl,C[it]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(it){let rt=C[it];return rt===void 0&&(rt=new hl,C[it]=rt),rt.getGripSpace()},this.getHand=function(it){let rt=C[it];return rt===void 0&&(rt=new hl,C[it]=rt),rt.getHandSpace()};function D(it){const rt=w.indexOf(it.inputSource);if(rt===-1)return;const bt=C[rt];bt!==void 0&&(bt.update(it.inputSource,it.frame,c||o),bt.dispatchEvent({type:it.type,data:it.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",J);for(let it=0;it<C.length;it++){const rt=w[it];rt!==null&&(w[it]=null,C[it].disconnect(rt))}W=null,V=null,m.reset();for(const it in d)delete d[it];t.setRenderTarget(M),p=null,h=null,f=null,s=null,E=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",J),T.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Bt=null,St=null;T.depth&&(St=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=T.stencil?Or:Fr,Bt=T.stencil?Nr:ls);const P={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(P),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),E=new cs(h.textureWidth,h.textureHeight,{format:Dn,type:ei,depthTexture:new wp(h.textureWidth,h.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const bt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new cs(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(it){for(let rt=0;rt<it.removed.length;rt++){const bt=it.removed[rt],Bt=w.indexOf(bt);Bt>=0&&(w[Bt]=null,C[Bt].disconnect(bt))}for(let rt=0;rt<it.added.length;rt++){const bt=it.added[rt];let Bt=w.indexOf(bt);if(Bt===-1){for(let P=0;P<C.length;P++)if(P>=w.length){w.push(bt),Bt=P;break}else if(w[P]===null){w[P]=bt,Bt=P;break}if(Bt===-1)break}const St=C[Bt];St&&St.connect(bt)}}const G=new B,pt=new B;function xt(it,rt,bt){G.setFromMatrixPosition(rt.matrixWorld),pt.setFromMatrixPosition(bt.matrixWorld);const Bt=G.distanceTo(pt),St=rt.projectionMatrix.elements,P=bt.projectionMatrix.elements,U=St[14]/(St[10]-1),y=St[14]/(St[10]+1),st=(St[9]+1)/St[5],X=(St[9]-1)/St[5],q=(St[8]-1)/St[0],Q=(P[8]+1)/P[0],at=U*q,K=U*Q,$=Bt/(-q+Q),_t=$*-q;if(rt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(_t),it.translateZ($),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),St[10]===-1)it.projectionMatrix.copy(rt.projectionMatrix),it.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const lt=U+$,A=y+$,v=at-_t,O=K+(Bt-_t),Y=st*y/A*lt,nt=X*y/A*lt;it.projectionMatrix.makePerspective(v,O,Y,nt,lt,A),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function Ct(it,rt){rt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(rt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let rt=it.near,bt=it.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),H.near=S.near=x.near=rt,H.far=S.far=x.far=bt,(W!==H.near||V!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),W=H.near,V=H.far),H.layers.mask=it.layers.mask|6,x.layers.mask=H.layers.mask&3,S.layers.mask=H.layers.mask&5;const Bt=it.parent,St=H.cameras;Ct(H,Bt);for(let P=0;P<St.length;P++)Ct(St[P],Bt);St.length===2?xt(H,x,S):H.projectionMatrix.copy(x.projectionMatrix),kt(it,H,Bt)};function kt(it,rt,bt){bt===null?it.matrix.copy(rt.matrixWorld):(it.matrix.copy(bt.matrixWorld),it.matrix.invert(),it.matrix.multiply(rt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(rt.projectionMatrix),it.projectionMatrixInverse.copy(rt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Br*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(it){l=it,h!==null&&(h.fixedFoveation=it),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(it){return d[it]};let ne=null;function re(it,rt){if(u=rt.getViewerPose(c||o),g=rt,u!==null){const bt=u.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let Bt=!1;bt.length!==H.cameras.length&&(H.cameras.length=0,Bt=!0);for(let y=0;y<bt.length;y++){const st=bt[y];let X=null;if(p!==null)X=p.getViewport(st);else{const Q=f.getViewSubImage(h,st);X=Q.viewport,y===0&&(t.setRenderTargetTextures(E,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(E))}let q=I[y];q===void 0&&(q=new hn,q.layers.enable(y),q.viewport=new pe,I[y]=q),q.matrix.fromArray(st.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(st.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(X.x,X.y,X.width,X.height),y===0&&(H.matrix.copy(q.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Bt===!0&&H.cameras.push(q)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const y=f.getDepthInformation(bt[0]);y&&y.isValid&&y.texture&&m.init(y,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let y=0;y<bt.length;y++){const st=bt[y].camera;if(st){let X=d[st];X||(X=new Rp,d[st]=X);const q=f.getCameraImage(st);X.sourceTexture=q}}}}for(let bt=0;bt<C.length;bt++){const Bt=w[bt],St=C[bt];Bt!==null&&St!==void 0&&St.update(Bt,rt,c||o)}ne&&ne(it,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),g=null}const Qt=new Ip;Qt.setAnimationLoop(re),this.setAnimationLoop=function(it){ne=it},this.dispose=function(){}}}const Yi=new ni,bb=new ce;function Tb(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Sp(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,T,M,E){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,E)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,T,M):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===tn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===tn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const T=t.get(d),M=T.envMap,E=T.envMapRotation;M&&(m.envMap.value=M,Yi.copy(E),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(bb.makeRotationFromEuler(Yi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,T,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===tn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const T=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ab(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,M){const E=M.program;i.uniformBlockBinding(T,E)}function c(T,M){let E=s[T.id];E===void 0&&(g(T),E=u(T),s[T.id]=E,T.addEventListener("dispose",m));const C=M.program;i.updateUBOMapping(T,C);const w=t.render.frame;r[T.id]!==w&&(h(T),r[T.id]=w)}function u(T){const M=f();T.__bindingPointIndex=M;const E=n.createBuffer(),C=T.__size,w=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,E),E}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(T){const M=s[T.id],E=T.uniforms,C=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,R=E.length;w<R;w++){const L=Array.isArray(E[w])?E[w]:[E[w]];for(let x=0,S=L.length;x<S;x++){const I=L[x];if(p(I,w,x,C)===!0){const H=I.__offset,W=Array.isArray(I.value)?I.value:[I.value];let V=0;for(let D=0;D<W.length;D++){const N=W[D],J=_(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,H+V,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,V),V+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(T,M,E,C){const w=T.value,R=M+"_"+E;if(C[R]===void 0)return typeof w=="number"||typeof w=="boolean"?C[R]=w:C[R]=w.clone(),!0;{const L=C[R];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return C[R]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(T){const M=T.uniforms;let E=0;const C=16;for(let R=0,L=M.length;R<L;R++){const x=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,I=x.length;S<I;S++){const H=x[S],W=Array.isArray(H.value)?H.value:[H.value];for(let V=0,D=W.length;V<D;V++){const N=W[V],J=_(N),G=E%C,pt=G%J.boundary,xt=G+pt;E+=pt,xt!==0&&C-xt<J.storage&&(E+=C-xt),H.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=E,E+=J.storage}}}const w=E%C;return w>0&&(E+=C-w),T.__size=E,T.__cache={},this}function _(T){const M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function m(T){const M=T.target;M.removeEventListener("dispose",m);const E=o.indexOf(M.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(const T in s)n.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class wb{constructor(t={}){const{canvas:e=ex(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const T=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1;this._outputColorSpace=fn;let w=0,R=0,L=null,x=-1,S=null;const I=new pe,H=new pe;let W=null;const V=new Zt(0);let D=0,N=e.width,J=e.height,G=1,pt=null,xt=null;const Ct=new pe(0,0,N,J),kt=new pe(0,0,N,J);let ne=!1;const re=new du;let Qt=!1,it=!1;const rt=new ce,bt=new B,Bt=new pe,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let P=!1;function U(){return L===null?G:1}let y=i;function st(b,z){return e.getContext(b,z)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qc}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),y===null){const z="webgl2";if(y=st(z,b),y===null)throw st(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let X,q,Q,at,K,$,_t,lt,A,v,O,Y,nt,j,yt,ct,Tt,Rt,ut,mt,Ft,Ut,vt,Yt;function F(){X=new OS(y),X.init(),Ut=new xb(y,X),q=new PS(y,X,t,Ut),Q=new _b(y,X),q.reversedDepthBuffer&&h&&Q.buffers.depth.setReversed(!0),at=new kS(y),K=new sb,$=new vb(y,X,Q,K,q,Ut,at),_t=new LS(E),lt=new FS(E),A=new qx(y),vt=new RS(y,A),v=new BS(y,A,at,vt),O=new VS(y,v,A,at),ut=new HS(y,q,$),ct=new DS(K),Y=new ib(E,_t,lt,X,q,vt,ct),nt=new Tb(E,K),j=new ob,yt=new hb(X),Rt=new wS(E,_t,lt,Q,O,p,l),Tt=new mb(E,O,q),Yt=new Ab(y,at,q,Q),mt=new CS(y,X,at),Ft=new zS(y,X,at),at.programs=Y.programs,E.capabilities=q,E.extensions=X,E.properties=K,E.renderLists=j,E.shadowMap=Tt,E.state=Q,E.info=at}F();const dt=new Eb(E,y);this.xr=dt,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){const b=X.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=X.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(N,J,!1))},this.getSize=function(b){return b.set(N,J)},this.setSize=function(b,z,Z=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=b,J=z,e.width=Math.floor(b*G),e.height=Math.floor(z*G),Z===!0&&(e.style.width=b+"px",e.style.height=z+"px"),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(N*G,J*G).floor()},this.setDrawingBufferSize=function(b,z,Z){N=b,J=z,G=Z,e.width=Math.floor(b*Z),e.height=Math.floor(z*Z),this.setViewport(0,0,b,z)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(Ct)},this.setViewport=function(b,z,Z,tt){b.isVector4?Ct.set(b.x,b.y,b.z,b.w):Ct.set(b,z,Z,tt),Q.viewport(I.copy(Ct).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(kt)},this.setScissor=function(b,z,Z,tt){b.isVector4?kt.set(b.x,b.y,b.z,b.w):kt.set(b,z,Z,tt),Q.scissor(H.copy(kt).multiplyScalar(G).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(b){Q.setScissorTest(ne=b)},this.setOpaqueSort=function(b){pt=b},this.setTransparentSort=function(b){xt=b},this.getClearColor=function(b){return b.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,Z=!0){let tt=0;if(b){let k=!1;if(L!==null){const ht=L.texture.format;k=ht===lu||ht===au||ht===ou}if(k){const ht=L.texture.type,Et=ht===ei||ht===ls||ht===Ur||ht===Nr||ht===iu||ht===su,It=Rt.getClearColor(),Pt=Rt.getClearAlpha(),Gt=It.r,Wt=It.g,Ht=It.b;Et?(g[0]=Gt,g[1]=Wt,g[2]=Ht,g[3]=Pt,y.clearBufferuiv(y.COLOR,0,g)):(_[0]=Gt,_[1]=Wt,_[2]=Ht,_[3]=Pt,y.clearBufferiv(y.COLOR,0,_))}else tt|=y.COLOR_BUFFER_BIT}z&&(tt|=y.DEPTH_BUFFER_BIT),Z&&(tt|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Rt.dispose(),j.dispose(),yt.dispose(),K.dispose(),_t.dispose(),lt.dispose(),O.dispose(),vt.dispose(),Yt.dispose(),Y.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Bn),dt.removeEventListener("sessionend",gu),zi.stop()};function gt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const b=at.autoReset,z=Tt.enabled,Z=Tt.autoUpdate,tt=Tt.needsUpdate,k=Tt.type;F(),at.autoReset=b,Tt.enabled=z,Tt.autoUpdate=Z,Tt.needsUpdate=tt,Tt.type=k}function ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ot(b){const z=b.target;z.removeEventListener("dispose",ot),Nt(z)}function Nt(b){Xt(b),K.remove(b)}function Xt(b){const z=K.get(b).programs;z!==void 0&&(z.forEach(function(Z){Y.releaseProgram(Z)}),b.isShaderMaterial&&Y.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,Z,tt,k,ht){z===null&&(z=St);const Et=k.isMesh&&k.matrixWorld.determinant()<0,It=Bp(b,z,Z,tt,k);Q.setMaterial(tt,Et);let Pt=Z.index,Gt=1;if(tt.wireframe===!0){if(Pt=v.getWireframeAttribute(Z),Pt===void 0)return;Gt=2}const Wt=Z.drawRange,Ht=Z.attributes.position;let te=Wt.start*Gt,fe=(Wt.start+Wt.count)*Gt;ht!==null&&(te=Math.max(te,ht.start*Gt),fe=Math.min(fe,(ht.start+ht.count)*Gt)),Pt!==null?(te=Math.max(te,0),fe=Math.min(fe,Pt.count)):Ht!=null&&(te=Math.max(te,0),fe=Math.min(fe,Ht.count));const Te=fe-te;if(Te<0||Te===1/0)return;vt.setup(k,tt,It,Z,Pt);let ye,ge=mt;if(Pt!==null&&(ye=A.get(Pt),ge=Ft,ge.setIndex(ye)),k.isMesh)tt.wireframe===!0?(Q.setLineWidth(tt.wireframeLinewidth*U()),ge.setMode(y.LINES)):ge.setMode(y.TRIANGLES);else if(k.isLine){let Vt=tt.linewidth;Vt===void 0&&(Vt=1),Q.setLineWidth(Vt*U()),k.isLineSegments?ge.setMode(y.LINES):k.isLineLoop?ge.setMode(y.LINE_LOOP):ge.setMode(y.LINE_STRIP)}else k.isPoints?ge.setMode(y.POINTS):k.isSprite&&ge.setMode(y.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))ge.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Vt=k._multiDrawStarts,Se=k._multiDrawCounts,oe=k._multiDrawCount,an=Pt?A.get(Pt).bytesPerElement:1,ps=K.get(tt).currentProgram.getUniforms();for(let ln=0;ln<oe;ln++)ps.setValue(y,"_gl_DrawID",ln),ge.render(Vt[ln]/an,Se[ln])}else if(k.isInstancedMesh)ge.renderInstances(te,Te,k.count);else if(Z.isInstancedBufferGeometry){const Vt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Se=Math.min(Z.instanceCount,Vt);ge.renderInstances(te,Te,Se)}else ge.render(te,Te)};function xe(b,z,Z){b.transparent===!0&&b.side===qn&&b.forceSinglePass===!1?(b.side=tn,b.needsUpdate=!0,Yr(b,z,Z),b.side=yi,b.needsUpdate=!0,Yr(b,z,Z),b.side=qn):Yr(b,z,Z)}this.compile=function(b,z,Z=null){Z===null&&(Z=b),d=yt.get(Z),d.init(z),M.push(d),Z.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),b!==Z&&b.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();const tt=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ht=k.material;if(ht)if(Array.isArray(ht))for(let Et=0;Et<ht.length;Et++){const It=ht[Et];xe(It,Z,k),tt.add(It)}else xe(ht,Z,k),tt.add(ht)}),d=M.pop(),tt},this.compileAsync=function(b,z,Z=null){const tt=this.compile(b,z,Z);return new Promise(k=>{function ht(){if(tt.forEach(function(Et){K.get(Et).currentProgram.isReady()&&tt.delete(Et)}),tt.size===0){k(b);return}setTimeout(ht,10)}X.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ue=null;function ii(b){ue&&ue(b)}function Bn(){zi.stop()}function gu(){zi.start()}const zi=new Ip;zi.setAnimationLoop(ii),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(b){ue=b,dt.setAnimationLoop(b),b===null?zi.stop():zi.start()},dt.addEventListener("sessionstart",Bn),dt.addEventListener("sessionend",gu),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(z),z=dt.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,z,L),d=yt.get(b,M.length),d.init(z),M.push(d),rt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),re.setFromProjectionMatrix(rt,Kn,z.reversedDepth),it=this.localClippingEnabled,Qt=ct.init(this.clippingPlanes,it),m=j.get(b,T.length),m.init(),T.push(m),dt.enabled===!0&&dt.isPresenting===!0){const ht=E.xr.getDepthSensingMesh();ht!==null&&Ra(ht,z,-1/0,E.sortObjects)}Ra(b,z,0,E.sortObjects),m.finish(),E.sortObjects===!0&&m.sort(pt,xt),P=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,P&&Rt.addToRenderList(m,b),this.info.render.frame++,Qt===!0&&ct.beginShadows();const Z=d.state.shadowsArray;Tt.render(Z,b,z),Qt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,k=m.transmissive;if(d.setupLights(),z.isArrayCamera){const ht=z.cameras;if(k.length>0)for(let Et=0,It=ht.length;Et<It;Et++){const Pt=ht[Et];vu(tt,k,b,Pt)}P&&Rt.render(b);for(let Et=0,It=ht.length;Et<It;Et++){const Pt=ht[Et];_u(m,b,Pt,Pt.viewport)}}else k.length>0&&vu(tt,k,b,z),P&&Rt.render(b),_u(m,b,z);L!==null&&R===0&&($.updateMultisampleRenderTarget(L),$.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(E,b,z),vt.resetDefaultState(),x=-1,S=null,M.pop(),M.length>0?(d=M[M.length-1],Qt===!0&&ct.setGlobalState(E.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Ra(b,z,Z,tt){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||re.intersectsSprite(b)){tt&&Bt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(rt);const Et=O.update(b),It=b.material;It.visible&&m.push(b,Et,It,Z,Bt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||re.intersectsObject(b))){const Et=O.update(b),It=b.material;if(tt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Bt.copy(b.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Bt.copy(Et.boundingSphere.center)),Bt.applyMatrix4(b.matrixWorld).applyMatrix4(rt)),Array.isArray(It)){const Pt=Et.groups;for(let Gt=0,Wt=Pt.length;Gt<Wt;Gt++){const Ht=Pt[Gt],te=It[Ht.materialIndex];te&&te.visible&&m.push(b,Et,te,Z,Bt.z,Ht)}}else It.visible&&m.push(b,Et,It,Z,Bt.z,null)}}const ht=b.children;for(let Et=0,It=ht.length;Et<It;Et++)Ra(ht[Et],z,Z,tt)}function _u(b,z,Z,tt){const k=b.opaque,ht=b.transmissive,Et=b.transparent;d.setupLightsView(Z),Qt===!0&&ct.setGlobalState(E.clippingPlanes,Z),tt&&Q.viewport(I.copy(tt)),k.length>0&&$r(k,z,Z),ht.length>0&&$r(ht,z,Z),Et.length>0&&$r(Et,z,Z),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function vu(b,z,Z,tt){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[tt.id]===void 0&&(d.state.transmissionRenderTarget[tt.id]=new cs(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?Wr:ei,minFilter:ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const ht=d.state.transmissionRenderTarget[tt.id],Et=tt.viewport||I;ht.setSize(Et.z*E.transmissionResolutionScale,Et.w*E.transmissionResolutionScale);const It=E.getRenderTarget(),Pt=E.getActiveCubeFace(),Gt=E.getActiveMipmapLevel();E.setRenderTarget(ht),E.getClearColor(V),D=E.getClearAlpha(),D<1&&E.setClearColor(16777215,.5),E.clear(),P&&Rt.render(Z);const Wt=E.toneMapping;E.toneMapping=Oi;const Ht=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),d.setupLightsView(tt),Qt===!0&&ct.setGlobalState(E.clippingPlanes,tt),$r(b,Z,tt),$.updateMultisampleRenderTarget(ht),$.updateRenderTargetMipmap(ht),X.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let fe=0,Te=z.length;fe<Te;fe++){const ye=z[fe],ge=ye.object,Vt=ye.geometry,Se=ye.material,oe=ye.group;if(Se.side===qn&&ge.layers.test(tt.layers)){const an=Se.side;Se.side=tn,Se.needsUpdate=!0,xu(ge,Z,tt,Vt,Se,oe),Se.side=an,Se.needsUpdate=!0,te=!0}}te===!0&&($.updateMultisampleRenderTarget(ht),$.updateRenderTargetMipmap(ht))}E.setRenderTarget(It,Pt,Gt),E.setClearColor(V,D),Ht!==void 0&&(tt.viewport=Ht),E.toneMapping=Wt}function $r(b,z,Z){const tt=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ht=b.length;k<ht;k++){const Et=b[k],It=Et.object,Pt=Et.geometry,Gt=Et.group;let Wt=Et.material;Wt.allowOverride===!0&&tt!==null&&(Wt=tt),It.layers.test(Z.layers)&&xu(It,z,Z,Pt,Wt,Gt)}}function xu(b,z,Z,tt,k,ht){b.onBeforeRender(E,z,Z,tt,k,ht),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(E,z,Z,tt,b,ht),k.transparent===!0&&k.side===qn&&k.forceSinglePass===!1?(k.side=tn,k.needsUpdate=!0,E.renderBufferDirect(Z,z,tt,k,b,ht),k.side=yi,k.needsUpdate=!0,E.renderBufferDirect(Z,z,tt,k,b,ht),k.side=qn):E.renderBufferDirect(Z,z,tt,k,b,ht),b.onAfterRender(E,z,Z,tt,k,ht)}function Yr(b,z,Z){z.isScene!==!0&&(z=St);const tt=K.get(b),k=d.state.lights,ht=d.state.shadowsArray,Et=k.state.version,It=Y.getParameters(b,k.state,ht,z,Z),Pt=Y.getProgramCacheKey(It);let Gt=tt.programs;tt.environment=b.isMeshStandardMaterial?z.environment:null,tt.fog=z.fog,tt.envMap=(b.isMeshStandardMaterial?lt:_t).get(b.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Gt===void 0&&(b.addEventListener("dispose",ot),Gt=new Map,tt.programs=Gt);let Wt=Gt.get(Pt);if(Wt!==void 0){if(tt.currentProgram===Wt&&tt.lightsStateVersion===Et)return yu(b,It),Wt}else It.uniforms=Y.getUniforms(b),b.onBeforeCompile(It,E),Wt=Y.acquireProgram(It,Pt),Gt.set(Pt,Wt),tt.uniforms=It.uniforms;const Ht=tt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ht.clippingPlanes=ct.uniform),yu(b,It),tt.needsLights=kp(b),tt.lightsStateVersion=Et,tt.needsLights&&(Ht.ambientLightColor.value=k.state.ambient,Ht.lightProbe.value=k.state.probe,Ht.directionalLights.value=k.state.directional,Ht.directionalLightShadows.value=k.state.directionalShadow,Ht.spotLights.value=k.state.spot,Ht.spotLightShadows.value=k.state.spotShadow,Ht.rectAreaLights.value=k.state.rectArea,Ht.ltc_1.value=k.state.rectAreaLTC1,Ht.ltc_2.value=k.state.rectAreaLTC2,Ht.pointLights.value=k.state.point,Ht.pointLightShadows.value=k.state.pointShadow,Ht.hemisphereLights.value=k.state.hemi,Ht.directionalShadowMap.value=k.state.directionalShadowMap,Ht.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ht.spotShadowMap.value=k.state.spotShadowMap,Ht.spotLightMatrix.value=k.state.spotLightMatrix,Ht.spotLightMap.value=k.state.spotLightMap,Ht.pointShadowMap.value=k.state.pointShadowMap,Ht.pointShadowMatrix.value=k.state.pointShadowMatrix),tt.currentProgram=Wt,tt.uniformsList=null,Wt}function Mu(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=qo.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function yu(b,z){const Z=K.get(b);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Bp(b,z,Z,tt,k){z.isScene!==!0&&(z=St),$.resetTextureUnits();const ht=z.fog,Et=tt.isMeshStandardMaterial?z.environment:null,It=L===null?E.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ys,Pt=(tt.isMeshStandardMaterial?lt:_t).get(tt.envMap||Et),Gt=tt.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Wt=!!Z.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Ht=!!Z.morphAttributes.position,te=!!Z.morphAttributes.normal,fe=!!Z.morphAttributes.color;let Te=Oi;tt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Te=E.toneMapping);const ye=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ge=ye!==void 0?ye.length:0,Vt=K.get(tt),Se=d.state.lights;if(Qt===!0&&(it===!0||b!==S)){const qe=b===S&&tt.id===x;ct.setState(tt,b,qe)}let oe=!1;tt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Se.state.version||Vt.outputColorSpace!==It||k.isBatchedMesh&&Vt.batching===!1||!k.isBatchedMesh&&Vt.batching===!0||k.isBatchedMesh&&Vt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Vt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Vt.instancing===!1||!k.isInstancedMesh&&Vt.instancing===!0||k.isSkinnedMesh&&Vt.skinning===!1||!k.isSkinnedMesh&&Vt.skinning===!0||k.isInstancedMesh&&Vt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Vt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Vt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Vt.instancingMorph===!1&&k.morphTexture!==null||Vt.envMap!==Pt||tt.fog===!0&&Vt.fog!==ht||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ct.numPlanes||Vt.numIntersection!==ct.numIntersection)||Vt.vertexAlphas!==Gt||Vt.vertexTangents!==Wt||Vt.morphTargets!==Ht||Vt.morphNormals!==te||Vt.morphColors!==fe||Vt.toneMapping!==Te||Vt.morphTargetsCount!==ge)&&(oe=!0):(oe=!0,Vt.__version=tt.version);let an=Vt.currentProgram;oe===!0&&(an=Yr(tt,z,k));let ps=!1,ln=!1,tr=!1;const Ee=an.getUniforms(),xn=Vt.uniforms;if(Q.useProgram(an.program)&&(ps=!0,ln=!0,tr=!0),tt.id!==x&&(x=tt.id,ln=!0),ps||S!==b){Q.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ee.setValue(y,"projectionMatrix",b.projectionMatrix),Ee.setValue(y,"viewMatrix",b.matrixWorldInverse);const en=Ee.map.cameraPosition;en!==void 0&&en.setValue(y,bt.setFromMatrixPosition(b.matrixWorld)),q.logarithmicDepthBuffer&&Ee.setValue(y,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ee.setValue(y,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,ln=!0,tr=!0)}if(k.isSkinnedMesh){Ee.setOptional(y,k,"bindMatrix"),Ee.setOptional(y,k,"bindMatrixInverse");const qe=k.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Ee.setValue(y,"boneTexture",qe.boneTexture,$))}k.isBatchedMesh&&(Ee.setOptional(y,k,"batchingTexture"),Ee.setValue(y,"batchingTexture",k._matricesTexture,$),Ee.setOptional(y,k,"batchingIdTexture"),Ee.setValue(y,"batchingIdTexture",k._indirectTexture,$),Ee.setOptional(y,k,"batchingColorTexture"),k._colorsTexture!==null&&Ee.setValue(y,"batchingColorTexture",k._colorsTexture,$));const Mn=Z.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&ut.update(k,Z,an),(ln||Vt.receiveShadow!==k.receiveShadow)&&(Vt.receiveShadow=k.receiveShadow,Ee.setValue(y,"receiveShadow",k.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(xn.envMap.value=Pt,xn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&z.environment!==null&&(xn.envMapIntensity.value=z.environmentIntensity),ln&&(Ee.setValue(y,"toneMappingExposure",E.toneMappingExposure),Vt.needsLights&&zp(xn,tr),ht&&tt.fog===!0&&nt.refreshFogUniforms(xn,ht),nt.refreshMaterialUniforms(xn,tt,G,J,d.state.transmissionRenderTarget[b.id]),qo.upload(y,Mu(Vt),xn,$)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(qo.upload(y,Mu(Vt),xn,$),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ee.setValue(y,"center",k.center),Ee.setValue(y,"modelViewMatrix",k.modelViewMatrix),Ee.setValue(y,"normalMatrix",k.normalMatrix),Ee.setValue(y,"modelMatrix",k.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const qe=tt.uniformsGroups;for(let en=0,Ca=qe.length;en<Ca;en++){const ki=qe[en];Yt.update(ki,an),Yt.bind(ki,an)}}return an}function zp(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function kp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,z,Z){const tt=K.get(b);tt.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),K.get(b.texture).__webglTexture=z,K.get(b.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Z,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){const Z=K.get(b);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0};const Hp=y.createFramebuffer();this.setRenderTarget=function(b,z=0,Z=0){L=b,w=z,R=Z;let tt=!0,k=null,ht=!1,Et=!1;if(b){const Pt=K.get(b);if(Pt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(y.FRAMEBUFFER,null),tt=!1;else if(Pt.__webglFramebuffer===void 0)$.setupRenderTarget(b);else if(Pt.__hasExternalTextures)$.rebindTextures(b,K.get(b.texture).__webglTexture,K.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ht=b.depthTexture;if(Pt.__boundDepthTexture!==Ht){if(Ht!==null&&K.has(Ht)&&(b.width!==Ht.image.width||b.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(b)}}const Gt=b.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Et=!0);const Wt=K.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Wt[z])?k=Wt[z][Z]:k=Wt[z],ht=!0):b.samples>0&&$.useMultisampledRTT(b)===!1?k=K.get(b).__webglMultisampledFramebuffer:Array.isArray(Wt)?k=Wt[Z]:k=Wt,I.copy(b.viewport),H.copy(b.scissor),W=b.scissorTest}else I.copy(Ct).multiplyScalar(G).floor(),H.copy(kt).multiplyScalar(G).floor(),W=ne;if(Z!==0&&(k=Hp),Q.bindFramebuffer(y.FRAMEBUFFER,k)&&tt&&Q.drawBuffers(b,k),Q.viewport(I),Q.scissor(H),Q.setScissorTest(W),ht){const Pt=K.get(b.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pt.__webglTexture,Z)}else if(Et){const Pt=z;for(let Gt=0;Gt<b.textures.length;Gt++){const Wt=K.get(b.textures[Gt]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+Gt,Wt.__webglTexture,Z,Pt)}}else if(b!==null&&Z!==0){const Pt=K.get(b.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Pt.__webglTexture,Z)}x=-1},this.readRenderTargetPixels=function(b,z,Z,tt,k,ht,Et,It=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=K.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Et!==void 0&&(Pt=Pt[Et]),Pt){Q.bindFramebuffer(y.FRAMEBUFFER,Pt);try{const Gt=b.textures[It],Wt=Gt.format,Ht=Gt.type;if(!q.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-tt&&Z>=0&&Z<=b.height-k&&(b.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+It),y.readPixels(z,Z,tt,k,Ut.convert(Wt),Ut.convert(Ht),ht))}finally{const Gt=L!==null?K.get(L).__webglFramebuffer:null;Q.bindFramebuffer(y.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(b,z,Z,tt,k,ht,Et,It=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=K.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Et!==void 0&&(Pt=Pt[Et]),Pt)if(z>=0&&z<=b.width-tt&&Z>=0&&Z<=b.height-k){Q.bindFramebuffer(y.FRAMEBUFFER,Pt);const Gt=b.textures[It],Wt=Gt.format,Ht=Gt.type;if(!q.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,te),y.bufferData(y.PIXEL_PACK_BUFFER,ht.byteLength,y.STREAM_READ),b.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+It),y.readPixels(z,Z,tt,k,Ut.convert(Wt),Ut.convert(Ht),0);const fe=L!==null?K.get(L).__webglFramebuffer:null;Q.bindFramebuffer(y.FRAMEBUFFER,fe);const Te=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await nx(y,Te,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,te),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,ht),y.deleteBuffer(te),y.deleteSync(Te),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,Z=0){const tt=Math.pow(2,-Z),k=Math.floor(b.image.width*tt),ht=Math.floor(b.image.height*tt),Et=z!==null?z.x:0,It=z!==null?z.y:0;$.setTexture2D(b,0),y.copyTexSubImage2D(y.TEXTURE_2D,Z,0,0,Et,It,k,ht),Q.unbindTexture()};const Vp=y.createFramebuffer(),Gp=y.createFramebuffer();this.copyTextureToTexture=function(b,z,Z=null,tt=null,k=0,ht=null){ht===null&&(k!==0?(zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=k,k=0):ht=0);let Et,It,Pt,Gt,Wt,Ht,te,fe,Te;const ye=b.isCompressedTexture?b.mipmaps[ht]:b.image;if(Z!==null)Et=Z.max.x-Z.min.x,It=Z.max.y-Z.min.y,Pt=Z.isBox3?Z.max.z-Z.min.z:1,Gt=Z.min.x,Wt=Z.min.y,Ht=Z.isBox3?Z.min.z:0;else{const Mn=Math.pow(2,-k);Et=Math.floor(ye.width*Mn),It=Math.floor(ye.height*Mn),b.isDataArrayTexture?Pt=ye.depth:b.isData3DTexture?Pt=Math.floor(ye.depth*Mn):Pt=1,Gt=0,Wt=0,Ht=0}tt!==null?(te=tt.x,fe=tt.y,Te=tt.z):(te=0,fe=0,Te=0);const ge=Ut.convert(z.format),Vt=Ut.convert(z.type);let Se;z.isData3DTexture?($.setTexture3D(z,0),Se=y.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?($.setTexture2DArray(z,0),Se=y.TEXTURE_2D_ARRAY):($.setTexture2D(z,0),Se=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,z.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,z.unpackAlignment);const oe=y.getParameter(y.UNPACK_ROW_LENGTH),an=y.getParameter(y.UNPACK_IMAGE_HEIGHT),ps=y.getParameter(y.UNPACK_SKIP_PIXELS),ln=y.getParameter(y.UNPACK_SKIP_ROWS),tr=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,ye.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,ye.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Gt),y.pixelStorei(y.UNPACK_SKIP_ROWS,Wt),y.pixelStorei(y.UNPACK_SKIP_IMAGES,Ht);const Ee=b.isDataArrayTexture||b.isData3DTexture,xn=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const Mn=K.get(b),qe=K.get(z),en=K.get(Mn.__renderTarget),Ca=K.get(qe.__renderTarget);Q.bindFramebuffer(y.READ_FRAMEBUFFER,en.__webglFramebuffer),Q.bindFramebuffer(y.DRAW_FRAMEBUFFER,Ca.__webglFramebuffer);for(let ki=0;ki<Pt;ki++)Ee&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,K.get(b).__webglTexture,k,Ht+ki),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,K.get(z).__webglTexture,ht,Te+ki)),y.blitFramebuffer(Gt,Wt,Et,It,te,fe,Et,It,y.DEPTH_BUFFER_BIT,y.NEAREST);Q.bindFramebuffer(y.READ_FRAMEBUFFER,null),Q.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(k!==0||b.isRenderTargetTexture||K.has(b)){const Mn=K.get(b),qe=K.get(z);Q.bindFramebuffer(y.READ_FRAMEBUFFER,Vp),Q.bindFramebuffer(y.DRAW_FRAMEBUFFER,Gp);for(let en=0;en<Pt;en++)Ee?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Mn.__webglTexture,k,Ht+en):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Mn.__webglTexture,k),xn?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,qe.__webglTexture,ht,Te+en):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,qe.__webglTexture,ht),k!==0?y.blitFramebuffer(Gt,Wt,Et,It,te,fe,Et,It,y.COLOR_BUFFER_BIT,y.NEAREST):xn?y.copyTexSubImage3D(Se,ht,te,fe,Te+en,Gt,Wt,Et,It):y.copyTexSubImage2D(Se,ht,te,fe,Gt,Wt,Et,It);Q.bindFramebuffer(y.READ_FRAMEBUFFER,null),Q.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else xn?b.isDataTexture||b.isData3DTexture?y.texSubImage3D(Se,ht,te,fe,Te,Et,It,Pt,ge,Vt,ye.data):z.isCompressedArrayTexture?y.compressedTexSubImage3D(Se,ht,te,fe,Te,Et,It,Pt,ge,ye.data):y.texSubImage3D(Se,ht,te,fe,Te,Et,It,Pt,ge,Vt,ye):b.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,ht,te,fe,Et,It,ge,Vt,ye.data):b.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,ht,te,fe,ye.width,ye.height,ge,ye.data):y.texSubImage2D(y.TEXTURE_2D,ht,te,fe,Et,It,ge,Vt,ye);y.pixelStorei(y.UNPACK_ROW_LENGTH,oe),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,an),y.pixelStorei(y.UNPACK_SKIP_PIXELS,ps),y.pixelStorei(y.UNPACK_SKIP_ROWS,ln),y.pixelStorei(y.UNPACK_SKIP_IMAGES,tr),ht===0&&z.generateMipmaps&&y.generateMipmap(Se),Q.unbindTexture()},this.initRenderTarget=function(b){K.get(b).__webglFramebuffer===void 0&&$.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?$.setTextureCube(b,0):b.isData3DTexture?$.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?$.setTexture2DArray(b,0):$.setTexture2D(b,0),Q.unbindTexture()},this.resetState=function(){w=0,R=0,L=null,Q.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}class Eh{elapsed=0;frames=0;slow=0;fast=0;recovery=5;lastRaise=-1/0;time=0;scale=1;resetWindow(){this.elapsed=this.frames=this.slow=this.fast=0}sample(t){if(t<=0||t>500){this.resetWindow();return}if(this.elapsed+=t,this.time+=t,this.frames++,this.elapsed<1e3)return;const e=this.frames*1e3/this.elapsed;if(this.frames=this.elapsed=0,this.slow=e<48?this.slow+1:0,this.fast=e>=58?this.fast+1:0,this.slow>=2&&this.scale>.5)this.time-this.lastRaise<5e3&&(this.recovery=Math.min(60,this.recovery*2)),this.scale-=.25;else if(this.fast>=this.recovery&&this.scale<1)this.lastRaise=this.time,this.scale+=.25;else return;return this.resetWindow(),this.scale}}const Jt=n=>Math.floor(n/16),bl=n=>Math.floor(n)&15,bh=(n,t,e)=>bl(n)+16*bl(e)+256*bl(t),ke=(n,t)=>n+","+t,Cc=new WeakMap,Rb=n=>Cc.delete(n);function Cb(n){let t=Cc.get(n);if(!t){t=[];for(let e=0;e<n.length;e++)(n[e]===28||n[e]===34||n[e]===39)&&t.push(e);Cc.set(n,t)}return t}class Pb extends Zn{lamps=Array.from({length:4},()=>new Hx(16760160,0,9,2));previous;stamp="";constructor(){super(),this.add(...this.lamps)}update(t,e){const i=[t.revision,Math.floor(e.x),Math.floor(e.y),Math.floor(e.z)].join();if(this.previous===t&&this.stamp===i)return;this.previous=t,this.stamp=i;const s=[];for(let r=Jt(e.x-16);r<=Jt(e.x+16);r++)for(let o=Jt(e.z-16);o<=Jt(e.z+16);o++){const a=t.columns.get(ke(r,o));if(a)for(let l=Math.max(0,Jt(e.y-16));l<=Math.min(7,Jt(e.y+16));l++){const c=a.layers[l].data;for(const u of Cb(c)){const f=c[u],h=new B(r*16+(u&15)+.5,l*16+(u>>8)+(f===34?.9:f===39?1.1:.55),o*16+(u>>4&15)+.5),p=h.distanceToSquared(e);p>=256||s.length===4&&p>=s[3].d||(s.push({pos:h,d:p,id:f}),s.sort((g,_)=>g.d-_.d),s.length>4&&s.pop())}}}this.lamps.forEach((r,o)=>{const a=s[o];if(!a){r.intensity=0;return}r.position.copy(a.pos),r.color.setHex(a.id===39?16771988:a.id===28?16763509:16753746),r.intensity=(a.id===34?9:16)*Math.min(1,(256-a.d)/96)})}}class Db{mesh=new ba(new _n,new qr,5400);last="";constructor(){this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.receiveShadow=!0}update(t,e,i){const s=Jt(i.x),r=Jt(i.z),o=[s,r,t.revision].join();if(this.last===o||!t.ready||t.pool.queue.length>12)return;this.last=o;const a=new Zt,l=new ce;this.mesh.count=0;const c=(u,f,h,p,g,_)=>{const m=this.mesh.count++;this.mesh.setMatrixAt(m,l.makeScale(p,g,p).setPosition(u,f,h)),this.mesh.setColorAt(m,a.set(_))};for(let u=s-2;u<=s+2;u++)for(let f=r-2;f<=r+2;f++)if(t.columns.has(ke(u,f)))for(let h=u*16;h<u*16+16;h++)for(let p=f*16;p<f*16+16;p++){const g=e.hash(h+13,p-4);if(g%6||this.mesh.count>5395)continue;const _=e.sample(h,p).h+1;if(t.read(h,_-1,p)!==1||t.read(h,_,p))continue;const m=h+.25+(g>>>6)%50/100,d=p+.25+(g>>>14)%50/100;g%30===0?(c(m,_+.15,d,.056,.3,4421434),c(m,_+.33,d,.21,.14,[16737904,16764213,16774350,9797887][(g>>>16)%4]),c(m,_+.42,d,.085,.06,16759351)):(c(m,_+.1,d,.08,.2,7383607),c(m+.07,_+.065,d+.06,.09,.13,11655501))}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const Lb=["牛","绵羊","鸡","兔子","狐狸","鹿","乌龟","鱼"];function Ib(n,t){const e=n==="海洋"?[7]:n==="沼泽"?[6,7]:n==="森林"?[4,5,3]:n==="雪山"?[3,4]:n==="沙漠"?[3]:[0,1,2,3];return e[t%e.length]}const Ub=[9655094,16774361,16777215,12753021,14903335,12220225,5805131,16749884];class Th{friends=new Map;care(t,e,i,s){let r="",o=4.5;for(const[g,_]of this.animals){const m=Math.hypot(_.x-e.x,_.y-e.y,_.z-e.z);if(m>=o)continue;let d=!0;for(let T=1;T<m*4;T++){const M=T/(m*4),E=t.read(Math.floor(e.x+(_.x-e.x)*M),Math.floor(e.y+1.5+(_.y-e.y-1)*M),Math.floor(e.z+(_.z-e.z)*M));if(E&&E!==4&&E!==34){d=!1;break}}d&&(r=g,o=m)}const a=this.animals.get(r);if(!a)return"请靠近一只动物";const l=this.friends.get(r),c=Lb[a.type];if(a.next=0,l)return l.follow=!l.follow,c+(l.follow?"开始跟随":"留在原地");if(i.id!==1||!i.n)return"手持草地，按 G 喂食"+c;s||Ws(i);const{type:u,x:f,y:h,z:p}=a;return this.friends.set(r,{home:r,type:u,x:f,y:h,z:p,follow:!0}),c+"成为伙伴 · G 切换跟随"}animals=new Map;mesh=new ba(new _n,new qr,480);matrix=new ce;local=new ce;color=new Zt;elapsed=0;nextSpawn=0;gen;constructor(t,e="大陆"){this.gen=X_(t,e),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.castShadow=!0}spawn(t,e){const i=Jt(e.x),s=Jt(e.z);for(const[r,o]of this.animals)Math.hypot(o.x-e.x,o.z-e.z)>65&&this.animals.delete(r);for(const[r,o]of this.friends)if(!(this.animals.has(r)||Math.hypot(o.x-e.x,o.z-e.z)>48||!t.columns.has(ke(Jt(o.x),Jt(o.z))))){if(this.animals.size>=24){const a=Array.from(this.animals.keys()).find(l=>!this.friends.has(l));if(!a)break;this.animals.delete(a)}this.animals.set(r,{...o,angle:0,state:"IDLE",next:0,phase:0})}for(let r=-3;r<=3;r++)for(let o=-3;o<=3;o++){const a=ke(i+r,s+o);if(this.animals.size>=24||this.friends.has(a)||this.animals.has(a)||!t.columns.has(a))continue;const l=this.gen.hash(i+r,s+o);if(l%3===0&&(r||o))continue;const c=16*(i+r)+2+(l>>>4)%12,u=16*(s+o)+2+(l>>>12)%12,{h:f,biome:h}=this.gen.sample(c,u),p=Ib(h,l>>>9),g=p===7?39:f+1;(p===7?t.read(c,g,u)!==4:t.read(c,g,u)!==0||!t.read(c,g-1,u))||this.animals.set(a,{type:p,x:c+.5,y:g,z:u+.5,angle:l%6,state:"IDLE",next:0,phase:0})}}update(t,e,i,s,r){this.elapsed+=t,this.elapsed>=this.nextSpawn&&(this.nextSpawn=this.elapsed+1,this.spawn(e,i)),this.mesh.count=0;for(const[o,a]of this.animals){const l=this.friends.get(o),c=Math.hypot(i.x-a.x,i.z-a.z);if(!(c>48)){if(a.next<=this.elapsed){const u=this.gen.hash(Math.floor(a.x),Math.floor(this.elapsed));a.state=s?"SLEEP":l?l.follow&&c>1.8?"FOLLOW":"IDLE":c<1.5?"FLEE":r&&c<10?c<4?"SEEK_FOOD":"FOLLOW":u%4?"WANDER":"IDLE",a.next=this.elapsed+(l?.follow?.25:1+u%30/10),a.angle=a.state==="WANDER"?u%63/10:Math.atan2(i.x-a.x,i.z-a.z)+(a.state==="FLEE"?Math.PI:0)}if(a.state!=="IDLE"&&a.state!=="SLEEP"){const u=t*(l?Math.min(5,c):a.state==="FLEE"?2.5:.8),f=a.x+Math.sin(a.angle)*u,h=a.z+Math.cos(a.angle)*u,p=Math.floor(f),g=Math.floor(h);let _=a.y;if(a.type!==7){const m=e.read(p,_,g);if(m===35||m===36||m>=50&&m<=65){a.angle+=1.8,this.draw(a,!!l);continue}m?_++:e.read(p,_-1,g)||_--}(a.type===7?e.read(p,_,g)===4:!e.read(p,_,g)&&!e.read(p,_+1,g)&&e.read(p,_-1,g)!==4&&e.read(p,_-1,g))?(a.x=f,a.z=h,a.y=_,a.phase+=u*8):a.angle+=1.8}l&&(l.x=a.x,l.y=a.y,l.z=a.z),this.draw(a,!!l)}}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}draw(t,e=!1){const i=t.type,s=Ub[i],r=[1,.85,.49,.51,.63,1,.6,.46][i],o=3353397;this.matrix.makeRotationY(t.angle).scale(Nb.set(r,r*(t.state==="SLEEP"?.55:1),r)).setPosition(t.x,t.y,t.z);const a=(c,u,f,h,p,g,_)=>{const m=this.mesh.count++;this.local.makeScale(p,g,_).setPosition(u,f,h).premultiply(this.matrix),this.mesh.setMatrixAt(m,this.local),this.mesh.setColorAt(m,this.color.set(c))};if(e&&a(16766277,0,i===7?.6:2.05,0,.19,.19,.19),i===7){a(s,0,0,0,.5,.65,1.2),a(16768615,0,0,-.7,.14,.78,.4);return}const l=i===6;a(s,0,l?.36:.73,0,i===1?.98:.78,l?.4:.72,1.16),a(l?10401861:s,0,l?.4:1.03,.63,.61,.57,.56);for(const c of[-1,1]){a(o,c*.17,l?.49:1.1,.92,.07,.09,.04),(i===3||i===5||i===4)&&a(i===5?o:s,c*.2,1.4,.64,.15,i===4?.27:.68,.16),i===5&&a(o,c*.31,1.59,.64,.32,.1,.12),i===0&&a(16775122,c*.32,1.34,.64,.14,.22,.16);for(const u of[-1,1])a(i===2?16758819:o,c*.28,l?.14:.24,u*.37+c*u*.11*Math.sin(t.phase),.17,l?.27:.48,.17)}i===2&&(a(15745320,0,1.39,.7,.16,.21,.22),a(16756256,0,.96,.98,.25,.13,.2)),i===4&&a(16768959,0,.8,-.81,.34,.37,.72),i===0&&a(16763574,0,.9,.96,.44,.23,.14),i===1&&a(11969944,0,1,.89,.5,.42,.12)}dispose(){this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const Nb=new B,Fb=.24;function Ob(n){const t=(n/50+9)%24;return{hours:t,day:Ac.smoothstep(Math.sin((t-6)*Math.PI/12),-.22,.32),time:[Math.floor(t),Math.floor(t%1*60)].map(e=>String(e).padStart(2,"0")).join(":")}}function Ah(n,t,e){const i=new Float32Array(n*3);for(let r=0;r<n;r++){const o=r*13.421,a=e?105:16;i.set([Math.cos(o)*a*(e?1:r%71/71),e?r%97+4:r%36,Math.sin(o)*a*(e?1:r%71/71)],r*3)}const s=new vn;return s.setAttribute("position",new on(i,3)),new Nx(s,new Ap({size:t,color:16449535,fog:!1,transparent:!0}))}class Bb{group=new Zn;stars=Ah(900,.3,!0);rain=Ah(1450,.065,!1);sun=new Ce(new _n(9,9,9),new kr({color:16772759,fog:!1}));moon=new Ce(new _n(6,6,6),new kr({color:13627391,fog:!1}));seconds=0;weather="晴";time="09:00";night=!1;constructor(){this.group.add(this.stars,this.rain,this.sun,this.moon)}update(t,e,i,s,r,o,a){this.seconds+=t;const{hours:l,time:c,day:u}=Ob(this.seconds);this.night=u<.3,this.time=c,this.weather=o<Fb?a?"雪":"雨":"晴";const f=this.weather!=="晴";this.group.position.copy(e),this.rain.visible=f,this.rain.material.size=a?.12:.065,this.rain.position.y=-18-this.seconds*(a?2:12)%12,this.stars.material.opacity=1-u;const h=(l-6)*Math.PI/12;this.sun.position.set(92*Math.cos(h),92*Math.sin(h),-48),this.moon.position.copy(this.sun.position).negate(),i.position.copy(this.sun.position).multiplyScalar(.48).add(e),i.intensity=u*(f?.85:2.05);const p=(.16+.84*u)*(f?.7:1),g=s.children[0];g.material.uniforms.brightness.value=p,s.children[1].material.color.setScalar(p),r.fog?.color.set(12905466).multiplyScalar(p);for(const m of r.children)m instanceof Cp&&(m.intensity=1.64*p),m instanceof Lp&&(m.intensity=.24*p)}dispose(){for(const t of[this.stars,this.rain,this.sun,this.moon])t.geometry.dispose(),t.material.dispose()}}function zb(n,t,e,i,s){let r=0,o=s,a=-1;for(let l=0;l<3;l++){const c=e[l]+i[l]-n[l],u=e[l]+i[l+3]-n[l];if(!t[l]){if(c>0||u<0)return;continue}const f=c/t[l],h=u/t[l];if(Math.min(f,h)>r&&(r=Math.min(f,h),a=l),o=Math.min(o,Math.max(f,h)),r>o)return}return{near:r,axis:a}}function kb(n,t,e,i=6){const s=n.toArray(),r=t.toArray(),o=s.map(Math.floor),a=r.map(Math.sign),l=r.map(f=>Math.abs(1/f)),c=r.map((f,h)=>f?(o[h]+(f>0?1:0)-s[h])/f:1/0);let u;for(;;){const f=e(...o);if(f&&f!==4){const p=Zd(f,...o,e);if(!p)return{cell:o,prev:u,id:f};let g=1/0,_=-1,m;for(const d of p){const T=zb(s,r,o,d,i);T&&T.near<g&&(g=T.near,_=T.axis,m=d)}if(m)return _>=0&&(u=[...o],u[_]-=a[_]),{cell:o,prev:u,id:f,part:m}}const h=c[0]<c[1]?c[0]<c[2]?0:2:c[1]<c[2]?1:2;if(c[h]>i)return;u=[...o],o[h]+=a[h],c[h]+=l[h]}}function wh(n,t,e){const[i,s,r]=n,o=e(i,s,r);return s>=0&&s<128&&(!o||o===4)&&(i+1<=t.x-.3||i>=t.x+.3||r+1<=t.z-.3||r>=t.z+.3||s+1<=t.y||s>=t.y+1.8)}class Hb{mesh=new ba(new _n(.26,.26,.26),new qr,512);groups=new Map;matrix=new ce;tint=new Zt;clock=0;constructor(){this.mesh.count=0,this.mesh.frustumCulled=!1}add(t){const e=ke(Jt(t.x),Jt(t.z));this.groups.has(e)||this.groups.set(e,new Set),this.groups.get(e).add(t)}snapshot(){return Array.from(this.groups.values()).flatMap(t=>Array.from(t,e=>({...e})))}update(t,e,i,s){this.clock+=t,this.mesh.count=0;let r=0;for(let o=Jt(e.x)-2;o<=Jt(e.x)+2;o++)for(let a=Jt(e.z)-2;a<=Jt(e.z)+2;a++){const l=ke(o,a),c=this.groups.get(l);if(!(!c||!i.columns.has(l))){for(const u of c){u.delay=Math.max(0,u.delay-t);const f=Math.max(.18,u.y-Math.min(.48,t*5)),h=i.read(Math.floor(u.x),Math.floor(f-.16),Math.floor(u.z));!h||h===4||h===34?u.y=f:u.y=Math.max(u.y,Math.floor(f-.16)+1.16);const p=Math.hypot(u.x-e.x,u.z-e.z,u.y-e.y-.7);if(!u.delay&&p<2.35&&as(s,u.id)){r=u.id,c.delete(u);continue}if(this.mesh.count>=512)continue;const g=this.mesh.count++;this.matrix.makeRotationY(this.clock*1.5).setPosition(u.x,u.y+.08+.07*Math.sin(this.clock*3+u.x),u.z),this.mesh.setMatrixAt(g,this.matrix),this.mesh.setColorAt(g,this.tint.set("#"+(Oe[u.id]?.color??"e5c78f")))}c.size||this.groups.delete(l)}}return this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),r}clear(){this.groups.clear(),this.mesh.count=0}dispose(){this.clear(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}class Vb{openChest;canBreak;drops=new Hb;outline=new Ux(new Ox(new _n(1.005,1.005,1.005)),new Tp({color:16775100}));direction=new B;click=!1;down=!1;place=!1;time=0;last="";message="";until=0;notify(t){this.message=t,this.until=performance.now()+1300}near(t,e){const[i,s,r]=e.p.toArray().map(Math.floor);for(let o=i-3;o<=i+3;o++)for(let a=s-2;a<=s+2;a++)for(let l=r-3;l<=r+3;l++)if(t.read(o,a,l)===27)return!0;return!1}update(t,e,i,s,r,o,a){const l=kb(s.position,s.getWorldDirection(this.direction),e.read,11),c=this.place;this.place=!1;const u=o==="创造",f=u&&this.click;this.click=!1,this.outline.visible=!1;let h="";if(l){const[p,g,_]=l.cell,m=l.part;if(m?(this.outline.position.set(p+(m[0]+m[3])/2,g+(m[1]+m[4])/2,_+(m[2]+m[5])/2),this.outline.scale.set(m[3]-m[0],m[4]-m[1],m[5]-m[2])):(this.outline.position.set(p+.5,g+.5,_+.5),this.outline.scale.setScalar(1)),this.outline.position.distanceTo(i.p)<6.5){this.outline.visible=!0;const d=l.cell.join();(this.last!==d||!this.down)&&(this.time=0),this.last=d;const T=r[a],M=l.id;h=Oe[M].name;const E=g-(M>=58?1:0),C=M>=58?M-8:M,w=D_(M)&&e.read(p,E,_)===C&&e.read(p,E+1,_)===C+8;if(w&&(h+=" · 右键开关"),M===26&&(h+=" · 右键储物"),c&&M===26)return this.openChest?.(d),h;if(c&&w){const R=C<54?C+4:C-4,L=(x,S,I)=>x===p&&I===_&&S>=E&&S<=E+1?R+(S-E)*8:e.read(x,S,I);i.hits(L,i.p.x,i.p.y,i.p.z)?this.notify("请先离开门口"):(e.set(p,E,_,R),e.set(p,E+1,_,R+8))}else if(c&&l.prev&&T.id&&Oe[T.id]){const[R,L,x]=l.prev,S=T.id===36,I=L_(i.yaw),H=S?50+I:T.id===46?46+I:T.id;wh(l.prev,i.p,e.read)&&(!S||wh([R,L+1,x],i.p,e.read))&&e.set(R,L,x,H)?(S&&e.set(R,L+1,x,H+8),u||Ws(T)):this.notify("这里放不下")}if((this.down||f)&&Oe[M].mineable){this.time+=t;const R=u?0:N_(M,T.id);isFinite(R)?this.time>=R?(M===26&&this.canBreak&&!this.canBreak(d)?this.notify("请先取出箱内物品"):e.set(p,g,_,0)&&(w&&e.set(p,g===E?E+1:E,_,0),u||this.drops.add({id:Oe[M].dropItem,x:p+.5,y:g+.5,z:_+.5,delay:.24})),this.time=0,this.down=!1):h+=" · "+Math.floor(100*this.time/R)+"%":h+=" · 需要更好的镐"}}}return this.outline.visible||(this.time=0),performance.now()<this.until?this.message:h}dispose(){this.drops.dispose(),this.outline.geometry.dispose(),this.outline.material.dispose()}}function Gb(){const n=new Zn,t=new Ce(new pu(205,32,16),new Si({uniforms:{brightness:{value:1}},side:tn,depthWrite:!1,vertexShader:"varying float alt;void main(){alt=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float brightness;varying float alt;void main(){
 gl_FragColor=vec4(mix(vec3(.56,.84,.96),vec3(.055,.39,.91),smoothstep(.0,.74,alt)),1.);
 gl_FragColor.rgb*=brightness;
 #include <colorspace_fragment>
 }`}));n.add(t);const e=new ba(new _n,new kr({color:16776950,fog:!1}),72),i=new ce;for(let s=0;s<24;s++)for(let r=0;r<3;r++){const o=62+s*17%53;i.makeScale(13+r*3,2+r,6+r*2).setPosition(Math.cos(s*2.4)*o+r*5,16+s%5*5-r,Math.sin(s*2.4)*o+r*3),e.setMatrixAt(s*3+r,i)}return n.add(e),{group:n,dispose(){e.dispose(),e.geometry.dispose(),e.material.dispose(),t.geometry.dispose(),t.material.dispose()}}}const Wb=[[0,0,0,1,1,1]];class Tl{p=new B(.5,46,.5);flying=!1;exhausted=!1;yaw=0;pitch=-.24;third=!1;vy=0;grounded=!1;stride=0;keys=new Set;dir=new B;hits(t,e,i,s,r=.3,o=1.8){for(let a=Math.floor(e-r);a<=e+r;a++)for(let l=Math.floor(i);l<i+o;l++)for(let c=Math.floor(s-r);c<=s+r;c++){const u=t(a,l,c);if(!(!u||u===4||u===34))for(const f of Zd(u,a,l,c,t)??Wb){const h=Math.max(a+f[0]-e,0,e-a-f[3]),p=Math.max(c+f[2]-s,0,s-c-f[5]),g=Math.max(l+f[1]-i-o+r,0,i+r-l-f[4]);if(h*h+g*g+p*p<r*r-1e-9)return!0}}return!1}tick(t){const{p:e,keys:i}=this,s=p=>Number(i.has(p)),r=t(Math.floor(e.x),Math.floor(e.y+.55),Math.floor(e.z))===4,o=s("KeyD")-s("KeyA"),a=s("KeyS")-s("KeyW"),l=(this.flying?11:r?3:s("ShiftLeft")&&!this.exhausted?8:4.8)/60/Math.max(1,Math.hypot(o,a)),c=Math.cos(this.yaw),u=Math.sin(this.yaw),f=(p,g)=>{if(g&&(e[p]+=g,this.hits(t,e.x,e.y,e.z))){if(this.grounded&&!this.flying){for(const _ of[.501,1.001])if(!this.hits(t,e.x,e.y+_,e.z)&&!this.hits(t,e.x-(p==="x"?g:0),e.y+_,e.z-(p==="z"?g:0))){e.y+=_;return}}e[p]-=g}};f("x",(o*c+a*u)*l),f("z",(a*c-o*u)*l),this.stride=o||a?this.stride+l*3:0,s("Space")&&(this.grounded||r)&&(this.vy=r?4:8),this.vy=Math.max(r?-2:-24,this.vy-(r?7:24)/60),this.flying&&(this.vy=(s("Space")-s("ShiftLeft"))*9),e.y>=150&&this.vy>0&&(this.vy=0);let h=this.vy/60;if(this.grounded=!1,this.hits(t,e.x,e.y+h,e.z)){this.grounded=h<0;for(let p=0;p<10;p++)h*=.5,this.hits(t,e.x,e.y+h,e.z)||(e.y+=h);this.vy=0}else e.y+=h}arm=0;follow=new B;tracking=!1;camera(t,e,i=4.5,s=1/60){if(t.rotation.set(this.pitch,this.yaw,0,"YXZ"),t.position.copy(this.p),t.position.y+=1.57,!this.third){this.tracking=!1;return}const r=t.position,o=Number.isFinite(i)?Math.min(7,Math.max(2,i)):4.5;(!this.tracking||this.follow.distanceToSquared(r)>9)&&(this.follow.copy(r),this.arm=o,this.tracking=!0),this.follow.lerp(r,1-Math.exp(-18*s)),this.arm+=(o-this.arm)*(1-Math.exp(-9*s)),t.getWorldDirection(this.dir).negate(),this.dir.x+=Math.cos(this.yaw)*.2375,this.dir.z-=Math.sin(this.yaw)*.2375,this.dir.y+=.1125,this.dir.setLength(this.arm).add(this.follow).sub(r);const a=Math.max(1,Math.ceil(this.dir.length()/.075));this.dir.divideScalar(a);for(let l=0;l<a;l++)if(r.add(this.dir),this.hits(e,r.x,r.y-.16,r.z,.16,.32)){r.sub(this.dir),this.arm*=l/a,this.follow.copy(this.p),this.follow.y+=1.57;break}}}function Xb(){const n=new Zn,t=new _n;function e(o,a,l,c,u,f,h){const p=new Ce(t,new qr({color:o}));return p.position.set(a,l,c),p.scale.set(u,f,h),p.castShadow=!0,n.add(p),p}e(1598059,0,.9,0,.55,.67,.36),e(16760964,0,1.44,0,.58,.52,.55),e(5649196,0,1.5,.2,.6,.46,.25),e(16018217,0,1.75,0,.69,.23,.68),e(16756018,0,1.65,-.35,.7,.075,.22),e(12408363,0,.93,.25,.44,.51,.25),e(16760131,0,1.06,.39,.48,.19,.06),e(16764244,0,1.2,0,.63,.13,.5);const i=e(14067814,-.4,.7,-.35,.31,.31,.31),s=e(9920563,-.4,.86,-.37,.08,.65,.08),r=[];for(const o of[-1,1])e(2105649,o*.14,1.44,-.282,.067,.105,.025),r.push(e(2569813,o*.15,.3,0,.25,.6,.32),e(2665376,o*.38,.92,0,.2,.58,.31));return{model:n,animate(o,a,l,c,u){i.visible=!!l,s.visible=c,l&&i.material.color.set("#"+l),i.scale.set(c?.46:.31,c?.13:.31,c?.14:.31),i.position.y=(c?1.18:.7)+(u?.15:0),i.position.z=u?-.58:-.35;const f=a?Math.sin(o)*.66:.48;r.forEach((h,p)=>h.rotation.x=p===1&&u?1.35:p===0||p===3?f:-f)}}}class qb{constructor(t,e,i,s="大陆"){this.seed=t,this.changes=e,this.done=i,this.kind=s;for(let r=0;r<Math.min(6,Math.max(2,(navigator.hardwareConcurrency||4)-2));r++)this.slots.push(this.create())}seed;changes;done;kind;slots=[];queue=[];failures=new Map;dirty=new Set;create(){const t={worker:new Worker(new URL(""+new URL("column.worker-BKD39S-7.js",import.meta.url).href,import.meta.url),{type:"module"})};return t.worker.onmessage=e=>{const i=t.task;i&&(clearTimeout(t.timer),t.task=void 0,this.failures.delete(i.k),this.dirty.delete(i.k)?this.queue.unshift(i):this.done(i.x,i.z,e.data),this.pump())},t.worker.onerror=e=>{console.error(e.message),this.reset(t,!0)},t}reset(t,e=!1){const i=this.slots.indexOf(t);if(i<0)return;clearTimeout(t.timer),t.worker.terminate();const s=t.task;if(s&&!e&&this.dirty.delete(s.k),e&&s){const r=(this.failures.get(s.k)||0)+1;this.failures.set(s.k,r),console.error("区块生成失败",s.k,r),r<3&&this.queue.push(s)}this.slots[i]=this.create(),this.pump()}schedule(t,e,i,s){const r=this.queue.filter(l=>s(l.k)&&Math.max(Math.abs(l.x-t),Math.abs(l.z-e))<=i+2);this.queue=r;const o=new Set;for(const l of this.slots)l.task&&(Math.max(Math.abs(l.task.x-t),Math.abs(l.task.z-e))>i+2?this.reset(l):o.add(l.task.k));for(let l=t-i;l<=t+i;l++)for(let c=e-i;c<=e+i;c++){const u=ke(l,c);!s(u)&&!o.has(u)&&(this.failures.get(u)||0)<3&&this.queue.push({x:l,z:c,k:u,mask:255})}const a=l=>(l.x-t)**2+(l.z-e)**2;this.queue.sort((l,c)=>a(l)-a(c)),this.pump()}refresh(t,e,i){const s=ke(t,e),r=this.slots.find(a=>a.task?.k===s)?.task;if(r){r.mask|=i,this.dirty.add(s);return}const o=this.queue.find(a=>a.k===s);o?o.mask|=i:this.queue.unshift({x:t,z:e,k:s,mask:i}),this.pump()}pump(){for(const t of this.slots)!t.task&&this.queue.length&&(t.task=this.queue.shift(),t.timer=window.setTimeout(()=>this.reset(t,!0),15e3),t.worker.postMessage({...t.task,seed:this.seed,kind:this.kind,edits:this.changes(t.task.x,t.task.z)}))}dispose(){for(const t of this.slots)clearTimeout(t.timer),t.worker.terminate();this.slots=[],this.queue=[]}}function $b(){const n=document.createElement("canvas");n.width=128,n.height=128;const t=n.getContext("2d");for(let s=1;s<=39;s++)for(let r=0;r<16;r++)for(let o=0;o<16;o++){let a=s===33?r<3+o*7%3?1:2:s;const l=(o*137+r*53+o*r*23+s*17)%101;if((s===6||s===17)&&l<9||s===11&&o*r>0&&o<15&&r<15&&o+r!==14)continue;s>=12&&s<=16&&l>25&&(a=3),t.fillStyle="#"+Oe[a].color;const c=s%8*16+o,u=(s>>3)*16+r;t.fillRect(c,u,1,1);let f=(l-50)/420;[5,9,10,29].includes(s)&&(f-=o%4===0?.16:0),(s===18||s===19||s===25)&&(f-=r%5===0||(o+Math.floor(r/5)%2*5)%11===0?.22:0),t.fillStyle=f>0?"rgba(255,255,235,"+f+")":"rgba(25,22,45,"+-f+")",t.fillRect(c,u,1,1)}const e=new Fx(n);e.colorSpace=fn,e.magFilter=e.minFilter=rn,e.generateMipmaps=!1;const i=[!1,!0].map(s=>{const r=new qr({map:e,vertexColors:!0,alphaTest:.25,transparent:s,opacity:s?.72:1,depthWrite:!s,side:s?qn:yi});return r.onBeforeCompile=o=>{o.vertexShader=`attribute float tile; varying float vTile;
`+o.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vTile=tile;`),o.fragmentShader=`varying float vTile;
`+o.fragmentShader.replace("#include <map_fragment>",`
 vec2 coords=(vec2(mod(vTile,8.),7.-floor(vTile/8.))+fract(vMapUv))/8.;
 diffuseColor*=texture2D(map,coords);`)},r});return{list:i,dispose(){e.dispose(),i.forEach(s=>s.dispose())}}}class Rh{constructor(t,e="大陆"){this.seed=t,this.kind=e,this.pool=new qb(t,this.changes,(i,s,r)=>this.accept(i,s,r),e)}seed;kind;root=new Zn;mats=$b();columns=new Map;read=(t,e,i)=>e<0?3:e>=128?0:this.columns.get(ke(Jt(t),Jt(i)))?.layers[Jt(e)].data[bh(t,e,i)]??3;pool;revision=0;radius=5;center="";cx=0;cz=0;cy=46;get ready(){return this.columns.has(ke(this.cx,this.cz))&&this.columns.size>=4}edits=new Map;overrides=new Map;changes=(t,e)=>Array.from(this.overrides.get(ke(t,e))?.values()??[]);record(t){const[e,i,s]=t,r=[e,i,s].join();this.edits.set(r,t);for(let o=Jt(e-1);o<=Jt(e+1);o++)for(let a=Jt(s-1);a<=Jt(s+1);a++){const l=ke(o,a);this.overrides.has(l)||this.overrides.set(l,new Map),this.overrides.get(l).set(r,t)}}set(t,e,i,s){const r=this.columns.get(ke(Jt(t),Jt(i)));if(!r||e<0||e>=128)return!1;r.layers[Jt(e)].data[bh(t,e,i)]=s,Rb(r.layers[Jt(e)].data),this.revision++,this.record([t,e,i,s]);let o=0;for(let a=Jt(Math.max(0,e-1));a<=Jt(Math.min(127,e+1));a++)o|=1<<a;for(let a=Jt(t-1);a<=Jt(t+1);a++)for(let l=Jt(i-1);l<=Jt(i+1);l++){const c=ke(a,l);(this.columns.has(c)||this.pool.slots.some(u=>u.task?.k===c))&&this.pool.refresh(a,l,o)}return!0}accept(t,e,i){this.revision++;const s=this.columns.get(ke(t,e)),r=s?.group??new Zn;if(s){for(const o of[...r.children])o instanceof Ce&&i[o.position.y/16]&&(r.remove(o),o.geometry.dispose());i.forEach((o,a)=>s.layers[a]=o)}r.visible=Math.max(Math.abs(t-this.cx),Math.abs(e-this.cz))<=this.radius,i.forEach(({batches:o,buried:a},l)=>o.forEach((c,u)=>{if(!c.index.length)return;const f=new vn;for(const p of["position","color","normal","uv","tile"])f.setAttribute(p,new on(c[p],p==="tile"?1:p==="uv"?2:3));f.setIndex(new on(c.index,1));const h=new Ce(f,this.mats.list[u]);h.position.set(t*16,l*16,e*16),h.userData.buried=a,h.visible=!a||Math.max(Math.abs(t-this.cx),Math.abs(e-this.cz))<=2&&l*16+16>=this.cy-24,h.receiveShadow=!u,h.castShadow=!u&&!a&&Math.max(Math.abs(t-this.cx),Math.abs(e-this.cz))<=2,r.add(h)})),i.forEach(o=>o.batches=[]),s||(this.columns.set(ke(t,e),{layers:i,group:r}),this.root.add(r))}update(t,e,i=46){const s=Jt(t),r=Jt(e),o=ke(s,r)+":"+this.radius+":"+Jt(i);if(o!==this.center){this.center=o,this.cx=s,this.cz=r,this.cy=i;for(const[l,{group:c}]of this.columns){const[u,f]=l.split(",").map(Number),h=Math.max(Math.abs(u-s),Math.abs(f-r));c.visible=h<=this.radius;for(const p of c.children)p.userData.buried?p.visible=h<=2&&p.position.y+16>=i-24:p.castShadow=h<=2&&p.receiveShadow;h>this.radius+2&&(this.root.remove(c),c.traverse(p=>{p instanceof Ce&&p.geometry.dispose()}),this.columns.delete(l),this.revision++)}this.pool.schedule(s,r,this.radius,l=>this.columns.has(l))}const a=this.pool.slots.filter(l=>l.task).length;return"Chunks "+this.columns.size*8+"   Pending "+(a+this.pool.queue.length)*8+"   Workers "+a+"/"+this.pool.slots.length+"   Radius "+this.radius}dispose(){this.pool.dispose(),this.root.traverse(t=>{t instanceof Ce&&t.geometry.dispose()}),this.columns.clear(),this.mats.dispose()}}function Yb(){const n=performance.memory;return n?"JS Heap "+Math.round(n.usedJSHeapSize/1048576)+" MB":"JS Heap —"}class jb{constructor(t,e,i){this.report=t,this.pause=e,this.bag=i;const{renderer:s,scene:r,cam:o,sun:a}=this;document.body.prepend(s.domElement),s.shadowMap.enabled=!0,s.shadowMap.type=tu,s.shadowMap.autoUpdate=!1;let l=-1/0,c=-1,u=-1;a.castShadow=!0,a.shadow.mapSize.set(768,768),Object.assign(a.shadow.camera,{left:-25,right:25,top:25,bottom:-25,near:1,far:110}),a.shadow.normalBias=.035,r.background=new Zt(8902138),r.fog=new hu(12905466,33,84),r.add(this.lights,this.meadow.mesh,this.climate.group,this.life.mesh,this.sky.group,this.world.root,this.hero.model,a,a.target,new Cp(15202047,16769995,1.64),new Lp(16777215,.24));const f=M=>L0(this.ui.chests,M,!this.world.edits.has(M));this.sandbox.openChest=M=>{f(M),this.ui.container=M,this.bag()},this.sandbox.canBreak=M=>f(M).some(E=>E.n)?!1:(this.ui.chests=this.ui.chests.filter(E=>E.address!==M),!0),r.add(this.sandbox.outline,this.sandbox.drops.mesh),this.sandbox.outline.visible=!1;const h=this.abort.signal;window.addEventListener("mousedown",M=>{!this.playing||!this.world.ready||(M.button===0&&(this.sandbox.down=!0,this.sandbox.click=!0),M.button===2&&(this.sandbox.place=!0))},{signal:h}),window.addEventListener("mouseup",()=>this.sandbox.down=!1,{signal:h}),window.addEventListener("wheel",M=>{this.playing&&(this.ui.slot=(this.ui.slot+Math.sign(M.deltaY)+9)%9)},{signal:h}),s.domElement.oncontextmenu=M=>M.preventDefault();const p=()=>{o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix(),s.setSize(innerWidth,innerHeight)};p(),this.configure(this.settings),window.addEventListener("resize",p,{signal:h}),window.addEventListener("keydown",M=>{this.playing&&(M.code==="F3"&&M.preventDefault(),!M.repeat&&(M.code==="Escape"?this.pause():M.code==="KeyF"&&this.ui.mode==="创造"?(this.player.flying=!this.player.flying,this.sandbox.notify(this.player.flying?"飞行 · 空格升高 Shift 降低":"结束飞行")):M.code==="KeyR"&&this.world.ready?this.activate():M.code==="KeyG"&&this.world.ready?this.sandbox.notify(this.life.care(this.world,this.player.p,this.ui.bag[this.ui.slot],this.ui.mode==="创造")):M.code==="KeyE"?(this.ui.container="",this.ui.bench=this.sandbox.near(this.world,this.player),this.bag()):/^Digit[1-9]$/.test(M.code)?this.ui.slot=Number(M.code.slice(-1))-1:M.code==="KeyV"?this.player.third=!this.player.third:M.code==="F3"?this.debug=!this.debug:this.player.keys.add(M.code)))},{signal:h}),window.addEventListener("keyup",M=>this.player.keys.delete(M.code),{signal:h}),window.addEventListener("mousemove",M=>{!this.playing||!document.pointerLockElement&&!M.buttons||(this.player.yaw-=M.movementX*.001*this.sensitivity,this.player.pitch=Ac.clamp(this.player.pitch-M.movementY*.001*this.sensitivity,-1.53,1.53))},{signal:h}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.playing&&this.pause()},{signal:h}),window.addEventListener("blur",()=>{this.playing&&this.pause()},{signal:h}),s.domElement.onclick=()=>{this.playing&&this.lock()};let g=performance.now(),_=g,m=0,d=0,T=0;s.setAnimationLoop(M=>{const E=M-g,C=Math.max(0,Math.min(.1,E/1e3));g=M;const{player:w,world:R,hero:L}=this,x=w.p,S=R.update(x.x,x.z,x.y);if(this.playing&&this.ui.mode==="和平生存"&&(this.ui.energy=Ac.clamp(this.ui.energy+C*(w.keys.has("ShiftLeft")?-6:3),0,100),w.exhausted=this.ui.energy<1),this.playing&&R.ready)for(T+=C;T>=1/60;)w.tick(R.read),T-=1/60;L.model.position.copy(x),L.model.rotation.y=this.active?w.yaw:2.92;const I=this.active?this.ui.bag[this.ui.slot]?.id:0;L.animate(w.stride,w.grounded||!this.active,I?Oe[I]?.color||"b4c3cb":void 0,I>=40&&I<=45,this.sandbox.down),this.active?w.camera(o,R.read,this.settings.cameraDistance,this.playing?C:0):(o.position.set(x.x-1+Math.sin(M*25e-5)*.48,x.y+2.35,x.z+3.8),o.lookAt(x.x-2.5,x.y+1,x.z-1)),L.model.visible=!this.active||w.third&&o.position.distanceToSquared(x)>3,a.target.position.copy(x);const H=this.playing||!this.active?C:0,W=this.life.gen,V=W.sample(Math.floor(x.x),Math.floor(x.z));if(this.playing&&!this.ui.visited.includes(V.biome)&&this.ui.visited.push(V.biome),this.climate.update(H,x,a,this.sky.group,r,W.hash(11,Math.floor(this.climate.seconds/100))/4294967296,V.biome==="雪山"),this.lights.update(R,x),this.meadow.update(R,W,x),this.life.update(H,R,x,this.climate.night,this.ui.bag[this.ui.slot].id===1),this.playing&&R.ready?this.ui.target=this.sandbox.update(C,R,w,o,this.ui.bag,this.ui.mode,this.ui.slot):this.sandbox.outline.visible=!1,this.playing&&R.ready){const D=this.sandbox.drops.update(C,x,R,this.ui.bag);D&&this.sandbox.notify("拾取 "+Be(D))}if(this.sky.group.position.copy(x),this.sky.group.rotation.y=M*9e-6,this.settings.quality===0)if(!this.playing||!R.ready||document.hidden)this.resolution.resetWindow();else{const D=this.resolution.sample(E);D!==void 0&&s.setPixelRatio(D)}if(s.shadowMap.enabled&&(u!==R.root.id||c!==R.revision||M-l>=1e3/30)&&(l=M,u=R.root.id,c=R.revision,s.shadowMap.needsUpdate=!0),s.render(r,o),d++,this.playing&&R.ready&&M-m>=80){const D=this.ui,N=jd(D.route,Bo(W),D.beacons,x);D.guide=N?A_(x,w.yaw,N,D.beacons,D.mode==="创造"||D.bag.some(J=>J.id===16&&J.n>0)):void 0,m=M}if(M-_>300){const D=(M-_)/d,N=Bo(W).length;this.ui.quest=this.ui.beacons.length===5?"五座信标已点亮":"信标 "+this.ui.beacons.length+"/"+N+" · M 选目标 · 靠近按 R",this.ui.loading=R.ready?100:Math.min(95,R.columns.size*25),this.report(R.ready?[x.x,x.y,x.z].map(J=>J.toFixed(1)).join("  /  ")+" · "+V.biome+" · "+this.climate.time+" "+this.climate.weather+" · "+(w.third?"第三人称":"第一人称"):R.pool.failures.size?"区块生成异常，请按 Esc 返回重试":"正在生成大陆 · "+R.columns.size+" 列",this.debug?[D.toFixed(1)+" ms   "+Math.round(1e3/D)+" FPS   "+Math.round(s.getPixelRatio()*100)+"%",S,"Seed "+R.seed+"   "+this.life.animals.size+" animals",Yb(),"Draw Calls "+s.info.render.calls+"   Triangles "+s.info.render.triangles].join(`
`):""),_=M,d=0}})}report;pause;bag;ui=Jc();sandbox=new Vb;renderer=new wb({antialias:!1,powerPreference:"high-performance"});scene=new wx;cam=new hn(68,1,.055,260);sun=new Gx(16773323,2.05);sky=Gb();lights=new Pb;meadow=new Db;life=new Th("晨风");climate=new Bb;hero=Xb();player=new Tl;world=new Rh("晨风");settings=tp();resolution=new Eh;playing=!1;active=!1;debug=!1;sensitivity=2;abort=new AbortController;lock(){document.pointerLockElement||this.renderer.domElement.requestPointerLock()?.catch(()=>console.info("可按住鼠标拖动视角"))}configure(t){this.settings={...t},this.sensitivity=t.sensitivity,this.cam.fov=t.fov,this.cam.updateProjectionMatrix(),this.world.radius=t.radius,this.renderer.shadowMap.enabled=t.shadows,this.renderer.shadowMap.needsUpdate=t.shadows,this.resolution=new Eh,this.renderer.setPixelRatio(t.quality===0?1:t.quality),this.renderer.setSize(innerWidth,innerHeight)}activate(){const t=this.player.p,e=this.ui,i=qd(Bo(this.life.gen),e.beacons,t.x,t.z);if(!i||Math.hypot(i.x+.5-t.x,i.y-t.y,i.z+.5-t.z)>4)return this.sandbox.notify("请靠近未激活的信标");const s=e.bag.find(r=>r.id===16);if(e.mode!=="创造"&&!s)return this.sandbox.notify("需要一枚地下星晶");if(this.world.set(i.x,i.y,i.z,39)){if(s&&e.mode!=="创造"&&Ws(s),e.beacons.push(i.region),e.route.target===i.region&&(e.route.target="auto"),!as(e.bag,39,8))for(let r=0;r<8;r++)this.sandbox.drops.add({id:39,x:i.x+.5,y:i.y+1.3,z:i.z+.5,delay:.2});ep(this.settings.volume),this.sandbox.notify(i.region+"信标已点亮")}}discard(){const t=this.ui.bag[this.ui.slot],e=this.player.p;t.id&&(this.sandbox.drops.add({id:t.id,x:e.x,y:e.y+1,z:e.z,delay:2}),Ws(t))}home(){this.sandbox.drops.clear(),this.stop(),this.active=!1,this.player=new Tl}start(t,e,i="大陆"){this.debug=!1,this.report("正在生成大陆",""),this.sandbox.until=0,this.sandbox.drops.clear(),this.ui.$reset(),this.ui.mode=e,this.ui.bag=Jd(e),this.ui.slot=0,this.ui.target="",this.meadow.last="",this.meadow.mesh.count=0,this.scene.remove(this.life.mesh),this.life.dispose(),this.life=new Th(t,i),this.scene.add(this.life.mesh),this.climate.seconds=0,this.scene.remove(this.world.root),this.world.dispose(),this.world=new Rh(t,i),this.scene.add(this.world.root),this.player=new Tl,this.player.third=this.settings.third,this.world.radius=this.settings.radius,this.active=!0,this.resume()}resume(){this.ui.guide=void 0,this.playing=!0,this.lock()}stop(){this.sandbox.click=this.sandbox.down=this.sandbox.place=!1,this.sandbox.time=0,this.playing=!1,this.player.keys.clear(),document.exitPointerLock()}dispose(){this.meadow.dispose(),this.life.dispose(),this.climate.dispose(),this.sandbox.dispose(),this.sky.dispose(),this.abort.abort(),this.renderer.setAnimationLoop(null),this.world.dispose(),this.hero.model.traverse(t=>{t instanceof Ce&&(t.geometry.dispose(),t.material.dispose())}),this.sun.shadow.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}const Kb={key:0},Zb={key:0},Jb={class:"pair"},Qb=["onClick"],t1=["onClick"],e1=["onClick"],n1={key:1},i1={class:"quest"},s1={key:0,class:"bearing",role:"status"},r1={viewBox:"0 0 32 32","aria-hidden":"true"},o1={key:0,d:"M8 16 14 22 24 10",stroke:"#82e9b9","stroke-width":"3",fill:"none"},a1=["transform"],l1={key:1},c1={key:2,class:"loading"},u1=["value"],f1={key:3},h1={class:"target"},d1={class:"bar"},p1={key:0},m1={key:2,class:"notice"},g1=_a({__name:"App",setup(n){const t=ze(tp()),e=ze("大陆");function i(){h.configure(t.value),ep(t.value.volume);try{localStorage.setItem("planet.config",JSON.stringify(t.value))}catch{m.value="设置仅本次生效"}o.value=h.active?"pause":"home"}const s=Jc(),r=ze("创造"),o=ze("home"),a=ze(""),l=ze(""),c=ze("风铃谷"),u=()=>crypto.getRandomValues(new Uint32Array(1))[0].toString(36),f=ze(u());let h,p,g="";const _=Sm([]),m=ze("");function d(V){console.error(V),m.value="存档操作失败，"+(V instanceof Error?V.message:"请检查浏览器存储权限")}async function T(){try{_.value=await z_()}catch(V){d(V)}}async function M(V=!1){if(!h?.active||!g)return!1;try{return await Qd(F_(h,g,c.value)),m.value=V?"世界已保存":"",!0}catch(D){return d(D),!1}}async function E(){await M()&&(h.home(),g="",await T(),o.value="home")}function C(V){try{V=Kc(V),g=V.id,c.value=V.name,f.value=V.seed,r.value=V.mode,O_(h,V),o.value="play",m.value=""}catch(D){d(D)}}async function w(V){if(confirm("永久删除「"+V.name+"」？"))try{await B_(V.id),await T()}catch(D){d(D)}}async function R(V){const D=V.target,N=D.files?.[0];if(N)try{await H_(N),m.value="已导入为新世界",await T()}catch(J){d(J)}D.value=""}function L(){document.hidden&&M()}Io(()=>{T(),p=window.setInterval(()=>{M()},3e4),document.addEventListener("visibilitychange",L)}),Uo(()=>{clearInterval(p),document.removeEventListener("visibilitychange",L)}),Io(()=>h=new jb((V,D)=>{a.value=V,l.value=D},()=>{h.stop(),o.value="pause",M()},()=>{h.stop(),o.value="bag"}));function x(){h.resume(),o.value="play"}function S(V){if(!V.repeat){if(o.value==="play"&&V.code==="KeyM"){h.stop(),o.value="map";return}if(o.value==="map"&&["KeyM","Escape"].includes(V.code)){V.stopImmediatePropagation(),x();return}o.value==="bag"&&!V.repeat&&(V.code==="Escape"||V.code==="KeyE"&&!(V.target instanceof HTMLInputElement))&&(V.stopImmediatePropagation(),x())}}Io(()=>window.addEventListener("keydown",S,!0)),Uo(()=>window.removeEventListener("keydown",S,!0)),Uo(()=>h.dispose());function I(){f.value=u(),o.value="create"}function H(){g=crypto.randomUUID(),h.start(f.value.trim()||u(),r.value,e.value),o.value="play",M()}function W(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}return(V,D)=>(wt(),Lt(ve,null,[o.value!=="play"?(wt(),Lt("main",Kb,[o.value==="home"?(wt(),Lt("article",Zb,[D[23]||(D[23]=et("small",null,"✦　B L O C K　 P L A N E T",-1)),D[24]||(D[24]=et("h1",null,"方块星球",-1)),D[25]||(D[25]=et("h2",null,"奇 妙 大 陆",-1)),_.value.length?(wt(),Lt("button",{key:0,onClick:D[0]||(D[0]=N=>C(_.value[0]))},"继续 · "+Ot(_.value[0].name),1)):Je("",!0),et("button",{onClick:I}," ＋　创建新世界 "),et("button",{class:"sub",onClick:D[1]||(D[1]=N=>o.value="worlds")},"世界管理"),et("div",Jb,[et("button",{class:"sub",onClick:D[2]||(D[2]=N=>o.value="settings")},"设置"),et("button",{class:"sub",onClick:D[3]||(D[3]=N=>o.value="help")},"探险手册")])])):o.value==="worlds"?(wt(),Lt("form",{key:1,class:"worlds",onSubmit:D[4]||(D[4]=En(N=>o.value="home",["prevent"]))},[D[27]||(D[27]=et("h3",null,"本地世界",-1)),(wt(!0),Lt(ve,null,Pn(_.value,N=>(wt(),Lt("div",{key:N.id},[et("button",{type:"button",onClick:J=>C(N)},Ot(N.name)+" · "+Ot(N.mode),9,Qb),et("p",null,"种子 "+Ot(N.seed)+" · "+Ot(new Date(N.updated).toLocaleString()),1),et("button",{type:"button",class:"sub",onClick:J=>At(k_)(N)},"导出",8,t1),et("button",{type:"button",class:"sub",onClick:J=>w(N)},"删除",8,e1)]))),128)),et("label",null,[D[26]||(D[26]=Pe("导入本地存档",-1)),et("input",{type:"file",accept:".json,.gz",onChange:R},null,32)]),D[28]||(D[28]=et("button",null,"返回",-1))],32)):o.value==="create"?(wt(),Lt("form",{key:2,onSubmit:En(H,["prevent"])},[D[34]||(D[34]=et("h3",null,"创建世界",-1)),et("label",null,[D[29]||(D[29]=Pe("世界名称",-1)),nn(et("input",{"onUpdate:modelValue":D[5]||(D[5]=N=>c.value=N),maxlength:"20",required:"",pattern:".*\\S.*"},null,512),[[Pi,c.value]])]),et("label",null,[D[30]||(D[30]=Pe("世界种子",-1)),et("button",{type:"button",class:"link",onClick:D[6]||(D[6]=N=>f.value=u())},"随机生成 ↻"),nn(et("input",{"onUpdate:modelValue":D[7]||(D[7]=N=>f.value=N),maxlength:"48",required:""},null,512),[[Pi,f.value]])]),et("label",null,[D[32]||(D[32]=Pe("世界类型",-1)),nn(et("select",{"onUpdate:modelValue":D[8]||(D[8]=N=>e.value=N)},[...D[31]||(D[31]=[et("option",null,"大陆",-1),et("option",null,"群岛",-1),et("option",null,"高原",-1)])],512),[[Oo,e.value]])]),nn(et("select",{"aria-label":"游戏模式","onUpdate:modelValue":D[9]||(D[9]=N=>r.value=N)},[...D[33]||(D[33]=[et("option",null,"创造",-1),et("option",null,"探索",-1),et("option",null,"和平生存",-1)])],512),[[Oo,r.value]]),D[35]||(D[35]=et("button",null,"进入世界　→",-1)),et("button",{type:"button",class:"sub",onClick:D[10]||(D[10]=N=>o.value="home")},"返回")],32)):o.value==="pause"?(wt(),Lt("form",{key:3,onSubmit:En(x,["prevent"])},[D[36]||(D[36]=et("h3",null,"探险暂停",-1)),D[37]||(D[37]=et("button",null,"继续游戏",-1)),et("button",{type:"button",class:"sub",onClick:D[11]||(D[11]=N=>M(!0))},"保存世界"),et("button",{type:"button",class:"sub",onClick:D[12]||(D[12]=N=>o.value="settings")},"设置"),et("button",{type:"button",class:"sub",onClick:E},"保存并返回主菜单")],32)):o.value==="settings"?(wt(),Lt("form",{key:4,class:"prefs",onSubmit:En(i,["prevent"])},[D[42]||(D[42]=et("h3",null,"游戏设置",-1)),et("label",null,[Pe("鼠标灵敏度 "+Ot(t.value.sensitivity),1),nn(et("input",{type:"range","onUpdate:modelValue":D[13]||(D[13]=N=>t.value.sensitivity=N),min:".5",max:"5",step:".25"},null,512),[[Pi,t.value.sensitivity,void 0,{number:!0}]])]),et("label",null,[Pe("视野 "+Ot(t.value.fov)+"°",1),nn(et("input",{type:"range","onUpdate:modelValue":D[14]||(D[14]=N=>t.value.fov=N),min:"50",max:"95"},null,512),[[Pi,t.value.fov,void 0,{number:!0}]])]),et("label",null,[Pe("视距 "+Ot(t.value.radius)+" 区块",1),nn(et("input",{type:"range","onUpdate:modelValue":D[15]||(D[15]=N=>t.value.radius=N),min:"2",max:"8"},null,512),[[Pi,t.value.radius,void 0,{number:!0}]])]),et("label",null,[Pe("第三人称距离 "+Ot(t.value.cameraDistance)+" 格",1),nn(et("input",{type:"range","onUpdate:modelValue":D[16]||(D[16]=N=>t.value.cameraDistance=N),min:"2",max:"7",step:".5"},null,512),[[Pi,t.value.cameraDistance,void 0,{number:!0}]])]),et("label",null,[D[38]||(D[38]=Pe("信标音量",-1)),nn(et("input",{type:"range","onUpdate:modelValue":D[17]||(D[17]=N=>t.value.volume=N),min:"0",max:"1",step:".05"},null,512),[[Pi,t.value.volume,void 0,{number:!0}]])]),nn(et("select",{"aria-label":"渲染画质","onUpdate:modelValue":D[18]||(D[18]=N=>t.value.quality=N)},[...D[39]||(D[39]=[et("option",{value:"0"},"自动画质（50%–100%）",-1),et("option",{value:"1"},"原始分辨率",-1),et("option",{value:"0.75"},"均衡画质",-1),et("option",{value:"0.5"},"流畅画质",-1)])],512),[[Oo,t.value.quality,void 0,{number:!0}]]),et("label",null,[nn(et("input",{type:"checkbox","onUpdate:modelValue":D[19]||(D[19]=N=>t.value.shadows=N)},null,512),[[Qu,t.value.shadows]]),D[40]||(D[40]=Pe(" 动态阴影",-1))]),et("label",null,[nn(et("input",{type:"checkbox","onUpdate:modelValue":D[20]||(D[20]=N=>t.value.third=N)},null,512),[[Qu,t.value.third]]),D[41]||(D[41]=Pe(" 新世界默认第三人称",-1))]),D[43]||(D[43]=et("button",null,"应用并返回",-1))],32)):o.value==="map"?(wt(),Hs(b0,{key:5,terrain:At(h).life.gen,player:At(h).player,onClose:x},null,8,["terrain","player"])):o.value==="bag"?(wt(),Hs(Z0,{key:6,bag:At(s).bag,slot:At(s).slot,creative:At(s).mode==="创造",bench:At(s).bench,chest:At(s).chests.find(N=>N.address===At(s).container)?.items,onDiscard:D[21]||(D[21]=N=>At(h).discard()),onClose:x},null,8,["bag","slot","creative","bench","chest"])):(wt(),Lt("form",{key:7,onSubmit:D[22]||(D[22]=En(N=>o.value="home",["prevent"]))},[...D[44]||(D[44]=[Ud("<h3>探险手册</h3><small>方块星球 · 单机版<br>存档保存在当前浏览器，可在世界管理中导出。</small><p> WASD　移动　　Shift　奔跑<br>空格　跳跃　　V　切换视角<br>鼠标　环顾　　Esc　暂停<br>F3　开发者面板<br>E　背包与合成<br>右键木箱存取物品<br>手持草地按 G 喂食，再按切换跟随<br>M　地图、选信标、插旗或找出生点<br>F　创造飞行 · Shift 下降<br>R　点亮信标，探索需星晶<br>和平生存中步行恢复体力 </p><button>返回</button>",4)])],32)),et("button",{class:"full",onClick:W},"⛶　全屏")])):(wt(),Lt("section",n1,[et("b",null,Ot(c.value)+"　 ·　"+Ot(a.value),1),et("b",i1,Ot(At(s).quest)+" "+Ot(At(s).mode==="和平生存"?" · 体力 "+Math.round(At(s).energy):""),1),At(s).guide&&At(s).loading===100?(wt(),Lt("div",s1,[(wt(),Lt("svg",r1,[D[45]||(D[45]=et("circle",{cx:"16",cy:"16",r:"15",fill:"#102c40",stroke:"#8dd3d4"},null,-1)),At(s).guide.close?(wt(),Lt("path",o1)):(wt(),Lt("path",{key:1,d:"M16 4 24 26 16 22 8 26Z",fill:"#ffdf69",transform:"rotate("+At(s).guide.angle*180/Math.PI+" 16 16)"},null,8,a1))])),et("div",null,[Pe(Ot(At(s).guide.name)+" · "+Ot(At(s).guide.range)+" 格 ",1),et("small",null,Ot(At(s).guide.hint),1)])])):Je("",!0),l.value?(wt(),Lt("pre",l1,Ot(l.value),1)):Je("",!0),At(s).loading<100?(wt(),Lt("div",c1,[et("h3",null,Ot(a.value),1),et("progress",{value:At(s).loading,max:"100"},null,8,u1),D[46]||(D[46]=et("p",null,"按 M 查看周边地形，按 V 切换视角",-1))])):(wt(),Lt("i",f1,"+")),et("div",h1,Ot(At(s).target),1),D[47]||(D[47]=et("footer",null,"左键挖掘　右键放置　G 喂食　E 背包　M 地图　V 视角　Esc 暂停　F3 调试",-1)),et("div",d1,[(wt(!0),Lt(ve,null,Pn(At(s).bag.slice(0,9),(N,J)=>(wt(),Lt("span",{key:J,class:gi({chosen:J===At(s).slot})},[et("em",null,Ot(J+1),1),Pe(Ot(At(Be)(N.id)),1),N.n?(wt(),Lt("small",p1,Ot(At(s).mode==="创造"?"∞":N.n),1)):Je("",!0)],2))),128))])])),m.value?(wt(),Lt("b",m1,Ot(m.value),1)):Je("",!0)],64))}});g_(g1).use(x_()).mount("#app");
