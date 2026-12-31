/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var xs=Object.create;var Zi=Object.defineProperty;var go=Object.getOwnPropertyDescriptor;var ws=Object.getOwnPropertyNames;var bs=Object.getPrototypeOf,Ps=Object.prototype.hasOwnProperty;var Ls=(l,s)=>()=>{try{return s||l((s={exports:{}}).exports,s),s.exports}catch(a){throw s=0,a}};var Ts=(l,s,a,u)=>{if(s&&typeof s=="object"||typeof s=="function")for(let h of ws(s))!Ps.call(l,h)&&h!==a&&Zi(l,h,{get:()=>s[h],enumerable:!(u=go(s,h))||u.enumerable});return l};var Ss=(l,s,a)=>(a=l!=null?xs(bs(l)):{},Ts(s||!l||!l.__esModule?Zi(a,"default",{value:l,enumerable:!0}):a,l));var tt=(l,s,a,u)=>{for(var h=u>1?void 0:u?go(s,a):s,m=l.length-1,d;m>=0;m--)(d=l[m])&&(h=(u?d(s,a,h):d(h))||h);return u&&h&&Zi(s,a,h),h};var Vo=Ls((Je,Uo)=>{(function(l,s){typeof Je=="object"&&typeof Uo<"u"?s(Je):typeof define=="function"&&define.amd?define(["exports"],s):(l=typeof globalThis<"u"?globalThis:l||self,s(l.leaflet={}))})(Je,(function(l){"use strict";var s="1.9.4";function a(t){var e,i,n,o;for(i=1,n=arguments.length;i<n;i++){o=arguments[i];for(e in o)t[e]=o[e]}return t}var u=Object.create||(function(){function t(){}return function(e){return t.prototype=e,new t}})();function h(t,e){var i=Array.prototype.slice;if(t.bind)return t.bind.apply(t,i.call(arguments,1));var n=i.call(arguments,2);return function(){return t.apply(e,n.length?n.concat(i.call(arguments)):arguments)}}var m=0;function d(t){return"_leaflet_id"in t||(t._leaflet_id=++m),t._leaflet_id}function b(t,e,i){var n,o,r,c;return c=function(){n=!1,o&&(r.apply(i,o),o=!1)},r=function(){n?o=arguments:(t.apply(i,arguments),setTimeout(c,e),n=!0)},r}function y(t,e,i){var n=e[1],o=e[0],r=n-o;return t===n&&i?t:((t-o)%r+r)%r+o}function P(){return!1}function B(t,e){if(e===!1)return t;var i=Math.pow(10,e===void 0?6:e);return Math.round(t*i)/i}function I(t){return t.trim?t.trim():t.replace(/^\s+|\s+$/g,"")}function q(t){return I(t).split(/\s+/)}function $(t,e){Object.prototype.hasOwnProperty.call(t,"options")||(t.options=t.options?u(t.options):{});for(var i in e)t.options[i]=e[i];return t.options}function St(t,e,i){var n=[];for(var o in t)n.push(encodeURIComponent(i?o.toUpperCase():o)+"="+encodeURIComponent(t[o]));return(!e||e.indexOf("?")===-1?"?":"&")+n.join("&")}var jo=/\{ *([\w_ -]+) *\}/g;function tn(t,e){return t.replace(jo,function(i,n){var o=e[n];if(o===void 0)throw new Error("No value provided for variable "+i);return typeof o=="function"&&(o=o(e)),o})}var st=Array.isArray||function(t){return Object.prototype.toString.call(t)==="[object Array]"};function Qe(t,e){for(var i=0;i<t.length;i++)if(t[i]===e)return i;return-1}var we="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function ti(t){return window["webkit"+t]||window["moz"+t]||window["ms"+t]}var en=0;function nn(t){var e=+new Date,i=Math.max(0,16-(e-en));return en=e+i,window.setTimeout(t,i)}var ei=window.requestAnimationFrame||ti("RequestAnimationFrame")||nn,on=window.cancelAnimationFrame||ti("CancelAnimationFrame")||ti("CancelRequestAnimationFrame")||function(t){window.clearTimeout(t)};function Y(t,e,i){if(i&&ei===nn)t.call(e);else return ei.call(window,h(t,e))}function it(t){t&&on.call(window,t)}var Go={__proto__:null,extend:a,create:u,bind:h,get lastId(){return m},stamp:d,throttle:b,wrapNum:y,falseFn:P,formatNum:B,trim:I,splitWords:q,setOptions:$,getParamString:St,template:tn,isArray:st,indexOf:Qe,emptyImageUrl:we,requestFn:ei,cancelFn:on,requestAnimFrame:Y,cancelAnimFrame:it};function pt(){}pt.extend=function(t){var e=function(){$(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},i=e.__super__=this.prototype,n=u(i);n.constructor=e,e.prototype=n;for(var o in this)Object.prototype.hasOwnProperty.call(this,o)&&o!=="prototype"&&o!=="__super__"&&(e[o]=this[o]);return t.statics&&a(e,t.statics),t.includes&&(Ko(t.includes),a.apply(null,[n].concat(t.includes))),a(n,t),delete n.statics,delete n.includes,n.options&&(n.options=i.options?u(i.options):{},a(n.options,t.options)),n._initHooks=[],n.callInitHooks=function(){if(!this._initHooksCalled){i.callInitHooks&&i.callInitHooks.call(this),this._initHooksCalled=!0;for(var r=0,c=n._initHooks.length;r<c;r++)n._initHooks[r].call(this)}},e},pt.include=function(t){var e=this.prototype.options;return a(this.prototype,t),t.options&&(this.prototype.options=e,this.mergeOptions(t.options)),this},pt.mergeOptions=function(t){return a(this.prototype.options,t),this},pt.addInitHook=function(t){var e=Array.prototype.slice.call(arguments,1),i=typeof t=="function"?t:function(){this[t].apply(this,e)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(i),this};function Ko(t){if(!(typeof L>"u"||!L||!L.Mixin)){t=st(t)?t:[t];for(var e=0;e<t.length;e++)t[e]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var et={on:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e);else{t=q(t);for(var o=0,r=t.length;o<r;o++)this._on(t[o],e,i)}return this},off:function(t,e,i){if(!arguments.length)delete this._events;else if(typeof t=="object")for(var n in t)this._off(n,t[n],e);else{t=q(t);for(var o=arguments.length===1,r=0,c=t.length;r<c;r++)o?this._off(t[r]):this._off(t[r],e,i)}return this},_on:function(t,e,i,n){if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}if(this._listens(t,e,i)===!1){i===this&&(i=void 0);var o={fn:e,ctx:i};n&&(o.once=!0),this._events=this._events||{},this._events[t]=this._events[t]||[],this._events[t].push(o)}},_off:function(t,e,i){var n,o,r;if(this._events&&(n=this._events[t],!!n)){if(arguments.length===1){if(this._firingCount)for(o=0,r=n.length;o<r;o++)n[o].fn=P;delete this._events[t];return}if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}var c=this._listens(t,e,i);if(c!==!1){var f=n[c];this._firingCount&&(f.fn=P,this._events[t]=n=n.slice()),n.splice(c,1)}}},fire:function(t,e,i){if(!this.listens(t,i))return this;var n=a({},e,{type:t,target:this,sourceTarget:e&&e.sourceTarget||this});if(this._events){var o=this._events[t];if(o){this._firingCount=this._firingCount+1||1;for(var r=0,c=o.length;r<c;r++){var f=o[r],p=f.fn;f.once&&this.off(t,p,f.ctx),p.call(f.ctx||this,n)}this._firingCount--}}return i&&this._propagateEvent(n),this},listens:function(t,e,i,n){typeof t!="string"&&console.warn('"string" type argument expected');var o=e;typeof e!="function"&&(n=!!e,o=void 0,i=void 0);var r=this._events&&this._events[t];if(r&&r.length&&this._listens(t,o,i)!==!1)return!0;if(n){for(var c in this._eventParents)if(this._eventParents[c].listens(t,e,i,n))return!0}return!1},_listens:function(t,e,i){if(!this._events)return!1;var n=this._events[t]||[];if(!e)return!!n.length;i===this&&(i=void 0);for(var o=0,r=n.length;o<r;o++)if(n[o].fn===e&&n[o].ctx===i)return o;return!1},once:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e,!0);else{t=q(t);for(var o=0,r=t.length;o<r;o++)this._on(t[o],e,i,!0)}return this},addEventParent:function(t){return this._eventParents=this._eventParents||{},this._eventParents[d(t)]=t,this},removeEventParent:function(t){return this._eventParents&&delete this._eventParents[d(t)],this},_propagateEvent:function(t){for(var e in this._eventParents)this._eventParents[e].fire(t.type,a({layer:t.target,propagatedFrom:t.target},t),!0)}};et.addEventListener=et.on,et.removeEventListener=et.clearAllEventListeners=et.off,et.addOneTimeEventListener=et.once,et.fireEvent=et.fire,et.hasEventListeners=et.listens;var Yt=pt.extend(et);function S(t,e,i){this.x=i?Math.round(t):t,this.y=i?Math.round(e):e}var rn=Math.trunc||function(t){return t>0?Math.floor(t):Math.ceil(t)};S.prototype={clone:function(){return new S(this.x,this.y)},add:function(t){return this.clone()._add(T(t))},_add:function(t){return this.x+=t.x,this.y+=t.y,this},subtract:function(t){return this.clone()._subtract(T(t))},_subtract:function(t){return this.x-=t.x,this.y-=t.y,this},divideBy:function(t){return this.clone()._divideBy(t)},_divideBy:function(t){return this.x/=t,this.y/=t,this},multiplyBy:function(t){return this.clone()._multiplyBy(t)},_multiplyBy:function(t){return this.x*=t,this.y*=t,this},scaleBy:function(t){return new S(this.x*t.x,this.y*t.y)},unscaleBy:function(t){return new S(this.x/t.x,this.y/t.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=rn(this.x),this.y=rn(this.y),this},distanceTo:function(t){t=T(t);var e=t.x-this.x,i=t.y-this.y;return Math.sqrt(e*e+i*i)},equals:function(t){return t=T(t),t.x===this.x&&t.y===this.y},contains:function(t){return t=T(t),Math.abs(t.x)<=Math.abs(this.x)&&Math.abs(t.y)<=Math.abs(this.y)},toString:function(){return"Point("+B(this.x)+", "+B(this.y)+")"}};function T(t,e,i){return t instanceof S?t:st(t)?new S(t[0],t[1]):t==null?t:typeof t=="object"&&"x"in t&&"y"in t?new S(t.x,t.y):new S(t,e,i)}function R(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}R.prototype={extend:function(t){var e,i;if(!t)return this;if(t instanceof S||typeof t[0]=="number"||"x"in t)e=i=T(t);else if(t=J(t),e=t.min,i=t.max,!e||!i)return this;return!this.min&&!this.max?(this.min=e.clone(),this.max=i.clone()):(this.min.x=Math.min(e.x,this.min.x),this.max.x=Math.max(i.x,this.max.x),this.min.y=Math.min(e.y,this.min.y),this.max.y=Math.max(i.y,this.max.y)),this},getCenter:function(t){return T((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,t)},getBottomLeft:function(){return T(this.min.x,this.max.y)},getTopRight:function(){return T(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(t){var e,i;return typeof t[0]=="number"||t instanceof S?t=T(t):t=J(t),t instanceof R?(e=t.min,i=t.max):e=i=t,e.x>=this.min.x&&i.x<=this.max.x&&e.y>=this.min.y&&i.y<=this.max.y},intersects:function(t){t=J(t);var e=this.min,i=this.max,n=t.min,o=t.max,r=o.x>=e.x&&n.x<=i.x,c=o.y>=e.y&&n.y<=i.y;return r&&c},overlaps:function(t){t=J(t);var e=this.min,i=this.max,n=t.min,o=t.max,r=o.x>e.x&&n.x<i.x,c=o.y>e.y&&n.y<i.y;return r&&c},isValid:function(){return!!(this.min&&this.max)},pad:function(t){var e=this.min,i=this.max,n=Math.abs(e.x-i.x)*t,o=Math.abs(e.y-i.y)*t;return J(T(e.x-n,e.y-o),T(i.x+n,i.y+o))},equals:function(t){return t?(t=J(t),this.min.equals(t.getTopLeft())&&this.max.equals(t.getBottomRight())):!1}};function J(t,e){return!t||t instanceof R?t:new R(t,e)}function X(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}X.prototype={extend:function(t){var e=this._southWest,i=this._northEast,n,o;if(t instanceof Z)n=t,o=t;else if(t instanceof X){if(n=t._southWest,o=t._northEast,!n||!o)return this}else return t?this.extend(C(t)||F(t)):this;return!e&&!i?(this._southWest=new Z(n.lat,n.lng),this._northEast=new Z(o.lat,o.lng)):(e.lat=Math.min(n.lat,e.lat),e.lng=Math.min(n.lng,e.lng),i.lat=Math.max(o.lat,i.lat),i.lng=Math.max(o.lng,i.lng)),this},pad:function(t){var e=this._southWest,i=this._northEast,n=Math.abs(e.lat-i.lat)*t,o=Math.abs(e.lng-i.lng)*t;return new X(new Z(e.lat-n,e.lng-o),new Z(i.lat+n,i.lng+o))},getCenter:function(){return new Z((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Z(this.getNorth(),this.getWest())},getSouthEast:function(){return new Z(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(t){typeof t[0]=="number"||t instanceof Z||"lat"in t?t=C(t):t=F(t);var e=this._southWest,i=this._northEast,n,o;return t instanceof X?(n=t.getSouthWest(),o=t.getNorthEast()):n=o=t,n.lat>=e.lat&&o.lat<=i.lat&&n.lng>=e.lng&&o.lng<=i.lng},intersects:function(t){t=F(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),o=t.getNorthEast(),r=o.lat>=e.lat&&n.lat<=i.lat,c=o.lng>=e.lng&&n.lng<=i.lng;return r&&c},overlaps:function(t){t=F(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),o=t.getNorthEast(),r=o.lat>e.lat&&n.lat<i.lat,c=o.lng>e.lng&&n.lng<i.lng;return r&&c},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(t,e){return t?(t=F(t),this._southWest.equals(t.getSouthWest(),e)&&this._northEast.equals(t.getNorthEast(),e)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function F(t,e){return t instanceof X?t:new X(t,e)}function Z(t,e,i){if(isNaN(t)||isNaN(e))throw new Error("Invalid LatLng object: ("+t+", "+e+")");this.lat=+t,this.lng=+e,i!==void 0&&(this.alt=+i)}Z.prototype={equals:function(t,e){if(!t)return!1;t=C(t);var i=Math.max(Math.abs(this.lat-t.lat),Math.abs(this.lng-t.lng));return i<=(e===void 0?1e-9:e)},toString:function(t){return"LatLng("+B(this.lat,t)+", "+B(this.lng,t)+")"},distanceTo:function(t){return wt.distance(this,C(t))},wrap:function(){return wt.wrapLatLng(this)},toBounds:function(t){var e=180*t/40075017,i=e/Math.cos(Math.PI/180*this.lat);return F([this.lat-e,this.lng-i],[this.lat+e,this.lng+i])},clone:function(){return new Z(this.lat,this.lng,this.alt)}};function C(t,e,i){return t instanceof Z?t:st(t)&&typeof t[0]!="object"?t.length===3?new Z(t[0],t[1],t[2]):t.length===2?new Z(t[0],t[1]):null:t==null?t:typeof t=="object"&&"lat"in t?new Z(t.lat,"lng"in t?t.lng:t.lon,t.alt):e===void 0?null:new Z(t,e,i)}var mt={latLngToPoint:function(t,e){var i=this.projection.project(t),n=this.scale(e);return this.transformation._transform(i,n)},pointToLatLng:function(t,e){var i=this.scale(e),n=this.transformation.untransform(t,i);return this.projection.unproject(n)},project:function(t){return this.projection.project(t)},unproject:function(t){return this.projection.unproject(t)},scale:function(t){return 256*Math.pow(2,t)},zoom:function(t){return Math.log(t/256)/Math.LN2},getProjectedBounds:function(t){if(this.infinite)return null;var e=this.projection.bounds,i=this.scale(t),n=this.transformation.transform(e.min,i),o=this.transformation.transform(e.max,i);return new R(n,o)},infinite:!1,wrapLatLng:function(t){var e=this.wrapLng?y(t.lng,this.wrapLng,!0):t.lng,i=this.wrapLat?y(t.lat,this.wrapLat,!0):t.lat,n=t.alt;return new Z(i,e,n)},wrapLatLngBounds:function(t){var e=t.getCenter(),i=this.wrapLatLng(e),n=e.lat-i.lat,o=e.lng-i.lng;if(n===0&&o===0)return t;var r=t.getSouthWest(),c=t.getNorthEast(),f=new Z(r.lat-n,r.lng-o),p=new Z(c.lat-n,c.lng-o);return new X(f,p)}},wt=a({},mt,{wrapLng:[-180,180],R:6371e3,distance:function(t,e){var i=Math.PI/180,n=t.lat*i,o=e.lat*i,r=Math.sin((e.lat-t.lat)*i/2),c=Math.sin((e.lng-t.lng)*i/2),f=r*r+Math.cos(n)*Math.cos(o)*c*c,p=2*Math.atan2(Math.sqrt(f),Math.sqrt(1-f));return this.R*p}}),sn=6378137,ii={R:sn,MAX_LATITUDE:85.0511287798,project:function(t){var e=Math.PI/180,i=this.MAX_LATITUDE,n=Math.max(Math.min(i,t.lat),-i),o=Math.sin(n*e);return new S(this.R*t.lng*e,this.R*Math.log((1+o)/(1-o))/2)},unproject:function(t){var e=180/Math.PI;return new Z((2*Math.atan(Math.exp(t.y/this.R))-Math.PI/2)*e,t.x*e/this.R)},bounds:(function(){var t=sn*Math.PI;return new R([-t,-t],[t,t])})()};function ni(t,e,i,n){if(st(t)){this._a=t[0],this._b=t[1],this._c=t[2],this._d=t[3];return}this._a=t,this._b=e,this._c=i,this._d=n}ni.prototype={transform:function(t,e){return this._transform(t.clone(),e)},_transform:function(t,e){return e=e||1,t.x=e*(this._a*t.x+this._b),t.y=e*(this._c*t.y+this._d),t},untransform:function(t,e){return e=e||1,new S((t.x/e-this._b)/this._a,(t.y/e-this._d)/this._c)}};function Jt(t,e,i,n){return new ni(t,e,i,n)}var oi=a({},wt,{code:"EPSG:3857",projection:ii,transformation:(function(){var t=.5/(Math.PI*ii.R);return Jt(t,.5,-t,.5)})()}),Yo=a({},oi,{code:"EPSG:900913"});function an(t){return document.createElementNS("http://www.w3.org/2000/svg",t)}function ln(t,e){var i="",n,o,r,c,f,p;for(n=0,r=t.length;n<r;n++){for(f=t[n],o=0,c=f.length;o<c;o++)p=f[o],i+=(o?"L":"M")+p.x+" "+p.y;i+=e?v.svg?"z":"x":""}return i||"M0 0"}var ri=document.documentElement.style,be="ActiveXObject"in window,Jo=be&&!document.addEventListener,hn="msLaunchUri"in navigator&&!("documentMode"in document),si=ut("webkit"),un=ut("android"),cn=ut("android 2")||ut("android 3"),Xo=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),Qo=un&&ut("Google")&&Xo<537&&!("AudioNode"in window),ai=!!window.opera,dn=!hn&&ut("chrome"),fn=ut("gecko")&&!si&&!ai&&!be,tr=!dn&&ut("safari"),pn=ut("phantom"),mn="OTransition"in ri,er=navigator.platform.indexOf("Win")===0,_n=be&&"transition"in ri,li="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!cn,gn="MozPerspective"in ri,ir=!window.L_DISABLE_3D&&(_n||li||gn)&&!mn&&!pn,Xt=typeof orientation<"u"||ut("mobile"),nr=Xt&&si,or=Xt&&li,vn=!window.PointerEvent&&window.MSPointerEvent,yn=!!(window.PointerEvent||vn),xn="ontouchstart"in window||!!window.TouchEvent,rr=!window.L_NO_TOUCH&&(xn||yn),sr=Xt&&ai,ar=Xt&&fn,lr=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,hr=(function(){var t=!1;try{var e=Object.defineProperty({},"passive",{get:function(){t=!0}});window.addEventListener("testPassiveEventSupport",P,e),window.removeEventListener("testPassiveEventSupport",P,e)}catch{}return t})(),ur=(function(){return!!document.createElement("canvas").getContext})(),hi=!!(document.createElementNS&&an("svg").createSVGRect),cr=!!hi&&(function(){var t=document.createElement("div");return t.innerHTML="<svg/>",(t.firstChild&&t.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),dr=!hi&&(function(){try{var t=document.createElement("div");t.innerHTML='<v:shape adj="1"/>';var e=t.firstChild;return e.style.behavior="url(#default#VML)",e&&typeof e.adj=="object"}catch{return!1}})(),fr=navigator.platform.indexOf("Mac")===0,pr=navigator.platform.indexOf("Linux")===0;function ut(t){return navigator.userAgent.toLowerCase().indexOf(t)>=0}var v={ie:be,ielt9:Jo,edge:hn,webkit:si,android:un,android23:cn,androidStock:Qo,opera:ai,chrome:dn,gecko:fn,safari:tr,phantom:pn,opera12:mn,win:er,ie3d:_n,webkit3d:li,gecko3d:gn,any3d:ir,mobile:Xt,mobileWebkit:nr,mobileWebkit3d:or,msPointer:vn,pointer:yn,touch:rr,touchNative:xn,mobileOpera:sr,mobileGecko:ar,retina:lr,passiveEvents:hr,canvas:ur,svg:hi,vml:dr,inlineSvg:cr,mac:fr,linux:pr},wn=v.msPointer?"MSPointerDown":"pointerdown",bn=v.msPointer?"MSPointerMove":"pointermove",Pn=v.msPointer?"MSPointerUp":"pointerup",Ln=v.msPointer?"MSPointerCancel":"pointercancel",ui={touchstart:wn,touchmove:bn,touchend:Pn,touchcancel:Ln},Tn={touchstart:xr,touchmove:Pe,touchend:Pe,touchcancel:Pe},Bt={},Sn=!1;function mr(t,e,i){return e==="touchstart"&&yr(),Tn[e]?(i=Tn[e].bind(this,i),t.addEventListener(ui[e],i,!1),i):(console.warn("wrong event specified:",e),P)}function _r(t,e,i){if(!ui[e]){console.warn("wrong event specified:",e);return}t.removeEventListener(ui[e],i,!1)}function gr(t){Bt[t.pointerId]=t}function vr(t){Bt[t.pointerId]&&(Bt[t.pointerId]=t)}function kn(t){delete Bt[t.pointerId]}function yr(){Sn||(document.addEventListener(wn,gr,!0),document.addEventListener(bn,vr,!0),document.addEventListener(Pn,kn,!0),document.addEventListener(Ln,kn,!0),Sn=!0)}function Pe(t,e){if(e.pointerType!==(e.MSPOINTER_TYPE_MOUSE||"mouse")){e.touches=[];for(var i in Bt)e.touches.push(Bt[i]);e.changedTouches=[e],t(e)}}function xr(t,e){e.MSPOINTER_TYPE_TOUCH&&e.pointerType===e.MSPOINTER_TYPE_TOUCH&&j(e),Pe(t,e)}function wr(t){var e={},i,n;for(n in t)i=t[n],e[n]=i&&i.bind?i.bind(t):i;return t=e,e.type="dblclick",e.detail=2,e.isTrusted=!1,e._simulated=!0,e}var br=200;function Pr(t,e){t.addEventListener("dblclick",e);var i=0,n;function o(r){if(r.detail!==1){n=r.detail;return}if(!(r.pointerType==="mouse"||r.sourceCapabilities&&!r.sourceCapabilities.firesTouchEvents)){var c=An(r);if(!(c.some(function(p){return p instanceof HTMLLabelElement&&p.attributes.for})&&!c.some(function(p){return p instanceof HTMLInputElement||p instanceof HTMLSelectElement}))){var f=Date.now();f-i<=br?(n++,n===2&&e(wr(r))):n=1,i=f}}}return t.addEventListener("click",o),{dblclick:e,simDblclick:o}}function Lr(t,e){t.removeEventListener("dblclick",e.dblclick),t.removeEventListener("click",e.simDblclick)}var ci=Se(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),Qt=Se(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),Mn=Qt==="webkitTransition"||Qt==="OTransition"?Qt+"End":"transitionend";function zn(t){return typeof t=="string"?document.getElementById(t):t}function te(t,e){var i=t.style[e]||t.currentStyle&&t.currentStyle[e];if((!i||i==="auto")&&document.defaultView){var n=document.defaultView.getComputedStyle(t,null);i=n?n[e]:null}return i==="auto"?null:i}function O(t,e,i){var n=document.createElement(t);return n.className=e||"",i&&i.appendChild(n),n}function D(t){var e=t.parentNode;e&&e.removeChild(t)}function Le(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function Nt(t){var e=t.parentNode;e&&e.lastChild!==t&&e.appendChild(t)}function Rt(t){var e=t.parentNode;e&&e.firstChild!==t&&e.insertBefore(t,e.firstChild)}function di(t,e){if(t.classList!==void 0)return t.classList.contains(e);var i=Te(t);return i.length>0&&new RegExp("(^|\\s)"+e+"(\\s|$)").test(i)}function M(t,e){if(t.classList!==void 0)for(var i=q(e),n=0,o=i.length;n<o;n++)t.classList.add(i[n]);else if(!di(t,e)){var r=Te(t);fi(t,(r?r+" ":"")+e)}}function H(t,e){t.classList!==void 0?t.classList.remove(e):fi(t,I((" "+Te(t)+" ").replace(" "+e+" "," ")))}function fi(t,e){t.className.baseVal===void 0?t.className=e:t.className.baseVal=e}function Te(t){return t.correspondingElement&&(t=t.correspondingElement),t.className.baseVal===void 0?t.className:t.className.baseVal}function nt(t,e){"opacity"in t.style?t.style.opacity=e:"filter"in t.style&&Tr(t,e)}function Tr(t,e){var i=!1,n="DXImageTransform.Microsoft.Alpha";try{i=t.filters.item(n)}catch{if(e===1)return}e=Math.round(e*100),i?(i.Enabled=e!==100,i.Opacity=e):t.style.filter+=" progid:"+n+"(opacity="+e+")"}function Se(t){for(var e=document.documentElement.style,i=0;i<t.length;i++)if(t[i]in e)return t[i];return!1}function kt(t,e,i){var n=e||new S(0,0);t.style[ci]=(v.ie3d?"translate("+n.x+"px,"+n.y+"px)":"translate3d("+n.x+"px,"+n.y+"px,0)")+(i?" scale("+i+")":"")}function W(t,e){t._leaflet_pos=e,v.any3d?kt(t,e):(t.style.left=e.x+"px",t.style.top=e.y+"px")}function Mt(t){return t._leaflet_pos||new S(0,0)}var ee,ie,pi;if("onselectstart"in document)ee=function(){k(window,"selectstart",j)},ie=function(){N(window,"selectstart",j)};else{var ne=Se(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);ee=function(){if(ne){var t=document.documentElement.style;pi=t[ne],t[ne]="none"}},ie=function(){ne&&(document.documentElement.style[ne]=pi,pi=void 0)}}function mi(){k(window,"dragstart",j)}function _i(){N(window,"dragstart",j)}var ke,gi;function vi(t){for(;t.tabIndex===-1;)t=t.parentNode;t.style&&(Me(),ke=t,gi=t.style.outlineStyle,t.style.outlineStyle="none",k(window,"keydown",Me))}function Me(){ke&&(ke.style.outlineStyle=gi,ke=void 0,gi=void 0,N(window,"keydown",Me))}function En(t){do t=t.parentNode;while((!t.offsetWidth||!t.offsetHeight)&&t!==document.body);return t}function yi(t){var e=t.getBoundingClientRect();return{x:e.width/t.offsetWidth||1,y:e.height/t.offsetHeight||1,boundingClientRect:e}}var Sr={__proto__:null,TRANSFORM:ci,TRANSITION:Qt,TRANSITION_END:Mn,get:zn,getStyle:te,create:O,remove:D,empty:Le,toFront:Nt,toBack:Rt,hasClass:di,addClass:M,removeClass:H,setClass:fi,getClass:Te,setOpacity:nt,testProp:Se,setTransform:kt,setPosition:W,getPosition:Mt,get disableTextSelection(){return ee},get enableTextSelection(){return ie},disableImageDrag:mi,enableImageDrag:_i,preventOutline:vi,restoreOutline:Me,getSizedParentNode:En,getScale:yi};function k(t,e,i,n){if(e&&typeof e=="object")for(var o in e)wi(t,o,e[o],i);else{e=q(e);for(var r=0,c=e.length;r<c;r++)wi(t,e[r],i,n)}return this}var ct="_leaflet_events";function N(t,e,i,n){if(arguments.length===1)Cn(t),delete t[ct];else if(e&&typeof e=="object")for(var o in e)bi(t,o,e[o],i);else if(e=q(e),arguments.length===2)Cn(t,function(f){return Qe(e,f)!==-1});else for(var r=0,c=e.length;r<c;r++)bi(t,e[r],i,n);return this}function Cn(t,e){for(var i in t[ct]){var n=i.split(/\d/)[0];(!e||e(n))&&bi(t,n,null,null,i)}}var xi={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function wi(t,e,i,n){var o=e+d(i)+(n?"_"+d(n):"");if(t[ct]&&t[ct][o])return this;var r=function(f){return i.call(n||t,f||window.event)},c=r;!v.touchNative&&v.pointer&&e.indexOf("touch")===0?r=mr(t,e,r):v.touch&&e==="dblclick"?r=Pr(t,r):"addEventListener"in t?e==="touchstart"||e==="touchmove"||e==="wheel"||e==="mousewheel"?t.addEventListener(xi[e]||e,r,v.passiveEvents?{passive:!1}:!1):e==="mouseenter"||e==="mouseleave"?(r=function(f){f=f||window.event,Li(t,f)&&c(f)},t.addEventListener(xi[e],r,!1)):t.addEventListener(e,c,!1):t.attachEvent("on"+e,r),t[ct]=t[ct]||{},t[ct][o]=r}function bi(t,e,i,n,o){o=o||e+d(i)+(n?"_"+d(n):"");var r=t[ct]&&t[ct][o];if(!r)return this;!v.touchNative&&v.pointer&&e.indexOf("touch")===0?_r(t,e,r):v.touch&&e==="dblclick"?Lr(t,r):"removeEventListener"in t?t.removeEventListener(xi[e]||e,r,!1):t.detachEvent("on"+e,r),t[ct][o]=null}function zt(t){return t.stopPropagation?t.stopPropagation():t.originalEvent?t.originalEvent._stopped=!0:t.cancelBubble=!0,this}function Pi(t){return wi(t,"wheel",zt),this}function oe(t){return k(t,"mousedown touchstart dblclick contextmenu",zt),t._leaflet_disable_click=!0,this}function j(t){return t.preventDefault?t.preventDefault():t.returnValue=!1,this}function Et(t){return j(t),zt(t),this}function An(t){if(t.composedPath)return t.composedPath();for(var e=[],i=t.target;i;)e.push(i),i=i.parentNode;return e}function $n(t,e){if(!e)return new S(t.clientX,t.clientY);var i=yi(e),n=i.boundingClientRect;return new S((t.clientX-n.left)/i.x-e.clientLeft,(t.clientY-n.top)/i.y-e.clientTop)}var kr=v.linux&&v.chrome?window.devicePixelRatio:v.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function On(t){return v.edge?t.wheelDeltaY/2:t.deltaY&&t.deltaMode===0?-t.deltaY/kr:t.deltaY&&t.deltaMode===1?-t.deltaY*20:t.deltaY&&t.deltaMode===2?-t.deltaY*60:t.deltaX||t.deltaZ?0:t.wheelDelta?(t.wheelDeltaY||t.wheelDelta)/2:t.detail&&Math.abs(t.detail)<32765?-t.detail*20:t.detail?t.detail/-32765*60:0}function Li(t,e){var i=e.relatedTarget;if(!i)return!0;try{for(;i&&i!==t;)i=i.parentNode}catch{return!1}return i!==t}var Mr={__proto__:null,on:k,off:N,stopPropagation:zt,disableScrollPropagation:Pi,disableClickPropagation:oe,preventDefault:j,stop:Et,getPropagationPath:An,getMousePosition:$n,getWheelDelta:On,isExternalTarget:Li,addListener:k,removeListener:N},In=Yt.extend({run:function(t,e,i,n){this.stop(),this._el=t,this._inProgress=!0,this._duration=i||.25,this._easeOutPower=1/Math.max(n||.5,.2),this._startPos=Mt(t),this._offset=e.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=Y(this._animate,this),this._step()},_step:function(t){var e=+new Date-this._startTime,i=this._duration*1e3;e<i?this._runFrame(this._easeOut(e/i),t):(this._runFrame(1),this._complete())},_runFrame:function(t,e){var i=this._startPos.add(this._offset.multiplyBy(t));e&&i._round(),W(this._el,i),this.fire("step")},_complete:function(){it(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(t){return 1-Math.pow(1-t,this._easeOutPower)}}),A=Yt.extend({options:{crs:oi,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(t,e){e=$(this,e),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(t),this._initLayout(),this._onResize=h(this._onResize,this),this._initEvents(),e.maxBounds&&this.setMaxBounds(e.maxBounds),e.zoom!==void 0&&(this._zoom=this._limitZoom(e.zoom)),e.center&&e.zoom!==void 0&&this.setView(C(e.center),e.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=Qt&&v.any3d&&!v.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),k(this._proxy,Mn,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(t,e,i){if(e=e===void 0?this._zoom:this._limitZoom(e),t=this._limitCenter(C(t),e,this.options.maxBounds),i=i||{},this._stop(),this._loaded&&!i.reset&&i!==!0){i.animate!==void 0&&(i.zoom=a({animate:i.animate},i.zoom),i.pan=a({animate:i.animate,duration:i.duration},i.pan));var n=this._zoom!==e?this._tryAnimatedZoom&&this._tryAnimatedZoom(t,e,i.zoom):this._tryAnimatedPan(t,i.pan);if(n)return clearTimeout(this._sizeTimer),this}return this._resetView(t,e,i.pan&&i.pan.noMoveStart),this},setZoom:function(t,e){return this._loaded?this.setView(this.getCenter(),t,{zoom:e}):(this._zoom=t,this)},zoomIn:function(t,e){return t=t||(v.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+t,e)},zoomOut:function(t,e){return t=t||(v.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-t,e)},setZoomAround:function(t,e,i){var n=this.getZoomScale(e),o=this.getSize().divideBy(2),r=t instanceof S?t:this.latLngToContainerPoint(t),c=r.subtract(o).multiplyBy(1-1/n),f=this.containerPointToLatLng(o.add(c));return this.setView(f,e,{zoom:i})},_getBoundsCenterZoom:function(t,e){e=e||{},t=t.getBounds?t.getBounds():F(t);var i=T(e.paddingTopLeft||e.padding||[0,0]),n=T(e.paddingBottomRight||e.padding||[0,0]),o=this.getBoundsZoom(t,!1,i.add(n));if(o=typeof e.maxZoom=="number"?Math.min(e.maxZoom,o):o,o===1/0)return{center:t.getCenter(),zoom:o};var r=n.subtract(i).divideBy(2),c=this.project(t.getSouthWest(),o),f=this.project(t.getNorthEast(),o),p=this.unproject(c.add(f).divideBy(2).add(r),o);return{center:p,zoom:o}},fitBounds:function(t,e){if(t=F(t),!t.isValid())throw new Error("Bounds are not valid.");var i=this._getBoundsCenterZoom(t,e);return this.setView(i.center,i.zoom,e)},fitWorld:function(t){return this.fitBounds([[-90,-180],[90,180]],t)},panTo:function(t,e){return this.setView(t,this._zoom,{pan:e})},panBy:function(t,e){if(t=T(t).round(),e=e||{},!t.x&&!t.y)return this.fire("moveend");if(e.animate!==!0&&!this.getSize().contains(t))return this._resetView(this.unproject(this.project(this.getCenter()).add(t)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new In,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),e.noMoveStart||this.fire("movestart"),e.animate!==!1){M(this._mapPane,"leaflet-pan-anim");var i=this._getMapPanePos().subtract(t).round();this._panAnim.run(this._mapPane,i,e.duration||.25,e.easeLinearity)}else this._rawPanBy(t),this.fire("move").fire("moveend");return this},flyTo:function(t,e,i){if(i=i||{},i.animate===!1||!v.any3d)return this.setView(t,e,i);this._stop();var n=this.project(this.getCenter()),o=this.project(t),r=this.getSize(),c=this._zoom;t=C(t),e=e===void 0?c:e;var f=Math.max(r.x,r.y),p=f*this.getZoomScale(c,e),_=o.distanceTo(n)||1,g=1.42,w=g*g;function z(U){var De=U?-1:1,_s=U?p:f,gs=p*p-f*f+De*w*w*_*_,vs=2*_s*w*_,Ii=gs/vs,_o=Math.sqrt(Ii*Ii+1)-Ii,ys=_o<1e-9?-18:Math.log(_o);return ys}function K(U){return(Math.exp(U)-Math.exp(-U))/2}function V(U){return(Math.exp(U)+Math.exp(-U))/2}function rt(U){return K(U)/V(U)}var Q=z(0);function Vt(U){return f*(V(Q)/V(Q+g*U))}function ds(U){return f*(V(Q)*rt(Q+g*U)-K(Q))/w}function fs(U){return 1-Math.pow(1-U,1.5)}var ps=Date.now(),po=(z(1)-Q)/g,ms=i.duration?1e3*i.duration:1e3*po*.8;function mo(){var U=(Date.now()-ps)/ms,De=fs(U)*po;U<=1?(this._flyToFrame=Y(mo,this),this._move(this.unproject(n.add(o.subtract(n).multiplyBy(ds(De)/_)),c),this.getScaleZoom(f/Vt(De),c),{flyTo:!0})):this._move(t,e)._moveEnd(!0)}return this._moveStart(!0,i.noMoveStart),mo.call(this),this},flyToBounds:function(t,e){var i=this._getBoundsCenterZoom(t,e);return this.flyTo(i.center,i.zoom,e)},setMaxBounds:function(t){return t=F(t),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),t.isValid()?(this.options.maxBounds=t,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(t){var e=this.options.minZoom;return this.options.minZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(t):this},setMaxZoom:function(t){var e=this.options.maxZoom;return this.options.maxZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(t):this},panInsideBounds:function(t,e){this._enforcingBounds=!0;var i=this.getCenter(),n=this._limitCenter(i,this._zoom,F(t));return i.equals(n)||this.panTo(n,e),this._enforcingBounds=!1,this},panInside:function(t,e){e=e||{};var i=T(e.paddingTopLeft||e.padding||[0,0]),n=T(e.paddingBottomRight||e.padding||[0,0]),o=this.project(this.getCenter()),r=this.project(t),c=this.getPixelBounds(),f=J([c.min.add(i),c.max.subtract(n)]),p=f.getSize();if(!f.contains(r)){this._enforcingBounds=!0;var _=r.subtract(f.getCenter()),g=f.extend(r).getSize().subtract(p);o.x+=_.x<0?-g.x:g.x,o.y+=_.y<0?-g.y:g.y,this.panTo(this.unproject(o),e),this._enforcingBounds=!1}return this},invalidateSize:function(t){if(!this._loaded)return this;t=a({animate:!1,pan:!0},t===!0?{animate:!0}:t);var e=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var i=this.getSize(),n=e.divideBy(2).round(),o=i.divideBy(2).round(),r=n.subtract(o);return!r.x&&!r.y?this:(t.animate&&t.pan?this.panBy(r):(t.pan&&this._rawPanBy(r),this.fire("move"),t.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(h(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:e,newSize:i}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(t){if(t=this._locateOptions=a({timeout:1e4,watch:!1},t),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var e=h(this._handleGeolocationResponse,this),i=h(this._handleGeolocationError,this);return t.watch?this._locationWatchId=navigator.geolocation.watchPosition(e,i,t):navigator.geolocation.getCurrentPosition(e,i,t),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(t){if(this._container._leaflet_id){var e=t.code,i=t.message||(e===1?"permission denied":e===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:e,message:"Geolocation error: "+i+"."})}},_handleGeolocationResponse:function(t){if(this._container._leaflet_id){var e=t.coords.latitude,i=t.coords.longitude,n=new Z(e,i),o=n.toBounds(t.coords.accuracy*2),r=this._locateOptions;if(r.setView){var c=this.getBoundsZoom(o);this.setView(n,r.maxZoom?Math.min(c,r.maxZoom):c)}var f={latlng:n,bounds:o,timestamp:t.timestamp};for(var p in t.coords)typeof t.coords[p]=="number"&&(f[p]=t.coords[p]);this.fire("locationfound",f)}},addHandler:function(t,e){if(!e)return this;var i=this[t]=new e(this);return this._handlers.push(i),this.options[t]&&i.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),D(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(it(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var t;for(t in this._layers)this._layers[t].remove();for(t in this._panes)D(this._panes[t]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(t,e){var i="leaflet-pane"+(t?" leaflet-"+t.replace("Pane","")+"-pane":""),n=O("div",i,e||this._mapPane);return t&&(this._panes[t]=n),n},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var t=this.getPixelBounds(),e=this.unproject(t.getBottomLeft()),i=this.unproject(t.getTopRight());return new X(e,i)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(t,e,i){t=F(t),i=T(i||[0,0]);var n=this.getZoom()||0,o=this.getMinZoom(),r=this.getMaxZoom(),c=t.getNorthWest(),f=t.getSouthEast(),p=this.getSize().subtract(i),_=J(this.project(f,n),this.project(c,n)).getSize(),g=v.any3d?this.options.zoomSnap:1,w=p.x/_.x,z=p.y/_.y,K=e?Math.max(w,z):Math.min(w,z);return n=this.getScaleZoom(K,n),g&&(n=Math.round(n/(g/100))*(g/100),n=e?Math.ceil(n/g)*g:Math.floor(n/g)*g),Math.max(o,Math.min(r,n))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new S(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(t,e){var i=this._getTopLeftPoint(t,e);return new R(i,i.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(t){return this.options.crs.getProjectedBounds(t===void 0?this.getZoom():t)},getPane:function(t){return typeof t=="string"?this._panes[t]:t},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(t,e){var i=this.options.crs;return e=e===void 0?this._zoom:e,i.scale(t)/i.scale(e)},getScaleZoom:function(t,e){var i=this.options.crs;e=e===void 0?this._zoom:e;var n=i.zoom(t*i.scale(e));return isNaN(n)?1/0:n},project:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.latLngToPoint(C(t),e)},unproject:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.pointToLatLng(T(t),e)},layerPointToLatLng:function(t){var e=T(t).add(this.getPixelOrigin());return this.unproject(e)},latLngToLayerPoint:function(t){var e=this.project(C(t))._round();return e._subtract(this.getPixelOrigin())},wrapLatLng:function(t){return this.options.crs.wrapLatLng(C(t))},wrapLatLngBounds:function(t){return this.options.crs.wrapLatLngBounds(F(t))},distance:function(t,e){return this.options.crs.distance(C(t),C(e))},containerPointToLayerPoint:function(t){return T(t).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(t){return T(t).add(this._getMapPanePos())},containerPointToLatLng:function(t){var e=this.containerPointToLayerPoint(T(t));return this.layerPointToLatLng(e)},latLngToContainerPoint:function(t){return this.layerPointToContainerPoint(this.latLngToLayerPoint(C(t)))},mouseEventToContainerPoint:function(t){return $n(t,this._container)},mouseEventToLayerPoint:function(t){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(t))},mouseEventToLatLng:function(t){return this.layerPointToLatLng(this.mouseEventToLayerPoint(t))},_initContainer:function(t){var e=this._container=zn(t);if(e){if(e._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");k(e,"scroll",this._onScroll,this),this._containerId=d(e)},_initLayout:function(){var t=this._container;this._fadeAnimated=this.options.fadeAnimation&&v.any3d,M(t,"leaflet-container"+(v.touch?" leaflet-touch":"")+(v.retina?" leaflet-retina":"")+(v.ielt9?" leaflet-oldie":"")+(v.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var e=te(t,"position");e!=="absolute"&&e!=="relative"&&e!=="fixed"&&e!=="sticky"&&(t.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var t=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),W(this._mapPane,new S(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(M(t.markerPane,"leaflet-zoom-hide"),M(t.shadowPane,"leaflet-zoom-hide"))},_resetView:function(t,e,i){W(this._mapPane,new S(0,0));var n=!this._loaded;this._loaded=!0,e=this._limitZoom(e),this.fire("viewprereset");var o=this._zoom!==e;this._moveStart(o,i)._move(t,e)._moveEnd(o),this.fire("viewreset"),n&&this.fire("load")},_moveStart:function(t,e){return t&&this.fire("zoomstart"),e||this.fire("movestart"),this},_move:function(t,e,i,n){e===void 0&&(e=this._zoom);var o=this._zoom!==e;return this._zoom=e,this._lastCenter=t,this._pixelOrigin=this._getNewPixelOrigin(t),n?i&&i.pinch&&this.fire("zoom",i):((o||i&&i.pinch)&&this.fire("zoom",i),this.fire("move",i)),this},_moveEnd:function(t){return t&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return it(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(t){W(this._mapPane,this._getMapPanePos().subtract(t))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(t){this._targets={},this._targets[d(this._container)]=this;var e=t?N:k;e(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&e(window,"resize",this._onResize,this),v.any3d&&this.options.transform3DLimit&&(t?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){it(this._resizeRequest),this._resizeRequest=Y(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var t=this._getMapPanePos();Math.max(Math.abs(t.x),Math.abs(t.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(t,e){for(var i=[],n,o=e==="mouseout"||e==="mouseover",r=t.target||t.srcElement,c=!1;r;){if(n=this._targets[d(r)],n&&(e==="click"||e==="preclick")&&this._draggableMoved(n)){c=!0;break}if(n&&n.listens(e,!0)&&(o&&!Li(r,t)||(i.push(n),o))||r===this._container)break;r=r.parentNode}return!i.length&&!c&&!o&&this.listens(e,!0)&&(i=[this]),i},_isClickDisabled:function(t){for(;t&&t!==this._container;){if(t._leaflet_disable_click)return!0;t=t.parentNode}},_handleDOMEvent:function(t){var e=t.target||t.srcElement;if(!(!this._loaded||e._leaflet_disable_events||t.type==="click"&&this._isClickDisabled(e))){var i=t.type;i==="mousedown"&&vi(e),this._fireDOMEvent(t,i)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(t,e,i){if(t.type==="click"){var n=a({},t);n.type="preclick",this._fireDOMEvent(n,n.type,i)}var o=this._findEventTargets(t,e);if(i){for(var r=[],c=0;c<i.length;c++)i[c].listens(e,!0)&&r.push(i[c]);o=r.concat(o)}if(o.length){e==="contextmenu"&&j(t);var f=o[0],p={originalEvent:t};if(t.type!=="keypress"&&t.type!=="keydown"&&t.type!=="keyup"){var _=f.getLatLng&&(!f._radius||f._radius<=10);p.containerPoint=_?this.latLngToContainerPoint(f.getLatLng()):this.mouseEventToContainerPoint(t),p.layerPoint=this.containerPointToLayerPoint(p.containerPoint),p.latlng=_?f.getLatLng():this.layerPointToLatLng(p.layerPoint)}for(c=0;c<o.length;c++)if(o[c].fire(e,p,!0),p.originalEvent._stopped||o[c].options.bubblingMouseEvents===!1&&Qe(this._mouseEvents,e)!==-1)return}},_draggableMoved:function(t){return t=t.dragging&&t.dragging.enabled()?t:this,t.dragging&&t.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var t=0,e=this._handlers.length;t<e;t++)this._handlers[t].disable()},whenReady:function(t,e){return this._loaded?t.call(e||this,{target:this}):this.on("load",t,e),this},_getMapPanePos:function(){return Mt(this._mapPane)||new S(0,0)},_moved:function(){var t=this._getMapPanePos();return t&&!t.equals([0,0])},_getTopLeftPoint:function(t,e){var i=t&&e!==void 0?this._getNewPixelOrigin(t,e):this.getPixelOrigin();return i.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(t,e){var i=this.getSize()._divideBy(2);return this.project(t,e)._subtract(i)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return this.project(t,e)._subtract(n)},_latLngBoundsToNewLayerBounds:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return J([this.project(t.getSouthWest(),e)._subtract(n),this.project(t.getNorthWest(),e)._subtract(n),this.project(t.getSouthEast(),e)._subtract(n),this.project(t.getNorthEast(),e)._subtract(n)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(t){return this.latLngToLayerPoint(t).subtract(this._getCenterLayerPoint())},_limitCenter:function(t,e,i){if(!i)return t;var n=this.project(t,e),o=this.getSize().divideBy(2),r=new R(n.subtract(o),n.add(o)),c=this._getBoundsOffset(r,i,e);return Math.abs(c.x)<=1&&Math.abs(c.y)<=1?t:this.unproject(n.add(c),e)},_limitOffset:function(t,e){if(!e)return t;var i=this.getPixelBounds(),n=new R(i.min.add(t),i.max.add(t));return t.add(this._getBoundsOffset(n,e))},_getBoundsOffset:function(t,e,i){var n=J(this.project(e.getNorthEast(),i),this.project(e.getSouthWest(),i)),o=n.min.subtract(t.min),r=n.max.subtract(t.max),c=this._rebound(o.x,-r.x),f=this._rebound(o.y,-r.y);return new S(c,f)},_rebound:function(t,e){return t+e>0?Math.round(t-e)/2:Math.max(0,Math.ceil(t))-Math.max(0,Math.floor(e))},_limitZoom:function(t){var e=this.getMinZoom(),i=this.getMaxZoom(),n=v.any3d?this.options.zoomSnap:1;return n&&(t=Math.round(t/n)*n),Math.max(e,Math.min(i,t))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){H(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(t,e){var i=this._getCenterOffset(t)._trunc();return(e&&e.animate)!==!0&&!this.getSize().contains(i)?!1:(this.panBy(i,e),!0)},_createAnimProxy:function(){var t=this._proxy=O("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(t),this.on("zoomanim",function(e){var i=ci,n=this._proxy.style[i];kt(this._proxy,this.project(e.center,e.zoom),this.getZoomScale(e.zoom,1)),n===this._proxy.style[i]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){D(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var t=this.getCenter(),e=this.getZoom();kt(this._proxy,this.project(t,e),this.getZoomScale(e,1))},_catchTransitionEnd:function(t){this._animatingZoom&&t.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(t,e,i){if(this._animatingZoom)return!0;if(i=i||{},!this._zoomAnimated||i.animate===!1||this._nothingToAnimate()||Math.abs(e-this._zoom)>this.options.zoomAnimationThreshold)return!1;var n=this.getZoomScale(e),o=this._getCenterOffset(t)._divideBy(1-1/n);return i.animate!==!0&&!this.getSize().contains(o)?!1:(Y(function(){this._moveStart(!0,i.noMoveStart||!1)._animateZoom(t,e,!0)},this),!0)},_animateZoom:function(t,e,i,n){this._mapPane&&(i&&(this._animatingZoom=!0,this._animateToCenter=t,this._animateToZoom=e,M(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:t,zoom:e,noUpdate:n}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(h(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&H(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function zr(t,e){return new A(t,e)}var at=pt.extend({options:{position:"topright"},initialize:function(t){$(this,t)},getPosition:function(){return this.options.position},setPosition:function(t){var e=this._map;return e&&e.removeControl(this),this.options.position=t,e&&e.addControl(this),this},getContainer:function(){return this._container},addTo:function(t){this.remove(),this._map=t;var e=this._container=this.onAdd(t),i=this.getPosition(),n=t._controlCorners[i];return M(e,"leaflet-control"),i.indexOf("bottom")!==-1?n.insertBefore(e,n.firstChild):n.appendChild(e),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(D(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(t){this._map&&t&&t.screenX>0&&t.screenY>0&&this._map.getContainer().focus()}}),re=function(t){return new at(t)};A.include({addControl:function(t){return t.addTo(this),this},removeControl:function(t){return t.remove(),this},_initControlPos:function(){var t=this._controlCorners={},e="leaflet-",i=this._controlContainer=O("div",e+"control-container",this._container);function n(o,r){var c=e+o+" "+e+r;t[o+r]=O("div",c,i)}n("top","left"),n("top","right"),n("bottom","left"),n("bottom","right")},_clearControlPos:function(){for(var t in this._controlCorners)D(this._controlCorners[t]);D(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var Zn=at.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(t,e,i,n){return i<n?-1:n<i?1:0}},initialize:function(t,e,i){$(this,i),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var n in t)this._addLayer(t[n],n);for(n in e)this._addLayer(e[n],n,!0)},onAdd:function(t){this._initLayout(),this._update(),this._map=t,t.on("zoomend",this._checkDisabledLayers,this);for(var e=0;e<this._layers.length;e++)this._layers[e].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(t){return at.prototype.addTo.call(this,t),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var t=0;t<this._layers.length;t++)this._layers[t].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(t,e){return this._addLayer(t,e),this._map?this._update():this},addOverlay:function(t,e){return this._addLayer(t,e,!0),this._map?this._update():this},removeLayer:function(t){t.off("add remove",this._onLayerChange,this);var e=this._getLayer(d(t));return e&&this._layers.splice(this._layers.indexOf(e),1),this._map?this._update():this},expand:function(){M(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var t=this._map.getSize().y-(this._container.offsetTop+50);return t<this._section.clientHeight?(M(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=t+"px"):H(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return H(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var t="leaflet-control-layers",e=this._container=O("div",t),i=this.options.collapsed;e.setAttribute("aria-haspopup",!0),oe(e),Pi(e);var n=this._section=O("section",t+"-list");i&&(this._map.on("click",this.collapse,this),k(e,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var o=this._layersLink=O("a",t+"-toggle",e);o.href="#",o.title="Layers",o.setAttribute("role","button"),k(o,{keydown:function(r){r.keyCode===13&&this._expandSafely()},click:function(r){j(r),this._expandSafely()}},this),i||this.expand(),this._baseLayersList=O("div",t+"-base",n),this._separator=O("div",t+"-separator",n),this._overlaysList=O("div",t+"-overlays",n),e.appendChild(n)},_getLayer:function(t){for(var e=0;e<this._layers.length;e++)if(this._layers[e]&&d(this._layers[e].layer)===t)return this._layers[e]},_addLayer:function(t,e,i){this._map&&t.on("add remove",this._onLayerChange,this),this._layers.push({layer:t,name:e,overlay:i}),this.options.sortLayers&&this._layers.sort(h(function(n,o){return this.options.sortFunction(n.layer,o.layer,n.name,o.name)},this)),this.options.autoZIndex&&t.setZIndex&&(this._lastZIndex++,t.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Le(this._baseLayersList),Le(this._overlaysList),this._layerControlInputs=[];var t,e,i,n,o=0;for(i=0;i<this._layers.length;i++)n=this._layers[i],this._addItem(n),e=e||n.overlay,t=t||!n.overlay,o+=n.overlay?0:1;return this.options.hideSingleBase&&(t=t&&o>1,this._baseLayersList.style.display=t?"":"none"),this._separator.style.display=e&&t?"":"none",this},_onLayerChange:function(t){this._handlingClick||this._update();var e=this._getLayer(d(t.target)),i=e.overlay?t.type==="add"?"overlayadd":"overlayremove":t.type==="add"?"baselayerchange":null;i&&this._map.fire(i,e)},_createRadioElement:function(t,e){var i='<input type="radio" class="leaflet-control-layers-selector" name="'+t+'"'+(e?' checked="checked"':"")+"/>",n=document.createElement("div");return n.innerHTML=i,n.firstChild},_addItem:function(t){var e=document.createElement("label"),i=this._map.hasLayer(t.layer),n;t.overlay?(n=document.createElement("input"),n.type="checkbox",n.className="leaflet-control-layers-selector",n.defaultChecked=i):n=this._createRadioElement("leaflet-base-layers_"+d(this),i),this._layerControlInputs.push(n),n.layerId=d(t.layer),k(n,"click",this._onInputClick,this);var o=document.createElement("span");o.innerHTML=" "+t.name;var r=document.createElement("span");e.appendChild(r),r.appendChild(n),r.appendChild(o);var c=t.overlay?this._overlaysList:this._baseLayersList;return c.appendChild(e),this._checkDisabledLayers(),e},_onInputClick:function(){if(!this._preventClick){var t=this._layerControlInputs,e,i,n=[],o=[];this._handlingClick=!0;for(var r=t.length-1;r>=0;r--)e=t[r],i=this._getLayer(e.layerId).layer,e.checked?n.push(i):e.checked||o.push(i);for(r=0;r<o.length;r++)this._map.hasLayer(o[r])&&this._map.removeLayer(o[r]);for(r=0;r<n.length;r++)this._map.hasLayer(n[r])||this._map.addLayer(n[r]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var t=this._layerControlInputs,e,i,n=this._map.getZoom(),o=t.length-1;o>=0;o--)e=t[o],i=this._getLayer(e.layerId).layer,e.disabled=i.options.minZoom!==void 0&&n<i.options.minZoom||i.options.maxZoom!==void 0&&n>i.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var t=this._section;this._preventClick=!0,k(t,"click",j),this.expand();var e=this;setTimeout(function(){N(t,"click",j),e._preventClick=!1})}}),Er=function(t,e,i){return new Zn(t,e,i)},Ti=at.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(t){var e="leaflet-control-zoom",i=O("div",e+" leaflet-bar"),n=this.options;return this._zoomInButton=this._createButton(n.zoomInText,n.zoomInTitle,e+"-in",i,this._zoomIn),this._zoomOutButton=this._createButton(n.zoomOutText,n.zoomOutTitle,e+"-out",i,this._zoomOut),this._updateDisabled(),t.on("zoomend zoomlevelschange",this._updateDisabled,this),i},onRemove:function(t){t.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(t){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(t.shiftKey?3:1))},_zoomOut:function(t){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(t.shiftKey?3:1))},_createButton:function(t,e,i,n,o){var r=O("a",i,n);return r.innerHTML=t,r.href="#",r.title=e,r.setAttribute("role","button"),r.setAttribute("aria-label",e),oe(r),k(r,"click",Et),k(r,"click",o,this),k(r,"click",this._refocusOnMap,this),r},_updateDisabled:function(){var t=this._map,e="leaflet-disabled";H(this._zoomInButton,e),H(this._zoomOutButton,e),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||t._zoom===t.getMinZoom())&&(M(this._zoomOutButton,e),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||t._zoom===t.getMaxZoom())&&(M(this._zoomInButton,e),this._zoomInButton.setAttribute("aria-disabled","true"))}});A.mergeOptions({zoomControl:!0}),A.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new Ti,this.addControl(this.zoomControl))});var Cr=function(t){return new Ti(t)},Bn=at.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(t){var e="leaflet-control-scale",i=O("div",e),n=this.options;return this._addScales(n,e+"-line",i),t.on(n.updateWhenIdle?"moveend":"move",this._update,this),t.whenReady(this._update,this),i},onRemove:function(t){t.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(t,e,i){t.metric&&(this._mScale=O("div",e,i)),t.imperial&&(this._iScale=O("div",e,i))},_update:function(){var t=this._map,e=t.getSize().y/2,i=t.distance(t.containerPointToLatLng([0,e]),t.containerPointToLatLng([this.options.maxWidth,e]));this._updateScales(i)},_updateScales:function(t){this.options.metric&&t&&this._updateMetric(t),this.options.imperial&&t&&this._updateImperial(t)},_updateMetric:function(t){var e=this._getRoundNum(t),i=e<1e3?e+" m":e/1e3+" km";this._updateScale(this._mScale,i,e/t)},_updateImperial:function(t){var e=t*3.2808399,i,n,o;e>5280?(i=e/5280,n=this._getRoundNum(i),this._updateScale(this._iScale,n+" mi",n/i)):(o=this._getRoundNum(e),this._updateScale(this._iScale,o+" ft",o/e))},_updateScale:function(t,e,i){t.style.width=Math.round(this.options.maxWidth*i)+"px",t.innerHTML=e},_getRoundNum:function(t){var e=Math.pow(10,(Math.floor(t)+"").length-1),i=t/e;return i=i>=10?10:i>=5?5:i>=3?3:i>=2?2:1,e*i}}),Ar=function(t){return new Bn(t)},$r='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',Si=at.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(v.inlineSvg?$r+" ":"")+"Leaflet</a>"},initialize:function(t){$(this,t),this._attributions={}},onAdd:function(t){t.attributionControl=this,this._container=O("div","leaflet-control-attribution"),oe(this._container);for(var e in t._layers)t._layers[e].getAttribution&&this.addAttribution(t._layers[e].getAttribution());return this._update(),t.on("layeradd",this._addAttribution,this),this._container},onRemove:function(t){t.off("layeradd",this._addAttribution,this)},_addAttribution:function(t){t.layer.getAttribution&&(this.addAttribution(t.layer.getAttribution()),t.layer.once("remove",function(){this.removeAttribution(t.layer.getAttribution())},this))},setPrefix:function(t){return this.options.prefix=t,this._update(),this},addAttribution:function(t){return t?(this._attributions[t]||(this._attributions[t]=0),this._attributions[t]++,this._update(),this):this},removeAttribution:function(t){return t?(this._attributions[t]&&(this._attributions[t]--,this._update()),this):this},_update:function(){if(this._map){var t=[];for(var e in this._attributions)this._attributions[e]&&t.push(e);var i=[];this.options.prefix&&i.push(this.options.prefix),t.length&&i.push(t.join(", ")),this._container.innerHTML=i.join(' <span aria-hidden="true">|</span> ')}}});A.mergeOptions({attributionControl:!0}),A.addInitHook(function(){this.options.attributionControl&&new Si().addTo(this)});var Or=function(t){return new Si(t)};at.Layers=Zn,at.Zoom=Ti,at.Scale=Bn,at.Attribution=Si,re.layers=Er,re.zoom=Cr,re.scale=Ar,re.attribution=Or;var dt=pt.extend({initialize:function(t){this._map=t},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});dt.addTo=function(t,e){return t.addHandler(e,this),this};var Ir={Events:et},Nn=v.touch?"touchstart mousedown":"mousedown",bt=Yt.extend({options:{clickTolerance:3},initialize:function(t,e,i,n){$(this,n),this._element=t,this._dragStartTarget=e||t,this._preventOutline=i},enable:function(){this._enabled||(k(this._dragStartTarget,Nn,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(bt._dragging===this&&this.finishDrag(!0),N(this._dragStartTarget,Nn,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(t){if(this._enabled&&(this._moved=!1,!di(this._element,"leaflet-zoom-anim"))){if(t.touches&&t.touches.length!==1){bt._dragging===this&&this.finishDrag();return}if(!(bt._dragging||t.shiftKey||t.which!==1&&t.button!==1&&!t.touches)&&(bt._dragging=this,this._preventOutline&&vi(this._element),mi(),ee(),!this._moving)){this.fire("down");var e=t.touches?t.touches[0]:t,i=En(this._element);this._startPoint=new S(e.clientX,e.clientY),this._startPos=Mt(this._element),this._parentScale=yi(i);var n=t.type==="mousedown";k(document,n?"mousemove":"touchmove",this._onMove,this),k(document,n?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(t){if(this._enabled){if(t.touches&&t.touches.length>1){this._moved=!0;return}var e=t.touches&&t.touches.length===1?t.touches[0]:t,i=new S(e.clientX,e.clientY)._subtract(this._startPoint);!i.x&&!i.y||Math.abs(i.x)+Math.abs(i.y)<this.options.clickTolerance||(i.x/=this._parentScale.x,i.y/=this._parentScale.y,j(t),this._moved||(this.fire("dragstart"),this._moved=!0,M(document.body,"leaflet-dragging"),this._lastTarget=t.target||t.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),M(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(i),this._moving=!0,this._lastEvent=t,this._updatePosition())}},_updatePosition:function(){var t={originalEvent:this._lastEvent};this.fire("predrag",t),W(this._element,this._newPos),this.fire("drag",t)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(t){H(document.body,"leaflet-dragging"),this._lastTarget&&(H(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),N(document,"mousemove touchmove",this._onMove,this),N(document,"mouseup touchend touchcancel",this._onUp,this),_i(),ie();var e=this._moved&&this._moving;this._moving=!1,bt._dragging=!1,e&&this.fire("dragend",{noInertia:t,distance:this._newPos.distanceTo(this._startPos)})}});function Rn(t,e,i){var n,o=[1,4,2,8],r,c,f,p,_,g,w,z;for(r=0,g=t.length;r<g;r++)t[r]._code=Ct(t[r],e);for(f=0;f<4;f++){for(w=o[f],n=[],r=0,g=t.length,c=g-1;r<g;c=r++)p=t[r],_=t[c],p._code&w?_._code&w||(z=ze(_,p,w,e,i),z._code=Ct(z,e),n.push(z)):(_._code&w&&(z=ze(_,p,w,e,i),z._code=Ct(z,e),n.push(z)),n.push(p));t=n}return t}function Dn(t,e){var i,n,o,r,c,f,p,_,g;if(!t||t.length===0)throw new Error("latlngs not passed");ot(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var w=C([0,0]),z=F(t),K=z.getNorthWest().distanceTo(z.getSouthWest())*z.getNorthEast().distanceTo(z.getNorthWest());K<1700&&(w=ki(t));var V=t.length,rt=[];for(i=0;i<V;i++){var Q=C(t[i]);rt.push(e.project(C([Q.lat-w.lat,Q.lng-w.lng])))}for(f=p=_=0,i=0,n=V-1;i<V;n=i++)o=rt[i],r=rt[n],c=o.y*r.x-r.y*o.x,p+=(o.x+r.x)*c,_+=(o.y+r.y)*c,f+=c*3;f===0?g=rt[0]:g=[p/f,_/f];var Vt=e.unproject(T(g));return C([Vt.lat+w.lat,Vt.lng+w.lng])}function ki(t){for(var e=0,i=0,n=0,o=0;o<t.length;o++){var r=C(t[o]);e+=r.lat,i+=r.lng,n++}return C([e/n,i/n])}var Zr={__proto__:null,clipPolygon:Rn,polygonCenter:Dn,centroid:ki};function Hn(t,e){if(!e||!t.length)return t.slice();var i=e*e;return t=Rr(t,i),t=Nr(t,i),t}function Fn(t,e,i){return Math.sqrt(se(t,e,i,!0))}function Br(t,e,i){return se(t,e,i)}function Nr(t,e){var i=t.length,n=typeof Uint8Array<"u"?Uint8Array:Array,o=new n(i);o[0]=o[i-1]=1,Mi(t,o,e,0,i-1);var r,c=[];for(r=0;r<i;r++)o[r]&&c.push(t[r]);return c}function Mi(t,e,i,n,o){var r=0,c,f,p;for(f=n+1;f<=o-1;f++)p=se(t[f],t[n],t[o],!0),p>r&&(c=f,r=p);r>i&&(e[c]=1,Mi(t,e,i,n,c),Mi(t,e,i,c,o))}function Rr(t,e){for(var i=[t[0]],n=1,o=0,r=t.length;n<r;n++)Dr(t[n],t[o])>e&&(i.push(t[n]),o=n);return o<r-1&&i.push(t[r-1]),i}var Wn;function Un(t,e,i,n,o){var r=n?Wn:Ct(t,i),c=Ct(e,i),f,p,_;for(Wn=c;;){if(!(r|c))return[t,e];if(r&c)return!1;f=r||c,p=ze(t,e,f,i,o),_=Ct(p,i),f===r?(t=p,r=_):(e=p,c=_)}}function ze(t,e,i,n,o){var r=e.x-t.x,c=e.y-t.y,f=n.min,p=n.max,_,g;return i&8?(_=t.x+r*(p.y-t.y)/c,g=p.y):i&4?(_=t.x+r*(f.y-t.y)/c,g=f.y):i&2?(_=p.x,g=t.y+c*(p.x-t.x)/r):i&1&&(_=f.x,g=t.y+c*(f.x-t.x)/r),new S(_,g,o)}function Ct(t,e){var i=0;return t.x<e.min.x?i|=1:t.x>e.max.x&&(i|=2),t.y<e.min.y?i|=4:t.y>e.max.y&&(i|=8),i}function Dr(t,e){var i=e.x-t.x,n=e.y-t.y;return i*i+n*n}function se(t,e,i,n){var o=e.x,r=e.y,c=i.x-o,f=i.y-r,p=c*c+f*f,_;return p>0&&(_=((t.x-o)*c+(t.y-r)*f)/p,_>1?(o=i.x,r=i.y):_>0&&(o+=c*_,r+=f*_)),c=t.x-o,f=t.y-r,n?c*c+f*f:new S(o,r)}function ot(t){return!st(t[0])||typeof t[0][0]!="object"&&typeof t[0][0]<"u"}function Vn(t){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),ot(t)}function qn(t,e){var i,n,o,r,c,f,p,_;if(!t||t.length===0)throw new Error("latlngs not passed");ot(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var g=C([0,0]),w=F(t),z=w.getNorthWest().distanceTo(w.getSouthWest())*w.getNorthEast().distanceTo(w.getNorthWest());z<1700&&(g=ki(t));var K=t.length,V=[];for(i=0;i<K;i++){var rt=C(t[i]);V.push(e.project(C([rt.lat-g.lat,rt.lng-g.lng])))}for(i=0,n=0;i<K-1;i++)n+=V[i].distanceTo(V[i+1])/2;if(n===0)_=V[0];else for(i=0,r=0;i<K-1;i++)if(c=V[i],f=V[i+1],o=c.distanceTo(f),r+=o,r>n){p=(r-n)/o,_=[f.x-p*(f.x-c.x),f.y-p*(f.y-c.y)];break}var Q=e.unproject(T(_));return C([Q.lat+g.lat,Q.lng+g.lng])}var Hr={__proto__:null,simplify:Hn,pointToSegmentDistance:Fn,closestPointOnSegment:Br,clipSegment:Un,_getEdgeIntersection:ze,_getBitCode:Ct,_sqClosestPointOnSegment:se,isFlat:ot,_flat:Vn,polylineCenter:qn},zi={project:function(t){return new S(t.lng,t.lat)},unproject:function(t){return new Z(t.y,t.x)},bounds:new R([-180,-90],[180,90])},Ei={R:6378137,R_MINOR:6356752314245179e-9,bounds:new R([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(t){var e=Math.PI/180,i=this.R,n=t.lat*e,o=this.R_MINOR/i,r=Math.sqrt(1-o*o),c=r*Math.sin(n),f=Math.tan(Math.PI/4-n/2)/Math.pow((1-c)/(1+c),r/2);return n=-i*Math.log(Math.max(f,1e-10)),new S(t.lng*e*i,n)},unproject:function(t){for(var e=180/Math.PI,i=this.R,n=this.R_MINOR/i,o=Math.sqrt(1-n*n),r=Math.exp(-t.y/i),c=Math.PI/2-2*Math.atan(r),f=0,p=.1,_;f<15&&Math.abs(p)>1e-7;f++)_=o*Math.sin(c),_=Math.pow((1-_)/(1+_),o/2),p=Math.PI/2-2*Math.atan(r*_)-c,c+=p;return new Z(c*e,t.x*e/i)}},Fr={__proto__:null,LonLat:zi,Mercator:Ei,SphericalMercator:ii},Wr=a({},wt,{code:"EPSG:3395",projection:Ei,transformation:(function(){var t=.5/(Math.PI*Ei.R);return Jt(t,.5,-t,.5)})()}),jn=a({},wt,{code:"EPSG:4326",projection:zi,transformation:Jt(1/180,1,-1/180,.5)}),Ur=a({},mt,{projection:zi,transformation:Jt(1,0,-1,0),scale:function(t){return Math.pow(2,t)},zoom:function(t){return Math.log(t)/Math.LN2},distance:function(t,e){var i=e.lng-t.lng,n=e.lat-t.lat;return Math.sqrt(i*i+n*n)},infinite:!0});mt.Earth=wt,mt.EPSG3395=Wr,mt.EPSG3857=oi,mt.EPSG900913=Yo,mt.EPSG4326=jn,mt.Simple=Ur;var lt=Yt.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(t){return t.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(t){return t&&t.removeLayer(this),this},getPane:function(t){return this._map.getPane(t?this.options[t]||t:this.options.pane)},addInteractiveTarget:function(t){return this._map._targets[d(t)]=this,this},removeInteractiveTarget:function(t){return delete this._map._targets[d(t)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(t){var e=t.target;if(e.hasLayer(this)){if(this._map=e,this._zoomAnimated=e._zoomAnimated,this.getEvents){var i=this.getEvents();e.on(i,this),this.once("remove",function(){e.off(i,this)},this)}this.onAdd(e),this.fire("add"),e.fire("layeradd",{layer:this})}}});A.include({addLayer:function(t){if(!t._layerAdd)throw new Error("The provided object is not a Layer.");var e=d(t);return this._layers[e]?this:(this._layers[e]=t,t._mapToAdd=this,t.beforeAdd&&t.beforeAdd(this),this.whenReady(t._layerAdd,t),this)},removeLayer:function(t){var e=d(t);return this._layers[e]?(this._loaded&&t.onRemove(this),delete this._layers[e],this._loaded&&(this.fire("layerremove",{layer:t}),t.fire("remove")),t._map=t._mapToAdd=null,this):this},hasLayer:function(t){return d(t)in this._layers},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},_addLayers:function(t){t=t?st(t)?t:[t]:[];for(var e=0,i=t.length;e<i;e++)this.addLayer(t[e])},_addZoomLimit:function(t){(!isNaN(t.options.maxZoom)||!isNaN(t.options.minZoom))&&(this._zoomBoundLayers[d(t)]=t,this._updateZoomLevels())},_removeZoomLimit:function(t){var e=d(t);this._zoomBoundLayers[e]&&(delete this._zoomBoundLayers[e],this._updateZoomLevels())},_updateZoomLevels:function(){var t=1/0,e=-1/0,i=this._getZoomSpan();for(var n in this._zoomBoundLayers){var o=this._zoomBoundLayers[n].options;t=o.minZoom===void 0?t:Math.min(t,o.minZoom),e=o.maxZoom===void 0?e:Math.max(e,o.maxZoom)}this._layersMaxZoom=e===-1/0?void 0:e,this._layersMinZoom=t===1/0?void 0:t,i!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var Dt=lt.extend({initialize:function(t,e){$(this,e),this._layers={};var i,n;if(t)for(i=0,n=t.length;i<n;i++)this.addLayer(t[i])},addLayer:function(t){var e=this.getLayerId(t);return this._layers[e]=t,this._map&&this._map.addLayer(t),this},removeLayer:function(t){var e=t in this._layers?t:this.getLayerId(t);return this._map&&this._layers[e]&&this._map.removeLayer(this._layers[e]),delete this._layers[e],this},hasLayer:function(t){var e=typeof t=="number"?t:this.getLayerId(t);return e in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(t){var e=Array.prototype.slice.call(arguments,1),i,n;for(i in this._layers)n=this._layers[i],n[t]&&n[t].apply(n,e);return this},onAdd:function(t){this.eachLayer(t.addLayer,t)},onRemove:function(t){this.eachLayer(t.removeLayer,t)},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},getLayer:function(t){return this._layers[t]},getLayers:function(){var t=[];return this.eachLayer(t.push,t),t},setZIndex:function(t){return this.invoke("setZIndex",t)},getLayerId:function(t){return d(t)}}),Vr=function(t,e){return new Dt(t,e)},_t=Dt.extend({addLayer:function(t){return this.hasLayer(t)?this:(t.addEventParent(this),Dt.prototype.addLayer.call(this,t),this.fire("layeradd",{layer:t}))},removeLayer:function(t){return this.hasLayer(t)?(t in this._layers&&(t=this._layers[t]),t.removeEventParent(this),Dt.prototype.removeLayer.call(this,t),this.fire("layerremove",{layer:t})):this},setStyle:function(t){return this.invoke("setStyle",t)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var t=new X;for(var e in this._layers){var i=this._layers[e];t.extend(i.getBounds?i.getBounds():i.getLatLng())}return t}}),qr=function(t,e){return new _t(t,e)},Ht=pt.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(t){$(this,t)},createIcon:function(t){return this._createIcon("icon",t)},createShadow:function(t){return this._createIcon("shadow",t)},_createIcon:function(t,e){var i=this._getIconUrl(t);if(!i){if(t==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var n=this._createImg(i,e&&e.tagName==="IMG"?e:null);return this._setIconStyles(n,t),(this.options.crossOrigin||this.options.crossOrigin==="")&&(n.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),n},_setIconStyles:function(t,e){var i=this.options,n=i[e+"Size"];typeof n=="number"&&(n=[n,n]);var o=T(n),r=T(e==="shadow"&&i.shadowAnchor||i.iconAnchor||o&&o.divideBy(2,!0));t.className="leaflet-marker-"+e+" "+(i.className||""),r&&(t.style.marginLeft=-r.x+"px",t.style.marginTop=-r.y+"px"),o&&(t.style.width=o.x+"px",t.style.height=o.y+"px")},_createImg:function(t,e){return e=e||document.createElement("img"),e.src=t,e},_getIconUrl:function(t){return v.retina&&this.options[t+"RetinaUrl"]||this.options[t+"Url"]}});function jr(t){return new Ht(t)}var ae=Ht.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(t){return typeof ae.imagePath!="string"&&(ae.imagePath=this._detectIconPath()),(this.options.imagePath||ae.imagePath)+Ht.prototype._getIconUrl.call(this,t)},_stripUrl:function(t){var e=function(i,n,o){var r=n.exec(i);return r&&r[o]};return t=e(t,/^url\((['"])?(.+)\1\)$/,2),t&&e(t,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var t=O("div","leaflet-default-icon-path",document.body),e=te(t,"background-image")||te(t,"backgroundImage");if(document.body.removeChild(t),e=this._stripUrl(e),e)return e;var i=document.querySelector('link[href$="leaflet.css"]');return i?i.href.substring(0,i.href.length-11-1):""}}),Gn=dt.extend({initialize:function(t){this._marker=t},addHooks:function(){var t=this._marker._icon;this._draggable||(this._draggable=new bt(t,t,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),M(t,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&H(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(t){var e=this._marker,i=e._map,n=this._marker.options.autoPanSpeed,o=this._marker.options.autoPanPadding,r=Mt(e._icon),c=i.getPixelBounds(),f=i.getPixelOrigin(),p=J(c.min._subtract(f).add(o),c.max._subtract(f).subtract(o));if(!p.contains(r)){var _=T((Math.max(p.max.x,r.x)-p.max.x)/(c.max.x-p.max.x)-(Math.min(p.min.x,r.x)-p.min.x)/(c.min.x-p.min.x),(Math.max(p.max.y,r.y)-p.max.y)/(c.max.y-p.max.y)-(Math.min(p.min.y,r.y)-p.min.y)/(c.min.y-p.min.y)).multiplyBy(n);i.panBy(_,{animate:!1}),this._draggable._newPos._add(_),this._draggable._startPos._add(_),W(e._icon,this._draggable._newPos),this._onDrag(t),this._panRequest=Y(this._adjustPan.bind(this,t))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(t){this._marker.options.autoPan&&(it(this._panRequest),this._panRequest=Y(this._adjustPan.bind(this,t)))},_onDrag:function(t){var e=this._marker,i=e._shadow,n=Mt(e._icon),o=e._map.layerPointToLatLng(n);i&&W(i,n),e._latlng=o,t.latlng=o,t.oldLatLng=this._oldLatLng,e.fire("move",t).fire("drag",t)},_onDragEnd:function(t){it(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",t)}}),Ee=lt.extend({options:{icon:new ae,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(t,e){$(this,e),this._latlng=C(t)},onAdd:function(t){this._zoomAnimated=this._zoomAnimated&&t.options.markerZoomAnimation,this._zoomAnimated&&t.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(t){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&t.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(t){var e=this._latlng;return this._latlng=C(t),this.update(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},setZIndexOffset:function(t){return this.options.zIndexOffset=t,this.update()},getIcon:function(){return this.options.icon},setIcon:function(t){return this.options.icon=t,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var t=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(t)}return this},_initIcon:function(){var t=this.options,e="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),i=t.icon.createIcon(this._icon),n=!1;i!==this._icon&&(this._icon&&this._removeIcon(),n=!0,t.title&&(i.title=t.title),i.tagName==="IMG"&&(i.alt=t.alt||"")),M(i,e),t.keyboard&&(i.tabIndex="0",i.setAttribute("role","button")),this._icon=i,t.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&k(i,"focus",this._panOnFocus,this);var o=t.icon.createShadow(this._shadow),r=!1;o!==this._shadow&&(this._removeShadow(),r=!0),o&&(M(o,e),o.alt=""),this._shadow=o,t.opacity<1&&this._updateOpacity(),n&&this.getPane().appendChild(this._icon),this._initInteraction(),o&&r&&this.getPane(t.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&N(this._icon,"focus",this._panOnFocus,this),D(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&D(this._shadow),this._shadow=null},_setPos:function(t){this._icon&&W(this._icon,t),this._shadow&&W(this._shadow,t),this._zIndex=t.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(t){this._icon&&(this._icon.style.zIndex=this._zIndex+t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center).round();this._setPos(e)},_initInteraction:function(){if(this.options.interactive&&(M(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),Gn)){var t=this.options.draggable;this.dragging&&(t=this.dragging.enabled(),this.dragging.disable()),this.dragging=new Gn(this),t&&this.dragging.enable()}},setOpacity:function(t){return this.options.opacity=t,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var t=this.options.opacity;this._icon&&nt(this._icon,t),this._shadow&&nt(this._shadow,t)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var t=this._map;if(t){var e=this.options.icon.options,i=e.iconSize?T(e.iconSize):T(0,0),n=e.iconAnchor?T(e.iconAnchor):T(0,0);t.panInside(this._latlng,{paddingTopLeft:n,paddingBottomRight:i.subtract(n)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function Gr(t,e){return new Ee(t,e)}var Pt=lt.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(t){this._renderer=t.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(t){return $(this,t),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&t&&Object.prototype.hasOwnProperty.call(t,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),Ce=Pt.extend({options:{fill:!0,radius:10},initialize:function(t,e){$(this,e),this._latlng=C(t),this._radius=this.options.radius},setLatLng:function(t){var e=this._latlng;return this._latlng=C(t),this.redraw(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(t){return this.options.radius=this._radius=t,this.redraw()},getRadius:function(){return this._radius},setStyle:function(t){var e=t&&t.radius||this._radius;return Pt.prototype.setStyle.call(this,t),this.setRadius(e),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var t=this._radius,e=this._radiusY||t,i=this._clickTolerance(),n=[t+i,e+i];this._pxBounds=new R(this._point.subtract(n),this._point.add(n))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(t){return t.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Kr(t,e){return new Ce(t,e)}var Ci=Ce.extend({initialize:function(t,e,i){if(typeof e=="number"&&(e=a({},i,{radius:e})),$(this,e),this._latlng=C(t),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(t){return this._mRadius=t,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var t=[this._radius,this._radiusY||this._radius];return new X(this._map.layerPointToLatLng(this._point.subtract(t)),this._map.layerPointToLatLng(this._point.add(t)))},setStyle:Pt.prototype.setStyle,_project:function(){var t=this._latlng.lng,e=this._latlng.lat,i=this._map,n=i.options.crs;if(n.distance===wt.distance){var o=Math.PI/180,r=this._mRadius/wt.R/o,c=i.project([e+r,t]),f=i.project([e-r,t]),p=c.add(f).divideBy(2),_=i.unproject(p).lat,g=Math.acos((Math.cos(r*o)-Math.sin(e*o)*Math.sin(_*o))/(Math.cos(e*o)*Math.cos(_*o)))/o;(isNaN(g)||g===0)&&(g=r/Math.cos(Math.PI/180*e)),this._point=p.subtract(i.getPixelOrigin()),this._radius=isNaN(g)?0:p.x-i.project([_,t-g]).x,this._radiusY=p.y-c.y}else{var w=n.unproject(n.project(this._latlng).subtract([this._mRadius,0]));this._point=i.latLngToLayerPoint(this._latlng),this._radius=this._point.x-i.latLngToLayerPoint(w).x}this._updateBounds()}});function Yr(t,e,i){return new Ci(t,e,i)}var gt=Pt.extend({options:{smoothFactor:1,noClip:!1},initialize:function(t,e){$(this,e),this._setLatLngs(t)},getLatLngs:function(){return this._latlngs},setLatLngs:function(t){return this._setLatLngs(t),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(t){for(var e=1/0,i=null,n=se,o,r,c=0,f=this._parts.length;c<f;c++)for(var p=this._parts[c],_=1,g=p.length;_<g;_++){o=p[_-1],r=p[_];var w=n(t,o,r,!0);w<e&&(e=w,i=n(t,o,r))}return i&&(i.distance=Math.sqrt(e)),i},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return qn(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(t,e){return e=e||this._defaultShape(),t=C(t),e.push(t),this._bounds.extend(t),this.redraw()},_setLatLngs:function(t){this._bounds=new X,this._latlngs=this._convertLatLngs(t)},_defaultShape:function(){return ot(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(t){for(var e=[],i=ot(t),n=0,o=t.length;n<o;n++)i?(e[n]=C(t[n]),this._bounds.extend(e[n])):e[n]=this._convertLatLngs(t[n]);return e},_project:function(){var t=new R;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,t),this._bounds.isValid()&&t.isValid()&&(this._rawPxBounds=t,this._updateBounds())},_updateBounds:function(){var t=this._clickTolerance(),e=new S(t,t);this._rawPxBounds&&(this._pxBounds=new R([this._rawPxBounds.min.subtract(e),this._rawPxBounds.max.add(e)]))},_projectLatlngs:function(t,e,i){var n=t[0]instanceof Z,o=t.length,r,c;if(n){for(c=[],r=0;r<o;r++)c[r]=this._map.latLngToLayerPoint(t[r]),i.extend(c[r]);e.push(c)}else for(r=0;r<o;r++)this._projectLatlngs(t[r],e,i)},_clipPoints:function(){var t=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}var e=this._parts,i,n,o,r,c,f,p;for(i=0,o=0,r=this._rings.length;i<r;i++)for(p=this._rings[i],n=0,c=p.length;n<c-1;n++)f=Un(p[n],p[n+1],t,n,!0),f&&(e[o]=e[o]||[],e[o].push(f[0]),(f[1]!==p[n+1]||n===c-2)&&(e[o].push(f[1]),o++))}},_simplifyPoints:function(){for(var t=this._parts,e=this.options.smoothFactor,i=0,n=t.length;i<n;i++)t[i]=Hn(t[i],e)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(t,e){var i,n,o,r,c,f,p=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(i=0,r=this._parts.length;i<r;i++)for(f=this._parts[i],n=0,c=f.length,o=c-1;n<c;o=n++)if(!(!e&&n===0)&&Fn(t,f[o],f[n])<=p)return!0;return!1}});function Jr(t,e){return new gt(t,e)}gt._flat=Vn;var Ft=gt.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Dn(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(t){var e=gt.prototype._convertLatLngs.call(this,t),i=e.length;return i>=2&&e[0]instanceof Z&&e[0].equals(e[i-1])&&e.pop(),e},_setLatLngs:function(t){gt.prototype._setLatLngs.call(this,t),ot(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return ot(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var t=this._renderer._bounds,e=this.options.weight,i=new S(e,e);if(t=new R(t.min.subtract(i),t.max.add(i)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}for(var n=0,o=this._rings.length,r;n<o;n++)r=Rn(this._rings[n],t,!0),r.length&&this._parts.push(r)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(t){var e=!1,i,n,o,r,c,f,p,_;if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(r=0,p=this._parts.length;r<p;r++)for(i=this._parts[r],c=0,_=i.length,f=_-1;c<_;f=c++)n=i[c],o=i[f],n.y>t.y!=o.y>t.y&&t.x<(o.x-n.x)*(t.y-n.y)/(o.y-n.y)+n.x&&(e=!e);return e||gt.prototype._containsPoint.call(this,t,!0)}});function Xr(t,e){return new Ft(t,e)}var vt=_t.extend({initialize:function(t,e){$(this,e),this._layers={},t&&this.addData(t)},addData:function(t){var e=st(t)?t:t.features,i,n,o;if(e){for(i=0,n=e.length;i<n;i++)o=e[i],(o.geometries||o.geometry||o.features||o.coordinates)&&this.addData(o);return this}var r=this.options;if(r.filter&&!r.filter(t))return this;var c=Ae(t,r);return c?(c.feature=Ie(t),c.defaultOptions=c.options,this.resetStyle(c),r.onEachFeature&&r.onEachFeature(t,c),this.addLayer(c)):this},resetStyle:function(t){return t===void 0?this.eachLayer(this.resetStyle,this):(t.options=a({},t.defaultOptions),this._setLayerStyle(t,this.options.style),this)},setStyle:function(t){return this.eachLayer(function(e){this._setLayerStyle(e,t)},this)},_setLayerStyle:function(t,e){t.setStyle&&(typeof e=="function"&&(e=e(t.feature)),t.setStyle(e))}});function Ae(t,e){var i=t.type==="Feature"?t.geometry:t,n=i?i.coordinates:null,o=[],r=e&&e.pointToLayer,c=e&&e.coordsToLatLng||Ai,f,p,_,g;if(!n&&!i)return null;switch(i.type){case"Point":return f=c(n),Kn(r,t,f,e);case"MultiPoint":for(_=0,g=n.length;_<g;_++)f=c(n[_]),o.push(Kn(r,t,f,e));return new _t(o);case"LineString":case"MultiLineString":return p=$e(n,i.type==="LineString"?0:1,c),new gt(p,e);case"Polygon":case"MultiPolygon":return p=$e(n,i.type==="Polygon"?1:2,c),new Ft(p,e);case"GeometryCollection":for(_=0,g=i.geometries.length;_<g;_++){var w=Ae({geometry:i.geometries[_],type:"Feature",properties:t.properties},e);w&&o.push(w)}return new _t(o);case"FeatureCollection":for(_=0,g=i.features.length;_<g;_++){var z=Ae(i.features[_],e);z&&o.push(z)}return new _t(o);default:throw new Error("Invalid GeoJSON object.")}}function Kn(t,e,i,n){return t?t(e,i):new Ee(i,n&&n.markersInheritOptions&&n)}function Ai(t){return new Z(t[1],t[0],t[2])}function $e(t,e,i){for(var n=[],o=0,r=t.length,c;o<r;o++)c=e?$e(t[o],e-1,i):(i||Ai)(t[o]),n.push(c);return n}function $i(t,e){return t=C(t),t.alt!==void 0?[B(t.lng,e),B(t.lat,e),B(t.alt,e)]:[B(t.lng,e),B(t.lat,e)]}function Oe(t,e,i,n){for(var o=[],r=0,c=t.length;r<c;r++)o.push(e?Oe(t[r],ot(t[r])?0:e-1,i,n):$i(t[r],n));return!e&&i&&o.length>0&&o.push(o[0].slice()),o}function Wt(t,e){return t.feature?a({},t.feature,{geometry:e}):Ie(e)}function Ie(t){return t.type==="Feature"||t.type==="FeatureCollection"?t:{type:"Feature",properties:{},geometry:t}}var Oi={toGeoJSON:function(t){return Wt(this,{type:"Point",coordinates:$i(this.getLatLng(),t)})}};Ee.include(Oi),Ci.include(Oi),Ce.include(Oi),gt.include({toGeoJSON:function(t){var e=!ot(this._latlngs),i=Oe(this._latlngs,e?1:0,!1,t);return Wt(this,{type:(e?"Multi":"")+"LineString",coordinates:i})}}),Ft.include({toGeoJSON:function(t){var e=!ot(this._latlngs),i=e&&!ot(this._latlngs[0]),n=Oe(this._latlngs,i?2:e?1:0,!0,t);return e||(n=[n]),Wt(this,{type:(i?"Multi":"")+"Polygon",coordinates:n})}}),Dt.include({toMultiPoint:function(t){var e=[];return this.eachLayer(function(i){e.push(i.toGeoJSON(t).geometry.coordinates)}),Wt(this,{type:"MultiPoint",coordinates:e})},toGeoJSON:function(t){var e=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(e==="MultiPoint")return this.toMultiPoint(t);var i=e==="GeometryCollection",n=[];return this.eachLayer(function(o){if(o.toGeoJSON){var r=o.toGeoJSON(t);if(i)n.push(r.geometry);else{var c=Ie(r);c.type==="FeatureCollection"?n.push.apply(n,c.features):n.push(c)}}}),i?Wt(this,{geometries:n,type:"GeometryCollection"}):{type:"FeatureCollection",features:n}}});function Yn(t,e){return new vt(t,e)}var Qr=Yn,Ze=lt.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(t,e,i){this._url=t,this._bounds=F(e),$(this,i)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(M(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){D(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(t){return this.options.opacity=t,this._image&&this._updateOpacity(),this},setStyle:function(t){return t.opacity&&this.setOpacity(t.opacity),this},bringToFront:function(){return this._map&&Nt(this._image),this},bringToBack:function(){return this._map&&Rt(this._image),this},setUrl:function(t){return this._url=t,this._image&&(this._image.src=t),this},setBounds:function(t){return this._bounds=F(t),this._map&&this._reset(),this},getEvents:function(){var t={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var t=this._url.tagName==="IMG",e=this._image=t?this._url:O("img");if(M(e,"leaflet-image-layer"),this._zoomAnimated&&M(e,"leaflet-zoom-animated"),this.options.className&&M(e,this.options.className),e.onselectstart=P,e.onmousemove=P,e.onload=h(this.fire,this,"load"),e.onerror=h(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(e.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),t){this._url=e.src;return}e.src=this._url,e.alt=this.options.alt},_animateZoom:function(t){var e=this._map.getZoomScale(t.zoom),i=this._map._latLngBoundsToNewLayerBounds(this._bounds,t.zoom,t.center).min;kt(this._image,i,e)},_reset:function(){var t=this._image,e=new R(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),i=e.getSize();W(t,e.min),t.style.width=i.x+"px",t.style.height=i.y+"px"},_updateOpacity:function(){nt(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var t=this.options.errorOverlayUrl;t&&this._url!==t&&(this._url=t,this._image.src=t)},getCenter:function(){return this._bounds.getCenter()}}),ts=function(t,e,i){return new Ze(t,e,i)},Jn=Ze.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var t=this._url.tagName==="VIDEO",e=this._image=t?this._url:O("video");if(M(e,"leaflet-image-layer"),this._zoomAnimated&&M(e,"leaflet-zoom-animated"),this.options.className&&M(e,this.options.className),e.onselectstart=P,e.onmousemove=P,e.onloadeddata=h(this.fire,this,"load"),t){for(var i=e.getElementsByTagName("source"),n=[],o=0;o<i.length;o++)n.push(i[o].src);this._url=i.length>0?n:[e.src];return}st(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(e.style,"objectFit")&&(e.style.objectFit="fill"),e.autoplay=!!this.options.autoplay,e.loop=!!this.options.loop,e.muted=!!this.options.muted,e.playsInline=!!this.options.playsInline;for(var r=0;r<this._url.length;r++){var c=O("source");c.src=this._url[r],e.appendChild(c)}}});function es(t,e,i){return new Jn(t,e,i)}var Xn=Ze.extend({_initImage:function(){var t=this._image=this._url;M(t,"leaflet-image-layer"),this._zoomAnimated&&M(t,"leaflet-zoom-animated"),this.options.className&&M(t,this.options.className),t.onselectstart=P,t.onmousemove=P}});function is(t,e,i){return new Xn(t,e,i)}var ft=lt.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(t,e){t&&(t instanceof Z||st(t))?(this._latlng=C(t),$(this,e)):($(this,t),this._source=e),this.options.content&&(this._content=this.options.content)},openOn:function(t){return t=arguments.length?t:this._source._map,t.hasLayer(this)||t.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(t){return this._map?this.close():(arguments.length?this._source=t:t=this._source,this._prepareOpen(),this.openOn(t._map)),this},onAdd:function(t){this._zoomAnimated=t._zoomAnimated,this._container||this._initLayout(),t._fadeAnimated&&nt(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),t._fadeAnimated&&nt(this._container,1),this.bringToFront(),this.options.interactive&&(M(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(t){t._fadeAnimated?(nt(this._container,0),this._removeTimeout=setTimeout(h(D,void 0,this._container),200)):D(this._container),this.options.interactive&&(H(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(t){return this._latlng=C(t),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(t){return this._content=t,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var t={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&Nt(this._container),this},bringToBack:function(){return this._map&&Rt(this._container),this},_prepareOpen:function(t){var e=this._source;if(!e._map)return!1;if(e instanceof _t){e=null;var i=this._source._layers;for(var n in i)if(i[n]._map){e=i[n];break}if(!e)return!1;this._source=e}if(!t)if(e.getCenter)t=e.getCenter();else if(e.getLatLng)t=e.getLatLng();else if(e.getBounds)t=e.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(t),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var t=this._contentNode,e=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof e=="string")t.innerHTML=e;else{for(;t.hasChildNodes();)t.removeChild(t.firstChild);t.appendChild(e)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var t=this._map.latLngToLayerPoint(this._latlng),e=T(this.options.offset),i=this._getAnchor();this._zoomAnimated?W(this._container,t.add(i)):e=e.add(t).add(i);var n=this._containerBottom=-e.y,o=this._containerLeft=-Math.round(this._containerWidth/2)+e.x;this._container.style.bottom=n+"px",this._container.style.left=o+"px"}},_getAnchor:function(){return[0,0]}});A.include({_initOverlay:function(t,e,i,n){var o=e;return o instanceof t||(o=new t(n).setContent(e)),i&&o.setLatLng(i),o}}),lt.include({_initOverlay:function(t,e,i,n){var o=i;return o instanceof t?($(o,n),o._source=this):(o=e&&!n?e:new t(n,this),o.setContent(i)),o}});var Be=ft.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(t){return t=arguments.length?t:this._source._map,!t.hasLayer(this)&&t._popup&&t._popup.options.autoClose&&t.removeLayer(t._popup),t._popup=this,ft.prototype.openOn.call(this,t)},onAdd:function(t){ft.prototype.onAdd.call(this,t),t.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Pt||this._source.on("preclick",zt))},onRemove:function(t){ft.prototype.onRemove.call(this,t),t.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Pt||this._source.off("preclick",zt))},getEvents:function(){var t=ft.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(t.preclick=this.close),this.options.keepInView&&(t.moveend=this._adjustPan),t},_initLayout:function(){var t="leaflet-popup",e=this._container=O("div",t+" "+(this.options.className||"")+" leaflet-zoom-animated"),i=this._wrapper=O("div",t+"-content-wrapper",e);if(this._contentNode=O("div",t+"-content",i),oe(e),Pi(this._contentNode),k(e,"contextmenu",zt),this._tipContainer=O("div",t+"-tip-container",e),this._tip=O("div",t+"-tip",this._tipContainer),this.options.closeButton){var n=this._closeButton=O("a",t+"-close-button",e);n.setAttribute("role","button"),n.setAttribute("aria-label","Close popup"),n.href="#close",n.innerHTML='<span aria-hidden="true">&#215;</span>',k(n,"click",function(o){j(o),this.close()},this)}},_updateLayout:function(){var t=this._contentNode,e=t.style;e.width="",e.whiteSpace="nowrap";var i=t.offsetWidth;i=Math.min(i,this.options.maxWidth),i=Math.max(i,this.options.minWidth),e.width=i+1+"px",e.whiteSpace="",e.height="";var n=t.offsetHeight,o=this.options.maxHeight,r="leaflet-popup-scrolled";o&&n>o?(e.height=o+"px",M(t,r)):H(t,r),this._containerWidth=this._container.offsetWidth},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center),i=this._getAnchor();W(this._container,e.add(i))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var t=this._map,e=parseInt(te(this._container,"marginBottom"),10)||0,i=this._container.offsetHeight+e,n=this._containerWidth,o=new S(this._containerLeft,-i-this._containerBottom);o._add(Mt(this._container));var r=t.layerPointToContainerPoint(o),c=T(this.options.autoPanPadding),f=T(this.options.autoPanPaddingTopLeft||c),p=T(this.options.autoPanPaddingBottomRight||c),_=t.getSize(),g=0,w=0;r.x+n+p.x>_.x&&(g=r.x+n-_.x+p.x),r.x-g-f.x<0&&(g=r.x-f.x),r.y+i+p.y>_.y&&(w=r.y+i-_.y+p.y),r.y-w-f.y<0&&(w=r.y-f.y),(g||w)&&(this.options.keepInView&&(this._autopanning=!0),t.fire("autopanstart").panBy([g,w]))}},_getAnchor:function(){return T(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),ns=function(t,e){return new Be(t,e)};A.mergeOptions({closePopupOnClick:!0}),A.include({openPopup:function(t,e,i){return this._initOverlay(Be,t,e,i).openOn(this),this},closePopup:function(t){return t=arguments.length?t:this._popup,t&&t.close(),this}}),lt.include({bindPopup:function(t,e){return this._popup=this._initOverlay(Be,this._popup,t,e),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(t){return this._popup&&(this instanceof _t||(this._popup._source=this),this._popup._prepareOpen(t||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(t){return this._popup&&this._popup.setContent(t),this},getPopup:function(){return this._popup},_openPopup:function(t){if(!(!this._popup||!this._map)){Et(t);var e=t.layer||t.target;if(this._popup._source===e&&!(e instanceof Pt)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(t.latlng);return}this._popup._source=e,this.openPopup(t.latlng)}},_movePopup:function(t){this._popup.setLatLng(t.latlng)},_onKeyPress:function(t){t.originalEvent.keyCode===13&&this._openPopup(t)}});var Ne=ft.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(t){ft.prototype.onAdd.call(this,t),this.setOpacity(this.options.opacity),t.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(t){ft.prototype.onRemove.call(this,t),t.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var t=ft.prototype.getEvents.call(this);return this.options.permanent||(t.preclick=this.close),t},_initLayout:function(){var t="leaflet-tooltip",e=t+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=O("div",e),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+d(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(t){var e,i,n=this._map,o=this._container,r=n.latLngToContainerPoint(n.getCenter()),c=n.layerPointToContainerPoint(t),f=this.options.direction,p=o.offsetWidth,_=o.offsetHeight,g=T(this.options.offset),w=this._getAnchor();f==="top"?(e=p/2,i=_):f==="bottom"?(e=p/2,i=0):f==="center"?(e=p/2,i=_/2):f==="right"?(e=0,i=_/2):f==="left"?(e=p,i=_/2):c.x<r.x?(f="right",e=0,i=_/2):(f="left",e=p+(g.x+w.x)*2,i=_/2),t=t.subtract(T(e,i,!0)).add(g).add(w),H(o,"leaflet-tooltip-right"),H(o,"leaflet-tooltip-left"),H(o,"leaflet-tooltip-top"),H(o,"leaflet-tooltip-bottom"),M(o,"leaflet-tooltip-"+f),W(o,t)},_updatePosition:function(){var t=this._map.latLngToLayerPoint(this._latlng);this._setPosition(t)},setOpacity:function(t){this.options.opacity=t,this._container&&nt(this._container,t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center);this._setPosition(e)},_getAnchor:function(){return T(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),os=function(t,e){return new Ne(t,e)};A.include({openTooltip:function(t,e,i){return this._initOverlay(Ne,t,e,i).openOn(this),this},closeTooltip:function(t){return t.close(),this}}),lt.include({bindTooltip:function(t,e){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(Ne,this._tooltip,t,e),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(t){if(!(!t&&this._tooltipHandlersAdded)){var e=t?"off":"on",i={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?i.add=this._openTooltip:(i.mouseover=this._openTooltip,i.mouseout=this.closeTooltip,i.click=this._openTooltip,this._map?this._addFocusListeners():i.add=this._addFocusListeners),this._tooltip.options.sticky&&(i.mousemove=this._moveTooltip),this[e](i),this._tooltipHandlersAdded=!t}},openTooltip:function(t){return this._tooltip&&(this instanceof _t||(this._tooltip._source=this),this._tooltip._prepareOpen(t)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(t){return this._tooltip&&this._tooltip.setContent(t),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&(k(e,"focus",function(){this._tooltip._source=t,this.openTooltip()},this),k(e,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&e.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(t){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var e=this;this._map.once("moveend",function(){e._openOnceFlag=!1,e._openTooltip(t)});return}this._tooltip._source=t.layer||t.target,this.openTooltip(this._tooltip.options.sticky?t.latlng:void 0)}},_moveTooltip:function(t){var e=t.latlng,i,n;this._tooltip.options.sticky&&t.originalEvent&&(i=this._map.mouseEventToContainerPoint(t.originalEvent),n=this._map.containerPointToLayerPoint(i),e=this._map.layerPointToLatLng(n)),this._tooltip.setLatLng(e)}});var Qn=Ht.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(t){var e=t&&t.tagName==="DIV"?t:document.createElement("div"),i=this.options;if(i.html instanceof Element?(Le(e),e.appendChild(i.html)):e.innerHTML=i.html!==!1?i.html:"",i.bgPos){var n=T(i.bgPos);e.style.backgroundPosition=-n.x+"px "+-n.y+"px"}return this._setIconStyles(e,"icon"),e},createShadow:function(){return null}});function rs(t){return new Qn(t)}Ht.Default=ae;var le=lt.extend({options:{tileSize:256,opacity:1,updateWhenIdle:v.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(t){$(this,t)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(t){t._addZoomLimit(this)},onRemove:function(t){this._removeAllTiles(),D(this._container),t._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(Nt(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Rt(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(t){return this.options.opacity=t,this._updateOpacity(),this},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var t=this._clampZoom(this._map.getZoom());t!==this._tileZoom&&(this._tileZoom=t,this._updateLevels()),this._update()}return this},getEvents:function(){var t={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=b(this._onMoveEnd,this.options.updateInterval,this)),t.move=this._onMove),this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},createTile:function(){return document.createElement("div")},getTileSize:function(){var t=this.options.tileSize;return t instanceof S?t:new S(t,t)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(t){for(var e=this.getPane().children,i=-t(-1/0,1/0),n=0,o=e.length,r;n<o;n++)r=e[n].style.zIndex,e[n]!==this._container&&r&&(i=t(i,+r));isFinite(i)&&(this.options.zIndex=i+t(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!v.ielt9){nt(this._container,this.options.opacity);var t=+new Date,e=!1,i=!1;for(var n in this._tiles){var o=this._tiles[n];if(!(!o.current||!o.loaded)){var r=Math.min(1,(t-o.loaded)/200);nt(o.el,r),r<1?e=!0:(o.active?i=!0:this._onOpaqueTile(o),o.active=!0)}}i&&!this._noPrune&&this._pruneTiles(),e&&(it(this._fadeFrame),this._fadeFrame=Y(this._updateOpacity,this))}},_onOpaqueTile:P,_initContainer:function(){this._container||(this._container=O("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var t=this._tileZoom,e=this.options.maxZoom;if(t!==void 0){for(var i in this._levels)i=Number(i),this._levels[i].el.children.length||i===t?(this._levels[i].el.style.zIndex=e-Math.abs(t-i),this._onUpdateLevel(i)):(D(this._levels[i].el),this._removeTilesAtZoom(i),this._onRemoveLevel(i),delete this._levels[i]);var n=this._levels[t],o=this._map;return n||(n=this._levels[t]={},n.el=O("div","leaflet-tile-container leaflet-zoom-animated",this._container),n.el.style.zIndex=e,n.origin=o.project(o.unproject(o.getPixelOrigin()),t).round(),n.zoom=t,this._setZoomTransform(n,o.getCenter(),o.getZoom()),P(n.el.offsetWidth),this._onCreateLevel(n)),this._level=n,n}},_onUpdateLevel:P,_onRemoveLevel:P,_onCreateLevel:P,_pruneTiles:function(){if(this._map){var t,e,i=this._map.getZoom();if(i>this.options.maxZoom||i<this.options.minZoom){this._removeAllTiles();return}for(t in this._tiles)e=this._tiles[t],e.retain=e.current;for(t in this._tiles)if(e=this._tiles[t],e.current&&!e.active){var n=e.coords;this._retainParent(n.x,n.y,n.z,n.z-5)||this._retainChildren(n.x,n.y,n.z,n.z+2)}for(t in this._tiles)this._tiles[t].retain||this._removeTile(t)}},_removeTilesAtZoom:function(t){for(var e in this._tiles)this._tiles[e].coords.z===t&&this._removeTile(e)},_removeAllTiles:function(){for(var t in this._tiles)this._removeTile(t)},_invalidateAll:function(){for(var t in this._levels)D(this._levels[t].el),this._onRemoveLevel(Number(t)),delete this._levels[t];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(t,e,i,n){var o=Math.floor(t/2),r=Math.floor(e/2),c=i-1,f=new S(+o,+r);f.z=+c;var p=this._tileCoordsToKey(f),_=this._tiles[p];return _&&_.active?(_.retain=!0,!0):(_&&_.loaded&&(_.retain=!0),c>n?this._retainParent(o,r,c,n):!1)},_retainChildren:function(t,e,i,n){for(var o=2*t;o<2*t+2;o++)for(var r=2*e;r<2*e+2;r++){var c=new S(o,r);c.z=i+1;var f=this._tileCoordsToKey(c),p=this._tiles[f];if(p&&p.active){p.retain=!0;continue}else p&&p.loaded&&(p.retain=!0);i+1<n&&this._retainChildren(o,r,i+1,n)}},_resetView:function(t){var e=t&&(t.pinch||t.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),e,e)},_animateZoom:function(t){this._setView(t.center,t.zoom,!0,t.noUpdate)},_clampZoom:function(t){var e=this.options;return e.minNativeZoom!==void 0&&t<e.minNativeZoom?e.minNativeZoom:e.maxNativeZoom!==void 0&&e.maxNativeZoom<t?e.maxNativeZoom:t},_setView:function(t,e,i,n){var o=Math.round(e);this.options.maxZoom!==void 0&&o>this.options.maxZoom||this.options.minZoom!==void 0&&o<this.options.minZoom?o=void 0:o=this._clampZoom(o);var r=this.options.updateWhenZooming&&o!==this._tileZoom;(!n||r)&&(this._tileZoom=o,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),o!==void 0&&this._update(t),i||this._pruneTiles(),this._noPrune=!!i),this._setZoomTransforms(t,e)},_setZoomTransforms:function(t,e){for(var i in this._levels)this._setZoomTransform(this._levels[i],t,e)},_setZoomTransform:function(t,e,i){var n=this._map.getZoomScale(i,t.zoom),o=t.origin.multiplyBy(n).subtract(this._map._getNewPixelOrigin(e,i)).round();v.any3d?kt(t.el,o,n):W(t.el,o)},_resetGrid:function(){var t=this._map,e=t.options.crs,i=this._tileSize=this.getTileSize(),n=this._tileZoom,o=this._map.getPixelWorldBounds(this._tileZoom);o&&(this._globalTileRange=this._pxBoundsToTileRange(o)),this._wrapX=e.wrapLng&&!this.options.noWrap&&[Math.floor(t.project([0,e.wrapLng[0]],n).x/i.x),Math.ceil(t.project([0,e.wrapLng[1]],n).x/i.y)],this._wrapY=e.wrapLat&&!this.options.noWrap&&[Math.floor(t.project([e.wrapLat[0],0],n).y/i.x),Math.ceil(t.project([e.wrapLat[1],0],n).y/i.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(t){var e=this._map,i=e._animatingZoom?Math.max(e._animateToZoom,e.getZoom()):e.getZoom(),n=e.getZoomScale(i,this._tileZoom),o=e.project(t,this._tileZoom).floor(),r=e.getSize().divideBy(n*2);return new R(o.subtract(r),o.add(r))},_update:function(t){var e=this._map;if(e){var i=this._clampZoom(e.getZoom());if(t===void 0&&(t=e.getCenter()),this._tileZoom!==void 0){var n=this._getTiledPixelBounds(t),o=this._pxBoundsToTileRange(n),r=o.getCenter(),c=[],f=this.options.keepBuffer,p=new R(o.getBottomLeft().subtract([f,-f]),o.getTopRight().add([f,-f]));if(!(isFinite(o.min.x)&&isFinite(o.min.y)&&isFinite(o.max.x)&&isFinite(o.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var _ in this._tiles){var g=this._tiles[_].coords;(g.z!==this._tileZoom||!p.contains(new S(g.x,g.y)))&&(this._tiles[_].current=!1)}if(Math.abs(i-this._tileZoom)>1){this._setView(t,i);return}for(var w=o.min.y;w<=o.max.y;w++)for(var z=o.min.x;z<=o.max.x;z++){var K=new S(z,w);if(K.z=this._tileZoom,!!this._isValidTile(K)){var V=this._tiles[this._tileCoordsToKey(K)];V?V.current=!0:c.push(K)}}if(c.sort(function(Q,Vt){return Q.distanceTo(r)-Vt.distanceTo(r)}),c.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var rt=document.createDocumentFragment();for(z=0;z<c.length;z++)this._addTile(c[z],rt);this._level.el.appendChild(rt)}}}},_isValidTile:function(t){var e=this._map.options.crs;if(!e.infinite){var i=this._globalTileRange;if(!e.wrapLng&&(t.x<i.min.x||t.x>i.max.x)||!e.wrapLat&&(t.y<i.min.y||t.y>i.max.y))return!1}if(!this.options.bounds)return!0;var n=this._tileCoordsToBounds(t);return F(this.options.bounds).overlaps(n)},_keyToBounds:function(t){return this._tileCoordsToBounds(this._keyToTileCoords(t))},_tileCoordsToNwSe:function(t){var e=this._map,i=this.getTileSize(),n=t.scaleBy(i),o=n.add(i),r=e.unproject(n,t.z),c=e.unproject(o,t.z);return[r,c]},_tileCoordsToBounds:function(t){var e=this._tileCoordsToNwSe(t),i=new X(e[0],e[1]);return this.options.noWrap||(i=this._map.wrapLatLngBounds(i)),i},_tileCoordsToKey:function(t){return t.x+":"+t.y+":"+t.z},_keyToTileCoords:function(t){var e=t.split(":"),i=new S(+e[0],+e[1]);return i.z=+e[2],i},_removeTile:function(t){var e=this._tiles[t];e&&(D(e.el),delete this._tiles[t],this.fire("tileunload",{tile:e.el,coords:this._keyToTileCoords(t)}))},_initTile:function(t){M(t,"leaflet-tile");var e=this.getTileSize();t.style.width=e.x+"px",t.style.height=e.y+"px",t.onselectstart=P,t.onmousemove=P,v.ielt9&&this.options.opacity<1&&nt(t,this.options.opacity)},_addTile:function(t,e){var i=this._getTilePos(t),n=this._tileCoordsToKey(t),o=this.createTile(this._wrapCoords(t),h(this._tileReady,this,t));this._initTile(o),this.createTile.length<2&&Y(h(this._tileReady,this,t,null,o)),W(o,i),this._tiles[n]={el:o,coords:t,current:!0},e.appendChild(o),this.fire("tileloadstart",{tile:o,coords:t})},_tileReady:function(t,e,i){e&&this.fire("tileerror",{error:e,tile:i,coords:t});var n=this._tileCoordsToKey(t);i=this._tiles[n],i&&(i.loaded=+new Date,this._map._fadeAnimated?(nt(i.el,0),it(this._fadeFrame),this._fadeFrame=Y(this._updateOpacity,this)):(i.active=!0,this._pruneTiles()),e||(M(i.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:i.el,coords:t})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),v.ielt9||!this._map._fadeAnimated?Y(this._pruneTiles,this):setTimeout(h(this._pruneTiles,this),250)))},_getTilePos:function(t){return t.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(t){var e=new S(this._wrapX?y(t.x,this._wrapX):t.x,this._wrapY?y(t.y,this._wrapY):t.y);return e.z=t.z,e},_pxBoundsToTileRange:function(t){var e=this.getTileSize();return new R(t.min.unscaleBy(e).floor(),t.max.unscaleBy(e).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var t in this._tiles)if(!this._tiles[t].loaded)return!1;return!0}});function ss(t){return new le(t)}var Ut=le.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(t,e){this._url=t,e=$(this,e),e.detectRetina&&v.retina&&e.maxZoom>0?(e.tileSize=Math.floor(e.tileSize/2),e.zoomReverse?(e.zoomOffset--,e.minZoom=Math.min(e.maxZoom,e.minZoom+1)):(e.zoomOffset++,e.maxZoom=Math.max(e.minZoom,e.maxZoom-1)),e.minZoom=Math.max(0,e.minZoom)):e.zoomReverse?e.minZoom=Math.min(e.maxZoom,e.minZoom):e.maxZoom=Math.max(e.minZoom,e.maxZoom),typeof e.subdomains=="string"&&(e.subdomains=e.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(t,e){return this._url===t&&e===void 0&&(e=!0),this._url=t,e||this.redraw(),this},createTile:function(t,e){var i=document.createElement("img");return k(i,"load",h(this._tileOnLoad,this,e,i)),k(i,"error",h(this._tileOnError,this,e,i)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(i.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(i.referrerPolicy=this.options.referrerPolicy),i.alt="",i.src=this.getTileUrl(t),i},getTileUrl:function(t){var e={r:v.retina?"@2x":"",s:this._getSubdomain(t),x:t.x,y:t.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var i=this._globalTileRange.max.y-t.y;this.options.tms&&(e.y=i),e["-y"]=i}return tn(this._url,a(e,this.options))},_tileOnLoad:function(t,e){v.ielt9?setTimeout(h(t,this,null,e),0):t(null,e)},_tileOnError:function(t,e,i){var n=this.options.errorTileUrl;n&&e.getAttribute("src")!==n&&(e.src=n),t(i,e)},_onTileRemove:function(t){t.tile.onload=null},_getZoomForUrl:function(){var t=this._tileZoom,e=this.options.maxZoom,i=this.options.zoomReverse,n=this.options.zoomOffset;return i&&(t=e-t),t+n},_getSubdomain:function(t){var e=Math.abs(t.x+t.y)%this.options.subdomains.length;return this.options.subdomains[e]},_abortLoading:function(){var t,e;for(t in this._tiles)if(this._tiles[t].coords.z!==this._tileZoom&&(e=this._tiles[t].el,e.onload=P,e.onerror=P,!e.complete)){e.src=we;var i=this._tiles[t].coords;D(e),delete this._tiles[t],this.fire("tileabort",{tile:e,coords:i})}},_removeTile:function(t){var e=this._tiles[t];if(e)return e.el.setAttribute("src",we),le.prototype._removeTile.call(this,t)},_tileReady:function(t,e,i){if(!(!this._map||i&&i.getAttribute("src")===we))return le.prototype._tileReady.call(this,t,e,i)}});function to(t,e){return new Ut(t,e)}var eo=Ut.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(t,e){this._url=t;var i=a({},this.defaultWmsParams);for(var n in e)n in this.options||(i[n]=e[n]);e=$(this,e);var o=e.detectRetina&&v.retina?2:1,r=this.getTileSize();i.width=r.x*o,i.height=r.y*o,this.wmsParams=i},onAdd:function(t){this._crs=this.options.crs||t.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var e=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[e]=this._crs.code,Ut.prototype.onAdd.call(this,t)},getTileUrl:function(t){var e=this._tileCoordsToNwSe(t),i=this._crs,n=J(i.project(e[0]),i.project(e[1])),o=n.min,r=n.max,c=(this._wmsVersion>=1.3&&this._crs===jn?[o.y,o.x,r.y,r.x]:[o.x,o.y,r.x,r.y]).join(","),f=Ut.prototype.getTileUrl.call(this,t);return f+St(this.wmsParams,f,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+c},setParams:function(t,e){return a(this.wmsParams,t),e||this.redraw(),this}});function as(t,e){return new eo(t,e)}Ut.WMS=eo,to.wms=as;var yt=lt.extend({options:{padding:.1},initialize:function(t){$(this,t),d(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),M(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var t={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(t.zoomanim=this._onAnimZoom),t},_onAnimZoom:function(t){this._updateTransform(t.center,t.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(t,e){var i=this._map.getZoomScale(e,this._zoom),n=this._map.getSize().multiplyBy(.5+this.options.padding),o=this._map.project(this._center,e),r=n.multiplyBy(-i).add(o).subtract(this._map._getNewPixelOrigin(t,e));v.any3d?kt(this._container,r,i):W(this._container,r)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var t in this._layers)this._layers[t]._reset()},_onZoomEnd:function(){for(var t in this._layers)this._layers[t]._project()},_updatePaths:function(){for(var t in this._layers)this._layers[t]._update()},_update:function(){var t=this.options.padding,e=this._map.getSize(),i=this._map.containerPointToLayerPoint(e.multiplyBy(-t)).round();this._bounds=new R(i,i.add(e.multiplyBy(1+t*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),io=yt.extend({options:{tolerance:0},getEvents:function(){var t=yt.prototype.getEvents.call(this);return t.viewprereset=this._onViewPreReset,t},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){yt.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var t=this._container=document.createElement("canvas");k(t,"mousemove",this._onMouseMove,this),k(t,"click dblclick mousedown mouseup contextmenu",this._onClick,this),k(t,"mouseout",this._handleMouseOut,this),t._leaflet_disable_events=!0,this._ctx=t.getContext("2d")},_destroyContainer:function(){it(this._redrawRequest),delete this._ctx,D(this._container),N(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var t;this._redrawBounds=null;for(var e in this._layers)t=this._layers[e],t._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){yt.prototype._update.call(this);var t=this._bounds,e=this._container,i=t.getSize(),n=v.retina?2:1;W(e,t.min),e.width=n*i.x,e.height=n*i.y,e.style.width=i.x+"px",e.style.height=i.y+"px",v.retina&&this._ctx.scale(2,2),this._ctx.translate(-t.min.x,-t.min.y),this.fire("update")}},_reset:function(){yt.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(t){this._updateDashArray(t),this._layers[d(t)]=t;var e=t._order={layer:t,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=e),this._drawLast=e,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(t){this._requestRedraw(t)},_removePath:function(t){var e=t._order,i=e.next,n=e.prev;i?i.prev=n:this._drawLast=n,n?n.next=i:this._drawFirst=i,delete t._order,delete this._layers[d(t)],this._requestRedraw(t)},_updatePath:function(t){this._extendRedrawBounds(t),t._project(),t._update(),this._requestRedraw(t)},_updateStyle:function(t){this._updateDashArray(t),this._requestRedraw(t)},_updateDashArray:function(t){if(typeof t.options.dashArray=="string"){var e=t.options.dashArray.split(/[, ]+/),i=[],n,o;for(o=0;o<e.length;o++){if(n=Number(e[o]),isNaN(n))return;i.push(n)}t.options._dashArray=i}else t.options._dashArray=t.options.dashArray},_requestRedraw:function(t){this._map&&(this._extendRedrawBounds(t),this._redrawRequest=this._redrawRequest||Y(this._redraw,this))},_extendRedrawBounds:function(t){if(t._pxBounds){var e=(t.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new R,this._redrawBounds.extend(t._pxBounds.min.subtract([e,e])),this._redrawBounds.extend(t._pxBounds.max.add([e,e]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var t=this._redrawBounds;if(t){var e=t.getSize();this._ctx.clearRect(t.min.x,t.min.y,e.x,e.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var t,e=this._redrawBounds;if(this._ctx.save(),e){var i=e.getSize();this._ctx.beginPath(),this._ctx.rect(e.min.x,e.min.y,i.x,i.y),this._ctx.clip()}this._drawing=!0;for(var n=this._drawFirst;n;n=n.next)t=n.layer,(!e||t._pxBounds&&t._pxBounds.intersects(e))&&t._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(t,e){if(this._drawing){var i,n,o,r,c=t._parts,f=c.length,p=this._ctx;if(f){for(p.beginPath(),i=0;i<f;i++){for(n=0,o=c[i].length;n<o;n++)r=c[i][n],p[n?"lineTo":"moveTo"](r.x,r.y);e&&p.closePath()}this._fillStroke(p,t)}}},_updateCircle:function(t){if(!(!this._drawing||t._empty())){var e=t._point,i=this._ctx,n=Math.max(Math.round(t._radius),1),o=(Math.max(Math.round(t._radiusY),1)||n)/n;o!==1&&(i.save(),i.scale(1,o)),i.beginPath(),i.arc(e.x,e.y/o,n,0,Math.PI*2,!1),o!==1&&i.restore(),this._fillStroke(i,t)}},_fillStroke:function(t,e){var i=e.options;i.fill&&(t.globalAlpha=i.fillOpacity,t.fillStyle=i.fillColor||i.color,t.fill(i.fillRule||"evenodd")),i.stroke&&i.weight!==0&&(t.setLineDash&&t.setLineDash(e.options&&e.options._dashArray||[]),t.globalAlpha=i.opacity,t.lineWidth=i.weight,t.strokeStyle=i.color,t.lineCap=i.lineCap,t.lineJoin=i.lineJoin,t.stroke())},_onClick:function(t){for(var e=this._map.mouseEventToLayerPoint(t),i,n,o=this._drawFirst;o;o=o.next)i=o.layer,i.options.interactive&&i._containsPoint(e)&&(!(t.type==="click"||t.type==="preclick")||!this._map._draggableMoved(i))&&(n=i);this._fireEvent(n?[n]:!1,t)},_onMouseMove:function(t){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var e=this._map.mouseEventToLayerPoint(t);this._handleMouseHover(t,e)}},_handleMouseOut:function(t){var e=this._hoveredLayer;e&&(H(this._container,"leaflet-interactive"),this._fireEvent([e],t,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(t,e){if(!this._mouseHoverThrottled){for(var i,n,o=this._drawFirst;o;o=o.next)i=o.layer,i.options.interactive&&i._containsPoint(e)&&(n=i);n!==this._hoveredLayer&&(this._handleMouseOut(t),n&&(M(this._container,"leaflet-interactive"),this._fireEvent([n],t,"mouseover"),this._hoveredLayer=n)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,t),this._mouseHoverThrottled=!0,setTimeout(h(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(t,e,i){this._map._fireDOMEvent(e,i||e.type,t)},_bringToFront:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(i)i.prev=n;else return;n?n.next=i:i&&(this._drawFirst=i),e.prev=this._drawLast,this._drawLast.next=e,e.next=null,this._drawLast=e,this._requestRedraw(t)}},_bringToBack:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(n)n.next=i;else return;i?i.prev=n:n&&(this._drawLast=n),e.prev=null,e.next=this._drawFirst,this._drawFirst.prev=e,this._drawFirst=e,this._requestRedraw(t)}}});function no(t){return v.canvas?new io(t):null}var he=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(t){return document.createElement("<lvml:"+t+' class="lvml">')}}catch{}return function(t){return document.createElement("<"+t+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),ls={_initContainer:function(){this._container=O("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(yt.prototype._update.call(this),this.fire("update"))},_initPath:function(t){var e=t._container=he("shape");M(e,"leaflet-vml-shape "+(this.options.className||"")),e.coordsize="1 1",t._path=he("path"),e.appendChild(t._path),this._updateStyle(t),this._layers[d(t)]=t},_addPath:function(t){var e=t._container;this._container.appendChild(e),t.options.interactive&&t.addInteractiveTarget(e)},_removePath:function(t){var e=t._container;D(e),t.removeInteractiveTarget(e),delete this._layers[d(t)]},_updateStyle:function(t){var e=t._stroke,i=t._fill,n=t.options,o=t._container;o.stroked=!!n.stroke,o.filled=!!n.fill,n.stroke?(e||(e=t._stroke=he("stroke")),o.appendChild(e),e.weight=n.weight+"px",e.color=n.color,e.opacity=n.opacity,n.dashArray?e.dashStyle=st(n.dashArray)?n.dashArray.join(" "):n.dashArray.replace(/( *, *)/g," "):e.dashStyle="",e.endcap=n.lineCap.replace("butt","flat"),e.joinstyle=n.lineJoin):e&&(o.removeChild(e),t._stroke=null),n.fill?(i||(i=t._fill=he("fill")),o.appendChild(i),i.color=n.fillColor||n.color,i.opacity=n.fillOpacity):i&&(o.removeChild(i),t._fill=null)},_updateCircle:function(t){var e=t._point.round(),i=Math.round(t._radius),n=Math.round(t._radiusY||i);this._setPath(t,t._empty()?"M0 0":"AL "+e.x+","+e.y+" "+i+","+n+" 0,"+65535*360)},_setPath:function(t,e){t._path.v=e},_bringToFront:function(t){Nt(t._container)},_bringToBack:function(t){Rt(t._container)}},Re=v.vml?he:an,ue=yt.extend({_initContainer:function(){this._container=Re("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=Re("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){D(this._container),N(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){yt.prototype._update.call(this);var t=this._bounds,e=t.getSize(),i=this._container;(!this._svgSize||!this._svgSize.equals(e))&&(this._svgSize=e,i.setAttribute("width",e.x),i.setAttribute("height",e.y)),W(i,t.min),i.setAttribute("viewBox",[t.min.x,t.min.y,e.x,e.y].join(" ")),this.fire("update")}},_initPath:function(t){var e=t._path=Re("path");t.options.className&&M(e,t.options.className),t.options.interactive&&M(e,"leaflet-interactive"),this._updateStyle(t),this._layers[d(t)]=t},_addPath:function(t){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(t._path),t.addInteractiveTarget(t._path)},_removePath:function(t){D(t._path),t.removeInteractiveTarget(t._path),delete this._layers[d(t)]},_updatePath:function(t){t._project(),t._update()},_updateStyle:function(t){var e=t._path,i=t.options;e&&(i.stroke?(e.setAttribute("stroke",i.color),e.setAttribute("stroke-opacity",i.opacity),e.setAttribute("stroke-width",i.weight),e.setAttribute("stroke-linecap",i.lineCap),e.setAttribute("stroke-linejoin",i.lineJoin),i.dashArray?e.setAttribute("stroke-dasharray",i.dashArray):e.removeAttribute("stroke-dasharray"),i.dashOffset?e.setAttribute("stroke-dashoffset",i.dashOffset):e.removeAttribute("stroke-dashoffset")):e.setAttribute("stroke","none"),i.fill?(e.setAttribute("fill",i.fillColor||i.color),e.setAttribute("fill-opacity",i.fillOpacity),e.setAttribute("fill-rule",i.fillRule||"evenodd")):e.setAttribute("fill","none"))},_updatePoly:function(t,e){this._setPath(t,ln(t._parts,e))},_updateCircle:function(t){var e=t._point,i=Math.max(Math.round(t._radius),1),n=Math.max(Math.round(t._radiusY),1)||i,o="a"+i+","+n+" 0 1,0 ",r=t._empty()?"M0 0":"M"+(e.x-i)+","+e.y+o+i*2+",0 "+o+-i*2+",0 ";this._setPath(t,r)},_setPath:function(t,e){t._path.setAttribute("d",e)},_bringToFront:function(t){Nt(t._path)},_bringToBack:function(t){Rt(t._path)}});v.vml&&ue.include(ls);function oo(t){return v.svg||v.vml?new ue(t):null}A.include({getRenderer:function(t){var e=t.options.renderer||this._getPaneRenderer(t.options.pane)||this.options.renderer||this._renderer;return e||(e=this._renderer=this._createRenderer()),this.hasLayer(e)||this.addLayer(e),e},_getPaneRenderer:function(t){if(t==="overlayPane"||t===void 0)return!1;var e=this._paneRenderers[t];return e===void 0&&(e=this._createRenderer({pane:t}),this._paneRenderers[t]=e),e},_createRenderer:function(t){return this.options.preferCanvas&&no(t)||oo(t)}});var ro=Ft.extend({initialize:function(t,e){Ft.prototype.initialize.call(this,this._boundsToLatLngs(t),e)},setBounds:function(t){return this.setLatLngs(this._boundsToLatLngs(t))},_boundsToLatLngs:function(t){return t=F(t),[t.getSouthWest(),t.getNorthWest(),t.getNorthEast(),t.getSouthEast()]}});function hs(t,e){return new ro(t,e)}ue.create=Re,ue.pointsToPath=ln,vt.geometryToLayer=Ae,vt.coordsToLatLng=Ai,vt.coordsToLatLngs=$e,vt.latLngToCoords=$i,vt.latLngsToCoords=Oe,vt.getFeature=Wt,vt.asFeature=Ie,A.mergeOptions({boxZoom:!0});var so=dt.extend({initialize:function(t){this._map=t,this._container=t._container,this._pane=t._panes.overlayPane,this._resetStateTimeout=0,t.on("unload",this._destroy,this)},addHooks:function(){k(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){N(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){D(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(t){if(!t.shiftKey||t.which!==1&&t.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),ee(),mi(),this._startPoint=this._map.mouseEventToContainerPoint(t),k(document,{contextmenu:Et,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(t){this._moved||(this._moved=!0,this._box=O("div","leaflet-zoom-box",this._container),M(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(t);var e=new R(this._point,this._startPoint),i=e.getSize();W(this._box,e.min),this._box.style.width=i.x+"px",this._box.style.height=i.y+"px"},_finish:function(){this._moved&&(D(this._box),H(this._container,"leaflet-crosshair")),ie(),_i(),N(document,{contextmenu:Et,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(t){if(!(t.which!==1&&t.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(h(this._resetState,this),0);var e=new X(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(e).fire("boxzoomend",{boxZoomBounds:e})}},_onKeyDown:function(t){t.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});A.addInitHook("addHandler","boxZoom",so),A.mergeOptions({doubleClickZoom:!0});var ao=dt.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(t){var e=this._map,i=e.getZoom(),n=e.options.zoomDelta,o=t.originalEvent.shiftKey?i-n:i+n;e.options.doubleClickZoom==="center"?e.setZoom(o):e.setZoomAround(t.containerPoint,o)}});A.addInitHook("addHandler","doubleClickZoom",ao),A.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var lo=dt.extend({addHooks:function(){if(!this._draggable){var t=this._map;this._draggable=new bt(t._mapPane,t._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),t.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),t.on("zoomend",this._onZoomEnd,this),t.whenReady(this._onZoomEnd,this))}M(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){H(this._map._container,"leaflet-grab"),H(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var t=this._map;if(t._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var e=F(this._map.options.maxBounds);this._offsetLimit=J(this._map.latLngToContainerPoint(e.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(e.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;t.fire("movestart").fire("dragstart"),t.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(t){if(this._map.options.inertia){var e=this._lastTime=+new Date,i=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(i),this._times.push(e),this._prunePositions(e)}this._map.fire("move",t).fire("drag",t)},_prunePositions:function(t){for(;this._positions.length>1&&t-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var t=this._map.getSize().divideBy(2),e=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=e.subtract(t).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(t,e){return t-(t-e)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var t=this._draggable._newPos.subtract(this._draggable._startPos),e=this._offsetLimit;t.x<e.min.x&&(t.x=this._viscousLimit(t.x,e.min.x)),t.y<e.min.y&&(t.y=this._viscousLimit(t.y,e.min.y)),t.x>e.max.x&&(t.x=this._viscousLimit(t.x,e.max.x)),t.y>e.max.y&&(t.y=this._viscousLimit(t.y,e.max.y)),this._draggable._newPos=this._draggable._startPos.add(t)}},_onPreDragWrap:function(){var t=this._worldWidth,e=Math.round(t/2),i=this._initialWorldOffset,n=this._draggable._newPos.x,o=(n-e+i)%t+e-i,r=(n+e+i)%t-e-i,c=Math.abs(o+i)<Math.abs(r+i)?o:r;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=c},_onDragEnd:function(t){var e=this._map,i=e.options,n=!i.inertia||t.noInertia||this._times.length<2;if(e.fire("dragend",t),n)e.fire("moveend");else{this._prunePositions(+new Date);var o=this._lastPos.subtract(this._positions[0]),r=(this._lastTime-this._times[0])/1e3,c=i.easeLinearity,f=o.multiplyBy(c/r),p=f.distanceTo([0,0]),_=Math.min(i.inertiaMaxSpeed,p),g=f.multiplyBy(_/p),w=_/(i.inertiaDeceleration*c),z=g.multiplyBy(-w/2).round();!z.x&&!z.y?e.fire("moveend"):(z=e._limitOffset(z,e.options.maxBounds),Y(function(){e.panBy(z,{duration:w,easeLinearity:c,noMoveStart:!0,animate:!0})}))}}});A.addInitHook("addHandler","dragging",lo),A.mergeOptions({keyboard:!0,keyboardPanDelta:80});var ho=dt.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(t){this._map=t,this._setPanDelta(t.options.keyboardPanDelta),this._setZoomDelta(t.options.zoomDelta)},addHooks:function(){var t=this._map._container;t.tabIndex<=0&&(t.tabIndex="0"),k(t,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),N(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var t=document.body,e=document.documentElement,i=t.scrollTop||e.scrollTop,n=t.scrollLeft||e.scrollLeft;this._map._container.focus(),window.scrollTo(n,i)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(t){var e=this._panKeys={},i=this.keyCodes,n,o;for(n=0,o=i.left.length;n<o;n++)e[i.left[n]]=[-1*t,0];for(n=0,o=i.right.length;n<o;n++)e[i.right[n]]=[t,0];for(n=0,o=i.down.length;n<o;n++)e[i.down[n]]=[0,t];for(n=0,o=i.up.length;n<o;n++)e[i.up[n]]=[0,-1*t]},_setZoomDelta:function(t){var e=this._zoomKeys={},i=this.keyCodes,n,o;for(n=0,o=i.zoomIn.length;n<o;n++)e[i.zoomIn[n]]=t;for(n=0,o=i.zoomOut.length;n<o;n++)e[i.zoomOut[n]]=-t},_addHooks:function(){k(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){N(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(t){if(!(t.altKey||t.ctrlKey||t.metaKey)){var e=t.keyCode,i=this._map,n;if(e in this._panKeys){if(!i._panAnim||!i._panAnim._inProgress)if(n=this._panKeys[e],t.shiftKey&&(n=T(n).multiplyBy(3)),i.options.maxBounds&&(n=i._limitOffset(T(n),i.options.maxBounds)),i.options.worldCopyJump){var o=i.wrapLatLng(i.unproject(i.project(i.getCenter()).add(n)));i.panTo(o)}else i.panBy(n)}else if(e in this._zoomKeys)i.setZoom(i.getZoom()+(t.shiftKey?3:1)*this._zoomKeys[e]);else if(e===27&&i._popup&&i._popup.options.closeOnEscapeKey)i.closePopup();else return;Et(t)}}});A.addInitHook("addHandler","keyboard",ho),A.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var uo=dt.extend({addHooks:function(){k(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){N(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(t){var e=On(t),i=this._map.options.wheelDebounceTime;this._delta+=e,this._lastMousePos=this._map.mouseEventToContainerPoint(t),this._startTime||(this._startTime=+new Date);var n=Math.max(i-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(h(this._performZoom,this),n),Et(t)},_performZoom:function(){var t=this._map,e=t.getZoom(),i=this._map.options.zoomSnap||0;t._stop();var n=this._delta/(this._map.options.wheelPxPerZoomLevel*4),o=4*Math.log(2/(1+Math.exp(-Math.abs(n))))/Math.LN2,r=i?Math.ceil(o/i)*i:o,c=t._limitZoom(e+(this._delta>0?r:-r))-e;this._delta=0,this._startTime=null,c&&(t.options.scrollWheelZoom==="center"?t.setZoom(e+c):t.setZoomAround(this._lastMousePos,e+c))}});A.addInitHook("addHandler","scrollWheelZoom",uo);var us=600;A.mergeOptions({tapHold:v.touchNative&&v.safari&&v.mobile,tapTolerance:15});var co=dt.extend({addHooks:function(){k(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){N(this._map._container,"touchstart",this._onDown,this)},_onDown:function(t){if(clearTimeout(this._holdTimeout),t.touches.length===1){var e=t.touches[0];this._startPos=this._newPos=new S(e.clientX,e.clientY),this._holdTimeout=setTimeout(h(function(){this._cancel(),this._isTapValid()&&(k(document,"touchend",j),k(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",e))},this),us),k(document,"touchend touchcancel contextmenu",this._cancel,this),k(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function t(){N(document,"touchend",j),N(document,"touchend touchcancel",t)},_cancel:function(){clearTimeout(this._holdTimeout),N(document,"touchend touchcancel contextmenu",this._cancel,this),N(document,"touchmove",this._onMove,this)},_onMove:function(t){var e=t.touches[0];this._newPos=new S(e.clientX,e.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(t,e){var i=new MouseEvent(t,{bubbles:!0,cancelable:!0,view:window,screenX:e.screenX,screenY:e.screenY,clientX:e.clientX,clientY:e.clientY});i._simulated=!0,e.target.dispatchEvent(i)}});A.addInitHook("addHandler","tapHold",co),A.mergeOptions({touchZoom:v.touch,bounceAtZoomLimits:!0});var fo=dt.extend({addHooks:function(){M(this._map._container,"leaflet-touch-zoom"),k(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){H(this._map._container,"leaflet-touch-zoom"),N(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(t){var e=this._map;if(!(!t.touches||t.touches.length!==2||e._animatingZoom||this._zooming)){var i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]);this._centerPoint=e.getSize()._divideBy(2),this._startLatLng=e.containerPointToLatLng(this._centerPoint),e.options.touchZoom!=="center"&&(this._pinchStartLatLng=e.containerPointToLatLng(i.add(n)._divideBy(2))),this._startDist=i.distanceTo(n),this._startZoom=e.getZoom(),this._moved=!1,this._zooming=!0,e._stop(),k(document,"touchmove",this._onTouchMove,this),k(document,"touchend touchcancel",this._onTouchEnd,this),j(t)}},_onTouchMove:function(t){if(!(!t.touches||t.touches.length!==2||!this._zooming)){var e=this._map,i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]),o=i.distanceTo(n)/this._startDist;if(this._zoom=e.getScaleZoom(o,this._startZoom),!e.options.bounceAtZoomLimits&&(this._zoom<e.getMinZoom()&&o<1||this._zoom>e.getMaxZoom()&&o>1)&&(this._zoom=e._limitZoom(this._zoom)),e.options.touchZoom==="center"){if(this._center=this._startLatLng,o===1)return}else{var r=i._add(n)._divideBy(2)._subtract(this._centerPoint);if(o===1&&r.x===0&&r.y===0)return;this._center=e.unproject(e.project(this._pinchStartLatLng,this._zoom).subtract(r),this._zoom)}this._moved||(e._moveStart(!0,!1),this._moved=!0),it(this._animRequest);var c=h(e._move,e,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=Y(c,this,!0),j(t)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,it(this._animRequest),N(document,"touchmove",this._onTouchMove,this),N(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});A.addInitHook("addHandler","touchZoom",fo),A.BoxZoom=so,A.DoubleClickZoom=ao,A.Drag=lo,A.Keyboard=ho,A.ScrollWheelZoom=uo,A.TapHold=co,A.TouchZoom=fo,l.Bounds=R,l.Browser=v,l.CRS=mt,l.Canvas=io,l.Circle=Ci,l.CircleMarker=Ce,l.Class=pt,l.Control=at,l.DivIcon=Qn,l.DivOverlay=ft,l.DomEvent=Mr,l.DomUtil=Sr,l.Draggable=bt,l.Evented=Yt,l.FeatureGroup=_t,l.GeoJSON=vt,l.GridLayer=le,l.Handler=dt,l.Icon=Ht,l.ImageOverlay=Ze,l.LatLng=Z,l.LatLngBounds=X,l.Layer=lt,l.LayerGroup=Dt,l.LineUtil=Hr,l.Map=A,l.Marker=Ee,l.Mixin=Ir,l.Path=Pt,l.Point=S,l.PolyUtil=Zr,l.Polygon=Ft,l.Polyline=gt,l.Popup=Be,l.PosAnimation=In,l.Projection=Fr,l.Rectangle=ro,l.Renderer=yt,l.SVG=ue,l.SVGOverlay=Xn,l.TileLayer=Ut,l.Tooltip=Ne,l.Transformation=ni,l.Util=Go,l.VideoOverlay=Jn,l.bind=h,l.bounds=J,l.canvas=no,l.circle=Yr,l.circleMarker=Kr,l.control=re,l.divIcon=rs,l.extend=a,l.featureGroup=qr,l.geoJSON=Yn,l.geoJson=Qr,l.gridLayer=ss,l.icon=jr,l.imageOverlay=ts,l.latLng=C,l.latLngBounds=F,l.layerGroup=Vr,l.map=zr,l.marker=Gr,l.point=T,l.polygon=Xr,l.polyline=Jr,l.popup=ns,l.rectangle=hs,l.setOptions=$,l.stamp=d,l.svg=oo,l.svgOverlay=is,l.tileLayer=to,l.tooltip=os,l.transformation=Jt,l.version=s,l.videoOverlay=es;var cs=window.L;l.noConflict=function(){return window.L=cs,this},window.L=l}))});var He=globalThis,Fe=He.ShadowRoot&&(He.ShadyCSS===void 0||He.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Bi=Symbol(),vo=new WeakMap,ce=class{constructor(s,a,u){if(this._$cssResult$=!0,u!==Bi)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=a}get styleSheet(){let s=this.o,a=this.t;if(Fe&&s===void 0){let u=a!==void 0&&a.length===1;u&&(s=vo.get(a)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),u&&vo.set(a,s))}return s}toString(){return this.cssText}},We=l=>new ce(typeof l=="string"?l:l+"",void 0,Bi),de=(l,...s)=>{let a=l.length===1?l[0]:s.reduce((u,h,m)=>u+(d=>{if(d._$cssResult$===!0)return d.cssText;if(typeof d=="number")return d;throw Error("Value passed to 'css' function must be a 'css' function result: "+d+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(h)+l[m+1],l[0]);return new ce(a,l,Bi)},yo=(l,s)=>{if(Fe)l.adoptedStyleSheets=s.map(a=>a instanceof CSSStyleSheet?a:a.styleSheet);else for(let a of s){let u=document.createElement("style"),h=He.litNonce;h!==void 0&&u.setAttribute("nonce",h),u.textContent=a.cssText,l.appendChild(u)}},Ni=Fe?l=>l:l=>l instanceof CSSStyleSheet?(s=>{let a="";for(let u of s.cssRules)a+=u.cssText;return We(a)})(l):l;var{is:ks,defineProperty:Ms,getOwnPropertyDescriptor:zs,getOwnPropertyNames:Es,getOwnPropertySymbols:Cs,getPrototypeOf:As}=Object,Ue=globalThis,xo=Ue.trustedTypes,$s=xo?xo.emptyScript:"",Os=Ue.reactiveElementPolyfillSupport,fe=(l,s)=>l,pe={toAttribute(l,s){switch(s){case Boolean:l=l?$s:null;break;case Object:case Array:l=l==null?l:JSON.stringify(l)}return l},fromAttribute(l,s){let a=l;switch(s){case Boolean:a=l!==null;break;case Number:a=l===null?null:Number(l);break;case Object:case Array:try{a=JSON.parse(l)}catch{a=null}}return a}},Ve=(l,s)=>!ks(l,s),wo={attribute:!0,type:String,converter:pe,reflect:!1,useDefault:!1,hasChanged:Ve};Symbol.metadata??=Symbol("metadata"),Ue.litPropertyMetadata??=new WeakMap;var xt=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,a=wo){if(a.state&&(a.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((a=Object.create(a)).wrapped=!0),this.elementProperties.set(s,a),!a.noAccessor){let u=Symbol(),h=this.getPropertyDescriptor(s,u,a);h!==void 0&&Ms(this.prototype,s,h)}}static getPropertyDescriptor(s,a,u){let{get:h,set:m}=zs(this.prototype,s)??{get(){return this[a]},set(d){this[a]=d}};return{get:h,set(d){let b=h?.call(this);m?.call(this,d),this.requestUpdate(s,b,u)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??wo}static _$Ei(){if(this.hasOwnProperty(fe("elementProperties")))return;let s=As(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(fe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(fe("properties"))){let a=this.properties,u=[...Es(a),...Cs(a)];for(let h of u)this.createProperty(h,a[h])}let s=this[Symbol.metadata];if(s!==null){let a=litPropertyMetadata.get(s);if(a!==void 0)for(let[u,h]of a)this.elementProperties.set(u,h)}this._$Eh=new Map;for(let[a,u]of this.elementProperties){let h=this._$Eu(a,u);h!==void 0&&this._$Eh.set(h,a)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let a=[];if(Array.isArray(s)){let u=new Set(s.flat(1/0).reverse());for(let h of u)a.unshift(Ni(h))}else s!==void 0&&a.push(Ni(s));return a}static _$Eu(s,a){let u=a.attribute;return u===!1?void 0:typeof u=="string"?u:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,a=this.constructor.elementProperties;for(let u of a.keys())this.hasOwnProperty(u)&&(s.set(u,this[u]),delete this[u]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return yo(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,a,u){this._$AK(s,u)}_$ET(s,a){let u=this.constructor.elementProperties.get(s),h=this.constructor._$Eu(s,u);if(h!==void 0&&u.reflect===!0){let m=(u.converter?.toAttribute!==void 0?u.converter:pe).toAttribute(a,u.type);this._$Em=s,m==null?this.removeAttribute(h):this.setAttribute(h,m),this._$Em=null}}_$AK(s,a){let u=this.constructor,h=u._$Eh.get(s);if(h!==void 0&&this._$Em!==h){let m=u.getPropertyOptions(h),d=typeof m.converter=="function"?{fromAttribute:m.converter}:m.converter?.fromAttribute!==void 0?m.converter:pe;this._$Em=h;let b=d.fromAttribute(a,m.type);this[h]=b??this._$Ej?.get(h)??b,this._$Em=null}}requestUpdate(s,a,u,h=!1,m){if(s!==void 0){let d=this.constructor;if(h===!1&&(m=this[s]),u??=d.getPropertyOptions(s),!((u.hasChanged??Ve)(m,a)||u.useDefault&&u.reflect&&m===this._$Ej?.get(s)&&!this.hasAttribute(d._$Eu(s,u))))return;this.C(s,a,u)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,a,{useDefault:u,reflect:h,wrapped:m},d){u&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,d??a??this[s]),m!==!0||d!==void 0)||(this._$AL.has(s)||(this.hasUpdated||u||(a=void 0),this._$AL.set(s,a)),h===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(a){Promise.reject(a)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[h,m]of this._$Ep)this[h]=m;this._$Ep=void 0}let u=this.constructor.elementProperties;if(u.size>0)for(let[h,m]of u){let{wrapped:d}=m,b=this[h];d!==!0||this._$AL.has(h)||b===void 0||this.C(h,void 0,m,b)}}let s=!1,a=this._$AL;try{s=this.shouldUpdate(a),s?(this.willUpdate(a),this._$EO?.forEach(u=>u.hostUpdate?.()),this.update(a)):this._$EM()}catch(u){throw s=!1,this._$EM(),u}s&&this._$AE(a)}willUpdate(s){}_$AE(s){this._$EO?.forEach(a=>a.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(a=>this._$ET(a,this[a])),this._$EM()}updated(s){}firstUpdated(s){}};xt.elementStyles=[],xt.shadowRootOptions={mode:"open"},xt[fe("elementProperties")]=new Map,xt[fe("finalized")]=new Map,Os?.({ReactiveElement:xt}),(Ue.reactiveElementVersions??=[]).push("2.1.2");var Vi=globalThis,bo=l=>l,qe=Vi.trustedTypes,Po=qe?qe.createPolicy("lit-html",{createHTML:l=>l}):void 0,zo="$lit$",Lt=`lit$${Math.random().toFixed(9).slice(2)}$`,Eo="?"+Lt,Is=`<${Eo}>`,Ot=document,_e=()=>Ot.createComment(""),ge=l=>l===null||typeof l!="object"&&typeof l!="function",qi=Array.isArray,Zs=l=>qi(l)||typeof l?.[Symbol.iterator]=="function",Ri=`[ 	
\f\r]`,me=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Lo=/-->/g,To=/>/g,At=RegExp(`>|${Ri}(?:([^\\s"'>=/]+)(${Ri}*=${Ri}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),So=/'/g,ko=/"/g,Co=/^(?:script|style|textarea|title)$/i,ji=l=>(s,...a)=>({_$litType$:l,strings:s,values:a}),x=ji(1),Qs=ji(2),ta=ji(3),It=Symbol.for("lit-noChange"),E=Symbol.for("lit-nothing"),Mo=new WeakMap,$t=Ot.createTreeWalker(Ot,129);function Ao(l,s){if(!qi(l)||!l.hasOwnProperty("raw"))throw Error("invalid template strings array");return Po!==void 0?Po.createHTML(s):s}var Bs=(l,s)=>{let a=l.length-1,u=[],h,m=s===2?"<svg>":s===3?"<math>":"",d=me;for(let b=0;b<a;b++){let y=l[b],P,B,I=-1,q=0;for(;q<y.length&&(d.lastIndex=q,B=d.exec(y),B!==null);)q=d.lastIndex,d===me?B[1]==="!--"?d=Lo:B[1]!==void 0?d=To:B[2]!==void 0?(Co.test(B[2])&&(h=RegExp("</"+B[2],"g")),d=At):B[3]!==void 0&&(d=At):d===At?B[0]===">"?(d=h??me,I=-1):B[1]===void 0?I=-2:(I=d.lastIndex-B[2].length,P=B[1],d=B[3]===void 0?At:B[3]==='"'?ko:So):d===ko||d===So?d=At:d===Lo||d===To?d=me:(d=At,h=void 0);let $=d===At&&l[b+1].startsWith("/>")?" ":"";m+=d===me?y+Is:I>=0?(u.push(P),y.slice(0,I)+zo+y.slice(I)+Lt+$):y+Lt+(I===-2?b:$)}return[Ao(l,m+(l[a]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),u]},ve=class l{constructor({strings:s,_$litType$:a},u){let h;this.parts=[];let m=0,d=0,b=s.length-1,y=this.parts,[P,B]=Bs(s,a);if(this.el=l.createElement(P,u),$t.currentNode=this.el.content,a===2||a===3){let I=this.el.content.firstChild;I.replaceWith(...I.childNodes)}for(;(h=$t.nextNode())!==null&&y.length<b;){if(h.nodeType===1){if(h.hasAttributes())for(let I of h.getAttributeNames())if(I.endsWith(zo)){let q=B[d++],$=h.getAttribute(I).split(Lt),St=/([.?@])?(.*)/.exec(q);y.push({type:1,index:m,name:St[2],strings:$,ctor:St[1]==="."?Hi:St[1]==="?"?Fi:St[1]==="@"?Wi:jt}),h.removeAttribute(I)}else I.startsWith(Lt)&&(y.push({type:6,index:m}),h.removeAttribute(I));if(Co.test(h.tagName)){let I=h.textContent.split(Lt),q=I.length-1;if(q>0){h.textContent=qe?qe.emptyScript:"";for(let $=0;$<q;$++)h.append(I[$],_e()),$t.nextNode(),y.push({type:2,index:++m});h.append(I[q],_e())}}}else if(h.nodeType===8)if(h.data===Eo)y.push({type:2,index:m});else{let I=-1;for(;(I=h.data.indexOf(Lt,I+1))!==-1;)y.push({type:7,index:m}),I+=Lt.length-1}m++}}static createElement(s,a){let u=Ot.createElement("template");return u.innerHTML=s,u}};function qt(l,s,a=l,u){if(s===It)return s;let h=u!==void 0?a._$Co?.[u]:a._$Cl,m=ge(s)?void 0:s._$litDirective$;return h?.constructor!==m&&(h?._$AO?.(!1),m===void 0?h=void 0:(h=new m(l),h._$AT(l,a,u)),u!==void 0?(a._$Co??=[])[u]=h:a._$Cl=h),h!==void 0&&(s=qt(l,h._$AS(l,s.values),h,u)),s}var Di=class{constructor(s,a){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=a}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:a},parts:u}=this._$AD,h=(s?.creationScope??Ot).importNode(a,!0);$t.currentNode=h;let m=$t.nextNode(),d=0,b=0,y=u[0];for(;y!==void 0;){if(d===y.index){let P;y.type===2?P=new ye(m,m.nextSibling,this,s):y.type===1?P=new y.ctor(m,y.name,y.strings,this,s):y.type===6&&(P=new Ui(m,this,s)),this._$AV.push(P),y=u[++b]}d!==y?.index&&(m=$t.nextNode(),d++)}return $t.currentNode=Ot,h}p(s){let a=0;for(let u of this._$AV)u!==void 0&&(u.strings!==void 0?(u._$AI(s,u,a),a+=u.strings.length-2):u._$AI(s[a])),a++}},ye=class l{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,a,u,h){this.type=2,this._$AH=E,this._$AN=void 0,this._$AA=s,this._$AB=a,this._$AM=u,this.options=h,this._$Cv=h?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,a=this._$AM;return a!==void 0&&s?.nodeType===11&&(s=a.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,a=this){s=qt(this,s,a),ge(s)?s===E||s==null||s===""?(this._$AH!==E&&this._$AR(),this._$AH=E):s!==this._$AH&&s!==It&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):Zs(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==E&&ge(this._$AH)?this._$AA.nextSibling.data=s:this.T(Ot.createTextNode(s)),this._$AH=s}$(s){let{values:a,_$litType$:u}=s,h=typeof u=="number"?this._$AC(s):(u.el===void 0&&(u.el=ve.createElement(Ao(u.h,u.h[0]),this.options)),u);if(this._$AH?._$AD===h)this._$AH.p(a);else{let m=new Di(h,this),d=m.u(this.options);m.p(a),this.T(d),this._$AH=m}}_$AC(s){let a=Mo.get(s.strings);return a===void 0&&Mo.set(s.strings,a=new ve(s)),a}k(s){qi(this._$AH)||(this._$AH=[],this._$AR());let a=this._$AH,u,h=0;for(let m of s)h===a.length?a.push(u=new l(this.O(_e()),this.O(_e()),this,this.options)):u=a[h],u._$AI(m),h++;h<a.length&&(this._$AR(u&&u._$AB.nextSibling,h),a.length=h)}_$AR(s=this._$AA.nextSibling,a){for(this._$AP?.(!1,!0,a);s!==this._$AB;){let u=bo(s).nextSibling;bo(s).remove(),s=u}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},jt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,a,u,h,m){this.type=1,this._$AH=E,this._$AN=void 0,this.element=s,this.name=a,this._$AM=h,this.options=m,u.length>2||u[0]!==""||u[1]!==""?(this._$AH=Array(u.length-1).fill(new String),this.strings=u):this._$AH=E}_$AI(s,a=this,u,h){let m=this.strings,d=!1;if(m===void 0)s=qt(this,s,a,0),d=!ge(s)||s!==this._$AH&&s!==It,d&&(this._$AH=s);else{let b=s,y,P;for(s=m[0],y=0;y<m.length-1;y++)P=qt(this,b[u+y],a,y),P===It&&(P=this._$AH[y]),d||=!ge(P)||P!==this._$AH[y],P===E?s=E:s!==E&&(s+=(P??"")+m[y+1]),this._$AH[y]=P}d&&!h&&this.j(s)}j(s){s===E?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},Hi=class extends jt{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===E?void 0:s}},Fi=class extends jt{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==E)}},Wi=class extends jt{constructor(s,a,u,h,m){super(s,a,u,h,m),this.type=5}_$AI(s,a=this){if((s=qt(this,s,a,0)??E)===It)return;let u=this._$AH,h=s===E&&u!==E||s.capture!==u.capture||s.once!==u.once||s.passive!==u.passive,m=s!==E&&(u===E||h);h&&this.element.removeEventListener(this.name,this,u),m&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},Ui=class{constructor(s,a,u){this.element=s,this.type=6,this._$AN=void 0,this._$AM=a,this.options=u}get _$AU(){return this._$AM._$AU}_$AI(s){qt(this,s)}};var Ns=Vi.litHtmlPolyfillSupport;Ns?.(ve,ye),(Vi.litHtmlVersions??=[]).push("3.3.3");var $o=(l,s,a)=>{let u=a?.renderBefore??s,h=u._$litPart$;if(h===void 0){let m=a?.renderBefore??null;u._$litPart$=h=new ye(s.insertBefore(_e(),m),m,void 0,a??{})}return h._$AI(l),h};var Gi=globalThis,Tt=class extends xt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let a=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=$o(a,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return It}};Tt._$litElement$=!0,Tt.finalized=!0,Gi.litElementHydrateSupport?.({LitElement:Tt});var Rs=Gi.litElementPolyfillSupport;Rs?.({LitElement:Tt});(Gi.litElementVersions??=[]).push("4.2.2");var Oo=l=>(s,a)=>{a!==void 0?a.addInitializer(()=>{customElements.define(l,s)}):customElements.define(l,s)};var Ds={attribute:!0,type:String,converter:pe,reflect:!1,hasChanged:Ve},Hs=(l=Ds,s,a)=>{let{kind:u,metadata:h}=a,m=globalThis.litPropertyMetadata.get(h);if(m===void 0&&globalThis.litPropertyMetadata.set(h,m=new Map),u==="setter"&&((l=Object.create(l)).wrapped=!0),m.set(a.name,l),u==="accessor"){let{name:d}=a;return{set(b){let y=s.get.call(this);s.set.call(this,b),this.requestUpdate(d,y,l,!0,b)},init(b){return b!==void 0&&this.C(d,void 0,l,b),b}}}if(u==="setter"){let{name:d}=a;return function(b){let y=this[d];s.call(this,b),this.requestUpdate(d,y,l,!0,b)}}throw Error("Unsupported decorator location: "+u)};function xe(l){return(s,a)=>typeof a=="object"?Hs(l,s,a):((u,h,m)=>{let d=h.hasOwnProperty(m);return h.constructor.createProperty(m,u),d?Object.getOwnPropertyDescriptor(h,m):void 0})(l,s,a)}function ht(l){return xe({...l,state:!0,attribute:!1})}var Io=`/* required styles */\r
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
`;var Ws={"clear-night":"klar",cloudy:"bewölkt",exceptional:"außergewöhnlich",fog:"Nebel",hail:"Hagel",lightning:"Gewitter","lightning-rainy":"Gewitter mit Regen",partlycloudy:"teils bewölkt",pouring:"Starkregen",rainy:"Regen",snowy:"Schnee","snowy-rainy":"Schneeregen",sunny:"sonnig",windy:"windig","windy-variant":"windig, bewölkt"},Us={"clear-night":"mdi:weather-night",cloudy:"mdi:weather-cloudy",exceptional:"mdi:alert-circle-outline",fog:"mdi:weather-fog",hail:"mdi:weather-hail",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",partlycloudy:"mdi:weather-partly-cloudy",pouring:"mdi:weather-pouring",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",sunny:"mdi:weather-sunny",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant"},Ki=l=>l?Ws[l]??l:"–",Ke=l=>l?Us[l]??"mdi:weather-cloudy":"mdi:weather-cloudy",Ge=l=>String(l).padStart(2,"0");function Gt(l,s="°C"){return l==null||Number.isNaN(l)?"–":`${Math.round(l)}${s==="°C"?"°":` ${s}`}`}function Vs(l){if(l==null)return"";if(l<=0)return"jetzt";if(l<60)return`in ${l} Min.`;let s=Math.floor(l/60),a=l%60;return a?`in ${s} Std. ${a} Min.`:`in ${s} Std.`}function Zo(l,s){return l.mmh===null||l.mmh===void 0?"Keine Radardaten":l.raining?l.minutes_to_dry!==null&&l.minutes_to_dry!==void 0?`Es regnet, in ${l.minutes_to_dry} Min. wird es trocken`:"Es regnet, vorerst kein Ende in Sicht":l.minutes_to_rain!==null&&l.minutes_to_rain!==void 0?`Regen ${Vs(l.minutes_to_rain)}`:l.has_forecast?`Kein Regen in den nächsten ${s>=120?2:1} Std.`:"Trocken (keine Vorschau verfügbar)"}var Yi={0:"keine Warnung",1:"Wetterwarnung",2:"Markante Warnung",3:"Unwetterwarnung",4:"Extreme Unwetterwarnung"};function Ji(l){return l>=3?"bad":l===2?"wait":l===1?"muted":"ok"}function Bo(l){return[...l].sort((s,a)=>a.level-s.level||Number(a.active)-Number(s.active))}function Kt(l){let s=new Date(l);return Number.isNaN(s.getTime())?"":`${Ge(s.getHours())}:${Ge(s.getMinutes())}`}var qs=["So","Mo","Di","Mi","Do","Fr","Sa"];function Xi(l,s=new Date){let a=new Date(l);if(Number.isNaN(a.getTime()))return"";let u=m=>new Date(m.getFullYear(),m.getMonth(),m.getDate()).getTime(),h=Math.round((u(a)-u(s))/864e5);return h===0?"Heute":h===1?"Morgen":`${qs[a.getDay()]} ${Ge(a.getDate())}.${Ge(a.getMonth()+1)}.`}function Qi(l,s=new Date){if(!l)return"";let a=new Date(l);if(Number.isNaN(a.getTime()))return"";let u=Kt(l),h=Xi(l,s);return h==="Heute"?`heute ${u}`:h==="Morgen"?`morgen ${u}`:`${h} ${u}`}var js=["N","NO","O","SO","S","SW","W","NW"];function No(l){return l==null||Number.isNaN(l)?"":js[Math.round((l%360+360)%360/45)%8]}function Ro(l,s,a=10,u=20){let h=l.map(b=>({iso:b,ms:Date.parse(b)})).filter(b=>!Number.isNaN(b.ms)).sort((b,y)=>b.ms-y.ms);if(!h.length)return[];let m=[],d=-1/0;for(let b of h)b.ms-d>=a*6e4-1e3&&(m.push({...b,forecast:b.ms>s}),d=b.ms);return m.slice(-u)}function Do(l){let s=-1;return l.forEach((a,u)=>{a.forecast||(s=u)}),s<0?0:s}function Ho(l,s=10){return l<=0?0:Math.max(8,Math.round(Math.sqrt(Math.min(l,s)/s)*100))}function Ye(l){let s=[];return l.precipitation_probability!==null&&l.precipitation_probability!==void 0&&s.push(`${Math.round(l.precipitation_probability)} %`),l.precipitation!==null&&l.precipitation!==void 0&&l.precipitation>0&&s.push(`${l.precipitation.toFixed(1)} mm`),s.join(" · ")}function Fo(l,s,a,u){let h=Number(l.replace(",","."));return!Number.isFinite(h)||l.trim()===""?u:Math.min(a,Math.max(s,h))}var Wo=de`
  :host {
    display: block;
    min-height: 100%;
    box-sizing: border-box;
    background: var(--primary-background-color, #f3f4f1);
    color: var(--primary-text-color, #1d2327);
    font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif);
    --wc-accent: var(--primary-color, #1f6f8b);
    --wc-card: var(--card-background-color, #fff);
    --wc-line: var(--divider-color, #e0e4dc);
    --wc-muted: var(--secondary-text-color, #5d6770);
    --wc-urgent: #c2410c;
    --wc-ok: #1f7a4d;
    --wc-wait: #b45f06;
    --wc-bad: #b3261e;
  }
  * {
    box-sizing: border-box;
  }
  .page {
    max-width: 1280px;
    margin: 0 auto;
    padding: 20px 24px 48px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px;
  }
  header .titles {
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1 1 320px;
  }
  h1 {
    margin: 0;
    font-size: 26px;
    font-weight: 650;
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
  nav.tabs button[aria-selected="true"] {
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
    bottom: 24px;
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
`;var Zt=Ss(Vo(),1),Xe=class{constructor(s,a){this.opts=a;this.layers=new Map;this.opacity=a.opacity,this.map=Zt.map(s,{zoomControl:!0,attributionControl:!0,zoomSnap:.5}).setView([a.lat,a.lon],a.zoom),Zt.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:12,attribution:"© OpenStreetMap"}).addTo(this.map),Zt.circleMarker([a.lat,a.lon],{radius:7,color:"#fff",weight:2,fillColor:"#1f6f8b",fillOpacity:1}).addTo(this.map),this.map.attributionControl.addAttribution("Radar: © Deutscher Wetterdienst")}resize(){this.map.invalidateSize()}show(s){if(s===this.current)return;let a=this.layers.get(s);a||(a=Zt.tileLayer.wms(this.opts.wms,{layers:this.opts.layer,format:"image/png",transparent:!0,version:"1.3.0",opacity:0,time:s}),a.addTo(this.map),this.layers.set(s,a)),this.current&&this.layers.get(this.current)?.setOpacity(0),a.setOpacity(this.opacity),this.current=s}setOpacity(s){this.opacity=s,this.current&&this.layers.get(this.current)?.setOpacity(s)}destroy(){this.map.remove(),this.layers.clear()}};var qo=de`
  .stack {
    display: flex;
    flex-direction: column;
    gap: 20px;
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
  .hero ha-icon {
    --mdc-icon-size: 64px;
    color: var(--wc-accent);
  }
  .hero .temp {
    font-size: 54px;
    font-weight: 700;
    line-height: 1;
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
  .controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 16px;
  }
  .controls input[type="range"] {
    flex: 1 1 200px;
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
  .hours {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding-bottom: 6px;
  }
  .hour {
    flex: none;
    width: 78px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 10px 4px;
    border-radius: 12px;
    border: 1px solid var(--wc-line);
    font-size: 13px;
  }
  .hour ha-icon {
    --mdc-icon-size: 26px;
    color: var(--wc-accent);
  }
  .hour .t {
    font-size: 17px;
    font-weight: 700;
  }
  .days > div {
    display: grid;
    grid-template-columns: minmax(90px, 1fr) 36px minmax(80px, 2fr) auto;
    align-items: center;
    gap: 10px;
    padding: 10px 0;
    border-top: 1px solid var(--wc-line);
    font-size: 14px;
  }
  .days > div:first-child {
    border-top: 0;
  }
  .days ha-icon {
    --mdc-icon-size: 26px;
    color: var(--wc-accent);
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
  @media (max-width: 640px) {
    .days > div {
      grid-template-columns: 1fr 30px auto;
    }
    .days > div .pr {
      display: none;
    }
    .hero .temp {
      font-size: 44px;
    }
  }
`;var G=class extends Tt{constructor(){super(...arguments);this.narrow=!1;this.tab="overview";this.toast="";this.error="";this.frameIndex=0;this.playing=!1;this.opacity=70;this.cells=null;this.cellQuery="";this.busy=!1;this.started=!1;this.mapKey="";this.frames=[]}updated(){this.hass&&!this.started&&(this.started=!0,this.load(),this.hass.connection.subscribeEvents(()=>{this.load()},"weather_center_updated").then(a=>this.unsub=a)),this.syncMap()}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),this.started=!1,this.stop(),this.destroyMap()}async call(a){try{return this.error="",await this.hass.callWS(a)}catch(u){this.error=u.message??"Unbekannter Fehler";return}}async load(){let a=await this.call({type:"weather_center/get"});a&&(this.data=a)}say(a){this.toast=a,window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toast="",2600)}async save(a,u="Gespeichert"){let h=await this.call({type:"weather_center/save_settings",settings:a});h&&(this.data=h,this.say(u))}async refresh(){this.busy=!0;let a=await this.call({type:"weather_center/refresh"});this.busy=!1,a&&(this.data=a,this.say("Aktualisiert"))}syncMap(){let a=this.renderRoot.querySelector(".map"),u=this.data;if(this.tab!=="radar"||!a||!u){this.tab!=="radar"&&this.destroyMap();return}let h=u.radar,m=`${h.layer}|${h.lat}|${h.lon}|${h.zoom}|${h.wms}`;(!this.map||this.mapKey!==m)&&(this.destroyMap(),this.map=new Xe(a,{lat:h.lat,lon:h.lon,zoom:h.zoom,wms:h.wms,layer:h.layer,opacity:this.opacity/100}),this.mapKey=m,window.setTimeout(()=>this.map?.resize(),50));let d=Ro(h.times,Date.now()),b=d.map(P=>P.iso).join()!==this.frames.map(P=>P.iso).join();this.frames=d,b&&(this.frameIndex=Math.min(Math.max(Do(d),0),Math.max(d.length-1,0)));let y=this.frames[this.frameIndex];y&&this.map.show(y.iso)}destroyMap(){this.map?.destroy(),this.map=void 0,this.mapKey="",this.stop()}togglePlay(){if(this.playing)return this.stop();this.playing=!0,this.timer=window.setInterval(()=>{this.frames.length&&(this.frameIndex=(this.frameIndex+1)%this.frames.length)},700)}stop(){window.clearInterval(this.timer),this.timer=void 0,this.playing=!1}render(){let a=this.data;return x`
      <div class="page">
        <header>
          <div class="titles">
            <h1>Wetter</h1>
            <span class="sub">Vorhersage, Regenradar und Warnungen. Radar und Warnungen: Deutscher Wetterdienst.</span>
          </div>
          <nav class="tabs" role="tablist">
            ${this.tabButton("overview","Übersicht")}${this.tabButton("radar","Radar")}${this.tabButton("forecast","Vorhersage")}${this.tabButton("settings","Einstellungen")}
          </nav>
        </header>
        ${this.error?x`<div class="banner wait" role="alert">${this.error}</div>`:E}
        ${a?this.body(a):x`<div class="sub">Lädt …</div>`}
      </div>
      ${this.toast?x`<div class="toast" role="status">${this.toast}</div>`:E}
    `}tabButton(a,u){return x`<button role="tab" aria-selected=${this.tab===a} @click=${()=>this.tab=a}>${u}</button>`}body(a){return this.tab==="radar"?this.radarView(a):this.tab==="forecast"?this.forecastView(a):this.tab==="settings"?this.settingsView(a):this.overviewView(a)}overviewView(a){return x`<div class="stack">
      ${this.currentCard(a)} ${this.rainCard(a)} ${this.warningsCard(a)} ${this.errorsCard(a)}
    </div>`}currentCard(a){let u=a.weather;if(!u.condition)return x`<section class="card">
        <h2>Aktuell</h2>
        <div class="empty">${a.errors.weather??"Keine Wetterentität gewählt."}</div>
        <div><button class="btn primary" @click=${()=>this.tab="settings"}>Wetterentität wählen</button></div>
      </section>`;let h=u.temperature_unit??"°C",m=u.wind_speed_unit??"km/h",d=No(u.wind_bearing);return x`<section class="card">
      <div class="hero">
        <ha-icon icon=${Ke(u.condition)}></ha-icon>
        <span class="temp">${Gt(u.temperature,h)}</span>
        <div>
          <div class="headline">${Ki(u.condition)}</div>
          <div class="facts">
            ${u.humidity!==void 0?x`<span>Luftfeuchte ${Math.round(u.humidity)} %</span>`:E}
            ${u.wind_speed!==void 0?x`<span>Wind ${Math.round(u.wind_speed)} ${m}${d?` ${d}`:""}</span>`:E}
            ${u.pressure!==void 0?x`<span>${Math.round(u.pressure)} ${u.pressure_unit??"hPa"}</span>`:E}
            ${u.apparent_temperature!==void 0?x`<span>gefühlt ${Gt(u.apparent_temperature,h)}</span>`:E}
          </div>
          <span class="small">${u.name??""}</span>
        </div>
      </div>
    </section>`}rainCard(a){let u=a.settings,h=a.series;return x`<section class="card">
      <h2>Regen in den nächsten Stunden</h2>
      <div class="headline">${Zo(a.rain,u.rain_horizon)}</div>
      ${a.rain.mmh!==null&&a.rain.mmh!==void 0?x`<span class="small"
            >Jetzt: ${a.rain.label}${a.rain.mmh?` (${a.rain.mmh.toFixed(1)} mm/h)`:""}${a.rain.peak_mmh&&a.rain.peak_mmh>(a.rain.mmh??0)?`, Spitze bis ${a.rain.peak_mmh.toFixed(1)} mm/h`:""}</span
          >`:E}
      ${h.length>1?x`<div class="bars" role="img" aria-label="Regenstärke im Zeitverlauf">
              ${h.map(m=>x`<div class="col ${m.mmh>=u.rain_threshold?"":"dry"} ${Date.parse(m.time)>Date.now()?"fc":""}">
                  <span class="b" style="height:${Ho(m.mmh)||3}%" title="${Kt(m.time)}: ${m.mmh} mm/h"></span>
                </div>`)}
            </div>
            <div class="axis">${h.map((m,d)=>x`<span>${d%2===0?Kt(m.time):""}</span>`)}</div>`:a.errors.radar?x`<div class="empty">Radar nicht erreichbar: ${a.errors.radar}</div>`:E}
    </section>`}warningsCard(a){let u=Bo(a.warnings);return x`<section class="card">
      <h2>Warnungen</h2>
      ${a.settings.warncell_id?u.length?u.map(h=>x`<div class="warn ${Ji(h.level)}">
                <span class="head">${h.headline||h.event}</span>
                <div class="pills">
                  <span class="pill ${Ji(h.level)}">${Yi[h.level]??""}</span>
                  <span class="pill">${h.active?"gilt jetzt":`ab ${Qi(h.onset)}`}</span>
                  ${h.expires?x`<span class="pill">bis ${Qi(h.expires)}</span>`:E}
                </div>
                ${h.description||h.instruction?x`<details>
                      <summary>Details</summary>
                      ${h.description?x`<p>${h.description}</p>`:E}
                      ${h.instruction?x`<p>${h.instruction}</p>`:E}
                    </details>`:E}
              </div>`):x`<div class="empty">Keine Warnung für deinen Ort.</div>`:x`<div class="empty">Noch keine Warnzelle gewählt.</div>
            <div><button class="btn primary" @click=${()=>this.tab="settings"}>Ort für Warnungen wählen</button></div>`}
    </section>`}errorsCard(a){let u=Object.keys(a.errors).filter(h=>!(h==="warnings"&&!a.settings.warncell_id)&&!(h==="weather"&&!a.weather.condition));return u.length?x`<div class="errors" role="status">
      ${u.map(h=>x`<span>Hinweis (${h}): ${a.errors[h]}</span>`)}
    </div>`:E}radarView(a){let u=this.frames[this.frameIndex],h=this.frames.length>0;return x`<section class="card">
      <div class="mapwrap"><div class="map" role="application" aria-label="Regenradar"></div></div>
      <div class="controls">
        <button class="btn primary" @click=${()=>this.togglePlay()} ?disabled=${!h}>${this.playing?"Pause":"Abspielen"}</button>
        <span class="stamp"
          >${u?x`${Kt(u.iso)} Uhr<span class="tag">${u.forecast?"Vorhersage":"gemessen"}</span>`:"keine Zeitangaben"}</span
        >
        <input
          type="range"
          min="0"
          max=${Math.max(this.frames.length-1,0)}
          .value=${String(this.frameIndex)}
          ?disabled=${!h}
          aria-label="Zeitpunkt"
          @input=${m=>{this.stop(),this.frameIndex=Number(m.target.value)}}
        />
        <label class="field" style="min-width:140px"
          >Deckkraft
          <input
            type="range"
            min="20"
            max="100"
            .value=${String(this.opacity)}
            @input=${m=>{this.opacity=Number(m.target.value),this.map?.setOpacity(this.opacity/100)}}
        /></label>
      </div>
      <span class="small"
        >Ebene: ${a.radar.layer}. ${h?"":"Der Dienst meldet keine Zeitangaben, die Karte zeigt dann ggf. nur den neuesten Stand."}
        Quelle: Deutscher Wetterdienst.</span
      >
    </section>`}forecastView(a){let u=a.weather.temperature_unit??"°C";return x`<div class="stack">
      <section class="card">
        <h2>Stündlich</h2>
        ${a.hourly.length?x`<div class="hours">
              ${a.hourly.slice(0,36).map(h=>x`<div class="hour">
                  <span>${Kt(h.datetime)}</span>
                  <ha-icon icon=${Ke(h.condition)}></ha-icon>
                  <span class="t">${Gt(h.temperature,u)}</span>
                  <span class="small">${Ye(h)||"trocken"}</span>
                </div>`)}
            </div>`:x`<div class="empty">Die Wetterentität liefert keine stündliche Vorhersage.</div>`}
      </section>
      <section class="card">
        <h2>Nächste Tage</h2>
        ${a.daily.length?x`<div class="days">
              ${a.daily.map(h=>x`<div>
                  <span class="label">${Xi(h.datetime)}</span>
                  <ha-icon icon=${Ke(h.condition)}></ha-icon>
                  <span>${Ki(h.condition)}</span>
                  <span class="pr"
                    ><strong>${Gt(h.temperature,u)}</strong>${h.templow!==null&&h.templow!==void 0?` / ${Gt(h.templow,u)}`:""}
                    ${Ye(h)?x`<span class="small"> · ${Ye(h)}</span>`:E}</span
                  >
                </div>`)}
            </div>`:x`<div class="empty">Die Wetterentität liefert keine Tagesvorhersage.</div>`}
      </section>
    </div>`}settingsView(a){let u=a.settings,h=Object.keys(this.hass?.states??{}).filter(d=>d.startsWith("weather.")).sort(),m=a.layers.some(d=>d.name===u.radar_layer);return x`<div class="stack">
      <section class="card">
        <h2>Wetter und Ort</h2>
        <div class="grid2">
          <label class="field"
            >Wetterentität
            <select @change=${d=>{this.save({weather_entity:d.target.value})}}>
              <option value="" ?selected=${!u.weather_entity}>– keine –</option>
              ${h.map(d=>x`<option value=${d} ?selected=${d===u.weather_entity}>${this.hass?.states[d]?.attributes.friendly_name??d} (${d})</option>`)}
            </select></label
          >
          ${this.numField("Breitengrad",u.latitude,-90,90,d=>{this.save({latitude:d})})}
          ${this.numField("Längengrad",u.longitude,-180,180,d=>{this.save({longitude:d})})}
          ${this.numField("Kartenzoom (5–11)",u.map_zoom,5,11,d=>{this.save({map_zoom:Math.round(d)})})}
        </div>
        <span class="small">Standard ist der Standort aus den Home-Assistant-Einstellungen.</span>
      </section>
      <section class="card">
        <h2>Regenradar</h2>
        <div class="grid2">
          <label class="field"
            >Radar-Ebene
            <select @change=${d=>{this.save({radar_layer:d.target.value})}}>
              ${m?E:x`<option value=${u.radar_layer} selected>${u.radar_layer}</option>`}
              ${a.layers.map(d=>x`<option value=${d.name} ?selected=${d.name===u.radar_layer}>${d.title} (${d.name})</option>`)}
            </select></label
          >
          ${this.numField("Regen ab (mm/h)",u.rain_threshold,.01,5,d=>{this.save({rain_threshold:d})})}
          ${this.numField("„Regen erwartet“ innerhalb (Min.)",u.rain_horizon,10,120,d=>{this.save({rain_horizon:Math.round(d)})})}
          ${this.numField("Faktor auf die Werte (nur falls nicht mm/h)",u.value_scale,.001,1e3,d=>{this.save({value_scale:d})})}
        </div>
        ${a.layers.length?E:x`<span class="small">Die Ebenenliste konnte noch nicht geladen werden${a.errors.caps?`: ${a.errors.caps}`:""}.</span>`}
        ${this.toggle("Vorschau mitrechnen","Fragt auch die kommenden zwei Stunden ab (für „Regen in x Minuten“)",u.nowcast,d=>{this.save({nowcast:d})})}
        <div><button class="btn quiet" ?disabled=${this.busy} @click=${()=>{this.refresh()}}>Jetzt aktualisieren</button></div>
      </section>
      <section class="card">
        <h2>Warnungen</h2>
        <span class="small">Aktuelle Warnzelle: <strong>${u.warncell_id||"keine"}</strong></span>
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
        ${this.cells!==null?this.cells.length?x`<div class="cells">
                ${this.cells.map(d=>x`<button class="cell" @click=${()=>{this.pickCell(d.id)}}><span>${d.name}</span><span class="small">${d.id}</span></button>`)}
              </div>`:x`<div class="empty">Nichts gefunden. Alternativ die Warnzellen-ID direkt eintragen.</div>`:E}
        <label class="field" style="max-width:320px"
          >Warnzellen-ID direkt eintragen
          <input type="text" inputmode="numeric" .value=${u.warncell_id} @change=${d=>{this.save({warncell_id:d.target.value.replace(/\D/g,"")})}} />
        </label>
        <label class="field" style="max-width:320px"
          >Hinweis ab Stufe
          <select @change=${d=>{this.save({warn_min_level:Number(d.target.value)})}}>
            ${[1,2,3,4].map(d=>x`<option value=${d} ?selected=${d===u.warn_min_level}>${d} – ${Yi[d]}</option>`)}
          </select>
        </label>
      </section>
      <section class="card">
        <h2>Hinweise</h2>
        ${this.toggle("Hinweise senden","Über die Benachrichtigungs-Zentrale, sonst als Meldung in Home Assistant",u.notify,d=>{this.save({notify:d})})}
        ${this.toggle("Bei neuen Warnungen","Ab der gewählten Stufe, ab Stufe 3 als „Sofort“",u.notify_warnings,d=>{this.save({notify_warnings:d})})}
        ${this.toggle("Wenn Regen kommt","Einmal, sobald Regen innerhalb des Zeitraums erwartet wird",u.notify_rain,d=>{this.save({notify_rain:d})})}
      </section>
    </div>`}async searchCells(){let a=await this.call({type:"weather_center/find_warncell",query:this.cellQuery});a&&(this.cells=a.cells)}async pickCell(a){this.cells=null,await this.save({warncell_id:a},"Warnzelle gespeichert")}numField(a,u,h,m,d){return x`<label class="field"
      >${a}
      <input
        type="text"
        inputmode="decimal"
        .value=${String(u)}
        @change=${b=>{let y=b.target,P=Fo(y.value,h,m,u);y.value=String(P),P!==u&&d(P)}}
    /></label>`}toggle(a,u,h,m){return x`<button class="switch" role="switch" aria-checked=${h} @click=${()=>m(!h)}>
      <span class="track"></span>
      <span class="txt"><span class="label">${a}</span><span class="small">${u}</span></span>
    </button>`}};G.styles=[We(Io),Wo,qo],tt([xe({attribute:!1})],G.prototype,"hass",2),tt([xe({type:Boolean})],G.prototype,"narrow",2),tt([ht()],G.prototype,"data",2),tt([ht()],G.prototype,"tab",2),tt([ht()],G.prototype,"toast",2),tt([ht()],G.prototype,"error",2),tt([ht()],G.prototype,"frameIndex",2),tt([ht()],G.prototype,"playing",2),tt([ht()],G.prototype,"opacity",2),tt([ht()],G.prototype,"cells",2),tt([ht()],G.prototype,"cellQuery",2),tt([ht()],G.prototype,"busy",2),G=tt([Oo("weather-center-panel")],G);export{G as WeatherCenterPanel};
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
