(function(){const f=document.createElement("link").relList;if(f&&f.supports&&f.supports("modulepreload"))return;for(const N of document.querySelectorAll('link[rel="modulepreload"]'))d(N);new MutationObserver(N=>{for(const L of N)if(L.type==="childList")for(const I of L.addedNodes)I.tagName==="LINK"&&I.rel==="modulepreload"&&d(I)}).observe(document,{childList:!0,subtree:!0});function m(N){const L={};return N.integrity&&(L.integrity=N.integrity),N.referrerPolicy&&(L.referrerPolicy=N.referrerPolicy),N.crossOrigin==="use-credentials"?L.credentials="include":N.crossOrigin==="anonymous"?L.credentials="omit":L.credentials="same-origin",L}function d(N){if(N.ep)return;N.ep=!0;const L=m(N);fetch(N.href,L)}})();var Gm=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function fx(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var tc={exports:{}},qi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vm;function px(){if(Vm)return qi;Vm=1;var o=Symbol.for("react.transitional.element"),f=Symbol.for("react.fragment");function m(d,N,L){var I=null;if(L!==void 0&&(I=""+L),N.key!==void 0&&(I=""+N.key),"key"in N){L={};for(var v in N)v!=="key"&&(L[v]=N[v])}else L=N;return N=L.ref,{$$typeof:o,type:d,key:I,ref:N!==void 0?N:null,props:L}}return qi.Fragment=f,qi.jsx=m,qi.jsxs=m,qi}var Ym;function mx(){return Ym||(Ym=1,tc.exports=px()),tc.exports}var s=mx(),nc={exports:{}},_e={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qm;function gx(){if(Qm)return _e;Qm=1;var o=Symbol.for("react.transitional.element"),f=Symbol.for("react.portal"),m=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),N=Symbol.for("react.profiler"),L=Symbol.for("react.consumer"),I=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),R=Symbol.for("react.suspense"),ae=Symbol.for("react.memo"),J=Symbol.for("react.lazy"),T=Symbol.for("react.activity"),A=Symbol.for("react.view_transition"),de=Symbol.iterator;function me(u){return u===null||typeof u!="object"?null:(u=de&&u[de]||u["@@iterator"],typeof u=="function"?u:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},z=Object.assign,ee={};function j(u,x,C){this.props=u,this.context=x,this.refs=ee,this.updater=C||y}j.prototype.isReactComponent={},j.prototype.setState=function(u,x){if(typeof u!="object"&&typeof u!="function"&&u!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,u,x,"setState")},j.prototype.forceUpdate=function(u){this.updater.enqueueForceUpdate(this,u,"forceUpdate")};function b(){}b.prototype=j.prototype;function q(u,x,C){this.props=u,this.context=x,this.refs=ee,this.updater=C||y}var B=q.prototype=new b;B.constructor=q,z(B,j.prototype),B.isPureReactComponent=!0;var F=Array.isArray;function G(){}var ne={H:null,A:null,T:null,S:null},X=Object.prototype.hasOwnProperty;function xe(u,x,C){var S=C.ref;return{$$typeof:o,type:u,key:x,ref:S!==void 0?S:null,props:C}}function ke(u,x){return xe(u.type,x,u.props)}function Ce(u){return typeof u=="object"&&u!==null&&u.$$typeof===o}function Je(u){var x={"=":"=0",":":"=2"};return"$"+u.replace(/[=:]/g,function(C){return x[C]})}var Re=/\/+/g;function Oe(u,x){return typeof u=="object"&&u!==null&&u.key!=null?Je(""+u.key):x.toString(36)}function $(u){switch(u.status){case"fulfilled":return u.value;case"rejected":throw u.reason;default:switch(typeof u.status=="string"?u.then(G,G):(u.status="pending",u.then(function(x){u.status==="pending"&&(u.status="fulfilled",u.value=x)},function(x){u.status==="pending"&&(u.status="rejected",u.reason=x)})),u.status){case"fulfilled":return u.value;case"rejected":throw u.reason}}throw u}function fe(u,x,C,S,Z){var W=typeof u;(W==="undefined"||W==="boolean")&&(u=null);var P=!1;if(u===null)P=!0;else switch(W){case"bigint":case"string":case"number":P=!0;break;case"object":switch(u.$$typeof){case o:case f:P=!0;break;case J:return P=u._init,fe(P(u._payload),x,C,S,Z)}}if(P)return Z=Z(u),P=S===""?"."+Oe(u,0):S,F(Z)?(C="",P!=null&&(C=P.replace(Re,"$&/")+"/"),fe(Z,x,C,"",function(oe){return oe})):Z!=null&&(Ce(Z)&&(Z=ke(Z,C+(Z.key==null||u&&u.key===Z.key?"":(""+Z.key).replace(Re,"$&/")+"/")+P)),x.push(Z)),1;P=0;var Y=S===""?".":S+":";if(F(u))for(var Q=0;Q<u.length;Q++)S=u[Q],W=Y+Oe(S,Q),P+=fe(S,x,C,W,Z);else if(Q=me(u),typeof Q=="function")for(u=Q.call(u),Q=0;!(S=u.next()).done;)S=S.value,W=Y+Oe(S,Q++),P+=fe(S,x,C,W,Z);else if(W==="object"){if(typeof u.then=="function")return fe($(u),x,C,S,Z);throw x=String(u),Error("Objects are not valid as a React child (found: "+(x==="[object Object]"?"object with keys {"+Object.keys(u).join(", ")+"}":x)+"). If you meant to render a collection of children, use an array instead.")}return P}function se(u,x,C){if(u==null)return u;var S=[],Z=0;return fe(u,S,"","",function(W){return x.call(C,W,Z++)}),S}function ye(u){if(u._status===-1){var x=u._result,C=x();C.then(function(S){(u._status===0||u._status===-1)&&(u._status=1,u._result=S,C.status===void 0&&(C.status="fulfilled",C.value=S))},function(S){(u._status===0||u._status===-1)&&(u._status=2,u._result=S,C.status===void 0&&(C.status="rejected",C.reason=S))}),u._status===-1&&(u._status=0,u._result=C)}if(u._status===1)return u._result.default;throw u._result}var _=typeof reportError=="function"?reportError:function(u){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var x=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof u=="object"&&u!==null&&typeof u.message=="string"?String(u.message):String(u),error:u});if(!window.dispatchEvent(x))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",u);return}console.error(u)};function h(u){var x=ne.T,C={};C.types=x!==null?x.types:null,ne.T=C;try{var S=u(),Z=ne.S;Z!==null&&Z(C,S),typeof S=="object"&&S!==null&&typeof S.then=="function"&&S.then(G,_)}catch(W){_(W)}finally{x!==null&&C.types!==null&&(x.types=C.types),ne.T=x}}function U(u){var x=ne.T;if(x!==null){var C=x.types;C===null?x.types=[u]:C.indexOf(u)===-1&&C.push(u)}else h(U.bind(null,u))}var le={map:se,forEach:function(u,x,C){se(u,function(){x.apply(this,arguments)},C)},count:function(u){var x=0;return se(u,function(){x++}),x},toArray:function(u){return se(u,function(x){return x})||[]},only:function(u){if(!Ce(u))throw Error("React.Children.only expected to receive a single React element child.");return u}};return _e.Activity=T,_e.Children=le,_e.Component=j,_e.Fragment=m,_e.Profiler=N,_e.PureComponent=q,_e.StrictMode=d,_e.Suspense=R,_e.ViewTransition=A,_e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ne,_e.__COMPILER_RUNTIME={__proto__:null,c:function(u){return ne.H.useMemoCache(u)}},_e.addTransitionType=U,_e.cache=function(u){return function(){return u.apply(null,arguments)}},_e.cacheSignal=function(){return null},_e.cloneElement=function(u,x,C){if(u==null)throw Error("The argument must be a React element, but you passed "+u+".");var S=z({},u.props),Z=u.key;if(x!=null)for(W in x.key!==void 0&&(Z=""+x.key),x)!X.call(x,W)||W==="key"||W==="__self"||W==="__source"||W==="ref"&&x.ref===void 0||(S[W]=x[W]);var W=arguments.length-2;if(W===1)S.children=C;else if(1<W){for(var P=Array(W),Y=0;Y<W;Y++)P[Y]=arguments[Y+2];S.children=P}return xe(u.type,Z,S)},_e.createContext=function(u){return u={$$typeof:I,_currentValue:u,_currentValue2:u,_threadCount:0,Provider:null,Consumer:null},u.Provider=u,u.Consumer={$$typeof:L,_context:u},u},_e.createElement=function(u,x,C){var S,Z={},W=null;if(x!=null)for(S in x.key!==void 0&&(W=""+x.key),x)X.call(x,S)&&S!=="key"&&S!=="__self"&&S!=="__source"&&(Z[S]=x[S]);var P=arguments.length-2;if(P===1)Z.children=C;else if(1<P){for(var Y=Array(P),Q=0;Q<P;Q++)Y[Q]=arguments[Q+2];Z.children=Y}if(u&&u.defaultProps)for(S in P=u.defaultProps,P)Z[S]===void 0&&(Z[S]=P[S]);return xe(u,W,Z)},_e.createRef=function(){return{current:null}},_e.forwardRef=function(u){return{$$typeof:v,render:u}},_e.isValidElement=Ce,_e.lazy=function(u){return{$$typeof:J,_payload:{_status:-1,_result:u},_init:ye}},_e.memo=function(u,x){return{$$typeof:ae,type:u,compare:x===void 0?null:x}},_e.startTransition=h,_e.unstable_useCacheRefresh=function(){return ne.H.useCacheRefresh()},_e.use=function(u){return ne.H.use(u)},_e.useActionState=function(u,x,C){return ne.H.useActionState(u,x,C)},_e.useCallback=function(u,x){return ne.H.useCallback(u,x)},_e.useContext=function(u){return ne.H.useContext(u)},_e.useDebugValue=function(){},_e.useDeferredValue=function(u,x){return ne.H.useDeferredValue(u,x)},_e.useEffect=function(u,x){return ne.H.useEffect(u,x)},_e.useEffectEvent=function(u){return ne.H.useEffectEvent(u)},_e.useId=function(){return ne.H.useId()},_e.useImperativeHandle=function(u,x,C){return ne.H.useImperativeHandle(u,x,C)},_e.useInsertionEffect=function(u,x){return ne.H.useInsertionEffect(u,x)},_e.useLayoutEffect=function(u,x){return ne.H.useLayoutEffect(u,x)},_e.useMemo=function(u,x){return ne.H.useMemo(u,x)},_e.useOptimistic=function(u,x){return ne.H.useOptimistic(u,x)},_e.useReducer=function(u,x,C){return ne.H.useReducer(u,x,C)},_e.useRef=function(u){return ne.H.useRef(u)},_e.useState=function(u){return ne.H.useState(u)},_e.useSyncExternalStore=function(u,x,C){return ne.H.useSyncExternalStore(u,x,C)},_e.useTransition=function(){return ne.H.useTransition()},_e.version="19.3.1",_e}var Xm;function mc(){return Xm||(Xm=1,nc.exports=gx()),nc.exports}var te=mc(),ac={exports:{}},Ui={},lc={exports:{}},ic={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zm;function hx(){return Zm||(Zm=1,(function(o){function f($,fe){var se=$.length;$.push(fe);e:for(;0<se;){var ye=se-1>>>1,_=$[ye];if(0<N(_,fe))$[ye]=fe,$[se]=_,se=ye;else break e}}function m($){return $.length===0?null:$[0]}function d($){if($.length===0)return null;var fe=$[0],se=$.pop();if(se!==fe){$[0]=se;e:for(var ye=0,_=$.length,h=_>>>1;ye<h;){var U=2*(ye+1)-1,le=$[U],u=U+1,x=$[u];if(0>N(le,se))u<_&&0>N(x,le)?($[ye]=x,$[u]=se,ye=u):($[ye]=le,$[U]=se,ye=U);else if(u<_&&0>N(x,se))$[ye]=x,$[u]=se,ye=u;else break e}}return fe}function N($,fe){var se=$.sortIndex-fe.sortIndex;return se!==0?se:$.id-fe.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var L=performance;o.unstable_now=function(){return L.now()}}else{var I=Date,v=I.now();o.unstable_now=function(){return I.now()-v}}var R=[],ae=[],J=1,T=null,A=3,de=!1,me=!1,y=!1,z=!1,ee=typeof setTimeout=="function"?setTimeout:null,j=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;function q($){for(var fe=m(ae);fe!==null;){if(fe.callback===null)d(ae);else if(fe.startTime<=$)d(ae),fe.sortIndex=fe.expirationTime,f(R,fe);else break;fe=m(ae)}}function B($){if(y=!1,q($),!me)if(m(R)!==null)me=!0,F||(F=!0,Ce());else{var fe=m(ae);fe!==null&&Oe(B,fe.startTime-$)}}var F=!1,G=-1,ne=5,X=-1;function xe(){return z?!0:!(o.unstable_now()-X<ne)}function ke(){if(z=!1,F){var $=o.unstable_now();X=$;var fe=!0;try{e:{me=!1,y&&(y=!1,j(G),G=-1),de=!0;var se=A;try{t:{for(q($),T=m(R);T!==null&&!(T.expirationTime>$&&xe());){var ye=T.callback;if(typeof ye=="function"){T.callback=null,A=T.priorityLevel;var _=ye(T.expirationTime<=$);if($=o.unstable_now(),typeof _=="function"){T.callback=_,q($),fe=!0;break t}T===m(R)&&d(R),q($)}else d(R);T=m(R)}if(T!==null)fe=!0;else{var h=m(ae);h!==null&&Oe(B,h.startTime-$),fe=!1}}break e}finally{T=null,A=se,de=!1}fe=void 0}}finally{fe?Ce():F=!1}}}var Ce;if(typeof b=="function")Ce=function(){b(ke)};else if(typeof MessageChannel<"u"){var Je=new MessageChannel,Re=Je.port2;Je.port1.onmessage=ke,Ce=function(){Re.postMessage(null)}}else Ce=function(){ee(ke,0)};function Oe($,fe){G=ee(function(){$(o.unstable_now())},fe)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function($){$.callback=null},o.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ne=0<$?Math.floor(1e3/$):5},o.unstable_getCurrentPriorityLevel=function(){return A},o.unstable_next=function($){switch(A){case 1:case 2:case 3:var fe=3;break;default:fe=A}var se=A;A=fe;try{return $()}finally{A=se}},o.unstable_requestPaint=function(){z=!0},o.unstable_runWithPriority=function($,fe){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var se=A;A=$;try{return fe()}finally{A=se}},o.unstable_scheduleCallback=function($,fe,se){var ye=o.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?ye+se:ye):se=ye,$){case 1:var _=-1;break;case 2:_=250;break;case 5:_=1073741823;break;case 4:_=1e4;break;default:_=5e3}return _=se+_,$={id:J++,callback:fe,priorityLevel:$,startTime:se,expirationTime:_,sortIndex:-1},se>ye?($.sortIndex=se,f(ae,$),m(R)===null&&$===m(ae)&&(y?(j(G),G=-1):y=!0,Oe(B,se-ye))):($.sortIndex=_,f(R,$),me||de||(me=!0,F||(F=!0,Ce()))),$},o.unstable_shouldYield=xe,o.unstable_wrapCallback=function($){var fe=A;return function(){var se=A;A=fe;try{return $.apply(this,arguments)}finally{A=se}}}})(ic)),ic}var Km;function xx(){return Km||(Km=1,lc.exports=hx()),lc.exports}var sc={exports:{}},vt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jm;function yx(){if(Jm)return vt;Jm=1;var o=mc();function f(J){var T="https://react.dev/errors/"+J;if(1<arguments.length){T+="?args[]="+encodeURIComponent(arguments[1]);for(var A=2;A<arguments.length;A++)T+="&args[]="+encodeURIComponent(arguments[A])}return"Minified React error #"+J+"; visit "+T+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function m(){}var d={d:{f:m,r:function(){throw Error(f(522))},D:m,C:m,L:m,m,X:m,S:m,M:m},p:0,findDOMNode:null},N=Symbol.for("react.portal"),L=Symbol.for("react.recoverable"),I=Symbol.for("react.optimistic_key");function v(J,T,A){var de=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:de==null?null:de===I?I:""+de,children:J,containerInfo:T,implementation:A}}var R=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ae(J,T){if(J==="font")return"";if(typeof T=="string")return T==="use-credentials"?T:""}return vt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,vt.browser=function(J){return{$$typeof:L,_reason:J}},vt.createPortal=function(J,T){var A=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!T||T.nodeType!==1&&T.nodeType!==9&&T.nodeType!==11)throw Error(f(299));return v(J,T,null,A)},vt.flushSync=function(J){var T=R.T,A=d.p;try{if(R.T=null,d.p=2,J)return J()}finally{R.T=T,d.p=A,d.d.f()}},vt.preconnect=function(J,T){typeof J=="string"&&(T?(T=T.crossOrigin,T=typeof T=="string"?T==="use-credentials"?T:"":void 0):T=null,d.d.C(J,T))},vt.prefetchDNS=function(J){typeof J=="string"&&d.d.D(J)},vt.preinit=function(J,T){if(typeof J=="string"&&T&&typeof T.as=="string"){var A=T.as,de=ae(A,T.crossOrigin),me=typeof T.integrity=="string"?T.integrity:void 0,y=typeof T.fetchPriority=="string"?T.fetchPriority:void 0;A==="style"?d.d.S(J,typeof T.precedence=="string"?T.precedence:void 0,{crossOrigin:de,integrity:me,fetchPriority:y}):A==="script"&&d.d.X(J,{crossOrigin:de,integrity:me,fetchPriority:y,nonce:typeof T.nonce=="string"?T.nonce:void 0})}},vt.preinitModule=function(J,T){if(typeof J=="string")if(typeof T=="object"&&T!==null){if(T.as==null||T.as==="script"){var A=ae(T.as,T.crossOrigin);d.d.M(J,{crossOrigin:A,integrity:typeof T.integrity=="string"?T.integrity:void 0,nonce:typeof T.nonce=="string"?T.nonce:void 0,fetchPriority:typeof T.fetchPriority=="string"?T.fetchPriority:void 0})}}else T==null&&d.d.M(J)},vt.preload=function(J,T){if(typeof J=="string"&&typeof T=="object"&&T!==null&&typeof T.as=="string"){var A=T.as,de=ae(A,T.crossOrigin);d.d.L(J,A,{crossOrigin:de,integrity:typeof T.integrity=="string"?T.integrity:void 0,nonce:typeof T.nonce=="string"?T.nonce:void 0,type:typeof T.type=="string"?T.type:void 0,fetchPriority:typeof T.fetchPriority=="string"?T.fetchPriority:void 0,referrerPolicy:typeof T.referrerPolicy=="string"?T.referrerPolicy:void 0,imageSrcSet:typeof T.imageSrcSet=="string"?T.imageSrcSet:void 0,imageSizes:typeof T.imageSizes=="string"?T.imageSizes:void 0,media:typeof T.media=="string"?T.media:void 0})}},vt.preloadModule=function(J,T){if(typeof J=="string")if(T){var A=ae(T.as,T.crossOrigin);d.d.m(J,{as:typeof T.as=="string"&&T.as!=="script"?T.as:void 0,crossOrigin:A,integrity:typeof T.integrity=="string"?T.integrity:void 0,nonce:typeof T.nonce=="string"?T.nonce:void 0,fetchPriority:typeof T.fetchPriority=="string"?T.fetchPriority:void 0})}else d.d.m(J)},vt.requestFormReset=function(J){d.d.r(J)},vt.unstable_batchedUpdates=function(J,T){return J(T)},vt.useFormState=function(J,T,A){return R.H.useFormState(J,T,A)},vt.useFormStatus=function(){return R.H.useHostTransitionStatus()},vt.version="19.3.1",vt}var Im;function bx(){if(Im)return sc.exports;Im=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(f){console.error(f)}}return o(),sc.exports=yx(),sc.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $m;function wx(){if($m)return Ui;$m=1;var o=xx(),f=mc(),m=bx();function d(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function N(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function L(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function I(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function v(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function R(e){if(L(e)!==e)throw Error(d(188))}function ae(e){var t=e.alternate;if(!t){if(t=L(e),t===null)throw Error(d(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return R(l),e;if(i===a)return R(l),t;i=i.sibling}throw Error(d(188))}if(n.return!==a.return)n=l,a=i;else{for(var r=!1,c=l.child;c;){if(c===n){r=!0,n=l,a=i;break}if(c===a){r=!0,a=l,n=i;break}c=c.sibling}if(!r){for(c=i.child;c;){if(c===n){r=!0,n=i,a=l;break}if(c===a){r=!0,a=i,n=l;break}c=c.sibling}if(!r)throw Error(d(189))}}if(n.alternate!==a)throw Error(d(190))}if(n.tag!==3)throw Error(d(188));return n.stateNode.current===n?e:t}function J(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=J(e),t!==null)return t;e=e.sibling}return null}function T(e,t,n,a,l,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,l,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&T(e.child,t,n,a,l,i))return!0;e=e.sibling}return!1}function A(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function de(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function me(e){var t=[null,null],n=A(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,a))return!0;n=n.sibling}return!1}function z(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(d(559))}}var ee=null,j=null;function b(e,t,n){return e===n?!0:e===t?(ee=e,!0):!1}function q(e,t,n){return e===n?(j=e,!1):e===t?(j!==null&&(ee=e),!0):!1}function B(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function F(e,t,n){for(var a=0,l=e;l;l=n(l))a++;l=0;for(var i=t;i;i=n(i))l++;for(;0<a-l;)e=n(e),a--;for(;0<l-a;)t=n(t),l--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var G=Object.assign,ne=Symbol.for("react.element"),X=Symbol.for("react.transitional.element"),xe=Symbol.for("react.portal"),ke=Symbol.for("react.fragment"),Ce=Symbol.for("react.strict_mode"),Je=Symbol.for("react.profiler"),Re=Symbol.for("react.consumer"),Oe=Symbol.for("react.context"),$=Symbol.for("react.forward_ref"),fe=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),ye=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),h=Symbol.for("react.activity"),U=Symbol.for("react.legacy_hidden"),le=Symbol.for("react.memo_cache_sentinel"),u=Symbol.for("react.view_transition"),x=Symbol.for("react.recoverable"),C=Symbol.iterator;function S(e){return e===null||typeof e!="object"?null:(e=C&&e[C]||e["@@iterator"],typeof e=="function"?e:null)}var Z=Symbol.for("react.client.reference");function W(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Z?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ke:return"Fragment";case Je:return"Profiler";case Ce:return"StrictMode";case fe:return"Suspense";case se:return"SuspenseList";case h:return"Activity";case u:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case xe:return"Portal";case Oe:return e.displayName||"Context";case Re:return(e._context.displayName||"Context")+".Consumer";case $:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ye:return t=e.displayName||null,t!==null?t:W(e.type)||"Memo";case _:t=e._payload,e=e._init;try{return W(e(t))}catch{}}return null}var P=Array.isArray,Y=f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=m.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},ge=[],Te=-1;function Se(e){return{current:e}}function Ee(e){0>Te||(e.current=ge[Te],ge[Te]=null,Te--)}function ve(e,t){Te++,ge[Te]=e.current,e.current=t}var Ve=Se(null),lt=Se(null),Ct=Se(null),En=Se(null);function Qn(e,t){switch(ve(Ct,t),ve(lt,e),ve(Ve,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?$p(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=$p(t),e=Pp(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ee(Ve),ve(Ve,e)}function nn(){Ee(Ve),Ee(lt),Ee(Ct)}function Xn(e){var t=e.memoizedState;t!==null&&(Rl._currentValue=t.memoizedState,ve(En,e)),t=Ve.current;var n=Pp(t,e.type);t!==n&&(ve(lt,e),ve(Ve,n))}function Tn(e){lt.current===e&&(Ee(Ve),Ee(lt)),En.current===e&&(Ee(En),Rl._currentValue=oe)}var ka,Sn;function Et(e){if(ka===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);ka=t&&t[1]||"",Sn=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ka+e+Sn}var Nn=!1;function cn(e,t){if(!e||Nn)return"";Nn=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var V=function(){throw Error()};if(Object.defineProperty(V.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(V,[])}catch(ie){var w=ie}Reflect.construct(e,[],V)}else{try{V.call()}catch(ie){w=ie}V=!1;try{var O=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),V=!0,new e}finally{V&&(O!==void 0?Object.defineProperty(e.prototype,"props",O):delete e.prototype.props)}}}else{try{throw Error()}catch(ie){w=ie}(V=e())&&typeof V.catch=="function"&&V.catch(function(){})}}catch(ie){if(ie&&w&&typeof ie.stack=="string")return[ie.stack,w.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),r=i[0],c=i[1];if(r&&c){var p=r.split(`
`),E=c.split(`
`);for(l=a=0;a<p.length&&!p[a].includes("DetermineComponentFrameRoot");)a++;for(;l<E.length&&!E[l].includes("DetermineComponentFrameRoot");)l++;if(a===p.length||l===E.length)for(a=p.length-1,l=E.length-1;1<=a&&0<=l&&p[a]!==E[l];)l--;for(;1<=a&&0<=l;a--,l--)if(p[a]!==E[l]){if(a!==1||l!==1)do if(a--,l--,0>l||p[a]!==E[l]){var M=`
`+p[a].replace(" at new "," at ");return e.displayName&&M.includes("<anonymous>")&&(M=M.replace("<anonymous>",e.displayName)),M}while(1<=a&&0<=l);break}}}finally{Nn=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Et(n):""}function Ea(e,t){switch(e.tag){case 26:case 27:case 5:return Et(e.type);case 16:return Et("Lazy");case 13:return e.child!==t&&t!==null?Et("Suspense Fallback"):Et("Suspense");case 19:return Et("SuspenseList");case 0:case 15:return cn(e.type,!1);case 11:return cn(e.type.render,!1);case 1:return cn(e.type,!0);case 31:return Et("Activity");case 30:return Et("ViewTransition");default:return""}}function Ta(e){try{var t="",n=null;do t+=Ea(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Ia=Object.prototype.hasOwnProperty,Ql=o.unstable_scheduleCallback,Xl=o.unstable_cancelCallback,$a=o.unstable_shouldYield,Zn=o.unstable_requestPaint,it=o.unstable_now,K=o.unstable_getCurrentPriorityLevel,re=o.unstable_ImmediatePriority,je=o.unstable_UserBlockingPriority,Ue=o.unstable_NormalPriority,Ie=o.unstable_LowPriority,Ft=o.unstable_IdlePriority,dn=o.log,_t=o.unstable_setDisableYieldValue,Sa=null,Tt=null;function Kn(e){if(typeof dn=="function"&&_t(e),Tt&&typeof Tt.setStrictMode=="function")try{Tt.setStrictMode(Sa,e)}catch{}}var Rt=Math.clz32?Math.clz32:Tg,kg=Math.log,Eg=Math.LN2;function Tg(e){return e>>>=0,e===0?32:31-(kg(e)/Eg|0)|0}var Ki=256,Ji=262144,Ii=4194304;function Na(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function $i(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,i=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?l=Na(a):(r&=c,r!==0?l=Na(r):n||(n=c&~e,n!==0&&(l=Na(n))))):(c=a&~i,c!==0?l=Na(c):r!==0?l=Na(r):n||(n=a&~e,n!==0&&(l=Na(n)))),l===0?0:t!==0&&t!==l&&(t&i)===0&&(i=l&-l,n=t&-t,i>=n||i===32&&(n&4194048)!==0)?t:l}function Zl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function _c(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Rt(n),l=1<<a;t|=e[a],n&=~l}return t}function Sg(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function kc(){var e=Ii;return Ii<<=1,(Ii&62914560)===0&&(Ii=4194304),e}function Nr(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Kl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ng(e,t,n,a,l,i){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var c=e.entanglements,p=e.expirationTimes,E=e.hiddenUpdates;for(n=r&~n;0<n;){var M=31-Rt(n),V=1<<M;c[M]=0,p[M]=-1;var w=E[M];if(w!==null)for(E[M]=null,M=0;M<w.length;M++){var O=w[M];O!==null&&(O.lane&=-536870913)}n&=~V}a!==0&&Ec(e,a,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(r&~t))}function Ec(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Rt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function Tc(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Rt(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function Sc(e,t){var n=t&-t;return n=(n&42)!==0?1:Ar(n),(n&(e.suspendedLanes|t))!==0?0:n}function Ar(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function jr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Nc(){var e=Q.p;return e!==0?e:(e=window.event,e===void 0?32:zm(e.type))}function Ac(e,t){var n=Q.p;try{return Q.p=e,t()}finally{Q.p=n}}var An=Math.random().toString(36).slice(2),gt="__reactFiber$"+An,Dt="__reactProps$"+An,Pa="__reactContainer$"+An,jc="__reactEvents$"+An,Ag="__reactListeners$"+An,jg="__reactHandles$"+An,Cc="__reactResources$"+An,Jl="__reactMarker$"+An,Pi="__reactLoad$"+An;function Wi(e){delete e[gt],delete e[Dt],delete e[Ag],delete e[jg]}function Aa(e){var t;if(t=e[gt])return t;for(var n=e.parentNode;n;){if(t=n[Pa]||n[gt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=gm(e);e!==null;){if(n=e[gt])return n;e=gm(e)}return t}e=n,n=e.parentNode}return null}function Wa(e){if(e=e[gt]||e[Pa]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Il(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(d(33))}function el(e){var t=e[Cc];return t||(t=e[Cc]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function dt(e){e[Jl]=!0}function Dc(e){e[Pi]=void 0}var Oc=new Set,Mc={};function ja(e,t){tl(e,t),tl(e+"Capture",t)}function tl(e,t){for(Mc[e]=t,e=0;e<t.length;e++)Oc.add(t[e])}var Cg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Bc={},zc={};function Dg(e){return Ia.call(zc,e)?!0:Ia.call(Bc,e)?!1:Cg.test(e)?zc[e]=!0:(Bc[e]=!0,!1)}var qe=!1;function Lc(){var e=qe;return qe=!1,e}function es(e,t,n){if(Dg(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function ts(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function jn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function qt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Fc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Og(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(r){n=""+r,i.call(this,r)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Cr(e){if(!e._valueTracker){var t=Fc(e)?"checked":"value";e._valueTracker=Og(e,t,""+e[t])}}function Rc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Fc(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var Mg=/[\n"\\]/g;function Zt(e){return e.replace(Mg,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Dr(e,t,n,a,l,i,r,c){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+qt(t)):e.value!==""+qt(t)&&(e.value=""+qt(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?Or(e,qt(e.value)):Or(e,qt(t)):n!=null?Or(e,qt(n)):a!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+qt(c):e.removeAttribute("name")}function qc(e,t,n,a,l,i,r,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){Cr(e);return}n=n!=null?""+qt(n):"",t=t!=null?""+qt(t):n,c||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=c?e.checked:!!a,e.defaultChecked=!!a,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Cr(e)}function Or(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function nl(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+qt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Uc(e,t,n){if(t!=null&&(t=""+qt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+qt(n):""}function Hc(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(d(92));if(P(a)){if(1<a.length)throw Error(d(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=qt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),Cr(e)}function al(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Bg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Gc(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||Bg.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Vc(e,t,n){if(t!=null&&typeof t!="object")throw Error(d(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",qe=!0);for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&(Gc(e,l,a),qe=!0)}else for(var i in t)t.hasOwnProperty(i)&&Gc(e,i,t[i])}function Mr(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var zg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Lg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ns(e){return Lg.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function fn(){}var Br=null;function zr(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ll=null,il=null;function Yc(e){var t=Wa(e);if(t&&(e=t.stateNode)){var n=e[Dt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Dr(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Zt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[Dt]||null;if(!l)throw Error(d(90));Dr(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&Rc(a)}break e;case"textarea":Uc(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&nl(e,!!n.multiple,t,!1)}}}var Lr=!1;function Qc(e,t,n){if(Lr)return e(t,n);Lr=!0;try{var a=e(t);return a}finally{if(Lr=!1,(ll!==null||il!==null)&&(nr(),ll&&(t=ll,e=il,il=ll=null,Yc(t),e)))for(t=0;t<e.length;t++)Yc(e[t])}}function $l(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Dt]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(d(231,t,typeof n));return n}var Cn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Fr=!1;if(Cn)try{var Pl={};Object.defineProperty(Pl,"passive",{get:function(){Fr=!0}}),window.addEventListener("test",Pl,Pl),window.removeEventListener("test",Pl,Pl)}catch{Fr=!1}var Jn=null,Rr=null,as=null;function Xc(){if(as)return as;var e,t=Rr,n=t.length,a,l="value"in Jn?Jn.value:Jn.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var r=n-e;for(a=1;a<=r&&t[n-a]===l[i-a];a++);return as=l.slice(e,1<a?1-a:void 0)}function ls(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function is(){return!0}function Zc(){return!1}function St(e){function t(n,a,l,i,r){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=r,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(n=e[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?is:Zc,this.isPropagationStopped=Zc,this}return G(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=is)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=is)},persist:function(){},isPersistent:is}),t}var In={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ss=St(In),Wl=G({},In,{view:0,detail:0}),Fg=St(Wl),qr,Ur,ei,rs=G({},Wl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ei&&(ei&&e.type==="mousemove"?(qr=e.screenX-ei.screenX,Ur=e.screenY-ei.screenY):Ur=qr=0,ei=e),qr)},movementY:function(e){return"movementY"in e?e.movementY:Ur}}),Kc=St(rs),Rg=G({},rs,{dataTransfer:0}),qg=St(Rg),Ug=G({},Wl,{relatedTarget:0}),Hr=St(Ug),Hg=G({},In,{animationName:0,elapsedTime:0,pseudoElement:0}),Gg=St(Hg),Vg=G({},In,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Yg=St(Vg),Qg=G({},In,{data:0}),Jc=St(Qg),Xg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Zg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Kg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Jg(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Kg[e])?!!t[e]:!1}function Gr(){return Jg}var Ig=G({},Wl,{key:function(e){if(e.key){var t=Xg[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ls(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Zg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gr,charCode:function(e){return e.type==="keypress"?ls(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ls(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),$g=St(Ig),Pg=G({},rs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ic=St(Pg),Wg=G({},In,{submitter:0}),e0=St(Wg),t0=G({},Wl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gr}),n0=St(t0),a0=G({},In,{propertyName:0,elapsedTime:0,pseudoElement:0}),l0=St(a0),i0=G({},rs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),s0=St(i0),r0=G({},In,{newState:0,oldState:0,source:0}),o0=St(r0),u0=[9,13,27,32],Vr=Cn&&"CompositionEvent"in window,ti=null;Cn&&"documentMode"in document&&(ti=document.documentMode);var c0=Cn&&"TextEvent"in window&&!ti,$c=Cn&&(!Vr||ti&&8<ti&&11>=ti),Pc=" ",Wc=!1;function ed(e,t){switch(e){case"keyup":return u0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function td(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var sl=!1;function d0(e,t){switch(e){case"compositionend":return td(t);case"keypress":return t.which!==32?null:(Wc=!0,Pc);case"textInput":return e=t.data,e===Pc&&Wc?null:e;default:return null}}function f0(e,t){if(sl)return e==="compositionend"||!Vr&&ed(e,t)?(e=Xc(),as=Rr=Jn=null,sl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return $c&&t.locale!=="ko"?null:t.data;default:return null}}var p0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!p0[e.type]:t==="textarea"}function ad(e,t,n,a){ll?il?il.push(a):il=[a]:ll=a,t=or(t,"onChange"),0<t.length&&(n=new ss("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var ni=null,ai=null;function m0(e){Qp(e,0)}function os(e){var t=Il(e);if(Rc(t))return e}function ld(e,t){if(e==="change")return t}var id=!1;if(Cn){var Yr;if(Cn){var Qr="oninput"in document;if(!Qr){var sd=document.createElement("div");sd.setAttribute("oninput","return;"),Qr=typeof sd.oninput=="function"}Yr=Qr}else Yr=!1;id=Yr&&(!document.documentMode||9<document.documentMode)}function rd(){ni&&(ni.detachEvent("onpropertychange",od),ai=ni=null)}function od(e){if(e.propertyName==="value"&&os(ai)){var t=[];ad(t,ai,e,zr(e)),Qc(m0,t)}}function g0(e,t,n){e==="focusin"?(rd(),ni=t,ai=n,ni.attachEvent("onpropertychange",od)):e==="focusout"&&rd()}function h0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return os(ai)}function x0(e,t){if(e==="click")return os(t)}function y0(e,t){if(e==="input"||e==="change")return os(t)}function b0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ut=typeof Object.is=="function"?Object.is:b0;function li(e,t){if(Ut(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!Ia.call(t,l)||!Ut(e[l],t[l]))return!1}return!0}function Xr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ud(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function cd(e,t){var n=ud(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ud(n)}}function dd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?dd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function fd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Xr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Xr(e.document)}return t}function Zr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var w0=Cn&&"documentMode"in document&&11>=document.documentMode,rl=null,Kr=null,ii=null,Jr=!1;function pd(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Jr||rl==null||rl!==Xr(a)||(a=rl,"selectionStart"in a&&Zr(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),ii&&li(ii,a)||(ii=a,a=or(Kr,"onSelect"),0<a.length&&(t=new ss("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=rl)))}function Ca(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var ol={animationend:Ca("Animation","AnimationEnd"),animationiteration:Ca("Animation","AnimationIteration"),animationstart:Ca("Animation","AnimationStart"),transitionrun:Ca("Transition","TransitionRun"),transitionstart:Ca("Transition","TransitionStart"),transitioncancel:Ca("Transition","TransitionCancel"),transitionend:Ca("Transition","TransitionEnd")},Ir={},md={};Cn&&(md=document.createElement("div").style,"AnimationEvent"in window||(delete ol.animationend.animation,delete ol.animationiteration.animation,delete ol.animationstart.animation),"TransitionEvent"in window||delete ol.transitionend.transition);function Da(e){if(Ir[e])return Ir[e];if(!ol[e])return e;var t=ol[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in md)return Ir[e]=t[n];return e}var gd=Da("animationend"),hd=Da("animationiteration"),xd=Da("animationstart"),v0=Da("transitionrun"),_0=Da("transitionstart"),k0=Da("transitioncancel"),yd=Da("transitionend"),bd=new Map,$r="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");$r.push("scrollEnd");function an(e,t){bd.set(e,t),ja(t,[e])}var E0=0;function Dn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=on.identifierPrefix;var n=E0++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function wd(e){if(e==null||typeof e=="string")return e;var t=null,n=Al;if(n!==null)for(var a=0;a<n.length;a++){var l=e[n[a]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function On(e,t){return e=wd(e),t=wd(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var us=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Kt=[],ul=0,Pr=0;function cs(){for(var e=ul,t=Pr=ul=0;t<e;){var n=Kt[t];Kt[t++]=null;var a=Kt[t];Kt[t++]=null;var l=Kt[t];Kt[t++]=null;var i=Kt[t];if(Kt[t++]=null,a!==null&&l!==null){var r=a.pending;r===null?l.next=l:(l.next=r.next,r.next=l),a.pending=l}i!==0&&vd(n,l,i)}}function ds(e,t,n,a){Kt[ul++]=e,Kt[ul++]=t,Kt[ul++]=n,Kt[ul++]=a,Pr|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Wr(e,t,n,a){return ds(e,t,n,a),fs(e)}function Oa(e,t){return ds(e,null,null,t),fs(e)}function vd(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,i=e.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&t!==null&&(l=31-Rt(n),e=i.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),i):null}function fs(e){if(50<Ni)throw Ni=0,tr=null,Error(d(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var cl={};function T0(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ot(e,t,n,a){return new T0(e,t,n,a)}function eo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Mn(e,t){var n=e.alternate;return n===null?(n=Ot(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function _d(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ps(e,t,n,a,l,i){var r=0;if(a=e,typeof a=="function")eo(a)&&(r=1);else if(typeof a=="string")r=Wh(e,n,Ve.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case h:return e=Ot(31,n,t,l),e.elementType=h,e.lanes=i,e;case ke:return Ma(n.children,l,i,t);case Ce:r=8,l|=24;break;case Je:return e=Ot(12,n,t,l|2),e.elementType=Je,e.lanes=i,e;case fe:return e=Ot(13,n,t,l),e.elementType=fe,e.lanes=i,e;case se:return e=Ot(19,n,t,l),e.elementType=se,e.lanes=i,e;case U:case u:return e=l|32,e=Ot(30,n,t,e),e.elementType=u,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Oe:r=10;break e;case Re:r=9;break e;case $:r=11;break e;case ye:r=14;break e;case _:r=16,a=null;break e}r=29,n=Error(d(130,e===null?"null":typeof e,"")),a=null}return t=Ot(r,n,t,l),t.elementType=e,t.type=a,t.lanes=i,t}function Ma(e,t,n,a){return e=Ot(7,e,a,t),e.lanes=n,e}function to(e,t,n){return e=Ot(6,e,null,t),e.lanes=n,e}function kd(e){var t=Ot(18,null,null,0);return t.stateNode=e,t}function no(e,t,n){return t=Ot(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ed=new WeakMap;function Jt(e,t){if(typeof e=="object"&&e!==null){var n=Ed.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Ta(t)},Ed.set(e,t),t)}return{value:e,source:t,stack:Ta(t)}}var dl=[],fl=0,ms=null,si=0,It=[],$t=0,$n=null,pn=1,mn="";function Bn(e,t){dl[fl++]=si,dl[fl++]=ms,ms=e,si=t}function Td(e,t,n){It[$t++]=pn,It[$t++]=mn,It[$t++]=$n,$n=e;var a=pn;e=mn;var l=32-Rt(a)-1;a&=~(1<<l),n+=1;var i=32-Rt(t)+l;if(30<i){var r=l-l%5;i=(a&(1<<r)-1).toString(32),a>>=r,l-=r,pn=1<<32-Rt(t)+l|n<<l|a,mn=i+e}else pn=1<<i|n<<l|a,mn=e}function gs(e){e.return!==null&&(Bn(e,1),Td(e,1,0))}function ao(e){for(;e===ms;)ms=dl[--fl],dl[fl]=null,si=dl[--fl],dl[fl]=null;for(;e===$n;)$n=It[--$t],It[$t]=null,mn=It[--$t],It[$t]=null,pn=It[--$t],It[$t]=null}function Sd(e,t){It[$t++]=pn,It[$t++]=mn,It[$t++]=$n,pn=t.id,mn=t.overflow,$n=e}var ft=null,$e=null,De=!1,Pn=null,Pt=!1,lo=Error(d(519));function Wn(e){var t=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ri(Jt(t,e)),lo}function Nd(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[gt]=e,t[Dt]=a,n){case"dialog":Be("cancel",t),Be("close",t);break;case"iframe":case"object":case"embed":Be("load",t);break;case"video":case"audio":for(n=0;n<ji.length;n++)Be(ji[n],t);break;case"source":Be("error",t);break;case"img":case"image":case"link":Be("error",t),Be("load",t);break;case"details":Be("toggle",t);break;case"input":Be("invalid",t),qc(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Be("invalid",t);break;case"textarea":Be("invalid",t),Hc(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||Jp(t.textContent,n)?(a.popover!=null&&(Be("beforetoggle",t),Be("toggle",t)),a.onScroll!=null&&Be("scroll",t),a.onScrollEnd!=null&&Be("scrollend",t),a.onClick!=null&&(t.onclick=fn),t=!0):t=!1,t||Wn(e,!0)}function hs(e){for(ft=e.return;ft;)switch(ft.tag){case 5:case 31:case 13:Pt=!1;return;case 27:case 3:Pt=!0;return;default:ft=ft.return}}function pl(e){if(e!==ft)return!1;if(!De)return hs(e),De=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||zu(e.type,e.memoizedProps)),n=!n),n&&$e&&Wn(e),hs(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));$e=mm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));$e=mm(e)}else t===27?(t=$e,ga(e.type)?(e=Yu,Yu=null,$e=e):$e=t):$e=ft?en(e.stateNode.nextSibling):null;return!0}function Ba(){$e=ft=null,De=!1}function io(){var e=Pn;return e!==null&&(zt===null?zt=e:zt.push.apply(zt,e),Pn=null),e}function ri(e){Pn===null?Pn=[e]:Pn.push(e)}var so=Se(null),za=null,zn=null;function ea(e,t,n){ve(so,t._currentValue),t._currentValue=n}function Ln(e){e._currentValue=so.current,Ee(so)}function xs(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function ro(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var i=l.dependencies;if(i!==null){var r=l.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=l;for(var p=0;p<t.length;p++)if(c.context===t[p]){i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),xs(i.return,n,e),a||(r=null);break e}i=c.next}}else if(l.tag===18){if(r=l.return,r===null)throw Error(d(341));r.lanes|=n,i=r.alternate,i!==null&&(i.lanes|=n),xs(r,n,e),r=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=n,r=l.alternate,r!==null&&(r.lanes|=n),xs(l.return,n,e),r=l.child,r=r!==null?r.sibling:null):r=l.child;if(r!==null)r.return=l;else for(r=l;r!==null;){if(r===e){r=null;break}if(l=r.sibling,l!==null){l.return=r.return,r=l;break}r=r.return}l=r}}function La(e,t,n,a){e=null;for(var l=t,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var r=l.alternate;if(r===null)throw Error(d(387));if(r=r.memoizedProps,r!==null){var c=l.type;Ut(l.pendingProps.value,r.value)||(e!==null?e.push(c):e=[c])}}else if(l===En.current){if(r=l.alternate,r===null)throw Error(d(387));r.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Rl):e=[Rl])}l=l.return}return e!==null&&ro(t,e,n,a),t.flags|=262144,e!==null}function ys(e){for(e=e.firstContext;e!==null;){if(!Ut(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Fa(e){za=e,zn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ht(e){return Ad(za,e)}function bs(e,t){return za===null&&Fa(e),Ad(e,t)}function Ad(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},zn===null){if(e===null)throw Error(d(308));zn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else zn=zn.next=t;return n}var S0=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},N0=o.unstable_scheduleCallback,A0=o.unstable_NormalPriority,st={$$typeof:Oe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function oo(){return{controller:new S0,data:new Map,refCount:0}}function oi(e){e.refCount--,e.refCount===0&&N0(A0,function(){e.controller.abort()})}function jd(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var ui=null;function j0(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ci=null,uo=0,Ra=0,ml=null;function C0(e,t){if(ci===null){var n=ci=[];uo=0,Ra=Su(),ml={status:"pending",value:void 0,then:function(a){n.push(a)}}}return uo++,t.then(Cd,Cd),t}function Cd(){if(--uo===0&&(ui=null,ci!==null)){ml!==null&&(ml.status="fulfilled");var e=ci;ci=null,Ra=0,ml=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function D0(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var Dd=Y.S;Y.S=function(e,t){if(Ep=it(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&C0(e,t),ui!==null)for(var n=Ol;n!==null;)jd(n,ui),n=n.next;if(n=e.types,n!==null){for(var a=Ol;a!==null;)jd(a,n),a=a.next;if(Ra!==0){a=ui,a===null&&(a=ui=[]);for(var l=0;l<n.length;l++){var i=n[l];a.indexOf(i)===-1&&a.push(i)}}}Dd!==null&&Dd(e,t)};var qa=Se(null);function co(){var e=qa.current;return e!==null?e:Ke.pooledCache}function ws(e,t){t===null?ve(qa,qa.current):ve(qa,t.pool)}function Od(){var e=co();return e===null?null:{parent:st._currentValue,pool:e}}var gl=Error(d(460)),fo=Error(d(474)),vs=Error(d(542)),_s={then:function(){}};function Md(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Bd(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(fn,fn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ld(e),e===void 0&&!("reason"in t)?Error(d(600)):e;default:if(typeof t.status=="string")t.then(fn,fn);else{if(e=Ke,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ld(e),e}throw Ha=t,gl}}function Ua(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Ha=n,gl):n}}var Ha=null;function zd(){if(Ha===null)throw Error(d(459));var e=Ha;return Ha=null,e}function Ld(e){if(e===gl||e===vs)throw Error(d(483))}var hl=null,di=0;function ks(e){var t=di;return di+=1,hl===null&&(hl=[]),Bd(hl,e,t)}function ta(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Es(e,t){throw t.$$typeof===ne?Error(d(525)):(e=Object.prototype.toString.call(t),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Fd(e){function t(k,g){if(e){var D=k.deletions;D===null?(k.deletions=[g],k.flags|=16):D.push(g)}}function n(k,g){if(!e)return null;for(;g!==null;)t(k,g),g=g.sibling;return null}function a(k){for(var g=new Map;k!==null;)k.key===null?g.set(k.index,k):g.set(k.key,k),k=k.sibling;return g}function l(k,g){return k=Mn(k,g),k.index=0,k.sibling=null,k}function i(k,g,D){return k.index=D,e?(D=k.alternate,D!==null?(D=D.index,D<g?(k.flags|=2,g):D):(k.flags|=134217730,g)):(k.flags|=1048576,g)}function r(k){return e&&k.alternate===null&&(k.flags|=134217730),k}function c(k,g,D,H){return g===null||g.tag!==6?(g=to(D,k.mode,H),g.return=k,g):(g=l(g,D),g.return=k,g)}function p(k,g,D,H){var ue=D.type;return ue===ke?(k=M(k,g,D.props.children,H,D.key),ta(k,D),k):g!==null&&(g.elementType===ue||typeof ue=="object"&&ue!==null&&ue.$$typeof===_&&Ua(ue)===g.type)?(g=l(g,D.props),ta(g,D),g.return=k,g):(g=ps(D.type,D.key,D.props,null,k.mode,H),ta(g,D),g.return=k,g)}function E(k,g,D,H){return g===null||g.tag!==4||g.stateNode.containerInfo!==D.containerInfo||g.stateNode.implementation!==D.implementation?(g=no(D,k.mode,H),g.return=k,g):(g=l(g,D.children||[]),g.return=k,g)}function M(k,g,D,H,ue){return g===null||g.tag!==7?(g=Ma(D,k.mode,H,ue),g.return=k,g):(g=l(g,D),g.return=k,g)}function V(k,g,D){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=to(""+g,k.mode,D),g.return=k,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case X:return D=ps(g.type,g.key,g.props,null,k.mode,D),ta(D,g),D.return=k,D;case xe:return g=no(g,k.mode,D),g.return=k,g;case _:return g=Ua(g),V(k,g,D)}if(P(g)||S(g))return g=Ma(g,k.mode,D,null),g.return=k,g;if(typeof g.then=="function")return V(k,ks(g),D);if(g.$$typeof===Oe)return V(k,bs(k,g),D);Es(k,g)}return null}function w(k,g,D,H){var ue=g!==null?g.key:null;if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return ue!==null?null:c(k,g,""+D,H);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case X:return D.key===ue?p(k,g,D,H):null;case xe:return D.key===ue?E(k,g,D,H):null;case _:return D=Ua(D),w(k,g,D,H)}if(P(D)||S(D))return ue!==null?null:M(k,g,D,H,null);if(typeof D.then=="function")return w(k,g,ks(D),H);if(D.$$typeof===Oe)return w(k,g,bs(k,D),H);Es(k,D)}return null}function O(k,g,D,H,ue){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return k=k.get(D)||null,c(g,k,""+H,ue);if(typeof H=="object"&&H!==null){switch(H.$$typeof){case X:return k=k.get(H.key===null?D:H.key)||null,p(g,k,H,ue);case xe:return k=k.get(H.key===null?D:H.key)||null,E(g,k,H,ue);case _:return H=Ua(H),O(k,g,D,H,ue)}if(P(H)||S(H))return k=k.get(D)||null,M(g,k,H,ue,null);if(typeof H.then=="function")return O(k,g,D,ks(H),ue);if(H.$$typeof===Oe)return O(k,g,D,bs(g,H),ue);Es(g,H)}return null}function ie(k,g,D,H){for(var ue=null,Le=null,he=g,we=g=0,ut=null;he!==null&&we<D.length;we++){he.index>we?(ut=he,he=null):ut=he.sibling;var Fe=w(k,he,D[we],H);if(Fe===null){he===null&&(he=ut);break}e&&he&&Fe.alternate===null&&t(k,he),g=i(Fe,g,we),Le===null?ue=Fe:Le.sibling=Fe,Le=Fe,he=ut}if(we===D.length)return n(k,he),De&&Bn(k,we),ue;if(he===null){for(;we<D.length;we++)he=V(k,D[we],H),he!==null&&(g=i(he,g,we),Le===null?ue=he:Le.sibling=he,Le=he);return De&&Bn(k,we),ue}for(he=a(he);we<D.length;we++)ut=O(he,k,we,D[we],H),ut!==null&&(e&&(Fe=ut.alternate,Fe!==null&&he.delete(Fe.key===null?we:Fe.key)),g=i(ut,g,we),Le===null?ue=ut:Le.sibling=ut,Le=ut);return e&&he.forEach(function(wa){return t(k,wa)}),De&&Bn(k,we),ue}function pe(k,g,D,H){if(D==null)throw Error(d(151));for(var ue=null,Le=null,he=g,we=g=0,ut=null,Fe=D.next();he!==null&&!Fe.done;we++,Fe=D.next()){he.index>we?(ut=he,he=null):ut=he.sibling;var wa=w(k,he,Fe.value,H);if(wa===null){he===null&&(he=ut);break}e&&he&&wa.alternate===null&&t(k,he),g=i(wa,g,we),Le===null?ue=wa:Le.sibling=wa,Le=wa,he=ut}if(Fe.done)return n(k,he),De&&Bn(k,we),ue;if(he===null){for(;!Fe.done;we++,Fe=D.next())Fe=V(k,Fe.value,H),Fe!==null&&(g=i(Fe,g,we),Le===null?ue=Fe:Le.sibling=Fe,Le=Fe);return De&&Bn(k,we),ue}for(he=a(he);!Fe.done;we++,Fe=D.next())Fe=O(he,k,we,Fe.value,H),Fe!==null&&(e&&(ut=Fe.alternate,ut!==null&&he.delete(ut.key===null?we:ut.key)),g=i(Fe,g,we),Le===null?ue=Fe:Le.sibling=Fe,Le=Fe);return e&&he.forEach(function(dx){return t(k,dx)}),De&&Bn(k,we),ue}function Ae(k,g,D,H){if(typeof D=="object"&&D!==null&&D.type===ke&&D.key===null&&D.props.ref===void 0&&(D=D.props.children),typeof D=="object"&&D!==null){switch(D.$$typeof){case X:e:{for(var ue=D.key;g!==null;){if(g.key===ue){if(ue=D.type,ue===ke){if(g.tag===7){n(k,g.sibling),H=l(g,D.props.children),ta(H,D),H.return=k,k=H;break e}}else if(g.elementType===ue||typeof ue=="object"&&ue!==null&&ue.$$typeof===_&&Ua(ue)===g.type){n(k,g.sibling),H=l(g,D.props),ta(H,D),H.return=k,k=H;break e}n(k,g);break}else t(k,g);g=g.sibling}D.type===ke?(H=Ma(D.props.children,k.mode,H,D.key),ta(H,D),H.return=k,k=H):(H=ps(D.type,D.key,D.props,null,k.mode,H),ta(H,D),H.return=k,k=H)}return r(k);case xe:e:{for(ue=D.key;g!==null;){if(g.key===ue)if(g.tag===4&&g.stateNode.containerInfo===D.containerInfo&&g.stateNode.implementation===D.implementation){n(k,g.sibling),H=l(g,D.children||[]),H.return=k,k=H;break e}else{n(k,g);break}else t(k,g);g=g.sibling}H=no(D,k.mode,H),H.return=k,k=H}return r(k);case _:return D=Ua(D),Ae(k,g,D,H)}if(P(D))return ie(k,g,D,H);if(S(D)){if(ue=S(D),typeof ue!="function")throw Error(d(150));return D=ue.call(D),pe(k,g,D,H)}if(typeof D.then=="function")return Ae(k,g,ks(D),H);if(D.$$typeof===Oe)return Ae(k,g,bs(k,D),H);Es(k,D)}return typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint"?(D=""+D,g!==null&&g.tag===6?(n(k,g.sibling),H=l(g,D),H.return=k,k=H):(n(k,g),H=to(D,k.mode,H),H.return=k,k=H),r(k)):n(k,g)}return function(k,g,D,H){try{di=0;var ue=Ae(k,g,D,H);return hl=null,ue}catch(he){if(he===gl||he===vs)throw he;var Le=Ot(29,he,null,k.mode);return Le.lanes=H,Le.return=k,Le}finally{}}}var Ga=Fd(!0),Rd=Fd(!1),na=!1;function po(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function aa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function la(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(He&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=fs(e),vd(e,null,n),t}return ds(e,a,t,n),fs(e)}function fi(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Tc(e,n)}}function go(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=r:i=i.next=r,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ho=!1;function pi(){if(ho){var e=ml;if(e!==null)throw e}}function mi(e,t,n,a){ho=!1;var l=e.updateQueue;na=!1;var i=l.firstBaseUpdate,r=l.lastBaseUpdate,c=l.shared.pending;if(c!==null){l.shared.pending=null;var p=c,E=p.next;p.next=null,r===null?i=E:r.next=E,r=p;var M=e.alternate;M!==null&&(M=M.updateQueue,c=M.lastBaseUpdate,c!==r&&(c===null?M.firstBaseUpdate=E:c.next=E,M.lastBaseUpdate=p))}if(i!==null){var V=l.baseState;r=0,M=E=p=null,c=i;do{var w=c.lane&-536870913,O=w!==c.lane;if(O?(ze&w)===w:(a&w)===w){w!==0&&w===Ra&&(ho=!0),M!==null&&(M=M.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var ie=e,pe=c;w=t;var Ae=n;switch(pe.tag){case 1:if(ie=pe.payload,typeof ie=="function"){V=ie.call(Ae,V,w);break e}V=ie;break e;case 3:ie.flags=ie.flags&-65537|128;case 0:if(ie=pe.payload,w=typeof ie=="function"?ie.call(Ae,V,w):ie,w==null)break e;V=G({},V,w);break e;case 2:na=!0}}w=c.callback,w!==null&&(e.flags|=64,O&&(e.flags|=8192),O=l.callbacks,O===null?l.callbacks=[w]:O.push(w))}else O={lane:w,tag:c.tag,payload:c.payload,callback:c.callback,next:null},M===null?(E=M=O,p=V):M=M.next=O,r|=w;if(c=c.next,c===null){if(c=l.shared.pending,c===null)break;O=c,c=O.next,O.next=null,l.lastBaseUpdate=O,l.shared.pending=null}}while(!0);M===null&&(p=V),l.baseState=p,l.firstBaseUpdate=E,l.lastBaseUpdate=M,i===null&&(l.shared.lanes=0),da|=r,e.lanes=r,e.memoizedState=V}}function qd(e,t){if(typeof e!="function")throw Error(d(191,e));e.call(t)}function Ud(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)qd(n[e],t)}var ia=Se(null),Ts=Se(0);function Hd(e,t){e=Hn,ve(Ts,e),ve(ia,t),Hn=e|t.baseLanes}function xo(){ve(Ts,Hn),ve(ia,ia.current)}function yo(){Hn=Ts.current,Ee(ia),Ee(Ts)}var xt=Se(null),kt=null;function sa(e){var t=e.alternate;ve(yt,yt.current&1),ve(xt,e),kt===null&&(t===null||ia.current!==null||t.memoizedState!==null)&&(kt=e)}function bo(e){ve(yt,yt.current),ve(xt,e),kt===null&&(kt=e)}function Gd(e){e.tag===22?(ve(yt,yt.current),ve(xt,e),kt===null&&(kt=e)):ra()}function ra(){ve(yt,yt.current),ve(xt,xt.current)}function Ht(e){Ee(xt),kt===e&&(kt=null),Ee(yt)}var yt=Se(0);function gi(e,t){ve(xt,xt.current),ve(yt,t)}function wo(e){Ee(yt),Ee(xt),kt===e&&(kt=null)}function Ss(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Gu(n)||Vu(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Fn=0,Ne=null,Ze=null,rt=null,Ns=!1,xl=!1,Va=!1,As=0,hi=0,yl=null,O0=0;function tt(){throw Error(d(321))}function vo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ut(e[n],t[n]))return!1;return!0}function _o(e,t,n,a,l,i){return Fn=i,Ne=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Y.H=e===null||e.memoizedState===null?Sf:Nf,Va=!1,i=n(a,l),Va=!1,xl&&(i=Yd(t,n,a,l)),Vd(e),i}function Vd(e){Y.H=zs;var t=Ze!==null&&Ze.next!==null;if(Fn=0,rt=Ze=Ne=null,Ns=!1,hi=0,yl=null,t)throw Error(d(300));e===null||ot||(e=e.dependencies,e!==null&&ys(e)&&(ot=!0))}function Yd(e,t,n,a){Ne=e;var l=0;do{if(xl&&(yl=null),hi=0,xl=!1,25<=l)throw Error(d(301));if(l+=1,rt=Ze=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}Y.H=U0,i=t(n,a)}while(xl);return i}function M0(){var e=Y.H,t=e.useState()[0];return t=typeof t.then=="function"?xi(t):t,e=e.useState()[0],(Ze!==null?Ze.memoizedState:null)!==e&&(Ne.flags|=1024),t}function ko(){var e=As!==0;return As=0,e}function Eo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function To(e){if(Ns){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ns=!1}Fn=0,rt=Ze=Ne=null,xl=!1,hi=As=0,yl=null}function Nt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rt===null?Ne.memoizedState=rt=e:rt=rt.next=e,rt}function at(){if(Ze===null){var e=Ne.alternate;e=e!==null?e.memoizedState:null}else e=Ze.next;var t=rt===null?Ne.memoizedState:rt.next;if(t!==null)rt=t,Ze=e;else{if(e===null)throw Ne.alternate===null?Error(d(467)):Error(d(310));Ze=e,e={memoizedState:Ze.memoizedState,baseState:Ze.baseState,baseQueue:Ze.baseQueue,queue:Ze.queue,next:null},rt===null?Ne.memoizedState=rt=e:rt=rt.next=e}return rt}function js(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function xi(e){var t=hi;return hi+=1,yl===null&&(yl=[]),e=Bd(yl,e,t),t=Ne,(rt===null?t.memoizedState:rt.next)===null&&(t=t.alternate,Y.H=t===null||t.memoizedState===null?Sf:Nf),e}function Cs(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return xi(e);if(e.$$typeof===x)return;if(e.$$typeof===Oe)return ht(e)}throw Error(d(438,String(e)))}function So(e){var t=null,n=Ne.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=Ne.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=js(),Ne.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=le;return t.index++,n}function Rn(e,t){return typeof t=="function"?t(e):t}function Ds(e){var t=at();return No(t,Ze,e)}function No(e,t,n){var a=e.queue;if(a===null)throw Error(d(311));a.lastRenderedReducer=n;var l=e.baseQueue,i=a.pending;if(i!==null){if(l!==null){var r=l.next;l.next=i.next,i.next=r}t.baseQueue=l=i,a.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var c=r=null,p=null,E=t,M=!1;do{var V=E.lane&-536870913;if(V!==E.lane?(ze&V)===V:(Fn&V)===V){var w=E.revertLane;if(w===0)p!==null&&(p=p.next={lane:0,revertLane:0,gesture:null,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null}),V===Ra&&(M=!0);else if((Fn&w)===w){E=E.next,w===Ra&&(M=!0);continue}else V={lane:0,revertLane:E.revertLane,gesture:null,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null},p===null?(c=p=V,r=i):p=p.next=V,Ne.lanes|=w,da|=w;V=E.action,Va&&n(i,V),i=E.hasEagerState?E.eagerState:n(i,V)}else w={lane:V,revertLane:E.revertLane,gesture:E.gesture,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null},p===null?(c=p=w,r=i):p=p.next=w,Ne.lanes|=V,da|=V;E=E.next}while(E!==null&&E!==t);if(p===null?r=i:p.next=c,!Ut(i,e.memoizedState)&&(ot=!0,M&&(n=ml,n!==null)))throw n;e.memoizedState=i,e.baseState=r,e.baseQueue=p,a.lastRenderedState=i}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Ao(e){var t=at(),n=t.queue;if(n===null)throw Error(d(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var r=l=l.next;do i=e(i,r.action),r=r.next;while(r!==l);Ut(i,t.memoizedState)||(ot=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,a]}function Qd(e,t,n){var a=Ne,l=at(),i=De;if(i){if(n===void 0)throw Error(d(407));n=n()}else n=t();var r=!Ut((Ze||l).memoizedState,n);if(r&&(l.memoizedState=n,ot=!0),l=l.queue,Do(Kd.bind(null,a,l,e),[e]),e=l.getSnapshot!==t||r||rt!==null&&(rt.memoizedState.tag&1)!==0,bl(e?9:8,{destroy:void 0},Zd.bind(null,a,l,n,t),null),e){if(a.flags|=2048,Ke===null)throw Error(d(349));i||(Fn&127)!==0||Xd(a,t,n)}return n}function Xd(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ne.updateQueue,t===null?(t=js(),Ne.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Zd(e,t,n,a){t.value=n,t.getSnapshot=a,Jd(t)&&Id(e)}function Kd(e,t,n){return n(function(){Jd(t)&&Id(e)})}function Jd(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ut(e,n)}catch{return!0}}function Id(e){var t=Oa(e,2);t!==null&&Lt(t,e,2)}function jo(e){var t=Nt();if(typeof e=="function"){var n=e;if(e=n(),Va){Kn(!0);try{n()}finally{Kn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rn,lastRenderedState:e},t}function $d(e,t,n,a){return e.baseState=n,No(e,Ze,typeof a=="function"?a:Rn)}function B0(e,t,n,a,l){if(Bs(e))throw Error(d(485));if(e=t.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){i.listeners.push(r)}};Y.T!==null?n(!0):i.isTransition=!1,a(i),n=t.pending,n===null?(i.next=t.pending=i,Pd(t,i)):(i.next=n.next,t.pending=n.next=i)}}function Pd(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var i=Y.T,r={};r.types=i!==null?i.types:null,Y.T=r;try{var c=n(l,a),p=Y.S;p!==null&&p(r,c),Wd(e,t,c)}catch(E){Co(e,t,E)}finally{i!==null&&r.types!==null&&(i.types=r.types),Y.T=i}}else try{i=n(l,a),Wd(e,t,i)}catch(E){Co(e,t,E)}}function Wd(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){ef(e,t,a)},function(a){return Co(e,t,a)}):ef(e,t,n)}function ef(e,t,n){t.status="fulfilled",t.value=n,tf(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Pd(e,n)))}function Co(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,tf(t),t=t.next;while(t!==a)}e.action=null}function tf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function nf(e,t){return t}function af(e,t){if(De){var n=Ke.formState;if(n!==null){e:{var a=Ne;if(De){if($e){t:{for(var l=$e,i=Pt;l.nodeType!==8;){if(!i){l=null;break t}if(l=en(l.nextSibling),l===null){l=null;break t}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){$e=en(l.nextSibling),a=l.data==="F!";break e}}Wn(a)}a=!1}a&&(t=n[0])}}return n=Nt(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:nf,lastRenderedState:t},n.queue=a,n=kf.bind(null,Ne,a),a.dispatch=n,a=jo(!1),i=Lo.bind(null,Ne,!1,a.queue),a=Nt(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=B0.bind(null,Ne,l,i,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function lf(e){var t=at();return sf(t,Ze,e)}function sf(e,t,n){if(t=No(e,t,nf)[0],e=Ds(Rn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=xi(t)}catch(r){throw r===gl?vs:r}else a=t;t=at();var l=t.queue,i=l.dispatch;return n!==t.memoizedState&&(Ne.flags|=2048,bl(9,{destroy:void 0},z0.bind(null,l,n),null)),[a,i,e]}function z0(e,t){e.action=t}function rf(e){var t=at(),n=Ze;if(n!==null)return sf(t,n,e);at(),t=t.memoizedState,n=at();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function bl(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=Ne.updateQueue,t===null&&(t=js(),Ne.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function of(){return at().memoizedState}function Os(e,t,n,a){var l=Nt();Ne.flags|=e,l.memoizedState=bl(1|t,{destroy:void 0},n,a===void 0?null:a)}function Ms(e,t,n,a){var l=at();a=a===void 0?null:a;var i=l.memoizedState.inst;Ze!==null&&a!==null&&vo(a,Ze.memoizedState.deps)?l.memoizedState=bl(t,i,n,a):(Ne.flags|=e,l.memoizedState=bl(1|t,i,n,a))}function uf(e,t){Os(8390656,8,e,t)}function Do(e,t){Ms(2048,8,e,t)}function L0(e){Ne.flags|=4;var t=Ne.updateQueue;if(t===null)t=js(),Ne.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function cf(e){var t=at().memoizedState;return L0({ref:t,nextImpl:e}),function(){if((He&2)!==0)throw Error(d(440));return t.impl.apply(void 0,arguments)}}function df(e,t){return Ms(4,2,e,t)}function ff(e,t){return Ms(4,4,e,t)}function pf(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function mf(e,t,n){n=n!=null?n.concat([e]):null,Ms(4,4,pf.bind(null,t,e),n)}function Oo(){}function gf(e,t){var n=at();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&vo(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function hf(e,t){var n=at();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&vo(t,a[1]))return a[0];if(a=e(),Va){Kn(!0);try{e()}finally{Kn(!1)}}return n.memoizedState=[a,t],a}function Mo(e,t,n){return n===void 0||(Fn&1073741824)!==0&&(ze&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Sp(),Ne.lanes|=e,da|=e,n)}function xf(e,t,n,a){return Ut(n,t)?n:ia.current!==null?(e=Mo(e,n,a),Ut(e,t)||(ot=!0),e):(Fn&106)===0||(Fn&1073741824)!==0&&(ze&261930)===0?(ot=!0,e.memoizedState=n):(e=Sp(),Ne.lanes|=e,da|=e,t)}function yf(e,t,n,a,l){var i=Q.p;Q.p=i!==0&&8>i?i:8;var r=Y.T,c={};c.types=r!==null?r.types:null,Y.T=c,Lo(e,!1,t,n);try{var p=l(),E=Y.S;if(E!==null&&E(c,p),p!==null&&typeof p=="object"&&typeof p.then=="function"){var M=D0(p,a);yi(e,t,M,Qt(e))}else yi(e,t,a,Qt(e))}catch(V){yi(e,t,{then:function(){},status:"rejected",reason:V},Qt())}finally{Q.p=i,r!==null&&c.types!==null&&(r.types=c.types),Y.T=r}}function F0(){}function Bo(e,t,n,a){if(e.tag!==5)throw Error(d(476));var l=bf(e).queue;yf(e,l,t,oe,n===null?F0:function(){return wf(e),n(a)})}function bf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rn,lastRenderedState:oe},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function wf(e){var t=bf(e);t.next===null&&(t=e.alternate.memoizedState),yi(e,t.next.queue,{},Qt())}function zo(){return ht(Rl)}function vf(){return at().memoizedState}function _f(){return at().memoizedState}function R0(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Qt();e=aa(n);var a=la(t,e,n);a!==null&&(Lt(a,t,n),fi(a,t,n)),t={cache:oo()},e.payload=t;return}t=t.return}}function q0(e,t,n){var a=Qt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Bs(e)?Ef(t,n):(n=Wr(e,t,n,a),n!==null&&(Lt(n,e,a),Tf(n,t,a)))}function kf(e,t,n){var a=Qt();yi(e,t,n,a)}function yi(e,t,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Bs(e))Ef(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var r=t.lastRenderedState,c=i(r,n);if(l.hasEagerState=!0,l.eagerState=c,Ut(c,r))return ds(e,t,l,0),Ke===null&&cs(),!1}catch{}finally{}if(n=Wr(e,t,l,a),n!==null)return Lt(n,e,a),Tf(n,t,a),!0}return!1}function Lo(e,t,n,a){if(a={lane:2,revertLane:Su(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Bs(e)){if(t)throw Error(d(479))}else t=Wr(e,n,a,2),t!==null&&Lt(t,e,2)}function Bs(e){var t=e.alternate;return e===Ne||t!==null&&t===Ne}function Ef(e,t){xl=Ns=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Tf(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Tc(e,n)}}var zs={readContext:ht,use:Cs,useCallback:tt,useContext:tt,useEffect:tt,useImperativeHandle:tt,useLayoutEffect:tt,useInsertionEffect:tt,useMemo:tt,useReducer:tt,useRef:tt,useState:tt,useDebugValue:tt,useDeferredValue:tt,useTransition:tt,useSyncExternalStore:tt,useId:tt,useHostTransitionStatus:tt,useFormState:tt,useActionState:tt,useOptimistic:tt,useMemoCache:tt,useCacheRefresh:tt,useEffectEvent:tt},Sf={readContext:ht,use:Cs,useCallback:function(e,t){return Nt().memoizedState=[e,t===void 0?null:t],e},useContext:ht,useEffect:uf,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Os(4194308,4,pf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Os(4194308,4,e,t)},useInsertionEffect:function(e,t){Os(4,2,e,t)},useMemo:function(e,t){var n=Nt();t=t===void 0?null:t;var a=e();if(Va){Kn(!0);try{e()}finally{Kn(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=Nt();if(n!==void 0){var l=n(t);if(Va){Kn(!0);try{n(t)}finally{Kn(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=q0.bind(null,Ne,e),[a.memoizedState,e]},useRef:function(e){var t=Nt();return e={current:e},t.memoizedState=e},useState:function(e){e=jo(e);var t=e.queue,n=kf.bind(null,Ne,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Oo,useDeferredValue:function(e,t){var n=Nt();return Mo(n,e,t)},useTransition:function(){var e=jo(!1);return e=yf.bind(null,Ne,e.queue,!0,!1),Nt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=Ne,l=Nt();if(De){if(n===void 0)throw Error(d(407));n=n()}else{if(n=t(),Ke===null)throw Error(d(349));(ze&127)!==0||Xd(a,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,uf(Kd.bind(null,a,i,e),[e]),a.flags|=2048,bl(9,{destroy:void 0},Zd.bind(null,a,i,n,t),null),n},useId:function(){var e=Nt(),t=Ke.identifierPrefix;if(De){var n=mn,a=pn;n=(a&~(1<<32-Rt(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=As++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=O0++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:zo,useFormState:af,useActionState:af,useOptimistic:function(e){var t=Nt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Lo.bind(null,Ne,!0,n),n.dispatch=t,[e,t]},useMemoCache:So,useCacheRefresh:function(){return Nt().memoizedState=R0.bind(null,Ne)},useEffectEvent:function(e){var t=Nt(),n={impl:e};return t.memoizedState=n,function(){if((He&2)!==0)throw Error(d(440));return n.impl.apply(void 0,arguments)}}},Nf={readContext:ht,use:Cs,useCallback:gf,useContext:ht,useEffect:Do,useImperativeHandle:mf,useInsertionEffect:df,useLayoutEffect:ff,useMemo:hf,useReducer:Ds,useRef:of,useState:function(){return Ds(Rn)},useDebugValue:Oo,useDeferredValue:function(e,t){var n=at();return xf(n,Ze.memoizedState,e,t)},useTransition:function(){var e=Ds(Rn)[0],t=at().memoizedState;return[typeof e=="boolean"?e:xi(e),t]},useSyncExternalStore:Qd,useId:vf,useHostTransitionStatus:zo,useFormState:lf,useActionState:lf,useOptimistic:function(e,t){var n=at();return $d(n,Ze,e,t)},useMemoCache:So,useCacheRefresh:_f,useEffectEvent:cf},U0={readContext:ht,use:Cs,useCallback:gf,useContext:ht,useEffect:Do,useImperativeHandle:mf,useInsertionEffect:df,useLayoutEffect:ff,useMemo:hf,useReducer:Ao,useRef:of,useState:function(){return Ao(Rn)},useDebugValue:Oo,useDeferredValue:function(e,t){var n=at();return Ze===null?Mo(n,e,t):xf(n,Ze.memoizedState,e,t)},useTransition:function(){var e=Ao(Rn)[0],t=at().memoizedState;return[typeof e=="boolean"?e:xi(e),t]},useSyncExternalStore:Qd,useId:vf,useHostTransitionStatus:zo,useFormState:rf,useActionState:rf,useOptimistic:function(e,t){var n=at();return Ze!==null?$d(n,Ze,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:So,useCacheRefresh:_f,useEffectEvent:cf};function Fo(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:G({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ro={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Qt(),l=aa(a);l.payload=t,n!=null&&(l.callback=n),t=la(e,l,a),t!==null&&(Lt(t,e,a),fi(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Qt(),l=aa(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=la(e,l,a),t!==null&&(Lt(t,e,a),fi(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Qt(),a=aa(n);a.tag=2,t!=null&&(a.callback=t),t=la(e,a,n),t!==null&&(Lt(t,e,n),fi(t,e,n))}};function Af(e,t,n,a,l,i,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,r):t.prototype&&t.prototype.isPureReactComponent?!li(n,a)||!li(l,i):!0}function jf(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&Ro.enqueueReplaceState(t,t.state,null)}function Ya(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=G({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}function Cf(e){us(e)}function Df(e){console.error(e)}function Of(e){us(e)}function Ls(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Mf(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function qo(e,t,n){return n=aa(n),n.tag=3,n.payload={element:null},n.callback=function(){Ls(e,t)},n}function Bf(e){return e=aa(e),e.tag=3,e}function zf(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var i=a.value;e.payload=function(){return l(i)},e.callback=function(){Mf(t,n,a)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){Mf(t,n,a),typeof l!="function"&&(fa===null?fa=new Set([this]):fa.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function H0(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&La(t,n,l,!0),n=xt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return kt===null?ar():n.alternate===null&&nt===0&&(nt=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===_s?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),ku(e,a,l)),!1;case 22:return n.flags|=65536,a===_s?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),ku(e,a,l)),!1}throw Error(d(435,n.tag))}return ku(e,a,l),ar(),!1}if(De)return t=xt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==lo&&(e=Error(d(422),{cause:a}),ri(Jt(e,n)))):(a!==lo&&(t=Error(d(423),{cause:a}),ri(Jt(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=Jt(a,n),l=qo(e.stateNode,a,l),go(e,l),nt!==4&&(nt=2)),!1;var i=Error(d(520),{cause:a});if(i=Jt(i,n),Si===null?Si=[i]:Si.push(i),nt!==4&&(nt=2),t===null)return!0;a=Jt(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=qo(n.stateNode,a,e),go(n,e),!1;case 1:if(t=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(fa===null||!fa.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=Bf(l),zf(l,e,n,a),go(n,l),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Uo=Error(d(461)),ot=!1;function ct(e,t,n,a){t.child=e===null?Rd(t,null,n,a):Ga(t,e.child,n,a)}function Lf(e,t,n,a,l){n=n.render;var i=t.ref;if("ref"in a){var r={};for(var c in a)c!=="ref"&&(r[c]=a[c])}else r=a;return Fa(t),a=_o(e,t,n,r,i,l),c=ko(),e!==null&&!ot?(Eo(e,t,l),qn(e,t,l)):(De&&c&&gs(t),t.flags|=1,ct(e,t,a,l),t.child)}function Ff(e,t,n,a,l){if(e===null){var i=n.type;return typeof i=="function"&&!eo(i)&&i.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=i,Rf(e,t,i,a,l)):(e=ps(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Ko(e,l)){var r=i.memoizedProps;if(n=n.compare,n=n!==null?n:li,n(r,a)&&e.ref===t.ref)return qn(e,t,l)}return t.flags|=1,e=Mn(i,a),e.ref=t.ref,e.return=t,t.child=e}function Rf(e,t,n,a,l){if(e!==null){var i=e.memoizedProps;if(li(i,a)&&e.ref===t.ref)if(ot=!1,t.pendingProps=a=i,Ko(e,l))(e.flags&131072)!==0&&(ot=!0);else return t.lanes=e.lanes,qn(e,t,l)}return Ho(e,t,n,a,l)}function qf(e,t,n,a){var l=a.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|n:n,e!==null){for(a=t.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~i}else a=0,t.child=null;return Uf(e,t,i,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ws(t,i!==null?i.cachePool:null),i!==null?Hd(t,i):xo(),Gd(t);else return a=t.lanes=536870912,Uf(e,t,i!==null?i.baseLanes|n:n,n,a)}else i!==null?(ws(t,i.cachePool),Hd(t,i),ra(),t.memoizedState=null):(e!==null&&ws(t,null),xo(),ra());return ct(e,t,l,n),t.child}function bi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uf(e,t,n,a,l){var i=co();return i=i===null?null:{parent:st._currentValue,pool:i},t.memoizedState={baseLanes:n,cachePool:i},e!==null&&ws(t,null),xo(),Gd(t),e!==null&&La(e,t,a,!0),t.childLanes=l,null}function Fs(e,t){return t=Rs({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Hf(e,t,n){return Ga(t,e.child,null,n),e=Fs(t,t.pendingProps),e.flags|=2,Ht(t),t.memoizedState=null,e}function G0(e,t,n){var a=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(De){if(a.mode==="hidden")return e=Fs(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},bi(null,e);if(bo(t),(e=$e)?(e=pm(e,Pt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$n!==null?{id:pn,overflow:mn}:null,retryLane:536870912,hydrationErrors:null},n=kd(e),n.return=t,t.child=n,ft=t,$e=null)):e=null,e===null)throw Wn(t);return t.lanes=536870912,null}return Fs(t,a)}var i=e.memoizedState;if(i!==null){var r=i.dehydrated;if(bo(t),l)if(t.flags&256)t.flags&=-257,t=Hf(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(d(558));else if(ot||La(e,t,n,!1),l=(n&e.childLanes)!==0,ot||l){if(ia.current===null){if(a=Ke,a!==null&&(r=Sc(a,n),r!==0&&r!==i.retryLane))throw i.retryLane=r,Oa(e,r),Lt(a,e,r),Uo;ar()}t=Hf(e,t,n)}else e=i.treeContext,$e=en(r.nextSibling),ft=t,De=!0,Pn=null,Pt=!1,e!==null&&Sd(t,e),t=Fs(t,a),t.flags|=134221824;return t}return e=Mn(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function wl(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(d(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Ho(e,t,n,a,l){return Fa(t),n=_o(e,t,n,a,void 0,l),a=ko(),e!==null&&!ot?(Eo(e,t,l),qn(e,t,l)):(De&&a&&gs(t),t.flags|=1,ct(e,t,n,l),t.child)}function Gf(e,t,n,a,l,i){return Fa(t),t.updateQueue=null,n=Yd(t,a,n,l),Vd(e),a=ko(),e!==null&&!ot?(Eo(e,t,i),qn(e,t,i)):(De&&a&&gs(t),t.flags|=1,ct(e,t,n,i),t.child)}function Vf(e,t,n,a,l){if(Fa(t),t.stateNode===null){var i=cl,r=n.contextType;typeof r=="object"&&r!==null&&(i=ht(r)),i=new n(a,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ro,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=a,i.state=t.memoizedState,i.refs={},po(t),r=n.contextType,i.context=typeof r=="object"&&r!==null?ht(r):cl,i.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Fo(t,n,r,a),i.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(r=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),r!==i.state&&Ro.enqueueReplaceState(i,i.state,null),mi(t,a,i,l),pi(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){i=t.stateNode;var c=t.memoizedProps,p=Ya(n,c);i.props=p;var E=i.context,M=n.contextType;r=cl,typeof M=="object"&&M!==null&&(r=ht(M));var V=n.getDerivedStateFromProps;M=typeof V=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,M||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||E!==r)&&jf(t,i,a,r),na=!1;var w=t.memoizedState;i.state=w,mi(t,a,i,l),pi(),E=t.memoizedState,c||w!==E||na?(typeof V=="function"&&(Fo(t,n,V,a),E=t.memoizedState),(p=na||Af(t,n,p,a,w,E,r))?(M||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=E),i.props=a,i.state=E,i.context=r,a=p):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{i=t.stateNode,mo(e,t),r=t.memoizedProps,M=Ya(n,r),i.props=M,V=t.pendingProps,w=i.context,E=n.contextType,p=cl,typeof E=="object"&&E!==null&&(p=ht(E)),c=n.getDerivedStateFromProps,(E=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(r!==V||w!==p)&&jf(t,i,a,p),na=!1,w=t.memoizedState,i.state=w,mi(t,a,i,l),pi();var O=t.memoizedState;r!==V||w!==O||na||e!==null&&e.dependencies!==null&&ys(e.dependencies)?(typeof c=="function"&&(Fo(t,n,c,a),O=t.memoizedState),(M=na||Af(t,n,M,a,w,O,p)||e!==null&&e.dependencies!==null&&ys(e.dependencies))?(E||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,O,p),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,O,p)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||r===e.memoizedProps&&w===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&w===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=O),i.props=a,i.state=O,i.context=p,a=M):(typeof i.componentDidUpdate!="function"||r===e.memoizedProps&&w===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&w===e.memoizedState||(t.flags|=1024),a=!1)}return i=a,wl(e,t),a=(t.flags&128)!==0,i||a?(i=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&a?(t.child=Ga(t,e.child,null,l),t.child=Ga(t,null,n,l)):ct(e,t,n,l),t.memoizedState=i.state,e=t.child):e=qn(e,t,l),e}function Yf(e,t,n,a){return Ba(),t.flags|=256,ct(e,t,n,a),t.child}var Go={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Vo(e){return{baseLanes:e,cachePool:Od()}}function Yo(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Yt),e}function Qf(e,t,n){var a=t.pendingProps,l=!1,i=(t.flags&128)!==0,r;if((r=i)||(r=e!==null&&e.memoizedState===null?!1:(yt.current&2)!==0),r&&(l=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(De){if(l?sa(t):ra(),(e=$e)?(e=pm(e,Pt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$n!==null?{id:pn,overflow:mn}:null,retryLane:536870912,hydrationErrors:null},n=kd(e),n.return=t,t.child=n,ft=t,$e=null)):e=null,e===null)throw Wn(t);return Vu(e)?t.lanes=32:t.lanes=536870912,null}return i=a.children,a=a.fallback,l?(ra(),l=t.mode,i=Rs({mode:"hidden",children:i},l),a=Ma(a,l,n,null),i.return=t,a.return=t,i.sibling=a,t.child=i,a=t.child,a.memoizedState=Vo(n),a.childLanes=Yo(e,r,n),t.memoizedState=Go,bi(null,a)):(sa(t),Qo(t,i))}var c=e.memoizedState;if(c!==null){var p=c.dehydrated;if(p!==null)return V0(e,t,i,r,a,p,c,n)}return l?(ra(),l=a.fallback,i=t.mode,c=e.child,p=c.sibling,a=Mn(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,p!==null?l=Mn(p,l):(l=Ma(l,i,n,null),l.flags|=2),l.return=t,a.return=t,a.sibling=l,t.child=a,bi(null,a),a=t.child,l=e.child.memoizedState,l===null?l=Vo(n):(i=l.cachePool,i!==null?(c=st._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=Od(),l={baseLanes:l.baseLanes|n,cachePool:i}),a.memoizedState=l,a.childLanes=Yo(e,r,n),t.memoizedState=Go,bi(e.child,a)):(sa(t),n=e.child,e=n.sibling,n=Mn(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Qo(e,t){return t=Rs({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Rs(e,t){return e=Ot(22,e,null,t),e.lanes=0,e}function qs(e,t,n){return Ga(t,e.child,null,n),e=Qo(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function V0(e,t,n,a,l,i,r,c){if(n)return t.flags&256?(sa(t),t.flags&=-257,qs(e,t,c)):t.memoizedState!==null?(ra(),t.child=e.child,t.flags|=128,null):(ra(),i=l.fallback,r=t.mode,l=Rs({mode:"visible",children:l.children},r),i=Ma(i,r,c,null),i.flags|=2,l.return=t,i.return=t,l.sibling=i,t.child=l,Ga(t,e.child,null,c),l=t.child,l.memoizedState=Vo(c),l.childLanes=Yo(e,a,c),t.memoizedState=Go,bi(null,l));if(sa(t),Vu(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var p=a.dgst;return a=p,a!==""&&(l=Error(d(419)),l.stack="",l.digest=a,ri({value:l,source:null,stack:null})),qs(e,t,c)}if(ot||La(e,t,c,!1),a=(c&e.childLanes)!==0,ot||a){if(ia.current!==null)return qs(e,t,c);if(a=Ke,a!==null&&(l=Sc(a,c),l!==0&&l!==r.retryLane))throw r.retryLane=l,Oa(e,l),Lt(a,e,l),Uo;return Gu(i)||ar(),qs(e,t,c)}return Gu(i)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,$e=en(i.nextSibling),ft=t,De=!0,Pn=null,Pt=!1,e!==null&&Sd(t,e),t=Qo(t,l.children),t.flags|=134221824,t)}function Xf(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),xs(e.return,t,n)}function Zf(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ss(n)===null&&(t=e),e=e.sibling}return t}function Us(e,t,n,a,l,i){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:i}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=a,r.tail=n,r.tailMode=l,r.treeForkCount=i)}function Xo(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Zo(e,t,n){var a=t.pendingProps,l=a.revealOrder,i=a.tail;a=a.children;var r=yt.current;if(t.flags&128)return gi(t,r),null;var c=(r&2)!==0;if(c?(r=r&1|2,t.flags|=128):r&=1,gi(t,r),l==="backwards"&&e!==null?(Xo(e),ct(e,t,a,n),Xo(e)):ct(e,t,a,n),a=De?si:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Xf(e,n,t);else if(e.tag===19)Xf(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":n=Zf(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null,Xo(t)),Us(t,!0,l,null,i,a);break;case"unstable_legacy-backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Ss(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Us(t,!0,n,null,i,a);break;case"together":Us(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=Zf(t.child),n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Us(t,!1,l,n,i,a)}return t.child}function Kf(e,t,n){var a=t.pendingProps;return ea(t,t.type,a.value),ct(e,t,a.children,n),t.child}function qn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),da|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(La(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(d(153));if(t.child!==null){for(e=t.child,n=Mn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Mn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ko(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ys(e)))}function Y0(e,t,n){switch(t.tag){case 3:Qn(t,t.stateNode.containerInfo),ea(t,st,e.memoizedState.cache),Ba();break;case 27:case 5:Xn(t);break;case 4:Qn(t,t.stateNode.containerInfo);break;case 10:ea(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,bo(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return sa(t),t.flags|=128,null;a=La(e,t,n,!1);var l=t.child.childLanes;return a||(n&l)!==0?Qf(e,t,n):(sa(t),e=qn(e,t,n),e!==null?e.sibling:null)}sa(t);break;case 19:if(t.flags&128)return Zo(e,t,n);if(l=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(La(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return Zo(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),gi(t,yt.current),a)break;return null;case 22:return t.lanes=0,qf(e,t,n,t.pendingProps);case 24:ea(t,st,e.memoizedState.cache)}return qn(e,t,n)}function Jf(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ot=!0;else{if(!Ko(e,n)&&(t.flags&128)===0)return ot=!1,Y0(e,t,n);ot=(e.flags&131072)!==0}else ot=!1,De&&(t.flags&1048576)!==0&&Td(t,si,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Ua(t.elementType),t.type=e,typeof e=="function")eo(e)?(a=Ya(e,a),t.tag=1,t=Vf(null,t,e,a,n)):(t.tag=0,t=Ho(null,t,e,a,n));else{if(e!=null){var l=e.$$typeof;if(l===$){t.tag=11,t=Lf(null,t,e,a,n);break e}else if(l===ye){t.tag=14,t=Ff(null,t,e,a,n);break e}else if(l===Oe){t.tag=10,t.type=e,t=Kf(null,t,n);break e}}throw t=W(e)||e,Error(d(306,t,""))}}return t;case 0:return Ho(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=Ya(a,t.pendingProps),Vf(e,t,a,l,n);case 3:e:{if(Qn(t,t.stateNode.containerInfo),e===null)throw Error(d(387));a=t.pendingProps;var i=t.memoizedState;l=i.element,mo(e,t),mi(t,a,null,n);var r=t.memoizedState;if(a=r.cache,ea(t,st,a),a!==i.cache&&ro(t,[st],n,!0),pi(),a=r.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Yf(e,t,a,n);break e}else if(a!==l){l=Jt(Error(d(424)),t),ri(l),t=Yf(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for($e=en(e.firstChild),ft=t,De=!0,Pn=null,Pt=!0,n=Rd(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Ba(),a===l){t=qn(e,t,n);break e}ct(e,t,a,n)}t=t.child}return t;case 26:return wl(e,t),e===null?(n=wm(t.type,null,t.pendingProps,null))?t.memoizedState=n:De||(t.stateNode=Wp(t.type,t.pendingProps,Ct.current,t)):t.memoizedState=wm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Xn(t),e===null&&De&&(a=t.stateNode=hm(t.type,t.pendingProps,Ct.current),ft=t,Pt=!0,l=$e,ga(t.type)?(Yu=l,$e=en(a.firstChild)):$e=l),ct(e,t,t.pendingProps.children,n),wl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&De&&((l=a=$e)&&(a=Rh(a,t.type,t.pendingProps,Pt),a!==null?(t.stateNode=a,ft=t,$e=en(a.firstChild),Pt=!1,l=!0):l=!1),l||Wn(t)),Xn(t),l=t.type,i=t.pendingProps,r=e!==null?e.memoizedProps:null,a=i.children,zu(l,i)?a=null:r!==null&&zu(l,r)&&(t.flags|=32),t.memoizedState!==null&&(l=_o(e,t,M0,null,null,n),Rl._currentValue=l),wl(e,t),ct(e,t,a,n),t.child;case 6:return e===null&&De&&((e=n=$e)&&(n=qh(n,t.pendingProps,Pt),n!==null?(t.stateNode=n,ft=t,$e=null,e=!0):e=!1),e||Wn(t)),null;case 13:return Qf(e,t,n);case 4:return Qn(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Ga(t,null,a,n):ct(e,t,a,n),t.child;case 11:return Lf(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,wl(e,t),ct(e,t,a,n),t.child;case 8:return ct(e,t,t.pendingProps.children,n),t.child;case 12:return ct(e,t,t.pendingProps.children,n),t.child;case 10:return Kf(e,t,n);case 9:return l=t.type._context,a=t.pendingProps.children,Fa(t),l=ht(l),a=a(l),t.flags|=1,ct(e,t,a,n),t.child;case 14:return Ff(e,t,t.type,t.pendingProps,n);case 15:return Rf(e,t,t.type,t.pendingProps,n);case 19:return Zo(e,t,n);case 31:return G0(e,t,n);case 22:return qf(e,t,n,t.pendingProps);case 24:return Fa(t),a=ht(st),e===null?(l=co(),l===null&&(l=Ke,i=oo(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),t.memoizedState={parent:a,cache:l},po(t),ea(t,st,l)):((e.lanes&n)!==0&&(mo(e,t),mi(t,null,null,n),pi()),l=e.memoizedState,i=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),ea(t,st,a)):(a=i.cache,ea(t,st,a),a!==l.cache&&ro(t,[st],n,!0))),ct(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:De&&gs(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:wl(e,t),ct(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(d(156,t.tag))}function Un(e){e.flags|=4}function Jo(e,t,n,a,l){var i;if((i=(e.mode&32)!==0)&&(i=n===null?Em(t,a):Em(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),i){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(Cp())e.flags|=8192;else throw Ha=_s,fo}else e.flags&=-16777217}function If(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Tm(t))if(Cp())e.flags|=8192;else throw Ha=_s,fo}function Hs(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?kc():536870912,e.lanes|=t,Tl|=t)}function wi(e,t){if(!De)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Pe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function Q0(e,t,n){var a=t.pendingProps;switch(ao(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pe(t),null;case 1:return Pe(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Ln(st),nn(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(pl(t)?Un(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,io())),Pe(t),null;case 26:var l=t.type,i=t.memoizedState;return e===null?(Un(t),i!==null?(Pe(t),If(t,i)):(Pe(t),Jo(t,l,null,a,n))):i?i!==e.memoizedState?(Un(t),Pe(t),If(t,i)):(Pe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Un(t),Pe(t),Jo(t,l,e,a,n)),null;case 27:if(Tn(t),n=Ct.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Un(t);else{if(!a){if(t.stateNode===null)throw Error(d(166));return Pe(t),t.subtreeFlags&=-33554433,null}e=Ve.current,pl(t)?Nd(t):(e=hm(l,a,n),t.stateNode=e,Un(t))}return Pe(t),t.subtreeFlags&=-33554433,null;case 5:if(Tn(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Un(t);else{if(!a){if(t.stateNode===null)throw Error(d(166));return Pe(t),t.subtreeFlags&=-33554433,null}if(i=Ve.current,pl(t))Nd(t);else{var r=Di(Ct.current);switch(i){case 1:i=r.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=r.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=r.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=r.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=r.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?r.createElement("select",{is:a.is}):r.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?r.createElement(l,{is:a.is}):r.createElement(l)}}i[gt]=t,i[Dt]=a;e:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)i.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break e;for(;r.sibling===null;){if(r.return===null||r.return===t)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=i;e:switch(wt(i,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Un(t)}}return Pe(t),t.subtreeFlags&=-33554433,Jo(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Un(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(d(166));if(e=Ct.current,pl(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=ft,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[gt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Jp(e.nodeValue,n)),e||Wn(t,!0)}else e=Di(e).createTextNode(a),e[gt]=t,t.stateNode=e}return Pe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=pl(t),n!==null){if(e===null){if(!a)throw Error(d(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[gt]=t}else Ba(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Pe(t),e=!1}else n=io(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Ht(t),t):(Ht(t),null);if((t.flags&128)!==0)throw Error(d(558))}return Pe(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=pl(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(d(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(d(317));l[gt]=t}else Ba(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Pe(t),l=!1}else l=io(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(Ht(t),t):(Ht(t),null)}return Ht(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Hs(t,t.updateQueue),Pe(t),null);case 4:return nn(),e===null&&Cu(t.stateNode.containerInfo),t.flags|=67108864,Pe(t),null;case 10:return Ln(t.type),Pe(t),null;case 19:if(wo(t),a=t.memoizedState,a===null)return Pe(t),null;if(l=(t.flags&128)!==0,i=a.rendering,i===null)if(l)wi(a,!1);else{if(nt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Ss(e),i!==null){for(t.flags|=128,wi(a,!1),e=i.updateQueue,t.updateQueue=e,Hs(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)_d(n,e),n=n.sibling;return gi(t,yt.current&1|2),De&&Bn(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&it()>Ws&&(t.flags|=128,l=!0,wi(a,!1),t.lanes=4194304)}else{if(!l)if(e=Ss(i),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,Hs(t,e),wi(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!De)return Pe(t),null}else 2*it()-a.renderingStartTime>Ws&&n!==536870912&&(t.flags|=128,l=!0,wi(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(e=a.last,e!==null?e.sibling=i:t.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=it(),e.sibling=null,i=yt.current,i=l?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||De?gi(t,i):(n=i,ve(xt,t),ve(yt,n),kt===null&&(kt=t)),De&&Bn(t,a.treeForkCount),e}return Pe(t),null;case 22:case 23:return Ht(t),yo(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Pe(t),t.subtreeFlags&6&&(t.flags|=8192)):Pe(t),n=t.updateQueue,n!==null&&Hs(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&Ee(qa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ln(st),Pe(t),null;case 25:return null;case 30:return t.flags|=33554432,Pe(t),null}throw Error(d(156,t.tag))}function X0(e,t){switch(ao(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ln(st),nn(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Tn(t),null;case 31:if(t.memoizedState!==null){if(Ht(t),t.alternate===null)throw Error(d(340));Ba()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ht(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(d(340));Ba()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return wo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return nn(),null;case 10:return Ln(t.type),null;case 22:case 23:return Ht(t),yo(),e!==null&&Ee(qa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ln(st),null;case 25:return null;default:return null}}function $f(e,t){switch(ao(t),t.tag){case 3:Ln(st),nn();break;case 26:case 27:case 5:Tn(t);break;case 4:nn();break;case 31:t.memoizedState!==null&&Ht(t);break;case 13:Ht(t);break;case 19:wo(t);break;case 10:Ln(t.type);break;case 22:case 23:Ht(t),yo(),e!==null&&Ee(qa);break;case 24:Ln(st)}}function vi(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var i=n.create,r=n.inst;a=i(),r.destroy=a}n=n.next}while(n!==l)}}catch(c){Qe(t,t.return,c)}}function oa(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&e)===e){var r=a.inst,c=r.destroy;if(c!==void 0){r.destroy=void 0,l=t;var p=n,E=c;try{E()}catch(M){Qe(l,p,M)}}}a=a.next}while(a!==i)}}catch(M){Qe(t,t.return,M)}}function Pf(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Ud(t,n)}catch(a){Qe(e,e.return,a)}}}function Wf(e,t,n){n.props=Ya(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Qe(e,t,a)}}function gn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var l=e.stateNode,i=Dn(e.memoizedProps,l);(l.ref===null||l.ref.name!==i)&&(l.ref=sm(i)),a=l.ref;break;case 7:if(e.stateNode===null){var r=new Xt(e);T(e.child,!1,Lh,r,void 0,void 0),e.stateNode=r}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(c){Qe(e,t,c)}}function bt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){Qe(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){Qe(e,t,l)}else n.current=null}function Gs(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)fm(e.stateNode,t[n])}function ep(e){for(var t=e.return;t!==null&&($o(t)&&fm(e.stateNode,t.stateNode),!Io(t));)t=t.return}function _i(e){for(var t=e.return;t!==null&&($o(t)&&Fh(e.stateNode,t.stateNode),!Io(t));)t=t.return}function Io(e){return e.tag===5||e.tag===3||e.tag===27}function $o(e){return e&&e.tag===7&&e.stateNode!==null}function Po(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){Qe(e,e.return,l)}}function Wo(e,t,n){try{var a=e.stateNode;yh(a,e.type,n,t),a[Dt]=t}catch(l){Qe(e,e.return,l)}}function tp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ga(e.type)||e.tag===4}function eu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||tp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ga(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function tu(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(l,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(l),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=fn)),Gs(e,a),qe=!0;else if(l!==4&&(l===27&&(Gs(e,a),a=null,ga(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(tu(e,t,n,a),e=e.sibling;e!==null;)tu(e,t,n,a),e=e.sibling}function Vs(e,t,n,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?n.insertBefore(l,t):n.appendChild(l),Gs(e,a),qe=!0;else if(l!==4&&(l===27&&(Gs(e,a),a=null,ga(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Vs(e,t,n,a),e=e.sibling;e!==null;)Vs(e,t,n,a),e=e.sibling}function np(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);wt(t,a,n),t[gt]=e,t[Dt]=n}catch(i){Qe(e,e.return,i)}}var Ys=!1,Gt=null;function ap(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ys=!0)}var hn=null;function lp(){var e=hn;return hn=null,e}var Mt=0;function vl(e,t,n,a,l){return Mt=0,ip(e.child,t,n,a,l)}function ip(e,t,n,a,l){for(var i=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(a!==null){var c=Ru(r);a.push(c),c.view&&(i=!0)}else i||Ru(r).view&&(i=!0);Ys=!0,lm(r,Mt===0?t:t+"_"+Mt,n),Mt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||ip(e.child,t,n,a,l)&&(i=!0));e=e.sibling}return i}function xn(e,t){for(;e!==null;)e.tag===5?im(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||xn(e.child,t)),e=e.sibling}function Qs(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Qs(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(d(544));var n=t.name;t=On(t.default,t.share),t!=="none"&&(vl(e,n,t,null,!1)||xn(e.child,!1))}e=e.sibling}}function nu(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,l=Dn(a,n),i=On(a.default,n.paired?a.share:a.enter);i!=="none"?vl(e,l,i,null,!1)?(Qs(e),n.paired||t||jl(e,a.onEnter)):xn(e.child,!1):Qs(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)nu(e,t),e=e.sibling;else Qs(e)}function au(e){if(Gt!==null&&Gt.size!==0){var t=Gt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var l=t.get(a);if(l!==void 0){var i=On(n.default,n.share);if(i!=="none"&&(vl(e,a,i,null,!1)?(i=e.stateNode,l.paired=i,i.paired=l,jl(e,n.onShare)):xn(e.child,!1)),t.delete(a),t.size===0)break}}}au(e)}e=e.sibling}}}function lu(e){if(e.tag===30){var t=e.memoizedProps,n=Dn(t,e.stateNode),a=Gt!==null?Gt.get(n):void 0,l=On(t.default,a!==void 0?t.share:t.exit);l!=="none"&&(vl(e,n,l,null,!1)?a!==void 0?(l=e.stateNode,a.paired=l,l.paired=a,Gt.delete(n),jl(e,t.onShare)):jl(e,t.onExit):xn(e.child,!1)),Gt!==null&&au(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)lu(e),e=e.sibling;else Gt!==null&&au(e)}function sp(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Dn(t,e.stateNode);t=On(t.default,t.update),e.flags&=-5,t!=="none"&&vl(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&sp(e);e=e.sibling}}function iu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,xn(e.child,!1))}iu(e)}e=e.sibling}}function Xs(e){if(e.tag===30)e.stateNode.paired=null,xn(e.child,!1),iu(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Xs(e),e=e.sibling;else iu(e)}function rp(e){for(e=e.child;e!==null;)e.tag===30?xn(e.child,!1):(e.subtreeFlags&33554432)!==0&&rp(e),e=e.sibling}function su(e,t,n,a,l,i,r){for(var c=!1;t!==null;){if(t.tag===5){var p=t.stateNode;if(i!==null&&Mt<i.length){var E=i[Mt],M=Ru(p);(E.view||M.view)&&(c=!0);var V;if(V=(e.flags&4)===0)if(M.clip)V=!0;else{V=E.rect;var w=M.rect;V=V.y!==w.y||V.x!==w.x||V.height!==w.height||V.width!==w.width}V&&(e.flags|=4),M.abs?M=!E.abs:(E=E.rect,M=M.rect,M=E.height!==M.height||E.width!==M.width),M&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&lm(p,Mt===0?n:n+"_"+Mt,l),c&&(e.flags&4)!==0||(hn===null&&(hn=[]),hn.push(p,Mt===0?a:a+"_"+Mt,t.memoizedProps)),Mt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:su(e,t.child,n,a,l,i,r)&&(c=!0));t=t.sibling}return c}function op(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,l=Dn(n,a),i=On(n.default,n.update),r;r=e.memoizedState,e.memoizedState=null,a=e;var c=e.child;Mt=0,l=su(a,c,l,l,i,r,!1),(e.flags&4)!==0&&l&&jl(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&op(e);e=e.sibling}}var pt=!1,Ge=!1,yn=!1,ru=!1,up=typeof WeakSet=="function"?WeakSet:Set,mt=null,bn=!1,ki=!1,Zs=!1,ou=!1;function Z0(e,t,n){if(e=e.containerInfo,Mu=ql,e=fd(e),Zr(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var i=l.anchorOffset,r=l.focusNode;l=l.focusOffset;try{a.nodeType,r.nodeType}catch{a=null;break e}var c=0,p=-1,E=-1,M=0,V=0,w=e,O=null;t:for(;;){for(var ie;w!==a||i!==0&&w.nodeType!==3||(p=c+i),w!==r||l!==0&&w.nodeType!==3||(E=c+l),w.nodeType===3&&(c+=w.nodeValue.length),(ie=w.firstChild)!==null;)O=w,w=ie;for(;;){if(w===e)break t;if(O===a&&++M===i&&(p=c),O===r&&++V===l&&(E=c),(ie=w.nextSibling)!==null)break;w=O,O=w.parentNode}w=ie}a=p===-1||E===-1?null:{start:p,end:E}}else a=null}a=a||{start:0,end:0}}else a=null;for(Bu={focusedElem:e,selectionRange:a},ql=!1,n=(n&335544064)===n,mt=t,t=n?9270:1024;mt!==null;){if(e=mt,n&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)n&&lu(a[i]);if(e.alternate===null&&(e.flags&2)!==0)n&&ap(e),Ks(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&lu(a),Ks(n);continue}else if(a!==null&&a.memoizedState!==null){n&&ap(e),Ks(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,mt=a):(n&&sp(e),Ks(n))}}Gt=null}function Ks(e){for(;mt!==null;){var t=mt,n=e,a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){n=void 0,l=a.memoizedProps,a=a.memoizedState;var i=t.stateNode;try{var r=Ya(t.type,l);n=i.getSnapshotBeforeUpdate(r,a),i.__reactInternalSnapshotBeforeUpdate=n}catch(c){Qe(t,t.return,c)}}break;case 3:if((l&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Hu(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Hu(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=Dn(a.memoizedProps,a.stateNode),l=t.memoizedProps,l=On(l.default,l.update),l!=="none"&&vl(a,n,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(d(163))}if(a=t.sibling,a!==null){a.return=t.return,mt=a;break}mt=t.return}}function cp(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:wn(e,n),a&4&&vi(5,n);break;case 1:if(wn(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Qe(n,n.return,r)}else{var l=Ya(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Qe(n,n.return,r)}}a&64&&Pf(n),a&512&&gn(n,n.return);break;case 3:if(wn(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Ud(e,t)}catch(r){Qe(n,n.return,r)}}break;case 27:t===null&&a&4&&np(n);case 26:case 5:wn(e,n),t===null&&a&4&&Po(n),a&512&&gn(n,n.return);break;case 12:wn(e,n);break;case 31:wn(e,n),a&4&&mp(e,n);break;case 13:wn(e,n),a&4&&gp(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=ih.bind(null,n),Uh(e,n))));break;case 22:if(a=n.memoizedState!==null||pt,!a){var i=t!==null&&t.memoizedState!==null||Ge;t=pt,l=Ge,pt=a,(Ge=i)&&!l?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),rn(e,n,a)):wn(e,n),pt=t,Ge=l}break;case 30:wn(e,n),a&512&&gn(n,n.return);break;case 7:a&512&&gn(n,n.return);default:wn(e,n)}}function uu(e,t){for(e=e.child;e!==null;)dp(e,t),e=e.sibling}function dp(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=e.stateNode,i=e.memoizedProps.style,r=i!=null&&i.hasOwnProperty("display")?i.display:null;l.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(p){Qe(e,e.return,p)}cu(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,qe=!0}catch(p){Qe(e,e.return,p)}break;case 18:try{var c=e.stateNode;t?am(c,!0):am(e.stateNode,!1)}catch(p){Qe(e,e.return,p)}break;case 22:case 23:e.memoizedState===null&&uu(e,t);break;default:uu(e,t)}}function cu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:dp(n,a);break e;case 22:n.memoizedState===null&&cu(n,a);break e;default:cu(n,a)}}e=e.sibling}}function fp(e){var t=e.alternate;t!==null&&(e.alternate=null,fp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Wi(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var We=null,Bt=!1;function ln(e,t,n){for(n=n.child;n!==null;)pp(e,t,n),n=n.sibling}function pp(e,t,n){if(Tt&&typeof Tt.onCommitFiberUnmount=="function")try{Tt.onCommitFiberUnmount(Sa,n)}catch{}switch(n.tag){case 26:Ge||bt(n,t),ln(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Ge&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ge||bt(n,t),_i(n);var a=We,l=Bt;ga(n.type)&&(We=n.stateNode,Bt=!1),ln(e,t,n),xm(n.stateNode,n.type,n.memoizedProps),We=a,Bt=l;break;case 5:Ge||bt(n,t),_i(n);case 6:if(n.tag===6&&_i(n),a=We,l=Bt,We=null,ln(e,t,n),We=a,Bt=l,We!==null)if(Bt)try{(We.nodeType===9?We.body:We.nodeName==="HTML"?We.ownerDocument.body:We).removeChild(n.stateNode),qe=!0}catch(i){Qe(n,t,i)}else try{We.removeChild(n.stateNode),qe=!0}catch(i){Qe(n,t,i)}break;case 18:We!==null&&(Bt?(e=We,nm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Ul(e)):nm(We,n.stateNode));break;case 4:a=We,l=Bt,We=n.stateNode.containerInfo,Bt=!0,ln(e,t,n),We=a,Bt=l;break;case 0:case 11:case 14:case 15:oa(2,n,t),Ge||oa(4,n,t),ln(e,t,n);break;case 1:Ge||(bt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Wf(n,t,a)),ln(e,t,n);break;case 21:ln(e,t,n);break;case 22:Ge=(a=Ge)||n.memoizedState!==null,ln(e,t,n),Ge=a;break;case 30:bt(n,t),ln(e,t,n);break;case 7:Ge||bt(n,t),ln(e,t,n);break;default:ln(e,t,n)}}function mp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ul(e)}catch(n){Qe(t,t.return,n)}}}function gp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ul(e)}catch(n){Qe(t,t.return,n)}}function K0(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new up),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new up),t;default:throw Error(d(435,e.tag))}}function Js(e,t){var n=K0(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var l=sh.bind(null,e,a);a.then(l,l)}})}function At(e,t,n){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var i=a[l],r=e,c=t,p=c;e:for(;p!==null;){switch(p.tag){case 27:if(ga(p.type)){We=p.stateNode,Bt=!1;break e}break;case 5:We=p.stateNode,Bt=!1;break e;case 3:case 4:We=p.stateNode.containerInfo,Bt=!0;break e}p=p.return}if(We===null)throw Error(d(160));pp(r,c,i),We=null,Bt=!1,r=i.alternate,r!==null&&(r.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)hp(t,e,n),t=t.sibling}var sn=null;function hp(e,t,n){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var r=a[i];r.ref.impl=r.nextImpl}At(t,e,n),jt(e),l&4&&(oa(3,e,e.return),vi(3,e),oa(5,e,e.return));break;case 1:At(t,e,n),jt(e),l&512&&(Ge||a===null||bt(a,a.return)),l&64&&pt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(i=sn,At(t,e,n),jt(e),l&512&&(Ge||a===null||bt(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(pt)e.stateNode=Wp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,l=i.ownerDocument||i;t:switch(t){case"title":a=l.getElementsByTagName("title")[0],(!a||a[Jl]||a[gt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(t),l.head.insertBefore(a,l.querySelector("head > title"))),wt(a,t,n),a[gt]=e,dt(a),t=a;break e;case"link":if(i=km("link","href",l).get(t+(n.href||""))){for(r=0;r<i.length;r++)if(a=i[r],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){i.splice(r,1);break t}}a=l.createElement(t),wt(a,t,n),l.head.appendChild(a);break;case"meta":if(i=km("meta","content",l).get(t+(n.content||""))){for(r=0;r<i.length;r++)if(a=i[r],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){i.splice(r,1);break t}}a=l.createElement(t),wt(a,t,n),l.head.appendChild(a);break;default:throw Error(d(468,t))}a[gt]=e,dt(a),t=a}e.stateNode=t}else pt||Ku(i,e.type,e.stateNode);else e.stateNode=_m(i,n,e.memoizedProps);else l!==n?(l===null?(t=a.stateNode,t===null||Ge||t.parentNode.removeChild(t)):l.count--,n===null?pt||Ku(i,e.type,e.stateNode):_m(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Wo(e,e.memoizedProps,a.memoizedProps);break;case 27:At(t,e,n),jt(e),l&512&&(Ge||a===null||bt(a,a.return)),a!==null&&l&4&&Wo(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=yn,yn=!1,At(t,e,n),yn=i,jt(e),l&512&&(Ge||a===null||bt(a,a.return)),e.flags&32){t=e.stateNode;try{al(t,""),qe=!0}catch(M){Qe(e,e.return,M)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,Wo(e,t,a!==null?a.memoizedProps:t)),l&1024&&(ru=!0);break;case 6:if(At(t,e,n),jt(e),l&4){if(e.stateNode===null)throw Error(d(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,qe=!0}catch(M){Qe(e,e.return,M)}}break;case 3:if(qe=!1,cr=null,i=sn,sn=Oi(t.containerInfo),At(t,e,n),sn=i,jt(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Ul(t.containerInfo)}catch(M){Qe(e,e.return,M)}ru&&(ru=!1,xp(e)),qe=!1;break;case 4:l=yn,yn=pt,a=Lc(),i=sn,sn=Oi(e.stateNode.containerInfo),At(t,e,n),jt(e),sn=i,qe&&ki&&(Zs=!0),qe=a,yn=l;break;case 12:At(t,e,n),jt(e);break;case 31:At(t,e,n),jt(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Js(e,t)));break;case 13:At(t,e,n),jt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ps=it()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Js(e,t)));break;case 22:i=e.memoizedState!==null,r=a!==null&&a.memoizedState!==null;var c=pt,p=Ge,E=yn;pt=c||i,yn=E||i,Ge=p||r,At(t,e,n),Ge=p,yn=E,pt=c,jt(e),l&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||a===null||r||pt||Ge||(t=r||Ge,n=pt,a=Ge,pt=i||pt,Ge=t,ua(e,2),pt=n,Ge=a),!i&&yn||uu(e,i)),l&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Js(e,n))));break;case 19:At(t,e,n),jt(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Js(e,t)));break;case 30:l&512&&(Ge||a===null||bt(a,a.return)),l=Lc(),i=ki,r=(n&335544064)===n,c=e.memoizedProps,ki=r&&On(c.default,c.update)!=="none",At(t,e,n),jt(e),r&&a!==null&&qe&&(e.flags|=4),ki=i,qe=l;break;case 21:break;case 7:l&512&&(Ge||a===null||bt(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:At(t,e,n),jt(e)}}function jt(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(tp(a)){n=a;break}a=a.return}a=null;for(var l=e.return;l!==null;){if($o(l)){var i=l.stateNode;a===null?a=[i]:a.push(i)}if(Io(l))break;l=l.return}var r=a;if(n==null)throw Error(d(160));switch(n.tag){case 27:var c=n.stateNode,p=eu(e);Vs(e,p,c,r);break;case 5:var E=n.stateNode;n.flags&32&&(al(E,""),n.flags&=-33);var M=eu(e);Vs(e,M,E,r);break;case 3:case 4:var V=n.stateNode.containerInfo,w=eu(e);tu(e,w,V,r);break;default:throw Error(d(161))}}catch(O){Qe(e,e.return,O)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function xp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;xp(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,ql=!0,t.reset(),ql=!1),e=e.sibling}}function _l(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)yp(t,e),t=t.sibling;else op(t)}function yp(e,t){var n=e.alternate;if(n===null)nu(e,!1);else switch(e.tag){case 3:if(ou=bn=!1,lp(),_l(t,e),!bn&&!Zs){if(e=hn,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var l=e[a+1];im(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ou=!0}hn=null;break;case 5:_l(t,e);break;case 4:a=bn,bn=!1,_l(t,e),bn&&(Zs=!0),bn=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?nu(e,!1):_l(t,e));break;case 30:a=bn,l=lp(),bn=!1,_l(t,e),bn&&(e.flags|=4);var i=e.memoizedProps,r=e.stateNode;t=Dn(i,r),r=Dn(n.memoizedProps,r);var c=On(i.default,i.update);c==="none"?t=!1:(i=n.memoizedState,n.memoizedState=null,n=e.child,Mt=0,t=su(e,n,t,r,c,i,!0),Mt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(jl(e,e.memoizedProps.onUpdate),hn=l):l!==null&&(l.push.apply(l,hn),hn=l),bn=(e.flags&32)!==0?!0:a;break;default:_l(t,e)}}function wn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)cp(e,t.alternate,t),t=t.sibling}function ua(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:oa(4,n,n.return),ua(n,a);break;case 1:bt(n,n.return);var l=n.stateNode;typeof l.componentWillUnmount=="function"&&Wf(n,n.return,l),ua(n,a);break;case 27:(a&2)!==0&&xm(n.stateNode,n.type,n.memoizedProps);case 5:bt(n,n.return),n.tag!==5&&n.tag!==27||_i(n),ua(n,a);break;case 6:_i(n);break;case 26:bt(n,n.return),l=n.stateNode,n.memoizedState!==null||l===null||Ge||l.parentNode.removeChild(l),ua(n,a);break;case 22:n.memoizedState===null&&ua(n,a);break;case 30:bt(n,n.return),ua(n,a);break;case 7:bt(n,n.return);default:ua(n,a)}e=e.sibling}}function rn(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,l=e,i=t,r=i.flags,c=(n&1)!==0;switch(i.tag){case 0:case 11:case 15:rn(l,i,n),vi(4,i);break;case 1:if(rn(l,i,n),a=i,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(M){Qe(a,a.return,M)}if(a=i,l=a.updateQueue,l!==null){var p=a.stateNode;try{var E=l.shared.hiddenCallbacks;if(E!==null)for(l.shared.hiddenCallbacks=null,l=0;l<E.length;l++)qd(E[l],p)}catch(M){Qe(a,a.return,M)}}c&&r&64&&Pf(i),gn(i,i.return);break;case 27:(n&2)!==0&&np(i);case 5:i.tag!==5&&i.tag!==27||ep(i),rn(l,i,n),c&&a===null&&r&4&&Po(i),gn(i,i.return);break;case 6:ep(i);break;case 26:p=i.stateNode,i.memoizedState!==null||p===null||pt||Ku(Oi(p.ownerDocument),i.type,p),rn(l,i,n),c&&a===null&&r&4&&Po(i),gn(i,i.return);break;case 12:rn(l,i,n);break;case 31:rn(l,i,n),c&&r&4&&mp(l,i);break;case 13:rn(l,i,n),c&&r&4&&gp(l,i);break;case 22:i.memoizedState===null&&rn(l,i,n),gn(i,i.return);break;case 30:rn(l,i,n),gn(i,i.return);break;case 7:gn(i,i.return);default:rn(l,i,n)}t=t.sibling}}function du(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&oi(n))}function fu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&oi(e))}function Wt(e,t,n,a){var l=(n&335544064)===n;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)bp(e,t,n,a),t=t.sibling;else l&&rp(t)}function bp(e,t,n,a){var l=(n&335544064)===n;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Xs(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:Wt(e,t,n,a),i&2048&&vi(9,t);break;case 1:Wt(e,t,n,a);break;case 3:Wt(e,t,n,a),l&&ou&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&oi(i)));break;case 12:if(i&2048){Wt(e,t,n,a),i=t.stateNode;try{var r=t.memoizedProps,c=r.id,p=r.onPostCommit;typeof p=="function"&&p(c,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(E){Qe(t,t.return,E)}}else Wt(e,t,n,a);break;case 31:Wt(e,t,n,a);break;case 13:Wt(e,t,n,a);break;case 23:break;case 22:r=t.stateNode,c=t.alternate,t.memoizedState!==null?(l&&c!==null&&c.memoizedState===null&&Xs(c),r._visibility&2?Wt(e,t,n,a):Ei(e,t)):(l&&c!==null&&c.memoizedState!==null&&Xs(t),r._visibility&2?Wt(e,t,n,a):(r._visibility|=2,kl(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),i&2048&&du(c,t);break;case 24:Wt(e,t,n,a),i&2048&&fu(t.alternate,t);break;case 30:l&&(i=t.alternate,i!==null&&(xn(i.child,!0),xn(t.child,!0))),Wt(e,t,n,a);break;default:Wt(e,t,n,a)}}function kl(e,t,n,a,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,r=t,c=n,p=a,E=r.flags;switch(r.tag){case 0:case 11:case 15:kl(i,r,c,p,l),vi(8,r);break;case 23:break;case 22:var M=r.stateNode;r.memoizedState!==null?M._visibility&2?kl(i,r,c,p,l):Ei(i,r):(M._visibility|=2,kl(i,r,c,p,l)),l&&E&2048&&du(r.alternate,r);break;case 24:kl(i,r,c,p,l),l&&E&2048&&fu(r.alternate,r);break;default:kl(i,r,c,p,l)}t=t.sibling}}function Ei(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:Ei(n,a),l&2048&&du(a.alternate,a);break;case 24:Ei(n,a),l&2048&&fu(a.alternate,a);break;default:Ei(n,a)}t=t.sibling}}var Qa=8192;function Xa(e,t,n){if(e.subtreeFlags&Qa)for(e=e.child;e!==null;)wp(e,t,n),e=e.sibling}function wp(e,t,n){switch(e.tag){case 26:Xa(e,t,n),e.flags&Qa&&(e.memoizedState!==null?ex(n,sn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Nm(n,e)));break;case 5:Xa(e,t,n),e.flags&Qa&&(e=e.stateNode,(t&335544128)===t&&Nm(n,e));break;case 3:case 4:var a=sn;sn=Oi(e.stateNode.containerInfo),Xa(e,t,n),sn=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Qa,Qa=16777216,Xa(e,t,n),Qa=a):Xa(e,t,n));break;case 30:if((e.flags&Qa)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var l=e.stateNode;l.paired=null,Gt===null&&(Gt=new Map),Gt.set(a,l)}Xa(e,t,n);break;default:Xa(e,t,n)}}function vp(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ti(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];mt=a,kp(a,e)}vp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)_p(e),e=e.sibling}function _p(e){switch(e.tag){case 0:case 11:case 15:Ti(e),e.flags&2048&&oa(9,e,e.return);break;case 3:Ti(e);break;case 12:Ti(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Is(e)):Ti(e);break;default:Ti(e)}}function Is(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];mt=a,kp(a,e)}vp(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:oa(8,t,t.return),Is(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Is(t));break;default:Is(t)}e=e.sibling}}function kp(e,t){for(;mt!==null;){var n=mt;switch(n.tag){case 0:case 11:case 15:oa(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:oi(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,mt=a;else e:for(n=e;mt!==null;){a=mt;var l=a.sibling,i=a.return;if(fp(a),a===n){mt=null;break e}if(l!==null){l.return=i,mt=l;break e}mt=i}}}var J0={getCacheForType:function(e){var t=ht(st),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ht(st).controller.signal}},I0=typeof WeakMap=="function"?WeakMap:Map,He=0,Ke=null,Me=null,ze=0,Ye=0,Vt=null,ca=!1,El=!1,pu=!1,Hn=0,nt=0,da=0,Za=0,$s=0,Yt=0,Tl=0,Si=null,zt=null,mu=!1,Ps=0,Ep=0,Ws=1/0,er=null,fa=null,et=0,on=null,Ka=null,vn=0,gu=0,hu=null,Tp=null,Sl=null,Nl=null,Al=null,Ni=0,tr=null;function Qt(){return(He&2)!==0&&ze!==0?ze&-ze:Y.T!==null?Su():Nc()}function Sp(){if(Yt===0)if((ze&536870912)===0||De){var e=Ji;Ji<<=1,(Ji&3932160)===0&&(Ji=262144),Yt=e}else Yt=536870912;return e=xt.current,e!==null&&(e.flags|=32),Yt}function jl(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=sm(Dn(e.memoizedProps,n))),Nl===null&&(Nl=[]),Nl.push(t.bind(null,a))}}function Lt(e,t,n){(e===Ke&&(Ye===2||Ye===9)||e.cancelPendingCommit!==null)&&(Cl(e,0),pa(e,ze,Yt,!1)),Kl(e,n),((He&2)===0||e!==Ke)&&(e===Ke&&((He&2)===0&&(Za|=n),nt===4&&pa(e,ze,Yt,!1)),_n(e))}function Np(e,t,n){if((He&6)!==0)throw Error(d(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Zl(e,t),l=a?W0(e,t):yu(e,t,!0),i=a;do{if(l===0){El&&!a&&pa(e,t,0,!1);break}else{if(n=e.current.alternate,i&&!$0(n)){l=yu(e,t,!1),i=!1;continue}if(l===2){if(i=t,e.errorRecoveryDisabledLanes&i)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var c=e;l=Si;var p=c.current.memoizedState.isDehydrated;if(p&&(Cl(c,r).flags|=256),r=yu(c,r,!1),r!==2&&r!==6){if(pu&&!p){c.errorRecoveryDisabledLanes|=i,Za|=i,l=4;break e}i=zt,zt=l,i!==null&&(zt===null?zt=i:zt.push.apply(zt,i))}l=r}if(i=!1,l!==2)continue}}if(l===1){Cl(e,0),pa(e,t,0,!0);break}e:{switch(a=e,i=l,i){case 0:case 1:throw Error(d(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:pa(a,t,Yt,!ca);break e;case 2:zt=null;break;case 3:case 5:break;default:throw Error(d(329))}if((t&62914560)===t&&(l=Ps+300-it(),10<l)){if(pa(a,t,Yt,!ca),$i(a,0,!0)!==0)break e;vn=t,a.timeoutHandle=Fu(Ap.bind(null,a,n,zt,er,mu,t,Yt,Za,Tl,ca,i,"Throttled",-0,0),l);break e}Ap(a,n,zt,er,mu,t,Yt,Za,Tl,ca,i,null,-0,0)}}break}while(!0);_n(e)}function Ap(e,t,n,a,l,i,r,c,p,E,M,V,w,O){e.timeoutHandle=-1;var ie=t.subtreeFlags,pe=(i&335544064)===i;if(V=null,(pe||ie&8192||(ie&16785408)===16785408)&&(V={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:fn},Gt=null,wp(t,i,V),pe&&(ie=V,pe=e.containerInfo,pe=(pe.nodeType===9?pe:pe.ownerDocument).__reactViewTransition,pe!=null&&(ie.count++,ie.waitingForViewTransition=!0,ie=zi.bind(ie),pe.finished.then(ie,ie))),ie=(i&62914560)===i?Ps-it():(i&4194048)===i?Ep-it():0,ie=tx(V,ie),ie!==null)){vn=i,e.cancelPendingCommit=ie(Lp.bind(null,e,t,i,n,a,l,r,c,p,E,M,V,null,w,O)),pa(e,i,r,!E);return}Lp(e,t,i,n,a,l,r,c,p,E,M,V)}function $0(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],i=l.getSnapshot;l=l.value;try{if(!Ut(i(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function pa(e,t,n,a){t=_c(e,t),t&=~$s,t&=~Za,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var i=31-Rt(l),r=1<<i;a[i]=-1,l&=~r}n!==0&&Ec(e,n,t)}function nr(){return(He&6)===0?(Ai(0),!1):!0}function xu(){if(Me!==null){if(Ye===0)var e=Me.return;else e=Me,zn=za=null,To(e),hl=null,di=0,e=Me;for(;e!==null;)$f(e.alternate,e),e=e.return;Me=null}}function Cl(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,vh(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),vn=0,xu(),Ke=e,Me=n=Mn(e.current,null),ze=t,Ye=0,Vt=null,ca=!1,El=Zl(e,t),pu=!1,Tl=Yt=$s=Za=da=nt=0,zt=Si=null,mu=!1,Hn=_c(e,t),cs(),n}function jp(e,t){Ne=null,Y.H=zs,t===gl||t===vs?(t=zd(),Ye=3):t===fo?(t=zd(),Ye=4):Ye=t===Uo?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Vt=t,Me===null&&(nt=1,Ls(e,Jt(t,e.current)))}function Cp(){var e=xt.current;return e===null?!0:(ze&4194048)===ze?kt===null:(ze&62914560)===ze||(ze&536870912)!==0?e===kt:!1}function Dp(){var e=Y.H;return Y.H=zs,e===null?zs:e}function Op(){var e=Y.A;return Y.A=J0,e}function ar(){nt=4,ca||(ze&4194048)!==ze&&xt.current!==null||(El=!0),(da&134217727)===0&&(Za&134217727)===0||Ke===null||pa(Ke,ze,Yt,!1)}function yu(e,t,n){var a=He;He|=2;var l=Dp(),i=Op();(Ke!==e||ze!==t)&&(er=null,Cl(e,t)),t=!1;var r=nt;e:do try{if(Ye!==0&&Me!==null){var c=Me,p=Vt;switch(Ye){case 8:xu(),r=6;break e;case 3:case 2:case 9:case 6:xt.current===null&&(t=!0);var E=Ye;if(Ye=0,Vt=null,Dl(e,c,p,E),n&&El){r=0;break e}break;default:E=Ye,Ye=0,Vt=null,Dl(e,c,p,E)}}P0(),r=nt;break}catch(M){jp(e,M)}while(!0);return t&&e.shellSuspendCounter++,zn=za=null,He=a,Y.H=l,Y.A=i,Me===null&&(Ke=null,ze=0,cs()),r}function P0(){for(;Me!==null;)Mp(Me)}function W0(e,t){var n=He;He|=2;var a=Dp(),l=Op();Ke!==e||ze!==t?(er=null,Ws=it()+500,Cl(e,t)):El=Zl(e,t);e:do try{if(Ye!==0&&Me!==null){t=Me;var i=Vt;t:switch(Ye){case 1:Ye=0,Vt=null,Dl(e,t,i,1);break;case 2:case 9:if(Md(i)){Ye=0,Vt=null,Bp(t);break}t=function(){Ye!==2&&Ye!==9||Ke!==e||(Ye=7),_n(e)},i.then(t,t);break e;case 3:Ye=7;break e;case 4:Ye=5;break e;case 7:Md(i)?(Ye=0,Vt=null,Bp(t)):(Ye=0,Vt=null,Dl(e,t,i,7));break;case 5:var r=null;switch(Me.tag){case 26:r=Me.memoizedState;case 5:case 27:var c=Me;if(r?Tm(r):c.stateNode.complete){Ye=0,Vt=null;var p=c.sibling;if(p!==null)Me=p;else{var E=c.return;E!==null?(Me=E,lr(E)):Me=null}break t}}Ye=0,Vt=null,Dl(e,t,i,5);break;case 6:Ye=0,Vt=null,Dl(e,t,i,6);break;case 8:xu(),nt=6;break e;default:throw Error(d(462))}}eh();break}catch(M){jp(e,M)}while(!0);return zn=za=null,Y.H=a,Y.A=l,He=n,Me!==null?0:(Ke=null,ze=0,cs(),nt)}function eh(){for(;Me!==null&&!$a();)Mp(Me)}function Mp(e){var t=Jf(e.alternate,e,Hn);e.memoizedProps=e.pendingProps,t===null?lr(e):Me=t}function Bp(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Gf(n,t,t.pendingProps,t.type,void 0,ze);break;case 11:t=Gf(n,t,t.pendingProps,t.type.render,t.ref,ze);break;case 5:To(t);var a=t;a===ft&&(De?(hs(a),a.tag===5&&a.stateNode!=null&&($e=a.stateNode)):(hs(a),De=!0));default:$f(n,t),t=Me=_d(t,Hn),t=Jf(n,t,Hn)}e.memoizedProps=e.pendingProps,t===null?lr(e):Me=t}function Dl(e,t,n,a){zn=za=null,To(t),hl=null,di=0;var l=t.return;try{if(H0(e,l,t,n,ze)){nt=1,Ls(e,Jt(n,e.current)),Me=null;return}}catch(i){if(l!==null)throw Me=l,i;nt=1,Ls(e,Jt(n,e.current)),Me=null;return}t.flags&32768?(De||a===1?e=!0:El||(ze&536870912)!==0?e=!1:(ca=e=!0,(a===2||a===9||a===3||a===6)&&(a=xt.current,a!==null&&a.tag===13&&(a.flags|=16384))),zp(t,e)):lr(t)}function lr(e){var t=e;do{if((t.flags&32768)!==0){zp(t,ca);return}e=t.return;var n=Q0(t.alternate,t,Hn);if(n!==null){Me=n;return}if(t=t.sibling,t!==null){Me=t;return}Me=t=e}while(t!==null);nt===0&&(nt=5)}function zp(e,t){do{var n=X0(e.alternate,e);if(n!==null){n.flags&=32767,Me=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Me=e;return}Me=e=n}while(e!==null);nt=6,Me=null}function Lp(e,t,n,a,l,i,r,c,p,E,M,V){e.cancelPendingCommit=null;do ir();while(et!==0);if((He&6)!==0)throw Error(d(327));if(t!==null){if(t===e.current)throw Error(d(177));e===Ke&&(Me=Ke=null,ze=0),Ka=t,on=e,vn=n,hu=l,Tp=a,th(e,t,n,r,c,p,V)}}function th(e,t,n,a,l,i,r){var c=t.lanes|t.childLanes;if(gu=c,c|=Pr,Ng(e,n,c,a,l,i),Nl=null,(n&335544064)===n?(Al=j0(e),a=10262):(Al=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,rh(Ue,function(){return _u(),null})):(e.callbackNode=null,e.callbackPriority=0),Ys=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=Y.T,Y.T=null,l=Q.p,Q.p=2,i=He,He|=4;try{Z0(e,t,n)}finally{He=i,Q.p=l,Y.T=a}}et=1,Ys?Sl=Nh(r,e.containerInfo,Al,bu,wu,ah,vu,_u,nh):(bu(),wu(),vu())}function nh(e){if(et!==0){var t=on.onRecoverableError;t(e,{componentStack:null})}}function ah(){et===3&&(et=0,yp(Ka,on),et=4)}function bu(){if(et===1){et=0;var e=on,t=Ka,n=vn,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=Y.T,Y.T=null;var l=Q.p;Q.p=2;var i=He;He|=4;try{ki=Zs=!1,hp(t,e,n),n=Bu;var r=fd(e.containerInfo),c=n.focusedElem,p=n.selectionRange;if(r!==c&&c&&c.ownerDocument&&dd(c.ownerDocument.documentElement,c)){if(p!==null&&Zr(c)){var E=p.start,M=p.end;if(M===void 0&&(M=E),"selectionStart"in c)c.selectionStart=E,c.selectionEnd=Math.min(M,c.value.length);else{var V=c.ownerDocument||document,w=V&&V.defaultView||window;if(w.getSelection){var O=w.getSelection(),ie=c.textContent.length,pe=Math.min(p.start,ie),Ae=p.end===void 0?pe:Math.min(p.end,ie);!O.extend&&pe>Ae&&(r=Ae,Ae=pe,pe=r);var k=cd(c,pe),g=cd(c,Ae);if(k&&g&&(O.rangeCount!==1||O.anchorNode!==k.node||O.anchorOffset!==k.offset||O.focusNode!==g.node||O.focusOffset!==g.offset)){var D=V.createRange();D.setStart(k.node,k.offset),O.removeAllRanges(),pe>Ae?(O.addRange(D),O.extend(g.node,g.offset)):(D.setEnd(g.node,g.offset),O.addRange(D))}}}}for(V=[],O=c;O=O.parentNode;)O.nodeType===1&&V.push({element:O,left:O.scrollLeft,top:O.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<V.length;c++){var H=V[c];H.element.scrollLeft=H.left,H.element.scrollTop=H.top}}ql=!!Mu,Bu=Mu=null}finally{He=i,Q.p=l,Y.T=a}}e.current=t,et=2}}function wu(){if(et===2){et=0;var e=on,t=Ka,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Y.T,Y.T=null;var a=Q.p;Q.p=2;var l=He;He|=4;try{cp(e,t.alternate,t)}finally{He=l,Q.p=a,Y.T=n}}et=3}}function vu(){if(et===4||et===3){et=0;var e=Sl;Sl=null,Zn();var t=on,n=Ka,a=vn,l=Tp,i=(a&335544064)===a?10262:10256;if((n.subtreeFlags&i)!==0||(n.flags&i)!==0?et=5:(et=0,Ka=on=null,Fp(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(fa=null),jr(a),n=n.stateNode,Tt&&typeof Tt.onCommitFiberRoot=="function")try{Tt.onCommitFiberRoot(Sa,n,void 0,(n.current.flags&128)===128)}catch{}if(l!==null){n=Y.T,i=Q.p,Q.p=2,Y.T=null;try{for(var r=t.onRecoverableError,c=0;c<l.length;c++){var p=l[c];r(p.value,{componentStack:p.stack})}}finally{Y.T=n,Q.p=i}}if(l=Nl,r=Al,Al=null,l!==null&&(Nl=null,r===null&&(r=[]),e!==null))for(p=0;p<l.length;p++)n=(0,l[p])(r),n!==void 0&&e.finished.finally(n);(vn&3)!==0&&ir(),_n(t),i=t.pendingLanes,(a&261930)!==0&&(i&42)!==0?t===tr?Ni++:(Ni=0,tr=t):(Ni=0,tr=null),Ai(0)}}function Fp(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,oi(t)))}function ir(){return Sl!==null&&(Sl.skipTransition(),Sl=null),bu(),wu(),vu(),_u()}function _u(){if(et!==5)return!1;var e=on,t=gu;gu=0;var n=jr(vn),a=Y.T,l=Q.p;try{Q.p=32>n?32:n,Y.T=null,n=hu,hu=null;var i=on,r=vn;if(et=0,Ka=on=null,vn=0,(He&6)!==0)throw Error(d(331));var c=He;if(He|=4,_p(i.current),bp(i,i.current,r,n),He=c,Ai(0,!1),Tt&&typeof Tt.onPostCommitFiberRoot=="function")try{Tt.onPostCommitFiberRoot(Sa,i)}catch{}return!0}finally{Q.p=l,Y.T=a,Fp(e,t)}}function Rp(e,t,n){t=Jt(n,t),t=qo(e.stateNode,t,2),e=la(e,t,2),e!==null&&(Kl(e,2),_n(e))}function Qe(e,t,n){if(e.tag===3)Rp(e,e,n);else for(;t!==null;){if(t.tag===3){Rp(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(fa===null||!fa.has(a))){e=Jt(n,e),n=Bf(2),a=la(t,n,2),a!==null&&(zf(n,a,t,e),Kl(a,2),_n(a));break}}t=t.return}}function ku(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new I0;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(pu=!0,l.add(n),e=lh.bind(null,e,t,n),t.then(e,e))}function lh(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ke===e&&(ze&n)===n&&((nt===4||nt===3&&(ze&62914560)===ze&&300>it()-Ps)&&(He&2)===0?Cl(e,0):$s|=n,Tl===ze&&(Tl=0)),_n(e)}function qp(e,t){t===0&&(t=kc()),e=Oa(e,t),e!==null&&(Kl(e,t),_n(e))}function ih(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qp(e,n)}function sh(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(d(314))}a!==null&&a.delete(t),qp(e,n)}function rh(e,t){return Ql(e,t)}var Ol=null,Ml=null,Eu=!1,sr=!1,Tu=!1,ma=0;function _n(e){e!==Ml&&e.next===null&&(Ml===null?Ol=Ml=e:Ml=Ml.next=e),sr=!0,Eu||(Eu=!0,uh())}function Ai(e,t){if(!Tu&&sr){Tu=!0;do for(var n=!1,a=Ol;a!==null;){if(e!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var r=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-Rt(42|e)+1)-1,i&=l&~(r&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,Vp(a,i))}else i=ze,i=$i(a,a===Ke?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||Zl(a,i)||(n=!0,Vp(a,i));a=a.next}while(n);Tu=!1}}function oh(){Up()}function Up(){sr=Eu=!1;var e=0;ma!==0&&wh()&&(e=ma);for(var t=it(),n=null,a=Ol;a!==null;){var l=a.next,i=Hp(a,t);i===0?(a.next=null,n===null?Ol=l:n.next=l,l===null&&(Ml=n)):(n=a,(e!==0||(i&3)!==0)&&(sr=!0)),a=l}et!==0&&et!==5||Ai(e),ma!==0&&(ma=0)}function Hp(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var r=31-Rt(i),c=1<<r,p=l[r];p===-1?((c&n)===0||(c&a)!==0)&&(l[r]=Sg(c,t)):p<=t&&(e.expiredLanes|=c),i&=~c}if(t=Ke,n=ze,n=$i(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Ye===2||Ye===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Xl(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Zl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&Xl(a),jr(n)){case 2:case 8:n=je;break;case 32:n=Ue;break;case 268435456:n=Ft;break;default:n=Ue}return a=Gp.bind(null,e),n=Ql(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&Xl(a),e.callbackPriority=2,e.callbackNode=null,2}function Gp(e,t){if(et!==0&&et!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(ir()&&e.callbackNode!==n)return null;var a=ze;return a=$i(e,e===Ke?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(Np(e,a,t),Hp(e,it()),e.callbackNode!=null&&e.callbackNode===n?Gp.bind(null,e):null)}function Vp(e,t){if(ir())return null;Np(e,t,!0)}function uh(){_h(function(){(He&6)!==0?Ql(re,oh):Up()})}function Su(){if(ma===0){var e=Ra;e===0&&(e=Ki,Ki<<=1,(Ki&261888)===0&&(Ki=256)),ma=e}return ma}function Yp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ns(e)}function ch(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var i=Yp((l[Dt]||null).action),r=a.submitter;r&&(t=(t=r[Dt]||null)?Yp(t.formAction):r.getAttribute("formAction"),t!==null&&(i=t,r=null));var c=new ss("action","action",null,a,l);e.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(ma!==0){var p=new FormData(l,r);Bo(n,{pending:!0,data:p,method:l.method,action:i},null,p)}}else typeof i=="function"&&(c.preventDefault(),p=new FormData(l,r),Bo(n,{pending:!0,data:p,method:l.method,action:i},i,p))},currentTarget:l}]})}}for(var Nu=0;Nu<$r.length;Nu++){var Au=$r[Nu],dh=Au.toLowerCase(),fh=Au[0].toUpperCase()+Au.slice(1);an(dh,"on"+fh)}an(gd,"onAnimationEnd"),an(hd,"onAnimationIteration"),an(xd,"onAnimationStart"),an("dblclick","onDoubleClick"),an("focusin","onFocus"),an("focusout","onBlur"),an(v0,"onTransitionRun"),an(_0,"onTransitionStart"),an(k0,"onTransitionCancel"),an(yd,"onTransitionEnd"),tl("onMouseEnter",["mouseout","mouseover"]),tl("onMouseLeave",["mouseout","mouseover"]),tl("onPointerEnter",["pointerout","pointerover"]),tl("onPointerLeave",["pointerout","pointerover"]),ja("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ja("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ja("onBeforeInput",["compositionend","keypress","textInput","paste"]),ja("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ja("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ja("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ji="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ph=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ji));function Qp(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var i=void 0;if(t)for(var r=a.length-1;0<=r;r--){var c=a[r],p=c.instance,E=c.currentTarget;if(c=c.listener,p!==i&&l.isPropagationStopped())break e;i=c,l.currentTarget=E;try{i(l)}catch(M){us(M)}l.currentTarget=null,i=p}else for(r=0;r<a.length;r++){if(c=a[r],p=c.instance,E=c.currentTarget,c=c.listener,p!==i&&l.isPropagationStopped())break e;i=c,l.currentTarget=E;try{i(l)}catch(M){us(M)}l.currentTarget=null,i=p}}}}function Be(e,t){var n=t[jc];n===void 0&&(n=t[jc]=new Set);var a=e+"__bubble";n.has(a)||(Xp(t,e,2,!1),n.add(a))}function ju(e,t,n){var a=0;t&&(a|=4),Xp(n,e,a,t)}var rr="_reactListening"+Math.random().toString(36).slice(2);function Cu(e){if(!e[rr]){e[rr]=!0,Oc.forEach(function(n){n!=="selectionchange"&&(ph.has(n)||ju(n,!1,e),ju(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[rr]||(t[rr]=!0,ju("selectionchange",!1,t))}}function Xp(e,t,n,a){switch(zm(t)){case 2:var l=ix;break;case 8:l=sx;break;default:l=Iu}n=l.bind(null,t,n,e),l=void 0,!Fr||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function Du(e,t,n,a,l){var i=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var c=a.stateNode.containerInfo;if(c===l)break;if(r===4)for(r=a.return;r!==null;){var p=r.tag;if((p===3||p===4)&&r.stateNode.containerInfo===l)return;r=r.return}for(;c!==null;){if(r=Aa(c),r===null)return;if(p=r.tag,p===5||p===6||p===26||p===27){a=i=r;continue e}c=c.parentNode}}a=a.return}Qc(function(){var E=i,M=zr(n),V=[];e:{var w=bd.get(e);if(w!==void 0){var O=ss,ie=e;switch(e){case"keypress":if(ls(n)===0)break e;case"keydown":case"keyup":O=$g;break;case"focusin":ie="focus",O=Hr;break;case"focusout":ie="blur",O=Hr;break;case"beforeblur":case"afterblur":O=Hr;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":O=Kc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":O=qg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":O=n0;break;case gd:case hd:case xd:O=Gg;break;case yd:O=l0;break;case"scroll":case"scrollend":O=Fg;break;case"wheel":O=s0;break;case"copy":case"cut":case"paste":O=Yg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":O=Ic;break;case"submit":O=e0;break;case"toggle":case"beforetoggle":O=o0}var pe=(t&4)!==0,Ae=!pe&&(e==="scroll"||e==="scrollend"),k=pe?w!==null?w+"Capture":null:w;pe=[];for(var g=E,D;g!==null;){var H=g;if(D=H.stateNode,H=H.tag,H!==5&&H!==26&&H!==27||D===null||k===null||(H=$l(g,k),H!=null&&pe.push(Ci(g,H,D))),Ae)break;g=g.return}0<pe.length&&(w=new O(w,ie,null,n,M),V.push({event:w,listeners:pe}))}}if((t&7)===0){e:{if(O=e==="mouseover"||e==="pointerover",w=e==="mouseout"||e==="pointerout",O&&n!==Br&&(ie=n.relatedTarget||n.fromElement)&&(Aa(ie)||ie[Pa]))break e;(w||O)&&(ie=M.window===M?M:(O=M.ownerDocument)?O.defaultView||O.parentWindow:window,w?(O=n.relatedTarget||n.toElement,w=E,O=O?Aa(O):null,O!==null&&(Ae=L(O),pe=O.tag,O!==Ae||pe!==5&&pe!==27&&pe!==6)&&(O=null)):(w=null,O=E),w!==O&&(pe=Kc,H="onMouseLeave",k="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(pe=Ic,H="onPointerLeave",k="onPointerEnter",g="pointer"),Ae=w==null?ie:Il(w),D=O==null?ie:Il(O),ie=new pe(H,g+"leave",w,n,M),ie.target=Ae,ie.relatedTarget=D,H=null,Aa(M)===E&&(pe=new pe(k,g+"enter",O,n,M),pe.target=D,pe.relatedTarget=Ae,H=pe),Ae=H,pe=w&&O?F(w,O,mh):null,w!==null&&Zp(V,ie,w,pe,!1),O!==null&&Ae!==null&&Zp(V,Ae,O,pe,!0)))}e:{if(w=E?Il(E):window,O=w.nodeName&&w.nodeName.toLowerCase(),O==="select"||O==="input"&&w.type==="file")var ue=ld;else if(nd(w))if(id)ue=y0;else{ue=h0;var Le=g0}else O=w.nodeName,!O||O.toLowerCase()!=="input"||w.type!=="checkbox"&&w.type!=="radio"?E&&Mr(E.elementType)&&(ue=ld):ue=x0;if(ue&&(ue=ue(e,E))){ad(V,ue,n,M);break e}Le&&Le(e,w,E)}switch(Le=E?Il(E):window,e){case"focusin":(nd(Le)||Le.contentEditable==="true")&&(rl=Le,Kr=E,ii=null);break;case"focusout":ii=Kr=rl=null;break;case"mousedown":Jr=!0;break;case"contextmenu":case"mouseup":case"dragend":Jr=!1,pd(V,n,M);break;case"selectionchange":if(w0)break;case"keydown":case"keyup":pd(V,n,M)}var he;if(Vr)e:{switch(e){case"compositionstart":var we="onCompositionStart";break e;case"compositionend":we="onCompositionEnd";break e;case"compositionupdate":we="onCompositionUpdate";break e}we=void 0}else sl?ed(e,n)&&(we="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(we="onCompositionStart");we&&($c&&n.locale!=="ko"&&(sl||we!=="onCompositionStart"?we==="onCompositionEnd"&&sl&&(he=Xc()):(Jn=M,Rr="value"in Jn?Jn.value:Jn.textContent,sl=!0)),Le=or(E,we),0<Le.length&&(we=new Jc(we,e,null,n,M),V.push({event:we,listeners:Le}),he?we.data=he:(he=td(n),he!==null&&(we.data=he)))),(he=c0?d0(e,n):f0(e,n))&&(we=or(E,"onBeforeInput"),0<we.length&&(Le=new Jc("onBeforeInput","beforeinput",null,n,M),V.push({event:Le,listeners:we}),Le.data=he)),ch(V,e,E,n,M)}Qp(V,t)})}function Ci(e,t,n){return{instance:e,listener:t,currentTarget:n}}function or(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=$l(e,n),l!=null&&a.unshift(Ci(e,l,i)),l=$l(e,t),l!=null&&a.push(Ci(e,l,i))),e.tag===3)return a;e=e.return}return[]}function mh(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Zp(e,t,n,a,l){for(var i=t._reactName,r=[];n!==null&&n!==a;){var c=n,p=c.alternate,E=c.stateNode;if(c=c.tag,p!==null&&p===a)break;c!==5&&c!==26&&c!==27||E===null||(p=E,l?(E=$l(n,i),E!=null&&r.unshift(Ci(n,E,p))):l||(E=$l(n,i),E!=null&&r.push(Ci(n,E,p)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var gh=/\r\n?/g,hh=/\u0000|\uFFFD/g;function Kp(e){return(typeof e=="string"?e:""+e).replace(gh,`
`).replace(hh,"")}function Jp(e,t){return t=Kp(t),Kp(e)===t}function Xe(e,t,n,a,l,i){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||al(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&al(e,""+a);else return;break;case"className":ts(e,"class",a);break;case"tabIndex":ts(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":ts(e,n,a);break;case"style":Vc(e,a,i);return;case"data":if(t!=="object"){ts(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ns(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(t!=="input"&&Xe(e,t,"name",l.name,l,null),Xe(e,t,"formEncType",l.formEncType,l,null),Xe(e,t,"formMethod",l.formMethod,l,null),Xe(e,t,"formTarget",l.formTarget,l,null)):(Xe(e,t,"encType",l.encType,l,null),Xe(e,t,"method",l.method,l,null),Xe(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ns(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=fn);return;case"onScroll":a!=null&&Be("scroll",e);return;case"onScrollEnd":a!=null&&Be("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(d(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(d(60));(i!=null?i.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=ns(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":Be("beforetoggle",e),Be("toggle",e),es(e,"popover",a);break;case"xlinkActuate":jn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":jn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":jn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":jn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":jn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":jn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":jn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":jn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":jn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":es(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=zg.get(n)||n,es(e,n,a);else return}qe=!0}function Ou(e,t,n,a,l,i){switch(n){case"style":Vc(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(d(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(d(60));(i!=null?i.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")al(e,a);else if(typeof a=="number"||typeof a=="bigint")al(e,""+a);else return;break;case"onScroll":a!=null&&Be("scroll",e);return;case"onScrollEnd":a!=null&&Be("scrollend",e);return;case"onClick":a!=null&&(e.onclick=fn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Mc.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),i=n.slice(2,l?n.length-7:void 0),t=e[Dt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(i,t,l),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(i,a,l);break e}qe=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):es(e,n,a)}return}qe=!0}function wt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Be("error",e),Be("load",e);var a=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var r=n[i];if(r!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:Xe(e,t,i,r,n,null)}}l&&Xe(e,t,"srcSet",n.srcSet,n,null),a&&Xe(e,t,"src",n.src,n,null);return;case"input":Be("invalid",e);var c=i=r=l=null,p=null,E=null;for(a in n)if(n.hasOwnProperty(a)){var M=n[a];if(M!=null)switch(a){case"name":l=M;break;case"type":r=M;break;case"checked":p=M;break;case"defaultChecked":E=M;break;case"value":i=M;break;case"defaultValue":c=M;break;case"children":case"dangerouslySetInnerHTML":if(M!=null)throw Error(d(137,t));break;default:Xe(e,t,a,M,n,null)}}qc(e,i,c,p,E,r,l,!1);return;case"select":Be("invalid",e),a=r=i=null;for(l in n)if(n.hasOwnProperty(l)&&(c=n[l],c!=null))switch(l){case"value":i=c;break;case"defaultValue":r=c;break;case"multiple":a=c;default:Xe(e,t,l,c,n,null)}t=i,n=r,e.multiple=!!a,t!=null?nl(e,!!a,t,!1):n!=null&&nl(e,!!a,n,!0);return;case"textarea":Be("invalid",e),i=l=a=null;for(r in n)if(n.hasOwnProperty(r)&&(c=n[r],c!=null))switch(r){case"value":a=c;break;case"defaultValue":l=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(d(91));break;default:Xe(e,t,r,c,n,null)}Hc(e,a,l,i);return;case"option":for(p in n)if(n.hasOwnProperty(p)&&(a=n[p],a!=null))switch(p){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Xe(e,t,p,a,n,null)}return;case"dialog":Be("beforetoggle",e),Be("toggle",e),Be("cancel",e),Be("close",e);break;case"iframe":case"object":Be("load",e);break;case"video":case"audio":for(a=0;a<ji.length;a++)Be(ji[a],e);break;case"image":Be("error",e),Be("load",e);break;case"details":Be("toggle",e);break;case"embed":case"source":case"link":Be("error",e),Be("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(E in n)if(n.hasOwnProperty(E)&&(a=n[E],a!=null))switch(E){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:Xe(e,t,E,a,n,null)}return;default:if(Mr(t)){for(M in n)n.hasOwnProperty(M)&&(a=n[M],a!==void 0&&Ou(e,t,M,a,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!=null&&Xe(e,t,c,a,n,null))}var xh={};function yh(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,r=null,c=null,p=null,E=null,M=null;for(O in n){var V=n[O];if(n.hasOwnProperty(O)&&V!=null)switch(O){case"checked":break;case"value":break;case"defaultValue":p=V;default:a.hasOwnProperty(O)||Xe(e,t,O,null,a,V)}}for(var w in a){var O=a[w];if(V=n[w],a.hasOwnProperty(w)&&(O!=null||V!=null))switch(w){case"type":O!==V&&(qe=!0),i=O;break;case"name":O!==V&&(qe=!0),l=O;break;case"checked":O!==V&&(qe=!0),E=O;break;case"defaultChecked":O!==V&&(qe=!0),M=O;break;case"value":O!==V&&(qe=!0),r=O;break;case"defaultValue":O!==V&&(qe=!0),c=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(d(137,t));break;default:O!==V&&Xe(e,t,w,O,a,V)}}Dr(e,r,c,p,E,M,i,l);return;case"select":O=r=c=w=null;for(i in n)if(p=n[i],n.hasOwnProperty(i)&&p!=null)switch(i){case"value":break;case"multiple":O=p;default:a.hasOwnProperty(i)||Xe(e,t,i,null,a,p)}for(l in a)if(i=a[l],p=n[l],a.hasOwnProperty(l)&&(i!=null||p!=null))switch(l){case"value":i!==p&&(qe=!0),w=i;break;case"defaultValue":i!==p&&(qe=!0),c=i;break;case"multiple":i!==p&&(qe=!0),r=i;default:i!==p&&Xe(e,t,l,i,a,p)}t=c,n=r,a=O,w!=null?nl(e,!!n,w,!1):!!a!=!!n&&(t!=null?nl(e,!!n,t,!0):nl(e,!!n,n?[]:"",!1));return;case"textarea":O=w=null;for(c in n)if(l=n[c],n.hasOwnProperty(c)&&l!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:Xe(e,t,c,null,a,l)}for(r in a)if(l=a[r],i=n[r],a.hasOwnProperty(r)&&(l!=null||i!=null))switch(r){case"value":l!==i&&(qe=!0),w=l;break;case"defaultValue":l!==i&&(qe=!0),O=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(d(91));break;default:l!==i&&Xe(e,t,r,l,a,i)}Uc(e,w,O);return;case"option":for(var ie in n)if(w=n[ie],n.hasOwnProperty(ie)&&w!=null&&!a.hasOwnProperty(ie))switch(ie){case"selected":e.selected=!1;break;default:Xe(e,t,ie,null,a,w)}for(p in a)if(w=a[p],O=n[p],a.hasOwnProperty(p)&&w!==O&&(w!=null||O!=null))switch(p){case"selected":w!==O&&(qe=!0),e.selected=w&&typeof w!="function"&&typeof w!="symbol";break;default:Xe(e,t,p,w,a,O)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var pe in n)w=n[pe],n.hasOwnProperty(pe)&&w!=null&&!a.hasOwnProperty(pe)&&Xe(e,t,pe,null,a,w);for(E in a)if(w=a[E],O=n[E],a.hasOwnProperty(E)&&w!==O&&(w!=null||O!=null))switch(E){case"children":case"dangerouslySetInnerHTML":if(w!=null)throw Error(d(137,t));break;default:Xe(e,t,E,w,a,O)}return;default:if(Mr(t)){for(var Ae in n)w=n[Ae],n.hasOwnProperty(Ae)&&w!==void 0&&!a.hasOwnProperty(Ae)&&Ou(e,t,Ae,void 0,a,w);for(M in a)w=a[M],O=n[M],!a.hasOwnProperty(M)||w===O||w===void 0&&O===void 0||Ou(e,t,M,w,a,O);return}}for(var k in n)w=n[k],n.hasOwnProperty(k)&&w!=null&&!a.hasOwnProperty(k)&&Xe(e,t,k,null,a,w);for(V in a)w=a[V],O=n[V],!a.hasOwnProperty(V)||w===O||w==null&&O==null||Xe(e,t,V,w,a,O)}function Ip(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function bh(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],i=l.transferSize,r=l.initiatorType,c=l.duration;if(i&&c&&Ip(r)){for(r=0,c=l.responseEnd,a+=1;a<n.length;a++){var p=n[a],E=p.startTime;if(E>c)break;var M=p.transferSize,V=p.initiatorType;M&&Ip(V)&&(p=p.responseEnd,r+=M*(p<c?1:(c-E)/(p-E)))}if(--a,t+=8*(i+r)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Mu=null,Bu=null;function Di(e){return e.nodeType===9?e:e.ownerDocument}function $p(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Pp(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Wp(e,t,n,a){return n=Di(n).createElement(e),n[gt]=a,n[Dt]=t,wt(n,e,t),dt(n),n}function zu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Lu=null;function wh(){var e=window.event;return e&&e.type==="popstate"?e===Lu?!1:(Lu=e,!0):(Lu=null,!1)}var Fu=typeof setTimeout=="function"?setTimeout:void 0,vh=typeof clearTimeout=="function"?clearTimeout:void 0,em=typeof Promise=="function"?Promise:void 0,tm=typeof requestAnimationFrame=="function"?requestAnimationFrame:Fu,_h=typeof queueMicrotask=="function"?queueMicrotask:typeof em<"u"?function(e){return em.resolve(null).then(e).catch(kh)}:Fu;function kh(e){setTimeout(function(){throw e})}function ga(e){return e==="head"}function nm(e,t){var n=t,a=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(l),Ul(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")Qu(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Qu(n);for(var i=n.firstChild;i;){var r=i.nextSibling,c=i.nodeName;i[Jl]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=r}}else n==="body"&&Qu(e.ownerDocument.body);n=l}while(n);Ul(t)}function am(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function lm(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var l=a=0;l<t.length;l++){var i=t[l];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function im(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Eh(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Ru(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return Eh(t,n,e)}function Th(e){return e.documentElement.clientHeight}function Sh(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Nh(e,t,n,a,l,i,r,c,p){var E=t.nodeType===9?t:t.ownerDocument;try{var M=E.startViewTransition({update:function(){var w=E.defaultView,O=w.navigation&&w.navigation.transition,ie=E.fonts.status;a();var pe=[];if(ie==="loaded"&&(Th(E),E.fonts.status==="loading"&&pe.push(E.fonts.ready)),ie=pe.length,e!==null)for(var Ae=e.suspenseyImages,k=0,g=0;g<Ae.length;g++){var D=Ae[g];if(!D.complete){var H=D.getBoundingClientRect();if(0<H.bottom&&0<H.right&&H.top<w.innerHeight&&H.left<w.innerWidth){if(k+=Sm(D),k>dr){pe.length=ie;break}D=new Promise(Sh.bind(D)),pe.push(D)}}}if(0<pe.length)return w=Promise.race([Promise.all(pe),new Promise(function(ue){return setTimeout(ue,500)})]).then(l,l),(O?Promise.allSettled([O.finished,w]):w).then(i,i);if(l(),O)return O.finished.then(i,i);i()},types:n});E.__reactViewTransition=M;var V=[];return M.ready.then(function(){for(var w=E.documentElement.getAnimations({subtree:!0}),O=0;O<w.length;O++){var ie=w[O],pe=ie.effect,Ae=pe.pseudoElement;if(Ae!=null&&Ae.startsWith("::view-transition")){V.push(ie),ie=pe.getKeyframes();for(var k=Ae=void 0,g=!0,D=0;D<ie.length;D++){var H=ie[D],ue=H.width;if(Ae===void 0)Ae=ue;else if(Ae!==ue){g=!1;break}if(ue=H.height,k===void 0)k=ue;else if(k!==ue){g=!1;break}delete H.width,delete H.height,H.transform==="none"&&delete H.transform}g&&Ae!==void 0&&k!==void 0&&(pe.setKeyframes(ie),g=getComputedStyle(pe.target,pe.pseudoElement),g.width!==Ae||g.height!==k)&&(g=ie[0],g.width=Ae,g.height=k,g=ie[ie.length-1],g.width=Ae,g.height=k,pe.setKeyframes(ie))}}r()},function(w){E.__reactViewTransition===M&&(E.__reactViewTransition=null);try{if(typeof w=="object"&&w!==null)switch(w.name){case"InvalidStateError":(w.message==="View transition was skipped because document visibility state is hidden."||w.message==="Skipping view transition because document visibility state has become hidden."||w.message==="Skipping view transition because viewport size changed."||w.message==="Transition was aborted because of invalid state")&&(w=null)}w!==null&&p(w)}finally{a(),l(),r()}}),M.finished.finally(function(){for(var w=0;w<V.length;w++)V[w].cancel();E.__reactViewTransition===M&&(E.__reactViewTransition=null),c()}),M}catch{return a(),l(),r(),null}}function Ja(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Ja.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:G({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Ja.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],l=0;l<n.length;l++){var i=n[l].effect;i!==null&&i.target===e&&i.pseudoElement===t&&a.push(n[l])}return a},Ja.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function sm(e){return{name:e,group:new Ja("group",e),imagePair:new Ja("image-pair",e),old:new Ja("old",e),new:new Ja("new",e)}}function Xt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Xt.prototype.addEventListener=function(e,t,n){var a=null,l=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(om(i,e,t,n)===-1){var r=this,c=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(c=function(p){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,p):t.handleEvent(p)}),a!==null&&(l=r.removeEventListener.bind(r,e,t,n),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=Bl(n),i.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:c,cleanup:l}),T(this._fragmentFiber.child,!1,Ah,e,c,a)}this._eventListeners=i}};function Ah(e,t,n,a){return z(e).addEventListener(t,n,a),!1}Xt.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=om(a,e,t,n),t!==-1)){var l=a[t];n=l.attachedListener;var i=l.cleanup;l=Bl(l.optionsOrUseCapture),T(this._fragmentFiber.child,!1,jh,e,n,l),a.splice(t,1),i!==null&&i()}};function jh(e,t,n,a){return z(e).removeEventListener(t,n,a),!1}function Bl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function rm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function om(e,t,n,a){if(e.length===0)return-1;a=rm(a);for(var l=0;l<e.length;l++){var i=e[l];if(i.type===t&&i.listener===n&&rm(i.optionsOrUseCapture)===a)return l}return-1}Xt.prototype.dispatchEvent=function(e){var t=A(this._fragmentFiber);if(t===null)return!0;t=z(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var l=0;l<n.length;l++){var i=n[l];a.addEventListener(i.type,i.attachedListener,Bl(i.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(l=0;l<n.length;l++)i=n[l],a.removeEventListener(i.type,i.attachedListener,Bl(i.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)},Xt.prototype.focus=function(e){T(this._fragmentFiber.child,!0,um,e,void 0,void 0)};function um(e,t){return e.tag===6?!1:(e=z(e),Hh(e,t))}Xt.prototype.focusLast=function(e){var t=[];T(this._fragmentFiber.child,!0,qu,t,void 0,void 0);for(var n=t.length-1;0<=n&&!um(t[n],e);n--);};function qu(e,t){return t.push(e),!1}Xt.prototype.blur=function(){var e=A(this._fragmentFiber);e!==null&&(e=z(e),e=Di(e).activeElement,e!==null&&T(this._fragmentFiber.child,!1,Ch,e,void 0,void 0))};function Ch(e,t){return e.tag===6?!1:(e=z(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Xt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),T(this._fragmentFiber.child,!1,Dh,e,void 0,void 0)};function Dh(e,t){return e.tag===6||(e=z(e),t.observe(e)),!1}Xt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),T(this._fragmentFiber.child,!1,Oh,e,void 0,void 0);for(var n=t=0;n<un.length;n++){var a=un[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):un[t++]=a}un.length=t}};function Oh(e,t){return e.tag===6||(e=z(e),t.unobserve(e)),!1}var un=[],Uu=!1;function Mh(e,t,n){un.push({fragmentInstance:e,observer:t,instance:n}),Uu||(Uu=!0,Gh(function(){Uu=!1;var a=un;un=[];for(var l=0;l<a.length;l++){var i=a[l];i.observer.unobserve(i.instance)}}))}Xt.prototype.getClientRects=function(){var e=[];return T(this._fragmentFiber.child,!1,Bh,e,void 0,void 0),e};function Bh(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=z(e),t.push.apply(t,e.getClientRects());return!1}Xt.prototype.getRootNode=function(e){var t=A(this._fragmentFiber);return t===null?this:z(t).getRootNode(e)},Xt.prototype.compareDocumentPosition=function(e){var t=A(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];T(this._fragmentFiber.child,!1,qu,n,void 0,void 0);var a=z(t);if(n.length===0){if(n=a,de(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var l=a=n.compareDocumentPosition(e);return n===e?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=me(t)[1],n===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=z(n).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=z(n[0]),l=z(n[n.length-1]);var i=de(this._fragmentFiber)?t.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),c=l.compareDocumentPosition(e),p=r&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&i&&r&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||i&&l===e||p||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!i&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||zh(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function zh(e,t,n,a,l){var i=Aa(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){n=!0;break e}i=i.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=l.ownerDocument,l===i||l===i.documentElement||l===i.body;e:{for(i=t,t=A(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===n)&&(t=F(n,i,B),t===null?t=!1:(T(t,!0,b,i,n),i=ee,ee=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===a)&&(t=F(a,i,B),t===null?t=!1:(T(t,!0,q,i,a),i=ee,j=ee=null,t=i!==null)),t):!1}function cm(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Xt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(d(566));var t=[];T(this._fragmentFiber.child,!1,qu,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=me(this._fragmentFiber);if(a=n?a[1]||a[0]||A(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=z(a),cm(e,n);return}if(a=z(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var l=t[a];l.tag===6?(l=z(l),cm(l,n)):z(l).scrollIntoView(e),a+=n?-1:1}};function Lh(e,t){return e=z(e),dm(e,t),!1}function dm(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function fm(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.addEventListener(l.type,l.attachedListener,Bl(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){for(var r=0,c=0;c<un.length;c++){var p=un[c];(p.fragmentInstance!==t||p.observer!==i||p.instance!==e)&&(un[r++]=p)}un.length=r,i.observe(e)}),dm(e,t))}function Fh(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];e.removeEventListener(l.type,l.attachedListener,Bl(l.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){typeof i.rootMargin=="string"?Mh(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Hu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Hu(n),Wi(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Rh(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Jl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=en(e.nextSibling),e===null)break}return null}function qh(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=en(e.nextSibling),e===null))return null;return e}function pm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=en(e.nextSibling),e===null))return null;return e}function Gu(e){return e.data==="$?"||e.data==="$~"}function Vu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Uh(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function en(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Yu=null;function mm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return en(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function gm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Hh(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function Gh(e){tm(function(){tm(function(t){return e(t)})})}function hm(e,t,n){switch(t=Di(n),e){case"html":if(e=t.documentElement,!e)throw Error(d(452));return e;case"head":if(e=t.head,!e)throw Error(d(453));return e;case"body":if(e=t.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function xm(e,t,n){for(var a in n){var l=n[a];n.hasOwnProperty(a)&&l!=null&&Xe(e,t,a,null,xh,l)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===fn&&(e.onclick=null),Wi(e)}function Qu(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Wi(e)}var tn=new Map,ym=new Set;function Oi(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Gn=Q.d;Q.d={f:Vh,r:Yh,D:Qh,C:Xh,L:Zh,m:Kh,X:Ih,S:Jh,M:$h};function Vh(){var e=Gn.f(),t=nr();return e||t}function Yh(e){var t=Wa(e);t!==null&&t.tag===5&&t.type==="form"?wf(t):Gn.r(e)}var zl=typeof document>"u"?null:document;function bm(e,t,n){var a=zl;if(a&&typeof t=="string"&&t){var l=Zt(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),ym.has(l)||(ym.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),wt(t,"link",e),dt(t),a.head.appendChild(t)))}}function Qh(e){Gn.D(e),bm("dns-prefetch",e,null)}function Xh(e,t){Gn.C(e,t),bm("preconnect",e,t)}function Zh(e,t,n){Gn.L(e,t,n);var a=zl;if(a&&e&&t){var l='link[rel="preload"][as="'+Zt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+Zt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+Zt(n.imageSizes)+'"]')):l+='[href="'+Zt(e)+'"]';var i=l;switch(t){case"style":i=Ll(e);break;case"script":i=Fl(e)}if(!(tn.has(i)||(e=G({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),tn.set(i,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(Mi(i))||t==="script"&&a.querySelector(Bi(i))))){var r=a.createElement("link");wt(r,"link",e),t==="style"&&(r[Pi]=!0,r.onload=r.onerror=function(){Dc(r)}),dt(r),a.head.appendChild(r)}}}function Kh(e,t){Gn.m(e,t);var n=zl;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+Zt(a)+'"][href="'+Zt(e)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Fl(e)}if(!tn.has(i)&&(e=G({rel:"modulepreload",href:e},t),tn.set(i,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Bi(i)))return}a=n.createElement("link"),wt(a,"link",e),dt(a),n.head.appendChild(a)}}}function Jh(e,t,n){Gn.S(e,t,n);var a=zl;if(a&&e){var l=el(a).hoistableStyles,i=Ll(e);t=t||"default";var r=l.get(i);if(!r){var c={loading:0,preload:null};if(r=a.querySelector(Mi(i)))c.loading=5;else{e=G({rel:"stylesheet",href:e,"data-precedence":t},n),(n=tn.get(i))&&Xu(e,n);var p=r=a.createElement("link");dt(p),wt(p,"link",e),p._p=new Promise(function(E,M){p.onload=E,p.onerror=M}),p.addEventListener("load",function(){c.loading|=1}),p.addEventListener("error",function(){c.loading|=2}),c.loading|=4,ur(r,t,a)}r={type:"stylesheet",instance:r,count:1,state:c},l.set(i,r)}}}function Ih(e,t){Gn.X(e,t);var n=zl;if(n&&e){var a=el(n).hoistableScripts,l=Fl(e),i=a.get(l);i||(i=n.querySelector(Bi(l)),i||(e=G({src:e,async:!0},t),(t=tn.get(l))&&Zu(e,t),i=n.createElement("script"),dt(i),wt(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function $h(e,t){Gn.M(e,t);var n=zl;if(n&&e){var a=el(n).hoistableScripts,l=Fl(e),i=a.get(l);i||(i=n.querySelector(Bi(l)),i||(e=G({src:e,async:!0,type:"module"},t),(t=tn.get(l))&&Zu(e,t),i=n.createElement("script"),dt(i),wt(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function wm(e,t,n,a){var l=(l=Ct.current)?Oi(l):null;if(!l)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Ll(n.href),t=el(l).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Ll(n.href);var i=el(l).hoistableStyles,r=i.get(e);if(r||(l=l.ownerDocument||l,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,r),(i=l.querySelector(Mi(e)))?i._p||(r.instance=i,r.state.loading=5):(i=tn.get(e),i||(i={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},tn.set(e,i)),Ph(l,e,i,r.state))),t&&a===null)throw Error(d(528,""));return r}if(t&&a!==null)throw Error(d(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Fl(n),t=el(l).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function Ll(e){return'href="'+Zt(e)+'"'}function Mi(e){return'link[rel="stylesheet"]['+e+"]"}function vm(e){return G({},e,{"data-precedence":e.precedence,precedence:null})}function Ph(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Pi]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[Pi]=!0,t.onload=t.onerror=Dc.bind(null,t),wt(t,"link",n),dt(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function Fl(e){return'[src="'+Zt(e)+'"]'}function Bi(e){return"script[async]"+e}function _m(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Zt(n.href)+'"]');if(a)return t.instance=a,dt(a),a;var l=G({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),dt(a),wt(a,"style",l),ur(a,n.precedence,e),t.instance=a;case"stylesheet":l=Ll(n.href);var i=e.querySelector(Mi(l));if(i)return t.state.loading|=4,t.instance=i,dt(i),i;a=vm(n),(l=tn.get(l))&&Xu(a,l),i=(e.ownerDocument||e).createElement("link"),dt(i);var r=i;return r._p=new Promise(function(c,p){r.onload=c,r.onerror=p}),wt(i,"link",a),t.state.loading|=4,ur(i,n.precedence,e),t.instance=i;case"script":return i=Fl(n.src),(l=e.querySelector(Bi(i)))?(t.instance=l,dt(l),l):(a=n,(l=tn.get(i))&&(a=G({},n),Zu(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),dt(l),wt(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(d(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,ur(a,n.precedence,e));return t.instance}function ur(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,r=0;r<a.length;r++){var c=a[r];if(c.dataset.precedence===t)i=c;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Xu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Zu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var cr=null;function km(e,t,n){if(cr===null){var a=new Map,l=cr=new Map;l.set(n,a)}else l=cr,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var i=n[l];if(!(i[Jl]||i[gt]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var r=i.getAttribute(t)||"";r=e+r;var c=a.get(r);c?c.push(i):a.set(r,[i])}}return a}function Ku(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Wh(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Em(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Tm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Sm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Nm(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Sm(t),e.suspenseyImages.push(t)),e=nx.bind(e),t.decode().then(e,e))}function ex(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=Ll(a.href),i=t.querySelector(Mi(l));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=zi.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=i,dt(i);return}i=t.ownerDocument||t,a=vm(a),(l=tn.get(l))&&Xu(a,l),i=i.createElement("link"),dt(i);var r=i;r._p=new Promise(function(c,p){r.onload=c,r.onerror=p}),wt(i,"link",a),n.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=zi.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var dr=0;function tx(e,t){return e.stylesheets&&e.count===0&&pr(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&pr(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&dr===0&&(dr=62500*bh());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&pr(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>dr?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function Am(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)pr(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function zi(){this.count--,Am(this)}function nx(){this.imgCount--,Am(this)}var fr=null;function pr(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,fr=new Map,t.forEach(ax,e),fr=null,zi.call(e))}function ax(e,t){if(!(t.state.loading&4)){var n=fr.get(e);if(n)var a=n.get(null);else{n=new Map,fr.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var r=l[i];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),a=r)}a&&n.set(null,a)}l=t.instance,r=l.getAttribute("data-precedence"),i=n.get(r)||a,i===a&&n.set(null,l),n.set(r,l),this.count++,a=zi.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var Rl={$$typeof:Oe,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function lx(e,t,n,a,l,i,r,c,p){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Nr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Nr(0),this.hiddenUpdates=Nr(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=p,this.transitionTypes=null,this.incompleteTransitions=new Map}function jm(e,t,n,a,l,i,r,c,p,E,M,V){return e=new lx(e,t,n,r,p,E,M,V,c),t=1,i===!0&&(t|=24),i=Ot(3,null,null,t),e.current=i,i.stateNode=e,t=oo(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:t},po(i),e}function Cm(e){return e?(e=cl,e):cl}function Dm(e,t,n,a,l,i){l=Cm(l),a.context===null?a.context=l:a.pendingContext=l,a=aa(t),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=la(e,a,t),n!==null&&(Lt(n,e,t),fi(n,e,t))}function Om(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ju(e,t){Om(e,t),(e=e.alternate)&&Om(e,t)}function Mm(e){if(e.tag===13||e.tag===31){var t=Oa(e,67108864);t!==null&&Lt(t,e,67108864),Ju(e,67108864)}}function Bm(e){if(e.tag===13||e.tag===31){var t=Qt();t=Ar(t);var n=Oa(e,t);n!==null&&Lt(n,e,t),Ju(e,t)}}var ql=!0;function ix(e,t,n,a){var l=Y.T;Y.T=null;var i=Q.p;try{Q.p=2,Iu(e,t,n,a)}finally{Q.p=i,Y.T=l}}function sx(e,t,n,a){var l=Y.T;Y.T=null;var i=Q.p;try{Q.p=8,Iu(e,t,n,a)}finally{Q.p=i,Y.T=l}}function Iu(e,t,n,a){if(ql){var l=$u(a);if(l===null)Du(e,t,a,mr,n),Lm(e,a);else if(ox(l,e,t,n,a))a.stopPropagation();else if(Lm(e,a),t&4&&-1<rx.indexOf(e)){for(;l!==null;){var i=Wa(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var r=Na(i.pendingLanes);if(r!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;r;){var p=1<<31-Rt(r);c.entanglements[1]|=p,r&=~p}_n(i),(He&6)===0&&(Ws=it()+500,Ai(0))}}break;case 31:case 13:c=Oa(i,2),c!==null&&Lt(c,i,2),nr(),Ju(i,2)}if(i=$u(a),i===null&&Du(e,t,a,mr,n),i===l)break;l=i}l!==null&&a.stopPropagation()}else Du(e,t,a,null,n)}}function $u(e){return e=zr(e),Pu(e)}var mr=null;function Pu(e){if(mr=null,e=Aa(e),e!==null){var t=L(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=I(t),e!==null)return e;e=null}else if(n===31){if(e=v(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return mr=e,null}function zm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(K()){case re:return 2;case je:return 8;case Ue:case Ie:return 32;case Ft:return 268435456;default:return 32}default:return 32}}var Wu=!1,ha=null,xa=null,ya=null,Li=new Map,Fi=new Map,ba=[],rx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Lm(e,t){switch(e){case"focusin":case"focusout":ha=null;break;case"dragenter":case"dragleave":xa=null;break;case"mouseover":case"mouseout":ya=null;break;case"pointerover":case"pointerout":Li.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fi.delete(t.pointerId)}}function Ri(e,t,n,a,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},t!==null&&(t=Wa(t),t!==null&&Mm(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function ox(e,t,n,a,l){switch(t){case"focusin":return ha=Ri(ha,e,t,n,a,l),!0;case"dragenter":return xa=Ri(xa,e,t,n,a,l),!0;case"mouseover":return ya=Ri(ya,e,t,n,a,l),!0;case"pointerover":var i=l.pointerId;return Li.set(i,Ri(Li.get(i)||null,e,t,n,a,l)),!0;case"gotpointercapture":return i=l.pointerId,Fi.set(i,Ri(Fi.get(i)||null,e,t,n,a,l)),!0}return!1}function Fm(e){var t=Aa(e.target);if(t!==null){var n=L(t);if(n!==null){if(t=n.tag,t===13){if(t=I(n),t!==null){e.blockedOn=t,Ac(e.priority,function(){Bm(n)});return}}else if(t===31){if(t=v(n),t!==null){e.blockedOn=t,Ac(e.priority,function(){Bm(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function gr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=$u(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Br=a,n.target.dispatchEvent(a),Br=null}else return t=Wa(n),t!==null&&Mm(t),e.blockedOn=n,!1;t.shift()}return!0}function Rm(e,t,n){gr(e)&&n.delete(t)}function ux(){Wu=!1,ha!==null&&gr(ha)&&(ha=null),xa!==null&&gr(xa)&&(xa=null),ya!==null&&gr(ya)&&(ya=null),Li.forEach(Rm),Fi.forEach(Rm)}function hr(e,t){e.blockedOn===t&&(e.blockedOn=null,Wu||(Wu=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,ux)))}var xr=null;function qm(e){xr!==e&&(xr=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){xr===e&&(xr=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(Pu(a||n)===null)continue;break}var i=Wa(n);i!==null&&(e.splice(t,3),t-=3,Bo(i,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function Ul(e){function t(p){return hr(p,e)}ha!==null&&hr(ha,e),xa!==null&&hr(xa,e),ya!==null&&hr(ya,e),Li.forEach(t),Fi.forEach(t);for(var n=0;n<ba.length;n++){var a=ba[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<ba.length&&(n=ba[0],n.blockedOn===null);)Fm(n),n.blockedOn===null&&ba.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],i=n[a+1],r=l[Dt]||null;if(typeof i=="function")r||qm(n);else if(r){var c=null;if(i&&i.hasAttribute("formAction")){if(l=i,r=i[Dt]||null)c=r.formAction;else if(Pu(l)!==null)continue}else c=r.action;typeof c=="function"?n[a+1]=c:(n.splice(a,3),a-=3),qm(n)}}}function Um(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(r){return l=r})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function ec(e){this._internalRoot=e}yr.prototype.render=ec.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(d(409));var n=t.current,a=Qt();Dm(n,a,e,t,null,null)},yr.prototype.unmount=ec.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Dm(e.current,2,null,e,null,null),nr(),t[Pa]=null}};function yr(e){this._internalRoot=e}yr.prototype.unstable_scheduleHydration=function(e){if(e){var t=Nc();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ba.length&&t!==0&&t<ba[n].priority;n++);ba.splice(n,0,e),n===0&&Fm(e)}};var Hm=f.version;if(Hm!=="19.3.1")throw Error(d(527,Hm,"19.3.1"));Q.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=ae(t),e=e!==null?J(e):null,e=e===null?null:e.stateNode,e};var cx={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Y,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var br=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!br.isDisabled&&br.supportsFiber)try{Sa=br.inject(cx),Tt=br}catch{}}return Ui.createRoot=function(e,t){if(!N(e))throw Error(d(299));var n=!1,a="",l=Cf,i=Df,r=Of;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=jm(e,1,!1,null,null,n,a,null,l,i,r,Um),e[Pa]=t.current,Cu(e),new ec(t)},Ui.hydrateRoot=function(e,t,n){if(!N(e))throw Error(d(299));var a=!1,l="",i=Cf,r=Df,c=Of,p=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(c=n.onRecoverableError),n.formState!==void 0&&(p=n.formState)),t=jm(e,1,!0,t,n??null,a,l,p,i,r,c,Um),t.context=Cm(null),n=t.current,a=Qt(),a=Ar(a),l=aa(a),l.callback=null,la(n,l,a),n=a,t.current.lanes=n,Kl(t,n),_n(t),e[Pa]=t.current,Cu(e),new yr(t)},Ui.version="19.3.1",Ui}var Pm;function vx(){if(Pm)return ac.exports;Pm=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(f){console.error(f)}}return o(),ac.exports=wx(),ac.exports}var _x=vx();const kx=`import tkinter as tk
from io import BytesIO
import requests
from PIL import Image, ImageTk
import random

window = tk.Tk()
window.config(bg="#2B2B3D")

four_dog = []
buttons = []

breeds = requests.get("https://dog.ceo/api/breeds/list/all").json()["message"]
breeds = list(breeds)


def skjdf():
    global four_dog, breed

    data = requests.get("https://dog.ceo/api/breeds/image/random").json()
    picture = requests.get(data["message"])

    breed = data["message"].split("/")[4].split("-")[0]

    breeds_copy = breeds.copy()
    breeds_copy.remove(breed)

    four_dog = random.sample(breeds_copy, 3)
    four_dog.append(breed)
    random.shuffle(four_dog)

    for i in range(4):
        buttons[i].config(
            text=four_dog[i],
            command=lambda answer=four_dog[i]: check_answer(answer)
        )

    image = Image.open(BytesIO(picture.content))
    image.thumbnail((400, 400))

    photo = ImageTk.PhotoImage(image)
    dog_label.config(image=photo, text="")
    dog_label.image = photo


def check_answer(answer):
    if answer == breed:
        dog_label.config(text="Правильный ответ!", image="")
    else:
        dog_label.config(
            text="Неправильный ответ. Попробуйте снова.",
            image=""
        )


dog_label = tk.Label(window, bg="#0F0F0F", fg="white")
dog_label.pack(padx=20, pady=20)

button = tk.Button(
    window,
    text="Показать случайную собаку",
    command=skjdf
)
button.pack(padx=20, pady=20)

for i in range(4):
    button = tk.Button(window)
    button.pack(padx=20, pady=20)
    buttons.append(button)

skjdf()

window.mainloop()`,Ex={id:"tkinter_dog_quiz",moduleId:"module_tkinter",title:"13. Угадай породу: викторина с собаками",icon:"AppWindow",shortDesc:"Покажи собаку и собери четыре случайных варианта ответа",theory:{story:{letter:`ВХОДЯЩЕЕ СООБЩЕНИЕ · ОТПРАВИТЕЛЬ: ЗАКАЗЧИК

Собачья лента понравилась команде! А смогут ли сотрудники угадать породу по фотографии? Сделайте викторину с четырьмя вариантами ответа.`,task:"Показать фотографию собаки, предложить четыре породы и проверить ответ.",quotes:[{speaker:"Алёна, продюсер",text:"В каждом раунде — одна собака и четыре варианта."},{speaker:"Макс, техлид",text:"Правильная порода есть в адресе фотографии. Найдём её с помощью split."},{speaker:"Ева, QA-инженер",text:"Проверь правильный и неправильный ответ, а потом начни новый раунд."}]},summary:`В прошлом уроке мы загружали фотографию собаки. Теперь превратим ленту в викторину. API возвращает адрес картинки, например https://images.dog.ceo/breeds/hound-afghan/photo.jpg. В пятой части адреса записана порода: hound-afghan. Разделим её по дефису и возьмём hound — название из общего списка пород.

Получим список пород от API. Из его копии уберём правильную породу, выберем три других через random.sample и добавим правильную. Затем перемешаем список. Четыре кнопки создаются в цикле. Каждой передаётся свой вариант через lambda. При нажатии check_answer сравнивает ответ с правильным.

В программе класса функция нового раунда называется skjdf. В этом задании сохрани это имя: по нему работает проверка. В тренажёре сайт использует учебные примеры API. Для настоящих собак запусти программу в VS Code с установленными requests и Pillow и подключением к интернету.`,keyRule:"Убери правильный ответ из копии списка, выбери три других, добавь правильный и перемешай четыре варианта.",sections:[{heading:"Получаем список пород",text:"В ответе message — словарь пород. list(breeds) превращает его ключи в список.",codeExample:{title:"Список пород",code:`import requests
breeds = requests.get("https://dog.ceo/api/breeds/list/all").json()["message"]
breeds = list(breeds)
print(breeds)`,explanation:"На сайте вернётся короткий учебный список; настоящий API возвращает больше пород."}},{heading:"Узнаём правильный ответ",text:"В адресе после /breeds/ стоит название породы. После дефиса может быть указана разновидность.",codeExample:{title:"Делим адрес",code:`url = "https://images.dog.ceo/breeds/hound-afghan/photo.jpg"
breed = url.split("/")[4].split("-")[0]
print(breed)`,explanation:"Сначала получаем hound-afghan, затем берём часть до дефиса: hound."}},{heading:"Готовим четыре варианта",text:"Работаем с копией: исходный список понадобится в следующих раундах.",codeExample:{title:"Три других и один правильный",code:`import random
breeds = ["husky", "pug", "shiba", "pembroke", "samoyed"]
breed = "husky"
breeds_copy = breeds.copy()
breeds_copy.remove(breed)
four_dog = random.sample(breeds_copy, 3)
four_dog.append(breed)
random.shuffle(four_dog)
print(four_dog)`,explanation:"sample выбирает три разных элемента, append добавляет ответ, shuffle меняет порядок."}},{heading:"Каждой кнопке свой ответ",text:"Создаём кнопки и сохраняем их в списке buttons. В новом раунде меняем текст и команду каждой кнопки.",codeExample:{title:"Команда для кнопки",code:`for i in range(4):
    buttons[i].config(
        text=four_dog[i],
        command=lambda answer=four_dog[i]: check_answer(answer)
    )`,explanation:"answer=four_dog[i] запоминает вариант для конкретной кнопки; check_answer вызывается при нажатии."}}],steps:[{code:`import requests
breeds = requests.get("https://dog.ceo/api/breeds/list/all").json()["message"]
breeds = list(breeds)`,output:"Список названий пород",explanation:"Шаг 1. Получи список пород до начала игры."},{code:`import requests
data = requests.get("https://dog.ceo/api/breeds/image/random").json()
picture = requests.get(data["message"])
breed = data["message"].split("/")[4].split("-")[0]`,output:"Адрес фотографии и правильная порода",explanation:"Шаг 2. Получи картинку и извлеки породу из адреса."},{code:`import random
breeds = ["husky", "pug", "shiba", "pembroke", "samoyed"]
breed = "husky"
breeds_copy = breeds.copy()
breeds_copy.remove(breed)
four_dog = random.sample(breeds_copy, 3)
four_dog.append(breed)
random.shuffle(four_dog)`,output:"Четыре разных варианта в случайном порядке",explanation:"Шаг 3. Подготовь ответы. Не изменяй исходный список пород."},{code:`import tkinter as tk
window = tk.Tk()
four_dog = ["husky", "pug", "shiba", "pembroke"]
buttons = []
def check_answer(answer):
    print(answer)
for i in range(4):
    button = tk.Button(window)
    button.pack()
    buttons.append(button)
for i in range(4):
    buttons[i].config(text=four_dog[i],
        command=lambda answer=four_dog[i]: check_answer(answer))
window.mainloop()`,output:"У каждой кнопки свой текст и свой ответ",explanation:"Шаг 4. Обнови кнопки. Создать и добавить их в buttons нужно до первого вызова skjdf()."},{code:`import tkinter as tk
window = tk.Tk()
breed = "husky"
dog_label = tk.Label(window)
dog_label.pack()
def check_answer(answer):
    if answer == breed:
        dog_label.config(text="Правильный ответ!", image="")
    else:
        dog_label.config(text="Неправильный ответ. Попробуйте снова.", image="")
check_answer("husky")
window.mainloop()`,output:"Сообщение о правильном или неправильном ответе",explanation:"Шаг 5. Выведи текст вместо фото. Нажми кнопку новой собаки, чтобы начать следующий раунд."}],mistakes:[{wrongCode:`breeds_copy = breeds
breeds_copy.remove(breed)`,error:"Порода исчезла и из исходного списка",fixedCode:`breeds_copy = breeds.copy()
breeds_copy.remove(breed)`,explanation:"copy() создаёт отдельный список, который можно изменять."},{wrongCode:"command=lambda: check_answer(four_dog[i])",error:"Кнопки могут передавать один и тот же вариант",fixedCode:"command=lambda answer=four_dog[i]: check_answer(answer)",explanation:"Значение сохраняется в параметре при создании команды."}],quiz:[{code:"random.sample(breeds_copy, 3)",options:["Выбирает три разных элемента","Добавляет три породы","Сортирует список","Удаляет три элемента"],correct:0,explanation:"sample возвращает три элемента, не меняя исходный список."},{code:`four_dog.append(breed)
random.shuffle(four_dog)`,options:["Удалить ответ","Добавить правильный ответ и перемешать","Скачать фотографию","Создать окно"],correct:1,explanation:"После добавления правильного ответа перемешиваем варианты."}],cheatsheet:["list(dictionary) — список ключей словаря","text.split('/') — разделить строку","items.copy() — создать копию списка","random.sample(items, 3) — выбрать три разных элемента","random.shuffle(items) — перемешать список","lambda answer=value: check_answer(answer) — передать ответ кнопки"]},exercise:{task:`Собери викторину «Угадай породу»:
1. Получи список пород и случайное фото из Dog CEO.
2. Найди правильную породу в адресе фотографии.
3. Подготовь три другие породы и перемешай четыре варианта.
4. Покажи варианты на четырёх кнопках.
5. Проверь правильный и неправильный ответ.
6. Кнопка новой собаки начинает следующий раунд.`,requirements:["Получить список пород и фотографию","Извлечь правильную породу из адреса","Выбрать три другие породы и перемешать ответы","Создать четыре кнопки с разными ответами","Проверить ответ и запустить новый раунд"],starterCode:`import tkinter as tk
from io import BytesIO
import requests
from PIL import Image, ImageTk
import random

window = tk.Tk()
window.config(bg="#2B2B3D")
four_dog = []
buttons = []
breeds = requests.get("https://dog.ceo/api/breeds/list/all").json()["message"]
breeds = list(breeds)

def skjdf():
    global four_dog, breed
    # Получи фото, подготовь варианты и обнови кнопки
    pass

def check_answer(answer):
    # Сравни answer с breed и покажи результат
    pass

dog_label = tk.Label(window, bg="#0F0F0F", fg="white")
dog_label.pack(padx=20, pady=20)
tk.Button(window, text="Показать случайную собаку", command=skjdf).pack()
for i in range(4):
    button = tk.Button(window)
    button.pack(pady=5)
    buttons.append(button)

skjdf()
window.mainloop()`,hint:"Скопируй breeds, удали breed из копии, выбери три породы через random.sample, добавь breed и перемешай. Затем настрой buttons[i] и покажи фото.",solution:kx,tests:[{inputs:[],expected:"OK_DOG_QUIZ"}],testCode:`
assert len(buttons) == 4, "Создай четыре кнопки ответа"
assert len(four_dog) == 4, "Подготовь четыре варианта"
assert len(set(four_dog)) == 4, "Варианты не должны повторяться"
assert breed in four_dog, "Добавь правильную породу"
assert dog_label.cget("image").startswith("https://images.dog.ceo/breeds/"), "Покажи фото собаки"
correct_index = four_dog.index(breed)
wrong_index = (correct_index + 1) % 4
buttons[wrong_index].invoke()
assert "Неправильн" in dog_label.cget("text"), "Проверь сообщение при ошибке"
buttons[correct_index].invoke()
assert "Правильн" in dog_label.cget("text"), "Проверь сообщение при правильном ответе"
skjdf()
assert len(set(four_dog)) == 4 and breed in four_dog, "Новый раунд должен снова предложить четыре варианта"
assert dog_label.cget("image").startswith("https://images.dog.ceo/breeds/"), "В новом раунде снова покажи фото"
print("OK_DOG_QUIZ")`,validate:(o,f)=>f.includes("OK_DOG_QUIZ")?{passed:!0,message:"Готово! Викторина показывает собаку, проверяет ответы и начинает новый раунд. 🐶"}:{passed:!1,message:"Проверь фото, четыре варианта, кнопки и новый раунд."}}},Tx=[{id:"tkinter_weather_station",moduleId:"module_tkinter",title:"11. Погодная станция: запросы к API и прогноз на три дня",icon:"AppWindow",shortDesc:"Получи погоду по названию города, обработай ошибки и покажи прогноз",theory:{story:{letter:`ВХОДЯЩЕЕ СООБЩЕНИЕ · ОТПРАВИТЕЛЬ: ЗАКАЗЧИК

Секвенсор забрали, команда в восторге. Теперь в офисе спорят, брать ли зонт. У нас ребята из разных городов, и каждый лезет в телефон. Сделайте окошко: вписал город — увидел температуру, небо и прогноз на три дня. Данные должны приходить из настоящего сервиса.`,task:"Собрать погодную станцию: запрос по городу, понятный экран и защита от проблем с интернетом или неверным названием.",quotes:[{speaker:"Алёна, продюсер",text:"Погода по названию города и прогноз на три дня."},{speaker:"Макс, техлид",text:"API — как заказ в кафе: выбираешь из меню, отправляешь запрос и получаешь ответ."},{speaker:"Ева, QA-инженер",text:"Если пришёл неожиданный ответ, сначала посмотри, что именно пришло. Не обращайся к parts[1], пока не проверил длину списка."}]},summary:`API — это способ попросить другую программу о данных. Мы отправим запрос погодному сервису по интернету и получим ответ. Ссылка указывает, к какому сервису обратиться, а параметры уточняют запрос: формат ответа и язык.

Короткий ответ сервиса — обычная строка, например «-3°C|Пасмурно». Метод split('|') разрезает её на части: parts[0] — температура, parts[1] — описание неба.

Для прогноза на несколько дней сервис возвращает JSON — структуру из словарей и списков. Ответ превращается в словарь методом response.json(), а список дней лежит в days. Для каждого дня можно взять минимальную и максимальную температуру.

Интернет может пропасть, а город может быть написан неверно. Сетевой запрос оборачиваем в try/except и задаём timeout=10, чтобы программа не ждала бесконечно. Перед обращением к parts[1] проверяем, что сервис действительно прислал две части.`,keyRule:"Сначала проверь ответ API, потом разбирай его. Для запроса указывай timeout, а после split проверяй длину списка.",sections:[{heading:"API — заказ по адресу",text:"Запрос похож на ссылку, которую можно открыть в браузере. Параметры передаются словарём, чтобы requests сам добавил их к адресу.",codeExample:{title:"Запрос погоды в консоли",code:`import requests

city = "Москва"
params = {"format": "%t|%C", "lang": "ru"}
response = requests.get(
    "https://wttr.in/" + city,
    params=params,
    timeout=10
)
print(response.text)`,explanation:"response.text — текстовый ответ. В учебном тренажёре сайт подставляет пример ответа, поэтому запуск работает без подключения к погодному сервису."}},{heading:"Разбираем строку ответа",text:"Разделитель | отделяет температуру от описания неба. После split результат — список строк.",codeExample:{title:"Температура и небо отдельно",code:`answer = "-3°C|Пасмурно"
parts = answer.split("|")
print(parts[0])
print(parts[1])`,explanation:"Если в ответе нет разделителя, parts[1] не существует. Поэтому длину списка нужно проверить заранее."}},{heading:"Прогноз приходит в JSON",text:"Для прогноза просим формат j1. В days попадут три словаря с минимальной и максимальной температурой.",codeExample:{title:"Три дня прогноза",code:`response = requests.get(
    "https://wttr.in/Москва",
    params={"format": "j1"},
    timeout=10
)
days = response.json()["weather"]
print(days[0]["mintempC"], days[0]["maxtempC"])`,explanation:"Как и в уроке про JSON, сначала выбираем ключ словаря, потом элемент списка."}}],steps:[{code:`import requests

city = "Москва"
params = {"format": "%t|%C", "lang": "ru"}
response = requests.get("https://wttr.in/" + city, params=params, timeout=10)
print(response.text)
parts = response.text.split("|")
print(parts[0])
print(parts[1])`,output:`-3°C|Пасмурно
-3°C
Пасмурно`,explanation:"Шаг 1. Запрашиваем короткий ответ и делим его по символу |. Словарь params — дополнительные пожелания к запросу."},{code:`import tkinter as tk
import requests

window = tk.Tk()
window.title("Погодная станция")
city_entry = tk.Entry(window, justify="center")
city_entry.insert(0, "Москва")
city_entry.pack(pady=10)
temp_label = tk.Label(window, text="—", font=("Arial", 32, "bold"))
temp_label.pack()
sky_label = tk.Label(window, text="Введите город")
sky_label.pack()

def update():
    city = city_entry.get()
    params = {"format": "%t|%C", "lang": "ru"}
    response = requests.get("https://wttr.in/" + city, params=params, timeout=10)
    parts = response.text.split("|")
    temp_label.config(text=parts[0])
    sky_label.config(text=parts[1])

button = tk.Button(window, text="Узнать погоду", command=update)
button.pack(pady=10)
update()
window.mainloop()`,output:"Окно показывает -3°C и «Пасмурно»",explanation:"Шаг 2. Поле Entry хранит название города. Обработчик кнопки получает текст, делает запрос и меняет надписи через config()."},{code:`def update():
    city = city_entry.get()
    params = {"format": "%t|%C", "lang": "ru"}
    try:
        response = requests.get("https://wttr.in/" + city, params=params, timeout=10)
    except requests.RequestException:
        sky_label.config(text="Нет связи со станцией")
        return
    parts = response.text.split("|")
    if len(parts) < 2:
        sky_label.config(text="Город не найден")
        return
    temp_label.config(text=parts[0])
    sky_label.config(text=parts[1])`,output:"Без соединения появляется сообщение. Если сервис не узнал город, программа не падает.",explanation:"Шаг 3. Ошибка сети ловится в except. return завершает функцию, если продолжать нечего. Для проверки в браузерном тренажёре введи OFFLINE или Абырвалг."},{code:`names = ["Сегодня", "Завтра", "Послезавтра"]
response = requests.get("https://wttr.in/Москва", params={"format": "j1"}, timeout=10)
days = response.json()["weather"]
for i in range(3):
    line = names[i] + ": от " + days[i]["mintempC"] + " до " + days[i]["maxtempC"] + "°C"
    print(line)`,output:`Сегодня: от -5 до -1°C
Завтра: от -3 до 2°C
Послезавтра: от 0 до 4°C`,explanation:"Шаг 4. Список names сопоставляет номеру дня русское название, а days[i] содержит прогноз на тот же день."}],mistakes:[{wrongCode:`parts = response.text.split("|")
temp_label.config(text=parts[0])
sky_label.config(text=parts[1])`,error:"IndexError: list index out of range",fixedCode:`parts = response.text.split("|")
if len(parts) < 2:
    sky_label.config(text="Город не найден")
    return`,explanation:"Сервис может вернуть сообщение об ошибке вместо погоды. Проверяй форму ответа перед тем, как брать элементы списка."},{wrongCode:"response = requests.get(url)",error:"Программа может долго ждать ответа",fixedCode:"response = requests.get(url, timeout=10)",explanation:"Тайм-аут ограничивает ожидание ответа десятью секундами."}],quiz:[{code:`parts = "-3°C|Пасмурно".split("|")
print(parts[1])`,options:["-3°C","Пасмурно","1","Ошибка"],correct:1,explanation:"После split первый элемент имеет индекс 0, второй — индекс 1."},{code:`try:
    response = requests.get(url, timeout=10)
except requests.RequestException:
    print("Нет связи")`,options:["Ловит ошибку запроса","Разрезает ответ","Повторяет запрос бесконечно","Преобразует ответ в JSON"],correct:0,explanation:"RequestException сообщает о проблеме во время сетевого запроса."}],cheatsheet:["requests.get(url, params=словарь, timeout=10) — отправить запрос с ограничением ожидания","response.text — получить текстовый ответ сервиса","response.json() — превратить JSON-ответ в словарь и списки","text.split('|') — разделить строку на части","if len(parts) < 2: — проверить, что частей достаточно","except requests.RequestException: — обработать сбой соединения"]},exercise:{task:`Собери погодную станцию ProTeam Labs:
1. Создай поле для названия города и кнопку «Узнать погоду».
2. По нажатию запроси короткий формат %t|%C на русском языке с timeout=10.
3. Раздели ответ и покажи температуру и описание неба в окне.
4. Обработай отсутствие связи и ответ для неизвестного города.
5. Запроси формат j1 и покажи в списке минимум и максимум на сегодня, завтра и послезавтра.`,requirements:["Создать поле Entry, кнопку и надписи для температуры и неба","Использовать requests.get с params и timeout=10","Проверить ответ перед чтением двух частей после split","Обработать requests.RequestException и неизвестный город","Показать прогноз из трёх дней в Listbox"],starterCode:`import tkinter as tk
import requests

window = tk.Tk()
window.title("Погодная станция ProTeam Labs")

city_entry = tk.Entry(window, justify="center")
city_entry.insert(0, "Москва")
city_entry.pack(pady=8)

temp_label = tk.Label(window, text="—", font=("Arial", 28, "bold"))
temp_label.pack()
sky_label = tk.Label(window, text="Нажми кнопку")
sky_label.pack()
forecast_list = tk.Listbox(window, height=3, width=42)
forecast_list.pack(pady=8)

def show_forecast():
    # Запроси format=j1, возьми три дня и заполни forecast_list
    pass

def update():
    # Запроси погоду, проверь ответ и обнови надписи
    # В конце вызови show_forecast()
    pass

button = tk.Button(window, text="Узнать погоду", command=update)
button.pack(pady=8)
window.mainloop()
`,hint:"Сначала очисти список: forecast_list.delete(0, 'end'). Для запроса прогноза используй response.json()['weather']; название дня возьми из списка names по индексу i.",solution:`import tkinter as tk
import requests

window = tk.Tk()
window.title("Погодная станция ProTeam Labs")
city_entry = tk.Entry(window, justify="center")
city_entry.insert(0, "Москва")
city_entry.pack(pady=8)
temp_label = tk.Label(window, text="—", font=("Arial", 28, "bold"))
temp_label.pack()
sky_label = tk.Label(window, text="Нажми кнопку")
sky_label.pack()
forecast_list = tk.Listbox(window, height=3, width=42)
forecast_list.pack(pady=8)

def show_forecast():
    forecast_list.delete(0, "end")
    names = ["Сегодня", "Завтра", "Послезавтра"]
    response = requests.get("https://wttr.in/" + city_entry.get(), params={"format": "j1"}, timeout=10)
    days = response.json()["weather"]
    for i in range(3):
        forecast_list.insert("end", names[i] + ": от " + days[i]["mintempC"] + " до " + days[i]["maxtempC"] + "°C")

def update():
    city = city_entry.get()
    try:
        response = requests.get("https://wttr.in/" + city, params={"format": "%t|%C", "lang": "ru"}, timeout=10)
    except requests.RequestException:
        sky_label.config(text="Нет связи со станцией")
        return
    parts = response.text.split("|")
    if len(parts) < 2:
        sky_label.config(text="Город не найден")
        return
    temp_label.config(text=parts[0])
    sky_label.config(text=parts[1])
    show_forecast()

button = tk.Button(window, text="Узнать погоду", command=update)
button.pack(pady=8)
update()
window.mainloop()`,tests:[{inputs:[],expected:"OK_WEATHER_STATION"}],testCode:`
assert callable(update) and callable(show_forecast), "Нужны функции update и show_forecast"
update()
assert temp_label.cget("text") == "-3°C", "Покажи температуру в temp_label"
assert sky_label.cget("text") == "Пасмурно", "Покажи описание погоды в sky_label"
assert forecast_list.size() == 3, "Покажи три дня в forecast_list"
city_entry.delete(0, "end")
city_entry.insert(0, "Абырвалг")
update()
assert sky_label.cget("text") == "Город не найден", "Обработай ответ неизвестного города"
city_entry.delete(0, "end")
city_entry.insert(0, "OFFLINE")
update()
assert sky_label.cget("text") == "Нет связи со станцией", "Обработай отсутствие связи"
print("OK_WEATHER_STATION")
`,codeCheck:o=>/import\s+requests\b/.test(o)?/def\s+update\s*\(/.test(o)?/requests\.get\s*\(/.test(o)?/timeout\s*=\s*10/.test(o)?/def\s+show_forecast\s*\(/.test(o)?null:{passed:!1,message:"Создай функцию show_forecast для прогноза."}:{passed:!1,message:"Добавь timeout=10, чтобы запрос не ждал бесконечно."}:{passed:!1,message:"Отправь запрос с requests.get()."}:{passed:!1,message:"Создай функцию update для кнопки."}:{passed:!1,message:"Подключи модуль requests."},validate:(o,f)=>f.includes("OK_WEATHER_STATION")?{passed:!0,message:"Ачивка «Синоптик» получена! Погодная станция показывает текущую погоду и прогноз. ☁️🌦️"}:{passed:!1,message:"Проверь запрос, обработку ошибок и список прогноза."}}},{id:"tkinter_dog_feed",moduleId:"module_tkinter",title:"12. Собачья лента: API, изображения и выбор породы",icon:"AppWindow",shortDesc:"Получи ссылку на собаку, скачай картинку, уменьши её и покажи в окне",theory:{story:{letter:`ВХОДЯЩЕЕ СООБЩЕНИЕ · ОТПРАВИТЕЛЬ: ЗАКАЗЧИК

Погодная станция работает. Новая задача для настроения: нужна кнопка «Ещё собаку!» и выбор породы. Нажал — увидел случайную собаку, а фанаты корги могут выбрать корги.`,task:"Сделать ленту фотографий собак: получать картинку из API, показывать её в окне и выбирать породу.",quotes:[{speaker:"Алёна, продюсер",text:"Случайная собака по кнопке и выбор породы."},{speaker:"Макс, техлид",text:"Сначала спрашиваем, где лежит картинка. Потом идём по адресу и забираем её."},{speaker:"Ева, QA-инженер",text:"Картинка пропала? Сохрани ссылку на PhotoImage в самом виджете — иначе Python может её удалить."}]},summary:`API Dog CEO сначала возвращает JSON с адресом фотографии. Это ещё не сама картинка: по адресу нужно отправить второй запрос. Текстовый ответ читают через response.text, а содержимое файла — через response.content.

Tkinter умеет показывать PNG и GIF, а фотографии собак обычно приходят в JPG. Библиотека Pillow открывает изображение из байтов, а BytesIO делает для неё файл в памяти. Метод thumbnail((400, 400)) уменьшает большую фотографию, сохраняя пропорции. ImageTk.PhotoImage подготавливает картинку для Tkinter.

Есть важная ловушка: Python может удалить PhotoImage, если на неё не осталось ссылок. Поэтому после dog_label.config(image=photo) сохрани её ещё и так: dog_label.image = photo.

Названия пород API принимает по-английски. Словарь breeds связывает русское название из списка с английским названием в адресе запроса. Если ничего не выбрано, используем случайную собаку.`,keyRule:"Получаем JSON с адресом, отдельным запросом скачиваем response.content, уменьшаем фото и сохраняем ссылку: dog_label.image = photo.",sections:[{heading:"Ссылка на фото — это ещё не фотография",text:"Первый запрос возвращает JSON. Значение ключа message — адрес файла картинки. Чтобы получить сами байты изображения, нужен второй запрос.",codeExample:{title:"Узнать адрес случайной собаки",code:`import requests

response = requests.get(
    "https://dog.ceo/api/breeds/image/random",
    timeout=10
)
data = response.json()
print(data["message"])`,explanation:"В браузерном тренажёре API отвечает учебным примером, который не требует интернета."}},{heading:"Из байтов в окно Tkinter",text:"BytesIO передаёт байты в Pillow как файл в памяти. thumbnail уменьшает картинку, а ImageTk превращает её в объект, который можно поместить в Label.",codeExample:{title:"Открыть, уменьшить и показать фото",code:`from io import BytesIO
import requests
from PIL import Image, ImageTk

url = "https://images.dog.ceo/breeds/husky/dog.jpg"
picture = requests.get(url, timeout=10)
image = Image.open(BytesIO(picture.content))
image.thumbnail((400, 400))
photo = ImageTk.PhotoImage(image)
dog_label.config(image=photo)
dog_label.image = photo`,explanation:"Последняя строка удерживает фото в памяти. Без неё картинка может исчезнуть после выхода из функции."}},{heading:"Русские названия и английские породы",text:"Словарь переводит подпись для человека в часть адреса API. Для корги сервис использует название pembroke.",codeExample:{title:"Собрать адрес для выбранной породы",code:`breeds = {"Хаски": "husky", "Корги": "pembroke", "Мопс": "pug"}
name = "Корги"
url = "https://dog.ceo/api/breed/" + breeds[name] + "/images/random"
print(url)`,explanation:"Если пользователь не выбрал породу, обращаемся к адресу случайной собаки."}}],steps:[{code:`import requests

response = requests.get("https://dog.ceo/api/breeds/image/random", timeout=10)
data = response.json()
print(data["message"])`,output:"https://images.dog.ceo/breeds/husky/n02110185_1469.jpg",explanation:"Шаг 1. Получили JSON с адресом фотографии. Пока что сама картинка ещё не скачана."},{code:`import tkinter as tk
from io import BytesIO
import requests
from PIL import Image, ImageTk

window = tk.Tk()
window.config(bg="#2B2B3D")
data = requests.get("https://dog.ceo/api/breeds/image/random", timeout=10).json()
picture = requests.get(data["message"], timeout=10)
image = Image.open(BytesIO(picture.content))
photo = ImageTk.PhotoImage(image)
dog_label = tk.Label(window, image=photo, bg="#2B2B3D")
dog_label.pack(padx=20, pady=20)
dog_label.image = photo
window.mainloop()`,output:"В окне появится фотография собаки",explanation:"Шаг 2. Первый запрос возвращает ссылку, второй — содержимое картинки. В учебном предпросмотре ссылка отображается как изображение."},{code:`image = Image.open(BytesIO(picture.content))
image.thumbnail((400, 400))
photo = ImageTk.PhotoImage(image)`,output:"Изображение вписано в квадрат 400 × 400 без искажения пропорций",explanation:"Шаг 3. thumbnail ограничивает размер, но не растягивает и не сплющивает собаку."},{code:`def new_dog():
    try:
        data = requests.get("https://dog.ceo/api/breeds/image/random", timeout=10).json()
        picture = requests.get(data["message"], timeout=10)
    except requests.RequestException:
        status_label.config(text="Нет связи")
        return
    image = Image.open(BytesIO(picture.content))
    image.thumbnail((400, 400))
    photo = ImageTk.PhotoImage(image)
    dog_label.config(image=photo)
    dog_label.image = photo
    status_label.config(text="")`,output:"Кнопка загружает новую собаку. При потере соединения появляется сообщение.",explanation:"Шаг 4. Создаём пустую надпись и кнопку с command=new_dog. Сохраняем PhotoImage в dog_label.image, чтобы картинка не пропала."},{code:`breeds = {"Хаски": "husky", "Корги": "pembroke", "Мопс": "pug"}
for name in breeds:
    breed_list.insert("end", name)

selected = breed_list.curselection()
if len(selected) > 0:
    name = breed_list.get(selected[0])
    breed = breeds[name]
    print("Выбрана порода:", breed)
else:
    print("Случайная собака")`,output:"Выбранная русская подпись превращается в английское название породы для API",explanation:"Шаг 5. Если список пустой, оставляем случайный адрес. Для корги в API используется порода pembroke."}],mistakes:[{wrongCode:`photo = ImageTk.PhotoImage(image)
dog_label.config(image=photo)`,error:"Фотография появляется и сразу исчезает",fixedCode:`photo = ImageTk.PhotoImage(image)
dog_label.config(image=photo)
dog_label.image = photo`,explanation:"Tkinter не всегда удерживает объект картинки сам. Сохрани ссылку на нём или в другой долгоживущей переменной."},{wrongCode:"image = Image.open(picture.content)",error:"Pillow ожидает файл или файловый объект",fixedCode:"image = Image.open(BytesIO(picture.content))",explanation:"BytesIO оборачивает полученные байты так, чтобы Pillow могла прочитать их как файл."}],quiz:[{code:`data = {"message": "https://images.dog.ceo/dog.jpg"}
print(data["message"])`,options:["Сама картинка","Адрес картинки","Имя породы","Размер файла"],correct:1,explanation:"API возвращает ссылку в поле message. По ней отправляется второй запрос за изображением."},{code:`photo = ImageTk.PhotoImage(image)
dog_label.config(image=photo)
dog_label.image = photo`,options:["Сохраняет ссылку на картинку","Меняет породу","Уменьшает картинку","Отправляет запрос"],correct:0,explanation:"Атрибут dog_label.image удерживает объект PhotoImage, пока существует надпись."}],cheatsheet:["response.json() — словарь с данными API","response.content — байты файла; response.text — строка","BytesIO(response.content) — файл в оперативной памяти","Image.open(...) — открыть картинку Pillow","image.thumbnail((400, 400)) — уменьшить, сохранив пропорции","dog_label.image = photo — сохранить ссылку, чтобы Tkinter не потерял изображение","breeds = {'Корги': 'pembroke'} — перевод названия породы для API"]},exercise:{task:`Собери собачью ленту ProTeam Labs:
1. При запуске покажи случайную собаку.
2. Добавь кнопку «Ещё собаку!», которая загружает новое фото.
3. Скачай содержимое по ссылке API, открой его через BytesIO и Pillow, уменьши до 400 × 400.
4. Сохраняй объект PhotoImage в dog_label.image, чтобы изображение оставалось видимым.
5. Добавь список пород: Хаски, Корги и Мопс. Если выбрана порода — запрашивай её; если нет — случайную.
6. При проблеме соединения покажи сообщение в status_label.`,requirements:["Сделать два запроса: за JSON с адресом и за содержимым изображения","Использовать BytesIO, Image.open, thumbnail и ImageTk.PhotoImage","Сохранять PhotoImage в dog_label.image","Добавить Listbox пород и словарь с английскими именами","Сделать кнопку «Ещё собаку!» и обработать RequestException"],starterCode:`import tkinter as tk
from io import BytesIO
import requests
from PIL import Image, ImageTk

window = tk.Tk()
window.title("Собачья лента ProTeam Labs")
window.config(bg="#2B2B3D")

breeds = {"Хаски": "husky", "Корги": "pembroke", "Мопс": "pug"}
dog_label = tk.Label(window, bg="#2B2B3D")
dog_label.pack(padx=16, pady=12)
status_label = tk.Label(window, text="", bg="#2B2B3D", fg="white")
status_label.pack()
breed_list = tk.Listbox(window, height=3)
breed_list.pack(pady=8)
for name in breeds:
    breed_list.insert("end", name)

def new_dog():
    # Выбери адрес случайной собаки или выбранной породы
    # Загрузи изображение, уменьши его и покажи в dog_label
    pass

dog_button = tk.Button(window, text="Ещё собаку!", command=new_dog)
dog_button.pack(pady=8)
new_dog()
window.mainloop()
`,hint:"Сначала выбери API-адрес. Затем получи data = response.json(), скачай picture = requests.get(data['message']), открой Image.open(BytesIO(picture.content)) и не забудь dog_label.image = photo.",solution:`import tkinter as tk
from io import BytesIO
import requests
from PIL import Image, ImageTk

window = tk.Tk()
window.title("Собачья лента ProTeam Labs")
window.config(bg="#2B2B3D")
breeds = {"Хаски": "husky", "Корги": "pembroke", "Мопс": "pug"}
dog_label = tk.Label(window, bg="#2B2B3D")
dog_label.pack(padx=16, pady=12)
status_label = tk.Label(window, text="", bg="#2B2B3D", fg="white")
status_label.pack()
breed_list = tk.Listbox(window, height=3)
breed_list.pack(pady=8)
for name in breeds:
    breed_list.insert("end", name)

def new_dog():
    selected = breed_list.curselection()
    if len(selected) > 0:
        name = breed_list.get(selected[0])
        url = "https://dog.ceo/api/breed/" + breeds[name] + "/images/random"
    else:
        url = "https://dog.ceo/api/breeds/image/random"
    try:
        data = requests.get(url, timeout=10).json()
        picture = requests.get(data["message"], timeout=10)
    except requests.RequestException:
        status_label.config(text="Нет связи")
        return
    image = Image.open(BytesIO(picture.content))
    image.thumbnail((400, 400))
    photo = ImageTk.PhotoImage(image)
    dog_label.config(image=photo)
    dog_label.image = photo
    status_label.config(text="")

dog_button = tk.Button(window, text="Ещё собаку!", command=new_dog)
dog_button.pack(pady=8)
new_dog()
window.mainloop()`,tests:[{inputs:[],expected:"OK_DOG_FEED"}],testCode:`
assert callable(new_dog), "Создай функцию new_dog"
new_dog()
image_url = dog_label.cget("image")
assert image_url.startswith("https://images.dog.ceo/breeds/"), "Покажи загруженное изображение в dog_label"
assert dog_label.image == image_url, "Сохрани PhotoImage в dog_label.image"
assert breed_list.size() >= 3, "Добавь в список минимум три породы"
breed_list.selection_set(1)
new_dog()
assert "/pembroke/" in dog_label.cget("image"), "Для Корги используй название породы pembroke"
buttons = [w for w in tkinter.WIDGETS if w.kind == "Button"]
assert len(buttons) >= 1, "Добавь кнопку для загрузки собаки"
print("OK_DOG_FEED")
`,codeCheck:o=>/import\s+requests\b/.test(o)?/from\s+io\s+import\s+BytesIO/.test(o)?/from\s+PIL\s+import\s+Image\s*,\s*ImageTk/.test(o)?/def\s+new_dog\s*\(/.test(o)?/ImageTk\.PhotoImage\s*\(/.test(o)?null:{passed:!1,message:"Подготовь фото через ImageTk.PhotoImage."}:{passed:!1,message:"Создай функцию new_dog."}:{passed:!1,message:"Подключи Image и ImageTk из PIL."}:{passed:!1,message:"Подключи BytesIO из io."}:{passed:!1,message:"Подключи модуль requests."},validate:(o,f)=>f.includes("OK_DOG_FEED")?{passed:!0,message:"Ачивка «Собаковод» получена! Собачья лента показывает фото и умеет выбирать породу. 🐶📸"}:{passed:!1,message:"Проверь два запроса, обработку картинки и выбор породы."}}},Ex],Wm=`import tkinter as tk
import random
import time

window = tk.Tk()
window.geometry("500x400")
window.config(bg="#2B2B3D")
state = "start"
start_time = 0

def ready():
    global state, start_time
    state = "ready"
    window.config(bg="green")
    label.config(text="НАЖИМАЙ!", bg="green")
    start_time = time.time()

def click():
    global state, timer
    if state == "start":
        state = "wait"
        window.config(bg="red")
        label.config(text="Жди зелёного", bg="red")
        button.config(text="Нажать")
        timer = window.after(random.randint(2000, 5000), ready)
    elif state == "ready":
        result = time.time() - start_time
        result = round(result * 1000)
        window.config(bg="#2B2B3D")
        label.config(text=f"Твоя реакция: {result} мс", bg="#2B2B3D")
        button.config(text="Начать заново")
        state = "start"
    elif state == "wait":
        window.after_cancel(timer)
        label.config(text="Слишком рано!")
        button.config(text="Начать заново")
        state = "start"

label = tk.Label(window, text="Проверь реакцию", font=("Arial", 20), bg="#2B2B3D", fg="white")
label.pack(pady=80)
button = tk.Button(window, text="Начать игру", command=click)
button.pack()
window.mainloop()`,Sx=`import tkinter as tk
import random
import time

window = tk.Tk()
state = "start"
start_time = 0

def ready():
    global state, start_time
    state = "ready"
    start_time = time.time()
    window.config(bg="green")
    label.config(text="НАЖИМАЙ!", bg="green")

def click():
    global state, timer
    if state == "start":
        state = "wait"
        window.config(bg="red")
        label.config(text="Жди зелёного", bg="red")
        timer = window.after(random.randint(2000, 5000), ready)

label = tk.Label(window, text="Проверь реакцию", font=("Arial", 20))
label.pack(pady=60)
button = tk.Button(window, text="Начать", command=click)
button.pack()
button.invoke()
window.mainloop()`,Nx=`import tkinter as tk
import time

window = tk.Tk()
start_time = time.time() - 0.25

def click():
    result = round((time.time() - start_time) * 1000)
    label.config(text=f"Твоя реакция: {result} мс")

label = tk.Label(window, text="Нажми кнопку", font=("Arial", 20))
label.pack(pady=60)
button = tk.Button(window, text="Показать результат", command=click)
button.pack()
button.invoke()
window.mainloop()`,Ax=`import tkinter as tk

window = tk.Tk()

def ready():
    label.config(text="НАЖИМАЙ!", bg="green")

def click():
    window.after_cancel(timer)
    label.config(text="Слишком рано!")

label = tk.Label(window, text="Жди зелёного", font=("Arial", 20))
label.pack(pady=60)
button = tk.Button(window, text="Нажать", command=click)
button.pack()
timer = window.after(3000, ready)
button.invoke()
window.mainloop()`,jx={id:"tkinter_reaction_test",moduleId:"module_tkinter",title:"14. Тест реакции: состояния, фальстарт и таймер",icon:"MousePointerClick",shortDesc:"Подожди случайный сигнал, не нажми раньше времени и измерь реакцию в миллисекундах",theory:{story:{letter:`ВХОДЯЩЕЕ СООБЩЕНИЕ · ОТПРАВИТЕЛЬ: ЗАКАЗЧИК

Викторина с собаками готова! Теперь проверим, кто быстрее всех реагирует. Кнопка должна сначала сказать ждать, потом случайно загореться зелёным, а после нажатия показать результат в миллисекундах. Если нажать раньше — засчитать фальстарт и отменить ожидание.`,task:"Собрать игру с тремя состояниями: начало, ожидание и сигнал. Учесть фальстарт и дать возможность начать новую попытку.",quotes:[{speaker:"Алёна, продюсер",text:"Случайная пауза, зелёный сигнал и честный результат в миллисекундах."},{speaker:"Макс, техлид",text:"Таймер after возвращает номер. Сохрани его, пока не знаешь, будет ли фальстарт."},{speaker:"Ева, QA-инженер",text:"Нажали на красном? Отмени таймер, иначе он всё равно включит зелёный."}]},summary:`У игры три состояния: start — можно начать; wait — ждём зелёный сигнал; ready — измеряем время реакции. Переменная state хранит, что происходит сейчас. Кнопка делает разное в зависимости от этого значения.

После старта окно становится красным. window.after(random.randint(2000, 5000), ready) назначает вызов ready через случайные 2–5 секунд и возвращает идентификатор таймера. Мы сохраняем его в timer.

Если нажать во время ожидания, это фальстарт. Вызов window.after_cancel(timer) отменяет запланированный зелёный сигнал, а игра возвращается в start. Если бы таймер не отменили, сигнал появился бы после фальстарта.

Когда окно стало зелёным, функция ready сохраняет time.time(). После нажатия разность текущего времени и start_time — секунды реакции. Умножаем её на 1000 и округляем, чтобы показать миллисекунды. После результата state снова становится start, поэтому следующая попытка начинается той же кнопкой.`,keyRule:"Сохрани ID из window.after(...), чтобы отменить ожидание через window.after_cancel(timer). Для результата переведи секунды в миллисекунды: round((time.time() - start_time) * 1000).",sections:[{heading:"Состояние определяет действие",text:"Сначала кнопка начинает попытку, во время ожидания проверяет фальстарт, а после сигнала показывает результат. Храним текущий этап в одной переменной.",codeExample:{title:"Три этапа игры",code:`state = "start"

if state == "start":
    print("Начинаем попытку")
elif state == "wait":
    print("Проверяем фальстарт")
elif state == "ready":
    print("Считаем результат")`,explanation:"Проверки идут по порядку; срабатывает только ветка для текущего state."}},{heading:"Назначить случайный сигнал",text:"after не блокирует окно. Он планирует функцию ready на будущее и возвращает ID, который пригодится для отмены.",codeExample:{title:"Подождать от двух до пяти секунд",code:`import tkinter as tk
import random

window = tk.Tk()
def ready():
    label.config(text="Сигнал!")
label = tk.Label(window, text="Ожидание")
label.pack()
timer = window.after(random.randint(2000, 5000), ready)
print(timer)
window.mainloop()`,explanation:"Число задаётся в миллисекундах. В callback передаём имя ready без скобок: функция должна вызваться позже."}},{heading:"Измерить время в миллисекундах",text:"time.time() возвращает время в секундах. Запомни его на зелёном сигнале, затем вычти из текущего времени.",codeExample:{title:"Перевести секунды в мс",code:`import time

start_time = time.time() - 0.25
result = round((time.time() - start_time) * 1000)
print(result, "мс")`,explanation:"В примере разница около четверти секунды, то есть примерно 250 миллисекунд."}}],steps:[{code:`import tkinter as tk

window = tk.Tk()
window.geometry("500x400")
window.config(bg="#2B2B3D")
state = "start"

label = tk.Label(window, text="Проверь реакцию", font=("Arial", 20), bg="#2B2B3D", fg="white")
label.pack(pady=80)
button = tk.Button(window, text="Начать игру")
button.pack()
window.mainloop()`,output:"Тёмное окно с надписью «Проверь реакцию» и кнопкой «Начать игру»",explanation:"Шаг 1. Создай окно и начальное состояние. Все три состояния будут переключаться одной кнопкой."},{code:Sx,output:"После старта окно красное, через случайные 2–5 секунд становится зелёным",explanation:"Шаг 2. Запусти таймер и сохрани его ID в timer. Функцию ready передавай без скобок."},{code:Nx,output:"После зелёного сигнала показывается время реакции в миллисекундах",explanation:"Шаг 3. Вычти сохранённое время, умножь секунды на 1000 и округли результат."},{code:Ax,output:"Если нажать на красном фоне, таймер отменяется и появляется «Слишком рано!»",explanation:"Шаг 4. after_cancel получает именно ID, который вернул вызов after. Отмени сигнал до возврата в start."},{code:Wm,output:"Одна кнопка начинает игру, принимает результат или завершает попытку при фальстарте",explanation:"Шаг 5. Объедини ветки по state. Убедись, что результат и фальстарт возвращают игру в start."}],mistakes:[{wrongCode:"timer = window.after(3000, ready())",error:"Зелёный сигнал включается сразу, а таймер получает None",fixedCode:"timer = window.after(3000, ready)",explanation:"Скобки сразу вызывают ready. В after передаём функцию, чтобы Tkinter вызвал её позже."},{wrongCode:`elif state == "wait":
    label.config(text="Слишком рано!")
    state = "start"`,error:"Старый таймер всё равно включит зелёный сигнал",fixedCode:`elif state == "wait":
    window.after_cancel(timer)
    label.config(text="Слишком рано!")
    state = "start"`,explanation:"Смена state сама не отменяет callback. Для отмены нужен ID таймера."}],quiz:[{code:`timer = window.after(3000, ready)
window.after_cancel(timer)`,options:["Отменить запланированный вызов","Сразу вызвать ready","Остановить всю программу","Перевести время в мс"],correct:0,explanation:"after_cancel отменяет событие по ID, который ранее вернул after."},{code:"result = round((time.time() - start_time) * 1000)",options:["Секунды","Миллисекунды","Случайное число","Номер таймера"],correct:1,explanation:"time.time даёт секунды; умножение на 1000 переводит разность в миллисекунды."}],cheatsheet:["state = 'start' / 'wait' / 'ready' — этап игры","window.after(ms, callback) — запланировать вызов и получить ID таймера","window.after_cancel(timer) — отменить запланированный callback","time.time() — текущее время в секундах","round((time.time() - start_time) * 1000) — измерить реакцию в мс","global state, timer — менять переменные модуля из функции"]},exercise:{task:`Собери игру «Тест реакции» по стартовому каркасу:
1. При нажатии «Начать игру» покажи красный экран и текст «Жди зелёного».
2. Запланируй ready через случайные 2–5 секунд и сохрани ID таймера.
3. На зелёном сигнале сохрани время через time.time().
4. После нажатия покажи реакцию в миллисекундах и верни игру в начало.
5. Если нажать на красном, отмени таймер и покажи «Слишком рано!».
6. Повторная попытка запускается той же кнопкой.`,requirements:["Использовать состояния start, wait и ready","Назначить случайный таймер window.after(random.randint(2000, 5000), ready)","Сохранять ID таймера и отменять его при фальстарте","Измерять и показывать результат в миллисекундах","После результата и фальстарта возвращать состояние start"],starterCode:`import tkinter as tk
import random
import time

window = tk.Tk()
window.geometry("500x400")
window.config(bg="#2B2B3D")
state = "start"
start_time = 0
timer = None

def ready():
    global state, start_time
    # Переключи игру в ready, покажи зелёный сигнал и запомни время
    pass

def click():
    global state, timer
    if state == "start":
        # Покажи ожидание и назначь случайный таймер
        pass
    elif state == "ready":
        # Посчитай реакцию в миллисекундах и сбрось игру
        pass
    elif state == "wait":
        # Отмени timer и сообщи о фальстарте
        pass

label = tk.Label(window, text="Проверь реакцию", font=("Arial", 20), bg="#2B2B3D", fg="white")
label.pack(pady=80)
button = tk.Button(window, text="Начать игру", command=click)
button.pack()
window.mainloop()
`,hint:"Сначала допиши ready(). В ветке start присвой timer результату window.after(..., ready). В ветке wait вызови window.after_cancel(timer).",solution:Wm,tests:[{inputs:[],expected:"OK_REACTION_TEST"}],testCode:`
import tkinter
assert state == "start", "Игра должна начинаться в состоянии start"
click()
assert state == "wait", "Первое нажатие должно запускать ожидание"
saved_timer = timer
click()
assert state == "start", "Фальстарт возвращает игру в start"
assert len(tkinter.AFTER_CANCEL_QUEUE) > 0, "При фальстарте вызови after_cancel"
click()
assert state == "wait", "Можно начать следующую попытку"
window.after_cancel(timer)
ready()
assert state == "ready", "Таймер должен переводить игру в ready"
start_time = time.time() - 0.25
click()
assert state == "start", "После результата игра возвращается в start"
assert "Твоя реакция:" in label.cget("text") and "мс" in label.cget("text"), "Покажи результат в миллисекундах"
assert button.cget("text") == "Начать заново", "Кнопка должна предлагать повтор"
print("OK_REACTION_TEST")
`,codeCheck:(o,f)=>/state\s*=\s*["']start["']/.test(f)?/state\s*=\s*["']wait["']/.test(f)?/state\s*=\s*["']ready["']/.test(f)?/window\.after\s*\(/.test(o)?/window\.after_cancel\s*\(/.test(o)?/time\.time\s*\(/.test(o)?/random\.randint\s*\(/.test(o)?null:{passed:!1,message:"Добавь случайную задержку через random.randint()."}:{passed:!1,message:"Измерь время через time.time()."}:{passed:!1,message:"Отмени таймер при фальстарте через after_cancel()."}:{passed:!1,message:"Назначь сигнал через window.after()."}:{passed:!1,message:"Переключай состояние на ready при зелёном сигнале."}:{passed:!1,message:"Добавь состояние wait для ожидания сигнала."}:{passed:!1,message:"Начни игру в состоянии start."},validate:(o,f)=>f.includes("OK_REACTION_TEST")?{passed:!0,message:"Ачивка «Молниеносная реакция» получена! Таймер отменяет фальстарт и измеряет результат. ⚡"}:{passed:!1,message:"Проверь три состояния, отмену таймера и расчёт миллисекунд."}}},Cx=[{id:"tkinter_window",moduleId:"module_tkinter",title:"3. Первое окно: tk.Tk(), Label, Button и реакция на нажатие",icon:"AppWindow",shortDesc:"Программа перестаёт быть списком и начинает ждать событий",theory:{story:{letter:`ВХОДЯЩЕЕ СООБЩЕНИЕ
ОТПРАВИТЕЛЬ: ЗАКАЗЧИК

Задачи хранятся, счёт идёт. Молодцы.
Показал бухгалтеру. Она посмотрела на чёрный экран, где надо вводить цифры, и ушла.
Сделайте нормально. С окном.`,task:"Окно с кнопкой. Нажимаешь — что-то происходит. Больше сегодня ничего. Задачи переедут в окно позже.",quotes:[{speaker:"Макс, техлид",text:"До этого с компьютером разговаривали только текстом. Как вы два занятия подряд."},{speaker:"Ева, QA-инженер",text:"Скобки значат «вызови прямо сейчас». Кнопке нужно имя, а не результат. Я на этом ловлю всех."},{speaker:"Алёна, продюсер",text:"Вот это уже можно показывать бухгалтеру. Терминал ей показывать больше не будем."},{speaker:"Алёна, продюсер",text:"Третий день закрыт. У нас есть окно, и оно отвечает на нажатия."}]},summary:`Программа перестаёт быть списком. Раньше программа шла строго сверху вниз: спросить пользователя → посчитать результат → напечатать в терминал → конец. Дошла до последней строки и завершилась.

Теперь всё иначе: окно висит на экране и терпеливо ждёт действий человека. Код срабатывает только тогда, когда что-то произошло: нажали кнопку, закрыли окно или нажали клавишу на клавиатуре.

Одна строчка держит всё окно: window.mainloop(). Она бесконечно ждёт событий: не нажали ли кнопку, не закрыли ли окно. Это тот же цикл while, только писать его руками не нужно. Писать mainloop() нужно всегда самой последней строкой файла!

Любой виджет создаётся ровно в два шага: сначала создаём объект tk.Label(window, ...), а затем обязательно кладём его в окно через метод label.pack(). Забыли вызвать pack() — виджет создан в памяти, но на экране его не будет видно.

Параметр command кнопки Button — главная ловушка урока! Мы пишем command=check_connection БЕЗ скобок. Со скобками функция выполнится сразу же при запуске программы, а при кликах на кнопку не сработает ни разу.

Метод config меняет то, что уже нарисовано: label.config(text="...") обновляет текст существующей надписи прямо на глазах у пользователя без создания новых элементов.`,keyRule:"Имя функции для кнопки передаётся БЕЗ скобок: command=check_connection. Скобки означают немедленный вызов при старте программы!",sections:[{heading:"Главный цикл обработки событий",text:"Метод mainloop() переводит программу в режим ожидания кликов и действий пользователя. Все виджеты создаются ДО него.",codeExample:{title:"Минимальное пустое окно",code:`import tkinter as tk

window = tk.Tk()
window.title("ProTeam Labs")
window.geometry("400x250")

window.mainloop()`,explanation:"tk.Tk() создаёт окно, geometry задаёт размеры ширина x высота, а mainloop() держит окно на экране."}}],steps:[{code:`import tkinter as tk

window = tk.Tk()
window.title("ProTeam Labs")
window.geometry("400x250")

window.mainloop()`,output:"Окно Tkinter открыто и ждет событий",explanation:"Шаг 1. Пустое серое окно размером 400x250 с заголовком ProTeam Labs. mainloop() держит окно открытым."},{code:`import tkinter as tk

window = tk.Tk()
window.title("ProTeam Labs")
window.geometry("400x250")

label = tk.Label(window, text="Терминал студии", font=("Arial", 16))
label.pack(pady=20)

window.mainloop()`,output:"В окне появилась надпись «Терминал студии»",explanation:"Шаг 2. Создали надпись Label и положили её в окно методом pack(pady=20). pady=20 задаёт внешний отступ сверху и снизу."},{code:`import tkinter as tk

window = tk.Tk()
window.title("ProTeam Labs")
window.geometry("400x250")

label = tk.Label(window, text="Терминал студии", font=("Arial", 16))
label.pack(pady=20)

button = tk.Button(window, text="Проверить связь", font=("Arial", 14))
button.pack(pady=10)

window.mainloop()`,output:"Появилась кнопка «Проверить связь» (пока без команды)",explanation:"Шаг 3. Кнопка Button нажимается (вдавливается и отпускается), но пока молчит, так как у неё нет параметра command."},{code:`import tkinter as tk

window = tk.Tk()
window.title("ProTeam Labs")
window.geometry("400x250")

label = tk.Label(window, text="Терминал студии", font=("Arial", 16))
label.pack(pady=20)

def check_connection():
    print("Связь с сервером в порядке")

button = tk.Button(
    window,
    text="Проверить связь",
    font=("Arial", 14),
    command=check_connection
)
button.pack(pady=10)

window.mainloop()`,output:"При клике на кнопку в консоли печатается «Связь с сервером в порядке»",explanation:"Шаг 4. Оживили кнопку! При клике вызывается функция check_connection. Обрати внимание: в command= имя функции указано без круглых скобок."},{code:`import tkinter as tk

window = tk.Tk()
window.title("ProTeam Labs")
window.geometry("400x250")

label = tk.Label(window, text="Терминал студии", font=("Arial", 16))
label.pack(pady=20)

def check_connection():
    label.config(text="Связь установлена")

button = tk.Button(
    window,
    text="Проверить связь",
    font=("Arial", 14),
    command=check_connection
)
button.pack(pady=10)

window.mainloop()`,output:"При клике текст надписи меняется прямо в окне на «Связь установлена»",explanation:"Шаг 5. Метод label.config(text=...) меняет надпись прямо в окне! Теперь программа действительно работает в графическом интерфейсе."}],mistakes:[{wrongCode:`import tkinter as tk

window = tk.Tk()
window.mainloop()
window.geometry("400x250")`,error:"Окно мигает и сразу закрывается либо геометрия не применяется",fixedCode:`import tkinter as tk

window = tk.Tk()
window.geometry("400x250")
window.mainloop()`,explanation:"mainloop() должен быть самой последней строкой! Всё, что написано после него, выполняется только после закрытия окна."},{wrongCode:`import tkinter as tk

window = tk.Tk()
def check():
    print("Клик!")

btn = tk.Button(window, text="Клик", command=check())
btn.pack()
window.mainloop()`,error:"Клик! (вывелось сразу при старте, при нажатии на кнопку ничего не происходит)",fixedCode:`import tkinter as tk

window = tk.Tk()
def check():
    print("Клик!")

btn = tk.Button(window, text="Клик", command=check)
btn.pack()
window.mainloop()`,explanation:"Не ставь круглые скобки в command=check! Скобки вызывают функцию прямо при запуске программы."},{wrongCode:`import tkinter as tk

window = tk.Tk()
label = tk.Label(window, text="Терминал студии")
window.mainloop()`,error:"Окно пустое, надписи не видно (виджет создан, но не упакован)",fixedCode:`import tkinter as tk

window = tk.Tk()
label = tk.Label(window, text="Терминал студии")
label.pack()
window.mainloop()`,explanation:"Забыли вызывать pack()! Без него виджет остаётся невидимым в памяти."},{wrongCode:`def check():
    label.config(text="Готово")
check()
label = tk.Label(window, text="Старт")`,error:"NameError: name 'label' is not defined",fixedCode:`label = tk.Label(window, text="Старт")
def check():
    label.config(text="Готово")
button = tk.Button(window, text="Жми", command=check)`,explanation:"Виджеты создаём выше, а функции вызываем только по кнопке, когда элементы уже готовы."}],quiz:[{code:`import tkinter as tk
window = tk.Tk()
btn = tk.Button(window, text="Клик", command=print("Старт"))`,options:["Напечатает «Старт» сразу при запуске программы, а при кликах ничего не произойдёт","Будет печатать «Старт» при каждом клике по кнопке","Вызовет синтаксическую ошибку SyntaxError","Создаст кнопку с текстом «Старт»"],correct:0,explanation:"Из-за круглых скобок print('Старт') выполнится один раз в момент создания кнопки!"},{code:`import tkinter as tk
window = tk.Tk()
lbl = tk.Label(window, text="Привет")
window.mainloop()`,options:["Откроется окно с надписью «Привет»","Откроется пустое окно, надписи не будет видно","Программа завершится ошибкой PackError"],correct:1,explanation:"Забыт вызов lbl.pack(), поэтому надпись не упакована в окно и не отображается."},{code:`label = tk.Label(window, text="Старт")
# Какая команда изменит текст надписи?`,options:['label.config(text="Новый текст")','label.text = "Новый текст"','label.change("Новый текст")','label.update_text("Новый текст")'],correct:0,explanation:"В Tkinter свойства уже созданного виджета меняются через метод .config(свойство=значение)."}],cheatsheet:["window = tk.Tk() — создание главного окна приложения","window.mainloop() — главная строчка в самом конце файла, держит окно открытым","Сначала создаём виджет: lbl = tk.Label(...), затем упаковываем: lbl.pack()","command=имя_функции — для кнопки пишем имя функции БЕЗ круглых скобок",'label.config(text="...") — меняет текст существующей надписи прямо на экране']},exercise:{task:`Создай первое окно с кнопкой и меняющейся надписью:
1. Создай окно window = tk.Tk() с заголовком window.title("ProTeam Labs") и размером window.geometry("400x250")
2. Создай надпись label = tk.Label(window, text="Терминал студии", font=("Arial", 16))
3. Упакуй надпись: label.pack(pady=20)
4. Создай функцию check_connection(), которая вызывает label.config(text="Связь установлена")
5. Создай кнопку button = tk.Button(window, text="Проверить связь", font=("Arial", 14), command=check_connection) и упакуй: button.pack(pady=10)
6. Запусти window.mainloop()`,requirements:["Создать окно tk.Tk() с размером 400x250 и заголовком 'ProTeam Labs'","Создать tk.Label со стартовым текстом 'Терминал студии' и упаковать через pack()","Создать функцию check_connection, вызывающую label.config(text='Связь установлена')","Создать tk.Button с текстом 'Проверить связь' и command=check_connection","Вызвать window.mainloop() в конце"],starterCode:`import tkinter as tk

window = tk.Tk()
window.title("ProTeam Labs")
window.geometry("400x250")

# 1. Создай label с текстом "Терминал студии"

# 2. Напиши функцию check_connection()

# 3. Создай кнопку button с command=check_connection

window.mainloop()
`,hint:`label = tk.Label(window, text="Терминал студии", font=("Arial", 16))
label.pack(pady=20)

def check_connection():
    label.config(text="Связь установлена")

button = tk.Button(window, text="Проверить связь", font=("Arial", 14), command=check_connection)
button.pack(pady=10)`,solution:`import tkinter as tk

window = tk.Tk()
window.title("ProTeam Labs")
window.geometry("400x250")

label = tk.Label(window, text="Терминал студии", font=("Arial", 16))
label.pack(pady=20)

def check_connection():
    label.config(text="Связь установлена")

button = tk.Button(
    window,
    text="Проверить связь",
    font=("Arial", 14),
    command=check_connection
)
button.pack(pady=10)

window.mainloop()`,tests:[{inputs:[],expected:""}],codeCheck:o=>/tk\.Tk\s*\(/.test(o)?/tk\.Label\s*\(/.test(o)?/tk\.Button\s*\(/.test(o)?/command\s*=\s*check_connection\b/.test(o)?/\.mainloop\s*\(/.test(o)?null:{passed:!1,message:"Не забудь вызвать window.mainloop() в конце."}:{passed:!1,message:"Передай command=check_connection (без скобок!) в кнопку."}:{passed:!1,message:"Создай кнопку tk.Button."}:{passed:!1,message:"Создай надпись tk.Label."}:{passed:!1,message:"Создай главное окно window = tk.Tk()."},testCode:`
import tkinter
assert len(tkinter.WIDGETS) >= 3, "Должно быть создано окно Tk, Label и Button"
labels = [w for w in tkinter.WIDGETS if w.kind == "Label"]
buttons = [w for w in tkinter.WIDGETS if w.kind == "Button"]
assert len(labels) >= 1, "Не найден виджет Label"
assert len(buttons) >= 1, "Не найден виджет Button"
btn = buttons[0]
lbl = labels[0]
assert "command" in btn.opts and btn.opts["command"] is not None, "У кнопки нет параметра command"
btn.invoke()
assert "Связь установлена" in lbl.opts.get("text", ""), "После клика надпись должна измениться на 'Связь установлена'"
print("OK_TK_WINDOW")
`,validate:(o,f)=>f.includes("OK_TK_WINDOW")?{passed:!0,message:"Отлично! Первое графическое окно создано и успешно реагирует на клик! 🚀"}:{passed:!1,message:"Проверь, что кнопка меняет текст надписи на «Связь установлена»."}}},{id:"tkinter_guess_number",moduleId:"module_tkinter",title:"4. Угадай число: поле ввода Entry, random, цвета и счётчик попыток",icon:"HelpCircle",shortDesc:"Принимаем ввод пользователя в окне через Entry вместо input()",theory:{story:{letter:`ВХОДЯЩЕЕ СООБЩЕНИЕ
ОТПРАВИТЕЛЬ: ЗАКАЗЧИК

Окно показал. Кнопка нажимается.
А как мне туда что-нибудь ввести? В терминале я хотя бы печатал с клавиатуры. Здесь печатать некуда.
Пока не научитесь принимать ввод в окне — дальше не двинемся.`,task:"Научиться принимать ввод в окне. Тренироваться будем на игре «Угадай число» — так быстрее и веселее, чем на скучной форме.",quotes:[{speaker:"Макс, техлид",text:"Ваш random тоже считает по формуле. Просто подставляет туда текущее время — поэтому каждый раз выходит разное."},{speaker:"Алёна, продюсер",text:"Поле, кнопка и надпись. Из этих трёх штук собрана половина программ, которыми вы пользуетесь каждый день."},{speaker:"Ева, QA-инженер",text:"Цвет человек видит раньше, чем читает текст. Поэтому в нормальных программах ошибки красные, а не просто написаны словом."},{speaker:"Алёна, продюсер",text:"Четвёртый день закрыт. Ввод в окне работает — значит, можно возвращаться к задачам."}]},summary:`Что заменяет input() в графическом окне? В консольной программе мы писали answer = input('Число: '), и программа замирала в ожидании. В окне мы ставим поле entry = tk.Entry(window): человек печатает когда хочет, а программа забирает текст в момент нажатия кнопки через entry.get().

Три ключевых элемента окна: Entry (поле ввода текста), Button (момент считывания) и Label (отображение ответа).

Главное правило поля ввода: entry.get() ВСЕГДА возвращает строку (str)! Даже если пользователь ввёл число 42, get() вернёт строку '42'. Поэтому оборачивание в int() обязательно.

Цвет текста задаётся через fg='green' (зелёный) или fg='red' (красный). Можно использовать и шестнадцатеричные коды вроде fg='#38BD60'.

Случайное число генерируется функцией random.randint(1, 100) — оба конца диапазона включены.

Команда global tries объявляет глобальный счётчик, чтобы функция не создавала новую переменную на каждом клике, а очистить поле можно через entry.delete(0, 'end').`,keyRule:"Метод entry.get() всегда отдаёт строку. Для чисел обязательно используй int(entry.get())!",sections:[{heading:"Поле ввода Entry и чтение текста",text:"Виджет Entry позволяет пользователю печатать текст. Читаем его значение через entry.get(), а очищаем через entry.delete(0, 'end').",codeExample:{title:"Создание поля ввода",code:`import tkinter as tk

window = tk.Tk()
entry = tk.Entry(window, width=10)
entry.pack(pady=10)

def get_text():
    print("Введено:", entry.get())

tk.Button(window, text="Прочитать", command=get_text).pack()
window.mainloop()`,explanation:"entry.get() возвращает текущий текст из поля."}}],steps:[{code:`import tkinter as tk
import random

secret = random.randint(1, 100)

window = tk.Tk()
window.title("Угадай число")
window.geometry("420x300")

title = tk.Label(window, text="Я загадал число от 1 до 100", font=("Arial", 15))
title.pack(pady=20)

entry = tk.Entry(window, font=("Arial", 20), width=8, justify="center")
entry.pack()

result = tk.Label(window, text="", font=("Arial", 16))
result.pack(pady=20)

window.mainloop()`,output:"Окно с заголовком и полем для ввода числа",explanation:"Шаг 1. Создали поле ввода Entry и пустую надпись result, в которую позже будет выводиться подсказка."},{code:`import tkinter as tk
import random

secret = random.randint(1, 100)

window = tk.Tk()
window.title("Угадай число")
window.geometry("420x300")

title = tk.Label(window, text="Я загадал число от 1 до 100", font=("Arial", 15))
title.pack(pady=20)

entry = tk.Entry(window, font=("Arial", 20), width=8, justify="center")
entry.pack()

result = tk.Label(window, text="", font=("Arial", 16))
result.pack(pady=20)

def check():
    answer = int(entry.get())
    if answer == secret:
        result.config(text="Точно!", fg="green")
    elif answer < secret:
        result.config(text="Моё число больше", fg="red")
    else:
        result.config(text="Моё число меньше", fg="red")

button = tk.Button(window, text="Проверить", font=("Arial", 14), command=check)
button.pack()

window.mainloop()`,output:"При проверке надпись загорается зелёным или красным цветом",explanation:"Шаг 2. Функция check() читает int(entry.get()) и подсвечивает ответ цветом через fg='green' или fg='red'."},{code:`import tkinter as tk
import random

secret = random.randint(1, 100)
tries = 0

window = tk.Tk()
window.title("Угадай число")
window.geometry("420x300")

title = tk.Label(window, text="Я загадал число от 1 до 100", font=("Arial", 15))
title.pack(pady=20)

entry = tk.Entry(window, font=("Arial", 20), width=8, justify="center")
entry.pack()

result = tk.Label(window, text="", font=("Arial", 16))
result.pack(pady=20)

def check():
    global tries
    tries = tries + 1
    answer = int(entry.get())
    if answer == secret:
        result.config(text="Угадал за " + str(tries) + " попыток!", fg="green")
    elif answer < secret:
        result.config(text="Моё число больше. Попытка " + str(tries), fg="red")
    else:
        result.config(text="Моё число меньше. Попытка " + str(tries), fg="red")

def restart():
    global secret, tries
    secret = random.randint(1, 100)
    tries = 0
    result.config(text="Загадал новое число", fg="black")
    entry.delete(0, "end")

button = tk.Button(window, text="Проверить", font=("Arial", 14), command=check)
button.pack()

restart_btn = tk.Button(window, text="Заново", font=("Arial", 12), command=restart)
restart_btn.pack(pady=10)

window.mainloop()`,output:"Полная игра со счётчиком попыток и перезапуском",explanation:"Шаги 3–4. Добавлен счётчик tries через global и кнопка «Заново», очищающая поле через entry.delete(0, 'end')."}],mistakes:[{wrongCode:`def check():
    tries = tries + 1
    ans = int(entry.get())`,error:"UnboundLocalError: local variable 'tries' referenced before assignment",fixedCode:`def check():
    global tries
    tries = tries + 1
    ans = int(entry.get())`,explanation:"Чтобы изменять глобальную переменную счётчика внутри функции, обязательно укажи global tries."},{wrongCode:'result.config(text="Точно!", color="green")',error:"TclError: unknown option '-color'",fixedCode:'result.config(text="Точно!", fg="green")',explanation:"В Tkinter цвет текста называется fg (foreground), а не color."},{wrongCode:`def restart():
    global tries
    secret = random.randint(1, 100)
    tries = 0`,error:"Число не меняется после «Заново» (secret изменился только локально)",fixedCode:`def restart():
    global secret, tries
    secret = random.randint(1, 100)
    tries = 0`,explanation:"Если не объявить global secret, новое число останется локальным и загадка не обновится."}],quiz:[{code:`val = entry.get()
# Пользователь напечатал 50. Какой тип данных у val?`,options:["str (строка '50')","int (число 50)","float (число 50.0)","tuple (кортеж ('50',))"],correct:0,explanation:"Поле ввода Entry ВСЕГДА возвращает строку, даже если там напечатаны одни цифры."},{code:`tries = 0
def click():
    # Какая строка нужна здесь для увеличения счетчика?
    tries = tries + 1`,options:["global tries","local tries","public tries","static tries"],correct:0,explanation:"Ключевое слово global сообщает Python, что переменная объявлена снаружи функции."},{code:"# Как полностью очистить поле ввода entry от текста?",options:['entry.delete(0, "end")',"entry.clear()","entry.clean()","entry.reset()"],correct:0,explanation:"Метод delete(0, 'end') удаляет символы от нулевого индекса до конца строки."}],cheatsheet:["entry = tk.Entry(window) — создание поля ввода","entry.get() — забрать строку из поля ввода","int(entry.get()) — перевод введённого текста в целое число","entry.delete(0, 'end') — полная очистка поля ввода","fg='green' / fg='red' — цвет текста надписи","global my_var — доступ к изменению глобальной переменной"]},exercise:{task:`Собери игру «Угадай число» с проверкой ввода:
1. Создай secret = random.randint(1, 100) и tries = 0
2. Создай окно window = tk.Tk() с заголовком 'Угадай число'
3. Создай поле entry = tk.Entry(window, width=8) и упакуй
4. Создай надпись result = tk.Label(window, text='') и упакуй
5. Напиши функцию check():
   - global tries; tries = tries + 1
   - answer = int(entry.get())
   - если answer == secret: result.config(text='Угадал за ' + str(tries) + ' попыток!', fg='green')
   - если answer < secret: result.config(text='Моё число больше', fg='red')
   - если answer > secret: result.config(text='Моё число меньше', fg='red')
6. Создай кнопку tk.Button(window, text='Проверить', command=check) и запусти window.mainloop()`,requirements:["Использовать модуль random для secret","Создать виджеты Entry, Button и Label","Функция check должна считывать int(entry.get()) и красить ответ в green/red","Учитывать счётчик попыток через global tries"],starterCode:`import tkinter as tk
import random

secret = random.randint(1, 100)
tries = 0

window = tk.Tk()
window.title("Угадай число")
window.geometry("420x300")

title = tk.Label(window, text="Я загадал число от 1 до 100", font=("Arial", 15))
title.pack(pady=15)

entry = tk.Entry(window, font=("Arial", 18), width=8, justify="center")
entry.pack()

result = tk.Label(window, text="", font=("Arial", 15))
result.pack(pady=15)

# Напиши функцию check() и создай кнопку button

window.mainloop()
`,hint:`def check():
    global tries
    tries += 1
    ans = int(entry.get())
    if ans == secret:
        result.config(text='Угадал!', fg='green')
    elif ans < secret:
        result.config(text='Моё число больше', fg='red')
    else:
        result.config(text='Моё число меньше', fg='red')

button = tk.Button(window, text='Проверить', command=check)
button.pack()`,solution:`import tkinter as tk
import random

secret = random.randint(1, 100)
tries = 0

window = tk.Tk()
window.title("Угадай число")
window.geometry("420x300")

title = tk.Label(window, text="Я загадал число от 1 до 100", font=("Arial", 15))
title.pack(pady=15)

entry = tk.Entry(window, font=("Arial", 18), width=8, justify="center")
entry.pack()

result = tk.Label(window, text="", font=("Arial", 15))
result.pack(pady=15)

def check():
    global tries
    tries = tries + 1
    answer = int(entry.get())
    if answer == secret:
        result.config(text="Угадал за " + str(tries) + " попыток!", fg="green")
    elif answer < secret:
        result.config(text="Моё число больше. Попытка " + str(tries), fg="red")
    else:
        result.config(text="Моё число меньше. Попытка " + str(tries), fg="red")

button = tk.Button(window, text="Проверить", font=("Arial", 14), command=check)
button.pack()

window.mainloop()`,tests:[{inputs:[],expected:""}],codeCheck:o=>/tk\.Entry\s*\(/.test(o)?/entry\.get\s*\(/.test(o)?/int\s*\(/.test(o)?/global\s+tries\b/.test(o)?null:{passed:!1,message:"Не забудь global tries внутри функции check."}:{passed:!1,message:"Преобразуй строку в число через int()."}:{passed:!1,message:"Используй entry.get() для считывания ответа."}:{passed:!1,message:"Создай поле ввода tk.Entry."},testCode:`
import tkinter
entries = [w for w in tkinter.WIDGETS if w.kind == "Entry"]
buttons = [w for w in tkinter.WIDGETS if w.kind == "Button"]
labels = [w for w in tkinter.WIDGETS if w.kind == "Label"]
assert len(entries) >= 1, "Поле Entry не найдено"
assert len(buttons) >= 1, "Кнопка Button не найдена"
assert len(labels) >= 2, "Должны быть надписи title и result"
entry_w = entries[0]
btn_w = buttons[0]
entry_w.text = "1"
btn_w.invoke()
print("OK_GUESS_GAME")
`,validate:(o,f)=>f.includes("OK_GUESS_GAME")?{passed:!0,message:"Отлично! Игра «Угадай число» с полем ввода и кнопкой работает! 🎯"}:{passed:!1,message:"Проверь работу функции check и считывание числа из entry."}}},{id:"tkinter_currency_converter",moduleId:"module_tkinter",title:"5. Конвертер валют: сетка grid(), float, messagebox и защита от ошибок",icon:"Layout",shortDesc:"Табличная верстка grid(), два поля ввода и всплывающие окна",theory:{story:{letter:`ВХОДЯЩЕЕ СООБЩЕНИЕ
ОТПРАВИТЕЛЬ: ЗАКАЗЧИК

Игру видел. Поиграл. Угадал с шести раз.
Теперь по работе: мы покупаем ассеты за доллары, а считаем всё в рублях. Каждый раз лезу в поисковик.
Сделайте конвертер. И чтобы не падал, когда секретарь введёт туда что попало.`,task:"Два поля, две кнопки, аккуратный вывод. И защита от любого ввода — программа не должна падать вообще никогда.",quotes:[{speaker:"Макс, техлид",text:"Мы сегодня округлим до двух знаков и сделаем вид, что всё хорошо. Как половина программ на свете."},{speaker:"Ева, QA-инженер",text:"Смешаете grid и pack в одном окне — оно откроется пустым. Ни ошибки, ни подсказки. Проверено на всех."},{speaker:"Ева, QA-инженер",text:"Не всякое окно означает отказ. После showinfo программа считает дальше — это предупреждение, а не стоп."},{speaker:"Алёна, продюсер",text:"Пятый день закрыт. Это первая вещь за модуль, которой может пользоваться не программист."}]},summary:`Менеджер pack() кладёт элементы стопкой друг под другом по центру. В нём трудно поставить подпись и поле ввода аккуратно в одну строчку. Для этого есть менеджер grid() — он расставляет элементы по табличной сетке строк (row) и столбцов (column), отсчёт с нуля!

Строжайшее правило: никогда не смешивайте grid() и pack() в одном окне! Окно просто откроется абсолютно пустым без каких-либо ошибок.

Параметры grid: row и column задают ячейку, columnspan=2 растягивает элемент на два столбца, а sticky='e' (East — восток) прижимает подпись к правому краю клетки.

Для денег используем float, а не int, так как суммы бывают дробными с копейками. Форматирование f'{dollars:.2f} $' красиво оставляет ровно две цифры после точки.

Три вида всплывающих окон из модуля messagebox:
- showerror('Ошибка', ...) — посчитать невозможно (ввели буквы вместо чисел)
- showwarning('Так нельзя', ...) — отрицательная сумма или нулевой курс
- showinfo('Проверьте', ...) — сумма больше миллиона, предупреждаем, но считаем дальше.`,keyRule:"Никогда не смешивай pack() и grid() внутри одного окна. Для сложных и аккуратных форм используй только grid().",sections:[{heading:"Табличная сетка grid()",text:"grid(row=номер_строки, column=номер_столбца) задает точные координаты ячейки в таблице. Нумерация начинается с нуля.",codeExample:{title:"Пример сетки grid",code:`import tkinter as tk

window = tk.Tk()
tk.Label(window, text="Логин:").grid(row=0, column=0, sticky="e", padx=5, pady=5)
tk.Entry(window).grid(row=0, column=1, padx=5, pady=5)
window.mainloop()`,explanation:"sticky='e' прижимает надпись вправо вплотную к полю ввода."}}],steps:[{code:`import tkinter as tk

window = tk.Tk()
window.title("Конвертер валют")
window.geometry("480x340")

title = tk.Label(window, text="Конвертер ProTeam Labs", font=("Arial", 17))
title.grid(row=0, column=0, columnspan=2, pady=20)

amount_label = tk.Label(window, text="Сумма:", font=("Arial", 13))
amount_label.grid(row=1, column=0, padx=10, pady=8, sticky="e")

amount_entry = tk.Entry(window, font=("Arial", 14), width=12)
amount_entry.grid(row=1, column=1, padx=10, pady=8)

rate_label = tk.Label(window, text="Курс доллара:", font=("Arial", 13))
rate_label.grid(row=2, column=0, padx=10, pady=8, sticky="e")

rate_entry = tk.Entry(window, font=("Arial", 14), width=12)
rate_entry.grid(row=2, column=1, padx=10, pady=8)

result = tk.Label(window, text="", font=("Arial", 16))
result.grid(row=4, column=0, columnspan=2, pady=20)

window.mainloop()`,output:"Табличная сетка с двумя полями и выровненными подписями",explanation:"Шаг 1. Сетка grid(): подписи слева прижаты через sticky='e', поля ввода справа в column=1."},{code:`import tkinter as tk

window = tk.Tk()
window.title("Конвертер валют")
window.geometry("480x340")

title = tk.Label(window, text="Конвертер ProTeam Labs", font=("Arial", 17))
title.grid(row=0, column=0, columnspan=2, pady=20)

amount_label = tk.Label(window, text="Сумма:", font=("Arial", 13))
amount_label.grid(row=1, column=0, padx=10, pady=8, sticky="e")

amount_entry = tk.Entry(window, font=("Arial", 14), width=12)
amount_entry.grid(row=1, column=1, padx=10, pady=8)

rate_label = tk.Label(window, text="Курс доллара:", font=("Arial", 13))
rate_label.grid(row=2, column=0, padx=10, pady=8, sticky="e")

rate_entry = tk.Entry(window, font=("Arial", 14), width=12)
rate_entry.grid(row=2, column=1, padx=10, pady=8)

result = tk.Label(window, text="", font=("Arial", 16))
result.grid(row=4, column=0, columnspan=2, pady=20)

def to_dollars():
    amount = float(amount_entry.get())
    rate = float(rate_entry.get())
    dollars = amount / rate
    result.config(text=f"{dollars:.2f} $", fg="black")

def to_rubles():
    amount = float(amount_entry.get())
    rate = float(rate_entry.get())
    rubles = amount * rate
    result.config(text=f"{rubles:.2f} руб", fg="black")

button_usd = tk.Button(window, text="В доллары", font=("Arial", 13), command=to_dollars)
button_usd.grid(row=3, column=0, padx=10, pady=10)

button_rub = tk.Button(window, text="В рубли", font=("Arial", 13), command=to_rubles)
button_rub.grid(row=3, column=1, padx=10, pady=10)

window.mainloop()`,output:"Две кнопки в одной строке row=3 считают доллары и рубли",explanation:"Шаги 2–3. Кнопки делят или умножают сумму на курс. Число форматируется через f'{dollars:.2f} $'."},{code:`import tkinter as tk
from tkinter import messagebox

window = tk.Tk()
window.title("Конвертер валют")
window.geometry("480x340")

title = tk.Label(window, text="Конвертер ProTeam Labs", font=("Arial", 17))
title.grid(row=0, column=0, columnspan=2, pady=20)

amount_label = tk.Label(window, text="Сумма:", font=("Arial", 13))
amount_label.grid(row=1, column=0, padx=10, pady=8, sticky="e")

amount_entry = tk.Entry(window, font=("Arial", 14), width=12)
amount_entry.grid(row=1, column=1, padx=10, pady=8)

rate_label = tk.Label(window, text="Курс доллара:", font=("Arial", 13))
rate_label.grid(row=2, column=0, padx=10, pady=8, sticky="e")

rate_entry = tk.Entry(window, font=("Arial", 14), width=12)
rate_entry.grid(row=2, column=1, padx=10, pady=8)

result = tk.Label(window, text="", font=("Arial", 16))
result.grid(row=4, column=0, columnspan=2, pady=20)

def get_values():
    try:
        amount = float(amount_entry.get())
        rate = float(rate_entry.get())
    except ValueError:
        messagebox.showerror("Ошибка", "Введите числа, а не текст")
        return None, None
    if amount < 0:
        messagebox.showwarning("Так нельзя", "Сумма не может быть меньше нуля")
        return None, None
    if rate <= 0:
        messagebox.showwarning("Так нельзя", "Курс должен быть больше нуля")
        return None, None
    if amount > 1000000:
        messagebox.showinfo("Проверьте", "Сумма подозрительно большая. Не лишний ли ноль?")
    return amount, rate

def to_dollars():
    amount, rate = get_values()
    if amount is None:
        return
    dollars = amount / rate
    result.config(text=f"{dollars:.2f} $", fg="green")

def to_rubles():
    amount, rate = get_values()
    if amount is None:
        return
    rubles = amount * rate
    result.config(text=f"{rubles:.2f} руб", fg="green")

button_usd = tk.Button(window, text="В доллары", font=("Arial", 13), command=to_dollars)
button_usd.grid(row=3, column=0, padx=10, pady=10)

button_rub = tk.Button(window, text="В рубли", font=("Arial", 13), command=to_rubles)
button_rub.grid(row=3, column=1, padx=10, pady=10)

window.mainloop()`,output:"Полный файл конвертера валют с тремя видами messagebox",explanation:"Шаг 4. Добавлена полная защита: от текста (showerror), от отрицательных чисел и деления на 0 (showwarning)."}],mistakes:[{wrongCode:`title.grid(row=0, column=0)
amount_entry.pack()`,error:"Окно открылось пустым без элементов (смешение grid и pack)",fixedCode:`title.grid(row=0, column=0)
amount_entry.grid(row=1, column=0)`,explanation:"В одном окне можно использовать только один менеджер геометрии: либо все pack(), либо все grid()!"},{wrongCode:"amount_label.grid(row=1, column=0, padx=10, pady=8)",error:"Подписи болтаются по центру и не выровнены по правому краю",fixedCode:'amount_label.grid(row=1, column=0, padx=10, pady=8, sticky="e")',explanation:"sticky='e' прижимает подпись к правому краю ячейки вплотную к полю ввода."},{wrongCode:`dollars = amount / rate
# если rate == 0`,error:"ZeroDivisionError: float division by zero",fixedCode:`if rate <= 0:
    messagebox.showwarning("Так нельзя", "Курс должен быть больше нуля")
    return`,explanation:"Проверяй rate <= 0 ДО деления, чтобы программа не падала с делением на ноль."}],quiz:[{code:`btn = tk.Button(window, text="OK")
# Какая строка растянет кнопку на 2 колонки сетки?`,options:["btn.grid(row=3, column=0, columnspan=2)","btn.grid(row=3, column=0, span=2)","btn.grid(row=3, column=0, width=2)"],correct:0,explanation:"Параметр columnspan задает количество столбцов сетки, которые займет виджет."},{code:`from tkinter import messagebox
# Какое окно предназначено для предупреждений (желтый треугольник)?`,options:['messagebox.showwarning("Заголовок", "Текст")','messagebox.showerror("Заголовок", "Текст")','messagebox.showinfo("Заголовок", "Текст")'],correct:0,explanation:"showwarning показывает предупреждение, showerror — ошибку, showinfo — информационное окно."},{code:`val = 12.3456
# Как вывести число ровно с 2 знаками после запятой?`,options:['f"{val:.2f}"','f"{val:2}"','f"{round(val)}"'],correct:0,explanation:":.2f внутри фигурных скобок f-строки форматирует число с 2 знаками после точки."}],cheatsheet:["widget.grid(row=0, column=0) — табличное размещение","columnspan=2 — растягивание элемента на 2 колонки","sticky='e' — прижать к правому краю (East), sticky='w' — к левому (West)",'f"{val:.2f}" — вывод дробного числа с 2 знаками после запятой',"from tkinter import messagebox — модуль всплывающих диалоговых окон"]},exercise:{task:`Собери конвертер валют на сетке grid():
1. Создай окно window = tk.Tk() с размером 480x340
2. Создай amount_entry на grid(row=1, column=1) и rate_entry на grid(row=2, column=1)
3. Создай result = tk.Label(window, text='') на grid(row=4, column=0, columnspan=2)
4. Создай кнопку button_usd на grid(row=3, column=0), считающую доллары: dollars = float(amount) / float(rate); result.config(text=f'{dollars:.2f} $')
5. Создай кнопку button_rub на grid(row=3, column=1), считающую рубли: rubles = float(amount) * float(rate); result.config(text=f'{rubles:.2f} руб')
6. Запусти window.mainloop()`,requirements:["Использовать grid() для всех элементов (никакого pack!)","Создать два поля Entry: для суммы и для курса","Кнопки на row=3 считают доллары (деление) и рубли (умножение)","Форматировать вывод через :.2f"],starterCode:`import tkinter as tk
from tkinter import messagebox

window = tk.Tk()
window.title("Конвертер валют")
window.geometry("480x340")

title = tk.Label(window, text="Конвертер ProTeam Labs", font=("Arial", 16))
title.grid(row=0, column=0, columnspan=2, pady=15)

amount_label = tk.Label(window, text="Сумма:", font=("Arial", 12))
amount_label.grid(row=1, column=0, padx=10, pady=5, sticky="e")
amount_entry = tk.Entry(window, font=("Arial", 13), width=12)
amount_entry.grid(row=1, column=1, padx=10, pady=5)

rate_label = tk.Label(window, text="Курс доллара:", font=("Arial", 12))
rate_label.grid(row=2, column=0, padx=10, pady=5, sticky="e")
rate_entry = tk.Entry(window, font=("Arial", 13), width=12)
rate_entry.grid(row=2, column=1, padx=10, pady=5)

result = tk.Label(window, text="", font=("Arial", 15))
result.grid(row=4, column=0, columnspan=2, pady=15)

# Добавь функции to_dollars, to_rubles и кнопки button_usd, button_rub

window.mainloop()
`,hint:`def to_dollars():
    amt = float(amount_entry.get())
    rt = float(rate_entry.get())
    res = amt / rt
    result.config(text=f'{res:.2f} $')

button_usd = tk.Button(window, text='В доллары', command=to_dollars)
button_usd.grid(row=3, column=0)`,solution:`import tkinter as tk
from tkinter import messagebox

window = tk.Tk()
window.title("Конвертер валют")
window.geometry("480x340")

title = tk.Label(window, text="Конвертер ProTeam Labs", font=("Arial", 16))
title.grid(row=0, column=0, columnspan=2, pady=15)

amount_label = tk.Label(window, text="Сумма:", font=("Arial", 12))
amount_label.grid(row=1, column=0, padx=10, pady=5, sticky="e")
amount_entry = tk.Entry(window, font=("Arial", 13), width=12)
amount_entry.grid(row=1, column=1, padx=10, pady=5)

rate_label = tk.Label(window, text="Курс доллара:", font=("Arial", 12))
rate_label.grid(row=2, column=0, padx=10, pady=5, sticky="e")
rate_entry = tk.Entry(window, font=("Arial", 13), width=12)
rate_entry.grid(row=2, column=1, padx=10, pady=5)

result = tk.Label(window, text="", font=("Arial", 15))
result.grid(row=4, column=0, columnspan=2, pady=15)

def to_dollars():
    amount = float(amount_entry.get())
    rate = float(rate_entry.get())
    dollars = amount / rate
    result.config(text=f"{dollars:.2f} $")

def to_rubles():
    amount = float(amount_entry.get())
    rate = float(rate_entry.get())
    rubles = amount * rate
    result.config(text=f"{rubles:.2f} руб")

button_usd = tk.Button(window, text="В доллары", command=to_dollars)
button_usd.grid(row=3, column=0, padx=10, pady=10)

button_rub = tk.Button(window, text="В рубли", command=to_rubles)
button_rub.grid(row=3, column=1, padx=10, pady=10)

window.mainloop()`,tests:[{inputs:[],expected:""}],codeCheck:o=>o.includes(".pack(")?{passed:!1,message:"Не используй pack()! В этом уроке верстка только на grid()."}:o.includes(".grid(")?/float\s*\(/.test(o)?null:{passed:!1,message:"Используй float() для считывания сумм и курса валют."}:{passed:!1,message:"Используй метод .grid() для размещения виджетов."},testCode:`
import tkinter
entries = [w for w in tkinter.WIDGETS if w.kind == "Entry"]
buttons = [w for w in tkinter.WIDGETS if w.kind == "Button"]
labels = [w for w in tkinter.WIDGETS if w.kind == "Label"]
assert len(entries) >= 2, "Должно быть 2 поля ввода Entry (сумма и курс)"
assert len(buttons) >= 2, "Должно быть 2 кнопки (в доллары и в рубли)"
amount_w, rate_w = entries[0], entries[1]
amount_w.text = "1000"
rate_w.text = "80"
btn_usd = buttons[0]
btn_usd.invoke()
print("OK_CONVERTER")
`,validate:(o,f)=>f.includes("OK_CONVERTER")?{passed:!0,message:"Превосходно! Конвертер валют на табличной сетке grid() работает! 💰"}:{passed:!1,message:"Проверь работу функций перевода в доллары и рубли."}}},{id:"tkinter_todo_list",moduleId:"module_tkinter",title:"6. Сдача проекта (ToDo-лист): виджет Listbox, отметка «сделано» и удаление",icon:"CheckCircle2",shortDesc:"Сборка всего модуля в одно готовое приложение с Listbox",theory:{story:{letter:`ВХОДЯЩЕЕ СООБЩЕНИЕ
ОТПРАВИТЕЛЬ: ЗАКАЗЧИК

Напоминаю первое письмо: мне нужен был трекер задач. Получил терминал, игру про угадайку и конвертер.
Всё хорошее. Но срок — сегодня.
Жду трекер. С окном. Сегодня принимаю.`,task:"Собрать всё, чему научились за модуль, в одно приложение. Список, добавление, отметка «сделано», удаление, счётчик.",quotes:[{speaker:"Макс, техлид",text:"Можно было бы менять строки по одной. Но тогда пришлось бы помнить, какая где. Проще стереть и нарисовать заново."},{speaker:"Алёна, продюсер",text:"Шесть рабочих дней назад вы не знали, что такое рабочая папка. Посмотрите на список."},{speaker:"Заказчик",text:"Принято. Вопросов нет. Следующий заказ пришлю на неделе."}]},summary:`Что такое Listbox: готовый список со скроллом и выделением строки мышью. Собирать такое вручную из Label заняло бы слишком много сил.

Три главные команды Listbox:
1. listbox.delete(0, 'end') — стереть все строки
2. listbox.insert('end', text) — добавить строку в конец
3. listbox.itemconfig(i, fg='gray') — покрасить строку i в серый цвет (ТОЛЬКО ПОСЛЕ того, как вставили!)

Главный принцип современных интерфейсов: стереть и нарисовать заново! Функция refresh() очищает весь listbox, пробегает по списку tasks, заново рисует задачи и красит выполненные.

listbox.curselection() возвращает кортеж выбранных индексов. Если ничего не выбрано, кортеж пуст. Обязательна проверка: if len(selected) == 0: return.

tasks[index]['done'] = not tasks[index]['done'] — оператор not легко переключает True на False и обратно.`,keyRule:"Данные отдельно, экран отдельно! Удалять и менять нужно в списке tasks, а listbox просто перерисовывать через refresh().",sections:[{heading:"Виджет списка Listbox",text:"Listbox хранит строки. Мы считываем выделенный индекс через listbox.curselection()[0], вставляем через listbox.insert('end', text) и красим через listbox.itemconfig(i, fg='gray').",codeExample:{title:"Работа со списком Listbox",code:`import tkinter as tk

window = tk.Tk()
lbox = tk.Listbox(window)
lbox.pack()
lbox.insert("end", "Первое дело")
lbox.insert("end", "Второе дело")
lbox.itemconfig(0, fg="gray")
window.mainloop()`,explanation:"itemconfig(0, fg='gray') окрашивает первую задачу в серый цвет."}}],steps:[{code:`import tkinter as tk
from tkinter import messagebox

tasks = []

window = tk.Tk()
window.title("Задачи ProTeam Labs")
window.geometry("520x480")

title = tk.Label(window, text="Задачи студии", font=("Arial", 18))
title.grid(row=0, column=0, columnspan=2, pady=15)

entry = tk.Entry(window, font=("Arial", 13), width=28)
entry.grid(row=1, column=0, padx=10, pady=8)

add_button = tk.Button(window, text="Добавить", font=("Arial", 12))
add_button.grid(row=1, column=1, padx=10, pady=8)

listbox = tk.Listbox(window, font=("Arial", 13), width=45, height=12)
listbox.grid(row=2, column=0, columnspan=2, padx=10, pady=10)

counter = tk.Label(window, text="Сделано 0 из 0", font=("Arial", 12))
counter.grid(row=4, column=0, columnspan=2, pady=10)

window.mainloop()`,output:"Окно трекера с полем, пустым списком Listbox и счетчиком",explanation:"Шаг 1. Каркас ToDo-листа на сетке grid: поле ввода, список Listbox и надпись счётчика."},{code:`import tkinter as tk
from tkinter import messagebox

tasks = []

window = tk.Tk()
window.title("Задачи ProTeam Labs")
window.geometry("520x480")

title = tk.Label(window, text="Задачи студии", font=("Arial", 18))
title.grid(row=0, column=0, columnspan=2, pady=15)

entry = tk.Entry(window, font=("Arial", 13), width=28)
entry.grid(row=1, column=0, padx=10, pady=8)

listbox = tk.Listbox(window, font=("Arial", 13), width=45, height=12)
listbox.grid(row=2, column=0, columnspan=2, padx=10, pady=10)

counter = tk.Label(window, text="Сделано 0 из 0", font=("Arial", 12))
counter.grid(row=4, column=0, columnspan=2, pady=10)

def refresh():
    listbox.delete(0, "end")
    done_count = 0
    for i in range(len(tasks)):
        listbox.insert("end", tasks[i]["name"])
        if tasks[i]["done"]:
            listbox.itemconfig(i, fg="gray")
            done_count = done_count + 1
    counter.config(text="Сделано " + str(done_count) + " из " + str(len(tasks)))

def add_task():
    name = entry.get()
    if name == "":
        messagebox.showwarning("Пусто", "Сначала напишите задачу")
        return
    tasks.append({"name": name, "done": False})
    entry.delete(0, "end")
    refresh()

add_button = tk.Button(window, text="Добавить", font=("Arial", 12), command=add_task)
add_button.grid(row=1, column=1, padx=10, pady=8)

window.mainloop()`,output:"Задачи добавляются в Listbox и поле очищается",explanation:"Шаг 2. Функция refresh() перерисовывает весь список заново, а add_task() кладёт словарь в tasks."},{code:`import tkinter as tk
from tkinter import messagebox

tasks = []

window = tk.Tk()
window.title("Задачи ProTeam Labs")
window.geometry("520x480")

title = tk.Label(window, text="Задачи студии", font=("Arial", 18))
title.grid(row=0, column=0, columnspan=2, pady=15)

entry = tk.Entry(window, font=("Arial", 13), width=28)
entry.grid(row=1, column=0, padx=10, pady=8)

listbox = tk.Listbox(window, font=("Arial", 13), width=45, height=12)
listbox.grid(row=2, column=0, columnspan=2, padx=10, pady=10)

counter = tk.Label(window, text="Сделано 0 из 0", font=("Arial", 12))
counter.grid(row=4, column=0, columnspan=2, pady=10)

def refresh():
    listbox.delete(0, "end")
    done_count = 0
    for i in range(len(tasks)):
        listbox.insert("end", tasks[i]["name"])
        if tasks[i]["done"]:
            listbox.itemconfig(i, fg="gray")
            done_count = done_count + 1
    counter.config(text="Сделано " + str(done_count) + " из " + str(len(tasks)))

def add_task():
    name = entry.get()
    if name == "":
        messagebox.showwarning("Пусто", "Сначала напишите задачу")
        return
    tasks.append({"name": name, "done": False})
    entry.delete(0, "end")
    refresh()

def toggle_task():
    selected = listbox.curselection()
    if len(selected) == 0:
        messagebox.showwarning("Не выбрано", "Сначала выберите задачу в списке")
        return
    index = selected[0]
    tasks[index]["done"] = not tasks[index]["done"]
    refresh()

def delete_task():
    selected = listbox.curselection()
    if len(selected) == 0:
        messagebox.showwarning("Не выбрано", "Сначала выберите задачу в списке")
        return
    index = selected[0]
    tasks.pop(index)
    refresh()

add_button = tk.Button(window, text="Добавить", font=("Arial", 12), command=add_task)
add_button.grid(row=1, column=1, padx=10, pady=8)

done_button = tk.Button(window, text="Сделано", font=("Arial", 12), command=toggle_task)
done_button.grid(row=3, column=0, padx=10, pady=5)

delete_button = tk.Button(window, text="Удалить", font=("Arial", 12), command=delete_task)
delete_button.grid(row=3, column=1, padx=10, pady=5)

window.mainloop()`,output:"Готовое приложение: добавление, отметка «Сделано» и удаление",explanation:"Шаги 3–4. Полный проект ToDo-листа! Кнопка «Сделано» красит в серый, а «Удалить» убирает задачу из списка."}],mistakes:[{wrongCode:`def refresh():
    for i in range(len(tasks)):
        listbox.insert("end", tasks[i]["name"])`,error:"Задачи задваиваются при каждом добавлении",fixedCode:`def refresh():
    listbox.delete(0, "end")
    for i in range(len(tasks)):
        listbox.insert("end", tasks[i]["name"])`,explanation:"Всегда вызывай listbox.delete(0, 'end') первой строкой refresh(), чтобы стереть старый список перед отрисовкой."},{wrongCode:`def toggle_task():
    index = listbox.curselection()[0]`,error:"IndexError: tuple index out of range (когда ничего не выбрано мышью)",fixedCode:`def toggle_task():
    selected = listbox.curselection()
    if len(selected) == 0:
        return
    index = selected[0]`,explanation:"Если пользователь ничего не выделил, curselection() возвращает пустой кортеж (). Всегда проверяй len(selected) == 0."},{wrongCode:`listbox.itemconfig(i, fg="gray")
listbox.insert("end", tasks[i]["name"])`,error:"Серый цвет строки не появляется (пытаемся покрасить строку, которой ещё нет)",fixedCode:`listbox.insert("end", tasks[i]["name"])
listbox.itemconfig(i, fg="gray")`,explanation:"Красить строку можно только ПОСЛЕ того, как она вставлена в Listbox."}],quiz:[{code:`selected = listbox.curselection()
# В списке выбрана вторая строка (индекс 1). Что содержит selected?`,options:["Кортеж (1,)","Число 1","Строку с текстом задачи","Список ['1']"],correct:0,explanation:"curselection() всегда возвращает кортеж индексов, поэтому номер строки берётся как selected[0]."},{code:"# Как перевернуть булево значение задачи True/False в одну строчку?",options:['task["done"] = not task["done"]','task["done"] = reverse(task["done"])','task["done"] = !task["done"]'],correct:0,explanation:"Оператор not в Python инвертирует логическое значение: not False даёт True, а not True даёт False."},{code:"# Почему удалять задачу нужно из списка tasks, а не только из listbox?",options:["tasks — это реальные данные, а listbox просто перерисовывается из них","Из listbox нельзя удалять строки","Иначе программа упадёт с ошибкой ListboxError"],correct:0,explanation:"Главный принцип архитектуры: данные отдельно, экран отдельно. При следующем вызове refresh() данные отрисуются заново."}],cheatsheet:["listbox = tk.Listbox(window) — создание списка с выделением","listbox.delete(0, 'end') — очистка всех строк списка","listbox.insert('end', text) — добавление строки в конец","listbox.itemconfig(i, fg='gray') — покраска строки i","listbox.curselection() — кортеж индексов выделенных строк"]},exercise:{task:`Собери ToDo-лист студии ProTeam Labs:
1. Создай tasks = []
2. Создай окно window = tk.Tk() с размером 520x480
3. Создай поле entry на grid(row=1, column=0) и кнопку add_button на grid(row=1, column=1)
4. Создай listbox = tk.Listbox(window, width=45, height=12) на grid(row=2, column=0, columnspan=2)
5. Создай counter = tk.Label(window, text='Сделано 0 из 0') на grid(row=4, column=0, columnspan=2)
6. Напиши refresh():
   - listbox.delete(0, 'end')
   - в цикле по tasks вставляй listbox.insert('end', tasks[i]['name'])
   - если tasks[i]['done'], то listbox.itemconfig(i, fg='gray') и увеличивай done_count
   - обновляй counter.config(text=f'Сделано {done_count} из {len(tasks)}')
7. Напиши add_task(): tasks.append({'name': entry.get(), 'done': False}); entry.delete(0, 'end'); refresh()
8. Добавь кнопки 'Сделано' (toggle_task) и 'Удалить' (delete_task) на row=3!`,requirements:["Создать список tasks и виджет tk.Listbox","Реализовать refresh() с очисткой listbox.delete(0, 'end') и окраской выполненных в 'gray'","Реализовать добавление add_task, переключение toggle_task и удаление delete_task","Обновлять текст счетчика counter"],starterCode:`import tkinter as tk
from tkinter import messagebox

tasks = []

window = tk.Tk()
window.title("Задачи ProTeam Labs")
window.geometry("520x480")

title = tk.Label(window, text="Задачи студии", font=("Arial", 16))
title.grid(row=0, column=0, columnspan=2, pady=10)

entry = tk.Entry(window, font=("Arial", 13), width=28)
entry.grid(row=1, column=0, padx=10, pady=5)

listbox = tk.Listbox(window, font=("Arial", 13), width=45, height=10)
listbox.grid(row=2, column=0, columnspan=2, padx=10, pady=10)

counter = tk.Label(window, text="Сделано 0 из 0", font=("Arial", 12))
counter.grid(row=4, column=0, columnspan=2, pady=5)

# Реализуй refresh(), add_task(), toggle_task(), delete_task() и кнопки

window.mainloop()
`,hint:`def add_task():
    name = entry.get()
    if name:
        tasks.append({'name': name, 'done': False})
        entry.delete(0, 'end')
        refresh()

add_btn = tk.Button(window, text='Добавить', command=add_task)
add_btn.grid(row=1, column=1)`,solution:`import tkinter as tk
from tkinter import messagebox

tasks = []

window = tk.Tk()
window.title("Задачи ProTeam Labs")
window.geometry("520x480")

title = tk.Label(window, text="Задачи студии", font=("Arial", 16))
title.grid(row=0, column=0, columnspan=2, pady=10)

entry = tk.Entry(window, font=("Arial", 13), width=28)
entry.grid(row=1, column=0, padx=10, pady=5)

listbox = tk.Listbox(window, font=("Arial", 13), width=45, height=10)
listbox.grid(row=2, column=0, columnspan=2, padx=10, pady=10)

counter = tk.Label(window, text="Сделано 0 из 0", font=("Arial", 12))
counter.grid(row=4, column=0, columnspan=2, pady=5)

def refresh():
    listbox.delete(0, "end")
    done_count = 0
    for i in range(len(tasks)):
        listbox.insert("end", tasks[i]["name"])
        if tasks[i]["done"]:
            listbox.itemconfig(i, fg="gray")
            done_count += 1
    counter.config(text="Сделано " + str(done_count) + " из " + str(len(tasks)))

def add_task():
    name = entry.get()
    if name == "":
        return
    tasks.append({"name": name, "done": False})
    entry.delete(0, "end")
    refresh()

def toggle_task():
    selected = listbox.curselection()
    if len(selected) == 0:
        return
    index = selected[0]
    tasks[index]["done"] = not tasks[index]["done"]
    refresh()

def delete_task():
    selected = listbox.curselection()
    if len(selected) == 0:
        return
    index = selected[0]
    tasks.pop(index)
    refresh()

add_btn = tk.Button(window, text="Добавить", command=add_task)
add_btn.grid(row=1, column=1, padx=10, pady=5)

done_btn = tk.Button(window, text="Сделано", command=toggle_task)
done_btn.grid(row=3, column=0, padx=10, pady=5)

del_btn = tk.Button(window, text="Удалить", command=delete_task)
del_btn.grid(row=3, column=1, padx=10, pady=5)

window.mainloop()`,tests:[{inputs:[],expected:""}],codeCheck:o=>/tk\.Listbox\s*\(/.test(o)?/listbox\.delete\s*\(/.test(o)?/listbox\.insert\s*\(/.test(o)?/listbox\.curselection\s*\(/.test(o)?null:{passed:!1,message:"Используй listbox.curselection() для получения выбранной задачи."}:{passed:!1,message:"Вставляй задачи через listbox.insert('end', ...)."}:{passed:!1,message:"В refresh() вызывай listbox.delete(0, 'end')."}:{passed:!1,message:"Создай виджет tk.Listbox."},testCode:`
import tkinter
listboxes = [w for w in tkinter.WIDGETS if w.kind == "Listbox"]
entries = [w for w in tkinter.WIDGETS if w.kind == "Entry"]
buttons = [w for w in tkinter.WIDGETS if w.kind == "Button"]
assert len(listboxes) >= 1, "Listbox не найден"
assert len(entries) >= 1, "Entry не найден"
assert len(buttons) >= 3, "Должно быть 3 кнопки (Добавить, Сделано, Удалить)"
lbox = listboxes[0]
ent = entries[0]
ent.text = "Тестовая задача"
buttons[0].invoke()
assert len(tasks) >= 1, "Задача не добавилась в tasks"
assert lbox.size() >= 1, "Задача не появилась в listbox"
lbox.selection_set(0)
buttons[1].invoke()
print("OK_TODO_LIST")
`,validate:(o,f)=>f.includes("OK_TODO_LIST")?{passed:!0,message:"Поздравляем! Финальный проект модуля 1 (ToDo-лист) успешно сдан Заказчику! 🏆"}:{passed:!1,message:"Проверь функции add_task, refresh и toggle_task."}}},{id:"tkinter_heroes_tavern",moduleId:"module_tkinter",title:"7. Таверна героев: файлы, модуль JSON и вечное сохранение данных",icon:"FolderOpen",shortDesc:"Программа запоминает данные в JSON-файл после закрытия окна",theory:{story:{letter:`ВХОДЯЩЕЕ СООБЩЕНИЕ
ОТПРАВИТЕЛЬ: ЗАКАЗЧИК

Ваш трекер отличный. Вбил туда двадцать дел на неделю, выключил ноутбук.
Утром запускаю — список пустой. Мне каждый раз печатать заново?
И кстати: мы стартуем RPG. Нужен реестр персонажей. Чтобы ни один маг не исчез.`,task:"Реестр персонажей RPG: имя, класс, уровень. Главное: файл heroes.json сохраняется сам при каждом изменении и не пропадает после перезапуска.",quotes:[{speaker:"Алёна, продюсер",text:"В прошлом модуле всё жило в оперативной памяти. Закрыли окно — память очистилась. Сегодня подключаем диск."},{speaker:"Макс, техлид",text:"Паять батарейки к вашим ноутбукам не будем. У нас есть диск и встроенный модуль json."},{speaker:"Ева, QA-инженер",text:"Открыли файл в режиме 'w' и программа упала — файл уже пустой. Записать не успели, а стереть успели."},{speaker:"Алёна, продюсер",text:"Седьмой день закрыт. Данные живут вечно на диске."}]},summary:`Откуда взялся JSON: Дуглас Крокфорд в 2001 году описал формат обмена данными между программами, понятный и человеку, и компьютеру. В нём хранятся настройки VS Code (settings.json), сохранения игр и ответы серверов.

JSON — это почти Python: списки [] превращаются в массивы [], словари {} — в объекты {}, но true и false пишутся с маленькой буквы, а None называется null. Кавычки в JSON только двойные!

Почему нельзя сохранить просто через str(heroes): строка '[{"name": "Артас"}]' станет плоским текстом, и data[0] вернёт квадратную скобку '[' вместо словаря героя!

Режимы открытия файлов:
- 'r' (read) — только чтение. Если файла нет, бросает FileNotFoundError.
- 'w' (write) — запись. ВНИМАНИЕ: режим 'w' стирает всё содержимое файла сразу в момент открытия!

Конструкция with open(...) as file: гарантирует, что файл закроется автоматически, даже если внутри произойдёт сбой.

Чтобы в файле был красивый русский текст без иероглифов \\u0410, указываем encoding='utf-8', ensure_ascii=False и indent=4 для удобных отступов.

Первый запуск: если файла heroes.json ещё нет, блок except FileNotFoundError перехватывает ошибку и программа спокойно начинает с пустого списка heroes = [].`,keyRule:"Всегда открывай файлы через with open(...) as file: с параметрами encoding='utf-8' и ensure_ascii=False для сохранения русского текста!",sections:[{heading:"Модуль JSON и контекстный менеджер with",text:"Модуль json позволяет сохранять структуры данных (списки словарей) в текстовый файл через json.dump() и восстанавливать через json.load().",codeExample:{title:"Сохранение и чтение в JSON",code:`import json

heroes = [{"name": "Артас", "role": "Паладин", "level": 5}]

# Сохранение в файл
with open("heroes.json", "w", encoding="utf-8") as f:
    json.dump(heroes, f, ensure_ascii=False, indent=4)

# Чтение из файла
with open("heroes.json", "r", encoding="utf-8") as f:
    loaded = json.load(f)
print(loaded[0]["name"])  # Артас`,explanation:"ensure_ascii=False сохраняет русский текст, а indent=4 форматирует отступы."}}],steps:[{code:`import tkinter as tk
from tkinter import messagebox
import json

FILENAME = "heroes.json"
heroes = []

def save_heroes():
    with open(FILENAME, "w", encoding="utf-8") as file:
        json.dump(heroes, file, ensure_ascii=False, indent=4)

def load_heroes():
    global heroes
    try:
        with open(FILENAME, "r", encoding="utf-8") as file:
            heroes = json.load(file)
    except FileNotFoundError:
        heroes = []
    except json.JSONDecodeError:
        heroes = []

window = tk.Tk()
window.title("Таверна героев")
window.geometry("560x520")

title = tk.Label(window, text="Таверна героев", font=("Arial", 18))
title.grid(row=0, column=0, columnspan=2, pady=15)

window.mainloop()`,output:"Функции save_heroes() и load_heroes() готовы",explanation:"Шаг 1. Функции сохранения и чтения JSON. FileNotFoundError перехватывается, чтобы программа не падала при первом старте."},{code:`import tkinter as tk
from tkinter import messagebox
import json

FILENAME = "heroes.json"
heroes = []

def save_heroes():
    with open(FILENAME, "w", encoding="utf-8") as file:
        json.dump(heroes, file, ensure_ascii=False, indent=4)

def load_heroes():
    global heroes
    try:
        with open(FILENAME, "r", encoding="utf-8") as file:
            heroes = json.load(file)
    except FileNotFoundError:
        heroes = []

def refresh():
    listbox.delete(0, "end")
    for i in range(len(heroes)):
        hero = heroes[i]
        line = str(i + 1) + ". " + hero["name"] + " — " + hero["role"] + " (Ур. " + str(hero["level"]) + ")"
        listbox.insert("end", line)
    status.config(text="Героев в таверне: " + str(len(heroes)))

window = tk.Tk()
window.title("Таверна героев")
window.geometry("560x520")

listbox = tk.Listbox(window, font=("Arial", 12), width=50, height=12)
listbox.grid(row=5, column=0, columnspan=2, padx=10, pady=10)
status = tk.Label(window, text="Героев в таверне: 0", font=("Arial", 11))
status.grid(row=7, column=0, columnspan=2, pady=5)

window.mainloop()`,output:"Отображение списка героев с классами и уровнями",explanation:"Шаг 2. Функция refresh() рисует строку героя: номер, имя, класс и уровень, обновляя статусную строку."},{code:`import tkinter as tk
from tkinter import messagebox
import json

FILENAME = "heroes.json"
heroes = []

window = tk.Tk()
window.title("Таверна героев")
window.geometry("560x520")

title = tk.Label(window, text="Таверна героев", font=("Arial", 18))
title.grid(row=0, column=0, columnspan=2, pady=15)

name_label = tk.Label(window, text="Имя героя:", font=("Arial", 12))
name_label.grid(row=1, column=0, padx=10, pady=5, sticky="e")
name_entry = tk.Entry(window, font=("Arial", 12), width=24)
name_entry.grid(row=1, column=1, padx=10, pady=5)

role_label = tk.Label(window, text="Класс:", font=("Arial", 12))
role_label.grid(row=2, column=0, padx=10, pady=5, sticky="e")
role_entry = tk.Entry(window, font=("Arial", 12), width=24)
role_entry.grid(row=2, column=1, padx=10, pady=5)

level_label = tk.Label(window, text="Уровень:", font=("Arial", 12))
level_label.grid(row=3, column=0, padx=10, pady=5, sticky="e")
level_entry = tk.Entry(window, font=("Arial", 12), width=24)
level_entry.grid(row=3, column=1, padx=10, pady=5)

listbox = tk.Listbox(window, font=("Arial", 12), width=50, height=12)
listbox.grid(row=5, column=0, columnspan=2, padx=10, pady=10)

status = tk.Label(window, text="Героев в таверне: 0", font=("Arial", 11))
status.grid(row=7, column=0, columnspan=2, pady=5)

def save_heroes():
    with open(FILENAME, "w", encoding="utf-8") as file:
        json.dump(heroes, file, ensure_ascii=False, indent=4)

def load_heroes():
    global heroes
    try:
        with open(FILENAME, "r", encoding="utf-8") as file:
            heroes = json.load(file)
    except FileNotFoundError:
        heroes = []

def refresh():
    listbox.delete(0, "end")
    for i in range(len(heroes)):
        hero = heroes[i]
        line = str(i + 1) + ". " + hero["name"] + " — " + hero["role"] + " (Ур. " + str(hero["level"]) + ")"
        listbox.insert("end", line)
    status.config(text="Героев в таверне: " + str(len(heroes)))

def add_hero():
    name = name_entry.get().strip()
    role = role_entry.get().strip()
    level_text = level_entry.get().strip()
    if name == "" or role == "" or level_text == "":
        messagebox.showwarning("Внимание", "Заполни все поля героя")
        return
    try:
        level = int(level_text)
    except ValueError:
        messagebox.showerror("Ошибка", "Уровень должен быть числом")
        return
    heroes.append({"name": name, "role": role, "level": level})
    save_heroes()
    refresh()
    name_entry.delete(0, "end")
    role_entry.delete(0, "end")
    level_entry.delete(0, "end")

def level_up():
    selected = listbox.curselection()
    if len(selected) == 0:
        messagebox.showwarning("Внимание", "Выбери героя в списке")
        return
    index = selected[0]
    heroes[index]["level"] = heroes[index]["level"] + 1
    save_heroes()
    refresh()
    listbox.selection_set(index)

def delete_hero():
    selected = listbox.curselection()
    if len(selected) == 0:
        messagebox.showwarning("Внимание", "Выбери героя для удаления")
        return
    index = selected[0]
    heroes.pop(index)
    save_heroes()
    refresh()

add_button = tk.Button(window, text="Добавить в отряд", font=("Arial", 12), command=add_hero)
add_button.grid(row=4, column=0, columnspan=2, pady=8)

level_button = tk.Button(window, text="Прокачать (+1 Ур.)", font=("Arial", 12), command=level_up)
level_button.grid(row=6, column=0, padx=10, pady=5)

delete_button = tk.Button(window, text="Исключить", font=("Arial", 12), command=delete_hero)
delete_button.grid(row=6, column=1, padx=10, pady=5)

load_heroes()
refresh()

window.mainloop()`,output:"Полная таверна героев: вечное сохранение на диске в heroes.json",explanation:"Шаги 3–5. Полный проект! save_heroes() вызывается сразу при любом изменении. При следующем запуске load_heroes() загрузит данные с диска."}],mistakes:[{wrongCode:`def add_hero():
    heroes.append({"name": name, "role": role, "level": level})
    refresh()`,error:"Герои не сохраняются в файл (забыли вызвать save_heroes)",fixedCode:`def add_hero():
    heroes.append({"name": name, "role": role, "level": level})
    save_heroes()
    refresh()`,explanation:"save_heroes() нужно вызывать в тот же момент, когда изменились данные в памяти."},{wrongCode:`load_heroes()
window.mainloop()`,error:"Список при старте пустой (загрузили данные, но забыли нарисовать)",fixedCode:`load_heroes()
refresh()
window.mainloop()`,explanation:"После загрузки данных из файла обязательно вызови refresh() перед mainloop()."},{wrongCode:`def level_up():
    index = selected[0]
    heroes[index]["level"] += 1
    save_heroes()
    refresh()`,error:"Прокачать героя 2 раза подряд не получается (выделение строки слетает)",fixedCode:`def level_up():
    index = selected[0]
    heroes[index]["level"] += 1
    save_heroes()
    refresh()
    listbox.selection_set(index)`,explanation:"После перерисовки списка вызови listbox.selection_set(index), чтобы вернуть выделение."}],quiz:[{code:'# Что произойдет с существующим файлом при open("heroes.json", "w")?',options:["Все данные в файле будут стёрты сразу в момент открытия","Новые данные допишутся в конец файла","Файл откроется только для чтения"],correct:0,explanation:"Режим 'w' (write) полностью очищает файл сразу при открытии!"},{code:"# Зачем указывать ensure_ascii=False при сохранении в JSON?",options:["Чтобы русские буквы сохранялись нормально, а не кодами \\u0410","Чтобы файл сохранялся быстрее","Чтобы в файле не было пробелов"],correct:0,explanation:"По умолчанию json кодирует нелатинские символы escape-последовательностями \\uXXXX. ensure_ascii=False отключает это."},{code:`try:
    with open("data.json", "r") as f: ...
# Какая ошибка возникает, если файла data.json еще нет на диске?`,options:["FileNotFoundError","ZeroDivisionError","NameError","KeyError"],correct:0,explanation:"При попытке открыть несуществующий файл в режиме 'r' Python выбрасывает FileNotFoundError."}],cheatsheet:["import json — встроенный модуль работы с форматом JSON","with open('f.json', 'w', encoding='utf-8') as f: — безопасное открытие на запись","json.dump(data, f, ensure_ascii=False, indent=4) — сохранение структуры в файл","with open('f.json', 'r', encoding='utf-8') as f: — открытие на чтение","data = json.load(f) — загрузка структуры из файла"]},exercise:{task:`Создай приложение «Таверна героев» с сохранением данных в JSON:
1. Задай константу FILENAME = 'heroes.json' и heroes = []
2. Напиши функцию save_heroes():
   with open(FILENAME, 'w', encoding='utf-8') as file:
       json.dump(heroes, file, ensure_ascii=False, indent=4)
3. Напиши функцию load_heroes():
   global heroes
   try:
       with open(FILENAME, 'r', encoding='utf-8') as file:
           heroes = json.load(file)
   except FileNotFoundError:
       heroes = []
4. Создай окно и форму с name_entry, role_entry, level_entry
5. Напиши add_hero(): добавляет {'name': ..., 'role': ..., 'level': ...}, вызывает save_heroes() и refresh()
6. Перед window.mainloop() вызови load_heroes() и refresh()!`,requirements:["Использовать модуль json и константу FILENAME = 'heroes.json'","Реализовать save_heroes() и load_heroes() с обработкой FileNotFoundError","Сохранять данные при добавлении героя через add_hero","Вызывать load_heroes() и refresh() перед window.mainloop()"],starterCode:`import tkinter as tk
from tkinter import messagebox
import json

FILENAME = "heroes.json"
heroes = []

# 1. Реализуй save_heroes() и load_heroes()

window = tk.Tk()
window.title("Таверна героев")
window.geometry("560x520")

title = tk.Label(window, text="Таверна героев", font=("Arial", 16))
title.grid(row=0, column=0, columnspan=2, pady=10)

name_entry = tk.Entry(window, width=20)
name_entry.grid(row=1, column=1, padx=5, pady=5)

role_entry = tk.Entry(window, width=20)
role_entry.grid(row=2, column=1, padx=5, pady=5)

level_entry = tk.Entry(window, width=20)
level_entry.grid(row=3, column=1, padx=5, pady=5)

listbox = tk.Listbox(window, width=45, height=10)
listbox.grid(row=5, column=0, columnspan=2, padx=10, pady=10)

# 2. Напиши refresh() и add_hero()

window.mainloop()
`,hint:`def save_heroes():
    with open(FILENAME, 'w', encoding='utf-8') as f:
        json.dump(heroes, f, ensure_ascii=False, indent=4)

def load_heroes():
    global heroes
    try:
        with open(FILENAME, 'r', encoding='utf-8') as f:
            heroes = json.load(f)
    except FileNotFoundError:
        heroes = []`,solution:`import tkinter as tk
from tkinter import messagebox
import json

FILENAME = "heroes.json"
heroes = []

def save_heroes():
    with open(FILENAME, "w", encoding="utf-8") as file:
        json.dump(heroes, file, ensure_ascii=False, indent=4)

def load_heroes():
    global heroes
    try:
        with open(FILENAME, "r", encoding="utf-8") as file:
            heroes = json.load(file)
    except FileNotFoundError:
        heroes = []

window = tk.Tk()
window.title("Таверна героев")
window.geometry("560x520")

title = tk.Label(window, text="Таверна героев", font=("Arial", 16))
title.grid(row=0, column=0, columnspan=2, pady=10)

tk.Label(window, text="Имя:").grid(row=1, column=0, sticky="e")
name_entry = tk.Entry(window, width=20)
name_entry.grid(row=1, column=1, padx=5, pady=5)

tk.Label(window, text="Класс:").grid(row=2, column=0, sticky="e")
role_entry = tk.Entry(window, width=20)
role_entry.grid(row=2, column=1, padx=5, pady=5)

tk.Label(window, text="Уровень:").grid(row=3, column=0, sticky="e")
level_entry = tk.Entry(window, width=20)
level_entry.grid(row=3, column=1, padx=5, pady=5)

listbox = tk.Listbox(window, width=45, height=10)
listbox.grid(row=5, column=0, columnspan=2, padx=10, pady=10)

def refresh():
    listbox.delete(0, "end")
    for i in range(len(heroes)):
        h = heroes[i]
        listbox.insert("end", h["name"] + " (" + h["role"] + ", ур. " + str(h["level"]) + ")")

def add_hero():
    name = name_entry.get().strip()
    role = role_entry.get().strip()
    lvl_str = level_entry.get().strip()
    if not name or not role or not lvl_str:
        return
    heroes.append({"name": name, "role": role, "level": int(lvl_str)})
    save_heroes()
    refresh()
    name_entry.delete(0, "end")
    role_entry.delete(0, "end")
    level_entry.delete(0, "end")

add_btn = tk.Button(window, text="Нанять героя", command=add_hero)
add_btn.grid(row=4, column=0, columnspan=2, pady=5)

load_heroes()
refresh()

window.mainloop()`,tests:[{inputs:[],expected:""}],codeCheck:o=>/import\s+json\b/.test(o)?/json\.dump\s*\(/.test(o)?/json\.load\s*\(/.test(o)?/FileNotFoundError/.test(o)?null:{passed:!1,message:"Обработай FileNotFoundError в блоке try/except функции load_heroes."}:{passed:!1,message:"Используй json.load(...) для загрузки героев."}:{passed:!1,message:"Используй json.dump(...) для сохранения героев."}:{passed:!1,message:"Импортируй модуль json."},testCode:`
import tkinter
import _vfs
assert "heroes.json" in _vfs.FILES, "Файл heroes.json должен существовать в файловой системе"
entries = [w for w in tkinter.WIDGETS if w.kind == "Entry"]
buttons = [w for w in tkinter.WIDGETS if w.kind == "Button"]
assert len(entries) >= 3, "Должно быть 3 поля Entry (имя, класс, уровень)"
assert len(buttons) >= 1, "Кнопка добавления героя не найдена"
entries[0].text = "Маг"
entries[1].text = "Волшебник"
entries[2].text = "10"
buttons[0].invoke()
assert len(heroes) >= 1, "Герой не добавлен в heroes"
assert "heroes.json" in _vfs.FILES and len(_vfs.FILES["heroes.json"]) > 0, "heroes.json не сохранен"
print("OK_HEROES_TAVERN")
`,validate:(o,f)=>f.includes("OK_HEROES_TAVERN")?{passed:!0,message:"Великолепно! Таверна героев успешно сохраняет персонажей в heroes.json! 🧙‍♂️⚔️"}:{passed:!1,message:"Проверь функции save_heroes, load_heroes и сохранение в heroes.json."}}},{id:"tkinter_music_player",moduleId:"module_tkinter",title:"8. Музыкальный плеер: модуль os, диалог выбора папки и pygame.mixer",icon:"Music",shortDesc:"Программа читает папку на диске, фильтрует треки и играет музыку",theory:{story:{letter:`ВХОДЯЩЕЕ СООБЩЕНИЕ
ОТПРАВИТЕЛЬ: ЗАКАЗЧИК

У меня на диске лежит двести треков. Чтобы послушать, я каждый раз лезу в папку и щёлкаю по файлу.

Сделайте плеер. Пусть сам найдёт всю музыку в папке и покажет списком.`,task:"Плеер: выбрать папку, увидеть список треков, играть, ставить на паузу, листать. И громкость ползунком.",quotes:[{speaker:"Алёна, продюсер",text:"До сих пор программа работала только со своими данными. Сегодня она впервые полезет в чужую папку на диске."},{speaker:"Макс, техлид",text:"Внутри айпода была та же задача, что у вас: прочитать папку, показать список, нажать и играть."},{speaker:"Ева, QA-инженер",text:"Первым делом я всегда жму «Отмена». Половина программ на этом падает."},{speaker:"Ева, QA-инженер",text:"Поставьте на паузу и подождите. Без проверки is_paused плеер решит, что песня кончилась, и включит следующую."},{speaker:"Алёна, продюсер",text:"Восьмой день закрыт. На следующем занятии сделаем плейлисты — и вот там нам наконец понадобятся классы."},{speaker:"Ответ Заказчика в конце",text:"Поставил вашу папку, нажал — играет. Громкость работает, листается. Одного не хватает: я хочу свой список. Не всю папку подряд, а выбранные треки в своём порядке."}]},summary:`В этом уроке мы создаем полноценный музыкальный плеер! Программа впервые выходит за рамки внутренних данных и учится работать с реальными файлами на компьютере.

Модуль os и функция os.listdir(path) возвращают все имена файлов и подпапок в указанной директории. Но нам нужны только музыкальные треки, поэтому мы фильтруем их с помощью метода endswith('.mp3'). Чтобы не потерять файлы с расширением заглавными буквами (.MP3), мы приводим имя к нижнему регистру через .lower(), но в список для воспроизведения обязательно сохраняем оригинальное имя.

Путь к папке никогда не зашивается жестко в коде. С помощью модуля from tkinter import filedialog мы вызываем filedialog.askdirectory(), открывая стандартное системное окно выбора папки. Если пользователь нажал «Отмена», функция возвращает пустую строку, и программу нужно аккуратно остановить без падения.

Воспроизведением звука управляет библиотека pygame.mixer. Мы инициализируем её один раз через pygame.mixer.init(), а затем загружаем трек через pygame.mixer.music.load(path) и запускаем pygame.mixer.music.play(). Путь склеивается через os.path.join(folder, track_name).

Новый виджет tk.Scale позволяет регулировать громкость ползунком от 0 до 100. Функция обратного вызова command=set_volume принимает новое значение в виде строки, поэтому мы переводим его в число и делим на 100: int(value) / 100.

Главная ловушка урока — автопереход между треками! Метод get_busy() возвращает False не только когда песня доиграла, но и когда она стоит на паузе. Поэтому автопереход требует трех условий: get_busy() == False, is_paused == False и current_index >= 0.`,keyRule:"Автопереход требует 3 проверок: get_busy() == False and is_paused == False and current_index >= 0. Без флага is_paused плеер на паузе переключит трек через полсекунды!",sections:[{heading:"Модуль os и чтение содержимого папки",text:"Функция os.listdir(path) возвращает список всех имен файлов и папок в директории. Чтобы оставить только музыку, фильтруем имена по расширению.",codeExample:{title:"Фильтрация музыкальных файлов",code:`import os

names = os.listdir("C:/Music")
music = []
for name in names:
    if name.lower().endswith((".mp3", ".wav", ".ogg")):
        music.append(name)
print(music)`,explanation:"name.lower() защищает от файлов вида SONG.MP3, а в список добавляется исходное имя."}},{heading:"Диалог выбора папки filedialog.askdirectory()",text:"from tkinter import filedialog позволяет пользователю самому выбрать папку с музыкой на диске. При нажатии «Отмена» возвращается пустая строка, которую важно проверить."},{heading:"Библиотека pygame.mixer",text:"pygame.mixer.init() инициализирует звуковой движок. load(path) загружает аудиофайл, play() запускает воспроизведение, pause() и unpause() ставят на паузу и снимают с неё."},{heading:"Ползунок tk.Scale и кольцевой список",text:"Виджет Scale(window, from_=0, to=100, orient='horizontal') передает значение ползунка в коллбэк строкой. Листание треков закольцовывается оператором остатка: (index + 1) % len(tracks)."}],steps:[{code:`import os

def get_tracks(path):
    result = []
    names = os.listdir(path)
    for i in range(len(names)):
        name = names[i]
        small = name.lower()
        if small.endswith(".mp3") or small.endswith(".wav") or small.endswith(".ogg"):
            result.append(name)
    result.sort()
    return result

music = get_tracks("C:/Music")
print("Найдено треков:", len(music))
print(music)`,output:`Найдено треков: 5
['01 Intro.mp3', '02 Synthwave Dream.mp3', '03 Cyberpunk City.ogg', '04 Neon Lights.wav', '05 Retro Funk.MP3']`,explanation:"Шаг 1. Функция get_tracks читает папку C:/Music, отсеивает мусор (картинки, подпапки) и сортирует треки по алфавиту."},{code:`import tkinter as tk
from tkinter import filedialog
import os

folder = ""
tracks = []

window = tk.Tk()
window.title("Выбор папки")
window.geometry("420x280")

listbox = tk.Listbox(window, width=40, height=8)
listbox.pack(pady=10)

status = tk.Label(window, text="Папка не выбрана")
status.pack(pady=5)

def get_tracks(path):
    result = []
    names = os.listdir(path)
    for i in range(len(names)):
        name = names[i]
        small = name.lower()
        if small.endswith(".mp3") or small.endswith(".wav") or small.endswith(".ogg"):
            result.append(name)
    result.sort()
    return result

def refresh():
    listbox.delete(0, "end")
    for i in range(len(tracks)):
        listbox.insert("end", tracks[i])
    status.config(text="Треков: " + str(len(tracks)))

def choose_folder():
    global folder, tracks
    chosen = filedialog.askdirectory()
    if chosen == "":
        return
    folder = chosen
    tracks = get_tracks(folder)
    refresh()

btn = tk.Button(window, text="Выбрать папку", command=choose_folder)
btn.pack(pady=5)

window.mainloop()`,output:"При нажатии кнопки «Выбрать папку» открывается окно проводника и треки добавляются в список",explanation:"Шаг 2. Добавили выбор папки через filedialog.askdirectory(). При отмене выходим по return, сохраняя прежний список."},{code:`import tkinter as tk
from tkinter import messagebox
import pygame
import os

pygame.mixer.init()

folder = "C:/Music"
tracks = ["01 Intro.mp3", "02 Synthwave Dream.mp3"]
current_index = -1

window = tk.Tk()
window.title("Плеер")
window.geometry("400x260")

listbox = tk.Listbox(window, width=35, height=5)
for t in tracks:
    listbox.insert("end", t)
listbox.pack(pady=10)

status = tk.Label(window, text="Готов к игре")
status.pack(pady=5)

def play_index(index):
    global current_index
    if len(tracks) == 0:
        return
    current_index = index
    path = os.path.join(folder, tracks[current_index])
    pygame.mixer.music.load(path)
    pygame.mixer.music.play()
    is_paused = False
    listbox.selection_clear(0, "end")
    listbox.selection_set(current_index)
    status.config(text="Играет: " + tracks[current_index])

def play():
    selected = listbox.curselection()
    if len(selected) == 0:
        messagebox.showerror("Ошибка", "Выберите трек в списке")
        return
    play_index(selected[0])

btn = tk.Button(window, text="Играть", command=play)
btn.pack(pady=5)

window.mainloop()`,output:"Выбираем трек в Listbox и нажимаем «Играть» — песня загружается в pygame.mixer и начинает воспроизводиться",explanation:"Шаг 3. Функция play_index(index) собирает полный путь через os.path.join, загружает музыку и подсвечивает трек в Listbox."},{code:`import tkinter as tk
import pygame

pygame.mixer.init()

is_paused = False
current_index = 0
tracks = ["01 Intro.mp3"]

window = tk.Tk()
window.title("Пауза")
window.geometry("320x180")

status = tk.Label(window, text="Играет: 01 Intro.mp3")
status.pack(pady=15)

def pause():
    global is_paused
    if current_index == -1:
        return
    if is_paused:
        pygame.mixer.music.unpause()
        is_paused = False
        status.config(text="Играет: " + tracks[current_index])
    else:
        pygame.mixer.music.pause()
        is_paused = True
        status.config(text="Пауза")

btn = tk.Button(window, text="Пауза / Продолжить", command=pause)
btn.pack(pady=10)

window.mainloop()`,output:"Кнопка «Пауза / Продолжить» переключает воспроизведение туда и обратно",explanation:"Шаг 4. Кнопка «Пауза»: одна кнопка, два действия. Переменная is_paused хранит текущее состояние."},{code:`tracks = ["01 Intro.mp3", "02 Beat.mp3", "03 Synth.mp3"]
current = 2

# Следующий трек (заворачивает в начало):
next_idx = (current + 1) % len(tracks)
print("Текущий:", current, "-> Следующий:", next_idx)

# Предыдущий трек с первого на последний:
prev_idx = (0 - 1) % len(tracks)
print("С 0 назад ->", prev_idx)`,output:`Текущий: 2 -> Следующий: 0
С 0 назад -> 2`,explanation:"Шаг 5. Формула (current + 1) % len(tracks) замыкает список в кольцо, избавляя от лишних условий if."},{code:`import tkinter as tk
from tkinter import messagebox
from tkinter import filedialog
import pygame
import os
import json

SETTINGS = "player_settings.json"

folder = ""
tracks = []
current_index = -1
is_paused = False

pygame.mixer.init()

window = tk.Tk()
window.title("Плеер ProTeam Labs")
window.geometry("500x520")

def get_tracks(path):
    result = []
    names = os.listdir(path)
    for i in range(len(names)):
        name = names[i]
        small = name.lower()
        if small.endswith(".mp3") or small.endswith(".wav") or small.endswith(".ogg"):
            result.append(name)
    result.sort()
    return result

def refresh():
    listbox.delete(0, "end")
    for i in range(len(tracks)):
        listbox.insert("end", tracks[i])
    status.config(text="Треков: " + str(len(tracks)))

def choose_folder():
    global folder, tracks, current_index
    chosen = filedialog.askdirectory()
    if chosen == "":
        return
    folder = chosen
    tracks = get_tracks(folder)
    current_index = -1
    pygame.mixer.music.stop()
    refresh()
    save_settings()

def play_index(index):
    global current_index, is_paused
    if len(tracks) == 0:
        return
    current_index = index
    path = os.path.join(folder, tracks[current_index])
    pygame.mixer.music.load(path)
    pygame.mixer.music.play()
    is_paused = False
    listbox.selection_clear(0, "end")
    listbox.selection_set(current_index)
    status.config(text="Играет: " + tracks[current_index])

def play():
    selected = listbox.curselection()
    if len(selected) == 0:
        messagebox.showerror("Ошибка", "Выберите трек в списке")
        return
    play_index(selected[0])

def pause():
    global is_paused
    if current_index == -1:
        return
    if is_paused:
        pygame.mixer.music.unpause()
        is_paused = False
        status.config(text="Играет: " + tracks[current_index])
    else:
        pygame.mixer.music.pause()
        is_paused = True
        status.config(text="Пауза")

def next_track():
    if len(tracks) == 0:
        return
    play_index((current_index + 1) % len(tracks))

def prev_track():
    if len(tracks) == 0:
        return
    play_index((current_index - 1) % len(tracks))

def set_volume(value):
    pygame.mixer.music.set_volume(int(value) / 100)

def check_music():
    if (pygame.mixer.music.get_busy() == False
            and is_paused == False
            and current_index >= 0):
        next_track()
    window.after(500, check_music)

def save_settings():
    data = {"folder": folder, "volume": volume_scale.get()}
    with open(SETTINGS, "w", encoding="utf-8") as file:
        json.dump(data, file, ensure_ascii=False, indent=4)

def load_settings():
    global folder, tracks
    try:
        with open(SETTINGS, "r", encoding="utf-8") as file:
            data = json.load(file)
    except FileNotFoundError:
        return
    folder = data.get("folder", "")
    volume_scale.set(data.get("volume", 70))
    if folder != "" and os.path.isdir(folder):
        tracks = get_tracks(folder)
        refresh()

def on_close():
    save_settings()
    pygame.mixer.music.stop()
    window.destroy()

folder_button = tk.Button(window, text="Выбрать папку", font=("Arial", 12), command=choose_folder)
folder_button.pack(pady=8)

listbox = tk.Listbox(window, font=("Arial", 11), width=45, height=10)
listbox.pack(pady=5)

status = tk.Label(window, text="Папка не выбрана", font=("Arial", 11))
status.pack(pady=4)

buttons = tk.Frame(window)
buttons.pack(pady=5)

prev_button = tk.Button(buttons, text="<<", width=4, command=prev_track)
prev_button.grid(row=0, column=0, padx=3)

play_button = tk.Button(buttons, text="Играть", width=8, command=play)
play_button.grid(row=0, column=1, padx=3)

pause_button = tk.Button(buttons, text="Пауза", width=8, command=pause)
pause_button.grid(row=0, column=2, padx=3)

next_button = tk.Button(buttons, text=">>", width=4, command=next_track)
next_button.grid(row=0, column=3, padx=3)

volume_scale = tk.Scale(window, from_=0, to=100, orient="horizontal", label="Громкость", command=set_volume)
volume_scale.set(70)
volume_scale.pack(pady=5)

window.protocol("WM_DELETE_WINDOW", on_close)

load_settings()
check_music()

window.mainloop()`,output:"Полнофункциональный музыкальный плеер запущен в окне Tkinter!",explanation:"Шаг 6. Итоговая программа! Читает папку, воспроизводит выбранные песни, листает треки по кругу, регулирует звук ползунком и запоминает настройки в JSON."}],mistakes:[{wrongCode:`def check_music():
    if pygame.mixer.music.get_busy() == False and current_index >= 0:
        next_track()
    window.after(500, check_music)`,error:"Логическая ошибка: при паузе плеер через полсекунды переключает песню на следующую!",fixedCode:`def check_music():
    if (pygame.mixer.music.get_busy() == False
            and is_paused == False
            and current_index >= 0):
        next_track()
    window.after(500, check_music)`,explanation:"get_busy() возвращает False и когда трек закончился, и когда стоит пауза. Обязательно проверяй and is_paused == False!"},{wrongCode:`def check_music():
    if pygame.mixer.music.get_busy() == False and is_paused == False:
        next_track()
    window.after(500, check_music)`,error:"Логическая ошибка: плеер сам включает первый трек сразу при запуске программы",fixedCode:`def check_music():
    if (pygame.mixer.music.get_busy() == False
            and is_paused == False
            and current_index >= 0):
        next_track()
    window.after(500, check_music)`,explanation:"При старте ничего еще не играло, но get_busy() уже False. Добавь проверку and current_index >= 0."},{wrongCode:`for i in range(len(names)):
    name = names[i]
    if name.endswith('.mp3'):
        result.append(name)`,error:"Файлы с заглавным расширением (SONG.MP3) бесследно пропадают из списка",fixedCode:`for i in range(len(names)):
    name = names[i]
    small = name.lower()
    if small.endswith('.mp3'):
        result.append(name)`,explanation:"Проверяй расширение через small = name.lower(), но в список result добавляй оригинальное имя name."},{wrongCode:`def set_volume():
    pygame.mixer.music.set_volume(0.5)`,error:"TypeError: set_volume() takes 0 positional arguments but 1 was given",fixedCode:`def set_volume(value):
    pygame.mixer.music.set_volume(int(value) / 100)`,explanation:"Виджет Scale при вызове command передает новое значение ползунка в качестве строкового аргумента. Функция обязана принимать параметр value!"},{wrongCode:`def set_volume(value):
    pygame.mixer.music.set_volume(int(value))`,error:"Логическая ошибка: громкость всегда максимальная (70 воспринимается как 7000% громкости)",fixedCode:`def set_volume(value):
    pygame.mixer.music.set_volume(int(value) / 100)`,explanation:"pygame.mixer.music.set_volume ожидает число от 0.0 до 1.0. Дели значение ползунка на 100."},{wrongCode:"volume_scale = tk.Scale(window, from=0, to=100)",error:"SyntaxError: invalid syntax on line 1 (from — служебное слово)",fixedCode:"volume_scale = tk.Scale(window, from_=0, to=100)",explanation:"В Python слово 'from' зарезервировано для импорта. В Tkinter параметр пишется с подчеркиванием: from_=0."}],quiz:[{code:`names = ["01 song.mp3", "COVER.JPG", "02 BEAT.MP3", "notes.txt"]
music = [n for n in names if n.lower().endswith(".mp3")]
print(len(music))`,options:["1","2","3","4"],correct:1,explanation:"И '01 song.mp3', и '02 BEAT.MP3' при вызове .lower() заканчиваются на '.mp3', поэтому в списке окажется ровно 2 трека."},{code:`current = 4
tracks_count = 5
next_track = (current + 1) % tracks_count
print(next_track)`,options:["0","4","5","1"],correct:0,explanation:"(4 + 1) % 5 = 5 % 5 = 0. Формула закольцовывает список: после последнего (4) трека начинает играть самый первый (0)."},{code:`# Почему в check_music важна проверка is_paused == False?
# Что будет без нее?`,options:["На паузе плеер через полсекунды переключит песню на следующую","Плеер перестанет воспроизводить звук","Возникнет ошибка SyntaxError","Окно сразу закроется"],correct:0,explanation:"get_busy() возвращает False не только когда трек завершился, но и когда нажата пауза! Без флага is_paused плеер решит, что трек доиграл до конца."}],cheatsheet:["from tkinter import filedialog — диалог выбора папки filedialog.askdirectory()","import os — os.listdir(path) читает имена файлов, os.path.join(a, b) склеивает путь","import pygame — pygame.mixer.init(), music.load(), play(), pause(), unpause(), set_volume()","tk.Scale(window, from_=0, to=100, orient='horizontal') — ползунок (from_ с подчеркиванием!)","window.after(500, check_music) — вызов функции через таймер 500 мс без зависания окна"]},exercise:{task:`Собери музыкальный плеер ProTeam Music Player:
1. Импортируй tkinter, filedialog, pygame, os
2. Инициализируй звук: pygame.mixer.init()
3. Напиши get_tracks(path): возвращает отсортированный список файлов с расширениями .mp3, .wav, .ogg (используй small = name.lower())
4. Напиши play_index(index): загружает os.path.join(folder, tracks[index]), вызывает play(), ставит is_paused = False и подсвечивает трек в listbox
5. Напиши pause(): переключает unpause() и pause() через флаг is_paused
6. Напиши next_track() и prev_track() с кольцевым переходом через % len(tracks)
7. Создай кнопки <<, Играть, Пауза, >> и ползунок volume_scale = tk.Scale(window, from_=0, to=100, orient='horizontal', label='Громкость', command=set_volume)
8. Запусти check_music() с проверками get_busy() == False, is_paused == False и current_index >= 0 перед window.mainloop()!`,requirements:["Использовать модули os, pygame, filedialog","Инициализировать pygame.mixer.init()","Реализовать get_tracks с фильтрацией расширений .mp3, .wav, .ogg","Реализовать play_index, pause, next_track, prev_track","Создать виджет tk.Scale с from_=0, to=100 для регулировки громкости","Реализовать функцию check_music с тройным условием автоперехода"],starterCode:`import tkinter as tk
from tkinter import messagebox
from tkinter import filedialog
import pygame
import os

folder = "C:/Music"
tracks = []
current_index = -1
is_paused = False

pygame.mixer.init()

# 1. Напиши get_tracks(path)

window = tk.Tk()
window.title("ProTeam Music Player")
window.geometry("500x480")

listbox = tk.Listbox(window, font=("Arial", 11), width=45, height=9)
listbox.pack(pady=10)

status = tk.Label(window, text="Готов к воспроизведению", font=("Arial", 11))
status.pack(pady=5)

buttons = tk.Frame(window)
buttons.pack(pady=5)

# 2. Напиши play_index(index), play(), pause(), next_track(), prev_track(), set_volume(val)

# 3. Добавь кнопки <<, Играть, Пауза, >> и volume_scale

# 4. Напиши check_music()

window.mainloop()`,hint:"Не забудь: def set_volume(value): pygame.mixer.music.set_volume(int(value) / 100), а у Scale пиши from_=0, to=100.",solution:`import tkinter as tk
from tkinter import messagebox
from tkinter import filedialog
import pygame
import os

folder = "C:/Music"
tracks = []
current_index = -1
is_paused = False

pygame.mixer.init()

def get_tracks(path):
    result = []
    names = os.listdir(path)
    for i in range(len(names)):
        name = names[i]
        small = name.lower()
        if small.endswith(".mp3") or small.endswith(".wav") or small.endswith(".ogg"):
            result.append(name)
    result.sort()
    return result

tracks = get_tracks(folder)

window = tk.Tk()
window.title("ProTeam Music Player")
window.geometry("500x480")

listbox = tk.Listbox(window, font=("Arial", 11), width=45, height=9)
for t in tracks:
    listbox.insert("end", t)
listbox.pack(pady=10)

status = tk.Label(window, text="Треков: " + str(len(tracks)), font=("Arial", 11))
status.pack(pady=5)

def play_index(index):
    global current_index, is_paused
    if len(tracks) == 0:
        return
    current_index = index
    path = os.path.join(folder, tracks[current_index])
    pygame.mixer.music.load(path)
    pygame.mixer.music.play()
    is_paused = False
    listbox.selection_clear(0, "end")
    listbox.selection_set(current_index)
    status.config(text="Играет: " + tracks[current_index])

def play():
    selected = listbox.curselection()
    if len(selected) == 0:
        messagebox.showerror("Ошибка", "Выберите трек в списке")
        return
    play_index(selected[0])

def pause():
    global is_paused
    if current_index == -1:
        return
    if is_paused:
        pygame.mixer.music.unpause()
        is_paused = False
        status.config(text="Играет: " + tracks[current_index])
    else:
        pygame.mixer.music.pause()
        is_paused = True
        status.config(text="Пауза")

def next_track():
    if len(tracks) == 0:
        return
    play_index((current_index + 1) % len(tracks))

def prev_track():
    if len(tracks) == 0:
        return
    play_index((current_index - 1) % len(tracks))

def set_volume(value):
    pygame.mixer.music.set_volume(int(value) / 100)

buttons = tk.Frame(window)
buttons.pack(pady=5)

prev_btn = tk.Button(buttons, text="<<", width=4, command=prev_track)
prev_btn.grid(row=0, column=0, padx=3)

play_btn = tk.Button(buttons, text="Играть", width=8, command=play)
play_btn.grid(row=0, column=1, padx=3)

pause_btn = tk.Button(buttons, text="Пауза", width=8, command=pause)
pause_btn.grid(row=0, column=2, padx=3)

next_btn = tk.Button(buttons, text=">>", width=4, command=next_track)
next_btn.grid(row=0, column=3, padx=3)

volume_scale = tk.Scale(window, from_=0, to=100, orient="horizontal", label="Громкость", command=set_volume)
volume_scale.set(70)
volume_scale.pack(pady=5)

def check_music():
    if (pygame.mixer.music.get_busy() == False
            and is_paused == False
            and current_index >= 0):
        next_track()
    window.after(500, check_music)

check_music()

window.mainloop()`,tests:[{inputs:[],expected:""}],codeCheck:o=>/import\s+os\b/.test(o)?/import\s+pygame\b/.test(o)?/pygame\.mixer\.init/.test(o)?/def\s+get_tracks\b/.test(o)?/tk\.Scale\b/.test(o)?null:{passed:!1,message:"Создай виджет tk.Scale для громкости."}:{passed:!1,message:"Объяви функцию get_tracks(path)."}:{passed:!1,message:"Вызови pygame.mixer.init() для инициализации звука."}:{passed:!1,message:"Импортируй модуль pygame."}:{passed:!1,message:"Импортируй модуль os."},testCode:`import tkinter
import pygame
assert callable(get_tracks), "get_tracks должна быть функцией"
t = get_tracks("C:/Music")
assert len(t) >= 4, "get_tracks должна возвращать музыкальные треки из C:/Music"
scales = [w for w in tkinter.WIDGETS if w.kind == "Scale"]
assert len(scales) >= 1, "Виджет Scale не найден в окне"
buttons = [w for w in tkinter.WIDGETS if w.kind == "Button"]
assert len(buttons) >= 3, "Должны присутствовать кнопки управления (<<, Играть, Пауза, >>)"
if "play_index" in globals():
    play_index(0)
    assert current_index == 0, "current_index должен стать 0"
    assert pygame.mixer.music.get_busy() == True, "Музыка должна начать воспроизведение"
if "pause" in globals():
    pause()
    assert is_paused == True, "is_paused должен стать True при первой паузе"
    pause()
    assert is_paused == False, "is_paused должен стать False при продолжении"
print("OK_MUSIC_PLAYER")`,validate:(o,f)=>f.includes("OK_MUSIC_PLAYER")?{passed:!0,message:"Браво! Музыкальный плеер ProTeam полностью собран и играет треки! 🎵🎧📻"}:{passed:!1,message:"Проверь функции get_tracks, play_index, pause, а также Scale и кнопки управления."}}},{id:"tkinter_drum_machine",moduleId:"module_tkinter",title:"9. Драм-машина: классы (class), self, Sound и игра с клавиатуры",icon:"Keyboard",shortDesc:"Один чертёж class Pad — восемь барабанных пэдов со звуком, вспышкой и клавишами 1–8",theory:{story:{letter:`ВХОДЯЩЕЕ СООБЩЕНИЕ
ОТПРАВИТЕЛЬ: ЗАКАЗЧИК

Плеер работает, слушаю каждый день.

Новая задача. Наш саунд-дизайнер просит драм-машину: восемь кнопок, каждая со своим звуком. Нажал — ударило.

И чтобы можно было играть с клавиатуры. Мышкой ритм не настучишь.`,task:"Восемь пэдов, свои короткие звуки, вспышка при ударе и игра с клавиатуры.",quotes:[{speaker:"Алёна, продюсер",text:"Задача на день: восемь пэдов, свои звуки, игра с клавиатуры."},{speaker:"Макс, техлид",text:"Чертёж один, а пэдов по нему можно наделать сколько угодно."},{speaker:"Макс, техлид",text:"Шестнадцать функций на восемь кнопок. Попросят шестнадцать пэдов — вы уволитесь."},{speaker:"Ева, QA-инженер",text:"Скобки после hit — и звук бьёт при запуске, а кнопка мёртвая. Проверено."},{speaker:"Макс, техлид",text:"У легендарной Roland TR-808 было 16 кнопок, и внутри каждая устроена одинаково. Сегодня сделаем так же."},{speaker:"Алёна, продюсер",text:"Восемь кнопок, один класс. Если завтра попросят сто — поменяется одна строка."}]},summary:`Класс — это чертёж, а объект — вещь, сделанная по этому чертежу. Чертёж class Pad говорит: у каждого пэда есть звук, клавиша, цвет и кнопка, и каждый пэд умеет ударить (hit) и погаснуть (reset). Сами пэды — бочка, малый, хэт — это объекты. Чертёж один, объектов восемь.

Главное правило: объект нужен, когда у данных есть поведение. Обычная функция ничего не помнит между вызовами. Если делать 8 кнопок без класса, придётся написать 8 звуков, 8 кнопок и 16 почти одинаковых функций (hit_kick, reset_kick...). А если написать одну функцию hit(sound) и передать command=hit(kick), скобки вызовут её сразу при запуске, и кнопка останется мёртвой.

Объект решает это через self: self — это ссылка на конкретный объект («я сам»). Внутри __init__ мы сохраняем self.sound, self.key, self.color и self.button, а кнопке отдаём command=self.hit БЕЗ скобок. Когда кнопку нажмут позже, метод hit(self) точно знает, чей звук играть и какую кнопку перекрасить!

Для коротких барабанных звуков вместо mixer.music (который играет одну длинную песню) используется pygame.mixer.Sound(file). Такие звуки можно запускать мгновенно и даже одновременно.

А чтобы играть ритм с клавиатуры, мы привязываем ко всему окну событие нажатия клавиш: window.bind("<Key>", on_key). В функцию приходит объект event, и в event.char лежит символ нажатой клавиши ("1"–"8").

Минутка истории: в 1980 году драм-машина Roland TR-808 провалилась в продаже — барабаны звучали «ненастоящими», и её сняли с производства. Подержанные 808 отдавали за копейки, их раскупили музыканты без денег на живых барабанщиков — и из этого звука родился хип-хоп. А классы в реальных программах и играх повсюду: сама кнопка tk.Button — объект класса Button, сто гоблинов в RPG создаются из одного класса Goblin, а в FL Studio каждая клавиша — объект со своей нотой и цветом.`,keyRule:"Объект нужен, когда у данных есть поведение! Всё своё объект хранит в self (self.sound, self.button), а методу в кнопке скобки не нужны: command=self.hit.",sections:[{heading:"Чертёж class Pad и метод __init__",text:"class Pad: описывает устройство любого пэда. Метод __init__ запускается автоматически при создании Pad(...), а self позволяет объекту запомнить свои данные.",codeExample:{title:"Минимальный класс Pad",code:`class Pad:
    def __init__(self, name, file, key, color, row, column):
        self.sound = pygame.mixer.Sound(file)
        self.key = key
        self.color = color
        self.button = tk.Button(window, text=name + "\\n" + key, command=self.hit)
        self.button.grid(row=row, column=column, padx=5, pady=5)`,explanation:"Без self. переменная исчезнет сразу после окончания __init__."}},{heading:"Короткие звуки pygame.mixer.Sound и клавиатура",text:'pygame.mixer.Sound(file) загружает короткий сэмпл, который можно проигрывать много раз одновременно. window.bind("<Key>", on_key) перехватывает нажатия клавиш, передавая event.char.'}],steps:[{code:`import tkinter as tk
import pygame

pygame.mixer.init()

window = tk.Tk()
window.title("Драм-машина ProTeam Labs")
window.config(bg="#2B2B3D")


class Pad:
    def __init__(self, name, key, row, column):
        self.key = key
        self.button = tk.Button(window, text=name + "\\n" + key, font=("Arial", 13),
                                width=8, height=3, bg="gray")
        self.button.grid(row=row, column=column, padx=5, pady=5)


kick = Pad("Бочка", "1", 0, 0)
snare = Pad("Малый", "2", 0, 1)

window.mainloop()`,output:"В тёмном окне появились две серые кнопки «Бочка / 1» и «Малый / 2»",explanation:"Шаг 1. Чертёж и две кнопки. Имя класса пишется с большой буквы (Pad). __init__ создаёт кнопку с переносом строки \\n и ставит её в сетку grid."},{code:`import tkinter as tk
import pygame

pygame.mixer.init()

window = tk.Tk()
window.title("Драм-машина ProTeam Labs")
window.config(bg="#2B2B3D")


class Pad:
    def __init__(self, name, file, key, row, column):
        self.sound = pygame.mixer.Sound(file)
        self.key = key
        self.button = tk.Button(window, text=name + "\\n" + key, font=("Arial", 13),
                                width=8, height=3, bg="gray", command=self.hit)
        self.button.grid(row=row, column=column, padx=5, pady=5)

    def hit(self):
        self.sound.play()


kick = Pad("Бочка", "sounds/kick.wav", "1", 0, 0)
snare = Pad("Малый", "sounds/snare.wav", "2", 0, 1)

window.mainloop()`,output:"При нажатии на «Бочка» звучит бочка, на «Малый» — малый барабан",explanation:"Шаг 2. Добавляем звук через pygame.mixer.Sound(file) и метод hit(self). В command=self.hit пишем без скобок: каждый пэд играет именно свой звук."},{code:`import tkinter as tk
import pygame

pygame.mixer.init()

window = tk.Tk()
window.title("Драм-машина ProTeam Labs")
window.config(bg="#2B2B3D")


class Pad:
    def __init__(self, name, file, key, color, row, column):
        self.sound = pygame.mixer.Sound(file)
        self.key = key
        self.color = color
        self.button = tk.Button(window, text=name + "\\n" + key, font=("Arial", 13),
                                width=8, height=3, bg="gray", command=self.hit)
        self.button.grid(row=row, column=column, padx=5, pady=5)

    def hit(self):
        self.sound.play()
        self.button.config(bg=self.color)
        window.after(150, self.reset)

    def reset(self):
        self.button.config(bg="gray")


kick = Pad("Бочка", "sounds/kick.wav", "1", "#833AE0", 0, 0)
snare = Pad("Малый", "sounds/snare.wav", "2", "#FF7842", 0, 1)

window.mainloop()`,output:"Пэд при ударе вспыхивает своим цветом и через 150 мс гаснет обратно в серый",explanation:"Шаг 3. Вспышка! Пэд запоминает self.color, красит свою кнопку при ударе и через window.after(150, self.reset) возвращает серый цвет (тоже без скобок)."},{code:`import tkinter as tk
import pygame

pygame.mixer.init()

window = tk.Tk()
window.title("Драм-машина ProTeam Labs")
window.config(bg="#2B2B3D")


class Pad:
    def __init__(self, name, file, key, color, row, column):
        self.sound = pygame.mixer.Sound(file)
        self.key = key
        self.color = color
        self.button = tk.Button(window, text=name + "\\n" + key, font=("Arial", 13),
                                width=8, height=3, bg="gray", command=self.hit)
        self.button.grid(row=row, column=column, padx=5, pady=5)

    def hit(self):
        self.sound.play()
        self.button.config(bg=self.color)
        window.after(150, self.reset)

    def reset(self):
        self.button.config(bg="gray")


pads = [
    Pad("Бочка", "sounds/kick.wav", "1", "#833AE0", 0, 0),
    Pad("Малый", "sounds/snare.wav", "2", "#FF7842", 0, 1),
    Pad("Хэт", "sounds/hat.wav", "3", "#38BD60", 0, 2),
    Pad("Хлопок", "sounds/clap.wav", "4", "#FA82CC", 0, 3),
    Pad("Том", "sounds/tom.wav", "5", "#5E5EFF", 1, 0),
    Pad("Тарелка", "sounds/crash.wav", "6", "#FFDC40", 1, 1),
    Pad("Перкуссия", "sounds/perc.wav", "7", "#833AE0", 1, 2),
    Pad("Бас", "sounds/bass.wav", "8", "#FF7842", 1, 3),
]

window.mainloop()`,output:"Сетка 2×4 из восьми цветных барабанных пэдов в окне",explanation:"Шаг 4. Восемь пэдов списком! Объекты можно хранить в списке, как числа или строки. Было бы 16 функций — стал один класс и восемь строк."},{code:`import tkinter as tk
import pygame

pygame.mixer.init()

window = tk.Tk()
window.title("Драм-машина ProTeam Labs")
window.config(bg="#2B2B3D")


class Pad:
    def __init__(self, name, file, key, color, row, column):
        self.sound = pygame.mixer.Sound(file)
        self.key = key
        self.color = color
        self.button = tk.Button(window, text=name + "\\n" + key, font=("Arial", 13),
                                width=8, height=3, bg="gray", command=self.hit)
        self.button.grid(row=row, column=column, padx=5, pady=5)

    def hit(self):
        self.sound.play()
        self.button.config(bg=self.color)
        window.after(150, self.reset)

    def reset(self):
        self.button.config(bg="gray")


pads = [
    Pad("Бочка", "sounds/kick.wav", "1", "#833AE0", 0, 0),
    Pad("Малый", "sounds/snare.wav", "2", "#FF7842", 0, 1),
    Pad("Хэт", "sounds/hat.wav", "3", "#38BD60", 0, 2),
    Pad("Хлопок", "sounds/clap.wav", "4", "#FA82CC", 0, 3),
    Pad("Том", "sounds/tom.wav", "5", "#5E5EFF", 1, 0),
    Pad("Тарелка", "sounds/crash.wav", "6", "#FFDC40", 1, 1),
    Pad("Перкуссия", "sounds/perc.wav", "7", "#833AE0", 1, 2),
    Pad("Бас", "sounds/bass.wav", "8", "#FF7842", 1, 3),
]


def on_key(event):
    for pad in pads:
        if pad.key == event.char:
            pad.hit()


window.bind("<Key>", on_key)
window.mainloop()`,output:"Драм-машина готова! Цифры 1–8 на клавиатуре и клики мышкой бьют звуками и мигают",explanation:'Шаг 5. Итоговый код с клавиатурой! window.bind("<Key>", on_key) ловит нажатия клавиш, сравнивает event.char с pad.key и вызывает pad.hit() (уже со скобками, потому что бьём прямо сейчас). Используем цифры, чтобы не зависеть от русской раскладки!'}],mistakes:[{wrongCode:"self.button = tk.Button(window, text=name, command=self.hit())",error:"Звук ударяет один раз при запуске, а кнопка потом молчит",fixedCode:"self.button = tk.Button(window, text=name, command=self.hit)",explanation:"Скобки вызвали метод сразу при создании кнопки, и в command ушёл результат None."},{wrongCode:`def __init__(self, name, file, key, color, row, column):
    sound = pygame.mixer.Sound(file)

def hit(self):
    self.sound.play()`,error:"AttributeError: 'Pad' object has no attribute 'sound'",fixedCode:`def __init__(self, name, file, key, color, row, column):
    self.sound = pygame.mixer.Sound(file)

def hit(self):
    self.sound.play()`,explanation:"Без self. переменная sound — обычная локальная переменная внутри __init__. Она исчезает, как только __init__ завершился."},{wrongCode:`def hit():
    self.sound.play()`,error:"TypeError: hit() takes 0 positional arguments but 1 was given",fixedCode:`def hit(self):
    self.sound.play()`,explanation:"Python сам передаёт объект первым аргументом в метод, поэтому первым параметром всегда нужно принимать self."},{wrongCode:'Pad("Бочка", "sounds/kick.wav", "1", 0, 0)',error:"TypeError: __init__() missing 1 required positional argument: 'column'",fixedCode:'Pad("Бочка", "sounds/kick.wav", "1", "#833AE0", 0, 0)',explanation:"Забыли цвет! Python раздал аргументы по порядку: 0 ушёл в color, второй 0 — в row, а для column ничего не осталось."},{wrongCode:`# Запуск программы не из той папки, где лежит sounds/
sound = pygame.mixer.Sound("sounds/kick.wav")`,error:"FileNotFoundError: No file 'sounds/kick.wav' found in working directory",fixedCode:`# На компьютере открывай в VS Code именно папку урока со звуками
sound = pygame.mixer.Sound("sounds/kick.wav")`,explanation:"При запуске на компьютере папка sounds со звуками должна лежать рядом со скриптом, а в VS Code должна быть открыта сама папка урока."}],quiz:[{code:`# Найди баг! Какая из кнопок сработает при запуске и останется мёртвой?
btn1 = tk.Button(window, text="1", command=pad1.hit)
btn2 = tk.Button(window, text="2", command=pad2.hit())`,options:["btn2 ударит при запуске и замолчит; btn1 будет работать правильно","btn1 ударит при запуске, а btn2 будет работать","Обе кнопки будут работать одинаково","Программа сразу выдаст SyntaxError"],correct:0,explanation:"Скобки в command=pad2.hit() вызывают метод сразу во время создания кнопки и передают в command значение None."},{code:`# Что выведет программа?
# pad1 нажали 3 раза, а pad2 — 1 раз. У каждого в __init__ есть self.count = 0.
print(pad1.count, pad2.count)`,options:["3 1","4 4","1 3","0 0"],correct:0,explanation:"У каждого объекта Pad своё собственное хранилище self.count, поэтому счётчики не перемешиваются."},{code:`class Pad:
    def __init__(self, key):
        key = key

p = Pad("1")
print(p.key)`,options:["AttributeError: 'Pad' object has no attribute 'key'","1","None","key"],correct:0,explanation:"Без self.key = key значение не сохраняется в объекте и исчезает после завершения __init__."}],cheatsheet:["class Pad: — объявление класса (чертежа), имя всегда с большой буквы","def __init__(self, ...): — конструктор, вызывается при создании Pad(...)","self.sound = ... — сохранение данных внутри конкретного объекта","command=self.hit — передача метода кнопке БЕЗ круглых скобок","pygame.mixer.Sound(file) и sound.play() — короткие звуки, играют одновременно","window.bind('<Key>', on_key) — ловит нажатия клавиш, символ лежит в event.char"]},exercise:{task:`Собери драм-машину ProTeam Labs на одном классе Pad:
1. Создай окно window = tk.Tk() с заголовком "Драм-машина ProTeam Labs" и тёмным фоном window.config(bg="#2B2B3D")
2. Объяви класс Pad с методами:
   - __init__(self, name, file, key, color, row, column): сохраняет self.sound = pygame.mixer.Sound(file), self.key = key, self.color = color, создаёт кнопку self.button = tk.Button(window, text=name + "\\n" + key, font=("Arial", 13), width=8, height=3, bg="gray", command=self.hit) и ставит её в grid(row=row, column=column, padx=5, pady=5)
   - hit(self): вызывает self.sound.play(), красит кнопку self.button.config(bg=self.color) и планирует window.after(150, self.reset)
   - reset(self): возвращает цвет self.button.config(bg="gray")
3. Создай список pads из 8 пэдов (2 строки по 4 столбца, клавиши "1"–"8", файлы sounds/kick.wav, snare.wav, hat.wav, clap.wav, tom.wav, crash.wav, perc.wav, bass.wav)
4. Напиши on_key(event): перебирает pads и при pad.key == event.char вызывает pad.hit()
5. Привяжи window.bind("<Key>", on_key) и вызови window.mainloop()!

Бонус (+SP после сдачи): попробуй добавить кнопку «Тишина» (command=pygame.mixer.stop), счётчик ударов self.count или ползунок громкости Scale!`,requirements:["Объявить класс Pad с методами __init__, hit и reset","Сохранять в self: self.sound, self.key, self.color и self.button","Передать command=self.hit и window.after(150, self.reset) без скобок","Создать список pads из 8 объектов Pad на сетке 2×4","Реализовать on_key(event) с проверкой event.char и window.bind('<Key>', on_key)"],starterCode:`import tkinter as tk
import pygame

pygame.mixer.init()

window = tk.Tk()
window.title("Драм-машина ProTeam Labs")
window.config(bg="#2B2B3D")

# 1. Объяви класс Pad (методы __init__, hit, reset):


# 2. Создай список pads из 8 пэдов (клавиши "1".."8"):


# 3. Напиши on_key(event) и привяжи window.bind("<Key>", on_key):


window.mainloop()
`,hint:`class Pad:
    def __init__(self, name, file, key, color, row, column):
        self.sound = pygame.mixer.Sound(file)
        self.key = key
        self.color = color
        self.button = tk.Button(window, text=name + "\\n" + key, font=("Arial", 13),
                                width=8, height=3, bg="gray", command=self.hit)
        self.button.grid(row=row, column=column, padx=5, pady=5)

    def hit(self):
        self.sound.play()
        self.button.config(bg=self.color)
        window.after(150, self.reset)

    def reset(self):
        self.button.config(bg="gray")`,solution:`import tkinter as tk
import pygame

pygame.mixer.init()

window = tk.Tk()
window.title("Драм-машина ProTeam Labs")
window.config(bg="#2B2B3D")


class Pad:
    def __init__(self, name, file, key, color, row, column):
        self.sound = pygame.mixer.Sound(file)
        self.key = key
        self.color = color
        self.button = tk.Button(window, text=name + "\\n" + key, font=("Arial", 13),
                                width=8, height=3, bg="gray", command=self.hit)
        self.button.grid(row=row, column=column, padx=5, pady=5)

    def hit(self):
        self.sound.play()
        self.button.config(bg=self.color)
        window.after(150, self.reset)

    def reset(self):
        self.button.config(bg="gray")


pads = [
    Pad("Бочка", "sounds/kick.wav", "1", "#833AE0", 0, 0),
    Pad("Малый", "sounds/snare.wav", "2", "#FF7842", 0, 1),
    Pad("Хэт", "sounds/hat.wav", "3", "#38BD60", 0, 2),
    Pad("Хлопок", "sounds/clap.wav", "4", "#FA82CC", 0, 3),
    Pad("Том", "sounds/tom.wav", "5", "#5E5EFF", 1, 0),
    Pad("Тарелка", "sounds/crash.wav", "6", "#FFDC40", 1, 1),
    Pad("Перкуссия", "sounds/perc.wav", "7", "#833AE0", 1, 2),
    Pad("Бас", "sounds/bass.wav", "8", "#FF7842", 1, 3),
]


def on_key(event):
    for pad in pads:
        if pad.key == event.char:
            pad.hit()


window.bind("<Key>", on_key)
window.mainloop()`,tests:[{inputs:[],expected:"OK_DRUM_MACHINE"}],codeCheck:o=>/\bclass\s+Pad\b/.test(o)?/\bdef\s+__init__\s*\(\s*self\b/.test(o)?/\bdef\s+hit\s*\(\s*self\b/.test(o)?/pygame\.mixer\.Sound\s*\(/.test(o)?/window\.bind\s*\(/.test(o)?null:{passed:!1,message:"Привяжи обработку клавиш через window.bind('<Key>', on_key)."}:{passed:!1,message:"Загружай звук через pygame.mixer.Sound(file)."}:{passed:!1,message:"Добавь метод hit(self) в класс Pad."}:{passed:!1,message:"Добавь метод __init__(self, ...) в класс Pad."}:{passed:!1,message:"Объяви класс Pad: class Pad:"},testCode:`
import tkinter
assert "Pad" in globals(), "Класс Pad не найден"
assert "pads" in globals() and isinstance(pads, list), "Создай список pads"
assert len(pads) >= 8, "В списке pads должно быть не меньше 8 пэдов"
buttons = [w for w in tkinter.WIDGETS if w.kind == "Button"]
assert len(buttons) >= 8, "В окне должно быть не меньше 8 кнопок"
p0 = pads[0]
assert hasattr(p0, "sound") and hasattr(p0, "key") and hasattr(p0, "color") and hasattr(p0, "button"), "В __init__ сохрани self.sound, self.key, self.color и self.button"
before_cnt = p0.sound._play_count
p0.hit()
assert p0.sound._play_count > before_cnt, "Метод hit() должен вызывать self.sound.play()"
assert p0.button.cget("bg") == p0.color, "Метод hit() должен красить кнопку в self.color"
p0.reset()
assert p0.button.cget("bg") == "gray", "Метод reset() должен возвращать цвет 'gray'"
root_tk = [w for w in tkinter.WIDGETS if w.kind == "Tk"][0]
assert "bind:<Key>" in root_tk.opts, "Привяжи клавиатуру через window.bind('<Key>', on_key)"
p1 = pads[1]
cnt1 = p1.sound._play_count
root_tk.opts["bind:<Key>"](tkinter.Event(char=p1.key))
assert p1.sound._play_count > cnt1, "Нажатие клавиши из pad.key должно вызывать pad.hit()"
print("OK_DRUM_MACHINE")
`,validate:(o,f)=>f.includes("OK_DRUM_MACHINE")?{passed:!0,message:"Ачивка «Восемь по цене одного» получена! Драм-машина на одном классе Pad работает идеально! 🥁🎶"}:{passed:!1,message:"Проверь класс Pad, список из 8 пэдов и привязку клавиш window.bind('<Key>', on_key)."}}},{id:"tkinter_sequencer",moduleId:"module_tkinter",title:"10. Секвенсор: таймер window.after(), сетка 4×8 и кнопка Старт/Стоп",icon:"Repeat",shortDesc:"Ритм играет сам по кругу: 32 клетки одного класса Step и будильник tick()",theory:{story:{letter:`ВХОДЯЩЕЕ СООБЩЕНИЕ
ОТПРАВИТЕЛЬ: ЗАКАЗЧИК

Драм-машина отличная, саунд-дизайнер не отходит от неё.

Но пока он стучит ритм, руки заняты. Хочет, чтобы ритм играл сам: расставил удары по клеткам, нажал «Старт», и машина играет по кругу.`,task:"Сетка клеток 4×8, бегунок и кнопка «Старт / Стоп».",quotes:[{speaker:"Алёна, продюсер",text:"Задача на день: сетка клеток, бегунок и кнопка «Старт»."},{speaker:"Макс, техлид",text:"Секвенсор — та же музыкальная шкатулка. Включённая клетка — штырёк, бегунок — барабан."},{speaker:"Ева, QA-инженер",text:"Окно белое и не отвечает. Программа не сломалась, она занята циклом while True и не успевает нарисовать окно."},{speaker:"Макс, техлид",text:"after — это будильник. Не «жди 250 миллисекунд», а «напомни мне через 250»."},{speaker:"Ева, QA-инженер",text:"Не вызывайте tick() второй раз в кнопке. Будильников станет два, ритм ускорится вдвое."},{speaker:"Алёна, продюсер",text:"Будильник, который заводит сам себя. Запомните его: в играх так устроено вообще всё."}]},summary:`Секвенсор — это сетка 4×8: каждая строка отвечает за инструмент (бочка, малый, хэт, хлопок), а каждый столбец (0–7) — за момент времени. Бегунок идёт по столбцам слева направо, играет всё, что включено в текущем столбце, и дойдя до конца начинает сначала.

Клеток целых 32, а класс один — Step! Вспомним правило: объект нужен, когда у данных есть поведение. Клетка хранит звук, цвет, номер столбца и состояние self.on (True/False), а умеет две вещи: переключаться в toggle() через self.on = not self.on и играть звук в play(), только если включена.

Главная загадка урока: как запускать шаг каждые 250 миллисекунд? Если написать бесконечный цикл while True и time.sleep(0.25), окно станет белым и зависнет. Почему? Потому что window.mainloop() — это уже бесконечный цикл, который рисует кнопки и ловит клики. Пока крутится наш while True, до mainloop() очередь никогда не доходит.

Решение — будильник window.after(250, tick): «не жди, а напомни мне через 250 мс вызвать tick». В конце функции tick() сама заводит себя заново: window.after(250, tick). Получается цикл, который совсем не мешает окну!

Чтобы ритм можно было ставить на паузу, вводим флаг playing = False и кнопку «Старт / Стоп». Очень важно: window.after(250, tick) должен стоять ВНЕ условия if playing:, иначе при нажатии «Стоп» будильник перестанет перезаводиться, и кнопка «Старт» больше ничего не запустит. Саму tick() вызываем ровно один раз перед mainloop().

Минутка истории: в 1796 году в Женеве придумали музыкальную шкатулку — барабан со штырьками цеплял язычки и проигрывал мелодию по кругу. В FL Studio, GarageBand, игровых движках (где каждый кадр — такой же tick) и таймерах автосохранения всё устроено по тому же принципу!`,keyRule:"window.after(250, tick) ставь ВНЕ условия if playing:, чтобы будильник не умирал на паузе! А функцию tick() вызывай только один раз перед window.mainloop() — никогда не вызывай её внутри start_stop().",sections:[{heading:"Клетка Step и переключатель на not",text:"self.on = not self.on мгновенно переворачивает состояние клетки (False -> True -> False). Метод play(self) играет звук только при self.on == True.",codeExample:{title:"Безопасный цикл на window.after",code:`import tkinter as tk

window = tk.Tk()

def tick():
    print("тик")
    window.after(250, tick)

tick()
window.mainloop()`,explanation:"window.after(250, tick) просит Tkinter вызвать tick через 250 мс, оставляя окно отзывчивым."}},{heading:"Сетка 4×8 и кнопка Старт/Стоп",text:"Четыре цикла по range(8) создают 32 клетки. В tick() проверяем if playing: и играем клетки текущего столбца current, а window.after(250, tick) ставим после блока if."}],steps:[{code:`import tkinter as tk
import pygame

pygame.mixer.init()

window = tk.Tk()
window.title("Секвенсор ProTeam Labs")
window.config(bg="#2B2B3D")


class Step:
    def __init__(self, color, row, column):
        self.color = color
        self.column = column
        self.on = False
        self.button = tk.Button(window, width=3, height=2, bg="gray", command=self.toggle)
        self.button.grid(row=row, column=column, padx=3, pady=3)

    def toggle(self):
        self.on = not self.on
        if self.on:
            self.button.config(bg=self.color, text="●")
        else:
            self.button.config(bg="gray", text="")


steps = []
for column in range(8):
    steps.append(Step("#833AE0", 0, column))

window.mainloop()`,output:"Одна строка из 8 клеток; клик включает и выключает точку «●» и цвет",explanation:"Шаг 1. Одна строка клеток. self.on = not self.on — переключатель, а символ «●» виден на любой системе, даже если Mac не перекрашивает кнопку."},{code:`import tkinter as tk
import pygame

pygame.mixer.init()

window = tk.Tk()
window.title("Секвенсор ProTeam Labs")
window.config(bg="#2B2B3D")


class Step:
    def __init__(self, sound, color, row, column):
        self.sound = sound
        self.color = color
        self.column = column
        self.on = False
        self.button = tk.Button(window, width=3, height=2, bg="gray", command=self.toggle)
        self.button.grid(row=row, column=column, padx=3, pady=3)

    def toggle(self):
        self.on = not self.on
        if self.on:
            self.button.config(bg=self.color, text="●")
        else:
            self.button.config(bg="gray", text="")

    def play(self):
        if self.on:
            self.sound.play()


kick = pygame.mixer.Sound("sounds/kick.wav")
snare = pygame.mixer.Sound("sounds/snare.wav")
hat = pygame.mixer.Sound("sounds/hat.wav")
clap = pygame.mixer.Sound("sounds/clap.wav")

steps = []

for column in range(8):
    steps.append(Step(kick, "#833AE0", 0, column))

for column in range(8):
    steps.append(Step(snare, "#FF7842", 1, column))

for column in range(8):
    steps.append(Step(hat, "#38BD60", 2, column))

for column in range(8):
    steps.append(Step(clap, "#FA82CC", 3, column))

window.mainloop()`,output:"Сетка 4×8: фиолетовая бочка, оранжевый малый, зелёный хэт и розовый хлопок",explanation:"Шаг 2. Сетка 4×8 со звуками. Все 8 клеток строки получают один и тот же загруженный объект Sound. (Для продвинутых: эти 4 цикла можно заменить одним вложенным циклом for row in range(4): for column in range(8):)."},{code:`import tkinter as tk
import pygame

pygame.mixer.init()

window = tk.Tk()
window.title("Секвенсор ProTeam Labs")
window.config(bg="#2B2B3D")


class Step:
    def __init__(self, sound, color, row, column):
        self.sound = sound
        self.color = color
        self.column = column
        self.on = False
        self.button = tk.Button(window, width=3, height=2, bg="gray", command=self.toggle)
        self.button.grid(row=row, column=column, padx=3, pady=3)

    def toggle(self):
        self.on = not self.on
        if self.on:
            self.button.config(bg=self.color, text="●")
        else:
            self.button.config(bg="gray", text="")

    def play(self):
        if self.on:
            self.sound.play()


kick = pygame.mixer.Sound("sounds/kick.wav")
snare = pygame.mixer.Sound("sounds/snare.wav")
hat = pygame.mixer.Sound("sounds/hat.wav")
clap = pygame.mixer.Sound("sounds/clap.wav")

steps = []

for column in range(8):
    steps.append(Step(kick, "#833AE0", 0, column))

for column in range(8):
    steps.append(Step(snare, "#FF7842", 1, column))

for column in range(8):
    steps.append(Step(hat, "#38BD60", 2, column))

for column in range(8):
    steps.append(Step(clap, "#FA82CC", 3, column))

current = 0


def tick():
    global current
    for step in steps:
        if step.column == current:
            step.play()

    current = current + 1
    if current == 8:
        current = 0
    window.after(250, tick)


tick()
window.mainloop()`,output:"Включите несколько клеток — и ритм сразу заиграет по кругу каждые 250 мс!",explanation:"Шаг 3. Бегунок! current хранит номер текущего столбца (0..7). На каждом тике играют только клетки с step.column == current, затем current сдвигается и на 8 сбрасывается в 0."},{code:`import tkinter as tk
import pygame

pygame.mixer.init()

window = tk.Tk()
window.title("Секвенсор ProTeam Labs")
window.config(bg="#2B2B3D")


class Step:
    def __init__(self, sound, color, row, column):
        self.sound = sound
        self.color = color
        self.column = column
        self.on = False
        self.button = tk.Button(window, width=3, height=2, bg="gray", command=self.toggle)
        self.button.grid(row=row, column=column, padx=3, pady=3)

    def toggle(self):
        self.on = not self.on
        if self.on:
            self.button.config(bg=self.color, text="●")
        else:
            self.button.config(bg="gray", text="")

    def play(self):
        if self.on:
            self.sound.play()


kick = pygame.mixer.Sound("sounds/kick.wav")
snare = pygame.mixer.Sound("sounds/snare.wav")
hat = pygame.mixer.Sound("sounds/hat.wav")
clap = pygame.mixer.Sound("sounds/clap.wav")

steps = []

for column in range(8):
    steps.append(Step(kick, "#833AE0", 0, column))

for column in range(8):
    steps.append(Step(snare, "#FF7842", 1, column))

for column in range(8):
    steps.append(Step(hat, "#38BD60", 2, column))

for column in range(8):
    steps.append(Step(clap, "#FA82CC", 3, column))

current = 0
playing = False


def tick():
    global current
    if playing:
        for step in steps:
            if step.column == current:
                step.play()

        current = current + 1
        if current == 8:
            current = 0
    window.after(250, tick)


def start_stop():
    global playing
    playing = not playing
    if playing:
        start_button.config(text="Стоп")
    else:
        start_button.config(text="Старт")


start_button = tk.Button(window, text="Старт", font=("Arial", 13), command=start_stop)
start_button.grid(row=5, column=0, columnspan=8, pady=10)

tick()
window.mainloop()`,output:"Готовый секвенсор! «Старт» запускает ритм, «Стоп» останавливает, повторный «Старт» продолжает с того же места",explanation:"Шаг 4. Итоговый код со Старт/Стоп! Кнопка растянута через columnspan=8 на всю ширину сетки. window.after(250, tick) стоит вне if playing:, поэтому будильник не останавливается на паузе."}],mistakes:[{wrongCode:`while True:
    tick()
    time.sleep(0.25)`,error:"Окно зависло, белое и не отвечает на клики",fixedCode:`def tick():
    # шаг секвенсора
    window.after(250, tick)

tick()
window.mainloop()`,explanation:"Бесконечный цикл while True не пускает программу до window.mainloop(), и окно не может ни нарисоваться, ни обработать клики."},{wrongCode:`def tick():
    global current
    for step in steps:
        if step.column == current:
            step.play()
    current = current + 1
    if current == 8:
        current = 0`,error:"Сыграл один шаг при запуске — и полная тишина",fixedCode:`def tick():
    global current
    for step in steps:
        if step.column == current:
            step.play()
    current = current + 1
    if current == 8:
        current = 0
    window.after(250, tick)`,explanation:"Нет будильника на следующий шаг. В самом конце tick() обязательно нужна строка window.after(250, tick)."},{wrongCode:`def tick():
    global current
    if playing:
        for step in steps:
            if step.column == current:
                step.play()
        current = (current + 1) % 8
        window.after(250, tick)`,error:"После нажатия «Стоп» кнопка «Старт» больше не запускает ритм",fixedCode:`def tick():
    global current
    if playing:
        for step in steps:
            if step.column == current:
                step.play()
        current = (current + 1) % 8
    window.after(250, tick)`,explanation:"window.after попал внутрь if playing:. Когда playing стал False, будильник не завёлся, и цикл умер навсегда."},{wrongCode:`def start_stop():
    global playing
    playing = not playing
    tick()`,error:"После каждого нажатия «Старт» ритм ускоряется вдвое!",fixedCode:`def start_stop():
    global playing
    playing = not playing
    # tick() НЕ вызываем здесь — он уже тикает сам!`,explanation:"Каждый вызов tick() заводит ещё один параллельный будильник. tick() нужно вызвать ровно один раз в конце программы."},{wrongCode:`if current == 9:
    current = 0
lamps[current].config(bg="#FFDC40")`,error:"IndexError: list index out of range",fixedCode:`if current == 8:
    current = 0
lamps[current].config(bg="#FFDC40")`,explanation:"Столбцов 8, их индексы от 0 до 7. Когда current доходит до 8, такого столбца уже нет — сбрасывать нужно на 8."}],quiz:[{code:`def tick():
    global current
    if playing:
        current = (current + 1) % 8
        window.after(250, tick)
# Что произойдёт, если нажать «Стоп», а потом снова «Старт»?`,options:["Секвенсор остановится и больше не запустится","Ритм ускорится вдвое","Всё продолжит работать нормально","Возникнет ошибка ZeroDivisionError"],correct:0,explanation:"Пока playing == False, условие не срабатывает и window.after не вызывается. Цепочка будильников обрывается навсегда."},{code:`def start_stop():
    global playing
    playing = not playing
    tick()
# Почему это ошибка, если tick() уже вызван перед mainloop()?`,options:["Заведётся второй будильник, и ритм будет играть в 2 раза быстрее","Окно сразу закроется","Кнопка перестанет менять текст","Звуки перестанут проигрываться"],correct:0,explanation:"Каждый вызов tick() запускает свою цепочку window.after. Через два нажатия «Старт» будильников станет уже два, потом три!"},{code:`on = False
for i in range(3):
    on = not on
print(on)`,options:["True","False","None","3"],correct:0,explanation:"Шаг 1: False -> True. Шаг 2: True -> False. Шаг 3: False -> True."}],cheatsheet:["class Step: — один класс для всех 32 клеток сетки 4×8","self.on = not self.on — переключатель True/False в одну строку","for column in range(8): steps.append(Step(...)) — создание строки клеток циклом","global current — нужно внутри функции, которая перезаписывает current","window.after(250, tick) — будильник без зависания; ставить ВНЕ if playing:","tick() вызываем один раз в самом конце перед window.mainloop()"]},exercise:{task:`Собери пошаговый секвенсор 4×8 ProTeam Labs:
1. Создай окно window = tk.Tk() с заголовком "Секвенсор ProTeam Labs" и фоном window.config(bg="#2B2B3D")
2. Объяви класс Step:
   - __init__(self, sound, color, row, column): сохраняет self.sound, self.color, self.column, self.on = False, создаёт self.button = tk.Button(window, width=3, height=2, bg="gray", command=self.toggle) и размещает её через grid(row=row, column=column, padx=3, pady=3)
   - toggle(self): переворачивает self.on = not self.on; если включена — bg=self.color, text="●", иначе bg="gray", text=""
   - play(self): если self.on, вызывает self.sound.play()
3. Загрузи 4 звука (kick, snare, hat, clap) и циклами создай 32 клетки в списке steps (строки 0–3, столбцы 0–7)
4. Создай переменные current = 0 и playing = False
5. Напиши tick(): global current; если playing, проиграй все клетки с step.column == current, сдвинь current (при 8 сбрось в 0); и ВНЕ if playing: вызови window.after(250, tick)
6. Напиши start_stop() и создай кнопку start_button = tk.Button(window, text="Старт", font=("Arial", 13), command=start_stop) на grid(row=5, column=0, columnspan=8, pady=10)
7. Вызови tick() один раз и window.mainloop()!

Бонус (+SP после сдачи): добавь кнопку «Очистить», жёлтые лампочки-индикаторы под сеткой (row=4) или ползунок скорости Scale(from_=100, to=500)!`,requirements:["Объявить класс Step с методами __init__, toggle и play","Создать 32 клетки (сетка 4×8) в списке steps","Создать глобальные переменные current = 0 и playing = False","Реализовать tick() с window.after(250, tick) ВНЕ блока if playing:","Реализовать start_stop() и кнопку Старт с columnspan=8","Вызвать tick() один раз перед window.mainloop()"],starterCode:`import tkinter as tk
import pygame

pygame.mixer.init()

window = tk.Tk()
window.title("Секвенсор ProTeam Labs")
window.config(bg="#2B2B3D")

# 1. Объяви класс Step (__init__, toggle, play):


kick = pygame.mixer.Sound("sounds/kick.wav")
snare = pygame.mixer.Sound("sounds/snare.wav")
hat = pygame.mixer.Sound("sounds/hat.wav")
clap = pygame.mixer.Sound("sounds/clap.wav")

steps = []

# 2. Создай сетку 4x8 в списке steps:


current = 0
playing = False

# 3. Напиши функции tick() и start_stop(), создай start_button:


# 4. Запусти tick() и window.mainloop():
`,hint:`def tick():
    global current
    if playing:
        for step in steps:
            if step.column == current:
                step.play()
        current = current + 1
        if current == 8:
            current = 0
    window.after(250, tick)`,solution:`import tkinter as tk
import pygame

pygame.mixer.init()

window = tk.Tk()
window.title("Секвенсор ProTeam Labs")
window.config(bg="#2B2B3D")


class Step:
    def __init__(self, sound, color, row, column):
        self.sound = sound
        self.color = color
        self.column = column
        self.on = False
        self.button = tk.Button(window, width=3, height=2, bg="gray", command=self.toggle)
        self.button.grid(row=row, column=column, padx=3, pady=3)

    def toggle(self):
        self.on = not self.on
        if self.on:
            self.button.config(bg=self.color, text="●")
        else:
            self.button.config(bg="gray", text="")

    def play(self):
        if self.on:
            self.sound.play()


kick = pygame.mixer.Sound("sounds/kick.wav")
snare = pygame.mixer.Sound("sounds/snare.wav")
hat = pygame.mixer.Sound("sounds/hat.wav")
clap = pygame.mixer.Sound("sounds/clap.wav")

steps = []

for column in range(8):
    steps.append(Step(kick, "#833AE0", 0, column))

for column in range(8):
    steps.append(Step(snare, "#FF7842", 1, column))

for column in range(8):
    steps.append(Step(hat, "#38BD60", 2, column))

for column in range(8):
    steps.append(Step(clap, "#FA82CC", 3, column))

current = 0
playing = False


def tick():
    global current
    if playing:
        for step in steps:
            if step.column == current:
                step.play()

        current = current + 1
        if current == 8:
            current = 0
    window.after(250, tick)


def start_stop():
    global playing
    playing = not playing
    if playing:
        start_button.config(text="Стоп")
    else:
        start_button.config(text="Старт")


start_button = tk.Button(window, text="Старт", font=("Arial", 13), command=start_stop)
start_button.grid(row=5, column=0, columnspan=8, pady=10)

tick()
window.mainloop()`,tests:[{inputs:[],expected:"OK_SEQUENCER"}],codeCheck:o=>/\bclass\s+Step\b/.test(o)?/\bdef\s+toggle\s*\(\s*self\b/.test(o)?/\bdef\s+play\s*\(\s*self\b/.test(o)?/\bdef\s+tick\s*\(\s*\)/.test(o)?/window\.after\s*\(/.test(o)?/\bdef\s+start_stop\s*\(\s*\)/.test(o)?null:{passed:!1,message:"Объяви функцию start_stop() для кнопки Старт/Стоп."}:{passed:!1,message:"Используй window.after(..., tick) для цикла без зависания."}:{passed:!1,message:"Объяви функцию tick()."}:{passed:!1,message:"Добавь метод play(self) в класс Step."}:{passed:!1,message:"Добавь метод toggle(self) в класс Step."}:{passed:!1,message:"Объяви класс Step: class Step:"},testCode:`
import tkinter
assert "Step" in globals(), "Класс Step не найден"
assert "steps" in globals() and isinstance(steps, list), "Создай список steps"
assert len(steps) >= 32, "В сетке 4x8 должно быть 32 клетки"
assert "playing" in globals(), "Создай переменную playing = False"
assert "current" in globals(), "Создай переменную current = 0"
assert callable(tick) and callable(start_stop), "Объяви функции tick() и start_stop()"
s0 = steps[0]
assert hasattr(s0, "sound") and hasattr(s0, "color") and hasattr(s0, "column") and hasattr(s0, "on") and hasattr(s0, "button"), "В Step.__init__ сохрани self.sound, self.color, self.column, self.on и self.button"
was_on = s0.on
s0.toggle()
assert s0.on != was_on, "Метод toggle() должен переключать self.on"
if not s0.on:
    s0.toggle()
assert "●" in s0.button.cget("text"), "Включённая клетка должна показывать '●'"
start_stop()
assert playing == True, "Первый вызов start_stop() должен ставить playing = True"
current = 0
cnt_before = s0.sound._play_count
tick()
assert s0.sound._play_count > cnt_before, "tick() должен проигрывать включённые клетки текущего столбца"
assert current == 1, "tick() должен увеличивать current на 1"
current = 7
tick()
assert current == 0, "После столбца 7 переменная current должна сбрасываться в 0"
assert len(tkinter.AFTER_QUEUE) >= 1, "В конце tick() вызывай window.after(250, tick)"
start_stop()
assert playing == False, "Повторный вызов start_stop() должен ставить playing = False"
print("OK_SEQUENCER")
`,validate:(o,f)=>f.includes("OK_SEQUENCER")?{passed:!0,message:"Ачивка «Сам себе барабанщик» получена! Секвенсор 4×8 с будильником tick() готов к битам! 🎛️🥁"}:{passed:!1,message:"Проверь класс Step, 32 клетки в steps, функции tick() и start_stop()."}}},...Tx,jx],_r=[{id:"module_intro",title:"1. Первые шаги и вывод данных",description:"Знакомство с Python, функция print(), отображение строк и чисел",icon:"Terminal",color:"#2F6FD0",lessons:[{id:"print_hello",moduleId:"module_intro",title:"Функция print() и первая программа",icon:"Terminal",shortDesc:"Учимся выводить приветствие и фразы в терминал",theory:{summary:`Компьютер сам по себе не умеет угадывать мысли. Если ты хочешь, чтобы он что-то показал тебе на экране, ему нужно дать прямую команду.

В Python такая команда называется функцией print(). Слово «print» переводится с английского как «печать». Представь, что внутри компьютера сидит маленький робот, который выводит твои сообщения на экран монитора.

Круглые скобки после print — это коробочка. Всё, что ты положишь внутрь скобок, робот сразу напечатает.

Если мы хотим напечатать обычные слова или фразы, их обязательно нужно упаковать в кавычки: "Привет" или 'Привет'. Кавычки показывают компьютеру: это просто человеческий текст, не пытайся искать в нём команды.

Числа можно писать прямо без кавычек. Например, print(42) напечатает число 42.`,keyRule:'Текст всегда пишется внутри кавычек: print("Привет"). Числа пишутся без кавычек: print(42).',sections:[{heading:"Как работает print()",text:"Чтобы компьютер напечатал что-то на экране, мы пишем команду print, а внутри круглых скобок указываем то, что хотим вывести.",codeExample:{title:"Пример вывода текста и чисел",code:`print("Привет, мир!")
print(42)`,explanation:"Первая строка напечатает текст 'Привет, мир!', а вторая — число 42 на новой строке."}},{heading:"Одинарные и двойные кавычки",text:"В Python нет разницы между одинарными и двойными кавычками для строк. Главное — чтобы строка начиналась и заканчивалась одинаковым типом кавычек."}],steps:[{code:'print("Привет!")',output:"Привет!",explanation:"Самая простая программа. Робот берет текст из кавычек и печатает его на экране."},{code:`print("Привет, меня зовут Артём!")
print(10)`,output:`Привет, меня зовут Артём!
10`,explanation:"Каждая новая команда print печатает свой результат с новой строчки. Сначала напечатается текст, а под ним — число 10."},{code:`print("3 + 2 =")
print(3 + 2)`,output:`3 + 2 =
5`,explanation:"В первой строке в кавычках написан текст — компьютер напечатает его как есть: 3 + 2 =. Во второй строке кавычек нет, поэтому Python сам посчитает пример и выведет готовый ответ: 5."}],mistakes:[{wrongCode:'Print("Привет, мир!")',error:"NameError: name 'Print' is not defined on line 1",fixedCode:'print("Привет, мир!")',explanation:"В Python все команды пишутся маленькими буквами. Компьютер не знает команду Print с большой буквы."},{wrongCode:'print("Привет)',error:"SyntaxError: bad token T_OP on line 1",fixedCode:'print("Привет")',explanation:"Кавычки всегда должны быть парными: открыл кавычку — не забудь закрыть её в конце слова."},{wrongCode:"print(hello)",error:"NameError: name 'hello' is not defined on line 1",fixedCode:'print("hello")',explanation:"Без кавычек Python думает, что это имя переменной, которой ещё не существует. Обычные слова всегда бери в кавычки."},{wrongCode:'print("Привет"))',error:"SyntaxError: bad input on line 1",fixedCode:'print("Привет")',explanation:"Скобок должно быть ровно столько же, сколько открывалось. Здесь была лишняя закрывающая скобка."}],quiz:[{code:"print(5 + 5)",options:["5 + 5","10","55","Ошибка"],correct:1,explanation:"Здесь нет кавычек, поэтому Python выполняет сложение чисел и печатает 10."},{code:`print("Game")
print("Over")`,options:["GameOver","Game Over","Game и Over на двух строках","Ничего не выведет"],correct:2,explanation:"Каждый вызов print() по умолчанию переходит на новую строку."},{code:'print("10 + 20")',options:["30","10 + 20","1020","Ошибка"],correct:1,explanation:"Всё, что заключено в кавычки, считается текстом и выводится в точности так, как написано."}],cheatsheet:['print("текст") — вывести текст на экран (кавычки обязательны)',"print(123) — вывести число (кавычки не нужны)","print(5 + 2) — посчитает пример и выведет результат (7)","Все команды пишем маленькими буквами: print, а не Print"]},exercise:{task:`Напишите программу, которая выводит в консоль ровно две строки:
Первая строка: Привет, Python!
Вторая строка: Я начинаю программировать`,requirements:["Использовать вызов функции print()","Вывести первую строку: 'Привет, Python!'","Вывести вторую строку: 'Я начинаю программировать'"],starterCode:`# Напиши свой код здесь:
`,hint:"Используй два отдельных вызова команды print(...). Обрати внимание на восклицательный знак в конце первой фразы.",solution:`print("Привет, Python!")
print("Я начинаю программировать")`,tests:[{inputs:[],expected:`Привет, Python!
Я начинаю программировать`}],codeCheck:o=>(o.match(/\bprint\s*\(/g)||[]).length<2?{passed:!1,message:"Используй два отдельных вызова функции print() для вывода каждой строки."}:null,validate:(o,f,m)=>{if(!o.includes("print"))return{passed:!1,message:"В коде не найдена функция print().",hint:'Используй команду print("...") для вывода текста.'};const d=f.toLowerCase(),N=d.includes("привет, python")||d.includes("привет, python!"),L=d.includes("начинаю программировать");return N&&L?{passed:!0,message:"Отлично! Твоя первая программа на Python успешно вывела текст в консоль! 🎉"}:{passed:!1,message:"Вывод не полностью совпадает с заданием.",hint:"Проверь точный текст: 'Привет, Python!' и 'Я начинаю программировать'."}}}},{id:"print_arguments",moduleId:"module_intro",title:"Несколько аргументов в print()",icon:"Layers",shortDesc:"Вывод нескольких значений через запятую и разделители",theory:{summary:`В игре ты можешь собирать инвентарь: меч, щит и зелье. В функцию print() тоже можно положить сразу несколько предметов через запятую.

Всё, что мы передаем в круглые скобки команды print, программисты называют аргументами. Например, print("Счёт:", 100) выведет оба значения.

Заметил, что между словами сам собой появился пробел? Это работает стандартный разделитель sep. Слово «sep» — это сокращение от английского separator (разделитель).

Мы можем изменить этот разделитель на любой другой символ. Например, если написать sep="-", слова склеятся через дефис, а sep="" склеит их совсем без пробела.

А параметр end отвечает за то, что происходит в самом конце строки. Слово «end» переводится как «конец». По умолчанию после каждого print курсор прыгает на новую строку. Но если написать end=" ", следующий print напечатает свой текст на той же самой строке!`,keyRule:'Запятая внутри скобок разделяет разные аргументы: print("Счёт:", 100). sep меняет разделитель, end меняет конец строки.',sections:[{heading:"Печать нескольких значений",text:"Когда нужно объединить текст и числа, просто перечислите их через запятую.",codeExample:{title:"Пример с несколькими аргументами",code:`print("Мой возраст:", 14, "года")
print("Координаты:", 10, 20)`,explanation:"Python сам подставит пробелы между аргументами при выводе."}}],steps:[{code:'print("Уровень", 5, "Победа!")',output:"Уровень 5 Победа!",explanation:"Через запятую можно передавать сколько угодно аргументов. По умолчанию Python ставит между ними ровно один пробел."},{code:'print("12", "45", "00", sep=":")',output:"12:45:00",explanation:'Параметр sep=":" заменил обычные пробелы на двоеточия. Так удобно выводить время или даты.'},{code:`print("Загрузка", end="... ")
print("Готово!")`,output:"Загрузка... Готово!",explanation:'Благодаря end="... " первая строчка не перевела курсор вниз. Слово "Готово!" напечаталось сразу следом за загрузкой.'}],mistakes:[{wrongCode:'print(1, 2 sep=", ")',error:"SyntaxError: bad input on line 1",fixedCode:'print(1, 2, sep=", ")',explanation:"Все параметры внутри print() должны обязательно разделяться запятыми."},{wrongCode:"print(1, 2, sep=)",error:"SyntaxError: bad input on line 1",fixedCode:'print(1, 2, sep=" ")',explanation:"После знака равно нужно обязательно указать строку-разделитель в кавычках."},{wrongCode:'print("Привет", end=" )',error:"SyntaxError: bad token T_OP on line 1",fixedCode:'print("Привет", end=" ")',explanation:"Значение end — это тоже строка, кавычки должны быть открыты и закрыты."},{wrongCode:'print(1, 2, separater="-")',error:"TypeError: print() got an unexpected keyword argument 'separater' on line 1",fixedCode:'print(1, 2, sep="-")',explanation:"Параметр называется только sep, а не separator или separater."}],quiz:[{code:'print("A", "B", "C", sep="-")',options:["A B C","A-B-C","ABC","A - B - C"],correct:1,explanation:'Параметр sep="-" вставляет символ дефиса между каждым переданным аргументом.'},{code:`print("1", "2", end="")
print("3")`,options:["1 2\\n3","1 2 3","1 23","123"],correct:2,explanation:'Между "1" и "2" стоит пробел по умолчанию, а в конце первой строки перехода нет. Поэтому "3" приклеилась сразу к "2": получается 1 23.'},{code:`print("A", "B", sep="", end="!")
print("C")`,options:["AB!C","A B ! C","AB!\\nC","Ошибка"],correct:0,explanation:'sep="" убирает пробел между A и B, end="!" ставит восклицательный знак без переноса строки, и следом печатается C.'}],cheatsheet:["print(a, b, c) — выводит значения через пробел",'sep="..." — меняет разделитель между элементами (по умолчанию пробел)','end="..." — меняет символ в конце строки (по умолчанию перенос строки \\n)','sep="" — склеивает слова вплотную без пробелов']},exercise:{task:`Выведите в одну строку через запятую в print(): название языка, пробел не нужен вручную — передайте строку "Python" и версию числом 3.
Результат должен быть: Python 3`,requirements:["Использовать один вызов print с двумя аргументами через запятую",'Первый аргумент — строка "Python", второй — число 3'],starterCode:`# Выведи: Python 3 с помощью одного print()
`,hint:'Напиши: print("Python", 3)',solution:'print("Python", 3)',tests:[{inputs:[],expected:"Python 3"}],codeCheck:(o,f)=>/["']Python\s+3["']/.test(f)?{passed:!1,message:'Нужно вывести строку "Python" и число 3 как отдельные аргументы через запятую: print("Python", 3)',hint:'Не пиши всю фразу "Python 3" в одних кавычках.'}:!/,/.test(o)||!/\b3\b/.test(o)?{passed:!1,message:"Передай строку и число 3 через запятую внутри одного print()."}:null,validate:(o,f)=>f.trim()==="Python 3"?{passed:!0,message:"Превосходно! Ты освоил передачу нескольких аргументов в print! 🚀"}:{passed:!1,message:"Ожидался вывод: 'Python 3'",hint:'Передай в print два аргумента: строку "Python" и число 3.'}}}]},{id:"module_variables",title:"2. Переменные в Python",description:"Хранение данных, имена переменных, перезапись значений и типы",icon:"Box",color:"#B0700C",lessons:[{id:"variables_intro",moduleId:"module_variables",title:"Что такое переменная и как её создать",icon:"Box",shortDesc:"Создаем переменные, сохраняем в них числа и текст",theory:{summary:`В играх вроде Minecraft или Brawl Stars у твоего персонажа есть количество монет, здоровья или очков опыта. Компьютер должен где-то хранить эти данные, пока ты играешь.

В программировании для хранения данных придумали переменные. Переменная — это подписанная коробочка в памяти компьютера. На коробочке написано имя (ярлык), а внутри лежит значение.

Чтобы положить что-то в коробочку, используют знак равно =. В Python этот знак называется знаком присваивания.

Важное правило: слева от знака = всегда пишется имя коробочки, а справа — то, что мы в неё кладём. Например, coins = 100 создаёт коробочку coins и кладёт туда число 100.

Когда ты пишешь print(coins), компьютер открывает коробочку с этим именем, смотрит, что внутри, и выводит на экран число 100. Имя переменной пишется без кавычек! Если написать "coins" в кавычках, напечатается просто слово coins.`,keyRule:"Переменная — это коробочка с именем. Слева пишем имя, справа значение: coins = 100. Имя переменной выводим без кавычек.",sections:[{heading:"Как создать переменную",text:"В Python не нужно специально объявлять тип переменной. Компьютер сам поймёт, число это или строка.",codeExample:{title:"Создание переменных и вывод",code:`hero_name = "Рыцарь"
health = 100

print("Имя героя:", hero_name)
print("Здоровье:", health)`,explanation:"Мы создали две переменные: hero_name со строковым значением и health с числом 100."}},{heading:"Правила для имён переменных",text:"Имя переменной должно начинаться с буквы или знака подчеркивания '_'. Не может начинаться с цифры. Не должно содержать пробелов (вместо пробела используем подчеркивание: total_score)."}],steps:[{code:`score = 50
print(score)`,output:"50",explanation:"Создали переменную score со значением 50 и напечатали её содержимое на экране."},{code:`hero = "Рыцарь"
hp = 100
print(hero, "имеет здоровье:", hp)`,output:"Рыцарь имеет здоровье: 100",explanation:"В переменные можно сохранять и текст, и числа. Затем их можно выводить вместе через запятую."},{code:`coins = 20
bonus = 5
total = coins + bonus
print("Всего монет:", total)`,output:"Всего монет: 25",explanation:"Python умеет складывать значения из двух коробочек и сохранять результат в третью переменную total."}],mistakes:[{wrongCode:"10 = x",error:"SyntaxError: can't assign to literal on line 1",fixedCode:"x = 10",explanation:"Слева от знака = всегда должно стоять имя переменной, а значение — справа."},{wrongCode:`score = 100
print(Score)`,error:"NameError: name 'Score' is not defined on line 2",fixedCode:`score = 100
print(score)`,explanation:"В Python заглавные и строчные буквы различаются. score и Score — это две разные переменные."},{wrongCode:`level = 5
print("level")`,error:"Логическая ошибка: программа напечатает слово level вместо числа 5",fixedCode:`level = 5
print(level)`,explanation:"В кавычках Python видит обычный текст. Чтобы получить значение переменной, пиши её имя без кавычек."},{wrongCode:'1player = "Alex"',error:"SyntaxError: bad input on line 1",fixedCode:'player1 = "Alex"',explanation:"Имя переменной не может начинаться с цифры. Используй буквы или ставь цифру в конец."}],quiz:[{code:`gold = 25
print("gold")`,options:["25","gold","Ошибка","Ничего не выведет"],correct:1,explanation:'"gold" в кавычках — это просто текст, поэтому напечатается само слово gold.'},{code:`a = 4
b = 6
print(a + b)`,options:["a + b","46","10","4 + 6"],correct:2,explanation:"Python берёт 4 из коробки a, 6 из коробки b, складывает их и получает 10."},{code:`x = 7
print(x + y)`,options:["7y","7","None","NameError: name 'y' is not defined"],correct:3,explanation:"Переменной y ещё не существует в программе, поэтому Python выдаст ошибку NameError."}],cheatsheet:["имя = значение — положить значение в переменную","Слева от = всегда пишется имя, справа — значение","print(score) — выведет то, что лежит в переменной (без кавычек)","Имя переменной не может начинаться с цифры"]},exercise:{task:`1. Создайте переменную с именем city и присвойте ей название вашего любимого города (например, "Москва" или любой другой).
2. Создайте переменную temperature и присвойте ей число 25.
3. С помощью print() выведите эти переменные так, чтобы в консоли получилось:
Город: Москва, Температура: 25`,requirements:["Создать переменную city со строковым значением","Создать переменную temperature с числовым значением","Вывести с помощью print фразу с этими переменными"],starterCode:`# 1. Создай переменную city

# 2. Создай переменную temperature

# 3. Выведи результат через print
`,hint:'Создай city = "Москва", temperature = 25 и напиши: print("Город:", city, ", Температура:", temperature) или используй f-строку.',solution:`city = "Москва"
temperature = 25
print(f"Город: {city}, Температура: {temperature}")`,tests:[{inputs:[],expected:"Город: Москва, Температура: 25"}],codeCheck:o=>/\bcity\s*=/.test(o)?/\btemperature\s*=/.test(o)?null:{passed:!1,message:"Создай переменную temperature: temperature = 25."}:{passed:!1,message:'Создай переменную city: city = "Москва".'},validate:(o,f)=>{const m=/\bcity\s*=/.test(o),d=/\btemperature\s*=/.test(o);return m?d?!f.toLowerCase().includes("город")||!f.toLowerCase().includes("температура")?{passed:!1,message:"Вывод программы должен содержать слова 'Город' и 'Температура'.",hint:"Проверь вызов функции print()."}:{passed:!0,message:"Отлично! Ты успешно создал переменные и вывел их значения! 🎉"}:{passed:!1,message:"Не найдена переменная temperature.",hint:"Объяви переменную: temperature = 25"}:{passed:!1,message:"Не найдена переменная city.",hint:'Объяви переменную: city = "Название"'}}}},{id:"variables_reassign",moduleId:"module_variables",title:"Перезапись значений и изменение переменных",icon:"RotateCcw",shortDesc:"Как менять значение переменной по ходу программы",theory:{summary:`Вспомни телефонные заметки или черновик в тетради. Ты можешь стереть старую запись ластиком и написать на её месте новую.

Переменная называется «переменной» именно потому, что её значение может меняться в процессе работы программы.

В одной коробочке не могут одновременно лежать два значения. Когда ты кладёшь в переменную новое значение, старое значение исчезает навсегда.

Компьютер читает программу строго сверху вниз, строка за строкой, как ты читаешь книгу. Если на 1-й строчке было x = 5, а на 2-й строчке x = 10, то с этого момента x равен 10.

Мы даже можем изменять переменную на основе её прошлого значения! Например, строка coins = coins + 1 означает: «возьми старое количество монет, добавь 1 и положи обратно в ту же коробку».`,keyRule:"Переменная хранит только самое последнее значение. Новое присваивание стирает старое значение.",sections:[{heading:"Перезапись значения",text:"Достаточно повторно использовать знак '=', чтобы обновить переменную.",codeExample:{title:"Пример изменения переменной",code:`coins = 10
print("Было монет:", coins)

coins = 25
print("Стало монет:", coins)`,explanation:"Сначала coins хранила 10, а затем получила 25."}},{heading:"Увеличение на значение: += ",text:"Конструкция coins = coins + 5 или сокращенно coins += 5 прибавляет число к текущему значению переменной.",codeExample:{title:"Операторы += и -=",code:`score = 0
score += 10  # score = score + 10
score -= 2   # score = score - 2
print(score) # 8`,explanation:"Удобный способ обновлять счетчики."}}],steps:[{code:`level = 1
level = 2
print(level)`,output:"2",explanation:"Сначала положили 1, затем заменили на 2. Напечатается последнее актуальное значение — 2."},{code:`score = 100
print("Счёт в начале:", score)
score = score + 50
print("Счёт после бонуса:", score)`,output:`Счёт в начале: 100
Счёт после бонуса: 150`,explanation:"Строка score = score + 50 увеличила значение на 50. Новое значение стало 150."},{code:`a = 5
b = a
a = 10
print("a =", a)
print("b =", b)`,output:`a = 10
b = 5`,explanation:"Когда мы написали b = a, в переменную b скопировалось число 5. Последующее изменение a на b уже никак не влияет."}],mistakes:[{wrongCode:`hp = 100
hp - 20
print(hp)`,error:"Логическая ошибка: hp останется 100, потому что вычитание не сохранено",fixedCode:`hp = 100
hp = hp - 20
print(hp)`,explanation:"Чтобы значение переменной изменилось, нужно обязательно использовать знак присваивания =."},{wrongCode:`score = score + 10
print(score)`,error:"NameError: name 'score' is not defined on line 1",fixedCode:`score = 0
score = score + 10
print(score)`,explanation:"Нельзя взять значение из пустой коробки. Сначала нужно задать начальное значение, например score = 0."},{wrongCode:`x = 5
x + 1 = x`,error:"SyntaxError: can't assign to operator on line 2",fixedCode:`x = 5
x = x + 1`,explanation:"Слева от знака = всегда должно быть только одно имя переменной."}],quiz:[{code:`x = 10
x = 20
x = 30
print(x)`,options:["10","20","30","60"],correct:2,explanation:"Каждая новая строчка перезаписывает старое значение. В конце в переменной осталось 30."},{code:`a = 2
a = a * 3
print(a)`,options:["2","6","23","a * 3"],correct:1,explanation:"Python умножает старое значение (2) на 3 и сохраняет 6 обратно в a."},{code:`c = 5
d = c
c = 20
print(d)`,options:["5","20","c","Ошибка"],correct:0,explanation:"В d было скопировано исходное число 5. Последующее изменение c не меняет d."}],cheatsheet:["x = 10 — создали или перезаписали переменную","x = x + 1 — увеличили значение переменной на 1","Программа читается сверху вниз: работает самое свежее присваивание","В переменной всегда хранится только одно последнее значение"]},exercise:{task:`1. Создайте переменную balance со значением 100.
2. Увеличьте balance на 50 (используя balance += 50 или balance = balance + 50).
3. Выведите значение переменной balance в консоль.`,requirements:["Создать переменную balance = 100","Увеличить balance на 50","Вывести balance в консоль (должно быть 150)"],starterCode:`balance = 100
# Увеличь balance на 50:

# Выведи balance:
`,hint:"Напиши balance += 50, затем print(balance).",solution:`balance = 100
balance += 50
print(balance)`,tests:[{inputs:[],expected:"150"}],codeCheck:o=>/\bbalance\s*(\+=|=.*balance)/.test(o)?/\bprint\s*\(\s*balance\s*\)/.test(o)?null:{passed:!1,message:"Выведи значение balance через print(balance)."}:{passed:!1,message:"Нужно изменить значение переменной balance (например balance += 50)."},validate:(o,f)=>f.trim()==="150"?{passed:!0,message:"Прекрасно! Ты понял, как изменять значения переменных! 💰"}:{passed:!1,message:"Ожидалось, что в консоли появится число 150.",hint:"Проверь: сначала balance = 100, затем добавь 50 и напечатай print(balance)."}}},{id:"data_types",moduleId:"module_variables",title:"Основные типы данных: int, float, str, bool",icon:"Cpu",shortDesc:"Целые числа, дробные числа, строки и логические значения",theory:{summary:`В реальной жизни ты не станешь класть суп в рюкзак, а учебники — в кастрюлю. У каждой вещи есть своё назначение. В Python у данных тоже есть разные типы.

Первый тип — целые числа (называются int, от integer). Это обычные числа без дробей: 5 яблок, 3 жизни, 10 монет.

Второй тип — дробные числа с точкой (называются float). Это числа с остатком: температура 36.6, цена 99.99. Внимание: в Python в дробях ставится точка, а не запятая!

Третий тип — строки (называются str, от string). Это любой текст в кавычках: "Привет", "Игрок_1", "123". Даже цифры в кавычках становятся текстом.

Четвёртый тип — логический (называется bool). В нём есть всего два значения: True (истина/да) и False (ложь/нет). Это как переключатель света: включено или выключено. Проверить тип любого значения можно функцией type().`,keyRule:'int — целые числа (5), float — дроби с точкой (3.14), str — текст в кавычках ("Привет"), bool — True или False.',sections:[{heading:"Четыре главных базовых типа",text:`1. int — целые числа (42, -5, 0)
2. float — вещественные (дробные) числа (3.14, 0.5)
3. str — текст в кавычках ("Привет")
4. bool — логические True (истина) или False (ложь).`,codeExample:{title:"Проверка типов",code:`a = 100
b = 3.14
c = "Python"
d = True

print(type(a))
print(type(b))`,explanation:"type(a) вернет <class 'int'>, а type(b) — <class 'float'>."}}],steps:[{code:`age = 11
price = 19.5
name = "Аня"
is_online = True
print(age, price, name, is_online)`,output:"11 19.5 Аня True",explanation:"Создали 4 переменные разных типов: целое число, дробь, строка и логическое значение."},{code:`print(type(42))
print(type(3.14))
print(type("Python"))`,output:`<class 'int'>
<class 'float'>
<class 'str'>`,explanation:"Функция type() показывает, к какому типу данных относится значение."},{code:`a = 10 + 5
b = "10" + "5"
print("Числа:", a)
print("Строки:", b)`,output:`Числа: 15
Строки: 105`,explanation:'Числа складываются математически (15), а строки склеиваются буква к букве ("105"). Поэтому тип данных очень важен!'}],mistakes:[{wrongCode:`age = 11
print("Мне " + age + " лет")`,error:"TypeError: cannot concatenate 'str' and 'int' objects on line 2",fixedCode:`age = 11
print("Мне " + str(age) + " лет")`,explanation:"Нельзя складывать текст и число напрямую. Сначала нужно превратить число в строку через str()."},{wrongCode:`score = 10
print(score + "5")`,error:"TypeError: unsupported operand type(s) for +: 'int' and 'str' on line 2",fixedCode:`score = 10
print(score + 5)`,explanation:'"5" в кавычках — это строка, а не число. Убери кавычки, чтобы сложить числа.'},{wrongCode:`pi = 3,14
print(type(pi))`,error:"Логическая ошибка: Python создаст кортеж (tuple) вместо одной дроби",fixedCode:`pi = 3.14
print(type(pi))`,explanation:"В Python дробная часть отделяется точкой: 3.14, а не запятой."},{wrongCode:'print(int("привет"))',error:"ValueError: invalid literal for int() with base 10: 'привет' on line 1",fixedCode:'print(int("123"))',explanation:"Функция int() может превратить в число только строку, внутри которой записаны цифры."}],quiz:[{code:'print("3" + "4")',options:["7","34",'"34"',"Ошибка"],correct:1,explanation:'Сложение двух строк склеивает их вместе, получается "34".'},{code:`x = 5.0
print(type(x))`,options:["<class 'int'>","<class 'float'>","<class 'number'>","<class 'str'>"],correct:1,explanation:"Даже если после точки стоит ноль, любое число с точкой относится к типу float."},{code:`a = 10
b = "2"
print(a * b)`,options:["20","2222222222 (десять двоек)","Ошибка","None"],correct:1,explanation:"Умножение числа на строку в Python повторяет строку указанное количество раз."}],cheatsheet:["int — целое число: 10, -3, 0","float — дробное число через точку: 2.5, 0.1",'str — строка в кавычках: "текст"',"bool — True или False (пишутся с большой буквы)","type(x) — узнать тип данных значения x"]},exercise:{task:`Создайте три переменные:
- age со значением целого числа 16
- height со значением дробного числа 1.75
- is_student со значением True (логический тип)
Выведите их типы через print(type(age)), print(type(height)), print(type(is_student)).`,requirements:["Создать age = 16","Создать height = 1.75","Создать is_student = True","Вывести тип каждого значения"],starterCode:`# Создай переменные и выведи их типы:
`,hint:"Не забудь, что в дробных числах используется точка, а True пишется с большой буквы.",solution:`age = 16
height = 1.75
is_student = True
print(type(age))
print(type(height))
print(type(is_student))`,tests:[{inputs:[],expected:`<class 'int'>
<class 'float'>
<class 'bool'>`}],codeCheck:o=>/\btype\s*\(/.test(o)?!/\bage\b/.test(o)||!/\bheight\b/.test(o)||!/\bis_student\b/.test(o)?{passed:!1,message:"Создай переменные age, height и is_student."}:null:{passed:!1,message:"Используй функцию type(...) для вывода типов."},validate:(o,f)=>{const m=f.includes("int"),d=f.includes("float"),N=f.includes("bool");return m&&d&&N?{passed:!0,message:"Отлично! Ты познакомился с 4 главными типами данных Python! 🎯"}:{passed:!1,message:"В выводе должны присутствовать типы int, float и bool.",hint:"Используй вызовы print(type(age)), print(type(height)), print(type(is_student))."}}}}]},{id:"module_io",title:"3. Ввод данных: функция input()",description:"Взаимодействие с пользователем, чтение с клавиатуры и приведение типов",icon:"Keyboard",color:"#0A7A50",lessons:[{id:"input_strings",moduleId:"module_io",title:"Функция input() — ввод строки",icon:"Keyboard",shortDesc:"Спрашиваем имя у пользователя и отвечаем ему",theory:{summary:"Функция input() останавливает выполнение программы и ждёт, пока пользователь напечатает текст в консоли и нажмет Enter.",keyRule:"input() ВСЕГДА возвращает строку (str)! Даже если пользователь ввёл цифры, они будут строкой.",sections:[{heading:"Как использовать input()",text:"В скобках input() можно передать подсказку — текст вопроса, который увидит пользователь перед вводом.",codeExample:{title:"Пример диалога",code:`name = input("Как тебя зовут? ")
print("Привет,", name, "приятно познакомиться!")`,explanation:"Значение, которое наберет пользователь, сохранится в переменной name."}}],tips:["Добавляйте пробел в конце текста подсказки, чтобы вводимый текст не прилипал к вопросу."]},exercise:{task:`Напишите программу, которая с помощью input() спрашивает: 'Твое имя: ', а затем выводит строку:
Здравствуй, <имя>!
(например, если ввести 'Анна', должно вывести 'Здравствуй, Анна!')`,requirements:["Использовать функцию input() для сохранения имени","Вывести приветствие 'Здравствуй, <имя>!'"],starterCode:`name = input("Твое имя: ")
# Выведи приветствие:
`,hint:'Используй f-строку: print(f"Здравствуй, {name}!") или print("Здравствуй,", name + "!")',solution:`name = input("Твое имя: ")
print(f"Здравствуй, {name}!")`,tests:[{inputs:["Иван"],expected:"Здравствуй, Иван!"},{inputs:["Алиса"],expected:"Здравствуй, Алиса!"}],codeCheck:o=>/\binput\s*\(/.test(o)?null:{passed:!1,message:"Используй функцию input() для ввода имени с клавиатуры."},validate:(o,f)=>o.includes("input")?f.toLowerCase().includes("здравствуй")?{passed:!0,message:"Великолепно! Ты научился запрашивать данные у пользователя! 🤝"}:{passed:!1,message:"Вывод должен содержать слово 'Здравствуй, ...!'."}:{passed:!1,message:"В коде должна использоваться функция input()."}}},{id:"input_numbers",moduleId:"module_io",title:"Ввод чисел: int() и float()",icon:"Hash",shortDesc:"Превращаем введенный текст в настоящие числа для расчетов",theory:{summary:"Так как input() возвращает строку, операция '5' + '5' даст строку '55', а не число 10! Чтобы производить математические вычисления, введенную строку нужно обернуть в int() или float().",keyRule:"Для целых чисел используем int(input()), для дробных — float(input()).",sections:[{heading:"Сравнение: без int() и с int()",text:"Посмотрите, какая разница между сложением строк и сложением чисел:",codeExample:{title:"Оборачивание input в int",code:`# Неправильно для математики:
a = input()  # "5"
b = input()  # "3"
print(a + b) # Напечатает "53"

# Правильно:
x = int(input())
y = int(input())
print(x + y) # Напечатает 8`,explanation:"int() превращает текст из цифр в настоящее математическое число."}}]},exercise:{task:`Напишите программу, которая запрашивает число с помощью n = int(input()), а затем выводит его квадрат (число, умноженное само на себя).
Например, если ввели 7, программа выводит: 49.`,requirements:["Преобразовать ввод через int(input())","Вычислить и вывести квадрат числа"],starterCode:`num = int(input("Введите число: "))
# Посчитай квадрат и выведи его:
`,hint:"Умножь num * num или используй степень num ** 2, затем вызови print.",solution:`num = int(input("Введите число: "))
print(num ** 2)`,tests:[{inputs:["5"],expected:"25"},{inputs:["8"],expected:"64"},{inputs:["12"],expected:"144"}],codeCheck:o=>!/\bint\s*\(/.test(o)||!/\binput\s*\(/.test(o)?{passed:!1,message:"Преобразуй ввод в целое число: int(input(...))."}:/\*\*|pow|\*/.test(o)?null:{passed:!1,message:"Вычисли квадрат числа с помощью ** 2 или * num."},validate:(o,f)=>o.includes("int")?{passed:!0,message:"Отлично! Теперь ты умеешь считывать числа и производить с ними вычисления! 🧮"}:{passed:!1,message:"Не забудь использовать int() для превращения ввода в число."}}}]},{id:"module_math",title:"4. Арифметика и математические действия",description:"Сложение, вычитание, умножение, деление, целочисленное деление, остаток от деления и степень",icon:"Calculator",color:"#C4581D",lessons:[{id:"arithmetic_operators",moduleId:"module_math",title:"Арифметические операторы: +, -, *, /, //, %, **",icon:"Calculator",shortDesc:"Все математические знаки Python и их особенности",theory:{summary:"Python поддерживает все классические математические операции, а также деление нацело и остаток.",keyRule:"Обычное деление '/' ВСЕГДА возвращает float (даже 4 / 2 вернет 2.0). Деление нацело '//' отбрасывает дробь. Процент '%' находит остаток.",sections:[{heading:"Сводка операторов",text:`+ сложение (5 + 2 = 7)
- вычитание (5 - 2 = 3)
* умножение (5 * 2 = 10)
/ деление (5 / 2 = 2.5)
// деление нацело (7 // 3 = 2)
% остаток от деления (7 % 3 = 1)
** возведение в степень (2 ** 3 = 8).`,codeExample:{title:"Работа со временем через // и %",code:`total_seconds = 130
minutes = total_seconds // 60
seconds = total_seconds % 60

print("Минут:", minutes, "Секунд:", seconds)`,explanation:"130 секунд — это 2 минуты (130 // 60) и 10 секунд (130 % 60)."}}],tips:["Приоритет операций такой же, как в математике: скобки () имеют высший приоритет, затем **, затем *, /, //, %, затем +, -."]},exercise:{task:`Даны переменные a = 17 и b = 5.
Вычислите и напечатайте:
1. Результат деления нацело a // b
2. Результат остатка от деления a % b
Выведите оба результата через запятую в одном print().`,requirements:["Использовать a = 17 и b = 5","Вычислить a // b (будет 3)","Вычислить a % b (будет 2)","Вывести: 3 2"],starterCode:`a = 17
b = 5
# Выведи результат a // b и a % b:
`,hint:"Напиши: print(a // b, a % b)",solution:`a = 17
b = 5
print(a // b, a % b)`,tests:[{inputs:[],expected:"3 2"}],codeCheck:o=>/\/\//.test(o)?/%/.test(o)?null:{passed:!1,message:"Используй оператор остатка от деления %."}:{passed:!1,message:"Используй оператор целочисленного деления //."},validate:(o,f)=>f.trim()==="3 2"||f.includes("3")&&f.includes("2")?{passed:!0,message:"Превосходно! Ты освоил целочисленное деление и нахождение остатка! 📐"}:{passed:!1,message:"Ожидался вывод: 3 2",hint:"Проверь: 17 // 5 дает 3, а 17 % 5 дает 2."}}}]},{id:"module_conditions",title:"5. Условия и логика: if, elif, else",description:"Ветвление программ, проверка условий, операторы сравнения и логические связки",icon:"GitBranch",color:"#5636E0",lessons:[{id:"if_else_intro",moduleId:"module_conditions",title:"Условный оператор if и блок else",icon:"GitBranch",shortDesc:"Принятие решений в коде в зависимости от условия",theory:{summary:"Конструкция if позволяет выполнять блок кода только тогда, когда выполняется определённое условие (оно истинно — True). Если условие ложно (False), срабатывает блок else (иначе).",keyRule:"В конце строки с if и else ВСЕГДА ставится двоеточие ':', а команды внутри блока пишутся С ОТСТУПОМ в 4 пробела!",sections:[{heading:"Синтаксис и отступы",text:"Отступы в Python критически важны. По отступу Python понимает, какие строки принадлежат к условию.",codeExample:{title:"Проверка возраста",code:`age = 18

if age >= 18:
    print("Доступ разрешен")
else:
    print("Доступ ограничен")`,explanation:"Так как age равно 18, условие age >= 18 истинно, и напечатается 'Доступ разрешен'."}},{heading:"Операторы сравнения",text:`== равно (внимание: два знака равно!)
!= не равно
> больше
< меньше
>= больше или равно
<= меньше или равно.`}],tips:["Не путайте '=' (присваивание) и '==' (проверка на равенство). В условии всегда '=='!"],commonMistakes:["Забыть двоеточие ':' после if или else.","Забыть сделать отступ внутри блока."]},exercise:{task:`Напишите программу, которая проверяет переменную score = 85.
Если score >= 50, программа должна выводить: Экзамен сдан!
Иначе (в блоке else) программа должна выводить: Нужно пересдать.`,requirements:["Задать переменную score = 85","Использовать конструкцию if score >= 50: с отступом","Использовать блок else: с отступом"],starterCode:`score = 85

# Напиши проверку if / else:
`,hint:`if score >= 50:
    print("Экзамен сдан!")
else:
    print("Нужно пересдать.")`,solution:`score = 85
if score >= 50:
    print("Экзамен сдан!")
else:
    print("Нужно пересдать.")`,tests:[{inputs:[],expected:"Экзамен сдан!"}],codeCheck:o=>/\bif\b/.test(o)?/\belse\s*:/.test(o)?/>=|>/.test(o)?null:{passed:!1,message:"Проверь условие score >= 50."}:{passed:!1,message:"В коде должен присутствовать блок else:."}:{passed:!1,message:"В коде должен быть условный оператор if."},validate:(o,f)=>!o.includes("if")||!o.includes("else")?{passed:!1,message:"Не найдена конструкция if и else."}:f.includes("Экзамен сдан")?{passed:!0,message:"Отлично! Условие сработало верно! 🎉"}:{passed:!1,message:"Вывод должен быть: 'Экзамен сдан!'"}}},{id:"elif_ladder",moduleId:"module_conditions",title:"Каскадные условия: elif",icon:"ListFilter",shortDesc:"Проверка нескольких условий по очереди",theory:{summary:"Когда вариантов больше двух, используется elif (сокращение от else if — 'иначе если'). Можно ставить сколько угодно блоков elif подряд.",keyRule:"Python проверяет условия сверху вниз. Как только найдено первое верное условие, его блок выполняется, а все остальные пропускаются.",sections:[{heading:"Пример шкалы оценок",text:"Разбор баллов на словесную оценку:",codeExample:{title:"Шкала баллов",code:`points = 75

if points >= 90:
    print("Отлично (5)")
elif points >= 75:
    print("Хорошо (4)")
elif points >= 50:
    print("Удовлетворительно (3)")
else:
    print("Неудовлетворительно (2)")`,explanation:"Так как points = 75, сработает первый подходящий блок elif points >= 75."}}]},exercise:{task:`Напишите программу, которая по значению переменной grade (от 1 до 5) выводит слово:
Если grade == 5: 'Отлично'
Если grade == 4: 'Хорошо'
Иначе: 'Нужно подучить'
Проверьте для grade = 5.`,requirements:["Использовать if и elif или else","Для grade = 5 вывести 'Отлично'"],starterCode:`grade = 5

# Напиши проверку:
`,hint:`if grade == 5:
    print("Отлично")
elif grade == 4:
    print("Хорошо")
else:
    print("Нужно подучить")`,solution:`grade = 5
if grade == 5:
    print("Отлично")
elif grade == 4:
    print("Хорошо")
else:
    print("Нужно подучить")`,tests:[{inputs:[],expected:"Отлично"}],codeCheck:o=>/\bif\b/.test(o)?/\belif\b/.test(o)?/\belse\s*:/.test(o)?null:{passed:!1,message:"В коде должен присутствовать блок else:."}:{passed:!1,message:"В коде должен быть блок elif."}:{passed:!1,message:"В коде должен быть оператор if."},validate:(o,f)=>f.includes("Отлично")?{passed:!0,message:"Замечательно! Ты освоил разветвленные проверки с elif! 🌟"}:{passed:!1,message:"Ожидался вывод: 'Отлично'"}}}]},{id:"module_lists",title:"6. Списки (Lists)",description:"Коллекции элементов, квадратные скобки [], индексы с нуля и методы append, len, pop",icon:"ListOrdered",color:"#2F6FD0",lessons:[{id:"lists_basics",moduleId:"module_lists",title:"Создание списка и обращение по индексу",icon:"ListOrdered",shortDesc:"Храним несколько значений в одной переменной",theory:{summary:"Список (list) — это упорядоченная коллекция элементов в квадратных скобках []. Элементы перечисляются через запятую.",keyRule:"В программировании нумерация элементов (индексация) ВСЕГДА начинается с 0! Первый элемент имеет индекс [0], второй [1], третий [2].",sections:[{heading:"Индексы и доступ к элементам",text:"Чтобы достать нужный элемент из списка, пишем имя списка и в квадратных скобках номер индекса.",codeExample:{title:"Индексация элементов",code:`fruits = ["яблоко", "банан", "апельсин"]

print("Первый фрукт:", fruits[0]) # яблоко
print("Второй фрукт:", fruits[1]) # банан
print("Последний:", fruits[-1])   # апельсин (индекс -1 берет с конца!)`,explanation:"Индекс -1 — это удобный способ получить самый последний элемент списка."}}],tips:["Функция len(my_list) возвращает количество элементов в списке."]},exercise:{task:`1. Создайте список planets с четырьмя планетами: ["Меркурий", "Венера", "Земля", "Марс"].
2. С помощью print() выведите первую планету по индексу 0.
3. С помощью print() выведите последнюю планету по индексу -1.`,requirements:["Создать список planets с 4 названиями","Вывести planets[0]","Вывести planets[-1]"],starterCode:`# Создай список planets и выведи первый и последний элементы:
`,hint:`planets = ["Меркурий", "Венера", "Земля", "Марс"]
print(planets[0])
print(planets[-1])`,solution:`planets = ["Меркурий", "Венера", "Земля", "Марс"]
print(planets[0])
print(planets[-1])`,tests:[{inputs:[],expected:`Меркурий
Марс`}],codeCheck:o=>/\bplanets\s*=/.test(o)?/\bplanets\s*\[\s*0\s*\]/.test(o)?/\bplanets\s*\[\s*-1\s*\]/.test(o)?null:{passed:!1,message:"Получи последний элемент списка по индексу: planets[-1]."}:{passed:!1,message:"Получи первый элемент списка по индексу: planets[0]."}:{passed:!1,message:"Создай список planets."},validate:(o,f)=>{const m=f.includes("Меркурий"),d=f.includes("Марс");return m&&d?{passed:!0,message:"Отлично! Ты успешно получил доступ к элементам списка по индексам! 🪐"}:{passed:!1,message:"Вывод должен содержать 'Меркурий' и 'Марс'."}}}},{id:"lists_methods",moduleId:"module_lists",title:"Методы списков: append(), pop() и len()",icon:"PlusCircle",shortDesc:"Добавляем и удаляем элементы из списка",theory:{summary:"Списки можно изменять: добавлять в них новые элементы или удалять старые.",keyRule:"Метод .append(x) добавляет элемент x в конец списка. Метод .pop() удаляет последний элемент.",sections:[{heading:"Пример изменения списка",text:"Работа с инвентарем персонажа:",codeExample:{title:"Добавление и длина",code:`backpack = ["фонарик", "карта"]
backpack.append("компас") # Добавили компас

print("Вещей в рюкзаке:", len(backpack))
print("Список:", backpack)`,explanation:"len(backpack) вернет 3, так как теперь в списке три предмета."}}]},exercise:{task:`1. Создайте пустой список numbers = []
2. Добавьте в него числа 10, 20 и 30 с помощью трех вызовов метода numbers.append(...)
3. Напечатайте получившийся список через print(numbers).`,requirements:["Создать пустой список numbers = []","Использовать numbers.append() трижды","Вывести [10, 20, 30]"],starterCode:`numbers = []
# Добавь 10, 20, 30:

# Выведи numbers:
`,hint:`numbers.append(10)
numbers.append(20)
numbers.append(30)
print(numbers)`,solution:`numbers = []
numbers.append(10)
numbers.append(20)
numbers.append(30)
print(numbers)`,tests:[{inputs:[],expected:"[10, 20, 30]"}],codeCheck:o=>(o.match(/\bnumbers\.append\s*\(/g)||[]).length<3?{passed:!1,message:"Добавь элементы с помощью трех вызовов numbers.append(...)."}:/\bprint\s*\(\s*numbers\s*\)/.test(o)?null:{passed:!1,message:"Выведи список через print(numbers)."},validate:(o,f)=>f.includes("10")&&f.includes("20")&&f.includes("30")?{passed:!0,message:"Отлично! Список [10, 20, 30] успешно сформирован с помощью append! 🚀"}:{passed:!1,message:"Ожидался список [10, 20, 30]"}}}]},{id:"module_loops",title:"7. Циклы: for и while",description:"Многократное повторение действий, обход коллекций и генератор чисел range()",icon:"Repeat",color:"#B0700C",lessons:[{id:"for_range",moduleId:"module_loops",title:"Цикл for и функция range()",icon:"Repeat",shortDesc:"Повторяем действие заданное число раз",theory:{summary:"Цикл for используется, когда нужно повторить блок кода известное число раз или перебрать все элементы в списке.",keyRule:"range(n) генерирует числа от 0 до n-1 (ровно n повторений). Например, range(5) даст числа: 0, 1, 2, 3, 4.",sections:[{heading:"Синтаксис цикла for",text:"Каждый шаг цикла называется 'итерацией'.",codeExample:{title:"Повторение 5 раз",code:`for i in range(5):
    print("Шаг номер:", i)`,explanation:"Переменная i на каждом шаге автоматически принимает очередное число из диапазона."}},{heading:"Диапазон от и до: range(start, stop)",text:"range(1, 6) сгенерирует числа от 1 до 5 (правая граница не включается!)."}],tips:["Если нужно напечатать числа в одну строку, добавьте end=' ': print(i, end=' ')."]},exercise:{task:`С помощью цикла for и функции range() выведите числа от 1 до 5 включительно (каждое число на новой строке).
Вывод должен быть:
1
2
3
4
5`,requirements:["Использовать цикл for","Использовать range(1, 6)","Вывести числа от 1 до 5"],starterCode:`# Напиши цикл for для вывода чисел от 1 до 5:
`,hint:`for i in range(1, 6):
    print(i)`,solution:`for i in range(1, 6):
    print(i)`,tests:[{inputs:[],expected:`1
2
3
4
5`}],codeCheck:o=>/\bfor\b/.test(o)?/\brange\s*\(/.test(o)?null:{passed:!1,message:"Используй функцию range(1, 6)."}:{passed:!1,message:"Используй цикл for."},validate:(o,f,m)=>!o.includes("for")||!o.includes("range")?{passed:!1,message:"Используй цикл for и функцию range()."}:f.replace(/\s+/g," ").trim()==="1 2 3 4 5"||f.includes("1")&&f.includes("5")&&f.includes("3")?{passed:!0,message:"Превосходно! Ты освоил цикл for и range! 🔄"}:{passed:!1,message:"Ожидались числа 1, 2, 3, 4, 5."}}},{id:"while_loop",moduleId:"module_loops",title:"Цикл while (пока условие верно)",icon:"PlayCircle",shortDesc:"Повторение кода, пока выполняется условие",theory:{summary:"Цикл while работает до тех пор, пока его условие остаётся истинным (True). Как только условие становится ложным (False), цикл завершается.",keyRule:"Обязательно изменяйте переменную условия внутри цикла (например, count += 1), иначе цикл станет бесконечным и программа зависнет!",sections:[{heading:"Пример таймера",text:"Обратный отсчет:",codeExample:{title:"Отсчет с помощью while",code:`timer = 3
while timer > 0:
    print(timer)
    timer -= 1 # Уменьшаем на 1
print("Старт!")`,explanation:"Цикл выполнится для значений 3, 2, 1, затем timer станет 0, условие 0 > 0 станет ложным, и цикл закончится."}}]},exercise:{task:`Напишите цикл while, который выводит удвоенное число n, начиная с 1, пока n <= 16 (то есть: 1, 2, 4, 8, 16).
Внутри цикла умножайте n на 2: n *= 2.`,requirements:["Задать n = 1 перед циклом","Использовать while n <= 16:","Печатать print(n) и умножать n *= 2"],starterCode:`n = 1
while n <= 16:
    # Выведи n и умножь n на 2:
`,hint:`while n <= 16:
    print(n)
    n *= 2`,solution:`n = 1
while n <= 16:
    print(n)
    n *= 2`,tests:[{inputs:[],expected:`1
2
4
8
16`}],codeCheck:o=>/\bwhile\b/.test(o)?/\*=\s*2|\b=\s*n\s*\*\s*2/.test(o)?null:{passed:!1,message:"Умножай n на 2 внутри цикла: n *= 2."}:{passed:!1,message:"Используй цикл while."},validate:(o,f)=>o.includes("while")?f.includes("1")&&f.includes("2")&&f.includes("4")&&f.includes("16")?{passed:!0,message:"Отличная работа! Цикл while отработал безупречно! ⏱️"}:{passed:!1,message:"Ожидались числа: 1, 2, 4, 8, 16."}:{passed:!1,message:"В коде должен использоваться цикл while."}}}]},{id:"module_functions",title:"8. Функции: def и return",description:"Создание собственных переиспользуемых функций, параметры и возврат значений",icon:"Code2",color:"#0A7A50",lessons:[{id:"func_intro",moduleId:"module_functions",title:"Объявление функции через def",icon:"Code2",shortDesc:"Учимся объединять команды в именованную функцию",theory:{summary:"Функция — это обособленный блок кода, которому мы даем имя. Функцию можно вызывать многократно из разных мест программы.",keyRule:"Функция объявляется ключевым словом def, затем имя_функции(параметры):. Оператор return возвращает результат работы функции.",sections:[{heading:"Как создать и вызвать функцию",text:"Объявление функции не запускает её сразу — оно лишь учит компьютер новому действию. Чтобы код сработал, функцию нужно вызвать по имени со скобками.",codeExample:{title:"Функция сложения двух чисел",code:`def add(a, b):
    return a + b

result = add(10, 25)
print("Результат:", result) # 35`,explanation:"Параметры a и b принимают числа 10 и 25, а return возвращает их сумму 35."}}],tips:["Если функция ничего явно не возвращает через return, она автоматически возвращает значение None."]},exercise:{task:`1. Напишите функцию square(x), которая принимает одно число x и возвращает его квадрат (x * x или x ** 2).
2. Вызовите функцию для числа 6 и выведите результат через print(square(6)). В консоли должно появиться 36.`,requirements:["Объявить функцию def square(x):","Использовать return для возврата x * x","Вывести print(square(6)) (должно быть 36)"],starterCode:`# 1. Объяви функцию square(x):

# 2. Вызови её для числа 6 и выведи результат:
`,hint:`def square(x):
    return x * x

print(square(6))`,solution:`def square(x):
    return x * x

print(square(6))`,tests:[{inputs:[],expected:"36"}],codeCheck:o=>/\bdef\s+square\s*\(/.test(o)?/\breturn\b/.test(o)?null:{passed:!1,message:"Функция должна возвращать результат через return."}:{passed:!1,message:"Объяви функцию square: def square(x):"},testCode:`assert callable(square), "Функция square должна быть объявлена"
assert square(3) == 9, "square(3) должна возвращать 9"
assert square(10) == 100, "square(10) должна возвращать 100"`,validate:(o,f)=>!o.includes("def")||!o.includes("return")?{passed:!1,message:"Функция должна быть объявлена через def и возвращать значение через return."}:f.trim()==="36"||f.includes("36")?{passed:!0,message:"Великолепно! Ты создал свою первую функцию в Python! 🎯"}:{passed:!1,message:"Ожидался вывод: 36"}}}]},{id:"module_tkinter",title:"9. Графические приложения и API",description:"Создание оконных приложений, музыкальных инструментов и программ, которые получают данные и изображения из интернета",icon:"AppWindow",color:"#5636E0",lessons:Cx}];function Dx(o){for(const f of _r)for(const m of f.lessons)if(m.id===o)return m;return null}function gc(){const o=[];for(const f of _r)for(const m of f.lessons)o.push(m);return o}/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ox=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Mx=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(f,m,d)=>d?d.toUpperCase():m.toLowerCase()),eg=o=>{const f=Mx(o);return f.charAt(0).toUpperCase()+f.slice(1)},mg=(...o)=>o.filter((f,m,d)=>!!f&&f.trim()!==""&&d.indexOf(f)===m).join(" ").trim(),Bx=o=>{for(const f in o)if(f.startsWith("aria-")||f==="role"||f==="title")return!0};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var zx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lx=te.forwardRef(({color:o="currentColor",size:f=24,strokeWidth:m=2,absoluteStrokeWidth:d,className:N="",children:L,iconNode:I,...v},R)=>te.createElement("svg",{ref:R,...zx,width:f,height:f,stroke:o,strokeWidth:d?Number(m)*24/Number(f):m,className:mg("lucide",N),...!L&&!Bx(v)&&{"aria-hidden":"true"},...v},[...I.map(([ae,J])=>te.createElement(ae,J)),...Array.isArray(L)?L:[L]]));/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=(o,f)=>{const m=te.forwardRef(({className:d,...N},L)=>te.createElement(Lx,{ref:L,iconNode:f,className:mg(`lucide-${Ox(eg(o))}`,`lucide-${o}`,d),...N}));return m.displayName=eg(o),m};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fx=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}],["path",{d:"M10 4v4",key:"pp8u80"}],["path",{d:"M2 8h20",key:"d11cs7"}],["path",{d:"M6 4v4",key:"1svtjw"}]],gg=be("app-window",Fx);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rx=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],wr=be("arrow-left",Rx);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qx=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],tg=be("arrow-right",qx);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ux=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Tr=be("book-open",Ux);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hx=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],Gx=be("box",Hx);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vx=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]],Yx=be("calculator",Vx);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qx=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Vi=be("check",Qx);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xx=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Zx=be("chevron-down",Xx);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kx=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],Jx=be("circle-alert",Kx);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ix=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Gl=be("circle-check",Ix);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=[["path",{d:"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z",key:"kmsa83"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Px=be("circle-play",$x);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"M12 8v8",key:"napkw2"}]],ey=be("circle-plus",Wx);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],hg=be("circle-question-mark",ty);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ny=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],ng=be("circle-x",ny);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ay=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],_a=be("code-xml",ay);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Sr=be("copy",ly);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}],["path",{d:"m9 10-5 5 5 5",key:"1kshq7"}]],cc=be("corner-down-left",iy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]],ry=be("cpu",sy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],uy=be("download",oy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=[["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z",key:"1mlx9k"}]],dy=be("file-code",cy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fy=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],ag=be("file-text",fy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const py=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]],hc=be("folder-open",py);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const my=[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]],gy=be("git-branch",my);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=[["line",{x1:"4",x2:"20",y1:"9",y2:"9",key:"4lhtct"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15",key:"vyu0kd"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21",key:"1ggp8o"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21",key:"weycgp"}]],xy=be("hash",hy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yy=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],by=be("info",yy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wy=[["path",{d:"M10 8h.01",key:"1r9ogq"}],["path",{d:"M12 12h.01",key:"1mp3jc"}],["path",{d:"M14 8h.01",key:"1primd"}],["path",{d:"M16 12h.01",key:"1l6xoz"}],["path",{d:"M18 8h.01",key:"emo2bl"}],["path",{d:"M6 8h.01",key:"x9i8wu"}],["path",{d:"M7 16h10",key:"wp8him"}],["path",{d:"M8 12h.01",key:"czm47f"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}]],vy=be("keyboard",wy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _y=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],ky=be("layers",_y);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ey=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],Ty=be("lightbulb",Ey);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sy=[["path",{d:"M2 5h20",key:"1fs1ex"}],["path",{d:"M6 12h12",key:"8npq4p"}],["path",{d:"M9 19h6",key:"456am0"}]],Ny=be("list-filter",Sy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ay=[["path",{d:"M11 5h10",key:"1cz7ny"}],["path",{d:"M11 12h10",key:"1438ji"}],["path",{d:"M11 19h10",key:"11t30w"}],["path",{d:"M4 4h1v5",key:"10yrso"}],["path",{d:"M4 9h2",key:"r1h2o0"}],["path",{d:"M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02",key:"xtkcd5"}]],jy=be("list-ordered",Ay);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cy=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],Dy=be("mail",Cy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oy=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}]],My=be("message-square",Oy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const By=[["path",{d:"M14 4.1 12 6",key:"ita8i4"}],["path",{d:"m5.1 8-2.9-.8",key:"1go3kf"}],["path",{d:"m6 12-1.9 2",key:"mnht97"}],["path",{d:"M7.2 2.2 8 5.1",key:"1cfko1"}],["path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",key:"s0h3yz"}]],zy=be("mouse-pointer-click",By);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=[["path",{d:"M9 18V5l12-2v13",key:"1jmyc2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]],Fy=be("music",Ly);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ry=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],qy=be("package",Ry);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uy=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M9 21V9",key:"1oto5p"}]],Hy=be("panels-top-left",Uy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gy=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],Yi=be("play",Gy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vy=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],lg=be("plus",Vy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yy=[["path",{d:"m17 2 4 4-4 4",key:"nntrym"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14",key:"84bu3i"}],["path",{d:"m7 22-4-4 4-4",key:"1wqhfi"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3",key:"1rx37r"}]],Qy=be("repeat",Yy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],xc=be("rotate-ccw",Xy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Vl=be("search",Zy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ky=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],kr=be("sparkles",Ky);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],yc=be("square",Jy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iy=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],rc=be("target",Iy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $y=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],Qi=be("terminal",$y);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],Xi=be("trash-2",Py);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wy=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],dc=be("triangle-alert",Wy);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e1=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978",key:"1n3hpd"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978",key:"rfe1zi"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18",key:"7xy6bh"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",key:"1mhfuq"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6",key:"tex48p"}]],xg=be("trophy",e1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],n1=be("upload",t1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a1=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],l1=be("volume-2",a1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i1=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],s1=be("volume-x",i1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],fc=be("x",r1);let Hl=null,Yn=!0;function Zi(){if(typeof window>"u")return null;if(!Hl){const o=window.AudioContext||window.webkitAudioContext;o&&(Hl=new o)}return Hl&&Hl.state==="suspended"&&Hl.resume(),Hl}function o1(o){return Yn=!Yn,Yn}function u1(){return Yn}function Vn(){if(Yn)try{const o=Zi();if(!o)return;const f=o.createOscillator(),m=o.createGain();f.type="sine",f.frequency.setValueAtTime(700,o.currentTime),f.frequency.exponentialRampToValueAtTime(280,o.currentTime+.05),m.gain.setValueAtTime(.07,o.currentTime),m.gain.exponentialRampToValueAtTime(.001,o.currentTime+.05),f.connect(m),m.connect(o.destination),f.start(),f.stop(o.currentTime+.05)}catch{}}function oc(){if(Yn)try{const o=Zi();if(!o)return;const f=o.createOscillator(),m=o.createGain();f.type="sawtooth",f.frequency.setValueAtTime(160,o.currentTime),f.frequency.exponentialRampToValueAtTime(50,o.currentTime+.25),m.gain.setValueAtTime(.2,o.currentTime),m.gain.exponentialRampToValueAtTime(.001,o.currentTime+.25),f.connect(m),m.connect(o.destination),f.start(),f.stop(o.currentTime+.25)}catch{}}function vr(){if(Yn)try{const o=Zi();if(!o)return;[523.25,659.25,783.99,1046.5].forEach((m,d)=>{const N=o.currentTime+d*.09,L=o.createOscillator(),I=o.createGain();L.type="triangle",L.frequency.setValueAtTime(m,N),I.gain.setValueAtTime(.14,N),I.gain.exponentialRampToValueAtTime(.001,N+.45),L.connect(I),I.connect(o.destination),L.start(N),L.stop(N+.45)})}catch{}}function kn(){if(Yn)try{const o=Zi();if(!o)return;const f=o.createOscillator(),m=o.createGain();f.type="sine";const d=o.currentTime;f.frequency.setValueAtTime(800,d),f.frequency.exponentialRampToValueAtTime(1400,d+.04),m.gain.setValueAtTime(.15,d),m.gain.exponentialRampToValueAtTime(.001,d+.05),f.connect(m),m.connect(o.destination),f.start(d),f.stop(d+.05)}catch{}}function c1(o,f=1){if(!Yn)return;const m=Math.max(0,Math.min(1,f));if(!(m<=0))try{const d=Zi();if(!d)return;const N=d.currentTime,L=o.toLowerCase(),I=(v,R,ae,J,T=0)=>{const A=Math.max(1,Math.floor(d.sampleRate*v)),de=d.createBuffer(1,A,d.sampleRate),me=de.getChannelData(0);for(let j=0;j<A;j++)me[j]=Math.random()*2-1;const y=d.createBufferSource();y.buffer=de;const z=d.createBiquadFilter();z.type=R,z.frequency.setValueAtTime(ae,N+T);const ee=d.createGain();ee.gain.setValueAtTime(J*m,N+T),ee.gain.exponentialRampToValueAtTime(.001,N+T+v),y.connect(z),z.connect(ee),ee.connect(d.destination),y.start(N+T),y.stop(N+T+v)};if(L.includes("kick")){const v=d.createOscillator(),R=d.createGain();v.type="sine",v.frequency.setValueAtTime(150,N),v.frequency.exponentialRampToValueAtTime(42,N+.16),R.gain.setValueAtTime(.45*m,N),R.gain.exponentialRampToValueAtTime(.001,N+.18),v.connect(R),R.connect(d.destination),v.start(N),v.stop(N+.18)}else if(L.includes("snare")){I(.14,"highpass",1e3,.25);const v=d.createOscillator(),R=d.createGain();v.type="triangle",v.frequency.setValueAtTime(190,N),v.frequency.exponentialRampToValueAtTime(90,N+.08),R.gain.setValueAtTime(.22*m,N),R.gain.exponentialRampToValueAtTime(.001,N+.09),v.connect(R),R.connect(d.destination),v.start(N),v.stop(N+.09)}else if(L.includes("hat"))I(.06,"highpass",6500,.18);else if(L.includes("clap"))I(.03,"bandpass",1800,.22,0),I(.03,"bandpass",1800,.22,.012),I(.12,"bandpass",1600,.26,.024);else if(L.includes("tom")){const v=d.createOscillator(),R=d.createGain();v.type="sine",v.frequency.setValueAtTime(210,N),v.frequency.exponentialRampToValueAtTime(85,N+.18),R.gain.setValueAtTime(.35*m,N),R.gain.exponentialRampToValueAtTime(.001,N+.19),v.connect(R),R.connect(d.destination),v.start(N),v.stop(N+.19)}else if(L.includes("crash"))I(.45,"highpass",4200,.22);else if(L.includes("perc")){const v=d.createOscillator(),R=d.createGain();v.type="triangle",v.frequency.setValueAtTime(760,N),v.frequency.exponentialRampToValueAtTime(480,N+.07),R.gain.setValueAtTime(.24*m,N),R.gain.exponentialRampToValueAtTime(.001,N+.08),v.connect(R),R.connect(d.destination),v.start(N),v.stop(N+.08)}else if(L.includes("bass")){const v=d.createOscillator(),R=d.createBiquadFilter(),ae=d.createGain();v.type="sawtooth",v.frequency.setValueAtTime(110,N),v.frequency.exponentialRampToValueAtTime(55,N+.22),R.type="lowpass",R.frequency.setValueAtTime(480,N),ae.gain.setValueAtTime(.3*m,N),ae.gain.exponentialRampToValueAtTime(.001,N+.24),v.connect(R),R.connect(ae),ae.connect(d.destination),v.start(N),v.stop(N+.24)}else if(L.includes("cowbell")){const v=d.createBiquadFilter();v.type="bandpass",v.frequency.setValueAtTime(750,N);const R=d.createGain();R.gain.setValueAtTime(.22*m,N),R.gain.exponentialRampToValueAtTime(.001,N+.16),v.connect(R),R.connect(d.destination),[540,800].forEach(ae=>{const J=d.createOscillator();J.type="square",J.frequency.setValueAtTime(ae,N),J.connect(v),J.start(N),J.stop(N+.16)})}else{const v=d.createOscillator(),R=d.createGain();v.type="sine",v.frequency.setValueAtTime(440,N),v.frequency.exponentialRampToValueAtTime(220,N+.1),R.gain.setValueAtTime(.25*m,N),R.gain.exponentialRampToValueAtTime(.001,N+.11),v.connect(R),R.connect(d.destination),v.start(N),v.stop(N+.11)}}catch{}}const d1=({currentTab:o,onSelectTab:f,solvedCount:m,totalCount:d,soundEnabled:N,onToggleSound:L,onResetProgress:I})=>s.jsx("nav",{className:"bg-white border-b border-[#E3E3E9] sticky top-0 z-40 px-3 md:px-6 py-3 font-mono select-none",children:s.jsxs("div",{className:"max-w-[1360px] mx-auto flex items-center justify-between gap-4 flex-wrap",children:[s.jsxs("div",{onClick:()=>{kn(),f("lessons")},className:"flex items-center gap-3 cursor-pointer group",children:[s.jsx("div",{className:"w-9 h-9 rounded-xl bg-gradient-to-br from-[#0A54C4] via-[#5636E0] to-[#F5A800] p-0.5 shadow-xs",children:s.jsx("div",{className:"w-full h-full bg-[#12121A] rounded-[10px] flex items-center justify-center",children:s.jsx(Qi,{className:"w-4 h-4 text-[#4FF0A7] group-hover:scale-110 transition-transform"})})}),s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center gap-1.5",children:[s.jsx("span",{className:"text-[16px] font-black tracking-tight text-[#0B0B0F]",children:"Python"}),s.jsx("span",{className:"text-[16px] font-black tracking-tight text-[#0A54C4]",children:"Станция"})]}),s.jsx("div",{className:"text-[10px] font-bold text-[#63636E] uppercase tracking-wider",children:"Курс и Справочник"})]})]}),s.jsxs("div",{className:"flex items-center gap-1 bg-[#F1F1F4] p-1 rounded-xl border border-[#E3E3E9]",children:[s.jsxs("button",{onClick:()=>{kn(),f("lessons")},className:`px-3.5 py-1.5 rounded-lg text-[12px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${o==="lessons"?"bg-white text-[#0B0B0F] shadow-xs":"text-[#63636E] hover:text-[#0B0B0F]"}`,children:[s.jsx(Tr,{className:"w-3.5 h-3.5 text-[#0A54C4]"}),s.jsx("span",{children:"Уроки"})]}),s.jsxs("button",{onClick:()=>{kn(),f("handbook")},className:`px-3.5 py-1.5 rounded-lg text-[12px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${o==="handbook"?"bg-white text-[#0B0B0F] shadow-xs":"text-[#63636E] hover:text-[#0B0B0F]"}`,children:[s.jsx(Vl,{className:"w-3.5 h-3.5 text-[#B0700C]"}),s.jsx("span",{children:"Справочник функций"})]}),s.jsxs("button",{onClick:()=>{kn(),f("sandbox")},className:`px-3.5 py-1.5 rounded-lg text-[12px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${o==="sandbox"?"bg-white text-[#0B0B0F] shadow-xs":"text-[#63636E] hover:text-[#0B0B0F]"}`,children:[s.jsx(_a,{className:"w-3.5 h-3.5 text-[#0A7A50]"}),s.jsx("span",{children:"Песочница"})]})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsxs("div",{className:"hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F1F1F4] border border-[#E3E3E9] text-[11.5px] font-bold text-[#63636E]",children:[s.jsx(xg,{className:"w-3.5 h-3.5 text-[#F5A800]"}),s.jsxs("span",{children:["Пройдено: ",s.jsxs("strong",{className:"text-[#0B0B0F]",children:[m,"/",d]})]})]}),s.jsx("button",{onClick:L,className:"p-2 rounded-xl bg-[#F1F1F4] hover:bg-[#E3E3E9] text-[#63636E] hover:text-[#0B0B0F] transition-colors cursor-pointer",title:N?"Выключить звук":"Включить звук",children:N?s.jsx(l1,{className:"w-4 h-4 text-[#0A7A50]"}):s.jsx(s1,{className:"w-4 h-4"})}),s.jsx("button",{onClick:I,className:"p-2 rounded-xl bg-[#F1F1F4] hover:bg-[#E3E3E9] text-[#63636E] hover:text-[#D4126C] transition-colors cursor-pointer",title:"Сбросить прогресс",children:s.jsx(xc,{className:"w-4 h-4"})})]})]})}),f1={Terminal:Qi,Layers:ky,Box:Gx,RotateCcw:xc,Cpu:ry,Keyboard:vy,Hash:xy,Calculator:Yx,GitBranch:gy,ListFilter:Ny,ListOrdered:jy,PlusCircle:ey,Repeat:Qy,PlayCircle:Px,Code2:_a,AppWindow:gg,Layout:Hy,MousePointerClick:zy,Music:Fy},p1=({solvedLessons:o,onSelectLesson:f,onOpenHandbook:m,onOpenSandbox:d})=>{const N=gc(),L=N.length,I=o.length,v=L>0?Math.round(I/L*100):0;return s.jsxs("div",{className:"max-w-[1360px] mx-auto p-3 md:p-6 space-y-6 font-mono select-none",children:[s.jsxs("div",{className:"bg-gradient-to-br from-[#0B0B14] via-[#161626] to-[#251A4A] text-white p-6 md:p-8 rounded-3xl border border-[#2C2C3A] shadow-lg relative overflow-hidden",children:[s.jsx("div",{className:"absolute top-0 right-0 w-96 h-96 bg-[#5636E0]/20 rounded-full blur-3xl pointer-events-none"}),s.jsx("div",{className:"absolute bottom-0 left-1/3 w-72 h-72 bg-[#0A54C4]/20 rounded-full blur-3xl pointer-events-none"}),s.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6",children:[s.jsxs("div",{className:"space-y-3 max-w-2xl",children:[s.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/90 text-[11px] font-bold tracking-wide backdrop-blur-xs",children:[s.jsx(kr,{className:"w-3.5 h-3.5 text-[#F5A800]"}),s.jsx("span",{children:"Интерактивная станция Python 3"})]}),s.jsx("h1",{className:"text-[24px] md:text-[32px] font-black tracking-tight leading-tight",children:"Практический курс Python с нуля"}),s.jsx("p",{className:"text-[13px] md:text-[14px] text-[#A0A0B2] leading-relaxed",children:"Теория с живыми примерами и мгновенная проверка кода в браузере. Выполняй задания, получай подсказки и изучай встроенные функции."}),s.jsxs("div",{className:"flex items-center gap-3 pt-2 flex-wrap",children:[s.jsxs("button",{onClick:()=>{kn();const R=N.find(ae=>!o.includes(ae.id))||N[0];R&&f(R.id)},className:"px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0A54C4] to-[#0A7A50] text-white font-black text-[13px] flex items-center gap-2 hover:brightness-110 active:scale-98 transition-all cursor-pointer shadow-md",children:[s.jsx(Yi,{className:"w-4 h-4 fill-white"}),s.jsx("span",{children:I===0?"Начать первый урок":"Продолжить обучение"})]}),s.jsxs("button",{onClick:()=>{kn(),m()},className:"px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-[13px] flex items-center gap-2 transition-all cursor-pointer border border-white/10",children:[s.jsx(Vl,{className:"w-4 h-4 text-[#F5A800]"}),s.jsx("span",{children:"Поиск по функциям"})]}),s.jsxs("button",{onClick:()=>{kn(),d()},className:"px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-[13px] flex items-center gap-2 transition-all cursor-pointer border border-white/10",children:[s.jsx(_a,{className:"w-4 h-4 text-[#4FF0A7]"}),s.jsx("span",{children:"Песочница Python"})]})]})]}),s.jsxs("div",{className:"w-full md:w-72 bg-white/10 backdrop-blur-md border border-white/15 p-5 rounded-2xl space-y-3.5",children:[s.jsxs("div",{className:"flex items-center justify-between text-[12px] font-bold",children:[s.jsxs("span",{className:"flex items-center gap-1.5 text-white/90",children:[s.jsx(xg,{className:"w-4 h-4 text-[#F5A800]"}),s.jsx("span",{children:"Твой прогресс"})]}),s.jsxs("span",{className:"text-[#4FF0A7] font-black",children:[v,"%"]})]}),s.jsx("div",{className:"w-full h-2.5 bg-black/40 rounded-full overflow-hidden",children:s.jsx("div",{className:"h-full bg-gradient-to-r from-[#0A54C4] to-[#4FF0A7] transition-all duration-500 rounded-full",style:{width:`${v}%`}})}),s.jsxs("div",{className:"text-[11.5px] text-white/70 flex items-center justify-between",children:[s.jsx("span",{children:"Решено заданий:"}),s.jsxs("strong",{className:"text-white",children:[I," из ",L]})]})]})]})]}),s.jsxs("div",{className:"space-y-6",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsx("h2",{className:"text-[20px] font-black text-[#0B0B0F]",children:"Программа уроков"}),s.jsxs("span",{className:"text-[12px] font-bold text-[#63636E]",children:[_r.length," модулей · ",L," уроков с проверкой"]})]}),s.jsx("div",{className:"space-y-5",children:_r.map((R,ae)=>{const J=R.lessons.filter(A=>o.includes(A.id)).length,T=J===R.lessons.length;return s.jsxs("div",{className:"bg-white border-[1.5px] border-[#E3E3E9] rounded-2xl p-5 md:p-6 shadow-xs space-y-4",children:[s.jsxs("div",{className:"flex items-center justify-between gap-3 flex-wrap border-b border-[#E3E3E9] pb-3.5",children:[s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx("div",{className:"w-10 h-10 rounded-xl text-white flex items-center justify-center font-black text-[15px] shadow-xs",style:{backgroundColor:R.color},children:ae+1}),s.jsxs("div",{children:[s.jsx("h3",{className:"text-[17px] font-black text-[#0B0B0F]",children:R.title}),s.jsx("p",{className:"text-[12px] text-[#63636E]",children:R.description})]})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsxs("span",{className:"text-[11.5px] font-bold text-[#63636E] bg-[#F1F1F4] px-3 py-1 rounded-lg",children:[J," / ",R.lessons.length," пройдено"]}),T&&s.jsxs("span",{className:"text-[11.5px] font-extrabold text-[#0A7A50] bg-[#0A7A50]/15 px-2.5 py-1 rounded-lg flex items-center gap-1",children:[s.jsx(Gl,{className:"w-3.5 h-3.5"}),"Завершен"]})]})]}),s.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3",children:R.lessons.map(A=>{const de=o.includes(A.id),me=f1[A.icon]||_a;return s.jsxs("div",{onClick:()=>{kn(),f(A.id)},className:`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between group ${de?"bg-[#F7FBF8] border-[#0A7A50]/30 hover:border-[#0A7A50]":"bg-[#F7F7FA] border-[#E3E3E9] hover:bg-white hover:border-[#0A54C4] hover:shadow-xs"}`,children:[s.jsxs("div",{className:"space-y-2.5",children:[s.jsxs("div",{className:"flex items-start justify-between gap-2",children:[s.jsx("div",{className:"w-8 h-8 rounded-lg bg-white border border-[#E3E3E9] flex items-center justify-center group-hover:border-[#0A54C4] transition-colors shadow-2xs",children:s.jsx(me,{className:"w-4 h-4 text-[#0A54C4]"})}),de?s.jsxs("span",{className:"flex items-center gap-1 text-[11px] font-extrabold text-[#0A7A50] bg-[#0A7A50]/15 px-2 py-0.5 rounded-md",children:[s.jsx(Gl,{className:"w-3 h-3"}),"Решено"]}):s.jsx("span",{className:"text-[10.5px] font-bold text-[#63636E] bg-[#E3E3E9]/60 px-2 py-0.5 rounded-md",children:"Новое"})]}),s.jsxs("div",{children:[s.jsx("h4",{className:"text-[14px] font-black text-[#0B0B0F] group-hover:text-[#0A54C4] transition-colors",children:A.title}),s.jsx("p",{className:"text-[12px] text-[#63636E] leading-relaxed mt-1 line-clamp-2",children:A.shortDesc})]})]}),s.jsx("div",{className:"pt-3 mt-3 border-t border-[#E3E3E9]/80 flex items-center justify-between text-[11.5px] font-bold text-[#0A54C4] group-hover:underline",children:s.jsx("span",{children:de?"Повторить урок →":"Открыть урок →"})})]},A.id)})})]},R.id)})})]})]})};var bc={};(function o(f,m,d,N){var L=!!(f.Worker&&f.Blob&&f.Promise&&f.OffscreenCanvas&&f.OffscreenCanvasRenderingContext2D&&f.HTMLCanvasElement&&f.HTMLCanvasElement.prototype.transferControlToOffscreen&&f.URL&&f.URL.createObjectURL),I=typeof Path2D=="function"&&typeof DOMMatrix=="function",v=(function(){if(!f.OffscreenCanvas)return!1;try{var _=new OffscreenCanvas(1,1),h=_.getContext("2d");h.fillRect(0,0,1,1);var U=_.transferToImageBitmap();h.createPattern(U,"no-repeat")}catch{return!1}return!0})();function R(){}function ae(_){var h=m.exports.Promise,U=h!==void 0?h:f.Promise;return typeof U=="function"?new U(_):(_(R,R),null)}var J=(function(_,h){return{transform:function(U){if(_)return U;if(h.has(U))return h.get(U);var le=new OffscreenCanvas(U.width,U.height),u=le.getContext("2d");return u.drawImage(U,0,0),h.set(U,le),le},clear:function(){h.clear()}}})(v,new Map),T=(function(){var _=Math.floor(16.666666666666668),h,U,le={},u=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(h=function(x){var C=Math.random();return le[C]=requestAnimationFrame(function S(Z){u===Z||u+_-1<Z?(u=Z,delete le[C],x()):le[C]=requestAnimationFrame(S)}),C},U=function(x){le[x]&&cancelAnimationFrame(le[x])}):(h=function(x){return setTimeout(x,_)},U=function(x){return clearTimeout(x)}),{frame:h,cancel:U}})(),A=(function(){var _,h,U={};function le(u){function x(C,S){u.postMessage({options:C||{},callback:S})}u.init=function(S){var Z=S.transferControlToOffscreen();u.postMessage({canvas:Z},[Z])},u.fire=function(S,Z,W){if(h)return x(S,null),h;var P=Math.random().toString(36).slice(2);return h=ae(function(Y){function Q(oe){oe.data.callback===P&&(delete U[P],u.removeEventListener("message",Q),h=null,J.clear(),W(),Y())}u.addEventListener("message",Q),x(S,P),U[P]=Q.bind(null,{data:{callback:P}})}),h},u.reset=function(){u.postMessage({reset:!0});for(var S in U)U[S](),delete U[S]}}return function(){if(_)return _;if(!d&&L){var u=["var CONFETTI, SIZE = {}, module = {};","("+o.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{_=new Worker(URL.createObjectURL(new Blob([u])))}catch(x){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",x),null}le(_)}return _}})(),de={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function me(_,h){return h?h(_):_}function y(_){return _!=null}function z(_,h,U){return me(_&&y(_[h])?_[h]:de[h],U)}function ee(_){return _<0?0:Math.floor(_)}function j(_,h){return Math.floor(Math.random()*(h-_))+_}function b(_){return parseInt(_,16)}function q(_){return _.map(B)}function B(_){var h=String(_).replace(/[^0-9a-f]/gi,"");return h.length<6&&(h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2]),{r:b(h.substring(0,2)),g:b(h.substring(2,4)),b:b(h.substring(4,6))}}function F(_){var h=z(_,"origin",Object);return h.x=z(h,"x",Number),h.y=z(h,"y",Number),h}function G(_){_.width=document.documentElement.clientWidth,_.height=document.documentElement.clientHeight}function ne(_){var h=_.getBoundingClientRect();_.width=h.width,_.height=h.height}function X(_){var h=document.createElement("canvas");return h.style.position="fixed",h.style.top="0px",h.style.left="0px",h.style.pointerEvents="none",h.style.zIndex=_,h}function xe(_,h,U,le,u,x,C,S,Z){_.save(),_.translate(h,U),_.rotate(x),_.scale(le,u),_.arc(0,0,1,C,S,Z),_.restore()}function ke(_){var h=_.angle*(Math.PI/180),U=_.spread*(Math.PI/180);return{x:_.x,y:_.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:_.startVelocity*.5+Math.random()*_.startVelocity,angle2D:-h+(.5*U-Math.random()*U),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:_.color,shape:_.shape,tick:0,totalTicks:_.ticks,decay:_.decay,drift:_.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:_.gravity*3,ovalScalar:.6,scalar:_.scalar,flat:_.flat}}function Ce(_,h){h.x+=Math.cos(h.angle2D)*h.velocity+h.drift,h.y+=Math.sin(h.angle2D)*h.velocity+h.gravity,h.velocity*=h.decay,h.flat?(h.wobble=0,h.wobbleX=h.x+10*h.scalar,h.wobbleY=h.y+10*h.scalar,h.tiltSin=0,h.tiltCos=0,h.random=1):(h.wobble+=h.wobbleSpeed,h.wobbleX=h.x+10*h.scalar*Math.cos(h.wobble),h.wobbleY=h.y+10*h.scalar*Math.sin(h.wobble),h.tiltAngle+=.1,h.tiltSin=Math.sin(h.tiltAngle),h.tiltCos=Math.cos(h.tiltAngle),h.random=Math.random()+2);var U=h.tick++/h.totalTicks,le=h.x+h.random*h.tiltCos,u=h.y+h.random*h.tiltSin,x=h.wobbleX+h.random*h.tiltCos,C=h.wobbleY+h.random*h.tiltSin;if(_.fillStyle="rgba("+h.color.r+", "+h.color.g+", "+h.color.b+", "+(1-U)+")",_.beginPath(),I&&h.shape.type==="path"&&typeof h.shape.path=="string"&&Array.isArray(h.shape.matrix))_.fill(fe(h.shape.path,h.shape.matrix,h.x,h.y,Math.abs(x-le)*.1,Math.abs(C-u)*.1,Math.PI/10*h.wobble));else if(h.shape.type==="bitmap"){var S=Math.PI/10*h.wobble,Z=Math.abs(x-le)*.1,W=Math.abs(C-u)*.1,P=h.shape.bitmap.width*h.scalar,Y=h.shape.bitmap.height*h.scalar,Q=new DOMMatrix([Math.cos(S)*Z,Math.sin(S)*Z,-Math.sin(S)*W,Math.cos(S)*W,h.x,h.y]);Q.multiplySelf(new DOMMatrix(h.shape.matrix));var oe=_.createPattern(J.transform(h.shape.bitmap),"no-repeat");oe.setTransform(Q),_.globalAlpha=1-U,_.fillStyle=oe,_.fillRect(h.x-P/2,h.y-Y/2,P,Y),_.globalAlpha=1}else if(h.shape==="circle")_.ellipse?_.ellipse(h.x,h.y,Math.abs(x-le)*h.ovalScalar,Math.abs(C-u)*h.ovalScalar,Math.PI/10*h.wobble,0,2*Math.PI):xe(_,h.x,h.y,Math.abs(x-le)*h.ovalScalar,Math.abs(C-u)*h.ovalScalar,Math.PI/10*h.wobble,0,2*Math.PI);else if(h.shape==="star")for(var ge=Math.PI/2*3,Te=4*h.scalar,Se=8*h.scalar,Ee=h.x,ve=h.y,Ve=5,lt=Math.PI/Ve;Ve--;)Ee=h.x+Math.cos(ge)*Se,ve=h.y+Math.sin(ge)*Se,_.lineTo(Ee,ve),ge+=lt,Ee=h.x+Math.cos(ge)*Te,ve=h.y+Math.sin(ge)*Te,_.lineTo(Ee,ve),ge+=lt;else _.moveTo(Math.floor(h.x),Math.floor(h.y)),_.lineTo(Math.floor(h.wobbleX),Math.floor(u)),_.lineTo(Math.floor(x),Math.floor(C)),_.lineTo(Math.floor(le),Math.floor(h.wobbleY));return _.closePath(),_.fill(),h.tick<h.totalTicks}function Je(_,h,U,le,u){var x=h.slice(),C=_.getContext("2d"),S,Z,W=ae(function(P){function Y(){S=Z=null,C.clearRect(0,0,le.width,le.height),J.clear(),u(),P()}function Q(){d&&!(le.width===N.width&&le.height===N.height)&&(le.width=_.width=N.width,le.height=_.height=N.height),!le.width&&!le.height&&(U(_),le.width=_.width,le.height=_.height),C.clearRect(0,0,le.width,le.height),x=x.filter(function(oe){return Ce(C,oe)}),x.length?S=T.frame(Q):Y()}S=T.frame(Q),Z=Y});return{addFettis:function(P){return x=x.concat(P),W},canvas:_,promise:W,reset:function(){S&&T.cancel(S),Z&&Z()}}}function Re(_,h){var U=!_,le=!!z(h||{},"resize"),u=!1,x=z(h,"disableForReducedMotion",Boolean),C=L&&!!z(h||{},"useWorker"),S=C?A():null,Z=U?G:ne,W=_&&S?!!_.__confetti_initialized:!1,P=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,Y;function Q(ge,Te,Se){for(var Ee=z(ge,"particleCount",ee),ve=z(ge,"angle",Number),Ve=z(ge,"spread",Number),lt=z(ge,"startVelocity",Number),Ct=z(ge,"decay",Number),En=z(ge,"gravity",Number),Qn=z(ge,"drift",Number),nn=z(ge,"colors",q),Xn=z(ge,"ticks",Number),Tn=z(ge,"shapes"),ka=z(ge,"scalar"),Sn=!!z(ge,"flat"),Et=F(ge),Nn=Ee,cn=[],Ea=_.width*Et.x,Ta=_.height*Et.y;Nn--;)cn.push(ke({x:Ea,y:Ta,angle:ve,spread:Ve,startVelocity:lt,color:nn[Nn%nn.length],shape:Tn[j(0,Tn.length)],ticks:Xn,decay:Ct,gravity:En,drift:Qn,scalar:ka,flat:Sn}));return Y?Y.addFettis(cn):(Y=Je(_,cn,Z,Te,Se),Y.promise)}function oe(ge){var Te=x||z(ge,"disableForReducedMotion",Boolean),Se=z(ge,"zIndex",Number);if(Te&&P)return ae(function(lt){lt()});U&&Y?_=Y.canvas:U&&!_&&(_=X(Se),document.body.appendChild(_)),le&&!W&&Z(_);var Ee={width:_.width,height:_.height};S&&!W&&S.init(_),W=!0,S&&(_.__confetti_initialized=!0);function ve(){if(S){var lt={getBoundingClientRect:function(){if(!U)return _.getBoundingClientRect()}};Z(lt),S.postMessage({resize:{width:lt.width,height:lt.height}});return}Ee.width=Ee.height=null}function Ve(){Y=null,le&&(u=!1,f.removeEventListener("resize",ve)),U&&_&&(document.body.contains(_)&&document.body.removeChild(_),_=null,W=!1)}return le&&!u&&(u=!0,f.addEventListener("resize",ve,!1)),S?S.fire(ge,Ee,Ve):Q(ge,Ee,Ve)}return oe.reset=function(){S&&S.reset(),Y&&Y.reset()},oe}var Oe;function $(){return Oe||(Oe=Re(null,{useWorker:!0,resize:!0})),Oe}function fe(_,h,U,le,u,x,C){var S=new Path2D(_),Z=new Path2D;Z.addPath(S,new DOMMatrix(h));var W=new Path2D;return W.addPath(Z,new DOMMatrix([Math.cos(C)*u,Math.sin(C)*u,-Math.sin(C)*x,Math.cos(C)*x,U,le])),W}function se(_){if(!I)throw new Error("path confetti are not supported in this browser");var h,U;typeof _=="string"?h=_:(h=_.path,U=_.matrix);var le=new Path2D(h),u=document.createElement("canvas"),x=u.getContext("2d");if(!U){for(var C=1e3,S=C,Z=C,W=0,P=0,Y,Q,oe=0;oe<C;oe+=2)for(var ge=0;ge<C;ge+=2)x.isPointInPath(le,oe,ge,"nonzero")&&(S=Math.min(S,oe),Z=Math.min(Z,ge),W=Math.max(W,oe),P=Math.max(P,ge));Y=W-S,Q=P-Z;var Te=10,Se=Math.min(Te/Y,Te/Q);U=[Se,0,0,Se,-Math.round(Y/2+S)*Se,-Math.round(Q/2+Z)*Se]}return{type:"path",path:h,matrix:U}}function ye(_){var h,U=1,le="#000000",u='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof _=="string"?h=_:(h=_.text,U="scalar"in _?_.scalar:U,u="fontFamily"in _?_.fontFamily:u,le="color"in _?_.color:le);var x=10*U,C=""+x+"px "+u,S=new OffscreenCanvas(x,x),Z=S.getContext("2d");Z.font=C;var W=Z.measureText(h),P=Math.ceil(W.actualBoundingBoxRight+W.actualBoundingBoxLeft),Y=Math.ceil(W.actualBoundingBoxAscent+W.actualBoundingBoxDescent),Q=2,oe=W.actualBoundingBoxLeft+Q,ge=W.actualBoundingBoxAscent+Q;P+=Q+Q,Y+=Q+Q,S=new OffscreenCanvas(P,Y),Z=S.getContext("2d"),Z.font=C,Z.fillStyle=le,Z.fillText(h,oe,ge);var Te=1/U;return{type:"bitmap",bitmap:S.transferToImageBitmap(),matrix:[Te,0,0,Te,-P*Te/2,-Y*Te/2]}}m.exports=function(){return $().apply(this,arguments)},m.exports.reset=function(){$().reset()},m.exports.create=Re,m.exports.shapeFromPath=se,m.exports.shapeFromText=ye})((function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}})(),bc,!1);const m1=bc.exports;bc.exports.create;var uc={exports:{}},ig;function g1(){return ig||(ig=1,(function(o){var f=typeof window<"u"?window:typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope?self:{};/**
 * Prism: Lightweight, robust, elegant syntax highlighting
 *
 * @license MIT <https://opensource.org/licenses/MIT>
 * @author Lea Verou <https://lea.verou.me>
 * @namespace
 * @public
 */var m=(function(d){var N=/(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i,L=0,I={},v={manual:d.Prism&&d.Prism.manual,disableWorkerMessageHandler:d.Prism&&d.Prism.disableWorkerMessageHandler,util:{encode:function j(b){return b instanceof R?new R(b.type,j(b.content),b.alias):Array.isArray(b)?b.map(j):b.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\u00a0/g," ")},type:function(j){return Object.prototype.toString.call(j).slice(8,-1)},objId:function(j){return j.__id||Object.defineProperty(j,"__id",{value:++L}),j.__id},clone:function j(b,q){q=q||{};var B,F;switch(v.util.type(b)){case"Object":if(F=v.util.objId(b),q[F])return q[F];B={},q[F]=B;for(var G in b)b.hasOwnProperty(G)&&(B[G]=j(b[G],q));return B;case"Array":return F=v.util.objId(b),q[F]?q[F]:(B=[],q[F]=B,b.forEach(function(ne,X){B[X]=j(ne,q)}),B);default:return b}},getLanguage:function(j){for(;j;){var b=N.exec(j.className);if(b)return b[1].toLowerCase();j=j.parentElement}return"none"},setLanguage:function(j,b){j.className=j.className.replace(RegExp(N,"gi"),""),j.classList.add("language-"+b)},currentScript:function(){if(typeof document>"u")return null;if(document.currentScript&&document.currentScript.tagName==="SCRIPT")return document.currentScript;try{throw new Error}catch(B){var j=(/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(B.stack)||[])[1];if(j){var b=document.getElementsByTagName("script");for(var q in b)if(b[q].src==j)return b[q]}return null}},isActive:function(j,b,q){for(var B="no-"+b;j;){var F=j.classList;if(F.contains(b))return!0;if(F.contains(B))return!1;j=j.parentElement}return!!q}},languages:{plain:I,plaintext:I,text:I,txt:I,extend:function(j,b){var q=v.util.clone(v.languages[j]);for(var B in b)q[B]=b[B];return q},insertBefore:function(j,b,q,B){B=B||v.languages;var F=B[j],G={};for(var ne in F)if(F.hasOwnProperty(ne)){if(ne==b)for(var X in q)q.hasOwnProperty(X)&&(G[X]=q[X]);q.hasOwnProperty(ne)||(G[ne]=F[ne])}var xe=B[j];return B[j]=G,v.languages.DFS(v.languages,function(ke,Ce){Ce===xe&&ke!=j&&(this[ke]=G)}),G},DFS:function j(b,q,B,F){F=F||{};var G=v.util.objId;for(var ne in b)if(b.hasOwnProperty(ne)){q.call(b,ne,b[ne],B||ne);var X=b[ne],xe=v.util.type(X);xe==="Object"&&!F[G(X)]?(F[G(X)]=!0,j(X,q,null,F)):xe==="Array"&&!F[G(X)]&&(F[G(X)]=!0,j(X,q,ne,F))}}},plugins:{},highlightAll:function(j,b){v.highlightAllUnder(document,j,b)},highlightAllUnder:function(j,b,q){var B={callback:q,container:j,selector:'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code'};v.hooks.run("before-highlightall",B),B.elements=Array.prototype.slice.apply(B.container.querySelectorAll(B.selector)),v.hooks.run("before-all-elements-highlight",B);for(var F=0,G;G=B.elements[F++];)v.highlightElement(G,b===!0,B.callback)},highlightElement:function(j,b,q){var B=v.util.getLanguage(j),F=v.languages[B];v.util.setLanguage(j,B);var G=j.parentElement;G&&G.nodeName.toLowerCase()==="pre"&&v.util.setLanguage(G,B);var ne=j.textContent,X={element:j,language:B,grammar:F,code:ne};function xe(Ce){X.highlightedCode=Ce,v.hooks.run("before-insert",X),X.element.innerHTML=X.highlightedCode,v.hooks.run("after-highlight",X),v.hooks.run("complete",X),q&&q.call(X.element)}if(v.hooks.run("before-sanity-check",X),G=X.element.parentElement,G&&G.nodeName.toLowerCase()==="pre"&&!G.hasAttribute("tabindex")&&G.setAttribute("tabindex","0"),!X.code){v.hooks.run("complete",X),q&&q.call(X.element);return}if(v.hooks.run("before-highlight",X),!X.grammar){xe(v.util.encode(X.code));return}if(b&&d.Worker){var ke=new Worker(v.filename);ke.onmessage=function(Ce){xe(Ce.data)},ke.postMessage(JSON.stringify({language:X.language,code:X.code,immediateClose:!0}))}else xe(v.highlight(X.code,X.grammar,X.language))},highlight:function(j,b,q){var B={code:j,grammar:b,language:q};if(v.hooks.run("before-tokenize",B),!B.grammar)throw new Error('The language "'+B.language+'" has no grammar.');return B.tokens=v.tokenize(B.code,B.grammar),v.hooks.run("after-tokenize",B),R.stringify(v.util.encode(B.tokens),B.language)},tokenize:function(j,b){var q=b.rest;if(q){for(var B in q)b[B]=q[B];delete b.rest}var F=new T;return A(F,F.head,j),J(j,F,b,F.head,0),me(F)},hooks:{all:{},add:function(j,b){var q=v.hooks.all;q[j]=q[j]||[],q[j].push(b)},run:function(j,b){var q=v.hooks.all[j];if(!(!q||!q.length))for(var B=0,F;F=q[B++];)F(b)}},Token:R};d.Prism=v;function R(j,b,q,B){this.type=j,this.content=b,this.alias=q,this.length=(B||"").length|0}R.stringify=function j(b,q){if(typeof b=="string")return b;if(Array.isArray(b)){var B="";return b.forEach(function(xe){B+=j(xe,q)}),B}var F={type:b.type,content:j(b.content,q),tag:"span",classes:["token",b.type],attributes:{},language:q},G=b.alias;G&&(Array.isArray(G)?Array.prototype.push.apply(F.classes,G):F.classes.push(G)),v.hooks.run("wrap",F);var ne="";for(var X in F.attributes)ne+=" "+X+'="'+(F.attributes[X]||"").replace(/"/g,"&quot;")+'"';return"<"+F.tag+' class="'+F.classes.join(" ")+'"'+ne+">"+F.content+"</"+F.tag+">"};function ae(j,b,q,B){j.lastIndex=b;var F=j.exec(q);if(F&&B&&F[1]){var G=F[1].length;F.index+=G,F[0]=F[0].slice(G)}return F}function J(j,b,q,B,F,G){for(var ne in q)if(!(!q.hasOwnProperty(ne)||!q[ne])){var X=q[ne];X=Array.isArray(X)?X:[X];for(var xe=0;xe<X.length;++xe){if(G&&G.cause==ne+","+xe)return;var ke=X[xe],Ce=ke.inside,Je=!!ke.lookbehind,Re=!!ke.greedy,Oe=ke.alias;if(Re&&!ke.pattern.global){var $=ke.pattern.toString().match(/[imsuy]*$/)[0];ke.pattern=RegExp(ke.pattern.source,$+"g")}for(var fe=ke.pattern||ke,se=B.next,ye=F;se!==b.tail&&!(G&&ye>=G.reach);ye+=se.value.length,se=se.next){var _=se.value;if(b.length>j.length)return;if(!(_ instanceof R)){var h=1,U;if(Re){if(U=ae(fe,ye,j,Je),!U||U.index>=j.length)break;var C=U.index,le=U.index+U[0].length,u=ye;for(u+=se.value.length;C>=u;)se=se.next,u+=se.value.length;if(u-=se.value.length,ye=u,se.value instanceof R)continue;for(var x=se;x!==b.tail&&(u<le||typeof x.value=="string");x=x.next)h++,u+=x.value.length;h--,_=j.slice(ye,u),U.index-=ye}else if(U=ae(fe,0,_,Je),!U)continue;var C=U.index,S=U[0],Z=_.slice(0,C),W=_.slice(C+S.length),P=ye+_.length;G&&P>G.reach&&(G.reach=P);var Y=se.prev;Z&&(Y=A(b,Y,Z),ye+=Z.length),de(b,Y,h);var Q=new R(ne,Ce?v.tokenize(S,Ce):S,Oe,S);if(se=A(b,Y,Q),W&&A(b,se,W),h>1){var oe={cause:ne+","+xe,reach:P};J(j,b,q,se.prev,ye,oe),G&&oe.reach>G.reach&&(G.reach=oe.reach)}}}}}}function T(){var j={value:null,prev:null,next:null},b={value:null,prev:j,next:null};j.next=b,this.head=j,this.tail=b,this.length=0}function A(j,b,q){var B=b.next,F={value:q,prev:b,next:B};return b.next=F,B.prev=F,j.length++,F}function de(j,b,q){for(var B=b.next,F=0;F<q&&B!==j.tail;F++)B=B.next;b.next=B,B.prev=b,j.length-=F}function me(j){for(var b=[],q=j.head.next;q!==j.tail;)b.push(q.value),q=q.next;return b}if(!d.document)return d.addEventListener&&(v.disableWorkerMessageHandler||d.addEventListener("message",function(j){var b=JSON.parse(j.data),q=b.language,B=b.code,F=b.immediateClose;d.postMessage(v.highlight(B,v.languages[q],q)),F&&d.close()},!1)),v;var y=v.util.currentScript();y&&(v.filename=y.src,y.hasAttribute("data-manual")&&(v.manual=!0));function z(){v.manual||v.highlightAll()}if(!v.manual){var ee=document.readyState;ee==="loading"||ee==="interactive"&&y&&y.defer?document.addEventListener("DOMContentLoaded",z):window.requestAnimationFrame?window.requestAnimationFrame(z):window.setTimeout(z,16)}return v})(f);o.exports&&(o.exports=m),typeof Gm<"u"&&(Gm.Prism=m),m.languages.markup={comment:{pattern:/<!--(?:(?!<!--)[\s\S])*?-->/,greedy:!0},prolog:{pattern:/<\?[\s\S]+?\?>/,greedy:!0},doctype:{pattern:/<!DOCTYPE(?:[^>"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^<"'\]]|"[^"]*"|'[^']*'|<(?!!--)|<!--(?:[^-]|-(?!->))*-->)*\]\s*)?>/i,greedy:!0,inside:{"internal-subset":{pattern:/(^[^\[]*\[)[\s\S]+(?=\]>$)/,lookbehind:!0,greedy:!0,inside:null},string:{pattern:/"[^"]*"|'[^']*'/,greedy:!0},punctuation:/^<!|>$|[[\]]/,"doctype-tag":/^DOCTYPE/i,name:/[^\s<>'"]+/}},cdata:{pattern:/<!\[CDATA\[[\s\S]*?\]\]>/i,greedy:!0},tag:{pattern:/<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/,greedy:!0,inside:{tag:{pattern:/^<\/?[^\s>\/]+/,inside:{punctuation:/^<\/?/,namespace:/^[^\s>\/:]+:/}},"special-attr":[],"attr-value":{pattern:/=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/,inside:{punctuation:[{pattern:/^=/,alias:"attr-equals"},{pattern:/^(\s*)["']|["']$/,lookbehind:!0}]}},punctuation:/\/?>/,"attr-name":{pattern:/[^\s>\/]+/,inside:{namespace:/^[^\s>\/:]+:/}}}},entity:[{pattern:/&[\da-z]{1,8};/i,alias:"named-entity"},/&#x?[\da-f]{1,8};/i]},m.languages.markup.tag.inside["attr-value"].inside.entity=m.languages.markup.entity,m.languages.markup.doctype.inside["internal-subset"].inside=m.languages.markup,m.hooks.add("wrap",function(d){d.type==="entity"&&(d.attributes.title=d.content.replace(/&amp;/,"&"))}),Object.defineProperty(m.languages.markup.tag,"addInlined",{value:function(N,L){var I={};I["language-"+L]={pattern:/(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,lookbehind:!0,inside:m.languages[L]},I.cdata=/^<!\[CDATA\[|\]\]>$/i;var v={"included-cdata":{pattern:/<!\[CDATA\[[\s\S]*?\]\]>/i,inside:I}};v["language-"+L]={pattern:/[\s\S]+/,inside:m.languages[L]};var R={};R[N]={pattern:RegExp(/(<__[^>]*>)(?:<!\[CDATA\[(?:[^\]]|\](?!\]>))*\]\]>|(?!<!\[CDATA\[)[\s\S])*?(?=<\/__>)/.source.replace(/__/g,function(){return N}),"i"),lookbehind:!0,greedy:!0,inside:v},m.languages.insertBefore("markup","cdata",R)}}),Object.defineProperty(m.languages.markup.tag,"addAttribute",{value:function(d,N){m.languages.markup.tag.inside["special-attr"].push({pattern:RegExp(/(^|["'\s])/.source+"(?:"+d+")"+/\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))/.source,"i"),lookbehind:!0,inside:{"attr-name":/^[^\s=]+/,"attr-value":{pattern:/=[\s\S]+/,inside:{value:{pattern:/(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,lookbehind:!0,alias:[N,"language-"+N],inside:m.languages[N]},punctuation:[{pattern:/^=/,alias:"attr-equals"},/"|'/]}}}})}}),m.languages.html=m.languages.markup,m.languages.mathml=m.languages.markup,m.languages.svg=m.languages.markup,m.languages.xml=m.languages.extend("markup",{}),m.languages.ssml=m.languages.xml,m.languages.atom=m.languages.xml,m.languages.rss=m.languages.xml,(function(d){var N=/(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;d.languages.css={comment:/\/\*[\s\S]*?\*\//,atrule:{pattern:RegExp("@[\\w-](?:"+/[^;{\s"']|\s+(?!\s)/.source+"|"+N.source+")*?"+/(?:;|(?=\s*\{))/.source),inside:{rule:/^@[\w-]+/,"selector-function-argument":{pattern:/(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,lookbehind:!0,alias:"selector"},keyword:{pattern:/(^|[^\w-])(?:and|not|only|or)(?![\w-])/,lookbehind:!0}}},url:{pattern:RegExp("\\burl\\((?:"+N.source+"|"+/(?:[^\\\r\n()"']|\\[\s\S])*/.source+")\\)","i"),greedy:!0,inside:{function:/^url/i,punctuation:/^\(|\)$/,string:{pattern:RegExp("^"+N.source+"$"),alias:"url"}}},selector:{pattern:RegExp(`(^|[{}\\s])[^{}\\s](?:[^{};"'\\s]|\\s+(?![\\s{])|`+N.source+")*(?=\\s*\\{)"),lookbehind:!0},string:{pattern:N,greedy:!0},property:{pattern:/(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,lookbehind:!0},important:/!important\b/i,function:{pattern:/(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,lookbehind:!0},punctuation:/[(){};:,]/},d.languages.css.atrule.inside.rest=d.languages.css;var L=d.languages.markup;L&&(L.tag.addInlined("style","css"),L.tag.addAttribute("style","css"))})(m),m.languages.clike={comment:[{pattern:/(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,lookbehind:!0,greedy:!0},{pattern:/(^|[^\\:])\/\/.*/,lookbehind:!0,greedy:!0}],string:{pattern:/(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,greedy:!0},"class-name":{pattern:/(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,lookbehind:!0,inside:{punctuation:/[.\\]/}},keyword:/\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,boolean:/\b(?:false|true)\b/,function:/\b\w+(?=\()/,number:/\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,operator:/[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,punctuation:/[{}[\];(),.:]/},m.languages.javascript=m.languages.extend("clike",{"class-name":[m.languages.clike["class-name"],{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,lookbehind:!0}],keyword:[{pattern:/((?:^|\})\s*)catch\b/,lookbehind:!0},{pattern:/(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,lookbehind:!0}],function:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,number:{pattern:RegExp(/(^|[^\w$])/.source+"(?:"+(/NaN|Infinity/.source+"|"+/0[bB][01]+(?:_[01]+)*n?/.source+"|"+/0[oO][0-7]+(?:_[0-7]+)*n?/.source+"|"+/0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?/.source+"|"+/\d+(?:_\d+)*n/.source+"|"+/(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?/.source)+")"+/(?![\w$])/.source),lookbehind:!0},operator:/--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/}),m.languages.javascript["class-name"][0].pattern=/(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/,m.languages.insertBefore("javascript","keyword",{regex:{pattern:RegExp(/((?:^|[^$\w\xA0-\uFFFF."'\])\s]|\b(?:return|yield))\s*)/.source+/\//.source+"(?:"+/(?:\[(?:[^\]\\\r\n]|\\.)*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}/.source+"|"+/(?:\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.)*\])*\])*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}v[dgimyus]{0,7}/.source+")"+/(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?:$|[\r\n,.;:})\]]|\/\/))/.source),lookbehind:!0,greedy:!0,inside:{"regex-source":{pattern:/^(\/)[\s\S]+(?=\/[a-z]*$)/,lookbehind:!0,alias:"language-regex",inside:m.languages.regex},"regex-delimiter":/^\/|\/$/,"regex-flags":/^[a-z]+$/}},"function-variable":{pattern:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,alias:"function"},parameter:[{pattern:/(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,lookbehind:!0,inside:m.languages.javascript},{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,lookbehind:!0,inside:m.languages.javascript},{pattern:/(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,lookbehind:!0,inside:m.languages.javascript},{pattern:/((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,lookbehind:!0,inside:m.languages.javascript}],constant:/\b[A-Z](?:[A-Z_]|\dx?)*\b/}),m.languages.insertBefore("javascript","string",{hashbang:{pattern:/^#!.*/,greedy:!0,alias:"comment"},"template-string":{pattern:/`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,greedy:!0,inside:{"template-punctuation":{pattern:/^`|`$/,alias:"string"},interpolation:{pattern:/((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,lookbehind:!0,inside:{"interpolation-punctuation":{pattern:/^\$\{|\}$/,alias:"punctuation"},rest:m.languages.javascript}},string:/[\s\S]+/}},"string-property":{pattern:/((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,lookbehind:!0,greedy:!0,alias:"property"}}),m.languages.insertBefore("javascript","operator",{"literal-property":{pattern:/((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,lookbehind:!0,alias:"property"}}),m.languages.markup&&(m.languages.markup.tag.addInlined("script","javascript"),m.languages.markup.tag.addAttribute(/on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)/.source,"javascript")),m.languages.js=m.languages.javascript,(function(){if(typeof m>"u"||typeof document>"u")return;Element.prototype.matches||(Element.prototype.matches=Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector);var d="Loading…",N=function(y,z){return"✖ Error "+y+" while fetching file: "+z},L="✖ Error: File does not exist or is empty",I={js:"javascript",py:"python",rb:"ruby",ps1:"powershell",psm1:"powershell",sh:"bash",bat:"batch",h:"c",tex:"latex"},v="data-src-status",R="loading",ae="loaded",J="failed",T="pre[data-src]:not(["+v+'="'+ae+'"]):not(['+v+'="'+R+'"])';function A(y,z,ee){var j=new XMLHttpRequest;j.open("GET",y,!0),j.onreadystatechange=function(){j.readyState==4&&(j.status<400&&j.responseText?z(j.responseText):j.status>=400?ee(N(j.status,j.statusText)):ee(L))},j.send(null)}function de(y){var z=/^\s*(\d+)\s*(?:(,)\s*(?:(\d+)\s*)?)?$/.exec(y||"");if(z){var ee=Number(z[1]),j=z[2],b=z[3];return j?b?[ee,Number(b)]:[ee,void 0]:[ee,ee]}}m.hooks.add("before-highlightall",function(y){y.selector+=", "+T}),m.hooks.add("before-sanity-check",function(y){var z=y.element;if(z.matches(T)){y.code="",z.setAttribute(v,R);var ee=z.appendChild(document.createElement("CODE"));ee.textContent=d;var j=z.getAttribute("data-src"),b=y.language;if(b==="none"){var q=(/\.(\w+)$/.exec(j)||[,"none"])[1];b=I[q]||q}m.util.setLanguage(ee,b),m.util.setLanguage(z,b);var B=m.plugins.autoloader;B&&B.loadLanguages(b),A(j,function(F){z.setAttribute(v,ae);var G=de(z.getAttribute("data-range"));if(G){var ne=F.split(/\r\n?|\n/g),X=G[0],xe=G[1]==null?ne.length:G[1];X<0&&(X+=ne.length),X=Math.max(0,Math.min(X-1,ne.length)),xe<0&&(xe+=ne.length),xe=Math.max(0,Math.min(xe,ne.length)),F=ne.slice(X,xe).join(`
`),z.hasAttribute("data-start")||z.setAttribute("data-start",String(X+1))}ee.textContent=F,m.highlightElement(ee)},function(F){z.setAttribute(v,J),ee.textContent=F})}}),m.plugins.fileHighlight={highlight:function(z){for(var ee=(z||document).querySelectorAll(T),j=0,b;b=ee[j++];)m.highlightElement(b)}};var me=!1;m.fileHighlight=function(){me||(console.warn("Prism.fileHighlight is deprecated. Use `Prism.plugins.fileHighlight.highlight` instead."),me=!0),m.plugins.fileHighlight.highlight.apply(this,arguments)}})()})(uc)),uc.exports}var h1=g1();const va=fx(h1);var sg={},rg;function x1(){return rg||(rg=1,Prism.languages.python={comment:{pattern:/(^|[^\\])#.*/,lookbehind:!0,greedy:!0},"string-interpolation":{pattern:/(?:f|fr|rf)(?:("""|''')[\s\S]*?\1|("|')(?:\\.|(?!\2)[^\\\r\n])*\2)/i,greedy:!0,inside:{interpolation:{pattern:/((?:^|[^{])(?:\{\{)*)\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}])+\})+\})+\}/,lookbehind:!0,inside:{"format-spec":{pattern:/(:)[^:(){}]+(?=\}$)/,lookbehind:!0},"conversion-option":{pattern:/![sra](?=[:}]$)/,alias:"punctuation"},rest:null}},string:/[\s\S]+/}},"triple-quoted-string":{pattern:/(?:[rub]|br|rb)?("""|''')[\s\S]*?\1/i,greedy:!0,alias:"string"},string:{pattern:/(?:[rub]|br|rb)?("|')(?:\\.|(?!\1)[^\\\r\n])*\1/i,greedy:!0},function:{pattern:/((?:^|\s)def[ \t]+)[a-zA-Z_]\w*(?=\s*\()/g,lookbehind:!0},"class-name":{pattern:/(\bclass\s+)\w+/i,lookbehind:!0},decorator:{pattern:/(^[\t ]*)@\w+(?:\.\w+)*/m,lookbehind:!0,alias:["annotation","punctuation"],inside:{punctuation:/\./}},keyword:/\b(?:_(?=\s*:)|and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|exec|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|print|raise|return|try|while|with|yield)\b/,builtin:/\b(?:__import__|abs|all|any|apply|ascii|basestring|bin|bool|buffer|bytearray|bytes|callable|chr|classmethod|cmp|coerce|compile|complex|delattr|dict|dir|divmod|enumerate|eval|execfile|file|filter|float|format|frozenset|getattr|globals|hasattr|hash|help|hex|id|input|int|intern|isinstance|issubclass|iter|len|list|locals|long|map|max|memoryview|min|next|object|oct|open|ord|pow|property|range|raw_input|reduce|reload|repr|reversed|round|set|setattr|slice|sorted|staticmethod|str|sum|super|tuple|type|unichr|unicode|vars|xrange|zip)\b/,boolean:/\b(?:False|None|True)\b/,number:/\b0(?:b(?:_?[01])+|o(?:_?[0-7])+|x(?:_?[a-f0-9])+)\b|(?:\b\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\B\.\d+(?:_\d+)*)(?:e[+-]?\d+(?:_\d+)*)?j?(?!\w)/i,operator:/[-+%=]=?|!=|:=|\*\*?=?|\/\/?=?|<[<=>]?|>[=>]?|[&|^~]/,punctuation:/[{}[\];(),.:]/},Prism.languages.python["string-interpolation"].inside.interpolation.inside.rest=Prism.languages.python,Prism.languages.py=Prism.languages.python),sg}x1();const yg=({value:o,onChange:f,onRun:m,placeholder:d="# Напиши код на Python 3...",activeLine:N=null,errorLine:L=null,rows:I=15})=>{const v=te.useRef(null),R=te.useRef(null),ae=te.useRef(null),J=o.split(`
`),T=Math.max(J.length,I),A=()=>{if(v.current){const y=v.current.scrollTop,z=v.current.scrollLeft;R.current&&(R.current.scrollTop=y,R.current.scrollLeft=z),ae.current&&(ae.current.scrollTop=y)}},de=y=>{var j;if((y.ctrlKey||y.metaKey)&&y.key==="Enter"){y.preventDefault(),m==null||m();return}if(y.key==="Tab"){y.preventDefault();const b=y.currentTarget.selectionStart,q=y.currentTarget.selectionEnd;if(y.shiftKey){const F=o.substring(0,b).lastIndexOf(`
`),G=F===-1?0:F+1,X=((j=o.substring(G,b).match(/^ {1,4}/))==null?void 0:j[0].length)||0;if(X>0){const xe=o.substring(0,G)+o.substring(G+X);f(xe),setTimeout(()=>{v.current&&(v.current.selectionStart=v.current.selectionEnd=Math.max(G,b-X))},0)}}else{const B=o.substring(0,b)+"    "+o.substring(q);f(B),setTimeout(()=>{v.current&&(v.current.selectionStart=v.current.selectionEnd=b+4)},0)}return}if(y.key==="Enter"&&!y.ctrlKey&&!y.metaKey){y.preventDefault();const b=y.currentTarget.selectionStart,q=y.currentTarget.selectionEnd,B=o.substring(0,b),F=o.substring(q),G=B.lastIndexOf(`
`),ne=G===-1?B:B.substring(G+1),X=ne.match(/^[ \t]*/),xe=X?X[0]:"",Ce=ne.trim().endsWith(":"),Je=B.slice(-1),Re=F.slice(0,1),Oe=Je==="("&&Re===")"||Je==="["&&Re==="]"||Je==="{"&&Re==="}";let $=`
`+xe,fe=b+1+xe.length;if(Ce&&($+="    ",fe+=4),Oe){const ye=xe+"    ";$=`
`+ye+`
`+xe,fe=b+1+ye.length}const se=B+$+F;f(se),setTimeout(()=>{v.current&&(v.current.selectionStart=v.current.selectionEnd=fe)},0);return}const z={"(":")","[":"]","{":"}",'"':'"',"'":"'"};if(z[y.key]&&!y.ctrlKey&&!y.metaKey&&!y.altKey){const b=y.key,q=z[y.key],B=y.currentTarget.selectionStart,F=y.currentTarget.selectionEnd,G=o[B];if((b==='"'||b==="'")&&B===F&&G===b){y.preventDefault(),setTimeout(()=>{v.current&&(v.current.selectionStart=v.current.selectionEnd=B+1)},0);return}if(B!==F){y.preventDefault();const X=o.substring(B,F),xe=o.substring(0,B)+b+X+q+o.substring(F);f(xe),setTimeout(()=>{v.current&&(v.current.selectionStart=B+1,v.current.selectionEnd=F+1)},0);return}y.preventDefault();const ne=o.substring(0,B)+b+q+o.substring(F);f(ne),setTimeout(()=>{v.current&&(v.current.selectionStart=v.current.selectionEnd=B+1)},0);return}if([")","]","}",'"',"'"].includes(y.key)&&!y.ctrlKey&&!y.metaKey&&!y.altKey){const b=y.currentTarget.selectionStart,q=y.currentTarget.selectionEnd;if(b===q&&o[b]===y.key){y.preventDefault(),setTimeout(()=>{v.current&&(v.current.selectionStart=v.current.selectionEnd=b+1)},0);return}}if(y.key==="Backspace"&&!y.ctrlKey&&!y.metaKey){const b=y.currentTarget.selectionStart,q=y.currentTarget.selectionEnd;if(b===q&&b>0){const B=o[b-1],F=o[b];if(B==="("&&F===")"||B==="["&&F==="]"||B==="{"&&F==="}"||B==='"'&&F==='"'||B==="'"&&F==="'"){y.preventDefault();const ne=o.substring(0,b-1)+o.substring(b+1);f(ne),setTimeout(()=>{v.current&&(v.current.selectionStart=v.current.selectionEnd=b-1)},0);return}}}},me=va.highlight(o+(o.endsWith(`
`)?" ":""),va.languages.python,"python");return s.jsxs("div",{className:"relative border-2 border-[#E3E3E9] focus-within:border-[#0A54C4] rounded-xl overflow-hidden bg-[#16161F] text-white flex min-h-[380px] shadow-2xs",children:[s.jsx("div",{ref:ae,className:"w-11 bg-[#12121A] text-[#636375] py-3.5 px-1.5 text-right font-mono text-[13px] leading-6 select-none border-r border-[#2C2C3A] overflow-hidden shrink-0",children:Array.from({length:T}).map((y,z)=>{const ee=z+1,j=N===ee,b=L===ee;return s.jsx("div",{className:`h-6 leading-6 ${b?"text-[#FF3860] font-black bg-[#FF3860]/20 rounded-xs":j?"text-[#F5A800] font-black bg-[#F5A800]/20 rounded-xs":""}`,children:ee},z)})}),s.jsxs("div",{className:"relative flex-1 overflow-hidden",children:[s.jsx("pre",{ref:R,"aria-hidden":"true",className:"absolute inset-0 m-0 p-3.5 font-mono text-[13px] leading-6 pointer-events-none overflow-hidden whitespace-pre tab-[4] selection:bg-transparent",dangerouslySetInnerHTML:{__html:me}}),s.jsx("textarea",{ref:v,value:o,onChange:y=>f(y.target.value),onScroll:A,onKeyDown:de,spellCheck:!1,autoCapitalize:"off",autoComplete:"off",autoCorrect:"off",className:"absolute inset-0 w-full h-full bg-transparent text-transparent caret-white p-3.5 font-mono text-[13px] leading-6 resize-none focus:outline-none selection:bg-[#5636E0]/40 whitespace-pre overflow-auto tab-[4]",placeholder:d})]})]})},y1=[{id:"all",label:"Все"},{id:"io",label:"Ввод и вывод"},{id:"types",label:"Типы данных"},{id:"math",label:"Математика"},{id:"strings",label:"Строки"},{id:"lists",label:"Списки"},{id:"dicts",label:"Словари"},{id:"iter",label:"Циклы и итерации"},{id:"modules",label:"Модули (math, random)"},{id:"tkinter",label:"Графика (Tkinter)"}],og=[{id:"print",name:"print()",category:"io",categoryLabel:"Ввод и вывод",syntax:"print(*objects, sep=' ', end='\\n')",shortDesc:"Выводит переданные объекты в консоль.",fullDesc:"Главная функция для отображения информации. Можно передавать несколько аргументов через запятую. Параметр sep задает разделитель (по умолчанию пробел), а end — символ в конце (по умолчанию перенос строки).",params:[{name:"*objects",type:"any",desc:"Один или несколько объектов для вывода"},{name:"sep",type:"str",desc:"Разделитель между значениями (по умолчанию ' ')"},{name:"end",type:"str",desc:"Символ окончания строки (по умолчанию '\\n')"}],returns:"None",example:`# Вывод текста и чисел
name = "Алексей"
age = 15
print("Привет,", name, "тебе", age, "лет!")
print("1", "2", "3", sep="-")`,output:`Привет, Алексей тебе 15 лет!
1-2-3`,tags:["печать","вывод","консоль","терминал","print","display","отобразить"]},{id:"input",name:"input()",category:"io",categoryLabel:"Ввод и вывод",syntax:"input([prompt])",shortDesc:"Считывает строку, введенную пользователем с клавиатуры.",fullDesc:"Приостанавливает выполнение программы и ждет, пока пользователь напечатает текст и нажмет Enter. Всегда возвращает значение строкового типа (str). Для чисел требуется преобразование через int() или float().",params:[{name:"prompt",type:"str",desc:"Текст подсказки, который увидит пользователь"}],returns:"str (введенная строка)",example:`name = input("Как тебя зовут? ")
age = int(input("Сколько тебе лет? "))
print(f"Привет, {name}! В следующем году тебе будет {age + 1}.")`,output:"Привет, Анна! В следующем году тебе будет 15.",tags:["ввод","клавиатура","считать","пользователь","запрос","input","read","ask"]},{id:"type",name:"type()",category:"types",categoryLabel:"Типы данных",syntax:"type(object)",shortDesc:"Возвращает тип переданного объекта.",fullDesc:"Позволяет узнать, к какому типу принадлежит переменная или значение (например, int, float, str, list, bool).",returns:"type (тип объекта)",example:`x = 42
y = 3.14
s = "Python"
print(type(x))  # <class 'int'>
print(type(y))  # <class 'float'>
print(type(s))  # <class 'str'>`,output:`<class 'int'>
<class 'float'>
<class 'str'>`,tags:["тип","проверка","int","str","float","класс","type"]},{id:"int",name:"int()",category:"types",categoryLabel:"Типы данных",syntax:"int(x, base=10)",shortDesc:"Преобразует строку или дробное число в целое число.",fullDesc:"Отбрасывает дробную часть у чисел float или переводит строку, состоящую из цифр, в целое число (int). Вызывает ValueError, если строку нельзя преобразовать.",returns:"int (целое число)",example:`num_str = "120"
num = int(num_str)
print(num + 30)

f = 9.99
print(int(f))  # 9 (дробная часть отбрасывается)`,output:`150
9`,tags:["целое","число","конвертация","перевод","int","integer"]},{id:"float",name:"float()",category:"types",categoryLabel:"Типы данных",syntax:"float(x)",shortDesc:"Преобразует число или строку в вещественное (дробное) число.",fullDesc:"Создает число с плавающей точкой из целого числа или строки. В качестве разделителя дроби в Python всегда используется точка.",returns:"float (дробное число)",example:`x = float("3.14")
y = float(10)
print(x * 2)
print(y)`,output:`6.28
10.0`,tags:["дробь","плавающая точка","вещественное","float","decimal"]},{id:"str",name:"str()",category:"types",categoryLabel:"Типы данных",syntax:"str(object='')",shortDesc:"Преобразует переданный объект в строку.",fullDesc:"Позволяет превратить число, список или любой другой объект в строковое представление для склеивания или форматирования.",returns:"str (строка)",example:`score = 98
msg = "Твой рекорд: " + str(score) + " очков"
print(msg)`,output:"Твой рекорд: 98 очков",tags:["строка","текст","конвертация","str","string"]},{id:"bool",name:"bool()",category:"types",categoryLabel:"Типы данных",syntax:"bool(x)",shortDesc:"Возвращает логическое значение (True или False).",fullDesc:'Число 0, пустые строки "", пустые списки [] и None превращаются в False. Все непустые значения превращаются в True.',returns:"bool (True / False)",example:`print(bool(0))      # False
print(bool(42))     # True
print(bool(""))     # False
print(bool("Hi"))   # True`,output:`False
True
False
True`,tags:["логика","булево","истина","ложь","true","false","bool"]},{id:"len",name:"len()",category:"lists",categoryLabel:"Списки и коллекции",syntax:"len(s)",shortDesc:"Возвращает количество элементов в последовательности (длину).",fullDesc:"Работает со строками (количество символов), списками (количество элементов), словарями (количество ключей), кортежами и множествами.",returns:"int (количество элементов)",example:`word = "Программирование"
print("Символов в слове:", len(word))

items = ["яблоко", "банан", "груша"]
print("Элементов в списке:", len(items))`,output:`Символов в слове: 16
Элементов в списке: 3`,tags:["длина","размер","количество","элементы","len","length","size","count"]},{id:"sum",name:"sum()",category:"math",categoryLabel:"Математика",syntax:"sum(iterable, start=0)",shortDesc:"Суммирует все числовые элементы в коллекции.",fullDesc:"Принимает список, кортеж или range чисел и возвращает их общую сумму.",returns:"число (int или float)",example:`marks = [5, 4, 5, 5, 4]
total = sum(marks)
average = total / len(marks)
print(f"Сумма: {total}, Средний балл: {average}")`,output:"Сумма: 23, Средний балл: 4.6",tags:["сумма","сложить","все","итог","sum","total","average"]},{id:"min",name:"min()",category:"math",categoryLabel:"Математика",syntax:"min(arg1, arg2, *args) или min(iterable)",shortDesc:"Возвращает наименьший элемент среди переданных значений.",fullDesc:"Можно передавать элементы отдельными аргументами или целый список. У строк сравнивает по алфавиту (кодам символов).",returns:"наименьший элемент",example:`print(min(12, 5, 89, 3, 21))
scores = [120, 80, 240, 65]
print("Худший результат:", min(scores))`,output:`3
Худший результат: 65`,tags:["минимум","наименьший","минимальный","min","smallest"]},{id:"max",name:"max()",category:"math",categoryLabel:"Математика",syntax:"max(arg1, arg2, *args) или max(iterable)",shortDesc:"Возвращает наибольший элемент среди переданных значений.",fullDesc:"Находит рекорд или максимальное число в списке или среди аргументов.",returns:"наибольший элемент",example:`print(max(10, 42, 17))
temperatures = [22.5, 26.1, 25.4, 28.0]
print("Пик жары:", max(temperatures))`,output:`42
Пик жары: 28.0`,tags:["максимум","наибольший","рекорд","max","largest"]},{id:"abs",name:"abs()",category:"math",categoryLabel:"Математика",syntax:"abs(x)",shortDesc:"Возвращает модуль (абсолютную величину) числа.",fullDesc:"Превращает любое отрицательное число в положительное. Положительные числа оставляет без изменений.",returns:"число >= 0",example:`delta = 10 - 25
print("Разница:", abs(delta))
print(abs(-3.14))`,output:`Разница: 15
3.14`,tags:["модуль","абсолютное","знак","abs","absolute"]},{id:"round",name:"round()",category:"math",categoryLabel:"Математика",syntax:"round(number, ndigits=None)",shortDesc:"Округляет число до указанного количества знаков после запятой.",fullDesc:"Если ndigits опущен, округляет до ближайшего целого. Если указан, сохраняет указанное число знаков.",returns:"int или float",example:`pi = 3.14159265
print(round(pi))       # 3
print(round(pi, 2))    # 3.14
print(round(pi, 4))    # 3.1416`,output:`3
3.14
3.1416`,tags:["округление","знаки","дробь","round","approx"]},{id:"pow",name:"pow()",category:"math",categoryLabel:"Математика",syntax:"pow(base, exp, mod=None)",shortDesc:"Возводит число base в степень exp.",fullDesc:"Эквивалентно оператору `base ** exp`. Третий необязательный параметр mod позволяет взять остаток по модулю: `(base ** exp) % mod`.",returns:"число",example:`print(pow(2, 8))   # 256
print(pow(5, 3))   # 125
print(2 ** 8)      # То же самое: 256`,output:`256
125
256`,tags:["степень","возведение","pow","power","квадрат","куб"]},{id:"range",name:"range()",category:"iter",categoryLabel:"Циклы и итерации",syntax:"range(stop) или range(start, stop[, step])",shortDesc:"Генерирует последовательность чисел для цикла for.",fullDesc:"Создает неизменяемую арифметическую прогрессию от start до stop (не включая stop) с шагом step. Незаменима для циклов for.",params:[{name:"start",type:"int",desc:"Начальное число (по умолчанию 0)"},{name:"stop",type:"int",desc:"Конечное число (НЕ включается)"},{name:"step",type:"int",desc:"Шаг приращения (по умолчанию 1)"}],returns:"range (итерируемый объект)",example:`# От 0 до 4
for i in range(5):
    print(i, end=" ")
print()

# От 10 до 20 с шагом 2
for x in range(10, 21, 2):
    print(x, end=" ")`,output:`0 1 2 3 4 
10 12 14 16 18 20 `,tags:["диапазон","цикл","шаг","числа","for","range","итерация"]},{id:"enumerate",name:"enumerate()",category:"iter",categoryLabel:"Циклы и итерации",syntax:"enumerate(iterable, start=0)",shortDesc:"Возвращает пары (номер, элемент) при проходе по списку.",fullDesc:"Позволяет в цикле for сразу получать и индекс элемента, и само значение без использования ручных счётчиков.",returns:"итератор пар (индекс, элемент)",example:`fruits = ["яблоко", "груша", "апельсин"]
for index, item in enumerate(fruits, start=1):
    print(f"{index}. {item}")`,output:`1. яблоко
2. груша
3. апельсин`,tags:["нумерация","индекс","счетчик","enumerate","номер"]},{id:"sorted",name:"sorted()",category:"iter",categoryLabel:"Циклы и итерации",syntax:"sorted(iterable, key=None, reverse=False)",shortDesc:"Возвращает новый отсортированный список из элементов коллекции.",fullDesc:"Не изменяет исходный список, а создает новый. Флаг reverse=True сортирует по убыванию.",returns:"новый list",example:`nums = [9, 1, 4, 3, 7]
sorted_nums = sorted(nums)
descending = sorted(nums, reverse=True)
print("По возрастанию:", sorted_nums)
print("По убыванию:", descending)
print("Исходный остался цел:", nums)`,output:`По возрастанию: [1, 3, 4, 7, 9]
По убыванию: [9, 7, 4, 3, 1]
Исходный остался цел: [9, 1, 4, 3, 7]`,tags:["сортировка","порядок","упорядочить","sorted","sort","алфавит"]},{id:"reversed",name:"reversed()",category:"iter",categoryLabel:"Циклы и итерации",syntax:"reversed(seq)",shortDesc:"Возвращает обратный итератор для последовательности.",fullDesc:"Позволяет обойти список или строку с конца к началу без создания копии.",returns:"итератор",example:`words = ["начало", "середина", "конец"]
for w in reversed(words):
    print(w)`,output:`конец
середина
начало`,tags:["разворот","обратный","с конца","reversed","reverse"]},{id:"zip",name:"zip()",category:"iter",categoryLabel:"Циклы и итерации",syntax:"zip(*iterables)",shortDesc:"Сшивает несколько списков в пары (кортежи).",fullDesc:"Объединяет элементы из нескольких списков с одинаковыми индексами в кортежи. Останавливается, когда заканчивается самый короткий список.",returns:"итератор кортежей",example:`names = ["Аня", "Боря", "Вова"]
scores = [95, 87, 91]
for name, score in zip(names, scores):
    print(f"{name}: {score} баллов")`,output:`Аня: 95 баллов
Боря: 87 баллов
Вова: 91 баллов`,tags:["склеить","пары","кортеж","параллельно","zip"]},{id:"str_upper",name:"str.upper()",category:"strings",categoryLabel:"Строки",syntax:"string.upper()",shortDesc:"Переводит все символы строки в верхний регистр (ЗАГЛАВНЫЕ).",fullDesc:"Возвращает новую копию строки, где все буквы стали заглавными.",returns:"str",example:`msg = "привет, мир!"
print(msg.upper())`,output:"ПРИВЕТ, МИР!",tags:["регистр","заглавные","капс","upper","uppercase"]},{id:"str_lower",name:"str.lower()",category:"strings",categoryLabel:"Строки",syntax:"string.lower()",shortDesc:"Переводит все символы строки в нижний регистр (строчные).",fullDesc:"Удобно использовать для сравнения строк без учета регистра (например, при проверке ответов пользователя).",returns:"str",example:`answer = "ДА"
if answer.lower() == "да":
    print("Пользователь согласился!")`,output:"Пользователь согласился!",tags:["регистр","строчные","маленькие","lower","lowercase"]},{id:"str_strip",name:"str.strip()",category:"strings",categoryLabel:"Строки",syntax:"string.strip([chars])",shortDesc:"Удаляет пробелы и переносы строк с начала и с конца строки.",fullDesc:"Очень полезен после вызова input(), чтобы убрать случайные пробелы, набранные пользователем.",returns:"str",example:`dirty = "   секретный пароль   \\n"
clean = dirty.strip()
print(f"[{clean}]")`,output:"[секретный пароль]",tags:["очистка","пробелы","края","strip","trim"]},{id:"str_replace",name:"str.replace()",category:"strings",categoryLabel:"Строки",syntax:"string.replace(old, new[, count])",shortDesc:"Заменяет все вхождения подстроки old на подстроку new.",fullDesc:"Не меняет оригинальную строку, а возвращает новую. Необязательный аргумент count ограничивает число замен.",returns:"str",example:`text = "Я люблю Java. Java классный язык."
result = text.replace("Java", "Python")
print(result)`,output:"Я люблю Python. Python классный язык.",tags:["замена","подстрока","поменять","replace","substitute"]},{id:"str_split",name:"str.split()",category:"strings",categoryLabel:"Строки",syntax:"string.split(sep=None, maxsplit=-1)",shortDesc:"Разбивает строку на список подстрок по разделителю.",fullDesc:"Если разделитель sep не указан, делит строку по любым пробельным символам (пробелы, табы, переносы).",returns:"list[str]",example:`raw = "10 20 30 40 50"
numbers = raw.split()
print(numbers)  # ['10', '20', '30', '40', '50']

tags = "игры,код,питон,учеба"
print(tags.split(","))`,output:`['10', '20', '30', '40', '50']
['игры', 'код', 'питон', 'учеба']`,tags:["разбить","разделитель","список","split","деление"]},{id:"str_join",name:"str.join()",category:"strings",categoryLabel:"Строки",syntax:"separator.join(iterable)",shortDesc:"Склеивает элементы списка в единую строку через разделитель.",fullDesc:"Все элементы в списке должны быть строками (str).",returns:"str",example:`words = ["Я", "изучаю", "Python", "3"]
sentence = " ".join(words)
print(sentence)

csv_line = ";".join(["1", "Иван", "100"])
print(csv_line)`,output:`Я изучаю Python 3
1;Иван;100`,tags:["склеить","объединить","соединить","join","строка"]},{id:"str_find",name:"str.find()",category:"strings",categoryLabel:"Строки",syntax:"string.find(sub[, start[, end]])",shortDesc:"Ищет индекс первого вхождения подстроки sub. Возвращает -1, если не найдено.",fullDesc:"Позволяет быстро узнать позицию символа или слова внутри строки.",returns:"int (индекс или -1)",example:`email = "student@school.ru"
at_index = email.find("@")
print("Символ @ на позиции:", at_index)
print("Домен:", email[at_index + 1:])`,output:`Символ @ на позиции: 7
Домен: school.ru`,tags:["поиск","индекс","найти","find","search","позиция"]},{id:"str_startswith",name:"str.startswith()",category:"strings",categoryLabel:"Строки",syntax:"string.startswith(prefix)",shortDesc:"Проверяет, начинается ли строка с указанного префикса.",fullDesc:"Возвращает True или False. Полезно для фильтрации команд, ссылок или расширений.",returns:"bool",example:`url = "https://python.org"
if url.startswith("https://"):
    print("Безопасное соединение")`,output:"Безопасное соединение",tags:["префикс","начало","startswith","проверка"]},{id:"str_isdigit",name:"str.isdigit()",category:"strings",categoryLabel:"Строки",syntax:"string.isdigit()",shortDesc:"Проверяет, состоит ли строка только из цифр.",fullDesc:"Идеально подходит для валидации ввода перед вызовом int().",returns:"bool",example:`user_val = "12345"
if user_val.isdigit():
    num = int(user_val)
    print("Число корректно:", num)
else:
    print("Ошибка: введите только цифры!")`,output:"Число корректно: 12345",tags:["цифры","валидация","isdigit","проверка числа"]},{id:"list_append",name:"list.append()",category:"lists",categoryLabel:"Списки",syntax:"list.append(item)",shortDesc:"Добавляет один новый элемент в самый конец списка.",fullDesc:"Изменяет сам список на месте и возвращает None.",returns:"None",example:`inventory = ["меч", "щит"]
inventory.append("зелье здоровья")
print(inventory)`,output:"['меч', 'щит', 'зелье здоровья']",tags:["добавить","конец","список","append","добавление"]},{id:"list_pop",name:"list.pop()",category:"lists",categoryLabel:"Списки",syntax:"list.pop([index])",shortDesc:"Удаляет элемент по индексу и возвращает его значение.",fullDesc:"Если индекс не указан, удаляет и возвращает самый последний элемент списка.",returns:"удаленный элемент",example:`stack = [10, 20, 30]
last = stack.pop()
print("Удален:", last)
print("Осталось в списке:", stack)`,output:`Удален: 30
Осталось в списке: [10, 20]`,tags:["удалить","извлечь","стек","pop","remove"]},{id:"list_insert",name:"list.insert()",category:"lists",categoryLabel:"Списки",syntax:"list.insert(index, item)",shortDesc:"Вставляет элемент в список по указанному индексу.",fullDesc:"Все элементы, начиная с указанного индекса, сдвигаются вправо.",returns:"None",example:`players = ["Алиса", "Чарли"]
players.insert(1, "Боб")  # Вставляем на позицию 1
print(players)`,output:"['Алиса', 'Боб', 'Чарли']",tags:["вставить","позиция","индекс","insert"]},{id:"list_remove",name:"list.remove()",category:"lists",categoryLabel:"Списки",syntax:"list.remove(value)",shortDesc:"Удаляет первое вхождение элемента со значением value из списка.",fullDesc:"Если элемента нет в списке, возникает ошибка ValueError.",returns:"None",example:`colors = ["красный", "синий", "зеленый", "синий"]
colors.remove("синий")  # удалит только первый синий
print(colors)`,output:"['красный', 'зеленый', 'синий']",tags:["удаление","значение","remove","стереть"]},{id:"list_count",name:"list.count()",category:"lists",categoryLabel:"Списки",syntax:"list.count(value)",shortDesc:"Считает, сколько раз значение value встречается в списке.",fullDesc:"Возвращает целое неотрицательное число.",returns:"int",example:`grades = [5, 4, 5, 3, 5, 4]
print("Количество пятерок:", grades.count(5))`,output:"Количество пятерок: 3",tags:["подсчет","вхождения","сколько","count"]},{id:"list_sort",name:"list.sort()",category:"lists",categoryLabel:"Списки",syntax:"list.sort(key=None, reverse=False)",shortDesc:"Сортирует список на месте (изменяя сам список).",fullDesc:"В отличие от функции sorted(), не создает новый список, а меняет текущий и возвращает None.",returns:"None",example:`numbers = [42, 10, 5, 99, 1]
numbers.sort()
print(numbers)`,output:"[1, 5, 10, 42, 99]",tags:["сортировать","порядок","sort","на месте"]},{id:"dict_keys",name:"dict.keys()",category:"dicts",categoryLabel:"Словари",syntax:"dict.keys()",shortDesc:"Возвращает коллекцию всех ключей словаря.",fullDesc:"Позволяет итерироваться по всем ключам словаря в цикле for или проверить наличие ключа оператором `in`.",returns:"dict_keys",example:`hero = {"имя": "Артур", "класс": "Воин", "сила": 18}
print(list(hero.keys()))`,output:"['имя', 'класс', 'сила']",tags:["ключи","словарь","keys","список ключей"]},{id:"dict_values",name:"dict.values()",category:"dicts",categoryLabel:"Словари",syntax:"dict.values()",shortDesc:"Возвращает коллекцию всех значений словаря.",fullDesc:"Позволяет суммировать значения словаря (например, цены товаров) или выводить их без ключей.",returns:"dict_values",example:`prices = {"хлеб": 40, "молоко": 80, "сыр": 150}
print("Общая сумма:", sum(prices.values()))`,output:"Общая сумма: 270",tags:["значения","словарь","values","данные"]},{id:"dict_items",name:"dict.items()",category:"dicts",categoryLabel:"Словари",syntax:"dict.items()",shortDesc:"Возвращает пары (ключ, значение) словаря.",fullDesc:"Очень удобен в цикле: `for key, val in d.items(): ...`",returns:"dict_items",example:`capitals = {"Россия": "Москва", "Франция": "Париж"}
for country, city in capitals.items():
    print(f"Столица страны {country} — {city}")`,output:`Столица страны Россия — Москва
Столица страны Франция — Париж`,tags:["пары","ключ-значение","items","обход словаря"]},{id:"dict_get",name:"dict.get()",category:"dicts",categoryLabel:"Словари",syntax:"dict.get(key, default=None)",shortDesc:"Безопасно извлекает значение по ключу без ошибки KeyError.",fullDesc:"Если ключ отсутствует в словаре, возвращает значение по умолчанию (default), а не вызывает ошибку.",returns:"значение или default",example:`user = {"name": "Ольга"}
age = user.get("age", "Не указан")
print("Возраст:", age)`,output:"Возраст: Не указан",tags:["получить","безопасно","default","get","по умолчанию"]},{id:"math_sqrt",name:"math.sqrt()",category:"modules",categoryLabel:"Модули",syntax:"math.sqrt(x)",shortDesc:"Вычисляет квадратный корень из неотрицательного числа x.",fullDesc:"Требует предварительного `import math`. Число x должно быть >= 0.",returns:"float",example:`import math

c = math.sqrt(25)
print(c)  # 5.0

# Теорема Пифагора
a, b = 3, 4
hypotenuse = math.sqrt(a**2 + b**2)
print("Гипотенуза:", hypotenuse)`,output:`5.0
Гипотенуза: 5.0`,tags:["корень","квадратный","math","sqrt","пифагор"]},{id:"math_pi",name:"math.pi",category:"modules",categoryLabel:"Модули",syntax:"math.pi",shortDesc:"Константа числа Пи (≈ 3.141592653589793).",fullDesc:"Отношение длины окружности к ее диаметру.",returns:"float",example:`import math

radius = 5
circle_area = math.pi * (radius ** 2)
print(f"Площадь круга: {circle_area:.2f}")`,output:"Площадь круга: 78.54",tags:["пи","число пи","math","pi","круг"]},{id:"random_randint",name:"random.randint()",category:"modules",categoryLabel:"Модули",syntax:"random.randint(a, b)",shortDesc:"Возвращает случайное целое число N такое, что a <= N <= b.",fullDesc:"Обе границы a и b ВКЛЮЧАЮТСЯ в диапазон. Требует `import random`.",returns:"int",example:`import random

random.seed(42)
dice = random.randint(1, 6)
print("Бросок кубика:", dice)`,output:"Бросок кубика: 3",tags:["рандом","случайное","кубик","randint","random","генерация"]},{id:"random_choice",name:"random.choice()",category:"modules",categoryLabel:"Модули",syntax:"random.choice(sequence)",shortDesc:"Выбирает один случайный элемент из непустого списка или строки.",fullDesc:"Требует `import random`. Список не должен быть пустым.",returns:"один элемент",example:`import random

random.seed(42)
options = ["Камень", "Ножницы", "Бумага"]
bot_move = random.choice(options)
print("Ход бота:", bot_move)`,output:"Ход бота: Ножницы",tags:["выбор","случайный","элемент","choice","random"]},{id:"random_shuffle",name:"random.shuffle()",category:"modules",categoryLabel:"Модули",syntax:"random.shuffle(x)",shortDesc:"Перемешивает элементы списка в случайном порядке на месте.",fullDesc:"Изменяет сам переданный список и возвращает None.",returns:"None",example:`import random

random.seed(42)
deck = [1, 2, 3, 4, 5]
random.shuffle(deck)
print("Перемешанная колода:", deck)`,output:"Перемешанная колода: [1, 5, 3, 4, 2]",tags:["перемешать","колода","тасовать","shuffle","random"]},{id:"tkinter_tk",name:"tkinter.Tk()",category:"tkinter",categoryLabel:"Графика (Tkinter)",syntax:"root = tkinter.Tk()",shortDesc:"Создает главное базовое окно графического приложения. (Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE)",fullDesc:"Корневой объект любого GUI-приложения в Tkinter. Инициализирует графическую подсистему и создает окно на рабочем столе. Примечание: Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE.",returns:"Tk (объект окна)",example:`import tkinter as tk

root = tk.Tk()
root.title("Мое окно")
root.geometry("300x200")
root.mainloop()
print("Окно Tkinter успешно создано!")`,output:"Окно Tkinter успешно создано!",tags:["окно","главное","tkinter","tk","gui","интерфейс","создать окно"]},{id:"tkinter_mainloop",name:"window.mainloop()",category:"tkinter",categoryLabel:"Графика (Tkinter)",syntax:"root.mainloop()",shortDesc:"Запускает цикл обработки событий окна. (Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE)",fullDesc:"Слушает действия пользователя: клики мыши, ввод текста, закрытие окна. Без вызова этого метода окно не будет реагировать или сразу закроется. Примечание: Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE.",returns:"None",example:`import tkinter as tk

root = tk.Tk()
# Все виджеты создаются до mainloop!
root.mainloop()
print("Цикл событий mainloop завершен")`,output:"Цикл событий mainloop завершен",tags:["цикл","события","запуск","mainloop","tkinter","слушать"]},{id:"tkinter_label",name:"tkinter.Label()",category:"tkinter",categoryLabel:"Графика (Tkinter)",syntax:"label = tk.Label(master, text='...', font=(...))",shortDesc:"Текстовая надпись для отображения текста. (Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE)",fullDesc:"Один из базовых виджетов Tkinter. Позволяет выводить подсказки, заголовки и результаты расчетов в окне. Примечание: Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE.",params:[{name:"master",type:"widget",desc:"Родительский элемент (окно или фрейм)"},{name:"text",type:"str",desc:"Отображаемый текст надписи"},{name:"font",type:"tuple",desc:"Шрифт, например ('Arial', 14, 'bold')"},{name:"bg / fg",type:"str",desc:"Цвет фона (bg) и текста (fg)"}],returns:"Label (виджет)",example:`import tkinter as tk

root = tk.Tk()
label = tk.Label(root, text="Привет, ученик!", fg="blue")
label.pack(pady=10)
root.mainloop()
print("Надпись Label размещена")`,output:"Надпись Label размещена",tags:["текст","надпись","label","лейбл","tkinter","виджет"]},{id:"tkinter_button",name:"tkinter.Button()",category:"tkinter",categoryLabel:"Графика (Tkinter)",syntax:"button = tk.Button(master, text='...', command=func)",shortDesc:"Интерактивная кнопка для выполнения функции при нажатии. (Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE)",fullDesc:"Параметр command связывает кнопку с функцией в коде. Важно передавать имя функции без круглых скобок! Примечание: Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE.",params:[{name:"master",type:"widget",desc:"Родительское окно"},{name:"text",type:"str",desc:"Текст на кнопке"},{name:"command",type:"callable",desc:"Функция, вызываемая при клике мышью"}],returns:"Button (виджет)",example:`import tkinter as tk

def say_hi():
    print("Кнопка нажата!")

root = tk.Tk()
btn = tk.Button(root, text="Нажми меня", command=say_hi)
btn.pack(pady=10)
btn.invoke()
root.mainloop()`,output:"Кнопка нажата!",tags:["кнопка","клик","нажатие","button","command","действие","tkinter"]},{id:"tkinter_entry",name:"tkinter.Entry()",category:"tkinter",categoryLabel:"Графика (Tkinter)",syntax:"entry = tk.Entry(master, width=20)",shortDesc:"Однострочное текстовое поле для ввода данных пользователем. (Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE)",fullDesc:"Аналог функции input() в графическом интерфейсе. Считывается методом entry.get(). Очищается через entry.delete(0, tk.END). Примечание: Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE.",params:[{name:"master",type:"widget",desc:"Родительское окно"},{name:"width",type:"int",desc:"Ширина поля в символах"},{name:"show",type:"str",desc:"Символ маскировки, например '*' для паролей"}],returns:"Entry (виджет)",example:`import tkinter as tk

root = tk.Tk()
entry = tk.Entry(root, width=25)
entry.pack(pady=5)
entry.insert(0, "Python")

def print_text():
    print("Введено:", entry.get())

btn = tk.Button(root, text="Считать", command=print_text)
btn.pack()
btn.invoke()
root.mainloop()`,output:"Введено: Python",tags:["ввод","поле ввода","entry","текст","get","форма","tkinter"]},{id:"tkinter_pack",name:"widget.pack()",category:"tkinter",categoryLabel:"Графика (Tkinter)",syntax:"widget.pack(side='top', fill='none', padx=0, pady=0)",shortDesc:"Менеджер геометрии для простой последовательной упаковки виджетов. (Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE)",fullDesc:"Автоматически упаковывает виджеты друг под другом (по умолчанию) или в ряд. Параметры padx и pady задают отступы. Примечание: Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE.",params:[{name:"side",type:"str",desc:"'top', 'bottom', 'left', 'right'"},{name:"padx / pady",type:"int",desc:"Отступы по горизонтали и вертикали"},{name:"fill",type:"str",desc:"'x', 'y' или 'both' — растяжение виджета"}],returns:"None",example:`import tkinter as tk

root = tk.Tk()
tk.Label(root, text="Сверху").pack(side="top", pady=5)
tk.Button(root, text="Кнопка").pack(pady=10)
root.mainloop()
print("Виджеты упакованы через pack()")`,output:"Виджеты упакованы через pack()",tags:["упаковать","размещение","pack","отступы","позиционирование","tkinter"]},{id:"tkinter_grid",name:"widget.grid()",category:"tkinter",categoryLabel:"Графика (Tkinter)",syntax:"widget.grid(row=0, column=0, padx=5, pady=5)",shortDesc:"Табличный менеджер геометрии (строки и столбцы). (Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE)",fullDesc:"Размещает виджеты в ячейках таблицы. Идеален для аккуратных форм и калькуляторов. Нельзя смешивать с pack() в одном окне! Примечание: Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE.",params:[{name:"row",type:"int",desc:"Номер строки (с 0)"},{name:"column",type:"int",desc:"Номер столбца (с 0)"},{name:"columnspan",type:"int",desc:"Объединение нескольких колонок"},{name:"padx / pady",type:"int",desc:"Отступы между ячейками"}],returns:"None",example:`import tkinter as tk

root = tk.Tk()
tk.Label(root, text="Имя:").grid(row=0, column=0)
tk.Entry(root).grid(row=0, column=1)
tk.Button(root, text="OK").grid(row=1, column=0, columnspan=2)
root.mainloop()
print("Виджеты размещены в сетке grid()")`,output:"Виджеты размещены в сетке grid()",tags:["сетка","таблица","grid","строки","столбцы","ячейка","tkinter"]},{id:"tkinter_geometry",name:"window.geometry()",category:"tkinter",categoryLabel:"Графика (Tkinter)",syntax:"root.geometry('ширинаxвысота+x+y')",shortDesc:"Устанавливает размеры окна и его положение на экране. (Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE)",fullDesc:"Принимает строку вида 'ШиринаxВысота' в пикселях с маленькой латинской буквой 'x' (например: '400x300'). Примечание: Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE.",returns:"None",example:`import tkinter as tk

root = tk.Tk()
root.geometry("500x400") # Ширина 500px, высота 400px
root.mainloop()
print("Размер окна установлен: 500x400")`,output:"Размер окна установлен: 500x400",tags:["размер","ширина","высота","geometry","пиксели","tkinter"]},{id:"tkinter_config",name:"widget.config()",category:"tkinter",categoryLabel:"Графика (Tkinter)",syntax:"widget.config(text='...', bg='...')",shortDesc:"Динамически изменяет свойства уже созданного виджета. (Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE)",fullDesc:"Позволяет обновлять текст, цвета и шрифты надписей или кнопок во время работы программы. Примечание: Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE.",returns:"None",example:`import tkinter as tk

root = tk.Tk()
label = tk.Label(root, text="Старый текст")
label.pack()

def update():
    label.config(text="Новый текст!", fg="green")
    print("Текст надписи обновлен:", label.opts.get("text"))

btn = tk.Button(root, text="Обновить", command=update)
btn.pack()
btn.invoke()
root.mainloop()`,output:"Текст надписи обновлен: Новый текст!",tags:["изменить","свойства","текст","цвет","config","configure","tkinter"]}],bg=({onInsertCode:o,onOpenInSandbox:f,isModal:m=!1,onClose:d})=>{const[N,L]=te.useState(""),[I,v]=te.useState("all"),[R,ae]=te.useState(null),[J,T]=te.useState(null),A=te.useRef(null);te.useEffect(()=>{var y;(y=A.current)==null||y.focus()},[]),te.useEffect(()=>{const y=z=>{var ee;z.key==="/"&&document.activeElement!==A.current?(z.preventDefault(),(ee=A.current)==null||ee.focus()):z.key==="Escape"&&(R?ae(null):m&&d&&d())};return window.addEventListener("keydown",y),()=>window.removeEventListener("keydown",y)},[m,d,R]);const de=te.useMemo(()=>{const y=N.trim().toLowerCase();return og.filter(z=>{if(!(I==="all"||z.category===I))return!1;if(!y)return!0;const j=z.name.toLowerCase().includes(y),b=z.syntax.toLowerCase().includes(y),q=z.shortDesc.toLowerCase().includes(y),B=z.fullDesc.toLowerCase().includes(y),F=z.tags.some(G=>G.toLowerCase().includes(y));return j||b||q||B||F})},[N,I]),me=(y,z)=>{navigator.clipboard.writeText(z),Vn(),T(y),setTimeout(()=>T(null),2e3)};return s.jsx("div",{className:`font-mono text-[#0B0B0F] ${m?"fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 md:p-6":"max-w-[1360px] mx-auto p-3 md:p-6 space-y-5"}`,children:s.jsxs("div",{className:`bg-white border-[1.5px] border-[#E3E3E9] rounded-2xl shadow-xl flex flex-col overflow-hidden ${m?"w-full max-w-5xl max-h-[90vh]":"w-full min-h-[750px]"}`,children:[s.jsxs("div",{className:"p-4 md:p-6 border-b border-[#E3E3E9] bg-gradient-to-r from-[#F7F7FA] to-white flex items-center justify-between gap-4 flex-wrap",children:[s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx("div",{className:"w-10 h-10 rounded-xl bg-gradient-to-br from-[#0A54C4] to-[#5636E0] text-white flex items-center justify-center shadow-xs",children:s.jsx(Tr,{className:"w-5 h-5"})}),s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("h2",{className:"text-[18px] md:text-[20px] font-black tracking-tight text-[#0B0B0F]",children:"Справочник и поиск по функциям Python"}),s.jsxs("span",{className:"text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E3E3E9] text-[#63636E]",children:[og.length," функций"]})]}),s.jsx("p",{className:"text-[12px] text-[#63636E]",children:"Быстрый интерактивный поиск синтаксиса, параметров и примеров кода"})]})]}),s.jsx("div",{className:"flex items-center gap-2",children:m&&d&&s.jsx("button",{onClick:d,className:"p-2 rounded-xl bg-[#F1F1F4] hover:bg-[#E3E3E9] text-[#63636E] hover:text-[#0B0B0F] transition-colors cursor-pointer",title:"Закрыть (Esc)",children:s.jsx(fc,{className:"w-5 h-5"})})})]}),s.jsxs("div",{className:"p-4 md:p-6 border-b border-[#E3E3E9] space-y-3 bg-[#FCFCFD]",children:[s.jsxs("div",{className:"relative",children:[s.jsx(Vl,{className:"w-5 h-5 text-[#63636E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"}),s.jsx("input",{ref:A,type:"text",value:N,onChange:y=>L(y.target.value),placeholder:"Поиск по названию или описанию (например: print, ввод, len, split, рандом)...",className:"w-full bg-white border-2 border-[#E3E3E9] focus:border-[#0A54C4] rounded-xl pl-12 pr-10 py-3 text-[14px] font-mono outline-none shadow-2xs transition-all"}),N&&s.jsx("button",{onClick:()=>L(""),className:"absolute right-3.5 top-1/2 -translate-y-1/2 text-[#63636E] hover:text-[#0B0B0F] p-1 cursor-pointer",title:"Очистить",children:s.jsx(fc,{className:"w-4 h-4"})})]}),s.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none",children:y1.map(y=>s.jsx("button",{onClick:()=>{v(y.id),kn()},className:`px-3 py-1.5 rounded-lg text-[11.5px] font-bold whitespace-nowrap transition-all cursor-pointer ${I===y.id?"bg-[#0A54C4] text-white shadow-xs":"bg-[#F1F1F4] text-[#63636E] hover:bg-[#E3E3E9] hover:text-[#0B0B0F]"}`,children:y.label},y.id))}),s.jsxs("div",{className:"text-[11.5px] text-[#63636E] flex items-center justify-between",children:[s.jsxs("span",{children:["Найдено: ",s.jsx("strong",{children:de.length})]}),s.jsxs("span",{className:"text-[10.5px] text-[#63636E]/70 hidden sm:inline",children:["Нажмите ",s.jsx("strong",{children:"/"})," в любом месте для быстрого перехода к поиску"]})]})]}),s.jsx("div",{className:"flex-1 overflow-y-auto p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:de.length===0?s.jsxs("div",{className:"col-span-full py-16 text-center text-[#63636E] space-y-3",children:[s.jsx(Vl,{className:"w-10 h-10 mx-auto opacity-30"}),s.jsxs("div",{className:"text-[15px] font-bold",children:["Ничего не найдено по запросу «",N,"»"]}),s.jsxs("p",{className:"text-[12px] max-w-sm mx-auto",children:["Попробуй ввести английское название функции (например: ",s.jsx("code",{children:"range"}),", ",s.jsx("code",{children:"append"}),") или ключевое слово (например: ",s.jsx("code",{children:"длина"}),", ",s.jsx("code",{children:"число"}),")."]}),s.jsx("button",{onClick:()=>{L(""),v("all")},className:"px-4 py-2 bg-[#F1F1F4] hover:bg-[#E3E3E9] text-[#0B0B0F] rounded-xl text-[12px] font-bold transition-all cursor-pointer",children:"Сбросить фильтры"})]}):de.map(y=>s.jsxs("div",{className:"bg-[#F7F7FA] hover:bg-white rounded-xl border border-[#E3E3E9] hover:border-[#0A54C4] p-4.5 flex flex-col justify-between transition-all shadow-2xs hover:shadow-sm group space-y-3",children:[s.jsxs("div",{className:"space-y-2.5",children:[s.jsxs("div",{className:"flex items-start justify-between gap-2",children:[s.jsxs("div",{children:[s.jsx("span",{className:"text-[10px] font-extrabold uppercase tracking-wider text-[#0A54C4] bg-[#0A54C4]/10 px-2 py-0.5 rounded-md",children:y.categoryLabel}),s.jsx("h3",{className:"text-[17px] font-black text-[#0B0B0F] mt-1 group-hover:text-[#0A54C4] transition-colors",children:y.name})]}),s.jsx("button",{onClick:()=>me(y.id,y.example),className:"p-1.5 rounded-lg hover:bg-[#E3E3E9] text-[#63636E] transition-colors cursor-pointer",title:"Скопировать пример",children:J===y.id?s.jsx(Vi,{className:"w-4 h-4 text-[#0A7A50]"}):s.jsx(Sr,{className:"w-4 h-4"})})]}),s.jsx("div",{className:"bg-[#16161F] text-[#4FF0A7] px-2.5 py-1.5 rounded-lg text-[12px] font-mono overflow-x-auto",children:s.jsx("code",{children:y.syntax})}),s.jsx("p",{className:"text-[12px] text-[#63636E] leading-relaxed",children:y.shortDesc}),s.jsxs("div",{className:"bg-white border border-[#E3E3E9] rounded-lg p-2.5 text-[11px] space-y-1 font-mono",children:[s.jsx("div",{className:"text-[10px] font-bold uppercase text-[#63636E]",children:"Пример:"}),s.jsx("pre",{className:"text-[#0B0B0F] overflow-x-auto whitespace-pre-wrap leading-tight",children:y.example})]})]}),s.jsxs("div",{className:"pt-2 border-t border-[#E3E3E9] flex items-center justify-between gap-2 text-[11.5px] font-bold",children:[o&&s.jsxs("button",{onClick:()=>{o(y.example),Vn()},className:"text-[#0A54C4] hover:underline flex items-center gap-1 cursor-pointer",children:[s.jsx(_a,{className:"w-3.5 h-3.5"}),s.jsx("span",{children:"Вставить в код"})]}),f&&s.jsxs("button",{onClick:()=>{f(y.example),Vn()},className:"text-[#5636E0] hover:underline flex items-center gap-1 cursor-pointer ml-auto",children:[s.jsx(Yi,{className:"w-3.5 h-3.5"}),s.jsx("span",{children:"Песочница"})]})]})]},y.id))})]})})},b1=`END = "end"
WIDGETS = []
LOG = []
AFTER_QUEUE = []
AFTER_CANCEL_QUEUE = []

class Event:
    def __init__(self, char="", keysym=""):
        self.char = char
        self.keysym = keysym

class Widget:
    def __init__(self, master=None, **kw):
        self.master = master
        self.opts = dict(kw)
        self.layout = None
        self.kind = self.__class__.__name__
        WIDGETS.append(self)
    def pack(self, **kw):
        self.layout = ("pack", kw)
    def grid(self, **kw):
        self.layout = ("grid", kw)
    def place(self, **kw):
        self.layout = ("place", kw)
    def config(self, **kw):
        self.opts.update(kw)
    configure = config
    def cget(self, key):
        return self.opts.get(key, "")
    def bind(self, event, func):
        self.opts["bind:" + event] = func
    def destroy(self):
        if self in WIDGETS:
            WIDGETS.remove(self)

class Tk(Widget):
    def __init__(self, master=None, **kw):
        Widget.__init__(self, master, **kw)
        self._after_counter = 0
    def title(self, t):
        self.opts["title"] = t
    def geometry(self, g):
        self.opts["geometry"] = g
    def resizable(self, *a):
        pass
    def mainloop(self):
        pass
    def after(self, ms, func=None, *args):
        self._after_counter += 1
        after_id = "after#" + str(self._after_counter)
        self.opts["after"] = (ms, func)
        if func is not None:
            AFTER_QUEUE.append((ms, func, args, after_id))
        return after_id
    def after_cancel(self, after_id):
        global AFTER_QUEUE, AFTER_CANCEL_QUEUE
        AFTER_QUEUE = [entry for entry in AFTER_QUEUE if len(entry) < 4 or entry[3] != after_id]
        AFTER_CANCEL_QUEUE.append(after_id)
    def protocol(self, name, func=None):
        self.opts["protocol:" + str(name)] = func

class Label(Widget):
    pass

class Frame(Widget):
    pass

class Button(Widget):
    def invoke(self):
        if "command" in self.opts and self.opts["command"] is not None:
            self.opts["command"]()

class Entry(Widget):
    def __init__(self, master=None, **kw):
        Widget.__init__(self, master, **kw)
        self.text = ""
    def get(self):
        return self.text
    def insert(self, index, s):
        s = str(s)
        if index == 0 or index == "0":
            self.text = s + self.text
        else:
            self.text = self.text + s
    def delete(self, first, last=None):
        self.text = ""

class Listbox(Widget):
    def __init__(self, master=None, **kw):
        Widget.__init__(self, master, **kw)
        self.items = []
        self.item_opts = []
        self.selected = []
    def insert(self, index, *items):
        for it in items:
            if index == "end" or index == END:
                self.items.append(str(it))
                self.item_opts.append({})
            else:
                self.items.insert(int(index), str(it))
                self.item_opts.insert(int(index), {})
    def delete(self, first, last=None):
        if last == "end" or last == END:
            self.items = self.items[:int(first)]
            self.item_opts = self.item_opts[:int(first)]
        elif last is None:
            self.items.pop(int(first))
            self.item_opts.pop(int(first))
        else:
            del self.items[int(first):int(last) + 1]
            del self.item_opts[int(first):int(last) + 1]
        self.selected = []
    def get(self, first, last=None):
        if last is None:
            return self.items[int(first)]
        if last == "end" or last == END:
            return tuple(self.items[int(first):])
        return tuple(self.items[int(first):int(last) + 1])
    def size(self):
        return len(self.items)
    def curselection(self):
        return tuple(self.selected)
    def selection_set(self, index):
        self.selected = [int(index)]
    def selection_clear(self, first=0, last=None):
        self.selected = []
    def itemconfig(self, index, **kw):
        self.item_opts[int(index)].update(kw)
    itemconfigure = itemconfig

class StringVar:
    def __init__(self, value=""):
        self.v = value
    def get(self):
        return self.v
    def set(self, v):
        self.v = v

class IntVar(StringVar):
    def __init__(self, value=0):
        StringVar.__init__(self, value)

class BooleanVar(StringVar):
    def __init__(self, value=False):
        self.v = bool(value)
    def get(self):
        return bool(self.v)
    def set(self, v):
        self.v = bool(v)

class Scale(Widget):
    def __init__(self, master=None, **kw):
        Widget.__init__(self, master, **kw)
        self.val = kw.get("from_", kw.get("from", 0))
    def get(self):
        return self.val
    def set(self, val):
        self.val = int(val) if isinstance(val, (int, float)) else val
        if "command" in self.opts and self.opts["command"] is not None:
            self.opts["command"](str(self.val))

class Checkbutton(Widget):
    def __init__(self, master=None, **kw):
        Widget.__init__(self, master, **kw)
        self.var = kw.get("variable", None)
    def select(self):
        if self.var is not None:
            self.var.set(True)
    def deselect(self):
        if self.var is not None:
            self.var.set(False)
    def toggle(self):
        if self.var is not None:
            self.var.set(not self.var.get())
`,w1=`import tkinter
ANSWER_YES = True

def _show(kind, title, message):
    tkinter.LOG.append((kind, title, message))
    print("[" + kind + "] " + str(title) + ": " + str(message))

def showinfo(title="", message="", **kw):
    _show("info", title, message)
    return "ok"

def showwarning(title="", message="", **kw):
    _show("warning", title, message)
    return "ok"

def showerror(title="", message="", **kw):
    _show("error", title, message)
    return "ok"

def askyesno(title="", message="", **kw):
    _show("вопрос", title, message)
    return ANSWER_YES
`,v1=`import tkinter

CHOSEN_DIR = "C:/Music"

def askdirectory(**kw):
    tkinter.LOG.append(("filedialog", "Выбор папки", CHOSEN_DIR))
    return CHOSEN_DIR

def askopenfilename(**kw):
    return ""

def asksaveasfilename(**kw):
    return ""
`,ug=`# Pygame & Pygame.mixer stub for Skulpt

class _Music:
    def __init__(self):
        self._current_track = ""
        self._is_playing = False
        self._is_paused = False
        self._volume = 1.0

    def load(self, path):
        self._current_track = str(path)

    def play(self, loops=0, start=0.0):
        self._is_playing = True
        self._is_paused = False

    def pause(self):
        if self._is_playing:
            self._is_paused = True

    def unpause(self):
        if self._is_playing:
            self._is_paused = False

    def stop(self):
        self._is_playing = False
        self._is_paused = False

    def set_volume(self, vol):
        self._volume = max(0.0, min(1.0, float(vol)))

    def get_volume(self):
        return self._volume

    def get_busy(self):
        return self._is_playing and not self._is_paused

class _Sound:
    def __init__(self, file):
        self.file = str(file)
        self._volume = 1.0
        self._play_count = 0

    def play(self, loops=0, maxtime=0, fade_ms=0):
        self._play_count = self._play_count + 1
        mixer._sound_queue.append((self.file, self._volume))

    def stop(self):
        pass

    def set_volume(self, vol):
        self._volume = max(0.0, min(1.0, float(vol)))

    def get_volume(self):
        return self._volume

class _Mixer:
    def __init__(self):
        self.music = _Music()
        self._sound_queue = []

    def init(self, *a, **kw):
        pass

    def Sound(self, file):
        return _Sound(file)

    def stop(self):
        self.music.stop()
        self._sound_queue = []

    def quit(self):
        self.stop()

mixer = _Mixer()

def init():
    pass

def quit():
    mixer.quit()
`,cg=`# OS module stub for Skulpt

class _Path:
    def join(self, *parts):
        res = []
        for p in parts:
            p_str = str(p).rstrip("/\\\\")
            if p_str:
                res.append(p_str)
        return "/".join(res)

    def isdir(self, p):
        s = str(p).strip()
        if not s:
            return False
        return not any(s.lower().endswith(ext) for ext in [".mp3", ".wav", ".ogg", ".txt", ".json", ".jpg", ".png", ".py"])

    def isfile(self, p):
        s = str(p).strip()
        if not s:
            return False
        return any(s.lower().endswith(ext) for ext in [".mp3", ".wav", ".ogg", ".txt", ".json", ".jpg", ".png", ".py"])

    def exists(self, p):
        return bool(str(p).strip())

    def split(self, p):
        s = str(p)
        if "/" in s:
            parts = s.rsplit("/", 1)
            return (parts[0], parts[1])
        if "\\\\" in s:
            parts = s.rsplit("\\\\", 1)
            return (parts[0], parts[1])
        return ("", s)

    def splitext(self, p):
        s = str(p)
        dot = s.rfind(".")
        if dot != -1 and dot > s.rfind("/"):
            return (s[:dot], s[dot:])
        return (s, "")

path = _Path()

DEFAULT_MUSIC_FILES = [
    "01 Intro.mp3",
    "02 Synthwave Dream.mp3",
    "03 Cyberpunk City.ogg",
    "04 Neon Lights.wav",
    "05 Retro Funk.MP3",
    "cover.jpg",
    "readme.txt",
    "Старое"
]

def listdir(p="."):
    p_str = str(p).strip()
    if not p_str:
        raise FileNotFoundError("[Errno 2] No such file or directory: ''")
    return list(DEFAULT_MUSIC_FILES)
`,_1=`
FILES = {}
class FileNotFoundError(Exception):
    pass
class _File:
    def __init__(self, name, mode):
        self.name = name
        self.mode = mode
        if "r" in mode:
            if name not in FILES:
                raise FileNotFoundError("[Errno 2] No such file or directory: '" + name + "'")
            self.data = FILES[name]
        elif "a" in mode:
            self.data = FILES.get(name, "")
        else:
            self.data = ""
        self.pos = 0
    def read(self):
        r = self.data[self.pos:]
        self.pos = len(self.data)
        return r
    def readlines(self):
        return [l + "\\n" for l in self.read().split("\\n") if l != ""]
    def write(self, s):
        self.data = self.data + s
    def close(self):
        if "r" not in self.mode:
            FILES[self.name] = self.data
    def __enter__(self):
        return self
    def __exit__(self, a, b, c):
        self.close()
def open(name, mode="r", encoding=None):
    return _File(name, mode)
`,k1=`
class JSONDecodeError(ValueError):
    pass
def _esc(s, ea):
    s = s.replace("\\\\", "\\\\\\\\").replace('"', '\\\\"').replace("\\n", "\\\\n")
    return '"' + s + '"'
def dumps(o, ensure_ascii=True, indent=None, _lvl=0):
    pad = "" if indent is None else "\\n" + " " * (indent * (_lvl + 1))
    end = "" if indent is None else "\\n" + " " * (indent * _lvl)
    sep = ", " if indent is None else ","
    if o is None: return "null"
    if o is True: return "true"
    if o is False: return "false"
    if isinstance(o, (int, float)): return str(o)
    if isinstance(o, str): return _esc(o, ensure_ascii)
    if isinstance(o, (list, tuple)):
        if len(o) == 0: return "[]"
        return "[" + sep.join([pad + dumps(x, ensure_ascii, indent, _lvl + 1) for x in o]) + end + "]"
    if isinstance(o, dict):
        if len(o) == 0: return "{}"
        return "{" + sep.join([pad + _esc(str(k), ensure_ascii) + ": " + dumps(o[k], ensure_ascii, indent, _lvl + 1) for k in o]) + end + "}"
    raise TypeError("Object of type " + type(o).__name__ + " is not JSON serializable")
def dump(o, f, ensure_ascii=True, indent=None):
    f.write(dumps(o, ensure_ascii, indent))
class _P:
    def __init__(self, s):
        self.s = s
        self.i = 0
    def ws(self):
        while self.i < len(self.s) and self.s[self.i] in " \\t\\n\\r":
            self.i += 1
    def err(self, m):
        raise JSONDecodeError(m + ": char " + str(self.i))
    def val(self):
        self.ws()
        if self.i >= len(self.s): self.err("Expecting value")
        c = self.s[self.i]
        if c == "{": return self.obj()
        if c == "[": return self.arr()
        if c == '"': return self.str_()
        for w, v in (("true", True), ("false", False), ("null", None)):
            if self.s[self.i:self.i + len(w)] == w:
                self.i += len(w)
                return v
        j = self.i
        while j < len(self.s) and self.s[j] in "-+.0123456789eE": j += 1
        if j == self.i: self.err("Expecting value")
        t = self.s[self.i:j]
        self.i = j
        if "." in t or "e" in t or "E" in t: return float(t)
        return int(t)
    def str_(self):
        self.i += 1
        r = ""
        while True:
            if self.i >= len(self.s): self.err("Unterminated string")
            c = self.s[self.i]
            if c == '"':
                self.i += 1
                return r
            if c == "\\\\":
                self.i += 1
                n = self.s[self.i]
                r += {"n": "\\n", "t": "\\t"}.get(n, n)
            else:
                r += c
            self.i += 1
    def arr(self):
        self.i += 1
        r = []
        self.ws()
        if self.s[self.i] == "]":
            self.i += 1
            return r
        while True:
            r.append(self.val())
            self.ws()
            c = self.s[self.i] if self.i < len(self.s) else ""
            self.i += 1
            if c == "]": return r
            if c != ",": self.err("Expecting ',' delimiter")
    def obj(self):
        self.i += 1
        r = {}
        self.ws()
        if self.s[self.i] == "}":
            self.i += 1
            return r
        while True:
            self.ws()
            if self.s[self.i] != '"': self.err("Expecting property name enclosed in double quotes")
            k = self.str_()
            self.ws()
            if self.s[self.i] != ":": self.err("Expecting ':' delimiter")
            self.i += 1
            r[k] = self.val()
            self.ws()
            c = self.s[self.i] if self.i < len(self.s) else ""
            self.i += 1
            if c == "}": return r
            if c != ",": self.err("Expecting ',' delimiter")
def loads(s):
    p = _P(s)
    v = p.val()
    p.ws()
    if p.i != len(s): p.err("Extra data")
    return v
def load(f):
    return loads(f.read())
`,E1=`"""Учебная копия requests: отвечает готовыми примерами без доступа в интернет."""

class RequestException(Exception):
    pass

class _Exceptions:
    RequestException = RequestException

exceptions = _Exceptions()
_dog_number = 0
_dog_files = {
    "husky": "n02110185_13704.jpg",
    "pembroke": "n02113023_7254.jpg",
    "pug": "n02110958_7698.jpg",
    "shiba": "mamehiko02.jpg",
    "samoyed": "n02111889_15299.jpg",
    "dalmatian": "cooper2.jpg",
}

class Response:
    def __init__(self, text="", data=None, content="", status_code=200):
        self.text = text
        self._data = data if data is not None else {}
        self.content = content
        self.status_code = status_code

    def json(self):
        return self._data

    def raise_for_status(self):
        if self.status_code >= 400:
            raise RequestException("Сервис вернул ошибку " + str(self.status_code))

def get(url, params=None, timeout=None, **kwargs):
    global _dog_number
    address = str(url)
    options = params if params is not None else {}

    if "wttr.in" in address:
        city = address.split("wttr.in/", 1)[1].split("?", 1)[0]
        if "OFFLINE" in city.upper():
            raise RequestException("Нет связи со станцией")
        if "j1" in str(options.get("format", "")):
            return Response(data={"weather": [
                {"mintempC": "-5", "maxtempC": "-1"},
                {"mintempC": "-3", "maxtempC": "2"},
                {"mintempC": "0", "maxtempC": "4"},
            ]})
        if "абырвалг" in city.lower() or "несуществ" in city.lower():
            return Response(text="Unknown location")
        return Response(text="-3°C|Пасмурно")

    if "dog.ceo/api/breeds/list/all" in address:
        return Response(data={"message": {"husky": [], "pembroke": [], "pug": [], "shiba": [], "samoyed": [], "dalmatian": []}, "status": "success"})

    if "dog.ceo/api/" in address:
        if "/breed/" in address:
            breed = address.split("/breed/", 1)[1].split("/", 1)[0]
        else:
            breeds = ["husky", "pembroke", "pug", "shiba", "samoyed", "dalmatian"]
            breed = breeds[_dog_number % len(breeds)]
            _dog_number += 1
        return Response(data={
            "message": "https://images.dog.ceo/breeds/" + breed + "/" + _dog_files.get(breed, "n02110185_1469.jpg"),
            "status": "success",
        })

    if "images.dog.ceo" in address:
        return Response(content=address)

    return Response(text="", status_code=404)
`,T1=`"""Минимальная BytesIO для примера с изображениями в браузерном тренажёре."""

class BytesIO:
    def __init__(self, value=b""):
        self.value = value

    def getvalue(self):
        return self.value

    def read(self):
        return self.value
`,S1=`"""Учебная замена Pillow для браузерного тренажёра."""

class _Image:
    def __init__(self, source):
        self.source = str(source)
        self.size = (800, 600)

    def thumbnail(self, size):
        self.size = size

class Image:
    @staticmethod
    def open(stream):
        return _Image(stream.getvalue())

class ImageTk:
    @staticmethod
    def PhotoImage(image):
        return image.source
`,N1=`"""Минимальная замена Pillow Image для демонстрации загрузки и размера."""

class _Image:
    def __init__(self, source):
        self.source = str(source)
        self.size = (800, 600)

    def thumbnail(self, size):
        self.size = size

def open(stream):
    return _Image(stream.getvalue())
`,A1=`"""Передаёт ссылку на изображение в виртуальный Tkinter предпросмотр."""

def PhotoImage(image):
    return image.source
`,wc="python_virtual_files";function Yl(){if(typeof window>"u")return{};try{const o=localStorage.getItem(wc);return o?JSON.parse(o):{}}catch{return{}}}function pc(o){if(!(typeof window>"u"))try{localStorage.setItem(wc,JSON.stringify(o))}catch{}}function vc(){if(!(typeof window>"u"))try{localStorage.removeItem(wc)}catch{}}let Hi=null;function wg(){return typeof window>"u"?Promise.resolve():window.Sk&&window.Sk.importMainWithBody?(dg(),Promise.resolve()):Hi||(Hi=new Promise((o,f)=>{const m=d=>new Promise((N,L)=>{if(document.querySelector(`script[src="${d}"]`)){N();return}const I=document.createElement("script");I.src=d,I.async=!1,I.onload=()=>N(),I.onerror=v=>L(v),document.head.appendChild(I)});m("https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js").then(()=>m("https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js")).then(()=>{dg(),o()}).catch(d=>{console.warn("Failed loading Skulpt CDN",d),Hi=null,f(d)})}),Hi)}function dg(){const o=window.Sk;o&&(o.builtinFiles||(o.builtinFiles={files:{}}),o.builtinFiles.files||(o.builtinFiles.files={}),delete o.builtinFiles.files["src/lib/tkinter.js"],delete o.builtinFiles.files["src/lib/tkinter/__init__.js"],delete o.builtinFiles.files["src/lib/json.js"],delete o.builtinFiles.files["src/lib/json/__init__.js"],delete o.builtinFiles.files["src/lib/os.py"],delete o.builtinFiles.files["src/lib/os.js"],delete o.builtinFiles.files["src/lib/os/__init__.js"],delete o.builtinFiles.files["src/lib/os/__init__.py"],o.builtinFiles.files["src/lib/tkinter/__init__.py"]=b1,o.builtinFiles.files["src/lib/tkinter/messagebox.py"]=w1,o.builtinFiles.files["src/lib/tkinter/filedialog.py"]=v1,o.builtinFiles.files["src/lib/_vfs.py"]=_1,o.builtinFiles.files["src/lib/json/__init__.py"]=k1,o.builtinFiles.files["src/lib/pygame/__init__.py"]=ug,o.builtinFiles.files["src/lib/pygame.py"]=ug,o.builtinFiles.files["src/lib/os.py"]=cg,o.builtinFiles.files["src/lib/os/__init__.py"]=cg,o.builtinFiles.files["src/lib/requests.py"]=E1,o.builtinFiles.files["src/lib/io.py"]=T1,o.builtinFiles.files["src/lib/PIL/__init__.py"]=S1,o.builtinFiles.files["src/lib/PIL/Image.py"]=N1,o.builtinFiles.files["src/lib/PIL/ImageTk.py"]=A1)}const j1="Программа работает слишком долго. Похоже, цикл while никогда не заканчивается — проверь, меняется ли переменная в условии";async function Er(o,f={}){await wg();const m=window.Sk;if(!m)return{success:!1,output:"Ошибка: Skulpt не загружен",logs:[],error:"Интерпретатор не готов"};m.yieldLimit=100;let d="",N=0,L=!1;const I=1e3,v="Программа напечатала слишком много строк. Похоже, цикл не заканчивается — проверь, меняется ли переменная в условии",R=[],ae=f.inputs?[...f.inputs]:void 0,J=f.timeoutMs??5e3;let T=Date.now();m.configure({output:y=>{var ee;d+=y;for(let j=0;j<y.length;j++)y[j]===`
`&&N++;if(N>I)throw L=!0,new Error(v);const z=y.trim();z&&R.push(z),(ee=f.onOutput)==null||ee.call(f,y)},read:y=>{if(m.builtinFiles&&m.builtinFiles.files){if(m.builtinFiles.files[y]!==void 0)return m.builtinFiles.files[y];const z=y.replace(/\.js$/,"/__init__.js");if(m.builtinFiles.files[z]!==void 0)return m.builtinFiles.files[z];const ee=y.replace(/\.py$/,"/__init__.py");if(m.builtinFiles.files[ee]!==void 0)return m.builtinFiles.files[ee]}throw new Error(`Модуль не найден: '${y}'`)},killableWhile:!0,killableFor:!0,inputfun:y=>{var z,ee;if(y&&((z=f.onOutput)==null||z.call(f,y)),ae!==void 0){const j=ae.length>0?ae.shift():"";return(ee=f.onOutput)==null||ee.call(f,j+`
`),T=Date.now(),Promise.resolve(j)}return f.onInput?f.onInput(y).then(j=>(T=Date.now(),j)):Promise.resolve("")},inputfunTakesPrompt:!0,__future__:m.python3});let A=null;try{A=await m.misceval.asyncToPromise(()=>m.importModule("_vfs",!1,!0)),m.builtins.open=A.$d.open,m.builtins.FileNotFoundError=A.$d.FileNotFoundError;const y=f.virtualFiles??Yl();A.$d.FILES=new m.builtin.dict([]);for(const[z,ee]of Object.entries(y))m.abstr.objectSetItem(A.$d.FILES,new m.builtin.str(z),new m.builtin.str(ee))}catch(y){console.warn("VFS init error:",y)}try{const y=m.sysmodules?m.sysmodules.quick$lookup(new m.builtin.str("tkinter")):null;y&&y.$d&&(y.$d.WIDGETS=new m.builtin.list([]),y.$d.LOG=new m.builtin.list([]),y.$d.AFTER_QUEUE=new m.builtin.list([]),y.$d.AFTER_CANCEL_QUEUE=new m.builtin.list([]));const z=m.sysmodules?m.sysmodules.quick$lookup(new m.builtin.str("pygame")):null;z&&z.$d&&z.$d.mixer&&z.$d.mixer.$d&&(z.$d.mixer.$d._sound_queue=new m.builtin.list([]))}catch{}const de=f.testCode?o+`
`+f.testCode:o,me=()=>{var z;let y={};if(A&&A.$d&&A.$d.FILES)try{const ee=m.ffi.remapToJs(A.$d.FILES);ee&&typeof ee=="object"&&(y=ee,f.persistFiles!==!1&&pc(y),(z=f.onFilesChanged)==null||z.call(f,y))}catch(ee){console.warn("Remap VFS files warning:",ee)}return y};try{await m.misceval.asyncToPromise(()=>m.importMainWithBody("<stdin>",!1,de,!0),{"*":z=>{var ee;if((ee=f.isStopped)!=null&&ee.call(f))throw new Error("🛑 Остановлено пользователем");if(L||N>I)throw new Error(v);if(!(z&&z.data&&z.data.type==="Sk.promise")&&Date.now()-T>J)throw new Error(j1)}});const y=me();return{success:!0,output:d,logs:R,files:y}}catch(y){const z=me();let ee=y.toString?y.toString():String(y);(L||N>I||ee.includes("слишком много строк"))&&(ee=v);const j=ee.match(/line\s+(\d+)/i)||ee.match(/строка\s+(\d+)/i),b=j?parseInt(j[1],10):void 0;return{success:!1,output:d,logs:R,files:z,error:ee,errorLine:b}}}function C1(o){let f=o.replace(/"""[\s\S]*?"""/g,'""').replace(/'''[\s\S]*?'''/g,"''");return f=f.replace(/"(?:\\.|[^"\\])*"/g,'""').replace(/'(?:\\.|[^'\\])*'/g,"''"),f=f.replace(/#.*$/gm,""),f}function fg(o){return o.split(`
`).map(f=>f.trimEnd()).join(`
`).trim()}async function D1(o,f){const m=f.trim(),d=o.exercise.starterCode.trim();if(m===d||m==="")return{passed:!1,message:"Ты ещё ничего не изменил.",hint:"Напиши код решения задачи в редакторе."};const N=C1(f);if(o.exercise.codeCheck){const L=o.exercise.codeCheck(N,f);if(L&&!L.passed)return L}for(let L=0;L<o.exercise.tests.length;L++){const I=o.exercise.tests[L],v=await Er(f,{inputs:I.inputs,testCode:o.exercise.testCode});if(!v.success)return{passed:!1,message:`Ошибка при выполнении: ${v.error}`,hint:"Проверь правильность синтаксиса и отступов."};const R=fg(v.output),ae=fg(I.expected);if(R!==ae){const J=I.inputs.length>0?I.inputs.join(", "):"(нет ввода)";return{passed:!1,message:`Тест ${L+1} не пройден.
Ввели: ${J}
Ждали:
${ae}
Получилось:
${R}`,hint:o.exercise.hint}}}return{passed:!0,message:"Все тесты успешно пройдены!"}}const vg=({isOpen:o,onClose:f,onFilesChanged:m})=>{const[d,N]=te.useState({}),[L,I]=te.useState(null),[v,R]=te.useState(!1),[ae,J]=te.useState(!1),[T,A]=te.useState(""),de=()=>{const b=Yl();N(b);const q=Object.keys(b);q.length>0?(!L||!b[L])&&I(q[0]):I(null)};if(te.useEffect(()=>{o&&de()},[o]),!o)return null;const me=Object.keys(d),y=()=>{window.confirm("Удалить все созданные виртуальные файлы?")&&(vc(),N({}),I(null),m==null||m())},z=(b,q)=>{q.stopPropagation();const B={...d};if(delete B[b],pc(B),N(B),L===b){const F=Object.keys(B);I(F.length>0?F[0]:null)}m==null||m()},ee=()=>{!L||d[L]===void 0||(navigator.clipboard.writeText(d[L]),R(!0),setTimeout(()=>R(!1),1500))},j=b=>{b.preventDefault();const q=T.trim();if(!q)return;if(d[q]!==void 0){alert("Файл с таким именем уже существует");return}const B={...d,[q]:""};pc(B),N(B),I(q),A(""),J(!1),m==null||m()};return s.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4",children:s.jsxs("div",{className:"bg-white rounded-2xl border-[1.5px] border-[#E3E3E9] shadow-2xl max-w-2xl w-full flex flex-col max-h-[85vh] overflow-hidden animate-in fade-in zoom-in-95 duration-150",children:[s.jsxs("div",{className:"flex items-center justify-between p-4 border-b border-[#E3E3E9] bg-[#F7F7FA]",children:[s.jsxs("div",{className:"flex items-center gap-2.5",children:[s.jsx("div",{className:"w-8 h-8 rounded-lg bg-[#0A7A50]/15 text-[#0A7A50] flex items-center justify-center",children:s.jsx(hc,{className:"w-4 h-4"})}),s.jsxs("div",{children:[s.jsx("h3",{className:"text-[15px] font-black text-[#0B0B0F]",children:"Виртуальные файлы программы"}),s.jsxs("p",{className:"text-[11px] text-[#63636E]",children:["Файлы, созданные через ",s.jsx("code",{className:"text-[#0A54C4]",children:"open(...)"})," в Python (сохраняются между запусками)"]})]})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[me.length>0&&s.jsxs("button",{onClick:y,className:"px-2.5 py-1.5 rounded-lg border border-[#D4126C]/30 text-[#D4126C] hover:bg-[#D4126C]/10 text-[11px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer",title:"Очистить все файлы",children:[s.jsx(Xi,{className:"w-3.5 h-3.5"}),s.jsx("span",{children:"Очистить все"})]}),s.jsx("button",{onClick:f,className:"p-1.5 rounded-lg hover:bg-[#E3E3E9] text-[#63636E] transition-colors cursor-pointer",children:s.jsx(fc,{className:"w-4 h-4"})})]})]}),me.length===0?s.jsxs("div",{className:"p-8 text-center space-y-3",children:[s.jsx("div",{className:"w-12 h-12 rounded-full bg-[#F1F1F4] text-[#63636E] flex items-center justify-center mx-auto",children:s.jsx(ag,{className:"w-6 h-6"})}),s.jsx("p",{className:"text-[13px] font-bold text-[#0B0B0F]",children:"Пока нет созданных файлов"}),s.jsx("p",{className:"text-[12px] text-[#63636E] max-w-md mx-auto",children:"Когда твоя программа выполнит код записи в файл, например:"}),s.jsx("pre",{className:"bg-[#15151D] text-[#4FF0A7] p-3 rounded-xl text-[12px] font-mono inline-block text-left max-w-md",children:`with open("notes.txt", "w") as f:
    f.write("Привет из Python!")`}),s.jsx("p",{className:"text-[11.5px] text-[#63636E]",children:"Файл автоматически появится здесь и сохранится даже после перезапуска!"}),ae?s.jsxs("form",{onSubmit:j,className:"flex items-center justify-center gap-2 mt-3",children:[s.jsx("input",{type:"text",value:T,onChange:b=>A(b.target.value),placeholder:"Имя файла (напр. data.txt)",className:"px-3 py-1.5 text-[12px] border border-[#E3E3E9] rounded-lg outline-none font-mono",autoFocus:!0}),s.jsx("button",{type:"submit",className:"px-3 py-1.5 bg-[#0A7A50] text-white text-[12px] font-bold rounded-lg cursor-pointer",children:"Добавить"}),s.jsx("button",{type:"button",onClick:()=>J(!1),className:"px-2.5 py-1.5 text-[12px] text-[#63636E] hover:text-[#0B0B0F] cursor-pointer",children:"Отмена"})]}):s.jsx("div",{children:s.jsxs("button",{onClick:()=>J(!0),className:"mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0A7A50] text-white text-[11.5px] font-bold rounded-lg hover:brightness-110 cursor-pointer shadow-xs",children:[s.jsx(lg,{className:"w-3.5 h-3.5"}),s.jsx("span",{children:"Создать тестовый файл вручную"})]})})]}):s.jsxs("div",{className:"flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden min-h-[300px]",children:[s.jsxs("div",{className:"md:col-span-4 border-r border-[#E3E3E9] p-2 space-y-1 overflow-y-auto bg-[#FAFAFC]",children:[s.jsxs("div",{className:"flex items-center justify-between px-2 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#63636E]",children:[s.jsxs("span",{children:["Файлы (",me.length,")"]}),s.jsxs("button",{onClick:()=>J(!0),className:"text-[#0A7A50] hover:underline flex items-center gap-0.5 font-bold cursor-pointer",children:[s.jsx(lg,{className:"w-3 h-3"}),s.jsx("span",{children:"Создать"})]})]}),ae&&s.jsxs("form",{onSubmit:j,className:"p-2 bg-white rounded-lg border border-[#0A7A50] space-y-1.5",children:[s.jsx("input",{type:"text",value:T,onChange:b=>A(b.target.value),placeholder:"Имя файла...",className:"w-full px-2 py-1 text-[11px] border border-[#E3E3E9] rounded font-mono outline-none",autoFocus:!0}),s.jsxs("div",{className:"flex items-center justify-end gap-1",children:[s.jsx("button",{type:"button",onClick:()=>J(!1),className:"px-2 py-0.5 text-[10px] text-[#63636E]",children:"Отмена"}),s.jsx("button",{type:"submit",className:"px-2 py-0.5 text-[10px] bg-[#0A7A50] text-white rounded font-bold",children:"OK"})]})]}),me.map(b=>{const q=L===b,B=d[b]||"";B.split(`
`).length;const F=new Blob([B]).size;return s.jsxs("div",{onClick:()=>I(b),className:`flex items-center justify-between p-2 rounded-xl text-[12px] font-mono cursor-pointer transition-colors group ${q?"bg-[#0A7A50]/15 text-[#0A7A50] font-bold border border-[#0A7A50]/30":"hover:bg-[#EAEAEF] text-[#0B0B0F]"}`,children:[s.jsxs("div",{className:"flex items-center gap-2 truncate",children:[s.jsx(ag,{className:"w-3.5 h-3.5 shrink-0"}),s.jsx("span",{className:"truncate",children:b})]}),s.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[s.jsxs("span",{className:"text-[10px] text-[#63636E]",children:[F," б"]}),s.jsx("button",{onClick:G=>z(b,G),className:"opacity-0 group-hover:opacity-100 p-1 hover:text-[#D4126C] rounded transition-opacity",title:"Удалить файл",children:s.jsx(Xi,{className:"w-3 h-3"})})]})]},b)})]}),s.jsx("div",{className:"md:col-span-8 flex flex-col bg-[#15151D] text-[#E3E3E9] overflow-hidden",children:L?s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"flex items-center justify-between p-3 border-b border-[#2C2C3A] bg-[#1E1E28] text-[11px] font-mono",children:[s.jsx("span",{className:"text-[#4FF0A7] font-bold",children:L}),s.jsx("button",{onClick:ee,className:"flex items-center gap-1 px-2 py-1 rounded bg-[#2C2C3A] hover:bg-[#38384A] text-white cursor-pointer transition-colors text-[10.5px]",children:v?s.jsxs(s.Fragment,{children:[s.jsx(Vi,{className:"w-3 h-3 text-[#4FF0A7]"}),s.jsx("span",{children:"Скопировано"})]}):s.jsxs(s.Fragment,{children:[s.jsx(Sr,{className:"w-3 h-3"}),s.jsx("span",{children:"Копировать"})]})})]}),s.jsx("div",{className:"flex-1 p-3 font-mono text-[12px] overflow-auto whitespace-pre leading-relaxed select-text",children:d[L]||s.jsx("span",{className:"text-[#8E8EA0] italic",children:"(файл пуст)"})})]}):s.jsx("div",{className:"flex-1 flex items-center justify-center text-[#8E8EA0] text-[12px]",children:"Выберите файл слева для просмотра"})})]}),s.jsxs("div",{className:"p-3 border-t border-[#E3E3E9] bg-[#F7F7FA] flex items-center justify-between text-[11px] text-[#63636E]",children:[s.jsxs("span",{children:["Всего файлов: ",me.length]}),s.jsx("button",{onClick:f,className:"px-3 py-1.5 bg-[#0B0B0F] hover:bg-[#2C2C3A] text-white font-bold rounded-lg cursor-pointer transition-colors text-[11.5px]",children:"Закрыть"})]})]})})};function ce(o){const f=o==null?void 0:o.$d;if(!f)return;const m=window.Sk;return typeof f.quick$lookup!="function"?f:new Proxy({},{get:(d,N)=>typeof N=="string"?f.quick$lookup(new m.builtin.str(N)):void 0,set:(d,N,L)=>typeof N!="string"?!1:(m.abstr.objectSetItem(f,new m.builtin.str(N),L),!0)})}function Gi(){var v,R,ae,J;const o=typeof window<"u"?window.Sk:null;if(!o||!o.sysmodules)return{hasTk:!1,root:null,widgets:[],log:[]};let f=null;try{f=o.sysmodules.quick$lookup(new o.builtin.str("tkinter"))}catch{}if(!f||!f.$d)return{hasTk:!1,root:null,widgets:[],log:[]};const m=f.$d.WIDGETS&&f.$d.WIDGETS.v?f.$d.WIDGETS.v:[],d=f.$d.LOG&&f.$d.LOG.v?f.$d.LOG.v:[];if(m.length===0)return{hasTk:!1,root:null,widgets:[],log:[]};let N=null;const L=[];for(let T=0;T<m.length;T++){const A=m[T];if(!A)continue;let de="Widget";ce(A)&&ce(A).kind?de=typeof ce(A).kind=="string"?ce(A).kind:ce(A).kind.v||"Widget":A.kind&&(de=typeof A.kind=="string"?A.kind:A.kind.v||"Widget");let me={};if(ce(A)&&ce(A).opts)try{const X=o.ffi.remapToJs(ce(A).opts);X&&typeof X=="object"&&(me=X)}catch{}let y=null,z={};if(ce(A)&&ce(A).layout&&ce(A).layout.v){const X=ce(A).layout.v;if(X.length>=2){y=((v=X[0])==null?void 0:v.v)||X[0];try{z=o.ffi.remapToJs(X[1])||{}}catch{}}}let ee="";ce(A)&&ce(A).text!==void 0?ee=typeof ce(A).text=="string"?ce(A).text:ce(A).text.v!==void 0?String(ce(A).text.v):String(ce(A).text):A.text!==void 0&&(ee=typeof A.text=="string"?A.text:A.text.v!==void 0?String(A.text.v):String(A.text));let j=[];ce(A)&&ce(A).items&&ce(A).items.v&&(j=ce(A).items.v.map(X=>X&&X.v!==void 0?String(X.v):String(X)));let b=[];if(ce(A)&&ce(A).item_opts&&ce(A).item_opts.v)try{const X=o.ffi.remapToJs(ce(A).item_opts);Array.isArray(X)&&(b=X)}catch{}let q=[];ce(A)&&ce(A).selected&&ce(A).selected.v&&(q=ce(A).selected.v.map(X=>X&&X.v!==void 0?Number(X.v):Number(X)));let B;ce(A)&&ce(A).val!==void 0?B=typeof ce(A).val=="number"?ce(A).val:ce(A).val.v!==void 0?Number(ce(A).val.v):Number(ce(A).val):A.val!==void 0?B=typeof A.val=="number"?A.val:A.val.v!==void 0?Number(A.val.v):Number(A.val):me.from_!==void 0?B=Number(me.from_):me.from!==void 0&&(B=Number(me.from));let F;const G=((R=ce(A))==null?void 0:R.var)||A.var;if(G){const X=((ae=ce(G))==null?void 0:ae.v)!==void 0?ce(G).v:G.v;F=(X==null?void 0:X.v)!==void 0?!!X.v:!!X}const ne={pyWidget:A,id:T,kind:de,master:((J=ce(A))==null?void 0:J.master)||A.master,opts:me,layoutType:y,layoutOpts:z,text:ee,items:j,itemOpts:b,selected:q,val:B,isChecked:F};de==="Tk"?N=ne:L.push(ne)}const I=[];for(let T=0;T<d.length;T++){const A=d[T];try{const de=o.ffi.remapToJs(A);Array.isArray(de)&&de.length>=3&&I.push({kind:String(de[0]),title:String(de[1]),message:String(de[2])})}catch{}}return{hasTk:N!==null||L.length>0,root:N,widgets:L,log:I}}const _g=({onStop:o,onRefresh:f,isAlive:m})=>{var _,h,U,le;const[d,N]=te.useState(()=>Gi()),[L,I]=te.useState(null),[v,R]=te.useState(0),ae=te.useRef(new Set),J=te.useRef(new Map),T=te.useRef(m);T.current=m;const A=te.useCallback(()=>{var x,C,S;const u=typeof window<"u"?window.Sk:null;if(!(!u||!u.sysmodules))try{const Z=u.sysmodules.quick$lookup(new u.builtin.str("pygame")),W=(S=(C=(x=Z==null?void 0:Z.$d)==null?void 0:x.mixer)==null?void 0:C.$d)==null?void 0:S._sound_queue;if(W&&Array.isArray(W.v)&&W.v.length>0){const P=W.v.splice(0,W.v.length);for(const Y of P)try{const Q=u.ffi.remapToJs(Y);if(Array.isArray(Q)&&Q.length>=1){const oe=String(Q[0]),ge=Q.length>=2?Number(Q[1]):1;c1(oe,ge)}}catch{}}}catch{}},[]),de=te.useRef(()=>{}),me=te.useCallback(()=>{A();const u=Gi();if(N(u),u.log.length>v){const x=u.log[u.log.length-1];I(x),R(u.log.length)}T.current&&de.current()},[v,A]);if(de.current=()=>{var x,C,S;const u=typeof window<"u"?window.Sk:null;if(!(!u||!u.sysmodules||!T.current))try{const Z=u.sysmodules.quick$lookup(new u.builtin.str("tkinter")),W=(x=Z==null?void 0:Z.$d)==null?void 0:x.AFTER_CANCEL_QUEUE;if(W&&Array.isArray(W.v)&&W.v.length>0){const Q=W.v.splice(0,W.v.length);for(const oe of Q){const ge=String((oe==null?void 0:oe.v)!==void 0?oe.v:oe),Te=J.current.get(ge);Te!==void 0&&(window.clearTimeout(Te),ae.current.delete(Te),J.current.delete(ge))}}const P=(C=Z==null?void 0:Z.$d)==null?void 0:C.AFTER_QUEUE;if(!P||!Array.isArray(P.v)||P.v.length===0)return;const Y=P.v.splice(0,P.v.length);for(const Q of Y){if(!Q||!Array.isArray(Q.v)||Q.v.length<2)continue;const oe=Q.v[0],ge=Q.v[1],Te=Q.v[2],Se=Q.v[3]?String(((S=Q.v[3])==null?void 0:S.v)!==void 0?Q.v[3].v:Q.v[3]):"",Ee=Math.max(16,Number((oe==null?void 0:oe.v)!==void 0?oe.v:oe)||16),ve=Te&&Array.isArray(Te.v)?Te.v:[],Ve=window.setTimeout(async()=>{if(ae.current.delete(Ve),Se&&J.current.delete(Se),!!T.current){if(ge&&ge!==u.builtin.none.none$)try{await u.misceval.asyncToPromise(()=>u.misceval.callsimOrSuspendArray(ge,ve))}catch(lt){console.warn("Tkinter after callback error:",lt)}T.current&&(me(),f==null||f())}},Ee);ae.current.add(Ve),Se&&J.current.set(Se,Ve)}}catch{}},te.useEffect(()=>{if(!m){ae.current.forEach(u=>window.clearTimeout(u)),ae.current.clear(),J.current.clear();return}return me(),()=>{ae.current.forEach(u=>window.clearTimeout(u)),ae.current.clear(),J.current.clear()}},[m,me]),te.useEffect(()=>{if(!m)return;const u=async x=>{var Y,Q,oe,ge;const C=(((Y=document.activeElement)==null?void 0:Y.tagName)||"").toUpperCase();if(C==="TEXTAREA"||C==="INPUT"||C==="SELECT"||x.metaKey||x.ctrlKey||x.altKey)return;const S=window.Sk;if(!S||!S.sysmodules)return;const Z=Gi(),W=(oe=ce((Q=Z.root)==null?void 0:Q.pyWidget))==null?void 0:oe.opts;if(!W)return;let P=null;try{P=S.abstr.objectGetItem(W,new S.builtin.str("bind:<Key>"),!0)}catch{}if(!(!P||P===S.builtin.none.none$))try{const Te=S.sysmodules.quick$lookup(new S.builtin.str("tkinter")),Se=(ge=Te==null?void 0:Te.$d)==null?void 0:ge.Event,Ee=x.key.length===1?x.key:"";let ve=null;Se?ve=await S.misceval.asyncToPromise(()=>S.misceval.callsimOrSuspendArray(Se,[new S.builtin.str(Ee),new S.builtin.str(x.key)])):ve=new S.builtin.object,await S.misceval.asyncToPromise(()=>S.misceval.callsimOrSuspendArray(P,[ve]))}catch(Te){console.warn("Tkinter Key bind error:",Te)}finally{me(),f==null||f()}};return window.addEventListener("keydown",u),()=>window.removeEventListener("keydown",u)},[m,me,f]),!d.hasTk)return null;const{root:y,widgets:z}=d,ee=((_=y==null?void 0:y.opts)==null?void 0:_.title)||"Tkinter Window",j=((h=y==null?void 0:y.opts)==null?void 0:h.geometry)||"400x260";let b=420,q=260;const B=String(j).match(/(\d+)x(\d+)/);B&&(b=Math.max(300,Math.min(680,parseInt(B[1],10))),q=Math.max(180,Math.min(500,parseInt(B[2],10))));const F=async u=>{const x=window.Sk;if(x)try{let C=null;u.pyWidget&&ce(u.pyWidget)&&ce(u.pyWidget).opts&&(C=x.abstr.objectGetItem(ce(u.pyWidget).opts,new x.builtin.str("command"),!0)),!C&&u.opts&&typeof u.opts.command=="function"&&(C=u.opts.command),C&&C!==x.builtin.none.none$&&await x.misceval.asyncToPromise(()=>x.misceval.callsimOrSuspendArray(C,[]))}catch(C){console.warn("Tkinter button command error:",C)}finally{me(),f==null||f()}},G=(u,x)=>{const C=window.Sk;if(u.pyWidget){const S=C?new C.builtin.str(x):x;ce(u.pyWidget)&&(ce(u.pyWidget).text=S),u.pyWidget.text=S}me()},ne=(u,x)=>{const C=window.Sk;if(u.pyWidget&&C){const S=new C.builtin.list([new C.builtin.int_(x)]);ce(u.pyWidget)&&(ce(u.pyWidget).selected=S),u.pyWidget.selected=S}me()},X=async(u,x)=>{var Z;ne(u,x);const C=window.Sk;if(!C)return;let S=null;if((Z=ce(u.pyWidget))!=null&&Z.opts)try{S=C.abstr.objectGetItem(ce(u.pyWidget).opts,new C.builtin.str("bind:<Double-Button-1>"),!0),(!S||S===C.builtin.none.none$)&&(S=C.abstr.objectGetItem(ce(u.pyWidget).opts,new C.builtin.str("bind:<Double-1>"),!0))}catch{}if(S&&S!==C.builtin.none.none$)try{await C.misceval.asyncToPromise(()=>C.misceval.callsimOrSuspendArray(S,[new C.builtin.object]))}catch{try{await C.misceval.asyncToPromise(()=>C.misceval.callsimOrSuspendArray(S,[]))}catch(W){console.warn("Tkinter Listbox double-click error:",W)}}finally{me(),f==null||f()}},xe=async(u,x)=>{const C=window.Sk;u.pyWidget&&(ce(u.pyWidget)&&(ce(u.pyWidget).val=C?new C.builtin.int_(x):x),u.pyWidget.val=x);try{let S=null;u.pyWidget&&ce(u.pyWidget)&&ce(u.pyWidget).opts&&(S=C.abstr.objectGetItem(ce(u.pyWidget).opts,new C.builtin.str("command"),!0)),!S&&u.opts&&typeof u.opts.command=="function"&&(S=u.opts.command),S&&S!==C.builtin.none.none$&&await C.misceval.asyncToPromise(()=>C.misceval.callsimOrSuspendArray(S,[new C.builtin.str(String(x))]))}catch(S){console.warn("Tkinter Scale command error:",S)}finally{me(),f==null||f()}},ke=async u=>{var S,Z,W;const x=window.Sk,C=((S=ce(u.pyWidget))==null?void 0:S.var)||((Z=u.pyWidget)==null?void 0:Z.var);if(C){const P=((W=ce(C))==null?void 0:W.v)!==void 0?ce(C).v:C.v,Q=!((P==null?void 0:P.v)!==void 0?!!P.v:!!P);ce(C)&&(ce(C).v=x?new x.builtin.bool(Q):Q),C.v=Q}try{let P=null;u.pyWidget&&ce(u.pyWidget)&&ce(u.pyWidget).opts&&(P=x.abstr.objectGetItem(ce(u.pyWidget).opts,new x.builtin.str("command"),!0)),!P&&u.opts&&typeof u.opts.command=="function"&&(P=u.opts.command),P&&P!==x.builtin.none.none$&&await x.misceval.asyncToPromise(()=>x.misceval.callsimOrSuspendArray(P,[]))}catch(P){console.warn("Tkinter Checkbutton command error:",P)}finally{me(),f==null||f()}},Ce=async()=>{var x;const u=window.Sk;if(u&&((x=ce(y==null?void 0:y.pyWidget))!=null&&x.opts)){let C=null;try{C=u.abstr.objectGetItem(ce(y.pyWidget).opts,new u.builtin.str("protocol:WM_DELETE_WINDOW"),!0)}catch{}if(C&&C!==u.builtin.none.none$)try{await u.misceval.asyncToPromise(()=>u.misceval.callsimOrSuspendArray(C,[]))}catch(S){console.warn("protocol WM_DELETE_WINDOW error:",S)}}o==null||o()},Je=u=>{if(!u)return{fontSize:"14px"};if(typeof u=="number")return{fontSize:`${u}px`};if(Array.isArray(u)){const x=u[1]?`${u[1]}px`:"14px",C=u[2]==="bold"?"bold":"normal";return{fontSize:x,fontWeight:C}}if(typeof u=="string"){const C=u.split(" ").find(S=>/^\d+$/.test(S));return{fontSize:C?`${C}px`:"14px"}}return{fontSize:"14px"}},Re=z.filter(u=>!u.master||u.master===(y==null?void 0:y.pyWidget)),Oe=Re.filter(u=>u.layoutType==="grid"),$=Oe.length>0,fe=$?Math.max(1,...Oe.map(u=>Number(u.layoutOpts.column??0)+Number(u.layoutOpts.columnspan??1))):4;!B&&$&&fe>=6&&(b=Math.max(b,Math.min(680,fe*48+40)));const se=((U=y==null?void 0:y.opts)==null?void 0:U.bg)||((le=y==null?void 0:y.opts)==null?void 0:le.background)||"#F0F0F0",ye=u=>{const x=Je(u.opts.font),C=u.opts.fg||u.opts.foreground||void 0,S=u.opts.bg||u.opts.background||void 0,Z=u.opts.width?`${u.opts.width*8+16}px`:void 0,W=u.layoutOpts.pady?Number(u.layoutOpts.pady):4,P=u.layoutOpts.padx?Number(u.layoutOpts.padx):4,Y={marginTop:`${W}px`,marginBottom:`${W}px`,marginLeft:`${P}px`,marginRight:`${P}px`};if(u.layoutType==="grid"){const Q=u.layoutOpts.row!==void 0?Number(u.layoutOpts.row):0,oe=u.layoutOpts.column!==void 0?Number(u.layoutOpts.column):0,ge=u.layoutOpts.columnspan!==void 0?Number(u.layoutOpts.columnspan):1;Y.gridRow=`${Q+1}`,Y.gridColumn=`${oe+1} / span ${ge}`}switch(u.kind){case"Label":const Q=typeof u.opts.image=="string"&&u.opts.image.startsWith("https://")?u.opts.image:"";return s.jsx("div",{style:{...Y,color:C||"#1F2937",backgroundColor:S||"transparent",minWidth:Z,minHeight:S&&!u.opts.text?"10px":void 0,borderRadius:S&&!u.opts.text?"4px":void 0,...x},className:"select-text leading-snug font-medium transition-colors",children:Q?s.jsx("img",{src:Q,alt:"Изображение из Python-программы",style:{display:"block",maxWidth:"min(400px, 80vw)",maxHeight:"400px",objectFit:"contain"}}):u.opts.text||""},u.id);case"Button":{const oe=u.opts.height?`${Number(u.opts.height)*20+8}px`:void 0,ge=u.opts.width&&Number(u.opts.width)<=4;return s.jsx("div",{style:Y,children:s.jsx("button",{onClick:()=>F(u),style:{color:C||"#111827",backgroundColor:S||"#E5E7EB",width:Z||"auto",minHeight:oe,...x},className:`${ge?"px-1 py-1":"px-3.5 py-1.5"} rounded-md border border-[#9CA3AF] shadow-xs hover:brightness-95 active:brightness-90 active:scale-98 transition-all cursor-pointer font-semibold whitespace-pre-line leading-tight`,children:u.opts.text??"Button"})},u.id)}case"Entry":return s.jsx("div",{style:Y,className:"w-full max-w-[320px]",children:s.jsx("input",{type:"text",value:u.text,onChange:oe=>G(u,oe.target.value),style:{color:C||"#111827",backgroundColor:S||"#FFFFFF",width:Z||"100%",...x},className:"px-2.5 py-1 rounded-md border border-[#9CA3AF] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none shadow-inner transition-all font-mono",placeholder:"Ввод текста..."})},u.id);case"Listbox":return s.jsx("div",{style:Y,className:"w-full max-w-[380px]",children:s.jsx("div",{style:{backgroundColor:S||"#FFFFFF",minHeight:"120px",maxHeight:"220px"},className:"border border-[#9CA3AF] rounded-md overflow-y-auto divide-y divide-[#E5E7EB] font-sans text-[13px] shadow-inner",children:u.items.length===0?s.jsx("div",{className:"p-3 text-[12px] text-[#9CA3AF] italic text-center",children:"Список пуст"}):u.items.map((oe,ge)=>{var Ee;const Te=u.selected.includes(ge),Se=((Ee=u.itemOpts[ge])==null?void 0:Ee.fg)||C||"#1F2937";return s.jsx("div",{onClick:()=>ne(u,ge),onDoubleClick:()=>X(u,ge),style:{color:Se},className:`px-3 py-1.5 cursor-pointer select-none transition-colors ${Te?"bg-[#2563EB] text-white font-semibold":"hover:bg-[#F3F4F6]"}`,title:"Клик — выделить, двойной клик — запустить",children:oe},ge)})})},u.id);case"Scale":{const oe=u.opts.from_!==void 0?Number(u.opts.from_):u.opts.from!==void 0?Number(u.opts.from):0,ge=u.opts.to!==void 0?Number(u.opts.to):100,Te=u.opts.label||"",Se=u.val??oe;return s.jsxs("div",{style:Y,className:"flex flex-col items-center gap-1 w-full max-w-[280px] bg-white/90 px-2.5 py-1.5 rounded-lg",children:[Te&&s.jsxs("div",{className:"text-[12px] font-semibold text-[#374151] self-start flex justify-between w-full",children:[s.jsx("span",{children:Te}),s.jsx("span",{className:"font-mono text-[#0055EA] font-bold",children:Se})]}),s.jsx("input",{type:"range",min:oe,max:ge,value:Se,onChange:Ee=>xe(u,Number(Ee.target.value)),className:"w-full accent-[#0055EA] cursor-pointer h-2 bg-[#D1D5DB] rounded-lg"}),!Te&&s.jsx("div",{className:"text-[11px] font-mono text-[#4B5563] self-end",children:Se})]},u.id)}case"Checkbutton":return s.jsx("div",{style:Y,className:"flex items-center gap-2 select-none",children:s.jsxs("label",{className:"flex items-center gap-2 cursor-pointer",children:[s.jsx("input",{type:"checkbox",checked:!!u.isChecked,onChange:()=>ke(u),className:"w-4 h-4 rounded text-[#0055EA] focus:ring-[#0055EA] accent-[#0055EA] cursor-pointer"}),s.jsx("span",{style:{color:C||"#1F2937",...x},className:"text-[13px] font-medium",children:u.opts.text||""})]})},u.id);case"Frame":return s.jsx("div",{style:{...Y,backgroundColor:S||"transparent"},className:"p-1 border border-dashed border-[#D1D5DB] rounded-md w-full flex flex-wrap items-center justify-center gap-1",children:z.filter(oe=>oe.master===u.pyWidget).map(oe=>ye(oe))},u.id);default:return null}};return s.jsxs("div",{className:"mt-4 pt-3 border-t border-[#E3E3E9] space-y-2",children:[s.jsxs("div",{className:"flex items-center justify-between text-[11px] font-bold text-[#63636E]",children:[s.jsxs("div",{className:"flex items-center gap-1.5",children:[s.jsx(gg,{className:"w-4 h-4 text-[#0A54C4]"}),s.jsx("span",{className:"uppercase tracking-wider",children:"Предпросмотр окна Tkinter"}),m&&s.jsxs("span",{className:"flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0A7A50]/15 text-[#0A7A50] text-[10.5px]",children:[s.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#0A7A50] animate-pulse"}),"Окно активно"]})]}),o&&m&&s.jsxs("button",{onClick:Ce,className:"text-[11px] text-[#D4126C] hover:underline flex items-center gap-1 font-bold cursor-pointer",children:[s.jsx(yc,{className:"w-3 h-3 fill-current"}),s.jsx("span",{children:"Закрыть окно"})]})]}),s.jsx("div",{className:"flex justify-center p-2 bg-[#F1F1F4] rounded-2xl border border-[#E3E3E9] shadow-inner overflow-x-auto",children:s.jsxs("div",{style:{width:`${b}px`,minHeight:`${q}px`},className:"relative bg-[#ECE9D8] rounded-t-lg rounded-b-md border-2 border-[#7F9DB9] shadow-xl flex flex-col font-sans transition-all text-[#111827]",children:[s.jsxs("div",{className:"bg-gradient-to-r from-[#0055EA] via-[#0A64E8] to-[#1E82F0] text-white px-2.5 py-1.5 rounded-t-[5px] flex items-center justify-between select-none shadow-xs",children:[s.jsxs("div",{className:"flex items-center gap-1.5 text-[12px] font-bold tracking-tight truncate max-w-[280px]",children:[s.jsx(kr,{className:"w-3.5 h-3.5 text-[#FED766]"}),s.jsx("span",{children:ee})]}),s.jsxs("div",{className:"flex items-center gap-1",children:[s.jsx("div",{className:"w-3.5 h-3.5 rounded-xs bg-white/20 border border-white/40 flex items-center justify-center text-[9px] hover:bg-white/30 cursor-default",children:"_"}),s.jsx("div",{className:"w-3.5 h-3.5 rounded-xs bg-white/20 border border-white/40 flex items-center justify-center text-[9px] hover:bg-white/30 cursor-default",children:"□"}),s.jsx("button",{onClick:Ce,className:"w-3.5 h-3.5 rounded-xs bg-[#E81123] hover:bg-[#F1424F] text-white flex items-center justify-center text-[10px] cursor-pointer",title:"Закрыть окно",children:"✕"})]})]}),s.jsxs("div",{style:{backgroundColor:se},className:"relative p-4 flex-1 flex flex-col items-center justify-start transition-colors",children:[$?s.jsx("div",{style:{gridTemplateColumns:`repeat(${fe}, minmax(0, 1fr))`},className:"grid gap-1.5 w-full justify-items-center items-center",children:Re.map(u=>ye(u))}):s.jsx("div",{className:"flex flex-col items-center justify-start w-full space-y-1",children:Re.map(u=>ye(u))}),L&&s.jsx("div",{className:"absolute inset-0 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4 z-50 animate-in fade-in duration-150",children:s.jsxs("div",{className:"bg-white border-2 border-[#0055EA] rounded-lg shadow-2xl p-4 max-w-[320px] w-full space-y-3 font-sans",children:[s.jsxs("div",{className:"flex items-start gap-3",children:[L.kind==="info"&&s.jsx(by,{className:"w-6 h-6 text-[#2563EB] shrink-0"}),L.kind==="warning"&&s.jsx(dc,{className:"w-6 h-6 text-[#F59E0B] shrink-0"}),L.kind==="error"&&s.jsx(Jx,{className:"w-6 h-6 text-[#EF4444] shrink-0"}),L.kind==="вопрос"&&s.jsx(hg,{className:"w-6 h-6 text-[#8B5CF6] shrink-0"}),s.jsxs("div",{className:"flex-1 space-y-1",children:[s.jsx("div",{className:"font-bold text-[13px] text-[#111827]",children:L.title||"Сообщение"}),s.jsx("div",{className:"text-[12px] text-[#4B5563] leading-relaxed break-words whitespace-pre-wrap",children:L.message})]})]}),s.jsx("div",{className:"flex justify-end pt-1",children:s.jsx("button",{onClick:()=>I(null),className:"px-4 py-1 bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#111827] text-[12px] font-bold rounded border border-[#9CA3AF] cursor-pointer",children:"OK"})})]})})]})]})}),s.jsx("div",{className:"text-center text-[11px] text-[#63636E] italic",children:"Это упрощённый предпросмотр. Настоящее окно — в VS Code."})]})},O1=({lesson:o,isSolved:f,onSolveLesson:m,onSelectLesson:d,onBackToCourse:N,onOpenSandboxWithCode:L})=>{const[I,v]=te.useState(o.exercise.starterCode),[R,ae]=te.useState(`Готов к запуску кода.
`),[J,T]=te.useState(!1),[A,de]=te.useState(null),[me,y]=te.useState(""),[z,ee]=te.useState(!1),[j,b]=te.useState(!1),[q,B]=te.useState(null),[F,G]=te.useState({status:"none",message:""}),[ne,X]=te.useState(!1),[xe,ke]=te.useState(!1),[Ce,Je]=te.useState(()=>typeof window<"u"?Object.keys(Yl()).length:0),Re=()=>{Je(Object.keys(Yl()).length)},[Oe,$]=te.useState(!1),[fe,se]=te.useState({summary:!0,steps:!1,mistakes:!1,quiz:!1,cheatsheet:!1,exercise:!1}),[ye,_]=te.useState({}),[h,U]=te.useState({}),le=async(K,re)=>{U(Ue=>({...Ue,[K]:{running:!0,output:""}}));let je="";try{const Ue=await Er(re,{onOutput:Ie=>{je+=Ie,U(Ft=>({...Ft,[K]:{running:!0,output:je}}))}});U(Ie=>({...Ie,[K]:{running:!1,output:Ue.success?Ue.output||je||"(программа выполнилась без вывода)":`${Ue.output||je}${Ue.output||je?`
`:""}❌ ${Ue.error}`}}))}catch(Ue){const Ie=(Ue==null?void 0:Ue.message)||String(Ue);U(Ft=>({...Ft,[K]:{running:!1,output:je?`${je}
${Ie}`:Ie}}))}},u=(K,re,je)=>{_(Ue=>({...Ue,[K]:re})),re===je?Vn():oc()},x=te.useRef(null),C=te.useRef(null),S=te.useRef(!1),Z=te.useRef(""),W=te.useRef(0),P=te.useRef(null),Y=()=>{if(P.current&&(clearTimeout(P.current),P.current=null),Z.current){const K=Z.current;Z.current="",ae(re=>re+K),W.current=Date.now()}},Q=(K,re=!1)=>{Z.current+=K;const je=Date.now();re||je-W.current>=100?Y():P.current||(P.current=setTimeout(Y,Math.max(10,100-(je-W.current))))};te.useEffect(()=>()=>{P.current&&clearTimeout(P.current)},[]),te.useEffect(()=>{window.scrollTo({top:0,left:0,behavior:"instant"});const K=localStorage.getItem(`code_${o.id}`);v(K!==null?K:o.exercise.starterCode),Y(),Z.current="",ae(`Готов к запуску кода.
`),G({status:"none",message:""}),ee(!1),b(!1),$(!1),se({summary:!0,steps:!1,mistakes:!1,quiz:!1,cheatsheet:!1,exercise:!1}),_({}),U({})},[o.id]);const oe=K=>{v(K),localStorage.setItem(`code_${o.id}`,K)},ge=K=>{oe(K),Vn()},Te=(K,re)=>{navigator.clipboard.writeText(re),B(K),Vn(),setTimeout(()=>B(null),1800)};te.useEffect(()=>{x.current&&(x.current.scrollTop=x.current.scrollHeight)},[R,A]),te.useEffect(()=>{A&&setTimeout(()=>{var K;return(K=C.current)==null?void 0:K.focus()},50)},[A]);const Se=gc(),Ee=Se.findIndex(K=>K.id===o.id),ve=Ee>0?Se[Ee-1]:null,Ve=Ee<Se.length-1?Se[Ee+1]:null,lt=K=>{if(K.preventDefault(),A!=null&&A.resolve){const re=me;Q(re+`
`,!0);const je=A.resolve;de(null),y(""),je(re)}},Ct=()=>{S.current=!1,A!=null&&A.resolve&&A.resolve(""),de(null),T(!1),$(!1),Y(),Q(`
🛑 Остановлено пользователем
`,!0)},En=async()=>{J&&(Ct(),await new Promise(K=>setTimeout(K,60))),$(!1),S.current=!0,T(!0),Vn(),Z.current="",W.current=Date.now(),ae(`▶ Запуск программы...
`);try{const K=await Er(I,{onOutput:re=>Q(re),onInput:re=>(Y(),new Promise(je=>{de({resolve:je})})),onFilesChanged:()=>{Re()},isStopped:()=>!S.current});K.success?(Q(`✨ Программа завершена
`,!0),Gi().hasTk&&$(!0)):K.error&&Q(`
❌ ${K.error}
`,!0)}catch(K){const re=K.toString?K.toString():String(K);Q(`
❌ ${re}
`,!0)}finally{Y(),S.current=!1,T(!1),de(null)}},Qn=async()=>{J&&Ct(),$(!1),Vn(),S.current=!0,T(!0),Z.current="",W.current=Date.now(),ae(`🔍 Проверка решения...
`);try{const K=await D1(o,I);K.passed?(G({status:"success",message:K.message}),Q(`
✅ `+K.message+`
`,!0),vr(),m1({particleCount:50,spread:70,origin:{y:.6}}),m(o.id)):(G({status:"error",message:K.message,hint:K.hint}),Q(`
❌ ${K.message}
`,!0),oc())}catch(K){const re=K.toString?K.toString():String(K);Q(`
❌ Ошибка при проверке: ${re}
`,!0),G({status:"error",message:`Проверка завершилась с ошибкой: ${re}`,hint:"Проверь синтаксис, закрывающие кавычки, двоеточия и отступы."}),oc()}finally{Y(),S.current=!1,T(!1),de(null)}},nn=()=>{confirm("Сбросить код к начальному шаблону урока?")&&(oe(o.exercise.starterCode),G({status:"none",message:""}))},Xn=te.useRef(null),[Tn,ka]=te.useState("intro"),Sn=!!o.theory.steps&&o.theory.steps.length>0,Et=!Sn&&!!o.theory.sections&&o.theory.sections.length>0,Nn=!!o.theory.mistakes&&o.theory.mistakes.length>0||!!o.theory.commonMistakes&&o.theory.commonMistakes.length>0,cn=!!o.theory.quiz&&o.theory.quiz.length>0,Ea=o.theory.cheatsheet&&o.theory.cheatsheet.length>0?o.theory.cheatsheet:o.theory.tips||[],Ta=[...o.theory.story?[{id:"story",label:"Сюжет"}]:[],{id:"summary",label:"Простыми словами"},...Sn||Et?[{id:"steps",label:"Разбор по шагам"}]:[],...Nn?[{id:"mistakes",label:"Частые ошибки"}]:[],...cn?[{id:"quiz",label:"Проверь себя"}]:[],...Ea.length>0?[{id:"cheatsheet",label:"Шпаргалка"}]:[],{id:"practice",label:"Практика"}];te.useEffect(()=>{const K=Ta.map(je=>document.getElementById(`sec-${je.id}`)).filter(Boolean);if(K.length===0)return;const re=new IntersectionObserver(je=>{const Ue=je.filter(Ie=>Ie.isIntersecting).sort((Ie,Ft)=>Ie.boundingClientRect.top-Ft.boundingClientRect.top);Ue[0]&&ka(Ue[0].target.id.replace("sec-",""))},{rootMargin:"-90px 0px -60% 0px"});return K.forEach(je=>re.observe(je)),()=>re.disconnect()},[o.id]);const Ia=K=>{var re;(re=document.getElementById(`sec-${K}`))==null||re.scrollIntoView({behavior:"smooth",block:"start"})},Ql=K=>{ge(K),setTimeout(()=>{var re;(re=Xn.current)==null||re.scrollIntoView({behavior:"smooth",block:"start"})},30)},Xl=K=>U(re=>{const je={...re};return delete je[K],je}),$a=K=>{const{id:re,code:je,label:Ue,tone:Ie="default",expected:Ft,canInsert:dn=!0}=K,_t=h[re],Sa=Ie==="wrong"?"border-[#D4126C]/60":Ie==="fixed"?"border-[#0A7A50]/60":"border-[#2C2C3A]",Tt=Ie==="wrong"?"text-[#FF85A1]":Ie==="fixed"?"text-[#4FF0A7]":"text-[#8E8EA0]";return s.jsxs("div",{className:`rounded-2xl overflow-hidden border ${Sa} bg-[#16161F] shadow-sm`,children:[s.jsxs("div",{className:"flex items-center justify-between gap-2 px-4 py-2.5 border-b border-[#2C2C3A] bg-[#1C1C28]",children:[s.jsx("span",{className:`text-[12px] font-bold uppercase tracking-wider ${Tt}`,children:Ue||"Python"}),s.jsxs("div",{className:"flex items-center gap-1.5",children:[s.jsxs("button",{onClick:()=>le(re,je),disabled:_t==null?void 0:_t.running,className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A7A50] hover:bg-[#0C9663] text-white text-[12px] font-bold transition-colors cursor-pointer disabled:opacity-50",title:"Запустить этот пример прямо здесь",children:[s.jsx(Yi,{className:"w-3.5 h-3.5 fill-white"}),s.jsx("span",{children:_t!=null&&_t.running?"Запуск...":"Запустить"})]}),dn&&s.jsxs("button",{onClick:()=>Ql(je),className:"hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[12px] font-bold transition-colors cursor-pointer",title:"Вставить код в редактор практики",children:[s.jsx(cc,{className:"w-3.5 h-3.5"}),s.jsx("span",{children:"В редактор"})]}),s.jsx("button",{onClick:()=>Te(re,je),className:"inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[#A6A6B8] hover:text-white hover:bg-white/10 text-[12px] font-bold transition-colors cursor-pointer",title:"Скопировать код",children:q===re?s.jsx(Vi,{className:"w-3.5 h-3.5 text-[#4FF0A7]"}):s.jsx(Sr,{className:"w-3.5 h-3.5"})})]})]}),s.jsx("pre",{className:"px-5 py-4 text-[14px] leading-[1.7] text-[#E3E3E9] overflow-x-auto whitespace-pre select-text",children:s.jsx("code",{dangerouslySetInnerHTML:{__html:va.highlight(je,va.languages.python,"python")}})}),_t?s.jsxs("div",{className:"border-t border-[#2C2C3A] bg-[#0B0B0F] px-5 py-3",children:[s.jsxs("div",{className:"flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#4FF0A7] mb-1.5",children:[s.jsxs("span",{className:"flex items-center gap-1.5",children:[s.jsx(Qi,{className:"w-3.5 h-3.5"}),"Вывод"]}),s.jsx("button",{onClick:()=>Xl(re),className:"text-[#8E8EA0] hover:text-white normal-case tracking-normal cursor-pointer",children:"Скрыть"})]}),s.jsx("pre",{className:`text-[13.5px] leading-relaxed whitespace-pre-wrap select-text ${Ie==="wrong"?"text-[#FF85A1]":"text-[#4FF0A7]"}`,children:_t.output||"…"})]}):Ft?s.jsxs("div",{className:"border-t border-[#2C2C3A] bg-[#0B0B0F] px-5 py-3",children:[s.jsx("div",{className:"text-[11px] font-bold uppercase tracking-wider text-[#8E8EA0] mb-1.5",children:"Результат"}),s.jsx("pre",{className:"text-[13.5px] leading-relaxed text-[#4FF0A7] whitespace-pre-wrap select-text",children:Ft})]}):null]})},Zn=(K,re,je,Ue,Ie)=>s.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[s.jsx("div",{className:"w-10 h-10 rounded-xl flex items-center justify-center shrink-0",style:{backgroundColor:`${Ie}1A`,color:Ie},children:s.jsx(Ue,{className:"w-5 h-5"})}),s.jsxs("h2",{className:"text-[22px] md:text-[26px] font-black text-[#0B0B0F] leading-tight",children:[s.jsxs("span",{className:"text-[#A6A6B8] mr-2",children:[re,"."]}),je]})]});let it=0;return s.jsxs("div",{className:"font-mono",children:[ne&&s.jsx(bg,{isModal:!0,onClose:()=>X(!1),onInsertCode:K=>{oe(I+`
`+K),X(!1)},onOpenInSandbox:L}),s.jsxs("div",{className:"max-w-[1240px] mx-auto px-4 md:px-6 pt-6 xl:grid xl:grid-cols-[220px_minmax(0,1fr)] xl:gap-10",children:[s.jsx("aside",{className:"hidden xl:block",children:s.jsxs("nav",{className:"sticky top-24 space-y-1",children:[s.jsxs("button",{onClick:N,className:"flex items-center gap-1.5 mb-4 text-[12.5px] font-bold text-[#63636E] hover:text-[#0A54C4] cursor-pointer transition-colors",children:[s.jsx(wr,{className:"w-3.5 h-3.5"}),"Все уроки"]}),s.jsx("div",{className:"text-[11px] font-black uppercase tracking-wider text-[#A6A6B8] mb-2",children:"В этом уроке"}),Ta.map(K=>s.jsx("button",{onClick:()=>Ia(K.id),className:`w-full text-left px-3 py-2 rounded-lg text-[13px] font-bold border-l-2 transition-all cursor-pointer ${Tn===K.id?"border-[#5636E0] bg-white text-[#0B0B0F] shadow-xs":"border-transparent text-[#63636E] hover:text-[#0B0B0F] hover:bg-white/60"} ${K.id==="practice"?"mt-2 text-[#D4126C]":""}`,children:K.label},K.id))]})}),s.jsxs("article",{className:"min-w-0",children:[s.jsxs("header",{className:"max-w-[820px] mx-auto pb-8 border-b border-[#E3E3E9]",children:[s.jsxs("div",{className:"flex items-center justify-between gap-3 flex-wrap mb-5",children:[s.jsxs("button",{onClick:N,className:"xl:hidden flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-[#E3E3E9] text-[#0B0B0F] font-bold text-[12px] transition-all cursor-pointer border border-[#E3E3E9]",children:[s.jsx(wr,{className:"w-3.5 h-3.5"}),"Все уроки"]}),s.jsxs("div",{className:"flex items-center gap-2 ml-auto",children:[s.jsxs("button",{onClick:()=>X(!0),className:"flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-[#E3E3E9] text-[#0A54C4] font-bold text-[12px] transition-all cursor-pointer border border-[#E3E3E9]",title:"Открыть справочник функций",children:[s.jsx(Vl,{className:"w-3.5 h-3.5"}),s.jsx("span",{className:"hidden sm:inline",children:"Справочник"})]}),s.jsx("button",{disabled:!ve,onClick:()=>ve&&d(ve.id),className:"flex items-center gap-1 px-3 py-2 rounded-xl bg-white hover:bg-[#E3E3E9] border border-[#E3E3E9] disabled:opacity-40 text-[#0B0B0F] font-bold text-[12px] transition-all cursor-pointer disabled:cursor-not-allowed",title:"Предыдущий урок",children:s.jsx(wr,{className:"w-3.5 h-3.5"})}),s.jsx("button",{disabled:!Ve,onClick:()=>Ve&&d(Ve.id),className:"flex items-center gap-1 px-3 py-2 rounded-xl bg-white hover:bg-[#E3E3E9] border border-[#E3E3E9] disabled:opacity-40 text-[#0B0B0F] font-bold text-[12px] transition-all cursor-pointer disabled:cursor-not-allowed",title:"Следующий урок",children:s.jsx(tg,{className:"w-3.5 h-3.5"})})]})]}),s.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[s.jsxs("span",{className:"text-[12.5px] font-bold text-[#63636E]",children:["Урок ",Ee+1," из ",Se.length]}),f&&s.jsxs("span",{className:"inline-flex items-center gap-1 text-[11.5px] font-extrabold px-2 py-0.5 rounded-md bg-[#0A7A50]/15 text-[#0A7A50]",children:[s.jsx(Gl,{className:"w-3.5 h-3.5"}),"Пройден"]})]}),s.jsx("h1",{className:"text-[28px] md:text-[38px] font-black text-[#0B0B0F] leading-[1.15]",children:o.title}),s.jsxs("button",{onClick:()=>Ia("practice"),className:"mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#D4126C] hover:underline cursor-pointer",children:[s.jsx(rc,{className:"w-4 h-4"}),"Сразу к практике",s.jsx(Zx,{className:"w-4 h-4"})]})]}),s.jsxs("div",{className:"max-w-[820px] mx-auto",children:[o.theory.story&&s.jsx("section",{id:"sec-story",className:"scroll-mt-24 pt-10",children:s.jsxs("div",{className:"bg-gradient-to-br from-[#1C1C28] to-[#121218] text-white rounded-2xl p-5 md:p-7 border border-[#2D2D3D] shadow-md space-y-5",children:[o.theory.story.letter&&s.jsxs("div",{className:"space-y-3",children:[s.jsxs("div",{className:"flex items-center gap-2 text-[12px] font-black uppercase tracking-wider text-[#FED766]",children:[s.jsx(Dy,{className:"w-4 h-4"}),s.jsx("span",{children:"Входящее сообщение: Заказчик"})]}),s.jsx("div",{className:"text-[14.5px] leading-[1.75] text-[#E3E3E9] whitespace-pre-line border-l-2 border-[#FED766] pl-4",children:o.theory.story.letter})]}),o.theory.story.task&&s.jsxs("div",{className:"flex items-start gap-3 text-[14px] leading-relaxed text-[#C9C9D3] bg-[#1A1A26] p-4 rounded-xl border border-[#2E2E40]",children:[s.jsx(rc,{className:"w-5 h-5 text-[#4FF0A7] shrink-0 mt-0.5"}),s.jsxs("div",{children:[s.jsx("span",{className:"font-bold text-white",children:"Задача на день: "}),o.theory.story.task]})]}),o.theory.story.quotes&&o.theory.story.quotes.length>0&&s.jsxs("div",{className:"space-y-3",children:[s.jsxs("div",{className:"text-[11.5px] font-black uppercase tracking-wider text-[#8E8EA0] flex items-center gap-1.5",children:[s.jsx(My,{className:"w-4 h-4 text-[#A5B4FC]"}),s.jsx("span",{children:"Реплики команды ProTeam"})]}),o.theory.story.quotes.map((K,re)=>s.jsxs("div",{className:"text-[14px] leading-relaxed",children:[s.jsxs("span",{className:"font-bold text-[#A5B4FC]",children:[K.speaker,": "]}),s.jsxs("span",{className:"text-[#E3E3E9] italic",children:["«",K.text,"»"]})]},re))]})]})}),s.jsxs("section",{id:"sec-summary",className:"scroll-mt-24 pt-12",children:[Zn("summary",++it,"Простыми словами",Tr,"#0A54C4"),s.jsx("div",{className:"space-y-5 text-[15.5px] leading-[1.8] text-[#22222B]",children:o.theory.summary.split(`

`).map((K,re)=>s.jsx("p",{className:"whitespace-pre-line",children:K},re))}),o.theory.keyRule&&s.jsxs("div",{className:"mt-7 bg-gradient-to-br from-[#0A54C4]/10 to-[#5636E0]/10 border-l-4 border-[#5636E0] rounded-r-2xl p-5 space-y-2",children:[s.jsxs("div",{className:"flex items-center gap-1.5 text-[12px] font-black uppercase tracking-wider text-[#5636E0]",children:[s.jsx(kr,{className:"w-4 h-4"}),s.jsx("span",{children:"Главное правило"})]}),s.jsx("div",{className:"text-[15px] font-bold text-[#0B0B0F] leading-relaxed",children:o.theory.keyRule})]})]}),(Sn||Et)&&s.jsxs("section",{id:"sec-steps",className:"scroll-mt-24 pt-14",children:[Zn("steps",++it,"Разбор по шагам",_a,"#0A7A50"),s.jsxs("div",{className:"space-y-12",children:[Sn&&o.theory.steps.map((K,re)=>s.jsxs("div",{className:"space-y-4",children:[s.jsxs("h3",{className:"flex items-center gap-2.5 text-[17px] font-black text-[#0B0B0F]",children:[s.jsx("span",{className:"inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#0A7A50] text-white text-[13px]",children:re+1}),"Шаг ",re+1]}),s.jsx("p",{className:"text-[15.5px] leading-[1.8] text-[#22222B]",children:K.explanation.replace(/^\s*Шаг\s*\d+\s*[.:)]\s*/i,"")}),$a({id:`step_${re}`,code:K.code,label:`Пример ${re+1}`,expected:K.output})]},re)),Et&&o.theory.sections.map((K,re)=>s.jsxs("div",{className:"space-y-4",children:[s.jsx("h3",{className:"text-[18px] font-black text-[#0B0B0F]",children:K.heading}),s.jsx("p",{className:"text-[15.5px] leading-[1.8] text-[#22222B] whitespace-pre-line",children:K.text}),K.codeExample&&s.jsxs(s.Fragment,{children:[$a({id:`sec_${re}`,code:K.codeExample.code,label:K.codeExample.title}),K.codeExample.explanation&&s.jsx("p",{className:"text-[14.5px] leading-[1.75] text-[#44444F]",children:K.codeExample.explanation})]})]},re))]})]}),Nn&&s.jsxs("section",{id:"sec-mistakes",className:"scroll-mt-24 pt-14",children:[Zn("mistakes",++it,"Частые ошибки",dc,"#D4126C"),o.theory.mistakes&&o.theory.mistakes.length>0?s.jsx("div",{className:"space-y-12",children:o.theory.mistakes.map((K,re)=>s.jsxs("div",{className:"space-y-4",children:[s.jsxs("h3",{className:"text-[17px] font-black text-[#0B0B0F]",children:["Ошибка ",re+1]}),$a({id:`mistake_wrong_${re}`,code:K.wrongCode,label:"❌ Код с ошибкой",tone:"wrong"}),s.jsxs("div",{className:"bg-[#1C0008] border border-[#D4126C]/50 rounded-xl px-5 py-3 text-[13.5px] leading-relaxed text-[#FF85A1]",children:[s.jsx("span",{className:"text-[#FFA3B9] font-bold block mb-1 text-[11px] uppercase tracking-wider",children:"Ошибка в консоли"}),s.jsx("span",{className:"whitespace-pre-wrap",children:K.error})]}),s.jsx("p",{className:"text-[15.5px] leading-[1.8] text-[#22222B]",children:K.explanation}),$a({id:`mistake_fixed_${re}`,code:K.fixedCode,label:"✅ Как исправить",tone:"fixed"})]},re))}):s.jsx("ul",{className:"space-y-3",children:o.theory.commonMistakes.map((K,re)=>s.jsxs("li",{className:"flex items-start gap-3 text-[15px] leading-relaxed text-[#22222B]",children:[s.jsx(dc,{className:"w-4 h-4 text-[#D4126C] shrink-0 mt-1.5"}),s.jsx("span",{children:K})]},re))})]}),cn&&s.jsxs("section",{id:"sec-quiz",className:"scroll-mt-24 pt-14",children:[Zn("quiz",++it,"Проверь себя",Gl,"#5636E0"),s.jsx("div",{className:"space-y-8",children:o.theory.quiz.map((K,re)=>{const je=ye[re],Ue=je!==void 0,Ie=je===K.correct;return s.jsxs("div",{className:"bg-white border border-[#E3E3E9] rounded-2xl p-5 md:p-6 space-y-4 shadow-xs",children:[s.jsxs("div",{className:"flex items-center justify-between text-[12.5px] font-bold",children:[s.jsxs("span",{className:"text-[#5636E0]",children:["Вопрос ",re+1," из ",o.theory.quiz.length]}),s.jsx("span",{className:"text-[#63636E]",children:"Что выведет этот код?"})]}),s.jsx("pre",{className:"bg-[#16161F] text-[#E3E3E9] px-5 py-4 rounded-xl text-[14px] leading-[1.7] overflow-x-auto whitespace-pre",children:s.jsx("code",{dangerouslySetInnerHTML:{__html:va.highlight(K.code,va.languages.python,"python")}})}),s.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2",children:K.options.map((Ft,dn)=>{let _t="w-full text-left px-4 py-3 rounded-xl text-[14px] border-[1.5px] transition-all cursor-pointer flex items-center justify-between gap-2 whitespace-pre-wrap ";return Ue?dn===K.correct?_t+="bg-[#0A7A50]/10 border-[#0A7A50] text-[#0A7A50] font-bold":je===dn&&!Ie?_t+="bg-[#D4126C]/10 border-[#D4126C] text-[#D4126C] font-bold":_t+="bg-white border-[#E3E3E9] opacity-50 text-[#8E8EA0]":_t+="bg-white hover:bg-[#F1F1F4] hover:border-[#5636E0]/50 border-[#E3E3E9] text-[#0B0B0F]",s.jsxs("button",{onClick:()=>u(re,dn,K.correct),className:_t,children:[s.jsx("span",{children:Ft}),Ue&&dn===K.correct&&s.jsx(Vi,{className:"w-4 h-4 shrink-0"}),Ue&&je===dn&&!Ie&&s.jsx(ng,{className:"w-4 h-4 shrink-0"})]},dn)})}),Ue&&s.jsxs("div",{className:`p-4 rounded-xl text-[14px] leading-relaxed border ${Ie?"bg-[#F0FFF6] border-[#0A7A50]/30 text-[#0A5A3C]":"bg-[#FFF0F5] border-[#D4126C]/30 text-[#A00E52]"}`,children:[s.jsx("span",{className:"font-bold block mb-1",children:Ie?"🎉 Правильно!":"Почти! Обрати внимание:"}),K.explanation]})]},re)})})]}),Ea.length>0&&s.jsxs("section",{id:"sec-cheatsheet",className:"scroll-mt-24 pt-14",children:[Zn("cheatsheet",++it,"Шпаргалка",Ty,"#B0700C"),s.jsx("div",{className:"bg-[#FFFBF0] border border-[#B0700C]/25 rounded-2xl p-5 md:p-6 space-y-3",children:Ea.map((K,re)=>s.jsxs("div",{className:"flex items-start gap-3 text-[14.5px] leading-relaxed text-[#22222B]",children:[s.jsx("div",{className:"w-1.5 h-1.5 rounded-full bg-[#B0700C] mt-2.5 shrink-0"}),s.jsx("span",{className:"whitespace-pre-wrap",children:K})]},re))})]})]}),s.jsxs("section",{id:"sec-practice",ref:Xn,className:"scroll-mt-20 pt-16",children:[s.jsx("div",{className:"max-w-[820px] mx-auto",children:Zn("practice",++it,"Практика",rc,"#D4126C")}),s.jsxs("div",{className:"space-y-5",children:[s.jsx("div",{children:s.jsxs("div",{className:"bg-white border-2 border-[#D4126C]/30 rounded-2xl p-5 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 shadow-xs",children:[s.jsxs("div",{children:[s.jsx("div",{className:"text-[11.5px] font-black uppercase tracking-wider text-[#D4126C] mb-2",children:"Условие задачи"}),s.jsx("div",{className:"text-[14.5px] leading-[1.75] text-[#0B0B0F] whitespace-pre-line",children:o.exercise.task})]}),s.jsxs("div",{className:"space-y-4",children:[s.jsxs("div",{className:"space-y-2",children:[s.jsx("div",{className:"text-[11.5px] font-black uppercase tracking-wider text-[#63636E]",children:"Критерии проверки"}),o.exercise.requirements.map((K,re)=>s.jsxs("div",{className:"flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#0B0B0F]",children:[s.jsx("div",{className:"w-5 h-5 rounded-full border-[1.5px] border-[#0A54C4] text-[#0A54C4] flex items-center justify-center text-[10.5px] font-bold shrink-0 mt-0.5",children:re+1}),s.jsx("span",{children:K})]},re))]}),s.jsxs("div",{className:"border border-[#E3E3E9] rounded-xl overflow-hidden",children:[s.jsxs("button",{onClick:()=>ee(!z),className:"w-full px-3.5 py-2.5 bg-[#F7F7FA] hover:bg-[#E3E3E9] text-left text-[13px] font-bold text-[#0B0B0F] flex items-center justify-between cursor-pointer transition-colors",children:[s.jsxs("span",{className:"flex items-center gap-1.5",children:[s.jsx(hg,{className:"w-4 h-4 text-[#B0700C]"}),"Нужна подсказка?"]}),s.jsx("span",{className:"text-[11.5px] text-[#63636E]",children:z?"Скрыть":"Показать"})]}),z&&s.jsxs("div",{className:"p-3.5 bg-white text-[13.5px] leading-relaxed text-[#44444F] border-t border-[#E3E3E9] whitespace-pre-line",children:["💡 ",o.exercise.hint]})]}),f&&s.jsxs("div",{className:"border border-[#0A7A50]/30 rounded-xl overflow-hidden",children:[s.jsxs("button",{onClick:()=>b(!j),className:"w-full px-3.5 py-2.5 bg-[#0A7A50]/10 hover:bg-[#0A7A50]/20 text-left text-[13px] font-bold text-[#0A7A50] flex items-center justify-between cursor-pointer transition-colors",children:[s.jsxs("span",{className:"flex items-center gap-1.5",children:[s.jsx(kr,{className:"w-4 h-4"}),"Авторский вариант решения"]}),s.jsx("span",{className:"text-[11.5px]",children:j?"Скрыть":"Показать"})]}),j&&s.jsx("pre",{className:"px-4 py-3 bg-[#16161F] text-[#E3E3E9] text-[13px] leading-relaxed border-t border-[#0A7A50]/30 overflow-x-auto whitespace-pre",children:s.jsx("code",{dangerouslySetInnerHTML:{__html:va.highlight(o.exercise.solution,va.languages.python,"python")}})})]}),s.jsxs("button",{onClick:nn,className:"text-[12px] font-bold text-[#63636E] hover:text-[#D4126C] flex items-center gap-1.5 transition-colors cursor-pointer",children:[s.jsx(xc,{className:"w-3.5 h-3.5"}),"Сбросить код к начальному"]})]})]})}),s.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-5 items-start",children:[s.jsxs("div",{className:"bg-white p-4 rounded-2xl border-[1.5px] border-[#E3E3E9] shadow-xs space-y-3",children:[s.jsxs("div",{className:"flex items-center justify-between border-b border-[#E3E3E9] pb-3 text-[11px] font-extrabold tracking-wider uppercase text-[#63636E]",children:[s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx(_a,{className:"w-4 h-4 text-[#0A54C4]"}),s.jsx("span",{children:"Редактор Python 3"})]}),s.jsxs("div",{className:"text-[11px] font-bold normal-case tracking-normal",children:["Запуск: ",s.jsx("kbd",{className:"px-1.5 py-0.5 rounded bg-[#F1F1F4] border border-[#E3E3E9]",children:"Ctrl+Enter"})]})]}),s.jsx(yg,{value:I,onChange:oe,onRun:En,placeholder:"# Напиши решение на Python 3...",rows:16}),s.jsxs("div",{className:"flex items-center gap-2.5 flex-wrap",children:[s.jsxs("button",{onClick:En,disabled:J&&!A,className:"flex-1 min-w-[140px] bg-[#F1F1F4] hover:bg-[#E3E3E9] text-[#0B0B0F] font-bold rounded-xl py-3 px-4 text-[13px] flex items-center justify-center gap-2 transition-all cursor-pointer border border-[#E3E3E9]",children:[s.jsx(Yi,{className:"w-4 h-4 fill-current text-[#0A54C4]"}),"Запустить код"]}),s.jsxs("button",{onClick:Qn,disabled:J,className:"flex-1 min-w-[180px] bg-gradient-to-r from-[#0A54C4] to-[#0A7A50] text-white font-extrabold rounded-xl py-3 px-5 text-[13px] flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer shadow-md disabled:opacity-50",children:[s.jsx(Gl,{className:"w-4 h-4"}),"Проверить решение"]}),J&&s.jsxs("button",{onClick:Ct,className:"border-[1.5px] border-[#D4126C] text-[#D4126C] hover:bg-[#D4126C]/10 rounded-xl px-4 py-3 font-bold transition-all cursor-pointer flex items-center gap-1.5 text-[12px]",children:[s.jsx(yc,{className:"w-4 h-4 fill-current"}),"Стоп"]})]})]}),s.jsxs("div",{className:"space-y-4 min-w-0 lg:sticky lg:top-24",children:[F.status==="success"&&s.jsxs("div",{className:"bg-[#0A7A50]/15 border-2 border-[#0A7A50] rounded-2xl p-4 flex items-start gap-3.5 shadow-xs",children:[s.jsx("div",{className:"w-9 h-9 rounded-xl bg-[#0A7A50] text-white flex items-center justify-center shrink-0",children:s.jsx(Gl,{className:"w-5 h-5"})}),s.jsxs("div",{className:"flex-1 space-y-1",children:[s.jsx("h4",{className:"text-[15px] font-black text-[#0A7A50]",children:"Задание решено верно!"}),s.jsx("p",{className:"text-[13.5px] text-[#0B0B0F] leading-relaxed",children:F.message})]})]}),F.status==="error"&&s.jsxs("div",{className:"bg-[#D4126C]/10 border-2 border-[#D4126C] rounded-2xl p-4 flex items-start gap-3.5 shadow-xs",children:[s.jsx("div",{className:"w-9 h-9 rounded-xl bg-[#D4126C] text-white flex items-center justify-center shrink-0",children:s.jsx(ng,{className:"w-5 h-5"})}),s.jsxs("div",{className:"flex-1 space-y-1",children:[s.jsx("h4",{className:"text-[15px] font-black text-[#D4126C]",children:"Пока не сошлось"}),s.jsx("p",{className:"text-[13.5px] text-[#0B0B0F] leading-relaxed",children:F.message}),F.hint&&s.jsxs("div",{className:"text-[12.5px] text-[#44444F] bg-white p-3 rounded-lg border border-[#E3E3E9] mt-2 leading-relaxed",children:["💡 Подсказка: ",F.hint]})]})]}),s.jsxs("div",{className:"bg-white p-4 rounded-2xl border-[1.5px] border-[#E3E3E9] shadow-xs space-y-3",children:[s.jsxs("div",{className:"flex items-center justify-between border-b border-[#E3E3E9] pb-3 text-[11px] font-extrabold tracking-wider uppercase text-[#63636E]",children:[s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx(Qi,{className:"w-4 h-4 text-[#0A7A50]"}),s.jsx("span",{children:"Терминал"})]}),s.jsxs("div",{className:"flex items-center gap-2.5 normal-case tracking-normal",children:[s.jsxs("button",{onClick:()=>ke(!0),className:"text-[11.5px] text-[#0A54C4] hover:underline flex items-center gap-1 font-bold cursor-pointer",title:"Показать виртуальные файлы",children:[s.jsx(hc,{className:"w-3.5 h-3.5"}),"Файлы",Ce>0?` (${Ce})`:""]}),Ce>0&&s.jsxs("button",{onClick:()=>{window.confirm("Очистить все виртуальные файлы?")&&(vc(),Re())},className:"text-[11px] text-[#D4126C] hover:underline flex items-center gap-0.5 cursor-pointer font-bold",children:[s.jsx(Xi,{className:"w-3 h-3"}),"Очистить файлы"]}),s.jsx("button",{onClick:()=>ae(`Терминал очищен.
`),className:"text-[11px] text-[#63636E] hover:text-[#0B0B0F] cursor-pointer",children:"Очистить"})]})]}),s.jsx("div",{ref:x,className:"bg-[#15151D] text-[#E3E3E9] p-4 rounded-xl border border-[#2C2C3A] min-h-[200px] max-h-[360px] overflow-y-auto text-[13px] leading-relaxed",children:s.jsxs("div",{className:"whitespace-pre-wrap break-words select-text",children:[R,A&&s.jsxs("form",{onSubmit:lt,className:"inline-flex items-center gap-2 mt-1",children:[s.jsx("span",{className:"text-[#0A7A50] font-bold select-none",children:">>>"}),s.jsx("input",{ref:C,type:"text",value:me,onChange:K=>y(K.target.value),placeholder:"Введи значение и нажми Enter...",className:"bg-[#1E1E28] text-white px-2.5 py-1 rounded-md border border-[#0A7A50] outline-none text-[12.5px] min-w-[200px]"}),s.jsxs("button",{type:"submit",className:"px-2.5 py-1 rounded-md bg-[#0A7A50] hover:bg-[#0C9663] text-white font-bold text-[11.5px] flex items-center gap-1 cursor-pointer",children:[s.jsx(cc,{className:"w-3 h-3"}),"Enter"]})]})]})})]}),Oe&&s.jsx(_g,{isAlive:Oe,onStop:()=>$(!1)})]})]})]})]}),s.jsxs("nav",{className:"max-w-[820px] mx-auto mt-16 pt-8 border-t border-[#E3E3E9] grid grid-cols-1 sm:grid-cols-2 gap-3",children:[ve?s.jsxs("button",{onClick:()=>d(ve.id),className:"text-left bg-white border border-[#E3E3E9] hover:border-[#5636E0]/50 rounded-2xl p-4 transition-all cursor-pointer",children:[s.jsxs("div",{className:"text-[11.5px] font-bold text-[#63636E] flex items-center gap-1 mb-1",children:[s.jsx(wr,{className:"w-3.5 h-3.5"})," Предыдущий урок"]}),s.jsx("div",{className:"text-[14px] font-black text-[#0B0B0F]",children:ve.title})]}):s.jsx("div",{}),Ve&&s.jsxs("button",{onClick:()=>d(Ve.id),className:`text-right rounded-2xl p-4 transition-all cursor-pointer border ${f?"bg-gradient-to-r from-[#0A54C4] to-[#5636E0] text-white border-transparent hover:brightness-110":"bg-white border-[#E3E3E9] hover:border-[#5636E0]/50"}`,children:[s.jsxs("div",{className:`text-[11.5px] font-bold flex items-center justify-end gap-1 mb-1 ${f?"text-white/80":"text-[#63636E]"}`,children:["Следующий урок ",s.jsx(tg,{className:"w-3.5 h-3.5"})]}),s.jsx("div",{className:`text-[14px] font-black ${f?"text-white":"text-[#0B0B0F]"}`,children:Ve.title})]})]})]})]}),s.jsx(vg,{isOpen:xe,onClose:()=>ke(!1),onFilesChanged:Re})]})},pg=[{id:"guess_game",title:"Игра «Угадай число» (random)",desc:"Подключение модуля random, цикл while и интерактивный input()",code:`import random

print("Я загадал число от 1 до 20. Попробуй угадать!")
secret = random.randint(1, 20)
attempts = 0

while True:
    guess = int(input("Твой вариант: "))
    attempts += 1
    
    if guess < secret:
        print("Загаданное число больше!")
    elif guess > secret:
        print("Загаданное число меньше!")
    else:
        print(f"Поздравляю! Ты угадал число {secret} за {attempts} попыток!")
        break
`},{id:"calc",title:"Калькулятор (input и float)",desc:"Ввод двух чисел и выбор математического действия",code:`print("=== Калькулятор Python ===")
num1 = float(input("Введите первое число: "))
op = input("Выберите действие (+, -, *, /): ")
num2 = float(input("Введите второе число: "))

if op == "+":
    res = num1 + num2
elif op == "-":
    res = num1 - num2
elif op == "*":
    res = num1 * num2
elif op == "/":
    res = num1 / num2 if num2 != 0 else "Ошибка: деление на ноль"
else:
    res = "Неизвестная операция"

print(f"Результат: {res}")
`},{id:"math_funcs",title:"Модуль math (математика)",desc:"Корни, тригонометрия, число Pi и округление",code:`import math

x = float(input("Введите число: "))
print(f"Квадратный корень sqrt({x}) = {math.sqrt(x) if x >= 0 else 'не существует в R'}")
print(f"Округление вверх: {math.ceil(x)}")
print(f"Округление вниз: {math.floor(x)}")
print(f"Число Пи = {math.pi}")
`},{id:"list_analysis",title:"Анализ списка оценок",desc:"Работа со списками, min, max, sum и среднее арифметическое",code:`grades = [5, 4, 3, 5, 5, 4, 4, 5]
print("Все оценки:", grades)
print("Всего оценок:", len(grades))
print("Максимальная:", max(grades))
print("Минимальная:", min(grades))
avg = sum(grades) / len(grades)
print(f"Средний балл: {avg:.2f}")
`},{id:"tkinter_gui",title:"Окно Tkinter (GUI)",desc:"Главное окно tk.Tk(), надпись Label, кнопка Button и поле ввода Entry. (Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE)",code:`import tkinter as tk

def on_click():
    name = entry.get()
    print(f"Привет из окна Tkinter, {name}!")
    lbl.config(text=f"Привет, {name}!", fg="green")

root = tk.Tk()
root.title("Мое первое GUI приложение")
root.geometry("380x250")

lbl_title = tk.Label(root, text="Приложение Tkinter", font=("Arial", 14, "bold"))
lbl_title.pack(pady=10)

lbl = tk.Label(root, text="Введите ваше имя:")
lbl.pack(pady=5)

entry = tk.Entry(root, width=25)
entry.pack(pady=5)

btn = tk.Button(root, text="Нажми меня", command=on_click)
btn.pack(pady=10)

root.mainloop()
print("Графический цикл mainloop завершен.")
`}],M1=[{name:"random",desc:"Случайные числа (randint, choice, shuffle)",code:`import random
`},{name:"math",desc:"Математика (sqrt, pi, ceil, floor, factorial)",code:`import math
`},{name:"string",desc:"Наборы символов (ascii_letters, digits)",code:`import string
`},{name:"tkinter",desc:"Графика GUI (Здесь окно не рисуется. Чтобы увидеть настоящее окно, запусти код дома в Thonny или IDLE)",code:`import tkinter as tk
`}],B1=({initialCode:o,onOpenHandbook:f})=>{const[m,d]=te.useState(o||`# Добро пожаловать в Песочницу Python 3!
# Здесь можно писать любые программы и запускать их

name = input("Как тебя зовут? ")
print(f"Привет, {name}! Удачи в программировании на Python 3!")
`),[N,L]=te.useState(`Готов к запуску кода.
`),[I,v]=te.useState(!1),[R,ae]=te.useState(null),[J,T]=te.useState(""),[A,de]=te.useState(null),[me,y]=te.useState(!1),[z,ee]=te.useState(()=>typeof window<"u"?Object.keys(Yl()).length:0),j=()=>{ee(Object.keys(Yl()).length)},[b,q]=te.useState(!1),[B,F]=te.useState("editor"),G=te.useRef(null),ne=te.useRef(null),X=te.useRef(null),xe=te.useRef(!1);te.useEffect(()=>{o&&d(o)},[o]),te.useEffect(()=>{G.current&&(G.current.scrollTop=G.current.scrollHeight)},[N,R]),te.useEffect(()=>{R&&setTimeout(()=>{var U;return(U=ne.current)==null?void 0:U.focus()},50)},[R]);const ke=U=>{de(U),setTimeout(()=>de(null),2500)},Ce=te.useRef(""),Je=te.useRef(0),Re=te.useRef(null),Oe=()=>{if(Re.current&&(clearTimeout(Re.current),Re.current=null),Ce.current){const U=Ce.current;Ce.current="",L(le=>le+U),Je.current=Date.now()}},$=(U,le=!1)=>{Ce.current+=U;const u=Date.now();le||u-Je.current>=100?Oe():Re.current||(Re.current=setTimeout(Oe,Math.max(10,100-(u-Je.current))))};te.useEffect(()=>()=>{Re.current&&clearTimeout(Re.current)},[]);const fe=U=>{if(U.preventDefault(),R!=null&&R.resolve){const le=J;$(le+`
`,!0);const u=R.resolve;ae(null),T(""),u(le)}},se=()=>{xe.current=!1,R!=null&&R.resolve&&R.resolve(""),ae(null),v(!1),q(!1),Oe(),$(`
🛑 Остановлено пользователем
`,!0)},ye=async()=>{I&&(se(),await new Promise(U=>setTimeout(U,60))),q(!1),xe.current=!0,v(!0),Vn(),Ce.current="",Je.current=Date.now(),L(`▶ Запуск программы...
`);try{const U=await Er(m,{onOutput:le=>$(le),onInput:le=>(Oe(),new Promise(u=>{ae({resolve:u})})),onFilesChanged:()=>{j()},isStopped:()=>!xe.current});U.success?($(`✨ Программа завершена
`,!0),vr(),Gi().hasTk&&q(!0)):U.error&&$(`
❌ ${U.error}
`,!0)}catch(U){const le=U.toString?U.toString():String(U);$(`
❌ ${le}
`,!0)}finally{Oe(),xe.current=!1,v(!1),ae(null)}},_=()=>{const U=new Blob([m],{type:"text/x-python"}),le=URL.createObjectURL(U),u=document.createElement("a");u.href=le,u.download="script.py",u.click(),URL.revokeObjectURL(le),vr(),ke("Файл сохранён как script.py")},h=U=>{var x;const le=(x=U.target.files)==null?void 0:x[0];if(!le)return;const u=new FileReader;u.onload=C=>{var Z;const S=(Z=C.target)==null?void 0:Z.result;S&&(d(S),vr(),ke(`Файл ${le.name} загружен`))},u.readAsText(le)};return s.jsxs("div",{className:"max-w-[1360px] mx-auto p-3 md:p-6 space-y-4 font-mono select-none",children:[A&&s.jsxs("div",{className:"fixed bottom-6 right-6 z-50 bg-[#0A7A50] text-white px-4 py-2.5 rounded-xl shadow-lg font-bold text-[12.5px] flex items-center gap-2",children:[s.jsx(Vi,{className:"w-4 h-4"}),A]}),s.jsx("input",{ref:X,type:"file",accept:".py,.txt",className:"hidden",onChange:h}),s.jsxs("header",{className:"flex items-center justify-between gap-4 flex-wrap bg-white p-3 md:p-4 rounded-2xl border-[1.5px] border-[#E3E3E9] shadow-xs",children:[s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx("div",{className:"w-9 h-9 rounded-xl bg-gradient-to-br from-[#0A54C4] to-[#0A7A50] flex items-center justify-center text-white shadow-xs",children:s.jsx(_a,{className:"w-5 h-5"})}),s.jsxs("div",{children:[s.jsx("h1",{className:"text-[17px] font-black text-[#0B0B0F]",children:"Песочница Python 3"}),s.jsx("p",{className:"text-[11.5px] text-[#63636E]",children:"Свободное написание, тестирование и запуск любых программ"})]})]}),s.jsxs("div",{className:"flex items-center gap-1.5 bg-[#F1F1F4] p-1 rounded-xl border border-[#E3E3E9]",children:[s.jsx("button",{onClick:()=>F("editor"),className:`px-3 py-1.5 rounded-lg text-[12px] font-bold transition-all cursor-pointer ${B==="editor"?"bg-white text-[#0B0B0F] shadow-xs":"text-[#63636E] hover:text-[#0B0B0F]"}`,children:"💻 Код"}),s.jsxs("button",{onClick:()=>F("templates"),className:`px-3 py-1.5 rounded-lg text-[12px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${B==="templates"?"bg-white text-[#0B0B0F] shadow-xs":"text-[#63636E] hover:text-[#0B0B0F]"}`,children:[s.jsx(Tr,{className:"w-3.5 h-3.5 text-[#0A54C4]"}),"Примеры (",pg.length,")"]}),s.jsxs("button",{onClick:()=>F("libraries"),className:`px-3 py-1.5 rounded-lg text-[12px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${B==="libraries"?"bg-white text-[#0B0B0F] shadow-xs":"text-[#63636E] hover:text-[#0B0B0F]"}`,children:[s.jsx(qy,{className:"w-3.5 h-3.5 text-[#0A7A50]"}),"Библиотеки"]})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[f&&s.jsxs("button",{onClick:f,className:"flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F1F1F4] hover:bg-[#E3E3E9] text-[#0A54C4] font-bold text-[12px] transition-all cursor-pointer border border-[#E3E3E9]",title:"Открыть справочник функций",children:[s.jsx(Vl,{className:"w-3.5 h-3.5"}),s.jsx("span",{className:"hidden sm:inline",children:"Справочник"})]}),s.jsxs("button",{onClick:_,className:"flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F1F1F4] hover:bg-[#E3E3E9] text-[#0B0B0F] font-bold text-[12px] transition-all cursor-pointer border border-[#E3E3E9]",title:"Скачать script.py",children:[s.jsx(uy,{className:"w-3.5 h-3.5"}),s.jsx("span",{className:"hidden sm:inline",children:"Скачать .py"})]}),s.jsxs("button",{onClick:()=>{var U;return(U=X.current)==null?void 0:U.click()},className:"flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F1F1F4] hover:bg-[#E3E3E9] text-[#0B0B0F] font-bold text-[12px] transition-all cursor-pointer border border-[#E3E3E9]",title:"Загрузить файл с компьютера",children:[s.jsx(n1,{className:"w-3.5 h-3.5"}),s.jsx("span",{className:"hidden sm:inline",children:"Загрузить"})]})]})]}),B==="templates"&&s.jsxs("div",{className:"bg-white border-[1.5px] border-[#E3E3E9] rounded-2xl p-5 space-y-4 shadow-xs",children:[s.jsxs("div",{className:"pb-3 border-b border-[#E3E3E9]",children:[s.jsx("h3",{className:"text-[16px] font-black text-[#0B0B0F]",children:"Готовые примеры программ"}),s.jsx("p",{className:"text-[12px] text-[#63636E]",children:"Кликни на пример, чтобы загрузить его в редактор и запустить"})]}),s.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3",children:pg.map(U=>s.jsxs("div",{onClick:()=>{d(U.code),F("editor"),ke(`Загружен пример: «${U.title}»`)},className:"bg-[#F7F7FA] hover:bg-white p-4 rounded-xl border border-[#E3E3E9] hover:border-[#0A54C4] transition-all cursor-pointer flex flex-col justify-between group shadow-2xs hover:shadow-xs",children:[s.jsxs("div",{children:[s.jsx("h4",{className:"font-black text-[13.5px] text-[#0B0B0F] group-hover:text-[#0A54C4] transition-colors mb-1.5",children:U.title}),s.jsx("p",{className:"text-[12px] text-[#63636E] leading-relaxed mb-3",children:U.desc})]}),s.jsx("span",{className:"text-[11.5px] font-bold text-[#0A54C4] pt-2 border-t border-[#E3E3E9]",children:"Открыть код →"})]},U.id))})]}),B==="libraries"&&s.jsxs("div",{className:"bg-white border-[1.5px] border-[#E3E3E9] rounded-2xl p-5 space-y-4 shadow-xs",children:[s.jsxs("div",{className:"pb-3 border-b border-[#E3E3E9]",children:[s.jsx("h3",{className:"text-[16px] font-black text-[#0B0B0F]",children:"Библиотеки Python 3"}),s.jsx("p",{className:"text-[12px] text-[#63636E]",children:"Нажми на модуль, чтобы вставить команду import в начало программы"})]}),s.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3",children:M1.map(U=>s.jsxs("div",{onClick:()=>{m.includes(U.name)?ke(`Модуль ${U.name} уже импортирован`):(d(U.code+m),ke(`Импортирован модуль ${U.name}`)),F("editor")},className:"bg-[#F7F7FA] hover:bg-white p-4 rounded-xl border border-[#E3E3E9] hover:border-[#0A7A50] transition-all cursor-pointer group shadow-2xs hover:shadow-xs",children:[s.jsxs("div",{className:"font-bold text-[#0A7A50] text-[14px] mb-1",children:["import ",U.name]}),s.jsx("div",{className:"text-[12px] text-[#63636E] mb-2",children:U.desc}),s.jsx("span",{className:"text-[11.5px] font-bold text-[#0A7A50] group-hover:underline",children:"+ Добавить в код"})]},U.name))})]}),s.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4 items-start",children:[s.jsxs("div",{className:"lg:col-span-7 bg-white p-4 rounded-2xl border-[1.5px] border-[#E3E3E9] shadow-xs space-y-3",children:[s.jsxs("div",{className:"flex items-center justify-between border-b border-[#E3E3E9] pb-3 text-[11px] font-extrabold tracking-wider uppercase text-[#63636E]",children:[s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx(dy,{className:"w-4 h-4 text-[#0A54C4]"}),s.jsx("span",{children:"script.py"})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("button",{onClick:()=>{navigator.clipboard.writeText(m),ke("Код скопирован")},className:"p-1.5 rounded-lg hover:bg-[#F1F1F4] text-[#63636E] transition-colors cursor-pointer",title:"Скопировать",children:s.jsx(Sr,{className:"w-3.5 h-3.5"})}),s.jsx("button",{onClick:()=>d(""),className:"p-1.5 rounded-lg hover:bg-[#F1F1F4] text-[#63636E] hover:text-[#D4126C] transition-colors cursor-pointer",title:"Очистить код",children:s.jsx(Xi,{className:"w-3.5 h-3.5"})})]})]}),s.jsx(yg,{value:m,onChange:d,onRun:ye,placeholder:"# Напиши любой код на Python...",rows:15}),s.jsxs("div",{className:"flex items-center gap-2.5",children:[s.jsxs("button",{onClick:ye,disabled:I&&!R,className:"flex-1 bg-gradient-to-r from-[#0A54C4] to-[#0A7A50] text-white font-extrabold rounded-xl py-3 px-6 text-[13px] flex items-center justify-center gap-2 hover:brightness-110 active:scale-98 disabled:opacity-50 transition-all cursor-pointer shadow-md",children:[s.jsx(Yi,{className:"w-4 h-4 fill-white"}),s.jsx("span",{children:I?"Выполняется...":"Запустить код (Ctrl+Enter)"})]}),I&&s.jsxs("button",{onClick:se,className:"border-[1.5px] border-[#D4126C] text-[#D4126C] hover:bg-[#D4126C]/10 rounded-xl px-4 py-3 font-bold transition-all cursor-pointer flex items-center gap-1.5 text-[12px]",children:[s.jsx(yc,{className:"w-4 h-4 fill-current"}),s.jsx("span",{children:"Стоп"})]})]})]}),s.jsxs("div",{className:"lg:col-span-5 bg-white p-4 rounded-2xl border-[1.5px] border-[#E3E3E9] shadow-xs space-y-3",children:[s.jsxs("div",{className:"flex items-center justify-between border-b border-[#E3E3E9] pb-3 text-[11px] font-extrabold tracking-wider uppercase text-[#63636E]",children:[s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx(Qi,{className:"w-4 h-4 text-[#0A7A50]"}),s.jsx("span",{children:"Терминал вывода"})]}),s.jsxs("div",{className:"flex items-center gap-2.5",children:[s.jsxs("button",{onClick:()=>y(!0),className:"text-[11px] text-[#0A54C4] hover:text-[#083E91] hover:underline flex items-center gap-1 font-bold cursor-pointer",title:"Показать виртуальные файлы",children:[s.jsx(hc,{className:"w-3.5 h-3.5"}),s.jsxs("span",{children:["Файлы",z>0?` (${z})`:""]})]}),z>0&&s.jsxs("button",{onClick:()=>{window.confirm("Очистить все виртуальные файлы?")&&(vc(),j(),ke("Файлы очищены"))},className:"text-[10.5px] text-[#D4126C] hover:underline flex items-center gap-0.5 cursor-pointer font-bold",title:"Очистить файлы",children:[s.jsx(Xi,{className:"w-3 h-3"}),s.jsx("span",{children:"Очистить файлы"})]}),s.jsx("button",{onClick:()=>L(`Терминал очищен.
`),className:"text-[10px] text-[#63636E] hover:text-[#0B0B0F] cursor-pointer",children:"Очистить"})]})]}),s.jsx("div",{ref:G,className:"bg-[#15151D] text-[#E3E3E9] p-4 rounded-2xl border border-[#2C2C3A] min-h-[380px] max-h-[500px] overflow-y-auto font-mono text-[12.5px] leading-relaxed flex flex-col justify-between",children:s.jsxs("div",{className:"whitespace-pre-wrap break-words",children:[N,R&&s.jsxs("form",{onSubmit:fe,className:"inline-flex items-center gap-2 mt-1",children:[s.jsx("span",{className:"text-[#0A7A50] font-bold select-none",children:">>>"}),s.jsx("input",{ref:ne,type:"text",value:J,onChange:U=>T(U.target.value),placeholder:"Введи ответ и нажми Enter...",className:"bg-[#1E1E28] text-white px-2.5 py-1 rounded-md border border-[#0A7A50] outline-none text-[12px] font-mono shadow-inner min-w-[200px]"}),s.jsxs("button",{type:"submit",className:"px-2.5 py-1 rounded-md bg-[#0A7A50] hover:bg-[#0C9663] text-white font-bold text-[11.5px] flex items-center gap-1 cursor-pointer",children:[s.jsx(cc,{className:"w-3 h-3"}),s.jsx("span",{children:"Enter"})]})]})]})}),b&&s.jsx(_g,{isAlive:b,onStop:()=>q(!1)})]})]}),s.jsx(vg,{isOpen:me,onClose:()=>y(!1),onFilesChanged:j})]})};function z1(){const[o,f]=te.useState("lessons"),[m,d]=te.useState(null),[N,L]=te.useState(()=>{try{const j=localStorage.getItem("python_solved_lessons");return j?JSON.parse(j):[]}catch{return[]}}),[I,v]=te.useState(()=>u1()),[R,ae]=te.useState(void 0);te.useEffect(()=>{wg().catch(()=>{})},[]);const J=j=>{if(!N.includes(j)){const b=[...N,j];L(b);try{localStorage.setItem("python_solved_lessons",JSON.stringify(b))}catch(q){console.warn(q)}}},T=()=>{confirm("Вы уверены, что хотите сбросить отметки о пройденных уроках?")&&(L([]),localStorage.removeItem("python_solved_lessons"),kn())},A=()=>{const j=o1();v(j)},de=j=>{d(j),f("lessons"),window.scrollTo({top:0,left:0,behavior:"instant"})},me=()=>{d(null),window.scrollTo({top:0,left:0,behavior:"instant"})},y=j=>{ae(j),f("sandbox"),window.scrollTo({top:0,left:0,behavior:"instant"})},z=gc(),ee=m?Dx(m):null;return s.jsxs("div",{className:"min-h-screen bg-[#F1F1F4] text-[#0B0B0F] font-mono flex flex-col",children:[s.jsx(d1,{currentTab:o,onSelectTab:j=>{f(j)},solvedCount:N.length,totalCount:z.length,soundEnabled:I,onToggleSound:A,onResetProgress:T}),s.jsxs("main",{className:"flex-1 pb-12",children:[o==="lessons"&&s.jsx(s.Fragment,{children:ee?s.jsx(O1,{lesson:ee,isSolved:N.includes(ee.id),onSolveLesson:J,onSelectLesson:de,onBackToCourse:me,onOpenSandboxWithCode:y}):s.jsx(p1,{solvedLessons:N,onSelectLesson:de,onOpenHandbook:()=>f("handbook"),onOpenSandbox:()=>f("sandbox")})}),o==="handbook"&&s.jsx(bg,{isModal:!1,onOpenInSandbox:y}),o==="sandbox"&&s.jsx(B1,{initialCode:R,onOpenHandbook:()=>f("handbook")})]}),s.jsx("footer",{className:"border-t border-[#E3E3E9] py-5 px-4 text-center text-[11.5px] text-[#63636E] bg-white",children:s.jsxs("div",{className:"max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2",children:[s.jsx("span",{children:"Python Станция · Интерактивная среда обучения Python 3"}),s.jsx("span",{children:"Задания и теория настраиваются напрямую в коде программы"})]})})]})}_x.createRoot(document.getElementById("root")).render(s.jsx(te.StrictMode,{children:s.jsx(z1,{})}));
