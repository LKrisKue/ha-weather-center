/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var Ea=Object.create;var sn=Object.defineProperty;var er=Object.getOwnPropertyDescriptor;var Aa=Object.getOwnPropertyNames;var Ca=Object.getPrototypeOf,Oa=Object.prototype.hasOwnProperty;var Ia=(l,s)=>()=>{try{return s||l((s={exports:{}}).exports,s),s.exports}catch(o){throw s=0,o}};var Ba=(l,s,o,a)=>{if(s&&typeof s=="object"||typeof s=="function")for(let c of Aa(s))!Oa.call(l,c)&&c!==o&&sn(l,c,{get:()=>s[c],enumerable:!(a=er(s,c))||a.enumerable});return l};var Za=(l,s,o)=>(o=l!=null?Ea(Ca(l)):{},Ba(s||!l||!l.__esModule?sn(o,"default",{value:l,enumerable:!0}):o,l));var J=(l,s,o,a)=>{for(var c=a>1?void 0:a?er(s,o):s,p=l.length-1,u;p>=0;p--)(u=l[p])&&(c=(a?u(s,o,c):u(c))||c);return a&&c&&sn(s,o,c),c};var Vr=Ia((yi,qr)=>{(function(l,s){typeof yi=="object"&&typeof qr<"u"?s(yi):typeof define=="function"&&define.amd?define(["exports"],s):(l=typeof globalThis<"u"?globalThis:l||self,s(l.leaflet={}))})(yi,(function(l){"use strict";var s="1.9.4";function o(t){var e,i,n,r;for(i=1,n=arguments.length;i<n;i++){r=arguments[i];for(e in r)t[e]=r[e]}return t}var a=Object.create||(function(){function t(){}return function(e){return t.prototype=e,new t}})();function c(t,e){var i=Array.prototype.slice;if(t.bind)return t.bind.apply(t,i.call(arguments,1));var n=i.call(arguments,2);return function(){return t.apply(e,n.length?n.concat(i.call(arguments)):arguments)}}var p=0;function u(t){return"_leaflet_id"in t||(t._leaflet_id=++p),t._leaflet_id}function v(t,e,i){var n,r,h,d;return d=function(){n=!1,r&&(h.apply(i,r),r=!1)},h=function(){n?r=arguments:(t.apply(i,arguments),setTimeout(d,e),n=!0)},h}function _(t,e,i){var n=e[1],r=e[0],h=n-r;return t===n&&i?t:((t-r)%h+h)%h+r}function b(){return!1}function x(t,e){if(e===!1)return t;var i=Math.pow(10,e===void 0?6:e);return Math.round(t*i)/i}function M(t){return t.trim?t.trim():t.replace(/^\s+|\s+$/g,"")}function k(t){return M(t).split(/\s+/)}function $(t,e){Object.prototype.hasOwnProperty.call(t,"options")||(t.options=t.options?a(t.options):{});for(var i in e)t.options[i]=e[i];return t.options}function z(t,e,i){var n=[];for(var r in t)n.push(encodeURIComponent(i?r.toUpperCase():r)+"="+encodeURIComponent(t[r]));return(!e||e.indexOf("?")===-1?"?":"&")+n.join("&")}var H=/\{ *([\w_ -]+) *\}/g;function ht(t,e){return t.replace(H,function(i,n){var r=e[n];if(r===void 0)throw new Error("No value provided for variable "+i);return typeof r=="function"&&(r=r(e)),r})}var F=Array.isArray||function(t){return Object.prototype.toString.call(t)==="[object Array]"};function he(t,e){for(var i=0;i<t.length;i++)if(t[i]===e)return i;return-1}var Vt="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function ce(t){return window["webkit"+t]||window["moz"+t]||window["ms"+t]}var ue=0;function Hn(t){var e=+new Date,i=Math.max(0,16-(e-ue));return ue=e+i,window.setTimeout(t,i)}var $i=window.requestAnimationFrame||ce("RequestAnimationFrame")||Hn,Wn=window.cancelAnimationFrame||ce("CancelAnimationFrame")||ce("CancelRequestAnimationFrame")||function(t){window.clearTimeout(t)};function nt(t,e,i){if(i&&$i===Hn)t.call(e);else return $i.call(window,c(t,e))}function ct(t){t&&Wn.call(window,t)}var rs={__proto__:null,extend:o,create:a,bind:c,get lastId(){return p},stamp:u,throttle:v,wrapNum:_,falseFn:b,formatNum:x,trim:M,splitWords:k,setOptions:$,getParamString:z,template:ht,isArray:F,indexOf:he,emptyImageUrl:Vt,requestFn:$i,cancelFn:Wn,requestAnimFrame:nt,cancelAnimFrame:ct};function xt(){}xt.extend=function(t){var e=function(){$(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},i=e.__super__=this.prototype,n=a(i);n.constructor=e,e.prototype=n;for(var r in this)Object.prototype.hasOwnProperty.call(this,r)&&r!=="prototype"&&r!=="__super__"&&(e[r]=this[r]);return t.statics&&o(e,t.statics),t.includes&&(ss(t.includes),o.apply(null,[n].concat(t.includes))),o(n,t),delete n.statics,delete n.includes,n.options&&(n.options=i.options?a(i.options):{},o(n.options,t.options)),n._initHooks=[],n.callInitHooks=function(){if(!this._initHooksCalled){i.callInitHooks&&i.callInitHooks.call(this),this._initHooksCalled=!0;for(var h=0,d=n._initHooks.length;h<d;h++)n._initHooks[h].call(this)}},e},xt.include=function(t){var e=this.prototype.options;return o(this.prototype,t),t.options&&(this.prototype.options=e,this.mergeOptions(t.options)),this},xt.mergeOptions=function(t){return o(this.prototype.options,t),this},xt.addInitHook=function(t){var e=Array.prototype.slice.call(arguments,1),i=typeof t=="function"?t:function(){this[t].apply(this,e)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(i),this};function ss(t){if(!(typeof L>"u"||!L||!L.Mixin)){t=F(t)?t:[t];for(var e=0;e<t.length;e++)t[e]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var lt={on:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e);else{t=k(t);for(var r=0,h=t.length;r<h;r++)this._on(t[r],e,i)}return this},off:function(t,e,i){if(!arguments.length)delete this._events;else if(typeof t=="object")for(var n in t)this._off(n,t[n],e);else{t=k(t);for(var r=arguments.length===1,h=0,d=t.length;h<d;h++)r?this._off(t[h]):this._off(t[h],e,i)}return this},_on:function(t,e,i,n){if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}if(this._listens(t,e,i)===!1){i===this&&(i=void 0);var r={fn:e,ctx:i};n&&(r.once=!0),this._events=this._events||{},this._events[t]=this._events[t]||[],this._events[t].push(r)}},_off:function(t,e,i){var n,r,h;if(this._events&&(n=this._events[t],!!n)){if(arguments.length===1){if(this._firingCount)for(r=0,h=n.length;r<h;r++)n[r].fn=b;delete this._events[t];return}if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}var d=this._listens(t,e,i);if(d!==!1){var f=n[d];this._firingCount&&(f.fn=b,this._events[t]=n=n.slice()),n.splice(d,1)}}},fire:function(t,e,i){if(!this.listens(t,i))return this;var n=o({},e,{type:t,target:this,sourceTarget:e&&e.sourceTarget||this});if(this._events){var r=this._events[t];if(r){this._firingCount=this._firingCount+1||1;for(var h=0,d=r.length;h<d;h++){var f=r[h],m=f.fn;f.once&&this.off(t,m,f.ctx),m.call(f.ctx||this,n)}this._firingCount--}}return i&&this._propagateEvent(n),this},listens:function(t,e,i,n){typeof t!="string"&&console.warn('"string" type argument expected');var r=e;typeof e!="function"&&(n=!!e,r=void 0,i=void 0);var h=this._events&&this._events[t];if(h&&h.length&&this._listens(t,r,i)!==!1)return!0;if(n){for(var d in this._eventParents)if(this._eventParents[d].listens(t,e,i,n))return!0}return!1},_listens:function(t,e,i){if(!this._events)return!1;var n=this._events[t]||[];if(!e)return!!n.length;i===this&&(i=void 0);for(var r=0,h=n.length;r<h;r++)if(n[r].fn===e&&n[r].ctx===i)return r;return!1},once:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e,!0);else{t=k(t);for(var r=0,h=t.length;r<h;r++)this._on(t[r],e,i,!0)}return this},addEventParent:function(t){return this._eventParents=this._eventParents||{},this._eventParents[u(t)]=t,this},removeEventParent:function(t){return this._eventParents&&delete this._eventParents[u(t)],this},_propagateEvent:function(t){for(var e in this._eventParents)this._eventParents[e].fire(t.type,o({layer:t.target,propagatedFrom:t.target},t),!0)}};lt.addEventListener=lt.on,lt.removeEventListener=lt.clearAllEventListeners=lt.off,lt.addOneTimeEventListener=lt.once,lt.fireEvent=lt.fire,lt.hasEventListeners=lt.listens;var de=xt.extend(lt);function A(t,e,i){this.x=i?Math.round(t):t,this.y=i?Math.round(e):e}var Fn=Math.trunc||function(t){return t>0?Math.floor(t):Math.ceil(t)};A.prototype={clone:function(){return new A(this.x,this.y)},add:function(t){return this.clone()._add(E(t))},_add:function(t){return this.x+=t.x,this.y+=t.y,this},subtract:function(t){return this.clone()._subtract(E(t))},_subtract:function(t){return this.x-=t.x,this.y-=t.y,this},divideBy:function(t){return this.clone()._divideBy(t)},_divideBy:function(t){return this.x/=t,this.y/=t,this},multiplyBy:function(t){return this.clone()._multiplyBy(t)},_multiplyBy:function(t){return this.x*=t,this.y*=t,this},scaleBy:function(t){return new A(this.x*t.x,this.y*t.y)},unscaleBy:function(t){return new A(this.x/t.x,this.y/t.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=Fn(this.x),this.y=Fn(this.y),this},distanceTo:function(t){t=E(t);var e=t.x-this.x,i=t.y-this.y;return Math.sqrt(e*e+i*i)},equals:function(t){return t=E(t),t.x===this.x&&t.y===this.y},contains:function(t){return t=E(t),Math.abs(t.x)<=Math.abs(this.x)&&Math.abs(t.y)<=Math.abs(this.y)},toString:function(){return"Point("+x(this.x)+", "+x(this.y)+")"}};function E(t,e,i){return t instanceof A?t:F(t)?new A(t[0],t[1]):t==null?t:typeof t=="object"&&"x"in t&&"y"in t?new A(t.x,t.y):new A(t,e,i)}function U(t,e){if(t)for(var i=e?[t,e]:t,n=0,r=i.length;n<r;n++)this.extend(i[n])}U.prototype={extend:function(t){var e,i;if(!t)return this;if(t instanceof A||typeof t[0]=="number"||"x"in t)e=i=E(t);else if(t=ot(t),e=t.min,i=t.max,!e||!i)return this;return!this.min&&!this.max?(this.min=e.clone(),this.max=i.clone()):(this.min.x=Math.min(e.x,this.min.x),this.max.x=Math.max(i.x,this.max.x),this.min.y=Math.min(e.y,this.min.y),this.max.y=Math.max(i.y,this.max.y)),this},getCenter:function(t){return E((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,t)},getBottomLeft:function(){return E(this.min.x,this.max.y)},getTopRight:function(){return E(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(t){var e,i;return typeof t[0]=="number"||t instanceof A?t=E(t):t=ot(t),t instanceof U?(e=t.min,i=t.max):e=i=t,e.x>=this.min.x&&i.x<=this.max.x&&e.y>=this.min.y&&i.y<=this.max.y},intersects:function(t){t=ot(t);var e=this.min,i=this.max,n=t.min,r=t.max,h=r.x>=e.x&&n.x<=i.x,d=r.y>=e.y&&n.y<=i.y;return h&&d},overlaps:function(t){t=ot(t);var e=this.min,i=this.max,n=t.min,r=t.max,h=r.x>e.x&&n.x<i.x,d=r.y>e.y&&n.y<i.y;return h&&d},isValid:function(){return!!(this.min&&this.max)},pad:function(t){var e=this.min,i=this.max,n=Math.abs(e.x-i.x)*t,r=Math.abs(e.y-i.y)*t;return ot(E(e.x-n,e.y-r),E(i.x+n,i.y+r))},equals:function(t){return t?(t=ot(t),this.min.equals(t.getTopLeft())&&this.max.equals(t.getBottomRight())):!1}};function ot(t,e){return!t||t instanceof U?t:new U(t,e)}function rt(t,e){if(t)for(var i=e?[t,e]:t,n=0,r=i.length;n<r;n++)this.extend(i[n])}rt.prototype={extend:function(t){var e=this._southWest,i=this._northEast,n,r;if(t instanceof D)n=t,r=t;else if(t instanceof rt){if(n=t._southWest,r=t._northEast,!n||!r)return this}else return t?this.extend(B(t)||G(t)):this;return!e&&!i?(this._southWest=new D(n.lat,n.lng),this._northEast=new D(r.lat,r.lng)):(e.lat=Math.min(n.lat,e.lat),e.lng=Math.min(n.lng,e.lng),i.lat=Math.max(r.lat,i.lat),i.lng=Math.max(r.lng,i.lng)),this},pad:function(t){var e=this._southWest,i=this._northEast,n=Math.abs(e.lat-i.lat)*t,r=Math.abs(e.lng-i.lng)*t;return new rt(new D(e.lat-n,e.lng-r),new D(i.lat+n,i.lng+r))},getCenter:function(){return new D((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new D(this.getNorth(),this.getWest())},getSouthEast:function(){return new D(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(t){typeof t[0]=="number"||t instanceof D||"lat"in t?t=B(t):t=G(t);var e=this._southWest,i=this._northEast,n,r;return t instanceof rt?(n=t.getSouthWest(),r=t.getNorthEast()):n=r=t,n.lat>=e.lat&&r.lat<=i.lat&&n.lng>=e.lng&&r.lng<=i.lng},intersects:function(t){t=G(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),r=t.getNorthEast(),h=r.lat>=e.lat&&n.lat<=i.lat,d=r.lng>=e.lng&&n.lng<=i.lng;return h&&d},overlaps:function(t){t=G(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),r=t.getNorthEast(),h=r.lat>e.lat&&n.lat<i.lat,d=r.lng>e.lng&&n.lng<i.lng;return h&&d},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(t,e){return t?(t=G(t),this._southWest.equals(t.getSouthWest(),e)&&this._northEast.equals(t.getNorthEast(),e)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function G(t,e){return t instanceof rt?t:new rt(t,e)}function D(t,e,i){if(isNaN(t)||isNaN(e))throw new Error("Invalid LatLng object: ("+t+", "+e+")");this.lat=+t,this.lng=+e,i!==void 0&&(this.alt=+i)}D.prototype={equals:function(t,e){if(!t)return!1;t=B(t);var i=Math.max(Math.abs(this.lat-t.lat),Math.abs(this.lng-t.lng));return i<=(e===void 0?1e-9:e)},toString:function(t){return"LatLng("+x(this.lat,t)+", "+x(this.lng,t)+")"},distanceTo:function(t){return zt.distance(this,B(t))},wrap:function(){return zt.wrapLatLng(this)},toBounds:function(t){var e=180*t/40075017,i=e/Math.cos(Math.PI/180*this.lat);return G([this.lat-e,this.lng-i],[this.lat+e,this.lng+i])},clone:function(){return new D(this.lat,this.lng,this.alt)}};function B(t,e,i){return t instanceof D?t:F(t)&&typeof t[0]!="object"?t.length===3?new D(t[0],t[1],t[2]):t.length===2?new D(t[0],t[1]):null:t==null?t:typeof t=="object"&&"lat"in t?new D(t.lat,"lng"in t?t.lng:t.lon,t.alt):e===void 0?null:new D(t,e,i)}var Pt={latLngToPoint:function(t,e){var i=this.projection.project(t),n=this.scale(e);return this.transformation._transform(i,n)},pointToLatLng:function(t,e){var i=this.scale(e),n=this.transformation.untransform(t,i);return this.projection.unproject(n)},project:function(t){return this.projection.project(t)},unproject:function(t){return this.projection.unproject(t)},scale:function(t){return 256*Math.pow(2,t)},zoom:function(t){return Math.log(t/256)/Math.LN2},getProjectedBounds:function(t){if(this.infinite)return null;var e=this.projection.bounds,i=this.scale(t),n=this.transformation.transform(e.min,i),r=this.transformation.transform(e.max,i);return new U(n,r)},infinite:!1,wrapLatLng:function(t){var e=this.wrapLng?_(t.lng,this.wrapLng,!0):t.lng,i=this.wrapLat?_(t.lat,this.wrapLat,!0):t.lat,n=t.alt;return new D(i,e,n)},wrapLatLngBounds:function(t){var e=t.getCenter(),i=this.wrapLatLng(e),n=e.lat-i.lat,r=e.lng-i.lng;if(n===0&&r===0)return t;var h=t.getSouthWest(),d=t.getNorthEast(),f=new D(h.lat-n,h.lng-r),m=new D(d.lat-n,d.lng-r);return new rt(f,m)}},zt=o({},Pt,{wrapLng:[-180,180],R:6371e3,distance:function(t,e){var i=Math.PI/180,n=t.lat*i,r=e.lat*i,h=Math.sin((e.lat-t.lat)*i/2),d=Math.sin((e.lng-t.lng)*i/2),f=h*h+Math.cos(n)*Math.cos(r)*d*d,m=2*Math.atan2(Math.sqrt(f),Math.sqrt(1-f));return this.R*m}}),Un=6378137,Li={R:Un,MAX_LATITUDE:85.0511287798,project:function(t){var e=Math.PI/180,i=this.MAX_LATITUDE,n=Math.max(Math.min(i,t.lat),-i),r=Math.sin(n*e);return new A(this.R*t.lng*e,this.R*Math.log((1+r)/(1-r))/2)},unproject:function(t){var e=180/Math.PI;return new D((2*Math.atan(Math.exp(t.y/this.R))-Math.PI/2)*e,t.x*e/this.R)},bounds:(function(){var t=Un*Math.PI;return new U([-t,-t],[t,t])})()};function Mi(t,e,i,n){if(F(t)){this._a=t[0],this._b=t[1],this._c=t[2],this._d=t[3];return}this._a=t,this._b=e,this._c=i,this._d=n}Mi.prototype={transform:function(t,e){return this._transform(t.clone(),e)},_transform:function(t,e){return e=e||1,t.x=e*(this._a*t.x+this._b),t.y=e*(this._c*t.y+this._d),t},untransform:function(t,e){return e=e||1,new A((t.x/e-this._b)/this._a,(t.y/e-this._d)/this._c)}};function pe(t,e,i,n){return new Mi(t,e,i,n)}var Ti=o({},zt,{code:"EPSG:3857",projection:Li,transformation:(function(){var t=.5/(Math.PI*Li.R);return pe(t,.5,-t,.5)})()}),as=o({},Ti,{code:"EPSG:900913"});function qn(t){return document.createElementNS("http://www.w3.org/2000/svg",t)}function Vn(t,e){var i="",n,r,h,d,f,m;for(n=0,h=t.length;n<h;n++){for(f=t[n],r=0,d=f.length;r<d;r++)m=f[r],i+=(r?"L":"M")+m.x+" "+m.y;i+=e?T.svg?"z":"x":""}return i||"M0 0"}var Si=document.documentElement.style,He="ActiveXObject"in window,ls=He&&!document.addEventListener,jn="msLaunchUri"in navigator&&!("documentMode"in document),ki=vt("webkit"),Gn=vt("android"),Kn=vt("android 2")||vt("android 3"),hs=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),cs=Gn&&vt("Google")&&hs<537&&!("AudioNode"in window),zi=!!window.opera,Yn=!jn&&vt("chrome"),Jn=vt("gecko")&&!ki&&!zi&&!He,us=!Yn&&vt("safari"),Xn=vt("phantom"),Qn="OTransition"in Si,ds=navigator.platform.indexOf("Win")===0,to=He&&"transition"in Si,Ei="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!Kn,eo="MozPerspective"in Si,ps=!window.L_DISABLE_3D&&(to||Ei||eo)&&!Qn&&!Xn,fe=typeof orientation<"u"||vt("mobile"),fs=fe&&ki,ms=fe&&Ei,io=!window.PointerEvent&&window.MSPointerEvent,no=!!(window.PointerEvent||io),oo="ontouchstart"in window||!!window.TouchEvent,_s=!window.L_NO_TOUCH&&(oo||no),gs=fe&&zi,vs=fe&&Jn,ys=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,bs=(function(){var t=!1;try{var e=Object.defineProperty({},"passive",{get:function(){t=!0}});window.addEventListener("testPassiveEventSupport",b,e),window.removeEventListener("testPassiveEventSupport",b,e)}catch{}return t})(),ws=(function(){return!!document.createElement("canvas").getContext})(),Ai=!!(document.createElementNS&&qn("svg").createSVGRect),xs=!!Ai&&(function(){var t=document.createElement("div");return t.innerHTML="<svg/>",(t.firstChild&&t.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),Ps=!Ai&&(function(){try{var t=document.createElement("div");t.innerHTML='<v:shape adj="1"/>';var e=t.firstChild;return e.style.behavior="url(#default#VML)",e&&typeof e.adj=="object"}catch{return!1}})(),$s=navigator.platform.indexOf("Mac")===0,Ls=navigator.platform.indexOf("Linux")===0;function vt(t){return navigator.userAgent.toLowerCase().indexOf(t)>=0}var T={ie:He,ielt9:ls,edge:jn,webkit:ki,android:Gn,android23:Kn,androidStock:cs,opera:zi,chrome:Yn,gecko:Jn,safari:us,phantom:Xn,opera12:Qn,win:ds,ie3d:to,webkit3d:Ei,gecko3d:eo,any3d:ps,mobile:fe,mobileWebkit:fs,mobileWebkit3d:ms,msPointer:io,pointer:no,touch:_s,touchNative:oo,mobileOpera:gs,mobileGecko:vs,retina:ys,passiveEvents:bs,canvas:ws,svg:Ai,vml:Ps,inlineSvg:xs,mac:$s,linux:Ls},ro=T.msPointer?"MSPointerDown":"pointerdown",so=T.msPointer?"MSPointerMove":"pointermove",ao=T.msPointer?"MSPointerUp":"pointerup",lo=T.msPointer?"MSPointerCancel":"pointercancel",Ci={touchstart:ro,touchmove:so,touchend:ao,touchcancel:lo},ho={touchstart:Es,touchmove:We,touchend:We,touchcancel:We},jt={},co=!1;function Ms(t,e,i){return e==="touchstart"&&zs(),ho[e]?(i=ho[e].bind(this,i),t.addEventListener(Ci[e],i,!1),i):(console.warn("wrong event specified:",e),b)}function Ts(t,e,i){if(!Ci[e]){console.warn("wrong event specified:",e);return}t.removeEventListener(Ci[e],i,!1)}function Ss(t){jt[t.pointerId]=t}function ks(t){jt[t.pointerId]&&(jt[t.pointerId]=t)}function uo(t){delete jt[t.pointerId]}function zs(){co||(document.addEventListener(ro,Ss,!0),document.addEventListener(so,ks,!0),document.addEventListener(ao,uo,!0),document.addEventListener(lo,uo,!0),co=!0)}function We(t,e){if(e.pointerType!==(e.MSPOINTER_TYPE_MOUSE||"mouse")){e.touches=[];for(var i in jt)e.touches.push(jt[i]);e.changedTouches=[e],t(e)}}function Es(t,e){e.MSPOINTER_TYPE_TOUCH&&e.pointerType===e.MSPOINTER_TYPE_TOUCH&&Q(e),We(t,e)}function As(t){var e={},i,n;for(n in t)i=t[n],e[n]=i&&i.bind?i.bind(t):i;return t=e,e.type="dblclick",e.detail=2,e.isTrusted=!1,e._simulated=!0,e}var Cs=200;function Os(t,e){t.addEventListener("dblclick",e);var i=0,n;function r(h){if(h.detail!==1){n=h.detail;return}if(!(h.pointerType==="mouse"||h.sourceCapabilities&&!h.sourceCapabilities.firesTouchEvents)){var d=go(h);if(!(d.some(function(m){return m instanceof HTMLLabelElement&&m.attributes.for})&&!d.some(function(m){return m instanceof HTMLInputElement||m instanceof HTMLSelectElement}))){var f=Date.now();f-i<=Cs?(n++,n===2&&e(As(h))):n=1,i=f}}}return t.addEventListener("click",r),{dblclick:e,simDblclick:r}}function Is(t,e){t.removeEventListener("dblclick",e.dblclick),t.removeEventListener("click",e.simDblclick)}var Oi=qe(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),me=qe(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),po=me==="webkitTransition"||me==="OTransition"?me+"End":"transitionend";function fo(t){return typeof t=="string"?document.getElementById(t):t}function _e(t,e){var i=t.style[e]||t.currentStyle&&t.currentStyle[e];if((!i||i==="auto")&&document.defaultView){var n=document.defaultView.getComputedStyle(t,null);i=n?n[e]:null}return i==="auto"?null:i}function R(t,e,i){var n=document.createElement(t);return n.className=e||"",i&&i.appendChild(n),n}function q(t){var e=t.parentNode;e&&e.removeChild(t)}function Fe(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function Gt(t){var e=t.parentNode;e&&e.lastChild!==t&&e.appendChild(t)}function Kt(t){var e=t.parentNode;e&&e.firstChild!==t&&e.insertBefore(t,e.firstChild)}function Ii(t,e){if(t.classList!==void 0)return t.classList.contains(e);var i=Ue(t);return i.length>0&&new RegExp("(^|\\s)"+e+"(\\s|$)").test(i)}function O(t,e){if(t.classList!==void 0)for(var i=k(e),n=0,r=i.length;n<r;n++)t.classList.add(i[n]);else if(!Ii(t,e)){var h=Ue(t);Bi(t,(h?h+" ":"")+e)}}function j(t,e){t.classList!==void 0?t.classList.remove(e):Bi(t,M((" "+Ue(t)+" ").replace(" "+e+" "," ")))}function Bi(t,e){t.className.baseVal===void 0?t.className=e:t.className.baseVal=e}function Ue(t){return t.correspondingElement&&(t=t.correspondingElement),t.className.baseVal===void 0?t.className:t.className.baseVal}function ut(t,e){"opacity"in t.style?t.style.opacity=e:"filter"in t.style&&Bs(t,e)}function Bs(t,e){var i=!1,n="DXImageTransform.Microsoft.Alpha";try{i=t.filters.item(n)}catch{if(e===1)return}e=Math.round(e*100),i?(i.Enabled=e!==100,i.Opacity=e):t.style.filter+=" progid:"+n+"(opacity="+e+")"}function qe(t){for(var e=document.documentElement.style,i=0;i<t.length;i++)if(t[i]in e)return t[i];return!1}function Bt(t,e,i){var n=e||new A(0,0);t.style[Oi]=(T.ie3d?"translate("+n.x+"px,"+n.y+"px)":"translate3d("+n.x+"px,"+n.y+"px,0)")+(i?" scale("+i+")":"")}function K(t,e){t._leaflet_pos=e,T.any3d?Bt(t,e):(t.style.left=e.x+"px",t.style.top=e.y+"px")}function Zt(t){return t._leaflet_pos||new A(0,0)}var ge,ve,Zi;if("onselectstart"in document)ge=function(){C(window,"selectstart",Q)},ve=function(){W(window,"selectstart",Q)};else{var ye=qe(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);ge=function(){if(ye){var t=document.documentElement.style;Zi=t[ye],t[ye]="none"}},ve=function(){ye&&(document.documentElement.style[ye]=Zi,Zi=void 0)}}function Ri(){C(window,"dragstart",Q)}function Ni(){W(window,"dragstart",Q)}var Ve,Di;function Hi(t){for(;t.tabIndex===-1;)t=t.parentNode;t.style&&(je(),Ve=t,Di=t.style.outlineStyle,t.style.outlineStyle="none",C(window,"keydown",je))}function je(){Ve&&(Ve.style.outlineStyle=Di,Ve=void 0,Di=void 0,W(window,"keydown",je))}function mo(t){do t=t.parentNode;while((!t.offsetWidth||!t.offsetHeight)&&t!==document.body);return t}function Wi(t){var e=t.getBoundingClientRect();return{x:e.width/t.offsetWidth||1,y:e.height/t.offsetHeight||1,boundingClientRect:e}}var Zs={__proto__:null,TRANSFORM:Oi,TRANSITION:me,TRANSITION_END:po,get:fo,getStyle:_e,create:R,remove:q,empty:Fe,toFront:Gt,toBack:Kt,hasClass:Ii,addClass:O,removeClass:j,setClass:Bi,getClass:Ue,setOpacity:ut,testProp:qe,setTransform:Bt,setPosition:K,getPosition:Zt,get disableTextSelection(){return ge},get enableTextSelection(){return ve},disableImageDrag:Ri,enableImageDrag:Ni,preventOutline:Hi,restoreOutline:je,getSizedParentNode:mo,getScale:Wi};function C(t,e,i,n){if(e&&typeof e=="object")for(var r in e)Ui(t,r,e[r],i);else{e=k(e);for(var h=0,d=e.length;h<d;h++)Ui(t,e[h],i,n)}return this}var yt="_leaflet_events";function W(t,e,i,n){if(arguments.length===1)_o(t),delete t[yt];else if(e&&typeof e=="object")for(var r in e)qi(t,r,e[r],i);else if(e=k(e),arguments.length===2)_o(t,function(f){return he(e,f)!==-1});else for(var h=0,d=e.length;h<d;h++)qi(t,e[h],i,n);return this}function _o(t,e){for(var i in t[yt]){var n=i.split(/\d/)[0];(!e||e(n))&&qi(t,n,null,null,i)}}var Fi={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Ui(t,e,i,n){var r=e+u(i)+(n?"_"+u(n):"");if(t[yt]&&t[yt][r])return this;var h=function(f){return i.call(n||t,f||window.event)},d=h;!T.touchNative&&T.pointer&&e.indexOf("touch")===0?h=Ms(t,e,h):T.touch&&e==="dblclick"?h=Os(t,h):"addEventListener"in t?e==="touchstart"||e==="touchmove"||e==="wheel"||e==="mousewheel"?t.addEventListener(Fi[e]||e,h,T.passiveEvents?{passive:!1}:!1):e==="mouseenter"||e==="mouseleave"?(h=function(f){f=f||window.event,ji(t,f)&&d(f)},t.addEventListener(Fi[e],h,!1)):t.addEventListener(e,d,!1):t.attachEvent("on"+e,h),t[yt]=t[yt]||{},t[yt][r]=h}function qi(t,e,i,n,r){r=r||e+u(i)+(n?"_"+u(n):"");var h=t[yt]&&t[yt][r];if(!h)return this;!T.touchNative&&T.pointer&&e.indexOf("touch")===0?Ts(t,e,h):T.touch&&e==="dblclick"?Is(t,h):"removeEventListener"in t?t.removeEventListener(Fi[e]||e,h,!1):t.detachEvent("on"+e,h),t[yt][r]=null}function Rt(t){return t.stopPropagation?t.stopPropagation():t.originalEvent?t.originalEvent._stopped=!0:t.cancelBubble=!0,this}function Vi(t){return Ui(t,"wheel",Rt),this}function be(t){return C(t,"mousedown touchstart dblclick contextmenu",Rt),t._leaflet_disable_click=!0,this}function Q(t){return t.preventDefault?t.preventDefault():t.returnValue=!1,this}function Nt(t){return Q(t),Rt(t),this}function go(t){if(t.composedPath)return t.composedPath();for(var e=[],i=t.target;i;)e.push(i),i=i.parentNode;return e}function vo(t,e){if(!e)return new A(t.clientX,t.clientY);var i=Wi(e),n=i.boundingClientRect;return new A((t.clientX-n.left)/i.x-e.clientLeft,(t.clientY-n.top)/i.y-e.clientTop)}var Rs=T.linux&&T.chrome?window.devicePixelRatio:T.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function yo(t){return T.edge?t.wheelDeltaY/2:t.deltaY&&t.deltaMode===0?-t.deltaY/Rs:t.deltaY&&t.deltaMode===1?-t.deltaY*20:t.deltaY&&t.deltaMode===2?-t.deltaY*60:t.deltaX||t.deltaZ?0:t.wheelDelta?(t.wheelDeltaY||t.wheelDelta)/2:t.detail&&Math.abs(t.detail)<32765?-t.detail*20:t.detail?t.detail/-32765*60:0}function ji(t,e){var i=e.relatedTarget;if(!i)return!0;try{for(;i&&i!==t;)i=i.parentNode}catch{return!1}return i!==t}var Ns={__proto__:null,on:C,off:W,stopPropagation:Rt,disableScrollPropagation:Vi,disableClickPropagation:be,preventDefault:Q,stop:Nt,getPropagationPath:go,getMousePosition:vo,getWheelDelta:yo,isExternalTarget:ji,addListener:C,removeListener:W},bo=de.extend({run:function(t,e,i,n){this.stop(),this._el=t,this._inProgress=!0,this._duration=i||.25,this._easeOutPower=1/Math.max(n||.5,.2),this._startPos=Zt(t),this._offset=e.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=nt(this._animate,this),this._step()},_step:function(t){var e=+new Date-this._startTime,i=this._duration*1e3;e<i?this._runFrame(this._easeOut(e/i),t):(this._runFrame(1),this._complete())},_runFrame:function(t,e){var i=this._startPos.add(this._offset.multiplyBy(t));e&&i._round(),K(this._el,i),this.fire("step")},_complete:function(){ct(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(t){return 1-Math.pow(1-t,this._easeOutPower)}}),Z=de.extend({options:{crs:Ti,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(t,e){e=$(this,e),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(t),this._initLayout(),this._onResize=c(this._onResize,this),this._initEvents(),e.maxBounds&&this.setMaxBounds(e.maxBounds),e.zoom!==void 0&&(this._zoom=this._limitZoom(e.zoom)),e.center&&e.zoom!==void 0&&this.setView(B(e.center),e.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=me&&T.any3d&&!T.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),C(this._proxy,po,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(t,e,i){if(e=e===void 0?this._zoom:this._limitZoom(e),t=this._limitCenter(B(t),e,this.options.maxBounds),i=i||{},this._stop(),this._loaded&&!i.reset&&i!==!0){i.animate!==void 0&&(i.zoom=o({animate:i.animate},i.zoom),i.pan=o({animate:i.animate,duration:i.duration},i.pan));var n=this._zoom!==e?this._tryAnimatedZoom&&this._tryAnimatedZoom(t,e,i.zoom):this._tryAnimatedPan(t,i.pan);if(n)return clearTimeout(this._sizeTimer),this}return this._resetView(t,e,i.pan&&i.pan.noMoveStart),this},setZoom:function(t,e){return this._loaded?this.setView(this.getCenter(),t,{zoom:e}):(this._zoom=t,this)},zoomIn:function(t,e){return t=t||(T.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+t,e)},zoomOut:function(t,e){return t=t||(T.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-t,e)},setZoomAround:function(t,e,i){var n=this.getZoomScale(e),r=this.getSize().divideBy(2),h=t instanceof A?t:this.latLngToContainerPoint(t),d=h.subtract(r).multiplyBy(1-1/n),f=this.containerPointToLatLng(r.add(d));return this.setView(f,e,{zoom:i})},_getBoundsCenterZoom:function(t,e){e=e||{},t=t.getBounds?t.getBounds():G(t);var i=E(e.paddingTopLeft||e.padding||[0,0]),n=E(e.paddingBottomRight||e.padding||[0,0]),r=this.getBoundsZoom(t,!1,i.add(n));if(r=typeof e.maxZoom=="number"?Math.min(e.maxZoom,r):r,r===1/0)return{center:t.getCenter(),zoom:r};var h=n.subtract(i).divideBy(2),d=this.project(t.getSouthWest(),r),f=this.project(t.getNorthEast(),r),m=this.unproject(d.add(f).divideBy(2).add(h),r);return{center:m,zoom:r}},fitBounds:function(t,e){if(t=G(t),!t.isValid())throw new Error("Bounds are not valid.");var i=this._getBoundsCenterZoom(t,e);return this.setView(i.center,i.zoom,e)},fitWorld:function(t){return this.fitBounds([[-90,-180],[90,180]],t)},panTo:function(t,e){return this.setView(t,this._zoom,{pan:e})},panBy:function(t,e){if(t=E(t).round(),e=e||{},!t.x&&!t.y)return this.fire("moveend");if(e.animate!==!0&&!this.getSize().contains(t))return this._resetView(this.unproject(this.project(this.getCenter()).add(t)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new bo,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),e.noMoveStart||this.fire("movestart"),e.animate!==!1){O(this._mapPane,"leaflet-pan-anim");var i=this._getMapPanePos().subtract(t).round();this._panAnim.run(this._mapPane,i,e.duration||.25,e.easeLinearity)}else this._rawPanBy(t),this.fire("move").fire("moveend");return this},flyTo:function(t,e,i){if(i=i||{},i.animate===!1||!T.any3d)return this.setView(t,e,i);this._stop();var n=this.project(this.getCenter()),r=this.project(t),h=this.getSize(),d=this._zoom;t=B(t),e=e===void 0?d:e;var f=Math.max(h.x,h.y),m=f*this.getZoomScale(d,e),y=r.distanceTo(n)||1,P=1.42,S=P*P;function I(Y){var ri=Y?-1:1,Ta=Y?m:f,Sa=m*m-f*f+ri*S*S*y*y,ka=2*Ta*S*y,rn=Sa/ka,tr=Math.sqrt(rn*rn+1)-rn,za=tr<1e-9?-18:Math.log(tr);return za}function et(Y){return(Math.exp(Y)-Math.exp(-Y))/2}function X(Y){return(Math.exp(Y)+Math.exp(-Y))/2}function pt(Y){return et(Y)/X(Y)}var st=I(0);function ee(Y){return f*(X(st)/X(st+P*Y))}function Pa(Y){return f*(X(st)*pt(st+P*Y)-et(st))/S}function $a(Y){return 1-Math.pow(1-Y,1.5)}var La=Date.now(),Xo=(I(1)-st)/P,Ma=i.duration?1e3*i.duration:1e3*Xo*.8;function Qo(){var Y=(Date.now()-La)/Ma,ri=$a(Y)*Xo;Y<=1?(this._flyToFrame=nt(Qo,this),this._move(this.unproject(n.add(r.subtract(n).multiplyBy(Pa(ri)/y)),d),this.getScaleZoom(f/ee(ri),d),{flyTo:!0})):this._move(t,e)._moveEnd(!0)}return this._moveStart(!0,i.noMoveStart),Qo.call(this),this},flyToBounds:function(t,e){var i=this._getBoundsCenterZoom(t,e);return this.flyTo(i.center,i.zoom,e)},setMaxBounds:function(t){return t=G(t),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),t.isValid()?(this.options.maxBounds=t,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(t){var e=this.options.minZoom;return this.options.minZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(t):this},setMaxZoom:function(t){var e=this.options.maxZoom;return this.options.maxZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(t):this},panInsideBounds:function(t,e){this._enforcingBounds=!0;var i=this.getCenter(),n=this._limitCenter(i,this._zoom,G(t));return i.equals(n)||this.panTo(n,e),this._enforcingBounds=!1,this},panInside:function(t,e){e=e||{};var i=E(e.paddingTopLeft||e.padding||[0,0]),n=E(e.paddingBottomRight||e.padding||[0,0]),r=this.project(this.getCenter()),h=this.project(t),d=this.getPixelBounds(),f=ot([d.min.add(i),d.max.subtract(n)]),m=f.getSize();if(!f.contains(h)){this._enforcingBounds=!0;var y=h.subtract(f.getCenter()),P=f.extend(h).getSize().subtract(m);r.x+=y.x<0?-P.x:P.x,r.y+=y.y<0?-P.y:P.y,this.panTo(this.unproject(r),e),this._enforcingBounds=!1}return this},invalidateSize:function(t){if(!this._loaded)return this;t=o({animate:!1,pan:!0},t===!0?{animate:!0}:t);var e=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var i=this.getSize(),n=e.divideBy(2).round(),r=i.divideBy(2).round(),h=n.subtract(r);return!h.x&&!h.y?this:(t.animate&&t.pan?this.panBy(h):(t.pan&&this._rawPanBy(h),this.fire("move"),t.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(c(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:e,newSize:i}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(t){if(t=this._locateOptions=o({timeout:1e4,watch:!1},t),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var e=c(this._handleGeolocationResponse,this),i=c(this._handleGeolocationError,this);return t.watch?this._locationWatchId=navigator.geolocation.watchPosition(e,i,t):navigator.geolocation.getCurrentPosition(e,i,t),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(t){if(this._container._leaflet_id){var e=t.code,i=t.message||(e===1?"permission denied":e===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:e,message:"Geolocation error: "+i+"."})}},_handleGeolocationResponse:function(t){if(this._container._leaflet_id){var e=t.coords.latitude,i=t.coords.longitude,n=new D(e,i),r=n.toBounds(t.coords.accuracy*2),h=this._locateOptions;if(h.setView){var d=this.getBoundsZoom(r);this.setView(n,h.maxZoom?Math.min(d,h.maxZoom):d)}var f={latlng:n,bounds:r,timestamp:t.timestamp};for(var m in t.coords)typeof t.coords[m]=="number"&&(f[m]=t.coords[m]);this.fire("locationfound",f)}},addHandler:function(t,e){if(!e)return this;var i=this[t]=new e(this);return this._handlers.push(i),this.options[t]&&i.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),q(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(ct(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var t;for(t in this._layers)this._layers[t].remove();for(t in this._panes)q(this._panes[t]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(t,e){var i="leaflet-pane"+(t?" leaflet-"+t.replace("Pane","")+"-pane":""),n=R("div",i,e||this._mapPane);return t&&(this._panes[t]=n),n},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var t=this.getPixelBounds(),e=this.unproject(t.getBottomLeft()),i=this.unproject(t.getTopRight());return new rt(e,i)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(t,e,i){t=G(t),i=E(i||[0,0]);var n=this.getZoom()||0,r=this.getMinZoom(),h=this.getMaxZoom(),d=t.getNorthWest(),f=t.getSouthEast(),m=this.getSize().subtract(i),y=ot(this.project(f,n),this.project(d,n)).getSize(),P=T.any3d?this.options.zoomSnap:1,S=m.x/y.x,I=m.y/y.y,et=e?Math.max(S,I):Math.min(S,I);return n=this.getScaleZoom(et,n),P&&(n=Math.round(n/(P/100))*(P/100),n=e?Math.ceil(n/P)*P:Math.floor(n/P)*P),Math.max(r,Math.min(h,n))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new A(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(t,e){var i=this._getTopLeftPoint(t,e);return new U(i,i.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(t){return this.options.crs.getProjectedBounds(t===void 0?this.getZoom():t)},getPane:function(t){return typeof t=="string"?this._panes[t]:t},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(t,e){var i=this.options.crs;return e=e===void 0?this._zoom:e,i.scale(t)/i.scale(e)},getScaleZoom:function(t,e){var i=this.options.crs;e=e===void 0?this._zoom:e;var n=i.zoom(t*i.scale(e));return isNaN(n)?1/0:n},project:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.latLngToPoint(B(t),e)},unproject:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.pointToLatLng(E(t),e)},layerPointToLatLng:function(t){var e=E(t).add(this.getPixelOrigin());return this.unproject(e)},latLngToLayerPoint:function(t){var e=this.project(B(t))._round();return e._subtract(this.getPixelOrigin())},wrapLatLng:function(t){return this.options.crs.wrapLatLng(B(t))},wrapLatLngBounds:function(t){return this.options.crs.wrapLatLngBounds(G(t))},distance:function(t,e){return this.options.crs.distance(B(t),B(e))},containerPointToLayerPoint:function(t){return E(t).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(t){return E(t).add(this._getMapPanePos())},containerPointToLatLng:function(t){var e=this.containerPointToLayerPoint(E(t));return this.layerPointToLatLng(e)},latLngToContainerPoint:function(t){return this.layerPointToContainerPoint(this.latLngToLayerPoint(B(t)))},mouseEventToContainerPoint:function(t){return vo(t,this._container)},mouseEventToLayerPoint:function(t){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(t))},mouseEventToLatLng:function(t){return this.layerPointToLatLng(this.mouseEventToLayerPoint(t))},_initContainer:function(t){var e=this._container=fo(t);if(e){if(e._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");C(e,"scroll",this._onScroll,this),this._containerId=u(e)},_initLayout:function(){var t=this._container;this._fadeAnimated=this.options.fadeAnimation&&T.any3d,O(t,"leaflet-container"+(T.touch?" leaflet-touch":"")+(T.retina?" leaflet-retina":"")+(T.ielt9?" leaflet-oldie":"")+(T.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var e=_e(t,"position");e!=="absolute"&&e!=="relative"&&e!=="fixed"&&e!=="sticky"&&(t.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var t=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),K(this._mapPane,new A(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(O(t.markerPane,"leaflet-zoom-hide"),O(t.shadowPane,"leaflet-zoom-hide"))},_resetView:function(t,e,i){K(this._mapPane,new A(0,0));var n=!this._loaded;this._loaded=!0,e=this._limitZoom(e),this.fire("viewprereset");var r=this._zoom!==e;this._moveStart(r,i)._move(t,e)._moveEnd(r),this.fire("viewreset"),n&&this.fire("load")},_moveStart:function(t,e){return t&&this.fire("zoomstart"),e||this.fire("movestart"),this},_move:function(t,e,i,n){e===void 0&&(e=this._zoom);var r=this._zoom!==e;return this._zoom=e,this._lastCenter=t,this._pixelOrigin=this._getNewPixelOrigin(t),n?i&&i.pinch&&this.fire("zoom",i):((r||i&&i.pinch)&&this.fire("zoom",i),this.fire("move",i)),this},_moveEnd:function(t){return t&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return ct(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(t){K(this._mapPane,this._getMapPanePos().subtract(t))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(t){this._targets={},this._targets[u(this._container)]=this;var e=t?W:C;e(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&e(window,"resize",this._onResize,this),T.any3d&&this.options.transform3DLimit&&(t?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){ct(this._resizeRequest),this._resizeRequest=nt(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var t=this._getMapPanePos();Math.max(Math.abs(t.x),Math.abs(t.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(t,e){for(var i=[],n,r=e==="mouseout"||e==="mouseover",h=t.target||t.srcElement,d=!1;h;){if(n=this._targets[u(h)],n&&(e==="click"||e==="preclick")&&this._draggableMoved(n)){d=!0;break}if(n&&n.listens(e,!0)&&(r&&!ji(h,t)||(i.push(n),r))||h===this._container)break;h=h.parentNode}return!i.length&&!d&&!r&&this.listens(e,!0)&&(i=[this]),i},_isClickDisabled:function(t){for(;t&&t!==this._container;){if(t._leaflet_disable_click)return!0;t=t.parentNode}},_handleDOMEvent:function(t){var e=t.target||t.srcElement;if(!(!this._loaded||e._leaflet_disable_events||t.type==="click"&&this._isClickDisabled(e))){var i=t.type;i==="mousedown"&&Hi(e),this._fireDOMEvent(t,i)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(t,e,i){if(t.type==="click"){var n=o({},t);n.type="preclick",this._fireDOMEvent(n,n.type,i)}var r=this._findEventTargets(t,e);if(i){for(var h=[],d=0;d<i.length;d++)i[d].listens(e,!0)&&h.push(i[d]);r=h.concat(r)}if(r.length){e==="contextmenu"&&Q(t);var f=r[0],m={originalEvent:t};if(t.type!=="keypress"&&t.type!=="keydown"&&t.type!=="keyup"){var y=f.getLatLng&&(!f._radius||f._radius<=10);m.containerPoint=y?this.latLngToContainerPoint(f.getLatLng()):this.mouseEventToContainerPoint(t),m.layerPoint=this.containerPointToLayerPoint(m.containerPoint),m.latlng=y?f.getLatLng():this.layerPointToLatLng(m.layerPoint)}for(d=0;d<r.length;d++)if(r[d].fire(e,m,!0),m.originalEvent._stopped||r[d].options.bubblingMouseEvents===!1&&he(this._mouseEvents,e)!==-1)return}},_draggableMoved:function(t){return t=t.dragging&&t.dragging.enabled()?t:this,t.dragging&&t.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var t=0,e=this._handlers.length;t<e;t++)this._handlers[t].disable()},whenReady:function(t,e){return this._loaded?t.call(e||this,{target:this}):this.on("load",t,e),this},_getMapPanePos:function(){return Zt(this._mapPane)||new A(0,0)},_moved:function(){var t=this._getMapPanePos();return t&&!t.equals([0,0])},_getTopLeftPoint:function(t,e){var i=t&&e!==void 0?this._getNewPixelOrigin(t,e):this.getPixelOrigin();return i.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(t,e){var i=this.getSize()._divideBy(2);return this.project(t,e)._subtract(i)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return this.project(t,e)._subtract(n)},_latLngBoundsToNewLayerBounds:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return ot([this.project(t.getSouthWest(),e)._subtract(n),this.project(t.getNorthWest(),e)._subtract(n),this.project(t.getSouthEast(),e)._subtract(n),this.project(t.getNorthEast(),e)._subtract(n)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(t){return this.latLngToLayerPoint(t).subtract(this._getCenterLayerPoint())},_limitCenter:function(t,e,i){if(!i)return t;var n=this.project(t,e),r=this.getSize().divideBy(2),h=new U(n.subtract(r),n.add(r)),d=this._getBoundsOffset(h,i,e);return Math.abs(d.x)<=1&&Math.abs(d.y)<=1?t:this.unproject(n.add(d),e)},_limitOffset:function(t,e){if(!e)return t;var i=this.getPixelBounds(),n=new U(i.min.add(t),i.max.add(t));return t.add(this._getBoundsOffset(n,e))},_getBoundsOffset:function(t,e,i){var n=ot(this.project(e.getNorthEast(),i),this.project(e.getSouthWest(),i)),r=n.min.subtract(t.min),h=n.max.subtract(t.max),d=this._rebound(r.x,-h.x),f=this._rebound(r.y,-h.y);return new A(d,f)},_rebound:function(t,e){return t+e>0?Math.round(t-e)/2:Math.max(0,Math.ceil(t))-Math.max(0,Math.floor(e))},_limitZoom:function(t){var e=this.getMinZoom(),i=this.getMaxZoom(),n=T.any3d?this.options.zoomSnap:1;return n&&(t=Math.round(t/n)*n),Math.max(e,Math.min(i,t))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){j(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(t,e){var i=this._getCenterOffset(t)._trunc();return(e&&e.animate)!==!0&&!this.getSize().contains(i)?!1:(this.panBy(i,e),!0)},_createAnimProxy:function(){var t=this._proxy=R("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(t),this.on("zoomanim",function(e){var i=Oi,n=this._proxy.style[i];Bt(this._proxy,this.project(e.center,e.zoom),this.getZoomScale(e.zoom,1)),n===this._proxy.style[i]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){q(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var t=this.getCenter(),e=this.getZoom();Bt(this._proxy,this.project(t,e),this.getZoomScale(e,1))},_catchTransitionEnd:function(t){this._animatingZoom&&t.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(t,e,i){if(this._animatingZoom)return!0;if(i=i||{},!this._zoomAnimated||i.animate===!1||this._nothingToAnimate()||Math.abs(e-this._zoom)>this.options.zoomAnimationThreshold)return!1;var n=this.getZoomScale(e),r=this._getCenterOffset(t)._divideBy(1-1/n);return i.animate!==!0&&!this.getSize().contains(r)?!1:(nt(function(){this._moveStart(!0,i.noMoveStart||!1)._animateZoom(t,e,!0)},this),!0)},_animateZoom:function(t,e,i,n){this._mapPane&&(i&&(this._animatingZoom=!0,this._animateToCenter=t,this._animateToZoom=e,O(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:t,zoom:e,noUpdate:n}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(c(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&j(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Ds(t,e){return new Z(t,e)}var ft=xt.extend({options:{position:"topright"},initialize:function(t){$(this,t)},getPosition:function(){return this.options.position},setPosition:function(t){var e=this._map;return e&&e.removeControl(this),this.options.position=t,e&&e.addControl(this),this},getContainer:function(){return this._container},addTo:function(t){this.remove(),this._map=t;var e=this._container=this.onAdd(t),i=this.getPosition(),n=t._controlCorners[i];return O(e,"leaflet-control"),i.indexOf("bottom")!==-1?n.insertBefore(e,n.firstChild):n.appendChild(e),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(q(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(t){this._map&&t&&t.screenX>0&&t.screenY>0&&this._map.getContainer().focus()}}),we=function(t){return new ft(t)};Z.include({addControl:function(t){return t.addTo(this),this},removeControl:function(t){return t.remove(),this},_initControlPos:function(){var t=this._controlCorners={},e="leaflet-",i=this._controlContainer=R("div",e+"control-container",this._container);function n(r,h){var d=e+r+" "+e+h;t[r+h]=R("div",d,i)}n("top","left"),n("top","right"),n("bottom","left"),n("bottom","right")},_clearControlPos:function(){for(var t in this._controlCorners)q(this._controlCorners[t]);q(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var wo=ft.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(t,e,i,n){return i<n?-1:n<i?1:0}},initialize:function(t,e,i){$(this,i),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var n in t)this._addLayer(t[n],n);for(n in e)this._addLayer(e[n],n,!0)},onAdd:function(t){this._initLayout(),this._update(),this._map=t,t.on("zoomend",this._checkDisabledLayers,this);for(var e=0;e<this._layers.length;e++)this._layers[e].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(t){return ft.prototype.addTo.call(this,t),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var t=0;t<this._layers.length;t++)this._layers[t].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(t,e){return this._addLayer(t,e),this._map?this._update():this},addOverlay:function(t,e){return this._addLayer(t,e,!0),this._map?this._update():this},removeLayer:function(t){t.off("add remove",this._onLayerChange,this);var e=this._getLayer(u(t));return e&&this._layers.splice(this._layers.indexOf(e),1),this._map?this._update():this},expand:function(){O(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var t=this._map.getSize().y-(this._container.offsetTop+50);return t<this._section.clientHeight?(O(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=t+"px"):j(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return j(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var t="leaflet-control-layers",e=this._container=R("div",t),i=this.options.collapsed;e.setAttribute("aria-haspopup",!0),be(e),Vi(e);var n=this._section=R("section",t+"-list");i&&(this._map.on("click",this.collapse,this),C(e,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var r=this._layersLink=R("a",t+"-toggle",e);r.href="#",r.title="Layers",r.setAttribute("role","button"),C(r,{keydown:function(h){h.keyCode===13&&this._expandSafely()},click:function(h){Q(h),this._expandSafely()}},this),i||this.expand(),this._baseLayersList=R("div",t+"-base",n),this._separator=R("div",t+"-separator",n),this._overlaysList=R("div",t+"-overlays",n),e.appendChild(n)},_getLayer:function(t){for(var e=0;e<this._layers.length;e++)if(this._layers[e]&&u(this._layers[e].layer)===t)return this._layers[e]},_addLayer:function(t,e,i){this._map&&t.on("add remove",this._onLayerChange,this),this._layers.push({layer:t,name:e,overlay:i}),this.options.sortLayers&&this._layers.sort(c(function(n,r){return this.options.sortFunction(n.layer,r.layer,n.name,r.name)},this)),this.options.autoZIndex&&t.setZIndex&&(this._lastZIndex++,t.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Fe(this._baseLayersList),Fe(this._overlaysList),this._layerControlInputs=[];var t,e,i,n,r=0;for(i=0;i<this._layers.length;i++)n=this._layers[i],this._addItem(n),e=e||n.overlay,t=t||!n.overlay,r+=n.overlay?0:1;return this.options.hideSingleBase&&(t=t&&r>1,this._baseLayersList.style.display=t?"":"none"),this._separator.style.display=e&&t?"":"none",this},_onLayerChange:function(t){this._handlingClick||this._update();var e=this._getLayer(u(t.target)),i=e.overlay?t.type==="add"?"overlayadd":"overlayremove":t.type==="add"?"baselayerchange":null;i&&this._map.fire(i,e)},_createRadioElement:function(t,e){var i='<input type="radio" class="leaflet-control-layers-selector" name="'+t+'"'+(e?' checked="checked"':"")+"/>",n=document.createElement("div");return n.innerHTML=i,n.firstChild},_addItem:function(t){var e=document.createElement("label"),i=this._map.hasLayer(t.layer),n;t.overlay?(n=document.createElement("input"),n.type="checkbox",n.className="leaflet-control-layers-selector",n.defaultChecked=i):n=this._createRadioElement("leaflet-base-layers_"+u(this),i),this._layerControlInputs.push(n),n.layerId=u(t.layer),C(n,"click",this._onInputClick,this);var r=document.createElement("span");r.innerHTML=" "+t.name;var h=document.createElement("span");e.appendChild(h),h.appendChild(n),h.appendChild(r);var d=t.overlay?this._overlaysList:this._baseLayersList;return d.appendChild(e),this._checkDisabledLayers(),e},_onInputClick:function(){if(!this._preventClick){var t=this._layerControlInputs,e,i,n=[],r=[];this._handlingClick=!0;for(var h=t.length-1;h>=0;h--)e=t[h],i=this._getLayer(e.layerId).layer,e.checked?n.push(i):e.checked||r.push(i);for(h=0;h<r.length;h++)this._map.hasLayer(r[h])&&this._map.removeLayer(r[h]);for(h=0;h<n.length;h++)this._map.hasLayer(n[h])||this._map.addLayer(n[h]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var t=this._layerControlInputs,e,i,n=this._map.getZoom(),r=t.length-1;r>=0;r--)e=t[r],i=this._getLayer(e.layerId).layer,e.disabled=i.options.minZoom!==void 0&&n<i.options.minZoom||i.options.maxZoom!==void 0&&n>i.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var t=this._section;this._preventClick=!0,C(t,"click",Q),this.expand();var e=this;setTimeout(function(){W(t,"click",Q),e._preventClick=!1})}}),Hs=function(t,e,i){return new wo(t,e,i)},Gi=ft.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(t){var e="leaflet-control-zoom",i=R("div",e+" leaflet-bar"),n=this.options;return this._zoomInButton=this._createButton(n.zoomInText,n.zoomInTitle,e+"-in",i,this._zoomIn),this._zoomOutButton=this._createButton(n.zoomOutText,n.zoomOutTitle,e+"-out",i,this._zoomOut),this._updateDisabled(),t.on("zoomend zoomlevelschange",this._updateDisabled,this),i},onRemove:function(t){t.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(t){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(t.shiftKey?3:1))},_zoomOut:function(t){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(t.shiftKey?3:1))},_createButton:function(t,e,i,n,r){var h=R("a",i,n);return h.innerHTML=t,h.href="#",h.title=e,h.setAttribute("role","button"),h.setAttribute("aria-label",e),be(h),C(h,"click",Nt),C(h,"click",r,this),C(h,"click",this._refocusOnMap,this),h},_updateDisabled:function(){var t=this._map,e="leaflet-disabled";j(this._zoomInButton,e),j(this._zoomOutButton,e),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||t._zoom===t.getMinZoom())&&(O(this._zoomOutButton,e),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||t._zoom===t.getMaxZoom())&&(O(this._zoomInButton,e),this._zoomInButton.setAttribute("aria-disabled","true"))}});Z.mergeOptions({zoomControl:!0}),Z.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new Gi,this.addControl(this.zoomControl))});var Ws=function(t){return new Gi(t)},xo=ft.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(t){var e="leaflet-control-scale",i=R("div",e),n=this.options;return this._addScales(n,e+"-line",i),t.on(n.updateWhenIdle?"moveend":"move",this._update,this),t.whenReady(this._update,this),i},onRemove:function(t){t.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(t,e,i){t.metric&&(this._mScale=R("div",e,i)),t.imperial&&(this._iScale=R("div",e,i))},_update:function(){var t=this._map,e=t.getSize().y/2,i=t.distance(t.containerPointToLatLng([0,e]),t.containerPointToLatLng([this.options.maxWidth,e]));this._updateScales(i)},_updateScales:function(t){this.options.metric&&t&&this._updateMetric(t),this.options.imperial&&t&&this._updateImperial(t)},_updateMetric:function(t){var e=this._getRoundNum(t),i=e<1e3?e+" m":e/1e3+" km";this._updateScale(this._mScale,i,e/t)},_updateImperial:function(t){var e=t*3.2808399,i,n,r;e>5280?(i=e/5280,n=this._getRoundNum(i),this._updateScale(this._iScale,n+" mi",n/i)):(r=this._getRoundNum(e),this._updateScale(this._iScale,r+" ft",r/e))},_updateScale:function(t,e,i){t.style.width=Math.round(this.options.maxWidth*i)+"px",t.innerHTML=e},_getRoundNum:function(t){var e=Math.pow(10,(Math.floor(t)+"").length-1),i=t/e;return i=i>=10?10:i>=5?5:i>=3?3:i>=2?2:1,e*i}}),Fs=function(t){return new xo(t)},Us='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',Ki=ft.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(T.inlineSvg?Us+" ":"")+"Leaflet</a>"},initialize:function(t){$(this,t),this._attributions={}},onAdd:function(t){t.attributionControl=this,this._container=R("div","leaflet-control-attribution"),be(this._container);for(var e in t._layers)t._layers[e].getAttribution&&this.addAttribution(t._layers[e].getAttribution());return this._update(),t.on("layeradd",this._addAttribution,this),this._container},onRemove:function(t){t.off("layeradd",this._addAttribution,this)},_addAttribution:function(t){t.layer.getAttribution&&(this.addAttribution(t.layer.getAttribution()),t.layer.once("remove",function(){this.removeAttribution(t.layer.getAttribution())},this))},setPrefix:function(t){return this.options.prefix=t,this._update(),this},addAttribution:function(t){return t?(this._attributions[t]||(this._attributions[t]=0),this._attributions[t]++,this._update(),this):this},removeAttribution:function(t){return t?(this._attributions[t]&&(this._attributions[t]--,this._update()),this):this},_update:function(){if(this._map){var t=[];for(var e in this._attributions)this._attributions[e]&&t.push(e);var i=[];this.options.prefix&&i.push(this.options.prefix),t.length&&i.push(t.join(", ")),this._container.innerHTML=i.join(' <span aria-hidden="true">|</span> ')}}});Z.mergeOptions({attributionControl:!0}),Z.addInitHook(function(){this.options.attributionControl&&new Ki().addTo(this)});var qs=function(t){return new Ki(t)};ft.Layers=wo,ft.Zoom=Gi,ft.Scale=xo,ft.Attribution=Ki,we.layers=Hs,we.zoom=Ws,we.scale=Fs,we.attribution=qs;var bt=xt.extend({initialize:function(t){this._map=t},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});bt.addTo=function(t,e){return t.addHandler(e,this),this};var Vs={Events:lt},Po=T.touch?"touchstart mousedown":"mousedown",Et=de.extend({options:{clickTolerance:3},initialize:function(t,e,i,n){$(this,n),this._element=t,this._dragStartTarget=e||t,this._preventOutline=i},enable:function(){this._enabled||(C(this._dragStartTarget,Po,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Et._dragging===this&&this.finishDrag(!0),W(this._dragStartTarget,Po,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(t){if(this._enabled&&(this._moved=!1,!Ii(this._element,"leaflet-zoom-anim"))){if(t.touches&&t.touches.length!==1){Et._dragging===this&&this.finishDrag();return}if(!(Et._dragging||t.shiftKey||t.which!==1&&t.button!==1&&!t.touches)&&(Et._dragging=this,this._preventOutline&&Hi(this._element),Ri(),ge(),!this._moving)){this.fire("down");var e=t.touches?t.touches[0]:t,i=mo(this._element);this._startPoint=new A(e.clientX,e.clientY),this._startPos=Zt(this._element),this._parentScale=Wi(i);var n=t.type==="mousedown";C(document,n?"mousemove":"touchmove",this._onMove,this),C(document,n?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(t){if(this._enabled){if(t.touches&&t.touches.length>1){this._moved=!0;return}var e=t.touches&&t.touches.length===1?t.touches[0]:t,i=new A(e.clientX,e.clientY)._subtract(this._startPoint);!i.x&&!i.y||Math.abs(i.x)+Math.abs(i.y)<this.options.clickTolerance||(i.x/=this._parentScale.x,i.y/=this._parentScale.y,Q(t),this._moved||(this.fire("dragstart"),this._moved=!0,O(document.body,"leaflet-dragging"),this._lastTarget=t.target||t.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),O(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(i),this._moving=!0,this._lastEvent=t,this._updatePosition())}},_updatePosition:function(){var t={originalEvent:this._lastEvent};this.fire("predrag",t),K(this._element,this._newPos),this.fire("drag",t)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(t){j(document.body,"leaflet-dragging"),this._lastTarget&&(j(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),W(document,"mousemove touchmove",this._onMove,this),W(document,"mouseup touchend touchcancel",this._onUp,this),Ni(),ve();var e=this._moved&&this._moving;this._moving=!1,Et._dragging=!1,e&&this.fire("dragend",{noInertia:t,distance:this._newPos.distanceTo(this._startPos)})}});function $o(t,e,i){var n,r=[1,4,2,8],h,d,f,m,y,P,S,I;for(h=0,P=t.length;h<P;h++)t[h]._code=Dt(t[h],e);for(f=0;f<4;f++){for(S=r[f],n=[],h=0,P=t.length,d=P-1;h<P;d=h++)m=t[h],y=t[d],m._code&S?y._code&S||(I=Ge(y,m,S,e,i),I._code=Dt(I,e),n.push(I)):(y._code&S&&(I=Ge(y,m,S,e,i),I._code=Dt(I,e),n.push(I)),n.push(m));t=n}return t}function Lo(t,e){var i,n,r,h,d,f,m,y,P;if(!t||t.length===0)throw new Error("latlngs not passed");dt(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var S=B([0,0]),I=G(t),et=I.getNorthWest().distanceTo(I.getSouthWest())*I.getNorthEast().distanceTo(I.getNorthWest());et<1700&&(S=Yi(t));var X=t.length,pt=[];for(i=0;i<X;i++){var st=B(t[i]);pt.push(e.project(B([st.lat-S.lat,st.lng-S.lng])))}for(f=m=y=0,i=0,n=X-1;i<X;n=i++)r=pt[i],h=pt[n],d=r.y*h.x-h.y*r.x,m+=(r.x+h.x)*d,y+=(r.y+h.y)*d,f+=d*3;f===0?P=pt[0]:P=[m/f,y/f];var ee=e.unproject(E(P));return B([ee.lat+S.lat,ee.lng+S.lng])}function Yi(t){for(var e=0,i=0,n=0,r=0;r<t.length;r++){var h=B(t[r]);e+=h.lat,i+=h.lng,n++}return B([e/n,i/n])}var js={__proto__:null,clipPolygon:$o,polygonCenter:Lo,centroid:Yi};function Mo(t,e){if(!e||!t.length)return t.slice();var i=e*e;return t=Ys(t,i),t=Ks(t,i),t}function To(t,e,i){return Math.sqrt(xe(t,e,i,!0))}function Gs(t,e,i){return xe(t,e,i)}function Ks(t,e){var i=t.length,n=typeof Uint8Array<"u"?Uint8Array:Array,r=new n(i);r[0]=r[i-1]=1,Ji(t,r,e,0,i-1);var h,d=[];for(h=0;h<i;h++)r[h]&&d.push(t[h]);return d}function Ji(t,e,i,n,r){var h=0,d,f,m;for(f=n+1;f<=r-1;f++)m=xe(t[f],t[n],t[r],!0),m>h&&(d=f,h=m);h>i&&(e[d]=1,Ji(t,e,i,n,d),Ji(t,e,i,d,r))}function Ys(t,e){for(var i=[t[0]],n=1,r=0,h=t.length;n<h;n++)Js(t[n],t[r])>e&&(i.push(t[n]),r=n);return r<h-1&&i.push(t[h-1]),i}var So;function ko(t,e,i,n,r){var h=n?So:Dt(t,i),d=Dt(e,i),f,m,y;for(So=d;;){if(!(h|d))return[t,e];if(h&d)return!1;f=h||d,m=Ge(t,e,f,i,r),y=Dt(m,i),f===h?(t=m,h=y):(e=m,d=y)}}function Ge(t,e,i,n,r){var h=e.x-t.x,d=e.y-t.y,f=n.min,m=n.max,y,P;return i&8?(y=t.x+h*(m.y-t.y)/d,P=m.y):i&4?(y=t.x+h*(f.y-t.y)/d,P=f.y):i&2?(y=m.x,P=t.y+d*(m.x-t.x)/h):i&1&&(y=f.x,P=t.y+d*(f.x-t.x)/h),new A(y,P,r)}function Dt(t,e){var i=0;return t.x<e.min.x?i|=1:t.x>e.max.x&&(i|=2),t.y<e.min.y?i|=4:t.y>e.max.y&&(i|=8),i}function Js(t,e){var i=e.x-t.x,n=e.y-t.y;return i*i+n*n}function xe(t,e,i,n){var r=e.x,h=e.y,d=i.x-r,f=i.y-h,m=d*d+f*f,y;return m>0&&(y=((t.x-r)*d+(t.y-h)*f)/m,y>1?(r=i.x,h=i.y):y>0&&(r+=d*y,h+=f*y)),d=t.x-r,f=t.y-h,n?d*d+f*f:new A(r,h)}function dt(t){return!F(t[0])||typeof t[0][0]!="object"&&typeof t[0][0]<"u"}function zo(t){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),dt(t)}function Eo(t,e){var i,n,r,h,d,f,m,y;if(!t||t.length===0)throw new Error("latlngs not passed");dt(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var P=B([0,0]),S=G(t),I=S.getNorthWest().distanceTo(S.getSouthWest())*S.getNorthEast().distanceTo(S.getNorthWest());I<1700&&(P=Yi(t));var et=t.length,X=[];for(i=0;i<et;i++){var pt=B(t[i]);X.push(e.project(B([pt.lat-P.lat,pt.lng-P.lng])))}for(i=0,n=0;i<et-1;i++)n+=X[i].distanceTo(X[i+1])/2;if(n===0)y=X[0];else for(i=0,h=0;i<et-1;i++)if(d=X[i],f=X[i+1],r=d.distanceTo(f),h+=r,h>n){m=(h-n)/r,y=[f.x-m*(f.x-d.x),f.y-m*(f.y-d.y)];break}var st=e.unproject(E(y));return B([st.lat+P.lat,st.lng+P.lng])}var Xs={__proto__:null,simplify:Mo,pointToSegmentDistance:To,closestPointOnSegment:Gs,clipSegment:ko,_getEdgeIntersection:Ge,_getBitCode:Dt,_sqClosestPointOnSegment:xe,isFlat:dt,_flat:zo,polylineCenter:Eo},Xi={project:function(t){return new A(t.lng,t.lat)},unproject:function(t){return new D(t.y,t.x)},bounds:new U([-180,-90],[180,90])},Qi={R:6378137,R_MINOR:6356752314245179e-9,bounds:new U([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(t){var e=Math.PI/180,i=this.R,n=t.lat*e,r=this.R_MINOR/i,h=Math.sqrt(1-r*r),d=h*Math.sin(n),f=Math.tan(Math.PI/4-n/2)/Math.pow((1-d)/(1+d),h/2);return n=-i*Math.log(Math.max(f,1e-10)),new A(t.lng*e*i,n)},unproject:function(t){for(var e=180/Math.PI,i=this.R,n=this.R_MINOR/i,r=Math.sqrt(1-n*n),h=Math.exp(-t.y/i),d=Math.PI/2-2*Math.atan(h),f=0,m=.1,y;f<15&&Math.abs(m)>1e-7;f++)y=r*Math.sin(d),y=Math.pow((1-y)/(1+y),r/2),m=Math.PI/2-2*Math.atan(h*y)-d,d+=m;return new D(d*e,t.x*e/i)}},Qs={__proto__:null,LonLat:Xi,Mercator:Qi,SphericalMercator:Li},ta=o({},zt,{code:"EPSG:3395",projection:Qi,transformation:(function(){var t=.5/(Math.PI*Qi.R);return pe(t,.5,-t,.5)})()}),Ao=o({},zt,{code:"EPSG:4326",projection:Xi,transformation:pe(1/180,1,-1/180,.5)}),ea=o({},Pt,{projection:Xi,transformation:pe(1,0,-1,0),scale:function(t){return Math.pow(2,t)},zoom:function(t){return Math.log(t)/Math.LN2},distance:function(t,e){var i=e.lng-t.lng,n=e.lat-t.lat;return Math.sqrt(i*i+n*n)},infinite:!0});Pt.Earth=zt,Pt.EPSG3395=ta,Pt.EPSG3857=Ti,Pt.EPSG900913=as,Pt.EPSG4326=Ao,Pt.Simple=ea;var mt=de.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(t){return t.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(t){return t&&t.removeLayer(this),this},getPane:function(t){return this._map.getPane(t?this.options[t]||t:this.options.pane)},addInteractiveTarget:function(t){return this._map._targets[u(t)]=this,this},removeInteractiveTarget:function(t){return delete this._map._targets[u(t)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(t){var e=t.target;if(e.hasLayer(this)){if(this._map=e,this._zoomAnimated=e._zoomAnimated,this.getEvents){var i=this.getEvents();e.on(i,this),this.once("remove",function(){e.off(i,this)},this)}this.onAdd(e),this.fire("add"),e.fire("layeradd",{layer:this})}}});Z.include({addLayer:function(t){if(!t._layerAdd)throw new Error("The provided object is not a Layer.");var e=u(t);return this._layers[e]?this:(this._layers[e]=t,t._mapToAdd=this,t.beforeAdd&&t.beforeAdd(this),this.whenReady(t._layerAdd,t),this)},removeLayer:function(t){var e=u(t);return this._layers[e]?(this._loaded&&t.onRemove(this),delete this._layers[e],this._loaded&&(this.fire("layerremove",{layer:t}),t.fire("remove")),t._map=t._mapToAdd=null,this):this},hasLayer:function(t){return u(t)in this._layers},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},_addLayers:function(t){t=t?F(t)?t:[t]:[];for(var e=0,i=t.length;e<i;e++)this.addLayer(t[e])},_addZoomLimit:function(t){(!isNaN(t.options.maxZoom)||!isNaN(t.options.minZoom))&&(this._zoomBoundLayers[u(t)]=t,this._updateZoomLevels())},_removeZoomLimit:function(t){var e=u(t);this._zoomBoundLayers[e]&&(delete this._zoomBoundLayers[e],this._updateZoomLevels())},_updateZoomLevels:function(){var t=1/0,e=-1/0,i=this._getZoomSpan();for(var n in this._zoomBoundLayers){var r=this._zoomBoundLayers[n].options;t=r.minZoom===void 0?t:Math.min(t,r.minZoom),e=r.maxZoom===void 0?e:Math.max(e,r.maxZoom)}this._layersMaxZoom=e===-1/0?void 0:e,this._layersMinZoom=t===1/0?void 0:t,i!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var Yt=mt.extend({initialize:function(t,e){$(this,e),this._layers={};var i,n;if(t)for(i=0,n=t.length;i<n;i++)this.addLayer(t[i])},addLayer:function(t){var e=this.getLayerId(t);return this._layers[e]=t,this._map&&this._map.addLayer(t),this},removeLayer:function(t){var e=t in this._layers?t:this.getLayerId(t);return this._map&&this._layers[e]&&this._map.removeLayer(this._layers[e]),delete this._layers[e],this},hasLayer:function(t){var e=typeof t=="number"?t:this.getLayerId(t);return e in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(t){var e=Array.prototype.slice.call(arguments,1),i,n;for(i in this._layers)n=this._layers[i],n[t]&&n[t].apply(n,e);return this},onAdd:function(t){this.eachLayer(t.addLayer,t)},onRemove:function(t){this.eachLayer(t.removeLayer,t)},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},getLayer:function(t){return this._layers[t]},getLayers:function(){var t=[];return this.eachLayer(t.push,t),t},setZIndex:function(t){return this.invoke("setZIndex",t)},getLayerId:function(t){return u(t)}}),ia=function(t,e){return new Yt(t,e)},$t=Yt.extend({addLayer:function(t){return this.hasLayer(t)?this:(t.addEventParent(this),Yt.prototype.addLayer.call(this,t),this.fire("layeradd",{layer:t}))},removeLayer:function(t){return this.hasLayer(t)?(t in this._layers&&(t=this._layers[t]),t.removeEventParent(this),Yt.prototype.removeLayer.call(this,t),this.fire("layerremove",{layer:t})):this},setStyle:function(t){return this.invoke("setStyle",t)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var t=new rt;for(var e in this._layers){var i=this._layers[e];t.extend(i.getBounds?i.getBounds():i.getLatLng())}return t}}),na=function(t,e){return new $t(t,e)},Jt=xt.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(t){$(this,t)},createIcon:function(t){return this._createIcon("icon",t)},createShadow:function(t){return this._createIcon("shadow",t)},_createIcon:function(t,e){var i=this._getIconUrl(t);if(!i){if(t==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var n=this._createImg(i,e&&e.tagName==="IMG"?e:null);return this._setIconStyles(n,t),(this.options.crossOrigin||this.options.crossOrigin==="")&&(n.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),n},_setIconStyles:function(t,e){var i=this.options,n=i[e+"Size"];typeof n=="number"&&(n=[n,n]);var r=E(n),h=E(e==="shadow"&&i.shadowAnchor||i.iconAnchor||r&&r.divideBy(2,!0));t.className="leaflet-marker-"+e+" "+(i.className||""),h&&(t.style.marginLeft=-h.x+"px",t.style.marginTop=-h.y+"px"),r&&(t.style.width=r.x+"px",t.style.height=r.y+"px")},_createImg:function(t,e){return e=e||document.createElement("img"),e.src=t,e},_getIconUrl:function(t){return T.retina&&this.options[t+"RetinaUrl"]||this.options[t+"Url"]}});function oa(t){return new Jt(t)}var Pe=Jt.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(t){return typeof Pe.imagePath!="string"&&(Pe.imagePath=this._detectIconPath()),(this.options.imagePath||Pe.imagePath)+Jt.prototype._getIconUrl.call(this,t)},_stripUrl:function(t){var e=function(i,n,r){var h=n.exec(i);return h&&h[r]};return t=e(t,/^url\((['"])?(.+)\1\)$/,2),t&&e(t,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var t=R("div","leaflet-default-icon-path",document.body),e=_e(t,"background-image")||_e(t,"backgroundImage");if(document.body.removeChild(t),e=this._stripUrl(e),e)return e;var i=document.querySelector('link[href$="leaflet.css"]');return i?i.href.substring(0,i.href.length-11-1):""}}),Co=bt.extend({initialize:function(t){this._marker=t},addHooks:function(){var t=this._marker._icon;this._draggable||(this._draggable=new Et(t,t,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),O(t,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&j(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(t){var e=this._marker,i=e._map,n=this._marker.options.autoPanSpeed,r=this._marker.options.autoPanPadding,h=Zt(e._icon),d=i.getPixelBounds(),f=i.getPixelOrigin(),m=ot(d.min._subtract(f).add(r),d.max._subtract(f).subtract(r));if(!m.contains(h)){var y=E((Math.max(m.max.x,h.x)-m.max.x)/(d.max.x-m.max.x)-(Math.min(m.min.x,h.x)-m.min.x)/(d.min.x-m.min.x),(Math.max(m.max.y,h.y)-m.max.y)/(d.max.y-m.max.y)-(Math.min(m.min.y,h.y)-m.min.y)/(d.min.y-m.min.y)).multiplyBy(n);i.panBy(y,{animate:!1}),this._draggable._newPos._add(y),this._draggable._startPos._add(y),K(e._icon,this._draggable._newPos),this._onDrag(t),this._panRequest=nt(this._adjustPan.bind(this,t))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(t){this._marker.options.autoPan&&(ct(this._panRequest),this._panRequest=nt(this._adjustPan.bind(this,t)))},_onDrag:function(t){var e=this._marker,i=e._shadow,n=Zt(e._icon),r=e._map.layerPointToLatLng(n);i&&K(i,n),e._latlng=r,t.latlng=r,t.oldLatLng=this._oldLatLng,e.fire("move",t).fire("drag",t)},_onDragEnd:function(t){ct(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",t)}}),Ke=mt.extend({options:{icon:new Pe,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(t,e){$(this,e),this._latlng=B(t)},onAdd:function(t){this._zoomAnimated=this._zoomAnimated&&t.options.markerZoomAnimation,this._zoomAnimated&&t.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(t){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&t.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(t){var e=this._latlng;return this._latlng=B(t),this.update(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},setZIndexOffset:function(t){return this.options.zIndexOffset=t,this.update()},getIcon:function(){return this.options.icon},setIcon:function(t){return this.options.icon=t,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var t=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(t)}return this},_initIcon:function(){var t=this.options,e="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),i=t.icon.createIcon(this._icon),n=!1;i!==this._icon&&(this._icon&&this._removeIcon(),n=!0,t.title&&(i.title=t.title),i.tagName==="IMG"&&(i.alt=t.alt||"")),O(i,e),t.keyboard&&(i.tabIndex="0",i.setAttribute("role","button")),this._icon=i,t.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&C(i,"focus",this._panOnFocus,this);var r=t.icon.createShadow(this._shadow),h=!1;r!==this._shadow&&(this._removeShadow(),h=!0),r&&(O(r,e),r.alt=""),this._shadow=r,t.opacity<1&&this._updateOpacity(),n&&this.getPane().appendChild(this._icon),this._initInteraction(),r&&h&&this.getPane(t.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&W(this._icon,"focus",this._panOnFocus,this),q(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&q(this._shadow),this._shadow=null},_setPos:function(t){this._icon&&K(this._icon,t),this._shadow&&K(this._shadow,t),this._zIndex=t.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(t){this._icon&&(this._icon.style.zIndex=this._zIndex+t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center).round();this._setPos(e)},_initInteraction:function(){if(this.options.interactive&&(O(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),Co)){var t=this.options.draggable;this.dragging&&(t=this.dragging.enabled(),this.dragging.disable()),this.dragging=new Co(this),t&&this.dragging.enable()}},setOpacity:function(t){return this.options.opacity=t,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var t=this.options.opacity;this._icon&&ut(this._icon,t),this._shadow&&ut(this._shadow,t)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var t=this._map;if(t){var e=this.options.icon.options,i=e.iconSize?E(e.iconSize):E(0,0),n=e.iconAnchor?E(e.iconAnchor):E(0,0);t.panInside(this._latlng,{paddingTopLeft:n,paddingBottomRight:i.subtract(n)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function ra(t,e){return new Ke(t,e)}var At=mt.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(t){this._renderer=t.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(t){return $(this,t),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&t&&Object.prototype.hasOwnProperty.call(t,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),Ye=At.extend({options:{fill:!0,radius:10},initialize:function(t,e){$(this,e),this._latlng=B(t),this._radius=this.options.radius},setLatLng:function(t){var e=this._latlng;return this._latlng=B(t),this.redraw(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(t){return this.options.radius=this._radius=t,this.redraw()},getRadius:function(){return this._radius},setStyle:function(t){var e=t&&t.radius||this._radius;return At.prototype.setStyle.call(this,t),this.setRadius(e),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var t=this._radius,e=this._radiusY||t,i=this._clickTolerance(),n=[t+i,e+i];this._pxBounds=new U(this._point.subtract(n),this._point.add(n))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(t){return t.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function sa(t,e){return new Ye(t,e)}var tn=Ye.extend({initialize:function(t,e,i){if(typeof e=="number"&&(e=o({},i,{radius:e})),$(this,e),this._latlng=B(t),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(t){return this._mRadius=t,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var t=[this._radius,this._radiusY||this._radius];return new rt(this._map.layerPointToLatLng(this._point.subtract(t)),this._map.layerPointToLatLng(this._point.add(t)))},setStyle:At.prototype.setStyle,_project:function(){var t=this._latlng.lng,e=this._latlng.lat,i=this._map,n=i.options.crs;if(n.distance===zt.distance){var r=Math.PI/180,h=this._mRadius/zt.R/r,d=i.project([e+h,t]),f=i.project([e-h,t]),m=d.add(f).divideBy(2),y=i.unproject(m).lat,P=Math.acos((Math.cos(h*r)-Math.sin(e*r)*Math.sin(y*r))/(Math.cos(e*r)*Math.cos(y*r)))/r;(isNaN(P)||P===0)&&(P=h/Math.cos(Math.PI/180*e)),this._point=m.subtract(i.getPixelOrigin()),this._radius=isNaN(P)?0:m.x-i.project([y,t-P]).x,this._radiusY=m.y-d.y}else{var S=n.unproject(n.project(this._latlng).subtract([this._mRadius,0]));this._point=i.latLngToLayerPoint(this._latlng),this._radius=this._point.x-i.latLngToLayerPoint(S).x}this._updateBounds()}});function aa(t,e,i){return new tn(t,e,i)}var Lt=At.extend({options:{smoothFactor:1,noClip:!1},initialize:function(t,e){$(this,e),this._setLatLngs(t)},getLatLngs:function(){return this._latlngs},setLatLngs:function(t){return this._setLatLngs(t),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(t){for(var e=1/0,i=null,n=xe,r,h,d=0,f=this._parts.length;d<f;d++)for(var m=this._parts[d],y=1,P=m.length;y<P;y++){r=m[y-1],h=m[y];var S=n(t,r,h,!0);S<e&&(e=S,i=n(t,r,h))}return i&&(i.distance=Math.sqrt(e)),i},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Eo(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(t,e){return e=e||this._defaultShape(),t=B(t),e.push(t),this._bounds.extend(t),this.redraw()},_setLatLngs:function(t){this._bounds=new rt,this._latlngs=this._convertLatLngs(t)},_defaultShape:function(){return dt(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(t){for(var e=[],i=dt(t),n=0,r=t.length;n<r;n++)i?(e[n]=B(t[n]),this._bounds.extend(e[n])):e[n]=this._convertLatLngs(t[n]);return e},_project:function(){var t=new U;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,t),this._bounds.isValid()&&t.isValid()&&(this._rawPxBounds=t,this._updateBounds())},_updateBounds:function(){var t=this._clickTolerance(),e=new A(t,t);this._rawPxBounds&&(this._pxBounds=new U([this._rawPxBounds.min.subtract(e),this._rawPxBounds.max.add(e)]))},_projectLatlngs:function(t,e,i){var n=t[0]instanceof D,r=t.length,h,d;if(n){for(d=[],h=0;h<r;h++)d[h]=this._map.latLngToLayerPoint(t[h]),i.extend(d[h]);e.push(d)}else for(h=0;h<r;h++)this._projectLatlngs(t[h],e,i)},_clipPoints:function(){var t=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}var e=this._parts,i,n,r,h,d,f,m;for(i=0,r=0,h=this._rings.length;i<h;i++)for(m=this._rings[i],n=0,d=m.length;n<d-1;n++)f=ko(m[n],m[n+1],t,n,!0),f&&(e[r]=e[r]||[],e[r].push(f[0]),(f[1]!==m[n+1]||n===d-2)&&(e[r].push(f[1]),r++))}},_simplifyPoints:function(){for(var t=this._parts,e=this.options.smoothFactor,i=0,n=t.length;i<n;i++)t[i]=Mo(t[i],e)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(t,e){var i,n,r,h,d,f,m=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(i=0,h=this._parts.length;i<h;i++)for(f=this._parts[i],n=0,d=f.length,r=d-1;n<d;r=n++)if(!(!e&&n===0)&&To(t,f[r],f[n])<=m)return!0;return!1}});function la(t,e){return new Lt(t,e)}Lt._flat=zo;var Xt=Lt.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Lo(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(t){var e=Lt.prototype._convertLatLngs.call(this,t),i=e.length;return i>=2&&e[0]instanceof D&&e[0].equals(e[i-1])&&e.pop(),e},_setLatLngs:function(t){Lt.prototype._setLatLngs.call(this,t),dt(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return dt(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var t=this._renderer._bounds,e=this.options.weight,i=new A(e,e);if(t=new U(t.min.subtract(i),t.max.add(i)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}for(var n=0,r=this._rings.length,h;n<r;n++)h=$o(this._rings[n],t,!0),h.length&&this._parts.push(h)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(t){var e=!1,i,n,r,h,d,f,m,y;if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(h=0,m=this._parts.length;h<m;h++)for(i=this._parts[h],d=0,y=i.length,f=y-1;d<y;f=d++)n=i[d],r=i[f],n.y>t.y!=r.y>t.y&&t.x<(r.x-n.x)*(t.y-n.y)/(r.y-n.y)+n.x&&(e=!e);return e||Lt.prototype._containsPoint.call(this,t,!0)}});function ha(t,e){return new Xt(t,e)}var Mt=$t.extend({initialize:function(t,e){$(this,e),this._layers={},t&&this.addData(t)},addData:function(t){var e=F(t)?t:t.features,i,n,r;if(e){for(i=0,n=e.length;i<n;i++)r=e[i],(r.geometries||r.geometry||r.features||r.coordinates)&&this.addData(r);return this}var h=this.options;if(h.filter&&!h.filter(t))return this;var d=Je(t,h);return d?(d.feature=ti(t),d.defaultOptions=d.options,this.resetStyle(d),h.onEachFeature&&h.onEachFeature(t,d),this.addLayer(d)):this},resetStyle:function(t){return t===void 0?this.eachLayer(this.resetStyle,this):(t.options=o({},t.defaultOptions),this._setLayerStyle(t,this.options.style),this)},setStyle:function(t){return this.eachLayer(function(e){this._setLayerStyle(e,t)},this)},_setLayerStyle:function(t,e){t.setStyle&&(typeof e=="function"&&(e=e(t.feature)),t.setStyle(e))}});function Je(t,e){var i=t.type==="Feature"?t.geometry:t,n=i?i.coordinates:null,r=[],h=e&&e.pointToLayer,d=e&&e.coordsToLatLng||en,f,m,y,P;if(!n&&!i)return null;switch(i.type){case"Point":return f=d(n),Oo(h,t,f,e);case"MultiPoint":for(y=0,P=n.length;y<P;y++)f=d(n[y]),r.push(Oo(h,t,f,e));return new $t(r);case"LineString":case"MultiLineString":return m=Xe(n,i.type==="LineString"?0:1,d),new Lt(m,e);case"Polygon":case"MultiPolygon":return m=Xe(n,i.type==="Polygon"?1:2,d),new Xt(m,e);case"GeometryCollection":for(y=0,P=i.geometries.length;y<P;y++){var S=Je({geometry:i.geometries[y],type:"Feature",properties:t.properties},e);S&&r.push(S)}return new $t(r);case"FeatureCollection":for(y=0,P=i.features.length;y<P;y++){var I=Je(i.features[y],e);I&&r.push(I)}return new $t(r);default:throw new Error("Invalid GeoJSON object.")}}function Oo(t,e,i,n){return t?t(e,i):new Ke(i,n&&n.markersInheritOptions&&n)}function en(t){return new D(t[1],t[0],t[2])}function Xe(t,e,i){for(var n=[],r=0,h=t.length,d;r<h;r++)d=e?Xe(t[r],e-1,i):(i||en)(t[r]),n.push(d);return n}function nn(t,e){return t=B(t),t.alt!==void 0?[x(t.lng,e),x(t.lat,e),x(t.alt,e)]:[x(t.lng,e),x(t.lat,e)]}function Qe(t,e,i,n){for(var r=[],h=0,d=t.length;h<d;h++)r.push(e?Qe(t[h],dt(t[h])?0:e-1,i,n):nn(t[h],n));return!e&&i&&r.length>0&&r.push(r[0].slice()),r}function Qt(t,e){return t.feature?o({},t.feature,{geometry:e}):ti(e)}function ti(t){return t.type==="Feature"||t.type==="FeatureCollection"?t:{type:"Feature",properties:{},geometry:t}}var on={toGeoJSON:function(t){return Qt(this,{type:"Point",coordinates:nn(this.getLatLng(),t)})}};Ke.include(on),tn.include(on),Ye.include(on),Lt.include({toGeoJSON:function(t){var e=!dt(this._latlngs),i=Qe(this._latlngs,e?1:0,!1,t);return Qt(this,{type:(e?"Multi":"")+"LineString",coordinates:i})}}),Xt.include({toGeoJSON:function(t){var e=!dt(this._latlngs),i=e&&!dt(this._latlngs[0]),n=Qe(this._latlngs,i?2:e?1:0,!0,t);return e||(n=[n]),Qt(this,{type:(i?"Multi":"")+"Polygon",coordinates:n})}}),Yt.include({toMultiPoint:function(t){var e=[];return this.eachLayer(function(i){e.push(i.toGeoJSON(t).geometry.coordinates)}),Qt(this,{type:"MultiPoint",coordinates:e})},toGeoJSON:function(t){var e=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(e==="MultiPoint")return this.toMultiPoint(t);var i=e==="GeometryCollection",n=[];return this.eachLayer(function(r){if(r.toGeoJSON){var h=r.toGeoJSON(t);if(i)n.push(h.geometry);else{var d=ti(h);d.type==="FeatureCollection"?n.push.apply(n,d.features):n.push(d)}}}),i?Qt(this,{geometries:n,type:"GeometryCollection"}):{type:"FeatureCollection",features:n}}});function Io(t,e){return new Mt(t,e)}var ca=Io,ei=mt.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(t,e,i){this._url=t,this._bounds=G(e),$(this,i)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(O(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){q(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(t){return this.options.opacity=t,this._image&&this._updateOpacity(),this},setStyle:function(t){return t.opacity&&this.setOpacity(t.opacity),this},bringToFront:function(){return this._map&&Gt(this._image),this},bringToBack:function(){return this._map&&Kt(this._image),this},setUrl:function(t){return this._url=t,this._image&&(this._image.src=t),this},setBounds:function(t){return this._bounds=G(t),this._map&&this._reset(),this},getEvents:function(){var t={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var t=this._url.tagName==="IMG",e=this._image=t?this._url:R("img");if(O(e,"leaflet-image-layer"),this._zoomAnimated&&O(e,"leaflet-zoom-animated"),this.options.className&&O(e,this.options.className),e.onselectstart=b,e.onmousemove=b,e.onload=c(this.fire,this,"load"),e.onerror=c(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(e.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),t){this._url=e.src;return}e.src=this._url,e.alt=this.options.alt},_animateZoom:function(t){var e=this._map.getZoomScale(t.zoom),i=this._map._latLngBoundsToNewLayerBounds(this._bounds,t.zoom,t.center).min;Bt(this._image,i,e)},_reset:function(){var t=this._image,e=new U(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),i=e.getSize();K(t,e.min),t.style.width=i.x+"px",t.style.height=i.y+"px"},_updateOpacity:function(){ut(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var t=this.options.errorOverlayUrl;t&&this._url!==t&&(this._url=t,this._image.src=t)},getCenter:function(){return this._bounds.getCenter()}}),ua=function(t,e,i){return new ei(t,e,i)},Bo=ei.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var t=this._url.tagName==="VIDEO",e=this._image=t?this._url:R("video");if(O(e,"leaflet-image-layer"),this._zoomAnimated&&O(e,"leaflet-zoom-animated"),this.options.className&&O(e,this.options.className),e.onselectstart=b,e.onmousemove=b,e.onloadeddata=c(this.fire,this,"load"),t){for(var i=e.getElementsByTagName("source"),n=[],r=0;r<i.length;r++)n.push(i[r].src);this._url=i.length>0?n:[e.src];return}F(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(e.style,"objectFit")&&(e.style.objectFit="fill"),e.autoplay=!!this.options.autoplay,e.loop=!!this.options.loop,e.muted=!!this.options.muted,e.playsInline=!!this.options.playsInline;for(var h=0;h<this._url.length;h++){var d=R("source");d.src=this._url[h],e.appendChild(d)}}});function da(t,e,i){return new Bo(t,e,i)}var Zo=ei.extend({_initImage:function(){var t=this._image=this._url;O(t,"leaflet-image-layer"),this._zoomAnimated&&O(t,"leaflet-zoom-animated"),this.options.className&&O(t,this.options.className),t.onselectstart=b,t.onmousemove=b}});function pa(t,e,i){return new Zo(t,e,i)}var wt=mt.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(t,e){t&&(t instanceof D||F(t))?(this._latlng=B(t),$(this,e)):($(this,t),this._source=e),this.options.content&&(this._content=this.options.content)},openOn:function(t){return t=arguments.length?t:this._source._map,t.hasLayer(this)||t.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(t){return this._map?this.close():(arguments.length?this._source=t:t=this._source,this._prepareOpen(),this.openOn(t._map)),this},onAdd:function(t){this._zoomAnimated=t._zoomAnimated,this._container||this._initLayout(),t._fadeAnimated&&ut(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),t._fadeAnimated&&ut(this._container,1),this.bringToFront(),this.options.interactive&&(O(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(t){t._fadeAnimated?(ut(this._container,0),this._removeTimeout=setTimeout(c(q,void 0,this._container),200)):q(this._container),this.options.interactive&&(j(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(t){return this._latlng=B(t),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(t){return this._content=t,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var t={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&Gt(this._container),this},bringToBack:function(){return this._map&&Kt(this._container),this},_prepareOpen:function(t){var e=this._source;if(!e._map)return!1;if(e instanceof $t){e=null;var i=this._source._layers;for(var n in i)if(i[n]._map){e=i[n];break}if(!e)return!1;this._source=e}if(!t)if(e.getCenter)t=e.getCenter();else if(e.getLatLng)t=e.getLatLng();else if(e.getBounds)t=e.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(t),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var t=this._contentNode,e=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof e=="string")t.innerHTML=e;else{for(;t.hasChildNodes();)t.removeChild(t.firstChild);t.appendChild(e)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var t=this._map.latLngToLayerPoint(this._latlng),e=E(this.options.offset),i=this._getAnchor();this._zoomAnimated?K(this._container,t.add(i)):e=e.add(t).add(i);var n=this._containerBottom=-e.y,r=this._containerLeft=-Math.round(this._containerWidth/2)+e.x;this._container.style.bottom=n+"px",this._container.style.left=r+"px"}},_getAnchor:function(){return[0,0]}});Z.include({_initOverlay:function(t,e,i,n){var r=e;return r instanceof t||(r=new t(n).setContent(e)),i&&r.setLatLng(i),r}}),mt.include({_initOverlay:function(t,e,i,n){var r=i;return r instanceof t?($(r,n),r._source=this):(r=e&&!n?e:new t(n,this),r.setContent(i)),r}});var ii=wt.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(t){return t=arguments.length?t:this._source._map,!t.hasLayer(this)&&t._popup&&t._popup.options.autoClose&&t.removeLayer(t._popup),t._popup=this,wt.prototype.openOn.call(this,t)},onAdd:function(t){wt.prototype.onAdd.call(this,t),t.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof At||this._source.on("preclick",Rt))},onRemove:function(t){wt.prototype.onRemove.call(this,t),t.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof At||this._source.off("preclick",Rt))},getEvents:function(){var t=wt.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(t.preclick=this.close),this.options.keepInView&&(t.moveend=this._adjustPan),t},_initLayout:function(){var t="leaflet-popup",e=this._container=R("div",t+" "+(this.options.className||"")+" leaflet-zoom-animated"),i=this._wrapper=R("div",t+"-content-wrapper",e);if(this._contentNode=R("div",t+"-content",i),be(e),Vi(this._contentNode),C(e,"contextmenu",Rt),this._tipContainer=R("div",t+"-tip-container",e),this._tip=R("div",t+"-tip",this._tipContainer),this.options.closeButton){var n=this._closeButton=R("a",t+"-close-button",e);n.setAttribute("role","button"),n.setAttribute("aria-label","Close popup"),n.href="#close",n.innerHTML='<span aria-hidden="true">&#215;</span>',C(n,"click",function(r){Q(r),this.close()},this)}},_updateLayout:function(){var t=this._contentNode,e=t.style;e.width="",e.whiteSpace="nowrap";var i=t.offsetWidth;i=Math.min(i,this.options.maxWidth),i=Math.max(i,this.options.minWidth),e.width=i+1+"px",e.whiteSpace="",e.height="";var n=t.offsetHeight,r=this.options.maxHeight,h="leaflet-popup-scrolled";r&&n>r?(e.height=r+"px",O(t,h)):j(t,h),this._containerWidth=this._container.offsetWidth},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center),i=this._getAnchor();K(this._container,e.add(i))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var t=this._map,e=parseInt(_e(this._container,"marginBottom"),10)||0,i=this._container.offsetHeight+e,n=this._containerWidth,r=new A(this._containerLeft,-i-this._containerBottom);r._add(Zt(this._container));var h=t.layerPointToContainerPoint(r),d=E(this.options.autoPanPadding),f=E(this.options.autoPanPaddingTopLeft||d),m=E(this.options.autoPanPaddingBottomRight||d),y=t.getSize(),P=0,S=0;h.x+n+m.x>y.x&&(P=h.x+n-y.x+m.x),h.x-P-f.x<0&&(P=h.x-f.x),h.y+i+m.y>y.y&&(S=h.y+i-y.y+m.y),h.y-S-f.y<0&&(S=h.y-f.y),(P||S)&&(this.options.keepInView&&(this._autopanning=!0),t.fire("autopanstart").panBy([P,S]))}},_getAnchor:function(){return E(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),fa=function(t,e){return new ii(t,e)};Z.mergeOptions({closePopupOnClick:!0}),Z.include({openPopup:function(t,e,i){return this._initOverlay(ii,t,e,i).openOn(this),this},closePopup:function(t){return t=arguments.length?t:this._popup,t&&t.close(),this}}),mt.include({bindPopup:function(t,e){return this._popup=this._initOverlay(ii,this._popup,t,e),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(t){return this._popup&&(this instanceof $t||(this._popup._source=this),this._popup._prepareOpen(t||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(t){return this._popup&&this._popup.setContent(t),this},getPopup:function(){return this._popup},_openPopup:function(t){if(!(!this._popup||!this._map)){Nt(t);var e=t.layer||t.target;if(this._popup._source===e&&!(e instanceof At)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(t.latlng);return}this._popup._source=e,this.openPopup(t.latlng)}},_movePopup:function(t){this._popup.setLatLng(t.latlng)},_onKeyPress:function(t){t.originalEvent.keyCode===13&&this._openPopup(t)}});var ni=wt.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(t){wt.prototype.onAdd.call(this,t),this.setOpacity(this.options.opacity),t.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(t){wt.prototype.onRemove.call(this,t),t.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var t=wt.prototype.getEvents.call(this);return this.options.permanent||(t.preclick=this.close),t},_initLayout:function(){var t="leaflet-tooltip",e=t+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=R("div",e),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+u(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(t){var e,i,n=this._map,r=this._container,h=n.latLngToContainerPoint(n.getCenter()),d=n.layerPointToContainerPoint(t),f=this.options.direction,m=r.offsetWidth,y=r.offsetHeight,P=E(this.options.offset),S=this._getAnchor();f==="top"?(e=m/2,i=y):f==="bottom"?(e=m/2,i=0):f==="center"?(e=m/2,i=y/2):f==="right"?(e=0,i=y/2):f==="left"?(e=m,i=y/2):d.x<h.x?(f="right",e=0,i=y/2):(f="left",e=m+(P.x+S.x)*2,i=y/2),t=t.subtract(E(e,i,!0)).add(P).add(S),j(r,"leaflet-tooltip-right"),j(r,"leaflet-tooltip-left"),j(r,"leaflet-tooltip-top"),j(r,"leaflet-tooltip-bottom"),O(r,"leaflet-tooltip-"+f),K(r,t)},_updatePosition:function(){var t=this._map.latLngToLayerPoint(this._latlng);this._setPosition(t)},setOpacity:function(t){this.options.opacity=t,this._container&&ut(this._container,t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center);this._setPosition(e)},_getAnchor:function(){return E(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),ma=function(t,e){return new ni(t,e)};Z.include({openTooltip:function(t,e,i){return this._initOverlay(ni,t,e,i).openOn(this),this},closeTooltip:function(t){return t.close(),this}}),mt.include({bindTooltip:function(t,e){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(ni,this._tooltip,t,e),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(t){if(!(!t&&this._tooltipHandlersAdded)){var e=t?"off":"on",i={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?i.add=this._openTooltip:(i.mouseover=this._openTooltip,i.mouseout=this.closeTooltip,i.click=this._openTooltip,this._map?this._addFocusListeners():i.add=this._addFocusListeners),this._tooltip.options.sticky&&(i.mousemove=this._moveTooltip),this[e](i),this._tooltipHandlersAdded=!t}},openTooltip:function(t){return this._tooltip&&(this instanceof $t||(this._tooltip._source=this),this._tooltip._prepareOpen(t)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(t){return this._tooltip&&this._tooltip.setContent(t),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&(C(e,"focus",function(){this._tooltip._source=t,this.openTooltip()},this),C(e,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&e.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(t){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var e=this;this._map.once("moveend",function(){e._openOnceFlag=!1,e._openTooltip(t)});return}this._tooltip._source=t.layer||t.target,this.openTooltip(this._tooltip.options.sticky?t.latlng:void 0)}},_moveTooltip:function(t){var e=t.latlng,i,n;this._tooltip.options.sticky&&t.originalEvent&&(i=this._map.mouseEventToContainerPoint(t.originalEvent),n=this._map.containerPointToLayerPoint(i),e=this._map.layerPointToLatLng(n)),this._tooltip.setLatLng(e)}});var Ro=Jt.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(t){var e=t&&t.tagName==="DIV"?t:document.createElement("div"),i=this.options;if(i.html instanceof Element?(Fe(e),e.appendChild(i.html)):e.innerHTML=i.html!==!1?i.html:"",i.bgPos){var n=E(i.bgPos);e.style.backgroundPosition=-n.x+"px "+-n.y+"px"}return this._setIconStyles(e,"icon"),e},createShadow:function(){return null}});function _a(t){return new Ro(t)}Jt.Default=Pe;var $e=mt.extend({options:{tileSize:256,opacity:1,updateWhenIdle:T.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(t){$(this,t)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(t){t._addZoomLimit(this)},onRemove:function(t){this._removeAllTiles(),q(this._container),t._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(Gt(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Kt(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(t){return this.options.opacity=t,this._updateOpacity(),this},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var t=this._clampZoom(this._map.getZoom());t!==this._tileZoom&&(this._tileZoom=t,this._updateLevels()),this._update()}return this},getEvents:function(){var t={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=v(this._onMoveEnd,this.options.updateInterval,this)),t.move=this._onMove),this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},createTile:function(){return document.createElement("div")},getTileSize:function(){var t=this.options.tileSize;return t instanceof A?t:new A(t,t)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(t){for(var e=this.getPane().children,i=-t(-1/0,1/0),n=0,r=e.length,h;n<r;n++)h=e[n].style.zIndex,e[n]!==this._container&&h&&(i=t(i,+h));isFinite(i)&&(this.options.zIndex=i+t(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!T.ielt9){ut(this._container,this.options.opacity);var t=+new Date,e=!1,i=!1;for(var n in this._tiles){var r=this._tiles[n];if(!(!r.current||!r.loaded)){var h=Math.min(1,(t-r.loaded)/200);ut(r.el,h),h<1?e=!0:(r.active?i=!0:this._onOpaqueTile(r),r.active=!0)}}i&&!this._noPrune&&this._pruneTiles(),e&&(ct(this._fadeFrame),this._fadeFrame=nt(this._updateOpacity,this))}},_onOpaqueTile:b,_initContainer:function(){this._container||(this._container=R("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var t=this._tileZoom,e=this.options.maxZoom;if(t!==void 0){for(var i in this._levels)i=Number(i),this._levels[i].el.children.length||i===t?(this._levels[i].el.style.zIndex=e-Math.abs(t-i),this._onUpdateLevel(i)):(q(this._levels[i].el),this._removeTilesAtZoom(i),this._onRemoveLevel(i),delete this._levels[i]);var n=this._levels[t],r=this._map;return n||(n=this._levels[t]={},n.el=R("div","leaflet-tile-container leaflet-zoom-animated",this._container),n.el.style.zIndex=e,n.origin=r.project(r.unproject(r.getPixelOrigin()),t).round(),n.zoom=t,this._setZoomTransform(n,r.getCenter(),r.getZoom()),b(n.el.offsetWidth),this._onCreateLevel(n)),this._level=n,n}},_onUpdateLevel:b,_onRemoveLevel:b,_onCreateLevel:b,_pruneTiles:function(){if(this._map){var t,e,i=this._map.getZoom();if(i>this.options.maxZoom||i<this.options.minZoom){this._removeAllTiles();return}for(t in this._tiles)e=this._tiles[t],e.retain=e.current;for(t in this._tiles)if(e=this._tiles[t],e.current&&!e.active){var n=e.coords;this._retainParent(n.x,n.y,n.z,n.z-5)||this._retainChildren(n.x,n.y,n.z,n.z+2)}for(t in this._tiles)this._tiles[t].retain||this._removeTile(t)}},_removeTilesAtZoom:function(t){for(var e in this._tiles)this._tiles[e].coords.z===t&&this._removeTile(e)},_removeAllTiles:function(){for(var t in this._tiles)this._removeTile(t)},_invalidateAll:function(){for(var t in this._levels)q(this._levels[t].el),this._onRemoveLevel(Number(t)),delete this._levels[t];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(t,e,i,n){var r=Math.floor(t/2),h=Math.floor(e/2),d=i-1,f=new A(+r,+h);f.z=+d;var m=this._tileCoordsToKey(f),y=this._tiles[m];return y&&y.active?(y.retain=!0,!0):(y&&y.loaded&&(y.retain=!0),d>n?this._retainParent(r,h,d,n):!1)},_retainChildren:function(t,e,i,n){for(var r=2*t;r<2*t+2;r++)for(var h=2*e;h<2*e+2;h++){var d=new A(r,h);d.z=i+1;var f=this._tileCoordsToKey(d),m=this._tiles[f];if(m&&m.active){m.retain=!0;continue}else m&&m.loaded&&(m.retain=!0);i+1<n&&this._retainChildren(r,h,i+1,n)}},_resetView:function(t){var e=t&&(t.pinch||t.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),e,e)},_animateZoom:function(t){this._setView(t.center,t.zoom,!0,t.noUpdate)},_clampZoom:function(t){var e=this.options;return e.minNativeZoom!==void 0&&t<e.minNativeZoom?e.minNativeZoom:e.maxNativeZoom!==void 0&&e.maxNativeZoom<t?e.maxNativeZoom:t},_setView:function(t,e,i,n){var r=Math.round(e);this.options.maxZoom!==void 0&&r>this.options.maxZoom||this.options.minZoom!==void 0&&r<this.options.minZoom?r=void 0:r=this._clampZoom(r);var h=this.options.updateWhenZooming&&r!==this._tileZoom;(!n||h)&&(this._tileZoom=r,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),r!==void 0&&this._update(t),i||this._pruneTiles(),this._noPrune=!!i),this._setZoomTransforms(t,e)},_setZoomTransforms:function(t,e){for(var i in this._levels)this._setZoomTransform(this._levels[i],t,e)},_setZoomTransform:function(t,e,i){var n=this._map.getZoomScale(i,t.zoom),r=t.origin.multiplyBy(n).subtract(this._map._getNewPixelOrigin(e,i)).round();T.any3d?Bt(t.el,r,n):K(t.el,r)},_resetGrid:function(){var t=this._map,e=t.options.crs,i=this._tileSize=this.getTileSize(),n=this._tileZoom,r=this._map.getPixelWorldBounds(this._tileZoom);r&&(this._globalTileRange=this._pxBoundsToTileRange(r)),this._wrapX=e.wrapLng&&!this.options.noWrap&&[Math.floor(t.project([0,e.wrapLng[0]],n).x/i.x),Math.ceil(t.project([0,e.wrapLng[1]],n).x/i.y)],this._wrapY=e.wrapLat&&!this.options.noWrap&&[Math.floor(t.project([e.wrapLat[0],0],n).y/i.x),Math.ceil(t.project([e.wrapLat[1],0],n).y/i.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(t){var e=this._map,i=e._animatingZoom?Math.max(e._animateToZoom,e.getZoom()):e.getZoom(),n=e.getZoomScale(i,this._tileZoom),r=e.project(t,this._tileZoom).floor(),h=e.getSize().divideBy(n*2);return new U(r.subtract(h),r.add(h))},_update:function(t){var e=this._map;if(e){var i=this._clampZoom(e.getZoom());if(t===void 0&&(t=e.getCenter()),this._tileZoom!==void 0){var n=this._getTiledPixelBounds(t),r=this._pxBoundsToTileRange(n),h=r.getCenter(),d=[],f=this.options.keepBuffer,m=new U(r.getBottomLeft().subtract([f,-f]),r.getTopRight().add([f,-f]));if(!(isFinite(r.min.x)&&isFinite(r.min.y)&&isFinite(r.max.x)&&isFinite(r.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var y in this._tiles){var P=this._tiles[y].coords;(P.z!==this._tileZoom||!m.contains(new A(P.x,P.y)))&&(this._tiles[y].current=!1)}if(Math.abs(i-this._tileZoom)>1){this._setView(t,i);return}for(var S=r.min.y;S<=r.max.y;S++)for(var I=r.min.x;I<=r.max.x;I++){var et=new A(I,S);if(et.z=this._tileZoom,!!this._isValidTile(et)){var X=this._tiles[this._tileCoordsToKey(et)];X?X.current=!0:d.push(et)}}if(d.sort(function(st,ee){return st.distanceTo(h)-ee.distanceTo(h)}),d.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var pt=document.createDocumentFragment();for(I=0;I<d.length;I++)this._addTile(d[I],pt);this._level.el.appendChild(pt)}}}},_isValidTile:function(t){var e=this._map.options.crs;if(!e.infinite){var i=this._globalTileRange;if(!e.wrapLng&&(t.x<i.min.x||t.x>i.max.x)||!e.wrapLat&&(t.y<i.min.y||t.y>i.max.y))return!1}if(!this.options.bounds)return!0;var n=this._tileCoordsToBounds(t);return G(this.options.bounds).overlaps(n)},_keyToBounds:function(t){return this._tileCoordsToBounds(this._keyToTileCoords(t))},_tileCoordsToNwSe:function(t){var e=this._map,i=this.getTileSize(),n=t.scaleBy(i),r=n.add(i),h=e.unproject(n,t.z),d=e.unproject(r,t.z);return[h,d]},_tileCoordsToBounds:function(t){var e=this._tileCoordsToNwSe(t),i=new rt(e[0],e[1]);return this.options.noWrap||(i=this._map.wrapLatLngBounds(i)),i},_tileCoordsToKey:function(t){return t.x+":"+t.y+":"+t.z},_keyToTileCoords:function(t){var e=t.split(":"),i=new A(+e[0],+e[1]);return i.z=+e[2],i},_removeTile:function(t){var e=this._tiles[t];e&&(q(e.el),delete this._tiles[t],this.fire("tileunload",{tile:e.el,coords:this._keyToTileCoords(t)}))},_initTile:function(t){O(t,"leaflet-tile");var e=this.getTileSize();t.style.width=e.x+"px",t.style.height=e.y+"px",t.onselectstart=b,t.onmousemove=b,T.ielt9&&this.options.opacity<1&&ut(t,this.options.opacity)},_addTile:function(t,e){var i=this._getTilePos(t),n=this._tileCoordsToKey(t),r=this.createTile(this._wrapCoords(t),c(this._tileReady,this,t));this._initTile(r),this.createTile.length<2&&nt(c(this._tileReady,this,t,null,r)),K(r,i),this._tiles[n]={el:r,coords:t,current:!0},e.appendChild(r),this.fire("tileloadstart",{tile:r,coords:t})},_tileReady:function(t,e,i){e&&this.fire("tileerror",{error:e,tile:i,coords:t});var n=this._tileCoordsToKey(t);i=this._tiles[n],i&&(i.loaded=+new Date,this._map._fadeAnimated?(ut(i.el,0),ct(this._fadeFrame),this._fadeFrame=nt(this._updateOpacity,this)):(i.active=!0,this._pruneTiles()),e||(O(i.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:i.el,coords:t})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),T.ielt9||!this._map._fadeAnimated?nt(this._pruneTiles,this):setTimeout(c(this._pruneTiles,this),250)))},_getTilePos:function(t){return t.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(t){var e=new A(this._wrapX?_(t.x,this._wrapX):t.x,this._wrapY?_(t.y,this._wrapY):t.y);return e.z=t.z,e},_pxBoundsToTileRange:function(t){var e=this.getTileSize();return new U(t.min.unscaleBy(e).floor(),t.max.unscaleBy(e).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var t in this._tiles)if(!this._tiles[t].loaded)return!1;return!0}});function ga(t){return new $e(t)}var te=$e.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(t,e){this._url=t,e=$(this,e),e.detectRetina&&T.retina&&e.maxZoom>0?(e.tileSize=Math.floor(e.tileSize/2),e.zoomReverse?(e.zoomOffset--,e.minZoom=Math.min(e.maxZoom,e.minZoom+1)):(e.zoomOffset++,e.maxZoom=Math.max(e.minZoom,e.maxZoom-1)),e.minZoom=Math.max(0,e.minZoom)):e.zoomReverse?e.minZoom=Math.min(e.maxZoom,e.minZoom):e.maxZoom=Math.max(e.minZoom,e.maxZoom),typeof e.subdomains=="string"&&(e.subdomains=e.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(t,e){return this._url===t&&e===void 0&&(e=!0),this._url=t,e||this.redraw(),this},createTile:function(t,e){var i=document.createElement("img");return C(i,"load",c(this._tileOnLoad,this,e,i)),C(i,"error",c(this._tileOnError,this,e,i)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(i.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(i.referrerPolicy=this.options.referrerPolicy),i.alt="",i.src=this.getTileUrl(t),i},getTileUrl:function(t){var e={r:T.retina?"@2x":"",s:this._getSubdomain(t),x:t.x,y:t.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var i=this._globalTileRange.max.y-t.y;this.options.tms&&(e.y=i),e["-y"]=i}return ht(this._url,o(e,this.options))},_tileOnLoad:function(t,e){T.ielt9?setTimeout(c(t,this,null,e),0):t(null,e)},_tileOnError:function(t,e,i){var n=this.options.errorTileUrl;n&&e.getAttribute("src")!==n&&(e.src=n),t(i,e)},_onTileRemove:function(t){t.tile.onload=null},_getZoomForUrl:function(){var t=this._tileZoom,e=this.options.maxZoom,i=this.options.zoomReverse,n=this.options.zoomOffset;return i&&(t=e-t),t+n},_getSubdomain:function(t){var e=Math.abs(t.x+t.y)%this.options.subdomains.length;return this.options.subdomains[e]},_abortLoading:function(){var t,e;for(t in this._tiles)if(this._tiles[t].coords.z!==this._tileZoom&&(e=this._tiles[t].el,e.onload=b,e.onerror=b,!e.complete)){e.src=Vt;var i=this._tiles[t].coords;q(e),delete this._tiles[t],this.fire("tileabort",{tile:e,coords:i})}},_removeTile:function(t){var e=this._tiles[t];if(e)return e.el.setAttribute("src",Vt),$e.prototype._removeTile.call(this,t)},_tileReady:function(t,e,i){if(!(!this._map||i&&i.getAttribute("src")===Vt))return $e.prototype._tileReady.call(this,t,e,i)}});function No(t,e){return new te(t,e)}var Do=te.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(t,e){this._url=t;var i=o({},this.defaultWmsParams);for(var n in e)n in this.options||(i[n]=e[n]);e=$(this,e);var r=e.detectRetina&&T.retina?2:1,h=this.getTileSize();i.width=h.x*r,i.height=h.y*r,this.wmsParams=i},onAdd:function(t){this._crs=this.options.crs||t.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var e=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[e]=this._crs.code,te.prototype.onAdd.call(this,t)},getTileUrl:function(t){var e=this._tileCoordsToNwSe(t),i=this._crs,n=ot(i.project(e[0]),i.project(e[1])),r=n.min,h=n.max,d=(this._wmsVersion>=1.3&&this._crs===Ao?[r.y,r.x,h.y,h.x]:[r.x,r.y,h.x,h.y]).join(","),f=te.prototype.getTileUrl.call(this,t);return f+z(this.wmsParams,f,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+d},setParams:function(t,e){return o(this.wmsParams,t),e||this.redraw(),this}});function va(t,e){return new Do(t,e)}te.WMS=Do,No.wms=va;var Tt=mt.extend({options:{padding:.1},initialize:function(t){$(this,t),u(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),O(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var t={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(t.zoomanim=this._onAnimZoom),t},_onAnimZoom:function(t){this._updateTransform(t.center,t.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(t,e){var i=this._map.getZoomScale(e,this._zoom),n=this._map.getSize().multiplyBy(.5+this.options.padding),r=this._map.project(this._center,e),h=n.multiplyBy(-i).add(r).subtract(this._map._getNewPixelOrigin(t,e));T.any3d?Bt(this._container,h,i):K(this._container,h)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var t in this._layers)this._layers[t]._reset()},_onZoomEnd:function(){for(var t in this._layers)this._layers[t]._project()},_updatePaths:function(){for(var t in this._layers)this._layers[t]._update()},_update:function(){var t=this.options.padding,e=this._map.getSize(),i=this._map.containerPointToLayerPoint(e.multiplyBy(-t)).round();this._bounds=new U(i,i.add(e.multiplyBy(1+t*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),Ho=Tt.extend({options:{tolerance:0},getEvents:function(){var t=Tt.prototype.getEvents.call(this);return t.viewprereset=this._onViewPreReset,t},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Tt.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var t=this._container=document.createElement("canvas");C(t,"mousemove",this._onMouseMove,this),C(t,"click dblclick mousedown mouseup contextmenu",this._onClick,this),C(t,"mouseout",this._handleMouseOut,this),t._leaflet_disable_events=!0,this._ctx=t.getContext("2d")},_destroyContainer:function(){ct(this._redrawRequest),delete this._ctx,q(this._container),W(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var t;this._redrawBounds=null;for(var e in this._layers)t=this._layers[e],t._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Tt.prototype._update.call(this);var t=this._bounds,e=this._container,i=t.getSize(),n=T.retina?2:1;K(e,t.min),e.width=n*i.x,e.height=n*i.y,e.style.width=i.x+"px",e.style.height=i.y+"px",T.retina&&this._ctx.scale(2,2),this._ctx.translate(-t.min.x,-t.min.y),this.fire("update")}},_reset:function(){Tt.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(t){this._updateDashArray(t),this._layers[u(t)]=t;var e=t._order={layer:t,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=e),this._drawLast=e,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(t){this._requestRedraw(t)},_removePath:function(t){var e=t._order,i=e.next,n=e.prev;i?i.prev=n:this._drawLast=n,n?n.next=i:this._drawFirst=i,delete t._order,delete this._layers[u(t)],this._requestRedraw(t)},_updatePath:function(t){this._extendRedrawBounds(t),t._project(),t._update(),this._requestRedraw(t)},_updateStyle:function(t){this._updateDashArray(t),this._requestRedraw(t)},_updateDashArray:function(t){if(typeof t.options.dashArray=="string"){var e=t.options.dashArray.split(/[, ]+/),i=[],n,r;for(r=0;r<e.length;r++){if(n=Number(e[r]),isNaN(n))return;i.push(n)}t.options._dashArray=i}else t.options._dashArray=t.options.dashArray},_requestRedraw:function(t){this._map&&(this._extendRedrawBounds(t),this._redrawRequest=this._redrawRequest||nt(this._redraw,this))},_extendRedrawBounds:function(t){if(t._pxBounds){var e=(t.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new U,this._redrawBounds.extend(t._pxBounds.min.subtract([e,e])),this._redrawBounds.extend(t._pxBounds.max.add([e,e]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var t=this._redrawBounds;if(t){var e=t.getSize();this._ctx.clearRect(t.min.x,t.min.y,e.x,e.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var t,e=this._redrawBounds;if(this._ctx.save(),e){var i=e.getSize();this._ctx.beginPath(),this._ctx.rect(e.min.x,e.min.y,i.x,i.y),this._ctx.clip()}this._drawing=!0;for(var n=this._drawFirst;n;n=n.next)t=n.layer,(!e||t._pxBounds&&t._pxBounds.intersects(e))&&t._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(t,e){if(this._drawing){var i,n,r,h,d=t._parts,f=d.length,m=this._ctx;if(f){for(m.beginPath(),i=0;i<f;i++){for(n=0,r=d[i].length;n<r;n++)h=d[i][n],m[n?"lineTo":"moveTo"](h.x,h.y);e&&m.closePath()}this._fillStroke(m,t)}}},_updateCircle:function(t){if(!(!this._drawing||t._empty())){var e=t._point,i=this._ctx,n=Math.max(Math.round(t._radius),1),r=(Math.max(Math.round(t._radiusY),1)||n)/n;r!==1&&(i.save(),i.scale(1,r)),i.beginPath(),i.arc(e.x,e.y/r,n,0,Math.PI*2,!1),r!==1&&i.restore(),this._fillStroke(i,t)}},_fillStroke:function(t,e){var i=e.options;i.fill&&(t.globalAlpha=i.fillOpacity,t.fillStyle=i.fillColor||i.color,t.fill(i.fillRule||"evenodd")),i.stroke&&i.weight!==0&&(t.setLineDash&&t.setLineDash(e.options&&e.options._dashArray||[]),t.globalAlpha=i.opacity,t.lineWidth=i.weight,t.strokeStyle=i.color,t.lineCap=i.lineCap,t.lineJoin=i.lineJoin,t.stroke())},_onClick:function(t){for(var e=this._map.mouseEventToLayerPoint(t),i,n,r=this._drawFirst;r;r=r.next)i=r.layer,i.options.interactive&&i._containsPoint(e)&&(!(t.type==="click"||t.type==="preclick")||!this._map._draggableMoved(i))&&(n=i);this._fireEvent(n?[n]:!1,t)},_onMouseMove:function(t){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var e=this._map.mouseEventToLayerPoint(t);this._handleMouseHover(t,e)}},_handleMouseOut:function(t){var e=this._hoveredLayer;e&&(j(this._container,"leaflet-interactive"),this._fireEvent([e],t,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(t,e){if(!this._mouseHoverThrottled){for(var i,n,r=this._drawFirst;r;r=r.next)i=r.layer,i.options.interactive&&i._containsPoint(e)&&(n=i);n!==this._hoveredLayer&&(this._handleMouseOut(t),n&&(O(this._container,"leaflet-interactive"),this._fireEvent([n],t,"mouseover"),this._hoveredLayer=n)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,t),this._mouseHoverThrottled=!0,setTimeout(c(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(t,e,i){this._map._fireDOMEvent(e,i||e.type,t)},_bringToFront:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(i)i.prev=n;else return;n?n.next=i:i&&(this._drawFirst=i),e.prev=this._drawLast,this._drawLast.next=e,e.next=null,this._drawLast=e,this._requestRedraw(t)}},_bringToBack:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(n)n.next=i;else return;i?i.prev=n:n&&(this._drawLast=n),e.prev=null,e.next=this._drawFirst,this._drawFirst.prev=e,this._drawFirst=e,this._requestRedraw(t)}}});function Wo(t){return T.canvas?new Ho(t):null}var Le=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(t){return document.createElement("<lvml:"+t+' class="lvml">')}}catch{}return function(t){return document.createElement("<"+t+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),ya={_initContainer:function(){this._container=R("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Tt.prototype._update.call(this),this.fire("update"))},_initPath:function(t){var e=t._container=Le("shape");O(e,"leaflet-vml-shape "+(this.options.className||"")),e.coordsize="1 1",t._path=Le("path"),e.appendChild(t._path),this._updateStyle(t),this._layers[u(t)]=t},_addPath:function(t){var e=t._container;this._container.appendChild(e),t.options.interactive&&t.addInteractiveTarget(e)},_removePath:function(t){var e=t._container;q(e),t.removeInteractiveTarget(e),delete this._layers[u(t)]},_updateStyle:function(t){var e=t._stroke,i=t._fill,n=t.options,r=t._container;r.stroked=!!n.stroke,r.filled=!!n.fill,n.stroke?(e||(e=t._stroke=Le("stroke")),r.appendChild(e),e.weight=n.weight+"px",e.color=n.color,e.opacity=n.opacity,n.dashArray?e.dashStyle=F(n.dashArray)?n.dashArray.join(" "):n.dashArray.replace(/( *, *)/g," "):e.dashStyle="",e.endcap=n.lineCap.replace("butt","flat"),e.joinstyle=n.lineJoin):e&&(r.removeChild(e),t._stroke=null),n.fill?(i||(i=t._fill=Le("fill")),r.appendChild(i),i.color=n.fillColor||n.color,i.opacity=n.fillOpacity):i&&(r.removeChild(i),t._fill=null)},_updateCircle:function(t){var e=t._point.round(),i=Math.round(t._radius),n=Math.round(t._radiusY||i);this._setPath(t,t._empty()?"M0 0":"AL "+e.x+","+e.y+" "+i+","+n+" 0,"+65535*360)},_setPath:function(t,e){t._path.v=e},_bringToFront:function(t){Gt(t._container)},_bringToBack:function(t){Kt(t._container)}},oi=T.vml?Le:qn,Me=Tt.extend({_initContainer:function(){this._container=oi("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=oi("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){q(this._container),W(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Tt.prototype._update.call(this);var t=this._bounds,e=t.getSize(),i=this._container;(!this._svgSize||!this._svgSize.equals(e))&&(this._svgSize=e,i.setAttribute("width",e.x),i.setAttribute("height",e.y)),K(i,t.min),i.setAttribute("viewBox",[t.min.x,t.min.y,e.x,e.y].join(" ")),this.fire("update")}},_initPath:function(t){var e=t._path=oi("path");t.options.className&&O(e,t.options.className),t.options.interactive&&O(e,"leaflet-interactive"),this._updateStyle(t),this._layers[u(t)]=t},_addPath:function(t){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(t._path),t.addInteractiveTarget(t._path)},_removePath:function(t){q(t._path),t.removeInteractiveTarget(t._path),delete this._layers[u(t)]},_updatePath:function(t){t._project(),t._update()},_updateStyle:function(t){var e=t._path,i=t.options;e&&(i.stroke?(e.setAttribute("stroke",i.color),e.setAttribute("stroke-opacity",i.opacity),e.setAttribute("stroke-width",i.weight),e.setAttribute("stroke-linecap",i.lineCap),e.setAttribute("stroke-linejoin",i.lineJoin),i.dashArray?e.setAttribute("stroke-dasharray",i.dashArray):e.removeAttribute("stroke-dasharray"),i.dashOffset?e.setAttribute("stroke-dashoffset",i.dashOffset):e.removeAttribute("stroke-dashoffset")):e.setAttribute("stroke","none"),i.fill?(e.setAttribute("fill",i.fillColor||i.color),e.setAttribute("fill-opacity",i.fillOpacity),e.setAttribute("fill-rule",i.fillRule||"evenodd")):e.setAttribute("fill","none"))},_updatePoly:function(t,e){this._setPath(t,Vn(t._parts,e))},_updateCircle:function(t){var e=t._point,i=Math.max(Math.round(t._radius),1),n=Math.max(Math.round(t._radiusY),1)||i,r="a"+i+","+n+" 0 1,0 ",h=t._empty()?"M0 0":"M"+(e.x-i)+","+e.y+r+i*2+",0 "+r+-i*2+",0 ";this._setPath(t,h)},_setPath:function(t,e){t._path.setAttribute("d",e)},_bringToFront:function(t){Gt(t._path)},_bringToBack:function(t){Kt(t._path)}});T.vml&&Me.include(ya);function Fo(t){return T.svg||T.vml?new Me(t):null}Z.include({getRenderer:function(t){var e=t.options.renderer||this._getPaneRenderer(t.options.pane)||this.options.renderer||this._renderer;return e||(e=this._renderer=this._createRenderer()),this.hasLayer(e)||this.addLayer(e),e},_getPaneRenderer:function(t){if(t==="overlayPane"||t===void 0)return!1;var e=this._paneRenderers[t];return e===void 0&&(e=this._createRenderer({pane:t}),this._paneRenderers[t]=e),e},_createRenderer:function(t){return this.options.preferCanvas&&Wo(t)||Fo(t)}});var Uo=Xt.extend({initialize:function(t,e){Xt.prototype.initialize.call(this,this._boundsToLatLngs(t),e)},setBounds:function(t){return this.setLatLngs(this._boundsToLatLngs(t))},_boundsToLatLngs:function(t){return t=G(t),[t.getSouthWest(),t.getNorthWest(),t.getNorthEast(),t.getSouthEast()]}});function ba(t,e){return new Uo(t,e)}Me.create=oi,Me.pointsToPath=Vn,Mt.geometryToLayer=Je,Mt.coordsToLatLng=en,Mt.coordsToLatLngs=Xe,Mt.latLngToCoords=nn,Mt.latLngsToCoords=Qe,Mt.getFeature=Qt,Mt.asFeature=ti,Z.mergeOptions({boxZoom:!0});var qo=bt.extend({initialize:function(t){this._map=t,this._container=t._container,this._pane=t._panes.overlayPane,this._resetStateTimeout=0,t.on("unload",this._destroy,this)},addHooks:function(){C(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){W(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){q(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(t){if(!t.shiftKey||t.which!==1&&t.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),ge(),Ri(),this._startPoint=this._map.mouseEventToContainerPoint(t),C(document,{contextmenu:Nt,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(t){this._moved||(this._moved=!0,this._box=R("div","leaflet-zoom-box",this._container),O(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(t);var e=new U(this._point,this._startPoint),i=e.getSize();K(this._box,e.min),this._box.style.width=i.x+"px",this._box.style.height=i.y+"px"},_finish:function(){this._moved&&(q(this._box),j(this._container,"leaflet-crosshair")),ve(),Ni(),W(document,{contextmenu:Nt,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(t){if(!(t.which!==1&&t.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(c(this._resetState,this),0);var e=new rt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(e).fire("boxzoomend",{boxZoomBounds:e})}},_onKeyDown:function(t){t.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});Z.addInitHook("addHandler","boxZoom",qo),Z.mergeOptions({doubleClickZoom:!0});var Vo=bt.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(t){var e=this._map,i=e.getZoom(),n=e.options.zoomDelta,r=t.originalEvent.shiftKey?i-n:i+n;e.options.doubleClickZoom==="center"?e.setZoom(r):e.setZoomAround(t.containerPoint,r)}});Z.addInitHook("addHandler","doubleClickZoom",Vo),Z.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var jo=bt.extend({addHooks:function(){if(!this._draggable){var t=this._map;this._draggable=new Et(t._mapPane,t._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),t.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),t.on("zoomend",this._onZoomEnd,this),t.whenReady(this._onZoomEnd,this))}O(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){j(this._map._container,"leaflet-grab"),j(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var t=this._map;if(t._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var e=G(this._map.options.maxBounds);this._offsetLimit=ot(this._map.latLngToContainerPoint(e.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(e.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;t.fire("movestart").fire("dragstart"),t.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(t){if(this._map.options.inertia){var e=this._lastTime=+new Date,i=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(i),this._times.push(e),this._prunePositions(e)}this._map.fire("move",t).fire("drag",t)},_prunePositions:function(t){for(;this._positions.length>1&&t-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var t=this._map.getSize().divideBy(2),e=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=e.subtract(t).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(t,e){return t-(t-e)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var t=this._draggable._newPos.subtract(this._draggable._startPos),e=this._offsetLimit;t.x<e.min.x&&(t.x=this._viscousLimit(t.x,e.min.x)),t.y<e.min.y&&(t.y=this._viscousLimit(t.y,e.min.y)),t.x>e.max.x&&(t.x=this._viscousLimit(t.x,e.max.x)),t.y>e.max.y&&(t.y=this._viscousLimit(t.y,e.max.y)),this._draggable._newPos=this._draggable._startPos.add(t)}},_onPreDragWrap:function(){var t=this._worldWidth,e=Math.round(t/2),i=this._initialWorldOffset,n=this._draggable._newPos.x,r=(n-e+i)%t+e-i,h=(n+e+i)%t-e-i,d=Math.abs(r+i)<Math.abs(h+i)?r:h;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=d},_onDragEnd:function(t){var e=this._map,i=e.options,n=!i.inertia||t.noInertia||this._times.length<2;if(e.fire("dragend",t),n)e.fire("moveend");else{this._prunePositions(+new Date);var r=this._lastPos.subtract(this._positions[0]),h=(this._lastTime-this._times[0])/1e3,d=i.easeLinearity,f=r.multiplyBy(d/h),m=f.distanceTo([0,0]),y=Math.min(i.inertiaMaxSpeed,m),P=f.multiplyBy(y/m),S=y/(i.inertiaDeceleration*d),I=P.multiplyBy(-S/2).round();!I.x&&!I.y?e.fire("moveend"):(I=e._limitOffset(I,e.options.maxBounds),nt(function(){e.panBy(I,{duration:S,easeLinearity:d,noMoveStart:!0,animate:!0})}))}}});Z.addInitHook("addHandler","dragging",jo),Z.mergeOptions({keyboard:!0,keyboardPanDelta:80});var Go=bt.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(t){this._map=t,this._setPanDelta(t.options.keyboardPanDelta),this._setZoomDelta(t.options.zoomDelta)},addHooks:function(){var t=this._map._container;t.tabIndex<=0&&(t.tabIndex="0"),C(t,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),W(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var t=document.body,e=document.documentElement,i=t.scrollTop||e.scrollTop,n=t.scrollLeft||e.scrollLeft;this._map._container.focus(),window.scrollTo(n,i)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(t){var e=this._panKeys={},i=this.keyCodes,n,r;for(n=0,r=i.left.length;n<r;n++)e[i.left[n]]=[-1*t,0];for(n=0,r=i.right.length;n<r;n++)e[i.right[n]]=[t,0];for(n=0,r=i.down.length;n<r;n++)e[i.down[n]]=[0,t];for(n=0,r=i.up.length;n<r;n++)e[i.up[n]]=[0,-1*t]},_setZoomDelta:function(t){var e=this._zoomKeys={},i=this.keyCodes,n,r;for(n=0,r=i.zoomIn.length;n<r;n++)e[i.zoomIn[n]]=t;for(n=0,r=i.zoomOut.length;n<r;n++)e[i.zoomOut[n]]=-t},_addHooks:function(){C(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){W(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(t){if(!(t.altKey||t.ctrlKey||t.metaKey)){var e=t.keyCode,i=this._map,n;if(e in this._panKeys){if(!i._panAnim||!i._panAnim._inProgress)if(n=this._panKeys[e],t.shiftKey&&(n=E(n).multiplyBy(3)),i.options.maxBounds&&(n=i._limitOffset(E(n),i.options.maxBounds)),i.options.worldCopyJump){var r=i.wrapLatLng(i.unproject(i.project(i.getCenter()).add(n)));i.panTo(r)}else i.panBy(n)}else if(e in this._zoomKeys)i.setZoom(i.getZoom()+(t.shiftKey?3:1)*this._zoomKeys[e]);else if(e===27&&i._popup&&i._popup.options.closeOnEscapeKey)i.closePopup();else return;Nt(t)}}});Z.addInitHook("addHandler","keyboard",Go),Z.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var Ko=bt.extend({addHooks:function(){C(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){W(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(t){var e=yo(t),i=this._map.options.wheelDebounceTime;this._delta+=e,this._lastMousePos=this._map.mouseEventToContainerPoint(t),this._startTime||(this._startTime=+new Date);var n=Math.max(i-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(c(this._performZoom,this),n),Nt(t)},_performZoom:function(){var t=this._map,e=t.getZoom(),i=this._map.options.zoomSnap||0;t._stop();var n=this._delta/(this._map.options.wheelPxPerZoomLevel*4),r=4*Math.log(2/(1+Math.exp(-Math.abs(n))))/Math.LN2,h=i?Math.ceil(r/i)*i:r,d=t._limitZoom(e+(this._delta>0?h:-h))-e;this._delta=0,this._startTime=null,d&&(t.options.scrollWheelZoom==="center"?t.setZoom(e+d):t.setZoomAround(this._lastMousePos,e+d))}});Z.addInitHook("addHandler","scrollWheelZoom",Ko);var wa=600;Z.mergeOptions({tapHold:T.touchNative&&T.safari&&T.mobile,tapTolerance:15});var Yo=bt.extend({addHooks:function(){C(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){W(this._map._container,"touchstart",this._onDown,this)},_onDown:function(t){if(clearTimeout(this._holdTimeout),t.touches.length===1){var e=t.touches[0];this._startPos=this._newPos=new A(e.clientX,e.clientY),this._holdTimeout=setTimeout(c(function(){this._cancel(),this._isTapValid()&&(C(document,"touchend",Q),C(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",e))},this),wa),C(document,"touchend touchcancel contextmenu",this._cancel,this),C(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function t(){W(document,"touchend",Q),W(document,"touchend touchcancel",t)},_cancel:function(){clearTimeout(this._holdTimeout),W(document,"touchend touchcancel contextmenu",this._cancel,this),W(document,"touchmove",this._onMove,this)},_onMove:function(t){var e=t.touches[0];this._newPos=new A(e.clientX,e.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(t,e){var i=new MouseEvent(t,{bubbles:!0,cancelable:!0,view:window,screenX:e.screenX,screenY:e.screenY,clientX:e.clientX,clientY:e.clientY});i._simulated=!0,e.target.dispatchEvent(i)}});Z.addInitHook("addHandler","tapHold",Yo),Z.mergeOptions({touchZoom:T.touch,bounceAtZoomLimits:!0});var Jo=bt.extend({addHooks:function(){O(this._map._container,"leaflet-touch-zoom"),C(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){j(this._map._container,"leaflet-touch-zoom"),W(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(t){var e=this._map;if(!(!t.touches||t.touches.length!==2||e._animatingZoom||this._zooming)){var i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]);this._centerPoint=e.getSize()._divideBy(2),this._startLatLng=e.containerPointToLatLng(this._centerPoint),e.options.touchZoom!=="center"&&(this._pinchStartLatLng=e.containerPointToLatLng(i.add(n)._divideBy(2))),this._startDist=i.distanceTo(n),this._startZoom=e.getZoom(),this._moved=!1,this._zooming=!0,e._stop(),C(document,"touchmove",this._onTouchMove,this),C(document,"touchend touchcancel",this._onTouchEnd,this),Q(t)}},_onTouchMove:function(t){if(!(!t.touches||t.touches.length!==2||!this._zooming)){var e=this._map,i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]),r=i.distanceTo(n)/this._startDist;if(this._zoom=e.getScaleZoom(r,this._startZoom),!e.options.bounceAtZoomLimits&&(this._zoom<e.getMinZoom()&&r<1||this._zoom>e.getMaxZoom()&&r>1)&&(this._zoom=e._limitZoom(this._zoom)),e.options.touchZoom==="center"){if(this._center=this._startLatLng,r===1)return}else{var h=i._add(n)._divideBy(2)._subtract(this._centerPoint);if(r===1&&h.x===0&&h.y===0)return;this._center=e.unproject(e.project(this._pinchStartLatLng,this._zoom).subtract(h),this._zoom)}this._moved||(e._moveStart(!0,!1),this._moved=!0),ct(this._animRequest);var d=c(e._move,e,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=nt(d,this,!0),Q(t)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,ct(this._animRequest),W(document,"touchmove",this._onTouchMove,this),W(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});Z.addInitHook("addHandler","touchZoom",Jo),Z.BoxZoom=qo,Z.DoubleClickZoom=Vo,Z.Drag=jo,Z.Keyboard=Go,Z.ScrollWheelZoom=Ko,Z.TapHold=Yo,Z.TouchZoom=Jo,l.Bounds=U,l.Browser=T,l.CRS=Pt,l.Canvas=Ho,l.Circle=tn,l.CircleMarker=Ye,l.Class=xt,l.Control=ft,l.DivIcon=Ro,l.DivOverlay=wt,l.DomEvent=Ns,l.DomUtil=Zs,l.Draggable=Et,l.Evented=de,l.FeatureGroup=$t,l.GeoJSON=Mt,l.GridLayer=$e,l.Handler=bt,l.Icon=Jt,l.ImageOverlay=ei,l.LatLng=D,l.LatLngBounds=rt,l.Layer=mt,l.LayerGroup=Yt,l.LineUtil=Xs,l.Map=Z,l.Marker=Ke,l.Mixin=Vs,l.Path=At,l.Point=A,l.PolyUtil=js,l.Polygon=Xt,l.Polyline=Lt,l.Popup=ii,l.PosAnimation=bo,l.Projection=Qs,l.Rectangle=Uo,l.Renderer=Tt,l.SVG=Me,l.SVGOverlay=Zo,l.TileLayer=te,l.Tooltip=ni,l.Transformation=Mi,l.Util=rs,l.VideoOverlay=Bo,l.bind=c,l.bounds=ot,l.canvas=Wo,l.circle=aa,l.circleMarker=sa,l.control=we,l.divIcon=_a,l.extend=o,l.featureGroup=na,l.geoJSON=Io,l.geoJson=ca,l.gridLayer=ga,l.icon=oa,l.imageOverlay=ua,l.latLng=B,l.latLngBounds=G,l.layerGroup=ia,l.map=Ds,l.marker=ra,l.point=E,l.polygon=ha,l.polyline=la,l.popup=fa,l.rectangle=ba,l.setOptions=$,l.stamp=u,l.svg=Fo,l.svgOverlay=pa,l.tileLayer=No,l.tooltip=ma,l.transformation=pe,l.version=s,l.videoOverlay=da;var xa=window.L;l.noConflict=function(){return window.L=xa,this},window.L=l}))});var si=globalThis,ai=si.ShadowRoot&&(si.ShadyCSS===void 0||si.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,an=Symbol(),ir=new WeakMap,Te=class{constructor(s,o,a){if(this._$cssResult$=!0,a!==an)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=o}get styleSheet(){let s=this.o,o=this.t;if(ai&&s===void 0){let a=o!==void 0&&o.length===1;a&&(s=ir.get(o)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),a&&ir.set(o,s))}return s}toString(){return this.cssText}},li=l=>new Te(typeof l=="string"?l:l+"",void 0,an),Ht=(l,...s)=>{let o=l.length===1?l[0]:s.reduce((a,c,p)=>a+(u=>{if(u._$cssResult$===!0)return u.cssText;if(typeof u=="number")return u;throw Error("Value passed to 'css' function must be a 'css' function result: "+u+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(c)+l[p+1],l[0]);return new Te(o,l,an)},nr=(l,s)=>{if(ai)l.adoptedStyleSheets=s.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of s){let a=document.createElement("style"),c=si.litNonce;c!==void 0&&a.setAttribute("nonce",c),a.textContent=o.cssText,l.appendChild(a)}},ln=ai?l=>l:l=>l instanceof CSSStyleSheet?(s=>{let o="";for(let a of s.cssRules)o+=a.cssText;return li(o)})(l):l;var{is:Ra,defineProperty:Na,getOwnPropertyDescriptor:Da,getOwnPropertyNames:Ha,getOwnPropertySymbols:Wa,getPrototypeOf:Fa}=Object,hi=globalThis,or=hi.trustedTypes,Ua=or?or.emptyScript:"",qa=hi.reactiveElementPolyfillSupport,Se=(l,s)=>l,ke={toAttribute(l,s){switch(s){case Boolean:l=l?Ua:null;break;case Object:case Array:l=l==null?l:JSON.stringify(l)}return l},fromAttribute(l,s){let o=l;switch(s){case Boolean:o=l!==null;break;case Number:o=l===null?null:Number(l);break;case Object:case Array:try{o=JSON.parse(l)}catch{o=null}}return o}},ci=(l,s)=>!Ra(l,s),rr={attribute:!0,type:String,converter:ke,reflect:!1,useDefault:!1,hasChanged:ci};Symbol.metadata??=Symbol("metadata"),hi.litPropertyMetadata??=new WeakMap;var St=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,o=rr){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(s,o),!o.noAccessor){let a=Symbol(),c=this.getPropertyDescriptor(s,a,o);c!==void 0&&Na(this.prototype,s,c)}}static getPropertyDescriptor(s,o,a){let{get:c,set:p}=Da(this.prototype,s)??{get(){return this[o]},set(u){this[o]=u}};return{get:c,set(u){let v=c?.call(this);p?.call(this,u),this.requestUpdate(s,v,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??rr}static _$Ei(){if(this.hasOwnProperty(Se("elementProperties")))return;let s=Fa(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(Se("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Se("properties"))){let o=this.properties,a=[...Ha(o),...Wa(o)];for(let c of a)this.createProperty(c,o[c])}let s=this[Symbol.metadata];if(s!==null){let o=litPropertyMetadata.get(s);if(o!==void 0)for(let[a,c]of o)this.elementProperties.set(a,c)}this._$Eh=new Map;for(let[o,a]of this.elementProperties){let c=this._$Eu(o,a);c!==void 0&&this._$Eh.set(c,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let o=[];if(Array.isArray(s)){let a=new Set(s.flat(1/0).reverse());for(let c of a)o.unshift(ln(c))}else s!==void 0&&o.push(ln(s));return o}static _$Eu(s,o){let a=o.attribute;return a===!1?void 0:typeof a=="string"?a:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,o=this.constructor.elementProperties;for(let a of o.keys())this.hasOwnProperty(a)&&(s.set(a,this[a]),delete this[a]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return nr(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,o,a){this._$AK(s,a)}_$ET(s,o){let a=this.constructor.elementProperties.get(s),c=this.constructor._$Eu(s,a);if(c!==void 0&&a.reflect===!0){let p=(a.converter?.toAttribute!==void 0?a.converter:ke).toAttribute(o,a.type);this._$Em=s,p==null?this.removeAttribute(c):this.setAttribute(c,p),this._$Em=null}}_$AK(s,o){let a=this.constructor,c=a._$Eh.get(s);if(c!==void 0&&this._$Em!==c){let p=a.getPropertyOptions(c),u=typeof p.converter=="function"?{fromAttribute:p.converter}:p.converter?.fromAttribute!==void 0?p.converter:ke;this._$Em=c;let v=u.fromAttribute(o,p.type);this[c]=v??this._$Ej?.get(c)??v,this._$Em=null}}requestUpdate(s,o,a,c=!1,p){if(s!==void 0){let u=this.constructor;if(c===!1&&(p=this[s]),a??=u.getPropertyOptions(s),!((a.hasChanged??ci)(p,o)||a.useDefault&&a.reflect&&p===this._$Ej?.get(s)&&!this.hasAttribute(u._$Eu(s,a))))return;this.C(s,o,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,o,{useDefault:a,reflect:c,wrapped:p},u){a&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,u??o??this[s]),p!==!0||u!==void 0)||(this._$AL.has(s)||(this.hasUpdated||a||(o=void 0),this._$AL.set(s,o)),c===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[c,p]of this._$Ep)this[c]=p;this._$Ep=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[c,p]of a){let{wrapped:u}=p,v=this[c];u!==!0||this._$AL.has(c)||v===void 0||this.C(c,void 0,p,v)}}let s=!1,o=this._$AL;try{s=this.shouldUpdate(o),s?(this.willUpdate(o),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(o)):this._$EM()}catch(a){throw s=!1,this._$EM(),a}s&&this._$AE(o)}willUpdate(s){}_$AE(s){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(s){}firstUpdated(s){}};St.elementStyles=[],St.shadowRootOptions={mode:"open"},St[Se("elementProperties")]=new Map,St[Se("finalized")]=new Map,qa?.({ReactiveElement:St}),(hi.reactiveElementVersions??=[]).push("2.1.2");var mn=globalThis,sr=l=>l,ui=mn.trustedTypes,ar=ui?ui.createPolicy("lit-html",{createHTML:l=>l}):void 0,pr="$lit$",Ct=`lit$${Math.random().toFixed(9).slice(2)}$`,fr="?"+Ct,Va=`<${fr}>`,Ut=document,Ee=()=>Ut.createComment(""),Ae=l=>l===null||typeof l!="object"&&typeof l!="function",_n=Array.isArray,ja=l=>_n(l)||typeof l?.[Symbol.iterator]=="function",hn=`[ 	
\f\r]`,ze=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,lr=/-->/g,hr=/>/g,Wt=RegExp(`>|${hn}(?:([^\\s"'>=/]+)(${hn}*=${hn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),cr=/'/g,ur=/"/g,mr=/^(?:script|style|textarea|title)$/i,gn=l=>(s,...o)=>({_$litType$:l,strings:s,values:o}),g=gn(1),N=gn(2),ml=gn(3),qt=Symbol.for("lit-noChange"),w=Symbol.for("lit-nothing"),dr=new WeakMap,Ft=Ut.createTreeWalker(Ut,129);function _r(l,s){if(!_n(l)||!l.hasOwnProperty("raw"))throw Error("invalid template strings array");return ar!==void 0?ar.createHTML(s):s}var Ga=(l,s)=>{let o=l.length-1,a=[],c,p=s===2?"<svg>":s===3?"<math>":"",u=ze;for(let v=0;v<o;v++){let _=l[v],b,x,M=-1,k=0;for(;k<_.length&&(u.lastIndex=k,x=u.exec(_),x!==null);)k=u.lastIndex,u===ze?x[1]==="!--"?u=lr:x[1]!==void 0?u=hr:x[2]!==void 0?(mr.test(x[2])&&(c=RegExp("</"+x[2],"g")),u=Wt):x[3]!==void 0&&(u=Wt):u===Wt?x[0]===">"?(u=c??ze,M=-1):x[1]===void 0?M=-2:(M=u.lastIndex-x[2].length,b=x[1],u=x[3]===void 0?Wt:x[3]==='"'?ur:cr):u===ur||u===cr?u=Wt:u===lr||u===hr?u=ze:(u=Wt,c=void 0);let $=u===Wt&&l[v+1].startsWith("/>")?" ":"";p+=u===ze?_+Va:M>=0?(a.push(b),_.slice(0,M)+pr+_.slice(M)+Ct+$):_+Ct+(M===-2?v:$)}return[_r(l,p+(l[o]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),a]},Ce=class l{constructor({strings:s,_$litType$:o},a){let c;this.parts=[];let p=0,u=0,v=s.length-1,_=this.parts,[b,x]=Ga(s,o);if(this.el=l.createElement(b,a),Ft.currentNode=this.el.content,o===2||o===3){let M=this.el.content.firstChild;M.replaceWith(...M.childNodes)}for(;(c=Ft.nextNode())!==null&&_.length<v;){if(c.nodeType===1){if(c.hasAttributes())for(let M of c.getAttributeNames())if(M.endsWith(pr)){let k=x[u++],$=c.getAttribute(M).split(Ct),z=/([.?@])?(.*)/.exec(k);_.push({type:1,index:p,name:z[2],strings:$,ctor:z[1]==="."?un:z[1]==="?"?dn:z[1]==="@"?pn:ne}),c.removeAttribute(M)}else M.startsWith(Ct)&&(_.push({type:6,index:p}),c.removeAttribute(M));if(mr.test(c.tagName)){let M=c.textContent.split(Ct),k=M.length-1;if(k>0){c.textContent=ui?ui.emptyScript:"";for(let $=0;$<k;$++)c.append(M[$],Ee()),Ft.nextNode(),_.push({type:2,index:++p});c.append(M[k],Ee())}}}else if(c.nodeType===8)if(c.data===fr)_.push({type:2,index:p});else{let M=-1;for(;(M=c.data.indexOf(Ct,M+1))!==-1;)_.push({type:7,index:p}),M+=Ct.length-1}p++}}static createElement(s,o){let a=Ut.createElement("template");return a.innerHTML=s,a}};function ie(l,s,o=l,a){if(s===qt)return s;let c=a!==void 0?o._$Co?.[a]:o._$Cl,p=Ae(s)?void 0:s._$litDirective$;return c?.constructor!==p&&(c?._$AO?.(!1),p===void 0?c=void 0:(c=new p(l),c._$AT(l,o,a)),a!==void 0?(o._$Co??=[])[a]=c:o._$Cl=c),c!==void 0&&(s=ie(l,c._$AS(l,s.values),c,a)),s}var cn=class{constructor(s,o){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:o},parts:a}=this._$AD,c=(s?.creationScope??Ut).importNode(o,!0);Ft.currentNode=c;let p=Ft.nextNode(),u=0,v=0,_=a[0];for(;_!==void 0;){if(u===_.index){let b;_.type===2?b=new Oe(p,p.nextSibling,this,s):_.type===1?b=new _.ctor(p,_.name,_.strings,this,s):_.type===6&&(b=new fn(p,this,s)),this._$AV.push(b),_=a[++v]}u!==_?.index&&(p=Ft.nextNode(),u++)}return Ft.currentNode=Ut,c}p(s){let o=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(s,a,o),o+=a.strings.length-2):a._$AI(s[o])),o++}},Oe=class l{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,o,a,c){this.type=2,this._$AH=w,this._$AN=void 0,this._$AA=s,this._$AB=o,this._$AM=a,this.options=c,this._$Cv=c?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,o=this._$AM;return o!==void 0&&s?.nodeType===11&&(s=o.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,o=this){s=ie(this,s,o),Ae(s)?s===w||s==null||s===""?(this._$AH!==w&&this._$AR(),this._$AH=w):s!==this._$AH&&s!==qt&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):ja(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==w&&Ae(this._$AH)?this._$AA.nextSibling.data=s:this.T(Ut.createTextNode(s)),this._$AH=s}$(s){let{values:o,_$litType$:a}=s,c=typeof a=="number"?this._$AC(s):(a.el===void 0&&(a.el=Ce.createElement(_r(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===c)this._$AH.p(o);else{let p=new cn(c,this),u=p.u(this.options);p.p(o),this.T(u),this._$AH=p}}_$AC(s){let o=dr.get(s.strings);return o===void 0&&dr.set(s.strings,o=new Ce(s)),o}k(s){_n(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,a,c=0;for(let p of s)c===o.length?o.push(a=new l(this.O(Ee()),this.O(Ee()),this,this.options)):a=o[c],a._$AI(p),c++;c<o.length&&(this._$AR(a&&a._$AB.nextSibling,c),o.length=c)}_$AR(s=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);s!==this._$AB;){let a=sr(s).nextSibling;sr(s).remove(),s=a}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},ne=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,o,a,c,p){this.type=1,this._$AH=w,this._$AN=void 0,this.element=s,this.name=o,this._$AM=c,this.options=p,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=w}_$AI(s,o=this,a,c){let p=this.strings,u=!1;if(p===void 0)s=ie(this,s,o,0),u=!Ae(s)||s!==this._$AH&&s!==qt,u&&(this._$AH=s);else{let v=s,_,b;for(s=p[0],_=0;_<p.length-1;_++)b=ie(this,v[a+_],o,_),b===qt&&(b=this._$AH[_]),u||=!Ae(b)||b!==this._$AH[_],b===w?s=w:s!==w&&(s+=(b??"")+p[_+1]),this._$AH[_]=b}u&&!c&&this.j(s)}j(s){s===w?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},un=class extends ne{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===w?void 0:s}},dn=class extends ne{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==w)}},pn=class extends ne{constructor(s,o,a,c,p){super(s,o,a,c,p),this.type=5}_$AI(s,o=this){if((s=ie(this,s,o,0)??w)===qt)return;let a=this._$AH,c=s===w&&a!==w||s.capture!==a.capture||s.once!==a.once||s.passive!==a.passive,p=s!==w&&(a===w||c);c&&this.element.removeEventListener(this.name,this,a),p&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},fn=class{constructor(s,o,a){this.element=s,this.type=6,this._$AN=void 0,this._$AM=o,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(s){ie(this,s)}};var Ka=mn.litHtmlPolyfillSupport;Ka?.(Ce,Oe),(mn.litHtmlVersions??=[]).push("3.3.3");var gr=(l,s,o)=>{let a=o?.renderBefore??s,c=a._$litPart$;if(c===void 0){let p=o?.renderBefore??null;a._$litPart$=c=new Oe(s.insertBefore(Ee(),p),p,void 0,o??{})}return c._$AI(l),c};var vn=globalThis,Ot=class extends St{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=gr(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return qt}};Ot._$litElement$=!0,Ot.finalized=!0,vn.litElementHydrateSupport?.({LitElement:Ot});var Ya=vn.litElementPolyfillSupport;Ya?.({LitElement:Ot});(vn.litElementVersions??=[]).push("4.2.2");var vr=l=>(s,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(l,s)}):customElements.define(l,s)};var Ja={attribute:!0,type:String,converter:ke,reflect:!1,hasChanged:ci},Xa=(l=Ja,s,o)=>{let{kind:a,metadata:c}=o,p=globalThis.litPropertyMetadata.get(c);if(p===void 0&&globalThis.litPropertyMetadata.set(c,p=new Map),a==="setter"&&((l=Object.create(l)).wrapped=!0),p.set(o.name,l),a==="accessor"){let{name:u}=o;return{set(v){let _=s.get.call(this);s.set.call(this,v),this.requestUpdate(u,_,l,!0,v)},init(v){return v!==void 0&&this.C(u,void 0,l,v),v}}}if(a==="setter"){let{name:u}=o;return function(v){let _=this[u];s.call(this,v),this.requestUpdate(u,_,l,!0,v)}}throw Error("Unsupported decorator location: "+a)};function Ie(l){return(s,o)=>typeof o=="object"?Xa(l,s,o):((a,c,p)=>{let u=c.hasOwnProperty(p);return c.constructor.createProperty(p,a),u?Object.getOwnPropertyDescriptor(c,p):void 0})(l,s,o)}function tt(l){return Ie({...l,state:!0,attribute:!1})}var yr=`/* required styles */\r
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
`;var tl={"clear-night":"klar",cloudy:"bewölkt",exceptional:"außergewöhnlich",fog:"Nebel",hail:"Hagel",lightning:"Gewitter","lightning-rainy":"Gewitter mit Regen",partlycloudy:"teils bewölkt",pouring:"Starkregen",rainy:"Regen",snowy:"Schnee","snowy-rainy":"Schneeregen",sunny:"sonnig",windy:"windig","windy-variant":"windig, bewölkt"};var Ze=l=>l?tl[l]??l:"–";var Be=l=>String(l).padStart(2,"0");function at(l,s="°C"){return l==null||Number.isNaN(l)?"–":`${Math.round(l)}${s==="°C"?"°":` ${s}`}`}function el(l){if(l==null)return"";if(l<=0)return"jetzt";if(l<60)return`in ${l} Min.`;let s=Math.floor(l/60),o=l%60;return o?`in ${s} Std. ${o} Min.`:`in ${s} Std.`}function yn(l,s){return l.mmh===null||l.mmh===void 0?"Keine Radardaten":l.raining?l.minutes_to_dry!==null&&l.minutes_to_dry!==void 0?`Es regnet, in ${l.minutes_to_dry} Min. wird es trocken`:"Es regnet, vorerst kein Ende in Sicht":l.minutes_to_rain!==null&&l.minutes_to_rain!==void 0?`Regen ${el(l.minutes_to_rain)}`:l.has_forecast?s>=120?"Kein Regen in den nächsten 2 Stunden":"Kein Regen in der nächsten Stunde":"Trocken (keine Vorschau verfügbar)"}var bn={0:"keine Warnung",1:"Wetterwarnung",2:"Markante Warnung",3:"Unwetterwarnung",4:"Extreme Unwetterwarnung"};function wn(l){return l>=3?"bad":l===2?"wait":l===1?"muted":"ok"}function wr(l){return[...l].sort((s,o)=>o.level-s.level||Number(o.active)-Number(s.active))}function It(l){let s=new Date(l);return Number.isNaN(s.getTime())?"":`${Be(s.getHours())}:${Be(s.getMinutes())}`}var xr=["So","Mo","Di","Mi","Do","Fr","Sa"];function Pr(l,s=new Date){let o=new Date(l);if(Number.isNaN(o.getTime()))return"";let a=p=>new Date(p.getFullYear(),p.getMonth(),p.getDate()).getTime(),c=Math.round((a(o)-a(s))/864e5);return c===0?"Heute":c===1?"Morgen":`${xr[o.getDay()]} ${Be(o.getDate())}.${Be(o.getMonth()+1)}.`}function xn(l,s=new Date){if(!l)return"";let o=new Date(l);if(Number.isNaN(o.getTime()))return"";let a=It(l),c=Pr(l,s);return c==="Heute"?`heute ${a}`:c==="Morgen"?`morgen ${a}`:`${c} ${a}`}var $r=["N","NO","O","SO","S","SW","W","NW"];function re(l){if(l==null||l==="")return"";let s=Number(l);return Number.isNaN(s)?String(l).toUpperCase().replaceAll("E","O"):$r[Math.round((s%360+360)%360/45)%8]}function Lr(l){let s=re(l);if(!s)return null;let o=Number(l),a=Number.isNaN(o)?$r.indexOf(s.length>2?s.slice(-2):s)*45:o;return a<0?null:(a+180)%360}function Mr(l,s,o=10,a=20){let c=l.map(v=>({iso:v,ms:Date.parse(v)})).filter(v=>!Number.isNaN(v.ms)).sort((v,_)=>v.ms-_.ms);if(!c.length)return[];let p=[],u=-1/0;for(let v of c)v.ms-u>=o*6e4-1e3&&(p.push({...v,forecast:v.ms>s}),u=v.ms);return p.slice(-a)}function Pn(l){let s=-1;return l.forEach((o,a)=>{o.forecast||(s=a)}),s<0?0:s}function Tr(l,s=10){return l<=0?0:Math.max(8,Math.round(Math.sqrt(Math.min(l,s)/s)*100))}function Sr(l,s,o,a){let c=Number(l.replace(",","."));return!Number.isFinite(c)||l.trim()===""?a:Math.min(o,Math.max(s,c))}function $n(l){let s=new Date(l);return Number.isNaN(s.getTime())?{name:"",date:""}:{name:xr[s.getDay()],date:Be(s.getDate())}}function Ln(l,s){let o=_=>typeof _=="number"&&Number.isFinite(_);if(!o(s.temperature)||!o(s.templow))return null;let a=l.flatMap(_=>[_.temperature,_.templow]).filter(o),c=Math.max(...a),p=Math.max(c-Math.min(...a),1),u=Math.max(Math.abs(s.temperature-s.templow)/p*100,10),v=(c-Math.max(s.temperature,s.templow))/p*100;return{top:Math.min(v,100-u),height:u}}function kr(l,s){return!l||l<=0?0:Math.max(12,Math.min(100,Math.round(l/s*100)))}function Mn(l){return l==null?"":l.toFixed(1).replace(".",",")}var oe=[[-10,[96,125,214]],[0,[86,166,232]],[8,[72,188,190]],[16,[124,193,96]],[24,[240,180,50]],[32,[226,92,56]]];function Tn(l){let s=oe.findIndex(([v])=>l<=v);if(s===0)return`rgb(${oe[0][1].join(" ")})`;if(s<0)return`rgb(${oe[oe.length-1][1].join(" ")})`;let[o,a]=oe[s-1],[c,p]=oe[s],u=(l-o)/(c-o);return`rgb(${a.map((v,_)=>Math.round(v+(p[_]-v)*u)).join(" ")})`}function pi(l){if(l==null)return"";let s=Math.round(l/60);return s<60?`${s} Min.`:`${(s/60).toFixed(1).replace(".",",")} Std.`}function fi(l,s=new Date){return Pr(l,s)==="Heute"?"Heute":$n(l).name}var il=[[20,"gut","#2e9e6b"],[40,"ordentlich","#7fb13c"],[60,"mäßig","#d9a514"],[80,"schlecht","#dd6b32"],[100,"sehr schlecht","#c4373f"],[1/0,"extrem schlecht","#7d3c98"]];function mi(l){let[,s,o]=il.find(([a])=>l<=a);return{label:s,color:o}}var zr=["keine","schwach","mäßig","stark","sehr stark"];function kt(l){return!l||l<.1?"":l<.5?"<0,5":l<10?l.toFixed(1).replace(".",","):String(Math.round(l))}function Er(l){return l.replace(/^mobile_app_/,"").split("_").filter(Boolean).map(o=>o==="iphone"?"iPhone":o==="ipad"?"iPad":o.charAt(0).toUpperCase()+o.slice(1)).join(" ")}function Ar(l,s){if(s===void 0)return"";let o=l-s;return Math.abs(o)<5?"Ähnlich wie gestern um diese Zeit.":o>0?"Schlechter als gestern um diese Zeit.":"Besser als gestern um diese Zeit."}function Sn(l){let s=Math.round(l);return s<=2?"niedrig":s<=5?"mäßig":s<=7?"hoch":s<=10?"sehr hoch":"extrem"}function Cr(l,s){let a=l.filter(c=>new Date(c.datetime).toDateString()===s.toDateString()).filter(c=>Math.round(c.uv_index??0)>=3).map(c=>new Date(c.datetime).getHours());return a.length?`Sonnenschutz nötig bis ${Math.max(...a)} Uhr.`:"Heute kein Sonnenschutz mehr nötig."}var br=["N","NNO","NO","ONO","O","OSO","SO","SSO","S","SSW","SW","WSW","W","WNW","NW","NNW"];function Or(l){let s=re(l);if(!s)return null;let o=Number(l);if(Number.isNaN(o)){let c=br.indexOf(s);return c<0?null:{deg:c*22.5,text:s}}let a=(Math.round(o)%360+360)%360;return{deg:a,text:`${a}° ${br[Math.round(a/22.5)%16]}`}}function Ir(l){let s=[1,6,12,20,29,39,50,62,75,89,103,118],o=["Windstille","leiser Zug","leichte Brise","schwache Brise","mäßige Brise","frische Brise","starker Wind","steifer Wind","stürmischer Wind","Sturm","schwerer Sturm","orkanartiger Sturm","Orkan"],a=s.filter(c=>Math.round(l)>=c).length;return{force:a,label:o[a]}}function Re(l){let s=Math.abs(l)<9.95?l.toFixed(1).replace(/\.0$/,""):String(Math.round(l));return(s==="-0"?"0":s).replace(".",",").replace("-","−")}function kn(l){let s=Math.round(l/6e4),o=Math.floor(s/60);return[o?`${o} Std.`:"",s%60||!o?`${s%60} Min.`:""].filter(Boolean).join(" ")}function Br(l){let s=`${Re(Math.abs(l))} hPa in drei Stunden`;if(Math.abs(l)<1)return{icon:"mdi:arrow-right",text:"Kaum verändert in den letzten drei Stunden."};let o=Math.abs(l)>=3.5?" schnell":"";return l>0?{icon:"mdi:arrow-up",text:`Steigt${o}, ${s}.`}:{icon:"mdi:arrow-down",text:`Fällt${o}, ${s}.`}}function Zr(l){return l<1?"Nebel":l<4?"Schlechte Sicht":l<10?"Mäßige Sicht":l<20?"Gute Sicht":"Sehr gute Sicht"}function Rr(l,s,o){if(s===void 0)return"";let a=l-s;return Math.abs(a)<1.5?"Etwa wie gemessen.":a>0?"Wärmer als gemessen.":o!==void 0&&o>=10?"Der Wind macht es kälter.":"Kälter als gemessen."}function Nr(l,s,o,a,c,p){let u=new URLSearchParams({service:"WMS",version:"1.3.0",request:"GetMap",layers:s,styles:"",format:"image/png",transparent:"true",crs:"EPSG:3857",bbox:[o.west,o.south,o.east,o.north].map(v=>v.toFixed(2)).join(","),width:String(Math.round(a)),height:String(Math.round(c))});return p&&u.set("time",p),`${l}?${u.toString()}`}function Dr(l,s,o){return`https://embed.windy.com/embed.html?${new URLSearchParams({type:"map",location:"coordinates",metricRain:"mm",metricTemp:"°C",metricWind:"km/h",zoom:String(o),overlay:"radar",product:"radar",level:"surface",lat:l.toFixed(3),lon:s.toFixed(3),message:"true"}).toString()}`}var Hr=Ht`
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
`;var Wr=Math.PI/180,_i=864e5,nl=Date.UTC(2e3,0,1,12),zn=12.190749,it=l=>Math.sin(l*Wr);function gi(l){let s=(l-nl)/_i,o=357.529+.98560028*s,a=134.963+13.064993*s,c=93.272+13.22935*s,p=297.85+zn*s,u=280.459+.98564736*s+1.915*it(o)+.02*it(2*o);return((218.316+13.176396*s+6.289*it(a)+1.274*it(2*p-a)+.658*it(2*p)+.214*it(2*a)-.186*it(o)-.114*it(2*c)+.059*it(2*p-2*a)+.057*it(2*p-o-a)+.053*it(2*p+a)+.046*it(2*p-o)-.041*it(o-a)-.035*it(p)-.031*it(o+a)-u)%360+360)%360}function Fr(l){return(1-Math.cos(l*Wr))/2}function vi(l,s){let o=l+((s-gi(l))%360+360)%360/zn*_i;for(let a=0;a<6;a++){let c=(s-gi(o)+540)%360-180;o+=c/zn*_i}return o>l?o:vi(l+2*_i,s)}function Ur(l){let s=o=>Math.abs((l-o+540)%360-180)<6.1;return s(0)?"Neumond":s(90)?"Erstes Viertel":s(180)?"Vollmond":s(270)?"Letztes Viertel":l<90?"Zunehmende Sichel":l<180?"Zunehmender Mond":l<270?"Abnehmender Mond":"Abnehmende Sichel"}var _t=Math.PI/180,En=864e5,An=Date.UTC(2e3,0,1,12);function Ne(l,s,o){let a=Date.UTC(l.getFullYear(),l.getMonth(),l.getDate(),12),p=Math.round((a-An)/En)-o/360,u=(357.5291+.98560028*p)%360,v=1.9148*Math.sin(u*_t)+.02*Math.sin(2*u*_t)+3e-4*Math.sin(3*u*_t),_=(u+v+180+102.9372)%360,b=p+.0053*Math.sin(u*_t)-.0069*Math.sin(2*_*_t),x=Math.sin(_*_t)*Math.sin(23.4397*_t),M=(Math.sin(-.833*_t)-Math.sin(s*_t)*x)/(Math.cos(s*_t)*Math.cos(Math.asin(x)));if(Math.abs(M)>1)return null;let k=Math.acos(M)/_t/360;return{rise:An+(b-k)*En,set:An+(b+k)*En}}function Cn(l,s,o){let a=Ne(new Date(l),s,o);return a!==null&&(l<a.rise||l>=a.set)}var gt=Za(Vr(),1);var ol=3,rl=3e4,sl=500,bi=class{constructor(s,o){this.opts=o;this.entries=new Map;this.opacity=o.opacity,this.map=gt.map(s).setView([o.lat,o.lon],o.zoom),gt.tileLayer("https://sgx.geodatenzentrum.de/wmts_basemapde/tile/1.0.0/de_basemapde_web_raster_farbe/default/GLOBAL_WEBMERCATOR/{z}/{y}/{x}.png",{maxZoom:14,attribution:`© GeoBasis-DE / BKG (${new Date().getFullYear()}) CC BY 4.0`,className:"base"}).addTo(this.map),gt.circleMarker([o.lat,o.lon],{radius:7,color:"#fff",weight:2,fillColor:"#1f6f8b",fillOpacity:1}).addTo(this.map),this.map.attributionControl.addAttribution("Radar: © Deutscher Wetterdienst"),this.map.on("moveend resize",()=>{window.clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.reload(),300)})}resize(){this.map.invalidateSize()}setFrames(s){this.reset(s)}show(s){this.wanted=s,this.reveal(),this.pump()}state(s){return this.entries.get(s)?.state??"wait"}count(s){return[...this.entries.values()].filter(o=>o.state===s).length}setOpacity(s){this.opacity=s,this.visible?.setOpacity(s)}destroy(){window.clearTimeout(this.timer),this.entries.clear(),this.map.remove()}reload(){this.reset([...this.entries.keys()]),this.pump()}reset(s){for(let o of this.entries.values())o.overlay&&o.overlay!==this.visible&&o.overlay.remove();this.entries=new Map(s.map(o=>[o,{state:"wait"}]))}pump(){let s=this.wanted===void 0?void 0:this.entries.get(this.wanted)?.state,o=(s==="wait"||s==="loading"?1:ol)-this.count("loading");if(o<=0)return;let a=[...this.entries].filter(([,c])=>c.state==="wait");a.sort(([c],[p])=>+(p===this.wanted)-+(c===this.wanted));for(let[c,p]of a){if(o--<=0)break;this.fetch(c,p)}}fetch(s,o){let a=this.map.getBounds().pad(.25),c=this.map.getSize().multiplyBy(1.5),p=gt.CRS.EPSG3857.project(a.getSouthWest()),u=gt.CRS.EPSG3857.project(a.getNorthEast()),v={west:p.x,south:p.y,east:u.x,north:u.y},_=(u.x-p.x)*Math.cos(this.map.getCenter().lat*Math.PI/180),b=c.multiplyBy(Math.min(1,_/sl/c.x));o.state="loading";let x=gt.imageOverlay(Nr(this.opts.wms,this.opts.layer,v,b.x,b.y,s),a,{opacity:0});o.overlay=x;let M=window.setTimeout(()=>k("failed"),rl),k=$=>{window.clearTimeout(M),!(this.entries.get(s)!==o||o.state!=="loading")&&(o.state=$,$==="failed"&&x.remove(),this.reveal(),this.pump(),this.opts.onChange())};x.on("load",()=>k("ready")),x.on("error",()=>k("failed")),x.addTo(this.map)}reveal(){let s=this.wanted===void 0?void 0:this.entries.get(this.wanted);if(s?.state!=="ready"||!s.overlay||s.overlay===this.visible)return;let o=this.visible;this.visible=s.overlay,this.visible.setOpacity(this.opacity),o&&([...this.entries.values()].some(a=>a.overlay===o)?o.setOpacity(0):o.remove())}};function On(l,s,o){return g`<div class="scale ${l}" role="img" aria-label=${o}><i style="left:${Math.min(Math.max(s,1.5),98.5)}%"></i></div>`}function jr(l,s,o){return g`<svg class="rose" viewBox="0 0 120 120" role="img" aria-label=${l===null?"Windrichtung unbekannt":`Wind aus ${Math.round(l)} Grad`}>
    ${Array.from({length:72},(a,c)=>c).filter(a=>Math.min(a%18,18-a%18)>1).map(a=>N`<path class=${a%9===0?"tick big":"tick"} d="M60 6v${a%9===0?8:6}" transform="rotate(${a*5} 60 60)"/>`)}
    ${[["N",60,14],["O",108,64],["S",60,113],["W",12,64]].map(([a,c,p])=>N`<text class="dir" x=${c} y=${p}>${a}</text>`)}
    ${l===null?w:N`<g transform="rotate(${l} 60 60)"><circle class="dot" cx="60" cy="23" r="4.500"/><path class="shaft" d="M60 27v9M60 84v10"/><path class="head" d="M60 103l-6.500-12 6.500 3 6.500-3z"/></g>`}
    <text class="num" x="60" y="62">${s}</text><text class="unit" x="60" y="75">${o}</text>
  </svg>`}function Gr(l){let s=c=>({x:20+200*c,y:84-272*c*(1-c)}),o=c=>Array.from({length:41},(p,u)=>s(u/40*c)).map((p,u)=>`${u?"L":"M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(""),a=l===null?null:s(l);return g`<svg class="arc" viewBox="0 0 240 96" aria-hidden="true">
    <path class="way" d=${o(1)} /><path class="ground" d="M4 84H236" />
    ${l===null?w:N`<path class="done" d=${o(l)} />`}
    ${a?N`<circle class="sun" cx=${a.x} cy=${a.y} r="9" />`:N`<circle class="edge" cx="20" cy="84" r="4" /><circle class="edge" cx="220" cy="84" r="4" />`}
  </svg>`}function Kr(l,s){let o=Math.cos(l*Math.PI/180),a=l>180!==s;return g`<svg class="moon" viewBox="0 0 100 100" aria-hidden="true">
    <circle class="dark" cx="50" cy="50" r="44" />
    <path class="lit" transform=${a?"matrix(-1 0 0 1 100 0)":"matrix(1 0 0 1 0 0)"} d="M50 6A44 44 0 0 1 50 94A${(44*Math.abs(o)).toFixed(2)} 44 0 0 ${o>0?0:1} 50 6Z" />
  </svg>`}var xi=new Set(["rainy","pouring","lightning-rainy","snowy-rainy","hail"]),Xr=new Set(["snowy","snowy-rainy"]),se=new Set(["lightning","lightning-rainy"]),De=new Set(["sunny","clear-night"]),Yr="M9 24a6 6 0 0 1-.6-12A8.5 8.5 0 0 1 24.600 10.500 6.800 6.800 0 0 1 24 24z",In=(l,s)=>N`<path d="M${l} ${s}l-1.300 3.800" stroke="#4a9fe0" stroke-width="1.900" stroke-linecap="round"/>`,Bn=(l,s)=>N`<circle cx=${l} cy=${s} r="1.300" fill="#8fc3e8"/>`;function Rn(l="cloudy",s=!1){let o=l,a=s||o==="clear-night",c=(u,v,_)=>a?N`<path d="M${u+_*.35} ${v-_}a${_} ${_} 0 1 0 ${_*.75} ${_*1.35}a${_*.85} ${_*.85} 0 0 1 ${-_*.75} ${-_*1.35}z" fill="#8fa3c8"/>`:N`<circle cx=${u} cy=${v} r=${_} fill="#f7b733"/>`,p;return De.has(o)?p=N`${c(16,16,8)}${a?w:[0,45,90,135,180,225,270,315].map(u=>N`<path d="M16 2.500v3" transform="rotate(${u} 16 16)" stroke="#f7b733" stroke-width="2.200" stroke-linecap="round"/>`)}`:o==="fog"?p=N`${[10,16,22].map((u,v)=>N`<path d="M${5+v*2} ${u}h${20-v*2}" stroke="#a9b3bb" stroke-width="2.600" stroke-linecap="round"/>`)}`:o==="windy"||o==="windy-variant"?p=N`<path d="M4 12h15a3.500 3.500 0 1 0-3.500-3.500M4 17h21a3.500 3.500 0 1 1-3.500 3.500M4 22h10a3 3 0 1 1-3 3" fill="none" stroke="#8b9aa6" stroke-width="2.200" stroke-linecap="round"/>`:p=N`
      ${o==="partlycloudy"?c(22,10,6.5):N`<path d=${Yr} fill="#bcc5cc" transform="translate(7 -2) scale(.82)"/>`}
      <path d=${Yr} fill="#dfe5e9" stroke="#c9d1d7" stroke-width=".6" transform="translate(-1 1) scale(.95)"/>
      ${se.has(o)?N`<path d="M16 21l-4 6h3.500l-1.500 5 5.500-7H16l2-4z" fill="#f5a623"/>`:w}
      ${xi.has(o)?N`${In(9,26.5)}${se.has(o)?w:In(15.5,26.5)}${In(22,26.5)}`:w}
      ${Xr.has(o)?N`${Bn(12,30)}${Bn(18.5,30)}${o==="snowy"?Bn(15,26.8):w}`:w}`,g`<svg class="wi" viewBox="0 0 32 34" aria-hidden="true">${p}</svg>`}function Qr(l){return g`<svg class="wi" viewBox="0 0 32 34" aria-hidden="true">
    <path d="M8 25a8 8 0 0 1 16 0z" fill="#f7b733" />
    <path d="M4 20l2 1.200M28 20l-2 1.200M8.500 13.500l1.500 2M23.500 13.500l-1.500 2" stroke="#f7b733" stroke-width="2" stroke-linecap="round" />
    <path d="M3 28.500h26" stroke="#8b9aa6" stroke-width="2.200" stroke-linecap="round" />
    <path d=${l?"M16 12V4m-3.500 3.500L16 4l3.500 3.500":"M16 4v8m-3.500-3.500L16 12l3.500-3.500"} fill="none" stroke="#8b9aa6" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" />
  </svg>`}function al(l,s){return s?De.has(l)||l==="partlycloudy"?["#14234a","#4a6291"]:["#222f45","#56657c"]:De.has(l)?["#4aa3df","#d3ecf7"]:l==="partlycloudy"||l.startsWith("windy")?["#6bb0dc","#dcebf2"]:se.has(l)?["#4b5a6b","#a0a9b3"]:xi.has(l)?["#6f92a5","#c3d3da"]:["#93abba","#dde5e9"]}var Jr=Array.from({length:34},(l,s)=>({x:Math.round(s*.618%1*400),delay:(s*s*29+s*13)%101/101})),wi=(l,s,o,a)=>N`<g transform="translate(${l} ${s}) scale(${o})">
  <rect x="-1.500" y="-6" width="3" height="8" fill="#5b4636"/>
  <path d="M0-46L10-28H5L13-16H7L16-4H-16L-7-16H-13L-5-28H-10Z" fill=${a}/></g>`,Zn=(l,s,o,a)=>N`<path
  d="M14 30a14 14 0 0 1 0-28 20 20 0 0 1 37-4 16 16 0 0 1 24 13 10 10 0 0 1 0 19z"
  transform="translate(${l} ${s}) scale(${o})" fill=${a}/>`;function ts(l="cloudy",s=!1){let o=l,a=s||o==="clear-night",[c,p]=al(o,a),u=Xr.has(o),v=u?["#dfe8ee","#f3f7fa"]:a?["#24443f","#1c3631"]:["#8dbb86","#6fa66c"],_=u?"#5d8078":a?"#16302c":"#2f6b57",b=a?"#6c7a90":se.has(o)?"#7f8a96":"#f2f6f8",x=De.has(o)||o==="partlycloudy",M=!De.has(o)&&o!=="fog",k=o==="pouring"||o==="hail",$=Jr.slice(0,k?34:22);return g`<svg class="scene" viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="wc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color=${c} /><stop offset="1" stop-color=${p} /></linearGradient>
    </defs>
    <rect width="400" height="150" fill="url(#wc-sky)" />
    ${a&&x?Jr.slice(0,18).map((z,H)=>N`<circle cx=${z.x} cy=${6+(H*H*17+H*5)%61} r=${H%3?.8:1.3} fill="#fff" opacity=".8"/>`):w}
    ${x?a?N`<path d="M100 18a20 20 0 1 0 17 28 16 16 0 0 1-17-28z" fill="#f4ecd0"/>`:N`<circle cx="100" cy="40" r="30" fill="#ffe08a" opacity=".45"/><circle cx="100" cy="40" r="19" fill="#ffd255"/>`:w}
    ${M?N`<g class="drift" opacity=".92">${Zn(20,22,.95,b)}${Zn(150,14,.7,b)}${Zn(275,26,1.05,b)}</g>`:w}
    <path d="M0 96Q70 74 150 90T300 84T400 92V150H0Z" fill=${v[0]} />
    ${[18,34,47,66,82,128,142,251,268,289,306,352,371,388].map((z,H)=>wi(z,95-H*5%7,.42+H%3*.07,_))}
    <path d="M0 106Q100 97 210 103T400 101V150H0Z" fill=${a?"#2f466b":p} />
    <path d="M60 113h52M150 109h34M250 116h60M190 122h40" stroke="#fff" stroke-width="1.200" stroke-linecap="round" opacity=".45" />
    <path d="M0 130Q90 112 200 128T400 122V150H0Z" fill=${v[1]} />
    <g transform="translate(92 121)">
      <rect x="-15" y="-15" width="30" height="17" fill="#b4533f" /><path d="M-19-14L0-28L19-14Z" fill=${u?"#fff":"#5a3a34"} />
      <rect x="-9" y="-10" width="7" height="7" fill=${a||xi.has(o)||se.has(o)?"#ffd978":"#e9f2f6"} /><rect x="3" y="-10" width="6" height="12" fill="#4b2f2a" />
    </g>
    <path d="M132 122h44M138 122v7M154 122v7M170 122v7" stroke="#7b5b45" stroke-width="2.600" stroke-linecap="round" />
    ${wi(18,134,.95,_)}${wi(334,136,.9,_)}${wi(366,138,1.15,_)}
    ${xi.has(o)?$.map(z=>N`<path class="fall" style="animation-delay:-${z.delay}s" d="M${z.x} -14l-2.500 9" stroke="#e6f3fb" stroke-width="1.600" stroke-linecap="round" opacity=".85"/>`):w}
    ${u?$.map((z,H)=>N`<circle class="fall slow" style="animation-delay:-${z.delay*6}s" cx=${z.x} cy="-6" r=${1.4+H%3*.5} fill="#fff"/>`):w}
    ${se.has(o)?N`<path class="flash" d="M196 30l-13 24h10l-6 22 20-29h-11l8-17z" fill="#ffe27a"/>`:w}
    ${o==="fog"?[60,84,108].map((z,H)=>N`<rect class="drift soft" x="-40" y=${z} width="480" height="14" rx="7" fill="#fff" opacity=${.55-H*.1}/>`):w}
  </svg>`}var es=Ht`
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
`;var is=Ht`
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
  .speed {
    display: flex;
    flex: 1 1 100%;
    max-width: 420px;
    padding: 3px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--wc-muted) 14%, transparent);
  }
  .speed button {
    flex: 1;
    min-height: 38px;
    border: 0;
    border-radius: 999px;
    background: none;
    color: var(--wc-muted);
    font-size: 14px;
    font-weight: 600;
  }
  .speed button[aria-pressed="true"] {
    background: var(--wc-card);
    color: var(--primary-text-color, #1d2327);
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
  .snow {
    font-size: 13px;
    font-weight: 600;
    color: var(--wc-rain);
  }
  .tiles {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 16px;
  }
  .tiles h2 {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .tiles h2 ha-icon {
    --mdc-icon-size: 20px;
    color: var(--wc-accent);
  }
  .value {
    font-size: 26px;
    font-weight: 700;
    line-height: 1.2;
  }
  .value span {
    font-size: 18px;
    font-weight: 600;
  }
  .scale {
    position: relative;
    height: 8px;
    margin: 14px 0 12px;
    border-radius: 4px;
  }
  .scale.aqi {
    background: linear-gradient(90deg, #2e9e6b 0 8%, #7fb13c 25%, #d9a514 42%, #dd6b32 58%, #c4373f 75%, #7d3c98 92%);
  }
  .scale.uv {
    background: linear-gradient(90deg, #2e9e6b 0 12%, #d9c014 36%, #e58a1f 59%, #cf3b3b 82%, #8a3fa8 100%);
  }
  .scale i {
    position: absolute;
    top: 50%;
    width: 12px;
    height: 12px;
    border: 3px solid var(--wc-card);
    border-radius: 50%;
    background: var(--primary-text-color, #1d2327);
    transform: translate(-50%, -50%);
  }
  .wind {
    display: grid;
    grid-template-columns: 1fr 136px;
    align-items: center;
    gap: 18px;
  }
  .rows {
    margin: 0;
  }
  .rows > div {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    padding: 9px 0;
    border-top: 1px solid var(--wc-line);
    white-space: nowrap;
  }
  .rows > div:first-child {
    border-top: 0;
  }
  .rows dd {
    margin: 0;
    font-weight: 600;
  }
  .rows dt {
    color: var(--wc-muted);
  }
  .tiles.mini {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media (min-width: 700px) {
    .tiles.mini {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  .mini .value {
    display: flex;
    align-items: center;
    font-size: 23px;
    white-space: nowrap;
  }
  .mini .card {
    align-content: start;
    gap: 8px;
    padding: 16px;
  }
  .mini h2 {
    font-size: 15px;
    gap: 6px;
  }
  .mini .mark {
    --mdc-icon-size: 20px;
    margin-left: 4px;
    color: var(--wc-muted);
  }
  .arc {
    width: 100%;
    max-height: 130px;
    display: block;
  }
  .arc path {
    fill: none;
    stroke-linecap: round;
  }
  .arc .way {
    stroke: color-mix(in srgb, var(--wc-muted) 35%, transparent);
    stroke-width: 3;
  }
  .arc .done {
    stroke: #e0a21b;
    stroke-width: 3;
  }
  .arc .ground {
    stroke: var(--wc-line);
  }
  .arc .sun {
    fill: #f2b32c;
    stroke: var(--wc-card);
    stroke-width: 3;
  }
  .arc .edge {
    fill: var(--wc-muted);
  }
  .ends {
    display: flex;
    justify-content: space-between;
    font-size: 14px;
    color: var(--wc-muted);
  }
  .ends b {
    color: var(--primary-text-color, #1d2327);
  }
  .moonrow {
    grid-template-columns: 1fr 104px;
  }
  .moon {
    width: 100%;
    display: block;
  }
  .moon .dark {
    fill: #39424f;
  }
  .moon .lit {
    fill: #f1ead6;
  }
  .rose {
    width: 100%;
    display: block;
  }
  .rose text {
    text-anchor: middle;
    fill: currentColor;
    font-weight: 700;
  }
  .rose .dir {
    font-size: 11px;
  }
  .rose .num {
    font-size: 21px;
  }
  .rose .unit {
    font-size: 10px;
    font-weight: 500;
    fill: var(--wc-muted);
  }
  .rose .tick {
    stroke: color-mix(in srgb, var(--wc-muted) 45%, transparent);
  }
  .rose .tick.big {
    stroke: var(--wc-muted);
    stroke-width: 1.5;
  }
  .rose .dot,
  .rose .head {
    fill: var(--wc-accent);
  }
  .rose .shaft {
    stroke: var(--wc-accent);
    stroke-width: 2.5;
  }
  .air-parts {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 10px 16px;
    margin: 0;
  }
  .air-parts dt {
    font-size: 12px;
    color: var(--wc-muted);
  }
  .air-parts dd {
    margin: 0;
    font-weight: 600;
  }
  .air-parts small {
    font-weight: 400;
    color: var(--wc-muted);
  }
  .air-row {
    display: grid;
    grid-template-columns: 76px repeat(4, minmax(0, 1fr));
    gap: 6px;
    align-items: center;
    padding: 8px 0;
    border-top: 1px solid var(--wc-line);
    font-size: 12px;
  }
  .air-row:first-child {
    border-top: 0;
  }
  .air-row > span:first-child {
    font-size: 14px;
    font-weight: 600;
  }
  .air-row > span:not(:first-child) {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    text-align: center;
  }
  .air-row i {
    width: 34px;
    height: 7px;
    border-radius: 4px;
  }
  .lv {
    display: flex;
    gap: 2px;
  }
  .lv b {
    width: 8px;
    height: 7px;
    border-radius: 2px;
    background: color-mix(in srgb, var(--wc-muted) 22%, transparent);
  }
  .lv b.on {
    background: #d98a14;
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
  .adv summary {
    cursor: pointer;
    min-height: 44px;
    line-height: 44px;
    font-size: 14px;
    font-weight: 600;
    color: var(--wc-muted);
  }
  .adv .grid2 {
    margin-top: 12px;
  }
  .targets {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 14px 0;
    border-top: 1px solid var(--wc-line);
    border-bottom: 1px solid var(--wc-line);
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
`;var Pi={slow:{label:"Langsam",ms:1400},normal:{label:"Normal",ms:700},fast:{label:"Schnell",ms:350}},ll=1e3,Nn="weather_center_radar_speed",ns="weather_center_radar_source",ae="me",le=l=>l.split(":").pop(),hl={Niederschlagsradar:"Niederschlagsradar (empfohlen)",Radar_rv_product_1x1km_ger:"RV: Messung und Vorhersage","RADOLAN-RY":"RY: nur Messung, alle 5 Minuten","RADOLAN-RW":"RW: nur Messung, Stundensumme"};function Dn(l){try{return localStorage.getItem(l)??""}catch{return""}}function os(l,s){try{localStorage.setItem(l,s)}catch{}}var V=class extends Ot{constructor(){super(...arguments);this.narrow=!1;this.tab="overview";this.toast="";this.error="";this.frameIndex=0;this.playing=!1;this.opacity=70;this.busy=!1;this.hourMode="weather";this.source=Dn(ns)==="windy"?"windy":"dwd";this.speed=Dn(Nn)in Pi?Dn(Nn):"normal";this.place=ae;this.canLocate=!0;this.loadingPlace=!1;this.found=null;this.placeQuery="";this.started=!1;this.mapKey="";this.frames=[]}updated(){this.hass&&!this.started&&(this.started=!0,this.load(),this.hass.connection.subscribeEvents(()=>{this.load()},"weather_center_updated").then(o=>this.unsub=o)),this.syncMap()}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),this.started=!1,this.stop(),this.destroyMap()}async call(o){try{return this.error="",await this.hass.callWS(o)}catch(a){this.error=a.message??"Unbekannter Fehler";return}}async load(){let o=this.place,a=await this.call(o?{type:"weather_center/place",place:o}:{type:"weather_center/get"});o===this.place&&(this.loadingPlace=!1,a?(this.data=a,o===ae&&!a.here&&(this.canLocate=!1,this.place="")):o&&o!==ae&&!this.data?.settings.places.some(c=>c.id===o)&&this.pickPlace(""))}pickPlace(o){o===this.place&&this.data||(this.place=o,this.loadingPlace=!0,this.load())}async apply(o){if(this.place===ae||this.place&&o.settings.places.some(a=>a.id===this.place))return this.data&&(this.data={...this.data,settings:o.settings}),this.load();this.place="",this.data=o}say(o){this.toast=o,window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toast="",2600)}async save(o,a="Gespeichert"){let c=await this.call({type:"weather_center/save_settings",settings:o});c&&(await this.apply(c),this.say(a))}async refresh(){this.busy=!0;let o=await this.call({type:"weather_center/refresh"});this.busy=!1,o&&(await this.apply(o),this.say("Aktualisiert"))}syncMap(){let o=this.renderRoot.querySelector(".map"),a=this.data;if(this.tab!=="radar"||!o||!a){this.destroyMap();return}let c=a.radar,p=`${c.layer}|${c.lat}|${c.lon}|${c.zoom}|${c.wms}`,u=!this.map||this.mapKey!==p;(!this.map||u)&&(this.destroyMap(),this.map=new bi(o,{lat:c.lat,lon:c.lon,zoom:c.zoom,wms:c.wms,layer:c.layer,opacity:this.opacity/100,onChange:()=>this.requestUpdate()}),this.frames=[],this.mapKey=p,window.setTimeout(()=>this.map?.resize(),50));let v=Mr(c.times,Date.now()),_=v.map(b=>b.iso).join()!==this.frames.map(b=>b.iso).join();this.frames=v,(_||u)&&this.map.setFrames(v.length?v.map(b=>b.iso):[""]),_&&(this.frameIndex=Math.min(Math.max(Pn(v),0),Math.max(v.length-1,0)),this.requestUpdate()),this.map.show(this.frames[this.frameIndex]?.iso??"")}destroyMap(){this.map&&(this.map?.destroy(),this.map=void 0,this.mapKey="",this.stop())}togglePlay(){if(this.playing)return this.stop();this.playing=!0,this.schedule()}schedule(){let o=this.frameIndex===this.frames.length-1||this.frameIndex===Pn(this.frames);this.timer=window.setTimeout(()=>{this.advance(),this.playing&&this.schedule()},Pi[this.speed].ms+(o?ll:0))}advance(){let o=this.frames.length;for(let a=1;a<o;a++){let c=(this.frameIndex+a)%o,p=this.map?.state(this.frames[c].iso);if(p!=="failed"){p==="ready"&&(this.frameIndex=c);return}}}pickSpeed(o){this.speed=o,os(Nn,o),this.playing&&(window.clearTimeout(this.timer),this.schedule())}stop(){window.clearTimeout(this.timer),this.timer=void 0,this.playing=!1}render(){let o=this.data;return g`
      <div class="topbar">
        ${this.narrow||this.hass?.dockedSidebar==="always_hidden"?g`<button class="icon-btn menu" aria-label="Menü öffnen" @click=${()=>this.toggleMenu()}><ha-icon icon="mdi:menu"></ha-icon></button>`:w}
        <h1>Wetter</h1>
        ${this.narrow?w:g`<nav class="tabs" aria-label="Bereiche">${this.navButtons()}</nav>`}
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
        ${this.error?g`<div class="banner wait" role="alert">${this.error}</div>`:w}
        ${o?this.body(o):g`<div class="sub">Lädt …</div>`}
      </main>
      ${this.narrow?g`<nav class="tabbar" aria-label="Bereiche">${this.navButtons()}</nav>`:w}
      ${this.toast?g`<div class="toast" role="status">${this.toast}</div>`:w}
    `}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}pickSource(o){this.source=o,os(ns,o)}sourceTabs(){let o=(a,c)=>g`<button aria-current=${this.source===a?"page":"false"} @click=${()=>this.pickSource(a)}>${c}</button>`;return g`<nav class="tabs" aria-label="Radarquelle">${o("dwd","DWD")}${o("windy","Windy")}</nav>`}navButtons(){return[["overview","Wetter","mdi:weather-partly-cloudy"],["radar","Radar","mdi:radar"]].map(([a,c,p])=>g`<button aria-current=${this.tab===a?"page":"false"} @click=${()=>this.go(a)}>
        <span class="nav-icon"><ha-icon icon=${p}></ha-icon></span><span>${c}</span>
      </button>`)}go(o){this.tab=o,window.scrollTo(0,0)}body(o){return this.tab==="radar"?g`${this.placeBar(o)}${this.radarView(o)}`:this.tab==="settings"?this.settingsView(o):g`${this.placeBar(o)}${this.overviewView(o)}`}placeBar(o){let a=o.settings.places,c=this.hass?.user?.is_admin!==!1;if(!a.length&&!c&&!this.canLocate)return w;let p=(u,v,_)=>g`<button
      class="place"
      aria-current=${this.place===u?"true":"false"}
      @click=${()=>this.pickPlace(u)}
    >
      ${_?g`<ha-icon icon=${_}></ha-icon>`:w}${v}
    </button>`;return g`<nav class="places" aria-label="Orte" aria-busy=${this.loadingPlace}>
      ${this.canLocate?p(ae,"Mein Standort","mdi:crosshairs-gps"):w}${p("","Zuhause","mdi:home")}${a.map(u=>p(u.id,u.name))}
      ${c?g`<button class="place add" aria-label="Ort hinzufügen" @click=${()=>this.go("settings")}><ha-icon icon="mdi:plus"></ha-icon>${a.length?w:"Ort"}</button>`:w}
    </nav>`}overviewView(o){return g`<div class="stack ${this.loadingPlace?"loading":""}">
      ${this.currentCard(o)} ${o.warnings.length?this.warningsCard(o):w} ${this.hoursCard(o)} ${this.daysCard(o)}
      <div class="tiles">${this.windCard(o)} ${this.uvCard(o)} ${this.sunCard(o)} ${this.moonCard(o)}</div>
      ${this.smallTiles(o)}
      ${this.airCard(o)}
      ${o.series.some(a=>a.mmh>0)||o.errors.radar?this.rainCard(o):w}
      ${o.warnings.length||!this.inGermany(o)||o.errors.warnings?w:this.warningsCard(o)} ${this.errorsCard(o)}
      ${o.place||o.settings.weather_entity==="open_meteo"?g`<span class="small"
            >Vorhersage: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> (CC BY 4.0).
            ${this.inGermany(o)?"Radar und Warnungen: Deutscher Wetterdienst.":"Radarwert und amtliche Warnungen gibt es nur für Orte in Deutschland."}</span
          >`:w}
    </div>`}inGermany(o){return o.place===ae?o.here?.country==="DE":!o.place||o.settings.places.find(a=>a.id===o.place)?.country==="DE"}currentCard(o){let a=o.weather;if(!a.condition)return g`<section class="card">
        <h2>Aktuell</h2>
        <div class="empty">${o.errors.weather??"Keine Wetterentität gewählt."}</div>
        ${o.place?w:g`<div><button class="btn primary" @click=${()=>this.go("settings")}>Wetterentität wählen</button></div>`}
      </section>`;let c=a.temperature_unit??"°C",p=a.wind_speed_unit??"km/h",u=re(a.wind_bearing);return g`<section class="card">
      ${this.scene(o)}
      <div class="hero">
        <div>
          <div class="facts">
            ${a.humidity!==void 0?g`<span>Luftfeuchte ${Math.round(a.humidity)} %</span>`:w}
            ${a.wind_speed!==void 0?g`<span>Wind ${Math.round(a.wind_speed)} ${p}${u?` ${u}`:""}</span>`:w}
            ${a.pressure!==void 0?g`<span>${Math.round(a.pressure)} ${a.pressure_unit??"hPa"}</span>`:w}
            ${a.apparent_temperature!==void 0?g`<span>gefühlt ${at(a.apparent_temperature,c)}</span>`:w}
            ${typeof a.snow_depth=="number"&&a.snow_depth>=1?g`<span>Schneehöhe ${Math.round(a.snow_depth)} cm</span>`:w}
          </div>
          <span class="small">${a.name??""}</span>
        </div>
      </div>
    </section>`}rainCard(o){let a=o.settings,c=o.series;return g`<section class="card">
      <h2>Regen am Standort</h2>
      <div class="headline">${yn(o.rain,a.rain_horizon)}</div>
      ${o.rain.mmh!==null&&o.rain.mmh!==void 0?g`<span class="small"
            >Jetzt: ${o.rain.label}${o.rain.mmh?` (${o.rain.mmh.toFixed(1)} mm/h)`:""}${o.rain.peak_mmh&&o.rain.peak_mmh>(o.rain.mmh??0)?`, Spitze bis ${o.rain.peak_mmh.toFixed(1)} mm/h`:""}</span
          >`:w}
      ${c.length>1&&c.some(p=>p.mmh>0)?g`<div class="bars" role="img" aria-label="Regenstärke im Zeitverlauf">
              ${c.map(p=>g`<div class="col ${p.mmh>=a.rain_threshold?"":"dry"} ${Date.parse(p.time)>Date.now()?"fc":""}">
                  <span class="b" style="height:${Tr(p.mmh)||3}%" title="${It(p.time)}: ${p.mmh} mm/h"></span>
                </div>`)}
            </div>
            <div class="axis">${c.map((p,u)=>g`<span>${u%2===0?It(p.time):""}</span>`)}</div>`:o.errors.radar?g`<div class="empty">Radar nicht erreichbar: ${o.errors.radar}</div>`:w}
    </section>`}warningsCard(o){let a=wr(o.warnings);return g`<section class="card">
      <h2>Warnungen</h2>
      ${a.length?a.map(c=>g`<div class="warn ${wn(c.level)}">
                <span class="head">${c.headline||c.event}</span>
                <div class="pills">
                  <span class="pill ${wn(c.level)}">${bn[c.level]??""}</span>
                  <span class="pill">${c.active?"gilt jetzt":`ab ${xn(c.onset)}`}</span>
                  ${c.expires?g`<span class="pill">bis ${xn(c.expires)}</span>`:w}
                </div>
                ${c.description||c.instruction?g`<details>
                      <summary>Details</summary>
                      ${c.description?g`<p>${c.description}</p>`:w}
                      ${c.instruction?g`<p>${c.instruction}</p>`:w}
                    </details>`:w}
              </div>`):g`<div class="empty">${o.place?"Keine Warnung für diesen Ort.":"Keine Warnung für deinen Ort."}</div>`}
    </section>`}errorsCard(o){let a=Object.keys(o.errors).filter(c=>!(c==="weather"&&!o.weather.condition));return a.length?g`<div class="errors" role="status">
      ${a.map(c=>g`<span>Hinweis (${c}): ${o.errors[c]}</span>`)}
    </div>`:w}radarView(o){if(this.source==="windy")return g`<section class="card">
        ${this.sourceTabs()}
        <iframe class="windy" title="Regenradar von Windy" src=${Dr(o.radar.lat,o.radar.lon,o.radar.zoom)}></iframe>
        <span class="small">Quelle: Windy.com. Der Kartenausschnitt wird dafür an Windy übertragen.</span>
      </section>`;let a=this.frames.length||1,c=this.map?.count("failed")??0,p=(this.map?.count("wait")??0)+(this.map?.count("loading")??0),u=this.frames[this.frameIndex],v=this.frames.length>0;return g`<section class="card">
      ${this.sourceTabs()}
      ${c===a?g`<div class="banner wait" role="alert">Der DWD liefert gerade keine Radarbilder. Oben kannst du auf Windy umschalten.</div>`:w}
      <div class="mapwrap"><div class="map" role="application" aria-label="Regenradar"></div></div>
      <div class="controls">
        <button class="btn primary" @click=${()=>this.togglePlay()} ?disabled=${!v}>${this.playing?"Pause":"Abspielen"}</button>
        <span class="stamp"
          >${u?g`${It(u.iso)} Uhr<span class="tag">${u.forecast?"Vorhersage":"gemessen"}</span>`:"neuester Stand"}</span
        >
        <input
          type="range"
          min="0"
          max=${Math.max(this.frames.length-1,0)}
          .value=${String(this.frameIndex)}
          ?disabled=${!v}
          aria-label="Zeitpunkt"
          @input=${_=>{this.stop(),this.frameIndex=Number(_.target.value)}}
        />
        <div class="speed" role="group" aria-label="Tempo">
          ${Object.keys(Pi).map(_=>g`<button aria-pressed=${this.speed===_} @click=${()=>this.pickSpeed(_)}>${Pi[_].label}</button>`)}
        </div>
        <label class="opacity"
          ><span>Deckkraft</span>
          <input
            type="range"
            min="20"
            max="100"
            .value=${String(this.opacity)}
            @input=${_=>{this.opacity=Number(_.target.value),this.map?.setOpacity(this.opacity/100)}}
          /><output>${this.opacity} %</output></label
        >
      </div>
      <span class="small"
        >Ebene: ${o.radar.layer}. ${p?`Lädt noch ${p} von ${a} Bildern.`:c&&c<a?`${c} von ${a} Bildern fehlen.`:""}
        ${v?"":"Der Dienst meldet keine Zeitangaben, die Karte zeigt nur den neuesten Stand."}
        Quelle: Deutscher Wetterdienst.</span
      >
    </section>`}scene(o){let a=o.weather;if(!a.condition)return w;let c=a.temperature;return g`<div class="banner-scene">
      ${ts(a.condition,Cn(Date.now(),o.radar.lat,o.radar.lon))}
      <div class="over">
        ${c==null?w:g`<span class="big">${c.toFixed(1).replace(".",",")} ${a.temperature_unit??"°C"}</span>`}
        <span class="cond">${Ze(a.condition)}</span>
      </div>
    </div>`}hoursCard(o){let{lat:a,lon:c}=o.radar,p=Date.now(),u=o.hourly.map(x=>({h:x,ms:Date.parse(x.datetime)})).filter(({ms:x})=>x>p-36e5).slice(0,36),v={weather:u.some(({h:x})=>typeof x.apparent_temperature=="number")?"Temperatur, darunter gefühlt":"Temperatur",rain:u.some(({h:x})=>kt(x.snowfall))?"Niederschlag in mm, Neuschnee in cm":"Niederschlag in mm und Wahrscheinlichkeit",wind:"Wind und Böen in km/h"},_=[];u.forEach(({h:x,ms:M},k)=>{let $=new Date(M);k>0&&$.getHours()===0&&_.push(g`<div class="h-day" role="listitem"><span>${$n(x.datetime).name}</span></div>`),_.push(this.hourCell(x,k===0?"Jetzt":`${$.getHours()} Uhr`,Cn(M+18e5,a,c)));let z=this.hourMode==="weather"?Ne($,a,c):null;for(let[H,ht]of[["rise","Aufgang"],["set","Untergang"]]){let F=z?.[H];F===void 0||F<Math.max(M,p)||F>=M+36e5||_.push(g`<div class="h" role="listitem">
          <span class="when">${It(new Date(F).toISOString())}</span><span class="ic">${Qr(H==="rise")}</span><span class="prob"></span>
          <span class="sunlabel">${ht}</span>
        </div>`)}});let b=(x,M,k)=>g`<button aria-label=${M} aria-pressed=${this.hourMode===x} @click=${()=>this.hourMode=x}><ha-icon icon=${k}></ha-icon></button>`;return g`<section class="card">
      <div class="card-head">
        <div>
          <h2>Stündlich</h2>
          <span class="small">${v[this.hourMode]}</span>
        </div>
        <div class="modes" role="group" aria-label="Anzeige">
          ${b("weather","Wetter","mdi:weather-partly-cloudy")}${b("rain","Regen","mdi:water")}${b("wind","Wind","mdi:weather-windy")}
        </div>
      </div>
      ${_.length?g`<div class="hours" role="list" tabindex="0">${_}</div>`:g`<div class="empty">Die Wetterentität liefert keine stündliche Vorhersage.</div>`}
      ${o.rain.mmh===null||o.rain.mmh===void 0?w:g`<div class="radar-line"><ha-icon icon="mdi:radar"></ha-icon><span>${yn(o.rain,o.settings.rain_horizon)}</span></div>`}
    </section>`}hourCell(o,a,c){let p=o.precipitation_probability,u;if(this.hourMode==="rain")u=g`<span class="tube"><i style="height:${kr(o.precipitation,2)}%"></i></span>
        <strong>${Mn(o.precipitation)||"–"}</strong>${kt(o.snowfall)?g`<span class="snow">${kt(o.snowfall)} cm</span>`:w}<span class="prob">${typeof p=="number"?`${Math.round(p)} %`:""}</span>`;else if(this.hourMode==="wind"){let v=Lr(o.wind_bearing);u=g`<span class="ic arrow">${v===null?w:g`<ha-icon icon="mdi:navigation" style="transform:rotate(${v}deg)"></ha-icon>`}</span>
        <strong>${typeof o.wind_speed=="number"?Math.round(o.wind_speed):"–"}</strong>
        <span class="muted">${typeof o.wind_gust_speed=="number"?Math.round(o.wind_gust_speed):""}</span>
        <span class="muted">${re(o.wind_bearing)}</span>`}else u=g`<span class="ic" role="img" aria-label=${Ze(o.condition)}>${Rn(o.condition,c)}</span>
        <span class="prob">${typeof p=="number"&&p>=10?`${Math.round(p)} %`:""}</span>
        <strong>${at(o.temperature)}</strong>
        ${typeof o.apparent_temperature=="number"?g`<span class="muted">${at(o.apparent_temperature)}</span>`:w}`;return g`<div class="h" role="listitem"><span class="when">${a}</span>${u}</div>`}daysCard(o){return g`<section class="card">
      <h2>${o.daily.length>1?`Nächste ${o.daily.length} Tage`:"Nächste Tage"}</h2>
      ${o.daily.length?g`<div class="day-list">${o.daily.map(a=>this.dayRow(o,a))}</div>`:g`<div class="empty">Die Wetterentität liefert keine Tagesvorhersage.</div>`}
    </section>`}windCard(o){let a=o.weather,c=a.wind_speed;if(typeof c!="number")return w;let p=a.wind_speed_unit??"km/h",u=typeof a.wind_gust_speed=="number"?a.wind_gust_speed:o.hourly[0]?.wind_gust_speed,v=Or(a.wind_bearing),_=p==="km/h"?Ir(c):null,b=[["Wind",`${Math.round(c)} ${p}`],["Böen",typeof u=="number"?`${Math.round(u)} ${p}`:""],["Richtung",v?.text??""],["Stärke",_?`${_.force} Bft`:""]].filter(([,x])=>x);return g`<section class="card">
      <h2><ha-icon icon="mdi:weather-windy"></ha-icon>Wind</h2>
      <div class="wind">
        <dl class="rows">${b.map(([x,M])=>g`<div><dt>${x}</dt><dd>${M}</dd></div>`)}</dl>
        ${jr(v?.deg??null,String(Math.round(c)),p)}
      </div>
      ${_?g`<span class="small">${_.label.charAt(0).toUpperCase()+_.label.slice(1)}</span>`:w}
    </section>`}uvCard(o){let a=o.weather.uv_index,c=o.daily.find(_=>fi(_.datetime)==="Heute")?.uv_index,p=typeof a=="number"?a:c;if(typeof p!="number")return w;let u=o.hourly.some(_=>typeof _.uv_index=="number"),v=Sn(p);return g`<section class="card">
      <h2><ha-icon icon="mdi:white-balance-sunny"></ha-icon>UV-Index</h2>
      <div>
        <div class="value">${Math.round(p)} <span>${v.charAt(0).toUpperCase()+v.slice(1)}</span></div>
        ${On("uv",Math.min(p,11)/11*100,`UV-Index ${Math.round(p)}, ${v}`)}
        <span class="small">${typeof c=="number"&&Sn(Math.max(c,p))==="niedrig"?"Heute ganztägig niedrig.":g`${typeof c=="number"?`Höchstwert heute ${Math.round(c)}. `:""}${u?Cr(o.hourly,new Date):""}`}</span>
      </div>
    </section>`}sunCard(o){let{lat:a,lon:c}=o.radar,p=Date.now(),u=864e5,v=ht=>Ne(new Date(p+ht*u),a,c),[_,b,x]=[v(-1),v(0),v(1)];if(!b||!_||!x)return w;let M=ht=>It(new Date(ht).toISOString()),k=p>=b.rise&&p<b.set,$=b.set-b.rise,z=Math.round(($-(_.set-_.rise))/6e4),H=k?b.set:p<b.rise?b.rise:x.rise;return g`<section class="card">
      <h2><ha-icon icon="mdi:weather-sunset"></ha-icon>Sonne</h2>
      <div>
        <div class="value">${k?"Untergang":"Aufgang"} ${M(H)}</div>
        <span class="small">in ${kn(H-p)}</span>
      </div>
      <div>
        ${Gr(k?(p-b.rise)/$:null)}
        <div class="ends"><span>Aufgang <b>${M(b.rise)}</b></span><span>Untergang <b>${M(b.set)}</b></span></div>
      </div>
      <span class="small">Tageslänge ${kn($)}${z?`, ${Math.abs(z)} Min. ${z>0?"länger":"kürzer"} als gestern`:", so lang wie gestern"}.</span>
    </section>`}moonCard(o){let a=Date.now(),c=gi(a),p=u=>new Date(u).toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"short"});return g`<section class="card">
      <h2><ha-icon icon="mdi:moon-waning-crescent"></ha-icon>Mond</h2>
      <div class="value">${Ur(c)}</div>
      <div class="wind moonrow">
        <dl class="rows">
          <div><dt>Beleuchtet</dt><dd>${Math.round(Fr(c)*100)} %</dd></div>
          <div><dt>Neumond</dt><dd>${p(vi(a,0))}</dd></div>
          <div><dt>Vollmond</dt><dd>${p(vi(a,180))}</dd></div>
        </dl>
        ${Kr(c,o.radar.lat<0)}
      </div>
    </section>`}smallTiles(o){let a=F=>typeof o.weather[F]=="number"?o.weather[F]:void 0,c=o.weather.temperature_unit??"°C",p=[],u=(F,he,Vt,ce,ue="")=>p.push(g`<section class="card">
        <h2><ha-icon icon=${F}></ha-icon>${he}</h2>
        <div class="value">${Vt}${ue?g`<ha-icon class="mark" icon=${ue}></ha-icon>`:w}</div>
        <span class="small">${ce}</span>
      </section>`),v=a("apparent_temperature");v!==void 0&&u("mdi:thermometer","Gefühlt",at(v),Rr(v,a("temperature"),a("wind_speed")));let _=o.daily[0]?.temperature;if(typeof o.normal_high=="number"&&typeof _=="number"&&c==="°C"){let F=Math.round(_-o.normal_high);u("mdi:chart-line","Durchschnitt",`${F>0?"+":F<0?"−":""}${Math.abs(F)}°`,`Heute bis ${at(_)}, üblich sind ${at(o.normal_high)}.`)}let b=a("rain_last_24h"),x=a("rain_next_24h");b!==void 0&&u("mdi:water","Niederschlag",`${Re(b)} mm`,`In den letzten 24 Stunden.${x===void 0?"":x<.05?" Danach bleibt es trocken.":` Nächste 24 Stunden: ${Re(x)} mm.`}`);let M=a("humidity"),k=a("dew_point");M!==void 0&&u("mdi:water-percent","Feuchte",`${Math.round(M)} %`,k===void 0?"":`Der Taupunkt liegt bei ${at(k)}.`);let $=a("pressure"),z=a("pressure_trend"),H=z===void 0?null:Br(z);$!==void 0&&u("mdi:gauge","Luftdruck",`${Math.round($)} ${o.weather.pressure_unit??"hPa"}`,H?.text??"",H?.icon);let ht=a("visibility");return ht!==void 0&&(o.weather.visibility_unit??"km")==="km"&&u("mdi:eye","Sichtweite",`${Re(ht)} km`,`${Zr(ht)}.`),p.length?g`<div class="tiles mini">${p}</div>`:w}airCard(o){let a=o.air;if(!a?.now)return w;let{aqi:c,pm2_5:p,pm10:u,no2:v,o3:_}=a.now,b=typeof c=="number"?mi(c):null,x=[["Feinstaub PM2,5",p],["Feinstaub PM10",u],["Stickstoffdioxid",v],["Ozon",_]].filter(([,$])=>typeof $=="number"),M=a.days??[],k=(a.pollen??[]).filter($=>$.levels.some(z=>z));return!b&&!a.pollen?w:g`<section class="card">
      <h2>Luft und Pollen</h2>
      ${b?g`<div>
              <div class="value">${b.label.charAt(0).toUpperCase()+b.label.slice(1)}</div>
              ${On("aqi",Math.min(c,120)/120*100,`Luftindex ${Math.round(c)}, ${b.label}`)}
              <span class="small">Index ${Math.round(c)}. ${Ar(c,a.now.aqi_yesterday)}</span>
            </div>
            <dl class="air-parts">${x.map(([$,z])=>g`<div><dt>${$}</dt><dd>${Math.round(z)} <small>µg/m³</small></dd></div>`)}</dl>`:w}
      <div class="air-table" role="table" aria-label="Luft und Pollen je Tag">
        <div role="row" class="air-row small"><span role="columnheader"></span>${M.map($=>g`<span role="columnheader">${fi($.datetime)}</span>`)}</div>
        ${M.some($=>$.aqi!==null)?g`<div role="row" class="air-row"><span role="rowheader">Luft</span>${M.map($=>$.aqi===null?g`<span role="cell">–</span>`:g`<span role="cell"><i style="background:${mi($.aqi).color}"></i>${mi($.aqi).label}</span>`)}</div>`:w}
        ${k.map($=>g`<div role="row" class="air-row"><span role="rowheader">${$.name}</span>${$.levels.map(z=>z===null?g`<span role="cell">–</span>`:g`<span role="cell"><span class="lv" aria-hidden="true">${[1,2,3,4].map(H=>g`<b class=${H<=z?"on":""}></b>`)}</span>${zr[z]}</span>`)}</div>`)}
      </div>
      ${k.length?w:g`<span class="small">${a.pollen?"Kein nennenswerter Pollenflug in den nächsten Tagen.":"Zurzeit gibt es keine Pollenvorhersage, sie läuft nur in der Saison."}</span>`}
      <span class="small">Quelle: Copernicus Atmosphere Monitoring Service (CAMS) über Open-Meteo${k.length?", Stufen nach MeteoSchweiz":""}.</span>
    </section>`}dayRow(o,a){let c=Ln(o.daily,a),p=fi(a.datetime),u=o.weather.temperature,v=p==="Heute"&&typeof u=="number"?Ln(o.daily,{datetime:"",temperature:u,templow:u}):null,_=a.precipitation_probability,b=typeof a.wind_speed=="number"?`${Math.round(a.wind_speed)} km/h ${re(a.wind_bearing)}`.trim():"",x=Ne(new Date(a.datetime),o.radar.lat,o.radar.lon),M=z=>It(new Date(z).toISOString()),k=z=>typeof z=="number"?`${Math.round(z)} %`:"",$=[["Wetter",Ze(a.condition)],["Gefühlt",typeof a.apparent_temperature=="number"?typeof a.apparent_templow=="number"?`${at(a.apparent_templow)} bis ${at(a.apparent_temperature)}`:at(a.apparent_temperature):""],["Neuschnee",kt(a.snowfall)?`${kt(a.snowfall)} cm`:""],["Böen",typeof a.wind_gust_speed=="number"?`bis ${Math.round(a.wind_gust_speed)} km/h`:""],["Regendauer",pi(a.precipitation_duration)],["Luftfeuchte",k(a.humidity)],["Sonne",typeof a.sun_duration=="number"?pi(a.sun_duration):""],["Taupunkt",typeof a.dew_point=="number"?at(a.dew_point):""],["Luftdruck",typeof a.pressure=="number"?`${Math.round(a.pressure)} hPa`:""],["Bewölkung",k(a.cloud_coverage)],["Nebel",k(a.fog_probability)],["UV-Index",typeof a.uv_index=="number"?String(Math.round(a.uv_index)):""],["Sonnenaufgang",x?M(x.rise):""],["Sonnenuntergang",x?M(x.set):""]];return g`<details class="day">
      <summary>
        <span class="name">${p}</span>
        <span class="sky"
          ><span class="ic" role="img" aria-label=${Ze(a.condition)}>${Rn(a.condition)}</span
          ><span class="prob">${typeof _=="number"&&_>=10?`${Math.round(_)} %`:""}</span></span
        >
        <span class="low">${at(a.templow)}</span>
        <span class="span-bar"
          >${c?g`<i
                style="left:${100-c.top-c.height}%;width:${c.height}%;background:linear-gradient(90deg,${Tn(a.templow)},${Tn(a.temperature)})"
              ></i>`:w}${v?g`<b style="left:${Math.min(Math.max(100-v.top-v.height/2,3),97)}%"></b>`:w}</span
        >
        <span class="high">${at(a.temperature)}</span>
        <span class="extra">
          ${typeof a.precipitation=="number"?g`<span><ha-icon icon="mdi:water"></ha-icon>${Mn(a.precipitation)} mm</span>`:w}
          ${kt(a.snowfall)?g`<span class="snow"><ha-icon icon="mdi:snowflake"></ha-icon>${kt(a.snowfall)} cm</span>`:w}
          ${b?g`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${b}</span>`:w}
          ${typeof a.sun_duration=="number"&&!kt(a.snowfall)?g`<span><ha-icon icon="mdi:white-balance-sunny"></ha-icon>${pi(a.sun_duration)}</span>`:w}
          <ha-icon class="chev" icon="mdi:chevron-down"></ha-icon>
        </span>
      </summary>
      <dl>
        ${$.filter(([,z])=>z).map(([z,H])=>g`<div><dt>${z}</dt><dd>${H}</dd></div>`)}
      </dl>
    </details>`}settingsView(o){let a=o.settings,c=Object.keys(this.hass?.states??{}).filter(u=>u.startsWith("weather.")&&u!=="weather.weather_center_home").sort(),p=o.layers.some(u=>le(u.name)===le(a.radar_layer));return g`<div class="stack">
      ${this.placesCard(a)}
      <section class="card">
        <h2>Zuhause</h2>
        <div class="grid2">
          <label class="field"
            >Quelle für Wetter und Vorhersage
            <select @change=${u=>{this.save({weather_entity:u.target.value})}}>
              <option value="" ?selected=${!a.weather_entity}>– keine –</option>
              <option value="open_meteo" ?selected=${a.weather_entity==="open_meteo"}>Open-Meteo (genau für deinen Standort)</option>
              ${c.map(u=>g`<option value=${u} ?selected=${u===a.weather_entity}>${this.hass?.states[u]?.attributes.friendly_name??u} (${u})</option>`)}
            </select></label
          >
          ${this.numField("Breitengrad",a.latitude,-90,90,u=>{this.save({latitude:u})})}
          ${this.numField("Längengrad",a.longitude,-180,180,u=>{this.save({longitude:u})})}
          ${this.numField("Kartenzoom (5–11)",a.map_zoom,5,11,u=>{this.save({map_zoom:Math.round(u)})})}
        </div>
        <span class="small">Standard ist der Standort aus den Home-Assistant-Einstellungen.</span>
      </section>
      <section class="card">
        <h2>Regenradar</h2>
        <div class="grid2">
          ${this.numField("Regen ab (mm/h)",a.rain_threshold,.01,5,u=>{this.save({rain_threshold:u})})}
          ${this.numField("„Regen erwartet“ innerhalb (Min.)",a.rain_horizon,10,120,u=>{this.save({rain_horizon:Math.round(u)})})}
        </div>
        ${this.toggle("Vorschau mitrechnen","Fragt auch die kommenden zwei Stunden ab (für „Regen in x Minuten“)",a.nowcast,u=>{this.save({nowcast:u})})}
        <div><button class="btn quiet" ?disabled=${this.busy} @click=${()=>{this.refresh()}}>Jetzt aktualisieren</button></div>
        <details class="adv">
          <summary>Erweitert</summary>
          <span class="small">Hier musst du normalerweise nichts ändern.</span>
          <div class="grid2">
            <label class="field"
              >Radar-Ebene des DWD
              <select @change=${u=>{this.save({radar_layer:u.target.value})}}>
                ${p?w:g`<option value=${a.radar_layer} selected>${le(a.radar_layer)}</option>`}
                ${o.layers.map(u=>g`<option value=${u.name} ?selected=${le(u.name)===le(a.radar_layer)}>${hl[le(u.name)]??u.title}</option>`)}
              </select></label
            >
            ${this.numField("Korrekturfaktor für Radarwerte",a.value_scale,.001,1e3,u=>{this.save({value_scale:u})})}
          </div>
        </details>
      </section>
      <section class="card">
        <h2>Warnungen</h2>
        <span class="small">Amtliche Warnungen des Deutschen Wetterdienstes, automatisch für die Koordinaten deines Zuhauses und deiner weiteren Orte.</span>
        <label class="field" style="max-width:320px"
          >Hinweis ab Stufe
          <select @change=${u=>{this.save({warn_min_level:Number(u.target.value)})}}>
            ${[1,2,3,4].map(u=>g`<option value=${u} ?selected=${u===a.warn_min_level}>${u} – ${bn[u]}</option>`)}
          </select>
        </label>
      </section>
      <section class="card">
        <h2>Hinweise</h2>
        ${this.toggle("Hinweise senden","Wetterwarnungen und Regen, immer mit Ort",a.notify,u=>{this.save({notify:u})})}
        ${this.targetsField(a)}
        ${this.toggle("Bei neuen Warnungen","Ab der oben gewählten Stufe",a.notify_warnings,u=>{this.save({notify_warnings:u})})}
        ${this.toggle("Wenn Regen kommt","Einmal, sobald Regen innerhalb des Zeitraums erwartet wird",a.notify_rain,u=>{this.save({notify_rain:u})})}
      </section>
    </div>`}targetsField(o){let a=Object.keys(this.hass?.services?.notify??{}).filter(u=>u.startsWith("mobile_app_")),c=[...new Set([...a,...o.notify_targets])].sort(),p=(u,v)=>{this.save({notify_targets:v?[...o.notify_targets,u]:o.notify_targets.filter(_=>_!==u)})};return g`<div class="targets">
      <span class="label">An diese Handys</span>
      ${c.length?c.map(u=>this.toggle(Er(u),a.includes(u)?"":"Nicht mehr gefunden. Wurde das Handy umbenannt?",o.notify_targets.includes(u),v=>p(u,v))):g`<span class="small">Kein Handy gefunden. Dafür muss die Home-Assistant-App auf dem Handy angemeldet sein.</span>`}
      ${o.notify_targets.length?g`${this.toggle("Nur für den aktuellen Standort","Jedes Handy bekommt Hinweise für den Ort, an dem es gerade ist. Ausgeschaltet gelten sie immer für dein Zuhause.",o.follow_phone,u=>{this.save({follow_phone:u})})}
            ${this.toggle("Nachtruhe von 22 bis 7 Uhr","Warnungen ab Stufe 3 kommen trotzdem sofort",o.quiet_night,u=>{this.save({quiet_night:u})})}
            <div><button class="btn" @click=${()=>{this.testPush()}}>Test senden</button></div>`:g`<span class="small">Ohne Auswahl laufen Hinweise über die Benachrichtigungs-Zentrale, falls installiert, sonst als Meldung in Home Assistant.</span>`}
    </div>`}async testPush(){let o=await this.call({type:"weather_center/test_push"});if(!o)return;let a=this.data?.settings.notify_targets.length??0;this.say(o.sent===a?"Test gesendet":`Test nur an ${o.sent} von ${a} Handys gesendet`)}placesCard(o){return g`<section class="card">
      <h2>Weitere Orte</h2>
      <span class="small">Oben in Wetter und Radar umschaltbar. Sensoren gelten weiter nur für dein Zuhause.</span>
      ${o.places.map(a=>g`<div class="place-row">
          <span class="txt"><span class="label">${a.name}</span><span class="small">${a.region}</span></span>
          <button class="icon-btn" aria-label="${a.name} entfernen" @click=${()=>{this.save({places:o.places.filter(c=>c.id!==a.id)},`${a.name} entfernt`)}}>
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>`)}
      ${o.places.length>=12?g`<div class="empty">Mehr als 12 Orte gehen nicht. Entferne zuerst einen.</div>`:g`<div class="row2">
            <input
              type="text"
              placeholder="Ort suchen, z. B. Stuttgart"
              aria-label="Ort suchen"
              .value=${this.placeQuery}
              @input=${a=>this.placeQuery=a.target.value}
              @keydown=${a=>a.key==="Enter"&&void this.searchPlaces()}
            />
            <button class="btn" @click=${()=>{this.searchPlaces()}}>Suchen</button>
          </div>`}
      ${this.found===null?w:this.found.length?g`<div class="cells">
              ${this.found.map(a=>g`<button class="cell" @click=${()=>{this.addPlace(a)}}><span>${a.name}</span><span class="small">${a.region}</span></button>`)}
            </div>`:g`<div class="empty">Nichts gefunden.</div>`}
    </section>`}async searchPlaces(){let o=await this.call({type:"weather_center/find_place",query:this.placeQuery});o&&(this.found=o.places)}async addPlace(o){this.found=null,this.placeQuery="",await this.save({places:[...this.data?.settings.places??[],{...o,id:""}]},`${o.name} gespeichert`)}numField(o,a,c,p,u){return g`<label class="field"
      >${o}
      <input
        type="text"
        inputmode="decimal"
        .value=${String(a)}
        @change=${v=>{let _=v.target,b=Sr(_.value,c,p,a);_.value=String(b),b!==a&&u(b)}}
    /></label>`}toggle(o,a,c,p){return g`<button class="switch" role="switch" aria-checked=${c} @click=${()=>p(!c)}>
      <span class="track"></span>
      <span class="txt"><span class="label">${o}</span><span class="small">${a}</span></span>
    </button>`}};V.styles=[li(yr),Hr,is,es],J([Ie({attribute:!1})],V.prototype,"hass",2),J([Ie({type:Boolean})],V.prototype,"narrow",2),J([tt()],V.prototype,"data",2),J([tt()],V.prototype,"tab",2),J([tt()],V.prototype,"toast",2),J([tt()],V.prototype,"error",2),J([tt()],V.prototype,"frameIndex",2),J([tt()],V.prototype,"playing",2),J([tt()],V.prototype,"opacity",2),J([tt()],V.prototype,"busy",2),J([tt()],V.prototype,"hourMode",2),J([tt()],V.prototype,"source",2),J([tt()],V.prototype,"speed",2),J([tt()],V.prototype,"place",2),J([tt()],V.prototype,"canLocate",2),J([tt()],V.prototype,"loadingPlace",2),J([tt()],V.prototype,"found",2),J([tt()],V.prototype,"placeQuery",2),V=J([vr("weather-center-panel")],V);export{V as WeatherCenterPanel};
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
