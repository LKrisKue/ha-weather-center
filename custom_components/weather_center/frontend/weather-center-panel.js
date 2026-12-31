/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var ea=Object.create;var Vi=Object.defineProperty;var No=Object.getOwnPropertyDescriptor;var ia=Object.getOwnPropertyNames;var na=Object.getPrototypeOf,oa=Object.prototype.hasOwnProperty;var ra=(h,s)=>()=>{try{return s||h((s={exports:{}}).exports,s),s.exports}catch(r){throw s=0,r}};var sa=(h,s,r,l)=>{if(s&&typeof s=="object"||typeof s=="function")for(let c of ia(s))!oa.call(h,c)&&c!==r&&Vi(h,c,{get:()=>s[c],enumerable:!(l=No(s,c))||l.enumerable});return h};var aa=(h,s,r)=>(r=h!=null?ea(na(h)):{},sa(s||!h||!h.__esModule?Vi(r,"default",{value:h,enumerable:!0}):r,h));var K=(h,s,r,l)=>{for(var c=l>1?void 0:l?No(s,r):s,p=h.length-1,d;p>=0;p--)(d=h[p])&&(c=(l?d(s,r,c):d(c))||c);return l&&c&&Vi(s,r,c),c};var yr=ra((ri,vr)=>{(function(h,s){typeof ri=="object"&&typeof vr<"u"?s(ri):typeof define=="function"&&define.amd?define(["exports"],s):(h=typeof globalThis<"u"?globalThis:h||self,s(h.leaflet={}))})(ri,(function(h){"use strict";var s="1.9.4";function r(t){var e,i,n,o;for(i=1,n=arguments.length;i<n;i++){o=arguments[i];for(e in o)t[e]=o[e]}return t}var l=Object.create||(function(){function t(){}return function(e){return t.prototype=e,new t}})();function c(t,e){var i=Array.prototype.slice;if(t.bind)return t.bind.apply(t,i.call(arguments,1));var n=i.call(arguments,2);return function(){return t.apply(e,n.length?n.concat(i.call(arguments)):arguments)}}var p=0;function d(t){return"_leaflet_id"in t||(t._leaflet_id=++p),t._leaflet_id}function y(t,e,i){var n,o,a,u;return u=function(){n=!1,o&&(a.apply(i,o),o=!1)},a=function(){n?o=arguments:(t.apply(i,arguments),setTimeout(u,e),n=!0)},a}function g(t,e,i){var n=e[1],o=e[0],a=n-o;return t===n&&i?t:((t-o)%a+a)%a+o}function x(){return!1}function T(t,e){if(e===!1)return t;var i=Math.pow(10,e===void 0?6:e);return Math.round(t*i)/i}function M(t){return t.trim?t.trim():t.replace(/^\s+|\s+$/g,"")}function O(t){return M(t).split(/\s+/)}function S(t,e){Object.prototype.hasOwnProperty.call(t,"options")||(t.options=t.options?l(t.options):{});for(var i in e)t.options[i]=e[i];return t.options}function R(t,e,i){var n=[];for(var o in t)n.push(encodeURIComponent(i?o.toUpperCase():o)+"="+encodeURIComponent(t[o]));return(!e||e.indexOf("?")===-1?"?":"&")+n.join("&")}var Y=/\{ *([\w_ -]+) *\}/g;function ze(t,e){return t.replace(Y,function(i,n){var o=e[n];if(o===void 0)throw new Error("No value provided for variable "+i);return typeof o=="function"&&(o=o(e)),o})}var tt=Array.isArray||function(t){return Object.prototype.toString.call(t)==="[object Array]"};function hi(t,e){for(var i=0;i<t.length;i++)if(t[i]===e)return i;return-1}var Ee="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function ci(t){return window["webkit"+t]||window["moz"+t]||window["ms"+t]}var Ln=0;function Tn(t){var e=+new Date,i=Math.max(0,16-(e-Ln));return Ln=e+i,window.setTimeout(t,i)}var ui=window.requestAnimationFrame||ci("RequestAnimationFrame")||Tn,kn=window.cancelAnimationFrame||ci("CancelAnimationFrame")||ci("CancelRequestAnimationFrame")||function(t){window.clearTimeout(t)};function it(t,e,i){if(i&&ui===Tn)t.call(e);else return ui.call(window,c(t,e))}function at(t){t&&kn.call(window,t)}var $r={__proto__:null,extend:r,create:l,bind:c,get lastId(){return p},stamp:d,throttle:y,wrapNum:g,falseFn:x,formatNum:T,trim:M,splitWords:O,setOptions:S,getParamString:R,template:ze,isArray:tt,indexOf:hi,emptyImageUrl:Ee,requestFn:ui,cancelFn:kn,requestAnimFrame:it,cancelAnimFrame:at};function yt(){}yt.extend=function(t){var e=function(){S(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},i=e.__super__=this.prototype,n=l(i);n.constructor=e,e.prototype=n;for(var o in this)Object.prototype.hasOwnProperty.call(this,o)&&o!=="prototype"&&o!=="__super__"&&(e[o]=this[o]);return t.statics&&r(e,t.statics),t.includes&&(zr(t.includes),r.apply(null,[n].concat(t.includes))),r(n,t),delete n.statics,delete n.includes,n.options&&(n.options=i.options?l(i.options):{},r(n.options,t.options)),n._initHooks=[],n.callInitHooks=function(){if(!this._initHooksCalled){i.callInitHooks&&i.callInitHooks.call(this),this._initHooksCalled=!0;for(var a=0,u=n._initHooks.length;a<u;a++)n._initHooks[a].call(this)}},e},yt.include=function(t){var e=this.prototype.options;return r(this.prototype,t),t.options&&(this.prototype.options=e,this.mergeOptions(t.options)),this},yt.mergeOptions=function(t){return r(this.prototype.options,t),this},yt.addInitHook=function(t){var e=Array.prototype.slice.call(arguments,1),i=typeof t=="function"?t:function(){this[t].apply(this,e)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(i),this};function zr(t){if(!(typeof L>"u"||!L||!L.Mixin)){t=tt(t)?t:[t];for(var e=0;e<t.length;e++)t[e]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var st={on:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e);else{t=O(t);for(var o=0,a=t.length;o<a;o++)this._on(t[o],e,i)}return this},off:function(t,e,i){if(!arguments.length)delete this._events;else if(typeof t=="object")for(var n in t)this._off(n,t[n],e);else{t=O(t);for(var o=arguments.length===1,a=0,u=t.length;a<u;a++)o?this._off(t[a]):this._off(t[a],e,i)}return this},_on:function(t,e,i,n){if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}if(this._listens(t,e,i)===!1){i===this&&(i=void 0);var o={fn:e,ctx:i};n&&(o.once=!0),this._events=this._events||{},this._events[t]=this._events[t]||[],this._events[t].push(o)}},_off:function(t,e,i){var n,o,a;if(this._events&&(n=this._events[t],!!n)){if(arguments.length===1){if(this._firingCount)for(o=0,a=n.length;o<a;o++)n[o].fn=x;delete this._events[t];return}if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}var u=this._listens(t,e,i);if(u!==!1){var f=n[u];this._firingCount&&(f.fn=x,this._events[t]=n=n.slice()),n.splice(u,1)}}},fire:function(t,e,i){if(!this.listens(t,i))return this;var n=r({},e,{type:t,target:this,sourceTarget:e&&e.sourceTarget||this});if(this._events){var o=this._events[t];if(o){this._firingCount=this._firingCount+1||1;for(var a=0,u=o.length;a<u;a++){var f=o[a],m=f.fn;f.once&&this.off(t,m,f.ctx),m.call(f.ctx||this,n)}this._firingCount--}}return i&&this._propagateEvent(n),this},listens:function(t,e,i,n){typeof t!="string"&&console.warn('"string" type argument expected');var o=e;typeof e!="function"&&(n=!!e,o=void 0,i=void 0);var a=this._events&&this._events[t];if(a&&a.length&&this._listens(t,o,i)!==!1)return!0;if(n){for(var u in this._eventParents)if(this._eventParents[u].listens(t,e,i,n))return!0}return!1},_listens:function(t,e,i){if(!this._events)return!1;var n=this._events[t]||[];if(!e)return!!n.length;i===this&&(i=void 0);for(var o=0,a=n.length;o<a;o++)if(n[o].fn===e&&n[o].ctx===i)return o;return!1},once:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e,!0);else{t=O(t);for(var o=0,a=t.length;o<a;o++)this._on(t[o],e,i,!0)}return this},addEventParent:function(t){return this._eventParents=this._eventParents||{},this._eventParents[d(t)]=t,this},removeEventParent:function(t){return this._eventParents&&delete this._eventParents[d(t)],this},_propagateEvent:function(t){for(var e in this._eventParents)this._eventParents[e].fire(t.type,r({layer:t.target,propagatedFrom:t.target},t),!0)}};st.addEventListener=st.on,st.removeEventListener=st.clearAllEventListeners=st.off,st.addOneTimeEventListener=st.once,st.fireEvent=st.fire,st.hasEventListeners=st.listens;var ie=yt.extend(st);function z(t,e,i){this.x=i?Math.round(t):t,this.y=i?Math.round(e):e}var Mn=Math.trunc||function(t){return t>0?Math.floor(t):Math.ceil(t)};z.prototype={clone:function(){return new z(this.x,this.y)},add:function(t){return this.clone()._add($(t))},_add:function(t){return this.x+=t.x,this.y+=t.y,this},subtract:function(t){return this.clone()._subtract($(t))},_subtract:function(t){return this.x-=t.x,this.y-=t.y,this},divideBy:function(t){return this.clone()._divideBy(t)},_divideBy:function(t){return this.x/=t,this.y/=t,this},multiplyBy:function(t){return this.clone()._multiplyBy(t)},_multiplyBy:function(t){return this.x*=t,this.y*=t,this},scaleBy:function(t){return new z(this.x*t.x,this.y*t.y)},unscaleBy:function(t){return new z(this.x/t.x,this.y/t.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=Mn(this.x),this.y=Mn(this.y),this},distanceTo:function(t){t=$(t);var e=t.x-this.x,i=t.y-this.y;return Math.sqrt(e*e+i*i)},equals:function(t){return t=$(t),t.x===this.x&&t.y===this.y},contains:function(t){return t=$(t),Math.abs(t.x)<=Math.abs(this.x)&&Math.abs(t.y)<=Math.abs(this.y)},toString:function(){return"Point("+T(this.x)+", "+T(this.y)+")"}};function $(t,e,i){return t instanceof z?t:tt(t)?new z(t[0],t[1]):t==null?t:typeof t=="object"&&"x"in t&&"y"in t?new z(t.x,t.y):new z(t,e,i)}function F(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}F.prototype={extend:function(t){var e,i;if(!t)return this;if(t instanceof z||typeof t[0]=="number"||"x"in t)e=i=$(t);else if(t=nt(t),e=t.min,i=t.max,!e||!i)return this;return!this.min&&!this.max?(this.min=e.clone(),this.max=i.clone()):(this.min.x=Math.min(e.x,this.min.x),this.max.x=Math.max(i.x,this.max.x),this.min.y=Math.min(e.y,this.min.y),this.max.y=Math.max(i.y,this.max.y)),this},getCenter:function(t){return $((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,t)},getBottomLeft:function(){return $(this.min.x,this.max.y)},getTopRight:function(){return $(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(t){var e,i;return typeof t[0]=="number"||t instanceof z?t=$(t):t=nt(t),t instanceof F?(e=t.min,i=t.max):e=i=t,e.x>=this.min.x&&i.x<=this.max.x&&e.y>=this.min.y&&i.y<=this.max.y},intersects:function(t){t=nt(t);var e=this.min,i=this.max,n=t.min,o=t.max,a=o.x>=e.x&&n.x<=i.x,u=o.y>=e.y&&n.y<=i.y;return a&&u},overlaps:function(t){t=nt(t);var e=this.min,i=this.max,n=t.min,o=t.max,a=o.x>e.x&&n.x<i.x,u=o.y>e.y&&n.y<i.y;return a&&u},isValid:function(){return!!(this.min&&this.max)},pad:function(t){var e=this.min,i=this.max,n=Math.abs(e.x-i.x)*t,o=Math.abs(e.y-i.y)*t;return nt($(e.x-n,e.y-o),$(i.x+n,i.y+o))},equals:function(t){return t?(t=nt(t),this.min.equals(t.getTopLeft())&&this.max.equals(t.getBottomRight())):!1}};function nt(t,e){return!t||t instanceof F?t:new F(t,e)}function ot(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}ot.prototype={extend:function(t){var e=this._southWest,i=this._northEast,n,o;if(t instanceof N)n=t,o=t;else if(t instanceof ot){if(n=t._southWest,o=t._northEast,!n||!o)return this}else return t?this.extend(I(t)||V(t)):this;return!e&&!i?(this._southWest=new N(n.lat,n.lng),this._northEast=new N(o.lat,o.lng)):(e.lat=Math.min(n.lat,e.lat),e.lng=Math.min(n.lng,e.lng),i.lat=Math.max(o.lat,i.lat),i.lng=Math.max(o.lng,i.lng)),this},pad:function(t){var e=this._southWest,i=this._northEast,n=Math.abs(e.lat-i.lat)*t,o=Math.abs(e.lng-i.lng)*t;return new ot(new N(e.lat-n,e.lng-o),new N(i.lat+n,i.lng+o))},getCenter:function(){return new N((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new N(this.getNorth(),this.getWest())},getSouthEast:function(){return new N(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(t){typeof t[0]=="number"||t instanceof N||"lat"in t?t=I(t):t=V(t);var e=this._southWest,i=this._northEast,n,o;return t instanceof ot?(n=t.getSouthWest(),o=t.getNorthEast()):n=o=t,n.lat>=e.lat&&o.lat<=i.lat&&n.lng>=e.lng&&o.lng<=i.lng},intersects:function(t){t=V(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),o=t.getNorthEast(),a=o.lat>=e.lat&&n.lat<=i.lat,u=o.lng>=e.lng&&n.lng<=i.lng;return a&&u},overlaps:function(t){t=V(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),o=t.getNorthEast(),a=o.lat>e.lat&&n.lat<i.lat,u=o.lng>e.lng&&n.lng<i.lng;return a&&u},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(t,e){return t?(t=V(t),this._southWest.equals(t.getSouthWest(),e)&&this._northEast.equals(t.getNorthEast(),e)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function V(t,e){return t instanceof ot?t:new ot(t,e)}function N(t,e,i){if(isNaN(t)||isNaN(e))throw new Error("Invalid LatLng object: ("+t+", "+e+")");this.lat=+t,this.lng=+e,i!==void 0&&(this.alt=+i)}N.prototype={equals:function(t,e){if(!t)return!1;t=I(t);var i=Math.max(Math.abs(this.lat-t.lat),Math.abs(this.lng-t.lng));return i<=(e===void 0?1e-9:e)},toString:function(t){return"LatLng("+T(this.lat,t)+", "+T(this.lng,t)+")"},distanceTo:function(t){return kt.distance(this,I(t))},wrap:function(){return kt.wrapLatLng(this)},toBounds:function(t){var e=180*t/40075017,i=e/Math.cos(Math.PI/180*this.lat);return V([this.lat-e,this.lng-i],[this.lat+e,this.lng+i])},clone:function(){return new N(this.lat,this.lng,this.alt)}};function I(t,e,i){return t instanceof N?t:tt(t)&&typeof t[0]!="object"?t.length===3?new N(t[0],t[1],t[2]):t.length===2?new N(t[0],t[1]):null:t==null?t:typeof t=="object"&&"lat"in t?new N(t.lat,"lng"in t?t.lng:t.lon,t.alt):e===void 0?null:new N(t,e,i)}var bt={latLngToPoint:function(t,e){var i=this.projection.project(t),n=this.scale(e);return this.transformation._transform(i,n)},pointToLatLng:function(t,e){var i=this.scale(e),n=this.transformation.untransform(t,i);return this.projection.unproject(n)},project:function(t){return this.projection.project(t)},unproject:function(t){return this.projection.unproject(t)},scale:function(t){return 256*Math.pow(2,t)},zoom:function(t){return Math.log(t/256)/Math.LN2},getProjectedBounds:function(t){if(this.infinite)return null;var e=this.projection.bounds,i=this.scale(t),n=this.transformation.transform(e.min,i),o=this.transformation.transform(e.max,i);return new F(n,o)},infinite:!1,wrapLatLng:function(t){var e=this.wrapLng?g(t.lng,this.wrapLng,!0):t.lng,i=this.wrapLat?g(t.lat,this.wrapLat,!0):t.lat,n=t.alt;return new N(i,e,n)},wrapLatLngBounds:function(t){var e=t.getCenter(),i=this.wrapLatLng(e),n=e.lat-i.lat,o=e.lng-i.lng;if(n===0&&o===0)return t;var a=t.getSouthWest(),u=t.getNorthEast(),f=new N(a.lat-n,a.lng-o),m=new N(u.lat-n,u.lng-o);return new ot(f,m)}},kt=r({},bt,{wrapLng:[-180,180],R:6371e3,distance:function(t,e){var i=Math.PI/180,n=t.lat*i,o=e.lat*i,a=Math.sin((e.lat-t.lat)*i/2),u=Math.sin((e.lng-t.lng)*i/2),f=a*a+Math.cos(n)*Math.cos(o)*u*u,m=2*Math.atan2(Math.sqrt(f),Math.sqrt(1-f));return this.R*m}}),Sn=6378137,di={R:Sn,MAX_LATITUDE:85.0511287798,project:function(t){var e=Math.PI/180,i=this.MAX_LATITUDE,n=Math.max(Math.min(i,t.lat),-i),o=Math.sin(n*e);return new z(this.R*t.lng*e,this.R*Math.log((1+o)/(1-o))/2)},unproject:function(t){var e=180/Math.PI;return new N((2*Math.atan(Math.exp(t.y/this.R))-Math.PI/2)*e,t.x*e/this.R)},bounds:(function(){var t=Sn*Math.PI;return new F([-t,-t],[t,t])})()};function fi(t,e,i,n){if(tt(t)){this._a=t[0],this._b=t[1],this._c=t[2],this._d=t[3];return}this._a=t,this._b=e,this._c=i,this._d=n}fi.prototype={transform:function(t,e){return this._transform(t.clone(),e)},_transform:function(t,e){return e=e||1,t.x=e*(this._a*t.x+this._b),t.y=e*(this._c*t.y+this._d),t},untransform:function(t,e){return e=e||1,new z((t.x/e-this._b)/this._a,(t.y/e-this._d)/this._c)}};function ne(t,e,i,n){return new fi(t,e,i,n)}var pi=r({},kt,{code:"EPSG:3857",projection:di,transformation:(function(){var t=.5/(Math.PI*di.R);return ne(t,.5,-t,.5)})()}),Er=r({},pi,{code:"EPSG:900913"});function $n(t){return document.createElementNS("http://www.w3.org/2000/svg",t)}function zn(t,e){var i="",n,o,a,u,f,m;for(n=0,a=t.length;n<a;n++){for(f=t[n],o=0,u=f.length;o<u;o++)m=f[o],i+=(o?"L":"M")+m.x+" "+m.y;i+=e?P.svg?"z":"x":""}return i||"M0 0"}var mi=document.documentElement.style,Ce="ActiveXObject"in window,Cr=Ce&&!document.addEventListener,En="msLaunchUri"in navigator&&!("documentMode"in document),_i=mt("webkit"),Cn=mt("android"),An=mt("android 2")||mt("android 3"),Ar=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),Or=Cn&&mt("Google")&&Ar<537&&!("AudioNode"in window),gi=!!window.opera,On=!En&&mt("chrome"),In=mt("gecko")&&!_i&&!gi&&!Ce,Ir=!On&&mt("safari"),Zn=mt("phantom"),Bn="OTransition"in mi,Zr=navigator.platform.indexOf("Win")===0,Rn=Ce&&"transition"in mi,vi="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!An,Nn="MozPerspective"in mi,Br=!window.L_DISABLE_3D&&(Rn||vi||Nn)&&!Bn&&!Zn,oe=typeof orientation<"u"||mt("mobile"),Rr=oe&&_i,Nr=oe&&vi,Dn=!window.PointerEvent&&window.MSPointerEvent,Hn=!!(window.PointerEvent||Dn),Fn="ontouchstart"in window||!!window.TouchEvent,Dr=!window.L_NO_TOUCH&&(Fn||Hn),Hr=oe&&gi,Fr=oe&&In,Wr=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,Ur=(function(){var t=!1;try{var e=Object.defineProperty({},"passive",{get:function(){t=!0}});window.addEventListener("testPassiveEventSupport",x,e),window.removeEventListener("testPassiveEventSupport",x,e)}catch{}return t})(),qr=(function(){return!!document.createElement("canvas").getContext})(),yi=!!(document.createElementNS&&$n("svg").createSVGRect),Vr=!!yi&&(function(){var t=document.createElement("div");return t.innerHTML="<svg/>",(t.firstChild&&t.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),jr=!yi&&(function(){try{var t=document.createElement("div");t.innerHTML='<v:shape adj="1"/>';var e=t.firstChild;return e.style.behavior="url(#default#VML)",e&&typeof e.adj=="object"}catch{return!1}})(),Gr=navigator.platform.indexOf("Mac")===0,Kr=navigator.platform.indexOf("Linux")===0;function mt(t){return navigator.userAgent.toLowerCase().indexOf(t)>=0}var P={ie:Ce,ielt9:Cr,edge:En,webkit:_i,android:Cn,android23:An,androidStock:Or,opera:gi,chrome:On,gecko:In,safari:Ir,phantom:Zn,opera12:Bn,win:Zr,ie3d:Rn,webkit3d:vi,gecko3d:Nn,any3d:Br,mobile:oe,mobileWebkit:Rr,mobileWebkit3d:Nr,msPointer:Dn,pointer:Hn,touch:Dr,touchNative:Fn,mobileOpera:Hr,mobileGecko:Fr,retina:Wr,passiveEvents:Ur,canvas:qr,svg:yi,vml:jr,inlineSvg:Vr,mac:Gr,linux:Kr},Wn=P.msPointer?"MSPointerDown":"pointerdown",Un=P.msPointer?"MSPointerMove":"pointermove",qn=P.msPointer?"MSPointerUp":"pointerup",Vn=P.msPointer?"MSPointerCancel":"pointercancel",bi={touchstart:Wn,touchmove:Un,touchend:qn,touchcancel:Vn},jn={touchstart:es,touchmove:Ae,touchend:Ae,touchcancel:Ae},Ft={},Gn=!1;function Yr(t,e,i){return e==="touchstart"&&ts(),jn[e]?(i=jn[e].bind(this,i),t.addEventListener(bi[e],i,!1),i):(console.warn("wrong event specified:",e),x)}function Jr(t,e,i){if(!bi[e]){console.warn("wrong event specified:",e);return}t.removeEventListener(bi[e],i,!1)}function Xr(t){Ft[t.pointerId]=t}function Qr(t){Ft[t.pointerId]&&(Ft[t.pointerId]=t)}function Kn(t){delete Ft[t.pointerId]}function ts(){Gn||(document.addEventListener(Wn,Xr,!0),document.addEventListener(Un,Qr,!0),document.addEventListener(qn,Kn,!0),document.addEventListener(Vn,Kn,!0),Gn=!0)}function Ae(t,e){if(e.pointerType!==(e.MSPOINTER_TYPE_MOUSE||"mouse")){e.touches=[];for(var i in Ft)e.touches.push(Ft[i]);e.changedTouches=[e],t(e)}}function es(t,e){e.MSPOINTER_TYPE_TOUCH&&e.pointerType===e.MSPOINTER_TYPE_TOUCH&&X(e),Ae(t,e)}function is(t){var e={},i,n;for(n in t)i=t[n],e[n]=i&&i.bind?i.bind(t):i;return t=e,e.type="dblclick",e.detail=2,e.isTrusted=!1,e._simulated=!0,e}var ns=200;function os(t,e){t.addEventListener("dblclick",e);var i=0,n;function o(a){if(a.detail!==1){n=a.detail;return}if(!(a.pointerType==="mouse"||a.sourceCapabilities&&!a.sourceCapabilities.firesTouchEvents)){var u=to(a);if(!(u.some(function(m){return m instanceof HTMLLabelElement&&m.attributes.for})&&!u.some(function(m){return m instanceof HTMLInputElement||m instanceof HTMLSelectElement}))){var f=Date.now();f-i<=ns?(n++,n===2&&e(is(a))):n=1,i=f}}}return t.addEventListener("click",o),{dblclick:e,simDblclick:o}}function rs(t,e){t.removeEventListener("dblclick",e.dblclick),t.removeEventListener("click",e.simDblclick)}var wi=Ze(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),re=Ze(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),Yn=re==="webkitTransition"||re==="OTransition"?re+"End":"transitionend";function Jn(t){return typeof t=="string"?document.getElementById(t):t}function se(t,e){var i=t.style[e]||t.currentStyle&&t.currentStyle[e];if((!i||i==="auto")&&document.defaultView){var n=document.defaultView.getComputedStyle(t,null);i=n?n[e]:null}return i==="auto"?null:i}function B(t,e,i){var n=document.createElement(t);return n.className=e||"",i&&i.appendChild(n),n}function W(t){var e=t.parentNode;e&&e.removeChild(t)}function Oe(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function Wt(t){var e=t.parentNode;e&&e.lastChild!==t&&e.appendChild(t)}function Ut(t){var e=t.parentNode;e&&e.firstChild!==t&&e.insertBefore(t,e.firstChild)}function xi(t,e){if(t.classList!==void 0)return t.classList.contains(e);var i=Ie(t);return i.length>0&&new RegExp("(^|\\s)"+e+"(\\s|$)").test(i)}function C(t,e){if(t.classList!==void 0)for(var i=O(e),n=0,o=i.length;n<o;n++)t.classList.add(i[n]);else if(!xi(t,e)){var a=Ie(t);Pi(t,(a?a+" ":"")+e)}}function q(t,e){t.classList!==void 0?t.classList.remove(e):Pi(t,M((" "+Ie(t)+" ").replace(" "+e+" "," ")))}function Pi(t,e){t.className.baseVal===void 0?t.className=e:t.className.baseVal=e}function Ie(t){return t.correspondingElement&&(t=t.correspondingElement),t.className.baseVal===void 0?t.className:t.className.baseVal}function lt(t,e){"opacity"in t.style?t.style.opacity=e:"filter"in t.style&&ss(t,e)}function ss(t,e){var i=!1,n="DXImageTransform.Microsoft.Alpha";try{i=t.filters.item(n)}catch{if(e===1)return}e=Math.round(e*100),i?(i.Enabled=e!==100,i.Opacity=e):t.style.filter+=" progid:"+n+"(opacity="+e+")"}function Ze(t){for(var e=document.documentElement.style,i=0;i<t.length;i++)if(t[i]in e)return t[i];return!1}function Et(t,e,i){var n=e||new z(0,0);t.style[wi]=(P.ie3d?"translate("+n.x+"px,"+n.y+"px)":"translate3d("+n.x+"px,"+n.y+"px,0)")+(i?" scale("+i+")":"")}function j(t,e){t._leaflet_pos=e,P.any3d?Et(t,e):(t.style.left=e.x+"px",t.style.top=e.y+"px")}function Ct(t){return t._leaflet_pos||new z(0,0)}var ae,le,Li;if("onselectstart"in document)ae=function(){E(window,"selectstart",X)},le=function(){D(window,"selectstart",X)};else{var he=Ze(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);ae=function(){if(he){var t=document.documentElement.style;Li=t[he],t[he]="none"}},le=function(){he&&(document.documentElement.style[he]=Li,Li=void 0)}}function Ti(){E(window,"dragstart",X)}function ki(){D(window,"dragstart",X)}var Be,Mi;function Si(t){for(;t.tabIndex===-1;)t=t.parentNode;t.style&&(Re(),Be=t,Mi=t.style.outlineStyle,t.style.outlineStyle="none",E(window,"keydown",Re))}function Re(){Be&&(Be.style.outlineStyle=Mi,Be=void 0,Mi=void 0,D(window,"keydown",Re))}function Xn(t){do t=t.parentNode;while((!t.offsetWidth||!t.offsetHeight)&&t!==document.body);return t}function $i(t){var e=t.getBoundingClientRect();return{x:e.width/t.offsetWidth||1,y:e.height/t.offsetHeight||1,boundingClientRect:e}}var as={__proto__:null,TRANSFORM:wi,TRANSITION:re,TRANSITION_END:Yn,get:Jn,getStyle:se,create:B,remove:W,empty:Oe,toFront:Wt,toBack:Ut,hasClass:xi,addClass:C,removeClass:q,setClass:Pi,getClass:Ie,setOpacity:lt,testProp:Ze,setTransform:Et,setPosition:j,getPosition:Ct,get disableTextSelection(){return ae},get enableTextSelection(){return le},disableImageDrag:Ti,enableImageDrag:ki,preventOutline:Si,restoreOutline:Re,getSizedParentNode:Xn,getScale:$i};function E(t,e,i,n){if(e&&typeof e=="object")for(var o in e)Ei(t,o,e[o],i);else{e=O(e);for(var a=0,u=e.length;a<u;a++)Ei(t,e[a],i,n)}return this}var _t="_leaflet_events";function D(t,e,i,n){if(arguments.length===1)Qn(t),delete t[_t];else if(e&&typeof e=="object")for(var o in e)Ci(t,o,e[o],i);else if(e=O(e),arguments.length===2)Qn(t,function(f){return hi(e,f)!==-1});else for(var a=0,u=e.length;a<u;a++)Ci(t,e[a],i,n);return this}function Qn(t,e){for(var i in t[_t]){var n=i.split(/\d/)[0];(!e||e(n))&&Ci(t,n,null,null,i)}}var zi={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Ei(t,e,i,n){var o=e+d(i)+(n?"_"+d(n):"");if(t[_t]&&t[_t][o])return this;var a=function(f){return i.call(n||t,f||window.event)},u=a;!P.touchNative&&P.pointer&&e.indexOf("touch")===0?a=Yr(t,e,a):P.touch&&e==="dblclick"?a=os(t,a):"addEventListener"in t?e==="touchstart"||e==="touchmove"||e==="wheel"||e==="mousewheel"?t.addEventListener(zi[e]||e,a,P.passiveEvents?{passive:!1}:!1):e==="mouseenter"||e==="mouseleave"?(a=function(f){f=f||window.event,Oi(t,f)&&u(f)},t.addEventListener(zi[e],a,!1)):t.addEventListener(e,u,!1):t.attachEvent("on"+e,a),t[_t]=t[_t]||{},t[_t][o]=a}function Ci(t,e,i,n,o){o=o||e+d(i)+(n?"_"+d(n):"");var a=t[_t]&&t[_t][o];if(!a)return this;!P.touchNative&&P.pointer&&e.indexOf("touch")===0?Jr(t,e,a):P.touch&&e==="dblclick"?rs(t,a):"removeEventListener"in t?t.removeEventListener(zi[e]||e,a,!1):t.detachEvent("on"+e,a),t[_t][o]=null}function At(t){return t.stopPropagation?t.stopPropagation():t.originalEvent?t.originalEvent._stopped=!0:t.cancelBubble=!0,this}function Ai(t){return Ei(t,"wheel",At),this}function ce(t){return E(t,"mousedown touchstart dblclick contextmenu",At),t._leaflet_disable_click=!0,this}function X(t){return t.preventDefault?t.preventDefault():t.returnValue=!1,this}function Ot(t){return X(t),At(t),this}function to(t){if(t.composedPath)return t.composedPath();for(var e=[],i=t.target;i;)e.push(i),i=i.parentNode;return e}function eo(t,e){if(!e)return new z(t.clientX,t.clientY);var i=$i(e),n=i.boundingClientRect;return new z((t.clientX-n.left)/i.x-e.clientLeft,(t.clientY-n.top)/i.y-e.clientTop)}var ls=P.linux&&P.chrome?window.devicePixelRatio:P.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function io(t){return P.edge?t.wheelDeltaY/2:t.deltaY&&t.deltaMode===0?-t.deltaY/ls:t.deltaY&&t.deltaMode===1?-t.deltaY*20:t.deltaY&&t.deltaMode===2?-t.deltaY*60:t.deltaX||t.deltaZ?0:t.wheelDelta?(t.wheelDeltaY||t.wheelDelta)/2:t.detail&&Math.abs(t.detail)<32765?-t.detail*20:t.detail?t.detail/-32765*60:0}function Oi(t,e){var i=e.relatedTarget;if(!i)return!0;try{for(;i&&i!==t;)i=i.parentNode}catch{return!1}return i!==t}var hs={__proto__:null,on:E,off:D,stopPropagation:At,disableScrollPropagation:Ai,disableClickPropagation:ce,preventDefault:X,stop:Ot,getPropagationPath:to,getMousePosition:eo,getWheelDelta:io,isExternalTarget:Oi,addListener:E,removeListener:D},no=ie.extend({run:function(t,e,i,n){this.stop(),this._el=t,this._inProgress=!0,this._duration=i||.25,this._easeOutPower=1/Math.max(n||.5,.2),this._startPos=Ct(t),this._offset=e.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=it(this._animate,this),this._step()},_step:function(t){var e=+new Date-this._startTime,i=this._duration*1e3;e<i?this._runFrame(this._easeOut(e/i),t):(this._runFrame(1),this._complete())},_runFrame:function(t,e){var i=this._startPos.add(this._offset.multiplyBy(t));e&&i._round(),j(this._el,i),this.fire("step")},_complete:function(){at(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(t){return 1-Math.pow(1-t,this._easeOutPower)}}),Z=ie.extend({options:{crs:pi,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(t,e){e=S(this,e),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(t),this._initLayout(),this._onResize=c(this._onResize,this),this._initEvents(),e.maxBounds&&this.setMaxBounds(e.maxBounds),e.zoom!==void 0&&(this._zoom=this._limitZoom(e.zoom)),e.center&&e.zoom!==void 0&&this.setView(I(e.center),e.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=re&&P.any3d&&!P.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),E(this._proxy,Yn,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(t,e,i){if(e=e===void 0?this._zoom:this._limitZoom(e),t=this._limitCenter(I(t),e,this.options.maxBounds),i=i||{},this._stop(),this._loaded&&!i.reset&&i!==!0){i.animate!==void 0&&(i.zoom=r({animate:i.animate},i.zoom),i.pan=r({animate:i.animate,duration:i.duration},i.pan));var n=this._zoom!==e?this._tryAnimatedZoom&&this._tryAnimatedZoom(t,e,i.zoom):this._tryAnimatedPan(t,i.pan);if(n)return clearTimeout(this._sizeTimer),this}return this._resetView(t,e,i.pan&&i.pan.noMoveStart),this},setZoom:function(t,e){return this._loaded?this.setView(this.getCenter(),t,{zoom:e}):(this._zoom=t,this)},zoomIn:function(t,e){return t=t||(P.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+t,e)},zoomOut:function(t,e){return t=t||(P.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-t,e)},setZoomAround:function(t,e,i){var n=this.getZoomScale(e),o=this.getSize().divideBy(2),a=t instanceof z?t:this.latLngToContainerPoint(t),u=a.subtract(o).multiplyBy(1-1/n),f=this.containerPointToLatLng(o.add(u));return this.setView(f,e,{zoom:i})},_getBoundsCenterZoom:function(t,e){e=e||{},t=t.getBounds?t.getBounds():V(t);var i=$(e.paddingTopLeft||e.padding||[0,0]),n=$(e.paddingBottomRight||e.padding||[0,0]),o=this.getBoundsZoom(t,!1,i.add(n));if(o=typeof e.maxZoom=="number"?Math.min(e.maxZoom,o):o,o===1/0)return{center:t.getCenter(),zoom:o};var a=n.subtract(i).divideBy(2),u=this.project(t.getSouthWest(),o),f=this.project(t.getNorthEast(),o),m=this.unproject(u.add(f).divideBy(2).add(a),o);return{center:m,zoom:o}},fitBounds:function(t,e){if(t=V(t),!t.isValid())throw new Error("Bounds are not valid.");var i=this._getBoundsCenterZoom(t,e);return this.setView(i.center,i.zoom,e)},fitWorld:function(t){return this.fitBounds([[-90,-180],[90,180]],t)},panTo:function(t,e){return this.setView(t,this._zoom,{pan:e})},panBy:function(t,e){if(t=$(t).round(),e=e||{},!t.x&&!t.y)return this.fire("moveend");if(e.animate!==!0&&!this.getSize().contains(t))return this._resetView(this.unproject(this.project(this.getCenter()).add(t)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new no,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),e.noMoveStart||this.fire("movestart"),e.animate!==!1){C(this._mapPane,"leaflet-pan-anim");var i=this._getMapPanePos().subtract(t).round();this._panAnim.run(this._mapPane,i,e.duration||.25,e.easeLinearity)}else this._rawPanBy(t),this.fire("move").fire("moveend");return this},flyTo:function(t,e,i){if(i=i||{},i.animate===!1||!P.any3d)return this.setView(t,e,i);this._stop();var n=this.project(this.getCenter()),o=this.project(t),a=this.getSize(),u=this._zoom;t=I(t),e=e===void 0?u:e;var f=Math.max(a.x,a.y),m=f*this.getZoomScale(u,e),_=o.distanceTo(n)||1,w=1.42,k=w*w;function A(G){var Ye=G?-1:1,Js=G?m:f,Xs=m*m-f*f+Ye*k*k*_*_,Qs=2*Js*k*_,qi=Xs/Qs,Ro=Math.sqrt(qi*qi+1)-qi,ta=Ro<1e-9?-18:Math.log(Ro);return ta}function et(G){return(Math.exp(G)-Math.exp(-G))/2}function J(G){return(Math.exp(G)+Math.exp(-G))/2}function ct(G){return et(G)/J(G)}var rt=A(0);function Yt(G){return f*(J(rt)/J(rt+w*G))}function js(G){return f*(J(rt)*ct(rt+w*G)-et(rt))/k}function Gs(G){return 1-Math.pow(1-G,1.5)}var Ks=Date.now(),Zo=(A(1)-rt)/w,Ys=i.duration?1e3*i.duration:1e3*Zo*.8;function Bo(){var G=(Date.now()-Ks)/Ys,Ye=Gs(G)*Zo;G<=1?(this._flyToFrame=it(Bo,this),this._move(this.unproject(n.add(o.subtract(n).multiplyBy(js(Ye)/_)),u),this.getScaleZoom(f/Yt(Ye),u),{flyTo:!0})):this._move(t,e)._moveEnd(!0)}return this._moveStart(!0,i.noMoveStart),Bo.call(this),this},flyToBounds:function(t,e){var i=this._getBoundsCenterZoom(t,e);return this.flyTo(i.center,i.zoom,e)},setMaxBounds:function(t){return t=V(t),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),t.isValid()?(this.options.maxBounds=t,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(t){var e=this.options.minZoom;return this.options.minZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(t):this},setMaxZoom:function(t){var e=this.options.maxZoom;return this.options.maxZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(t):this},panInsideBounds:function(t,e){this._enforcingBounds=!0;var i=this.getCenter(),n=this._limitCenter(i,this._zoom,V(t));return i.equals(n)||this.panTo(n,e),this._enforcingBounds=!1,this},panInside:function(t,e){e=e||{};var i=$(e.paddingTopLeft||e.padding||[0,0]),n=$(e.paddingBottomRight||e.padding||[0,0]),o=this.project(this.getCenter()),a=this.project(t),u=this.getPixelBounds(),f=nt([u.min.add(i),u.max.subtract(n)]),m=f.getSize();if(!f.contains(a)){this._enforcingBounds=!0;var _=a.subtract(f.getCenter()),w=f.extend(a).getSize().subtract(m);o.x+=_.x<0?-w.x:w.x,o.y+=_.y<0?-w.y:w.y,this.panTo(this.unproject(o),e),this._enforcingBounds=!1}return this},invalidateSize:function(t){if(!this._loaded)return this;t=r({animate:!1,pan:!0},t===!0?{animate:!0}:t);var e=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var i=this.getSize(),n=e.divideBy(2).round(),o=i.divideBy(2).round(),a=n.subtract(o);return!a.x&&!a.y?this:(t.animate&&t.pan?this.panBy(a):(t.pan&&this._rawPanBy(a),this.fire("move"),t.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(c(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:e,newSize:i}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(t){if(t=this._locateOptions=r({timeout:1e4,watch:!1},t),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var e=c(this._handleGeolocationResponse,this),i=c(this._handleGeolocationError,this);return t.watch?this._locationWatchId=navigator.geolocation.watchPosition(e,i,t):navigator.geolocation.getCurrentPosition(e,i,t),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(t){if(this._container._leaflet_id){var e=t.code,i=t.message||(e===1?"permission denied":e===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:e,message:"Geolocation error: "+i+"."})}},_handleGeolocationResponse:function(t){if(this._container._leaflet_id){var e=t.coords.latitude,i=t.coords.longitude,n=new N(e,i),o=n.toBounds(t.coords.accuracy*2),a=this._locateOptions;if(a.setView){var u=this.getBoundsZoom(o);this.setView(n,a.maxZoom?Math.min(u,a.maxZoom):u)}var f={latlng:n,bounds:o,timestamp:t.timestamp};for(var m in t.coords)typeof t.coords[m]=="number"&&(f[m]=t.coords[m]);this.fire("locationfound",f)}},addHandler:function(t,e){if(!e)return this;var i=this[t]=new e(this);return this._handlers.push(i),this.options[t]&&i.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),W(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(at(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var t;for(t in this._layers)this._layers[t].remove();for(t in this._panes)W(this._panes[t]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(t,e){var i="leaflet-pane"+(t?" leaflet-"+t.replace("Pane","")+"-pane":""),n=B("div",i,e||this._mapPane);return t&&(this._panes[t]=n),n},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var t=this.getPixelBounds(),e=this.unproject(t.getBottomLeft()),i=this.unproject(t.getTopRight());return new ot(e,i)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(t,e,i){t=V(t),i=$(i||[0,0]);var n=this.getZoom()||0,o=this.getMinZoom(),a=this.getMaxZoom(),u=t.getNorthWest(),f=t.getSouthEast(),m=this.getSize().subtract(i),_=nt(this.project(f,n),this.project(u,n)).getSize(),w=P.any3d?this.options.zoomSnap:1,k=m.x/_.x,A=m.y/_.y,et=e?Math.max(k,A):Math.min(k,A);return n=this.getScaleZoom(et,n),w&&(n=Math.round(n/(w/100))*(w/100),n=e?Math.ceil(n/w)*w:Math.floor(n/w)*w),Math.max(o,Math.min(a,n))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new z(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(t,e){var i=this._getTopLeftPoint(t,e);return new F(i,i.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(t){return this.options.crs.getProjectedBounds(t===void 0?this.getZoom():t)},getPane:function(t){return typeof t=="string"?this._panes[t]:t},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(t,e){var i=this.options.crs;return e=e===void 0?this._zoom:e,i.scale(t)/i.scale(e)},getScaleZoom:function(t,e){var i=this.options.crs;e=e===void 0?this._zoom:e;var n=i.zoom(t*i.scale(e));return isNaN(n)?1/0:n},project:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.latLngToPoint(I(t),e)},unproject:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.pointToLatLng($(t),e)},layerPointToLatLng:function(t){var e=$(t).add(this.getPixelOrigin());return this.unproject(e)},latLngToLayerPoint:function(t){var e=this.project(I(t))._round();return e._subtract(this.getPixelOrigin())},wrapLatLng:function(t){return this.options.crs.wrapLatLng(I(t))},wrapLatLngBounds:function(t){return this.options.crs.wrapLatLngBounds(V(t))},distance:function(t,e){return this.options.crs.distance(I(t),I(e))},containerPointToLayerPoint:function(t){return $(t).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(t){return $(t).add(this._getMapPanePos())},containerPointToLatLng:function(t){var e=this.containerPointToLayerPoint($(t));return this.layerPointToLatLng(e)},latLngToContainerPoint:function(t){return this.layerPointToContainerPoint(this.latLngToLayerPoint(I(t)))},mouseEventToContainerPoint:function(t){return eo(t,this._container)},mouseEventToLayerPoint:function(t){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(t))},mouseEventToLatLng:function(t){return this.layerPointToLatLng(this.mouseEventToLayerPoint(t))},_initContainer:function(t){var e=this._container=Jn(t);if(e){if(e._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");E(e,"scroll",this._onScroll,this),this._containerId=d(e)},_initLayout:function(){var t=this._container;this._fadeAnimated=this.options.fadeAnimation&&P.any3d,C(t,"leaflet-container"+(P.touch?" leaflet-touch":"")+(P.retina?" leaflet-retina":"")+(P.ielt9?" leaflet-oldie":"")+(P.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var e=se(t,"position");e!=="absolute"&&e!=="relative"&&e!=="fixed"&&e!=="sticky"&&(t.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var t=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),j(this._mapPane,new z(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(C(t.markerPane,"leaflet-zoom-hide"),C(t.shadowPane,"leaflet-zoom-hide"))},_resetView:function(t,e,i){j(this._mapPane,new z(0,0));var n=!this._loaded;this._loaded=!0,e=this._limitZoom(e),this.fire("viewprereset");var o=this._zoom!==e;this._moveStart(o,i)._move(t,e)._moveEnd(o),this.fire("viewreset"),n&&this.fire("load")},_moveStart:function(t,e){return t&&this.fire("zoomstart"),e||this.fire("movestart"),this},_move:function(t,e,i,n){e===void 0&&(e=this._zoom);var o=this._zoom!==e;return this._zoom=e,this._lastCenter=t,this._pixelOrigin=this._getNewPixelOrigin(t),n?i&&i.pinch&&this.fire("zoom",i):((o||i&&i.pinch)&&this.fire("zoom",i),this.fire("move",i)),this},_moveEnd:function(t){return t&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return at(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(t){j(this._mapPane,this._getMapPanePos().subtract(t))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(t){this._targets={},this._targets[d(this._container)]=this;var e=t?D:E;e(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&e(window,"resize",this._onResize,this),P.any3d&&this.options.transform3DLimit&&(t?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){at(this._resizeRequest),this._resizeRequest=it(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var t=this._getMapPanePos();Math.max(Math.abs(t.x),Math.abs(t.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(t,e){for(var i=[],n,o=e==="mouseout"||e==="mouseover",a=t.target||t.srcElement,u=!1;a;){if(n=this._targets[d(a)],n&&(e==="click"||e==="preclick")&&this._draggableMoved(n)){u=!0;break}if(n&&n.listens(e,!0)&&(o&&!Oi(a,t)||(i.push(n),o))||a===this._container)break;a=a.parentNode}return!i.length&&!u&&!o&&this.listens(e,!0)&&(i=[this]),i},_isClickDisabled:function(t){for(;t&&t!==this._container;){if(t._leaflet_disable_click)return!0;t=t.parentNode}},_handleDOMEvent:function(t){var e=t.target||t.srcElement;if(!(!this._loaded||e._leaflet_disable_events||t.type==="click"&&this._isClickDisabled(e))){var i=t.type;i==="mousedown"&&Si(e),this._fireDOMEvent(t,i)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(t,e,i){if(t.type==="click"){var n=r({},t);n.type="preclick",this._fireDOMEvent(n,n.type,i)}var o=this._findEventTargets(t,e);if(i){for(var a=[],u=0;u<i.length;u++)i[u].listens(e,!0)&&a.push(i[u]);o=a.concat(o)}if(o.length){e==="contextmenu"&&X(t);var f=o[0],m={originalEvent:t};if(t.type!=="keypress"&&t.type!=="keydown"&&t.type!=="keyup"){var _=f.getLatLng&&(!f._radius||f._radius<=10);m.containerPoint=_?this.latLngToContainerPoint(f.getLatLng()):this.mouseEventToContainerPoint(t),m.layerPoint=this.containerPointToLayerPoint(m.containerPoint),m.latlng=_?f.getLatLng():this.layerPointToLatLng(m.layerPoint)}for(u=0;u<o.length;u++)if(o[u].fire(e,m,!0),m.originalEvent._stopped||o[u].options.bubblingMouseEvents===!1&&hi(this._mouseEvents,e)!==-1)return}},_draggableMoved:function(t){return t=t.dragging&&t.dragging.enabled()?t:this,t.dragging&&t.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var t=0,e=this._handlers.length;t<e;t++)this._handlers[t].disable()},whenReady:function(t,e){return this._loaded?t.call(e||this,{target:this}):this.on("load",t,e),this},_getMapPanePos:function(){return Ct(this._mapPane)||new z(0,0)},_moved:function(){var t=this._getMapPanePos();return t&&!t.equals([0,0])},_getTopLeftPoint:function(t,e){var i=t&&e!==void 0?this._getNewPixelOrigin(t,e):this.getPixelOrigin();return i.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(t,e){var i=this.getSize()._divideBy(2);return this.project(t,e)._subtract(i)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return this.project(t,e)._subtract(n)},_latLngBoundsToNewLayerBounds:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return nt([this.project(t.getSouthWest(),e)._subtract(n),this.project(t.getNorthWest(),e)._subtract(n),this.project(t.getSouthEast(),e)._subtract(n),this.project(t.getNorthEast(),e)._subtract(n)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(t){return this.latLngToLayerPoint(t).subtract(this._getCenterLayerPoint())},_limitCenter:function(t,e,i){if(!i)return t;var n=this.project(t,e),o=this.getSize().divideBy(2),a=new F(n.subtract(o),n.add(o)),u=this._getBoundsOffset(a,i,e);return Math.abs(u.x)<=1&&Math.abs(u.y)<=1?t:this.unproject(n.add(u),e)},_limitOffset:function(t,e){if(!e)return t;var i=this.getPixelBounds(),n=new F(i.min.add(t),i.max.add(t));return t.add(this._getBoundsOffset(n,e))},_getBoundsOffset:function(t,e,i){var n=nt(this.project(e.getNorthEast(),i),this.project(e.getSouthWest(),i)),o=n.min.subtract(t.min),a=n.max.subtract(t.max),u=this._rebound(o.x,-a.x),f=this._rebound(o.y,-a.y);return new z(u,f)},_rebound:function(t,e){return t+e>0?Math.round(t-e)/2:Math.max(0,Math.ceil(t))-Math.max(0,Math.floor(e))},_limitZoom:function(t){var e=this.getMinZoom(),i=this.getMaxZoom(),n=P.any3d?this.options.zoomSnap:1;return n&&(t=Math.round(t/n)*n),Math.max(e,Math.min(i,t))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){q(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(t,e){var i=this._getCenterOffset(t)._trunc();return(e&&e.animate)!==!0&&!this.getSize().contains(i)?!1:(this.panBy(i,e),!0)},_createAnimProxy:function(){var t=this._proxy=B("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(t),this.on("zoomanim",function(e){var i=wi,n=this._proxy.style[i];Et(this._proxy,this.project(e.center,e.zoom),this.getZoomScale(e.zoom,1)),n===this._proxy.style[i]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){W(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var t=this.getCenter(),e=this.getZoom();Et(this._proxy,this.project(t,e),this.getZoomScale(e,1))},_catchTransitionEnd:function(t){this._animatingZoom&&t.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(t,e,i){if(this._animatingZoom)return!0;if(i=i||{},!this._zoomAnimated||i.animate===!1||this._nothingToAnimate()||Math.abs(e-this._zoom)>this.options.zoomAnimationThreshold)return!1;var n=this.getZoomScale(e),o=this._getCenterOffset(t)._divideBy(1-1/n);return i.animate!==!0&&!this.getSize().contains(o)?!1:(it(function(){this._moveStart(!0,i.noMoveStart||!1)._animateZoom(t,e,!0)},this),!0)},_animateZoom:function(t,e,i,n){this._mapPane&&(i&&(this._animatingZoom=!0,this._animateToCenter=t,this._animateToZoom=e,C(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:t,zoom:e,noUpdate:n}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(c(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&q(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function cs(t,e){return new Z(t,e)}var ut=yt.extend({options:{position:"topright"},initialize:function(t){S(this,t)},getPosition:function(){return this.options.position},setPosition:function(t){var e=this._map;return e&&e.removeControl(this),this.options.position=t,e&&e.addControl(this),this},getContainer:function(){return this._container},addTo:function(t){this.remove(),this._map=t;var e=this._container=this.onAdd(t),i=this.getPosition(),n=t._controlCorners[i];return C(e,"leaflet-control"),i.indexOf("bottom")!==-1?n.insertBefore(e,n.firstChild):n.appendChild(e),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(W(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(t){this._map&&t&&t.screenX>0&&t.screenY>0&&this._map.getContainer().focus()}}),ue=function(t){return new ut(t)};Z.include({addControl:function(t){return t.addTo(this),this},removeControl:function(t){return t.remove(),this},_initControlPos:function(){var t=this._controlCorners={},e="leaflet-",i=this._controlContainer=B("div",e+"control-container",this._container);function n(o,a){var u=e+o+" "+e+a;t[o+a]=B("div",u,i)}n("top","left"),n("top","right"),n("bottom","left"),n("bottom","right")},_clearControlPos:function(){for(var t in this._controlCorners)W(this._controlCorners[t]);W(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var oo=ut.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(t,e,i,n){return i<n?-1:n<i?1:0}},initialize:function(t,e,i){S(this,i),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var n in t)this._addLayer(t[n],n);for(n in e)this._addLayer(e[n],n,!0)},onAdd:function(t){this._initLayout(),this._update(),this._map=t,t.on("zoomend",this._checkDisabledLayers,this);for(var e=0;e<this._layers.length;e++)this._layers[e].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(t){return ut.prototype.addTo.call(this,t),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var t=0;t<this._layers.length;t++)this._layers[t].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(t,e){return this._addLayer(t,e),this._map?this._update():this},addOverlay:function(t,e){return this._addLayer(t,e,!0),this._map?this._update():this},removeLayer:function(t){t.off("add remove",this._onLayerChange,this);var e=this._getLayer(d(t));return e&&this._layers.splice(this._layers.indexOf(e),1),this._map?this._update():this},expand:function(){C(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var t=this._map.getSize().y-(this._container.offsetTop+50);return t<this._section.clientHeight?(C(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=t+"px"):q(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return q(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var t="leaflet-control-layers",e=this._container=B("div",t),i=this.options.collapsed;e.setAttribute("aria-haspopup",!0),ce(e),Ai(e);var n=this._section=B("section",t+"-list");i&&(this._map.on("click",this.collapse,this),E(e,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var o=this._layersLink=B("a",t+"-toggle",e);o.href="#",o.title="Layers",o.setAttribute("role","button"),E(o,{keydown:function(a){a.keyCode===13&&this._expandSafely()},click:function(a){X(a),this._expandSafely()}},this),i||this.expand(),this._baseLayersList=B("div",t+"-base",n),this._separator=B("div",t+"-separator",n),this._overlaysList=B("div",t+"-overlays",n),e.appendChild(n)},_getLayer:function(t){for(var e=0;e<this._layers.length;e++)if(this._layers[e]&&d(this._layers[e].layer)===t)return this._layers[e]},_addLayer:function(t,e,i){this._map&&t.on("add remove",this._onLayerChange,this),this._layers.push({layer:t,name:e,overlay:i}),this.options.sortLayers&&this._layers.sort(c(function(n,o){return this.options.sortFunction(n.layer,o.layer,n.name,o.name)},this)),this.options.autoZIndex&&t.setZIndex&&(this._lastZIndex++,t.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Oe(this._baseLayersList),Oe(this._overlaysList),this._layerControlInputs=[];var t,e,i,n,o=0;for(i=0;i<this._layers.length;i++)n=this._layers[i],this._addItem(n),e=e||n.overlay,t=t||!n.overlay,o+=n.overlay?0:1;return this.options.hideSingleBase&&(t=t&&o>1,this._baseLayersList.style.display=t?"":"none"),this._separator.style.display=e&&t?"":"none",this},_onLayerChange:function(t){this._handlingClick||this._update();var e=this._getLayer(d(t.target)),i=e.overlay?t.type==="add"?"overlayadd":"overlayremove":t.type==="add"?"baselayerchange":null;i&&this._map.fire(i,e)},_createRadioElement:function(t,e){var i='<input type="radio" class="leaflet-control-layers-selector" name="'+t+'"'+(e?' checked="checked"':"")+"/>",n=document.createElement("div");return n.innerHTML=i,n.firstChild},_addItem:function(t){var e=document.createElement("label"),i=this._map.hasLayer(t.layer),n;t.overlay?(n=document.createElement("input"),n.type="checkbox",n.className="leaflet-control-layers-selector",n.defaultChecked=i):n=this._createRadioElement("leaflet-base-layers_"+d(this),i),this._layerControlInputs.push(n),n.layerId=d(t.layer),E(n,"click",this._onInputClick,this);var o=document.createElement("span");o.innerHTML=" "+t.name;var a=document.createElement("span");e.appendChild(a),a.appendChild(n),a.appendChild(o);var u=t.overlay?this._overlaysList:this._baseLayersList;return u.appendChild(e),this._checkDisabledLayers(),e},_onInputClick:function(){if(!this._preventClick){var t=this._layerControlInputs,e,i,n=[],o=[];this._handlingClick=!0;for(var a=t.length-1;a>=0;a--)e=t[a],i=this._getLayer(e.layerId).layer,e.checked?n.push(i):e.checked||o.push(i);for(a=0;a<o.length;a++)this._map.hasLayer(o[a])&&this._map.removeLayer(o[a]);for(a=0;a<n.length;a++)this._map.hasLayer(n[a])||this._map.addLayer(n[a]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var t=this._layerControlInputs,e,i,n=this._map.getZoom(),o=t.length-1;o>=0;o--)e=t[o],i=this._getLayer(e.layerId).layer,e.disabled=i.options.minZoom!==void 0&&n<i.options.minZoom||i.options.maxZoom!==void 0&&n>i.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var t=this._section;this._preventClick=!0,E(t,"click",X),this.expand();var e=this;setTimeout(function(){D(t,"click",X),e._preventClick=!1})}}),us=function(t,e,i){return new oo(t,e,i)},Ii=ut.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(t){var e="leaflet-control-zoom",i=B("div",e+" leaflet-bar"),n=this.options;return this._zoomInButton=this._createButton(n.zoomInText,n.zoomInTitle,e+"-in",i,this._zoomIn),this._zoomOutButton=this._createButton(n.zoomOutText,n.zoomOutTitle,e+"-out",i,this._zoomOut),this._updateDisabled(),t.on("zoomend zoomlevelschange",this._updateDisabled,this),i},onRemove:function(t){t.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(t){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(t.shiftKey?3:1))},_zoomOut:function(t){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(t.shiftKey?3:1))},_createButton:function(t,e,i,n,o){var a=B("a",i,n);return a.innerHTML=t,a.href="#",a.title=e,a.setAttribute("role","button"),a.setAttribute("aria-label",e),ce(a),E(a,"click",Ot),E(a,"click",o,this),E(a,"click",this._refocusOnMap,this),a},_updateDisabled:function(){var t=this._map,e="leaflet-disabled";q(this._zoomInButton,e),q(this._zoomOutButton,e),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||t._zoom===t.getMinZoom())&&(C(this._zoomOutButton,e),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||t._zoom===t.getMaxZoom())&&(C(this._zoomInButton,e),this._zoomInButton.setAttribute("aria-disabled","true"))}});Z.mergeOptions({zoomControl:!0}),Z.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new Ii,this.addControl(this.zoomControl))});var ds=function(t){return new Ii(t)},ro=ut.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(t){var e="leaflet-control-scale",i=B("div",e),n=this.options;return this._addScales(n,e+"-line",i),t.on(n.updateWhenIdle?"moveend":"move",this._update,this),t.whenReady(this._update,this),i},onRemove:function(t){t.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(t,e,i){t.metric&&(this._mScale=B("div",e,i)),t.imperial&&(this._iScale=B("div",e,i))},_update:function(){var t=this._map,e=t.getSize().y/2,i=t.distance(t.containerPointToLatLng([0,e]),t.containerPointToLatLng([this.options.maxWidth,e]));this._updateScales(i)},_updateScales:function(t){this.options.metric&&t&&this._updateMetric(t),this.options.imperial&&t&&this._updateImperial(t)},_updateMetric:function(t){var e=this._getRoundNum(t),i=e<1e3?e+" m":e/1e3+" km";this._updateScale(this._mScale,i,e/t)},_updateImperial:function(t){var e=t*3.2808399,i,n,o;e>5280?(i=e/5280,n=this._getRoundNum(i),this._updateScale(this._iScale,n+" mi",n/i)):(o=this._getRoundNum(e),this._updateScale(this._iScale,o+" ft",o/e))},_updateScale:function(t,e,i){t.style.width=Math.round(this.options.maxWidth*i)+"px",t.innerHTML=e},_getRoundNum:function(t){var e=Math.pow(10,(Math.floor(t)+"").length-1),i=t/e;return i=i>=10?10:i>=5?5:i>=3?3:i>=2?2:1,e*i}}),fs=function(t){return new ro(t)},ps='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',Zi=ut.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(P.inlineSvg?ps+" ":"")+"Leaflet</a>"},initialize:function(t){S(this,t),this._attributions={}},onAdd:function(t){t.attributionControl=this,this._container=B("div","leaflet-control-attribution"),ce(this._container);for(var e in t._layers)t._layers[e].getAttribution&&this.addAttribution(t._layers[e].getAttribution());return this._update(),t.on("layeradd",this._addAttribution,this),this._container},onRemove:function(t){t.off("layeradd",this._addAttribution,this)},_addAttribution:function(t){t.layer.getAttribution&&(this.addAttribution(t.layer.getAttribution()),t.layer.once("remove",function(){this.removeAttribution(t.layer.getAttribution())},this))},setPrefix:function(t){return this.options.prefix=t,this._update(),this},addAttribution:function(t){return t?(this._attributions[t]||(this._attributions[t]=0),this._attributions[t]++,this._update(),this):this},removeAttribution:function(t){return t?(this._attributions[t]&&(this._attributions[t]--,this._update()),this):this},_update:function(){if(this._map){var t=[];for(var e in this._attributions)this._attributions[e]&&t.push(e);var i=[];this.options.prefix&&i.push(this.options.prefix),t.length&&i.push(t.join(", ")),this._container.innerHTML=i.join(' <span aria-hidden="true">|</span> ')}}});Z.mergeOptions({attributionControl:!0}),Z.addInitHook(function(){this.options.attributionControl&&new Zi().addTo(this)});var ms=function(t){return new Zi(t)};ut.Layers=oo,ut.Zoom=Ii,ut.Scale=ro,ut.Attribution=Zi,ue.layers=us,ue.zoom=ds,ue.scale=fs,ue.attribution=ms;var gt=yt.extend({initialize:function(t){this._map=t},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});gt.addTo=function(t,e){return t.addHandler(e,this),this};var _s={Events:st},so=P.touch?"touchstart mousedown":"mousedown",Mt=ie.extend({options:{clickTolerance:3},initialize:function(t,e,i,n){S(this,n),this._element=t,this._dragStartTarget=e||t,this._preventOutline=i},enable:function(){this._enabled||(E(this._dragStartTarget,so,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Mt._dragging===this&&this.finishDrag(!0),D(this._dragStartTarget,so,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(t){if(this._enabled&&(this._moved=!1,!xi(this._element,"leaflet-zoom-anim"))){if(t.touches&&t.touches.length!==1){Mt._dragging===this&&this.finishDrag();return}if(!(Mt._dragging||t.shiftKey||t.which!==1&&t.button!==1&&!t.touches)&&(Mt._dragging=this,this._preventOutline&&Si(this._element),Ti(),ae(),!this._moving)){this.fire("down");var e=t.touches?t.touches[0]:t,i=Xn(this._element);this._startPoint=new z(e.clientX,e.clientY),this._startPos=Ct(this._element),this._parentScale=$i(i);var n=t.type==="mousedown";E(document,n?"mousemove":"touchmove",this._onMove,this),E(document,n?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(t){if(this._enabled){if(t.touches&&t.touches.length>1){this._moved=!0;return}var e=t.touches&&t.touches.length===1?t.touches[0]:t,i=new z(e.clientX,e.clientY)._subtract(this._startPoint);!i.x&&!i.y||Math.abs(i.x)+Math.abs(i.y)<this.options.clickTolerance||(i.x/=this._parentScale.x,i.y/=this._parentScale.y,X(t),this._moved||(this.fire("dragstart"),this._moved=!0,C(document.body,"leaflet-dragging"),this._lastTarget=t.target||t.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),C(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(i),this._moving=!0,this._lastEvent=t,this._updatePosition())}},_updatePosition:function(){var t={originalEvent:this._lastEvent};this.fire("predrag",t),j(this._element,this._newPos),this.fire("drag",t)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(t){q(document.body,"leaflet-dragging"),this._lastTarget&&(q(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),D(document,"mousemove touchmove",this._onMove,this),D(document,"mouseup touchend touchcancel",this._onUp,this),ki(),le();var e=this._moved&&this._moving;this._moving=!1,Mt._dragging=!1,e&&this.fire("dragend",{noInertia:t,distance:this._newPos.distanceTo(this._startPos)})}});function ao(t,e,i){var n,o=[1,4,2,8],a,u,f,m,_,w,k,A;for(a=0,w=t.length;a<w;a++)t[a]._code=It(t[a],e);for(f=0;f<4;f++){for(k=o[f],n=[],a=0,w=t.length,u=w-1;a<w;u=a++)m=t[a],_=t[u],m._code&k?_._code&k||(A=Ne(_,m,k,e,i),A._code=It(A,e),n.push(A)):(_._code&k&&(A=Ne(_,m,k,e,i),A._code=It(A,e),n.push(A)),n.push(m));t=n}return t}function lo(t,e){var i,n,o,a,u,f,m,_,w;if(!t||t.length===0)throw new Error("latlngs not passed");ht(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var k=I([0,0]),A=V(t),et=A.getNorthWest().distanceTo(A.getSouthWest())*A.getNorthEast().distanceTo(A.getNorthWest());et<1700&&(k=Bi(t));var J=t.length,ct=[];for(i=0;i<J;i++){var rt=I(t[i]);ct.push(e.project(I([rt.lat-k.lat,rt.lng-k.lng])))}for(f=m=_=0,i=0,n=J-1;i<J;n=i++)o=ct[i],a=ct[n],u=o.y*a.x-a.y*o.x,m+=(o.x+a.x)*u,_+=(o.y+a.y)*u,f+=u*3;f===0?w=ct[0]:w=[m/f,_/f];var Yt=e.unproject($(w));return I([Yt.lat+k.lat,Yt.lng+k.lng])}function Bi(t){for(var e=0,i=0,n=0,o=0;o<t.length;o++){var a=I(t[o]);e+=a.lat,i+=a.lng,n++}return I([e/n,i/n])}var gs={__proto__:null,clipPolygon:ao,polygonCenter:lo,centroid:Bi};function ho(t,e){if(!e||!t.length)return t.slice();var i=e*e;return t=bs(t,i),t=ys(t,i),t}function co(t,e,i){return Math.sqrt(de(t,e,i,!0))}function vs(t,e,i){return de(t,e,i)}function ys(t,e){var i=t.length,n=typeof Uint8Array<"u"?Uint8Array:Array,o=new n(i);o[0]=o[i-1]=1,Ri(t,o,e,0,i-1);var a,u=[];for(a=0;a<i;a++)o[a]&&u.push(t[a]);return u}function Ri(t,e,i,n,o){var a=0,u,f,m;for(f=n+1;f<=o-1;f++)m=de(t[f],t[n],t[o],!0),m>a&&(u=f,a=m);a>i&&(e[u]=1,Ri(t,e,i,n,u),Ri(t,e,i,u,o))}function bs(t,e){for(var i=[t[0]],n=1,o=0,a=t.length;n<a;n++)ws(t[n],t[o])>e&&(i.push(t[n]),o=n);return o<a-1&&i.push(t[a-1]),i}var uo;function fo(t,e,i,n,o){var a=n?uo:It(t,i),u=It(e,i),f,m,_;for(uo=u;;){if(!(a|u))return[t,e];if(a&u)return!1;f=a||u,m=Ne(t,e,f,i,o),_=It(m,i),f===a?(t=m,a=_):(e=m,u=_)}}function Ne(t,e,i,n,o){var a=e.x-t.x,u=e.y-t.y,f=n.min,m=n.max,_,w;return i&8?(_=t.x+a*(m.y-t.y)/u,w=m.y):i&4?(_=t.x+a*(f.y-t.y)/u,w=f.y):i&2?(_=m.x,w=t.y+u*(m.x-t.x)/a):i&1&&(_=f.x,w=t.y+u*(f.x-t.x)/a),new z(_,w,o)}function It(t,e){var i=0;return t.x<e.min.x?i|=1:t.x>e.max.x&&(i|=2),t.y<e.min.y?i|=4:t.y>e.max.y&&(i|=8),i}function ws(t,e){var i=e.x-t.x,n=e.y-t.y;return i*i+n*n}function de(t,e,i,n){var o=e.x,a=e.y,u=i.x-o,f=i.y-a,m=u*u+f*f,_;return m>0&&(_=((t.x-o)*u+(t.y-a)*f)/m,_>1?(o=i.x,a=i.y):_>0&&(o+=u*_,a+=f*_)),u=t.x-o,f=t.y-a,n?u*u+f*f:new z(o,a)}function ht(t){return!tt(t[0])||typeof t[0][0]!="object"&&typeof t[0][0]<"u"}function po(t){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),ht(t)}function mo(t,e){var i,n,o,a,u,f,m,_;if(!t||t.length===0)throw new Error("latlngs not passed");ht(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var w=I([0,0]),k=V(t),A=k.getNorthWest().distanceTo(k.getSouthWest())*k.getNorthEast().distanceTo(k.getNorthWest());A<1700&&(w=Bi(t));var et=t.length,J=[];for(i=0;i<et;i++){var ct=I(t[i]);J.push(e.project(I([ct.lat-w.lat,ct.lng-w.lng])))}for(i=0,n=0;i<et-1;i++)n+=J[i].distanceTo(J[i+1])/2;if(n===0)_=J[0];else for(i=0,a=0;i<et-1;i++)if(u=J[i],f=J[i+1],o=u.distanceTo(f),a+=o,a>n){m=(a-n)/o,_=[f.x-m*(f.x-u.x),f.y-m*(f.y-u.y)];break}var rt=e.unproject($(_));return I([rt.lat+w.lat,rt.lng+w.lng])}var xs={__proto__:null,simplify:ho,pointToSegmentDistance:co,closestPointOnSegment:vs,clipSegment:fo,_getEdgeIntersection:Ne,_getBitCode:It,_sqClosestPointOnSegment:de,isFlat:ht,_flat:po,polylineCenter:mo},Ni={project:function(t){return new z(t.lng,t.lat)},unproject:function(t){return new N(t.y,t.x)},bounds:new F([-180,-90],[180,90])},Di={R:6378137,R_MINOR:6356752314245179e-9,bounds:new F([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(t){var e=Math.PI/180,i=this.R,n=t.lat*e,o=this.R_MINOR/i,a=Math.sqrt(1-o*o),u=a*Math.sin(n),f=Math.tan(Math.PI/4-n/2)/Math.pow((1-u)/(1+u),a/2);return n=-i*Math.log(Math.max(f,1e-10)),new z(t.lng*e*i,n)},unproject:function(t){for(var e=180/Math.PI,i=this.R,n=this.R_MINOR/i,o=Math.sqrt(1-n*n),a=Math.exp(-t.y/i),u=Math.PI/2-2*Math.atan(a),f=0,m=.1,_;f<15&&Math.abs(m)>1e-7;f++)_=o*Math.sin(u),_=Math.pow((1-_)/(1+_),o/2),m=Math.PI/2-2*Math.atan(a*_)-u,u+=m;return new N(u*e,t.x*e/i)}},Ps={__proto__:null,LonLat:Ni,Mercator:Di,SphericalMercator:di},Ls=r({},kt,{code:"EPSG:3395",projection:Di,transformation:(function(){var t=.5/(Math.PI*Di.R);return ne(t,.5,-t,.5)})()}),_o=r({},kt,{code:"EPSG:4326",projection:Ni,transformation:ne(1/180,1,-1/180,.5)}),Ts=r({},bt,{projection:Ni,transformation:ne(1,0,-1,0),scale:function(t){return Math.pow(2,t)},zoom:function(t){return Math.log(t)/Math.LN2},distance:function(t,e){var i=e.lng-t.lng,n=e.lat-t.lat;return Math.sqrt(i*i+n*n)},infinite:!0});bt.Earth=kt,bt.EPSG3395=Ls,bt.EPSG3857=pi,bt.EPSG900913=Er,bt.EPSG4326=_o,bt.Simple=Ts;var dt=ie.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(t){return t.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(t){return t&&t.removeLayer(this),this},getPane:function(t){return this._map.getPane(t?this.options[t]||t:this.options.pane)},addInteractiveTarget:function(t){return this._map._targets[d(t)]=this,this},removeInteractiveTarget:function(t){return delete this._map._targets[d(t)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(t){var e=t.target;if(e.hasLayer(this)){if(this._map=e,this._zoomAnimated=e._zoomAnimated,this.getEvents){var i=this.getEvents();e.on(i,this),this.once("remove",function(){e.off(i,this)},this)}this.onAdd(e),this.fire("add"),e.fire("layeradd",{layer:this})}}});Z.include({addLayer:function(t){if(!t._layerAdd)throw new Error("The provided object is not a Layer.");var e=d(t);return this._layers[e]?this:(this._layers[e]=t,t._mapToAdd=this,t.beforeAdd&&t.beforeAdd(this),this.whenReady(t._layerAdd,t),this)},removeLayer:function(t){var e=d(t);return this._layers[e]?(this._loaded&&t.onRemove(this),delete this._layers[e],this._loaded&&(this.fire("layerremove",{layer:t}),t.fire("remove")),t._map=t._mapToAdd=null,this):this},hasLayer:function(t){return d(t)in this._layers},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},_addLayers:function(t){t=t?tt(t)?t:[t]:[];for(var e=0,i=t.length;e<i;e++)this.addLayer(t[e])},_addZoomLimit:function(t){(!isNaN(t.options.maxZoom)||!isNaN(t.options.minZoom))&&(this._zoomBoundLayers[d(t)]=t,this._updateZoomLevels())},_removeZoomLimit:function(t){var e=d(t);this._zoomBoundLayers[e]&&(delete this._zoomBoundLayers[e],this._updateZoomLevels())},_updateZoomLevels:function(){var t=1/0,e=-1/0,i=this._getZoomSpan();for(var n in this._zoomBoundLayers){var o=this._zoomBoundLayers[n].options;t=o.minZoom===void 0?t:Math.min(t,o.minZoom),e=o.maxZoom===void 0?e:Math.max(e,o.maxZoom)}this._layersMaxZoom=e===-1/0?void 0:e,this._layersMinZoom=t===1/0?void 0:t,i!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var qt=dt.extend({initialize:function(t,e){S(this,e),this._layers={};var i,n;if(t)for(i=0,n=t.length;i<n;i++)this.addLayer(t[i])},addLayer:function(t){var e=this.getLayerId(t);return this._layers[e]=t,this._map&&this._map.addLayer(t),this},removeLayer:function(t){var e=t in this._layers?t:this.getLayerId(t);return this._map&&this._layers[e]&&this._map.removeLayer(this._layers[e]),delete this._layers[e],this},hasLayer:function(t){var e=typeof t=="number"?t:this.getLayerId(t);return e in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(t){var e=Array.prototype.slice.call(arguments,1),i,n;for(i in this._layers)n=this._layers[i],n[t]&&n[t].apply(n,e);return this},onAdd:function(t){this.eachLayer(t.addLayer,t)},onRemove:function(t){this.eachLayer(t.removeLayer,t)},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},getLayer:function(t){return this._layers[t]},getLayers:function(){var t=[];return this.eachLayer(t.push,t),t},setZIndex:function(t){return this.invoke("setZIndex",t)},getLayerId:function(t){return d(t)}}),ks=function(t,e){return new qt(t,e)},wt=qt.extend({addLayer:function(t){return this.hasLayer(t)?this:(t.addEventParent(this),qt.prototype.addLayer.call(this,t),this.fire("layeradd",{layer:t}))},removeLayer:function(t){return this.hasLayer(t)?(t in this._layers&&(t=this._layers[t]),t.removeEventParent(this),qt.prototype.removeLayer.call(this,t),this.fire("layerremove",{layer:t})):this},setStyle:function(t){return this.invoke("setStyle",t)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var t=new ot;for(var e in this._layers){var i=this._layers[e];t.extend(i.getBounds?i.getBounds():i.getLatLng())}return t}}),Ms=function(t,e){return new wt(t,e)},Vt=yt.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(t){S(this,t)},createIcon:function(t){return this._createIcon("icon",t)},createShadow:function(t){return this._createIcon("shadow",t)},_createIcon:function(t,e){var i=this._getIconUrl(t);if(!i){if(t==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var n=this._createImg(i,e&&e.tagName==="IMG"?e:null);return this._setIconStyles(n,t),(this.options.crossOrigin||this.options.crossOrigin==="")&&(n.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),n},_setIconStyles:function(t,e){var i=this.options,n=i[e+"Size"];typeof n=="number"&&(n=[n,n]);var o=$(n),a=$(e==="shadow"&&i.shadowAnchor||i.iconAnchor||o&&o.divideBy(2,!0));t.className="leaflet-marker-"+e+" "+(i.className||""),a&&(t.style.marginLeft=-a.x+"px",t.style.marginTop=-a.y+"px"),o&&(t.style.width=o.x+"px",t.style.height=o.y+"px")},_createImg:function(t,e){return e=e||document.createElement("img"),e.src=t,e},_getIconUrl:function(t){return P.retina&&this.options[t+"RetinaUrl"]||this.options[t+"Url"]}});function Ss(t){return new Vt(t)}var fe=Vt.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(t){return typeof fe.imagePath!="string"&&(fe.imagePath=this._detectIconPath()),(this.options.imagePath||fe.imagePath)+Vt.prototype._getIconUrl.call(this,t)},_stripUrl:function(t){var e=function(i,n,o){var a=n.exec(i);return a&&a[o]};return t=e(t,/^url\((['"])?(.+)\1\)$/,2),t&&e(t,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var t=B("div","leaflet-default-icon-path",document.body),e=se(t,"background-image")||se(t,"backgroundImage");if(document.body.removeChild(t),e=this._stripUrl(e),e)return e;var i=document.querySelector('link[href$="leaflet.css"]');return i?i.href.substring(0,i.href.length-11-1):""}}),go=gt.extend({initialize:function(t){this._marker=t},addHooks:function(){var t=this._marker._icon;this._draggable||(this._draggable=new Mt(t,t,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),C(t,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&q(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(t){var e=this._marker,i=e._map,n=this._marker.options.autoPanSpeed,o=this._marker.options.autoPanPadding,a=Ct(e._icon),u=i.getPixelBounds(),f=i.getPixelOrigin(),m=nt(u.min._subtract(f).add(o),u.max._subtract(f).subtract(o));if(!m.contains(a)){var _=$((Math.max(m.max.x,a.x)-m.max.x)/(u.max.x-m.max.x)-(Math.min(m.min.x,a.x)-m.min.x)/(u.min.x-m.min.x),(Math.max(m.max.y,a.y)-m.max.y)/(u.max.y-m.max.y)-(Math.min(m.min.y,a.y)-m.min.y)/(u.min.y-m.min.y)).multiplyBy(n);i.panBy(_,{animate:!1}),this._draggable._newPos._add(_),this._draggable._startPos._add(_),j(e._icon,this._draggable._newPos),this._onDrag(t),this._panRequest=it(this._adjustPan.bind(this,t))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(t){this._marker.options.autoPan&&(at(this._panRequest),this._panRequest=it(this._adjustPan.bind(this,t)))},_onDrag:function(t){var e=this._marker,i=e._shadow,n=Ct(e._icon),o=e._map.layerPointToLatLng(n);i&&j(i,n),e._latlng=o,t.latlng=o,t.oldLatLng=this._oldLatLng,e.fire("move",t).fire("drag",t)},_onDragEnd:function(t){at(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",t)}}),De=dt.extend({options:{icon:new fe,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(t,e){S(this,e),this._latlng=I(t)},onAdd:function(t){this._zoomAnimated=this._zoomAnimated&&t.options.markerZoomAnimation,this._zoomAnimated&&t.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(t){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&t.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(t){var e=this._latlng;return this._latlng=I(t),this.update(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},setZIndexOffset:function(t){return this.options.zIndexOffset=t,this.update()},getIcon:function(){return this.options.icon},setIcon:function(t){return this.options.icon=t,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var t=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(t)}return this},_initIcon:function(){var t=this.options,e="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),i=t.icon.createIcon(this._icon),n=!1;i!==this._icon&&(this._icon&&this._removeIcon(),n=!0,t.title&&(i.title=t.title),i.tagName==="IMG"&&(i.alt=t.alt||"")),C(i,e),t.keyboard&&(i.tabIndex="0",i.setAttribute("role","button")),this._icon=i,t.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&E(i,"focus",this._panOnFocus,this);var o=t.icon.createShadow(this._shadow),a=!1;o!==this._shadow&&(this._removeShadow(),a=!0),o&&(C(o,e),o.alt=""),this._shadow=o,t.opacity<1&&this._updateOpacity(),n&&this.getPane().appendChild(this._icon),this._initInteraction(),o&&a&&this.getPane(t.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&D(this._icon,"focus",this._panOnFocus,this),W(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&W(this._shadow),this._shadow=null},_setPos:function(t){this._icon&&j(this._icon,t),this._shadow&&j(this._shadow,t),this._zIndex=t.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(t){this._icon&&(this._icon.style.zIndex=this._zIndex+t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center).round();this._setPos(e)},_initInteraction:function(){if(this.options.interactive&&(C(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),go)){var t=this.options.draggable;this.dragging&&(t=this.dragging.enabled(),this.dragging.disable()),this.dragging=new go(this),t&&this.dragging.enable()}},setOpacity:function(t){return this.options.opacity=t,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var t=this.options.opacity;this._icon&&lt(this._icon,t),this._shadow&&lt(this._shadow,t)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var t=this._map;if(t){var e=this.options.icon.options,i=e.iconSize?$(e.iconSize):$(0,0),n=e.iconAnchor?$(e.iconAnchor):$(0,0);t.panInside(this._latlng,{paddingTopLeft:n,paddingBottomRight:i.subtract(n)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function $s(t,e){return new De(t,e)}var St=dt.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(t){this._renderer=t.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(t){return S(this,t),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&t&&Object.prototype.hasOwnProperty.call(t,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),He=St.extend({options:{fill:!0,radius:10},initialize:function(t,e){S(this,e),this._latlng=I(t),this._radius=this.options.radius},setLatLng:function(t){var e=this._latlng;return this._latlng=I(t),this.redraw(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(t){return this.options.radius=this._radius=t,this.redraw()},getRadius:function(){return this._radius},setStyle:function(t){var e=t&&t.radius||this._radius;return St.prototype.setStyle.call(this,t),this.setRadius(e),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var t=this._radius,e=this._radiusY||t,i=this._clickTolerance(),n=[t+i,e+i];this._pxBounds=new F(this._point.subtract(n),this._point.add(n))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(t){return t.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function zs(t,e){return new He(t,e)}var Hi=He.extend({initialize:function(t,e,i){if(typeof e=="number"&&(e=r({},i,{radius:e})),S(this,e),this._latlng=I(t),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(t){return this._mRadius=t,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var t=[this._radius,this._radiusY||this._radius];return new ot(this._map.layerPointToLatLng(this._point.subtract(t)),this._map.layerPointToLatLng(this._point.add(t)))},setStyle:St.prototype.setStyle,_project:function(){var t=this._latlng.lng,e=this._latlng.lat,i=this._map,n=i.options.crs;if(n.distance===kt.distance){var o=Math.PI/180,a=this._mRadius/kt.R/o,u=i.project([e+a,t]),f=i.project([e-a,t]),m=u.add(f).divideBy(2),_=i.unproject(m).lat,w=Math.acos((Math.cos(a*o)-Math.sin(e*o)*Math.sin(_*o))/(Math.cos(e*o)*Math.cos(_*o)))/o;(isNaN(w)||w===0)&&(w=a/Math.cos(Math.PI/180*e)),this._point=m.subtract(i.getPixelOrigin()),this._radius=isNaN(w)?0:m.x-i.project([_,t-w]).x,this._radiusY=m.y-u.y}else{var k=n.unproject(n.project(this._latlng).subtract([this._mRadius,0]));this._point=i.latLngToLayerPoint(this._latlng),this._radius=this._point.x-i.latLngToLayerPoint(k).x}this._updateBounds()}});function Es(t,e,i){return new Hi(t,e,i)}var xt=St.extend({options:{smoothFactor:1,noClip:!1},initialize:function(t,e){S(this,e),this._setLatLngs(t)},getLatLngs:function(){return this._latlngs},setLatLngs:function(t){return this._setLatLngs(t),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(t){for(var e=1/0,i=null,n=de,o,a,u=0,f=this._parts.length;u<f;u++)for(var m=this._parts[u],_=1,w=m.length;_<w;_++){o=m[_-1],a=m[_];var k=n(t,o,a,!0);k<e&&(e=k,i=n(t,o,a))}return i&&(i.distance=Math.sqrt(e)),i},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return mo(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(t,e){return e=e||this._defaultShape(),t=I(t),e.push(t),this._bounds.extend(t),this.redraw()},_setLatLngs:function(t){this._bounds=new ot,this._latlngs=this._convertLatLngs(t)},_defaultShape:function(){return ht(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(t){for(var e=[],i=ht(t),n=0,o=t.length;n<o;n++)i?(e[n]=I(t[n]),this._bounds.extend(e[n])):e[n]=this._convertLatLngs(t[n]);return e},_project:function(){var t=new F;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,t),this._bounds.isValid()&&t.isValid()&&(this._rawPxBounds=t,this._updateBounds())},_updateBounds:function(){var t=this._clickTolerance(),e=new z(t,t);this._rawPxBounds&&(this._pxBounds=new F([this._rawPxBounds.min.subtract(e),this._rawPxBounds.max.add(e)]))},_projectLatlngs:function(t,e,i){var n=t[0]instanceof N,o=t.length,a,u;if(n){for(u=[],a=0;a<o;a++)u[a]=this._map.latLngToLayerPoint(t[a]),i.extend(u[a]);e.push(u)}else for(a=0;a<o;a++)this._projectLatlngs(t[a],e,i)},_clipPoints:function(){var t=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}var e=this._parts,i,n,o,a,u,f,m;for(i=0,o=0,a=this._rings.length;i<a;i++)for(m=this._rings[i],n=0,u=m.length;n<u-1;n++)f=fo(m[n],m[n+1],t,n,!0),f&&(e[o]=e[o]||[],e[o].push(f[0]),(f[1]!==m[n+1]||n===u-2)&&(e[o].push(f[1]),o++))}},_simplifyPoints:function(){for(var t=this._parts,e=this.options.smoothFactor,i=0,n=t.length;i<n;i++)t[i]=ho(t[i],e)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(t,e){var i,n,o,a,u,f,m=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(i=0,a=this._parts.length;i<a;i++)for(f=this._parts[i],n=0,u=f.length,o=u-1;n<u;o=n++)if(!(!e&&n===0)&&co(t,f[o],f[n])<=m)return!0;return!1}});function Cs(t,e){return new xt(t,e)}xt._flat=po;var jt=xt.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return lo(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(t){var e=xt.prototype._convertLatLngs.call(this,t),i=e.length;return i>=2&&e[0]instanceof N&&e[0].equals(e[i-1])&&e.pop(),e},_setLatLngs:function(t){xt.prototype._setLatLngs.call(this,t),ht(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return ht(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var t=this._renderer._bounds,e=this.options.weight,i=new z(e,e);if(t=new F(t.min.subtract(i),t.max.add(i)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}for(var n=0,o=this._rings.length,a;n<o;n++)a=ao(this._rings[n],t,!0),a.length&&this._parts.push(a)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(t){var e=!1,i,n,o,a,u,f,m,_;if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(a=0,m=this._parts.length;a<m;a++)for(i=this._parts[a],u=0,_=i.length,f=_-1;u<_;f=u++)n=i[u],o=i[f],n.y>t.y!=o.y>t.y&&t.x<(o.x-n.x)*(t.y-n.y)/(o.y-n.y)+n.x&&(e=!e);return e||xt.prototype._containsPoint.call(this,t,!0)}});function As(t,e){return new jt(t,e)}var Pt=wt.extend({initialize:function(t,e){S(this,e),this._layers={},t&&this.addData(t)},addData:function(t){var e=tt(t)?t:t.features,i,n,o;if(e){for(i=0,n=e.length;i<n;i++)o=e[i],(o.geometries||o.geometry||o.features||o.coordinates)&&this.addData(o);return this}var a=this.options;if(a.filter&&!a.filter(t))return this;var u=Fe(t,a);return u?(u.feature=qe(t),u.defaultOptions=u.options,this.resetStyle(u),a.onEachFeature&&a.onEachFeature(t,u),this.addLayer(u)):this},resetStyle:function(t){return t===void 0?this.eachLayer(this.resetStyle,this):(t.options=r({},t.defaultOptions),this._setLayerStyle(t,this.options.style),this)},setStyle:function(t){return this.eachLayer(function(e){this._setLayerStyle(e,t)},this)},_setLayerStyle:function(t,e){t.setStyle&&(typeof e=="function"&&(e=e(t.feature)),t.setStyle(e))}});function Fe(t,e){var i=t.type==="Feature"?t.geometry:t,n=i?i.coordinates:null,o=[],a=e&&e.pointToLayer,u=e&&e.coordsToLatLng||Fi,f,m,_,w;if(!n&&!i)return null;switch(i.type){case"Point":return f=u(n),vo(a,t,f,e);case"MultiPoint":for(_=0,w=n.length;_<w;_++)f=u(n[_]),o.push(vo(a,t,f,e));return new wt(o);case"LineString":case"MultiLineString":return m=We(n,i.type==="LineString"?0:1,u),new xt(m,e);case"Polygon":case"MultiPolygon":return m=We(n,i.type==="Polygon"?1:2,u),new jt(m,e);case"GeometryCollection":for(_=0,w=i.geometries.length;_<w;_++){var k=Fe({geometry:i.geometries[_],type:"Feature",properties:t.properties},e);k&&o.push(k)}return new wt(o);case"FeatureCollection":for(_=0,w=i.features.length;_<w;_++){var A=Fe(i.features[_],e);A&&o.push(A)}return new wt(o);default:throw new Error("Invalid GeoJSON object.")}}function vo(t,e,i,n){return t?t(e,i):new De(i,n&&n.markersInheritOptions&&n)}function Fi(t){return new N(t[1],t[0],t[2])}function We(t,e,i){for(var n=[],o=0,a=t.length,u;o<a;o++)u=e?We(t[o],e-1,i):(i||Fi)(t[o]),n.push(u);return n}function Wi(t,e){return t=I(t),t.alt!==void 0?[T(t.lng,e),T(t.lat,e),T(t.alt,e)]:[T(t.lng,e),T(t.lat,e)]}function Ue(t,e,i,n){for(var o=[],a=0,u=t.length;a<u;a++)o.push(e?Ue(t[a],ht(t[a])?0:e-1,i,n):Wi(t[a],n));return!e&&i&&o.length>0&&o.push(o[0].slice()),o}function Gt(t,e){return t.feature?r({},t.feature,{geometry:e}):qe(e)}function qe(t){return t.type==="Feature"||t.type==="FeatureCollection"?t:{type:"Feature",properties:{},geometry:t}}var Ui={toGeoJSON:function(t){return Gt(this,{type:"Point",coordinates:Wi(this.getLatLng(),t)})}};De.include(Ui),Hi.include(Ui),He.include(Ui),xt.include({toGeoJSON:function(t){var e=!ht(this._latlngs),i=Ue(this._latlngs,e?1:0,!1,t);return Gt(this,{type:(e?"Multi":"")+"LineString",coordinates:i})}}),jt.include({toGeoJSON:function(t){var e=!ht(this._latlngs),i=e&&!ht(this._latlngs[0]),n=Ue(this._latlngs,i?2:e?1:0,!0,t);return e||(n=[n]),Gt(this,{type:(i?"Multi":"")+"Polygon",coordinates:n})}}),qt.include({toMultiPoint:function(t){var e=[];return this.eachLayer(function(i){e.push(i.toGeoJSON(t).geometry.coordinates)}),Gt(this,{type:"MultiPoint",coordinates:e})},toGeoJSON:function(t){var e=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(e==="MultiPoint")return this.toMultiPoint(t);var i=e==="GeometryCollection",n=[];return this.eachLayer(function(o){if(o.toGeoJSON){var a=o.toGeoJSON(t);if(i)n.push(a.geometry);else{var u=qe(a);u.type==="FeatureCollection"?n.push.apply(n,u.features):n.push(u)}}}),i?Gt(this,{geometries:n,type:"GeometryCollection"}):{type:"FeatureCollection",features:n}}});function yo(t,e){return new Pt(t,e)}var Os=yo,Ve=dt.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(t,e,i){this._url=t,this._bounds=V(e),S(this,i)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(C(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){W(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(t){return this.options.opacity=t,this._image&&this._updateOpacity(),this},setStyle:function(t){return t.opacity&&this.setOpacity(t.opacity),this},bringToFront:function(){return this._map&&Wt(this._image),this},bringToBack:function(){return this._map&&Ut(this._image),this},setUrl:function(t){return this._url=t,this._image&&(this._image.src=t),this},setBounds:function(t){return this._bounds=V(t),this._map&&this._reset(),this},getEvents:function(){var t={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var t=this._url.tagName==="IMG",e=this._image=t?this._url:B("img");if(C(e,"leaflet-image-layer"),this._zoomAnimated&&C(e,"leaflet-zoom-animated"),this.options.className&&C(e,this.options.className),e.onselectstart=x,e.onmousemove=x,e.onload=c(this.fire,this,"load"),e.onerror=c(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(e.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),t){this._url=e.src;return}e.src=this._url,e.alt=this.options.alt},_animateZoom:function(t){var e=this._map.getZoomScale(t.zoom),i=this._map._latLngBoundsToNewLayerBounds(this._bounds,t.zoom,t.center).min;Et(this._image,i,e)},_reset:function(){var t=this._image,e=new F(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),i=e.getSize();j(t,e.min),t.style.width=i.x+"px",t.style.height=i.y+"px"},_updateOpacity:function(){lt(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var t=this.options.errorOverlayUrl;t&&this._url!==t&&(this._url=t,this._image.src=t)},getCenter:function(){return this._bounds.getCenter()}}),Is=function(t,e,i){return new Ve(t,e,i)},bo=Ve.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var t=this._url.tagName==="VIDEO",e=this._image=t?this._url:B("video");if(C(e,"leaflet-image-layer"),this._zoomAnimated&&C(e,"leaflet-zoom-animated"),this.options.className&&C(e,this.options.className),e.onselectstart=x,e.onmousemove=x,e.onloadeddata=c(this.fire,this,"load"),t){for(var i=e.getElementsByTagName("source"),n=[],o=0;o<i.length;o++)n.push(i[o].src);this._url=i.length>0?n:[e.src];return}tt(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(e.style,"objectFit")&&(e.style.objectFit="fill"),e.autoplay=!!this.options.autoplay,e.loop=!!this.options.loop,e.muted=!!this.options.muted,e.playsInline=!!this.options.playsInline;for(var a=0;a<this._url.length;a++){var u=B("source");u.src=this._url[a],e.appendChild(u)}}});function Zs(t,e,i){return new bo(t,e,i)}var wo=Ve.extend({_initImage:function(){var t=this._image=this._url;C(t,"leaflet-image-layer"),this._zoomAnimated&&C(t,"leaflet-zoom-animated"),this.options.className&&C(t,this.options.className),t.onselectstart=x,t.onmousemove=x}});function Bs(t,e,i){return new wo(t,e,i)}var vt=dt.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(t,e){t&&(t instanceof N||tt(t))?(this._latlng=I(t),S(this,e)):(S(this,t),this._source=e),this.options.content&&(this._content=this.options.content)},openOn:function(t){return t=arguments.length?t:this._source._map,t.hasLayer(this)||t.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(t){return this._map?this.close():(arguments.length?this._source=t:t=this._source,this._prepareOpen(),this.openOn(t._map)),this},onAdd:function(t){this._zoomAnimated=t._zoomAnimated,this._container||this._initLayout(),t._fadeAnimated&&lt(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),t._fadeAnimated&&lt(this._container,1),this.bringToFront(),this.options.interactive&&(C(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(t){t._fadeAnimated?(lt(this._container,0),this._removeTimeout=setTimeout(c(W,void 0,this._container),200)):W(this._container),this.options.interactive&&(q(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(t){return this._latlng=I(t),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(t){return this._content=t,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var t={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&Wt(this._container),this},bringToBack:function(){return this._map&&Ut(this._container),this},_prepareOpen:function(t){var e=this._source;if(!e._map)return!1;if(e instanceof wt){e=null;var i=this._source._layers;for(var n in i)if(i[n]._map){e=i[n];break}if(!e)return!1;this._source=e}if(!t)if(e.getCenter)t=e.getCenter();else if(e.getLatLng)t=e.getLatLng();else if(e.getBounds)t=e.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(t),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var t=this._contentNode,e=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof e=="string")t.innerHTML=e;else{for(;t.hasChildNodes();)t.removeChild(t.firstChild);t.appendChild(e)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var t=this._map.latLngToLayerPoint(this._latlng),e=$(this.options.offset),i=this._getAnchor();this._zoomAnimated?j(this._container,t.add(i)):e=e.add(t).add(i);var n=this._containerBottom=-e.y,o=this._containerLeft=-Math.round(this._containerWidth/2)+e.x;this._container.style.bottom=n+"px",this._container.style.left=o+"px"}},_getAnchor:function(){return[0,0]}});Z.include({_initOverlay:function(t,e,i,n){var o=e;return o instanceof t||(o=new t(n).setContent(e)),i&&o.setLatLng(i),o}}),dt.include({_initOverlay:function(t,e,i,n){var o=i;return o instanceof t?(S(o,n),o._source=this):(o=e&&!n?e:new t(n,this),o.setContent(i)),o}});var je=vt.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(t){return t=arguments.length?t:this._source._map,!t.hasLayer(this)&&t._popup&&t._popup.options.autoClose&&t.removeLayer(t._popup),t._popup=this,vt.prototype.openOn.call(this,t)},onAdd:function(t){vt.prototype.onAdd.call(this,t),t.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof St||this._source.on("preclick",At))},onRemove:function(t){vt.prototype.onRemove.call(this,t),t.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof St||this._source.off("preclick",At))},getEvents:function(){var t=vt.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(t.preclick=this.close),this.options.keepInView&&(t.moveend=this._adjustPan),t},_initLayout:function(){var t="leaflet-popup",e=this._container=B("div",t+" "+(this.options.className||"")+" leaflet-zoom-animated"),i=this._wrapper=B("div",t+"-content-wrapper",e);if(this._contentNode=B("div",t+"-content",i),ce(e),Ai(this._contentNode),E(e,"contextmenu",At),this._tipContainer=B("div",t+"-tip-container",e),this._tip=B("div",t+"-tip",this._tipContainer),this.options.closeButton){var n=this._closeButton=B("a",t+"-close-button",e);n.setAttribute("role","button"),n.setAttribute("aria-label","Close popup"),n.href="#close",n.innerHTML='<span aria-hidden="true">&#215;</span>',E(n,"click",function(o){X(o),this.close()},this)}},_updateLayout:function(){var t=this._contentNode,e=t.style;e.width="",e.whiteSpace="nowrap";var i=t.offsetWidth;i=Math.min(i,this.options.maxWidth),i=Math.max(i,this.options.minWidth),e.width=i+1+"px",e.whiteSpace="",e.height="";var n=t.offsetHeight,o=this.options.maxHeight,a="leaflet-popup-scrolled";o&&n>o?(e.height=o+"px",C(t,a)):q(t,a),this._containerWidth=this._container.offsetWidth},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center),i=this._getAnchor();j(this._container,e.add(i))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var t=this._map,e=parseInt(se(this._container,"marginBottom"),10)||0,i=this._container.offsetHeight+e,n=this._containerWidth,o=new z(this._containerLeft,-i-this._containerBottom);o._add(Ct(this._container));var a=t.layerPointToContainerPoint(o),u=$(this.options.autoPanPadding),f=$(this.options.autoPanPaddingTopLeft||u),m=$(this.options.autoPanPaddingBottomRight||u),_=t.getSize(),w=0,k=0;a.x+n+m.x>_.x&&(w=a.x+n-_.x+m.x),a.x-w-f.x<0&&(w=a.x-f.x),a.y+i+m.y>_.y&&(k=a.y+i-_.y+m.y),a.y-k-f.y<0&&(k=a.y-f.y),(w||k)&&(this.options.keepInView&&(this._autopanning=!0),t.fire("autopanstart").panBy([w,k]))}},_getAnchor:function(){return $(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),Rs=function(t,e){return new je(t,e)};Z.mergeOptions({closePopupOnClick:!0}),Z.include({openPopup:function(t,e,i){return this._initOverlay(je,t,e,i).openOn(this),this},closePopup:function(t){return t=arguments.length?t:this._popup,t&&t.close(),this}}),dt.include({bindPopup:function(t,e){return this._popup=this._initOverlay(je,this._popup,t,e),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(t){return this._popup&&(this instanceof wt||(this._popup._source=this),this._popup._prepareOpen(t||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(t){return this._popup&&this._popup.setContent(t),this},getPopup:function(){return this._popup},_openPopup:function(t){if(!(!this._popup||!this._map)){Ot(t);var e=t.layer||t.target;if(this._popup._source===e&&!(e instanceof St)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(t.latlng);return}this._popup._source=e,this.openPopup(t.latlng)}},_movePopup:function(t){this._popup.setLatLng(t.latlng)},_onKeyPress:function(t){t.originalEvent.keyCode===13&&this._openPopup(t)}});var Ge=vt.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(t){vt.prototype.onAdd.call(this,t),this.setOpacity(this.options.opacity),t.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(t){vt.prototype.onRemove.call(this,t),t.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var t=vt.prototype.getEvents.call(this);return this.options.permanent||(t.preclick=this.close),t},_initLayout:function(){var t="leaflet-tooltip",e=t+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=B("div",e),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+d(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(t){var e,i,n=this._map,o=this._container,a=n.latLngToContainerPoint(n.getCenter()),u=n.layerPointToContainerPoint(t),f=this.options.direction,m=o.offsetWidth,_=o.offsetHeight,w=$(this.options.offset),k=this._getAnchor();f==="top"?(e=m/2,i=_):f==="bottom"?(e=m/2,i=0):f==="center"?(e=m/2,i=_/2):f==="right"?(e=0,i=_/2):f==="left"?(e=m,i=_/2):u.x<a.x?(f="right",e=0,i=_/2):(f="left",e=m+(w.x+k.x)*2,i=_/2),t=t.subtract($(e,i,!0)).add(w).add(k),q(o,"leaflet-tooltip-right"),q(o,"leaflet-tooltip-left"),q(o,"leaflet-tooltip-top"),q(o,"leaflet-tooltip-bottom"),C(o,"leaflet-tooltip-"+f),j(o,t)},_updatePosition:function(){var t=this._map.latLngToLayerPoint(this._latlng);this._setPosition(t)},setOpacity:function(t){this.options.opacity=t,this._container&&lt(this._container,t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center);this._setPosition(e)},_getAnchor:function(){return $(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),Ns=function(t,e){return new Ge(t,e)};Z.include({openTooltip:function(t,e,i){return this._initOverlay(Ge,t,e,i).openOn(this),this},closeTooltip:function(t){return t.close(),this}}),dt.include({bindTooltip:function(t,e){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(Ge,this._tooltip,t,e),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(t){if(!(!t&&this._tooltipHandlersAdded)){var e=t?"off":"on",i={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?i.add=this._openTooltip:(i.mouseover=this._openTooltip,i.mouseout=this.closeTooltip,i.click=this._openTooltip,this._map?this._addFocusListeners():i.add=this._addFocusListeners),this._tooltip.options.sticky&&(i.mousemove=this._moveTooltip),this[e](i),this._tooltipHandlersAdded=!t}},openTooltip:function(t){return this._tooltip&&(this instanceof wt||(this._tooltip._source=this),this._tooltip._prepareOpen(t)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(t){return this._tooltip&&this._tooltip.setContent(t),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&(E(e,"focus",function(){this._tooltip._source=t,this.openTooltip()},this),E(e,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&e.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(t){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var e=this;this._map.once("moveend",function(){e._openOnceFlag=!1,e._openTooltip(t)});return}this._tooltip._source=t.layer||t.target,this.openTooltip(this._tooltip.options.sticky?t.latlng:void 0)}},_moveTooltip:function(t){var e=t.latlng,i,n;this._tooltip.options.sticky&&t.originalEvent&&(i=this._map.mouseEventToContainerPoint(t.originalEvent),n=this._map.containerPointToLayerPoint(i),e=this._map.layerPointToLatLng(n)),this._tooltip.setLatLng(e)}});var xo=Vt.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(t){var e=t&&t.tagName==="DIV"?t:document.createElement("div"),i=this.options;if(i.html instanceof Element?(Oe(e),e.appendChild(i.html)):e.innerHTML=i.html!==!1?i.html:"",i.bgPos){var n=$(i.bgPos);e.style.backgroundPosition=-n.x+"px "+-n.y+"px"}return this._setIconStyles(e,"icon"),e},createShadow:function(){return null}});function Ds(t){return new xo(t)}Vt.Default=fe;var pe=dt.extend({options:{tileSize:256,opacity:1,updateWhenIdle:P.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(t){S(this,t)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(t){t._addZoomLimit(this)},onRemove:function(t){this._removeAllTiles(),W(this._container),t._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(Wt(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Ut(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(t){return this.options.opacity=t,this._updateOpacity(),this},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var t=this._clampZoom(this._map.getZoom());t!==this._tileZoom&&(this._tileZoom=t,this._updateLevels()),this._update()}return this},getEvents:function(){var t={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=y(this._onMoveEnd,this.options.updateInterval,this)),t.move=this._onMove),this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},createTile:function(){return document.createElement("div")},getTileSize:function(){var t=this.options.tileSize;return t instanceof z?t:new z(t,t)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(t){for(var e=this.getPane().children,i=-t(-1/0,1/0),n=0,o=e.length,a;n<o;n++)a=e[n].style.zIndex,e[n]!==this._container&&a&&(i=t(i,+a));isFinite(i)&&(this.options.zIndex=i+t(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!P.ielt9){lt(this._container,this.options.opacity);var t=+new Date,e=!1,i=!1;for(var n in this._tiles){var o=this._tiles[n];if(!(!o.current||!o.loaded)){var a=Math.min(1,(t-o.loaded)/200);lt(o.el,a),a<1?e=!0:(o.active?i=!0:this._onOpaqueTile(o),o.active=!0)}}i&&!this._noPrune&&this._pruneTiles(),e&&(at(this._fadeFrame),this._fadeFrame=it(this._updateOpacity,this))}},_onOpaqueTile:x,_initContainer:function(){this._container||(this._container=B("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var t=this._tileZoom,e=this.options.maxZoom;if(t!==void 0){for(var i in this._levels)i=Number(i),this._levels[i].el.children.length||i===t?(this._levels[i].el.style.zIndex=e-Math.abs(t-i),this._onUpdateLevel(i)):(W(this._levels[i].el),this._removeTilesAtZoom(i),this._onRemoveLevel(i),delete this._levels[i]);var n=this._levels[t],o=this._map;return n||(n=this._levels[t]={},n.el=B("div","leaflet-tile-container leaflet-zoom-animated",this._container),n.el.style.zIndex=e,n.origin=o.project(o.unproject(o.getPixelOrigin()),t).round(),n.zoom=t,this._setZoomTransform(n,o.getCenter(),o.getZoom()),x(n.el.offsetWidth),this._onCreateLevel(n)),this._level=n,n}},_onUpdateLevel:x,_onRemoveLevel:x,_onCreateLevel:x,_pruneTiles:function(){if(this._map){var t,e,i=this._map.getZoom();if(i>this.options.maxZoom||i<this.options.minZoom){this._removeAllTiles();return}for(t in this._tiles)e=this._tiles[t],e.retain=e.current;for(t in this._tiles)if(e=this._tiles[t],e.current&&!e.active){var n=e.coords;this._retainParent(n.x,n.y,n.z,n.z-5)||this._retainChildren(n.x,n.y,n.z,n.z+2)}for(t in this._tiles)this._tiles[t].retain||this._removeTile(t)}},_removeTilesAtZoom:function(t){for(var e in this._tiles)this._tiles[e].coords.z===t&&this._removeTile(e)},_removeAllTiles:function(){for(var t in this._tiles)this._removeTile(t)},_invalidateAll:function(){for(var t in this._levels)W(this._levels[t].el),this._onRemoveLevel(Number(t)),delete this._levels[t];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(t,e,i,n){var o=Math.floor(t/2),a=Math.floor(e/2),u=i-1,f=new z(+o,+a);f.z=+u;var m=this._tileCoordsToKey(f),_=this._tiles[m];return _&&_.active?(_.retain=!0,!0):(_&&_.loaded&&(_.retain=!0),u>n?this._retainParent(o,a,u,n):!1)},_retainChildren:function(t,e,i,n){for(var o=2*t;o<2*t+2;o++)for(var a=2*e;a<2*e+2;a++){var u=new z(o,a);u.z=i+1;var f=this._tileCoordsToKey(u),m=this._tiles[f];if(m&&m.active){m.retain=!0;continue}else m&&m.loaded&&(m.retain=!0);i+1<n&&this._retainChildren(o,a,i+1,n)}},_resetView:function(t){var e=t&&(t.pinch||t.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),e,e)},_animateZoom:function(t){this._setView(t.center,t.zoom,!0,t.noUpdate)},_clampZoom:function(t){var e=this.options;return e.minNativeZoom!==void 0&&t<e.minNativeZoom?e.minNativeZoom:e.maxNativeZoom!==void 0&&e.maxNativeZoom<t?e.maxNativeZoom:t},_setView:function(t,e,i,n){var o=Math.round(e);this.options.maxZoom!==void 0&&o>this.options.maxZoom||this.options.minZoom!==void 0&&o<this.options.minZoom?o=void 0:o=this._clampZoom(o);var a=this.options.updateWhenZooming&&o!==this._tileZoom;(!n||a)&&(this._tileZoom=o,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),o!==void 0&&this._update(t),i||this._pruneTiles(),this._noPrune=!!i),this._setZoomTransforms(t,e)},_setZoomTransforms:function(t,e){for(var i in this._levels)this._setZoomTransform(this._levels[i],t,e)},_setZoomTransform:function(t,e,i){var n=this._map.getZoomScale(i,t.zoom),o=t.origin.multiplyBy(n).subtract(this._map._getNewPixelOrigin(e,i)).round();P.any3d?Et(t.el,o,n):j(t.el,o)},_resetGrid:function(){var t=this._map,e=t.options.crs,i=this._tileSize=this.getTileSize(),n=this._tileZoom,o=this._map.getPixelWorldBounds(this._tileZoom);o&&(this._globalTileRange=this._pxBoundsToTileRange(o)),this._wrapX=e.wrapLng&&!this.options.noWrap&&[Math.floor(t.project([0,e.wrapLng[0]],n).x/i.x),Math.ceil(t.project([0,e.wrapLng[1]],n).x/i.y)],this._wrapY=e.wrapLat&&!this.options.noWrap&&[Math.floor(t.project([e.wrapLat[0],0],n).y/i.x),Math.ceil(t.project([e.wrapLat[1],0],n).y/i.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(t){var e=this._map,i=e._animatingZoom?Math.max(e._animateToZoom,e.getZoom()):e.getZoom(),n=e.getZoomScale(i,this._tileZoom),o=e.project(t,this._tileZoom).floor(),a=e.getSize().divideBy(n*2);return new F(o.subtract(a),o.add(a))},_update:function(t){var e=this._map;if(e){var i=this._clampZoom(e.getZoom());if(t===void 0&&(t=e.getCenter()),this._tileZoom!==void 0){var n=this._getTiledPixelBounds(t),o=this._pxBoundsToTileRange(n),a=o.getCenter(),u=[],f=this.options.keepBuffer,m=new F(o.getBottomLeft().subtract([f,-f]),o.getTopRight().add([f,-f]));if(!(isFinite(o.min.x)&&isFinite(o.min.y)&&isFinite(o.max.x)&&isFinite(o.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var _ in this._tiles){var w=this._tiles[_].coords;(w.z!==this._tileZoom||!m.contains(new z(w.x,w.y)))&&(this._tiles[_].current=!1)}if(Math.abs(i-this._tileZoom)>1){this._setView(t,i);return}for(var k=o.min.y;k<=o.max.y;k++)for(var A=o.min.x;A<=o.max.x;A++){var et=new z(A,k);if(et.z=this._tileZoom,!!this._isValidTile(et)){var J=this._tiles[this._tileCoordsToKey(et)];J?J.current=!0:u.push(et)}}if(u.sort(function(rt,Yt){return rt.distanceTo(a)-Yt.distanceTo(a)}),u.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var ct=document.createDocumentFragment();for(A=0;A<u.length;A++)this._addTile(u[A],ct);this._level.el.appendChild(ct)}}}},_isValidTile:function(t){var e=this._map.options.crs;if(!e.infinite){var i=this._globalTileRange;if(!e.wrapLng&&(t.x<i.min.x||t.x>i.max.x)||!e.wrapLat&&(t.y<i.min.y||t.y>i.max.y))return!1}if(!this.options.bounds)return!0;var n=this._tileCoordsToBounds(t);return V(this.options.bounds).overlaps(n)},_keyToBounds:function(t){return this._tileCoordsToBounds(this._keyToTileCoords(t))},_tileCoordsToNwSe:function(t){var e=this._map,i=this.getTileSize(),n=t.scaleBy(i),o=n.add(i),a=e.unproject(n,t.z),u=e.unproject(o,t.z);return[a,u]},_tileCoordsToBounds:function(t){var e=this._tileCoordsToNwSe(t),i=new ot(e[0],e[1]);return this.options.noWrap||(i=this._map.wrapLatLngBounds(i)),i},_tileCoordsToKey:function(t){return t.x+":"+t.y+":"+t.z},_keyToTileCoords:function(t){var e=t.split(":"),i=new z(+e[0],+e[1]);return i.z=+e[2],i},_removeTile:function(t){var e=this._tiles[t];e&&(W(e.el),delete this._tiles[t],this.fire("tileunload",{tile:e.el,coords:this._keyToTileCoords(t)}))},_initTile:function(t){C(t,"leaflet-tile");var e=this.getTileSize();t.style.width=e.x+"px",t.style.height=e.y+"px",t.onselectstart=x,t.onmousemove=x,P.ielt9&&this.options.opacity<1&&lt(t,this.options.opacity)},_addTile:function(t,e){var i=this._getTilePos(t),n=this._tileCoordsToKey(t),o=this.createTile(this._wrapCoords(t),c(this._tileReady,this,t));this._initTile(o),this.createTile.length<2&&it(c(this._tileReady,this,t,null,o)),j(o,i),this._tiles[n]={el:o,coords:t,current:!0},e.appendChild(o),this.fire("tileloadstart",{tile:o,coords:t})},_tileReady:function(t,e,i){e&&this.fire("tileerror",{error:e,tile:i,coords:t});var n=this._tileCoordsToKey(t);i=this._tiles[n],i&&(i.loaded=+new Date,this._map._fadeAnimated?(lt(i.el,0),at(this._fadeFrame),this._fadeFrame=it(this._updateOpacity,this)):(i.active=!0,this._pruneTiles()),e||(C(i.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:i.el,coords:t})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),P.ielt9||!this._map._fadeAnimated?it(this._pruneTiles,this):setTimeout(c(this._pruneTiles,this),250)))},_getTilePos:function(t){return t.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(t){var e=new z(this._wrapX?g(t.x,this._wrapX):t.x,this._wrapY?g(t.y,this._wrapY):t.y);return e.z=t.z,e},_pxBoundsToTileRange:function(t){var e=this.getTileSize();return new F(t.min.unscaleBy(e).floor(),t.max.unscaleBy(e).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var t in this._tiles)if(!this._tiles[t].loaded)return!1;return!0}});function Hs(t){return new pe(t)}var Kt=pe.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(t,e){this._url=t,e=S(this,e),e.detectRetina&&P.retina&&e.maxZoom>0?(e.tileSize=Math.floor(e.tileSize/2),e.zoomReverse?(e.zoomOffset--,e.minZoom=Math.min(e.maxZoom,e.minZoom+1)):(e.zoomOffset++,e.maxZoom=Math.max(e.minZoom,e.maxZoom-1)),e.minZoom=Math.max(0,e.minZoom)):e.zoomReverse?e.minZoom=Math.min(e.maxZoom,e.minZoom):e.maxZoom=Math.max(e.minZoom,e.maxZoom),typeof e.subdomains=="string"&&(e.subdomains=e.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(t,e){return this._url===t&&e===void 0&&(e=!0),this._url=t,e||this.redraw(),this},createTile:function(t,e){var i=document.createElement("img");return E(i,"load",c(this._tileOnLoad,this,e,i)),E(i,"error",c(this._tileOnError,this,e,i)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(i.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(i.referrerPolicy=this.options.referrerPolicy),i.alt="",i.src=this.getTileUrl(t),i},getTileUrl:function(t){var e={r:P.retina?"@2x":"",s:this._getSubdomain(t),x:t.x,y:t.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var i=this._globalTileRange.max.y-t.y;this.options.tms&&(e.y=i),e["-y"]=i}return ze(this._url,r(e,this.options))},_tileOnLoad:function(t,e){P.ielt9?setTimeout(c(t,this,null,e),0):t(null,e)},_tileOnError:function(t,e,i){var n=this.options.errorTileUrl;n&&e.getAttribute("src")!==n&&(e.src=n),t(i,e)},_onTileRemove:function(t){t.tile.onload=null},_getZoomForUrl:function(){var t=this._tileZoom,e=this.options.maxZoom,i=this.options.zoomReverse,n=this.options.zoomOffset;return i&&(t=e-t),t+n},_getSubdomain:function(t){var e=Math.abs(t.x+t.y)%this.options.subdomains.length;return this.options.subdomains[e]},_abortLoading:function(){var t,e;for(t in this._tiles)if(this._tiles[t].coords.z!==this._tileZoom&&(e=this._tiles[t].el,e.onload=x,e.onerror=x,!e.complete)){e.src=Ee;var i=this._tiles[t].coords;W(e),delete this._tiles[t],this.fire("tileabort",{tile:e,coords:i})}},_removeTile:function(t){var e=this._tiles[t];if(e)return e.el.setAttribute("src",Ee),pe.prototype._removeTile.call(this,t)},_tileReady:function(t,e,i){if(!(!this._map||i&&i.getAttribute("src")===Ee))return pe.prototype._tileReady.call(this,t,e,i)}});function Po(t,e){return new Kt(t,e)}var Lo=Kt.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(t,e){this._url=t;var i=r({},this.defaultWmsParams);for(var n in e)n in this.options||(i[n]=e[n]);e=S(this,e);var o=e.detectRetina&&P.retina?2:1,a=this.getTileSize();i.width=a.x*o,i.height=a.y*o,this.wmsParams=i},onAdd:function(t){this._crs=this.options.crs||t.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var e=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[e]=this._crs.code,Kt.prototype.onAdd.call(this,t)},getTileUrl:function(t){var e=this._tileCoordsToNwSe(t),i=this._crs,n=nt(i.project(e[0]),i.project(e[1])),o=n.min,a=n.max,u=(this._wmsVersion>=1.3&&this._crs===_o?[o.y,o.x,a.y,a.x]:[o.x,o.y,a.x,a.y]).join(","),f=Kt.prototype.getTileUrl.call(this,t);return f+R(this.wmsParams,f,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+u},setParams:function(t,e){return r(this.wmsParams,t),e||this.redraw(),this}});function Fs(t,e){return new Lo(t,e)}Kt.WMS=Lo,Po.wms=Fs;var Lt=dt.extend({options:{padding:.1},initialize:function(t){S(this,t),d(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),C(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var t={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(t.zoomanim=this._onAnimZoom),t},_onAnimZoom:function(t){this._updateTransform(t.center,t.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(t,e){var i=this._map.getZoomScale(e,this._zoom),n=this._map.getSize().multiplyBy(.5+this.options.padding),o=this._map.project(this._center,e),a=n.multiplyBy(-i).add(o).subtract(this._map._getNewPixelOrigin(t,e));P.any3d?Et(this._container,a,i):j(this._container,a)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var t in this._layers)this._layers[t]._reset()},_onZoomEnd:function(){for(var t in this._layers)this._layers[t]._project()},_updatePaths:function(){for(var t in this._layers)this._layers[t]._update()},_update:function(){var t=this.options.padding,e=this._map.getSize(),i=this._map.containerPointToLayerPoint(e.multiplyBy(-t)).round();this._bounds=new F(i,i.add(e.multiplyBy(1+t*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),To=Lt.extend({options:{tolerance:0},getEvents:function(){var t=Lt.prototype.getEvents.call(this);return t.viewprereset=this._onViewPreReset,t},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Lt.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var t=this._container=document.createElement("canvas");E(t,"mousemove",this._onMouseMove,this),E(t,"click dblclick mousedown mouseup contextmenu",this._onClick,this),E(t,"mouseout",this._handleMouseOut,this),t._leaflet_disable_events=!0,this._ctx=t.getContext("2d")},_destroyContainer:function(){at(this._redrawRequest),delete this._ctx,W(this._container),D(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var t;this._redrawBounds=null;for(var e in this._layers)t=this._layers[e],t._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Lt.prototype._update.call(this);var t=this._bounds,e=this._container,i=t.getSize(),n=P.retina?2:1;j(e,t.min),e.width=n*i.x,e.height=n*i.y,e.style.width=i.x+"px",e.style.height=i.y+"px",P.retina&&this._ctx.scale(2,2),this._ctx.translate(-t.min.x,-t.min.y),this.fire("update")}},_reset:function(){Lt.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(t){this._updateDashArray(t),this._layers[d(t)]=t;var e=t._order={layer:t,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=e),this._drawLast=e,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(t){this._requestRedraw(t)},_removePath:function(t){var e=t._order,i=e.next,n=e.prev;i?i.prev=n:this._drawLast=n,n?n.next=i:this._drawFirst=i,delete t._order,delete this._layers[d(t)],this._requestRedraw(t)},_updatePath:function(t){this._extendRedrawBounds(t),t._project(),t._update(),this._requestRedraw(t)},_updateStyle:function(t){this._updateDashArray(t),this._requestRedraw(t)},_updateDashArray:function(t){if(typeof t.options.dashArray=="string"){var e=t.options.dashArray.split(/[, ]+/),i=[],n,o;for(o=0;o<e.length;o++){if(n=Number(e[o]),isNaN(n))return;i.push(n)}t.options._dashArray=i}else t.options._dashArray=t.options.dashArray},_requestRedraw:function(t){this._map&&(this._extendRedrawBounds(t),this._redrawRequest=this._redrawRequest||it(this._redraw,this))},_extendRedrawBounds:function(t){if(t._pxBounds){var e=(t.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new F,this._redrawBounds.extend(t._pxBounds.min.subtract([e,e])),this._redrawBounds.extend(t._pxBounds.max.add([e,e]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var t=this._redrawBounds;if(t){var e=t.getSize();this._ctx.clearRect(t.min.x,t.min.y,e.x,e.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var t,e=this._redrawBounds;if(this._ctx.save(),e){var i=e.getSize();this._ctx.beginPath(),this._ctx.rect(e.min.x,e.min.y,i.x,i.y),this._ctx.clip()}this._drawing=!0;for(var n=this._drawFirst;n;n=n.next)t=n.layer,(!e||t._pxBounds&&t._pxBounds.intersects(e))&&t._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(t,e){if(this._drawing){var i,n,o,a,u=t._parts,f=u.length,m=this._ctx;if(f){for(m.beginPath(),i=0;i<f;i++){for(n=0,o=u[i].length;n<o;n++)a=u[i][n],m[n?"lineTo":"moveTo"](a.x,a.y);e&&m.closePath()}this._fillStroke(m,t)}}},_updateCircle:function(t){if(!(!this._drawing||t._empty())){var e=t._point,i=this._ctx,n=Math.max(Math.round(t._radius),1),o=(Math.max(Math.round(t._radiusY),1)||n)/n;o!==1&&(i.save(),i.scale(1,o)),i.beginPath(),i.arc(e.x,e.y/o,n,0,Math.PI*2,!1),o!==1&&i.restore(),this._fillStroke(i,t)}},_fillStroke:function(t,e){var i=e.options;i.fill&&(t.globalAlpha=i.fillOpacity,t.fillStyle=i.fillColor||i.color,t.fill(i.fillRule||"evenodd")),i.stroke&&i.weight!==0&&(t.setLineDash&&t.setLineDash(e.options&&e.options._dashArray||[]),t.globalAlpha=i.opacity,t.lineWidth=i.weight,t.strokeStyle=i.color,t.lineCap=i.lineCap,t.lineJoin=i.lineJoin,t.stroke())},_onClick:function(t){for(var e=this._map.mouseEventToLayerPoint(t),i,n,o=this._drawFirst;o;o=o.next)i=o.layer,i.options.interactive&&i._containsPoint(e)&&(!(t.type==="click"||t.type==="preclick")||!this._map._draggableMoved(i))&&(n=i);this._fireEvent(n?[n]:!1,t)},_onMouseMove:function(t){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var e=this._map.mouseEventToLayerPoint(t);this._handleMouseHover(t,e)}},_handleMouseOut:function(t){var e=this._hoveredLayer;e&&(q(this._container,"leaflet-interactive"),this._fireEvent([e],t,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(t,e){if(!this._mouseHoverThrottled){for(var i,n,o=this._drawFirst;o;o=o.next)i=o.layer,i.options.interactive&&i._containsPoint(e)&&(n=i);n!==this._hoveredLayer&&(this._handleMouseOut(t),n&&(C(this._container,"leaflet-interactive"),this._fireEvent([n],t,"mouseover"),this._hoveredLayer=n)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,t),this._mouseHoverThrottled=!0,setTimeout(c(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(t,e,i){this._map._fireDOMEvent(e,i||e.type,t)},_bringToFront:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(i)i.prev=n;else return;n?n.next=i:i&&(this._drawFirst=i),e.prev=this._drawLast,this._drawLast.next=e,e.next=null,this._drawLast=e,this._requestRedraw(t)}},_bringToBack:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(n)n.next=i;else return;i?i.prev=n:n&&(this._drawLast=n),e.prev=null,e.next=this._drawFirst,this._drawFirst.prev=e,this._drawFirst=e,this._requestRedraw(t)}}});function ko(t){return P.canvas?new To(t):null}var me=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(t){return document.createElement("<lvml:"+t+' class="lvml">')}}catch{}return function(t){return document.createElement("<"+t+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),Ws={_initContainer:function(){this._container=B("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Lt.prototype._update.call(this),this.fire("update"))},_initPath:function(t){var e=t._container=me("shape");C(e,"leaflet-vml-shape "+(this.options.className||"")),e.coordsize="1 1",t._path=me("path"),e.appendChild(t._path),this._updateStyle(t),this._layers[d(t)]=t},_addPath:function(t){var e=t._container;this._container.appendChild(e),t.options.interactive&&t.addInteractiveTarget(e)},_removePath:function(t){var e=t._container;W(e),t.removeInteractiveTarget(e),delete this._layers[d(t)]},_updateStyle:function(t){var e=t._stroke,i=t._fill,n=t.options,o=t._container;o.stroked=!!n.stroke,o.filled=!!n.fill,n.stroke?(e||(e=t._stroke=me("stroke")),o.appendChild(e),e.weight=n.weight+"px",e.color=n.color,e.opacity=n.opacity,n.dashArray?e.dashStyle=tt(n.dashArray)?n.dashArray.join(" "):n.dashArray.replace(/( *, *)/g," "):e.dashStyle="",e.endcap=n.lineCap.replace("butt","flat"),e.joinstyle=n.lineJoin):e&&(o.removeChild(e),t._stroke=null),n.fill?(i||(i=t._fill=me("fill")),o.appendChild(i),i.color=n.fillColor||n.color,i.opacity=n.fillOpacity):i&&(o.removeChild(i),t._fill=null)},_updateCircle:function(t){var e=t._point.round(),i=Math.round(t._radius),n=Math.round(t._radiusY||i);this._setPath(t,t._empty()?"M0 0":"AL "+e.x+","+e.y+" "+i+","+n+" 0,"+65535*360)},_setPath:function(t,e){t._path.v=e},_bringToFront:function(t){Wt(t._container)},_bringToBack:function(t){Ut(t._container)}},Ke=P.vml?me:$n,_e=Lt.extend({_initContainer:function(){this._container=Ke("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=Ke("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){W(this._container),D(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Lt.prototype._update.call(this);var t=this._bounds,e=t.getSize(),i=this._container;(!this._svgSize||!this._svgSize.equals(e))&&(this._svgSize=e,i.setAttribute("width",e.x),i.setAttribute("height",e.y)),j(i,t.min),i.setAttribute("viewBox",[t.min.x,t.min.y,e.x,e.y].join(" ")),this.fire("update")}},_initPath:function(t){var e=t._path=Ke("path");t.options.className&&C(e,t.options.className),t.options.interactive&&C(e,"leaflet-interactive"),this._updateStyle(t),this._layers[d(t)]=t},_addPath:function(t){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(t._path),t.addInteractiveTarget(t._path)},_removePath:function(t){W(t._path),t.removeInteractiveTarget(t._path),delete this._layers[d(t)]},_updatePath:function(t){t._project(),t._update()},_updateStyle:function(t){var e=t._path,i=t.options;e&&(i.stroke?(e.setAttribute("stroke",i.color),e.setAttribute("stroke-opacity",i.opacity),e.setAttribute("stroke-width",i.weight),e.setAttribute("stroke-linecap",i.lineCap),e.setAttribute("stroke-linejoin",i.lineJoin),i.dashArray?e.setAttribute("stroke-dasharray",i.dashArray):e.removeAttribute("stroke-dasharray"),i.dashOffset?e.setAttribute("stroke-dashoffset",i.dashOffset):e.removeAttribute("stroke-dashoffset")):e.setAttribute("stroke","none"),i.fill?(e.setAttribute("fill",i.fillColor||i.color),e.setAttribute("fill-opacity",i.fillOpacity),e.setAttribute("fill-rule",i.fillRule||"evenodd")):e.setAttribute("fill","none"))},_updatePoly:function(t,e){this._setPath(t,zn(t._parts,e))},_updateCircle:function(t){var e=t._point,i=Math.max(Math.round(t._radius),1),n=Math.max(Math.round(t._radiusY),1)||i,o="a"+i+","+n+" 0 1,0 ",a=t._empty()?"M0 0":"M"+(e.x-i)+","+e.y+o+i*2+",0 "+o+-i*2+",0 ";this._setPath(t,a)},_setPath:function(t,e){t._path.setAttribute("d",e)},_bringToFront:function(t){Wt(t._path)},_bringToBack:function(t){Ut(t._path)}});P.vml&&_e.include(Ws);function Mo(t){return P.svg||P.vml?new _e(t):null}Z.include({getRenderer:function(t){var e=t.options.renderer||this._getPaneRenderer(t.options.pane)||this.options.renderer||this._renderer;return e||(e=this._renderer=this._createRenderer()),this.hasLayer(e)||this.addLayer(e),e},_getPaneRenderer:function(t){if(t==="overlayPane"||t===void 0)return!1;var e=this._paneRenderers[t];return e===void 0&&(e=this._createRenderer({pane:t}),this._paneRenderers[t]=e),e},_createRenderer:function(t){return this.options.preferCanvas&&ko(t)||Mo(t)}});var So=jt.extend({initialize:function(t,e){jt.prototype.initialize.call(this,this._boundsToLatLngs(t),e)},setBounds:function(t){return this.setLatLngs(this._boundsToLatLngs(t))},_boundsToLatLngs:function(t){return t=V(t),[t.getSouthWest(),t.getNorthWest(),t.getNorthEast(),t.getSouthEast()]}});function Us(t,e){return new So(t,e)}_e.create=Ke,_e.pointsToPath=zn,Pt.geometryToLayer=Fe,Pt.coordsToLatLng=Fi,Pt.coordsToLatLngs=We,Pt.latLngToCoords=Wi,Pt.latLngsToCoords=Ue,Pt.getFeature=Gt,Pt.asFeature=qe,Z.mergeOptions({boxZoom:!0});var $o=gt.extend({initialize:function(t){this._map=t,this._container=t._container,this._pane=t._panes.overlayPane,this._resetStateTimeout=0,t.on("unload",this._destroy,this)},addHooks:function(){E(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){D(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){W(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(t){if(!t.shiftKey||t.which!==1&&t.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),ae(),Ti(),this._startPoint=this._map.mouseEventToContainerPoint(t),E(document,{contextmenu:Ot,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(t){this._moved||(this._moved=!0,this._box=B("div","leaflet-zoom-box",this._container),C(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(t);var e=new F(this._point,this._startPoint),i=e.getSize();j(this._box,e.min),this._box.style.width=i.x+"px",this._box.style.height=i.y+"px"},_finish:function(){this._moved&&(W(this._box),q(this._container,"leaflet-crosshair")),le(),ki(),D(document,{contextmenu:Ot,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(t){if(!(t.which!==1&&t.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(c(this._resetState,this),0);var e=new ot(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(e).fire("boxzoomend",{boxZoomBounds:e})}},_onKeyDown:function(t){t.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});Z.addInitHook("addHandler","boxZoom",$o),Z.mergeOptions({doubleClickZoom:!0});var zo=gt.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(t){var e=this._map,i=e.getZoom(),n=e.options.zoomDelta,o=t.originalEvent.shiftKey?i-n:i+n;e.options.doubleClickZoom==="center"?e.setZoom(o):e.setZoomAround(t.containerPoint,o)}});Z.addInitHook("addHandler","doubleClickZoom",zo),Z.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var Eo=gt.extend({addHooks:function(){if(!this._draggable){var t=this._map;this._draggable=new Mt(t._mapPane,t._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),t.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),t.on("zoomend",this._onZoomEnd,this),t.whenReady(this._onZoomEnd,this))}C(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){q(this._map._container,"leaflet-grab"),q(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var t=this._map;if(t._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var e=V(this._map.options.maxBounds);this._offsetLimit=nt(this._map.latLngToContainerPoint(e.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(e.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;t.fire("movestart").fire("dragstart"),t.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(t){if(this._map.options.inertia){var e=this._lastTime=+new Date,i=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(i),this._times.push(e),this._prunePositions(e)}this._map.fire("move",t).fire("drag",t)},_prunePositions:function(t){for(;this._positions.length>1&&t-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var t=this._map.getSize().divideBy(2),e=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=e.subtract(t).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(t,e){return t-(t-e)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var t=this._draggable._newPos.subtract(this._draggable._startPos),e=this._offsetLimit;t.x<e.min.x&&(t.x=this._viscousLimit(t.x,e.min.x)),t.y<e.min.y&&(t.y=this._viscousLimit(t.y,e.min.y)),t.x>e.max.x&&(t.x=this._viscousLimit(t.x,e.max.x)),t.y>e.max.y&&(t.y=this._viscousLimit(t.y,e.max.y)),this._draggable._newPos=this._draggable._startPos.add(t)}},_onPreDragWrap:function(){var t=this._worldWidth,e=Math.round(t/2),i=this._initialWorldOffset,n=this._draggable._newPos.x,o=(n-e+i)%t+e-i,a=(n+e+i)%t-e-i,u=Math.abs(o+i)<Math.abs(a+i)?o:a;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=u},_onDragEnd:function(t){var e=this._map,i=e.options,n=!i.inertia||t.noInertia||this._times.length<2;if(e.fire("dragend",t),n)e.fire("moveend");else{this._prunePositions(+new Date);var o=this._lastPos.subtract(this._positions[0]),a=(this._lastTime-this._times[0])/1e3,u=i.easeLinearity,f=o.multiplyBy(u/a),m=f.distanceTo([0,0]),_=Math.min(i.inertiaMaxSpeed,m),w=f.multiplyBy(_/m),k=_/(i.inertiaDeceleration*u),A=w.multiplyBy(-k/2).round();!A.x&&!A.y?e.fire("moveend"):(A=e._limitOffset(A,e.options.maxBounds),it(function(){e.panBy(A,{duration:k,easeLinearity:u,noMoveStart:!0,animate:!0})}))}}});Z.addInitHook("addHandler","dragging",Eo),Z.mergeOptions({keyboard:!0,keyboardPanDelta:80});var Co=gt.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(t){this._map=t,this._setPanDelta(t.options.keyboardPanDelta),this._setZoomDelta(t.options.zoomDelta)},addHooks:function(){var t=this._map._container;t.tabIndex<=0&&(t.tabIndex="0"),E(t,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),D(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var t=document.body,e=document.documentElement,i=t.scrollTop||e.scrollTop,n=t.scrollLeft||e.scrollLeft;this._map._container.focus(),window.scrollTo(n,i)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(t){var e=this._panKeys={},i=this.keyCodes,n,o;for(n=0,o=i.left.length;n<o;n++)e[i.left[n]]=[-1*t,0];for(n=0,o=i.right.length;n<o;n++)e[i.right[n]]=[t,0];for(n=0,o=i.down.length;n<o;n++)e[i.down[n]]=[0,t];for(n=0,o=i.up.length;n<o;n++)e[i.up[n]]=[0,-1*t]},_setZoomDelta:function(t){var e=this._zoomKeys={},i=this.keyCodes,n,o;for(n=0,o=i.zoomIn.length;n<o;n++)e[i.zoomIn[n]]=t;for(n=0,o=i.zoomOut.length;n<o;n++)e[i.zoomOut[n]]=-t},_addHooks:function(){E(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){D(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(t){if(!(t.altKey||t.ctrlKey||t.metaKey)){var e=t.keyCode,i=this._map,n;if(e in this._panKeys){if(!i._panAnim||!i._panAnim._inProgress)if(n=this._panKeys[e],t.shiftKey&&(n=$(n).multiplyBy(3)),i.options.maxBounds&&(n=i._limitOffset($(n),i.options.maxBounds)),i.options.worldCopyJump){var o=i.wrapLatLng(i.unproject(i.project(i.getCenter()).add(n)));i.panTo(o)}else i.panBy(n)}else if(e in this._zoomKeys)i.setZoom(i.getZoom()+(t.shiftKey?3:1)*this._zoomKeys[e]);else if(e===27&&i._popup&&i._popup.options.closeOnEscapeKey)i.closePopup();else return;Ot(t)}}});Z.addInitHook("addHandler","keyboard",Co),Z.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var Ao=gt.extend({addHooks:function(){E(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){D(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(t){var e=io(t),i=this._map.options.wheelDebounceTime;this._delta+=e,this._lastMousePos=this._map.mouseEventToContainerPoint(t),this._startTime||(this._startTime=+new Date);var n=Math.max(i-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(c(this._performZoom,this),n),Ot(t)},_performZoom:function(){var t=this._map,e=t.getZoom(),i=this._map.options.zoomSnap||0;t._stop();var n=this._delta/(this._map.options.wheelPxPerZoomLevel*4),o=4*Math.log(2/(1+Math.exp(-Math.abs(n))))/Math.LN2,a=i?Math.ceil(o/i)*i:o,u=t._limitZoom(e+(this._delta>0?a:-a))-e;this._delta=0,this._startTime=null,u&&(t.options.scrollWheelZoom==="center"?t.setZoom(e+u):t.setZoomAround(this._lastMousePos,e+u))}});Z.addInitHook("addHandler","scrollWheelZoom",Ao);var qs=600;Z.mergeOptions({tapHold:P.touchNative&&P.safari&&P.mobile,tapTolerance:15});var Oo=gt.extend({addHooks:function(){E(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){D(this._map._container,"touchstart",this._onDown,this)},_onDown:function(t){if(clearTimeout(this._holdTimeout),t.touches.length===1){var e=t.touches[0];this._startPos=this._newPos=new z(e.clientX,e.clientY),this._holdTimeout=setTimeout(c(function(){this._cancel(),this._isTapValid()&&(E(document,"touchend",X),E(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",e))},this),qs),E(document,"touchend touchcancel contextmenu",this._cancel,this),E(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function t(){D(document,"touchend",X),D(document,"touchend touchcancel",t)},_cancel:function(){clearTimeout(this._holdTimeout),D(document,"touchend touchcancel contextmenu",this._cancel,this),D(document,"touchmove",this._onMove,this)},_onMove:function(t){var e=t.touches[0];this._newPos=new z(e.clientX,e.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(t,e){var i=new MouseEvent(t,{bubbles:!0,cancelable:!0,view:window,screenX:e.screenX,screenY:e.screenY,clientX:e.clientX,clientY:e.clientY});i._simulated=!0,e.target.dispatchEvent(i)}});Z.addInitHook("addHandler","tapHold",Oo),Z.mergeOptions({touchZoom:P.touch,bounceAtZoomLimits:!0});var Io=gt.extend({addHooks:function(){C(this._map._container,"leaflet-touch-zoom"),E(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){q(this._map._container,"leaflet-touch-zoom"),D(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(t){var e=this._map;if(!(!t.touches||t.touches.length!==2||e._animatingZoom||this._zooming)){var i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]);this._centerPoint=e.getSize()._divideBy(2),this._startLatLng=e.containerPointToLatLng(this._centerPoint),e.options.touchZoom!=="center"&&(this._pinchStartLatLng=e.containerPointToLatLng(i.add(n)._divideBy(2))),this._startDist=i.distanceTo(n),this._startZoom=e.getZoom(),this._moved=!1,this._zooming=!0,e._stop(),E(document,"touchmove",this._onTouchMove,this),E(document,"touchend touchcancel",this._onTouchEnd,this),X(t)}},_onTouchMove:function(t){if(!(!t.touches||t.touches.length!==2||!this._zooming)){var e=this._map,i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]),o=i.distanceTo(n)/this._startDist;if(this._zoom=e.getScaleZoom(o,this._startZoom),!e.options.bounceAtZoomLimits&&(this._zoom<e.getMinZoom()&&o<1||this._zoom>e.getMaxZoom()&&o>1)&&(this._zoom=e._limitZoom(this._zoom)),e.options.touchZoom==="center"){if(this._center=this._startLatLng,o===1)return}else{var a=i._add(n)._divideBy(2)._subtract(this._centerPoint);if(o===1&&a.x===0&&a.y===0)return;this._center=e.unproject(e.project(this._pinchStartLatLng,this._zoom).subtract(a),this._zoom)}this._moved||(e._moveStart(!0,!1),this._moved=!0),at(this._animRequest);var u=c(e._move,e,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=it(u,this,!0),X(t)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,at(this._animRequest),D(document,"touchmove",this._onTouchMove,this),D(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});Z.addInitHook("addHandler","touchZoom",Io),Z.BoxZoom=$o,Z.DoubleClickZoom=zo,Z.Drag=Eo,Z.Keyboard=Co,Z.ScrollWheelZoom=Ao,Z.TapHold=Oo,Z.TouchZoom=Io,h.Bounds=F,h.Browser=P,h.CRS=bt,h.Canvas=To,h.Circle=Hi,h.CircleMarker=He,h.Class=yt,h.Control=ut,h.DivIcon=xo,h.DivOverlay=vt,h.DomEvent=hs,h.DomUtil=as,h.Draggable=Mt,h.Evented=ie,h.FeatureGroup=wt,h.GeoJSON=Pt,h.GridLayer=pe,h.Handler=gt,h.Icon=Vt,h.ImageOverlay=Ve,h.LatLng=N,h.LatLngBounds=ot,h.Layer=dt,h.LayerGroup=qt,h.LineUtil=xs,h.Map=Z,h.Marker=De,h.Mixin=_s,h.Path=St,h.Point=z,h.PolyUtil=gs,h.Polygon=jt,h.Polyline=xt,h.Popup=je,h.PosAnimation=no,h.Projection=Ps,h.Rectangle=So,h.Renderer=Lt,h.SVG=_e,h.SVGOverlay=wo,h.TileLayer=Kt,h.Tooltip=Ge,h.Transformation=fi,h.Util=$r,h.VideoOverlay=bo,h.bind=c,h.bounds=nt,h.canvas=ko,h.circle=Es,h.circleMarker=zs,h.control=ue,h.divIcon=Ds,h.extend=r,h.featureGroup=Ms,h.geoJSON=yo,h.geoJson=Os,h.gridLayer=Hs,h.icon=Ss,h.imageOverlay=Is,h.latLng=I,h.latLngBounds=V,h.layerGroup=ks,h.map=cs,h.marker=$s,h.point=$,h.polygon=As,h.polyline=Cs,h.popup=Rs,h.rectangle=Us,h.setOptions=S,h.stamp=d,h.svg=Mo,h.svgOverlay=Bs,h.tileLayer=Po,h.tooltip=Ns,h.transformation=ne,h.version=s,h.videoOverlay=Zs;var Vs=window.L;h.noConflict=function(){return window.L=Vs,this},window.L=h}))});var Je=globalThis,Xe=Je.ShadowRoot&&(Je.ShadyCSS===void 0||Je.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ji=Symbol(),Do=new WeakMap,ge=class{constructor(s,r,l){if(this._$cssResult$=!0,l!==ji)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=r}get styleSheet(){let s=this.o,r=this.t;if(Xe&&s===void 0){let l=r!==void 0&&r.length===1;l&&(s=Do.get(r)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),l&&Do.set(r,s))}return s}toString(){return this.cssText}},Qe=h=>new ge(typeof h=="string"?h:h+"",void 0,ji),Zt=(h,...s)=>{let r=h.length===1?h[0]:s.reduce((l,c,p)=>l+(d=>{if(d._$cssResult$===!0)return d.cssText;if(typeof d=="number")return d;throw Error("Value passed to 'css' function must be a 'css' function result: "+d+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(c)+h[p+1],h[0]);return new ge(r,h,ji)},Ho=(h,s)=>{if(Xe)h.adoptedStyleSheets=s.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(let r of s){let l=document.createElement("style"),c=Je.litNonce;c!==void 0&&l.setAttribute("nonce",c),l.textContent=r.cssText,h.appendChild(l)}},Gi=Xe?h=>h:h=>h instanceof CSSStyleSheet?(s=>{let r="";for(let l of s.cssRules)r+=l.cssText;return Qe(r)})(h):h;var{is:la,defineProperty:ha,getOwnPropertyDescriptor:ca,getOwnPropertyNames:ua,getOwnPropertySymbols:da,getPrototypeOf:fa}=Object,ti=globalThis,Fo=ti.trustedTypes,pa=Fo?Fo.emptyScript:"",ma=ti.reactiveElementPolyfillSupport,ve=(h,s)=>h,ye={toAttribute(h,s){switch(s){case Boolean:h=h?pa:null;break;case Object:case Array:h=h==null?h:JSON.stringify(h)}return h},fromAttribute(h,s){let r=h;switch(s){case Boolean:r=h!==null;break;case Number:r=h===null?null:Number(h);break;case Object:case Array:try{r=JSON.parse(h)}catch{r=null}}return r}},ei=(h,s)=>!la(h,s),Wo={attribute:!0,type:String,converter:ye,reflect:!1,useDefault:!1,hasChanged:ei};Symbol.metadata??=Symbol("metadata"),ti.litPropertyMetadata??=new WeakMap;var Tt=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,r=Wo){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(s,r),!r.noAccessor){let l=Symbol(),c=this.getPropertyDescriptor(s,l,r);c!==void 0&&ha(this.prototype,s,c)}}static getPropertyDescriptor(s,r,l){let{get:c,set:p}=ca(this.prototype,s)??{get(){return this[r]},set(d){this[r]=d}};return{get:c,set(d){let y=c?.call(this);p?.call(this,d),this.requestUpdate(s,y,l)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??Wo}static _$Ei(){if(this.hasOwnProperty(ve("elementProperties")))return;let s=fa(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(ve("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ve("properties"))){let r=this.properties,l=[...ua(r),...da(r)];for(let c of l)this.createProperty(c,r[c])}let s=this[Symbol.metadata];if(s!==null){let r=litPropertyMetadata.get(s);if(r!==void 0)for(let[l,c]of r)this.elementProperties.set(l,c)}this._$Eh=new Map;for(let[r,l]of this.elementProperties){let c=this._$Eu(r,l);c!==void 0&&this._$Eh.set(c,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let r=[];if(Array.isArray(s)){let l=new Set(s.flat(1/0).reverse());for(let c of l)r.unshift(Gi(c))}else s!==void 0&&r.push(Gi(s));return r}static _$Eu(s,r){let l=r.attribute;return l===!1?void 0:typeof l=="string"?l:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,r=this.constructor.elementProperties;for(let l of r.keys())this.hasOwnProperty(l)&&(s.set(l,this[l]),delete this[l]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ho(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,r,l){this._$AK(s,l)}_$ET(s,r){let l=this.constructor.elementProperties.get(s),c=this.constructor._$Eu(s,l);if(c!==void 0&&l.reflect===!0){let p=(l.converter?.toAttribute!==void 0?l.converter:ye).toAttribute(r,l.type);this._$Em=s,p==null?this.removeAttribute(c):this.setAttribute(c,p),this._$Em=null}}_$AK(s,r){let l=this.constructor,c=l._$Eh.get(s);if(c!==void 0&&this._$Em!==c){let p=l.getPropertyOptions(c),d=typeof p.converter=="function"?{fromAttribute:p.converter}:p.converter?.fromAttribute!==void 0?p.converter:ye;this._$Em=c;let y=d.fromAttribute(r,p.type);this[c]=y??this._$Ej?.get(c)??y,this._$Em=null}}requestUpdate(s,r,l,c=!1,p){if(s!==void 0){let d=this.constructor;if(c===!1&&(p=this[s]),l??=d.getPropertyOptions(s),!((l.hasChanged??ei)(p,r)||l.useDefault&&l.reflect&&p===this._$Ej?.get(s)&&!this.hasAttribute(d._$Eu(s,l))))return;this.C(s,r,l)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,r,{useDefault:l,reflect:c,wrapped:p},d){l&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,d??r??this[s]),p!==!0||d!==void 0)||(this._$AL.has(s)||(this.hasUpdated||l||(r=void 0),this._$AL.set(s,r)),c===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[c,p]of this._$Ep)this[c]=p;this._$Ep=void 0}let l=this.constructor.elementProperties;if(l.size>0)for(let[c,p]of l){let{wrapped:d}=p,y=this[c];d!==!0||this._$AL.has(c)||y===void 0||this.C(c,void 0,p,y)}}let s=!1,r=this._$AL;try{s=this.shouldUpdate(r),s?(this.willUpdate(r),this._$EO?.forEach(l=>l.hostUpdate?.()),this.update(r)):this._$EM()}catch(l){throw s=!1,this._$EM(),l}s&&this._$AE(r)}willUpdate(s){}_$AE(s){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(r=>this._$ET(r,this[r])),this._$EM()}updated(s){}firstUpdated(s){}};Tt.elementStyles=[],Tt.shadowRootOptions={mode:"open"},Tt[ve("elementProperties")]=new Map,Tt[ve("finalized")]=new Map,ma?.({ReactiveElement:Tt}),(ti.reactiveElementVersions??=[]).push("2.1.2");var en=globalThis,Uo=h=>h,ii=en.trustedTypes,qo=ii?ii.createPolicy("lit-html",{createHTML:h=>h}):void 0,Jo="$lit$",$t=`lit$${Math.random().toFixed(9).slice(2)}$`,Xo="?"+$t,_a=`<${Xo}>`,Nt=document,we=()=>Nt.createComment(""),xe=h=>h===null||typeof h!="object"&&typeof h!="function",nn=Array.isArray,ga=h=>nn(h)||typeof h?.[Symbol.iterator]=="function",Ki=`[ 	
\f\r]`,be=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Vo=/-->/g,jo=/>/g,Bt=RegExp(`>|${Ki}(?:([^\\s"'>=/]+)(${Ki}*=${Ki}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Go=/'/g,Ko=/"/g,Qo=/^(?:script|style|textarea|title)$/i,on=h=>(s,...r)=>({_$litType$:h,strings:s,values:r}),v=on(1),H=on(2),Ia=on(3),Dt=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),Yo=new WeakMap,Rt=Nt.createTreeWalker(Nt,129);function tr(h,s){if(!nn(h)||!h.hasOwnProperty("raw"))throw Error("invalid template strings array");return qo!==void 0?qo.createHTML(s):s}var va=(h,s)=>{let r=h.length-1,l=[],c,p=s===2?"<svg>":s===3?"<math>":"",d=be;for(let y=0;y<r;y++){let g=h[y],x,T,M=-1,O=0;for(;O<g.length&&(d.lastIndex=O,T=d.exec(g),T!==null);)O=d.lastIndex,d===be?T[1]==="!--"?d=Vo:T[1]!==void 0?d=jo:T[2]!==void 0?(Qo.test(T[2])&&(c=RegExp("</"+T[2],"g")),d=Bt):T[3]!==void 0&&(d=Bt):d===Bt?T[0]===">"?(d=c??be,M=-1):T[1]===void 0?M=-2:(M=d.lastIndex-T[2].length,x=T[1],d=T[3]===void 0?Bt:T[3]==='"'?Ko:Go):d===Ko||d===Go?d=Bt:d===Vo||d===jo?d=be:(d=Bt,c=void 0);let S=d===Bt&&h[y+1].startsWith("/>")?" ":"";p+=d===be?g+_a:M>=0?(l.push(x),g.slice(0,M)+Jo+g.slice(M)+$t+S):g+$t+(M===-2?y:S)}return[tr(h,p+(h[r]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),l]},Pe=class h{constructor({strings:s,_$litType$:r},l){let c;this.parts=[];let p=0,d=0,y=s.length-1,g=this.parts,[x,T]=va(s,r);if(this.el=h.createElement(x,l),Rt.currentNode=this.el.content,r===2||r===3){let M=this.el.content.firstChild;M.replaceWith(...M.childNodes)}for(;(c=Rt.nextNode())!==null&&g.length<y;){if(c.nodeType===1){if(c.hasAttributes())for(let M of c.getAttributeNames())if(M.endsWith(Jo)){let O=T[d++],S=c.getAttribute(M).split($t),R=/([.?@])?(.*)/.exec(O);g.push({type:1,index:p,name:R[2],strings:S,ctor:R[1]==="."?Ji:R[1]==="?"?Xi:R[1]==="@"?Qi:Xt}),c.removeAttribute(M)}else M.startsWith($t)&&(g.push({type:6,index:p}),c.removeAttribute(M));if(Qo.test(c.tagName)){let M=c.textContent.split($t),O=M.length-1;if(O>0){c.textContent=ii?ii.emptyScript:"";for(let S=0;S<O;S++)c.append(M[S],we()),Rt.nextNode(),g.push({type:2,index:++p});c.append(M[O],we())}}}else if(c.nodeType===8)if(c.data===Xo)g.push({type:2,index:p});else{let M=-1;for(;(M=c.data.indexOf($t,M+1))!==-1;)g.push({type:7,index:p}),M+=$t.length-1}p++}}static createElement(s,r){let l=Nt.createElement("template");return l.innerHTML=s,l}};function Jt(h,s,r=h,l){if(s===Dt)return s;let c=l!==void 0?r._$Co?.[l]:r._$Cl,p=xe(s)?void 0:s._$litDirective$;return c?.constructor!==p&&(c?._$AO?.(!1),p===void 0?c=void 0:(c=new p(h),c._$AT(h,r,l)),l!==void 0?(r._$Co??=[])[l]=c:r._$Cl=c),c!==void 0&&(s=Jt(h,c._$AS(h,s.values),c,l)),s}var Yi=class{constructor(s,r){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:r},parts:l}=this._$AD,c=(s?.creationScope??Nt).importNode(r,!0);Rt.currentNode=c;let p=Rt.nextNode(),d=0,y=0,g=l[0];for(;g!==void 0;){if(d===g.index){let x;g.type===2?x=new Le(p,p.nextSibling,this,s):g.type===1?x=new g.ctor(p,g.name,g.strings,this,s):g.type===6&&(x=new tn(p,this,s)),this._$AV.push(x),g=l[++y]}d!==g?.index&&(p=Rt.nextNode(),d++)}return Rt.currentNode=Nt,c}p(s){let r=0;for(let l of this._$AV)l!==void 0&&(l.strings!==void 0?(l._$AI(s,l,r),r+=l.strings.length-2):l._$AI(s[r])),r++}},Le=class h{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,r,l,c){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=s,this._$AB=r,this._$AM=l,this.options=c,this._$Cv=c?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,r=this._$AM;return r!==void 0&&s?.nodeType===11&&(s=r.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,r=this){s=Jt(this,s,r),xe(s)?s===b||s==null||s===""?(this._$AH!==b&&this._$AR(),this._$AH=b):s!==this._$AH&&s!==Dt&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):ga(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==b&&xe(this._$AH)?this._$AA.nextSibling.data=s:this.T(Nt.createTextNode(s)),this._$AH=s}$(s){let{values:r,_$litType$:l}=s,c=typeof l=="number"?this._$AC(s):(l.el===void 0&&(l.el=Pe.createElement(tr(l.h,l.h[0]),this.options)),l);if(this._$AH?._$AD===c)this._$AH.p(r);else{let p=new Yi(c,this),d=p.u(this.options);p.p(r),this.T(d),this._$AH=p}}_$AC(s){let r=Yo.get(s.strings);return r===void 0&&Yo.set(s.strings,r=new Pe(s)),r}k(s){nn(this._$AH)||(this._$AH=[],this._$AR());let r=this._$AH,l,c=0;for(let p of s)c===r.length?r.push(l=new h(this.O(we()),this.O(we()),this,this.options)):l=r[c],l._$AI(p),c++;c<r.length&&(this._$AR(l&&l._$AB.nextSibling,c),r.length=c)}_$AR(s=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);s!==this._$AB;){let l=Uo(s).nextSibling;Uo(s).remove(),s=l}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},Xt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,r,l,c,p){this.type=1,this._$AH=b,this._$AN=void 0,this.element=s,this.name=r,this._$AM=c,this.options=p,l.length>2||l[0]!==""||l[1]!==""?(this._$AH=Array(l.length-1).fill(new String),this.strings=l):this._$AH=b}_$AI(s,r=this,l,c){let p=this.strings,d=!1;if(p===void 0)s=Jt(this,s,r,0),d=!xe(s)||s!==this._$AH&&s!==Dt,d&&(this._$AH=s);else{let y=s,g,x;for(s=p[0],g=0;g<p.length-1;g++)x=Jt(this,y[l+g],r,g),x===Dt&&(x=this._$AH[g]),d||=!xe(x)||x!==this._$AH[g],x===b?s=b:s!==b&&(s+=(x??"")+p[g+1]),this._$AH[g]=x}d&&!c&&this.j(s)}j(s){s===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},Ji=class extends Xt{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===b?void 0:s}},Xi=class extends Xt{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==b)}},Qi=class extends Xt{constructor(s,r,l,c,p){super(s,r,l,c,p),this.type=5}_$AI(s,r=this){if((s=Jt(this,s,r,0)??b)===Dt)return;let l=this._$AH,c=s===b&&l!==b||s.capture!==l.capture||s.once!==l.once||s.passive!==l.passive,p=s!==b&&(l===b||c);c&&this.element.removeEventListener(this.name,this,l),p&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},tn=class{constructor(s,r,l){this.element=s,this.type=6,this._$AN=void 0,this._$AM=r,this.options=l}get _$AU(){return this._$AM._$AU}_$AI(s){Jt(this,s)}};var ya=en.litHtmlPolyfillSupport;ya?.(Pe,Le),(en.litHtmlVersions??=[]).push("3.3.3");var er=(h,s,r)=>{let l=r?.renderBefore??s,c=l._$litPart$;if(c===void 0){let p=r?.renderBefore??null;l._$litPart$=c=new Le(s.insertBefore(we(),p),p,void 0,r??{})}return c._$AI(h),c};var rn=globalThis,zt=class extends Tt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=er(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Dt}};zt._$litElement$=!0,zt.finalized=!0,rn.litElementHydrateSupport?.({LitElement:zt});var ba=rn.litElementPolyfillSupport;ba?.({LitElement:zt});(rn.litElementVersions??=[]).push("4.2.2");var ir=h=>(s,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(h,s)}):customElements.define(h,s)};var wa={attribute:!0,type:String,converter:ye,reflect:!1,hasChanged:ei},xa=(h=wa,s,r)=>{let{kind:l,metadata:c}=r,p=globalThis.litPropertyMetadata.get(c);if(p===void 0&&globalThis.litPropertyMetadata.set(c,p=new Map),l==="setter"&&((h=Object.create(h)).wrapped=!0),p.set(r.name,h),l==="accessor"){let{name:d}=r;return{set(y){let g=s.get.call(this);s.set.call(this,y),this.requestUpdate(d,g,h,!0,y)},init(y){return y!==void 0&&this.C(d,void 0,h,y),y}}}if(l==="setter"){let{name:d}=r;return function(y){let g=this[d];s.call(this,y),this.requestUpdate(d,g,h,!0,y)}}throw Error("Unsupported decorator location: "+l)};function Te(h){return(s,r)=>typeof r=="object"?xa(h,s,r):((l,c,p)=>{let d=c.hasOwnProperty(p);return c.constructor.createProperty(p,l),d?Object.getOwnPropertyDescriptor(c,p):void 0})(h,s,r)}function Q(h){return Te({...h,state:!0,attribute:!1})}var nr=`/* required styles */\r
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
`;var La={"clear-night":"klar",cloudy:"bewölkt",exceptional:"außergewöhnlich",fog:"Nebel",hail:"Hagel",lightning:"Gewitter","lightning-rainy":"Gewitter mit Regen",partlycloudy:"teils bewölkt",pouring:"Starkregen",rainy:"Regen",snowy:"Schnee","snowy-rainy":"Schneeregen",sunny:"sonnig",windy:"windig","windy-variant":"windig, bewölkt"};var Me=h=>h?La[h]??h:"–";var ke=h=>String(h).padStart(2,"0");function te(h,s="°C"){return h==null||Number.isNaN(h)?"–":`${Math.round(h)}${s==="°C"?"°":` ${s}`}`}function Ta(h){if(h==null)return"";if(h<=0)return"jetzt";if(h<60)return`in ${h} Min.`;let s=Math.floor(h/60),r=h%60;return r?`in ${s} Std. ${r} Min.`:`in ${s} Std.`}function sn(h,s){return h.mmh===null||h.mmh===void 0?"Keine Radardaten":h.raining?h.minutes_to_dry!==null&&h.minutes_to_dry!==void 0?`Es regnet, in ${h.minutes_to_dry} Min. wird es trocken`:"Es regnet, vorerst kein Ende in Sicht":h.minutes_to_rain!==null&&h.minutes_to_rain!==void 0?`Regen ${Ta(h.minutes_to_rain)}`:h.has_forecast?s>=120?"Kein Regen in den nächsten 2 Stunden":"Kein Regen in der nächsten Stunde":"Trocken (keine Vorschau verfügbar)"}var an={0:"keine Warnung",1:"Wetterwarnung",2:"Markante Warnung",3:"Unwetterwarnung",4:"Extreme Unwetterwarnung"};function ln(h){return h>=3?"bad":h===2?"wait":h===1?"muted":"ok"}function or(h){return[...h].sort((s,r)=>r.level-s.level||Number(r.active)-Number(s.active))}function Ht(h){let s=new Date(h);return Number.isNaN(s.getTime())?"":`${ke(s.getHours())}:${ke(s.getMinutes())}`}var rr=["So","Mo","Di","Mi","Do","Fr","Sa"];function sr(h,s=new Date){let r=new Date(h);if(Number.isNaN(r.getTime()))return"";let l=p=>new Date(p.getFullYear(),p.getMonth(),p.getDate()).getTime(),c=Math.round((l(r)-l(s))/864e5);return c===0?"Heute":c===1?"Morgen":`${rr[r.getDay()]} ${ke(r.getDate())}.${ke(r.getMonth()+1)}.`}function hn(h,s=new Date){if(!h)return"";let r=new Date(h);if(Number.isNaN(r.getTime()))return"";let l=Ht(h),c=sr(h,s);return c==="Heute"?`heute ${l}`:c==="Morgen"?`morgen ${l}`:`${c} ${l}`}var ar=["N","NO","O","SO","S","SW","W","NW"];function Se(h){if(h==null||h==="")return"";let s=Number(h);return Number.isNaN(s)?String(h).toUpperCase().replaceAll("E","O"):ar[Math.round((s%360+360)%360/45)%8]}function lr(h){let s=Se(h);if(!s)return null;let r=Number(h),l=Number.isNaN(r)?ar.indexOf(s.length>2?s.slice(-2):s)*45:r;return l<0?null:(l+180)%360}function hr(h,s,r=10,l=20){let c=h.map(y=>({iso:y,ms:Date.parse(y)})).filter(y=>!Number.isNaN(y.ms)).sort((y,g)=>y.ms-g.ms);if(!c.length)return[];let p=[],d=-1/0;for(let y of c)y.ms-d>=r*6e4-1e3&&(p.push({...y,forecast:y.ms>s}),d=y.ms);return p.slice(-l)}function cr(h){let s=-1;return h.forEach((r,l)=>{r.forecast||(s=l)}),s<0?0:s}function ur(h,s=10){return h<=0?0:Math.max(8,Math.round(Math.sqrt(Math.min(h,s)/s)*100))}function dr(h,s,r,l){let c=Number(h.replace(",","."));return!Number.isFinite(c)||h.trim()===""?l:Math.min(r,Math.max(s,c))}function cn(h){let s=new Date(h);return Number.isNaN(s.getTime())?{name:"",date:""}:{name:rr[s.getDay()],date:ke(s.getDate())}}function un(h,s){let r=g=>typeof g=="number"&&Number.isFinite(g);if(!r(s.temperature)||!r(s.templow))return null;let l=h.flatMap(g=>[g.temperature,g.templow]).filter(r),c=Math.max(...l),p=Math.max(c-Math.min(...l),1),d=Math.max(Math.abs(s.temperature-s.templow)/p*100,10),y=(c-Math.max(s.temperature,s.templow))/p*100;return{top:Math.min(y,100-d),height:d}}function fr(h,s){return!h||h<=0?0:Math.max(12,Math.min(100,Math.round(h/s*100)))}function dn(h){return h==null?"":h.toFixed(1).replace(".",",")}var Qt=[[-10,[96,125,214]],[0,[86,166,232]],[8,[72,188,190]],[16,[124,193,96]],[24,[240,180,50]],[32,[226,92,56]]];function fn(h){let s=Qt.findIndex(([y])=>h<=y);if(s===0)return`rgb(${Qt[0][1].join(" ")})`;if(s<0)return`rgb(${Qt[Qt.length-1][1].join(" ")})`;let[r,l]=Qt[s-1],[c,p]=Qt[s],d=(h-r)/(c-r);return`rgb(${l.map((y,g)=>Math.round(y+(p[g]-y)*d)).join(" ")})`}function pn(h){if(h==null)return"";let s=Math.round(h/60);return s<60?`${s} Min.`:`${(s/60).toFixed(1).replace(".",",")} Std.`}function pr(h,s=new Date){return sr(h,s)==="Heute"?"Heute":cn(h).name}function mr(h,s,r,l,c,p){let d=new URLSearchParams({service:"WMS",version:"1.3.0",request:"GetMap",layers:s,styles:"",format:"image/png",transparent:"true",crs:"EPSG:3857",bbox:[r.west,r.south,r.east,r.north].map(y=>y.toFixed(2)).join(","),width:String(Math.round(l)),height:String(Math.round(c))});return p&&d.set("time",p),`${h}?${d.toString()}`}function _r(h,s,r){return`https://embed.windy.com/embed.html?${new URLSearchParams({type:"map",location:"coordinates",metricRain:"mm",metricTemp:"°C",metricWind:"km/h",zoom:String(r),overlay:"radar",product:"radar",level:"surface",lat:h.toFixed(3),lon:s.toFixed(3),message:"true"}).toString()}`}var gr=Zt`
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
    grid-template-columns: repeat(2, 1fr);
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
`;var ft=Math.PI/180,mn=864e5,_n=Date.UTC(2e3,0,1,12);function oi(h,s,r){let l=Date.UTC(h.getFullYear(),h.getMonth(),h.getDate(),12),p=Math.round((l-_n)/mn)-r/360,d=(357.5291+.98560028*p)%360,y=1.9148*Math.sin(d*ft)+.02*Math.sin(2*d*ft)+3e-4*Math.sin(3*d*ft),g=(d+y+180+102.9372)%360,x=p+.0053*Math.sin(d*ft)-.0069*Math.sin(2*g*ft),T=Math.sin(g*ft)*Math.sin(23.4397*ft),M=(Math.sin(-.833*ft)-Math.sin(s*ft)*T)/(Math.cos(s*ft)*Math.cos(Math.asin(T)));if(Math.abs(M)>1)return null;let O=Math.acos(M)/ft/360;return{rise:_n+(x-O)*mn,set:_n+(x+O)*mn}}function gn(h,s,r){let l=oi(new Date(h),s,r);return l!==null&&(h<l.rise||h>=l.set)}var pt=aa(yr(),1);var ka=3,Ma=3e4,Sa=500,si=class{constructor(s,r){this.opts=r;this.entries=new Map;this.opacity=r.opacity,this.map=pt.map(s).setView([r.lat,r.lon],r.zoom),pt.tileLayer("https://sgx.geodatenzentrum.de/wmts_basemapde/tile/1.0.0/de_basemapde_web_raster_farbe/default/GLOBAL_WEBMERCATOR/{z}/{y}/{x}.png",{maxZoom:14,attribution:`© GeoBasis-DE / BKG (${new Date().getFullYear()}) CC BY 4.0`,className:"base"}).addTo(this.map),pt.circleMarker([r.lat,r.lon],{radius:7,color:"#fff",weight:2,fillColor:"#1f6f8b",fillOpacity:1}).addTo(this.map),this.map.attributionControl.addAttribution("Radar: © Deutscher Wetterdienst"),this.map.on("moveend resize",()=>{window.clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.reload(),300)})}resize(){this.map.invalidateSize()}setFrames(s){this.reset(s)}show(s){this.wanted=s,this.reveal(),this.pump()}state(s){return this.entries.get(s)?.state??"wait"}count(s){return[...this.entries.values()].filter(r=>r.state===s).length}setOpacity(s){this.opacity=s,this.visible?.setOpacity(s)}destroy(){window.clearTimeout(this.timer),this.entries.clear(),this.map.remove()}reload(){this.reset([...this.entries.keys()]),this.pump()}reset(s){for(let r of this.entries.values())r.overlay&&r.overlay!==this.visible&&r.overlay.remove();this.entries=new Map(s.map(r=>[r,{state:"wait"}]))}pump(){let s=this.wanted===void 0?void 0:this.entries.get(this.wanted)?.state,r=(s==="wait"||s==="loading"?1:ka)-this.count("loading");if(r<=0)return;let l=[...this.entries].filter(([,c])=>c.state==="wait");l.sort(([c],[p])=>+(p===this.wanted)-+(c===this.wanted));for(let[c,p]of l){if(r--<=0)break;this.fetch(c,p)}}fetch(s,r){let l=this.map.getBounds().pad(.25),c=this.map.getSize().multiplyBy(1.5),p=pt.CRS.EPSG3857.project(l.getSouthWest()),d=pt.CRS.EPSG3857.project(l.getNorthEast()),y={west:p.x,south:p.y,east:d.x,north:d.y},g=(d.x-p.x)*Math.cos(this.map.getCenter().lat*Math.PI/180),x=c.multiplyBy(Math.min(1,g/Sa/c.x));r.state="loading";let T=pt.imageOverlay(mr(this.opts.wms,this.opts.layer,y,x.x,x.y,s),l,{opacity:0});r.overlay=T;let M=window.setTimeout(()=>O("failed"),Ma),O=S=>{window.clearTimeout(M),!(this.entries.get(s)!==r||r.state!=="loading")&&(r.state=S,S==="failed"&&T.remove(),this.reveal(),this.pump(),this.opts.onChange())};T.on("load",()=>O("ready")),T.on("error",()=>O("failed")),T.addTo(this.map)}reveal(){let s=this.wanted===void 0?void 0:this.entries.get(this.wanted);if(s?.state!=="ready"||!s.overlay||s.overlay===this.visible)return;let r=this.visible;this.visible=s.overlay,this.visible.setOpacity(this.opacity),r&&([...this.entries.values()].some(l=>l.overlay===r)?r.setOpacity(0):r.remove())}};var li=new Set(["rainy","pouring","lightning-rainy","snowy-rainy","hail"]),xr=new Set(["snowy","snowy-rainy"]),ee=new Set(["lightning","lightning-rainy"]),$e=new Set(["sunny","clear-night"]),br="M9 24a6 6 0 0 1-.6-12A8.5 8.5 0 0 1 24.600 10.500 6.800 6.800 0 0 1 24 24z",vn=(h,s)=>H`<path d="M${h} ${s}l-1.300 3.800" stroke="#4a9fe0" stroke-width="1.900" stroke-linecap="round"/>`,yn=(h,s)=>H`<circle cx=${h} cy=${s} r="1.300" fill="#8fc3e8"/>`;function wn(h="cloudy",s=!1){let r=h,l=s||r==="clear-night",c=(d,y,g)=>l?H`<path d="M${d+g*.35} ${y-g}a${g} ${g} 0 1 0 ${g*.75} ${g*1.35}a${g*.85} ${g*.85} 0 0 1 ${-g*.75} ${-g*1.35}z" fill="#8fa3c8"/>`:H`<circle cx=${d} cy=${y} r=${g} fill="#f7b733"/>`,p;return $e.has(r)?p=H`${c(16,16,8)}${l?b:[0,45,90,135,180,225,270,315].map(d=>H`<path d="M16 2.500v3" transform="rotate(${d} 16 16)" stroke="#f7b733" stroke-width="2.200" stroke-linecap="round"/>`)}`:r==="fog"?p=H`${[10,16,22].map((d,y)=>H`<path d="M${5+y*2} ${d}h${20-y*2}" stroke="#a9b3bb" stroke-width="2.600" stroke-linecap="round"/>`)}`:r==="windy"||r==="windy-variant"?p=H`<path d="M4 12h15a3.500 3.500 0 1 0-3.500-3.500M4 17h21a3.500 3.500 0 1 1-3.500 3.500M4 22h10a3 3 0 1 1-3 3" fill="none" stroke="#8b9aa6" stroke-width="2.200" stroke-linecap="round"/>`:p=H`
      ${r==="partlycloudy"?c(22,10,6.5):H`<path d=${br} fill="#bcc5cc" transform="translate(7 -2) scale(.82)"/>`}
      <path d=${br} fill="#dfe5e9" stroke="#c9d1d7" stroke-width=".6" transform="translate(-1 1) scale(.95)"/>
      ${ee.has(r)?H`<path d="M16 21l-4 6h3.500l-1.500 5 5.500-7H16l2-4z" fill="#f5a623"/>`:b}
      ${li.has(r)?H`${vn(9,26.5)}${ee.has(r)?b:vn(15.5,26.5)}${vn(22,26.5)}`:b}
      ${xr.has(r)?H`${yn(12,30)}${yn(18.5,30)}${r==="snowy"?yn(15,26.8):b}`:b}`,v`<svg class="wi" viewBox="0 0 32 34" aria-hidden="true">${p}</svg>`}function Pr(h){return v`<svg class="wi" viewBox="0 0 32 34" aria-hidden="true">
    <path d="M8 25a8 8 0 0 1 16 0z" fill="#f7b733" />
    <path d="M4 20l2 1.200M28 20l-2 1.200M8.500 13.500l1.500 2M23.500 13.500l-1.500 2" stroke="#f7b733" stroke-width="2" stroke-linecap="round" />
    <path d="M3 28.500h26" stroke="#8b9aa6" stroke-width="2.200" stroke-linecap="round" />
    <path d=${h?"M16 12V4m-3.500 3.500L16 4l3.500 3.500":"M16 4v8m-3.500-3.500L16 12l3.500-3.500"} fill="none" stroke="#8b9aa6" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" />
  </svg>`}function $a(h,s){return s?$e.has(h)||h==="partlycloudy"?["#14234a","#4a6291"]:["#222f45","#56657c"]:$e.has(h)?["#4aa3df","#d3ecf7"]:h==="partlycloudy"||h.startsWith("windy")?["#6bb0dc","#dcebf2"]:ee.has(h)?["#4b5a6b","#a0a9b3"]:li.has(h)?["#6f92a5","#c3d3da"]:["#93abba","#dde5e9"]}var wr=Array.from({length:34},(h,s)=>({x:Math.round(s*.618%1*400),delay:(s*s*29+s*13)%101/101})),ai=(h,s,r,l)=>H`<g transform="translate(${h} ${s}) scale(${r})">
  <rect x="-1.500" y="-6" width="3" height="8" fill="#5b4636"/>
  <path d="M0-46L10-28H5L13-16H7L16-4H-16L-7-16H-13L-5-28H-10Z" fill=${l}/></g>`,bn=(h,s,r,l)=>H`<path
  d="M14 30a14 14 0 0 1 0-28 20 20 0 0 1 37-4 16 16 0 0 1 24 13 10 10 0 0 1 0 19z"
  transform="translate(${h} ${s}) scale(${r})" fill=${l}/>`;function Lr(h="cloudy",s=!1){let r=h,l=s||r==="clear-night",[c,p]=$a(r,l),d=xr.has(r),y=d?["#dfe8ee","#f3f7fa"]:l?["#24443f","#1c3631"]:["#8dbb86","#6fa66c"],g=d?"#5d8078":l?"#16302c":"#2f6b57",x=l?"#6c7a90":ee.has(r)?"#7f8a96":"#f2f6f8",T=$e.has(r)||r==="partlycloudy",M=!$e.has(r)&&r!=="fog",O=r==="pouring"||r==="hail",S=wr.slice(0,O?34:22);return v`<svg class="scene" viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="wc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color=${c} /><stop offset="1" stop-color=${p} /></linearGradient>
    </defs>
    <rect width="400" height="150" fill="url(#wc-sky)" />
    ${l&&T?wr.slice(0,18).map((R,Y)=>H`<circle cx=${R.x} cy=${6+(Y*Y*17+Y*5)%61} r=${Y%3?.8:1.3} fill="#fff" opacity=".8"/>`):b}
    ${T?l?H`<path d="M100 18a20 20 0 1 0 17 28 16 16 0 0 1-17-28z" fill="#f4ecd0"/>`:H`<circle cx="100" cy="40" r="30" fill="#ffe08a" opacity=".45"/><circle cx="100" cy="40" r="19" fill="#ffd255"/>`:b}
    ${M?H`<g class="drift" opacity=".92">${bn(20,22,.95,x)}${bn(150,14,.7,x)}${bn(275,26,1.05,x)}</g>`:b}
    <path d="M0 96Q70 74 150 90T300 84T400 92V150H0Z" fill=${y[0]} />
    ${[18,34,47,66,82,128,142,251,268,289,306,352,371,388].map((R,Y)=>ai(R,95-Y*5%7,.42+Y%3*.07,g))}
    <path d="M0 106Q100 97 210 103T400 101V150H0Z" fill=${l?"#2f466b":p} />
    <path d="M60 113h52M150 109h34M250 116h60M190 122h40" stroke="#fff" stroke-width="1.200" stroke-linecap="round" opacity=".45" />
    <path d="M0 130Q90 112 200 128T400 122V150H0Z" fill=${y[1]} />
    <g transform="translate(92 121)">
      <rect x="-15" y="-15" width="30" height="17" fill="#b4533f" /><path d="M-19-14L0-28L19-14Z" fill=${d?"#fff":"#5a3a34"} />
      <rect x="-9" y="-10" width="7" height="7" fill=${l||li.has(r)||ee.has(r)?"#ffd978":"#e9f2f6"} /><rect x="3" y="-10" width="6" height="12" fill="#4b2f2a" />
    </g>
    <path d="M132 122h44M138 122v7M154 122v7M170 122v7" stroke="#7b5b45" stroke-width="2.600" stroke-linecap="round" />
    ${ai(18,134,.95,g)}${ai(334,136,.9,g)}${ai(366,138,1.15,g)}
    ${li.has(r)?S.map(R=>H`<path class="fall" style="animation-delay:-${R.delay}s" d="M${R.x} -14l-2.500 9" stroke="#e6f3fb" stroke-width="1.600" stroke-linecap="round" opacity=".85"/>`):b}
    ${d?S.map((R,Y)=>H`<circle class="fall slow" style="animation-delay:-${R.delay*6}s" cx=${R.x} cy="-6" r=${1.4+Y%3*.5} fill="#fff"/>`):b}
    ${ee.has(r)?H`<path class="flash" d="M196 30l-13 24h10l-6 22 20-29h-11l8-17z" fill="#ffe27a"/>`:b}
    ${r==="fog"?[60,84,108].map((R,Y)=>H`<rect class="drift soft" x="-40" y=${R} width="480" height="14" rx="7" fill="#fff" opacity=${.55-Y*.1}/>`):b}
  </svg>`}var Tr=Zt`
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
`;var kr=Zt`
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
  .places {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    margin: 0 -16px;
    padding: 0 16px;
    scrollbar-width: none;
  }
  .places::-webkit-scrollbar {
    display: none;
  }
  .place {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex: none;
    min-height: 40px;
    padding: 0 16px;
    border: 1px solid var(--wc-line);
    border-radius: 999px;
    background: var(--wc-card);
    font-size: 15px;
    font-weight: 600;
  }
  .place ha-icon {
    --mdc-icon-size: 18px;
  }
  .place.add {
    padding: 0 12px;
    color: var(--wc-muted);
  }
  .place[aria-current="true"] {
    border-color: transparent;
    background: var(--primary-text-color, #1d2327);
    color: var(--wc-card);
  }
  .stack.loading {
    opacity: 0.45;
    transition: opacity 0.2s 0.15s;
  }
  .place-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-top: 10px;
    border-top: 1px solid var(--wc-line);
  }
  .place-row .txt {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .place-row .icon-btn {
    color: var(--wc-muted);
  }
  a {
    color: var(--wc-accent);
  }
  .card-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }
  .modes {
    display: flex;
    flex: none;
    padding: 3px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--wc-muted) 14%, transparent);
  }
  .modes button {
    display: grid;
    place-items: center;
    width: 46px;
    height: 38px;
    border: 0;
    border-radius: 999px;
    background: none;
    color: var(--wc-muted);
  }
  .modes button[aria-pressed="true"] {
    background: var(--wc-card);
    color: var(--wc-accent);
  }
  .hours {
    display: flex;
    gap: 4px;
    overflow-x: auto;
    margin: 0 -20px;
    padding: 0 14px;
    scrollbar-width: none;
  }
  .hours::-webkit-scrollbar {
    display: none;
  }
  .h {
    flex: none;
    width: 62px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    font-size: 17px;
    white-space: nowrap;
  }
  .h .when {
    font-size: 14px;
    font-weight: 600;
  }
  .h .ic {
    width: 32px;
    height: 34px;
  }
  .h .arrow {
    display: grid;
    place-items: center;
    color: var(--wc-accent);
  }
  .h .muted {
    font-size: 13px;
    color: var(--wc-muted);
  }
  .h .sunlabel {
    font-size: 13px;
    line-height: 20px;
    color: var(--wc-muted);
  }
  .h-day {
    flex: none;
    display: grid;
    place-items: center;
    padding: 0 10px;
    margin: 0 4px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--wc-muted) 12%, transparent);
    font-weight: 700;
  }
  .tube {
    position: relative;
    width: 14px;
    height: 58px;
    border-radius: 7px;
    overflow: hidden;
    background: color-mix(in srgb, var(--wc-muted) 14%, transparent);
  }
  .tube i {
    position: absolute;
    inset: auto 0 0;
    background: #4a9fe0;
  }
  .prob {
    min-height: 18px;
    font-size: 13px;
    line-height: 18px;
    font-weight: 600;
    color: var(--wc-rain);
  }
  .radar-line {
    display: flex;
    align-items: center;
    gap: 10px;
    padding-top: 12px;
    border-top: 1px solid var(--wc-line);
    font-size: 14px;
  }
  .radar-line ha-icon {
    --mdc-icon-size: 20px;
    color: var(--wc-accent);
  }
  .day-list {
    margin: -6px 0 -10px;
  }
  .day {
    border-top: 1px solid var(--wc-line);
  }
  .day:first-child {
    border-top: 0;
  }
  .day summary {
    display: grid;
    grid-template-columns: 54px 44px 34px 1fr 34px;
    align-items: center;
    gap: 2px 10px;
    padding: 10px 0;
    font-size: 17px;
    cursor: pointer;
    list-style: none;
  }
  .day summary::-webkit-details-marker {
    display: none;
  }
  .day .name {
    font-weight: 600;
  }
  .day .sky {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .day .ic {
    width: 32px;
    height: 34px;
  }
  .day .low {
    text-align: right;
    color: var(--wc-muted);
  }
  .day .high {
    text-align: right;
    font-weight: 600;
  }
  .day .span-bar {
    position: relative;
    height: 6px;
    border-radius: 3px;
    background: color-mix(in srgb, var(--wc-muted) 18%, transparent);
  }
  .day .span-bar i {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 3px;
  }
  .day .span-bar b {
    position: absolute;
    top: 50%;
    width: 8px;
    height: 8px;
    border: 3px solid var(--wc-card);
    border-radius: 50%;
    box-sizing: content-box;
    background: var(--primary-text-color, #1d2327);
    transform: translate(-50%, -50%);
  }
  .day .extra {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 13px;
    color: var(--wc-muted);
    white-space: nowrap;
  }
  .day .extra span {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .day .extra ha-icon {
    --mdc-icon-size: 16px;
  }
  .day .chev {
    margin-left: auto;
    transition: transform 0.2s;
  }
  .day[open] .chev {
    transform: rotate(180deg);
  }
  .day dl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 10px 16px;
    margin: 0 0 14px;
    padding: 12px 14px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--wc-muted) 8%, transparent);
  }
  .day dt {
    font-size: 12px;
    color: var(--wc-muted);
  }
  .day dd {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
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
`;var Mr="weather_center_radar_source",xn="weather_center_place";function Sr(h){try{return localStorage.getItem(h)??""}catch{return""}}function Pn(h,s){try{localStorage.setItem(h,s)}catch{}}var U=class extends zt{constructor(){super(...arguments);this.narrow=!1;this.tab="overview";this.toast="";this.error="";this.frameIndex=0;this.playing=!1;this.opacity=70;this.cells=null;this.cellQuery="";this.busy=!1;this.hourMode="weather";this.source=Sr(Mr)==="windy"?"windy":"dwd";this.place=Sr(xn);this.loadingPlace=!1;this.found=null;this.placeQuery="";this.started=!1;this.mapKey="";this.frames=[]}updated(){this.hass&&!this.started&&(this.started=!0,this.load(),this.hass.connection.subscribeEvents(()=>{this.load()},"weather_center_updated").then(r=>this.unsub=r)),this.syncMap()}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),this.started=!1,this.stop(),this.destroyMap()}async call(r){try{return this.error="",await this.hass.callWS(r)}catch(l){this.error=l.message??"Unbekannter Fehler";return}}async load(){let r=this.place,l=await this.call(r?{type:"weather_center/place",place:r}:{type:"weather_center/get"});r===this.place&&(this.loadingPlace=!1,l?this.data=l:r&&!this.data?.settings.places.some(c=>c.id===r)&&this.pickPlace(""))}pickPlace(r){r===this.place&&this.data||(this.place=r,Pn(xn,r),this.loadingPlace=!0,this.load())}async apply(r){if(this.place&&r.settings.places.some(l=>l.id===this.place))return this.data&&(this.data={...this.data,settings:r.settings}),this.load();this.place="",Pn(xn,""),this.data=r}say(r){this.toast=r,window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toast="",2600)}async save(r,l="Gespeichert"){let c=await this.call({type:"weather_center/save_settings",settings:r});c&&(await this.apply(c),this.say(l))}async refresh(){this.busy=!0;let r=await this.call({type:"weather_center/refresh"});this.busy=!1,r&&(await this.apply(r),this.say("Aktualisiert"))}syncMap(){let r=this.renderRoot.querySelector(".map"),l=this.data;if(this.tab!=="radar"||!r||!l){this.destroyMap();return}let c=l.radar,p=`${c.layer}|${c.lat}|${c.lon}|${c.zoom}|${c.wms}`,d=!this.map||this.mapKey!==p;(!this.map||d)&&(this.destroyMap(),this.map=new si(r,{lat:c.lat,lon:c.lon,zoom:c.zoom,wms:c.wms,layer:c.layer,opacity:this.opacity/100,onChange:()=>this.requestUpdate()}),this.frames=[],this.mapKey=p,window.setTimeout(()=>this.map?.resize(),50));let y=hr(c.times,Date.now()),g=y.map(x=>x.iso).join()!==this.frames.map(x=>x.iso).join();this.frames=y,(g||d)&&this.map.setFrames(y.length?y.map(x=>x.iso):[""]),g&&(this.frameIndex=Math.min(Math.max(cr(y),0),Math.max(y.length-1,0)),this.requestUpdate()),this.map.show(this.frames[this.frameIndex]?.iso??"")}destroyMap(){this.map&&(this.map?.destroy(),this.map=void 0,this.mapKey="",this.stop())}togglePlay(){if(this.playing)return this.stop();this.playing=!0,this.timer=window.setInterval(()=>{let r=this.frames.length;for(let l=1;l<r;l++){let c=(this.frameIndex+l)%r,p=this.map?.state(this.frames[c].iso);if(p!=="failed"){p==="ready"&&(this.frameIndex=c);return}}},700)}stop(){window.clearInterval(this.timer),this.timer=void 0,this.playing=!1}render(){let r=this.data;return v`
      <div class="topbar">
        ${this.narrow||this.hass?.dockedSidebar==="always_hidden"?v`<button class="icon-btn menu" aria-label="Menü öffnen" @click=${()=>this.toggleMenu()}><ha-icon icon="mdi:menu"></ha-icon></button>`:b}
        <h1>Wetter</h1>
        ${this.narrow?b:v`<nav class="tabs" aria-label="Bereiche">${this.navButtons()}</nav>`}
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
        ${this.error?v`<div class="banner wait" role="alert">${this.error}</div>`:b}
        ${r?this.body(r):v`<div class="sub">Lädt …</div>`}
      </main>
      ${this.narrow?v`<nav class="tabbar" aria-label="Bereiche">${this.navButtons()}</nav>`:b}
      ${this.toast?v`<div class="toast" role="status">${this.toast}</div>`:b}
    `}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}pickSource(r){this.source=r,Pn(Mr,r)}sourceTabs(){let r=(l,c)=>v`<button aria-current=${this.source===l?"page":"false"} @click=${()=>this.pickSource(l)}>${c}</button>`;return v`<nav class="tabs" aria-label="Radarquelle">${r("dwd","DWD")}${r("windy","Windy")}</nav>`}navButtons(){return[["overview","Wetter","mdi:weather-partly-cloudy"],["radar","Radar","mdi:radar"]].map(([l,c,p])=>v`<button aria-current=${this.tab===l?"page":"false"} @click=${()=>this.go(l)}>
        <span class="nav-icon"><ha-icon icon=${p}></ha-icon></span><span>${c}</span>
      </button>`)}go(r){this.tab=r,window.scrollTo(0,0)}body(r){return this.tab==="radar"?v`${this.placeBar(r)}${this.radarView(r)}`:this.tab==="settings"?this.settingsView(r):v`${this.placeBar(r)}${this.overviewView(r)}`}placeBar(r){let l=r.settings.places,c=this.hass?.user?.is_admin!==!1;if(!l.length&&!c)return b;let p=(d,y,g)=>v`<button
      class="place"
      aria-current=${this.place===d?"true":"false"}
      @click=${()=>this.pickPlace(d)}
    >
      ${g?v`<ha-icon icon=${g}></ha-icon>`:b}${y}
    </button>`;return v`<nav class="places" aria-label="Orte" aria-busy=${this.loadingPlace}>
      ${p("","Zuhause","mdi:home")}${l.map(d=>p(d.id,d.name))}
      ${c?v`<button class="place add" aria-label="Ort hinzufügen" @click=${()=>this.go("settings")}><ha-icon icon="mdi:plus"></ha-icon>${l.length?b:"Ort"}</button>`:b}
    </nav>`}overviewView(r){return v`<div class="stack ${this.loadingPlace?"loading":""}">
      ${this.currentCard(r)} ${r.warnings.length?this.warningsCard(r):b} ${this.hoursCard(r)} ${this.daysCard(r)}
      ${r.series.some(l=>l.mmh>0)||r.errors.radar?this.rainCard(r):b}
      ${r.warnings.length||r.place&&(!this.inGermany(r)||r.errors.warnings)?b:this.warningsCard(r)} ${this.errorsCard(r)}
      ${r.place?v`<span class="small"
            >Vorhersage: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> (CC BY 4.0).
            ${this.inGermany(r)?"Radar und Warnungen: Deutscher Wetterdienst.":"Radarwert und amtliche Warnungen gibt es nur für Orte in Deutschland."}</span
          >`:b}
    </div>`}inGermany(r){return!r.place||r.settings.places.find(l=>l.id===r.place)?.country==="DE"}currentCard(r){let l=r.weather;if(!l.condition)return v`<section class="card">
        <h2>Aktuell</h2>
        <div class="empty">${r.errors.weather??"Keine Wetterentität gewählt."}</div>
        ${r.place?b:v`<div><button class="btn primary" @click=${()=>this.go("settings")}>Wetterentität wählen</button></div>`}
      </section>`;let c=l.temperature_unit??"°C",p=l.wind_speed_unit??"km/h",d=Se(l.wind_bearing);return v`<section class="card">
      ${this.scene(r)}
      <div class="hero">
        <div>
          <div class="facts">
            ${l.humidity!==void 0?v`<span>Luftfeuchte ${Math.round(l.humidity)} %</span>`:b}
            ${l.wind_speed!==void 0?v`<span>Wind ${Math.round(l.wind_speed)} ${p}${d?` ${d}`:""}</span>`:b}
            ${l.pressure!==void 0?v`<span>${Math.round(l.pressure)} ${l.pressure_unit??"hPa"}</span>`:b}
            ${l.apparent_temperature!==void 0?v`<span>gefühlt ${te(l.apparent_temperature,c)}</span>`:b}
          </div>
          <span class="small">${l.name??""}</span>
        </div>
      </div>
    </section>`}rainCard(r){let l=r.settings,c=r.series;return v`<section class="card">
      <h2>Regen am Standort</h2>
      <div class="headline">${sn(r.rain,l.rain_horizon)}</div>
      ${r.rain.mmh!==null&&r.rain.mmh!==void 0?v`<span class="small"
            >Jetzt: ${r.rain.label}${r.rain.mmh?` (${r.rain.mmh.toFixed(1)} mm/h)`:""}${r.rain.peak_mmh&&r.rain.peak_mmh>(r.rain.mmh??0)?`, Spitze bis ${r.rain.peak_mmh.toFixed(1)} mm/h`:""}</span
          >`:b}
      ${c.length>1&&c.some(p=>p.mmh>0)?v`<div class="bars" role="img" aria-label="Regenstärke im Zeitverlauf">
              ${c.map(p=>v`<div class="col ${p.mmh>=l.rain_threshold?"":"dry"} ${Date.parse(p.time)>Date.now()?"fc":""}">
                  <span class="b" style="height:${ur(p.mmh)||3}%" title="${Ht(p.time)}: ${p.mmh} mm/h"></span>
                </div>`)}
            </div>
            <div class="axis">${c.map((p,d)=>v`<span>${d%2===0?Ht(p.time):""}</span>`)}</div>`:r.errors.radar?v`<div class="empty">Radar nicht erreichbar: ${r.errors.radar}</div>`:b}
    </section>`}warningsCard(r){let l=or(r.warnings);return v`<section class="card">
      <h2>Warnungen</h2>
      ${!r.place&&!r.settings.warncell_id?v`<div class="empty">Noch keine Warnzelle gewählt.</div>
            <div><button class="btn primary" @click=${()=>this.go("settings")}>Ort für Warnungen wählen</button></div>`:l.length?l.map(c=>v`<div class="warn ${ln(c.level)}">
                <span class="head">${c.headline||c.event}</span>
                <div class="pills">
                  <span class="pill ${ln(c.level)}">${an[c.level]??""}</span>
                  <span class="pill">${c.active?"gilt jetzt":`ab ${hn(c.onset)}`}</span>
                  ${c.expires?v`<span class="pill">bis ${hn(c.expires)}</span>`:b}
                </div>
                ${c.description||c.instruction?v`<details>
                      <summary>Details</summary>
                      ${c.description?v`<p>${c.description}</p>`:b}
                      ${c.instruction?v`<p>${c.instruction}</p>`:b}
                    </details>`:b}
              </div>`):v`<div class="empty">${r.place?"Keine Warnung für diesen Ort.":"Keine Warnung für deinen Ort."}</div>`}
    </section>`}errorsCard(r){let l=Object.keys(r.errors).filter(c=>!(c==="warnings"&&!r.place&&!r.settings.warncell_id)&&!(c==="weather"&&!r.weather.condition));return l.length?v`<div class="errors" role="status">
      ${l.map(c=>v`<span>Hinweis (${c}): ${r.errors[c]}</span>`)}
    </div>`:b}radarView(r){if(this.source==="windy")return v`<section class="card">
        ${this.sourceTabs()}
        <iframe class="windy" title="Regenradar von Windy" src=${_r(r.radar.lat,r.radar.lon,r.radar.zoom)}></iframe>
        <span class="small">Quelle: Windy.com. Der Kartenausschnitt wird dafür an Windy übertragen.</span>
      </section>`;let l=this.frames.length||1,c=this.map?.count("failed")??0,p=(this.map?.count("wait")??0)+(this.map?.count("loading")??0),d=this.frames[this.frameIndex],y=this.frames.length>0;return v`<section class="card">
      ${this.sourceTabs()}
      ${c===l?v`<div class="banner wait" role="alert">Der DWD liefert gerade keine Radarbilder. Oben kannst du auf Windy umschalten.</div>`:b}
      <div class="mapwrap"><div class="map" role="application" aria-label="Regenradar"></div></div>
      <div class="controls">
        <button class="btn primary" @click=${()=>this.togglePlay()} ?disabled=${!y}>${this.playing?"Pause":"Abspielen"}</button>
        <span class="stamp"
          >${d?v`${Ht(d.iso)} Uhr<span class="tag">${d.forecast?"Vorhersage":"gemessen"}</span>`:"neuester Stand"}</span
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
        >Ebene: ${r.radar.layer}. ${p?`Lädt noch ${p} von ${l} Bildern.`:c&&c<l?`${c} von ${l} Bildern fehlen.`:""}
        ${y?"":"Der Dienst meldet keine Zeitangaben, die Karte zeigt nur den neuesten Stand."}
        Quelle: Deutscher Wetterdienst.</span
      >
    </section>`}scene(r){let l=r.weather;if(!l.condition)return b;let c=l.temperature;return v`<div class="banner-scene">
      ${Lr(l.condition,gn(Date.now(),r.radar.lat,r.radar.lon))}
      <div class="over">
        ${c==null?b:v`<span class="big">${c.toFixed(1).replace(".",",")} ${l.temperature_unit??"°C"}</span>`}
        <span class="cond">${Me(l.condition)}</span>
      </div>
    </div>`}hoursCard(r){let{lat:l,lon:c}=r.radar,p=Date.now(),d=r.hourly.map(T=>({h:T,ms:Date.parse(T.datetime)})).filter(({ms:T})=>T>p-36e5).slice(0,36),y={weather:"Temperatur",rain:"Niederschlag in mm und Wahrscheinlichkeit",wind:"Wind und Böen in km/h"},g=[];d.forEach(({h:T,ms:M},O)=>{let S=new Date(M);O>0&&S.getHours()===0&&g.push(v`<div class="h-day" role="listitem"><span>${cn(T.datetime).name}</span></div>`),g.push(this.hourCell(T,O===0?"Jetzt":`${S.getHours()} Uhr`,gn(M+18e5,l,c)));let R=this.hourMode==="weather"?oi(S,l,c):null;for(let[Y,ze]of[["rise","Aufgang"],["set","Untergang"]]){let tt=R?.[Y];tt===void 0||tt<Math.max(M,p)||tt>=M+36e5||g.push(v`<div class="h" role="listitem">
          <span class="when">${Ht(new Date(tt).toISOString())}</span><span class="ic">${Pr(Y==="rise")}</span><span class="prob"></span>
          <span class="sunlabel">${ze}</span>
        </div>`)}});let x=(T,M,O)=>v`<button aria-label=${M} aria-pressed=${this.hourMode===T} @click=${()=>this.hourMode=T}><ha-icon icon=${O}></ha-icon></button>`;return v`<section class="card">
      <div class="card-head">
        <div>
          <h2>Stündlich</h2>
          <span class="small">${y[this.hourMode]}</span>
        </div>
        <div class="modes" role="group" aria-label="Anzeige">
          ${x("weather","Wetter","mdi:weather-partly-cloudy")}${x("rain","Regen","mdi:water")}${x("wind","Wind","mdi:weather-windy")}
        </div>
      </div>
      ${g.length?v`<div class="hours" role="list" tabindex="0">${g}</div>`:v`<div class="empty">Die Wetterentität liefert keine stündliche Vorhersage.</div>`}
      ${r.rain.mmh===null||r.rain.mmh===void 0?b:v`<div class="radar-line"><ha-icon icon="mdi:radar"></ha-icon><span>${sn(r.rain,r.settings.rain_horizon)}</span></div>`}
    </section>`}hourCell(r,l,c){let p=r.precipitation_probability,d;if(this.hourMode==="rain")d=v`<span class="tube"><i style="height:${fr(r.precipitation,2)}%"></i></span>
        <strong>${dn(r.precipitation)||"–"}</strong><span class="prob">${typeof p=="number"?`${Math.round(p)} %`:""}</span>`;else if(this.hourMode==="wind"){let y=lr(r.wind_bearing);d=v`<span class="ic arrow">${y===null?b:v`<ha-icon icon="mdi:navigation" style="transform:rotate(${y}deg)"></ha-icon>`}</span>
        <strong>${typeof r.wind_speed=="number"?Math.round(r.wind_speed):"–"}</strong>
        <span class="muted">${typeof r.wind_gust_speed=="number"?Math.round(r.wind_gust_speed):""}</span>
        <span class="muted">${Se(r.wind_bearing)}</span>`}else d=v`<span class="ic" role="img" aria-label=${Me(r.condition)}>${wn(r.condition,c)}</span>
        <span class="prob">${typeof p=="number"&&p>=10?`${Math.round(p)} %`:""}</span>
        <strong>${te(r.temperature)}</strong>`;return v`<div class="h" role="listitem"><span class="when">${l}</span>${d}</div>`}daysCard(r){return v`<section class="card">
      <h2>${r.daily.length>1?`Nächste ${r.daily.length} Tage`:"Nächste Tage"}</h2>
      ${r.daily.length?v`<div class="day-list">${r.daily.map(l=>this.dayRow(r,l))}</div>`:v`<div class="empty">Die Wetterentität liefert keine Tagesvorhersage.</div>`}
    </section>`}dayRow(r,l){let c=un(r.daily,l),p=pr(l.datetime),d=r.weather.temperature,y=p==="Heute"&&typeof d=="number"?un(r.daily,{datetime:"",temperature:d,templow:d}):null,g=l.precipitation_probability,x=typeof l.wind_speed=="number"?`${Math.round(l.wind_speed)} km/h ${Se(l.wind_bearing)}`.trim():"",T=oi(new Date(l.datetime),r.radar.lat,r.radar.lon),M=R=>Ht(new Date(R).toISOString()),O=R=>typeof R=="number"?`${Math.round(R)} %`:"",S=[["Wetter",Me(l.condition)],["Böen",typeof l.wind_gust_speed=="number"?`bis ${Math.round(l.wind_gust_speed)} km/h`:""],["Regendauer",pn(l.precipitation_duration)],["Luftfeuchte",O(l.humidity)],["Taupunkt",typeof l.dew_point=="number"?te(l.dew_point):""],["Luftdruck",typeof l.pressure=="number"?`${Math.round(l.pressure)} hPa`:""],["Bewölkung",O(l.cloud_coverage)],["Nebel",O(l.fog_probability)],["UV-Index",typeof l.uv_index=="number"?String(Math.round(l.uv_index)):""],["Sonnenaufgang",T?M(T.rise):""],["Sonnenuntergang",T?M(T.set):""]];return v`<details class="day">
      <summary>
        <span class="name">${p}</span>
        <span class="sky"
          ><span class="ic" role="img" aria-label=${Me(l.condition)}>${wn(l.condition)}</span
          ><span class="prob">${typeof g=="number"&&g>=10?`${Math.round(g)} %`:""}</span></span
        >
        <span class="low">${te(l.templow)}</span>
        <span class="span-bar"
          >${c?v`<i
                style="left:${100-c.top-c.height}%;width:${c.height}%;background:linear-gradient(90deg,${fn(l.templow)},${fn(l.temperature)})"
              ></i>`:b}${y?v`<b style="left:${Math.min(Math.max(100-y.top-y.height/2,3),97)}%"></b>`:b}</span
        >
        <span class="high">${te(l.temperature)}</span>
        <span class="extra">
          ${typeof l.precipitation=="number"?v`<span><ha-icon icon="mdi:water"></ha-icon>${dn(l.precipitation)} mm</span>`:b}
          ${x?v`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${x}</span>`:b}
          ${typeof l.sun_duration=="number"?v`<span><ha-icon icon="mdi:white-balance-sunny"></ha-icon>${pn(l.sun_duration)}</span>`:b}
          <ha-icon class="chev" icon="mdi:chevron-down"></ha-icon>
        </span>
      </summary>
      <dl>
        ${S.filter(([,R])=>R).map(([R,Y])=>v`<div><dt>${R}</dt><dd>${Y}</dd></div>`)}
      </dl>
    </details>`}settingsView(r){let l=r.settings,c=Object.keys(this.hass?.states??{}).filter(d=>d.startsWith("weather.")).sort(),p=r.layers.some(d=>d.name===l.radar_layer);return v`<div class="stack">
      ${this.placesCard(l)}
      <section class="card">
        <h2>Zuhause</h2>
        <div class="grid2">
          <label class="field"
            >Wetterentität
            <select @change=${d=>{this.save({weather_entity:d.target.value})}}>
              <option value="" ?selected=${!l.weather_entity}>– keine –</option>
              ${c.map(d=>v`<option value=${d} ?selected=${d===l.weather_entity}>${this.hass?.states[d]?.attributes.friendly_name??d} (${d})</option>`)}
            </select></label
          >
          ${this.numField("Breitengrad",l.latitude,-90,90,d=>{this.save({latitude:d})})}
          ${this.numField("Längengrad",l.longitude,-180,180,d=>{this.save({longitude:d})})}
          ${this.numField("Kartenzoom (5–11)",l.map_zoom,5,11,d=>{this.save({map_zoom:Math.round(d)})})}
        </div>
        <span class="small">Standard ist der Standort aus den Home-Assistant-Einstellungen.</span>
      </section>
      <section class="card">
        <h2>Regenradar</h2>
        <div class="grid2">
          <label class="field"
            >Radar-Ebene
            <select @change=${d=>{this.save({radar_layer:d.target.value})}}>
              ${p?b:v`<option value=${l.radar_layer} selected>${l.radar_layer}</option>`}
              ${r.layers.map(d=>v`<option value=${d.name} ?selected=${d.name===l.radar_layer}>${d.title} (${d.name})</option>`)}
            </select></label
          >
          ${this.numField("Regen ab (mm/h)",l.rain_threshold,.01,5,d=>{this.save({rain_threshold:d})})}
          ${this.numField("„Regen erwartet“ innerhalb (Min.)",l.rain_horizon,10,120,d=>{this.save({rain_horizon:Math.round(d)})})}
          ${this.numField("Faktor auf die Werte (nur falls nicht mm/h)",l.value_scale,.001,1e3,d=>{this.save({value_scale:d})})}
        </div>
        ${r.layers.length?b:v`<span class="small">Die Ebenenliste konnte noch nicht geladen werden${r.errors.caps?`: ${r.errors.caps}`:""}.</span>`}
        ${this.toggle("Vorschau mitrechnen","Fragt auch die kommenden zwei Stunden ab (für „Regen in x Minuten“)",l.nowcast,d=>{this.save({nowcast:d})})}
        <div><button class="btn quiet" ?disabled=${this.busy} @click=${()=>{this.refresh()}}>Jetzt aktualisieren</button></div>
      </section>
      <section class="card">
        <h2>Warnungen</h2>
        <span class="small">Aktuelle Warnzelle: <strong>${l.warncell_id||"keine"}</strong></span>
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
        ${this.cells!==null?this.cells.length?v`<div class="cells">
                ${this.cells.map(d=>v`<button class="cell" @click=${()=>{this.pickCell(d.id)}}><span>${d.name}</span><span class="small">${d.id}</span></button>`)}
              </div>`:v`<div class="empty">Nichts gefunden. Alternativ die Warnzellen-ID direkt eintragen.</div>`:b}
        <label class="field" style="max-width:320px"
          >Warnzellen-ID direkt eintragen
          <input type="text" inputmode="numeric" .value=${l.warncell_id} @change=${d=>{this.save({warncell_id:d.target.value.replace(/\D/g,"")})}} />
        </label>
        <label class="field" style="max-width:320px"
          >Hinweis ab Stufe
          <select @change=${d=>{this.save({warn_min_level:Number(d.target.value)})}}>
            ${[1,2,3,4].map(d=>v`<option value=${d} ?selected=${d===l.warn_min_level}>${d} – ${an[d]}</option>`)}
          </select>
        </label>
      </section>
      <section class="card">
        <h2>Hinweise</h2>
        ${this.toggle("Hinweise senden","Über die Benachrichtigungs-Zentrale, sonst als Meldung in Home Assistant",l.notify,d=>{this.save({notify:d})})}
        ${this.toggle("Bei neuen Warnungen","Ab der gewählten Stufe, ab Stufe 3 als „Sofort“",l.notify_warnings,d=>{this.save({notify_warnings:d})})}
        ${this.toggle("Wenn Regen kommt","Einmal, sobald Regen innerhalb des Zeitraums erwartet wird",l.notify_rain,d=>{this.save({notify_rain:d})})}
      </section>
    </div>`}placesCard(r){return v`<section class="card">
      <h2>Weitere Orte</h2>
      <span class="small">Oben in Wetter und Radar umschaltbar. Hinweise und Sensoren gelten weiter nur für dein Zuhause.</span>
      ${r.places.map(l=>v`<div class="place-row">
          <span class="txt"><span class="label">${l.name}</span><span class="small">${l.region}</span></span>
          <button class="icon-btn" aria-label="${l.name} entfernen" @click=${()=>{this.save({places:r.places.filter(c=>c.id!==l.id)},`${l.name} entfernt`)}}>
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>`)}
      ${r.places.length>=12?v`<div class="empty">Mehr als 12 Orte gehen nicht. Entferne zuerst einen.</div>`:v`<div class="row2">
            <input
              type="text"
              placeholder="Ort suchen, z. B. Stuttgart"
              aria-label="Ort suchen"
              .value=${this.placeQuery}
              @input=${l=>this.placeQuery=l.target.value}
              @keydown=${l=>l.key==="Enter"&&void this.searchPlaces()}
            />
            <button class="btn" @click=${()=>{this.searchPlaces()}}>Suchen</button>
          </div>`}
      ${this.found===null?b:this.found.length?v`<div class="cells">
              ${this.found.map(l=>v`<button class="cell" @click=${()=>{this.addPlace(l)}}><span>${l.name}</span><span class="small">${l.region}</span></button>`)}
            </div>`:v`<div class="empty">Nichts gefunden.</div>`}
    </section>`}async searchPlaces(){let r=await this.call({type:"weather_center/find_place",query:this.placeQuery});r&&(this.found=r.places)}async addPlace(r){this.found=null,this.placeQuery="",await this.save({places:[...this.data?.settings.places??[],{...r,id:""}]},`${r.name} gespeichert`)}async searchCells(){let r=await this.call({type:"weather_center/find_warncell",query:this.cellQuery});r&&(this.cells=r.cells)}async pickCell(r){this.cells=null,await this.save({warncell_id:r},"Warnzelle gespeichert")}numField(r,l,c,p,d){return v`<label class="field"
      >${r}
      <input
        type="text"
        inputmode="decimal"
        .value=${String(l)}
        @change=${y=>{let g=y.target,x=dr(g.value,c,p,l);g.value=String(x),x!==l&&d(x)}}
    /></label>`}toggle(r,l,c,p){return v`<button class="switch" role="switch" aria-checked=${c} @click=${()=>p(!c)}>
      <span class="track"></span>
      <span class="txt"><span class="label">${r}</span><span class="small">${l}</span></span>
    </button>`}};U.styles=[Qe(nr),gr,kr,Tr],K([Te({attribute:!1})],U.prototype,"hass",2),K([Te({type:Boolean})],U.prototype,"narrow",2),K([Q()],U.prototype,"data",2),K([Q()],U.prototype,"tab",2),K([Q()],U.prototype,"toast",2),K([Q()],U.prototype,"error",2),K([Q()],U.prototype,"frameIndex",2),K([Q()],U.prototype,"playing",2),K([Q()],U.prototype,"opacity",2),K([Q()],U.prototype,"cells",2),K([Q()],U.prototype,"cellQuery",2),K([Q()],U.prototype,"busy",2),K([Q()],U.prototype,"hourMode",2),K([Q()],U.prototype,"source",2),K([Q()],U.prototype,"place",2),K([Q()],U.prototype,"loadingPlace",2),K([Q()],U.prototype,"found",2),K([Q()],U.prototype,"placeQuery",2),U=K([ir("weather-center-panel")],U);export{U as WeatherCenterPanel};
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
