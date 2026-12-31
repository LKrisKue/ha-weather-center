/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var Ns=Object.create;var Hi=Object.defineProperty;var To=Object.getOwnPropertyDescriptor;var Ds=Object.getOwnPropertyNames;var Hs=Object.getPrototypeOf,Fs=Object.prototype.hasOwnProperty;var Ws=(l,s)=>()=>{try{return s||l((s={exports:{}}).exports,s),s.exports}catch(r){throw s=0,r}};var Us=(l,s,r,h)=>{if(s&&typeof s=="object"||typeof s=="function")for(let u of Ds(s))!Fs.call(l,u)&&u!==r&&Hi(l,u,{get:()=>s[u],enumerable:!(h=To(s,u))||h.enumerable});return l};var Vs=(l,s,r)=>(r=l!=null?Ns(Hs(l)):{},Us(s||!l||!l.__esModule?Hi(r,"default",{value:l,enumerable:!0}):r,l));var J=(l,s,r,h)=>{for(var u=h>1?void 0:h?To(s,r):s,p=l.length-1,d;p>=0;p--)(d=l[p])&&(u=(h?d(s,r,u):d(u))||u);return h&&u&&Hi(s,r,u),u};var rr=Ws((ti,or)=>{(function(l,s){typeof ti=="object"&&typeof or<"u"?s(ti):typeof define=="function"&&define.amd?define(["exports"],s):(l=typeof globalThis<"u"?globalThis:l||self,s(l.leaflet={}))})(ti,(function(l){"use strict";var s="1.9.4";function r(t){var e,i,n,o;for(i=1,n=arguments.length;i<n;i++){o=arguments[i];for(e in o)t[e]=o[e]}return t}var h=Object.create||(function(){function t(){}return function(e){return t.prototype=e,new t}})();function u(t,e){var i=Array.prototype.slice;if(t.bind)return t.bind.apply(t,i.call(arguments,1));var n=i.call(arguments,2);return function(){return t.apply(e,n.length?n.concat(i.call(arguments)):arguments)}}var p=0;function d(t){return"_leaflet_id"in t||(t._leaflet_id=++p),t._leaflet_id}function y(t,e,i){var n,o,a,c;return c=function(){n=!1,o&&(a.apply(i,o),o=!1)},a=function(){n?o=arguments:(t.apply(i,arguments),setTimeout(c,e),n=!0)},a}function g(t,e,i){var n=e[1],o=e[0],a=n-o;return t===n&&i?t:((t-o)%a+a)%a+o}function v(){return!1}function k(t,e){if(e===!1)return t;var i=Math.pow(10,e===void 0?6:e);return Math.round(t*i)/i}function E(t){return t.trim?t.trim():t.replace(/^\s+|\s+$/g,"")}function N(t){return E(t).split(/\s+/)}function C(t,e){Object.prototype.hasOwnProperty.call(t,"options")||(t.options=t.options?h(t.options):{});for(var i in e)t.options[i]=e[i];return t.options}function j(t,e,i){var n=[];for(var o in t)n.push(encodeURIComponent(i?o.toUpperCase():o)+"="+encodeURIComponent(t[o]));return(!e||e.indexOf("?")===-1?"?":"&")+n.join("&")}var nt=/\{ *([\w_ -]+) *\}/g;function hn(t,e){return t.replace(nt,function(i,n){var o=e[n];if(o===void 0)throw new Error("No value provided for variable "+i);return typeof o=="function"&&(o=o(e)),o})}var ut=Array.isArray||function(t){return Object.prototype.toString.call(t)==="[object Array]"};function oi(t,e){for(var i=0;i<t.length;i++)if(t[i]===e)return i;return-1}var Se="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function ri(t){return window["webkit"+t]||window["moz"+t]||window["ms"+t]}var un=0;function cn(t){var e=+new Date,i=Math.max(0,16-(e-un));return un=e+i,window.setTimeout(t,i)}var si=window.requestAnimationFrame||ri("RequestAnimationFrame")||cn,dn=window.cancelAnimationFrame||ri("CancelAnimationFrame")||ri("CancelRequestAnimationFrame")||function(t){window.clearTimeout(t)};function Q(t,e,i){if(i&&si===cn)t.call(e);else return si.call(window,u(t,e))}function rt(t){t&&dn.call(window,t)}var fr={__proto__:null,extend:r,create:h,bind:u,get lastId(){return p},stamp:d,throttle:y,wrapNum:g,falseFn:v,formatNum:k,trim:E,splitWords:N,setOptions:C,getParamString:j,template:hn,isArray:ut,indexOf:oi,emptyImageUrl:Se,requestFn:si,cancelFn:dn,requestAnimFrame:Q,cancelAnimFrame:rt};function vt(){}vt.extend=function(t){var e=function(){C(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},i=e.__super__=this.prototype,n=h(i);n.constructor=e,e.prototype=n;for(var o in this)Object.prototype.hasOwnProperty.call(this,o)&&o!=="prototype"&&o!=="__super__"&&(e[o]=this[o]);return t.statics&&r(e,t.statics),t.includes&&(pr(t.includes),r.apply(null,[n].concat(t.includes))),r(n,t),delete n.statics,delete n.includes,n.options&&(n.options=i.options?h(i.options):{},r(n.options,t.options)),n._initHooks=[],n.callInitHooks=function(){if(!this._initHooksCalled){i.callInitHooks&&i.callInitHooks.call(this),this._initHooksCalled=!0;for(var a=0,c=n._initHooks.length;a<c;a++)n._initHooks[a].call(this)}},e},vt.include=function(t){var e=this.prototype.options;return r(this.prototype,t),t.options&&(this.prototype.options=e,this.mergeOptions(t.options)),this},vt.mergeOptions=function(t){return r(this.prototype.options,t),this},vt.addInitHook=function(t){var e=Array.prototype.slice.call(arguments,1),i=typeof t=="function"?t:function(){this[t].apply(this,e)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(i),this};function pr(t){if(!(typeof L>"u"||!L||!L.Mixin)){t=ut(t)?t:[t];for(var e=0;e<t.length;e++)t[e]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var ot={on:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e);else{t=N(t);for(var o=0,a=t.length;o<a;o++)this._on(t[o],e,i)}return this},off:function(t,e,i){if(!arguments.length)delete this._events;else if(typeof t=="object")for(var n in t)this._off(n,t[n],e);else{t=N(t);for(var o=arguments.length===1,a=0,c=t.length;a<c;a++)o?this._off(t[a]):this._off(t[a],e,i)}return this},_on:function(t,e,i,n){if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}if(this._listens(t,e,i)===!1){i===this&&(i=void 0);var o={fn:e,ctx:i};n&&(o.once=!0),this._events=this._events||{},this._events[t]=this._events[t]||[],this._events[t].push(o)}},_off:function(t,e,i){var n,o,a;if(this._events&&(n=this._events[t],!!n)){if(arguments.length===1){if(this._firingCount)for(o=0,a=n.length;o<a;o++)n[o].fn=v;delete this._events[t];return}if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}var c=this._listens(t,e,i);if(c!==!1){var f=n[c];this._firingCount&&(f.fn=v,this._events[t]=n=n.slice()),n.splice(c,1)}}},fire:function(t,e,i){if(!this.listens(t,i))return this;var n=r({},e,{type:t,target:this,sourceTarget:e&&e.sourceTarget||this});if(this._events){var o=this._events[t];if(o){this._firingCount=this._firingCount+1||1;for(var a=0,c=o.length;a<c;a++){var f=o[a],m=f.fn;f.once&&this.off(t,m,f.ctx),m.call(f.ctx||this,n)}this._firingCount--}}return i&&this._propagateEvent(n),this},listens:function(t,e,i,n){typeof t!="string"&&console.warn('"string" type argument expected');var o=e;typeof e!="function"&&(n=!!e,o=void 0,i=void 0);var a=this._events&&this._events[t];if(a&&a.length&&this._listens(t,o,i)!==!1)return!0;if(n){for(var c in this._eventParents)if(this._eventParents[c].listens(t,e,i,n))return!0}return!1},_listens:function(t,e,i){if(!this._events)return!1;var n=this._events[t]||[];if(!e)return!!n.length;i===this&&(i=void 0);for(var o=0,a=n.length;o<a;o++)if(n[o].fn===e&&n[o].ctx===i)return o;return!1},once:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e,!0);else{t=N(t);for(var o=0,a=t.length;o<a;o++)this._on(t[o],e,i,!0)}return this},addEventParent:function(t){return this._eventParents=this._eventParents||{},this._eventParents[d(t)]=t,this},removeEventParent:function(t){return this._eventParents&&delete this._eventParents[d(t)],this},_propagateEvent:function(t){for(var e in this._eventParents)this._eventParents[e].fire(t.type,r({layer:t.target,propagatedFrom:t.target},t),!0)}};ot.addEventListener=ot.on,ot.removeEventListener=ot.clearAllEventListeners=ot.off,ot.addOneTimeEventListener=ot.once,ot.fireEvent=ot.fire,ot.hasEventListeners=ot.listens;var Qt=vt.extend(ot);function M(t,e,i){this.x=i?Math.round(t):t,this.y=i?Math.round(e):e}var fn=Math.trunc||function(t){return t>0?Math.floor(t):Math.ceil(t)};M.prototype={clone:function(){return new M(this.x,this.y)},add:function(t){return this.clone()._add(S(t))},_add:function(t){return this.x+=t.x,this.y+=t.y,this},subtract:function(t){return this.clone()._subtract(S(t))},_subtract:function(t){return this.x-=t.x,this.y-=t.y,this},divideBy:function(t){return this.clone()._divideBy(t)},_divideBy:function(t){return this.x/=t,this.y/=t,this},multiplyBy:function(t){return this.clone()._multiplyBy(t)},_multiplyBy:function(t){return this.x*=t,this.y*=t,this},scaleBy:function(t){return new M(this.x*t.x,this.y*t.y)},unscaleBy:function(t){return new M(this.x/t.x,this.y/t.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=fn(this.x),this.y=fn(this.y),this},distanceTo:function(t){t=S(t);var e=t.x-this.x,i=t.y-this.y;return Math.sqrt(e*e+i*i)},equals:function(t){return t=S(t),t.x===this.x&&t.y===this.y},contains:function(t){return t=S(t),Math.abs(t.x)<=Math.abs(this.x)&&Math.abs(t.y)<=Math.abs(this.y)},toString:function(){return"Point("+k(this.x)+", "+k(this.y)+")"}};function S(t,e,i){return t instanceof M?t:ut(t)?new M(t[0],t[1]):t==null?t:typeof t=="object"&&"x"in t&&"y"in t?new M(t.x,t.y):new M(t,e,i)}function H(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}H.prototype={extend:function(t){var e,i;if(!t)return this;if(t instanceof M||typeof t[0]=="number"||"x"in t)e=i=S(t);else if(t=tt(t),e=t.min,i=t.max,!e||!i)return this;return!this.min&&!this.max?(this.min=e.clone(),this.max=i.clone()):(this.min.x=Math.min(e.x,this.min.x),this.max.x=Math.max(i.x,this.max.x),this.min.y=Math.min(e.y,this.min.y),this.max.y=Math.max(i.y,this.max.y)),this},getCenter:function(t){return S((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,t)},getBottomLeft:function(){return S(this.min.x,this.max.y)},getTopRight:function(){return S(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(t){var e,i;return typeof t[0]=="number"||t instanceof M?t=S(t):t=tt(t),t instanceof H?(e=t.min,i=t.max):e=i=t,e.x>=this.min.x&&i.x<=this.max.x&&e.y>=this.min.y&&i.y<=this.max.y},intersects:function(t){t=tt(t);var e=this.min,i=this.max,n=t.min,o=t.max,a=o.x>=e.x&&n.x<=i.x,c=o.y>=e.y&&n.y<=i.y;return a&&c},overlaps:function(t){t=tt(t);var e=this.min,i=this.max,n=t.min,o=t.max,a=o.x>e.x&&n.x<i.x,c=o.y>e.y&&n.y<i.y;return a&&c},isValid:function(){return!!(this.min&&this.max)},pad:function(t){var e=this.min,i=this.max,n=Math.abs(e.x-i.x)*t,o=Math.abs(e.y-i.y)*t;return tt(S(e.x-n,e.y-o),S(i.x+n,i.y+o))},equals:function(t){return t?(t=tt(t),this.min.equals(t.getTopLeft())&&this.max.equals(t.getBottomRight())):!1}};function tt(t,e){return!t||t instanceof H?t:new H(t,e)}function et(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}et.prototype={extend:function(t){var e=this._southWest,i=this._northEast,n,o;if(t instanceof B)n=t,o=t;else if(t instanceof et){if(n=t._southWest,o=t._northEast,!n||!o)return this}else return t?this.extend(O(t)||U(t)):this;return!e&&!i?(this._southWest=new B(n.lat,n.lng),this._northEast=new B(o.lat,o.lng)):(e.lat=Math.min(n.lat,e.lat),e.lng=Math.min(n.lng,e.lng),i.lat=Math.max(o.lat,i.lat),i.lng=Math.max(o.lng,i.lng)),this},pad:function(t){var e=this._southWest,i=this._northEast,n=Math.abs(e.lat-i.lat)*t,o=Math.abs(e.lng-i.lng)*t;return new et(new B(e.lat-n,e.lng-o),new B(i.lat+n,i.lng+o))},getCenter:function(){return new B((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new B(this.getNorth(),this.getWest())},getSouthEast:function(){return new B(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(t){typeof t[0]=="number"||t instanceof B||"lat"in t?t=O(t):t=U(t);var e=this._southWest,i=this._northEast,n,o;return t instanceof et?(n=t.getSouthWest(),o=t.getNorthEast()):n=o=t,n.lat>=e.lat&&o.lat<=i.lat&&n.lng>=e.lng&&o.lng<=i.lng},intersects:function(t){t=U(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),o=t.getNorthEast(),a=o.lat>=e.lat&&n.lat<=i.lat,c=o.lng>=e.lng&&n.lng<=i.lng;return a&&c},overlaps:function(t){t=U(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),o=t.getNorthEast(),a=o.lat>e.lat&&n.lat<i.lat,c=o.lng>e.lng&&n.lng<i.lng;return a&&c},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(t,e){return t?(t=U(t),this._southWest.equals(t.getSouthWest(),e)&&this._northEast.equals(t.getNorthEast(),e)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function U(t,e){return t instanceof et?t:new et(t,e)}function B(t,e,i){if(isNaN(t)||isNaN(e))throw new Error("Invalid LatLng object: ("+t+", "+e+")");this.lat=+t,this.lng=+e,i!==void 0&&(this.alt=+i)}B.prototype={equals:function(t,e){if(!t)return!1;t=O(t);var i=Math.max(Math.abs(this.lat-t.lat),Math.abs(this.lng-t.lng));return i<=(e===void 0?1e-9:e)},toString:function(t){return"LatLng("+k(this.lat,t)+", "+k(this.lng,t)+")"},distanceTo:function(t){return Tt.distance(this,O(t))},wrap:function(){return Tt.wrapLatLng(this)},toBounds:function(t){var e=180*t/40075017,i=e/Math.cos(Math.PI/180*this.lat);return U([this.lat-e,this.lng-i],[this.lat+e,this.lng+i])},clone:function(){return new B(this.lat,this.lng,this.alt)}};function O(t,e,i){return t instanceof B?t:ut(t)&&typeof t[0]!="object"?t.length===3?new B(t[0],t[1],t[2]):t.length===2?new B(t[0],t[1]):null:t==null?t:typeof t=="object"&&"lat"in t?new B(t.lat,"lng"in t?t.lng:t.lon,t.alt):e===void 0?null:new B(t,e,i)}var yt={latLngToPoint:function(t,e){var i=this.projection.project(t),n=this.scale(e);return this.transformation._transform(i,n)},pointToLatLng:function(t,e){var i=this.scale(e),n=this.transformation.untransform(t,i);return this.projection.unproject(n)},project:function(t){return this.projection.project(t)},unproject:function(t){return this.projection.unproject(t)},scale:function(t){return 256*Math.pow(2,t)},zoom:function(t){return Math.log(t/256)/Math.LN2},getProjectedBounds:function(t){if(this.infinite)return null;var e=this.projection.bounds,i=this.scale(t),n=this.transformation.transform(e.min,i),o=this.transformation.transform(e.max,i);return new H(n,o)},infinite:!1,wrapLatLng:function(t){var e=this.wrapLng?g(t.lng,this.wrapLng,!0):t.lng,i=this.wrapLat?g(t.lat,this.wrapLat,!0):t.lat,n=t.alt;return new B(i,e,n)},wrapLatLngBounds:function(t){var e=t.getCenter(),i=this.wrapLatLng(e),n=e.lat-i.lat,o=e.lng-i.lng;if(n===0&&o===0)return t;var a=t.getSouthWest(),c=t.getNorthEast(),f=new B(a.lat-n,a.lng-o),m=new B(c.lat-n,c.lng-o);return new et(f,m)}},Tt=r({},yt,{wrapLng:[-180,180],R:6371e3,distance:function(t,e){var i=Math.PI/180,n=t.lat*i,o=e.lat*i,a=Math.sin((e.lat-t.lat)*i/2),c=Math.sin((e.lng-t.lng)*i/2),f=a*a+Math.cos(n)*Math.cos(o)*c*c,m=2*Math.atan2(Math.sqrt(f),Math.sqrt(1-f));return this.R*m}}),pn=6378137,ai={R:pn,MAX_LATITUDE:85.0511287798,project:function(t){var e=Math.PI/180,i=this.MAX_LATITUDE,n=Math.max(Math.min(i,t.lat),-i),o=Math.sin(n*e);return new M(this.R*t.lng*e,this.R*Math.log((1+o)/(1-o))/2)},unproject:function(t){var e=180/Math.PI;return new B((2*Math.atan(Math.exp(t.y/this.R))-Math.PI/2)*e,t.x*e/this.R)},bounds:(function(){var t=pn*Math.PI;return new H([-t,-t],[t,t])})()};function li(t,e,i,n){if(ut(t)){this._a=t[0],this._b=t[1],this._c=t[2],this._d=t[3];return}this._a=t,this._b=e,this._c=i,this._d=n}li.prototype={transform:function(t,e){return this._transform(t.clone(),e)},_transform:function(t,e){return e=e||1,t.x=e*(this._a*t.x+this._b),t.y=e*(this._c*t.y+this._d),t},untransform:function(t,e){return e=e||1,new M((t.x/e-this._b)/this._a,(t.y/e-this._d)/this._c)}};function te(t,e,i,n){return new li(t,e,i,n)}var hi=r({},Tt,{code:"EPSG:3857",projection:ai,transformation:(function(){var t=.5/(Math.PI*ai.R);return te(t,.5,-t,.5)})()}),mr=r({},hi,{code:"EPSG:900913"});function mn(t){return document.createElementNS("http://www.w3.org/2000/svg",t)}function _n(t,e){var i="",n,o,a,c,f,m;for(n=0,a=t.length;n<a;n++){for(f=t[n],o=0,c=f.length;o<c;o++)m=f[o],i+=(o?"L":"M")+m.x+" "+m.y;i+=e?w.svg?"z":"x":""}return i||"M0 0"}var ui=document.documentElement.style,ke="ActiveXObject"in window,_r=ke&&!document.addEventListener,gn="msLaunchUri"in navigator&&!("documentMode"in document),ci=pt("webkit"),vn=pt("android"),yn=pt("android 2")||pt("android 3"),gr=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),vr=vn&&pt("Google")&&gr<537&&!("AudioNode"in window),di=!!window.opera,xn=!gn&&pt("chrome"),bn=pt("gecko")&&!ci&&!di&&!ke,yr=!xn&&pt("safari"),wn=pt("phantom"),Pn="OTransition"in ui,xr=navigator.platform.indexOf("Win")===0,Ln=ke&&"transition"in ui,fi="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!yn,Tn="MozPerspective"in ui,br=!window.L_DISABLE_3D&&(Ln||fi||Tn)&&!Pn&&!wn,ee=typeof orientation<"u"||pt("mobile"),wr=ee&&ci,Pr=ee&&fi,Sn=!window.PointerEvent&&window.MSPointerEvent,kn=!!(window.PointerEvent||Sn),Mn="ontouchstart"in window||!!window.TouchEvent,Lr=!window.L_NO_TOUCH&&(Mn||kn),Tr=ee&&di,Sr=ee&&bn,kr=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,Mr=(function(){var t=!1;try{var e=Object.defineProperty({},"passive",{get:function(){t=!0}});window.addEventListener("testPassiveEventSupport",v,e),window.removeEventListener("testPassiveEventSupport",v,e)}catch{}return t})(),zr=(function(){return!!document.createElement("canvas").getContext})(),pi=!!(document.createElementNS&&mn("svg").createSVGRect),$r=!!pi&&(function(){var t=document.createElement("div");return t.innerHTML="<svg/>",(t.firstChild&&t.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),Er=!pi&&(function(){try{var t=document.createElement("div");t.innerHTML='<v:shape adj="1"/>';var e=t.firstChild;return e.style.behavior="url(#default#VML)",e&&typeof e.adj=="object"}catch{return!1}})(),Cr=navigator.platform.indexOf("Mac")===0,Ar=navigator.platform.indexOf("Linux")===0;function pt(t){return navigator.userAgent.toLowerCase().indexOf(t)>=0}var w={ie:ke,ielt9:_r,edge:gn,webkit:ci,android:vn,android23:yn,androidStock:vr,opera:di,chrome:xn,gecko:bn,safari:yr,phantom:wn,opera12:Pn,win:xr,ie3d:Ln,webkit3d:fi,gecko3d:Tn,any3d:br,mobile:ee,mobileWebkit:wr,mobileWebkit3d:Pr,msPointer:Sn,pointer:kn,touch:Lr,touchNative:Mn,mobileOpera:Tr,mobileGecko:Sr,retina:kr,passiveEvents:Mr,canvas:zr,svg:pi,vml:Er,inlineSvg:$r,mac:Cr,linux:Ar},zn=w.msPointer?"MSPointerDown":"pointerdown",$n=w.msPointer?"MSPointerMove":"pointermove",En=w.msPointer?"MSPointerUp":"pointerup",Cn=w.msPointer?"MSPointerCancel":"pointercancel",mi={touchstart:zn,touchmove:$n,touchend:En,touchcancel:Cn},An={touchstart:Nr,touchmove:Me,touchend:Me,touchcancel:Me},Ht={},On=!1;function Or(t,e,i){return e==="touchstart"&&Rr(),An[e]?(i=An[e].bind(this,i),t.addEventListener(mi[e],i,!1),i):(console.warn("wrong event specified:",e),v)}function Ir(t,e,i){if(!mi[e]){console.warn("wrong event specified:",e);return}t.removeEventListener(mi[e],i,!1)}function Zr(t){Ht[t.pointerId]=t}function Br(t){Ht[t.pointerId]&&(Ht[t.pointerId]=t)}function In(t){delete Ht[t.pointerId]}function Rr(){On||(document.addEventListener(zn,Zr,!0),document.addEventListener($n,Br,!0),document.addEventListener(En,In,!0),document.addEventListener(Cn,In,!0),On=!0)}function Me(t,e){if(e.pointerType!==(e.MSPOINTER_TYPE_MOUSE||"mouse")){e.touches=[];for(var i in Ht)e.touches.push(Ht[i]);e.changedTouches=[e],t(e)}}function Nr(t,e){e.MSPOINTER_TYPE_TOUCH&&e.pointerType===e.MSPOINTER_TYPE_TOUCH&&Y(e),Me(t,e)}function Dr(t){var e={},i,n;for(n in t)i=t[n],e[n]=i&&i.bind?i.bind(t):i;return t=e,e.type="dblclick",e.detail=2,e.isTrusted=!1,e._simulated=!0,e}var Hr=200;function Fr(t,e){t.addEventListener("dblclick",e);var i=0,n;function o(a){if(a.detail!==1){n=a.detail;return}if(!(a.pointerType==="mouse"||a.sourceCapabilities&&!a.sourceCapabilities.firesTouchEvents)){var c=Dn(a);if(!(c.some(function(m){return m instanceof HTMLLabelElement&&m.attributes.for})&&!c.some(function(m){return m instanceof HTMLInputElement||m instanceof HTMLSelectElement}))){var f=Date.now();f-i<=Hr?(n++,n===2&&e(Dr(a))):n=1,i=f}}}return t.addEventListener("click",o),{dblclick:e,simDblclick:o}}function Wr(t,e){t.removeEventListener("dblclick",e.dblclick),t.removeEventListener("click",e.simDblclick)}var _i=Ee(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),ie=Ee(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),Zn=ie==="webkitTransition"||ie==="OTransition"?ie+"End":"transitionend";function Bn(t){return typeof t=="string"?document.getElementById(t):t}function ne(t,e){var i=t.style[e]||t.currentStyle&&t.currentStyle[e];if((!i||i==="auto")&&document.defaultView){var n=document.defaultView.getComputedStyle(t,null);i=n?n[e]:null}return i==="auto"?null:i}function Z(t,e,i){var n=document.createElement(t);return n.className=e||"",i&&i.appendChild(n),n}function F(t){var e=t.parentNode;e&&e.removeChild(t)}function ze(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function Ft(t){var e=t.parentNode;e&&e.lastChild!==t&&e.appendChild(t)}function Wt(t){var e=t.parentNode;e&&e.firstChild!==t&&e.insertBefore(t,e.firstChild)}function gi(t,e){if(t.classList!==void 0)return t.classList.contains(e);var i=$e(t);return i.length>0&&new RegExp("(^|\\s)"+e+"(\\s|$)").test(i)}function $(t,e){if(t.classList!==void 0)for(var i=N(e),n=0,o=i.length;n<o;n++)t.classList.add(i[n]);else if(!gi(t,e)){var a=$e(t);vi(t,(a?a+" ":"")+e)}}function W(t,e){t.classList!==void 0?t.classList.remove(e):vi(t,E((" "+$e(t)+" ").replace(" "+e+" "," ")))}function vi(t,e){t.className.baseVal===void 0?t.className=e:t.className.baseVal=e}function $e(t){return t.correspondingElement&&(t=t.correspondingElement),t.className.baseVal===void 0?t.className:t.className.baseVal}function st(t,e){"opacity"in t.style?t.style.opacity=e:"filter"in t.style&&Ur(t,e)}function Ur(t,e){var i=!1,n="DXImageTransform.Microsoft.Alpha";try{i=t.filters.item(n)}catch{if(e===1)return}e=Math.round(e*100),i?(i.Enabled=e!==100,i.Opacity=e):t.style.filter+=" progid:"+n+"(opacity="+e+")"}function Ee(t){for(var e=document.documentElement.style,i=0;i<t.length;i++)if(t[i]in e)return t[i];return!1}function $t(t,e,i){var n=e||new M(0,0);t.style[_i]=(w.ie3d?"translate("+n.x+"px,"+n.y+"px)":"translate3d("+n.x+"px,"+n.y+"px,0)")+(i?" scale("+i+")":"")}function V(t,e){t._leaflet_pos=e,w.any3d?$t(t,e):(t.style.left=e.x+"px",t.style.top=e.y+"px")}function Et(t){return t._leaflet_pos||new M(0,0)}var oe,re,yi;if("onselectstart"in document)oe=function(){z(window,"selectstart",Y)},re=function(){R(window,"selectstart",Y)};else{var se=Ee(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);oe=function(){if(se){var t=document.documentElement.style;yi=t[se],t[se]="none"}},re=function(){se&&(document.documentElement.style[se]=yi,yi=void 0)}}function xi(){z(window,"dragstart",Y)}function bi(){R(window,"dragstart",Y)}var Ce,wi;function Pi(t){for(;t.tabIndex===-1;)t=t.parentNode;t.style&&(Ae(),Ce=t,wi=t.style.outlineStyle,t.style.outlineStyle="none",z(window,"keydown",Ae))}function Ae(){Ce&&(Ce.style.outlineStyle=wi,Ce=void 0,wi=void 0,R(window,"keydown",Ae))}function Rn(t){do t=t.parentNode;while((!t.offsetWidth||!t.offsetHeight)&&t!==document.body);return t}function Li(t){var e=t.getBoundingClientRect();return{x:e.width/t.offsetWidth||1,y:e.height/t.offsetHeight||1,boundingClientRect:e}}var Vr={__proto__:null,TRANSFORM:_i,TRANSITION:ie,TRANSITION_END:Zn,get:Bn,getStyle:ne,create:Z,remove:F,empty:ze,toFront:Ft,toBack:Wt,hasClass:gi,addClass:$,removeClass:W,setClass:vi,getClass:$e,setOpacity:st,testProp:Ee,setTransform:$t,setPosition:V,getPosition:Et,get disableTextSelection(){return oe},get enableTextSelection(){return re},disableImageDrag:xi,enableImageDrag:bi,preventOutline:Pi,restoreOutline:Ae,getSizedParentNode:Rn,getScale:Li};function z(t,e,i,n){if(e&&typeof e=="object")for(var o in e)Si(t,o,e[o],i);else{e=N(e);for(var a=0,c=e.length;a<c;a++)Si(t,e[a],i,n)}return this}var mt="_leaflet_events";function R(t,e,i,n){if(arguments.length===1)Nn(t),delete t[mt];else if(e&&typeof e=="object")for(var o in e)ki(t,o,e[o],i);else if(e=N(e),arguments.length===2)Nn(t,function(f){return oi(e,f)!==-1});else for(var a=0,c=e.length;a<c;a++)ki(t,e[a],i,n);return this}function Nn(t,e){for(var i in t[mt]){var n=i.split(/\d/)[0];(!e||e(n))&&ki(t,n,null,null,i)}}var Ti={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Si(t,e,i,n){var o=e+d(i)+(n?"_"+d(n):"");if(t[mt]&&t[mt][o])return this;var a=function(f){return i.call(n||t,f||window.event)},c=a;!w.touchNative&&w.pointer&&e.indexOf("touch")===0?a=Or(t,e,a):w.touch&&e==="dblclick"?a=Fr(t,a):"addEventListener"in t?e==="touchstart"||e==="touchmove"||e==="wheel"||e==="mousewheel"?t.addEventListener(Ti[e]||e,a,w.passiveEvents?{passive:!1}:!1):e==="mouseenter"||e==="mouseleave"?(a=function(f){f=f||window.event,zi(t,f)&&c(f)},t.addEventListener(Ti[e],a,!1)):t.addEventListener(e,c,!1):t.attachEvent("on"+e,a),t[mt]=t[mt]||{},t[mt][o]=a}function ki(t,e,i,n,o){o=o||e+d(i)+(n?"_"+d(n):"");var a=t[mt]&&t[mt][o];if(!a)return this;!w.touchNative&&w.pointer&&e.indexOf("touch")===0?Ir(t,e,a):w.touch&&e==="dblclick"?Wr(t,a):"removeEventListener"in t?t.removeEventListener(Ti[e]||e,a,!1):t.detachEvent("on"+e,a),t[mt][o]=null}function Ct(t){return t.stopPropagation?t.stopPropagation():t.originalEvent?t.originalEvent._stopped=!0:t.cancelBubble=!0,this}function Mi(t){return Si(t,"wheel",Ct),this}function ae(t){return z(t,"mousedown touchstart dblclick contextmenu",Ct),t._leaflet_disable_click=!0,this}function Y(t){return t.preventDefault?t.preventDefault():t.returnValue=!1,this}function At(t){return Y(t),Ct(t),this}function Dn(t){if(t.composedPath)return t.composedPath();for(var e=[],i=t.target;i;)e.push(i),i=i.parentNode;return e}function Hn(t,e){if(!e)return new M(t.clientX,t.clientY);var i=Li(e),n=i.boundingClientRect;return new M((t.clientX-n.left)/i.x-e.clientLeft,(t.clientY-n.top)/i.y-e.clientTop)}var qr=w.linux&&w.chrome?window.devicePixelRatio:w.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function Fn(t){return w.edge?t.wheelDeltaY/2:t.deltaY&&t.deltaMode===0?-t.deltaY/qr:t.deltaY&&t.deltaMode===1?-t.deltaY*20:t.deltaY&&t.deltaMode===2?-t.deltaY*60:t.deltaX||t.deltaZ?0:t.wheelDelta?(t.wheelDeltaY||t.wheelDelta)/2:t.detail&&Math.abs(t.detail)<32765?-t.detail*20:t.detail?t.detail/-32765*60:0}function zi(t,e){var i=e.relatedTarget;if(!i)return!0;try{for(;i&&i!==t;)i=i.parentNode}catch{return!1}return i!==t}var jr={__proto__:null,on:z,off:R,stopPropagation:Ct,disableScrollPropagation:Mi,disableClickPropagation:ae,preventDefault:Y,stop:At,getPropagationPath:Dn,getMousePosition:Hn,getWheelDelta:Fn,isExternalTarget:zi,addListener:z,removeListener:R},Wn=Qt.extend({run:function(t,e,i,n){this.stop(),this._el=t,this._inProgress=!0,this._duration=i||.25,this._easeOutPower=1/Math.max(n||.5,.2),this._startPos=Et(t),this._offset=e.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=Q(this._animate,this),this._step()},_step:function(t){var e=+new Date-this._startTime,i=this._duration*1e3;e<i?this._runFrame(this._easeOut(e/i),t):(this._runFrame(1),this._complete())},_runFrame:function(t,e){var i=this._startPos.add(this._offset.multiplyBy(t));e&&i._round(),V(this._el,i),this.fire("step")},_complete:function(){rt(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(t){return 1-Math.pow(1-t,this._easeOutPower)}}),I=Qt.extend({options:{crs:hi,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(t,e){e=C(this,e),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(t),this._initLayout(),this._onResize=u(this._onResize,this),this._initEvents(),e.maxBounds&&this.setMaxBounds(e.maxBounds),e.zoom!==void 0&&(this._zoom=this._limitZoom(e.zoom)),e.center&&e.zoom!==void 0&&this.setView(O(e.center),e.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=ie&&w.any3d&&!w.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),z(this._proxy,Zn,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(t,e,i){if(e=e===void 0?this._zoom:this._limitZoom(e),t=this._limitCenter(O(t),e,this.options.maxBounds),i=i||{},this._stop(),this._loaded&&!i.reset&&i!==!0){i.animate!==void 0&&(i.zoom=r({animate:i.animate},i.zoom),i.pan=r({animate:i.animate,duration:i.duration},i.pan));var n=this._zoom!==e?this._tryAnimatedZoom&&this._tryAnimatedZoom(t,e,i.zoom):this._tryAnimatedPan(t,i.pan);if(n)return clearTimeout(this._sizeTimer),this}return this._resetView(t,e,i.pan&&i.pan.noMoveStart),this},setZoom:function(t,e){return this._loaded?this.setView(this.getCenter(),t,{zoom:e}):(this._zoom=t,this)},zoomIn:function(t,e){return t=t||(w.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+t,e)},zoomOut:function(t,e){return t=t||(w.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-t,e)},setZoomAround:function(t,e,i){var n=this.getZoomScale(e),o=this.getSize().divideBy(2),a=t instanceof M?t:this.latLngToContainerPoint(t),c=a.subtract(o).multiplyBy(1-1/n),f=this.containerPointToLatLng(o.add(c));return this.setView(f,e,{zoom:i})},_getBoundsCenterZoom:function(t,e){e=e||{},t=t.getBounds?t.getBounds():U(t);var i=S(e.paddingTopLeft||e.padding||[0,0]),n=S(e.paddingBottomRight||e.padding||[0,0]),o=this.getBoundsZoom(t,!1,i.add(n));if(o=typeof e.maxZoom=="number"?Math.min(e.maxZoom,o):o,o===1/0)return{center:t.getCenter(),zoom:o};var a=n.subtract(i).divideBy(2),c=this.project(t.getSouthWest(),o),f=this.project(t.getNorthEast(),o),m=this.unproject(c.add(f).divideBy(2).add(a),o);return{center:m,zoom:o}},fitBounds:function(t,e){if(t=U(t),!t.isValid())throw new Error("Bounds are not valid.");var i=this._getBoundsCenterZoom(t,e);return this.setView(i.center,i.zoom,e)},fitWorld:function(t){return this.fitBounds([[-90,-180],[90,180]],t)},panTo:function(t,e){return this.setView(t,this._zoom,{pan:e})},panBy:function(t,e){if(t=S(t).round(),e=e||{},!t.x&&!t.y)return this.fire("moveend");if(e.animate!==!0&&!this.getSize().contains(t))return this._resetView(this.unproject(this.project(this.getCenter()).add(t)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new Wn,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),e.noMoveStart||this.fire("movestart"),e.animate!==!1){$(this._mapPane,"leaflet-pan-anim");var i=this._getMapPanePos().subtract(t).round();this._panAnim.run(this._mapPane,i,e.duration||.25,e.easeLinearity)}else this._rawPanBy(t),this.fire("move").fire("moveend");return this},flyTo:function(t,e,i){if(i=i||{},i.animate===!1||!w.any3d)return this.setView(t,e,i);this._stop();var n=this.project(this.getCenter()),o=this.project(t),a=this.getSize(),c=this._zoom;t=O(t),e=e===void 0?c:e;var f=Math.max(a.x,a.y),m=f*this.getZoomScale(c,e),_=o.distanceTo(n)||1,x=1.42,T=x*x;function A(q){var Ve=q?-1:1,Is=q?m:f,Zs=m*m-f*f+Ve*T*T*_*_,Bs=2*Is*T*_,Di=Zs/Bs,Lo=Math.sqrt(Di*Di+1)-Di,Rs=Lo<1e-9?-18:Math.log(Lo);return Rs}function X(q){return(Math.exp(q)-Math.exp(-q))/2}function G(q){return(Math.exp(q)+Math.exp(-q))/2}function lt(q){return X(q)/G(q)}var it=A(0);function Kt(q){return f*(G(it)/G(it+x*q))}function Es(q){return f*(G(it)*lt(it+x*q)-X(it))/T}function Cs(q){return 1-Math.pow(1-q,1.5)}var As=Date.now(),wo=(A(1)-it)/x,Os=i.duration?1e3*i.duration:1e3*wo*.8;function Po(){var q=(Date.now()-As)/Os,Ve=Cs(q)*wo;q<=1?(this._flyToFrame=Q(Po,this),this._move(this.unproject(n.add(o.subtract(n).multiplyBy(Es(Ve)/_)),c),this.getScaleZoom(f/Kt(Ve),c),{flyTo:!0})):this._move(t,e)._moveEnd(!0)}return this._moveStart(!0,i.noMoveStart),Po.call(this),this},flyToBounds:function(t,e){var i=this._getBoundsCenterZoom(t,e);return this.flyTo(i.center,i.zoom,e)},setMaxBounds:function(t){return t=U(t),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),t.isValid()?(this.options.maxBounds=t,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(t){var e=this.options.minZoom;return this.options.minZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(t):this},setMaxZoom:function(t){var e=this.options.maxZoom;return this.options.maxZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(t):this},panInsideBounds:function(t,e){this._enforcingBounds=!0;var i=this.getCenter(),n=this._limitCenter(i,this._zoom,U(t));return i.equals(n)||this.panTo(n,e),this._enforcingBounds=!1,this},panInside:function(t,e){e=e||{};var i=S(e.paddingTopLeft||e.padding||[0,0]),n=S(e.paddingBottomRight||e.padding||[0,0]),o=this.project(this.getCenter()),a=this.project(t),c=this.getPixelBounds(),f=tt([c.min.add(i),c.max.subtract(n)]),m=f.getSize();if(!f.contains(a)){this._enforcingBounds=!0;var _=a.subtract(f.getCenter()),x=f.extend(a).getSize().subtract(m);o.x+=_.x<0?-x.x:x.x,o.y+=_.y<0?-x.y:x.y,this.panTo(this.unproject(o),e),this._enforcingBounds=!1}return this},invalidateSize:function(t){if(!this._loaded)return this;t=r({animate:!1,pan:!0},t===!0?{animate:!0}:t);var e=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var i=this.getSize(),n=e.divideBy(2).round(),o=i.divideBy(2).round(),a=n.subtract(o);return!a.x&&!a.y?this:(t.animate&&t.pan?this.panBy(a):(t.pan&&this._rawPanBy(a),this.fire("move"),t.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(u(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:e,newSize:i}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(t){if(t=this._locateOptions=r({timeout:1e4,watch:!1},t),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var e=u(this._handleGeolocationResponse,this),i=u(this._handleGeolocationError,this);return t.watch?this._locationWatchId=navigator.geolocation.watchPosition(e,i,t):navigator.geolocation.getCurrentPosition(e,i,t),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(t){if(this._container._leaflet_id){var e=t.code,i=t.message||(e===1?"permission denied":e===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:e,message:"Geolocation error: "+i+"."})}},_handleGeolocationResponse:function(t){if(this._container._leaflet_id){var e=t.coords.latitude,i=t.coords.longitude,n=new B(e,i),o=n.toBounds(t.coords.accuracy*2),a=this._locateOptions;if(a.setView){var c=this.getBoundsZoom(o);this.setView(n,a.maxZoom?Math.min(c,a.maxZoom):c)}var f={latlng:n,bounds:o,timestamp:t.timestamp};for(var m in t.coords)typeof t.coords[m]=="number"&&(f[m]=t.coords[m]);this.fire("locationfound",f)}},addHandler:function(t,e){if(!e)return this;var i=this[t]=new e(this);return this._handlers.push(i),this.options[t]&&i.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),F(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(rt(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var t;for(t in this._layers)this._layers[t].remove();for(t in this._panes)F(this._panes[t]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(t,e){var i="leaflet-pane"+(t?" leaflet-"+t.replace("Pane","")+"-pane":""),n=Z("div",i,e||this._mapPane);return t&&(this._panes[t]=n),n},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var t=this.getPixelBounds(),e=this.unproject(t.getBottomLeft()),i=this.unproject(t.getTopRight());return new et(e,i)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(t,e,i){t=U(t),i=S(i||[0,0]);var n=this.getZoom()||0,o=this.getMinZoom(),a=this.getMaxZoom(),c=t.getNorthWest(),f=t.getSouthEast(),m=this.getSize().subtract(i),_=tt(this.project(f,n),this.project(c,n)).getSize(),x=w.any3d?this.options.zoomSnap:1,T=m.x/_.x,A=m.y/_.y,X=e?Math.max(T,A):Math.min(T,A);return n=this.getScaleZoom(X,n),x&&(n=Math.round(n/(x/100))*(x/100),n=e?Math.ceil(n/x)*x:Math.floor(n/x)*x),Math.max(o,Math.min(a,n))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new M(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(t,e){var i=this._getTopLeftPoint(t,e);return new H(i,i.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(t){return this.options.crs.getProjectedBounds(t===void 0?this.getZoom():t)},getPane:function(t){return typeof t=="string"?this._panes[t]:t},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(t,e){var i=this.options.crs;return e=e===void 0?this._zoom:e,i.scale(t)/i.scale(e)},getScaleZoom:function(t,e){var i=this.options.crs;e=e===void 0?this._zoom:e;var n=i.zoom(t*i.scale(e));return isNaN(n)?1/0:n},project:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.latLngToPoint(O(t),e)},unproject:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.pointToLatLng(S(t),e)},layerPointToLatLng:function(t){var e=S(t).add(this.getPixelOrigin());return this.unproject(e)},latLngToLayerPoint:function(t){var e=this.project(O(t))._round();return e._subtract(this.getPixelOrigin())},wrapLatLng:function(t){return this.options.crs.wrapLatLng(O(t))},wrapLatLngBounds:function(t){return this.options.crs.wrapLatLngBounds(U(t))},distance:function(t,e){return this.options.crs.distance(O(t),O(e))},containerPointToLayerPoint:function(t){return S(t).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(t){return S(t).add(this._getMapPanePos())},containerPointToLatLng:function(t){var e=this.containerPointToLayerPoint(S(t));return this.layerPointToLatLng(e)},latLngToContainerPoint:function(t){return this.layerPointToContainerPoint(this.latLngToLayerPoint(O(t)))},mouseEventToContainerPoint:function(t){return Hn(t,this._container)},mouseEventToLayerPoint:function(t){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(t))},mouseEventToLatLng:function(t){return this.layerPointToLatLng(this.mouseEventToLayerPoint(t))},_initContainer:function(t){var e=this._container=Bn(t);if(e){if(e._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");z(e,"scroll",this._onScroll,this),this._containerId=d(e)},_initLayout:function(){var t=this._container;this._fadeAnimated=this.options.fadeAnimation&&w.any3d,$(t,"leaflet-container"+(w.touch?" leaflet-touch":"")+(w.retina?" leaflet-retina":"")+(w.ielt9?" leaflet-oldie":"")+(w.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var e=ne(t,"position");e!=="absolute"&&e!=="relative"&&e!=="fixed"&&e!=="sticky"&&(t.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var t=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),V(this._mapPane,new M(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||($(t.markerPane,"leaflet-zoom-hide"),$(t.shadowPane,"leaflet-zoom-hide"))},_resetView:function(t,e,i){V(this._mapPane,new M(0,0));var n=!this._loaded;this._loaded=!0,e=this._limitZoom(e),this.fire("viewprereset");var o=this._zoom!==e;this._moveStart(o,i)._move(t,e)._moveEnd(o),this.fire("viewreset"),n&&this.fire("load")},_moveStart:function(t,e){return t&&this.fire("zoomstart"),e||this.fire("movestart"),this},_move:function(t,e,i,n){e===void 0&&(e=this._zoom);var o=this._zoom!==e;return this._zoom=e,this._lastCenter=t,this._pixelOrigin=this._getNewPixelOrigin(t),n?i&&i.pinch&&this.fire("zoom",i):((o||i&&i.pinch)&&this.fire("zoom",i),this.fire("move",i)),this},_moveEnd:function(t){return t&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return rt(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(t){V(this._mapPane,this._getMapPanePos().subtract(t))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(t){this._targets={},this._targets[d(this._container)]=this;var e=t?R:z;e(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&e(window,"resize",this._onResize,this),w.any3d&&this.options.transform3DLimit&&(t?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){rt(this._resizeRequest),this._resizeRequest=Q(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var t=this._getMapPanePos();Math.max(Math.abs(t.x),Math.abs(t.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(t,e){for(var i=[],n,o=e==="mouseout"||e==="mouseover",a=t.target||t.srcElement,c=!1;a;){if(n=this._targets[d(a)],n&&(e==="click"||e==="preclick")&&this._draggableMoved(n)){c=!0;break}if(n&&n.listens(e,!0)&&(o&&!zi(a,t)||(i.push(n),o))||a===this._container)break;a=a.parentNode}return!i.length&&!c&&!o&&this.listens(e,!0)&&(i=[this]),i},_isClickDisabled:function(t){for(;t&&t!==this._container;){if(t._leaflet_disable_click)return!0;t=t.parentNode}},_handleDOMEvent:function(t){var e=t.target||t.srcElement;if(!(!this._loaded||e._leaflet_disable_events||t.type==="click"&&this._isClickDisabled(e))){var i=t.type;i==="mousedown"&&Pi(e),this._fireDOMEvent(t,i)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(t,e,i){if(t.type==="click"){var n=r({},t);n.type="preclick",this._fireDOMEvent(n,n.type,i)}var o=this._findEventTargets(t,e);if(i){for(var a=[],c=0;c<i.length;c++)i[c].listens(e,!0)&&a.push(i[c]);o=a.concat(o)}if(o.length){e==="contextmenu"&&Y(t);var f=o[0],m={originalEvent:t};if(t.type!=="keypress"&&t.type!=="keydown"&&t.type!=="keyup"){var _=f.getLatLng&&(!f._radius||f._radius<=10);m.containerPoint=_?this.latLngToContainerPoint(f.getLatLng()):this.mouseEventToContainerPoint(t),m.layerPoint=this.containerPointToLayerPoint(m.containerPoint),m.latlng=_?f.getLatLng():this.layerPointToLatLng(m.layerPoint)}for(c=0;c<o.length;c++)if(o[c].fire(e,m,!0),m.originalEvent._stopped||o[c].options.bubblingMouseEvents===!1&&oi(this._mouseEvents,e)!==-1)return}},_draggableMoved:function(t){return t=t.dragging&&t.dragging.enabled()?t:this,t.dragging&&t.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var t=0,e=this._handlers.length;t<e;t++)this._handlers[t].disable()},whenReady:function(t,e){return this._loaded?t.call(e||this,{target:this}):this.on("load",t,e),this},_getMapPanePos:function(){return Et(this._mapPane)||new M(0,0)},_moved:function(){var t=this._getMapPanePos();return t&&!t.equals([0,0])},_getTopLeftPoint:function(t,e){var i=t&&e!==void 0?this._getNewPixelOrigin(t,e):this.getPixelOrigin();return i.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(t,e){var i=this.getSize()._divideBy(2);return this.project(t,e)._subtract(i)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return this.project(t,e)._subtract(n)},_latLngBoundsToNewLayerBounds:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return tt([this.project(t.getSouthWest(),e)._subtract(n),this.project(t.getNorthWest(),e)._subtract(n),this.project(t.getSouthEast(),e)._subtract(n),this.project(t.getNorthEast(),e)._subtract(n)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(t){return this.latLngToLayerPoint(t).subtract(this._getCenterLayerPoint())},_limitCenter:function(t,e,i){if(!i)return t;var n=this.project(t,e),o=this.getSize().divideBy(2),a=new H(n.subtract(o),n.add(o)),c=this._getBoundsOffset(a,i,e);return Math.abs(c.x)<=1&&Math.abs(c.y)<=1?t:this.unproject(n.add(c),e)},_limitOffset:function(t,e){if(!e)return t;var i=this.getPixelBounds(),n=new H(i.min.add(t),i.max.add(t));return t.add(this._getBoundsOffset(n,e))},_getBoundsOffset:function(t,e,i){var n=tt(this.project(e.getNorthEast(),i),this.project(e.getSouthWest(),i)),o=n.min.subtract(t.min),a=n.max.subtract(t.max),c=this._rebound(o.x,-a.x),f=this._rebound(o.y,-a.y);return new M(c,f)},_rebound:function(t,e){return t+e>0?Math.round(t-e)/2:Math.max(0,Math.ceil(t))-Math.max(0,Math.floor(e))},_limitZoom:function(t){var e=this.getMinZoom(),i=this.getMaxZoom(),n=w.any3d?this.options.zoomSnap:1;return n&&(t=Math.round(t/n)*n),Math.max(e,Math.min(i,t))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){W(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(t,e){var i=this._getCenterOffset(t)._trunc();return(e&&e.animate)!==!0&&!this.getSize().contains(i)?!1:(this.panBy(i,e),!0)},_createAnimProxy:function(){var t=this._proxy=Z("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(t),this.on("zoomanim",function(e){var i=_i,n=this._proxy.style[i];$t(this._proxy,this.project(e.center,e.zoom),this.getZoomScale(e.zoom,1)),n===this._proxy.style[i]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){F(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var t=this.getCenter(),e=this.getZoom();$t(this._proxy,this.project(t,e),this.getZoomScale(e,1))},_catchTransitionEnd:function(t){this._animatingZoom&&t.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(t,e,i){if(this._animatingZoom)return!0;if(i=i||{},!this._zoomAnimated||i.animate===!1||this._nothingToAnimate()||Math.abs(e-this._zoom)>this.options.zoomAnimationThreshold)return!1;var n=this.getZoomScale(e),o=this._getCenterOffset(t)._divideBy(1-1/n);return i.animate!==!0&&!this.getSize().contains(o)?!1:(Q(function(){this._moveStart(!0,i.noMoveStart||!1)._animateZoom(t,e,!0)},this),!0)},_animateZoom:function(t,e,i,n){this._mapPane&&(i&&(this._animatingZoom=!0,this._animateToCenter=t,this._animateToZoom=e,$(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:t,zoom:e,noUpdate:n}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(u(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&W(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Gr(t,e){return new I(t,e)}var ct=vt.extend({options:{position:"topright"},initialize:function(t){C(this,t)},getPosition:function(){return this.options.position},setPosition:function(t){var e=this._map;return e&&e.removeControl(this),this.options.position=t,e&&e.addControl(this),this},getContainer:function(){return this._container},addTo:function(t){this.remove(),this._map=t;var e=this._container=this.onAdd(t),i=this.getPosition(),n=t._controlCorners[i];return $(e,"leaflet-control"),i.indexOf("bottom")!==-1?n.insertBefore(e,n.firstChild):n.appendChild(e),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(F(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(t){this._map&&t&&t.screenX>0&&t.screenY>0&&this._map.getContainer().focus()}}),le=function(t){return new ct(t)};I.include({addControl:function(t){return t.addTo(this),this},removeControl:function(t){return t.remove(),this},_initControlPos:function(){var t=this._controlCorners={},e="leaflet-",i=this._controlContainer=Z("div",e+"control-container",this._container);function n(o,a){var c=e+o+" "+e+a;t[o+a]=Z("div",c,i)}n("top","left"),n("top","right"),n("bottom","left"),n("bottom","right")},_clearControlPos:function(){for(var t in this._controlCorners)F(this._controlCorners[t]);F(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var Un=ct.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(t,e,i,n){return i<n?-1:n<i?1:0}},initialize:function(t,e,i){C(this,i),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var n in t)this._addLayer(t[n],n);for(n in e)this._addLayer(e[n],n,!0)},onAdd:function(t){this._initLayout(),this._update(),this._map=t,t.on("zoomend",this._checkDisabledLayers,this);for(var e=0;e<this._layers.length;e++)this._layers[e].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(t){return ct.prototype.addTo.call(this,t),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var t=0;t<this._layers.length;t++)this._layers[t].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(t,e){return this._addLayer(t,e),this._map?this._update():this},addOverlay:function(t,e){return this._addLayer(t,e,!0),this._map?this._update():this},removeLayer:function(t){t.off("add remove",this._onLayerChange,this);var e=this._getLayer(d(t));return e&&this._layers.splice(this._layers.indexOf(e),1),this._map?this._update():this},expand:function(){$(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var t=this._map.getSize().y-(this._container.offsetTop+50);return t<this._section.clientHeight?($(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=t+"px"):W(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return W(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var t="leaflet-control-layers",e=this._container=Z("div",t),i=this.options.collapsed;e.setAttribute("aria-haspopup",!0),ae(e),Mi(e);var n=this._section=Z("section",t+"-list");i&&(this._map.on("click",this.collapse,this),z(e,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var o=this._layersLink=Z("a",t+"-toggle",e);o.href="#",o.title="Layers",o.setAttribute("role","button"),z(o,{keydown:function(a){a.keyCode===13&&this._expandSafely()},click:function(a){Y(a),this._expandSafely()}},this),i||this.expand(),this._baseLayersList=Z("div",t+"-base",n),this._separator=Z("div",t+"-separator",n),this._overlaysList=Z("div",t+"-overlays",n),e.appendChild(n)},_getLayer:function(t){for(var e=0;e<this._layers.length;e++)if(this._layers[e]&&d(this._layers[e].layer)===t)return this._layers[e]},_addLayer:function(t,e,i){this._map&&t.on("add remove",this._onLayerChange,this),this._layers.push({layer:t,name:e,overlay:i}),this.options.sortLayers&&this._layers.sort(u(function(n,o){return this.options.sortFunction(n.layer,o.layer,n.name,o.name)},this)),this.options.autoZIndex&&t.setZIndex&&(this._lastZIndex++,t.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;ze(this._baseLayersList),ze(this._overlaysList),this._layerControlInputs=[];var t,e,i,n,o=0;for(i=0;i<this._layers.length;i++)n=this._layers[i],this._addItem(n),e=e||n.overlay,t=t||!n.overlay,o+=n.overlay?0:1;return this.options.hideSingleBase&&(t=t&&o>1,this._baseLayersList.style.display=t?"":"none"),this._separator.style.display=e&&t?"":"none",this},_onLayerChange:function(t){this._handlingClick||this._update();var e=this._getLayer(d(t.target)),i=e.overlay?t.type==="add"?"overlayadd":"overlayremove":t.type==="add"?"baselayerchange":null;i&&this._map.fire(i,e)},_createRadioElement:function(t,e){var i='<input type="radio" class="leaflet-control-layers-selector" name="'+t+'"'+(e?' checked="checked"':"")+"/>",n=document.createElement("div");return n.innerHTML=i,n.firstChild},_addItem:function(t){var e=document.createElement("label"),i=this._map.hasLayer(t.layer),n;t.overlay?(n=document.createElement("input"),n.type="checkbox",n.className="leaflet-control-layers-selector",n.defaultChecked=i):n=this._createRadioElement("leaflet-base-layers_"+d(this),i),this._layerControlInputs.push(n),n.layerId=d(t.layer),z(n,"click",this._onInputClick,this);var o=document.createElement("span");o.innerHTML=" "+t.name;var a=document.createElement("span");e.appendChild(a),a.appendChild(n),a.appendChild(o);var c=t.overlay?this._overlaysList:this._baseLayersList;return c.appendChild(e),this._checkDisabledLayers(),e},_onInputClick:function(){if(!this._preventClick){var t=this._layerControlInputs,e,i,n=[],o=[];this._handlingClick=!0;for(var a=t.length-1;a>=0;a--)e=t[a],i=this._getLayer(e.layerId).layer,e.checked?n.push(i):e.checked||o.push(i);for(a=0;a<o.length;a++)this._map.hasLayer(o[a])&&this._map.removeLayer(o[a]);for(a=0;a<n.length;a++)this._map.hasLayer(n[a])||this._map.addLayer(n[a]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var t=this._layerControlInputs,e,i,n=this._map.getZoom(),o=t.length-1;o>=0;o--)e=t[o],i=this._getLayer(e.layerId).layer,e.disabled=i.options.minZoom!==void 0&&n<i.options.minZoom||i.options.maxZoom!==void 0&&n>i.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var t=this._section;this._preventClick=!0,z(t,"click",Y),this.expand();var e=this;setTimeout(function(){R(t,"click",Y),e._preventClick=!1})}}),Kr=function(t,e,i){return new Un(t,e,i)},$i=ct.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(t){var e="leaflet-control-zoom",i=Z("div",e+" leaflet-bar"),n=this.options;return this._zoomInButton=this._createButton(n.zoomInText,n.zoomInTitle,e+"-in",i,this._zoomIn),this._zoomOutButton=this._createButton(n.zoomOutText,n.zoomOutTitle,e+"-out",i,this._zoomOut),this._updateDisabled(),t.on("zoomend zoomlevelschange",this._updateDisabled,this),i},onRemove:function(t){t.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(t){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(t.shiftKey?3:1))},_zoomOut:function(t){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(t.shiftKey?3:1))},_createButton:function(t,e,i,n,o){var a=Z("a",i,n);return a.innerHTML=t,a.href="#",a.title=e,a.setAttribute("role","button"),a.setAttribute("aria-label",e),ae(a),z(a,"click",At),z(a,"click",o,this),z(a,"click",this._refocusOnMap,this),a},_updateDisabled:function(){var t=this._map,e="leaflet-disabled";W(this._zoomInButton,e),W(this._zoomOutButton,e),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||t._zoom===t.getMinZoom())&&($(this._zoomOutButton,e),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||t._zoom===t.getMaxZoom())&&($(this._zoomInButton,e),this._zoomInButton.setAttribute("aria-disabled","true"))}});I.mergeOptions({zoomControl:!0}),I.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new $i,this.addControl(this.zoomControl))});var Yr=function(t){return new $i(t)},Vn=ct.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(t){var e="leaflet-control-scale",i=Z("div",e),n=this.options;return this._addScales(n,e+"-line",i),t.on(n.updateWhenIdle?"moveend":"move",this._update,this),t.whenReady(this._update,this),i},onRemove:function(t){t.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(t,e,i){t.metric&&(this._mScale=Z("div",e,i)),t.imperial&&(this._iScale=Z("div",e,i))},_update:function(){var t=this._map,e=t.getSize().y/2,i=t.distance(t.containerPointToLatLng([0,e]),t.containerPointToLatLng([this.options.maxWidth,e]));this._updateScales(i)},_updateScales:function(t){this.options.metric&&t&&this._updateMetric(t),this.options.imperial&&t&&this._updateImperial(t)},_updateMetric:function(t){var e=this._getRoundNum(t),i=e<1e3?e+" m":e/1e3+" km";this._updateScale(this._mScale,i,e/t)},_updateImperial:function(t){var e=t*3.2808399,i,n,o;e>5280?(i=e/5280,n=this._getRoundNum(i),this._updateScale(this._iScale,n+" mi",n/i)):(o=this._getRoundNum(e),this._updateScale(this._iScale,o+" ft",o/e))},_updateScale:function(t,e,i){t.style.width=Math.round(this.options.maxWidth*i)+"px",t.innerHTML=e},_getRoundNum:function(t){var e=Math.pow(10,(Math.floor(t)+"").length-1),i=t/e;return i=i>=10?10:i>=5?5:i>=3?3:i>=2?2:1,e*i}}),Xr=function(t){return new Vn(t)},Jr='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',Ei=ct.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(w.inlineSvg?Jr+" ":"")+"Leaflet</a>"},initialize:function(t){C(this,t),this._attributions={}},onAdd:function(t){t.attributionControl=this,this._container=Z("div","leaflet-control-attribution"),ae(this._container);for(var e in t._layers)t._layers[e].getAttribution&&this.addAttribution(t._layers[e].getAttribution());return this._update(),t.on("layeradd",this._addAttribution,this),this._container},onRemove:function(t){t.off("layeradd",this._addAttribution,this)},_addAttribution:function(t){t.layer.getAttribution&&(this.addAttribution(t.layer.getAttribution()),t.layer.once("remove",function(){this.removeAttribution(t.layer.getAttribution())},this))},setPrefix:function(t){return this.options.prefix=t,this._update(),this},addAttribution:function(t){return t?(this._attributions[t]||(this._attributions[t]=0),this._attributions[t]++,this._update(),this):this},removeAttribution:function(t){return t?(this._attributions[t]&&(this._attributions[t]--,this._update()),this):this},_update:function(){if(this._map){var t=[];for(var e in this._attributions)this._attributions[e]&&t.push(e);var i=[];this.options.prefix&&i.push(this.options.prefix),t.length&&i.push(t.join(", ")),this._container.innerHTML=i.join(' <span aria-hidden="true">|</span> ')}}});I.mergeOptions({attributionControl:!0}),I.addInitHook(function(){this.options.attributionControl&&new Ei().addTo(this)});var Qr=function(t){return new Ei(t)};ct.Layers=Un,ct.Zoom=$i,ct.Scale=Vn,ct.Attribution=Ei,le.layers=Kr,le.zoom=Yr,le.scale=Xr,le.attribution=Qr;var _t=vt.extend({initialize:function(t){this._map=t},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});_t.addTo=function(t,e){return t.addHandler(e,this),this};var ts={Events:ot},qn=w.touch?"touchstart mousedown":"mousedown",St=Qt.extend({options:{clickTolerance:3},initialize:function(t,e,i,n){C(this,n),this._element=t,this._dragStartTarget=e||t,this._preventOutline=i},enable:function(){this._enabled||(z(this._dragStartTarget,qn,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(St._dragging===this&&this.finishDrag(!0),R(this._dragStartTarget,qn,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(t){if(this._enabled&&(this._moved=!1,!gi(this._element,"leaflet-zoom-anim"))){if(t.touches&&t.touches.length!==1){St._dragging===this&&this.finishDrag();return}if(!(St._dragging||t.shiftKey||t.which!==1&&t.button!==1&&!t.touches)&&(St._dragging=this,this._preventOutline&&Pi(this._element),xi(),oe(),!this._moving)){this.fire("down");var e=t.touches?t.touches[0]:t,i=Rn(this._element);this._startPoint=new M(e.clientX,e.clientY),this._startPos=Et(this._element),this._parentScale=Li(i);var n=t.type==="mousedown";z(document,n?"mousemove":"touchmove",this._onMove,this),z(document,n?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(t){if(this._enabled){if(t.touches&&t.touches.length>1){this._moved=!0;return}var e=t.touches&&t.touches.length===1?t.touches[0]:t,i=new M(e.clientX,e.clientY)._subtract(this._startPoint);!i.x&&!i.y||Math.abs(i.x)+Math.abs(i.y)<this.options.clickTolerance||(i.x/=this._parentScale.x,i.y/=this._parentScale.y,Y(t),this._moved||(this.fire("dragstart"),this._moved=!0,$(document.body,"leaflet-dragging"),this._lastTarget=t.target||t.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),$(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(i),this._moving=!0,this._lastEvent=t,this._updatePosition())}},_updatePosition:function(){var t={originalEvent:this._lastEvent};this.fire("predrag",t),V(this._element,this._newPos),this.fire("drag",t)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(t){W(document.body,"leaflet-dragging"),this._lastTarget&&(W(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),R(document,"mousemove touchmove",this._onMove,this),R(document,"mouseup touchend touchcancel",this._onUp,this),bi(),re();var e=this._moved&&this._moving;this._moving=!1,St._dragging=!1,e&&this.fire("dragend",{noInertia:t,distance:this._newPos.distanceTo(this._startPos)})}});function jn(t,e,i){var n,o=[1,4,2,8],a,c,f,m,_,x,T,A;for(a=0,x=t.length;a<x;a++)t[a]._code=Ot(t[a],e);for(f=0;f<4;f++){for(T=o[f],n=[],a=0,x=t.length,c=x-1;a<x;c=a++)m=t[a],_=t[c],m._code&T?_._code&T||(A=Oe(_,m,T,e,i),A._code=Ot(A,e),n.push(A)):(_._code&T&&(A=Oe(_,m,T,e,i),A._code=Ot(A,e),n.push(A)),n.push(m));t=n}return t}function Gn(t,e){var i,n,o,a,c,f,m,_,x;if(!t||t.length===0)throw new Error("latlngs not passed");at(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var T=O([0,0]),A=U(t),X=A.getNorthWest().distanceTo(A.getSouthWest())*A.getNorthEast().distanceTo(A.getNorthWest());X<1700&&(T=Ci(t));var G=t.length,lt=[];for(i=0;i<G;i++){var it=O(t[i]);lt.push(e.project(O([it.lat-T.lat,it.lng-T.lng])))}for(f=m=_=0,i=0,n=G-1;i<G;n=i++)o=lt[i],a=lt[n],c=o.y*a.x-a.y*o.x,m+=(o.x+a.x)*c,_+=(o.y+a.y)*c,f+=c*3;f===0?x=lt[0]:x=[m/f,_/f];var Kt=e.unproject(S(x));return O([Kt.lat+T.lat,Kt.lng+T.lng])}function Ci(t){for(var e=0,i=0,n=0,o=0;o<t.length;o++){var a=O(t[o]);e+=a.lat,i+=a.lng,n++}return O([e/n,i/n])}var es={__proto__:null,clipPolygon:jn,polygonCenter:Gn,centroid:Ci};function Kn(t,e){if(!e||!t.length)return t.slice();var i=e*e;return t=os(t,i),t=ns(t,i),t}function Yn(t,e,i){return Math.sqrt(he(t,e,i,!0))}function is(t,e,i){return he(t,e,i)}function ns(t,e){var i=t.length,n=typeof Uint8Array<"u"?Uint8Array:Array,o=new n(i);o[0]=o[i-1]=1,Ai(t,o,e,0,i-1);var a,c=[];for(a=0;a<i;a++)o[a]&&c.push(t[a]);return c}function Ai(t,e,i,n,o){var a=0,c,f,m;for(f=n+1;f<=o-1;f++)m=he(t[f],t[n],t[o],!0),m>a&&(c=f,a=m);a>i&&(e[c]=1,Ai(t,e,i,n,c),Ai(t,e,i,c,o))}function os(t,e){for(var i=[t[0]],n=1,o=0,a=t.length;n<a;n++)rs(t[n],t[o])>e&&(i.push(t[n]),o=n);return o<a-1&&i.push(t[a-1]),i}var Xn;function Jn(t,e,i,n,o){var a=n?Xn:Ot(t,i),c=Ot(e,i),f,m,_;for(Xn=c;;){if(!(a|c))return[t,e];if(a&c)return!1;f=a||c,m=Oe(t,e,f,i,o),_=Ot(m,i),f===a?(t=m,a=_):(e=m,c=_)}}function Oe(t,e,i,n,o){var a=e.x-t.x,c=e.y-t.y,f=n.min,m=n.max,_,x;return i&8?(_=t.x+a*(m.y-t.y)/c,x=m.y):i&4?(_=t.x+a*(f.y-t.y)/c,x=f.y):i&2?(_=m.x,x=t.y+c*(m.x-t.x)/a):i&1&&(_=f.x,x=t.y+c*(f.x-t.x)/a),new M(_,x,o)}function Ot(t,e){var i=0;return t.x<e.min.x?i|=1:t.x>e.max.x&&(i|=2),t.y<e.min.y?i|=4:t.y>e.max.y&&(i|=8),i}function rs(t,e){var i=e.x-t.x,n=e.y-t.y;return i*i+n*n}function he(t,e,i,n){var o=e.x,a=e.y,c=i.x-o,f=i.y-a,m=c*c+f*f,_;return m>0&&(_=((t.x-o)*c+(t.y-a)*f)/m,_>1?(o=i.x,a=i.y):_>0&&(o+=c*_,a+=f*_)),c=t.x-o,f=t.y-a,n?c*c+f*f:new M(o,a)}function at(t){return!ut(t[0])||typeof t[0][0]!="object"&&typeof t[0][0]<"u"}function Qn(t){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),at(t)}function to(t,e){var i,n,o,a,c,f,m,_;if(!t||t.length===0)throw new Error("latlngs not passed");at(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var x=O([0,0]),T=U(t),A=T.getNorthWest().distanceTo(T.getSouthWest())*T.getNorthEast().distanceTo(T.getNorthWest());A<1700&&(x=Ci(t));var X=t.length,G=[];for(i=0;i<X;i++){var lt=O(t[i]);G.push(e.project(O([lt.lat-x.lat,lt.lng-x.lng])))}for(i=0,n=0;i<X-1;i++)n+=G[i].distanceTo(G[i+1])/2;if(n===0)_=G[0];else for(i=0,a=0;i<X-1;i++)if(c=G[i],f=G[i+1],o=c.distanceTo(f),a+=o,a>n){m=(a-n)/o,_=[f.x-m*(f.x-c.x),f.y-m*(f.y-c.y)];break}var it=e.unproject(S(_));return O([it.lat+x.lat,it.lng+x.lng])}var ss={__proto__:null,simplify:Kn,pointToSegmentDistance:Yn,closestPointOnSegment:is,clipSegment:Jn,_getEdgeIntersection:Oe,_getBitCode:Ot,_sqClosestPointOnSegment:he,isFlat:at,_flat:Qn,polylineCenter:to},Oi={project:function(t){return new M(t.lng,t.lat)},unproject:function(t){return new B(t.y,t.x)},bounds:new H([-180,-90],[180,90])},Ii={R:6378137,R_MINOR:6356752314245179e-9,bounds:new H([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(t){var e=Math.PI/180,i=this.R,n=t.lat*e,o=this.R_MINOR/i,a=Math.sqrt(1-o*o),c=a*Math.sin(n),f=Math.tan(Math.PI/4-n/2)/Math.pow((1-c)/(1+c),a/2);return n=-i*Math.log(Math.max(f,1e-10)),new M(t.lng*e*i,n)},unproject:function(t){for(var e=180/Math.PI,i=this.R,n=this.R_MINOR/i,o=Math.sqrt(1-n*n),a=Math.exp(-t.y/i),c=Math.PI/2-2*Math.atan(a),f=0,m=.1,_;f<15&&Math.abs(m)>1e-7;f++)_=o*Math.sin(c),_=Math.pow((1-_)/(1+_),o/2),m=Math.PI/2-2*Math.atan(a*_)-c,c+=m;return new B(c*e,t.x*e/i)}},as={__proto__:null,LonLat:Oi,Mercator:Ii,SphericalMercator:ai},ls=r({},Tt,{code:"EPSG:3395",projection:Ii,transformation:(function(){var t=.5/(Math.PI*Ii.R);return te(t,.5,-t,.5)})()}),eo=r({},Tt,{code:"EPSG:4326",projection:Oi,transformation:te(1/180,1,-1/180,.5)}),hs=r({},yt,{projection:Oi,transformation:te(1,0,-1,0),scale:function(t){return Math.pow(2,t)},zoom:function(t){return Math.log(t)/Math.LN2},distance:function(t,e){var i=e.lng-t.lng,n=e.lat-t.lat;return Math.sqrt(i*i+n*n)},infinite:!0});yt.Earth=Tt,yt.EPSG3395=ls,yt.EPSG3857=hi,yt.EPSG900913=mr,yt.EPSG4326=eo,yt.Simple=hs;var dt=Qt.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(t){return t.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(t){return t&&t.removeLayer(this),this},getPane:function(t){return this._map.getPane(t?this.options[t]||t:this.options.pane)},addInteractiveTarget:function(t){return this._map._targets[d(t)]=this,this},removeInteractiveTarget:function(t){return delete this._map._targets[d(t)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(t){var e=t.target;if(e.hasLayer(this)){if(this._map=e,this._zoomAnimated=e._zoomAnimated,this.getEvents){var i=this.getEvents();e.on(i,this),this.once("remove",function(){e.off(i,this)},this)}this.onAdd(e),this.fire("add"),e.fire("layeradd",{layer:this})}}});I.include({addLayer:function(t){if(!t._layerAdd)throw new Error("The provided object is not a Layer.");var e=d(t);return this._layers[e]?this:(this._layers[e]=t,t._mapToAdd=this,t.beforeAdd&&t.beforeAdd(this),this.whenReady(t._layerAdd,t),this)},removeLayer:function(t){var e=d(t);return this._layers[e]?(this._loaded&&t.onRemove(this),delete this._layers[e],this._loaded&&(this.fire("layerremove",{layer:t}),t.fire("remove")),t._map=t._mapToAdd=null,this):this},hasLayer:function(t){return d(t)in this._layers},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},_addLayers:function(t){t=t?ut(t)?t:[t]:[];for(var e=0,i=t.length;e<i;e++)this.addLayer(t[e])},_addZoomLimit:function(t){(!isNaN(t.options.maxZoom)||!isNaN(t.options.minZoom))&&(this._zoomBoundLayers[d(t)]=t,this._updateZoomLevels())},_removeZoomLimit:function(t){var e=d(t);this._zoomBoundLayers[e]&&(delete this._zoomBoundLayers[e],this._updateZoomLevels())},_updateZoomLevels:function(){var t=1/0,e=-1/0,i=this._getZoomSpan();for(var n in this._zoomBoundLayers){var o=this._zoomBoundLayers[n].options;t=o.minZoom===void 0?t:Math.min(t,o.minZoom),e=o.maxZoom===void 0?e:Math.max(e,o.maxZoom)}this._layersMaxZoom=e===-1/0?void 0:e,this._layersMinZoom=t===1/0?void 0:t,i!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var Ut=dt.extend({initialize:function(t,e){C(this,e),this._layers={};var i,n;if(t)for(i=0,n=t.length;i<n;i++)this.addLayer(t[i])},addLayer:function(t){var e=this.getLayerId(t);return this._layers[e]=t,this._map&&this._map.addLayer(t),this},removeLayer:function(t){var e=t in this._layers?t:this.getLayerId(t);return this._map&&this._layers[e]&&this._map.removeLayer(this._layers[e]),delete this._layers[e],this},hasLayer:function(t){var e=typeof t=="number"?t:this.getLayerId(t);return e in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(t){var e=Array.prototype.slice.call(arguments,1),i,n;for(i in this._layers)n=this._layers[i],n[t]&&n[t].apply(n,e);return this},onAdd:function(t){this.eachLayer(t.addLayer,t)},onRemove:function(t){this.eachLayer(t.removeLayer,t)},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},getLayer:function(t){return this._layers[t]},getLayers:function(){var t=[];return this.eachLayer(t.push,t),t},setZIndex:function(t){return this.invoke("setZIndex",t)},getLayerId:function(t){return d(t)}}),us=function(t,e){return new Ut(t,e)},xt=Ut.extend({addLayer:function(t){return this.hasLayer(t)?this:(t.addEventParent(this),Ut.prototype.addLayer.call(this,t),this.fire("layeradd",{layer:t}))},removeLayer:function(t){return this.hasLayer(t)?(t in this._layers&&(t=this._layers[t]),t.removeEventParent(this),Ut.prototype.removeLayer.call(this,t),this.fire("layerremove",{layer:t})):this},setStyle:function(t){return this.invoke("setStyle",t)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var t=new et;for(var e in this._layers){var i=this._layers[e];t.extend(i.getBounds?i.getBounds():i.getLatLng())}return t}}),cs=function(t,e){return new xt(t,e)},Vt=vt.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(t){C(this,t)},createIcon:function(t){return this._createIcon("icon",t)},createShadow:function(t){return this._createIcon("shadow",t)},_createIcon:function(t,e){var i=this._getIconUrl(t);if(!i){if(t==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var n=this._createImg(i,e&&e.tagName==="IMG"?e:null);return this._setIconStyles(n,t),(this.options.crossOrigin||this.options.crossOrigin==="")&&(n.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),n},_setIconStyles:function(t,e){var i=this.options,n=i[e+"Size"];typeof n=="number"&&(n=[n,n]);var o=S(n),a=S(e==="shadow"&&i.shadowAnchor||i.iconAnchor||o&&o.divideBy(2,!0));t.className="leaflet-marker-"+e+" "+(i.className||""),a&&(t.style.marginLeft=-a.x+"px",t.style.marginTop=-a.y+"px"),o&&(t.style.width=o.x+"px",t.style.height=o.y+"px")},_createImg:function(t,e){return e=e||document.createElement("img"),e.src=t,e},_getIconUrl:function(t){return w.retina&&this.options[t+"RetinaUrl"]||this.options[t+"Url"]}});function ds(t){return new Vt(t)}var ue=Vt.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(t){return typeof ue.imagePath!="string"&&(ue.imagePath=this._detectIconPath()),(this.options.imagePath||ue.imagePath)+Vt.prototype._getIconUrl.call(this,t)},_stripUrl:function(t){var e=function(i,n,o){var a=n.exec(i);return a&&a[o]};return t=e(t,/^url\((['"])?(.+)\1\)$/,2),t&&e(t,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var t=Z("div","leaflet-default-icon-path",document.body),e=ne(t,"background-image")||ne(t,"backgroundImage");if(document.body.removeChild(t),e=this._stripUrl(e),e)return e;var i=document.querySelector('link[href$="leaflet.css"]');return i?i.href.substring(0,i.href.length-11-1):""}}),io=_t.extend({initialize:function(t){this._marker=t},addHooks:function(){var t=this._marker._icon;this._draggable||(this._draggable=new St(t,t,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),$(t,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&W(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(t){var e=this._marker,i=e._map,n=this._marker.options.autoPanSpeed,o=this._marker.options.autoPanPadding,a=Et(e._icon),c=i.getPixelBounds(),f=i.getPixelOrigin(),m=tt(c.min._subtract(f).add(o),c.max._subtract(f).subtract(o));if(!m.contains(a)){var _=S((Math.max(m.max.x,a.x)-m.max.x)/(c.max.x-m.max.x)-(Math.min(m.min.x,a.x)-m.min.x)/(c.min.x-m.min.x),(Math.max(m.max.y,a.y)-m.max.y)/(c.max.y-m.max.y)-(Math.min(m.min.y,a.y)-m.min.y)/(c.min.y-m.min.y)).multiplyBy(n);i.panBy(_,{animate:!1}),this._draggable._newPos._add(_),this._draggable._startPos._add(_),V(e._icon,this._draggable._newPos),this._onDrag(t),this._panRequest=Q(this._adjustPan.bind(this,t))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(t){this._marker.options.autoPan&&(rt(this._panRequest),this._panRequest=Q(this._adjustPan.bind(this,t)))},_onDrag:function(t){var e=this._marker,i=e._shadow,n=Et(e._icon),o=e._map.layerPointToLatLng(n);i&&V(i,n),e._latlng=o,t.latlng=o,t.oldLatLng=this._oldLatLng,e.fire("move",t).fire("drag",t)},_onDragEnd:function(t){rt(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",t)}}),Ie=dt.extend({options:{icon:new ue,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(t,e){C(this,e),this._latlng=O(t)},onAdd:function(t){this._zoomAnimated=this._zoomAnimated&&t.options.markerZoomAnimation,this._zoomAnimated&&t.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(t){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&t.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(t){var e=this._latlng;return this._latlng=O(t),this.update(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},setZIndexOffset:function(t){return this.options.zIndexOffset=t,this.update()},getIcon:function(){return this.options.icon},setIcon:function(t){return this.options.icon=t,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var t=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(t)}return this},_initIcon:function(){var t=this.options,e="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),i=t.icon.createIcon(this._icon),n=!1;i!==this._icon&&(this._icon&&this._removeIcon(),n=!0,t.title&&(i.title=t.title),i.tagName==="IMG"&&(i.alt=t.alt||"")),$(i,e),t.keyboard&&(i.tabIndex="0",i.setAttribute("role","button")),this._icon=i,t.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&z(i,"focus",this._panOnFocus,this);var o=t.icon.createShadow(this._shadow),a=!1;o!==this._shadow&&(this._removeShadow(),a=!0),o&&($(o,e),o.alt=""),this._shadow=o,t.opacity<1&&this._updateOpacity(),n&&this.getPane().appendChild(this._icon),this._initInteraction(),o&&a&&this.getPane(t.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&R(this._icon,"focus",this._panOnFocus,this),F(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&F(this._shadow),this._shadow=null},_setPos:function(t){this._icon&&V(this._icon,t),this._shadow&&V(this._shadow,t),this._zIndex=t.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(t){this._icon&&(this._icon.style.zIndex=this._zIndex+t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center).round();this._setPos(e)},_initInteraction:function(){if(this.options.interactive&&($(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),io)){var t=this.options.draggable;this.dragging&&(t=this.dragging.enabled(),this.dragging.disable()),this.dragging=new io(this),t&&this.dragging.enable()}},setOpacity:function(t){return this.options.opacity=t,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var t=this.options.opacity;this._icon&&st(this._icon,t),this._shadow&&st(this._shadow,t)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var t=this._map;if(t){var e=this.options.icon.options,i=e.iconSize?S(e.iconSize):S(0,0),n=e.iconAnchor?S(e.iconAnchor):S(0,0);t.panInside(this._latlng,{paddingTopLeft:n,paddingBottomRight:i.subtract(n)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function fs(t,e){return new Ie(t,e)}var kt=dt.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(t){this._renderer=t.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(t){return C(this,t),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&t&&Object.prototype.hasOwnProperty.call(t,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),Ze=kt.extend({options:{fill:!0,radius:10},initialize:function(t,e){C(this,e),this._latlng=O(t),this._radius=this.options.radius},setLatLng:function(t){var e=this._latlng;return this._latlng=O(t),this.redraw(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(t){return this.options.radius=this._radius=t,this.redraw()},getRadius:function(){return this._radius},setStyle:function(t){var e=t&&t.radius||this._radius;return kt.prototype.setStyle.call(this,t),this.setRadius(e),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var t=this._radius,e=this._radiusY||t,i=this._clickTolerance(),n=[t+i,e+i];this._pxBounds=new H(this._point.subtract(n),this._point.add(n))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(t){return t.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function ps(t,e){return new Ze(t,e)}var Zi=Ze.extend({initialize:function(t,e,i){if(typeof e=="number"&&(e=r({},i,{radius:e})),C(this,e),this._latlng=O(t),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(t){return this._mRadius=t,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var t=[this._radius,this._radiusY||this._radius];return new et(this._map.layerPointToLatLng(this._point.subtract(t)),this._map.layerPointToLatLng(this._point.add(t)))},setStyle:kt.prototype.setStyle,_project:function(){var t=this._latlng.lng,e=this._latlng.lat,i=this._map,n=i.options.crs;if(n.distance===Tt.distance){var o=Math.PI/180,a=this._mRadius/Tt.R/o,c=i.project([e+a,t]),f=i.project([e-a,t]),m=c.add(f).divideBy(2),_=i.unproject(m).lat,x=Math.acos((Math.cos(a*o)-Math.sin(e*o)*Math.sin(_*o))/(Math.cos(e*o)*Math.cos(_*o)))/o;(isNaN(x)||x===0)&&(x=a/Math.cos(Math.PI/180*e)),this._point=m.subtract(i.getPixelOrigin()),this._radius=isNaN(x)?0:m.x-i.project([_,t-x]).x,this._radiusY=m.y-c.y}else{var T=n.unproject(n.project(this._latlng).subtract([this._mRadius,0]));this._point=i.latLngToLayerPoint(this._latlng),this._radius=this._point.x-i.latLngToLayerPoint(T).x}this._updateBounds()}});function ms(t,e,i){return new Zi(t,e,i)}var bt=kt.extend({options:{smoothFactor:1,noClip:!1},initialize:function(t,e){C(this,e),this._setLatLngs(t)},getLatLngs:function(){return this._latlngs},setLatLngs:function(t){return this._setLatLngs(t),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(t){for(var e=1/0,i=null,n=he,o,a,c=0,f=this._parts.length;c<f;c++)for(var m=this._parts[c],_=1,x=m.length;_<x;_++){o=m[_-1],a=m[_];var T=n(t,o,a,!0);T<e&&(e=T,i=n(t,o,a))}return i&&(i.distance=Math.sqrt(e)),i},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return to(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(t,e){return e=e||this._defaultShape(),t=O(t),e.push(t),this._bounds.extend(t),this.redraw()},_setLatLngs:function(t){this._bounds=new et,this._latlngs=this._convertLatLngs(t)},_defaultShape:function(){return at(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(t){for(var e=[],i=at(t),n=0,o=t.length;n<o;n++)i?(e[n]=O(t[n]),this._bounds.extend(e[n])):e[n]=this._convertLatLngs(t[n]);return e},_project:function(){var t=new H;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,t),this._bounds.isValid()&&t.isValid()&&(this._rawPxBounds=t,this._updateBounds())},_updateBounds:function(){var t=this._clickTolerance(),e=new M(t,t);this._rawPxBounds&&(this._pxBounds=new H([this._rawPxBounds.min.subtract(e),this._rawPxBounds.max.add(e)]))},_projectLatlngs:function(t,e,i){var n=t[0]instanceof B,o=t.length,a,c;if(n){for(c=[],a=0;a<o;a++)c[a]=this._map.latLngToLayerPoint(t[a]),i.extend(c[a]);e.push(c)}else for(a=0;a<o;a++)this._projectLatlngs(t[a],e,i)},_clipPoints:function(){var t=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}var e=this._parts,i,n,o,a,c,f,m;for(i=0,o=0,a=this._rings.length;i<a;i++)for(m=this._rings[i],n=0,c=m.length;n<c-1;n++)f=Jn(m[n],m[n+1],t,n,!0),f&&(e[o]=e[o]||[],e[o].push(f[0]),(f[1]!==m[n+1]||n===c-2)&&(e[o].push(f[1]),o++))}},_simplifyPoints:function(){for(var t=this._parts,e=this.options.smoothFactor,i=0,n=t.length;i<n;i++)t[i]=Kn(t[i],e)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(t,e){var i,n,o,a,c,f,m=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(i=0,a=this._parts.length;i<a;i++)for(f=this._parts[i],n=0,c=f.length,o=c-1;n<c;o=n++)if(!(!e&&n===0)&&Yn(t,f[o],f[n])<=m)return!0;return!1}});function _s(t,e){return new bt(t,e)}bt._flat=Qn;var qt=bt.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Gn(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(t){var e=bt.prototype._convertLatLngs.call(this,t),i=e.length;return i>=2&&e[0]instanceof B&&e[0].equals(e[i-1])&&e.pop(),e},_setLatLngs:function(t){bt.prototype._setLatLngs.call(this,t),at(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return at(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var t=this._renderer._bounds,e=this.options.weight,i=new M(e,e);if(t=new H(t.min.subtract(i),t.max.add(i)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}for(var n=0,o=this._rings.length,a;n<o;n++)a=jn(this._rings[n],t,!0),a.length&&this._parts.push(a)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(t){var e=!1,i,n,o,a,c,f,m,_;if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(a=0,m=this._parts.length;a<m;a++)for(i=this._parts[a],c=0,_=i.length,f=_-1;c<_;f=c++)n=i[c],o=i[f],n.y>t.y!=o.y>t.y&&t.x<(o.x-n.x)*(t.y-n.y)/(o.y-n.y)+n.x&&(e=!e);return e||bt.prototype._containsPoint.call(this,t,!0)}});function gs(t,e){return new qt(t,e)}var wt=xt.extend({initialize:function(t,e){C(this,e),this._layers={},t&&this.addData(t)},addData:function(t){var e=ut(t)?t:t.features,i,n,o;if(e){for(i=0,n=e.length;i<n;i++)o=e[i],(o.geometries||o.geometry||o.features||o.coordinates)&&this.addData(o);return this}var a=this.options;if(a.filter&&!a.filter(t))return this;var c=Be(t,a);return c?(c.feature=De(t),c.defaultOptions=c.options,this.resetStyle(c),a.onEachFeature&&a.onEachFeature(t,c),this.addLayer(c)):this},resetStyle:function(t){return t===void 0?this.eachLayer(this.resetStyle,this):(t.options=r({},t.defaultOptions),this._setLayerStyle(t,this.options.style),this)},setStyle:function(t){return this.eachLayer(function(e){this._setLayerStyle(e,t)},this)},_setLayerStyle:function(t,e){t.setStyle&&(typeof e=="function"&&(e=e(t.feature)),t.setStyle(e))}});function Be(t,e){var i=t.type==="Feature"?t.geometry:t,n=i?i.coordinates:null,o=[],a=e&&e.pointToLayer,c=e&&e.coordsToLatLng||Bi,f,m,_,x;if(!n&&!i)return null;switch(i.type){case"Point":return f=c(n),no(a,t,f,e);case"MultiPoint":for(_=0,x=n.length;_<x;_++)f=c(n[_]),o.push(no(a,t,f,e));return new xt(o);case"LineString":case"MultiLineString":return m=Re(n,i.type==="LineString"?0:1,c),new bt(m,e);case"Polygon":case"MultiPolygon":return m=Re(n,i.type==="Polygon"?1:2,c),new qt(m,e);case"GeometryCollection":for(_=0,x=i.geometries.length;_<x;_++){var T=Be({geometry:i.geometries[_],type:"Feature",properties:t.properties},e);T&&o.push(T)}return new xt(o);case"FeatureCollection":for(_=0,x=i.features.length;_<x;_++){var A=Be(i.features[_],e);A&&o.push(A)}return new xt(o);default:throw new Error("Invalid GeoJSON object.")}}function no(t,e,i,n){return t?t(e,i):new Ie(i,n&&n.markersInheritOptions&&n)}function Bi(t){return new B(t[1],t[0],t[2])}function Re(t,e,i){for(var n=[],o=0,a=t.length,c;o<a;o++)c=e?Re(t[o],e-1,i):(i||Bi)(t[o]),n.push(c);return n}function Ri(t,e){return t=O(t),t.alt!==void 0?[k(t.lng,e),k(t.lat,e),k(t.alt,e)]:[k(t.lng,e),k(t.lat,e)]}function Ne(t,e,i,n){for(var o=[],a=0,c=t.length;a<c;a++)o.push(e?Ne(t[a],at(t[a])?0:e-1,i,n):Ri(t[a],n));return!e&&i&&o.length>0&&o.push(o[0].slice()),o}function jt(t,e){return t.feature?r({},t.feature,{geometry:e}):De(e)}function De(t){return t.type==="Feature"||t.type==="FeatureCollection"?t:{type:"Feature",properties:{},geometry:t}}var Ni={toGeoJSON:function(t){return jt(this,{type:"Point",coordinates:Ri(this.getLatLng(),t)})}};Ie.include(Ni),Zi.include(Ni),Ze.include(Ni),bt.include({toGeoJSON:function(t){var e=!at(this._latlngs),i=Ne(this._latlngs,e?1:0,!1,t);return jt(this,{type:(e?"Multi":"")+"LineString",coordinates:i})}}),qt.include({toGeoJSON:function(t){var e=!at(this._latlngs),i=e&&!at(this._latlngs[0]),n=Ne(this._latlngs,i?2:e?1:0,!0,t);return e||(n=[n]),jt(this,{type:(i?"Multi":"")+"Polygon",coordinates:n})}}),Ut.include({toMultiPoint:function(t){var e=[];return this.eachLayer(function(i){e.push(i.toGeoJSON(t).geometry.coordinates)}),jt(this,{type:"MultiPoint",coordinates:e})},toGeoJSON:function(t){var e=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(e==="MultiPoint")return this.toMultiPoint(t);var i=e==="GeometryCollection",n=[];return this.eachLayer(function(o){if(o.toGeoJSON){var a=o.toGeoJSON(t);if(i)n.push(a.geometry);else{var c=De(a);c.type==="FeatureCollection"?n.push.apply(n,c.features):n.push(c)}}}),i?jt(this,{geometries:n,type:"GeometryCollection"}):{type:"FeatureCollection",features:n}}});function oo(t,e){return new wt(t,e)}var vs=oo,He=dt.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(t,e,i){this._url=t,this._bounds=U(e),C(this,i)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&($(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){F(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(t){return this.options.opacity=t,this._image&&this._updateOpacity(),this},setStyle:function(t){return t.opacity&&this.setOpacity(t.opacity),this},bringToFront:function(){return this._map&&Ft(this._image),this},bringToBack:function(){return this._map&&Wt(this._image),this},setUrl:function(t){return this._url=t,this._image&&(this._image.src=t),this},setBounds:function(t){return this._bounds=U(t),this._map&&this._reset(),this},getEvents:function(){var t={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var t=this._url.tagName==="IMG",e=this._image=t?this._url:Z("img");if($(e,"leaflet-image-layer"),this._zoomAnimated&&$(e,"leaflet-zoom-animated"),this.options.className&&$(e,this.options.className),e.onselectstart=v,e.onmousemove=v,e.onload=u(this.fire,this,"load"),e.onerror=u(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(e.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),t){this._url=e.src;return}e.src=this._url,e.alt=this.options.alt},_animateZoom:function(t){var e=this._map.getZoomScale(t.zoom),i=this._map._latLngBoundsToNewLayerBounds(this._bounds,t.zoom,t.center).min;$t(this._image,i,e)},_reset:function(){var t=this._image,e=new H(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),i=e.getSize();V(t,e.min),t.style.width=i.x+"px",t.style.height=i.y+"px"},_updateOpacity:function(){st(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var t=this.options.errorOverlayUrl;t&&this._url!==t&&(this._url=t,this._image.src=t)},getCenter:function(){return this._bounds.getCenter()}}),ys=function(t,e,i){return new He(t,e,i)},ro=He.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var t=this._url.tagName==="VIDEO",e=this._image=t?this._url:Z("video");if($(e,"leaflet-image-layer"),this._zoomAnimated&&$(e,"leaflet-zoom-animated"),this.options.className&&$(e,this.options.className),e.onselectstart=v,e.onmousemove=v,e.onloadeddata=u(this.fire,this,"load"),t){for(var i=e.getElementsByTagName("source"),n=[],o=0;o<i.length;o++)n.push(i[o].src);this._url=i.length>0?n:[e.src];return}ut(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(e.style,"objectFit")&&(e.style.objectFit="fill"),e.autoplay=!!this.options.autoplay,e.loop=!!this.options.loop,e.muted=!!this.options.muted,e.playsInline=!!this.options.playsInline;for(var a=0;a<this._url.length;a++){var c=Z("source");c.src=this._url[a],e.appendChild(c)}}});function xs(t,e,i){return new ro(t,e,i)}var so=He.extend({_initImage:function(){var t=this._image=this._url;$(t,"leaflet-image-layer"),this._zoomAnimated&&$(t,"leaflet-zoom-animated"),this.options.className&&$(t,this.options.className),t.onselectstart=v,t.onmousemove=v}});function bs(t,e,i){return new so(t,e,i)}var gt=dt.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(t,e){t&&(t instanceof B||ut(t))?(this._latlng=O(t),C(this,e)):(C(this,t),this._source=e),this.options.content&&(this._content=this.options.content)},openOn:function(t){return t=arguments.length?t:this._source._map,t.hasLayer(this)||t.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(t){return this._map?this.close():(arguments.length?this._source=t:t=this._source,this._prepareOpen(),this.openOn(t._map)),this},onAdd:function(t){this._zoomAnimated=t._zoomAnimated,this._container||this._initLayout(),t._fadeAnimated&&st(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),t._fadeAnimated&&st(this._container,1),this.bringToFront(),this.options.interactive&&($(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(t){t._fadeAnimated?(st(this._container,0),this._removeTimeout=setTimeout(u(F,void 0,this._container),200)):F(this._container),this.options.interactive&&(W(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(t){return this._latlng=O(t),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(t){return this._content=t,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var t={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&Ft(this._container),this},bringToBack:function(){return this._map&&Wt(this._container),this},_prepareOpen:function(t){var e=this._source;if(!e._map)return!1;if(e instanceof xt){e=null;var i=this._source._layers;for(var n in i)if(i[n]._map){e=i[n];break}if(!e)return!1;this._source=e}if(!t)if(e.getCenter)t=e.getCenter();else if(e.getLatLng)t=e.getLatLng();else if(e.getBounds)t=e.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(t),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var t=this._contentNode,e=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof e=="string")t.innerHTML=e;else{for(;t.hasChildNodes();)t.removeChild(t.firstChild);t.appendChild(e)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var t=this._map.latLngToLayerPoint(this._latlng),e=S(this.options.offset),i=this._getAnchor();this._zoomAnimated?V(this._container,t.add(i)):e=e.add(t).add(i);var n=this._containerBottom=-e.y,o=this._containerLeft=-Math.round(this._containerWidth/2)+e.x;this._container.style.bottom=n+"px",this._container.style.left=o+"px"}},_getAnchor:function(){return[0,0]}});I.include({_initOverlay:function(t,e,i,n){var o=e;return o instanceof t||(o=new t(n).setContent(e)),i&&o.setLatLng(i),o}}),dt.include({_initOverlay:function(t,e,i,n){var o=i;return o instanceof t?(C(o,n),o._source=this):(o=e&&!n?e:new t(n,this),o.setContent(i)),o}});var Fe=gt.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(t){return t=arguments.length?t:this._source._map,!t.hasLayer(this)&&t._popup&&t._popup.options.autoClose&&t.removeLayer(t._popup),t._popup=this,gt.prototype.openOn.call(this,t)},onAdd:function(t){gt.prototype.onAdd.call(this,t),t.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof kt||this._source.on("preclick",Ct))},onRemove:function(t){gt.prototype.onRemove.call(this,t),t.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof kt||this._source.off("preclick",Ct))},getEvents:function(){var t=gt.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(t.preclick=this.close),this.options.keepInView&&(t.moveend=this._adjustPan),t},_initLayout:function(){var t="leaflet-popup",e=this._container=Z("div",t+" "+(this.options.className||"")+" leaflet-zoom-animated"),i=this._wrapper=Z("div",t+"-content-wrapper",e);if(this._contentNode=Z("div",t+"-content",i),ae(e),Mi(this._contentNode),z(e,"contextmenu",Ct),this._tipContainer=Z("div",t+"-tip-container",e),this._tip=Z("div",t+"-tip",this._tipContainer),this.options.closeButton){var n=this._closeButton=Z("a",t+"-close-button",e);n.setAttribute("role","button"),n.setAttribute("aria-label","Close popup"),n.href="#close",n.innerHTML='<span aria-hidden="true">&#215;</span>',z(n,"click",function(o){Y(o),this.close()},this)}},_updateLayout:function(){var t=this._contentNode,e=t.style;e.width="",e.whiteSpace="nowrap";var i=t.offsetWidth;i=Math.min(i,this.options.maxWidth),i=Math.max(i,this.options.minWidth),e.width=i+1+"px",e.whiteSpace="",e.height="";var n=t.offsetHeight,o=this.options.maxHeight,a="leaflet-popup-scrolled";o&&n>o?(e.height=o+"px",$(t,a)):W(t,a),this._containerWidth=this._container.offsetWidth},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center),i=this._getAnchor();V(this._container,e.add(i))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var t=this._map,e=parseInt(ne(this._container,"marginBottom"),10)||0,i=this._container.offsetHeight+e,n=this._containerWidth,o=new M(this._containerLeft,-i-this._containerBottom);o._add(Et(this._container));var a=t.layerPointToContainerPoint(o),c=S(this.options.autoPanPadding),f=S(this.options.autoPanPaddingTopLeft||c),m=S(this.options.autoPanPaddingBottomRight||c),_=t.getSize(),x=0,T=0;a.x+n+m.x>_.x&&(x=a.x+n-_.x+m.x),a.x-x-f.x<0&&(x=a.x-f.x),a.y+i+m.y>_.y&&(T=a.y+i-_.y+m.y),a.y-T-f.y<0&&(T=a.y-f.y),(x||T)&&(this.options.keepInView&&(this._autopanning=!0),t.fire("autopanstart").panBy([x,T]))}},_getAnchor:function(){return S(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),ws=function(t,e){return new Fe(t,e)};I.mergeOptions({closePopupOnClick:!0}),I.include({openPopup:function(t,e,i){return this._initOverlay(Fe,t,e,i).openOn(this),this},closePopup:function(t){return t=arguments.length?t:this._popup,t&&t.close(),this}}),dt.include({bindPopup:function(t,e){return this._popup=this._initOverlay(Fe,this._popup,t,e),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(t){return this._popup&&(this instanceof xt||(this._popup._source=this),this._popup._prepareOpen(t||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(t){return this._popup&&this._popup.setContent(t),this},getPopup:function(){return this._popup},_openPopup:function(t){if(!(!this._popup||!this._map)){At(t);var e=t.layer||t.target;if(this._popup._source===e&&!(e instanceof kt)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(t.latlng);return}this._popup._source=e,this.openPopup(t.latlng)}},_movePopup:function(t){this._popup.setLatLng(t.latlng)},_onKeyPress:function(t){t.originalEvent.keyCode===13&&this._openPopup(t)}});var We=gt.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(t){gt.prototype.onAdd.call(this,t),this.setOpacity(this.options.opacity),t.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(t){gt.prototype.onRemove.call(this,t),t.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var t=gt.prototype.getEvents.call(this);return this.options.permanent||(t.preclick=this.close),t},_initLayout:function(){var t="leaflet-tooltip",e=t+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=Z("div",e),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+d(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(t){var e,i,n=this._map,o=this._container,a=n.latLngToContainerPoint(n.getCenter()),c=n.layerPointToContainerPoint(t),f=this.options.direction,m=o.offsetWidth,_=o.offsetHeight,x=S(this.options.offset),T=this._getAnchor();f==="top"?(e=m/2,i=_):f==="bottom"?(e=m/2,i=0):f==="center"?(e=m/2,i=_/2):f==="right"?(e=0,i=_/2):f==="left"?(e=m,i=_/2):c.x<a.x?(f="right",e=0,i=_/2):(f="left",e=m+(x.x+T.x)*2,i=_/2),t=t.subtract(S(e,i,!0)).add(x).add(T),W(o,"leaflet-tooltip-right"),W(o,"leaflet-tooltip-left"),W(o,"leaflet-tooltip-top"),W(o,"leaflet-tooltip-bottom"),$(o,"leaflet-tooltip-"+f),V(o,t)},_updatePosition:function(){var t=this._map.latLngToLayerPoint(this._latlng);this._setPosition(t)},setOpacity:function(t){this.options.opacity=t,this._container&&st(this._container,t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center);this._setPosition(e)},_getAnchor:function(){return S(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),Ps=function(t,e){return new We(t,e)};I.include({openTooltip:function(t,e,i){return this._initOverlay(We,t,e,i).openOn(this),this},closeTooltip:function(t){return t.close(),this}}),dt.include({bindTooltip:function(t,e){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(We,this._tooltip,t,e),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(t){if(!(!t&&this._tooltipHandlersAdded)){var e=t?"off":"on",i={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?i.add=this._openTooltip:(i.mouseover=this._openTooltip,i.mouseout=this.closeTooltip,i.click=this._openTooltip,this._map?this._addFocusListeners():i.add=this._addFocusListeners),this._tooltip.options.sticky&&(i.mousemove=this._moveTooltip),this[e](i),this._tooltipHandlersAdded=!t}},openTooltip:function(t){return this._tooltip&&(this instanceof xt||(this._tooltip._source=this),this._tooltip._prepareOpen(t)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(t){return this._tooltip&&this._tooltip.setContent(t),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&(z(e,"focus",function(){this._tooltip._source=t,this.openTooltip()},this),z(e,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&e.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(t){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var e=this;this._map.once("moveend",function(){e._openOnceFlag=!1,e._openTooltip(t)});return}this._tooltip._source=t.layer||t.target,this.openTooltip(this._tooltip.options.sticky?t.latlng:void 0)}},_moveTooltip:function(t){var e=t.latlng,i,n;this._tooltip.options.sticky&&t.originalEvent&&(i=this._map.mouseEventToContainerPoint(t.originalEvent),n=this._map.containerPointToLayerPoint(i),e=this._map.layerPointToLatLng(n)),this._tooltip.setLatLng(e)}});var ao=Vt.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(t){var e=t&&t.tagName==="DIV"?t:document.createElement("div"),i=this.options;if(i.html instanceof Element?(ze(e),e.appendChild(i.html)):e.innerHTML=i.html!==!1?i.html:"",i.bgPos){var n=S(i.bgPos);e.style.backgroundPosition=-n.x+"px "+-n.y+"px"}return this._setIconStyles(e,"icon"),e},createShadow:function(){return null}});function Ls(t){return new ao(t)}Vt.Default=ue;var ce=dt.extend({options:{tileSize:256,opacity:1,updateWhenIdle:w.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(t){C(this,t)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(t){t._addZoomLimit(this)},onRemove:function(t){this._removeAllTiles(),F(this._container),t._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(Ft(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Wt(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(t){return this.options.opacity=t,this._updateOpacity(),this},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var t=this._clampZoom(this._map.getZoom());t!==this._tileZoom&&(this._tileZoom=t,this._updateLevels()),this._update()}return this},getEvents:function(){var t={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=y(this._onMoveEnd,this.options.updateInterval,this)),t.move=this._onMove),this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},createTile:function(){return document.createElement("div")},getTileSize:function(){var t=this.options.tileSize;return t instanceof M?t:new M(t,t)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(t){for(var e=this.getPane().children,i=-t(-1/0,1/0),n=0,o=e.length,a;n<o;n++)a=e[n].style.zIndex,e[n]!==this._container&&a&&(i=t(i,+a));isFinite(i)&&(this.options.zIndex=i+t(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!w.ielt9){st(this._container,this.options.opacity);var t=+new Date,e=!1,i=!1;for(var n in this._tiles){var o=this._tiles[n];if(!(!o.current||!o.loaded)){var a=Math.min(1,(t-o.loaded)/200);st(o.el,a),a<1?e=!0:(o.active?i=!0:this._onOpaqueTile(o),o.active=!0)}}i&&!this._noPrune&&this._pruneTiles(),e&&(rt(this._fadeFrame),this._fadeFrame=Q(this._updateOpacity,this))}},_onOpaqueTile:v,_initContainer:function(){this._container||(this._container=Z("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var t=this._tileZoom,e=this.options.maxZoom;if(t!==void 0){for(var i in this._levels)i=Number(i),this._levels[i].el.children.length||i===t?(this._levels[i].el.style.zIndex=e-Math.abs(t-i),this._onUpdateLevel(i)):(F(this._levels[i].el),this._removeTilesAtZoom(i),this._onRemoveLevel(i),delete this._levels[i]);var n=this._levels[t],o=this._map;return n||(n=this._levels[t]={},n.el=Z("div","leaflet-tile-container leaflet-zoom-animated",this._container),n.el.style.zIndex=e,n.origin=o.project(o.unproject(o.getPixelOrigin()),t).round(),n.zoom=t,this._setZoomTransform(n,o.getCenter(),o.getZoom()),v(n.el.offsetWidth),this._onCreateLevel(n)),this._level=n,n}},_onUpdateLevel:v,_onRemoveLevel:v,_onCreateLevel:v,_pruneTiles:function(){if(this._map){var t,e,i=this._map.getZoom();if(i>this.options.maxZoom||i<this.options.minZoom){this._removeAllTiles();return}for(t in this._tiles)e=this._tiles[t],e.retain=e.current;for(t in this._tiles)if(e=this._tiles[t],e.current&&!e.active){var n=e.coords;this._retainParent(n.x,n.y,n.z,n.z-5)||this._retainChildren(n.x,n.y,n.z,n.z+2)}for(t in this._tiles)this._tiles[t].retain||this._removeTile(t)}},_removeTilesAtZoom:function(t){for(var e in this._tiles)this._tiles[e].coords.z===t&&this._removeTile(e)},_removeAllTiles:function(){for(var t in this._tiles)this._removeTile(t)},_invalidateAll:function(){for(var t in this._levels)F(this._levels[t].el),this._onRemoveLevel(Number(t)),delete this._levels[t];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(t,e,i,n){var o=Math.floor(t/2),a=Math.floor(e/2),c=i-1,f=new M(+o,+a);f.z=+c;var m=this._tileCoordsToKey(f),_=this._tiles[m];return _&&_.active?(_.retain=!0,!0):(_&&_.loaded&&(_.retain=!0),c>n?this._retainParent(o,a,c,n):!1)},_retainChildren:function(t,e,i,n){for(var o=2*t;o<2*t+2;o++)for(var a=2*e;a<2*e+2;a++){var c=new M(o,a);c.z=i+1;var f=this._tileCoordsToKey(c),m=this._tiles[f];if(m&&m.active){m.retain=!0;continue}else m&&m.loaded&&(m.retain=!0);i+1<n&&this._retainChildren(o,a,i+1,n)}},_resetView:function(t){var e=t&&(t.pinch||t.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),e,e)},_animateZoom:function(t){this._setView(t.center,t.zoom,!0,t.noUpdate)},_clampZoom:function(t){var e=this.options;return e.minNativeZoom!==void 0&&t<e.minNativeZoom?e.minNativeZoom:e.maxNativeZoom!==void 0&&e.maxNativeZoom<t?e.maxNativeZoom:t},_setView:function(t,e,i,n){var o=Math.round(e);this.options.maxZoom!==void 0&&o>this.options.maxZoom||this.options.minZoom!==void 0&&o<this.options.minZoom?o=void 0:o=this._clampZoom(o);var a=this.options.updateWhenZooming&&o!==this._tileZoom;(!n||a)&&(this._tileZoom=o,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),o!==void 0&&this._update(t),i||this._pruneTiles(),this._noPrune=!!i),this._setZoomTransforms(t,e)},_setZoomTransforms:function(t,e){for(var i in this._levels)this._setZoomTransform(this._levels[i],t,e)},_setZoomTransform:function(t,e,i){var n=this._map.getZoomScale(i,t.zoom),o=t.origin.multiplyBy(n).subtract(this._map._getNewPixelOrigin(e,i)).round();w.any3d?$t(t.el,o,n):V(t.el,o)},_resetGrid:function(){var t=this._map,e=t.options.crs,i=this._tileSize=this.getTileSize(),n=this._tileZoom,o=this._map.getPixelWorldBounds(this._tileZoom);o&&(this._globalTileRange=this._pxBoundsToTileRange(o)),this._wrapX=e.wrapLng&&!this.options.noWrap&&[Math.floor(t.project([0,e.wrapLng[0]],n).x/i.x),Math.ceil(t.project([0,e.wrapLng[1]],n).x/i.y)],this._wrapY=e.wrapLat&&!this.options.noWrap&&[Math.floor(t.project([e.wrapLat[0],0],n).y/i.x),Math.ceil(t.project([e.wrapLat[1],0],n).y/i.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(t){var e=this._map,i=e._animatingZoom?Math.max(e._animateToZoom,e.getZoom()):e.getZoom(),n=e.getZoomScale(i,this._tileZoom),o=e.project(t,this._tileZoom).floor(),a=e.getSize().divideBy(n*2);return new H(o.subtract(a),o.add(a))},_update:function(t){var e=this._map;if(e){var i=this._clampZoom(e.getZoom());if(t===void 0&&(t=e.getCenter()),this._tileZoom!==void 0){var n=this._getTiledPixelBounds(t),o=this._pxBoundsToTileRange(n),a=o.getCenter(),c=[],f=this.options.keepBuffer,m=new H(o.getBottomLeft().subtract([f,-f]),o.getTopRight().add([f,-f]));if(!(isFinite(o.min.x)&&isFinite(o.min.y)&&isFinite(o.max.x)&&isFinite(o.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var _ in this._tiles){var x=this._tiles[_].coords;(x.z!==this._tileZoom||!m.contains(new M(x.x,x.y)))&&(this._tiles[_].current=!1)}if(Math.abs(i-this._tileZoom)>1){this._setView(t,i);return}for(var T=o.min.y;T<=o.max.y;T++)for(var A=o.min.x;A<=o.max.x;A++){var X=new M(A,T);if(X.z=this._tileZoom,!!this._isValidTile(X)){var G=this._tiles[this._tileCoordsToKey(X)];G?G.current=!0:c.push(X)}}if(c.sort(function(it,Kt){return it.distanceTo(a)-Kt.distanceTo(a)}),c.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var lt=document.createDocumentFragment();for(A=0;A<c.length;A++)this._addTile(c[A],lt);this._level.el.appendChild(lt)}}}},_isValidTile:function(t){var e=this._map.options.crs;if(!e.infinite){var i=this._globalTileRange;if(!e.wrapLng&&(t.x<i.min.x||t.x>i.max.x)||!e.wrapLat&&(t.y<i.min.y||t.y>i.max.y))return!1}if(!this.options.bounds)return!0;var n=this._tileCoordsToBounds(t);return U(this.options.bounds).overlaps(n)},_keyToBounds:function(t){return this._tileCoordsToBounds(this._keyToTileCoords(t))},_tileCoordsToNwSe:function(t){var e=this._map,i=this.getTileSize(),n=t.scaleBy(i),o=n.add(i),a=e.unproject(n,t.z),c=e.unproject(o,t.z);return[a,c]},_tileCoordsToBounds:function(t){var e=this._tileCoordsToNwSe(t),i=new et(e[0],e[1]);return this.options.noWrap||(i=this._map.wrapLatLngBounds(i)),i},_tileCoordsToKey:function(t){return t.x+":"+t.y+":"+t.z},_keyToTileCoords:function(t){var e=t.split(":"),i=new M(+e[0],+e[1]);return i.z=+e[2],i},_removeTile:function(t){var e=this._tiles[t];e&&(F(e.el),delete this._tiles[t],this.fire("tileunload",{tile:e.el,coords:this._keyToTileCoords(t)}))},_initTile:function(t){$(t,"leaflet-tile");var e=this.getTileSize();t.style.width=e.x+"px",t.style.height=e.y+"px",t.onselectstart=v,t.onmousemove=v,w.ielt9&&this.options.opacity<1&&st(t,this.options.opacity)},_addTile:function(t,e){var i=this._getTilePos(t),n=this._tileCoordsToKey(t),o=this.createTile(this._wrapCoords(t),u(this._tileReady,this,t));this._initTile(o),this.createTile.length<2&&Q(u(this._tileReady,this,t,null,o)),V(o,i),this._tiles[n]={el:o,coords:t,current:!0},e.appendChild(o),this.fire("tileloadstart",{tile:o,coords:t})},_tileReady:function(t,e,i){e&&this.fire("tileerror",{error:e,tile:i,coords:t});var n=this._tileCoordsToKey(t);i=this._tiles[n],i&&(i.loaded=+new Date,this._map._fadeAnimated?(st(i.el,0),rt(this._fadeFrame),this._fadeFrame=Q(this._updateOpacity,this)):(i.active=!0,this._pruneTiles()),e||($(i.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:i.el,coords:t})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),w.ielt9||!this._map._fadeAnimated?Q(this._pruneTiles,this):setTimeout(u(this._pruneTiles,this),250)))},_getTilePos:function(t){return t.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(t){var e=new M(this._wrapX?g(t.x,this._wrapX):t.x,this._wrapY?g(t.y,this._wrapY):t.y);return e.z=t.z,e},_pxBoundsToTileRange:function(t){var e=this.getTileSize();return new H(t.min.unscaleBy(e).floor(),t.max.unscaleBy(e).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var t in this._tiles)if(!this._tiles[t].loaded)return!1;return!0}});function Ts(t){return new ce(t)}var Gt=ce.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(t,e){this._url=t,e=C(this,e),e.detectRetina&&w.retina&&e.maxZoom>0?(e.tileSize=Math.floor(e.tileSize/2),e.zoomReverse?(e.zoomOffset--,e.minZoom=Math.min(e.maxZoom,e.minZoom+1)):(e.zoomOffset++,e.maxZoom=Math.max(e.minZoom,e.maxZoom-1)),e.minZoom=Math.max(0,e.minZoom)):e.zoomReverse?e.minZoom=Math.min(e.maxZoom,e.minZoom):e.maxZoom=Math.max(e.minZoom,e.maxZoom),typeof e.subdomains=="string"&&(e.subdomains=e.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(t,e){return this._url===t&&e===void 0&&(e=!0),this._url=t,e||this.redraw(),this},createTile:function(t,e){var i=document.createElement("img");return z(i,"load",u(this._tileOnLoad,this,e,i)),z(i,"error",u(this._tileOnError,this,e,i)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(i.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(i.referrerPolicy=this.options.referrerPolicy),i.alt="",i.src=this.getTileUrl(t),i},getTileUrl:function(t){var e={r:w.retina?"@2x":"",s:this._getSubdomain(t),x:t.x,y:t.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var i=this._globalTileRange.max.y-t.y;this.options.tms&&(e.y=i),e["-y"]=i}return hn(this._url,r(e,this.options))},_tileOnLoad:function(t,e){w.ielt9?setTimeout(u(t,this,null,e),0):t(null,e)},_tileOnError:function(t,e,i){var n=this.options.errorTileUrl;n&&e.getAttribute("src")!==n&&(e.src=n),t(i,e)},_onTileRemove:function(t){t.tile.onload=null},_getZoomForUrl:function(){var t=this._tileZoom,e=this.options.maxZoom,i=this.options.zoomReverse,n=this.options.zoomOffset;return i&&(t=e-t),t+n},_getSubdomain:function(t){var e=Math.abs(t.x+t.y)%this.options.subdomains.length;return this.options.subdomains[e]},_abortLoading:function(){var t,e;for(t in this._tiles)if(this._tiles[t].coords.z!==this._tileZoom&&(e=this._tiles[t].el,e.onload=v,e.onerror=v,!e.complete)){e.src=Se;var i=this._tiles[t].coords;F(e),delete this._tiles[t],this.fire("tileabort",{tile:e,coords:i})}},_removeTile:function(t){var e=this._tiles[t];if(e)return e.el.setAttribute("src",Se),ce.prototype._removeTile.call(this,t)},_tileReady:function(t,e,i){if(!(!this._map||i&&i.getAttribute("src")===Se))return ce.prototype._tileReady.call(this,t,e,i)}});function lo(t,e){return new Gt(t,e)}var ho=Gt.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(t,e){this._url=t;var i=r({},this.defaultWmsParams);for(var n in e)n in this.options||(i[n]=e[n]);e=C(this,e);var o=e.detectRetina&&w.retina?2:1,a=this.getTileSize();i.width=a.x*o,i.height=a.y*o,this.wmsParams=i},onAdd:function(t){this._crs=this.options.crs||t.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var e=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[e]=this._crs.code,Gt.prototype.onAdd.call(this,t)},getTileUrl:function(t){var e=this._tileCoordsToNwSe(t),i=this._crs,n=tt(i.project(e[0]),i.project(e[1])),o=n.min,a=n.max,c=(this._wmsVersion>=1.3&&this._crs===eo?[o.y,o.x,a.y,a.x]:[o.x,o.y,a.x,a.y]).join(","),f=Gt.prototype.getTileUrl.call(this,t);return f+j(this.wmsParams,f,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+c},setParams:function(t,e){return r(this.wmsParams,t),e||this.redraw(),this}});function Ss(t,e){return new ho(t,e)}Gt.WMS=ho,lo.wms=Ss;var Pt=dt.extend({options:{padding:.1},initialize:function(t){C(this,t),d(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),$(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var t={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(t.zoomanim=this._onAnimZoom),t},_onAnimZoom:function(t){this._updateTransform(t.center,t.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(t,e){var i=this._map.getZoomScale(e,this._zoom),n=this._map.getSize().multiplyBy(.5+this.options.padding),o=this._map.project(this._center,e),a=n.multiplyBy(-i).add(o).subtract(this._map._getNewPixelOrigin(t,e));w.any3d?$t(this._container,a,i):V(this._container,a)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var t in this._layers)this._layers[t]._reset()},_onZoomEnd:function(){for(var t in this._layers)this._layers[t]._project()},_updatePaths:function(){for(var t in this._layers)this._layers[t]._update()},_update:function(){var t=this.options.padding,e=this._map.getSize(),i=this._map.containerPointToLayerPoint(e.multiplyBy(-t)).round();this._bounds=new H(i,i.add(e.multiplyBy(1+t*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),uo=Pt.extend({options:{tolerance:0},getEvents:function(){var t=Pt.prototype.getEvents.call(this);return t.viewprereset=this._onViewPreReset,t},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Pt.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var t=this._container=document.createElement("canvas");z(t,"mousemove",this._onMouseMove,this),z(t,"click dblclick mousedown mouseup contextmenu",this._onClick,this),z(t,"mouseout",this._handleMouseOut,this),t._leaflet_disable_events=!0,this._ctx=t.getContext("2d")},_destroyContainer:function(){rt(this._redrawRequest),delete this._ctx,F(this._container),R(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var t;this._redrawBounds=null;for(var e in this._layers)t=this._layers[e],t._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Pt.prototype._update.call(this);var t=this._bounds,e=this._container,i=t.getSize(),n=w.retina?2:1;V(e,t.min),e.width=n*i.x,e.height=n*i.y,e.style.width=i.x+"px",e.style.height=i.y+"px",w.retina&&this._ctx.scale(2,2),this._ctx.translate(-t.min.x,-t.min.y),this.fire("update")}},_reset:function(){Pt.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(t){this._updateDashArray(t),this._layers[d(t)]=t;var e=t._order={layer:t,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=e),this._drawLast=e,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(t){this._requestRedraw(t)},_removePath:function(t){var e=t._order,i=e.next,n=e.prev;i?i.prev=n:this._drawLast=n,n?n.next=i:this._drawFirst=i,delete t._order,delete this._layers[d(t)],this._requestRedraw(t)},_updatePath:function(t){this._extendRedrawBounds(t),t._project(),t._update(),this._requestRedraw(t)},_updateStyle:function(t){this._updateDashArray(t),this._requestRedraw(t)},_updateDashArray:function(t){if(typeof t.options.dashArray=="string"){var e=t.options.dashArray.split(/[, ]+/),i=[],n,o;for(o=0;o<e.length;o++){if(n=Number(e[o]),isNaN(n))return;i.push(n)}t.options._dashArray=i}else t.options._dashArray=t.options.dashArray},_requestRedraw:function(t){this._map&&(this._extendRedrawBounds(t),this._redrawRequest=this._redrawRequest||Q(this._redraw,this))},_extendRedrawBounds:function(t){if(t._pxBounds){var e=(t.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new H,this._redrawBounds.extend(t._pxBounds.min.subtract([e,e])),this._redrawBounds.extend(t._pxBounds.max.add([e,e]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var t=this._redrawBounds;if(t){var e=t.getSize();this._ctx.clearRect(t.min.x,t.min.y,e.x,e.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var t,e=this._redrawBounds;if(this._ctx.save(),e){var i=e.getSize();this._ctx.beginPath(),this._ctx.rect(e.min.x,e.min.y,i.x,i.y),this._ctx.clip()}this._drawing=!0;for(var n=this._drawFirst;n;n=n.next)t=n.layer,(!e||t._pxBounds&&t._pxBounds.intersects(e))&&t._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(t,e){if(this._drawing){var i,n,o,a,c=t._parts,f=c.length,m=this._ctx;if(f){for(m.beginPath(),i=0;i<f;i++){for(n=0,o=c[i].length;n<o;n++)a=c[i][n],m[n?"lineTo":"moveTo"](a.x,a.y);e&&m.closePath()}this._fillStroke(m,t)}}},_updateCircle:function(t){if(!(!this._drawing||t._empty())){var e=t._point,i=this._ctx,n=Math.max(Math.round(t._radius),1),o=(Math.max(Math.round(t._radiusY),1)||n)/n;o!==1&&(i.save(),i.scale(1,o)),i.beginPath(),i.arc(e.x,e.y/o,n,0,Math.PI*2,!1),o!==1&&i.restore(),this._fillStroke(i,t)}},_fillStroke:function(t,e){var i=e.options;i.fill&&(t.globalAlpha=i.fillOpacity,t.fillStyle=i.fillColor||i.color,t.fill(i.fillRule||"evenodd")),i.stroke&&i.weight!==0&&(t.setLineDash&&t.setLineDash(e.options&&e.options._dashArray||[]),t.globalAlpha=i.opacity,t.lineWidth=i.weight,t.strokeStyle=i.color,t.lineCap=i.lineCap,t.lineJoin=i.lineJoin,t.stroke())},_onClick:function(t){for(var e=this._map.mouseEventToLayerPoint(t),i,n,o=this._drawFirst;o;o=o.next)i=o.layer,i.options.interactive&&i._containsPoint(e)&&(!(t.type==="click"||t.type==="preclick")||!this._map._draggableMoved(i))&&(n=i);this._fireEvent(n?[n]:!1,t)},_onMouseMove:function(t){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var e=this._map.mouseEventToLayerPoint(t);this._handleMouseHover(t,e)}},_handleMouseOut:function(t){var e=this._hoveredLayer;e&&(W(this._container,"leaflet-interactive"),this._fireEvent([e],t,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(t,e){if(!this._mouseHoverThrottled){for(var i,n,o=this._drawFirst;o;o=o.next)i=o.layer,i.options.interactive&&i._containsPoint(e)&&(n=i);n!==this._hoveredLayer&&(this._handleMouseOut(t),n&&($(this._container,"leaflet-interactive"),this._fireEvent([n],t,"mouseover"),this._hoveredLayer=n)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,t),this._mouseHoverThrottled=!0,setTimeout(u(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(t,e,i){this._map._fireDOMEvent(e,i||e.type,t)},_bringToFront:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(i)i.prev=n;else return;n?n.next=i:i&&(this._drawFirst=i),e.prev=this._drawLast,this._drawLast.next=e,e.next=null,this._drawLast=e,this._requestRedraw(t)}},_bringToBack:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(n)n.next=i;else return;i?i.prev=n:n&&(this._drawLast=n),e.prev=null,e.next=this._drawFirst,this._drawFirst.prev=e,this._drawFirst=e,this._requestRedraw(t)}}});function co(t){return w.canvas?new uo(t):null}var de=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(t){return document.createElement("<lvml:"+t+' class="lvml">')}}catch{}return function(t){return document.createElement("<"+t+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),ks={_initContainer:function(){this._container=Z("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Pt.prototype._update.call(this),this.fire("update"))},_initPath:function(t){var e=t._container=de("shape");$(e,"leaflet-vml-shape "+(this.options.className||"")),e.coordsize="1 1",t._path=de("path"),e.appendChild(t._path),this._updateStyle(t),this._layers[d(t)]=t},_addPath:function(t){var e=t._container;this._container.appendChild(e),t.options.interactive&&t.addInteractiveTarget(e)},_removePath:function(t){var e=t._container;F(e),t.removeInteractiveTarget(e),delete this._layers[d(t)]},_updateStyle:function(t){var e=t._stroke,i=t._fill,n=t.options,o=t._container;o.stroked=!!n.stroke,o.filled=!!n.fill,n.stroke?(e||(e=t._stroke=de("stroke")),o.appendChild(e),e.weight=n.weight+"px",e.color=n.color,e.opacity=n.opacity,n.dashArray?e.dashStyle=ut(n.dashArray)?n.dashArray.join(" "):n.dashArray.replace(/( *, *)/g," "):e.dashStyle="",e.endcap=n.lineCap.replace("butt","flat"),e.joinstyle=n.lineJoin):e&&(o.removeChild(e),t._stroke=null),n.fill?(i||(i=t._fill=de("fill")),o.appendChild(i),i.color=n.fillColor||n.color,i.opacity=n.fillOpacity):i&&(o.removeChild(i),t._fill=null)},_updateCircle:function(t){var e=t._point.round(),i=Math.round(t._radius),n=Math.round(t._radiusY||i);this._setPath(t,t._empty()?"M0 0":"AL "+e.x+","+e.y+" "+i+","+n+" 0,"+65535*360)},_setPath:function(t,e){t._path.v=e},_bringToFront:function(t){Ft(t._container)},_bringToBack:function(t){Wt(t._container)}},Ue=w.vml?de:mn,fe=Pt.extend({_initContainer:function(){this._container=Ue("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=Ue("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){F(this._container),R(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Pt.prototype._update.call(this);var t=this._bounds,e=t.getSize(),i=this._container;(!this._svgSize||!this._svgSize.equals(e))&&(this._svgSize=e,i.setAttribute("width",e.x),i.setAttribute("height",e.y)),V(i,t.min),i.setAttribute("viewBox",[t.min.x,t.min.y,e.x,e.y].join(" ")),this.fire("update")}},_initPath:function(t){var e=t._path=Ue("path");t.options.className&&$(e,t.options.className),t.options.interactive&&$(e,"leaflet-interactive"),this._updateStyle(t),this._layers[d(t)]=t},_addPath:function(t){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(t._path),t.addInteractiveTarget(t._path)},_removePath:function(t){F(t._path),t.removeInteractiveTarget(t._path),delete this._layers[d(t)]},_updatePath:function(t){t._project(),t._update()},_updateStyle:function(t){var e=t._path,i=t.options;e&&(i.stroke?(e.setAttribute("stroke",i.color),e.setAttribute("stroke-opacity",i.opacity),e.setAttribute("stroke-width",i.weight),e.setAttribute("stroke-linecap",i.lineCap),e.setAttribute("stroke-linejoin",i.lineJoin),i.dashArray?e.setAttribute("stroke-dasharray",i.dashArray):e.removeAttribute("stroke-dasharray"),i.dashOffset?e.setAttribute("stroke-dashoffset",i.dashOffset):e.removeAttribute("stroke-dashoffset")):e.setAttribute("stroke","none"),i.fill?(e.setAttribute("fill",i.fillColor||i.color),e.setAttribute("fill-opacity",i.fillOpacity),e.setAttribute("fill-rule",i.fillRule||"evenodd")):e.setAttribute("fill","none"))},_updatePoly:function(t,e){this._setPath(t,_n(t._parts,e))},_updateCircle:function(t){var e=t._point,i=Math.max(Math.round(t._radius),1),n=Math.max(Math.round(t._radiusY),1)||i,o="a"+i+","+n+" 0 1,0 ",a=t._empty()?"M0 0":"M"+(e.x-i)+","+e.y+o+i*2+",0 "+o+-i*2+",0 ";this._setPath(t,a)},_setPath:function(t,e){t._path.setAttribute("d",e)},_bringToFront:function(t){Ft(t._path)},_bringToBack:function(t){Wt(t._path)}});w.vml&&fe.include(ks);function fo(t){return w.svg||w.vml?new fe(t):null}I.include({getRenderer:function(t){var e=t.options.renderer||this._getPaneRenderer(t.options.pane)||this.options.renderer||this._renderer;return e||(e=this._renderer=this._createRenderer()),this.hasLayer(e)||this.addLayer(e),e},_getPaneRenderer:function(t){if(t==="overlayPane"||t===void 0)return!1;var e=this._paneRenderers[t];return e===void 0&&(e=this._createRenderer({pane:t}),this._paneRenderers[t]=e),e},_createRenderer:function(t){return this.options.preferCanvas&&co(t)||fo(t)}});var po=qt.extend({initialize:function(t,e){qt.prototype.initialize.call(this,this._boundsToLatLngs(t),e)},setBounds:function(t){return this.setLatLngs(this._boundsToLatLngs(t))},_boundsToLatLngs:function(t){return t=U(t),[t.getSouthWest(),t.getNorthWest(),t.getNorthEast(),t.getSouthEast()]}});function Ms(t,e){return new po(t,e)}fe.create=Ue,fe.pointsToPath=_n,wt.geometryToLayer=Be,wt.coordsToLatLng=Bi,wt.coordsToLatLngs=Re,wt.latLngToCoords=Ri,wt.latLngsToCoords=Ne,wt.getFeature=jt,wt.asFeature=De,I.mergeOptions({boxZoom:!0});var mo=_t.extend({initialize:function(t){this._map=t,this._container=t._container,this._pane=t._panes.overlayPane,this._resetStateTimeout=0,t.on("unload",this._destroy,this)},addHooks:function(){z(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){R(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){F(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(t){if(!t.shiftKey||t.which!==1&&t.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),oe(),xi(),this._startPoint=this._map.mouseEventToContainerPoint(t),z(document,{contextmenu:At,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(t){this._moved||(this._moved=!0,this._box=Z("div","leaflet-zoom-box",this._container),$(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(t);var e=new H(this._point,this._startPoint),i=e.getSize();V(this._box,e.min),this._box.style.width=i.x+"px",this._box.style.height=i.y+"px"},_finish:function(){this._moved&&(F(this._box),W(this._container,"leaflet-crosshair")),re(),bi(),R(document,{contextmenu:At,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(t){if(!(t.which!==1&&t.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(u(this._resetState,this),0);var e=new et(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(e).fire("boxzoomend",{boxZoomBounds:e})}},_onKeyDown:function(t){t.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});I.addInitHook("addHandler","boxZoom",mo),I.mergeOptions({doubleClickZoom:!0});var _o=_t.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(t){var e=this._map,i=e.getZoom(),n=e.options.zoomDelta,o=t.originalEvent.shiftKey?i-n:i+n;e.options.doubleClickZoom==="center"?e.setZoom(o):e.setZoomAround(t.containerPoint,o)}});I.addInitHook("addHandler","doubleClickZoom",_o),I.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var go=_t.extend({addHooks:function(){if(!this._draggable){var t=this._map;this._draggable=new St(t._mapPane,t._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),t.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),t.on("zoomend",this._onZoomEnd,this),t.whenReady(this._onZoomEnd,this))}$(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){W(this._map._container,"leaflet-grab"),W(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var t=this._map;if(t._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var e=U(this._map.options.maxBounds);this._offsetLimit=tt(this._map.latLngToContainerPoint(e.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(e.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;t.fire("movestart").fire("dragstart"),t.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(t){if(this._map.options.inertia){var e=this._lastTime=+new Date,i=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(i),this._times.push(e),this._prunePositions(e)}this._map.fire("move",t).fire("drag",t)},_prunePositions:function(t){for(;this._positions.length>1&&t-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var t=this._map.getSize().divideBy(2),e=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=e.subtract(t).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(t,e){return t-(t-e)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var t=this._draggable._newPos.subtract(this._draggable._startPos),e=this._offsetLimit;t.x<e.min.x&&(t.x=this._viscousLimit(t.x,e.min.x)),t.y<e.min.y&&(t.y=this._viscousLimit(t.y,e.min.y)),t.x>e.max.x&&(t.x=this._viscousLimit(t.x,e.max.x)),t.y>e.max.y&&(t.y=this._viscousLimit(t.y,e.max.y)),this._draggable._newPos=this._draggable._startPos.add(t)}},_onPreDragWrap:function(){var t=this._worldWidth,e=Math.round(t/2),i=this._initialWorldOffset,n=this._draggable._newPos.x,o=(n-e+i)%t+e-i,a=(n+e+i)%t-e-i,c=Math.abs(o+i)<Math.abs(a+i)?o:a;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=c},_onDragEnd:function(t){var e=this._map,i=e.options,n=!i.inertia||t.noInertia||this._times.length<2;if(e.fire("dragend",t),n)e.fire("moveend");else{this._prunePositions(+new Date);var o=this._lastPos.subtract(this._positions[0]),a=(this._lastTime-this._times[0])/1e3,c=i.easeLinearity,f=o.multiplyBy(c/a),m=f.distanceTo([0,0]),_=Math.min(i.inertiaMaxSpeed,m),x=f.multiplyBy(_/m),T=_/(i.inertiaDeceleration*c),A=x.multiplyBy(-T/2).round();!A.x&&!A.y?e.fire("moveend"):(A=e._limitOffset(A,e.options.maxBounds),Q(function(){e.panBy(A,{duration:T,easeLinearity:c,noMoveStart:!0,animate:!0})}))}}});I.addInitHook("addHandler","dragging",go),I.mergeOptions({keyboard:!0,keyboardPanDelta:80});var vo=_t.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(t){this._map=t,this._setPanDelta(t.options.keyboardPanDelta),this._setZoomDelta(t.options.zoomDelta)},addHooks:function(){var t=this._map._container;t.tabIndex<=0&&(t.tabIndex="0"),z(t,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),R(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var t=document.body,e=document.documentElement,i=t.scrollTop||e.scrollTop,n=t.scrollLeft||e.scrollLeft;this._map._container.focus(),window.scrollTo(n,i)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(t){var e=this._panKeys={},i=this.keyCodes,n,o;for(n=0,o=i.left.length;n<o;n++)e[i.left[n]]=[-1*t,0];for(n=0,o=i.right.length;n<o;n++)e[i.right[n]]=[t,0];for(n=0,o=i.down.length;n<o;n++)e[i.down[n]]=[0,t];for(n=0,o=i.up.length;n<o;n++)e[i.up[n]]=[0,-1*t]},_setZoomDelta:function(t){var e=this._zoomKeys={},i=this.keyCodes,n,o;for(n=0,o=i.zoomIn.length;n<o;n++)e[i.zoomIn[n]]=t;for(n=0,o=i.zoomOut.length;n<o;n++)e[i.zoomOut[n]]=-t},_addHooks:function(){z(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){R(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(t){if(!(t.altKey||t.ctrlKey||t.metaKey)){var e=t.keyCode,i=this._map,n;if(e in this._panKeys){if(!i._panAnim||!i._panAnim._inProgress)if(n=this._panKeys[e],t.shiftKey&&(n=S(n).multiplyBy(3)),i.options.maxBounds&&(n=i._limitOffset(S(n),i.options.maxBounds)),i.options.worldCopyJump){var o=i.wrapLatLng(i.unproject(i.project(i.getCenter()).add(n)));i.panTo(o)}else i.panBy(n)}else if(e in this._zoomKeys)i.setZoom(i.getZoom()+(t.shiftKey?3:1)*this._zoomKeys[e]);else if(e===27&&i._popup&&i._popup.options.closeOnEscapeKey)i.closePopup();else return;At(t)}}});I.addInitHook("addHandler","keyboard",vo),I.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var yo=_t.extend({addHooks:function(){z(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){R(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(t){var e=Fn(t),i=this._map.options.wheelDebounceTime;this._delta+=e,this._lastMousePos=this._map.mouseEventToContainerPoint(t),this._startTime||(this._startTime=+new Date);var n=Math.max(i-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(u(this._performZoom,this),n),At(t)},_performZoom:function(){var t=this._map,e=t.getZoom(),i=this._map.options.zoomSnap||0;t._stop();var n=this._delta/(this._map.options.wheelPxPerZoomLevel*4),o=4*Math.log(2/(1+Math.exp(-Math.abs(n))))/Math.LN2,a=i?Math.ceil(o/i)*i:o,c=t._limitZoom(e+(this._delta>0?a:-a))-e;this._delta=0,this._startTime=null,c&&(t.options.scrollWheelZoom==="center"?t.setZoom(e+c):t.setZoomAround(this._lastMousePos,e+c))}});I.addInitHook("addHandler","scrollWheelZoom",yo);var zs=600;I.mergeOptions({tapHold:w.touchNative&&w.safari&&w.mobile,tapTolerance:15});var xo=_t.extend({addHooks:function(){z(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){R(this._map._container,"touchstart",this._onDown,this)},_onDown:function(t){if(clearTimeout(this._holdTimeout),t.touches.length===1){var e=t.touches[0];this._startPos=this._newPos=new M(e.clientX,e.clientY),this._holdTimeout=setTimeout(u(function(){this._cancel(),this._isTapValid()&&(z(document,"touchend",Y),z(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",e))},this),zs),z(document,"touchend touchcancel contextmenu",this._cancel,this),z(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function t(){R(document,"touchend",Y),R(document,"touchend touchcancel",t)},_cancel:function(){clearTimeout(this._holdTimeout),R(document,"touchend touchcancel contextmenu",this._cancel,this),R(document,"touchmove",this._onMove,this)},_onMove:function(t){var e=t.touches[0];this._newPos=new M(e.clientX,e.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(t,e){var i=new MouseEvent(t,{bubbles:!0,cancelable:!0,view:window,screenX:e.screenX,screenY:e.screenY,clientX:e.clientX,clientY:e.clientY});i._simulated=!0,e.target.dispatchEvent(i)}});I.addInitHook("addHandler","tapHold",xo),I.mergeOptions({touchZoom:w.touch,bounceAtZoomLimits:!0});var bo=_t.extend({addHooks:function(){$(this._map._container,"leaflet-touch-zoom"),z(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){W(this._map._container,"leaflet-touch-zoom"),R(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(t){var e=this._map;if(!(!t.touches||t.touches.length!==2||e._animatingZoom||this._zooming)){var i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]);this._centerPoint=e.getSize()._divideBy(2),this._startLatLng=e.containerPointToLatLng(this._centerPoint),e.options.touchZoom!=="center"&&(this._pinchStartLatLng=e.containerPointToLatLng(i.add(n)._divideBy(2))),this._startDist=i.distanceTo(n),this._startZoom=e.getZoom(),this._moved=!1,this._zooming=!0,e._stop(),z(document,"touchmove",this._onTouchMove,this),z(document,"touchend touchcancel",this._onTouchEnd,this),Y(t)}},_onTouchMove:function(t){if(!(!t.touches||t.touches.length!==2||!this._zooming)){var e=this._map,i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]),o=i.distanceTo(n)/this._startDist;if(this._zoom=e.getScaleZoom(o,this._startZoom),!e.options.bounceAtZoomLimits&&(this._zoom<e.getMinZoom()&&o<1||this._zoom>e.getMaxZoom()&&o>1)&&(this._zoom=e._limitZoom(this._zoom)),e.options.touchZoom==="center"){if(this._center=this._startLatLng,o===1)return}else{var a=i._add(n)._divideBy(2)._subtract(this._centerPoint);if(o===1&&a.x===0&&a.y===0)return;this._center=e.unproject(e.project(this._pinchStartLatLng,this._zoom).subtract(a),this._zoom)}this._moved||(e._moveStart(!0,!1),this._moved=!0),rt(this._animRequest);var c=u(e._move,e,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=Q(c,this,!0),Y(t)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,rt(this._animRequest),R(document,"touchmove",this._onTouchMove,this),R(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});I.addInitHook("addHandler","touchZoom",bo),I.BoxZoom=mo,I.DoubleClickZoom=_o,I.Drag=go,I.Keyboard=vo,I.ScrollWheelZoom=yo,I.TapHold=xo,I.TouchZoom=bo,l.Bounds=H,l.Browser=w,l.CRS=yt,l.Canvas=uo,l.Circle=Zi,l.CircleMarker=Ze,l.Class=vt,l.Control=ct,l.DivIcon=ao,l.DivOverlay=gt,l.DomEvent=jr,l.DomUtil=Vr,l.Draggable=St,l.Evented=Qt,l.FeatureGroup=xt,l.GeoJSON=wt,l.GridLayer=ce,l.Handler=_t,l.Icon=Vt,l.ImageOverlay=He,l.LatLng=B,l.LatLngBounds=et,l.Layer=dt,l.LayerGroup=Ut,l.LineUtil=ss,l.Map=I,l.Marker=Ie,l.Mixin=ts,l.Path=kt,l.Point=M,l.PolyUtil=es,l.Polygon=qt,l.Polyline=bt,l.Popup=Fe,l.PosAnimation=Wn,l.Projection=as,l.Rectangle=po,l.Renderer=Pt,l.SVG=fe,l.SVGOverlay=so,l.TileLayer=Gt,l.Tooltip=We,l.Transformation=li,l.Util=fr,l.VideoOverlay=ro,l.bind=u,l.bounds=tt,l.canvas=co,l.circle=ms,l.circleMarker=ps,l.control=le,l.divIcon=Ls,l.extend=r,l.featureGroup=cs,l.geoJSON=oo,l.geoJson=vs,l.gridLayer=Ts,l.icon=ds,l.imageOverlay=ys,l.latLng=O,l.latLngBounds=U,l.layerGroup=us,l.map=Gr,l.marker=fs,l.point=S,l.polygon=gs,l.polyline=_s,l.popup=ws,l.rectangle=Ms,l.setOptions=C,l.stamp=d,l.svg=fo,l.svgOverlay=bs,l.tileLayer=lo,l.tooltip=Ps,l.transformation=te,l.version=s,l.videoOverlay=xs;var $s=window.L;l.noConflict=function(){return window.L=$s,this},window.L=l}))});var qe=globalThis,je=qe.ShadowRoot&&(qe.ShadyCSS===void 0||qe.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Fi=Symbol(),So=new WeakMap,pe=class{constructor(s,r,h){if(this._$cssResult$=!0,h!==Fi)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=r}get styleSheet(){let s=this.o,r=this.t;if(je&&s===void 0){let h=r!==void 0&&r.length===1;h&&(s=So.get(r)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),h&&So.set(r,s))}return s}toString(){return this.cssText}},Ge=l=>new pe(typeof l=="string"?l:l+"",void 0,Fi),It=(l,...s)=>{let r=l.length===1?l[0]:s.reduce((h,u,p)=>h+(d=>{if(d._$cssResult$===!0)return d.cssText;if(typeof d=="number")return d;throw Error("Value passed to 'css' function must be a 'css' function result: "+d+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(u)+l[p+1],l[0]);return new pe(r,l,Fi)},ko=(l,s)=>{if(je)l.adoptedStyleSheets=s.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(let r of s){let h=document.createElement("style"),u=qe.litNonce;u!==void 0&&h.setAttribute("nonce",u),h.textContent=r.cssText,l.appendChild(h)}},Wi=je?l=>l:l=>l instanceof CSSStyleSheet?(s=>{let r="";for(let h of s.cssRules)r+=h.cssText;return Ge(r)})(l):l;var{is:qs,defineProperty:js,getOwnPropertyDescriptor:Gs,getOwnPropertyNames:Ks,getOwnPropertySymbols:Ys,getPrototypeOf:Xs}=Object,Ke=globalThis,Mo=Ke.trustedTypes,Js=Mo?Mo.emptyScript:"",Qs=Ke.reactiveElementPolyfillSupport,me=(l,s)=>l,_e={toAttribute(l,s){switch(s){case Boolean:l=l?Js:null;break;case Object:case Array:l=l==null?l:JSON.stringify(l)}return l},fromAttribute(l,s){let r=l;switch(s){case Boolean:r=l!==null;break;case Number:r=l===null?null:Number(l);break;case Object:case Array:try{r=JSON.parse(l)}catch{r=null}}return r}},Ye=(l,s)=>!qs(l,s),zo={attribute:!0,type:String,converter:_e,reflect:!1,useDefault:!1,hasChanged:Ye};Symbol.metadata??=Symbol("metadata"),Ke.litPropertyMetadata??=new WeakMap;var Lt=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,r=zo){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(s,r),!r.noAccessor){let h=Symbol(),u=this.getPropertyDescriptor(s,h,r);u!==void 0&&js(this.prototype,s,u)}}static getPropertyDescriptor(s,r,h){let{get:u,set:p}=Gs(this.prototype,s)??{get(){return this[r]},set(d){this[r]=d}};return{get:u,set(d){let y=u?.call(this);p?.call(this,d),this.requestUpdate(s,y,h)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??zo}static _$Ei(){if(this.hasOwnProperty(me("elementProperties")))return;let s=Xs(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(me("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(me("properties"))){let r=this.properties,h=[...Ks(r),...Ys(r)];for(let u of h)this.createProperty(u,r[u])}let s=this[Symbol.metadata];if(s!==null){let r=litPropertyMetadata.get(s);if(r!==void 0)for(let[h,u]of r)this.elementProperties.set(h,u)}this._$Eh=new Map;for(let[r,h]of this.elementProperties){let u=this._$Eu(r,h);u!==void 0&&this._$Eh.set(u,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let r=[];if(Array.isArray(s)){let h=new Set(s.flat(1/0).reverse());for(let u of h)r.unshift(Wi(u))}else s!==void 0&&r.push(Wi(s));return r}static _$Eu(s,r){let h=r.attribute;return h===!1?void 0:typeof h=="string"?h:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,r=this.constructor.elementProperties;for(let h of r.keys())this.hasOwnProperty(h)&&(s.set(h,this[h]),delete this[h]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ko(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,r,h){this._$AK(s,h)}_$ET(s,r){let h=this.constructor.elementProperties.get(s),u=this.constructor._$Eu(s,h);if(u!==void 0&&h.reflect===!0){let p=(h.converter?.toAttribute!==void 0?h.converter:_e).toAttribute(r,h.type);this._$Em=s,p==null?this.removeAttribute(u):this.setAttribute(u,p),this._$Em=null}}_$AK(s,r){let h=this.constructor,u=h._$Eh.get(s);if(u!==void 0&&this._$Em!==u){let p=h.getPropertyOptions(u),d=typeof p.converter=="function"?{fromAttribute:p.converter}:p.converter?.fromAttribute!==void 0?p.converter:_e;this._$Em=u;let y=d.fromAttribute(r,p.type);this[u]=y??this._$Ej?.get(u)??y,this._$Em=null}}requestUpdate(s,r,h,u=!1,p){if(s!==void 0){let d=this.constructor;if(u===!1&&(p=this[s]),h??=d.getPropertyOptions(s),!((h.hasChanged??Ye)(p,r)||h.useDefault&&h.reflect&&p===this._$Ej?.get(s)&&!this.hasAttribute(d._$Eu(s,h))))return;this.C(s,r,h)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,r,{useDefault:h,reflect:u,wrapped:p},d){h&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,d??r??this[s]),p!==!0||d!==void 0)||(this._$AL.has(s)||(this.hasUpdated||h||(r=void 0),this._$AL.set(s,r)),u===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[u,p]of this._$Ep)this[u]=p;this._$Ep=void 0}let h=this.constructor.elementProperties;if(h.size>0)for(let[u,p]of h){let{wrapped:d}=p,y=this[u];d!==!0||this._$AL.has(u)||y===void 0||this.C(u,void 0,p,y)}}let s=!1,r=this._$AL;try{s=this.shouldUpdate(r),s?(this.willUpdate(r),this._$EO?.forEach(h=>h.hostUpdate?.()),this.update(r)):this._$EM()}catch(h){throw s=!1,this._$EM(),h}s&&this._$AE(r)}willUpdate(s){}_$AE(s){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(r=>this._$ET(r,this[r])),this._$EM()}updated(s){}firstUpdated(s){}};Lt.elementStyles=[],Lt.shadowRootOptions={mode:"open"},Lt[me("elementProperties")]=new Map,Lt[me("finalized")]=new Map,Qs?.({ReactiveElement:Lt}),(Ke.reactiveElementVersions??=[]).push("2.1.2");var Yi=globalThis,$o=l=>l,Xe=Yi.trustedTypes,Eo=Xe?Xe.createPolicy("lit-html",{createHTML:l=>l}):void 0,Bo="$lit$",Mt=`lit$${Math.random().toFixed(9).slice(2)}$`,Ro="?"+Mt,ta=`<${Ro}>`,Rt=document,ve=()=>Rt.createComment(""),ye=l=>l===null||typeof l!="object"&&typeof l!="function",Xi=Array.isArray,ea=l=>Xi(l)||typeof l?.[Symbol.iterator]=="function",Ui=`[ 	
\f\r]`,ge=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Co=/-->/g,Ao=/>/g,Zt=RegExp(`>|${Ui}(?:([^\\s"'>=/]+)(${Ui}*=${Ui}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Oo=/'/g,Io=/"/g,No=/^(?:script|style|textarea|title)$/i,Ji=l=>(s,...r)=>({_$litType$:l,strings:s,values:r}),b=Ji(1),D=Ji(2),wa=Ji(3),Nt=Symbol.for("lit-noChange"),P=Symbol.for("lit-nothing"),Zo=new WeakMap,Bt=Rt.createTreeWalker(Rt,129);function Do(l,s){if(!Xi(l)||!l.hasOwnProperty("raw"))throw Error("invalid template strings array");return Eo!==void 0?Eo.createHTML(s):s}var ia=(l,s)=>{let r=l.length-1,h=[],u,p=s===2?"<svg>":s===3?"<math>":"",d=ge;for(let y=0;y<r;y++){let g=l[y],v,k,E=-1,N=0;for(;N<g.length&&(d.lastIndex=N,k=d.exec(g),k!==null);)N=d.lastIndex,d===ge?k[1]==="!--"?d=Co:k[1]!==void 0?d=Ao:k[2]!==void 0?(No.test(k[2])&&(u=RegExp("</"+k[2],"g")),d=Zt):k[3]!==void 0&&(d=Zt):d===Zt?k[0]===">"?(d=u??ge,E=-1):k[1]===void 0?E=-2:(E=d.lastIndex-k[2].length,v=k[1],d=k[3]===void 0?Zt:k[3]==='"'?Io:Oo):d===Io||d===Oo?d=Zt:d===Co||d===Ao?d=ge:(d=Zt,u=void 0);let C=d===Zt&&l[y+1].startsWith("/>")?" ":"";p+=d===ge?g+ta:E>=0?(h.push(v),g.slice(0,E)+Bo+g.slice(E)+Mt+C):g+Mt+(E===-2?y:C)}return[Do(l,p+(l[r]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),h]},xe=class l{constructor({strings:s,_$litType$:r},h){let u;this.parts=[];let p=0,d=0,y=s.length-1,g=this.parts,[v,k]=ia(s,r);if(this.el=l.createElement(v,h),Bt.currentNode=this.el.content,r===2||r===3){let E=this.el.content.firstChild;E.replaceWith(...E.childNodes)}for(;(u=Bt.nextNode())!==null&&g.length<y;){if(u.nodeType===1){if(u.hasAttributes())for(let E of u.getAttributeNames())if(E.endsWith(Bo)){let N=k[d++],C=u.getAttribute(E).split(Mt),j=/([.?@])?(.*)/.exec(N);g.push({type:1,index:p,name:j[2],strings:C,ctor:j[1]==="."?qi:j[1]==="?"?ji:j[1]==="@"?Gi:Xt}),u.removeAttribute(E)}else E.startsWith(Mt)&&(g.push({type:6,index:p}),u.removeAttribute(E));if(No.test(u.tagName)){let E=u.textContent.split(Mt),N=E.length-1;if(N>0){u.textContent=Xe?Xe.emptyScript:"";for(let C=0;C<N;C++)u.append(E[C],ve()),Bt.nextNode(),g.push({type:2,index:++p});u.append(E[N],ve())}}}else if(u.nodeType===8)if(u.data===Ro)g.push({type:2,index:p});else{let E=-1;for(;(E=u.data.indexOf(Mt,E+1))!==-1;)g.push({type:7,index:p}),E+=Mt.length-1}p++}}static createElement(s,r){let h=Rt.createElement("template");return h.innerHTML=s,h}};function Yt(l,s,r=l,h){if(s===Nt)return s;let u=h!==void 0?r._$Co?.[h]:r._$Cl,p=ye(s)?void 0:s._$litDirective$;return u?.constructor!==p&&(u?._$AO?.(!1),p===void 0?u=void 0:(u=new p(l),u._$AT(l,r,h)),h!==void 0?(r._$Co??=[])[h]=u:r._$Cl=u),u!==void 0&&(s=Yt(l,u._$AS(l,s.values),u,h)),s}var Vi=class{constructor(s,r){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:r},parts:h}=this._$AD,u=(s?.creationScope??Rt).importNode(r,!0);Bt.currentNode=u;let p=Bt.nextNode(),d=0,y=0,g=h[0];for(;g!==void 0;){if(d===g.index){let v;g.type===2?v=new be(p,p.nextSibling,this,s):g.type===1?v=new g.ctor(p,g.name,g.strings,this,s):g.type===6&&(v=new Ki(p,this,s)),this._$AV.push(v),g=h[++y]}d!==g?.index&&(p=Bt.nextNode(),d++)}return Bt.currentNode=Rt,u}p(s){let r=0;for(let h of this._$AV)h!==void 0&&(h.strings!==void 0?(h._$AI(s,h,r),r+=h.strings.length-2):h._$AI(s[r])),r++}},be=class l{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,r,h,u){this.type=2,this._$AH=P,this._$AN=void 0,this._$AA=s,this._$AB=r,this._$AM=h,this.options=u,this._$Cv=u?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,r=this._$AM;return r!==void 0&&s?.nodeType===11&&(s=r.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,r=this){s=Yt(this,s,r),ye(s)?s===P||s==null||s===""?(this._$AH!==P&&this._$AR(),this._$AH=P):s!==this._$AH&&s!==Nt&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):ea(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==P&&ye(this._$AH)?this._$AA.nextSibling.data=s:this.T(Rt.createTextNode(s)),this._$AH=s}$(s){let{values:r,_$litType$:h}=s,u=typeof h=="number"?this._$AC(s):(h.el===void 0&&(h.el=xe.createElement(Do(h.h,h.h[0]),this.options)),h);if(this._$AH?._$AD===u)this._$AH.p(r);else{let p=new Vi(u,this),d=p.u(this.options);p.p(r),this.T(d),this._$AH=p}}_$AC(s){let r=Zo.get(s.strings);return r===void 0&&Zo.set(s.strings,r=new xe(s)),r}k(s){Xi(this._$AH)||(this._$AH=[],this._$AR());let r=this._$AH,h,u=0;for(let p of s)u===r.length?r.push(h=new l(this.O(ve()),this.O(ve()),this,this.options)):h=r[u],h._$AI(p),u++;u<r.length&&(this._$AR(h&&h._$AB.nextSibling,u),r.length=u)}_$AR(s=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);s!==this._$AB;){let h=$o(s).nextSibling;$o(s).remove(),s=h}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},Xt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,r,h,u,p){this.type=1,this._$AH=P,this._$AN=void 0,this.element=s,this.name=r,this._$AM=u,this.options=p,h.length>2||h[0]!==""||h[1]!==""?(this._$AH=Array(h.length-1).fill(new String),this.strings=h):this._$AH=P}_$AI(s,r=this,h,u){let p=this.strings,d=!1;if(p===void 0)s=Yt(this,s,r,0),d=!ye(s)||s!==this._$AH&&s!==Nt,d&&(this._$AH=s);else{let y=s,g,v;for(s=p[0],g=0;g<p.length-1;g++)v=Yt(this,y[h+g],r,g),v===Nt&&(v=this._$AH[g]),d||=!ye(v)||v!==this._$AH[g],v===P?s=P:s!==P&&(s+=(v??"")+p[g+1]),this._$AH[g]=v}d&&!u&&this.j(s)}j(s){s===P?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},qi=class extends Xt{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===P?void 0:s}},ji=class extends Xt{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==P)}},Gi=class extends Xt{constructor(s,r,h,u,p){super(s,r,h,u,p),this.type=5}_$AI(s,r=this){if((s=Yt(this,s,r,0)??P)===Nt)return;let h=this._$AH,u=s===P&&h!==P||s.capture!==h.capture||s.once!==h.once||s.passive!==h.passive,p=s!==P&&(h===P||u);u&&this.element.removeEventListener(this.name,this,h),p&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},Ki=class{constructor(s,r,h){this.element=s,this.type=6,this._$AN=void 0,this._$AM=r,this.options=h}get _$AU(){return this._$AM._$AU}_$AI(s){Yt(this,s)}};var na=Yi.litHtmlPolyfillSupport;na?.(xe,be),(Yi.litHtmlVersions??=[]).push("3.3.3");var Ho=(l,s,r)=>{let h=r?.renderBefore??s,u=h._$litPart$;if(u===void 0){let p=r?.renderBefore??null;h._$litPart$=u=new be(s.insertBefore(ve(),p),p,void 0,r??{})}return u._$AI(l),u};var Qi=globalThis,zt=class extends Lt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=Ho(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Nt}};zt._$litElement$=!0,zt.finalized=!0,Qi.litElementHydrateSupport?.({LitElement:zt});var oa=Qi.litElementPolyfillSupport;oa?.({LitElement:zt});(Qi.litElementVersions??=[]).push("4.2.2");var Fo=l=>(s,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(l,s)}):customElements.define(l,s)};var ra={attribute:!0,type:String,converter:_e,reflect:!1,hasChanged:Ye},sa=(l=ra,s,r)=>{let{kind:h,metadata:u}=r,p=globalThis.litPropertyMetadata.get(u);if(p===void 0&&globalThis.litPropertyMetadata.set(u,p=new Map),h==="setter"&&((l=Object.create(l)).wrapped=!0),p.set(r.name,l),h==="accessor"){let{name:d}=r;return{set(y){let g=s.get.call(this);s.set.call(this,y),this.requestUpdate(d,g,l,!0,y)},init(y){return y!==void 0&&this.C(d,void 0,l,y),y}}}if(h==="setter"){let{name:d}=r;return function(y){let g=this[d];s.call(this,y),this.requestUpdate(d,g,l,!0,y)}}throw Error("Unsupported decorator location: "+h)};function we(l){return(s,r)=>typeof r=="object"?sa(l,s,r):((h,u,p)=>{let d=u.hasOwnProperty(p);return u.constructor.createProperty(p,h),d?Object.getOwnPropertyDescriptor(u,p):void 0})(l,s,r)}function ht(l){return we({...l,state:!0,attribute:!1})}var Wo=`/* required styles */\r
\r
.leaflet-pane,\r
.leaflet-tile,\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow,\r
.leaflet-tile-container,\r
.leaflet-pane > svg,\r
.leaflet-pane > canvas,\r
.leaflet-zoom-box,\r
.leaflet-image-layer,\r
.leaflet-layer {\r
	position: absolute;\r
	left: 0;\r
	top: 0;\r
	}\r
.leaflet-container {\r
	overflow: hidden;\r
	}\r
.leaflet-tile,\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow {\r
	-webkit-user-select: none;\r
	   -moz-user-select: none;\r
	        user-select: none;\r
	  -webkit-user-drag: none;\r
	}\r
/* Prevents IE11 from highlighting tiles in blue */\r
.leaflet-tile::selection {\r
	background: transparent;\r
}\r
/* Safari renders non-retina tile on retina better with this, but Chrome is worse */\r
.leaflet-safari .leaflet-tile {\r
	image-rendering: -webkit-optimize-contrast;\r
	}\r
/* hack that prevents hw layers "stretching" when loading new tiles */\r
.leaflet-safari .leaflet-tile-container {\r
	width: 1600px;\r
	height: 1600px;\r
	-webkit-transform-origin: 0 0;\r
	}\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow {\r
	display: block;\r
	}\r
/* .leaflet-container svg: reset svg max-width decleration shipped in Joomla! (joomla.org) 3.x */\r
/* .leaflet-container img: map is broken in FF if you have max-width: 100% on tiles */\r
.leaflet-container .leaflet-overlay-pane svg {\r
	max-width: none !important;\r
	max-height: none !important;\r
	}\r
.leaflet-container .leaflet-marker-pane img,\r
.leaflet-container .leaflet-shadow-pane img,\r
.leaflet-container .leaflet-tile-pane img,\r
.leaflet-container img.leaflet-image-layer,\r
.leaflet-container .leaflet-tile {\r
	max-width: none !important;\r
	max-height: none !important;\r
	width: auto;\r
	padding: 0;\r
	}\r
\r
.leaflet-container img.leaflet-tile {\r
	/* See: https://bugs.chromium.org/p/chromium/issues/detail?id=600120 */\r
	mix-blend-mode: plus-lighter;\r
}\r
\r
.leaflet-container.leaflet-touch-zoom {\r
	-ms-touch-action: pan-x pan-y;\r
	touch-action: pan-x pan-y;\r
	}\r
.leaflet-container.leaflet-touch-drag {\r
	-ms-touch-action: pinch-zoom;\r
	/* Fallback for FF which doesn't support pinch-zoom */\r
	touch-action: none;\r
	touch-action: pinch-zoom;\r
}\r
.leaflet-container.leaflet-touch-drag.leaflet-touch-zoom {\r
	-ms-touch-action: none;\r
	touch-action: none;\r
}\r
.leaflet-container {\r
	-webkit-tap-highlight-color: transparent;\r
}\r
.leaflet-container a {\r
	-webkit-tap-highlight-color: rgba(51, 181, 229, 0.4);\r
}\r
.leaflet-tile {\r
	filter: inherit;\r
	visibility: hidden;\r
	}\r
.leaflet-tile-loaded {\r
	visibility: inherit;\r
	}\r
.leaflet-zoom-box {\r
	width: 0;\r
	height: 0;\r
	-moz-box-sizing: border-box;\r
	     box-sizing: border-box;\r
	z-index: 800;\r
	}\r
/* workaround for https://bugzilla.mozilla.org/show_bug.cgi?id=888319 */\r
.leaflet-overlay-pane svg {\r
	-moz-user-select: none;\r
	}\r
\r
.leaflet-pane         { z-index: 400; }\r
\r
.leaflet-tile-pane    { z-index: 200; }\r
.leaflet-overlay-pane { z-index: 400; }\r
.leaflet-shadow-pane  { z-index: 500; }\r
.leaflet-marker-pane  { z-index: 600; }\r
.leaflet-tooltip-pane   { z-index: 650; }\r
.leaflet-popup-pane   { z-index: 700; }\r
\r
.leaflet-map-pane canvas { z-index: 100; }\r
.leaflet-map-pane svg    { z-index: 200; }\r
\r
.leaflet-vml-shape {\r
	width: 1px;\r
	height: 1px;\r
	}\r
.lvml {\r
	behavior: url(#default#VML);\r
	display: inline-block;\r
	position: absolute;\r
	}\r
\r
\r
/* control positioning */\r
\r
.leaflet-control {\r
	position: relative;\r
	z-index: 800;\r
	pointer-events: visiblePainted; /* IE 9-10 doesn't have auto */\r
	pointer-events: auto;\r
	}\r
.leaflet-top,\r
.leaflet-bottom {\r
	position: absolute;\r
	z-index: 1000;\r
	pointer-events: none;\r
	}\r
.leaflet-top {\r
	top: 0;\r
	}\r
.leaflet-right {\r
	right: 0;\r
	}\r
.leaflet-bottom {\r
	bottom: 0;\r
	}\r
.leaflet-left {\r
	left: 0;\r
	}\r
.leaflet-control {\r
	float: left;\r
	clear: both;\r
	}\r
.leaflet-right .leaflet-control {\r
	float: right;\r
	}\r
.leaflet-top .leaflet-control {\r
	margin-top: 10px;\r
	}\r
.leaflet-bottom .leaflet-control {\r
	margin-bottom: 10px;\r
	}\r
.leaflet-left .leaflet-control {\r
	margin-left: 10px;\r
	}\r
.leaflet-right .leaflet-control {\r
	margin-right: 10px;\r
	}\r
\r
\r
/* zoom and fade animations */\r
\r
.leaflet-fade-anim .leaflet-popup {\r
	opacity: 0;\r
	-webkit-transition: opacity 0.2s linear;\r
	   -moz-transition: opacity 0.2s linear;\r
	        transition: opacity 0.2s linear;\r
	}\r
.leaflet-fade-anim .leaflet-map-pane .leaflet-popup {\r
	opacity: 1;\r
	}\r
.leaflet-zoom-animated {\r
	-webkit-transform-origin: 0 0;\r
	    -ms-transform-origin: 0 0;\r
	        transform-origin: 0 0;\r
	}\r
svg.leaflet-zoom-animated {\r
	will-change: transform;\r
}\r
\r
.leaflet-zoom-anim .leaflet-zoom-animated {\r
	-webkit-transition: -webkit-transform 0.25s cubic-bezier(0,0,0.25,1);\r
	   -moz-transition:    -moz-transform 0.25s cubic-bezier(0,0,0.25,1);\r
	        transition:         transform 0.25s cubic-bezier(0,0,0.25,1);\r
	}\r
.leaflet-zoom-anim .leaflet-tile,\r
.leaflet-pan-anim .leaflet-tile {\r
	-webkit-transition: none;\r
	   -moz-transition: none;\r
	        transition: none;\r
	}\r
\r
.leaflet-zoom-anim .leaflet-zoom-hide {\r
	visibility: hidden;\r
	}\r
\r
\r
/* cursors */\r
\r
.leaflet-interactive {\r
	cursor: pointer;\r
	}\r
.leaflet-grab {\r
	cursor: -webkit-grab;\r
	cursor:    -moz-grab;\r
	cursor:         grab;\r
	}\r
.leaflet-crosshair,\r
.leaflet-crosshair .leaflet-interactive {\r
	cursor: crosshair;\r
	}\r
.leaflet-popup-pane,\r
.leaflet-control {\r
	cursor: auto;\r
	}\r
.leaflet-dragging .leaflet-grab,\r
.leaflet-dragging .leaflet-grab .leaflet-interactive,\r
.leaflet-dragging .leaflet-marker-draggable {\r
	cursor: move;\r
	cursor: -webkit-grabbing;\r
	cursor:    -moz-grabbing;\r
	cursor:         grabbing;\r
	}\r
\r
/* marker & overlays interactivity */\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow,\r
.leaflet-image-layer,\r
.leaflet-pane > svg path,\r
.leaflet-tile-container {\r
	pointer-events: none;\r
	}\r
\r
.leaflet-marker-icon.leaflet-interactive,\r
.leaflet-image-layer.leaflet-interactive,\r
.leaflet-pane > svg path.leaflet-interactive,\r
svg.leaflet-image-layer.leaflet-interactive path {\r
	pointer-events: visiblePainted; /* IE 9-10 doesn't have auto */\r
	pointer-events: auto;\r
	}\r
\r
/* visual tweaks */\r
\r
.leaflet-container {\r
	background: #ddd;\r
	outline-offset: 1px;\r
	}\r
.leaflet-container a {\r
	color: #0078A8;\r
	}\r
.leaflet-zoom-box {\r
	border: 2px dotted #38f;\r
	background: rgba(255,255,255,0.5);\r
	}\r
\r
\r
/* general typography */\r
.leaflet-container {\r
	font-family: "Helvetica Neue", Arial, Helvetica, sans-serif;\r
	font-size: 12px;\r
	font-size: 0.75rem;\r
	line-height: 1.5;\r
	}\r
\r
\r
/* general toolbar styles */\r
\r
.leaflet-bar {\r
	box-shadow: 0 1px 5px rgba(0,0,0,0.65);\r
	border-radius: 4px;\r
	}\r
.leaflet-bar a {\r
	background-color: #fff;\r
	border-bottom: 1px solid #ccc;\r
	width: 26px;\r
	height: 26px;\r
	line-height: 26px;\r
	display: block;\r
	text-align: center;\r
	text-decoration: none;\r
	color: black;\r
	}\r
.leaflet-bar a,\r
.leaflet-control-layers-toggle {\r
	background-position: 50% 50%;\r
	background-repeat: no-repeat;\r
	display: block;\r
	}\r
.leaflet-bar a:hover,\r
.leaflet-bar a:focus {\r
	background-color: #f4f4f4;\r
	}\r
.leaflet-bar a:first-child {\r
	border-top-left-radius: 4px;\r
	border-top-right-radius: 4px;\r
	}\r
.leaflet-bar a:last-child {\r
	border-bottom-left-radius: 4px;\r
	border-bottom-right-radius: 4px;\r
	border-bottom: none;\r
	}\r
.leaflet-bar a.leaflet-disabled {\r
	cursor: default;\r
	background-color: #f4f4f4;\r
	color: #bbb;\r
	}\r
\r
.leaflet-touch .leaflet-bar a {\r
	width: 30px;\r
	height: 30px;\r
	line-height: 30px;\r
	}\r
.leaflet-touch .leaflet-bar a:first-child {\r
	border-top-left-radius: 2px;\r
	border-top-right-radius: 2px;\r
	}\r
.leaflet-touch .leaflet-bar a:last-child {\r
	border-bottom-left-radius: 2px;\r
	border-bottom-right-radius: 2px;\r
	}\r
\r
/* zoom control */\r
\r
.leaflet-control-zoom-in,\r
.leaflet-control-zoom-out {\r
	font: bold 18px 'Lucida Console', Monaco, monospace;\r
	text-indent: 1px;\r
	}\r
\r
.leaflet-touch .leaflet-control-zoom-in, .leaflet-touch .leaflet-control-zoom-out  {\r
	font-size: 22px;\r
	}\r
\r
\r
/* layers control */\r
\r
.leaflet-control-layers {\r
	box-shadow: 0 1px 5px rgba(0,0,0,0.4);\r
	background: #fff;\r
	border-radius: 5px;\r
	}\r
.leaflet-control-layers-toggle {\r
	background-image: url(images/layers.png);\r
	width: 36px;\r
	height: 36px;\r
	}\r
.leaflet-retina .leaflet-control-layers-toggle {\r
	background-image: url(images/layers-2x.png);\r
	background-size: 26px 26px;\r
	}\r
.leaflet-touch .leaflet-control-layers-toggle {\r
	width: 44px;\r
	height: 44px;\r
	}\r
.leaflet-control-layers .leaflet-control-layers-list,\r
.leaflet-control-layers-expanded .leaflet-control-layers-toggle {\r
	display: none;\r
	}\r
.leaflet-control-layers-expanded .leaflet-control-layers-list {\r
	display: block;\r
	position: relative;\r
	}\r
.leaflet-control-layers-expanded {\r
	padding: 6px 10px 6px 6px;\r
	color: #333;\r
	background: #fff;\r
	}\r
.leaflet-control-layers-scrollbar {\r
	overflow-y: scroll;\r
	overflow-x: hidden;\r
	padding-right: 5px;\r
	}\r
.leaflet-control-layers-selector {\r
	margin-top: 2px;\r
	position: relative;\r
	top: 1px;\r
	}\r
.leaflet-control-layers label {\r
	display: block;\r
	font-size: 13px;\r
	font-size: 1.08333em;\r
	}\r
.leaflet-control-layers-separator {\r
	height: 0;\r
	border-top: 1px solid #ddd;\r
	margin: 5px -10px 5px -6px;\r
	}\r
\r
/* Default icon URLs */\r
.leaflet-default-icon-path { /* used only in path-guessing heuristic, see L.Icon.Default */\r
	background-image: url(images/marker-icon.png);\r
	}\r
\r
\r
/* attribution and scale controls */\r
\r
.leaflet-container .leaflet-control-attribution {\r
	background: #fff;\r
	background: rgba(255, 255, 255, 0.8);\r
	margin: 0;\r
	}\r
.leaflet-control-attribution,\r
.leaflet-control-scale-line {\r
	padding: 0 5px;\r
	color: #333;\r
	line-height: 1.4;\r
	}\r
.leaflet-control-attribution a {\r
	text-decoration: none;\r
	}\r
.leaflet-control-attribution a:hover,\r
.leaflet-control-attribution a:focus {\r
	text-decoration: underline;\r
	}\r
.leaflet-attribution-flag {\r
	display: inline !important;\r
	vertical-align: baseline !important;\r
	width: 1em;\r
	height: 0.6669em;\r
	}\r
.leaflet-left .leaflet-control-scale {\r
	margin-left: 5px;\r
	}\r
.leaflet-bottom .leaflet-control-scale {\r
	margin-bottom: 5px;\r
	}\r
.leaflet-control-scale-line {\r
	border: 2px solid #777;\r
	border-top: none;\r
	line-height: 1.1;\r
	padding: 2px 5px 1px;\r
	white-space: nowrap;\r
	-moz-box-sizing: border-box;\r
	     box-sizing: border-box;\r
	background: rgba(255, 255, 255, 0.8);\r
	text-shadow: 1px 1px #fff;\r
	}\r
.leaflet-control-scale-line:not(:first-child) {\r
	border-top: 2px solid #777;\r
	border-bottom: none;\r
	margin-top: -2px;\r
	}\r
.leaflet-control-scale-line:not(:first-child):not(:last-child) {\r
	border-bottom: 2px solid #777;\r
	}\r
\r
.leaflet-touch .leaflet-control-attribution,\r
.leaflet-touch .leaflet-control-layers,\r
.leaflet-touch .leaflet-bar {\r
	box-shadow: none;\r
	}\r
.leaflet-touch .leaflet-control-layers,\r
.leaflet-touch .leaflet-bar {\r
	border: 2px solid rgba(0,0,0,0.2);\r
	background-clip: padding-box;\r
	}\r
\r
\r
/* popup */\r
\r
.leaflet-popup {\r
	position: absolute;\r
	text-align: center;\r
	margin-bottom: 20px;\r
	}\r
.leaflet-popup-content-wrapper {\r
	padding: 1px;\r
	text-align: left;\r
	border-radius: 12px;\r
	}\r
.leaflet-popup-content {\r
	margin: 13px 24px 13px 20px;\r
	line-height: 1.3;\r
	font-size: 13px;\r
	font-size: 1.08333em;\r
	min-height: 1px;\r
	}\r
.leaflet-popup-content p {\r
	margin: 17px 0;\r
	margin: 1.3em 0;\r
	}\r
.leaflet-popup-tip-container {\r
	width: 40px;\r
	height: 20px;\r
	position: absolute;\r
	left: 50%;\r
	margin-top: -1px;\r
	margin-left: -20px;\r
	overflow: hidden;\r
	pointer-events: none;\r
	}\r
.leaflet-popup-tip {\r
	width: 17px;\r
	height: 17px;\r
	padding: 1px;\r
\r
	margin: -10px auto 0;\r
	pointer-events: auto;\r
\r
	-webkit-transform: rotate(45deg);\r
	   -moz-transform: rotate(45deg);\r
	    -ms-transform: rotate(45deg);\r
	        transform: rotate(45deg);\r
	}\r
.leaflet-popup-content-wrapper,\r
.leaflet-popup-tip {\r
	background: white;\r
	color: #333;\r
	box-shadow: 0 3px 14px rgba(0,0,0,0.4);\r
	}\r
.leaflet-container a.leaflet-popup-close-button {\r
	position: absolute;\r
	top: 0;\r
	right: 0;\r
	border: none;\r
	text-align: center;\r
	width: 24px;\r
	height: 24px;\r
	font: 16px/24px Tahoma, Verdana, sans-serif;\r
	color: #757575;\r
	text-decoration: none;\r
	background: transparent;\r
	}\r
.leaflet-container a.leaflet-popup-close-button:hover,\r
.leaflet-container a.leaflet-popup-close-button:focus {\r
	color: #585858;\r
	}\r
.leaflet-popup-scrolled {\r
	overflow: auto;\r
	}\r
\r
.leaflet-oldie .leaflet-popup-content-wrapper {\r
	-ms-zoom: 1;\r
	}\r
.leaflet-oldie .leaflet-popup-tip {\r
	width: 24px;\r
	margin: 0 auto;\r
\r
	-ms-filter: "progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678)";\r
	filter: progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678);\r
	}\r
\r
.leaflet-oldie .leaflet-control-zoom,\r
.leaflet-oldie .leaflet-control-layers,\r
.leaflet-oldie .leaflet-popup-content-wrapper,\r
.leaflet-oldie .leaflet-popup-tip {\r
	border: 1px solid #999;\r
	}\r
\r
\r
/* div icon */\r
\r
.leaflet-div-icon {\r
	background: #fff;\r
	border: 1px solid #666;\r
	}\r
\r
\r
/* Tooltip */\r
/* Base styles for the element that has a tooltip */\r
.leaflet-tooltip {\r
	position: absolute;\r
	padding: 6px;\r
	background-color: #fff;\r
	border: 1px solid #fff;\r
	border-radius: 3px;\r
	color: #222;\r
	white-space: nowrap;\r
	-webkit-user-select: none;\r
	-moz-user-select: none;\r
	-ms-user-select: none;\r
	user-select: none;\r
	pointer-events: none;\r
	box-shadow: 0 1px 3px rgba(0,0,0,0.4);\r
	}\r
.leaflet-tooltip.leaflet-interactive {\r
	cursor: pointer;\r
	pointer-events: auto;\r
	}\r
.leaflet-tooltip-top:before,\r
.leaflet-tooltip-bottom:before,\r
.leaflet-tooltip-left:before,\r
.leaflet-tooltip-right:before {\r
	position: absolute;\r
	pointer-events: none;\r
	border: 6px solid transparent;\r
	background: transparent;\r
	content: "";\r
	}\r
\r
/* Directions */\r
\r
.leaflet-tooltip-bottom {\r
	margin-top: 6px;\r
}\r
.leaflet-tooltip-top {\r
	margin-top: -6px;\r
}\r
.leaflet-tooltip-bottom:before,\r
.leaflet-tooltip-top:before {\r
	left: 50%;\r
	margin-left: -6px;\r
	}\r
.leaflet-tooltip-top:before {\r
	bottom: 0;\r
	margin-bottom: -12px;\r
	border-top-color: #fff;\r
	}\r
.leaflet-tooltip-bottom:before {\r
	top: 0;\r
	margin-top: -12px;\r
	margin-left: -6px;\r
	border-bottom-color: #fff;\r
	}\r
.leaflet-tooltip-left {\r
	margin-left: -6px;\r
}\r
.leaflet-tooltip-right {\r
	margin-left: 6px;\r
}\r
.leaflet-tooltip-left:before,\r
.leaflet-tooltip-right:before {\r
	top: 50%;\r
	margin-top: -6px;\r
	}\r
.leaflet-tooltip-left:before {\r
	right: 0;\r
	margin-right: -12px;\r
	border-left-color: #fff;\r
	}\r
.leaflet-tooltip-right:before {\r
	left: 0;\r
	margin-left: -12px;\r
	border-right-color: #fff;\r
	}\r
\r
/* Printing */\r
\r
@media print {\r
	/* Prevent printers from removing background-images of controls. */\r
	.leaflet-control {\r
		-webkit-print-color-adjust: exact;\r
		print-color-adjust: exact;\r
		}\r
	}\r
`;var la={"clear-night":"klar",cloudy:"bewölkt",exceptional:"außergewöhnlich",fog:"Nebel",hail:"Hagel",lightning:"Gewitter","lightning-rainy":"Gewitter mit Regen",partlycloudy:"teils bewölkt",pouring:"Starkregen",rainy:"Regen",snowy:"Schnee","snowy-rainy":"Schneeregen",sunny:"sonnig",windy:"windig","windy-variant":"windig, bewölkt"};var Qe=l=>l?la[l]??l:"–";var Pe=l=>String(l).padStart(2,"0");function Le(l,s="°C"){return l==null||Number.isNaN(l)?"–":`${Math.round(l)}${s==="°C"?"°":` ${s}`}`}function ha(l){if(l==null)return"";if(l<=0)return"jetzt";if(l<60)return`in ${l} Min.`;let s=Math.floor(l/60),r=l%60;return r?`in ${s} Std. ${r} Min.`:`in ${s} Std.`}function Uo(l,s){return l.mmh===null||l.mmh===void 0?"Keine Radardaten":l.raining?l.minutes_to_dry!==null&&l.minutes_to_dry!==void 0?`Es regnet, in ${l.minutes_to_dry} Min. wird es trocken`:"Es regnet, vorerst kein Ende in Sicht":l.minutes_to_rain!==null&&l.minutes_to_rain!==void 0?`Regen ${ha(l.minutes_to_rain)}`:l.has_forecast?s>=120?"Kein Regen in den nächsten 2 Stunden":"Kein Regen in der nächsten Stunde":"Trocken (keine Vorschau verfügbar)"}var tn={0:"keine Warnung",1:"Wetterwarnung",2:"Markante Warnung",3:"Unwetterwarnung",4:"Extreme Unwetterwarnung"};function en(l){return l>=3?"bad":l===2?"wait":l===1?"muted":"ok"}function Vo(l){return[...l].sort((s,r)=>r.level-s.level||Number(r.active)-Number(s.active))}function Dt(l){let s=new Date(l);return Number.isNaN(s.getTime())?"":`${Pe(s.getHours())}:${Pe(s.getMinutes())}`}var qo=["So","Mo","Di","Mi","Do","Fr","Sa"];function ua(l,s=new Date){let r=new Date(l);if(Number.isNaN(r.getTime()))return"";let h=p=>new Date(p.getFullYear(),p.getMonth(),p.getDate()).getTime(),u=Math.round((h(r)-h(s))/864e5);return u===0?"Heute":u===1?"Morgen":`${qo[r.getDay()]} ${Pe(r.getDate())}.${Pe(r.getMonth()+1)}.`}function nn(l,s=new Date){if(!l)return"";let r=new Date(l);if(Number.isNaN(r.getTime()))return"";let h=Dt(l),u=ua(l,s);return u==="Heute"?`heute ${h}`:u==="Morgen"?`morgen ${h}`:`${u} ${h}`}var ca=["N","NO","O","SO","S","SW","W","NW"];function jo(l){return l==null||Number.isNaN(l)?"":ca[Math.round((l%360+360)%360/45)%8]}function Go(l,s,r=10,h=20){let u=l.map(y=>({iso:y,ms:Date.parse(y)})).filter(y=>!Number.isNaN(y.ms)).sort((y,g)=>y.ms-g.ms);if(!u.length)return[];let p=[],d=-1/0;for(let y of u)y.ms-d>=r*6e4-1e3&&(p.push({...y,forecast:y.ms>s}),d=y.ms);return p.slice(-h)}function Ko(l){let s=-1;return l.forEach((r,h)=>{r.forecast||(s=h)}),s<0?0:s}function Yo(l,s=10){return l<=0?0:Math.max(8,Math.round(Math.sqrt(Math.min(l,s)/s)*100))}function Xo(l,s,r,h){let u=Number(l.replace(",","."));return!Number.isFinite(u)||l.trim()===""?h:Math.min(r,Math.max(s,u))}function on(l){let s=new Date(l);return Number.isNaN(s.getTime())?{name:"",date:""}:{name:qo[s.getDay()],date:Pe(s.getDate())}}function Jo(l,s){let r=g=>typeof g=="number"&&Number.isFinite(g);if(!r(s.temperature)||!r(s.templow))return null;let h=l.flatMap(g=>[g.temperature,g.templow]).filter(r),u=Math.max(...h),p=Math.max(u-Math.min(...h),1),d=Math.max(Math.abs(s.temperature-s.templow)/p*100,10),y=(u-Math.max(s.temperature,s.templow))/p*100;return{top:Math.min(y,100-d),height:d}}function Qo(l,s){return!l||l<=0?0:Math.max(12,Math.min(100,Math.round(l/s*100)))}function tr(l){return l==null?"":l.toFixed(1).replace(".",",")}function er(l,s,r,h,u,p){let d=new URLSearchParams({service:"WMS",version:"1.3.0",request:"GetMap",layers:s,styles:"",format:"image/png",transparent:"true",crs:"EPSG:3857",bbox:[r.west,r.south,r.east,r.north].map(y=>y.toFixed(2)).join(","),width:String(Math.round(h)),height:String(Math.round(u))});return p&&d.set("time",p),`${l}?${d.toString()}`}function ir(l,s,r){return`https://embed.windy.com/embed.html?${new URLSearchParams({type:"map",location:"coordinates",metricRain:"mm",metricTemp:"°C",metricWind:"km/h",zoom:String(r),overlay:"radar",product:"radar",level:"surface",lat:l.toFixed(3),lon:s.toFixed(3),message:"true"}).toString()}`}var nr=It`
  :host {
    display: block;
    min-height: 100%;
    box-sizing: border-box;
    background: var(--primary-background-color, #f3f4f1);
    color: var(--primary-text-color, #1d2327);
    font-family: var(--ha-font-family-body, Roboto, "Noto Sans", system-ui, sans-serif);
    --wc-accent: var(--primary-color, #1f6f8b);
    --wc-card: var(--card-background-color, #fff);
    --wc-line: var(--divider-color, #e0e4dc);
    --wc-muted: var(--secondary-text-color, #5d6770);
    /* Blau zur Hälfte mit der Textfarbe des Themas: lesbar in Hell und Dunkel */
    --wc-rain: color-mix(in srgb, #2f8be0 72%, var(--primary-text-color, #1d2327));
    --wc-urgent: #c2410c;
    --wc-ok: #1f7a4d;
    --wc-wait: #b45f06;
    --wc-bad: #b3261e;
  }
  * {
    box-sizing: border-box;
  }
  /* Kopfleiste und Leiste unten wie bei Familienplaner, Budget und Heizung.
     Den Platz für Statusleiste und Notch hält Home Assistant selbst frei. */
  .topbar {
    position: sticky;
    /* Beim Scrollen unter der Statusleiste halten; der Schatten füllt den Streifen darüber. */
    top: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));
    box-shadow: 0 calc(-1 * var(--safe-area-inset-top, env(safe-area-inset-top, 0px))) 0 0 var(--app-header-background-color, var(--wc-card));
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 12px 24px;
    min-height: 56px;
    padding: 8px 24px;
    background: var(--app-header-background-color, var(--wc-card));
    color: var(--app-header-text-color, var(--primary-text-color, #1d2327));
    border-bottom: 1px solid var(--wc-line);
  }
  .topbar h1 {
    flex: 1;
    min-width: 0;
    margin: 0;
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.01em;
  }
  .icon-btn {
    display: grid;
    place-items: center;
    flex: none;
    width: 44px;
    height: 44px;
    border: 0;
    border-radius: 50%;
    background: none;
  }
  .icon-btn.menu {
    margin: 0 -12px;
  }
  .icon-btn:last-child {
    margin-right: -10px;
  }
  .icon-btn[aria-current="page"] {
    background: var(--secondary-background-color, #e9ebef);
    color: var(--wc-accent);
  }
  .page {
    width: 100%;
    max-width: 792px;
    min-height: calc(100vh - 125px);
    margin: 0 auto;
    padding: 16px 16px 48px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .page.wide {
    max-width: 1280px;
  }
  .tabbar {
    position: sticky;
    bottom: 0;
    z-index: 3;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    min-height: 68px;
    padding: 4px 8px env(safe-area-inset-bottom);
    border-top: 1px solid var(--wc-line);
    background: var(--app-header-background-color, var(--wc-card));
  }
  .tabbar button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    border: 0;
    background: none;
    color: var(--wc-muted);
    font-size: 13px;
    font-weight: 500;
  }
  .tabbar .nav-icon {
    display: grid;
    place-items: center;
    width: 56px;
    height: 32px;
    border-radius: 999px;
  }
  .tabbar button[aria-current="page"] {
    color: var(--primary-text-color, #1d2327);
    font-weight: 600;
  }
  .tabbar button[aria-current="page"] .nav-icon {
    background: color-mix(in srgb, var(--wc-accent) 14%, transparent);
    color: var(--wc-accent);
  }
  .tabs .nav-icon {
    display: none;
  }
  h2 {
    margin: 0;
    font-size: 17px;
    font-weight: 650;
  }
  .sub {
    font-size: 14px;
    color: var(--wc-muted);
    line-height: 1.45;
  }
  .small {
    font-size: 13px;
    color: var(--wc-muted);
    line-height: 1.45;
  }
  nav.tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 4px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--wc-muted) 14%, transparent);
  }
  button {
    font: inherit;
    cursor: pointer;
    color: inherit;
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible {
    outline: 2px solid var(--wc-accent);
    outline-offset: 2px;
  }
  nav.tabs button {
    border: 0;
    border-radius: 9px;
    padding: 9px 16px;
    min-height: 44px;
    font-size: 14px;
    font-weight: 600;
    background: transparent;
    color: var(--wc-muted);
  }
  nav.tabs button[aria-current="page"] {
    background: var(--wc-card);
    color: var(--primary-text-color, #1d2327);
  }
  .card {
    background: var(--wc-card);
    border: 1px solid var(--wc-line);
    border-radius: 16px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    align-items: flex-start;
  }
  .grow {
    flex: 1 1 320px;
    min-width: 0;
  }
  .wide {
    flex: 3 1 560px;
    min-width: 0;
  }
  .btn {
    border: 1px solid var(--wc-accent);
    background: transparent;
    color: var(--wc-accent);
    border-radius: 10px;
    padding: 9px 16px;
    min-height: 44px;
    font-weight: 600;
  }
  .btn.primary {
    background: var(--wc-accent);
    color: #fff;
  }
  .btn.danger {
    border-color: var(--wc-bad);
    color: var(--wc-bad);
  }
  .btn.quiet {
    border-color: var(--wc-line);
    color: inherit;
  }
  .chip {
    border: 1px solid var(--wc-line);
    background: transparent;
    border-radius: 999px;
    padding: 8px 14px;
    min-height: 44px;
    font-size: 13px;
    font-weight: 600;
  }
  .chip[aria-pressed="true"] {
    background: var(--wc-accent);
    border-color: var(--wc-accent);
    color: #fff;
  }
  .pill {
    font-size: 12px;
    font-weight: 700;
    border-radius: 999px;
    padding: 3px 10px;
    background: color-mix(in srgb, var(--wc-muted) 16%, transparent);
    color: var(--wc-muted);
    white-space: nowrap;
  }
  .pill.ok {
    background: color-mix(in srgb, var(--wc-ok) 16%, transparent);
    color: var(--wc-ok);
  }
  .pill.wait {
    background: color-mix(in srgb, var(--wc-wait) 16%, transparent);
    color: var(--wc-wait);
  }
  .pill.bad {
    background: color-mix(in srgb, var(--wc-bad) 16%, transparent);
    color: var(--wc-bad);
  }
  .switch {
    display: flex;
    align-items: center;
    gap: 12px;
    text-align: left;
    border: 0;
    background: none;
    padding: 2px 0;
    min-height: 44px;
    width: 100%;
  }
  .track {
    flex: none;
    width: 44px;
    height: 26px;
    border-radius: 13px;
    background: color-mix(in srgb, var(--wc-muted) 45%, transparent);
    position: relative;
  }
  .track::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #fff;
    transition: left 0.12s;
  }
  .switch[aria-checked="true"] .track {
    background: var(--wc-accent);
  }
  .switch[aria-checked="true"] .track::after {
    left: 21px;
  }
  .switch .txt {
    display: flex;
    flex-direction: column;
  }
  input[type="text"],
  input[type="time"],
  select {
    font: inherit;
    min-height: 44px;
    padding: 8px 12px;
    border-radius: 10px;
    border: 1px solid var(--wc-line);
    background: var(--wc-card);
    color: inherit;
    width: 100%;
  }
  label.field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 14px;
    font-weight: 600;
  }
  .toast {
    position: fixed;
    left: 50%;
    bottom: calc(env(safe-area-inset-bottom) + 84px);
    transform: translateX(-50%);
    background: #1d2327;
    color: #fff;
    padding: 12px 20px;
    border-radius: 12px;
    font-size: 14px;
    z-index: 10;
  }
  .banner {
    padding: 12px 16px;
    border-radius: 12px;
    font-size: 14px;
    line-height: 1.45;
    background: color-mix(in srgb, var(--wc-accent) 12%, transparent);
  }
  .banner.wait {
    background: color-mix(in srgb, var(--wc-wait) 16%, transparent);
  }
`;var ft=Vs(rr(),1);var da=3,fa=3e4,pa=500,ei=class{constructor(s,r){this.opts=r;this.entries=new Map;this.opacity=r.opacity,this.map=ft.map(s).setView([r.lat,r.lon],r.zoom),ft.tileLayer("https://sgx.geodatenzentrum.de/wmts_basemapde/tile/1.0.0/de_basemapde_web_raster_farbe/default/GLOBAL_WEBMERCATOR/{z}/{y}/{x}.png",{maxZoom:14,attribution:`© GeoBasis-DE / BKG (${new Date().getFullYear()}) CC BY 4.0`,className:"base"}).addTo(this.map),ft.circleMarker([r.lat,r.lon],{radius:7,color:"#fff",weight:2,fillColor:"#1f6f8b",fillOpacity:1}).addTo(this.map),this.map.attributionControl.addAttribution("Radar: © Deutscher Wetterdienst"),this.map.on("moveend resize",()=>{window.clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.reload(),300)})}resize(){this.map.invalidateSize()}setFrames(s){this.reset(s)}show(s){this.wanted=s,this.reveal(),this.pump()}state(s){return this.entries.get(s)?.state??"wait"}count(s){return[...this.entries.values()].filter(r=>r.state===s).length}setOpacity(s){this.opacity=s,this.visible?.setOpacity(s)}destroy(){window.clearTimeout(this.timer),this.entries.clear(),this.map.remove()}reload(){this.reset([...this.entries.keys()]),this.pump()}reset(s){for(let r of this.entries.values())r.overlay&&r.overlay!==this.visible&&r.overlay.remove();this.entries=new Map(s.map(r=>[r,{state:"wait"}]))}pump(){let s=this.wanted===void 0?void 0:this.entries.get(this.wanted)?.state,r=(s==="wait"||s==="loading"?1:da)-this.count("loading");if(r<=0)return;let h=[...this.entries].filter(([,u])=>u.state==="wait");h.sort(([u],[p])=>+(p===this.wanted)-+(u===this.wanted));for(let[u,p]of h){if(r--<=0)break;this.fetch(u,p)}}fetch(s,r){let h=this.map.getBounds().pad(.25),u=this.map.getSize().multiplyBy(1.5),p=ft.CRS.EPSG3857.project(h.getSouthWest()),d=ft.CRS.EPSG3857.project(h.getNorthEast()),y={west:p.x,south:p.y,east:d.x,north:d.y},g=(d.x-p.x)*Math.cos(this.map.getCenter().lat*Math.PI/180),v=u.multiplyBy(Math.min(1,g/pa/u.x));r.state="loading";let k=ft.imageOverlay(er(this.opts.wms,this.opts.layer,y,v.x,v.y,s),h,{opacity:0});r.overlay=k;let E=window.setTimeout(()=>N("failed"),fa),N=C=>{window.clearTimeout(E),!(this.entries.get(s)!==r||r.state!=="loading")&&(r.state=C,C==="failed"&&k.remove(),this.reveal(),this.pump(),this.opts.onChange())};k.on("load",()=>N("ready")),k.on("error",()=>N("failed")),k.addTo(this.map)}reveal(){let s=this.wanted===void 0?void 0:this.entries.get(this.wanted);if(s?.state!=="ready"||!s.overlay||s.overlay===this.visible)return;let r=this.visible;this.visible=s.overlay,this.visible.setOpacity(this.opacity),r&&([...this.entries.values()].some(h=>h.overlay===r)?r.setOpacity(0):r.remove())}};var ni=new Set(["rainy","pouring","lightning-rainy","snowy-rainy","hail"]),lr=new Set(["snowy","snowy-rainy"]),Jt=new Set(["lightning","lightning-rainy"]),Te=new Set(["sunny","clear-night"]),sr="M9 24a6 6 0 0 1-.6-12A8.5 8.5 0 0 1 24.600 10.500 6.800 6.800 0 0 1 24 24z",rn=(l,s)=>D`<path d="M${l} ${s}l-1.300 3.800" stroke="#4a9fe0" stroke-width="1.900" stroke-linecap="round"/>`,sn=(l,s)=>D`<circle cx=${l} cy=${s} r="1.300" fill="#8fc3e8"/>`;function ln(l="cloudy",s=!1){let r=l,h=s||r==="clear-night",u=(d,y,g)=>h?D`<path d="M${d+g*.35} ${y-g}a${g} ${g} 0 1 0 ${g*.75} ${g*1.35}a${g*.85} ${g*.85} 0 0 1 ${-g*.75} ${-g*1.35}z" fill="#8fa3c8"/>`:D`<circle cx=${d} cy=${y} r=${g} fill="#f7b733"/>`,p;return Te.has(r)?p=D`${u(16,16,8)}${h?P:[0,45,90,135,180,225,270,315].map(d=>D`<path d="M16 2.500v3" transform="rotate(${d} 16 16)" stroke="#f7b733" stroke-width="2.200" stroke-linecap="round"/>`)}`:r==="fog"?p=D`${[10,16,22].map((d,y)=>D`<path d="M${5+y*2} ${d}h${20-y*2}" stroke="#a9b3bb" stroke-width="2.600" stroke-linecap="round"/>`)}`:r==="windy"||r==="windy-variant"?p=D`<path d="M4 12h15a3.500 3.500 0 1 0-3.500-3.500M4 17h21a3.500 3.500 0 1 1-3.500 3.500M4 22h10a3 3 0 1 1-3 3" fill="none" stroke="#8b9aa6" stroke-width="2.200" stroke-linecap="round"/>`:p=D`
      ${r==="partlycloudy"?u(22,10,6.5):D`<path d=${sr} fill="#bcc5cc" transform="translate(7 -2) scale(.82)"/>`}
      <path d=${sr} fill="#dfe5e9" stroke="#c9d1d7" stroke-width=".6" transform="translate(-1 1) scale(.95)"/>
      ${Jt.has(r)?D`<path d="M16 21l-4 6h3.500l-1.500 5 5.500-7H16l2-4z" fill="#f5a623"/>`:P}
      ${ni.has(r)?D`${rn(9,26.5)}${Jt.has(r)?P:rn(15.5,26.5)}${rn(22,26.5)}`:P}
      ${lr.has(r)?D`${sn(12,30)}${sn(18.5,30)}${r==="snowy"?sn(15,26.8):P}`:P}`,b`<svg class="wi" viewBox="0 0 32 34" aria-hidden="true">${p}</svg>`}function ma(l,s){return s?Te.has(l)||l==="partlycloudy"?["#14234a","#4a6291"]:["#222f45","#56657c"]:Te.has(l)?["#4aa3df","#d3ecf7"]:l==="partlycloudy"||l.startsWith("windy")?["#6bb0dc","#dcebf2"]:Jt.has(l)?["#4b5a6b","#a0a9b3"]:ni.has(l)?["#6f92a5","#c3d3da"]:["#93abba","#dde5e9"]}var ar=Array.from({length:34},(l,s)=>({x:Math.round(s*.618%1*400),delay:(s*s*29+s*13)%101/101})),ii=(l,s,r,h)=>D`<g transform="translate(${l} ${s}) scale(${r})">
  <rect x="-1.500" y="-6" width="3" height="8" fill="#5b4636"/>
  <path d="M0-46L10-28H5L13-16H7L16-4H-16L-7-16H-13L-5-28H-10Z" fill=${h}/></g>`,an=(l,s,r,h)=>D`<path
  d="M14 30a14 14 0 0 1 0-28 20 20 0 0 1 37-4 16 16 0 0 1 24 13 10 10 0 0 1 0 19z"
  transform="translate(${l} ${s}) scale(${r})" fill=${h}/>`;function hr(l="cloudy",s=!1){let r=l,h=s||r==="clear-night",[u,p]=ma(r,h),d=lr.has(r),y=d?["#dfe8ee","#f3f7fa"]:h?["#24443f","#1c3631"]:["#8dbb86","#6fa66c"],g=d?"#5d8078":h?"#16302c":"#2f6b57",v=h?"#6c7a90":Jt.has(r)?"#7f8a96":"#f2f6f8",k=Te.has(r)||r==="partlycloudy",E=!Te.has(r)&&r!=="fog",N=r==="pouring"||r==="hail",C=ar.slice(0,N?34:22);return b`<svg class="scene" viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="wc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color=${u} /><stop offset="1" stop-color=${p} /></linearGradient>
    </defs>
    <rect width="400" height="150" fill="url(#wc-sky)" />
    ${h&&k?ar.slice(0,18).map((j,nt)=>D`<circle cx=${j.x} cy=${6+(nt*nt*17+nt*5)%61} r=${nt%3?.8:1.3} fill="#fff" opacity=".8"/>`):P}
    ${k?h?D`<path d="M100 18a20 20 0 1 0 17 28 16 16 0 0 1-17-28z" fill="#f4ecd0"/>`:D`<circle cx="100" cy="40" r="30" fill="#ffe08a" opacity=".45"/><circle cx="100" cy="40" r="19" fill="#ffd255"/>`:P}
    ${E?D`<g class="drift" opacity=".92">${an(20,22,.95,v)}${an(150,14,.7,v)}${an(275,26,1.05,v)}</g>`:P}
    <path d="M0 96Q70 74 150 90T300 84T400 92V150H0Z" fill=${y[0]} />
    ${[18,34,47,66,82,128,142,251,268,289,306,352,371,388].map((j,nt)=>ii(j,95-nt*5%7,.42+nt%3*.07,g))}
    <path d="M0 106Q100 97 210 103T400 101V150H0Z" fill=${h?"#2f466b":p} />
    <path d="M60 113h52M150 109h34M250 116h60M190 122h40" stroke="#fff" stroke-width="1.200" stroke-linecap="round" opacity=".45" />
    <path d="M0 130Q90 112 200 128T400 122V150H0Z" fill=${y[1]} />
    <g transform="translate(92 121)">
      <rect x="-15" y="-15" width="30" height="17" fill="#b4533f" /><path d="M-19-14L0-28L19-14Z" fill=${d?"#fff":"#5a3a34"} />
      <rect x="-9" y="-10" width="7" height="7" fill=${h||ni.has(r)||Jt.has(r)?"#ffd978":"#e9f2f6"} /><rect x="3" y="-10" width="6" height="12" fill="#4b2f2a" />
    </g>
    <path d="M132 122h44M138 122v7M154 122v7M170 122v7" stroke="#7b5b45" stroke-width="2.600" stroke-linecap="round" />
    ${ii(18,134,.95,g)}${ii(334,136,.9,g)}${ii(366,138,1.15,g)}
    ${ni.has(r)?C.map(j=>D`<path class="fall" style="animation-delay:-${j.delay}s" d="M${j.x} -14l-2.500 9" stroke="#e6f3fb" stroke-width="1.600" stroke-linecap="round" opacity=".85"/>`):P}
    ${d?C.map((j,nt)=>D`<circle class="fall slow" style="animation-delay:-${j.delay*6}s" cx=${j.x} cy="-6" r=${1.4+nt%3*.5} fill="#fff"/>`):P}
    ${Jt.has(r)?D`<path class="flash" d="M196 30l-13 24h10l-6 22 20-29h-11l8-17z" fill="#ffe27a"/>`:P}
    ${r==="fog"?[60,84,108].map((j,nt)=>D`<rect class="drift soft" x="-40" y=${j} width="480" height="14" rx="7" fill="#fff" opacity=${.55-nt*.1}/>`):P}
  </svg>`}var ur=It`
  .wi {
    width: 100%;
    height: 100%;
    display: block;
    overflow: visible;
  }
  .banner-scene {
    position: relative;
    height: 170px;
    margin: -20px -20px 0;
    border-radius: 15px 15px 0 0;
    overflow: hidden;
  }
  @media (min-width: 700px) {
    .banner-scene {
      height: 260px;
    }
  }
  .scene {
    width: 100%;
    height: 100%;
    display: block;
  }
  .banner-scene .over {
    position: absolute;
    top: 16px;
    right: 16px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 8px;
  }
  .banner-scene .over span {
    border-radius: 999px;
    background: rgb(30 42 52 / 58%);
    color: #fff;
    padding: 5px 16px;
    font-size: 17px;
  }
  .banner-scene .over .big {
    padding: 6px 18px;
    font-size: 36px;
    font-weight: 700;
    line-height: 1.15;
  }
  .fall {
    animation: wc-fall 1s linear infinite;
  }
  .fall.slow {
    animation-duration: 6s;
  }
  .drift {
    animation: wc-drift 24s ease-in-out infinite alternate;
  }
  .soft {
    filter: blur(5px);
  }
  .flash {
    animation: wc-flash 5s linear infinite;
  }
  @keyframes wc-fall {
    to {
      transform: translate(-10px, 175px);
    }
  }
  @keyframes wc-drift {
    to {
      transform: translateX(22px);
    }
  }
  @keyframes wc-flash {
    0%,
    88%,
    94% {
      opacity: 0;
    }
    90%,
    97% {
      opacity: 1;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .fall,
    .drift,
    .flash {
      animation-play-state: paused;
    }
    .flash {
      animation: none;
    }
  }
`;var cr=It`
  .stack {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .label {
    font-size: 14px;
    font-weight: 600;
  }
  .hero {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px 28px;
  }
  .facts {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 22px;
    font-size: 14px;
    color: var(--wc-muted);
  }
  .headline {
    font-size: 22px;
    font-weight: 650;
  }
  .bars {
    display: flex;
    align-items: flex-end;
    gap: 6px;
    height: 90px;
    padding-top: 6px;
  }
  .bars .col {
    flex: 1;
    min-width: 12px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: stretch;
    height: 100%;
  }
  .bars .col span.b {
    border-radius: 4px 4px 0 0;
    background: var(--wc-accent);
    min-height: 3px;
  }
  .bars .col.dry span.b {
    background: color-mix(in srgb, var(--wc-muted) 35%, transparent);
  }
  .bars .col.fc span.b {
    opacity: 0.6;
  }
  .axis {
    display: flex;
    gap: 6px;
    font-size: 11px;
    color: var(--wc-muted);
  }
  .axis span {
    flex: 1;
    min-width: 12px;
    text-align: center;
    white-space: nowrap;
    overflow: visible;
  }
  .warn {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 14px 16px;
    border-radius: 12px;
    border: 1px solid var(--wc-line);
    border-left-width: 6px;
  }
  .warn.bad {
    border-left-color: var(--wc-bad);
  }
  .warn.wait {
    border-left-color: var(--wc-wait);
  }
  .warn.muted {
    border-left-color: var(--wc-muted);
  }
  .warn .head {
    font-weight: 650;
    font-size: 15px;
  }
  .warn details summary {
    cursor: pointer;
    color: var(--wc-accent);
    font-size: 13px;
    min-height: 32px;
  }
  .warn p {
    margin: 6px 0 0;
    font-size: 14px;
    line-height: 1.5;
  }
  .mapwrap {
    position: relative;
  }
  .map {
    height: min(62vh, 560px);
    min-height: 340px;
    border-radius: 12px;
    overflow: hidden;
    background: color-mix(in srgb, var(--wc-muted) 12%, transparent);
    z-index: 0;
  }
  .windy {
    width: 100%;
    height: min(70vh, 640px);
    min-height: 400px;
    border: 0;
    border-radius: 12px;
  }
  .card > nav.tabs {
    align-self: flex-start;
  }
  .controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 16px;
  }
  .opacity {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1 1 100%;
    max-width: 420px;
    font-size: 14px;
    color: var(--wc-muted);
  }
  .opacity output {
    min-width: 44px;
    text-align: right;
  }
  .controls input[type="range"] {
    flex: 1 1 200px;
    min-width: 0;
    min-height: 44px;
    accent-color: var(--wc-accent);
  }
  .stamp {
    min-width: 150px;
    font-weight: 650;
    font-size: 15px;
  }
  .stamp .tag {
    font-weight: 600;
    font-size: 12px;
    margin-left: 6px;
    color: var(--wc-accent);
  }
  .leaflet-tile-pane .base {
    filter: grayscale(0.65) brightness(1.05);
  }
  .fc-card hr {
    width: 100%;
    margin: 4px 0;
    border: 0;
    border-top: 1px solid var(--wc-line);
  }
  .fc-days,
  .fc-hours {
    display: flex;
    overflow-x: auto;
    margin: 0 -12px;
    scroll-snap-type: x proximity;
    scrollbar-width: none;
  }
  .fc-days::-webkit-scrollbar,
  .fc-hours::-webkit-scrollbar {
    display: none;
  }
  .fc-day,
  .fc-hour {
    flex: 1 0 20%;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    scroll-snap-align: start;
    font-size: 16px;
  }
  .fc-hour {
    flex-basis: 12.5%;
    font-size: 15px;
  }
  @media (min-width: 700px) {
    .fc-day {
      flex-basis: 10%;
    }
    .fc-hour {
      flex-basis: 5.5%;
    }
  }
  .fc-day strong,
  .fc-hour strong {
    font-weight: 700;
  }
  .fc-day .date,
  .fc-day .low {
    color: var(--wc-muted);
  }
  .fc-day .date {
    font-size: 14px;
    margin-top: -4px;
  }
  .fc-day .low {
    font-weight: 600;
  }
  .fc-day .ic {
    width: 40px;
    height: 42px;
  }
  .fc-hour .ic {
    width: 26px;
    height: 28px;
  }
  .range {
    position: relative;
    width: 8px;
    height: 54px;
    border-radius: 4px;
    background: color-mix(in srgb, var(--wc-muted) 18%, transparent);
  }
  .range i {
    position: absolute;
    left: 0;
    right: 0;
    border-radius: 4px;
    background: var(--wc-muted);
  }
  .fc-hour .name {
    min-height: 26px;
    line-height: 26px;
  }
  .fc-hour .pill-day {
    padding: 0 8px;
    border-radius: 999px;
    background: #2f7fd6;
    color: #fff;
    font-size: 14px;
    font-weight: 700;
  }
  .curve {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    margin-bottom: 18px;
  }
  .mm {
    position: relative;
    width: 82%;
    max-width: 56px;
    height: 22px;
    border-radius: 5px;
    overflow: hidden;
    text-align: center;
    font-size: 14px;
    line-height: 22px;
    color: var(--wc-rain);
  }
  .mm i {
    position: absolute;
    inset: auto 0 0;
    background: color-mix(in srgb, #4a9fe0 26%, transparent);
  }
  .mm b {
    position: relative;
    font-weight: 500;
  }
  .mm.none {
    opacity: 0.6;
  }
  .prob {
    font-size: 13px;
    color: var(--wc-rain);
  }
  .grid2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 14px 20px;
  }
  .cells {
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-height: 220px;
    overflow: auto;
  }
  .cell {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    padding: 8px 12px;
    border-radius: 10px;
    border: 1px solid var(--wc-line);
    background: none;
    min-height: 44px;
    text-align: left;
    font-size: 14px;
  }
  .row2 {
    display: flex;
    gap: 8px;
  }
  .empty {
    color: var(--wc-muted);
    font-size: 14px;
    padding: 6px 0;
  }
  .errors {
    font-size: 13px;
    color: var(--wc-muted);
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
`;var dr="weather_center_radar_source";function _a(){try{return localStorage.getItem(dr)==="windy"?"windy":"dwd"}catch{return"dwd"}}var K=class extends zt{constructor(){super(...arguments);this.narrow=!1;this.tab="overview";this.toast="";this.error="";this.frameIndex=0;this.playing=!1;this.opacity=70;this.cells=null;this.cellQuery="";this.busy=!1;this.source=_a();this.started=!1;this.mapKey="";this.frames=[]}updated(){this.hass&&!this.started&&(this.started=!0,this.load(),this.hass.connection.subscribeEvents(()=>{this.load()},"weather_center_updated").then(r=>this.unsub=r)),this.syncMap()}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),this.started=!1,this.stop(),this.destroyMap()}async call(r){try{return this.error="",await this.hass.callWS(r)}catch(h){this.error=h.message??"Unbekannter Fehler";return}}async load(){let r=await this.call({type:"weather_center/get"});r&&(this.data=r)}say(r){this.toast=r,window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toast="",2600)}async save(r,h="Gespeichert"){let u=await this.call({type:"weather_center/save_settings",settings:r});u&&(this.data=u,this.say(h))}async refresh(){this.busy=!0;let r=await this.call({type:"weather_center/refresh"});this.busy=!1,r&&(this.data=r,this.say("Aktualisiert"))}syncMap(){let r=this.renderRoot.querySelector(".map"),h=this.data;if(this.tab!=="radar"||!r||!h){this.destroyMap();return}let u=h.radar,p=`${u.layer}|${u.lat}|${u.lon}|${u.zoom}|${u.wms}`,d=!this.map||this.mapKey!==p;(!this.map||d)&&(this.destroyMap(),this.map=new ei(r,{lat:u.lat,lon:u.lon,zoom:u.zoom,wms:u.wms,layer:u.layer,opacity:this.opacity/100,onChange:()=>this.requestUpdate()}),this.frames=[],this.mapKey=p,window.setTimeout(()=>this.map?.resize(),50));let y=Go(u.times,Date.now()),g=y.map(v=>v.iso).join()!==this.frames.map(v=>v.iso).join();this.frames=y,(g||d)&&this.map.setFrames(y.length?y.map(v=>v.iso):[""]),g&&(this.frameIndex=Math.min(Math.max(Ko(y),0),Math.max(y.length-1,0)),this.requestUpdate()),this.map.show(this.frames[this.frameIndex]?.iso??"")}destroyMap(){this.map&&(this.map?.destroy(),this.map=void 0,this.mapKey="",this.stop())}togglePlay(){if(this.playing)return this.stop();this.playing=!0,this.timer=window.setInterval(()=>{let r=this.frames.length;for(let h=1;h<r;h++){let u=(this.frameIndex+h)%r,p=this.map?.state(this.frames[u].iso);if(p!=="failed"){p==="ready"&&(this.frameIndex=u);return}}},700)}stop(){window.clearInterval(this.timer),this.timer=void 0,this.playing=!1}render(){let r=this.data;return b`
      <div class="topbar">
        ${this.narrow||this.hass?.dockedSidebar==="always_hidden"?b`<button class="icon-btn menu" aria-label="Menü öffnen" @click=${()=>this.toggleMenu()}><ha-icon icon="mdi:menu"></ha-icon></button>`:P}
        <h1>Wetter</h1>
        ${this.narrow?P:b`<nav class="tabs" aria-label="Bereiche">${this.navButtons()}</nav>`}
        <button
          class="icon-btn"
          aria-label="Einstellungen"
          aria-current=${this.tab==="settings"?"page":"false"}
          @click=${()=>this.go("settings")}
        >
          <ha-icon icon="mdi:cog"></ha-icon>
        </button>
      </div>
      <main class="page ${this.tab==="radar"?"wide":""}">
        ${this.error?b`<div class="banner wait" role="alert">${this.error}</div>`:P}
        ${r?this.body(r):b`<div class="sub">Lädt …</div>`}
      </main>
      ${this.narrow?b`<nav class="tabbar" aria-label="Bereiche">${this.navButtons()}</nav>`:P}
      ${this.toast?b`<div class="toast" role="status">${this.toast}</div>`:P}
    `}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}pickSource(r){this.source=r;try{localStorage.setItem(dr,r)}catch{}}sourceTabs(){let r=(h,u)=>b`<button aria-current=${this.source===h?"page":"false"} @click=${()=>this.pickSource(h)}>${u}</button>`;return b`<nav class="tabs" aria-label="Radarquelle">${r("dwd","DWD")}${r("windy","Windy")}</nav>`}navButtons(){return[["overview","Übersicht","mdi:weather-partly-cloudy"],["radar","Radar","mdi:radar"],["forecast","Vorhersage","mdi:calendar-week"]].map(([h,u,p])=>b`<button aria-current=${this.tab===h?"page":"false"} @click=${()=>this.go(h)}>
        <span class="nav-icon"><ha-icon icon=${p}></ha-icon></span><span>${u}</span>
      </button>`)}go(r){this.tab=r,window.scrollTo(0,0)}body(r){return this.tab==="radar"?this.radarView(r):this.tab==="forecast"?this.forecastView(r):this.tab==="settings"?this.settingsView(r):this.overviewView(r)}overviewView(r){return b`<div class="stack">
      ${this.currentCard(r)} ${this.rainCard(r)} ${this.warningsCard(r)} ${this.errorsCard(r)}
    </div>`}currentCard(r){let h=r.weather;if(!h.condition)return b`<section class="card">
        <h2>Aktuell</h2>
        <div class="empty">${r.errors.weather??"Keine Wetterentität gewählt."}</div>
        <div><button class="btn primary" @click=${()=>this.go("settings")}>Wetterentität wählen</button></div>
      </section>`;let u=h.temperature_unit??"°C",p=h.wind_speed_unit??"km/h",d=jo(h.wind_bearing);return b`<section class="card">
      ${this.scene(r)}
      <div class="hero">
        <div>
          <div class="facts">
            ${h.humidity!==void 0?b`<span>Luftfeuchte ${Math.round(h.humidity)} %</span>`:P}
            ${h.wind_speed!==void 0?b`<span>Wind ${Math.round(h.wind_speed)} ${p}${d?` ${d}`:""}</span>`:P}
            ${h.pressure!==void 0?b`<span>${Math.round(h.pressure)} ${h.pressure_unit??"hPa"}</span>`:P}
            ${h.apparent_temperature!==void 0?b`<span>gefühlt ${Le(h.apparent_temperature,u)}</span>`:P}
          </div>
          <span class="small">${h.name??""}</span>
        </div>
      </div>
    </section>`}rainCard(r){let h=r.settings,u=r.series;return b`<section class="card">
      <h2>Regen am Standort</h2>
      <div class="headline">${Uo(r.rain,h.rain_horizon)}</div>
      ${r.rain.mmh!==null&&r.rain.mmh!==void 0?b`<span class="small"
            >Jetzt: ${r.rain.label}${r.rain.mmh?` (${r.rain.mmh.toFixed(1)} mm/h)`:""}${r.rain.peak_mmh&&r.rain.peak_mmh>(r.rain.mmh??0)?`, Spitze bis ${r.rain.peak_mmh.toFixed(1)} mm/h`:""}</span
          >`:P}
      ${u.length>1&&u.some(p=>p.mmh>0)?b`<div class="bars" role="img" aria-label="Regenstärke im Zeitverlauf">
              ${u.map(p=>b`<div class="col ${p.mmh>=h.rain_threshold?"":"dry"} ${Date.parse(p.time)>Date.now()?"fc":""}">
                  <span class="b" style="height:${Yo(p.mmh)||3}%" title="${Dt(p.time)}: ${p.mmh} mm/h"></span>
                </div>`)}
            </div>
            <div class="axis">${u.map((p,d)=>b`<span>${d%2===0?Dt(p.time):""}</span>`)}</div>`:r.errors.radar?b`<div class="empty">Radar nicht erreichbar: ${r.errors.radar}</div>`:P}
    </section>`}warningsCard(r){let h=Vo(r.warnings);return b`<section class="card">
      <h2>Warnungen</h2>
      ${r.settings.warncell_id?h.length?h.map(u=>b`<div class="warn ${en(u.level)}">
                <span class="head">${u.headline||u.event}</span>
                <div class="pills">
                  <span class="pill ${en(u.level)}">${tn[u.level]??""}</span>
                  <span class="pill">${u.active?"gilt jetzt":`ab ${nn(u.onset)}`}</span>
                  ${u.expires?b`<span class="pill">bis ${nn(u.expires)}</span>`:P}
                </div>
                ${u.description||u.instruction?b`<details>
                      <summary>Details</summary>
                      ${u.description?b`<p>${u.description}</p>`:P}
                      ${u.instruction?b`<p>${u.instruction}</p>`:P}
                    </details>`:P}
              </div>`):b`<div class="empty">Keine Warnung für deinen Ort.</div>`:b`<div class="empty">Noch keine Warnzelle gewählt.</div>
            <div><button class="btn primary" @click=${()=>this.go("settings")}>Ort für Warnungen wählen</button></div>`}
    </section>`}errorsCard(r){let h=Object.keys(r.errors).filter(u=>!(u==="warnings"&&!r.settings.warncell_id)&&!(u==="weather"&&!r.weather.condition));return h.length?b`<div class="errors" role="status">
      ${h.map(u=>b`<span>Hinweis (${u}): ${r.errors[u]}</span>`)}
    </div>`:P}radarView(r){if(this.source==="windy")return b`<section class="card">
        ${this.sourceTabs()}
        <iframe class="windy" title="Regenradar von Windy" src=${ir(r.radar.lat,r.radar.lon,r.radar.zoom)}></iframe>
        <span class="small">Quelle: Windy.com. Der Kartenausschnitt wird dafür an Windy übertragen.</span>
      </section>`;let h=this.frames.length||1,u=this.map?.count("failed")??0,p=(this.map?.count("wait")??0)+(this.map?.count("loading")??0),d=this.frames[this.frameIndex],y=this.frames.length>0;return b`<section class="card">
      ${this.sourceTabs()}
      ${u===h?b`<div class="banner wait" role="alert">Der DWD liefert gerade keine Radarbilder. Oben kannst du auf Windy umschalten.</div>`:P}
      <div class="mapwrap"><div class="map" role="application" aria-label="Regenradar"></div></div>
      <div class="controls">
        <button class="btn primary" @click=${()=>this.togglePlay()} ?disabled=${!y}>${this.playing?"Pause":"Abspielen"}</button>
        <span class="stamp"
          >${d?b`${Dt(d.iso)} Uhr<span class="tag">${d.forecast?"Vorhersage":"gemessen"}</span>`:"neuester Stand"}</span
        >
        <input
          type="range"
          min="0"
          max=${Math.max(this.frames.length-1,0)}
          .value=${String(this.frameIndex)}
          ?disabled=${!y}
          aria-label="Zeitpunkt"
          @input=${g=>{this.stop(),this.frameIndex=Number(g.target.value)}}
        />
        <label class="opacity"
          ><span>Deckkraft</span>
          <input
            type="range"
            min="20"
            max="100"
            .value=${String(this.opacity)}
            @input=${g=>{this.opacity=Number(g.target.value),this.map?.setOpacity(this.opacity/100)}}
          /><output>${this.opacity} %</output></label
        >
      </div>
      <span class="small"
        >Ebene: ${r.radar.layer}. ${p?`Lädt noch ${p} von ${h} Bildern.`:u&&u<h?`${u} von ${h} Bildern fehlen.`:""}
        ${y?"":"Der Dienst meldet keine Zeitangaben, die Karte zeigt nur den neuesten Stand."}
        Quelle: Deutscher Wetterdienst.</span
      >
    </section>`}get night(){return this.hass?.states["sun.sun"]?.state==="below_horizon"}scene(r){let h=r.weather;if(!h.condition)return P;let u=h.temperature;return b`<div class="banner-scene">
      ${hr(h.condition,this.night)}
      <div class="over">
        ${u==null?P:b`<span class="big">${u.toFixed(1).replace(".",",")} ${h.temperature_unit??"°C"}</span>`}
        <span class="cond">${Qe(h.condition)}</span>
      </div>
    </div>`}rainCell(r,h){return b`<span class="mm ${r?"":"none"}" title="Niederschlag in mm"
      ><i style="height:${Qo(r,h)}%"></i><b>${tr(r)}</b></span
    >`}forecastView(r){let h=r.weather.temperature_unit??"°C",u=r.hourly.slice(0,48),p=u.map(v=>v.temperature).filter(v=>typeof v=="number"),d=Math.max(...p),y=Math.max(d-Math.min(...p),1),g="";return b`<section class="card fc-card">
      ${this.scene(r)}
      ${r.daily.length?b`<div class="fc-days" role="list" aria-label="Nächste Tage" tabindex="0">
            ${r.daily.map(v=>{let k=on(v.datetime),E=Jo(r.daily,v);return b`<div class="fc-day" role="listitem">
                <span class="name">${k.name}</span><span class="date">${k.date}</span>
                <span class="ic" role="img" aria-label=${Qe(v.condition)}>${ln(v.condition)}</span>
                <strong>${Le(v.temperature,h)}</strong>
                <span class="range">${E?b`<i style="top:${E.top}%;height:${E.height}%"></i>`:P}</span>
                <span class="low">${Le(v.templow,h)}</span>
                ${this.rainCell(v.precipitation,5)}
              </div>`})}
          </div>`:b`<div class="empty">Die Wetterentität liefert keine Tagesvorhersage.</div>`}
      <hr />
      ${u.length?b`<div class="fc-hours" role="list" aria-label="Stündlich" tabindex="0">
            ${u.map(v=>{let k=on(v.datetime).name,E=k!==g;g=k;let N=typeof v.temperature=="number"?(d-v.temperature)/y*16:0;return b`<div class="fc-hour" role="listitem">
                <span class="name ${E?"pill-day":""}" title=${Dt(v.datetime)}>${E?k:Dt(v.datetime).slice(0,2)}</span>
                <span class="curve" style="transform:translateY(${N}px)">
                  <span class="ic" role="img" aria-label=${Qe(v.condition)}>${ln(v.condition,this.isNight(v.datetime))}</span>
                  <strong>${Le(v.temperature,h)}</strong>
                </span>
                ${this.rainCell(v.precipitation,1)}
                <span class="prob">${typeof v.precipitation_probability=="number"?`${Math.round(v.precipitation_probability)}%`:""}</span>
              </div>`})}
          </div>`:b`<div class="empty">Die Wetterentität liefert keine stündliche Vorhersage.</div>`}
      <span class="small">Blau: Niederschlag in mm, bei den Stunden darunter die Regenwahrscheinlichkeit. Zum Weiterblättern wischen.</span>
    </section>`}isNight(r){let h=this.hass?.states["sun.sun"]?.attributes,u=g=>{let v=new Date(String(g??""));return Number.isNaN(v.getTime())?null:v.getHours()*60+v.getMinutes()},[p,d,y]=[u(r),u(h?.next_rising),u(h?.next_setting)];return p!==null&&d!==null&&y!==null&&(p<d||p>=y)}settingsView(r){let h=r.settings,u=Object.keys(this.hass?.states??{}).filter(d=>d.startsWith("weather.")).sort(),p=r.layers.some(d=>d.name===h.radar_layer);return b`<div class="stack">
      <section class="card">
        <h2>Wetter und Ort</h2>
        <div class="grid2">
          <label class="field"
            >Wetterentität
            <select @change=${d=>{this.save({weather_entity:d.target.value})}}>
              <option value="" ?selected=${!h.weather_entity}>– keine –</option>
              ${u.map(d=>b`<option value=${d} ?selected=${d===h.weather_entity}>${this.hass?.states[d]?.attributes.friendly_name??d} (${d})</option>`)}
            </select></label
          >
          ${this.numField("Breitengrad",h.latitude,-90,90,d=>{this.save({latitude:d})})}
          ${this.numField("Längengrad",h.longitude,-180,180,d=>{this.save({longitude:d})})}
          ${this.numField("Kartenzoom (5–11)",h.map_zoom,5,11,d=>{this.save({map_zoom:Math.round(d)})})}
        </div>
        <span class="small">Standard ist der Standort aus den Home-Assistant-Einstellungen.</span>
      </section>
      <section class="card">
        <h2>Regenradar</h2>
        <div class="grid2">
          <label class="field"
            >Radar-Ebene
            <select @change=${d=>{this.save({radar_layer:d.target.value})}}>
              ${p?P:b`<option value=${h.radar_layer} selected>${h.radar_layer}</option>`}
              ${r.layers.map(d=>b`<option value=${d.name} ?selected=${d.name===h.radar_layer}>${d.title} (${d.name})</option>`)}
            </select></label
          >
          ${this.numField("Regen ab (mm/h)",h.rain_threshold,.01,5,d=>{this.save({rain_threshold:d})})}
          ${this.numField("„Regen erwartet“ innerhalb (Min.)",h.rain_horizon,10,120,d=>{this.save({rain_horizon:Math.round(d)})})}
          ${this.numField("Faktor auf die Werte (nur falls nicht mm/h)",h.value_scale,.001,1e3,d=>{this.save({value_scale:d})})}
        </div>
        ${r.layers.length?P:b`<span class="small">Die Ebenenliste konnte noch nicht geladen werden${r.errors.caps?`: ${r.errors.caps}`:""}.</span>`}
        ${this.toggle("Vorschau mitrechnen","Fragt auch die kommenden zwei Stunden ab (für „Regen in x Minuten“)",h.nowcast,d=>{this.save({nowcast:d})})}
        <div><button class="btn quiet" ?disabled=${this.busy} @click=${()=>{this.refresh()}}>Jetzt aktualisieren</button></div>
      </section>
      <section class="card">
        <h2>Warnungen</h2>
        <span class="small">Aktuelle Warnzelle: <strong>${h.warncell_id||"keine"}</strong></span>
        <div class="row2">
          <input
            type="text"
            placeholder="Ort suchen, z. B. Köpenick"
            aria-label="Ort für Warnungen suchen"
            .value=${this.cellQuery}
            @input=${d=>this.cellQuery=d.target.value}
            @keydown=${d=>d.key==="Enter"&&void this.searchCells()}
          />
          <button class="btn" @click=${()=>{this.searchCells()}}>Suchen</button>
        </div>
        ${this.cells!==null?this.cells.length?b`<div class="cells">
                ${this.cells.map(d=>b`<button class="cell" @click=${()=>{this.pickCell(d.id)}}><span>${d.name}</span><span class="small">${d.id}</span></button>`)}
              </div>`:b`<div class="empty">Nichts gefunden. Alternativ die Warnzellen-ID direkt eintragen.</div>`:P}
        <label class="field" style="max-width:320px"
          >Warnzellen-ID direkt eintragen
          <input type="text" inputmode="numeric" .value=${h.warncell_id} @change=${d=>{this.save({warncell_id:d.target.value.replace(/\D/g,"")})}} />
        </label>
        <label class="field" style="max-width:320px"
          >Hinweis ab Stufe
          <select @change=${d=>{this.save({warn_min_level:Number(d.target.value)})}}>
            ${[1,2,3,4].map(d=>b`<option value=${d} ?selected=${d===h.warn_min_level}>${d} – ${tn[d]}</option>`)}
          </select>
        </label>
      </section>
      <section class="card">
        <h2>Hinweise</h2>
        ${this.toggle("Hinweise senden","Über die Benachrichtigungs-Zentrale, sonst als Meldung in Home Assistant",h.notify,d=>{this.save({notify:d})})}
        ${this.toggle("Bei neuen Warnungen","Ab der gewählten Stufe, ab Stufe 3 als „Sofort“",h.notify_warnings,d=>{this.save({notify_warnings:d})})}
        ${this.toggle("Wenn Regen kommt","Einmal, sobald Regen innerhalb des Zeitraums erwartet wird",h.notify_rain,d=>{this.save({notify_rain:d})})}
      </section>
    </div>`}async searchCells(){let r=await this.call({type:"weather_center/find_warncell",query:this.cellQuery});r&&(this.cells=r.cells)}async pickCell(r){this.cells=null,await this.save({warncell_id:r},"Warnzelle gespeichert")}numField(r,h,u,p,d){return b`<label class="field"
      >${r}
      <input
        type="text"
        inputmode="decimal"
        .value=${String(h)}
        @change=${y=>{let g=y.target,v=Xo(g.value,u,p,h);g.value=String(v),v!==h&&d(v)}}
    /></label>`}toggle(r,h,u,p){return b`<button class="switch" role="switch" aria-checked=${u} @click=${()=>p(!u)}>
      <span class="track"></span>
      <span class="txt"><span class="label">${r}</span><span class="small">${h}</span></span>
    </button>`}};K.styles=[Ge(Wo),nr,cr,ur],J([we({attribute:!1})],K.prototype,"hass",2),J([we({type:Boolean})],K.prototype,"narrow",2),J([ht()],K.prototype,"data",2),J([ht()],K.prototype,"tab",2),J([ht()],K.prototype,"toast",2),J([ht()],K.prototype,"error",2),J([ht()],K.prototype,"frameIndex",2),J([ht()],K.prototype,"playing",2),J([ht()],K.prototype,"opacity",2),J([ht()],K.prototype,"cells",2),J([ht()],K.prototype,"cellQuery",2),J([ht()],K.prototype,"busy",2),J([ht()],K.prototype,"source",2),K=J([Fo("weather-center-panel")],K);export{K as WeatherCenterPanel};
/*! Bundled license information:

leaflet/dist/leaflet-src.js:
  (* @preserve
   * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
   * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
   *)

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
