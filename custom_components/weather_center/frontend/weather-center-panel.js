/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */
var la=Object.create;var Qi=Object.defineProperty;var jo=Object.getOwnPropertyDescriptor;var ha=Object.getOwnPropertyNames;var ua=Object.getPrototypeOf,ca=Object.prototype.hasOwnProperty;var da=(h,s)=>()=>{try{return s||h((s={exports:{}}).exports,s),s.exports}catch(r){throw s=0,r}};var pa=(h,s,r,a)=>{if(s&&typeof s=="object"||typeof s=="function")for(let u of ha(s))!ca.call(h,u)&&u!==r&&Qi(h,u,{get:()=>s[u],enumerable:!(a=jo(s,u))||a.enumerable});return h};var fa=(h,s,r)=>(r=h!=null?la(ua(h)):{},pa(s||!h||!h.__esModule?Qi(r,"default",{value:h,enumerable:!0}):r,h));var Y=(h,s,r,a)=>{for(var u=a>1?void 0:a?jo(s,r):s,f=h.length-1,c;f>=0;f--)(c=h[f])&&(u=(a?c(s,r,u):c(u))||u);return a&&u&&Qi(s,r,u),u};var Mr=da((hi,Sr)=>{(function(h,s){typeof hi=="object"&&typeof Sr<"u"?s(hi):typeof define=="function"&&define.amd?define(["exports"],s):(h=typeof globalThis<"u"?globalThis:h||self,s(h.leaflet={}))})(hi,(function(h){"use strict";var s="1.9.4";function r(t){var e,i,n,o;for(i=1,n=arguments.length;i<n;i++){o=arguments[i];for(e in o)t[e]=o[e]}return t}var a=Object.create||(function(){function t(){}return function(e){return t.prototype=e,new t}})();function u(t,e){var i=Array.prototype.slice;if(t.bind)return t.bind.apply(t,i.call(arguments,1));var n=i.call(arguments,2);return function(){return t.apply(e,n.length?n.concat(i.call(arguments)):arguments)}}var f=0;function c(t){return"_leaflet_id"in t||(t._leaflet_id=++f),t._leaflet_id}function y(t,e,i){var n,o,l,d;return d=function(){n=!1,o&&(l.apply(i,o),o=!1)},l=function(){n?o=arguments:(t.apply(i,arguments),setTimeout(d,e),n=!0)},l}function g(t,e,i){var n=e[1],o=e[0],l=n-o;return t===n&&i?t:((t-o)%l+l)%l+o}function w(){return!1}function T(t,e){if(e===!1)return t;var i=Math.pow(10,e===void 0?6:e);return Math.round(t*i)/i}function M(t){return t.trim?t.trim():t.replace(/^\s+|\s+$/g,"")}function A(t){return M(t).split(/\s+/)}function P(t,e){Object.prototype.hasOwnProperty.call(t,"options")||(t.options=t.options?a(t.options):{});for(var i in e)t.options[i]=e[i];return t.options}function O(t,e,i){var n=[];for(var o in t)n.push(encodeURIComponent(i?o.toUpperCase():o)+"="+encodeURIComponent(t[o]));return(!e||e.indexOf("?")===-1?"?":"&")+n.join("&")}var V=/\{ *([\w_ -]+) *\}/g;function Ce(t,e){return t.replace(V,function(i,n){var o=e[n];if(o===void 0)throw new Error("No value provided for variable "+i);return typeof o=="function"&&(o=o(e)),o})}var Q=Array.isArray||function(t){return Object.prototype.toString.call(t)==="[object Array]"};function _i(t,e){for(var i=0;i<t.length;i++)if(t[i]===e)return i;return-1}var Ae="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function gi(t){return window["webkit"+t]||window["moz"+t]||window["ms"+t]}var Cn=0;function An(t){var e=+new Date,i=Math.max(0,16-(e-Cn));return Cn=e+i,window.setTimeout(t,i)}var vi=window.requestAnimationFrame||gi("RequestAnimationFrame")||An,On=window.cancelAnimationFrame||gi("CancelAnimationFrame")||gi("CancelRequestAnimationFrame")||function(t){window.clearTimeout(t)};function it(t,e,i){if(i&&vi===An)t.call(e);else return vi.call(window,u(t,e))}function at(t){t&&On.call(window,t)}var Zr={__proto__:null,extend:r,create:a,bind:u,get lastId(){return f},stamp:c,throttle:y,wrapNum:g,falseFn:w,formatNum:T,trim:M,splitWords:A,setOptions:P,getParamString:O,template:Ce,isArray:Q,indexOf:_i,emptyImageUrl:Ae,requestFn:vi,cancelFn:On,requestAnimFrame:it,cancelAnimFrame:at};function bt(){}bt.extend=function(t){var e=function(){P(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},i=e.__super__=this.prototype,n=a(i);n.constructor=e,e.prototype=n;for(var o in this)Object.prototype.hasOwnProperty.call(this,o)&&o!=="prototype"&&o!=="__super__"&&(e[o]=this[o]);return t.statics&&r(e,t.statics),t.includes&&(Br(t.includes),r.apply(null,[n].concat(t.includes))),r(n,t),delete n.statics,delete n.includes,n.options&&(n.options=i.options?a(i.options):{},r(n.options,t.options)),n._initHooks=[],n.callInitHooks=function(){if(!this._initHooksCalled){i.callInitHooks&&i.callInitHooks.call(this),this._initHooksCalled=!0;for(var l=0,d=n._initHooks.length;l<d;l++)n._initHooks[l].call(this)}},e},bt.include=function(t){var e=this.prototype.options;return r(this.prototype,t),t.options&&(this.prototype.options=e,this.mergeOptions(t.options)),this},bt.mergeOptions=function(t){return r(this.prototype.options,t),this},bt.addInitHook=function(t){var e=Array.prototype.slice.call(arguments,1),i=typeof t=="function"?t:function(){this[t].apply(this,e)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(i),this};function Br(t){if(!(typeof L>"u"||!L||!L.Mixin)){t=Q(t)?t:[t];for(var e=0;e<t.length;e++)t[e]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var st={on:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e);else{t=A(t);for(var o=0,l=t.length;o<l;o++)this._on(t[o],e,i)}return this},off:function(t,e,i){if(!arguments.length)delete this._events;else if(typeof t=="object")for(var n in t)this._off(n,t[n],e);else{t=A(t);for(var o=arguments.length===1,l=0,d=t.length;l<d;l++)o?this._off(t[l]):this._off(t[l],e,i)}return this},_on:function(t,e,i,n){if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}if(this._listens(t,e,i)===!1){i===this&&(i=void 0);var o={fn:e,ctx:i};n&&(o.once=!0),this._events=this._events||{},this._events[t]=this._events[t]||[],this._events[t].push(o)}},_off:function(t,e,i){var n,o,l;if(this._events&&(n=this._events[t],!!n)){if(arguments.length===1){if(this._firingCount)for(o=0,l=n.length;o<l;o++)n[o].fn=w;delete this._events[t];return}if(typeof e!="function"){console.warn("wrong listener type: "+typeof e);return}var d=this._listens(t,e,i);if(d!==!1){var p=n[d];this._firingCount&&(p.fn=w,this._events[t]=n=n.slice()),n.splice(d,1)}}},fire:function(t,e,i){if(!this.listens(t,i))return this;var n=r({},e,{type:t,target:this,sourceTarget:e&&e.sourceTarget||this});if(this._events){var o=this._events[t];if(o){this._firingCount=this._firingCount+1||1;for(var l=0,d=o.length;l<d;l++){var p=o[l],m=p.fn;p.once&&this.off(t,m,p.ctx),m.call(p.ctx||this,n)}this._firingCount--}}return i&&this._propagateEvent(n),this},listens:function(t,e,i,n){typeof t!="string"&&console.warn('"string" type argument expected');var o=e;typeof e!="function"&&(n=!!e,o=void 0,i=void 0);var l=this._events&&this._events[t];if(l&&l.length&&this._listens(t,o,i)!==!1)return!0;if(n){for(var d in this._eventParents)if(this._eventParents[d].listens(t,e,i,n))return!0}return!1},_listens:function(t,e,i){if(!this._events)return!1;var n=this._events[t]||[];if(!e)return!!n.length;i===this&&(i=void 0);for(var o=0,l=n.length;o<l;o++)if(n[o].fn===e&&n[o].ctx===i)return o;return!1},once:function(t,e,i){if(typeof t=="object")for(var n in t)this._on(n,t[n],e,!0);else{t=A(t);for(var o=0,l=t.length;o<l;o++)this._on(t[o],e,i,!0)}return this},addEventParent:function(t){return this._eventParents=this._eventParents||{},this._eventParents[c(t)]=t,this},removeEventParent:function(t){return this._eventParents&&delete this._eventParents[c(t)],this},_propagateEvent:function(t){for(var e in this._eventParents)this._eventParents[e].fire(t.type,r({layer:t.target,propagatedFrom:t.target},t),!0)}};st.addEventListener=st.on,st.removeEventListener=st.clearAllEventListeners=st.off,st.addOneTimeEventListener=st.once,st.fireEvent=st.fire,st.hasEventListeners=st.listens;var oe=bt.extend(st);function z(t,e,i){this.x=i?Math.round(t):t,this.y=i?Math.round(e):e}var In=Math.trunc||function(t){return t>0?Math.floor(t):Math.ceil(t)};z.prototype={clone:function(){return new z(this.x,this.y)},add:function(t){return this.clone()._add($(t))},_add:function(t){return this.x+=t.x,this.y+=t.y,this},subtract:function(t){return this.clone()._subtract($(t))},_subtract:function(t){return this.x-=t.x,this.y-=t.y,this},divideBy:function(t){return this.clone()._divideBy(t)},_divideBy:function(t){return this.x/=t,this.y/=t,this},multiplyBy:function(t){return this.clone()._multiplyBy(t)},_multiplyBy:function(t){return this.x*=t,this.y*=t,this},scaleBy:function(t){return new z(this.x*t.x,this.y*t.y)},unscaleBy:function(t){return new z(this.x/t.x,this.y/t.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=In(this.x),this.y=In(this.y),this},distanceTo:function(t){t=$(t);var e=t.x-this.x,i=t.y-this.y;return Math.sqrt(e*e+i*i)},equals:function(t){return t=$(t),t.x===this.x&&t.y===this.y},contains:function(t){return t=$(t),Math.abs(t.x)<=Math.abs(this.x)&&Math.abs(t.y)<=Math.abs(this.y)},toString:function(){return"Point("+T(this.x)+", "+T(this.y)+")"}};function $(t,e,i){return t instanceof z?t:Q(t)?new z(t[0],t[1]):t==null?t:typeof t=="object"&&"x"in t&&"y"in t?new z(t.x,t.y):new z(t,e,i)}function F(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}F.prototype={extend:function(t){var e,i;if(!t)return this;if(t instanceof z||typeof t[0]=="number"||"x"in t)e=i=$(t);else if(t=nt(t),e=t.min,i=t.max,!e||!i)return this;return!this.min&&!this.max?(this.min=e.clone(),this.max=i.clone()):(this.min.x=Math.min(e.x,this.min.x),this.max.x=Math.max(i.x,this.max.x),this.min.y=Math.min(e.y,this.min.y),this.max.y=Math.max(i.y,this.max.y)),this},getCenter:function(t){return $((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,t)},getBottomLeft:function(){return $(this.min.x,this.max.y)},getTopRight:function(){return $(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(t){var e,i;return typeof t[0]=="number"||t instanceof z?t=$(t):t=nt(t),t instanceof F?(e=t.min,i=t.max):e=i=t,e.x>=this.min.x&&i.x<=this.max.x&&e.y>=this.min.y&&i.y<=this.max.y},intersects:function(t){t=nt(t);var e=this.min,i=this.max,n=t.min,o=t.max,l=o.x>=e.x&&n.x<=i.x,d=o.y>=e.y&&n.y<=i.y;return l&&d},overlaps:function(t){t=nt(t);var e=this.min,i=this.max,n=t.min,o=t.max,l=o.x>e.x&&n.x<i.x,d=o.y>e.y&&n.y<i.y;return l&&d},isValid:function(){return!!(this.min&&this.max)},pad:function(t){var e=this.min,i=this.max,n=Math.abs(e.x-i.x)*t,o=Math.abs(e.y-i.y)*t;return nt($(e.x-n,e.y-o),$(i.x+n,i.y+o))},equals:function(t){return t?(t=nt(t),this.min.equals(t.getTopLeft())&&this.max.equals(t.getBottomRight())):!1}};function nt(t,e){return!t||t instanceof F?t:new F(t,e)}function ot(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}ot.prototype={extend:function(t){var e=this._southWest,i=this._northEast,n,o;if(t instanceof N)n=t,o=t;else if(t instanceof ot){if(n=t._southWest,o=t._northEast,!n||!o)return this}else return t?this.extend(Z(t)||j(t)):this;return!e&&!i?(this._southWest=new N(n.lat,n.lng),this._northEast=new N(o.lat,o.lng)):(e.lat=Math.min(n.lat,e.lat),e.lng=Math.min(n.lng,e.lng),i.lat=Math.max(o.lat,i.lat),i.lng=Math.max(o.lng,i.lng)),this},pad:function(t){var e=this._southWest,i=this._northEast,n=Math.abs(e.lat-i.lat)*t,o=Math.abs(e.lng-i.lng)*t;return new ot(new N(e.lat-n,e.lng-o),new N(i.lat+n,i.lng+o))},getCenter:function(){return new N((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new N(this.getNorth(),this.getWest())},getSouthEast:function(){return new N(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(t){typeof t[0]=="number"||t instanceof N||"lat"in t?t=Z(t):t=j(t);var e=this._southWest,i=this._northEast,n,o;return t instanceof ot?(n=t.getSouthWest(),o=t.getNorthEast()):n=o=t,n.lat>=e.lat&&o.lat<=i.lat&&n.lng>=e.lng&&o.lng<=i.lng},intersects:function(t){t=j(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),o=t.getNorthEast(),l=o.lat>=e.lat&&n.lat<=i.lat,d=o.lng>=e.lng&&n.lng<=i.lng;return l&&d},overlaps:function(t){t=j(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),o=t.getNorthEast(),l=o.lat>e.lat&&n.lat<i.lat,d=o.lng>e.lng&&n.lng<i.lng;return l&&d},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(t,e){return t?(t=j(t),this._southWest.equals(t.getSouthWest(),e)&&this._northEast.equals(t.getNorthEast(),e)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function j(t,e){return t instanceof ot?t:new ot(t,e)}function N(t,e,i){if(isNaN(t)||isNaN(e))throw new Error("Invalid LatLng object: ("+t+", "+e+")");this.lat=+t,this.lng=+e,i!==void 0&&(this.alt=+i)}N.prototype={equals:function(t,e){if(!t)return!1;t=Z(t);var i=Math.max(Math.abs(this.lat-t.lat),Math.abs(this.lng-t.lng));return i<=(e===void 0?1e-9:e)},toString:function(t){return"LatLng("+T(this.lat,t)+", "+T(this.lng,t)+")"},distanceTo:function(t){return kt.distance(this,Z(t))},wrap:function(){return kt.wrapLatLng(this)},toBounds:function(t){var e=180*t/40075017,i=e/Math.cos(Math.PI/180*this.lat);return j([this.lat-e,this.lng-i],[this.lat+e,this.lng+i])},clone:function(){return new N(this.lat,this.lng,this.alt)}};function Z(t,e,i){return t instanceof N?t:Q(t)&&typeof t[0]!="object"?t.length===3?new N(t[0],t[1],t[2]):t.length===2?new N(t[0],t[1]):null:t==null?t:typeof t=="object"&&"lat"in t?new N(t.lat,"lng"in t?t.lng:t.lon,t.alt):e===void 0?null:new N(t,e,i)}var wt={latLngToPoint:function(t,e){var i=this.projection.project(t),n=this.scale(e);return this.transformation._transform(i,n)},pointToLatLng:function(t,e){var i=this.scale(e),n=this.transformation.untransform(t,i);return this.projection.unproject(n)},project:function(t){return this.projection.project(t)},unproject:function(t){return this.projection.unproject(t)},scale:function(t){return 256*Math.pow(2,t)},zoom:function(t){return Math.log(t/256)/Math.LN2},getProjectedBounds:function(t){if(this.infinite)return null;var e=this.projection.bounds,i=this.scale(t),n=this.transformation.transform(e.min,i),o=this.transformation.transform(e.max,i);return new F(n,o)},infinite:!1,wrapLatLng:function(t){var e=this.wrapLng?g(t.lng,this.wrapLng,!0):t.lng,i=this.wrapLat?g(t.lat,this.wrapLat,!0):t.lat,n=t.alt;return new N(i,e,n)},wrapLatLngBounds:function(t){var e=t.getCenter(),i=this.wrapLatLng(e),n=e.lat-i.lat,o=e.lng-i.lng;if(n===0&&o===0)return t;var l=t.getSouthWest(),d=t.getNorthEast(),p=new N(l.lat-n,l.lng-o),m=new N(d.lat-n,d.lng-o);return new ot(p,m)}},kt=r({},wt,{wrapLng:[-180,180],R:6371e3,distance:function(t,e){var i=Math.PI/180,n=t.lat*i,o=e.lat*i,l=Math.sin((e.lat-t.lat)*i/2),d=Math.sin((e.lng-t.lng)*i/2),p=l*l+Math.cos(n)*Math.cos(o)*d*d,m=2*Math.atan2(Math.sqrt(p),Math.sqrt(1-p));return this.R*m}}),Zn=6378137,yi={R:Zn,MAX_LATITUDE:85.0511287798,project:function(t){var e=Math.PI/180,i=this.MAX_LATITUDE,n=Math.max(Math.min(i,t.lat),-i),o=Math.sin(n*e);return new z(this.R*t.lng*e,this.R*Math.log((1+o)/(1-o))/2)},unproject:function(t){var e=180/Math.PI;return new N((2*Math.atan(Math.exp(t.y/this.R))-Math.PI/2)*e,t.x*e/this.R)},bounds:(function(){var t=Zn*Math.PI;return new F([-t,-t],[t,t])})()};function bi(t,e,i,n){if(Q(t)){this._a=t[0],this._b=t[1],this._c=t[2],this._d=t[3];return}this._a=t,this._b=e,this._c=i,this._d=n}bi.prototype={transform:function(t,e){return this._transform(t.clone(),e)},_transform:function(t,e){return e=e||1,t.x=e*(this._a*t.x+this._b),t.y=e*(this._c*t.y+this._d),t},untransform:function(t,e){return e=e||1,new z((t.x/e-this._b)/this._a,(t.y/e-this._d)/this._c)}};function re(t,e,i,n){return new bi(t,e,i,n)}var wi=r({},kt,{code:"EPSG:3857",projection:yi,transformation:(function(){var t=.5/(Math.PI*yi.R);return re(t,.5,-t,.5)})()}),Rr=r({},wi,{code:"EPSG:900913"});function Bn(t){return document.createElementNS("http://www.w3.org/2000/svg",t)}function Rn(t,e){var i="",n,o,l,d,p,m;for(n=0,l=t.length;n<l;n++){for(p=t[n],o=0,d=p.length;o<d;o++)m=p[o],i+=(o?"L":"M")+m.x+" "+m.y;i+=e?S.svg?"z":"x":""}return i||"M0 0"}var xi=document.documentElement.style,Oe="ActiveXObject"in window,Nr=Oe&&!document.addEventListener,Nn="msLaunchUri"in navigator&&!("documentMode"in document),Pi=mt("webkit"),Dn=mt("android"),Hn=mt("android 2")||mt("android 3"),Dr=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),Hr=Dn&&mt("Google")&&Dr<537&&!("AudioNode"in window),Li=!!window.opera,Fn=!Nn&&mt("chrome"),Wn=mt("gecko")&&!Pi&&!Li&&!Oe,Fr=!Fn&&mt("safari"),Un=mt("phantom"),qn="OTransition"in xi,Wr=navigator.platform.indexOf("Win")===0,Vn=Oe&&"transition"in xi,Ti="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!Hn,jn="MozPerspective"in xi,Ur=!window.L_DISABLE_3D&&(Vn||Ti||jn)&&!qn&&!Un,se=typeof orientation<"u"||mt("mobile"),qr=se&&Pi,Vr=se&&Ti,Gn=!window.PointerEvent&&window.MSPointerEvent,Kn=!!(window.PointerEvent||Gn),Yn="ontouchstart"in window||!!window.TouchEvent,jr=!window.L_NO_TOUCH&&(Yn||Kn),Gr=se&&Li,Kr=se&&Wn,Yr=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,Jr=(function(){var t=!1;try{var e=Object.defineProperty({},"passive",{get:function(){t=!0}});window.addEventListener("testPassiveEventSupport",w,e),window.removeEventListener("testPassiveEventSupport",w,e)}catch{}return t})(),Xr=(function(){return!!document.createElement("canvas").getContext})(),Si=!!(document.createElementNS&&Bn("svg").createSVGRect),Qr=!!Si&&(function(){var t=document.createElement("div");return t.innerHTML="<svg/>",(t.firstChild&&t.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),ts=!Si&&(function(){try{var t=document.createElement("div");t.innerHTML='<v:shape adj="1"/>';var e=t.firstChild;return e.style.behavior="url(#default#VML)",e&&typeof e.adj=="object"}catch{return!1}})(),es=navigator.platform.indexOf("Mac")===0,is=navigator.platform.indexOf("Linux")===0;function mt(t){return navigator.userAgent.toLowerCase().indexOf(t)>=0}var S={ie:Oe,ielt9:Nr,edge:Nn,webkit:Pi,android:Dn,android23:Hn,androidStock:Hr,opera:Li,chrome:Fn,gecko:Wn,safari:Fr,phantom:Un,opera12:qn,win:Wr,ie3d:Vn,webkit3d:Ti,gecko3d:jn,any3d:Ur,mobile:se,mobileWebkit:qr,mobileWebkit3d:Vr,msPointer:Gn,pointer:Kn,touch:jr,touchNative:Yn,mobileOpera:Gr,mobileGecko:Kr,retina:Yr,passiveEvents:Jr,canvas:Xr,svg:Si,vml:ts,inlineSvg:Qr,mac:es,linux:is},Jn=S.msPointer?"MSPointerDown":"pointerdown",Xn=S.msPointer?"MSPointerMove":"pointermove",Qn=S.msPointer?"MSPointerUp":"pointerup",to=S.msPointer?"MSPointerCancel":"pointercancel",Mi={touchstart:Jn,touchmove:Xn,touchend:Qn,touchcancel:to},eo={touchstart:ls,touchmove:Ie,touchend:Ie,touchcancel:Ie},Ut={},io=!1;function ns(t,e,i){return e==="touchstart"&&as(),eo[e]?(i=eo[e].bind(this,i),t.addEventListener(Mi[e],i,!1),i):(console.warn("wrong event specified:",e),w)}function os(t,e,i){if(!Mi[e]){console.warn("wrong event specified:",e);return}t.removeEventListener(Mi[e],i,!1)}function rs(t){Ut[t.pointerId]=t}function ss(t){Ut[t.pointerId]&&(Ut[t.pointerId]=t)}function no(t){delete Ut[t.pointerId]}function as(){io||(document.addEventListener(Jn,rs,!0),document.addEventListener(Xn,ss,!0),document.addEventListener(Qn,no,!0),document.addEventListener(to,no,!0),io=!0)}function Ie(t,e){if(e.pointerType!==(e.MSPOINTER_TYPE_MOUSE||"mouse")){e.touches=[];for(var i in Ut)e.touches.push(Ut[i]);e.changedTouches=[e],t(e)}}function ls(t,e){e.MSPOINTER_TYPE_TOUCH&&e.pointerType===e.MSPOINTER_TYPE_TOUCH&&X(e),Ie(t,e)}function hs(t){var e={},i,n;for(n in t)i=t[n],e[n]=i&&i.bind?i.bind(t):i;return t=e,e.type="dblclick",e.detail=2,e.isTrusted=!1,e._simulated=!0,e}var us=200;function cs(t,e){t.addEventListener("dblclick",e);var i=0,n;function o(l){if(l.detail!==1){n=l.detail;return}if(!(l.pointerType==="mouse"||l.sourceCapabilities&&!l.sourceCapabilities.firesTouchEvents)){var d=lo(l);if(!(d.some(function(m){return m instanceof HTMLLabelElement&&m.attributes.for})&&!d.some(function(m){return m instanceof HTMLInputElement||m instanceof HTMLSelectElement}))){var p=Date.now();p-i<=us?(n++,n===2&&e(hs(l))):n=1,i=p}}}return t.addEventListener("click",o),{dblclick:e,simDblclick:o}}function ds(t,e){t.removeEventListener("dblclick",e.dblclick),t.removeEventListener("click",e.simDblclick)}var ki=Re(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),ae=Re(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),oo=ae==="webkitTransition"||ae==="OTransition"?ae+"End":"transitionend";function ro(t){return typeof t=="string"?document.getElementById(t):t}function le(t,e){var i=t.style[e]||t.currentStyle&&t.currentStyle[e];if((!i||i==="auto")&&document.defaultView){var n=document.defaultView.getComputedStyle(t,null);i=n?n[e]:null}return i==="auto"?null:i}function R(t,e,i){var n=document.createElement(t);return n.className=e||"",i&&i.appendChild(n),n}function W(t){var e=t.parentNode;e&&e.removeChild(t)}function Ze(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function qt(t){var e=t.parentNode;e&&e.lastChild!==t&&e.appendChild(t)}function Vt(t){var e=t.parentNode;e&&e.firstChild!==t&&e.insertBefore(t,e.firstChild)}function $i(t,e){if(t.classList!==void 0)return t.classList.contains(e);var i=Be(t);return i.length>0&&new RegExp("(^|\\s)"+e+"(\\s|$)").test(i)}function C(t,e){if(t.classList!==void 0)for(var i=A(e),n=0,o=i.length;n<o;n++)t.classList.add(i[n]);else if(!$i(t,e)){var l=Be(t);zi(t,(l?l+" ":"")+e)}}function q(t,e){t.classList!==void 0?t.classList.remove(e):zi(t,M((" "+Be(t)+" ").replace(" "+e+" "," ")))}function zi(t,e){t.className.baseVal===void 0?t.className=e:t.className.baseVal=e}function Be(t){return t.correspondingElement&&(t=t.correspondingElement),t.className.baseVal===void 0?t.className:t.className.baseVal}function lt(t,e){"opacity"in t.style?t.style.opacity=e:"filter"in t.style&&ps(t,e)}function ps(t,e){var i=!1,n="DXImageTransform.Microsoft.Alpha";try{i=t.filters.item(n)}catch{if(e===1)return}e=Math.round(e*100),i?(i.Enabled=e!==100,i.Opacity=e):t.style.filter+=" progid:"+n+"(opacity="+e+")"}function Re(t){for(var e=document.documentElement.style,i=0;i<t.length;i++)if(t[i]in e)return t[i];return!1}function At(t,e,i){var n=e||new z(0,0);t.style[ki]=(S.ie3d?"translate("+n.x+"px,"+n.y+"px)":"translate3d("+n.x+"px,"+n.y+"px,0)")+(i?" scale("+i+")":"")}function G(t,e){t._leaflet_pos=e,S.any3d?At(t,e):(t.style.left=e.x+"px",t.style.top=e.y+"px")}function Ot(t){return t._leaflet_pos||new z(0,0)}var he,ue,Ei;if("onselectstart"in document)he=function(){E(window,"selectstart",X)},ue=function(){D(window,"selectstart",X)};else{var ce=Re(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);he=function(){if(ce){var t=document.documentElement.style;Ei=t[ce],t[ce]="none"}},ue=function(){ce&&(document.documentElement.style[ce]=Ei,Ei=void 0)}}function Ci(){E(window,"dragstart",X)}function Ai(){D(window,"dragstart",X)}var Ne,Oi;function Ii(t){for(;t.tabIndex===-1;)t=t.parentNode;t.style&&(De(),Ne=t,Oi=t.style.outlineStyle,t.style.outlineStyle="none",E(window,"keydown",De))}function De(){Ne&&(Ne.style.outlineStyle=Oi,Ne=void 0,Oi=void 0,D(window,"keydown",De))}function so(t){do t=t.parentNode;while((!t.offsetWidth||!t.offsetHeight)&&t!==document.body);return t}function Zi(t){var e=t.getBoundingClientRect();return{x:e.width/t.offsetWidth||1,y:e.height/t.offsetHeight||1,boundingClientRect:e}}var fs={__proto__:null,TRANSFORM:ki,TRANSITION:ae,TRANSITION_END:oo,get:ro,getStyle:le,create:R,remove:W,empty:Ze,toFront:qt,toBack:Vt,hasClass:$i,addClass:C,removeClass:q,setClass:zi,getClass:Be,setOpacity:lt,testProp:Re,setTransform:At,setPosition:G,getPosition:Ot,get disableTextSelection(){return he},get enableTextSelection(){return ue},disableImageDrag:Ci,enableImageDrag:Ai,preventOutline:Ii,restoreOutline:De,getSizedParentNode:so,getScale:Zi};function E(t,e,i,n){if(e&&typeof e=="object")for(var o in e)Ri(t,o,e[o],i);else{e=A(e);for(var l=0,d=e.length;l<d;l++)Ri(t,e[l],i,n)}return this}var _t="_leaflet_events";function D(t,e,i,n){if(arguments.length===1)ao(t),delete t[_t];else if(e&&typeof e=="object")for(var o in e)Ni(t,o,e[o],i);else if(e=A(e),arguments.length===2)ao(t,function(p){return _i(e,p)!==-1});else for(var l=0,d=e.length;l<d;l++)Ni(t,e[l],i,n);return this}function ao(t,e){for(var i in t[_t]){var n=i.split(/\d/)[0];(!e||e(n))&&Ni(t,n,null,null,i)}}var Bi={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Ri(t,e,i,n){var o=e+c(i)+(n?"_"+c(n):"");if(t[_t]&&t[_t][o])return this;var l=function(p){return i.call(n||t,p||window.event)},d=l;!S.touchNative&&S.pointer&&e.indexOf("touch")===0?l=ns(t,e,l):S.touch&&e==="dblclick"?l=cs(t,l):"addEventListener"in t?e==="touchstart"||e==="touchmove"||e==="wheel"||e==="mousewheel"?t.addEventListener(Bi[e]||e,l,S.passiveEvents?{passive:!1}:!1):e==="mouseenter"||e==="mouseleave"?(l=function(p){p=p||window.event,Hi(t,p)&&d(p)},t.addEventListener(Bi[e],l,!1)):t.addEventListener(e,d,!1):t.attachEvent("on"+e,l),t[_t]=t[_t]||{},t[_t][o]=l}function Ni(t,e,i,n,o){o=o||e+c(i)+(n?"_"+c(n):"");var l=t[_t]&&t[_t][o];if(!l)return this;!S.touchNative&&S.pointer&&e.indexOf("touch")===0?os(t,e,l):S.touch&&e==="dblclick"?ds(t,l):"removeEventListener"in t?t.removeEventListener(Bi[e]||e,l,!1):t.detachEvent("on"+e,l),t[_t][o]=null}function It(t){return t.stopPropagation?t.stopPropagation():t.originalEvent?t.originalEvent._stopped=!0:t.cancelBubble=!0,this}function Di(t){return Ri(t,"wheel",It),this}function de(t){return E(t,"mousedown touchstart dblclick contextmenu",It),t._leaflet_disable_click=!0,this}function X(t){return t.preventDefault?t.preventDefault():t.returnValue=!1,this}function Zt(t){return X(t),It(t),this}function lo(t){if(t.composedPath)return t.composedPath();for(var e=[],i=t.target;i;)e.push(i),i=i.parentNode;return e}function ho(t,e){if(!e)return new z(t.clientX,t.clientY);var i=Zi(e),n=i.boundingClientRect;return new z((t.clientX-n.left)/i.x-e.clientLeft,(t.clientY-n.top)/i.y-e.clientTop)}var ms=S.linux&&S.chrome?window.devicePixelRatio:S.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function uo(t){return S.edge?t.wheelDeltaY/2:t.deltaY&&t.deltaMode===0?-t.deltaY/ms:t.deltaY&&t.deltaMode===1?-t.deltaY*20:t.deltaY&&t.deltaMode===2?-t.deltaY*60:t.deltaX||t.deltaZ?0:t.wheelDelta?(t.wheelDeltaY||t.wheelDelta)/2:t.detail&&Math.abs(t.detail)<32765?-t.detail*20:t.detail?t.detail/-32765*60:0}function Hi(t,e){var i=e.relatedTarget;if(!i)return!0;try{for(;i&&i!==t;)i=i.parentNode}catch{return!1}return i!==t}var _s={__proto__:null,on:E,off:D,stopPropagation:It,disableScrollPropagation:Di,disableClickPropagation:de,preventDefault:X,stop:Zt,getPropagationPath:lo,getMousePosition:ho,getWheelDelta:uo,isExternalTarget:Hi,addListener:E,removeListener:D},co=oe.extend({run:function(t,e,i,n){this.stop(),this._el=t,this._inProgress=!0,this._duration=i||.25,this._easeOutPower=1/Math.max(n||.5,.2),this._startPos=Ot(t),this._offset=e.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=it(this._animate,this),this._step()},_step:function(t){var e=+new Date-this._startTime,i=this._duration*1e3;e<i?this._runFrame(this._easeOut(e/i),t):(this._runFrame(1),this._complete())},_runFrame:function(t,e){var i=this._startPos.add(this._offset.multiplyBy(t));e&&i._round(),G(this._el,i),this.fire("step")},_complete:function(){at(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(t){return 1-Math.pow(1-t,this._easeOutPower)}}),B=oe.extend({options:{crs:wi,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(t,e){e=P(this,e),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(t),this._initLayout(),this._onResize=u(this._onResize,this),this._initEvents(),e.maxBounds&&this.setMaxBounds(e.maxBounds),e.zoom!==void 0&&(this._zoom=this._limitZoom(e.zoom)),e.center&&e.zoom!==void 0&&this.setView(Z(e.center),e.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=ae&&S.any3d&&!S.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),E(this._proxy,oo,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(t,e,i){if(e=e===void 0?this._zoom:this._limitZoom(e),t=this._limitCenter(Z(t),e,this.options.maxBounds),i=i||{},this._stop(),this._loaded&&!i.reset&&i!==!0){i.animate!==void 0&&(i.zoom=r({animate:i.animate},i.zoom),i.pan=r({animate:i.animate,duration:i.duration},i.pan));var n=this._zoom!==e?this._tryAnimatedZoom&&this._tryAnimatedZoom(t,e,i.zoom):this._tryAnimatedPan(t,i.pan);if(n)return clearTimeout(this._sizeTimer),this}return this._resetView(t,e,i.pan&&i.pan.noMoveStart),this},setZoom:function(t,e){return this._loaded?this.setView(this.getCenter(),t,{zoom:e}):(this._zoom=t,this)},zoomIn:function(t,e){return t=t||(S.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+t,e)},zoomOut:function(t,e){return t=t||(S.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-t,e)},setZoomAround:function(t,e,i){var n=this.getZoomScale(e),o=this.getSize().divideBy(2),l=t instanceof z?t:this.latLngToContainerPoint(t),d=l.subtract(o).multiplyBy(1-1/n),p=this.containerPointToLatLng(o.add(d));return this.setView(p,e,{zoom:i})},_getBoundsCenterZoom:function(t,e){e=e||{},t=t.getBounds?t.getBounds():j(t);var i=$(e.paddingTopLeft||e.padding||[0,0]),n=$(e.paddingBottomRight||e.padding||[0,0]),o=this.getBoundsZoom(t,!1,i.add(n));if(o=typeof e.maxZoom=="number"?Math.min(e.maxZoom,o):o,o===1/0)return{center:t.getCenter(),zoom:o};var l=n.subtract(i).divideBy(2),d=this.project(t.getSouthWest(),o),p=this.project(t.getNorthEast(),o),m=this.unproject(d.add(p).divideBy(2).add(l),o);return{center:m,zoom:o}},fitBounds:function(t,e){if(t=j(t),!t.isValid())throw new Error("Bounds are not valid.");var i=this._getBoundsCenterZoom(t,e);return this.setView(i.center,i.zoom,e)},fitWorld:function(t){return this.fitBounds([[-90,-180],[90,180]],t)},panTo:function(t,e){return this.setView(t,this._zoom,{pan:e})},panBy:function(t,e){if(t=$(t).round(),e=e||{},!t.x&&!t.y)return this.fire("moveend");if(e.animate!==!0&&!this.getSize().contains(t))return this._resetView(this.unproject(this.project(this.getCenter()).add(t)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new co,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),e.noMoveStart||this.fire("movestart"),e.animate!==!1){C(this._mapPane,"leaflet-pan-anim");var i=this._getMapPanePos().subtract(t).round();this._panAnim.run(this._mapPane,i,e.duration||.25,e.easeLinearity)}else this._rawPanBy(t),this.fire("move").fire("moveend");return this},flyTo:function(t,e,i){if(i=i||{},i.animate===!1||!S.any3d)return this.setView(t,e,i);this._stop();var n=this.project(this.getCenter()),o=this.project(t),l=this.getSize(),d=this._zoom;t=Z(t),e=e===void 0?d:e;var p=Math.max(l.x,l.y),m=p*this.getZoomScale(d,e),v=o.distanceTo(n)||1,x=1.42,k=x*x;function I(K){var Xe=K?-1:1,oa=K?m:p,ra=m*m-p*p+Xe*k*k*v*v,sa=2*oa*k*v,Xi=ra/sa,Vo=Math.sqrt(Xi*Xi+1)-Xi,aa=Vo<1e-9?-18:Math.log(Vo);return aa}function et(K){return(Math.exp(K)-Math.exp(-K))/2}function J(K){return(Math.exp(K)+Math.exp(-K))/2}function ut(K){return et(K)/J(K)}var rt=I(0);function Xt(K){return p*(J(rt)/J(rt+x*K))}function ta(K){return p*(J(rt)*ut(rt+x*K)-et(rt))/k}function ea(K){return 1-Math.pow(1-K,1.5)}var ia=Date.now(),Uo=(I(1)-rt)/x,na=i.duration?1e3*i.duration:1e3*Uo*.8;function qo(){var K=(Date.now()-ia)/na,Xe=ea(K)*Uo;K<=1?(this._flyToFrame=it(qo,this),this._move(this.unproject(n.add(o.subtract(n).multiplyBy(ta(Xe)/v)),d),this.getScaleZoom(p/Xt(Xe),d),{flyTo:!0})):this._move(t,e)._moveEnd(!0)}return this._moveStart(!0,i.noMoveStart),qo.call(this),this},flyToBounds:function(t,e){var i=this._getBoundsCenterZoom(t,e);return this.flyTo(i.center,i.zoom,e)},setMaxBounds:function(t){return t=j(t),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),t.isValid()?(this.options.maxBounds=t,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(t){var e=this.options.minZoom;return this.options.minZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(t):this},setMaxZoom:function(t){var e=this.options.maxZoom;return this.options.maxZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(t):this},panInsideBounds:function(t,e){this._enforcingBounds=!0;var i=this.getCenter(),n=this._limitCenter(i,this._zoom,j(t));return i.equals(n)||this.panTo(n,e),this._enforcingBounds=!1,this},panInside:function(t,e){e=e||{};var i=$(e.paddingTopLeft||e.padding||[0,0]),n=$(e.paddingBottomRight||e.padding||[0,0]),o=this.project(this.getCenter()),l=this.project(t),d=this.getPixelBounds(),p=nt([d.min.add(i),d.max.subtract(n)]),m=p.getSize();if(!p.contains(l)){this._enforcingBounds=!0;var v=l.subtract(p.getCenter()),x=p.extend(l).getSize().subtract(m);o.x+=v.x<0?-x.x:x.x,o.y+=v.y<0?-x.y:x.y,this.panTo(this.unproject(o),e),this._enforcingBounds=!1}return this},invalidateSize:function(t){if(!this._loaded)return this;t=r({animate:!1,pan:!0},t===!0?{animate:!0}:t);var e=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var i=this.getSize(),n=e.divideBy(2).round(),o=i.divideBy(2).round(),l=n.subtract(o);return!l.x&&!l.y?this:(t.animate&&t.pan?this.panBy(l):(t.pan&&this._rawPanBy(l),this.fire("move"),t.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(u(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:e,newSize:i}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(t){if(t=this._locateOptions=r({timeout:1e4,watch:!1},t),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var e=u(this._handleGeolocationResponse,this),i=u(this._handleGeolocationError,this);return t.watch?this._locationWatchId=navigator.geolocation.watchPosition(e,i,t):navigator.geolocation.getCurrentPosition(e,i,t),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(t){if(this._container._leaflet_id){var e=t.code,i=t.message||(e===1?"permission denied":e===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:e,message:"Geolocation error: "+i+"."})}},_handleGeolocationResponse:function(t){if(this._container._leaflet_id){var e=t.coords.latitude,i=t.coords.longitude,n=new N(e,i),o=n.toBounds(t.coords.accuracy*2),l=this._locateOptions;if(l.setView){var d=this.getBoundsZoom(o);this.setView(n,l.maxZoom?Math.min(d,l.maxZoom):d)}var p={latlng:n,bounds:o,timestamp:t.timestamp};for(var m in t.coords)typeof t.coords[m]=="number"&&(p[m]=t.coords[m]);this.fire("locationfound",p)}},addHandler:function(t,e){if(!e)return this;var i=this[t]=new e(this);return this._handlers.push(i),this.options[t]&&i.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),W(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(at(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var t;for(t in this._layers)this._layers[t].remove();for(t in this._panes)W(this._panes[t]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(t,e){var i="leaflet-pane"+(t?" leaflet-"+t.replace("Pane","")+"-pane":""),n=R("div",i,e||this._mapPane);return t&&(this._panes[t]=n),n},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var t=this.getPixelBounds(),e=this.unproject(t.getBottomLeft()),i=this.unproject(t.getTopRight());return new ot(e,i)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(t,e,i){t=j(t),i=$(i||[0,0]);var n=this.getZoom()||0,o=this.getMinZoom(),l=this.getMaxZoom(),d=t.getNorthWest(),p=t.getSouthEast(),m=this.getSize().subtract(i),v=nt(this.project(p,n),this.project(d,n)).getSize(),x=S.any3d?this.options.zoomSnap:1,k=m.x/v.x,I=m.y/v.y,et=e?Math.max(k,I):Math.min(k,I);return n=this.getScaleZoom(et,n),x&&(n=Math.round(n/(x/100))*(x/100),n=e?Math.ceil(n/x)*x:Math.floor(n/x)*x),Math.max(o,Math.min(l,n))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new z(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(t,e){var i=this._getTopLeftPoint(t,e);return new F(i,i.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(t){return this.options.crs.getProjectedBounds(t===void 0?this.getZoom():t)},getPane:function(t){return typeof t=="string"?this._panes[t]:t},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(t,e){var i=this.options.crs;return e=e===void 0?this._zoom:e,i.scale(t)/i.scale(e)},getScaleZoom:function(t,e){var i=this.options.crs;e=e===void 0?this._zoom:e;var n=i.zoom(t*i.scale(e));return isNaN(n)?1/0:n},project:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.latLngToPoint(Z(t),e)},unproject:function(t,e){return e=e===void 0?this._zoom:e,this.options.crs.pointToLatLng($(t),e)},layerPointToLatLng:function(t){var e=$(t).add(this.getPixelOrigin());return this.unproject(e)},latLngToLayerPoint:function(t){var e=this.project(Z(t))._round();return e._subtract(this.getPixelOrigin())},wrapLatLng:function(t){return this.options.crs.wrapLatLng(Z(t))},wrapLatLngBounds:function(t){return this.options.crs.wrapLatLngBounds(j(t))},distance:function(t,e){return this.options.crs.distance(Z(t),Z(e))},containerPointToLayerPoint:function(t){return $(t).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(t){return $(t).add(this._getMapPanePos())},containerPointToLatLng:function(t){var e=this.containerPointToLayerPoint($(t));return this.layerPointToLatLng(e)},latLngToContainerPoint:function(t){return this.layerPointToContainerPoint(this.latLngToLayerPoint(Z(t)))},mouseEventToContainerPoint:function(t){return ho(t,this._container)},mouseEventToLayerPoint:function(t){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(t))},mouseEventToLatLng:function(t){return this.layerPointToLatLng(this.mouseEventToLayerPoint(t))},_initContainer:function(t){var e=this._container=ro(t);if(e){if(e._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");E(e,"scroll",this._onScroll,this),this._containerId=c(e)},_initLayout:function(){var t=this._container;this._fadeAnimated=this.options.fadeAnimation&&S.any3d,C(t,"leaflet-container"+(S.touch?" leaflet-touch":"")+(S.retina?" leaflet-retina":"")+(S.ielt9?" leaflet-oldie":"")+(S.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var e=le(t,"position");e!=="absolute"&&e!=="relative"&&e!=="fixed"&&e!=="sticky"&&(t.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var t=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),G(this._mapPane,new z(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(C(t.markerPane,"leaflet-zoom-hide"),C(t.shadowPane,"leaflet-zoom-hide"))},_resetView:function(t,e,i){G(this._mapPane,new z(0,0));var n=!this._loaded;this._loaded=!0,e=this._limitZoom(e),this.fire("viewprereset");var o=this._zoom!==e;this._moveStart(o,i)._move(t,e)._moveEnd(o),this.fire("viewreset"),n&&this.fire("load")},_moveStart:function(t,e){return t&&this.fire("zoomstart"),e||this.fire("movestart"),this},_move:function(t,e,i,n){e===void 0&&(e=this._zoom);var o=this._zoom!==e;return this._zoom=e,this._lastCenter=t,this._pixelOrigin=this._getNewPixelOrigin(t),n?i&&i.pinch&&this.fire("zoom",i):((o||i&&i.pinch)&&this.fire("zoom",i),this.fire("move",i)),this},_moveEnd:function(t){return t&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return at(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(t){G(this._mapPane,this._getMapPanePos().subtract(t))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(t){this._targets={},this._targets[c(this._container)]=this;var e=t?D:E;e(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&e(window,"resize",this._onResize,this),S.any3d&&this.options.transform3DLimit&&(t?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){at(this._resizeRequest),this._resizeRequest=it(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var t=this._getMapPanePos();Math.max(Math.abs(t.x),Math.abs(t.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(t,e){for(var i=[],n,o=e==="mouseout"||e==="mouseover",l=t.target||t.srcElement,d=!1;l;){if(n=this._targets[c(l)],n&&(e==="click"||e==="preclick")&&this._draggableMoved(n)){d=!0;break}if(n&&n.listens(e,!0)&&(o&&!Hi(l,t)||(i.push(n),o))||l===this._container)break;l=l.parentNode}return!i.length&&!d&&!o&&this.listens(e,!0)&&(i=[this]),i},_isClickDisabled:function(t){for(;t&&t!==this._container;){if(t._leaflet_disable_click)return!0;t=t.parentNode}},_handleDOMEvent:function(t){var e=t.target||t.srcElement;if(!(!this._loaded||e._leaflet_disable_events||t.type==="click"&&this._isClickDisabled(e))){var i=t.type;i==="mousedown"&&Ii(e),this._fireDOMEvent(t,i)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(t,e,i){if(t.type==="click"){var n=r({},t);n.type="preclick",this._fireDOMEvent(n,n.type,i)}var o=this._findEventTargets(t,e);if(i){for(var l=[],d=0;d<i.length;d++)i[d].listens(e,!0)&&l.push(i[d]);o=l.concat(o)}if(o.length){e==="contextmenu"&&X(t);var p=o[0],m={originalEvent:t};if(t.type!=="keypress"&&t.type!=="keydown"&&t.type!=="keyup"){var v=p.getLatLng&&(!p._radius||p._radius<=10);m.containerPoint=v?this.latLngToContainerPoint(p.getLatLng()):this.mouseEventToContainerPoint(t),m.layerPoint=this.containerPointToLayerPoint(m.containerPoint),m.latlng=v?p.getLatLng():this.layerPointToLatLng(m.layerPoint)}for(d=0;d<o.length;d++)if(o[d].fire(e,m,!0),m.originalEvent._stopped||o[d].options.bubblingMouseEvents===!1&&_i(this._mouseEvents,e)!==-1)return}},_draggableMoved:function(t){return t=t.dragging&&t.dragging.enabled()?t:this,t.dragging&&t.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var t=0,e=this._handlers.length;t<e;t++)this._handlers[t].disable()},whenReady:function(t,e){return this._loaded?t.call(e||this,{target:this}):this.on("load",t,e),this},_getMapPanePos:function(){return Ot(this._mapPane)||new z(0,0)},_moved:function(){var t=this._getMapPanePos();return t&&!t.equals([0,0])},_getTopLeftPoint:function(t,e){var i=t&&e!==void 0?this._getNewPixelOrigin(t,e):this.getPixelOrigin();return i.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(t,e){var i=this.getSize()._divideBy(2);return this.project(t,e)._subtract(i)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return this.project(t,e)._subtract(n)},_latLngBoundsToNewLayerBounds:function(t,e,i){var n=this._getNewPixelOrigin(i,e);return nt([this.project(t.getSouthWest(),e)._subtract(n),this.project(t.getNorthWest(),e)._subtract(n),this.project(t.getSouthEast(),e)._subtract(n),this.project(t.getNorthEast(),e)._subtract(n)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(t){return this.latLngToLayerPoint(t).subtract(this._getCenterLayerPoint())},_limitCenter:function(t,e,i){if(!i)return t;var n=this.project(t,e),o=this.getSize().divideBy(2),l=new F(n.subtract(o),n.add(o)),d=this._getBoundsOffset(l,i,e);return Math.abs(d.x)<=1&&Math.abs(d.y)<=1?t:this.unproject(n.add(d),e)},_limitOffset:function(t,e){if(!e)return t;var i=this.getPixelBounds(),n=new F(i.min.add(t),i.max.add(t));return t.add(this._getBoundsOffset(n,e))},_getBoundsOffset:function(t,e,i){var n=nt(this.project(e.getNorthEast(),i),this.project(e.getSouthWest(),i)),o=n.min.subtract(t.min),l=n.max.subtract(t.max),d=this._rebound(o.x,-l.x),p=this._rebound(o.y,-l.y);return new z(d,p)},_rebound:function(t,e){return t+e>0?Math.round(t-e)/2:Math.max(0,Math.ceil(t))-Math.max(0,Math.floor(e))},_limitZoom:function(t){var e=this.getMinZoom(),i=this.getMaxZoom(),n=S.any3d?this.options.zoomSnap:1;return n&&(t=Math.round(t/n)*n),Math.max(e,Math.min(i,t))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){q(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(t,e){var i=this._getCenterOffset(t)._trunc();return(e&&e.animate)!==!0&&!this.getSize().contains(i)?!1:(this.panBy(i,e),!0)},_createAnimProxy:function(){var t=this._proxy=R("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(t),this.on("zoomanim",function(e){var i=ki,n=this._proxy.style[i];At(this._proxy,this.project(e.center,e.zoom),this.getZoomScale(e.zoom,1)),n===this._proxy.style[i]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){W(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var t=this.getCenter(),e=this.getZoom();At(this._proxy,this.project(t,e),this.getZoomScale(e,1))},_catchTransitionEnd:function(t){this._animatingZoom&&t.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(t,e,i){if(this._animatingZoom)return!0;if(i=i||{},!this._zoomAnimated||i.animate===!1||this._nothingToAnimate()||Math.abs(e-this._zoom)>this.options.zoomAnimationThreshold)return!1;var n=this.getZoomScale(e),o=this._getCenterOffset(t)._divideBy(1-1/n);return i.animate!==!0&&!this.getSize().contains(o)?!1:(it(function(){this._moveStart(!0,i.noMoveStart||!1)._animateZoom(t,e,!0)},this),!0)},_animateZoom:function(t,e,i,n){this._mapPane&&(i&&(this._animatingZoom=!0,this._animateToCenter=t,this._animateToZoom=e,C(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:t,zoom:e,noUpdate:n}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(u(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&q(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function gs(t,e){return new B(t,e)}var ct=bt.extend({options:{position:"topright"},initialize:function(t){P(this,t)},getPosition:function(){return this.options.position},setPosition:function(t){var e=this._map;return e&&e.removeControl(this),this.options.position=t,e&&e.addControl(this),this},getContainer:function(){return this._container},addTo:function(t){this.remove(),this._map=t;var e=this._container=this.onAdd(t),i=this.getPosition(),n=t._controlCorners[i];return C(e,"leaflet-control"),i.indexOf("bottom")!==-1?n.insertBefore(e,n.firstChild):n.appendChild(e),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(W(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(t){this._map&&t&&t.screenX>0&&t.screenY>0&&this._map.getContainer().focus()}}),pe=function(t){return new ct(t)};B.include({addControl:function(t){return t.addTo(this),this},removeControl:function(t){return t.remove(),this},_initControlPos:function(){var t=this._controlCorners={},e="leaflet-",i=this._controlContainer=R("div",e+"control-container",this._container);function n(o,l){var d=e+o+" "+e+l;t[o+l]=R("div",d,i)}n("top","left"),n("top","right"),n("bottom","left"),n("bottom","right")},_clearControlPos:function(){for(var t in this._controlCorners)W(this._controlCorners[t]);W(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var po=ct.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(t,e,i,n){return i<n?-1:n<i?1:0}},initialize:function(t,e,i){P(this,i),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var n in t)this._addLayer(t[n],n);for(n in e)this._addLayer(e[n],n,!0)},onAdd:function(t){this._initLayout(),this._update(),this._map=t,t.on("zoomend",this._checkDisabledLayers,this);for(var e=0;e<this._layers.length;e++)this._layers[e].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(t){return ct.prototype.addTo.call(this,t),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var t=0;t<this._layers.length;t++)this._layers[t].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(t,e){return this._addLayer(t,e),this._map?this._update():this},addOverlay:function(t,e){return this._addLayer(t,e,!0),this._map?this._update():this},removeLayer:function(t){t.off("add remove",this._onLayerChange,this);var e=this._getLayer(c(t));return e&&this._layers.splice(this._layers.indexOf(e),1),this._map?this._update():this},expand:function(){C(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var t=this._map.getSize().y-(this._container.offsetTop+50);return t<this._section.clientHeight?(C(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=t+"px"):q(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return q(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var t="leaflet-control-layers",e=this._container=R("div",t),i=this.options.collapsed;e.setAttribute("aria-haspopup",!0),de(e),Di(e);var n=this._section=R("section",t+"-list");i&&(this._map.on("click",this.collapse,this),E(e,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var o=this._layersLink=R("a",t+"-toggle",e);o.href="#",o.title="Layers",o.setAttribute("role","button"),E(o,{keydown:function(l){l.keyCode===13&&this._expandSafely()},click:function(l){X(l),this._expandSafely()}},this),i||this.expand(),this._baseLayersList=R("div",t+"-base",n),this._separator=R("div",t+"-separator",n),this._overlaysList=R("div",t+"-overlays",n),e.appendChild(n)},_getLayer:function(t){for(var e=0;e<this._layers.length;e++)if(this._layers[e]&&c(this._layers[e].layer)===t)return this._layers[e]},_addLayer:function(t,e,i){this._map&&t.on("add remove",this._onLayerChange,this),this._layers.push({layer:t,name:e,overlay:i}),this.options.sortLayers&&this._layers.sort(u(function(n,o){return this.options.sortFunction(n.layer,o.layer,n.name,o.name)},this)),this.options.autoZIndex&&t.setZIndex&&(this._lastZIndex++,t.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Ze(this._baseLayersList),Ze(this._overlaysList),this._layerControlInputs=[];var t,e,i,n,o=0;for(i=0;i<this._layers.length;i++)n=this._layers[i],this._addItem(n),e=e||n.overlay,t=t||!n.overlay,o+=n.overlay?0:1;return this.options.hideSingleBase&&(t=t&&o>1,this._baseLayersList.style.display=t?"":"none"),this._separator.style.display=e&&t?"":"none",this},_onLayerChange:function(t){this._handlingClick||this._update();var e=this._getLayer(c(t.target)),i=e.overlay?t.type==="add"?"overlayadd":"overlayremove":t.type==="add"?"baselayerchange":null;i&&this._map.fire(i,e)},_createRadioElement:function(t,e){var i='<input type="radio" class="leaflet-control-layers-selector" name="'+t+'"'+(e?' checked="checked"':"")+"/>",n=document.createElement("div");return n.innerHTML=i,n.firstChild},_addItem:function(t){var e=document.createElement("label"),i=this._map.hasLayer(t.layer),n;t.overlay?(n=document.createElement("input"),n.type="checkbox",n.className="leaflet-control-layers-selector",n.defaultChecked=i):n=this._createRadioElement("leaflet-base-layers_"+c(this),i),this._layerControlInputs.push(n),n.layerId=c(t.layer),E(n,"click",this._onInputClick,this);var o=document.createElement("span");o.innerHTML=" "+t.name;var l=document.createElement("span");e.appendChild(l),l.appendChild(n),l.appendChild(o);var d=t.overlay?this._overlaysList:this._baseLayersList;return d.appendChild(e),this._checkDisabledLayers(),e},_onInputClick:function(){if(!this._preventClick){var t=this._layerControlInputs,e,i,n=[],o=[];this._handlingClick=!0;for(var l=t.length-1;l>=0;l--)e=t[l],i=this._getLayer(e.layerId).layer,e.checked?n.push(i):e.checked||o.push(i);for(l=0;l<o.length;l++)this._map.hasLayer(o[l])&&this._map.removeLayer(o[l]);for(l=0;l<n.length;l++)this._map.hasLayer(n[l])||this._map.addLayer(n[l]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var t=this._layerControlInputs,e,i,n=this._map.getZoom(),o=t.length-1;o>=0;o--)e=t[o],i=this._getLayer(e.layerId).layer,e.disabled=i.options.minZoom!==void 0&&n<i.options.minZoom||i.options.maxZoom!==void 0&&n>i.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var t=this._section;this._preventClick=!0,E(t,"click",X),this.expand();var e=this;setTimeout(function(){D(t,"click",X),e._preventClick=!1})}}),vs=function(t,e,i){return new po(t,e,i)},Fi=ct.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(t){var e="leaflet-control-zoom",i=R("div",e+" leaflet-bar"),n=this.options;return this._zoomInButton=this._createButton(n.zoomInText,n.zoomInTitle,e+"-in",i,this._zoomIn),this._zoomOutButton=this._createButton(n.zoomOutText,n.zoomOutTitle,e+"-out",i,this._zoomOut),this._updateDisabled(),t.on("zoomend zoomlevelschange",this._updateDisabled,this),i},onRemove:function(t){t.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(t){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(t.shiftKey?3:1))},_zoomOut:function(t){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(t.shiftKey?3:1))},_createButton:function(t,e,i,n,o){var l=R("a",i,n);return l.innerHTML=t,l.href="#",l.title=e,l.setAttribute("role","button"),l.setAttribute("aria-label",e),de(l),E(l,"click",Zt),E(l,"click",o,this),E(l,"click",this._refocusOnMap,this),l},_updateDisabled:function(){var t=this._map,e="leaflet-disabled";q(this._zoomInButton,e),q(this._zoomOutButton,e),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||t._zoom===t.getMinZoom())&&(C(this._zoomOutButton,e),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||t._zoom===t.getMaxZoom())&&(C(this._zoomInButton,e),this._zoomInButton.setAttribute("aria-disabled","true"))}});B.mergeOptions({zoomControl:!0}),B.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new Fi,this.addControl(this.zoomControl))});var ys=function(t){return new Fi(t)},fo=ct.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(t){var e="leaflet-control-scale",i=R("div",e),n=this.options;return this._addScales(n,e+"-line",i),t.on(n.updateWhenIdle?"moveend":"move",this._update,this),t.whenReady(this._update,this),i},onRemove:function(t){t.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(t,e,i){t.metric&&(this._mScale=R("div",e,i)),t.imperial&&(this._iScale=R("div",e,i))},_update:function(){var t=this._map,e=t.getSize().y/2,i=t.distance(t.containerPointToLatLng([0,e]),t.containerPointToLatLng([this.options.maxWidth,e]));this._updateScales(i)},_updateScales:function(t){this.options.metric&&t&&this._updateMetric(t),this.options.imperial&&t&&this._updateImperial(t)},_updateMetric:function(t){var e=this._getRoundNum(t),i=e<1e3?e+" m":e/1e3+" km";this._updateScale(this._mScale,i,e/t)},_updateImperial:function(t){var e=t*3.2808399,i,n,o;e>5280?(i=e/5280,n=this._getRoundNum(i),this._updateScale(this._iScale,n+" mi",n/i)):(o=this._getRoundNum(e),this._updateScale(this._iScale,o+" ft",o/e))},_updateScale:function(t,e,i){t.style.width=Math.round(this.options.maxWidth*i)+"px",t.innerHTML=e},_getRoundNum:function(t){var e=Math.pow(10,(Math.floor(t)+"").length-1),i=t/e;return i=i>=10?10:i>=5?5:i>=3?3:i>=2?2:1,e*i}}),bs=function(t){return new fo(t)},ws='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',Wi=ct.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(S.inlineSvg?ws+" ":"")+"Leaflet</a>"},initialize:function(t){P(this,t),this._attributions={}},onAdd:function(t){t.attributionControl=this,this._container=R("div","leaflet-control-attribution"),de(this._container);for(var e in t._layers)t._layers[e].getAttribution&&this.addAttribution(t._layers[e].getAttribution());return this._update(),t.on("layeradd",this._addAttribution,this),this._container},onRemove:function(t){t.off("layeradd",this._addAttribution,this)},_addAttribution:function(t){t.layer.getAttribution&&(this.addAttribution(t.layer.getAttribution()),t.layer.once("remove",function(){this.removeAttribution(t.layer.getAttribution())},this))},setPrefix:function(t){return this.options.prefix=t,this._update(),this},addAttribution:function(t){return t?(this._attributions[t]||(this._attributions[t]=0),this._attributions[t]++,this._update(),this):this},removeAttribution:function(t){return t?(this._attributions[t]&&(this._attributions[t]--,this._update()),this):this},_update:function(){if(this._map){var t=[];for(var e in this._attributions)this._attributions[e]&&t.push(e);var i=[];this.options.prefix&&i.push(this.options.prefix),t.length&&i.push(t.join(", ")),this._container.innerHTML=i.join(' <span aria-hidden="true">|</span> ')}}});B.mergeOptions({attributionControl:!0}),B.addInitHook(function(){this.options.attributionControl&&new Wi().addTo(this)});var xs=function(t){return new Wi(t)};ct.Layers=po,ct.Zoom=Fi,ct.Scale=fo,ct.Attribution=Wi,pe.layers=vs,pe.zoom=ys,pe.scale=bs,pe.attribution=xs;var gt=bt.extend({initialize:function(t){this._map=t},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});gt.addTo=function(t,e){return t.addHandler(e,this),this};var Ps={Events:st},mo=S.touch?"touchstart mousedown":"mousedown",$t=oe.extend({options:{clickTolerance:3},initialize:function(t,e,i,n){P(this,n),this._element=t,this._dragStartTarget=e||t,this._preventOutline=i},enable:function(){this._enabled||(E(this._dragStartTarget,mo,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&($t._dragging===this&&this.finishDrag(!0),D(this._dragStartTarget,mo,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(t){if(this._enabled&&(this._moved=!1,!$i(this._element,"leaflet-zoom-anim"))){if(t.touches&&t.touches.length!==1){$t._dragging===this&&this.finishDrag();return}if(!($t._dragging||t.shiftKey||t.which!==1&&t.button!==1&&!t.touches)&&($t._dragging=this,this._preventOutline&&Ii(this._element),Ci(),he(),!this._moving)){this.fire("down");var e=t.touches?t.touches[0]:t,i=so(this._element);this._startPoint=new z(e.clientX,e.clientY),this._startPos=Ot(this._element),this._parentScale=Zi(i);var n=t.type==="mousedown";E(document,n?"mousemove":"touchmove",this._onMove,this),E(document,n?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(t){if(this._enabled){if(t.touches&&t.touches.length>1){this._moved=!0;return}var e=t.touches&&t.touches.length===1?t.touches[0]:t,i=new z(e.clientX,e.clientY)._subtract(this._startPoint);!i.x&&!i.y||Math.abs(i.x)+Math.abs(i.y)<this.options.clickTolerance||(i.x/=this._parentScale.x,i.y/=this._parentScale.y,X(t),this._moved||(this.fire("dragstart"),this._moved=!0,C(document.body,"leaflet-dragging"),this._lastTarget=t.target||t.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),C(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(i),this._moving=!0,this._lastEvent=t,this._updatePosition())}},_updatePosition:function(){var t={originalEvent:this._lastEvent};this.fire("predrag",t),G(this._element,this._newPos),this.fire("drag",t)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(t){q(document.body,"leaflet-dragging"),this._lastTarget&&(q(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),D(document,"mousemove touchmove",this._onMove,this),D(document,"mouseup touchend touchcancel",this._onUp,this),Ai(),ue();var e=this._moved&&this._moving;this._moving=!1,$t._dragging=!1,e&&this.fire("dragend",{noInertia:t,distance:this._newPos.distanceTo(this._startPos)})}});function _o(t,e,i){var n,o=[1,4,2,8],l,d,p,m,v,x,k,I;for(l=0,x=t.length;l<x;l++)t[l]._code=Bt(t[l],e);for(p=0;p<4;p++){for(k=o[p],n=[],l=0,x=t.length,d=x-1;l<x;d=l++)m=t[l],v=t[d],m._code&k?v._code&k||(I=He(v,m,k,e,i),I._code=Bt(I,e),n.push(I)):(v._code&k&&(I=He(v,m,k,e,i),I._code=Bt(I,e),n.push(I)),n.push(m));t=n}return t}function go(t,e){var i,n,o,l,d,p,m,v,x;if(!t||t.length===0)throw new Error("latlngs not passed");ht(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var k=Z([0,0]),I=j(t),et=I.getNorthWest().distanceTo(I.getSouthWest())*I.getNorthEast().distanceTo(I.getNorthWest());et<1700&&(k=Ui(t));var J=t.length,ut=[];for(i=0;i<J;i++){var rt=Z(t[i]);ut.push(e.project(Z([rt.lat-k.lat,rt.lng-k.lng])))}for(p=m=v=0,i=0,n=J-1;i<J;n=i++)o=ut[i],l=ut[n],d=o.y*l.x-l.y*o.x,m+=(o.x+l.x)*d,v+=(o.y+l.y)*d,p+=d*3;p===0?x=ut[0]:x=[m/p,v/p];var Xt=e.unproject($(x));return Z([Xt.lat+k.lat,Xt.lng+k.lng])}function Ui(t){for(var e=0,i=0,n=0,o=0;o<t.length;o++){var l=Z(t[o]);e+=l.lat,i+=l.lng,n++}return Z([e/n,i/n])}var Ls={__proto__:null,clipPolygon:_o,polygonCenter:go,centroid:Ui};function vo(t,e){if(!e||!t.length)return t.slice();var i=e*e;return t=Ms(t,i),t=Ss(t,i),t}function yo(t,e,i){return Math.sqrt(fe(t,e,i,!0))}function Ts(t,e,i){return fe(t,e,i)}function Ss(t,e){var i=t.length,n=typeof Uint8Array<"u"?Uint8Array:Array,o=new n(i);o[0]=o[i-1]=1,qi(t,o,e,0,i-1);var l,d=[];for(l=0;l<i;l++)o[l]&&d.push(t[l]);return d}function qi(t,e,i,n,o){var l=0,d,p,m;for(p=n+1;p<=o-1;p++)m=fe(t[p],t[n],t[o],!0),m>l&&(d=p,l=m);l>i&&(e[d]=1,qi(t,e,i,n,d),qi(t,e,i,d,o))}function Ms(t,e){for(var i=[t[0]],n=1,o=0,l=t.length;n<l;n++)ks(t[n],t[o])>e&&(i.push(t[n]),o=n);return o<l-1&&i.push(t[l-1]),i}var bo;function wo(t,e,i,n,o){var l=n?bo:Bt(t,i),d=Bt(e,i),p,m,v;for(bo=d;;){if(!(l|d))return[t,e];if(l&d)return!1;p=l||d,m=He(t,e,p,i,o),v=Bt(m,i),p===l?(t=m,l=v):(e=m,d=v)}}function He(t,e,i,n,o){var l=e.x-t.x,d=e.y-t.y,p=n.min,m=n.max,v,x;return i&8?(v=t.x+l*(m.y-t.y)/d,x=m.y):i&4?(v=t.x+l*(p.y-t.y)/d,x=p.y):i&2?(v=m.x,x=t.y+d*(m.x-t.x)/l):i&1&&(v=p.x,x=t.y+d*(p.x-t.x)/l),new z(v,x,o)}function Bt(t,e){var i=0;return t.x<e.min.x?i|=1:t.x>e.max.x&&(i|=2),t.y<e.min.y?i|=4:t.y>e.max.y&&(i|=8),i}function ks(t,e){var i=e.x-t.x,n=e.y-t.y;return i*i+n*n}function fe(t,e,i,n){var o=e.x,l=e.y,d=i.x-o,p=i.y-l,m=d*d+p*p,v;return m>0&&(v=((t.x-o)*d+(t.y-l)*p)/m,v>1?(o=i.x,l=i.y):v>0&&(o+=d*v,l+=p*v)),d=t.x-o,p=t.y-l,n?d*d+p*p:new z(o,l)}function ht(t){return!Q(t[0])||typeof t[0][0]!="object"&&typeof t[0][0]<"u"}function xo(t){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),ht(t)}function Po(t,e){var i,n,o,l,d,p,m,v;if(!t||t.length===0)throw new Error("latlngs not passed");ht(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);var x=Z([0,0]),k=j(t),I=k.getNorthWest().distanceTo(k.getSouthWest())*k.getNorthEast().distanceTo(k.getNorthWest());I<1700&&(x=Ui(t));var et=t.length,J=[];for(i=0;i<et;i++){var ut=Z(t[i]);J.push(e.project(Z([ut.lat-x.lat,ut.lng-x.lng])))}for(i=0,n=0;i<et-1;i++)n+=J[i].distanceTo(J[i+1])/2;if(n===0)v=J[0];else for(i=0,l=0;i<et-1;i++)if(d=J[i],p=J[i+1],o=d.distanceTo(p),l+=o,l>n){m=(l-n)/o,v=[p.x-m*(p.x-d.x),p.y-m*(p.y-d.y)];break}var rt=e.unproject($(v));return Z([rt.lat+x.lat,rt.lng+x.lng])}var $s={__proto__:null,simplify:vo,pointToSegmentDistance:yo,closestPointOnSegment:Ts,clipSegment:wo,_getEdgeIntersection:He,_getBitCode:Bt,_sqClosestPointOnSegment:fe,isFlat:ht,_flat:xo,polylineCenter:Po},Vi={project:function(t){return new z(t.lng,t.lat)},unproject:function(t){return new N(t.y,t.x)},bounds:new F([-180,-90],[180,90])},ji={R:6378137,R_MINOR:6356752314245179e-9,bounds:new F([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(t){var e=Math.PI/180,i=this.R,n=t.lat*e,o=this.R_MINOR/i,l=Math.sqrt(1-o*o),d=l*Math.sin(n),p=Math.tan(Math.PI/4-n/2)/Math.pow((1-d)/(1+d),l/2);return n=-i*Math.log(Math.max(p,1e-10)),new z(t.lng*e*i,n)},unproject:function(t){for(var e=180/Math.PI,i=this.R,n=this.R_MINOR/i,o=Math.sqrt(1-n*n),l=Math.exp(-t.y/i),d=Math.PI/2-2*Math.atan(l),p=0,m=.1,v;p<15&&Math.abs(m)>1e-7;p++)v=o*Math.sin(d),v=Math.pow((1-v)/(1+v),o/2),m=Math.PI/2-2*Math.atan(l*v)-d,d+=m;return new N(d*e,t.x*e/i)}},zs={__proto__:null,LonLat:Vi,Mercator:ji,SphericalMercator:yi},Es=r({},kt,{code:"EPSG:3395",projection:ji,transformation:(function(){var t=.5/(Math.PI*ji.R);return re(t,.5,-t,.5)})()}),Lo=r({},kt,{code:"EPSG:4326",projection:Vi,transformation:re(1/180,1,-1/180,.5)}),Cs=r({},wt,{projection:Vi,transformation:re(1,0,-1,0),scale:function(t){return Math.pow(2,t)},zoom:function(t){return Math.log(t)/Math.LN2},distance:function(t,e){var i=e.lng-t.lng,n=e.lat-t.lat;return Math.sqrt(i*i+n*n)},infinite:!0});wt.Earth=kt,wt.EPSG3395=Es,wt.EPSG3857=wi,wt.EPSG900913=Rr,wt.EPSG4326=Lo,wt.Simple=Cs;var dt=oe.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(t){return t.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(t){return t&&t.removeLayer(this),this},getPane:function(t){return this._map.getPane(t?this.options[t]||t:this.options.pane)},addInteractiveTarget:function(t){return this._map._targets[c(t)]=this,this},removeInteractiveTarget:function(t){return delete this._map._targets[c(t)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(t){var e=t.target;if(e.hasLayer(this)){if(this._map=e,this._zoomAnimated=e._zoomAnimated,this.getEvents){var i=this.getEvents();e.on(i,this),this.once("remove",function(){e.off(i,this)},this)}this.onAdd(e),this.fire("add"),e.fire("layeradd",{layer:this})}}});B.include({addLayer:function(t){if(!t._layerAdd)throw new Error("The provided object is not a Layer.");var e=c(t);return this._layers[e]?this:(this._layers[e]=t,t._mapToAdd=this,t.beforeAdd&&t.beforeAdd(this),this.whenReady(t._layerAdd,t),this)},removeLayer:function(t){var e=c(t);return this._layers[e]?(this._loaded&&t.onRemove(this),delete this._layers[e],this._loaded&&(this.fire("layerremove",{layer:t}),t.fire("remove")),t._map=t._mapToAdd=null,this):this},hasLayer:function(t){return c(t)in this._layers},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},_addLayers:function(t){t=t?Q(t)?t:[t]:[];for(var e=0,i=t.length;e<i;e++)this.addLayer(t[e])},_addZoomLimit:function(t){(!isNaN(t.options.maxZoom)||!isNaN(t.options.minZoom))&&(this._zoomBoundLayers[c(t)]=t,this._updateZoomLevels())},_removeZoomLimit:function(t){var e=c(t);this._zoomBoundLayers[e]&&(delete this._zoomBoundLayers[e],this._updateZoomLevels())},_updateZoomLevels:function(){var t=1/0,e=-1/0,i=this._getZoomSpan();for(var n in this._zoomBoundLayers){var o=this._zoomBoundLayers[n].options;t=o.minZoom===void 0?t:Math.min(t,o.minZoom),e=o.maxZoom===void 0?e:Math.max(e,o.maxZoom)}this._layersMaxZoom=e===-1/0?void 0:e,this._layersMinZoom=t===1/0?void 0:t,i!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var jt=dt.extend({initialize:function(t,e){P(this,e),this._layers={};var i,n;if(t)for(i=0,n=t.length;i<n;i++)this.addLayer(t[i])},addLayer:function(t){var e=this.getLayerId(t);return this._layers[e]=t,this._map&&this._map.addLayer(t),this},removeLayer:function(t){var e=t in this._layers?t:this.getLayerId(t);return this._map&&this._layers[e]&&this._map.removeLayer(this._layers[e]),delete this._layers[e],this},hasLayer:function(t){var e=typeof t=="number"?t:this.getLayerId(t);return e in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(t){var e=Array.prototype.slice.call(arguments,1),i,n;for(i in this._layers)n=this._layers[i],n[t]&&n[t].apply(n,e);return this},onAdd:function(t){this.eachLayer(t.addLayer,t)},onRemove:function(t){this.eachLayer(t.removeLayer,t)},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},getLayer:function(t){return this._layers[t]},getLayers:function(){var t=[];return this.eachLayer(t.push,t),t},setZIndex:function(t){return this.invoke("setZIndex",t)},getLayerId:function(t){return c(t)}}),As=function(t,e){return new jt(t,e)},xt=jt.extend({addLayer:function(t){return this.hasLayer(t)?this:(t.addEventParent(this),jt.prototype.addLayer.call(this,t),this.fire("layeradd",{layer:t}))},removeLayer:function(t){return this.hasLayer(t)?(t in this._layers&&(t=this._layers[t]),t.removeEventParent(this),jt.prototype.removeLayer.call(this,t),this.fire("layerremove",{layer:t})):this},setStyle:function(t){return this.invoke("setStyle",t)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var t=new ot;for(var e in this._layers){var i=this._layers[e];t.extend(i.getBounds?i.getBounds():i.getLatLng())}return t}}),Os=function(t,e){return new xt(t,e)},Gt=bt.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(t){P(this,t)},createIcon:function(t){return this._createIcon("icon",t)},createShadow:function(t){return this._createIcon("shadow",t)},_createIcon:function(t,e){var i=this._getIconUrl(t);if(!i){if(t==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var n=this._createImg(i,e&&e.tagName==="IMG"?e:null);return this._setIconStyles(n,t),(this.options.crossOrigin||this.options.crossOrigin==="")&&(n.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),n},_setIconStyles:function(t,e){var i=this.options,n=i[e+"Size"];typeof n=="number"&&(n=[n,n]);var o=$(n),l=$(e==="shadow"&&i.shadowAnchor||i.iconAnchor||o&&o.divideBy(2,!0));t.className="leaflet-marker-"+e+" "+(i.className||""),l&&(t.style.marginLeft=-l.x+"px",t.style.marginTop=-l.y+"px"),o&&(t.style.width=o.x+"px",t.style.height=o.y+"px")},_createImg:function(t,e){return e=e||document.createElement("img"),e.src=t,e},_getIconUrl:function(t){return S.retina&&this.options[t+"RetinaUrl"]||this.options[t+"Url"]}});function Is(t){return new Gt(t)}var me=Gt.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(t){return typeof me.imagePath!="string"&&(me.imagePath=this._detectIconPath()),(this.options.imagePath||me.imagePath)+Gt.prototype._getIconUrl.call(this,t)},_stripUrl:function(t){var e=function(i,n,o){var l=n.exec(i);return l&&l[o]};return t=e(t,/^url\((['"])?(.+)\1\)$/,2),t&&e(t,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var t=R("div","leaflet-default-icon-path",document.body),e=le(t,"background-image")||le(t,"backgroundImage");if(document.body.removeChild(t),e=this._stripUrl(e),e)return e;var i=document.querySelector('link[href$="leaflet.css"]');return i?i.href.substring(0,i.href.length-11-1):""}}),To=gt.extend({initialize:function(t){this._marker=t},addHooks:function(){var t=this._marker._icon;this._draggable||(this._draggable=new $t(t,t,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),C(t,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&q(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(t){var e=this._marker,i=e._map,n=this._marker.options.autoPanSpeed,o=this._marker.options.autoPanPadding,l=Ot(e._icon),d=i.getPixelBounds(),p=i.getPixelOrigin(),m=nt(d.min._subtract(p).add(o),d.max._subtract(p).subtract(o));if(!m.contains(l)){var v=$((Math.max(m.max.x,l.x)-m.max.x)/(d.max.x-m.max.x)-(Math.min(m.min.x,l.x)-m.min.x)/(d.min.x-m.min.x),(Math.max(m.max.y,l.y)-m.max.y)/(d.max.y-m.max.y)-(Math.min(m.min.y,l.y)-m.min.y)/(d.min.y-m.min.y)).multiplyBy(n);i.panBy(v,{animate:!1}),this._draggable._newPos._add(v),this._draggable._startPos._add(v),G(e._icon,this._draggable._newPos),this._onDrag(t),this._panRequest=it(this._adjustPan.bind(this,t))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(t){this._marker.options.autoPan&&(at(this._panRequest),this._panRequest=it(this._adjustPan.bind(this,t)))},_onDrag:function(t){var e=this._marker,i=e._shadow,n=Ot(e._icon),o=e._map.layerPointToLatLng(n);i&&G(i,n),e._latlng=o,t.latlng=o,t.oldLatLng=this._oldLatLng,e.fire("move",t).fire("drag",t)},_onDragEnd:function(t){at(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",t)}}),Fe=dt.extend({options:{icon:new me,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(t,e){P(this,e),this._latlng=Z(t)},onAdd:function(t){this._zoomAnimated=this._zoomAnimated&&t.options.markerZoomAnimation,this._zoomAnimated&&t.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(t){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&t.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(t){var e=this._latlng;return this._latlng=Z(t),this.update(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},setZIndexOffset:function(t){return this.options.zIndexOffset=t,this.update()},getIcon:function(){return this.options.icon},setIcon:function(t){return this.options.icon=t,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var t=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(t)}return this},_initIcon:function(){var t=this.options,e="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),i=t.icon.createIcon(this._icon),n=!1;i!==this._icon&&(this._icon&&this._removeIcon(),n=!0,t.title&&(i.title=t.title),i.tagName==="IMG"&&(i.alt=t.alt||"")),C(i,e),t.keyboard&&(i.tabIndex="0",i.setAttribute("role","button")),this._icon=i,t.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&E(i,"focus",this._panOnFocus,this);var o=t.icon.createShadow(this._shadow),l=!1;o!==this._shadow&&(this._removeShadow(),l=!0),o&&(C(o,e),o.alt=""),this._shadow=o,t.opacity<1&&this._updateOpacity(),n&&this.getPane().appendChild(this._icon),this._initInteraction(),o&&l&&this.getPane(t.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&D(this._icon,"focus",this._panOnFocus,this),W(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&W(this._shadow),this._shadow=null},_setPos:function(t){this._icon&&G(this._icon,t),this._shadow&&G(this._shadow,t),this._zIndex=t.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(t){this._icon&&(this._icon.style.zIndex=this._zIndex+t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center).round();this._setPos(e)},_initInteraction:function(){if(this.options.interactive&&(C(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),To)){var t=this.options.draggable;this.dragging&&(t=this.dragging.enabled(),this.dragging.disable()),this.dragging=new To(this),t&&this.dragging.enable()}},setOpacity:function(t){return this.options.opacity=t,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var t=this.options.opacity;this._icon&&lt(this._icon,t),this._shadow&&lt(this._shadow,t)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var t=this._map;if(t){var e=this.options.icon.options,i=e.iconSize?$(e.iconSize):$(0,0),n=e.iconAnchor?$(e.iconAnchor):$(0,0);t.panInside(this._latlng,{paddingTopLeft:n,paddingBottomRight:i.subtract(n)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function Zs(t,e){return new Fe(t,e)}var zt=dt.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(t){this._renderer=t.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(t){return P(this,t),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&t&&Object.prototype.hasOwnProperty.call(t,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),We=zt.extend({options:{fill:!0,radius:10},initialize:function(t,e){P(this,e),this._latlng=Z(t),this._radius=this.options.radius},setLatLng:function(t){var e=this._latlng;return this._latlng=Z(t),this.redraw(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(t){return this.options.radius=this._radius=t,this.redraw()},getRadius:function(){return this._radius},setStyle:function(t){var e=t&&t.radius||this._radius;return zt.prototype.setStyle.call(this,t),this.setRadius(e),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var t=this._radius,e=this._radiusY||t,i=this._clickTolerance(),n=[t+i,e+i];this._pxBounds=new F(this._point.subtract(n),this._point.add(n))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(t){return t.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Bs(t,e){return new We(t,e)}var Gi=We.extend({initialize:function(t,e,i){if(typeof e=="number"&&(e=r({},i,{radius:e})),P(this,e),this._latlng=Z(t),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(t){return this._mRadius=t,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var t=[this._radius,this._radiusY||this._radius];return new ot(this._map.layerPointToLatLng(this._point.subtract(t)),this._map.layerPointToLatLng(this._point.add(t)))},setStyle:zt.prototype.setStyle,_project:function(){var t=this._latlng.lng,e=this._latlng.lat,i=this._map,n=i.options.crs;if(n.distance===kt.distance){var o=Math.PI/180,l=this._mRadius/kt.R/o,d=i.project([e+l,t]),p=i.project([e-l,t]),m=d.add(p).divideBy(2),v=i.unproject(m).lat,x=Math.acos((Math.cos(l*o)-Math.sin(e*o)*Math.sin(v*o))/(Math.cos(e*o)*Math.cos(v*o)))/o;(isNaN(x)||x===0)&&(x=l/Math.cos(Math.PI/180*e)),this._point=m.subtract(i.getPixelOrigin()),this._radius=isNaN(x)?0:m.x-i.project([v,t-x]).x,this._radiusY=m.y-d.y}else{var k=n.unproject(n.project(this._latlng).subtract([this._mRadius,0]));this._point=i.latLngToLayerPoint(this._latlng),this._radius=this._point.x-i.latLngToLayerPoint(k).x}this._updateBounds()}});function Rs(t,e,i){return new Gi(t,e,i)}var Pt=zt.extend({options:{smoothFactor:1,noClip:!1},initialize:function(t,e){P(this,e),this._setLatLngs(t)},getLatLngs:function(){return this._latlngs},setLatLngs:function(t){return this._setLatLngs(t),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(t){for(var e=1/0,i=null,n=fe,o,l,d=0,p=this._parts.length;d<p;d++)for(var m=this._parts[d],v=1,x=m.length;v<x;v++){o=m[v-1],l=m[v];var k=n(t,o,l,!0);k<e&&(e=k,i=n(t,o,l))}return i&&(i.distance=Math.sqrt(e)),i},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Po(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(t,e){return e=e||this._defaultShape(),t=Z(t),e.push(t),this._bounds.extend(t),this.redraw()},_setLatLngs:function(t){this._bounds=new ot,this._latlngs=this._convertLatLngs(t)},_defaultShape:function(){return ht(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(t){for(var e=[],i=ht(t),n=0,o=t.length;n<o;n++)i?(e[n]=Z(t[n]),this._bounds.extend(e[n])):e[n]=this._convertLatLngs(t[n]);return e},_project:function(){var t=new F;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,t),this._bounds.isValid()&&t.isValid()&&(this._rawPxBounds=t,this._updateBounds())},_updateBounds:function(){var t=this._clickTolerance(),e=new z(t,t);this._rawPxBounds&&(this._pxBounds=new F([this._rawPxBounds.min.subtract(e),this._rawPxBounds.max.add(e)]))},_projectLatlngs:function(t,e,i){var n=t[0]instanceof N,o=t.length,l,d;if(n){for(d=[],l=0;l<o;l++)d[l]=this._map.latLngToLayerPoint(t[l]),i.extend(d[l]);e.push(d)}else for(l=0;l<o;l++)this._projectLatlngs(t[l],e,i)},_clipPoints:function(){var t=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}var e=this._parts,i,n,o,l,d,p,m;for(i=0,o=0,l=this._rings.length;i<l;i++)for(m=this._rings[i],n=0,d=m.length;n<d-1;n++)p=wo(m[n],m[n+1],t,n,!0),p&&(e[o]=e[o]||[],e[o].push(p[0]),(p[1]!==m[n+1]||n===d-2)&&(e[o].push(p[1]),o++))}},_simplifyPoints:function(){for(var t=this._parts,e=this.options.smoothFactor,i=0,n=t.length;i<n;i++)t[i]=vo(t[i],e)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(t,e){var i,n,o,l,d,p,m=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(i=0,l=this._parts.length;i<l;i++)for(p=this._parts[i],n=0,d=p.length,o=d-1;n<d;o=n++)if(!(!e&&n===0)&&yo(t,p[o],p[n])<=m)return!0;return!1}});function Ns(t,e){return new Pt(t,e)}Pt._flat=xo;var Kt=Pt.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return go(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(t){var e=Pt.prototype._convertLatLngs.call(this,t),i=e.length;return i>=2&&e[0]instanceof N&&e[0].equals(e[i-1])&&e.pop(),e},_setLatLngs:function(t){Pt.prototype._setLatLngs.call(this,t),ht(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return ht(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var t=this._renderer._bounds,e=this.options.weight,i=new z(e,e);if(t=new F(t.min.subtract(i),t.max.add(i)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(t))){if(this.options.noClip){this._parts=this._rings;return}for(var n=0,o=this._rings.length,l;n<o;n++)l=_o(this._rings[n],t,!0),l.length&&this._parts.push(l)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(t){var e=!1,i,n,o,l,d,p,m,v;if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(l=0,m=this._parts.length;l<m;l++)for(i=this._parts[l],d=0,v=i.length,p=v-1;d<v;p=d++)n=i[d],o=i[p],n.y>t.y!=o.y>t.y&&t.x<(o.x-n.x)*(t.y-n.y)/(o.y-n.y)+n.x&&(e=!e);return e||Pt.prototype._containsPoint.call(this,t,!0)}});function Ds(t,e){return new Kt(t,e)}var Lt=xt.extend({initialize:function(t,e){P(this,e),this._layers={},t&&this.addData(t)},addData:function(t){var e=Q(t)?t:t.features,i,n,o;if(e){for(i=0,n=e.length;i<n;i++)o=e[i],(o.geometries||o.geometry||o.features||o.coordinates)&&this.addData(o);return this}var l=this.options;if(l.filter&&!l.filter(t))return this;var d=Ue(t,l);return d?(d.feature=je(t),d.defaultOptions=d.options,this.resetStyle(d),l.onEachFeature&&l.onEachFeature(t,d),this.addLayer(d)):this},resetStyle:function(t){return t===void 0?this.eachLayer(this.resetStyle,this):(t.options=r({},t.defaultOptions),this._setLayerStyle(t,this.options.style),this)},setStyle:function(t){return this.eachLayer(function(e){this._setLayerStyle(e,t)},this)},_setLayerStyle:function(t,e){t.setStyle&&(typeof e=="function"&&(e=e(t.feature)),t.setStyle(e))}});function Ue(t,e){var i=t.type==="Feature"?t.geometry:t,n=i?i.coordinates:null,o=[],l=e&&e.pointToLayer,d=e&&e.coordsToLatLng||Ki,p,m,v,x;if(!n&&!i)return null;switch(i.type){case"Point":return p=d(n),So(l,t,p,e);case"MultiPoint":for(v=0,x=n.length;v<x;v++)p=d(n[v]),o.push(So(l,t,p,e));return new xt(o);case"LineString":case"MultiLineString":return m=qe(n,i.type==="LineString"?0:1,d),new Pt(m,e);case"Polygon":case"MultiPolygon":return m=qe(n,i.type==="Polygon"?1:2,d),new Kt(m,e);case"GeometryCollection":for(v=0,x=i.geometries.length;v<x;v++){var k=Ue({geometry:i.geometries[v],type:"Feature",properties:t.properties},e);k&&o.push(k)}return new xt(o);case"FeatureCollection":for(v=0,x=i.features.length;v<x;v++){var I=Ue(i.features[v],e);I&&o.push(I)}return new xt(o);default:throw new Error("Invalid GeoJSON object.")}}function So(t,e,i,n){return t?t(e,i):new Fe(i,n&&n.markersInheritOptions&&n)}function Ki(t){return new N(t[1],t[0],t[2])}function qe(t,e,i){for(var n=[],o=0,l=t.length,d;o<l;o++)d=e?qe(t[o],e-1,i):(i||Ki)(t[o]),n.push(d);return n}function Yi(t,e){return t=Z(t),t.alt!==void 0?[T(t.lng,e),T(t.lat,e),T(t.alt,e)]:[T(t.lng,e),T(t.lat,e)]}function Ve(t,e,i,n){for(var o=[],l=0,d=t.length;l<d;l++)o.push(e?Ve(t[l],ht(t[l])?0:e-1,i,n):Yi(t[l],n));return!e&&i&&o.length>0&&o.push(o[0].slice()),o}function Yt(t,e){return t.feature?r({},t.feature,{geometry:e}):je(e)}function je(t){return t.type==="Feature"||t.type==="FeatureCollection"?t:{type:"Feature",properties:{},geometry:t}}var Ji={toGeoJSON:function(t){return Yt(this,{type:"Point",coordinates:Yi(this.getLatLng(),t)})}};Fe.include(Ji),Gi.include(Ji),We.include(Ji),Pt.include({toGeoJSON:function(t){var e=!ht(this._latlngs),i=Ve(this._latlngs,e?1:0,!1,t);return Yt(this,{type:(e?"Multi":"")+"LineString",coordinates:i})}}),Kt.include({toGeoJSON:function(t){var e=!ht(this._latlngs),i=e&&!ht(this._latlngs[0]),n=Ve(this._latlngs,i?2:e?1:0,!0,t);return e||(n=[n]),Yt(this,{type:(i?"Multi":"")+"Polygon",coordinates:n})}}),jt.include({toMultiPoint:function(t){var e=[];return this.eachLayer(function(i){e.push(i.toGeoJSON(t).geometry.coordinates)}),Yt(this,{type:"MultiPoint",coordinates:e})},toGeoJSON:function(t){var e=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(e==="MultiPoint")return this.toMultiPoint(t);var i=e==="GeometryCollection",n=[];return this.eachLayer(function(o){if(o.toGeoJSON){var l=o.toGeoJSON(t);if(i)n.push(l.geometry);else{var d=je(l);d.type==="FeatureCollection"?n.push.apply(n,d.features):n.push(d)}}}),i?Yt(this,{geometries:n,type:"GeometryCollection"}):{type:"FeatureCollection",features:n}}});function Mo(t,e){return new Lt(t,e)}var Hs=Mo,Ge=dt.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(t,e,i){this._url=t,this._bounds=j(e),P(this,i)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(C(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){W(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(t){return this.options.opacity=t,this._image&&this._updateOpacity(),this},setStyle:function(t){return t.opacity&&this.setOpacity(t.opacity),this},bringToFront:function(){return this._map&&qt(this._image),this},bringToBack:function(){return this._map&&Vt(this._image),this},setUrl:function(t){return this._url=t,this._image&&(this._image.src=t),this},setBounds:function(t){return this._bounds=j(t),this._map&&this._reset(),this},getEvents:function(){var t={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var t=this._url.tagName==="IMG",e=this._image=t?this._url:R("img");if(C(e,"leaflet-image-layer"),this._zoomAnimated&&C(e,"leaflet-zoom-animated"),this.options.className&&C(e,this.options.className),e.onselectstart=w,e.onmousemove=w,e.onload=u(this.fire,this,"load"),e.onerror=u(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(e.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),t){this._url=e.src;return}e.src=this._url,e.alt=this.options.alt},_animateZoom:function(t){var e=this._map.getZoomScale(t.zoom),i=this._map._latLngBoundsToNewLayerBounds(this._bounds,t.zoom,t.center).min;At(this._image,i,e)},_reset:function(){var t=this._image,e=new F(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),i=e.getSize();G(t,e.min),t.style.width=i.x+"px",t.style.height=i.y+"px"},_updateOpacity:function(){lt(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var t=this.options.errorOverlayUrl;t&&this._url!==t&&(this._url=t,this._image.src=t)},getCenter:function(){return this._bounds.getCenter()}}),Fs=function(t,e,i){return new Ge(t,e,i)},ko=Ge.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var t=this._url.tagName==="VIDEO",e=this._image=t?this._url:R("video");if(C(e,"leaflet-image-layer"),this._zoomAnimated&&C(e,"leaflet-zoom-animated"),this.options.className&&C(e,this.options.className),e.onselectstart=w,e.onmousemove=w,e.onloadeddata=u(this.fire,this,"load"),t){for(var i=e.getElementsByTagName("source"),n=[],o=0;o<i.length;o++)n.push(i[o].src);this._url=i.length>0?n:[e.src];return}Q(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(e.style,"objectFit")&&(e.style.objectFit="fill"),e.autoplay=!!this.options.autoplay,e.loop=!!this.options.loop,e.muted=!!this.options.muted,e.playsInline=!!this.options.playsInline;for(var l=0;l<this._url.length;l++){var d=R("source");d.src=this._url[l],e.appendChild(d)}}});function Ws(t,e,i){return new ko(t,e,i)}var $o=Ge.extend({_initImage:function(){var t=this._image=this._url;C(t,"leaflet-image-layer"),this._zoomAnimated&&C(t,"leaflet-zoom-animated"),this.options.className&&C(t,this.options.className),t.onselectstart=w,t.onmousemove=w}});function Us(t,e,i){return new $o(t,e,i)}var vt=dt.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(t,e){t&&(t instanceof N||Q(t))?(this._latlng=Z(t),P(this,e)):(P(this,t),this._source=e),this.options.content&&(this._content=this.options.content)},openOn:function(t){return t=arguments.length?t:this._source._map,t.hasLayer(this)||t.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(t){return this._map?this.close():(arguments.length?this._source=t:t=this._source,this._prepareOpen(),this.openOn(t._map)),this},onAdd:function(t){this._zoomAnimated=t._zoomAnimated,this._container||this._initLayout(),t._fadeAnimated&&lt(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),t._fadeAnimated&&lt(this._container,1),this.bringToFront(),this.options.interactive&&(C(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(t){t._fadeAnimated?(lt(this._container,0),this._removeTimeout=setTimeout(u(W,void 0,this._container),200)):W(this._container),this.options.interactive&&(q(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(t){return this._latlng=Z(t),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(t){return this._content=t,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var t={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&qt(this._container),this},bringToBack:function(){return this._map&&Vt(this._container),this},_prepareOpen:function(t){var e=this._source;if(!e._map)return!1;if(e instanceof xt){e=null;var i=this._source._layers;for(var n in i)if(i[n]._map){e=i[n];break}if(!e)return!1;this._source=e}if(!t)if(e.getCenter)t=e.getCenter();else if(e.getLatLng)t=e.getLatLng();else if(e.getBounds)t=e.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(t),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var t=this._contentNode,e=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof e=="string")t.innerHTML=e;else{for(;t.hasChildNodes();)t.removeChild(t.firstChild);t.appendChild(e)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var t=this._map.latLngToLayerPoint(this._latlng),e=$(this.options.offset),i=this._getAnchor();this._zoomAnimated?G(this._container,t.add(i)):e=e.add(t).add(i);var n=this._containerBottom=-e.y,o=this._containerLeft=-Math.round(this._containerWidth/2)+e.x;this._container.style.bottom=n+"px",this._container.style.left=o+"px"}},_getAnchor:function(){return[0,0]}});B.include({_initOverlay:function(t,e,i,n){var o=e;return o instanceof t||(o=new t(n).setContent(e)),i&&o.setLatLng(i),o}}),dt.include({_initOverlay:function(t,e,i,n){var o=i;return o instanceof t?(P(o,n),o._source=this):(o=e&&!n?e:new t(n,this),o.setContent(i)),o}});var Ke=vt.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(t){return t=arguments.length?t:this._source._map,!t.hasLayer(this)&&t._popup&&t._popup.options.autoClose&&t.removeLayer(t._popup),t._popup=this,vt.prototype.openOn.call(this,t)},onAdd:function(t){vt.prototype.onAdd.call(this,t),t.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof zt||this._source.on("preclick",It))},onRemove:function(t){vt.prototype.onRemove.call(this,t),t.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof zt||this._source.off("preclick",It))},getEvents:function(){var t=vt.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(t.preclick=this.close),this.options.keepInView&&(t.moveend=this._adjustPan),t},_initLayout:function(){var t="leaflet-popup",e=this._container=R("div",t+" "+(this.options.className||"")+" leaflet-zoom-animated"),i=this._wrapper=R("div",t+"-content-wrapper",e);if(this._contentNode=R("div",t+"-content",i),de(e),Di(this._contentNode),E(e,"contextmenu",It),this._tipContainer=R("div",t+"-tip-container",e),this._tip=R("div",t+"-tip",this._tipContainer),this.options.closeButton){var n=this._closeButton=R("a",t+"-close-button",e);n.setAttribute("role","button"),n.setAttribute("aria-label","Close popup"),n.href="#close",n.innerHTML='<span aria-hidden="true">&#215;</span>',E(n,"click",function(o){X(o),this.close()},this)}},_updateLayout:function(){var t=this._contentNode,e=t.style;e.width="",e.whiteSpace="nowrap";var i=t.offsetWidth;i=Math.min(i,this.options.maxWidth),i=Math.max(i,this.options.minWidth),e.width=i+1+"px",e.whiteSpace="",e.height="";var n=t.offsetHeight,o=this.options.maxHeight,l="leaflet-popup-scrolled";o&&n>o?(e.height=o+"px",C(t,l)):q(t,l),this._containerWidth=this._container.offsetWidth},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center),i=this._getAnchor();G(this._container,e.add(i))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var t=this._map,e=parseInt(le(this._container,"marginBottom"),10)||0,i=this._container.offsetHeight+e,n=this._containerWidth,o=new z(this._containerLeft,-i-this._containerBottom);o._add(Ot(this._container));var l=t.layerPointToContainerPoint(o),d=$(this.options.autoPanPadding),p=$(this.options.autoPanPaddingTopLeft||d),m=$(this.options.autoPanPaddingBottomRight||d),v=t.getSize(),x=0,k=0;l.x+n+m.x>v.x&&(x=l.x+n-v.x+m.x),l.x-x-p.x<0&&(x=l.x-p.x),l.y+i+m.y>v.y&&(k=l.y+i-v.y+m.y),l.y-k-p.y<0&&(k=l.y-p.y),(x||k)&&(this.options.keepInView&&(this._autopanning=!0),t.fire("autopanstart").panBy([x,k]))}},_getAnchor:function(){return $(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),qs=function(t,e){return new Ke(t,e)};B.mergeOptions({closePopupOnClick:!0}),B.include({openPopup:function(t,e,i){return this._initOverlay(Ke,t,e,i).openOn(this),this},closePopup:function(t){return t=arguments.length?t:this._popup,t&&t.close(),this}}),dt.include({bindPopup:function(t,e){return this._popup=this._initOverlay(Ke,this._popup,t,e),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(t){return this._popup&&(this instanceof xt||(this._popup._source=this),this._popup._prepareOpen(t||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(t){return this._popup&&this._popup.setContent(t),this},getPopup:function(){return this._popup},_openPopup:function(t){if(!(!this._popup||!this._map)){Zt(t);var e=t.layer||t.target;if(this._popup._source===e&&!(e instanceof zt)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(t.latlng);return}this._popup._source=e,this.openPopup(t.latlng)}},_movePopup:function(t){this._popup.setLatLng(t.latlng)},_onKeyPress:function(t){t.originalEvent.keyCode===13&&this._openPopup(t)}});var Ye=vt.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(t){vt.prototype.onAdd.call(this,t),this.setOpacity(this.options.opacity),t.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(t){vt.prototype.onRemove.call(this,t),t.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var t=vt.prototype.getEvents.call(this);return this.options.permanent||(t.preclick=this.close),t},_initLayout:function(){var t="leaflet-tooltip",e=t+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=R("div",e),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+c(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(t){var e,i,n=this._map,o=this._container,l=n.latLngToContainerPoint(n.getCenter()),d=n.layerPointToContainerPoint(t),p=this.options.direction,m=o.offsetWidth,v=o.offsetHeight,x=$(this.options.offset),k=this._getAnchor();p==="top"?(e=m/2,i=v):p==="bottom"?(e=m/2,i=0):p==="center"?(e=m/2,i=v/2):p==="right"?(e=0,i=v/2):p==="left"?(e=m,i=v/2):d.x<l.x?(p="right",e=0,i=v/2):(p="left",e=m+(x.x+k.x)*2,i=v/2),t=t.subtract($(e,i,!0)).add(x).add(k),q(o,"leaflet-tooltip-right"),q(o,"leaflet-tooltip-left"),q(o,"leaflet-tooltip-top"),q(o,"leaflet-tooltip-bottom"),C(o,"leaflet-tooltip-"+p),G(o,t)},_updatePosition:function(){var t=this._map.latLngToLayerPoint(this._latlng);this._setPosition(t)},setOpacity:function(t){this.options.opacity=t,this._container&&lt(this._container,t)},_animateZoom:function(t){var e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center);this._setPosition(e)},_getAnchor:function(){return $(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),Vs=function(t,e){return new Ye(t,e)};B.include({openTooltip:function(t,e,i){return this._initOverlay(Ye,t,e,i).openOn(this),this},closeTooltip:function(t){return t.close(),this}}),dt.include({bindTooltip:function(t,e){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(Ye,this._tooltip,t,e),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(t){if(!(!t&&this._tooltipHandlersAdded)){var e=t?"off":"on",i={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?i.add=this._openTooltip:(i.mouseover=this._openTooltip,i.mouseout=this.closeTooltip,i.click=this._openTooltip,this._map?this._addFocusListeners():i.add=this._addFocusListeners),this._tooltip.options.sticky&&(i.mousemove=this._moveTooltip),this[e](i),this._tooltipHandlersAdded=!t}},openTooltip:function(t){return this._tooltip&&(this instanceof xt||(this._tooltip._source=this),this._tooltip._prepareOpen(t)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(t){return this._tooltip&&this._tooltip.setContent(t),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&(E(e,"focus",function(){this._tooltip._source=t,this.openTooltip()},this),E(e,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(t){var e=typeof t.getElement=="function"&&t.getElement();e&&e.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(t){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var e=this;this._map.once("moveend",function(){e._openOnceFlag=!1,e._openTooltip(t)});return}this._tooltip._source=t.layer||t.target,this.openTooltip(this._tooltip.options.sticky?t.latlng:void 0)}},_moveTooltip:function(t){var e=t.latlng,i,n;this._tooltip.options.sticky&&t.originalEvent&&(i=this._map.mouseEventToContainerPoint(t.originalEvent),n=this._map.containerPointToLayerPoint(i),e=this._map.layerPointToLatLng(n)),this._tooltip.setLatLng(e)}});var zo=Gt.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(t){var e=t&&t.tagName==="DIV"?t:document.createElement("div"),i=this.options;if(i.html instanceof Element?(Ze(e),e.appendChild(i.html)):e.innerHTML=i.html!==!1?i.html:"",i.bgPos){var n=$(i.bgPos);e.style.backgroundPosition=-n.x+"px "+-n.y+"px"}return this._setIconStyles(e,"icon"),e},createShadow:function(){return null}});function js(t){return new zo(t)}Gt.Default=me;var _e=dt.extend({options:{tileSize:256,opacity:1,updateWhenIdle:S.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(t){P(this,t)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(t){t._addZoomLimit(this)},onRemove:function(t){this._removeAllTiles(),W(this._container),t._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(qt(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Vt(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(t){return this.options.opacity=t,this._updateOpacity(),this},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var t=this._clampZoom(this._map.getZoom());t!==this._tileZoom&&(this._tileZoom=t,this._updateLevels()),this._update()}return this},getEvents:function(){var t={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=y(this._onMoveEnd,this.options.updateInterval,this)),t.move=this._onMove),this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},createTile:function(){return document.createElement("div")},getTileSize:function(){var t=this.options.tileSize;return t instanceof z?t:new z(t,t)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(t){for(var e=this.getPane().children,i=-t(-1/0,1/0),n=0,o=e.length,l;n<o;n++)l=e[n].style.zIndex,e[n]!==this._container&&l&&(i=t(i,+l));isFinite(i)&&(this.options.zIndex=i+t(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!S.ielt9){lt(this._container,this.options.opacity);var t=+new Date,e=!1,i=!1;for(var n in this._tiles){var o=this._tiles[n];if(!(!o.current||!o.loaded)){var l=Math.min(1,(t-o.loaded)/200);lt(o.el,l),l<1?e=!0:(o.active?i=!0:this._onOpaqueTile(o),o.active=!0)}}i&&!this._noPrune&&this._pruneTiles(),e&&(at(this._fadeFrame),this._fadeFrame=it(this._updateOpacity,this))}},_onOpaqueTile:w,_initContainer:function(){this._container||(this._container=R("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var t=this._tileZoom,e=this.options.maxZoom;if(t!==void 0){for(var i in this._levels)i=Number(i),this._levels[i].el.children.length||i===t?(this._levels[i].el.style.zIndex=e-Math.abs(t-i),this._onUpdateLevel(i)):(W(this._levels[i].el),this._removeTilesAtZoom(i),this._onRemoveLevel(i),delete this._levels[i]);var n=this._levels[t],o=this._map;return n||(n=this._levels[t]={},n.el=R("div","leaflet-tile-container leaflet-zoom-animated",this._container),n.el.style.zIndex=e,n.origin=o.project(o.unproject(o.getPixelOrigin()),t).round(),n.zoom=t,this._setZoomTransform(n,o.getCenter(),o.getZoom()),w(n.el.offsetWidth),this._onCreateLevel(n)),this._level=n,n}},_onUpdateLevel:w,_onRemoveLevel:w,_onCreateLevel:w,_pruneTiles:function(){if(this._map){var t,e,i=this._map.getZoom();if(i>this.options.maxZoom||i<this.options.minZoom){this._removeAllTiles();return}for(t in this._tiles)e=this._tiles[t],e.retain=e.current;for(t in this._tiles)if(e=this._tiles[t],e.current&&!e.active){var n=e.coords;this._retainParent(n.x,n.y,n.z,n.z-5)||this._retainChildren(n.x,n.y,n.z,n.z+2)}for(t in this._tiles)this._tiles[t].retain||this._removeTile(t)}},_removeTilesAtZoom:function(t){for(var e in this._tiles)this._tiles[e].coords.z===t&&this._removeTile(e)},_removeAllTiles:function(){for(var t in this._tiles)this._removeTile(t)},_invalidateAll:function(){for(var t in this._levels)W(this._levels[t].el),this._onRemoveLevel(Number(t)),delete this._levels[t];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(t,e,i,n){var o=Math.floor(t/2),l=Math.floor(e/2),d=i-1,p=new z(+o,+l);p.z=+d;var m=this._tileCoordsToKey(p),v=this._tiles[m];return v&&v.active?(v.retain=!0,!0):(v&&v.loaded&&(v.retain=!0),d>n?this._retainParent(o,l,d,n):!1)},_retainChildren:function(t,e,i,n){for(var o=2*t;o<2*t+2;o++)for(var l=2*e;l<2*e+2;l++){var d=new z(o,l);d.z=i+1;var p=this._tileCoordsToKey(d),m=this._tiles[p];if(m&&m.active){m.retain=!0;continue}else m&&m.loaded&&(m.retain=!0);i+1<n&&this._retainChildren(o,l,i+1,n)}},_resetView:function(t){var e=t&&(t.pinch||t.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),e,e)},_animateZoom:function(t){this._setView(t.center,t.zoom,!0,t.noUpdate)},_clampZoom:function(t){var e=this.options;return e.minNativeZoom!==void 0&&t<e.minNativeZoom?e.minNativeZoom:e.maxNativeZoom!==void 0&&e.maxNativeZoom<t?e.maxNativeZoom:t},_setView:function(t,e,i,n){var o=Math.round(e);this.options.maxZoom!==void 0&&o>this.options.maxZoom||this.options.minZoom!==void 0&&o<this.options.minZoom?o=void 0:o=this._clampZoom(o);var l=this.options.updateWhenZooming&&o!==this._tileZoom;(!n||l)&&(this._tileZoom=o,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),o!==void 0&&this._update(t),i||this._pruneTiles(),this._noPrune=!!i),this._setZoomTransforms(t,e)},_setZoomTransforms:function(t,e){for(var i in this._levels)this._setZoomTransform(this._levels[i],t,e)},_setZoomTransform:function(t,e,i){var n=this._map.getZoomScale(i,t.zoom),o=t.origin.multiplyBy(n).subtract(this._map._getNewPixelOrigin(e,i)).round();S.any3d?At(t.el,o,n):G(t.el,o)},_resetGrid:function(){var t=this._map,e=t.options.crs,i=this._tileSize=this.getTileSize(),n=this._tileZoom,o=this._map.getPixelWorldBounds(this._tileZoom);o&&(this._globalTileRange=this._pxBoundsToTileRange(o)),this._wrapX=e.wrapLng&&!this.options.noWrap&&[Math.floor(t.project([0,e.wrapLng[0]],n).x/i.x),Math.ceil(t.project([0,e.wrapLng[1]],n).x/i.y)],this._wrapY=e.wrapLat&&!this.options.noWrap&&[Math.floor(t.project([e.wrapLat[0],0],n).y/i.x),Math.ceil(t.project([e.wrapLat[1],0],n).y/i.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(t){var e=this._map,i=e._animatingZoom?Math.max(e._animateToZoom,e.getZoom()):e.getZoom(),n=e.getZoomScale(i,this._tileZoom),o=e.project(t,this._tileZoom).floor(),l=e.getSize().divideBy(n*2);return new F(o.subtract(l),o.add(l))},_update:function(t){var e=this._map;if(e){var i=this._clampZoom(e.getZoom());if(t===void 0&&(t=e.getCenter()),this._tileZoom!==void 0){var n=this._getTiledPixelBounds(t),o=this._pxBoundsToTileRange(n),l=o.getCenter(),d=[],p=this.options.keepBuffer,m=new F(o.getBottomLeft().subtract([p,-p]),o.getTopRight().add([p,-p]));if(!(isFinite(o.min.x)&&isFinite(o.min.y)&&isFinite(o.max.x)&&isFinite(o.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var v in this._tiles){var x=this._tiles[v].coords;(x.z!==this._tileZoom||!m.contains(new z(x.x,x.y)))&&(this._tiles[v].current=!1)}if(Math.abs(i-this._tileZoom)>1){this._setView(t,i);return}for(var k=o.min.y;k<=o.max.y;k++)for(var I=o.min.x;I<=o.max.x;I++){var et=new z(I,k);if(et.z=this._tileZoom,!!this._isValidTile(et)){var J=this._tiles[this._tileCoordsToKey(et)];J?J.current=!0:d.push(et)}}if(d.sort(function(rt,Xt){return rt.distanceTo(l)-Xt.distanceTo(l)}),d.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var ut=document.createDocumentFragment();for(I=0;I<d.length;I++)this._addTile(d[I],ut);this._level.el.appendChild(ut)}}}},_isValidTile:function(t){var e=this._map.options.crs;if(!e.infinite){var i=this._globalTileRange;if(!e.wrapLng&&(t.x<i.min.x||t.x>i.max.x)||!e.wrapLat&&(t.y<i.min.y||t.y>i.max.y))return!1}if(!this.options.bounds)return!0;var n=this._tileCoordsToBounds(t);return j(this.options.bounds).overlaps(n)},_keyToBounds:function(t){return this._tileCoordsToBounds(this._keyToTileCoords(t))},_tileCoordsToNwSe:function(t){var e=this._map,i=this.getTileSize(),n=t.scaleBy(i),o=n.add(i),l=e.unproject(n,t.z),d=e.unproject(o,t.z);return[l,d]},_tileCoordsToBounds:function(t){var e=this._tileCoordsToNwSe(t),i=new ot(e[0],e[1]);return this.options.noWrap||(i=this._map.wrapLatLngBounds(i)),i},_tileCoordsToKey:function(t){return t.x+":"+t.y+":"+t.z},_keyToTileCoords:function(t){var e=t.split(":"),i=new z(+e[0],+e[1]);return i.z=+e[2],i},_removeTile:function(t){var e=this._tiles[t];e&&(W(e.el),delete this._tiles[t],this.fire("tileunload",{tile:e.el,coords:this._keyToTileCoords(t)}))},_initTile:function(t){C(t,"leaflet-tile");var e=this.getTileSize();t.style.width=e.x+"px",t.style.height=e.y+"px",t.onselectstart=w,t.onmousemove=w,S.ielt9&&this.options.opacity<1&&lt(t,this.options.opacity)},_addTile:function(t,e){var i=this._getTilePos(t),n=this._tileCoordsToKey(t),o=this.createTile(this._wrapCoords(t),u(this._tileReady,this,t));this._initTile(o),this.createTile.length<2&&it(u(this._tileReady,this,t,null,o)),G(o,i),this._tiles[n]={el:o,coords:t,current:!0},e.appendChild(o),this.fire("tileloadstart",{tile:o,coords:t})},_tileReady:function(t,e,i){e&&this.fire("tileerror",{error:e,tile:i,coords:t});var n=this._tileCoordsToKey(t);i=this._tiles[n],i&&(i.loaded=+new Date,this._map._fadeAnimated?(lt(i.el,0),at(this._fadeFrame),this._fadeFrame=it(this._updateOpacity,this)):(i.active=!0,this._pruneTiles()),e||(C(i.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:i.el,coords:t})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),S.ielt9||!this._map._fadeAnimated?it(this._pruneTiles,this):setTimeout(u(this._pruneTiles,this),250)))},_getTilePos:function(t){return t.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(t){var e=new z(this._wrapX?g(t.x,this._wrapX):t.x,this._wrapY?g(t.y,this._wrapY):t.y);return e.z=t.z,e},_pxBoundsToTileRange:function(t){var e=this.getTileSize();return new F(t.min.unscaleBy(e).floor(),t.max.unscaleBy(e).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var t in this._tiles)if(!this._tiles[t].loaded)return!1;return!0}});function Gs(t){return new _e(t)}var Jt=_e.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(t,e){this._url=t,e=P(this,e),e.detectRetina&&S.retina&&e.maxZoom>0?(e.tileSize=Math.floor(e.tileSize/2),e.zoomReverse?(e.zoomOffset--,e.minZoom=Math.min(e.maxZoom,e.minZoom+1)):(e.zoomOffset++,e.maxZoom=Math.max(e.minZoom,e.maxZoom-1)),e.minZoom=Math.max(0,e.minZoom)):e.zoomReverse?e.minZoom=Math.min(e.maxZoom,e.minZoom):e.maxZoom=Math.max(e.minZoom,e.maxZoom),typeof e.subdomains=="string"&&(e.subdomains=e.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(t,e){return this._url===t&&e===void 0&&(e=!0),this._url=t,e||this.redraw(),this},createTile:function(t,e){var i=document.createElement("img");return E(i,"load",u(this._tileOnLoad,this,e,i)),E(i,"error",u(this._tileOnError,this,e,i)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(i.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(i.referrerPolicy=this.options.referrerPolicy),i.alt="",i.src=this.getTileUrl(t),i},getTileUrl:function(t){var e={r:S.retina?"@2x":"",s:this._getSubdomain(t),x:t.x,y:t.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var i=this._globalTileRange.max.y-t.y;this.options.tms&&(e.y=i),e["-y"]=i}return Ce(this._url,r(e,this.options))},_tileOnLoad:function(t,e){S.ielt9?setTimeout(u(t,this,null,e),0):t(null,e)},_tileOnError:function(t,e,i){var n=this.options.errorTileUrl;n&&e.getAttribute("src")!==n&&(e.src=n),t(i,e)},_onTileRemove:function(t){t.tile.onload=null},_getZoomForUrl:function(){var t=this._tileZoom,e=this.options.maxZoom,i=this.options.zoomReverse,n=this.options.zoomOffset;return i&&(t=e-t),t+n},_getSubdomain:function(t){var e=Math.abs(t.x+t.y)%this.options.subdomains.length;return this.options.subdomains[e]},_abortLoading:function(){var t,e;for(t in this._tiles)if(this._tiles[t].coords.z!==this._tileZoom&&(e=this._tiles[t].el,e.onload=w,e.onerror=w,!e.complete)){e.src=Ae;var i=this._tiles[t].coords;W(e),delete this._tiles[t],this.fire("tileabort",{tile:e,coords:i})}},_removeTile:function(t){var e=this._tiles[t];if(e)return e.el.setAttribute("src",Ae),_e.prototype._removeTile.call(this,t)},_tileReady:function(t,e,i){if(!(!this._map||i&&i.getAttribute("src")===Ae))return _e.prototype._tileReady.call(this,t,e,i)}});function Eo(t,e){return new Jt(t,e)}var Co=Jt.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(t,e){this._url=t;var i=r({},this.defaultWmsParams);for(var n in e)n in this.options||(i[n]=e[n]);e=P(this,e);var o=e.detectRetina&&S.retina?2:1,l=this.getTileSize();i.width=l.x*o,i.height=l.y*o,this.wmsParams=i},onAdd:function(t){this._crs=this.options.crs||t.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var e=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[e]=this._crs.code,Jt.prototype.onAdd.call(this,t)},getTileUrl:function(t){var e=this._tileCoordsToNwSe(t),i=this._crs,n=nt(i.project(e[0]),i.project(e[1])),o=n.min,l=n.max,d=(this._wmsVersion>=1.3&&this._crs===Lo?[o.y,o.x,l.y,l.x]:[o.x,o.y,l.x,l.y]).join(","),p=Jt.prototype.getTileUrl.call(this,t);return p+O(this.wmsParams,p,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+d},setParams:function(t,e){return r(this.wmsParams,t),e||this.redraw(),this}});function Ks(t,e){return new Co(t,e)}Jt.WMS=Co,Eo.wms=Ks;var Tt=dt.extend({options:{padding:.1},initialize:function(t){P(this,t),c(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),C(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var t={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(t.zoomanim=this._onAnimZoom),t},_onAnimZoom:function(t){this._updateTransform(t.center,t.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(t,e){var i=this._map.getZoomScale(e,this._zoom),n=this._map.getSize().multiplyBy(.5+this.options.padding),o=this._map.project(this._center,e),l=n.multiplyBy(-i).add(o).subtract(this._map._getNewPixelOrigin(t,e));S.any3d?At(this._container,l,i):G(this._container,l)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var t in this._layers)this._layers[t]._reset()},_onZoomEnd:function(){for(var t in this._layers)this._layers[t]._project()},_updatePaths:function(){for(var t in this._layers)this._layers[t]._update()},_update:function(){var t=this.options.padding,e=this._map.getSize(),i=this._map.containerPointToLayerPoint(e.multiplyBy(-t)).round();this._bounds=new F(i,i.add(e.multiplyBy(1+t*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),Ao=Tt.extend({options:{tolerance:0},getEvents:function(){var t=Tt.prototype.getEvents.call(this);return t.viewprereset=this._onViewPreReset,t},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Tt.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var t=this._container=document.createElement("canvas");E(t,"mousemove",this._onMouseMove,this),E(t,"click dblclick mousedown mouseup contextmenu",this._onClick,this),E(t,"mouseout",this._handleMouseOut,this),t._leaflet_disable_events=!0,this._ctx=t.getContext("2d")},_destroyContainer:function(){at(this._redrawRequest),delete this._ctx,W(this._container),D(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var t;this._redrawBounds=null;for(var e in this._layers)t=this._layers[e],t._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Tt.prototype._update.call(this);var t=this._bounds,e=this._container,i=t.getSize(),n=S.retina?2:1;G(e,t.min),e.width=n*i.x,e.height=n*i.y,e.style.width=i.x+"px",e.style.height=i.y+"px",S.retina&&this._ctx.scale(2,2),this._ctx.translate(-t.min.x,-t.min.y),this.fire("update")}},_reset:function(){Tt.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(t){this._updateDashArray(t),this._layers[c(t)]=t;var e=t._order={layer:t,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=e),this._drawLast=e,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(t){this._requestRedraw(t)},_removePath:function(t){var e=t._order,i=e.next,n=e.prev;i?i.prev=n:this._drawLast=n,n?n.next=i:this._drawFirst=i,delete t._order,delete this._layers[c(t)],this._requestRedraw(t)},_updatePath:function(t){this._extendRedrawBounds(t),t._project(),t._update(),this._requestRedraw(t)},_updateStyle:function(t){this._updateDashArray(t),this._requestRedraw(t)},_updateDashArray:function(t){if(typeof t.options.dashArray=="string"){var e=t.options.dashArray.split(/[, ]+/),i=[],n,o;for(o=0;o<e.length;o++){if(n=Number(e[o]),isNaN(n))return;i.push(n)}t.options._dashArray=i}else t.options._dashArray=t.options.dashArray},_requestRedraw:function(t){this._map&&(this._extendRedrawBounds(t),this._redrawRequest=this._redrawRequest||it(this._redraw,this))},_extendRedrawBounds:function(t){if(t._pxBounds){var e=(t.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new F,this._redrawBounds.extend(t._pxBounds.min.subtract([e,e])),this._redrawBounds.extend(t._pxBounds.max.add([e,e]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var t=this._redrawBounds;if(t){var e=t.getSize();this._ctx.clearRect(t.min.x,t.min.y,e.x,e.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var t,e=this._redrawBounds;if(this._ctx.save(),e){var i=e.getSize();this._ctx.beginPath(),this._ctx.rect(e.min.x,e.min.y,i.x,i.y),this._ctx.clip()}this._drawing=!0;for(var n=this._drawFirst;n;n=n.next)t=n.layer,(!e||t._pxBounds&&t._pxBounds.intersects(e))&&t._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(t,e){if(this._drawing){var i,n,o,l,d=t._parts,p=d.length,m=this._ctx;if(p){for(m.beginPath(),i=0;i<p;i++){for(n=0,o=d[i].length;n<o;n++)l=d[i][n],m[n?"lineTo":"moveTo"](l.x,l.y);e&&m.closePath()}this._fillStroke(m,t)}}},_updateCircle:function(t){if(!(!this._drawing||t._empty())){var e=t._point,i=this._ctx,n=Math.max(Math.round(t._radius),1),o=(Math.max(Math.round(t._radiusY),1)||n)/n;o!==1&&(i.save(),i.scale(1,o)),i.beginPath(),i.arc(e.x,e.y/o,n,0,Math.PI*2,!1),o!==1&&i.restore(),this._fillStroke(i,t)}},_fillStroke:function(t,e){var i=e.options;i.fill&&(t.globalAlpha=i.fillOpacity,t.fillStyle=i.fillColor||i.color,t.fill(i.fillRule||"evenodd")),i.stroke&&i.weight!==0&&(t.setLineDash&&t.setLineDash(e.options&&e.options._dashArray||[]),t.globalAlpha=i.opacity,t.lineWidth=i.weight,t.strokeStyle=i.color,t.lineCap=i.lineCap,t.lineJoin=i.lineJoin,t.stroke())},_onClick:function(t){for(var e=this._map.mouseEventToLayerPoint(t),i,n,o=this._drawFirst;o;o=o.next)i=o.layer,i.options.interactive&&i._containsPoint(e)&&(!(t.type==="click"||t.type==="preclick")||!this._map._draggableMoved(i))&&(n=i);this._fireEvent(n?[n]:!1,t)},_onMouseMove:function(t){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var e=this._map.mouseEventToLayerPoint(t);this._handleMouseHover(t,e)}},_handleMouseOut:function(t){var e=this._hoveredLayer;e&&(q(this._container,"leaflet-interactive"),this._fireEvent([e],t,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(t,e){if(!this._mouseHoverThrottled){for(var i,n,o=this._drawFirst;o;o=o.next)i=o.layer,i.options.interactive&&i._containsPoint(e)&&(n=i);n!==this._hoveredLayer&&(this._handleMouseOut(t),n&&(C(this._container,"leaflet-interactive"),this._fireEvent([n],t,"mouseover"),this._hoveredLayer=n)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,t),this._mouseHoverThrottled=!0,setTimeout(u(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(t,e,i){this._map._fireDOMEvent(e,i||e.type,t)},_bringToFront:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(i)i.prev=n;else return;n?n.next=i:i&&(this._drawFirst=i),e.prev=this._drawLast,this._drawLast.next=e,e.next=null,this._drawLast=e,this._requestRedraw(t)}},_bringToBack:function(t){var e=t._order;if(e){var i=e.next,n=e.prev;if(n)n.next=i;else return;i?i.prev=n:n&&(this._drawLast=n),e.prev=null,e.next=this._drawFirst,this._drawFirst.prev=e,this._drawFirst=e,this._requestRedraw(t)}}});function Oo(t){return S.canvas?new Ao(t):null}var ge=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(t){return document.createElement("<lvml:"+t+' class="lvml">')}}catch{}return function(t){return document.createElement("<"+t+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),Ys={_initContainer:function(){this._container=R("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Tt.prototype._update.call(this),this.fire("update"))},_initPath:function(t){var e=t._container=ge("shape");C(e,"leaflet-vml-shape "+(this.options.className||"")),e.coordsize="1 1",t._path=ge("path"),e.appendChild(t._path),this._updateStyle(t),this._layers[c(t)]=t},_addPath:function(t){var e=t._container;this._container.appendChild(e),t.options.interactive&&t.addInteractiveTarget(e)},_removePath:function(t){var e=t._container;W(e),t.removeInteractiveTarget(e),delete this._layers[c(t)]},_updateStyle:function(t){var e=t._stroke,i=t._fill,n=t.options,o=t._container;o.stroked=!!n.stroke,o.filled=!!n.fill,n.stroke?(e||(e=t._stroke=ge("stroke")),o.appendChild(e),e.weight=n.weight+"px",e.color=n.color,e.opacity=n.opacity,n.dashArray?e.dashStyle=Q(n.dashArray)?n.dashArray.join(" "):n.dashArray.replace(/( *, *)/g," "):e.dashStyle="",e.endcap=n.lineCap.replace("butt","flat"),e.joinstyle=n.lineJoin):e&&(o.removeChild(e),t._stroke=null),n.fill?(i||(i=t._fill=ge("fill")),o.appendChild(i),i.color=n.fillColor||n.color,i.opacity=n.fillOpacity):i&&(o.removeChild(i),t._fill=null)},_updateCircle:function(t){var e=t._point.round(),i=Math.round(t._radius),n=Math.round(t._radiusY||i);this._setPath(t,t._empty()?"M0 0":"AL "+e.x+","+e.y+" "+i+","+n+" 0,"+65535*360)},_setPath:function(t,e){t._path.v=e},_bringToFront:function(t){qt(t._container)},_bringToBack:function(t){Vt(t._container)}},Je=S.vml?ge:Bn,ve=Tt.extend({_initContainer:function(){this._container=Je("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=Je("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){W(this._container),D(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Tt.prototype._update.call(this);var t=this._bounds,e=t.getSize(),i=this._container;(!this._svgSize||!this._svgSize.equals(e))&&(this._svgSize=e,i.setAttribute("width",e.x),i.setAttribute("height",e.y)),G(i,t.min),i.setAttribute("viewBox",[t.min.x,t.min.y,e.x,e.y].join(" ")),this.fire("update")}},_initPath:function(t){var e=t._path=Je("path");t.options.className&&C(e,t.options.className),t.options.interactive&&C(e,"leaflet-interactive"),this._updateStyle(t),this._layers[c(t)]=t},_addPath:function(t){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(t._path),t.addInteractiveTarget(t._path)},_removePath:function(t){W(t._path),t.removeInteractiveTarget(t._path),delete this._layers[c(t)]},_updatePath:function(t){t._project(),t._update()},_updateStyle:function(t){var e=t._path,i=t.options;e&&(i.stroke?(e.setAttribute("stroke",i.color),e.setAttribute("stroke-opacity",i.opacity),e.setAttribute("stroke-width",i.weight),e.setAttribute("stroke-linecap",i.lineCap),e.setAttribute("stroke-linejoin",i.lineJoin),i.dashArray?e.setAttribute("stroke-dasharray",i.dashArray):e.removeAttribute("stroke-dasharray"),i.dashOffset?e.setAttribute("stroke-dashoffset",i.dashOffset):e.removeAttribute("stroke-dashoffset")):e.setAttribute("stroke","none"),i.fill?(e.setAttribute("fill",i.fillColor||i.color),e.setAttribute("fill-opacity",i.fillOpacity),e.setAttribute("fill-rule",i.fillRule||"evenodd")):e.setAttribute("fill","none"))},_updatePoly:function(t,e){this._setPath(t,Rn(t._parts,e))},_updateCircle:function(t){var e=t._point,i=Math.max(Math.round(t._radius),1),n=Math.max(Math.round(t._radiusY),1)||i,o="a"+i+","+n+" 0 1,0 ",l=t._empty()?"M0 0":"M"+(e.x-i)+","+e.y+o+i*2+",0 "+o+-i*2+",0 ";this._setPath(t,l)},_setPath:function(t,e){t._path.setAttribute("d",e)},_bringToFront:function(t){qt(t._path)},_bringToBack:function(t){Vt(t._path)}});S.vml&&ve.include(Ys);function Io(t){return S.svg||S.vml?new ve(t):null}B.include({getRenderer:function(t){var e=t.options.renderer||this._getPaneRenderer(t.options.pane)||this.options.renderer||this._renderer;return e||(e=this._renderer=this._createRenderer()),this.hasLayer(e)||this.addLayer(e),e},_getPaneRenderer:function(t){if(t==="overlayPane"||t===void 0)return!1;var e=this._paneRenderers[t];return e===void 0&&(e=this._createRenderer({pane:t}),this._paneRenderers[t]=e),e},_createRenderer:function(t){return this.options.preferCanvas&&Oo(t)||Io(t)}});var Zo=Kt.extend({initialize:function(t,e){Kt.prototype.initialize.call(this,this._boundsToLatLngs(t),e)},setBounds:function(t){return this.setLatLngs(this._boundsToLatLngs(t))},_boundsToLatLngs:function(t){return t=j(t),[t.getSouthWest(),t.getNorthWest(),t.getNorthEast(),t.getSouthEast()]}});function Js(t,e){return new Zo(t,e)}ve.create=Je,ve.pointsToPath=Rn,Lt.geometryToLayer=Ue,Lt.coordsToLatLng=Ki,Lt.coordsToLatLngs=qe,Lt.latLngToCoords=Yi,Lt.latLngsToCoords=Ve,Lt.getFeature=Yt,Lt.asFeature=je,B.mergeOptions({boxZoom:!0});var Bo=gt.extend({initialize:function(t){this._map=t,this._container=t._container,this._pane=t._panes.overlayPane,this._resetStateTimeout=0,t.on("unload",this._destroy,this)},addHooks:function(){E(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){D(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){W(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(t){if(!t.shiftKey||t.which!==1&&t.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),he(),Ci(),this._startPoint=this._map.mouseEventToContainerPoint(t),E(document,{contextmenu:Zt,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(t){this._moved||(this._moved=!0,this._box=R("div","leaflet-zoom-box",this._container),C(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(t);var e=new F(this._point,this._startPoint),i=e.getSize();G(this._box,e.min),this._box.style.width=i.x+"px",this._box.style.height=i.y+"px"},_finish:function(){this._moved&&(W(this._box),q(this._container,"leaflet-crosshair")),ue(),Ai(),D(document,{contextmenu:Zt,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(t){if(!(t.which!==1&&t.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(u(this._resetState,this),0);var e=new ot(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(e).fire("boxzoomend",{boxZoomBounds:e})}},_onKeyDown:function(t){t.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});B.addInitHook("addHandler","boxZoom",Bo),B.mergeOptions({doubleClickZoom:!0});var Ro=gt.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(t){var e=this._map,i=e.getZoom(),n=e.options.zoomDelta,o=t.originalEvent.shiftKey?i-n:i+n;e.options.doubleClickZoom==="center"?e.setZoom(o):e.setZoomAround(t.containerPoint,o)}});B.addInitHook("addHandler","doubleClickZoom",Ro),B.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var No=gt.extend({addHooks:function(){if(!this._draggable){var t=this._map;this._draggable=new $t(t._mapPane,t._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),t.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),t.on("zoomend",this._onZoomEnd,this),t.whenReady(this._onZoomEnd,this))}C(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){q(this._map._container,"leaflet-grab"),q(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var t=this._map;if(t._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var e=j(this._map.options.maxBounds);this._offsetLimit=nt(this._map.latLngToContainerPoint(e.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(e.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;t.fire("movestart").fire("dragstart"),t.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(t){if(this._map.options.inertia){var e=this._lastTime=+new Date,i=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(i),this._times.push(e),this._prunePositions(e)}this._map.fire("move",t).fire("drag",t)},_prunePositions:function(t){for(;this._positions.length>1&&t-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var t=this._map.getSize().divideBy(2),e=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=e.subtract(t).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(t,e){return t-(t-e)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var t=this._draggable._newPos.subtract(this._draggable._startPos),e=this._offsetLimit;t.x<e.min.x&&(t.x=this._viscousLimit(t.x,e.min.x)),t.y<e.min.y&&(t.y=this._viscousLimit(t.y,e.min.y)),t.x>e.max.x&&(t.x=this._viscousLimit(t.x,e.max.x)),t.y>e.max.y&&(t.y=this._viscousLimit(t.y,e.max.y)),this._draggable._newPos=this._draggable._startPos.add(t)}},_onPreDragWrap:function(){var t=this._worldWidth,e=Math.round(t/2),i=this._initialWorldOffset,n=this._draggable._newPos.x,o=(n-e+i)%t+e-i,l=(n+e+i)%t-e-i,d=Math.abs(o+i)<Math.abs(l+i)?o:l;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=d},_onDragEnd:function(t){var e=this._map,i=e.options,n=!i.inertia||t.noInertia||this._times.length<2;if(e.fire("dragend",t),n)e.fire("moveend");else{this._prunePositions(+new Date);var o=this._lastPos.subtract(this._positions[0]),l=(this._lastTime-this._times[0])/1e3,d=i.easeLinearity,p=o.multiplyBy(d/l),m=p.distanceTo([0,0]),v=Math.min(i.inertiaMaxSpeed,m),x=p.multiplyBy(v/m),k=v/(i.inertiaDeceleration*d),I=x.multiplyBy(-k/2).round();!I.x&&!I.y?e.fire("moveend"):(I=e._limitOffset(I,e.options.maxBounds),it(function(){e.panBy(I,{duration:k,easeLinearity:d,noMoveStart:!0,animate:!0})}))}}});B.addInitHook("addHandler","dragging",No),B.mergeOptions({keyboard:!0,keyboardPanDelta:80});var Do=gt.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(t){this._map=t,this._setPanDelta(t.options.keyboardPanDelta),this._setZoomDelta(t.options.zoomDelta)},addHooks:function(){var t=this._map._container;t.tabIndex<=0&&(t.tabIndex="0"),E(t,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),D(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var t=document.body,e=document.documentElement,i=t.scrollTop||e.scrollTop,n=t.scrollLeft||e.scrollLeft;this._map._container.focus(),window.scrollTo(n,i)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(t){var e=this._panKeys={},i=this.keyCodes,n,o;for(n=0,o=i.left.length;n<o;n++)e[i.left[n]]=[-1*t,0];for(n=0,o=i.right.length;n<o;n++)e[i.right[n]]=[t,0];for(n=0,o=i.down.length;n<o;n++)e[i.down[n]]=[0,t];for(n=0,o=i.up.length;n<o;n++)e[i.up[n]]=[0,-1*t]},_setZoomDelta:function(t){var e=this._zoomKeys={},i=this.keyCodes,n,o;for(n=0,o=i.zoomIn.length;n<o;n++)e[i.zoomIn[n]]=t;for(n=0,o=i.zoomOut.length;n<o;n++)e[i.zoomOut[n]]=-t},_addHooks:function(){E(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){D(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(t){if(!(t.altKey||t.ctrlKey||t.metaKey)){var e=t.keyCode,i=this._map,n;if(e in this._panKeys){if(!i._panAnim||!i._panAnim._inProgress)if(n=this._panKeys[e],t.shiftKey&&(n=$(n).multiplyBy(3)),i.options.maxBounds&&(n=i._limitOffset($(n),i.options.maxBounds)),i.options.worldCopyJump){var o=i.wrapLatLng(i.unproject(i.project(i.getCenter()).add(n)));i.panTo(o)}else i.panBy(n)}else if(e in this._zoomKeys)i.setZoom(i.getZoom()+(t.shiftKey?3:1)*this._zoomKeys[e]);else if(e===27&&i._popup&&i._popup.options.closeOnEscapeKey)i.closePopup();else return;Zt(t)}}});B.addInitHook("addHandler","keyboard",Do),B.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var Ho=gt.extend({addHooks:function(){E(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){D(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(t){var e=uo(t),i=this._map.options.wheelDebounceTime;this._delta+=e,this._lastMousePos=this._map.mouseEventToContainerPoint(t),this._startTime||(this._startTime=+new Date);var n=Math.max(i-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(u(this._performZoom,this),n),Zt(t)},_performZoom:function(){var t=this._map,e=t.getZoom(),i=this._map.options.zoomSnap||0;t._stop();var n=this._delta/(this._map.options.wheelPxPerZoomLevel*4),o=4*Math.log(2/(1+Math.exp(-Math.abs(n))))/Math.LN2,l=i?Math.ceil(o/i)*i:o,d=t._limitZoom(e+(this._delta>0?l:-l))-e;this._delta=0,this._startTime=null,d&&(t.options.scrollWheelZoom==="center"?t.setZoom(e+d):t.setZoomAround(this._lastMousePos,e+d))}});B.addInitHook("addHandler","scrollWheelZoom",Ho);var Xs=600;B.mergeOptions({tapHold:S.touchNative&&S.safari&&S.mobile,tapTolerance:15});var Fo=gt.extend({addHooks:function(){E(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){D(this._map._container,"touchstart",this._onDown,this)},_onDown:function(t){if(clearTimeout(this._holdTimeout),t.touches.length===1){var e=t.touches[0];this._startPos=this._newPos=new z(e.clientX,e.clientY),this._holdTimeout=setTimeout(u(function(){this._cancel(),this._isTapValid()&&(E(document,"touchend",X),E(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",e))},this),Xs),E(document,"touchend touchcancel contextmenu",this._cancel,this),E(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function t(){D(document,"touchend",X),D(document,"touchend touchcancel",t)},_cancel:function(){clearTimeout(this._holdTimeout),D(document,"touchend touchcancel contextmenu",this._cancel,this),D(document,"touchmove",this._onMove,this)},_onMove:function(t){var e=t.touches[0];this._newPos=new z(e.clientX,e.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(t,e){var i=new MouseEvent(t,{bubbles:!0,cancelable:!0,view:window,screenX:e.screenX,screenY:e.screenY,clientX:e.clientX,clientY:e.clientY});i._simulated=!0,e.target.dispatchEvent(i)}});B.addInitHook("addHandler","tapHold",Fo),B.mergeOptions({touchZoom:S.touch,bounceAtZoomLimits:!0});var Wo=gt.extend({addHooks:function(){C(this._map._container,"leaflet-touch-zoom"),E(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){q(this._map._container,"leaflet-touch-zoom"),D(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(t){var e=this._map;if(!(!t.touches||t.touches.length!==2||e._animatingZoom||this._zooming)){var i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]);this._centerPoint=e.getSize()._divideBy(2),this._startLatLng=e.containerPointToLatLng(this._centerPoint),e.options.touchZoom!=="center"&&(this._pinchStartLatLng=e.containerPointToLatLng(i.add(n)._divideBy(2))),this._startDist=i.distanceTo(n),this._startZoom=e.getZoom(),this._moved=!1,this._zooming=!0,e._stop(),E(document,"touchmove",this._onTouchMove,this),E(document,"touchend touchcancel",this._onTouchEnd,this),X(t)}},_onTouchMove:function(t){if(!(!t.touches||t.touches.length!==2||!this._zooming)){var e=this._map,i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]),o=i.distanceTo(n)/this._startDist;if(this._zoom=e.getScaleZoom(o,this._startZoom),!e.options.bounceAtZoomLimits&&(this._zoom<e.getMinZoom()&&o<1||this._zoom>e.getMaxZoom()&&o>1)&&(this._zoom=e._limitZoom(this._zoom)),e.options.touchZoom==="center"){if(this._center=this._startLatLng,o===1)return}else{var l=i._add(n)._divideBy(2)._subtract(this._centerPoint);if(o===1&&l.x===0&&l.y===0)return;this._center=e.unproject(e.project(this._pinchStartLatLng,this._zoom).subtract(l),this._zoom)}this._moved||(e._moveStart(!0,!1),this._moved=!0),at(this._animRequest);var d=u(e._move,e,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=it(d,this,!0),X(t)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,at(this._animRequest),D(document,"touchmove",this._onTouchMove,this),D(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});B.addInitHook("addHandler","touchZoom",Wo),B.BoxZoom=Bo,B.DoubleClickZoom=Ro,B.Drag=No,B.Keyboard=Do,B.ScrollWheelZoom=Ho,B.TapHold=Fo,B.TouchZoom=Wo,h.Bounds=F,h.Browser=S,h.CRS=wt,h.Canvas=Ao,h.Circle=Gi,h.CircleMarker=We,h.Class=bt,h.Control=ct,h.DivIcon=zo,h.DivOverlay=vt,h.DomEvent=_s,h.DomUtil=fs,h.Draggable=$t,h.Evented=oe,h.FeatureGroup=xt,h.GeoJSON=Lt,h.GridLayer=_e,h.Handler=gt,h.Icon=Gt,h.ImageOverlay=Ge,h.LatLng=N,h.LatLngBounds=ot,h.Layer=dt,h.LayerGroup=jt,h.LineUtil=$s,h.Map=B,h.Marker=Fe,h.Mixin=Ps,h.Path=zt,h.Point=z,h.PolyUtil=Ls,h.Polygon=Kt,h.Polyline=Pt,h.Popup=Ke,h.PosAnimation=co,h.Projection=zs,h.Rectangle=Zo,h.Renderer=Tt,h.SVG=ve,h.SVGOverlay=$o,h.TileLayer=Jt,h.Tooltip=Ye,h.Transformation=bi,h.Util=Zr,h.VideoOverlay=ko,h.bind=u,h.bounds=nt,h.canvas=Oo,h.circle=Rs,h.circleMarker=Bs,h.control=pe,h.divIcon=js,h.extend=r,h.featureGroup=Os,h.geoJSON=Mo,h.geoJson=Hs,h.gridLayer=Gs,h.icon=Is,h.imageOverlay=Fs,h.latLng=Z,h.latLngBounds=j,h.layerGroup=As,h.map=gs,h.marker=Zs,h.point=$,h.polygon=Ds,h.polyline=Ns,h.popup=qs,h.rectangle=Js,h.setOptions=P,h.stamp=c,h.svg=Io,h.svgOverlay=Us,h.tileLayer=Eo,h.tooltip=Vs,h.transformation=re,h.version=s,h.videoOverlay=Ws;var Qs=window.L;h.noConflict=function(){return window.L=Qs,this},window.L=h}))});var Qe=globalThis,ti=Qe.ShadowRoot&&(Qe.ShadyCSS===void 0||Qe.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,tn=Symbol(),Go=new WeakMap,ye=class{constructor(s,r,a){if(this._$cssResult$=!0,a!==tn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=r}get styleSheet(){let s=this.o,r=this.t;if(ti&&s===void 0){let a=r!==void 0&&r.length===1;a&&(s=Go.get(r)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),a&&Go.set(r,s))}return s}toString(){return this.cssText}},ei=h=>new ye(typeof h=="string"?h:h+"",void 0,tn),Rt=(h,...s)=>{let r=h.length===1?h[0]:s.reduce((a,u,f)=>a+(c=>{if(c._$cssResult$===!0)return c.cssText;if(typeof c=="number")return c;throw Error("Value passed to 'css' function must be a 'css' function result: "+c+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(u)+h[f+1],h[0]);return new ye(r,h,tn)},Ko=(h,s)=>{if(ti)h.adoptedStyleSheets=s.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(let r of s){let a=document.createElement("style"),u=Qe.litNonce;u!==void 0&&a.setAttribute("nonce",u),a.textContent=r.cssText,h.appendChild(a)}},en=ti?h=>h:h=>h instanceof CSSStyleSheet?(s=>{let r="";for(let a of s.cssRules)r+=a.cssText;return ei(r)})(h):h;var{is:ma,defineProperty:_a,getOwnPropertyDescriptor:ga,getOwnPropertyNames:va,getOwnPropertySymbols:ya,getPrototypeOf:ba}=Object,ii=globalThis,Yo=ii.trustedTypes,wa=Yo?Yo.emptyScript:"",xa=ii.reactiveElementPolyfillSupport,be=(h,s)=>h,we={toAttribute(h,s){switch(s){case Boolean:h=h?wa:null;break;case Object:case Array:h=h==null?h:JSON.stringify(h)}return h},fromAttribute(h,s){let r=h;switch(s){case Boolean:r=h!==null;break;case Number:r=h===null?null:Number(h);break;case Object:case Array:try{r=JSON.parse(h)}catch{r=null}}return r}},ni=(h,s)=>!ma(h,s),Jo={attribute:!0,type:String,converter:we,reflect:!1,useDefault:!1,hasChanged:ni};Symbol.metadata??=Symbol("metadata"),ii.litPropertyMetadata??=new WeakMap;var St=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,r=Jo){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(s,r),!r.noAccessor){let a=Symbol(),u=this.getPropertyDescriptor(s,a,r);u!==void 0&&_a(this.prototype,s,u)}}static getPropertyDescriptor(s,r,a){let{get:u,set:f}=ga(this.prototype,s)??{get(){return this[r]},set(c){this[r]=c}};return{get:u,set(c){let y=u?.call(this);f?.call(this,c),this.requestUpdate(s,y,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??Jo}static _$Ei(){if(this.hasOwnProperty(be("elementProperties")))return;let s=ba(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(be("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(be("properties"))){let r=this.properties,a=[...va(r),...ya(r)];for(let u of a)this.createProperty(u,r[u])}let s=this[Symbol.metadata];if(s!==null){let r=litPropertyMetadata.get(s);if(r!==void 0)for(let[a,u]of r)this.elementProperties.set(a,u)}this._$Eh=new Map;for(let[r,a]of this.elementProperties){let u=this._$Eu(r,a);u!==void 0&&this._$Eh.set(u,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let r=[];if(Array.isArray(s)){let a=new Set(s.flat(1/0).reverse());for(let u of a)r.unshift(en(u))}else s!==void 0&&r.push(en(s));return r}static _$Eu(s,r){let a=r.attribute;return a===!1?void 0:typeof a=="string"?a:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,r=this.constructor.elementProperties;for(let a of r.keys())this.hasOwnProperty(a)&&(s.set(a,this[a]),delete this[a]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ko(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,r,a){this._$AK(s,a)}_$ET(s,r){let a=this.constructor.elementProperties.get(s),u=this.constructor._$Eu(s,a);if(u!==void 0&&a.reflect===!0){let f=(a.converter?.toAttribute!==void 0?a.converter:we).toAttribute(r,a.type);this._$Em=s,f==null?this.removeAttribute(u):this.setAttribute(u,f),this._$Em=null}}_$AK(s,r){let a=this.constructor,u=a._$Eh.get(s);if(u!==void 0&&this._$Em!==u){let f=a.getPropertyOptions(u),c=typeof f.converter=="function"?{fromAttribute:f.converter}:f.converter?.fromAttribute!==void 0?f.converter:we;this._$Em=u;let y=c.fromAttribute(r,f.type);this[u]=y??this._$Ej?.get(u)??y,this._$Em=null}}requestUpdate(s,r,a,u=!1,f){if(s!==void 0){let c=this.constructor;if(u===!1&&(f=this[s]),a??=c.getPropertyOptions(s),!((a.hasChanged??ni)(f,r)||a.useDefault&&a.reflect&&f===this._$Ej?.get(s)&&!this.hasAttribute(c._$Eu(s,a))))return;this.C(s,r,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,r,{useDefault:a,reflect:u,wrapped:f},c){a&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,c??r??this[s]),f!==!0||c!==void 0)||(this._$AL.has(s)||(this.hasUpdated||a||(r=void 0),this._$AL.set(s,r)),u===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[u,f]of this._$Ep)this[u]=f;this._$Ep=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[u,f]of a){let{wrapped:c}=f,y=this[u];c!==!0||this._$AL.has(u)||y===void 0||this.C(u,void 0,f,y)}}let s=!1,r=this._$AL;try{s=this.shouldUpdate(r),s?(this.willUpdate(r),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(r)):this._$EM()}catch(a){throw s=!1,this._$EM(),a}s&&this._$AE(r)}willUpdate(s){}_$AE(s){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(r=>this._$ET(r,this[r])),this._$EM()}updated(s){}firstUpdated(s){}};St.elementStyles=[],St.shadowRootOptions={mode:"open"},St[be("elementProperties")]=new Map,St[be("finalized")]=new Map,xa?.({ReactiveElement:St}),(ii.reactiveElementVersions??=[]).push("2.1.2");var hn=globalThis,Xo=h=>h,oi=hn.trustedTypes,Qo=oi?oi.createPolicy("lit-html",{createHTML:h=>h}):void 0,rr="$lit$",Et=`lit$${Math.random().toFixed(9).slice(2)}$`,sr="?"+Et,Pa=`<${sr}>`,Ht=document,Pe=()=>Ht.createComment(""),Le=h=>h===null||typeof h!="object"&&typeof h!="function",un=Array.isArray,La=h=>un(h)||typeof h?.[Symbol.iterator]=="function",nn=`[ 	
\f\r]`,xe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,tr=/-->/g,er=/>/g,Nt=RegExp(`>|${nn}(?:([^\\s"'>=/]+)(${nn}*=${nn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ir=/'/g,nr=/"/g,ar=/^(?:script|style|textarea|title)$/i,cn=h=>(s,...r)=>({_$litType$:h,strings:s,values:r}),_=cn(1),H=cn(2),qa=cn(3),Ft=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),or=new WeakMap,Dt=Ht.createTreeWalker(Ht,129);function lr(h,s){if(!un(h)||!h.hasOwnProperty("raw"))throw Error("invalid template strings array");return Qo!==void 0?Qo.createHTML(s):s}var Ta=(h,s)=>{let r=h.length-1,a=[],u,f=s===2?"<svg>":s===3?"<math>":"",c=xe;for(let y=0;y<r;y++){let g=h[y],w,T,M=-1,A=0;for(;A<g.length&&(c.lastIndex=A,T=c.exec(g),T!==null);)A=c.lastIndex,c===xe?T[1]==="!--"?c=tr:T[1]!==void 0?c=er:T[2]!==void 0?(ar.test(T[2])&&(u=RegExp("</"+T[2],"g")),c=Nt):T[3]!==void 0&&(c=Nt):c===Nt?T[0]===">"?(c=u??xe,M=-1):T[1]===void 0?M=-2:(M=c.lastIndex-T[2].length,w=T[1],c=T[3]===void 0?Nt:T[3]==='"'?nr:ir):c===nr||c===ir?c=Nt:c===tr||c===er?c=xe:(c=Nt,u=void 0);let P=c===Nt&&h[y+1].startsWith("/>")?" ":"";f+=c===xe?g+Pa:M>=0?(a.push(w),g.slice(0,M)+rr+g.slice(M)+Et+P):g+Et+(M===-2?y:P)}return[lr(h,f+(h[r]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),a]},Te=class h{constructor({strings:s,_$litType$:r},a){let u;this.parts=[];let f=0,c=0,y=s.length-1,g=this.parts,[w,T]=Ta(s,r);if(this.el=h.createElement(w,a),Dt.currentNode=this.el.content,r===2||r===3){let M=this.el.content.firstChild;M.replaceWith(...M.childNodes)}for(;(u=Dt.nextNode())!==null&&g.length<y;){if(u.nodeType===1){if(u.hasAttributes())for(let M of u.getAttributeNames())if(M.endsWith(rr)){let A=T[c++],P=u.getAttribute(M).split(Et),O=/([.?@])?(.*)/.exec(A);g.push({type:1,index:f,name:O[2],strings:P,ctor:O[1]==="."?rn:O[1]==="?"?sn:O[1]==="@"?an:te}),u.removeAttribute(M)}else M.startsWith(Et)&&(g.push({type:6,index:f}),u.removeAttribute(M));if(ar.test(u.tagName)){let M=u.textContent.split(Et),A=M.length-1;if(A>0){u.textContent=oi?oi.emptyScript:"";for(let P=0;P<A;P++)u.append(M[P],Pe()),Dt.nextNode(),g.push({type:2,index:++f});u.append(M[A],Pe())}}}else if(u.nodeType===8)if(u.data===sr)g.push({type:2,index:f});else{let M=-1;for(;(M=u.data.indexOf(Et,M+1))!==-1;)g.push({type:7,index:f}),M+=Et.length-1}f++}}static createElement(s,r){let a=Ht.createElement("template");return a.innerHTML=s,a}};function Qt(h,s,r=h,a){if(s===Ft)return s;let u=a!==void 0?r._$Co?.[a]:r._$Cl,f=Le(s)?void 0:s._$litDirective$;return u?.constructor!==f&&(u?._$AO?.(!1),f===void 0?u=void 0:(u=new f(h),u._$AT(h,r,a)),a!==void 0?(r._$Co??=[])[a]=u:r._$Cl=u),u!==void 0&&(s=Qt(h,u._$AS(h,s.values),u,a)),s}var on=class{constructor(s,r){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:r},parts:a}=this._$AD,u=(s?.creationScope??Ht).importNode(r,!0);Dt.currentNode=u;let f=Dt.nextNode(),c=0,y=0,g=a[0];for(;g!==void 0;){if(c===g.index){let w;g.type===2?w=new Se(f,f.nextSibling,this,s):g.type===1?w=new g.ctor(f,g.name,g.strings,this,s):g.type===6&&(w=new ln(f,this,s)),this._$AV.push(w),g=a[++y]}c!==g?.index&&(f=Dt.nextNode(),c++)}return Dt.currentNode=Ht,u}p(s){let r=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(s,a,r),r+=a.strings.length-2):a._$AI(s[r])),r++}},Se=class h{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,r,a,u){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=s,this._$AB=r,this._$AM=a,this.options=u,this._$Cv=u?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,r=this._$AM;return r!==void 0&&s?.nodeType===11&&(s=r.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,r=this){s=Qt(this,s,r),Le(s)?s===b||s==null||s===""?(this._$AH!==b&&this._$AR(),this._$AH=b):s!==this._$AH&&s!==Ft&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):La(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==b&&Le(this._$AH)?this._$AA.nextSibling.data=s:this.T(Ht.createTextNode(s)),this._$AH=s}$(s){let{values:r,_$litType$:a}=s,u=typeof a=="number"?this._$AC(s):(a.el===void 0&&(a.el=Te.createElement(lr(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===u)this._$AH.p(r);else{let f=new on(u,this),c=f.u(this.options);f.p(r),this.T(c),this._$AH=f}}_$AC(s){let r=or.get(s.strings);return r===void 0&&or.set(s.strings,r=new Te(s)),r}k(s){un(this._$AH)||(this._$AH=[],this._$AR());let r=this._$AH,a,u=0;for(let f of s)u===r.length?r.push(a=new h(this.O(Pe()),this.O(Pe()),this,this.options)):a=r[u],a._$AI(f),u++;u<r.length&&(this._$AR(a&&a._$AB.nextSibling,u),r.length=u)}_$AR(s=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);s!==this._$AB;){let a=Xo(s).nextSibling;Xo(s).remove(),s=a}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},te=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,r,a,u,f){this.type=1,this._$AH=b,this._$AN=void 0,this.element=s,this.name=r,this._$AM=u,this.options=f,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=b}_$AI(s,r=this,a,u){let f=this.strings,c=!1;if(f===void 0)s=Qt(this,s,r,0),c=!Le(s)||s!==this._$AH&&s!==Ft,c&&(this._$AH=s);else{let y=s,g,w;for(s=f[0],g=0;g<f.length-1;g++)w=Qt(this,y[a+g],r,g),w===Ft&&(w=this._$AH[g]),c||=!Le(w)||w!==this._$AH[g],w===b?s=b:s!==b&&(s+=(w??"")+f[g+1]),this._$AH[g]=w}c&&!u&&this.j(s)}j(s){s===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},rn=class extends te{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===b?void 0:s}},sn=class extends te{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==b)}},an=class extends te{constructor(s,r,a,u,f){super(s,r,a,u,f),this.type=5}_$AI(s,r=this){if((s=Qt(this,s,r,0)??b)===Ft)return;let a=this._$AH,u=s===b&&a!==b||s.capture!==a.capture||s.once!==a.once||s.passive!==a.passive,f=s!==b&&(a===b||u);u&&this.element.removeEventListener(this.name,this,a),f&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},ln=class{constructor(s,r,a){this.element=s,this.type=6,this._$AN=void 0,this._$AM=r,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(s){Qt(this,s)}};var Sa=hn.litHtmlPolyfillSupport;Sa?.(Te,Se),(hn.litHtmlVersions??=[]).push("3.3.3");var hr=(h,s,r)=>{let a=r?.renderBefore??s,u=a._$litPart$;if(u===void 0){let f=r?.renderBefore??null;a._$litPart$=u=new Se(s.insertBefore(Pe(),f),f,void 0,r??{})}return u._$AI(h),u};var dn=globalThis,Ct=class extends St{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=hr(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ft}};Ct._$litElement$=!0,Ct.finalized=!0,dn.litElementHydrateSupport?.({LitElement:Ct});var Ma=dn.litElementPolyfillSupport;Ma?.({LitElement:Ct});(dn.litElementVersions??=[]).push("4.2.2");var ur=h=>(s,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(h,s)}):customElements.define(h,s)};var ka={attribute:!0,type:String,converter:we,reflect:!1,hasChanged:ni},$a=(h=ka,s,r)=>{let{kind:a,metadata:u}=r,f=globalThis.litPropertyMetadata.get(u);if(f===void 0&&globalThis.litPropertyMetadata.set(u,f=new Map),a==="setter"&&((h=Object.create(h)).wrapped=!0),f.set(r.name,h),a==="accessor"){let{name:c}=r;return{set(y){let g=s.get.call(this);s.set.call(this,y),this.requestUpdate(c,g,h,!0,y)},init(y){return y!==void 0&&this.C(c,void 0,h,y),y}}}if(a==="setter"){let{name:c}=r;return function(y){let g=this[c];s.call(this,y),this.requestUpdate(c,g,h,!0,y)}}throw Error("Unsupported decorator location: "+a)};function Me(h){return(s,r)=>typeof r=="object"?$a(h,s,r):((a,u,f)=>{let c=u.hasOwnProperty(f);return u.constructor.createProperty(f,a),c?Object.getOwnPropertyDescriptor(u,f):void 0})(h,s,r)}function tt(h){return Me({...h,state:!0,attribute:!1})}var cr=`/* required styles */\r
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
`;var Ea={"clear-night":"klar",cloudy:"bewölkt",exceptional:"außergewöhnlich",fog:"Nebel",hail:"Hagel",lightning:"Gewitter","lightning-rainy":"Gewitter mit Regen",partlycloudy:"teils bewölkt",pouring:"Starkregen",rainy:"Regen",snowy:"Schnee","snowy-rainy":"Schneeregen",sunny:"sonnig",windy:"windig","windy-variant":"windig, bewölkt"};var $e=h=>h?Ea[h]??h:"–";var ke=h=>String(h).padStart(2,"0");function yt(h,s="°C"){return h==null||Number.isNaN(h)?"–":`${Math.round(h)}${s==="°C"?"°":` ${s}`}`}function Ca(h){if(h==null)return"";if(h<=0)return"jetzt";if(h<60)return`in ${h} Min.`;let s=Math.floor(h/60),r=h%60;return r?`in ${s} Std. ${r} Min.`:`in ${s} Std.`}function pn(h,s){return h.mmh===null||h.mmh===void 0?"Keine Radardaten":h.raining?h.minutes_to_dry!==null&&h.minutes_to_dry!==void 0?`Es regnet, in ${h.minutes_to_dry} Min. wird es trocken`:"Es regnet, vorerst kein Ende in Sicht":h.minutes_to_rain!==null&&h.minutes_to_rain!==void 0?`Regen ${Ca(h.minutes_to_rain)}`:h.has_forecast?s>=120?"Kein Regen in den nächsten 2 Stunden":"Kein Regen in der nächsten Stunde":"Trocken (keine Vorschau verfügbar)"}var fn={0:"keine Warnung",1:"Wetterwarnung",2:"Markante Warnung",3:"Unwetterwarnung",4:"Extreme Unwetterwarnung"};function mn(h){return h>=3?"bad":h===2?"wait":h===1?"muted":"ok"}function dr(h){return[...h].sort((s,r)=>r.level-s.level||Number(r.active)-Number(s.active))}function Wt(h){let s=new Date(h);return Number.isNaN(s.getTime())?"":`${ke(s.getHours())}:${ke(s.getMinutes())}`}var pr=["So","Mo","Di","Mi","Do","Fr","Sa"];function fr(h,s=new Date){let r=new Date(h);if(Number.isNaN(r.getTime()))return"";let a=f=>new Date(f.getFullYear(),f.getMonth(),f.getDate()).getTime(),u=Math.round((a(r)-a(s))/864e5);return u===0?"Heute":u===1?"Morgen":`${pr[r.getDay()]} ${ke(r.getDate())}.${ke(r.getMonth()+1)}.`}function _n(h,s=new Date){if(!h)return"";let r=new Date(h);if(Number.isNaN(r.getTime()))return"";let a=Wt(h),u=fr(h,s);return u==="Heute"?`heute ${a}`:u==="Morgen"?`morgen ${a}`:`${u} ${a}`}var mr=["N","NO","O","SO","S","SW","W","NW"];function ze(h){if(h==null||h==="")return"";let s=Number(h);return Number.isNaN(s)?String(h).toUpperCase().replaceAll("E","O"):mr[Math.round((s%360+360)%360/45)%8]}function _r(h){let s=ze(h);if(!s)return null;let r=Number(h),a=Number.isNaN(r)?mr.indexOf(s.length>2?s.slice(-2):s)*45:r;return a<0?null:(a+180)%360}function gr(h,s,r=10,a=20){let u=h.map(y=>({iso:y,ms:Date.parse(y)})).filter(y=>!Number.isNaN(y.ms)).sort((y,g)=>y.ms-g.ms);if(!u.length)return[];let f=[],c=-1/0;for(let y of u)y.ms-c>=r*6e4-1e3&&(f.push({...y,forecast:y.ms>s}),c=y.ms);return f.slice(-a)}function gn(h){let s=-1;return h.forEach((r,a)=>{r.forecast||(s=a)}),s<0?0:s}function vr(h,s=10){return h<=0?0:Math.max(8,Math.round(Math.sqrt(Math.min(h,s)/s)*100))}function yr(h,s,r,a){let u=Number(h.replace(",","."));return!Number.isFinite(u)||h.trim()===""?a:Math.min(r,Math.max(s,u))}function vn(h){let s=new Date(h);return Number.isNaN(s.getTime())?{name:"",date:""}:{name:pr[s.getDay()],date:ke(s.getDate())}}function yn(h,s){let r=g=>typeof g=="number"&&Number.isFinite(g);if(!r(s.temperature)||!r(s.templow))return null;let a=h.flatMap(g=>[g.temperature,g.templow]).filter(r),u=Math.max(...a),f=Math.max(u-Math.min(...a),1),c=Math.max(Math.abs(s.temperature-s.templow)/f*100,10),y=(u-Math.max(s.temperature,s.templow))/f*100;return{top:Math.min(y,100-c),height:c}}function br(h,s){return!h||h<=0?0:Math.max(12,Math.min(100,Math.round(h/s*100)))}function bn(h){return h==null?"":h.toFixed(1).replace(".",",")}var ee=[[-10,[96,125,214]],[0,[86,166,232]],[8,[72,188,190]],[16,[124,193,96]],[24,[240,180,50]],[32,[226,92,56]]];function wn(h){let s=ee.findIndex(([y])=>h<=y);if(s===0)return`rgb(${ee[0][1].join(" ")})`;if(s<0)return`rgb(${ee[ee.length-1][1].join(" ")})`;let[r,a]=ee[s-1],[u,f]=ee[s],c=(h-r)/(u-r);return`rgb(${a.map((y,g)=>Math.round(y+(f[g]-y)*c)).join(" ")})`}function si(h){if(h==null)return"";let s=Math.round(h/60);return s<60?`${s} Min.`:`${(s/60).toFixed(1).replace(".",",")} Std.`}function xn(h,s=new Date){return fr(h,s)==="Heute"?"Heute":vn(h).name}var Aa=[[20,"gut","#2e9e6b"],[40,"ordentlich","#7fb13c"],[60,"mäßig","#d9a514"],[80,"schlecht","#dd6b32"],[100,"sehr schlecht","#c4373f"],[1/0,"extrem schlecht","#7d3c98"]];function ai(h){let[,s,r]=Aa.find(([a])=>h<=a);return{label:s,color:r}}var wr=["keine","schwach","mäßig","stark","sehr stark"];function Mt(h){return!h||h<.1?"":h<.5?"<0,5":h<10?h.toFixed(1).replace(".",","):String(Math.round(h))}function xr(h){return h.replace(/^mobile_app_/,"").split("_").filter(Boolean).map(r=>r==="iphone"?"iPhone":r==="ipad"?"iPad":r.charAt(0).toUpperCase()+r.slice(1)).join(" ")}function Pr(h,s,r,a,u,f){let c=new URLSearchParams({service:"WMS",version:"1.3.0",request:"GetMap",layers:s,styles:"",format:"image/png",transparent:"true",crs:"EPSG:3857",bbox:[r.west,r.south,r.east,r.north].map(y=>y.toFixed(2)).join(","),width:String(Math.round(a)),height:String(Math.round(u))});return f&&c.set("time",f),`${h}?${c.toString()}`}function Lr(h,s,r){return`https://embed.windy.com/embed.html?${new URLSearchParams({type:"map",location:"coordinates",metricRain:"mm",metricTemp:"°C",metricWind:"km/h",zoom:String(r),overlay:"radar",product:"radar",level:"surface",lat:h.toFixed(3),lon:s.toFixed(3),message:"true"}).toString()}`}var Tr=Rt`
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
`;var pt=Math.PI/180,Pn=864e5,Ln=Date.UTC(2e3,0,1,12);function li(h,s,r){let a=Date.UTC(h.getFullYear(),h.getMonth(),h.getDate(),12),f=Math.round((a-Ln)/Pn)-r/360,c=(357.5291+.98560028*f)%360,y=1.9148*Math.sin(c*pt)+.02*Math.sin(2*c*pt)+3e-4*Math.sin(3*c*pt),g=(c+y+180+102.9372)%360,w=f+.0053*Math.sin(c*pt)-.0069*Math.sin(2*g*pt),T=Math.sin(g*pt)*Math.sin(23.4397*pt),M=(Math.sin(-.833*pt)-Math.sin(s*pt)*T)/(Math.cos(s*pt)*Math.cos(Math.asin(T)));if(Math.abs(M)>1)return null;let A=Math.acos(M)/pt/360;return{rise:Ln+(w-A)*Pn,set:Ln+(w+A)*Pn}}function Tn(h,s,r){let a=li(new Date(h),s,r);return a!==null&&(h<a.rise||h>=a.set)}var ft=fa(Mr(),1);var Oa=3,Ia=3e4,Za=500,ui=class{constructor(s,r){this.opts=r;this.entries=new Map;this.opacity=r.opacity,this.map=ft.map(s).setView([r.lat,r.lon],r.zoom),ft.tileLayer("https://sgx.geodatenzentrum.de/wmts_basemapde/tile/1.0.0/de_basemapde_web_raster_farbe/default/GLOBAL_WEBMERCATOR/{z}/{y}/{x}.png",{maxZoom:14,attribution:`© GeoBasis-DE / BKG (${new Date().getFullYear()}) CC BY 4.0`,className:"base"}).addTo(this.map),ft.circleMarker([r.lat,r.lon],{radius:7,color:"#fff",weight:2,fillColor:"#1f6f8b",fillOpacity:1}).addTo(this.map),this.map.attributionControl.addAttribution("Radar: © Deutscher Wetterdienst"),this.map.on("moveend resize",()=>{window.clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.reload(),300)})}resize(){this.map.invalidateSize()}setFrames(s){this.reset(s)}show(s){this.wanted=s,this.reveal(),this.pump()}state(s){return this.entries.get(s)?.state??"wait"}count(s){return[...this.entries.values()].filter(r=>r.state===s).length}setOpacity(s){this.opacity=s,this.visible?.setOpacity(s)}destroy(){window.clearTimeout(this.timer),this.entries.clear(),this.map.remove()}reload(){this.reset([...this.entries.keys()]),this.pump()}reset(s){for(let r of this.entries.values())r.overlay&&r.overlay!==this.visible&&r.overlay.remove();this.entries=new Map(s.map(r=>[r,{state:"wait"}]))}pump(){let s=this.wanted===void 0?void 0:this.entries.get(this.wanted)?.state,r=(s==="wait"||s==="loading"?1:Oa)-this.count("loading");if(r<=0)return;let a=[...this.entries].filter(([,u])=>u.state==="wait");a.sort(([u],[f])=>+(f===this.wanted)-+(u===this.wanted));for(let[u,f]of a){if(r--<=0)break;this.fetch(u,f)}}fetch(s,r){let a=this.map.getBounds().pad(.25),u=this.map.getSize().multiplyBy(1.5),f=ft.CRS.EPSG3857.project(a.getSouthWest()),c=ft.CRS.EPSG3857.project(a.getNorthEast()),y={west:f.x,south:f.y,east:c.x,north:c.y},g=(c.x-f.x)*Math.cos(this.map.getCenter().lat*Math.PI/180),w=u.multiplyBy(Math.min(1,g/Za/u.x));r.state="loading";let T=ft.imageOverlay(Pr(this.opts.wms,this.opts.layer,y,w.x,w.y,s),a,{opacity:0});r.overlay=T;let M=window.setTimeout(()=>A("failed"),Ia),A=P=>{window.clearTimeout(M),!(this.entries.get(s)!==r||r.state!=="loading")&&(r.state=P,P==="failed"&&T.remove(),this.reveal(),this.pump(),this.opts.onChange())};T.on("load",()=>A("ready")),T.on("error",()=>A("failed")),T.addTo(this.map)}reveal(){let s=this.wanted===void 0?void 0:this.entries.get(this.wanted);if(s?.state!=="ready"||!s.overlay||s.overlay===this.visible)return;let r=this.visible;this.visible=s.overlay,this.visible.setOpacity(this.opacity),r&&([...this.entries.values()].some(a=>a.overlay===r)?r.setOpacity(0):r.remove())}};var di=new Set(["rainy","pouring","lightning-rainy","snowy-rainy","hail"]),zr=new Set(["snowy","snowy-rainy"]),ie=new Set(["lightning","lightning-rainy"]),Ee=new Set(["sunny","clear-night"]),kr="M9 24a6 6 0 0 1-.6-12A8.5 8.5 0 0 1 24.600 10.500 6.800 6.800 0 0 1 24 24z",Sn=(h,s)=>H`<path d="M${h} ${s}l-1.300 3.800" stroke="#4a9fe0" stroke-width="1.900" stroke-linecap="round"/>`,Mn=(h,s)=>H`<circle cx=${h} cy=${s} r="1.300" fill="#8fc3e8"/>`;function $n(h="cloudy",s=!1){let r=h,a=s||r==="clear-night",u=(c,y,g)=>a?H`<path d="M${c+g*.35} ${y-g}a${g} ${g} 0 1 0 ${g*.75} ${g*1.35}a${g*.85} ${g*.85} 0 0 1 ${-g*.75} ${-g*1.35}z" fill="#8fa3c8"/>`:H`<circle cx=${c} cy=${y} r=${g} fill="#f7b733"/>`,f;return Ee.has(r)?f=H`${u(16,16,8)}${a?b:[0,45,90,135,180,225,270,315].map(c=>H`<path d="M16 2.500v3" transform="rotate(${c} 16 16)" stroke="#f7b733" stroke-width="2.200" stroke-linecap="round"/>`)}`:r==="fog"?f=H`${[10,16,22].map((c,y)=>H`<path d="M${5+y*2} ${c}h${20-y*2}" stroke="#a9b3bb" stroke-width="2.600" stroke-linecap="round"/>`)}`:r==="windy"||r==="windy-variant"?f=H`<path d="M4 12h15a3.500 3.500 0 1 0-3.500-3.500M4 17h21a3.500 3.500 0 1 1-3.500 3.500M4 22h10a3 3 0 1 1-3 3" fill="none" stroke="#8b9aa6" stroke-width="2.200" stroke-linecap="round"/>`:f=H`
      ${r==="partlycloudy"?u(22,10,6.5):H`<path d=${kr} fill="#bcc5cc" transform="translate(7 -2) scale(.82)"/>`}
      <path d=${kr} fill="#dfe5e9" stroke="#c9d1d7" stroke-width=".6" transform="translate(-1 1) scale(.95)"/>
      ${ie.has(r)?H`<path d="M16 21l-4 6h3.500l-1.500 5 5.500-7H16l2-4z" fill="#f5a623"/>`:b}
      ${di.has(r)?H`${Sn(9,26.5)}${ie.has(r)?b:Sn(15.5,26.5)}${Sn(22,26.5)}`:b}
      ${zr.has(r)?H`${Mn(12,30)}${Mn(18.5,30)}${r==="snowy"?Mn(15,26.8):b}`:b}`,_`<svg class="wi" viewBox="0 0 32 34" aria-hidden="true">${f}</svg>`}function Er(h){return _`<svg class="wi" viewBox="0 0 32 34" aria-hidden="true">
    <path d="M8 25a8 8 0 0 1 16 0z" fill="#f7b733" />
    <path d="M4 20l2 1.200M28 20l-2 1.200M8.500 13.500l1.500 2M23.500 13.500l-1.500 2" stroke="#f7b733" stroke-width="2" stroke-linecap="round" />
    <path d="M3 28.500h26" stroke="#8b9aa6" stroke-width="2.200" stroke-linecap="round" />
    <path d=${h?"M16 12V4m-3.500 3.500L16 4l3.500 3.500":"M16 4v8m-3.500-3.500L16 12l3.500-3.500"} fill="none" stroke="#8b9aa6" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" />
  </svg>`}function Ba(h,s){return s?Ee.has(h)||h==="partlycloudy"?["#14234a","#4a6291"]:["#222f45","#56657c"]:Ee.has(h)?["#4aa3df","#d3ecf7"]:h==="partlycloudy"||h.startsWith("windy")?["#6bb0dc","#dcebf2"]:ie.has(h)?["#4b5a6b","#a0a9b3"]:di.has(h)?["#6f92a5","#c3d3da"]:["#93abba","#dde5e9"]}var $r=Array.from({length:34},(h,s)=>({x:Math.round(s*.618%1*400),delay:(s*s*29+s*13)%101/101})),ci=(h,s,r,a)=>H`<g transform="translate(${h} ${s}) scale(${r})">
  <rect x="-1.500" y="-6" width="3" height="8" fill="#5b4636"/>
  <path d="M0-46L10-28H5L13-16H7L16-4H-16L-7-16H-13L-5-28H-10Z" fill=${a}/></g>`,kn=(h,s,r,a)=>H`<path
  d="M14 30a14 14 0 0 1 0-28 20 20 0 0 1 37-4 16 16 0 0 1 24 13 10 10 0 0 1 0 19z"
  transform="translate(${h} ${s}) scale(${r})" fill=${a}/>`;function Cr(h="cloudy",s=!1){let r=h,a=s||r==="clear-night",[u,f]=Ba(r,a),c=zr.has(r),y=c?["#dfe8ee","#f3f7fa"]:a?["#24443f","#1c3631"]:["#8dbb86","#6fa66c"],g=c?"#5d8078":a?"#16302c":"#2f6b57",w=a?"#6c7a90":ie.has(r)?"#7f8a96":"#f2f6f8",T=Ee.has(r)||r==="partlycloudy",M=!Ee.has(r)&&r!=="fog",A=r==="pouring"||r==="hail",P=$r.slice(0,A?34:22);return _`<svg class="scene" viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="wc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color=${u} /><stop offset="1" stop-color=${f} /></linearGradient>
    </defs>
    <rect width="400" height="150" fill="url(#wc-sky)" />
    ${a&&T?$r.slice(0,18).map((O,V)=>H`<circle cx=${O.x} cy=${6+(V*V*17+V*5)%61} r=${V%3?.8:1.3} fill="#fff" opacity=".8"/>`):b}
    ${T?a?H`<path d="M100 18a20 20 0 1 0 17 28 16 16 0 0 1-17-28z" fill="#f4ecd0"/>`:H`<circle cx="100" cy="40" r="30" fill="#ffe08a" opacity=".45"/><circle cx="100" cy="40" r="19" fill="#ffd255"/>`:b}
    ${M?H`<g class="drift" opacity=".92">${kn(20,22,.95,w)}${kn(150,14,.7,w)}${kn(275,26,1.05,w)}</g>`:b}
    <path d="M0 96Q70 74 150 90T300 84T400 92V150H0Z" fill=${y[0]} />
    ${[18,34,47,66,82,128,142,251,268,289,306,352,371,388].map((O,V)=>ci(O,95-V*5%7,.42+V%3*.07,g))}
    <path d="M0 106Q100 97 210 103T400 101V150H0Z" fill=${a?"#2f466b":f} />
    <path d="M60 113h52M150 109h34M250 116h60M190 122h40" stroke="#fff" stroke-width="1.200" stroke-linecap="round" opacity=".45" />
    <path d="M0 130Q90 112 200 128T400 122V150H0Z" fill=${y[1]} />
    <g transform="translate(92 121)">
      <rect x="-15" y="-15" width="30" height="17" fill="#b4533f" /><path d="M-19-14L0-28L19-14Z" fill=${c?"#fff":"#5a3a34"} />
      <rect x="-9" y="-10" width="7" height="7" fill=${a||di.has(r)||ie.has(r)?"#ffd978":"#e9f2f6"} /><rect x="3" y="-10" width="6" height="12" fill="#4b2f2a" />
    </g>
    <path d="M132 122h44M138 122v7M154 122v7M170 122v7" stroke="#7b5b45" stroke-width="2.600" stroke-linecap="round" />
    ${ci(18,134,.95,g)}${ci(334,136,.9,g)}${ci(366,138,1.15,g)}
    ${di.has(r)?P.map(O=>H`<path class="fall" style="animation-delay:-${O.delay}s" d="M${O.x} -14l-2.500 9" stroke="#e6f3fb" stroke-width="1.600" stroke-linecap="round" opacity=".85"/>`):b}
    ${c?P.map((O,V)=>H`<circle class="fall slow" style="animation-delay:-${O.delay*6}s" cx=${O.x} cy="-6" r=${1.4+V%3*.5} fill="#fff"/>`):b}
    ${ie.has(r)?H`<path class="flash" d="M196 30l-13 24h10l-6 22 20-29h-11l8-17z" fill="#ffe27a"/>`:b}
    ${r==="fog"?[60,84,108].map((O,V)=>H`<rect class="drift soft" x="-40" y=${O} width="480" height="14" rx="7" fill="#fff" opacity=${.55-V*.1}/>`):b}
  </svg>`}var Ar=Rt`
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
`;var Or=Rt`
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
  .air {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .aqi {
    display: grid;
    place-items: center;
    flex: none;
    width: 56px;
    height: 56px;
    border: 5px solid var(--c);
    border-radius: 50%;
    font-size: 20px;
    font-weight: 700;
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
`;var pi={slow:{label:"Langsam",ms:1400},normal:{label:"Normal",ms:700},fast:{label:"Schnell",ms:350}},Ra=1e3,zn="weather_center_radar_speed",Ir="weather_center_radar_source",En="weather_center_place",ne=h=>h.split(":").pop(),Na={Niederschlagsradar:"Niederschlagsradar (empfohlen)",Radar_rv_product_1x1km_ger:"RV: Messung und Vorhersage","RADOLAN-RY":"RY: nur Messung, alle 5 Minuten","RADOLAN-RW":"RW: nur Messung, Stundensumme"};function fi(h){try{return localStorage.getItem(h)??""}catch{return""}}function mi(h,s){try{localStorage.setItem(h,s)}catch{}}var U=class extends Ct{constructor(){super(...arguments);this.narrow=!1;this.tab="overview";this.toast="";this.error="";this.frameIndex=0;this.playing=!1;this.opacity=70;this.busy=!1;this.hourMode="weather";this.source=fi(Ir)==="windy"?"windy":"dwd";this.speed=fi(zn)in pi?fi(zn):"normal";this.place=fi(En);this.loadingPlace=!1;this.found=null;this.placeQuery="";this.started=!1;this.mapKey="";this.frames=[]}updated(){this.hass&&!this.started&&(this.started=!0,this.load(),this.hass.connection.subscribeEvents(()=>{this.load()},"weather_center_updated").then(r=>this.unsub=r)),this.syncMap()}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),this.started=!1,this.stop(),this.destroyMap()}async call(r){try{return this.error="",await this.hass.callWS(r)}catch(a){this.error=a.message??"Unbekannter Fehler";return}}async load(){let r=this.place,a=await this.call(r?{type:"weather_center/place",place:r}:{type:"weather_center/get"});r===this.place&&(this.loadingPlace=!1,a?this.data=a:r&&!this.data?.settings.places.some(u=>u.id===r)&&this.pickPlace(""))}pickPlace(r){r===this.place&&this.data||(this.place=r,mi(En,r),this.loadingPlace=!0,this.load())}async apply(r){if(this.place&&r.settings.places.some(a=>a.id===this.place))return this.data&&(this.data={...this.data,settings:r.settings}),this.load();this.place="",mi(En,""),this.data=r}say(r){this.toast=r,window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toast="",2600)}async save(r,a="Gespeichert"){let u=await this.call({type:"weather_center/save_settings",settings:r});u&&(await this.apply(u),this.say(a))}async refresh(){this.busy=!0;let r=await this.call({type:"weather_center/refresh"});this.busy=!1,r&&(await this.apply(r),this.say("Aktualisiert"))}syncMap(){let r=this.renderRoot.querySelector(".map"),a=this.data;if(this.tab!=="radar"||!r||!a){this.destroyMap();return}let u=a.radar,f=`${u.layer}|${u.lat}|${u.lon}|${u.zoom}|${u.wms}`,c=!this.map||this.mapKey!==f;(!this.map||c)&&(this.destroyMap(),this.map=new ui(r,{lat:u.lat,lon:u.lon,zoom:u.zoom,wms:u.wms,layer:u.layer,opacity:this.opacity/100,onChange:()=>this.requestUpdate()}),this.frames=[],this.mapKey=f,window.setTimeout(()=>this.map?.resize(),50));let y=gr(u.times,Date.now()),g=y.map(w=>w.iso).join()!==this.frames.map(w=>w.iso).join();this.frames=y,(g||c)&&this.map.setFrames(y.length?y.map(w=>w.iso):[""]),g&&(this.frameIndex=Math.min(Math.max(gn(y),0),Math.max(y.length-1,0)),this.requestUpdate()),this.map.show(this.frames[this.frameIndex]?.iso??"")}destroyMap(){this.map&&(this.map?.destroy(),this.map=void 0,this.mapKey="",this.stop())}togglePlay(){if(this.playing)return this.stop();this.playing=!0,this.schedule()}schedule(){let r=this.frameIndex===this.frames.length-1||this.frameIndex===gn(this.frames);this.timer=window.setTimeout(()=>{this.advance(),this.playing&&this.schedule()},pi[this.speed].ms+(r?Ra:0))}advance(){let r=this.frames.length;for(let a=1;a<r;a++){let u=(this.frameIndex+a)%r,f=this.map?.state(this.frames[u].iso);if(f!=="failed"){f==="ready"&&(this.frameIndex=u);return}}}pickSpeed(r){this.speed=r,mi(zn,r),this.playing&&(window.clearTimeout(this.timer),this.schedule())}stop(){window.clearTimeout(this.timer),this.timer=void 0,this.playing=!1}render(){let r=this.data;return _`
      <div class="topbar">
        ${this.narrow||this.hass?.dockedSidebar==="always_hidden"?_`<button class="icon-btn menu" aria-label="Menü öffnen" @click=${()=>this.toggleMenu()}><ha-icon icon="mdi:menu"></ha-icon></button>`:b}
        <h1>Wetter</h1>
        ${this.narrow?b:_`<nav class="tabs" aria-label="Bereiche">${this.navButtons()}</nav>`}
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
        ${this.error?_`<div class="banner wait" role="alert">${this.error}</div>`:b}
        ${r?this.body(r):_`<div class="sub">Lädt …</div>`}
      </main>
      ${this.narrow?_`<nav class="tabbar" aria-label="Bereiche">${this.navButtons()}</nav>`:b}
      ${this.toast?_`<div class="toast" role="status">${this.toast}</div>`:b}
    `}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}pickSource(r){this.source=r,mi(Ir,r)}sourceTabs(){let r=(a,u)=>_`<button aria-current=${this.source===a?"page":"false"} @click=${()=>this.pickSource(a)}>${u}</button>`;return _`<nav class="tabs" aria-label="Radarquelle">${r("dwd","DWD")}${r("windy","Windy")}</nav>`}navButtons(){return[["overview","Wetter","mdi:weather-partly-cloudy"],["radar","Radar","mdi:radar"]].map(([a,u,f])=>_`<button aria-current=${this.tab===a?"page":"false"} @click=${()=>this.go(a)}>
        <span class="nav-icon"><ha-icon icon=${f}></ha-icon></span><span>${u}</span>
      </button>`)}go(r){this.tab=r,window.scrollTo(0,0)}body(r){return this.tab==="radar"?_`${this.placeBar(r)}${this.radarView(r)}`:this.tab==="settings"?this.settingsView(r):_`${this.placeBar(r)}${this.overviewView(r)}`}placeBar(r){let a=r.settings.places,u=this.hass?.user?.is_admin!==!1;if(!a.length&&!u)return b;let f=(c,y,g)=>_`<button
      class="place"
      aria-current=${this.place===c?"true":"false"}
      @click=${()=>this.pickPlace(c)}
    >
      ${g?_`<ha-icon icon=${g}></ha-icon>`:b}${y}
    </button>`;return _`<nav class="places" aria-label="Orte" aria-busy=${this.loadingPlace}>
      ${f("","Zuhause","mdi:home")}${a.map(c=>f(c.id,c.name))}
      ${u?_`<button class="place add" aria-label="Ort hinzufügen" @click=${()=>this.go("settings")}><ha-icon icon="mdi:plus"></ha-icon>${a.length?b:"Ort"}</button>`:b}
    </nav>`}overviewView(r){return _`<div class="stack ${this.loadingPlace?"loading":""}">
      ${this.currentCard(r)} ${r.warnings.length?this.warningsCard(r):b} ${this.hoursCard(r)} ${this.daysCard(r)} ${this.airCard(r)}
      ${r.series.some(a=>a.mmh>0)||r.errors.radar?this.rainCard(r):b}
      ${r.warnings.length||!this.inGermany(r)||r.errors.warnings?b:this.warningsCard(r)} ${this.errorsCard(r)}
      ${r.place||r.settings.weather_entity==="open_meteo"?_`<span class="small"
            >Vorhersage: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> (CC BY 4.0).
            ${this.inGermany(r)?"Radar und Warnungen: Deutscher Wetterdienst.":"Radarwert und amtliche Warnungen gibt es nur für Orte in Deutschland."}</span
          >`:b}
    </div>`}inGermany(r){return!r.place||r.settings.places.find(a=>a.id===r.place)?.country==="DE"}currentCard(r){let a=r.weather;if(!a.condition)return _`<section class="card">
        <h2>Aktuell</h2>
        <div class="empty">${r.errors.weather??"Keine Wetterentität gewählt."}</div>
        ${r.place?b:_`<div><button class="btn primary" @click=${()=>this.go("settings")}>Wetterentität wählen</button></div>`}
      </section>`;let u=a.temperature_unit??"°C",f=a.wind_speed_unit??"km/h",c=ze(a.wind_bearing);return _`<section class="card">
      ${this.scene(r)}
      <div class="hero">
        <div>
          <div class="facts">
            ${a.humidity!==void 0?_`<span>Luftfeuchte ${Math.round(a.humidity)} %</span>`:b}
            ${a.wind_speed!==void 0?_`<span>Wind ${Math.round(a.wind_speed)} ${f}${c?` ${c}`:""}</span>`:b}
            ${a.pressure!==void 0?_`<span>${Math.round(a.pressure)} ${a.pressure_unit??"hPa"}</span>`:b}
            ${a.apparent_temperature!==void 0?_`<span>gefühlt ${yt(a.apparent_temperature,u)}</span>`:b}
            ${typeof a.snow_depth=="number"&&a.snow_depth>=1?_`<span>Schneehöhe ${Math.round(a.snow_depth)} cm</span>`:b}
          </div>
          <span class="small">${a.name??""}</span>
        </div>
      </div>
    </section>`}rainCard(r){let a=r.settings,u=r.series;return _`<section class="card">
      <h2>Regen am Standort</h2>
      <div class="headline">${pn(r.rain,a.rain_horizon)}</div>
      ${r.rain.mmh!==null&&r.rain.mmh!==void 0?_`<span class="small"
            >Jetzt: ${r.rain.label}${r.rain.mmh?` (${r.rain.mmh.toFixed(1)} mm/h)`:""}${r.rain.peak_mmh&&r.rain.peak_mmh>(r.rain.mmh??0)?`, Spitze bis ${r.rain.peak_mmh.toFixed(1)} mm/h`:""}</span
          >`:b}
      ${u.length>1&&u.some(f=>f.mmh>0)?_`<div class="bars" role="img" aria-label="Regenstärke im Zeitverlauf">
              ${u.map(f=>_`<div class="col ${f.mmh>=a.rain_threshold?"":"dry"} ${Date.parse(f.time)>Date.now()?"fc":""}">
                  <span class="b" style="height:${vr(f.mmh)||3}%" title="${Wt(f.time)}: ${f.mmh} mm/h"></span>
                </div>`)}
            </div>
            <div class="axis">${u.map((f,c)=>_`<span>${c%2===0?Wt(f.time):""}</span>`)}</div>`:r.errors.radar?_`<div class="empty">Radar nicht erreichbar: ${r.errors.radar}</div>`:b}
    </section>`}warningsCard(r){let a=dr(r.warnings);return _`<section class="card">
      <h2>Warnungen</h2>
      ${a.length?a.map(u=>_`<div class="warn ${mn(u.level)}">
                <span class="head">${u.headline||u.event}</span>
                <div class="pills">
                  <span class="pill ${mn(u.level)}">${fn[u.level]??""}</span>
                  <span class="pill">${u.active?"gilt jetzt":`ab ${_n(u.onset)}`}</span>
                  ${u.expires?_`<span class="pill">bis ${_n(u.expires)}</span>`:b}
                </div>
                ${u.description||u.instruction?_`<details>
                      <summary>Details</summary>
                      ${u.description?_`<p>${u.description}</p>`:b}
                      ${u.instruction?_`<p>${u.instruction}</p>`:b}
                    </details>`:b}
              </div>`):_`<div class="empty">${r.place?"Keine Warnung für diesen Ort.":"Keine Warnung für deinen Ort."}</div>`}
    </section>`}errorsCard(r){let a=Object.keys(r.errors).filter(u=>!(u==="weather"&&!r.weather.condition));return a.length?_`<div class="errors" role="status">
      ${a.map(u=>_`<span>Hinweis (${u}): ${r.errors[u]}</span>`)}
    </div>`:b}radarView(r){if(this.source==="windy")return _`<section class="card">
        ${this.sourceTabs()}
        <iframe class="windy" title="Regenradar von Windy" src=${Lr(r.radar.lat,r.radar.lon,r.radar.zoom)}></iframe>
        <span class="small">Quelle: Windy.com. Der Kartenausschnitt wird dafür an Windy übertragen.</span>
      </section>`;let a=this.frames.length||1,u=this.map?.count("failed")??0,f=(this.map?.count("wait")??0)+(this.map?.count("loading")??0),c=this.frames[this.frameIndex],y=this.frames.length>0;return _`<section class="card">
      ${this.sourceTabs()}
      ${u===a?_`<div class="banner wait" role="alert">Der DWD liefert gerade keine Radarbilder. Oben kannst du auf Windy umschalten.</div>`:b}
      <div class="mapwrap"><div class="map" role="application" aria-label="Regenradar"></div></div>
      <div class="controls">
        <button class="btn primary" @click=${()=>this.togglePlay()} ?disabled=${!y}>${this.playing?"Pause":"Abspielen"}</button>
        <span class="stamp"
          >${c?_`${Wt(c.iso)} Uhr<span class="tag">${c.forecast?"Vorhersage":"gemessen"}</span>`:"neuester Stand"}</span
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
        <div class="speed" role="group" aria-label="Tempo">
          ${Object.keys(pi).map(g=>_`<button aria-pressed=${this.speed===g} @click=${()=>this.pickSpeed(g)}>${pi[g].label}</button>`)}
        </div>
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
        >Ebene: ${r.radar.layer}. ${f?`Lädt noch ${f} von ${a} Bildern.`:u&&u<a?`${u} von ${a} Bildern fehlen.`:""}
        ${y?"":"Der Dienst meldet keine Zeitangaben, die Karte zeigt nur den neuesten Stand."}
        Quelle: Deutscher Wetterdienst.</span
      >
    </section>`}scene(r){let a=r.weather;if(!a.condition)return b;let u=a.temperature;return _`<div class="banner-scene">
      ${Cr(a.condition,Tn(Date.now(),r.radar.lat,r.radar.lon))}
      <div class="over">
        ${u==null?b:_`<span class="big">${u.toFixed(1).replace(".",",")} ${a.temperature_unit??"°C"}</span>`}
        <span class="cond">${$e(a.condition)}</span>
      </div>
    </div>`}hoursCard(r){let{lat:a,lon:u}=r.radar,f=Date.now(),c=r.hourly.map(T=>({h:T,ms:Date.parse(T.datetime)})).filter(({ms:T})=>T>f-36e5).slice(0,36),y={weather:c.some(({h:T})=>typeof T.apparent_temperature=="number")?"Temperatur, darunter gefühlt":"Temperatur",rain:c.some(({h:T})=>Mt(T.snowfall))?"Niederschlag in mm, Neuschnee in cm":"Niederschlag in mm und Wahrscheinlichkeit",wind:"Wind und Böen in km/h"},g=[];c.forEach(({h:T,ms:M},A)=>{let P=new Date(M);A>0&&P.getHours()===0&&g.push(_`<div class="h-day" role="listitem"><span>${vn(T.datetime).name}</span></div>`),g.push(this.hourCell(T,A===0?"Jetzt":`${P.getHours()} Uhr`,Tn(M+18e5,a,u)));let O=this.hourMode==="weather"?li(P,a,u):null;for(let[V,Ce]of[["rise","Aufgang"],["set","Untergang"]]){let Q=O?.[V];Q===void 0||Q<Math.max(M,f)||Q>=M+36e5||g.push(_`<div class="h" role="listitem">
          <span class="when">${Wt(new Date(Q).toISOString())}</span><span class="ic">${Er(V==="rise")}</span><span class="prob"></span>
          <span class="sunlabel">${Ce}</span>
        </div>`)}});let w=(T,M,A)=>_`<button aria-label=${M} aria-pressed=${this.hourMode===T} @click=${()=>this.hourMode=T}><ha-icon icon=${A}></ha-icon></button>`;return _`<section class="card">
      <div class="card-head">
        <div>
          <h2>Stündlich</h2>
          <span class="small">${y[this.hourMode]}</span>
        </div>
        <div class="modes" role="group" aria-label="Anzeige">
          ${w("weather","Wetter","mdi:weather-partly-cloudy")}${w("rain","Regen","mdi:water")}${w("wind","Wind","mdi:weather-windy")}
        </div>
      </div>
      ${g.length?_`<div class="hours" role="list" tabindex="0">${g}</div>`:_`<div class="empty">Die Wetterentität liefert keine stündliche Vorhersage.</div>`}
      ${r.rain.mmh===null||r.rain.mmh===void 0?b:_`<div class="radar-line"><ha-icon icon="mdi:radar"></ha-icon><span>${pn(r.rain,r.settings.rain_horizon)}</span></div>`}
    </section>`}hourCell(r,a,u){let f=r.precipitation_probability,c;if(this.hourMode==="rain")c=_`<span class="tube"><i style="height:${br(r.precipitation,2)}%"></i></span>
        <strong>${bn(r.precipitation)||"–"}</strong>${Mt(r.snowfall)?_`<span class="snow">${Mt(r.snowfall)} cm</span>`:b}<span class="prob">${typeof f=="number"?`${Math.round(f)} %`:""}</span>`;else if(this.hourMode==="wind"){let y=_r(r.wind_bearing);c=_`<span class="ic arrow">${y===null?b:_`<ha-icon icon="mdi:navigation" style="transform:rotate(${y}deg)"></ha-icon>`}</span>
        <strong>${typeof r.wind_speed=="number"?Math.round(r.wind_speed):"–"}</strong>
        <span class="muted">${typeof r.wind_gust_speed=="number"?Math.round(r.wind_gust_speed):""}</span>
        <span class="muted">${ze(r.wind_bearing)}</span>`}else c=_`<span class="ic" role="img" aria-label=${$e(r.condition)}>${$n(r.condition,u)}</span>
        <span class="prob">${typeof f=="number"&&f>=10?`${Math.round(f)} %`:""}</span>
        <strong>${yt(r.temperature)}</strong>
        ${typeof r.apparent_temperature=="number"?_`<span class="muted">${yt(r.apparent_temperature)}</span>`:b}`;return _`<div class="h" role="listitem"><span class="when">${a}</span>${c}</div>`}daysCard(r){return _`<section class="card">
      <h2>${r.daily.length>1?`Nächste ${r.daily.length} Tage`:"Nächste Tage"}</h2>
      ${r.daily.length?_`<div class="day-list">${r.daily.map(a=>this.dayRow(r,a))}</div>`:_`<div class="empty">Die Wetterentität liefert keine Tagesvorhersage.</div>`}
    </section>`}airCard(r){let a=r.air;if(!a?.now)return b;let{aqi:u,pm2_5:f,pm10:c,no2:y,o3:g}=a.now,w=typeof u=="number"?ai(u):null,T=[["Feinstaub PM2,5",f],["Feinstaub PM10",c],["Stickstoffdioxid",y],["Ozon",g]].filter(([,P])=>typeof P=="number"),M=a.days??[],A=(a.pollen??[]).filter(P=>P.levels.some(O=>O));return!w&&!a.pollen?b:_`<section class="card">
      <h2>Luft und Pollen</h2>
      ${w?_`<div class="air">
              <span class="aqi" style="--c:${w.color}">${Math.round(u)}</span>
              <div><div class="label">Luft ist ${w.label}</div><span class="small">Europäischer Index, je kleiner, desto besser</span></div>
            </div>
            <dl class="air-parts">${T.map(([P,O])=>_`<div><dt>${P}</dt><dd>${Math.round(O)} <small>µg/m³</small></dd></div>`)}</dl>`:b}
      <div class="air-table" role="table" aria-label="Luft und Pollen je Tag">
        <div role="row" class="air-row small"><span role="columnheader"></span>${M.map(P=>_`<span role="columnheader">${xn(P.datetime)}</span>`)}</div>
        ${M.some(P=>P.aqi!==null)?_`<div role="row" class="air-row"><span role="rowheader">Luft</span>${M.map(P=>P.aqi===null?_`<span role="cell">–</span>`:_`<span role="cell"><i style="background:${ai(P.aqi).color}"></i>${ai(P.aqi).label}</span>`)}</div>`:b}
        ${A.map(P=>_`<div role="row" class="air-row"><span role="rowheader">${P.name}</span>${P.levels.map(O=>O===null?_`<span role="cell">–</span>`:_`<span role="cell"><span class="lv" aria-hidden="true">${[1,2,3,4].map(V=>_`<b class=${V<=O?"on":""}></b>`)}</span>${wr[O]}</span>`)}</div>`)}
      </div>
      ${A.length?b:_`<span class="small">${a.pollen?"Kein nennenswerter Pollenflug in den nächsten Tagen.":"Zurzeit gibt es keine Pollenvorhersage, sie läuft nur in der Saison."}</span>`}
      <span class="small">Quelle: Copernicus Atmosphere Monitoring Service (CAMS) über Open-Meteo${A.length?", Stufen nach MeteoSchweiz":""}.</span>
    </section>`}dayRow(r,a){let u=yn(r.daily,a),f=xn(a.datetime),c=r.weather.temperature,y=f==="Heute"&&typeof c=="number"?yn(r.daily,{datetime:"",temperature:c,templow:c}):null,g=a.precipitation_probability,w=typeof a.wind_speed=="number"?`${Math.round(a.wind_speed)} km/h ${ze(a.wind_bearing)}`.trim():"",T=li(new Date(a.datetime),r.radar.lat,r.radar.lon),M=O=>Wt(new Date(O).toISOString()),A=O=>typeof O=="number"?`${Math.round(O)} %`:"",P=[["Wetter",$e(a.condition)],["Gefühlt",typeof a.apparent_temperature=="number"?typeof a.apparent_templow=="number"?`${yt(a.apparent_templow)} bis ${yt(a.apparent_temperature)}`:yt(a.apparent_temperature):""],["Neuschnee",Mt(a.snowfall)?`${Mt(a.snowfall)} cm`:""],["Böen",typeof a.wind_gust_speed=="number"?`bis ${Math.round(a.wind_gust_speed)} km/h`:""],["Regendauer",si(a.precipitation_duration)],["Luftfeuchte",A(a.humidity)],["Sonne",typeof a.sun_duration=="number"?si(a.sun_duration):""],["Taupunkt",typeof a.dew_point=="number"?yt(a.dew_point):""],["Luftdruck",typeof a.pressure=="number"?`${Math.round(a.pressure)} hPa`:""],["Bewölkung",A(a.cloud_coverage)],["Nebel",A(a.fog_probability)],["UV-Index",typeof a.uv_index=="number"?String(Math.round(a.uv_index)):""],["Sonnenaufgang",T?M(T.rise):""],["Sonnenuntergang",T?M(T.set):""]];return _`<details class="day">
      <summary>
        <span class="name">${f}</span>
        <span class="sky"
          ><span class="ic" role="img" aria-label=${$e(a.condition)}>${$n(a.condition)}</span
          ><span class="prob">${typeof g=="number"&&g>=10?`${Math.round(g)} %`:""}</span></span
        >
        <span class="low">${yt(a.templow)}</span>
        <span class="span-bar"
          >${u?_`<i
                style="left:${100-u.top-u.height}%;width:${u.height}%;background:linear-gradient(90deg,${wn(a.templow)},${wn(a.temperature)})"
              ></i>`:b}${y?_`<b style="left:${Math.min(Math.max(100-y.top-y.height/2,3),97)}%"></b>`:b}</span
        >
        <span class="high">${yt(a.temperature)}</span>
        <span class="extra">
          ${typeof a.precipitation=="number"?_`<span><ha-icon icon="mdi:water"></ha-icon>${bn(a.precipitation)} mm</span>`:b}
          ${Mt(a.snowfall)?_`<span class="snow"><ha-icon icon="mdi:snowflake"></ha-icon>${Mt(a.snowfall)} cm</span>`:b}
          ${w?_`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${w}</span>`:b}
          ${typeof a.sun_duration=="number"&&!Mt(a.snowfall)?_`<span><ha-icon icon="mdi:white-balance-sunny"></ha-icon>${si(a.sun_duration)}</span>`:b}
          <ha-icon class="chev" icon="mdi:chevron-down"></ha-icon>
        </span>
      </summary>
      <dl>
        ${P.filter(([,O])=>O).map(([O,V])=>_`<div><dt>${O}</dt><dd>${V}</dd></div>`)}
      </dl>
    </details>`}settingsView(r){let a=r.settings,u=Object.keys(this.hass?.states??{}).filter(c=>c.startsWith("weather.")&&c!=="weather.weather_center_home").sort(),f=r.layers.some(c=>ne(c.name)===ne(a.radar_layer));return _`<div class="stack">
      ${this.placesCard(a)}
      <section class="card">
        <h2>Zuhause</h2>
        <div class="grid2">
          <label class="field"
            >Quelle für Wetter und Vorhersage
            <select @change=${c=>{this.save({weather_entity:c.target.value})}}>
              <option value="" ?selected=${!a.weather_entity}>– keine –</option>
              <option value="open_meteo" ?selected=${a.weather_entity==="open_meteo"}>Open-Meteo (genau für deinen Standort)</option>
              ${u.map(c=>_`<option value=${c} ?selected=${c===a.weather_entity}>${this.hass?.states[c]?.attributes.friendly_name??c} (${c})</option>`)}
            </select></label
          >
          ${this.numField("Breitengrad",a.latitude,-90,90,c=>{this.save({latitude:c})})}
          ${this.numField("Längengrad",a.longitude,-180,180,c=>{this.save({longitude:c})})}
          ${this.numField("Kartenzoom (5–11)",a.map_zoom,5,11,c=>{this.save({map_zoom:Math.round(c)})})}
        </div>
        <span class="small">Standard ist der Standort aus den Home-Assistant-Einstellungen.</span>
      </section>
      <section class="card">
        <h2>Regenradar</h2>
        <div class="grid2">
          ${this.numField("Regen ab (mm/h)",a.rain_threshold,.01,5,c=>{this.save({rain_threshold:c})})}
          ${this.numField("„Regen erwartet“ innerhalb (Min.)",a.rain_horizon,10,120,c=>{this.save({rain_horizon:Math.round(c)})})}
        </div>
        ${this.toggle("Vorschau mitrechnen","Fragt auch die kommenden zwei Stunden ab (für „Regen in x Minuten“)",a.nowcast,c=>{this.save({nowcast:c})})}
        <div><button class="btn quiet" ?disabled=${this.busy} @click=${()=>{this.refresh()}}>Jetzt aktualisieren</button></div>
        <details class="adv">
          <summary>Erweitert</summary>
          <span class="small">Hier musst du normalerweise nichts ändern.</span>
          <div class="grid2">
            <label class="field"
              >Radar-Ebene des DWD
              <select @change=${c=>{this.save({radar_layer:c.target.value})}}>
                ${f?b:_`<option value=${a.radar_layer} selected>${ne(a.radar_layer)}</option>`}
                ${r.layers.map(c=>_`<option value=${c.name} ?selected=${ne(c.name)===ne(a.radar_layer)}>${Na[ne(c.name)]??c.title}</option>`)}
              </select></label
            >
            ${this.numField("Korrekturfaktor für Radarwerte",a.value_scale,.001,1e3,c=>{this.save({value_scale:c})})}
          </div>
        </details>
      </section>
      <section class="card">
        <h2>Warnungen</h2>
        <span class="small">Amtliche Warnungen des Deutschen Wetterdienstes, automatisch für die Koordinaten deines Zuhauses und deiner weiteren Orte.</span>
        <label class="field" style="max-width:320px"
          >Hinweis ab Stufe
          <select @change=${c=>{this.save({warn_min_level:Number(c.target.value)})}}>
            ${[1,2,3,4].map(c=>_`<option value=${c} ?selected=${c===a.warn_min_level}>${c} – ${fn[c]}</option>`)}
          </select>
        </label>
      </section>
      <section class="card">
        <h2>Hinweise</h2>
        ${this.toggle("Hinweise senden","Wetterwarnungen und Regen, immer mit Ort",a.notify,c=>{this.save({notify:c})})}
        ${this.targetsField(a)}
        ${this.toggle("Bei neuen Warnungen","Ab der oben gewählten Stufe",a.notify_warnings,c=>{this.save({notify_warnings:c})})}
        ${this.toggle("Wenn Regen kommt","Einmal, sobald Regen innerhalb des Zeitraums erwartet wird",a.notify_rain,c=>{this.save({notify_rain:c})})}
      </section>
    </div>`}targetsField(r){let a=Object.keys(this.hass?.services?.notify??{}).filter(c=>c.startsWith("mobile_app_")),u=[...new Set([...a,...r.notify_targets])].sort(),f=(c,y)=>{this.save({notify_targets:y?[...r.notify_targets,c]:r.notify_targets.filter(g=>g!==c)})};return _`<div class="targets">
      <span class="label">An diese Handys</span>
      ${u.length?u.map(c=>this.toggle(xr(c),a.includes(c)?"":"Nicht mehr gefunden. Wurde das Handy umbenannt?",r.notify_targets.includes(c),y=>f(c,y))):_`<span class="small">Kein Handy gefunden. Dafür muss die Home-Assistant-App auf dem Handy angemeldet sein.</span>`}
      ${r.notify_targets.length?_`${this.toggle("Nur für den aktuellen Standort","Jedes Handy bekommt Hinweise für den Ort, an dem es gerade ist. Ausgeschaltet gelten sie immer für dein Zuhause.",r.follow_phone,c=>{this.save({follow_phone:c})})}
            ${this.toggle("Nachtruhe von 22 bis 7 Uhr","Warnungen ab Stufe 3 kommen trotzdem sofort",r.quiet_night,c=>{this.save({quiet_night:c})})}
            <div><button class="btn" @click=${()=>{this.testPush()}}>Test senden</button></div>`:_`<span class="small">Ohne Auswahl laufen Hinweise über die Benachrichtigungs-Zentrale, falls installiert, sonst als Meldung in Home Assistant.</span>`}
    </div>`}async testPush(){let r=await this.call({type:"weather_center/test_push"});if(!r)return;let a=this.data?.settings.notify_targets.length??0;this.say(r.sent===a?"Test gesendet":`Test nur an ${r.sent} von ${a} Handys gesendet`)}placesCard(r){return _`<section class="card">
      <h2>Weitere Orte</h2>
      <span class="small">Oben in Wetter und Radar umschaltbar. Sensoren gelten weiter nur für dein Zuhause.</span>
      ${r.places.map(a=>_`<div class="place-row">
          <span class="txt"><span class="label">${a.name}</span><span class="small">${a.region}</span></span>
          <button class="icon-btn" aria-label="${a.name} entfernen" @click=${()=>{this.save({places:r.places.filter(u=>u.id!==a.id)},`${a.name} entfernt`)}}>
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>`)}
      ${r.places.length>=12?_`<div class="empty">Mehr als 12 Orte gehen nicht. Entferne zuerst einen.</div>`:_`<div class="row2">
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
      ${this.found===null?b:this.found.length?_`<div class="cells">
              ${this.found.map(a=>_`<button class="cell" @click=${()=>{this.addPlace(a)}}><span>${a.name}</span><span class="small">${a.region}</span></button>`)}
            </div>`:_`<div class="empty">Nichts gefunden.</div>`}
    </section>`}async searchPlaces(){let r=await this.call({type:"weather_center/find_place",query:this.placeQuery});r&&(this.found=r.places)}async addPlace(r){this.found=null,this.placeQuery="",await this.save({places:[...this.data?.settings.places??[],{...r,id:""}]},`${r.name} gespeichert`)}numField(r,a,u,f,c){return _`<label class="field"
      >${r}
      <input
        type="text"
        inputmode="decimal"
        .value=${String(a)}
        @change=${y=>{let g=y.target,w=yr(g.value,u,f,a);g.value=String(w),w!==a&&c(w)}}
    /></label>`}toggle(r,a,u,f){return _`<button class="switch" role="switch" aria-checked=${u} @click=${()=>f(!u)}>
      <span class="track"></span>
      <span class="txt"><span class="label">${r}</span><span class="small">${a}</span></span>
    </button>`}};U.styles=[ei(cr),Tr,Or,Ar],Y([Me({attribute:!1})],U.prototype,"hass",2),Y([Me({type:Boolean})],U.prototype,"narrow",2),Y([tt()],U.prototype,"data",2),Y([tt()],U.prototype,"tab",2),Y([tt()],U.prototype,"toast",2),Y([tt()],U.prototype,"error",2),Y([tt()],U.prototype,"frameIndex",2),Y([tt()],U.prototype,"playing",2),Y([tt()],U.prototype,"opacity",2),Y([tt()],U.prototype,"busy",2),Y([tt()],U.prototype,"hourMode",2),Y([tt()],U.prototype,"source",2),Y([tt()],U.prototype,"speed",2),Y([tt()],U.prototype,"place",2),Y([tt()],U.prototype,"loadingPlace",2),Y([tt()],U.prototype,"found",2),Y([tt()],U.prototype,"placeQuery",2),U=Y([ur("weather-center-panel")],U);export{U as WeatherCenterPanel};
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
