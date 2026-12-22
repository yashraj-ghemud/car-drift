(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&s(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Kd={exports:{}},Cl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fx;function HM(){if(Fx)return Cl;Fx=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:r,type:s,key:f,ref:l!==void 0?l:null,props:c}}return Cl.Fragment=e,Cl.jsx=i,Cl.jsxs=i,Cl}var Bx;function VM(){return Bx||(Bx=1,Kd.exports=HM()),Kd.exports}var S=VM(),Qd={exports:{}},At={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gx;function kM(){if(Gx)return At;Gx=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),g=Symbol.iterator;function y(U){return U===null||typeof U!="object"?null:(U=g&&U[g]||U["@@iterator"],typeof U=="function"?U:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},N=Object.assign,b={};function M(U,te,ve){this.props=U,this.context=te,this.refs=b,this.updater=ve||A}M.prototype.isReactComponent={},M.prototype.setState=function(U,te){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,te,"setState")},M.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function G(){}G.prototype=M.prototype;function V(U,te,ve){this.props=U,this.context=te,this.refs=b,this.updater=ve||A}var C=V.prototype=new G;C.constructor=V,N(C,M.prototype),C.isPureReactComponent=!0;var L=Array.isArray;function D(){}var I={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function P(U,te,ve){var Le=ve.ref;return{$$typeof:r,type:U,key:te,ref:Le!==void 0?Le:null,props:ve}}function Q(U,te){return P(U.type,te,U.props)}function j(U){return typeof U=="object"&&U!==null&&U.$$typeof===r}function J(U){var te={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(ve){return te[ve]})}var he=/\/+/g;function Me(U,te){return typeof U=="object"&&U!==null&&U.key!=null?J(""+U.key):te.toString(36)}function ee(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(D,D):(U.status="pending",U.then(function(te){U.status==="pending"&&(U.status="fulfilled",U.value=te)},function(te){U.status==="pending"&&(U.status="rejected",U.reason=te)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function H(U,te,ve,Le,Ie){var re=typeof U;(re==="undefined"||re==="boolean")&&(U=null);var Ne=!1;if(U===null)Ne=!0;else switch(re){case"bigint":case"string":case"number":Ne=!0;break;case"object":switch(U.$$typeof){case r:case e:Ne=!0;break;case x:return Ne=U._init,H(Ne(U._payload),te,ve,Le,Ie)}}if(Ne)return Ie=Ie(U),Ne=Le===""?"."+Me(U,0):Le,L(Ie)?(ve="",Ne!=null&&(ve=Ne.replace(he,"$&/")+"/"),H(Ie,te,ve,"",function(xt){return xt})):Ie!=null&&(j(Ie)&&(Ie=Q(Ie,ve+(Ie.key==null||U&&U.key===Ie.key?"":(""+Ie.key).replace(he,"$&/")+"/")+Ne)),te.push(Ie)),1;Ne=0;var Ue=Le===""?".":Le+":";if(L(U))for(var et=0;et<U.length;et++)Le=U[et],re=Ue+Me(Le,et),Ne+=H(Le,te,ve,re,Ie);else if(et=y(U),typeof et=="function")for(U=et.call(U),et=0;!(Le=U.next()).done;)Le=Le.value,re=Ue+Me(Le,et++),Ne+=H(Le,te,ve,re,Ie);else if(re==="object"){if(typeof U.then=="function")return H(ee(U),te,ve,Le,Ie);throw te=String(U),Error("Objects are not valid as a React child (found: "+(te==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":te)+"). If you meant to render a collection of children, use an array instead.")}return Ne}function W(U,te,ve){if(U==null)return U;var Le=[],Ie=0;return H(U,Le,"","",function(re){return te.call(ve,re,Ie++)}),Le}function se(U){if(U._status===-1){var te=U._result;te=te(),te.then(function(ve){(U._status===0||U._status===-1)&&(U._status=1,U._result=ve)},function(ve){(U._status===0||U._status===-1)&&(U._status=2,U._result=ve)}),U._status===-1&&(U._status=0,U._result=te)}if(U._status===1)return U._result.default;throw U._result}var we=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var te=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(te))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)},Oe={map:W,forEach:function(U,te,ve){W(U,function(){te.apply(this,arguments)},ve)},count:function(U){var te=0;return W(U,function(){te++}),te},toArray:function(U){return W(U,function(te){return te})||[]},only:function(U){if(!j(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return At.Activity=_,At.Children=Oe,At.Component=M,At.Fragment=i,At.Profiler=l,At.PureComponent=V,At.StrictMode=s,At.Suspense=m,At.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,At.__COMPILER_RUNTIME={__proto__:null,c:function(U){return I.H.useMemoCache(U)}},At.cache=function(U){return function(){return U.apply(null,arguments)}},At.cacheSignal=function(){return null},At.cloneElement=function(U,te,ve){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var Le=N({},U.props),Ie=U.key;if(te!=null)for(re in te.key!==void 0&&(Ie=""+te.key),te)!w.call(te,re)||re==="key"||re==="__self"||re==="__source"||re==="ref"&&te.ref===void 0||(Le[re]=te[re]);var re=arguments.length-2;if(re===1)Le.children=ve;else if(1<re){for(var Ne=Array(re),Ue=0;Ue<re;Ue++)Ne[Ue]=arguments[Ue+2];Le.children=Ne}return P(U.type,Ie,Le)},At.createContext=function(U){return U={$$typeof:f,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:c,_context:U},U},At.createElement=function(U,te,ve){var Le,Ie={},re=null;if(te!=null)for(Le in te.key!==void 0&&(re=""+te.key),te)w.call(te,Le)&&Le!=="key"&&Le!=="__self"&&Le!=="__source"&&(Ie[Le]=te[Le]);var Ne=arguments.length-2;if(Ne===1)Ie.children=ve;else if(1<Ne){for(var Ue=Array(Ne),et=0;et<Ne;et++)Ue[et]=arguments[et+2];Ie.children=Ue}if(U&&U.defaultProps)for(Le in Ne=U.defaultProps,Ne)Ie[Le]===void 0&&(Ie[Le]=Ne[Le]);return P(U,re,Ie)},At.createRef=function(){return{current:null}},At.forwardRef=function(U){return{$$typeof:h,render:U}},At.isValidElement=j,At.lazy=function(U){return{$$typeof:x,_payload:{_status:-1,_result:U},_init:se}},At.memo=function(U,te){return{$$typeof:p,type:U,compare:te===void 0?null:te}},At.startTransition=function(U){var te=I.T,ve={};I.T=ve;try{var Le=U(),Ie=I.S;Ie!==null&&Ie(ve,Le),typeof Le=="object"&&Le!==null&&typeof Le.then=="function"&&Le.then(D,we)}catch(re){we(re)}finally{te!==null&&ve.types!==null&&(te.types=ve.types),I.T=te}},At.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},At.use=function(U){return I.H.use(U)},At.useActionState=function(U,te,ve){return I.H.useActionState(U,te,ve)},At.useCallback=function(U,te){return I.H.useCallback(U,te)},At.useContext=function(U){return I.H.useContext(U)},At.useDebugValue=function(){},At.useDeferredValue=function(U,te){return I.H.useDeferredValue(U,te)},At.useEffect=function(U,te){return I.H.useEffect(U,te)},At.useEffectEvent=function(U){return I.H.useEffectEvent(U)},At.useId=function(){return I.H.useId()},At.useImperativeHandle=function(U,te,ve){return I.H.useImperativeHandle(U,te,ve)},At.useInsertionEffect=function(U,te){return I.H.useInsertionEffect(U,te)},At.useLayoutEffect=function(U,te){return I.H.useLayoutEffect(U,te)},At.useMemo=function(U,te){return I.H.useMemo(U,te)},At.useOptimistic=function(U,te){return I.H.useOptimistic(U,te)},At.useReducer=function(U,te,ve){return I.H.useReducer(U,te,ve)},At.useRef=function(U){return I.H.useRef(U)},At.useState=function(U){return I.H.useState(U)},At.useSyncExternalStore=function(U,te,ve){return I.H.useSyncExternalStore(U,te,ve)},At.useTransition=function(){return I.H.useTransition()},At.version="19.2.7",At}var Hx;function Hp(){return Hx||(Hx=1,Qd.exports=kM()),Qd.exports}var Pe=Hp(),Jd={exports:{}},Nl={},$d={exports:{}},eh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vx;function XM(){return Vx||(Vx=1,(function(r){function e(H,W){var se=H.length;H.push(W);e:for(;0<se;){var we=se-1>>>1,Oe=H[we];if(0<l(Oe,W))H[we]=W,H[se]=Oe,se=we;else break e}}function i(H){return H.length===0?null:H[0]}function s(H){if(H.length===0)return null;var W=H[0],se=H.pop();if(se!==W){H[0]=se;e:for(var we=0,Oe=H.length,U=Oe>>>1;we<U;){var te=2*(we+1)-1,ve=H[te],Le=te+1,Ie=H[Le];if(0>l(ve,se))Le<Oe&&0>l(Ie,ve)?(H[we]=Ie,H[Le]=se,we=Le):(H[we]=ve,H[te]=se,we=te);else if(Le<Oe&&0>l(Ie,se))H[we]=Ie,H[Le]=se,we=Le;else break e}}return W}function l(H,W){var se=H.sortIndex-W.sortIndex;return se!==0?se:H.id-W.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var f=Date,h=f.now();r.unstable_now=function(){return f.now()-h}}var m=[],p=[],x=1,_=null,g=3,y=!1,A=!1,N=!1,b=!1,M=typeof setTimeout=="function"?setTimeout:null,G=typeof clearTimeout=="function"?clearTimeout:null,V=typeof setImmediate<"u"?setImmediate:null;function C(H){for(var W=i(p);W!==null;){if(W.callback===null)s(p);else if(W.startTime<=H)s(p),W.sortIndex=W.expirationTime,e(m,W);else break;W=i(p)}}function L(H){if(N=!1,C(H),!A)if(i(m)!==null)A=!0,D||(D=!0,J());else{var W=i(p);W!==null&&ee(L,W.startTime-H)}}var D=!1,I=-1,w=5,P=-1;function Q(){return b?!0:!(r.unstable_now()-P<w)}function j(){if(b=!1,D){var H=r.unstable_now();P=H;var W=!0;try{e:{A=!1,N&&(N=!1,G(I),I=-1),y=!0;var se=g;try{t:{for(C(H),_=i(m);_!==null&&!(_.expirationTime>H&&Q());){var we=_.callback;if(typeof we=="function"){_.callback=null,g=_.priorityLevel;var Oe=we(_.expirationTime<=H);if(H=r.unstable_now(),typeof Oe=="function"){_.callback=Oe,C(H),W=!0;break t}_===i(m)&&s(m),C(H)}else s(m);_=i(m)}if(_!==null)W=!0;else{var U=i(p);U!==null&&ee(L,U.startTime-H),W=!1}}break e}finally{_=null,g=se,y=!1}W=void 0}}finally{W?J():D=!1}}}var J;if(typeof V=="function")J=function(){V(j)};else if(typeof MessageChannel<"u"){var he=new MessageChannel,Me=he.port2;he.port1.onmessage=j,J=function(){Me.postMessage(null)}}else J=function(){M(j,0)};function ee(H,W){I=M(function(){H(r.unstable_now())},W)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(H){H.callback=null},r.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<H?Math.floor(1e3/H):5},r.unstable_getCurrentPriorityLevel=function(){return g},r.unstable_next=function(H){switch(g){case 1:case 2:case 3:var W=3;break;default:W=g}var se=g;g=W;try{return H()}finally{g=se}},r.unstable_requestPaint=function(){b=!0},r.unstable_runWithPriority=function(H,W){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var se=g;g=H;try{return W()}finally{g=se}},r.unstable_scheduleCallback=function(H,W,se){var we=r.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?we+se:we):se=we,H){case 1:var Oe=-1;break;case 2:Oe=250;break;case 5:Oe=1073741823;break;case 4:Oe=1e4;break;default:Oe=5e3}return Oe=se+Oe,H={id:x++,callback:W,priorityLevel:H,startTime:se,expirationTime:Oe,sortIndex:-1},se>we?(H.sortIndex=se,e(p,H),i(m)===null&&H===i(p)&&(N?(G(I),I=-1):N=!0,ee(L,se-we))):(H.sortIndex=Oe,e(m,H),A||y||(A=!0,D||(D=!0,J()))),H},r.unstable_shouldYield=Q,r.unstable_wrapCallback=function(H){var W=g;return function(){var se=g;g=W;try{return H.apply(this,arguments)}finally{g=se}}}})(eh)),eh}var kx;function WM(){return kx||(kx=1,$d.exports=XM()),$d.exports}var th={exports:{}},ci={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xx;function qM(){if(Xx)return ci;Xx=1;var r=Hp();function e(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,p,x){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:m,containerInfo:p,implementation:x}}var f=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return ci.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,ci.createPortal=function(m,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return c(m,p,null,x)},ci.flushSync=function(m){var p=f.T,x=s.p;try{if(f.T=null,s.p=2,m)return m()}finally{f.T=p,s.p=x,s.d.f()}},ci.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(m,p))},ci.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},ci.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var x=p.as,_=h(x,p.crossOrigin),g=typeof p.integrity=="string"?p.integrity:void 0,y=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?s.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:_,integrity:g,fetchPriority:y}):x==="script"&&s.d.X(m,{crossOrigin:_,integrity:g,fetchPriority:y,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},ci.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=h(p.as,p.crossOrigin);s.d.M(m,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&s.d.M(m)},ci.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,_=h(x,p.crossOrigin);s.d.L(m,x,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},ci.preloadModule=function(m,p){if(typeof m=="string")if(p){var x=h(p.as,p.crossOrigin);s.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else s.d.m(m)},ci.requestFormReset=function(m){s.d.r(m)},ci.unstable_batchedUpdates=function(m,p){return m(p)},ci.useFormState=function(m,p,x){return f.H.useFormState(m,p,x)},ci.useFormStatus=function(){return f.H.useHostTransitionStatus()},ci.version="19.2.7",ci}var Wx;function jM(){if(Wx)return th.exports;Wx=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),th.exports=qM(),th.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qx;function YM(){if(qx)return Nl;qx=1;var r=WM(),e=Hp(),i=jM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function f(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,o=n;;){var u=a.return;if(u===null)break;var d=u.alternate;if(d===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===a)return m(u),t;if(d===o)return m(u),n;d=d.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=d;else{for(var v=!1,R=u.child;R;){if(R===a){v=!0,a=u,o=d;break}if(R===o){v=!0,o=u,a=d;break}R=R.sibling}if(!v){for(R=d.child;R;){if(R===a){v=!0,a=d,o=u;break}if(R===o){v=!0,o=d,a=u;break}R=R.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function x(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=x(t),n!==null)return n;t=t.sibling}return null}var _=Object.assign,g=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),b=Symbol.for("react.strict_mode"),M=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),V=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),L=Symbol.for("react.suspense"),D=Symbol.for("react.suspense_list"),I=Symbol.for("react.memo"),w=Symbol.for("react.lazy"),P=Symbol.for("react.activity"),Q=Symbol.for("react.memo_cache_sentinel"),j=Symbol.iterator;function J(t){return t===null||typeof t!="object"?null:(t=j&&t[j]||t["@@iterator"],typeof t=="function"?t:null)}var he=Symbol.for("react.client.reference");function Me(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===he?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case N:return"Fragment";case M:return"Profiler";case b:return"StrictMode";case L:return"Suspense";case D:return"SuspenseList";case P:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case V:return t.displayName||"Context";case G:return(t._context.displayName||"Context")+".Consumer";case C:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case I:return n=t.displayName||null,n!==null?n:Me(t.type)||"Memo";case w:n=t._payload,t=t._init;try{return Me(t(n))}catch{}}return null}var ee=Array.isArray,H=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se={pending:!1,data:null,method:null,action:null},we=[],Oe=-1;function U(t){return{current:t}}function te(t){0>Oe||(t.current=we[Oe],we[Oe]=null,Oe--)}function ve(t,n){Oe++,we[Oe]=t.current,t.current=n}var Le=U(null),Ie=U(null),re=U(null),Ne=U(null);function Ue(t,n){switch(ve(re,n),ve(Ie,t),ve(Le,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?ox(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=ox(n),t=lx(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}te(Le),ve(Le,t)}function et(){te(Le),te(Ie),te(re)}function xt(t){t.memoizedState!==null&&ve(Ne,t);var n=Le.current,a=lx(n,t.type);n!==a&&(ve(Ie,t),ve(Le,a))}function ut(t){Ie.current===t&&(te(Le),te(Ie)),Ne.current===t&&(te(Ne),Tl._currentValue=se)}var en,Tt;function Ct(t){if(en===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);en=n&&n[1]||"",Tt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+en+t+Tt}var vt=!1;function bt(t,n){if(!t||vt)return"";vt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var Ce=function(){throw Error()};if(Object.defineProperty(Ce.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Ce,[])}catch(ge){var de=ge}Reflect.construct(t,[],Ce)}else{try{Ce.call()}catch(ge){de=ge}t.call(Ce.prototype)}}else{try{throw Error()}catch(ge){de=ge}(Ce=t())&&typeof Ce.catch=="function"&&Ce.catch(function(){})}}catch(ge){if(ge&&de&&typeof ge.stack=="string")return[ge.stack,de.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),v=d[0],R=d[1];if(v&&R){var X=v.split(`
`),ce=R.split(`
`);for(u=o=0;o<X.length&&!X[o].includes("DetermineComponentFrameRoot");)o++;for(;u<ce.length&&!ce[u].includes("DetermineComponentFrameRoot");)u++;if(o===X.length||u===ce.length)for(o=X.length-1,u=ce.length-1;1<=o&&0<=u&&X[o]!==ce[u];)u--;for(;1<=o&&0<=u;o--,u--)if(X[o]!==ce[u]){if(o!==1||u!==1)do if(o--,u--,0>u||X[o]!==ce[u]){var Ee=`
`+X[o].replace(" at new "," at ");return t.displayName&&Ee.includes("<anonymous>")&&(Ee=Ee.replace("<anonymous>",t.displayName)),Ee}while(1<=o&&0<=u);break}}}finally{vt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ct(a):""}function Pt(t,n){switch(t.tag){case 26:case 27:case 5:return Ct(t.type);case 16:return Ct("Lazy");case 13:return t.child!==n&&n!==null?Ct("Suspense Fallback"):Ct("Suspense");case 19:return Ct("SuspenseList");case 0:case 15:return bt(t.type,!1);case 11:return bt(t.type.render,!1);case 1:return bt(t.type,!0);case 31:return Ct("Activity");default:return""}}function mn(t){try{var n="",a=null;do n+=Pt(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var tn=Object.prototype.hasOwnProperty,hn=r.unstable_scheduleCallback,Jt=r.unstable_cancelCallback,pn=r.unstable_shouldYield,$=r.unstable_requestPaint,Yt=r.unstable_now,Xt=r.unstable_getCurrentPriorityLevel,z=r.unstable_ImmediatePriority,T=r.unstable_UserBlockingPriority,ie=r.unstable_NormalPriority,ue=r.unstable_LowPriority,_e=r.unstable_IdlePriority,ke=r.log,Ye=r.unstable_setDisableYieldValue,xe=null,me=null;function Ge(t){if(typeof ke=="function"&&Ye(t),me&&typeof me.setStrictMode=="function")try{me.setStrictMode(xe,t)}catch{}}var Ke=Math.clz32?Math.clz32:lt,qe=Math.log,We=Math.LN2;function lt(t){return t>>>=0,t===0?32:31-(qe(t)/We|0)|0}var ft=256,mt=262144,Z=4194304;function He(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Se(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var u=0,d=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var R=o&134217727;return R!==0?(o=R&~d,o!==0?u=He(o):(v&=R,v!==0?u=He(v):a||(a=R&~t,a!==0&&(u=He(a))))):(R=o&~d,R!==0?u=He(R):v!==0?u=He(v):a||(a=o&~t,a!==0&&(u=He(a)))),u===0?0:n!==0&&n!==u&&(n&d)===0&&(d=u&-u,a=n&-n,d>=a||d===32&&(a&4194048)!==0)?n:u}function Xe(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Qe(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function De(){var t=Z;return Z<<=1,(Z&62914560)===0&&(Z=4194304),t}function st(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function nt(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function fn(t,n,a,o,u,d){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var R=t.entanglements,X=t.expirationTimes,ce=t.hiddenUpdates;for(a=v&~a;0<a;){var Ee=31-Ke(a),Ce=1<<Ee;R[Ee]=0,X[Ee]=-1;var de=ce[Ee];if(de!==null)for(ce[Ee]=null,Ee=0;Ee<de.length;Ee++){var ge=de[Ee];ge!==null&&(ge.lane&=-536870913)}a&=~Ce}o!==0&&Zt(t,o,0),d!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=d&~(v&~n))}function Zt(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Ke(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function ai(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-Ke(a),u=1<<o;u&n|t[o]&n&&(t[o]|=n),a&=~u}}function si(t,n){var a=n&-n;return a=(a&42)!==0?1:Ha(a),(a&(t.suspendedLanes|n))!==0?0:a}function Ha(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ys(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function sr(){var t=W.p;return t!==0?t:(t=window.event,t===void 0?32:Dx(t.type))}function Ss(t,n){var a=W.p;try{return W.p=t,n()}finally{W.p=a}}var ji=Math.random().toString(36).slice(2),yn="__reactFiber$"+ji,Pn="__reactProps$"+ji,ri="__reactContainer$"+ji,Va="__reactEvents$"+ji,Pr="__reactListeners$"+ji,Ir="__reactHandles$"+ji,ka="__reactResources$"+ji,ba="__reactMarker$"+ji;function Ea(t){delete t[yn],delete t[Pn],delete t[Va],delete t[Pr],delete t[Ir]}function ua(t){var n=t[yn];if(n)return n;for(var a=t.parentNode;a;){if(n=a[ri]||a[yn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=mx(t);t!==null;){if(a=t[yn])return a;t=mx(t)}return n}t=a,a=t.parentNode}return null}function fa(t){if(t=t[yn]||t[ri]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Xa(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Ta(t){var n=t[ka];return n||(n=t[ka]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function wn(t){t[ba]=!0}var ae=new Set,E={};function F(t,n){k(t,n),k(t+"Capture",n)}function k(t,n){for(E[t]=n,t=0;t<n.length;t++)ae.add(n[t])}var B=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),q={},ye={};function be(t){return tn.call(ye,t)?!0:tn.call(q,t)?!1:B.test(t)?ye[t]=!0:(q[t]=!0,!1)}function Te(t,n,a){if(be(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function ze(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function fe(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+o)}}function le(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Fe(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function pe(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,d=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,d.call(this,v)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function it(t){if(!t._valueTracker){var n=Fe(t)?"checked":"value";t._valueTracker=pe(t,n,""+t[n])}}function ot(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=Fe(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}function gt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var ht=/[\n"\\]/g;function Nt(t){return t.replace(ht,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Y(t,n,a,o,u,d,v,R){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+le(n)):t.value!==""+le(n)&&(t.value=""+le(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?Ve(t,v,le(n)):a!=null?Ve(t,v,le(a)):o!=null&&t.removeAttribute("value"),u==null&&d!=null&&(t.defaultChecked=!!d),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?t.name=""+le(R):t.removeAttribute("name")}function Be(t,n,a,o,u,d,v,R){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(t.type=d),n!=null||a!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){it(t);return}a=a!=null?""+le(a):"",n=n!=null?""+le(n):a,R||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=R?t.checked:!!o,t.defaultChecked=!!o,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),it(t)}function Ve(t,n,a){n==="number"&&gt(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function ct(t,n,a,o){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&o&&(t[a].defaultSelected=!0)}else{for(a=""+le(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function $e(t,n,a){if(n!=null&&(n=""+le(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+le(a):""}function tt(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(ee(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=le(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),it(t)}function at(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var yt=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ze(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||yt.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Ot(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&Ze(t,u,o)}else for(var d in n)n.hasOwnProperty(d)&&Ze(t,d,n[d])}function Et(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Yn=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),pi=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Si(t){return pi.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Zn(){}var da=null;function Ci(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var oi=null,Yi=null;function bs(t){var n=fa(t);if(n&&(t=n.stateNode)){var a=t[Pn]||null;e:switch(t=n.stateNode,n.type){case"input":if(Y(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Nt(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var u=o[Pn]||null;if(!u)throw Error(s(90));Y(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&ot(o)}break e;case"textarea":$e(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&ct(t,!!a.multiple,n,!1)}}}var Wa=!1;function Ni(t,n,a){if(Wa)return t(n,a);Wa=!0;try{var o=t(n);return o}finally{if(Wa=!1,(oi!==null||Yi!==null)&&(Pc(),oi&&(n=oi,t=Yi,Yi=oi=null,bs(n),t)))for(n=0;n<t.length;n++)bs(t[n])}}function gn(t,n){var a=t.stateNode;if(a===null)return null;var o=a[Pn]||null;if(o===null)return null;a=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Rn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Di=!1;if(Rn)try{var Wn={};Object.defineProperty(Wn,"passive",{get:function(){Di=!0}}),window.addEventListener("test",Wn,Wn),window.removeEventListener("test",Wn,Wn)}catch{Di=!1}var mi=null,Aa=null,Kn=null;function Fr(){if(Kn)return Kn;var t,n=Aa,a=n.length,o,u="value"in mi?mi.value:mi.textContent,d=u.length;for(t=0;t<a&&n[t]===u[t];t++);var v=a-t;for(o=1;o<=v&&n[a-o]===u[d-o];o++);return Kn=u.slice(t,1<o?1-o:void 0)}function Li(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Es(){return!0}function Br(){return!1}function Cn(t){function n(a,o,u,d,v){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=d,this.target=v,this.currentTarget=null;for(var R in t)t.hasOwnProperty(R)&&(a=t[R],this[R]=a?a(d):d[R]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?Es:Br,this.isPropagationStopped=Br,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Es)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Es)},persist:function(){},isPersistent:Es}),n}var Zi={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qa=Cn(Zi),li=_({},Zi,{view:0,detail:0}),Ql=Cn(li),ja,Ya,Ki,Gr=_({},li,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wa,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ki&&(Ki&&t.type==="mousemove"?(ja=t.screenX-Ki.screenX,Ya=t.screenY-Ki.screenY):Ya=ja=0,Ki=t),ja)},movementY:function(t){return"movementY"in t?t.movementY:Ya}}),Jl=Cn(Gr),fm=_({},Gr,{dataTransfer:0}),Ku=Cn(fm),Qu=_({},li,{relatedTarget:0}),Ts=Cn(Qu),$l=_({},Zi,{animationName:0,elapsedTime:0,pseudoElement:0}),ec=Cn($l),Ju=_({},Zi,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),$u=Cn(Ju),ef=_({},Zi,{data:0}),Ae=Cn(ef),nn={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Sn={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ha={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ui(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=ha[t])?!!n[t]:!1}function wa(){return Ui}var Un=_({},li,{key:function(t){if(t.key){var n=nn[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Li(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Sn[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wa,charCode:function(t){return t.type==="keypress"?Li(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Li(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Oi=Cn(Un),rr=_({},Gr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),dm=Cn(rr),t1=_({},li,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wa}),n1=Cn(t1),i1=_({},Zi,{propertyName:0,elapsedTime:0,pseudoElement:0}),a1=Cn(i1),s1=_({},Gr,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),r1=Cn(s1),o1=_({},Zi,{newState:0,oldState:0}),l1=Cn(o1),c1=[9,13,27,32],tf=Rn&&"CompositionEvent"in window,qo=null;Rn&&"documentMode"in document&&(qo=document.documentMode);var u1=Rn&&"TextEvent"in window&&!qo,hm=Rn&&(!tf||qo&&8<qo&&11>=qo),pm=" ",mm=!1;function gm(t,n){switch(t){case"keyup":return c1.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Hr=!1;function f1(t,n){switch(t){case"compositionend":return xm(n);case"keypress":return n.which!==32?null:(mm=!0,pm);case"textInput":return t=n.data,t===pm&&mm?null:t;default:return null}}function d1(t,n){if(Hr)return t==="compositionend"||!tf&&gm(t,n)?(t=Fr(),Kn=Aa=mi=null,Hr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return hm&&n.locale!=="ko"?null:n.data;default:return null}}var h1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _m(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!h1[t.type]:n==="textarea"}function vm(t,n,a,o){oi?Yi?Yi.push(o):Yi=[o]:oi=o,n=kc(n,"onChange"),0<n.length&&(a=new qa("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var jo=null,Yo=null;function p1(t){tx(t,0)}function tc(t){var n=Xa(t);if(ot(n))return t}function Mm(t,n){if(t==="change")return n}var ym=!1;if(Rn){var nf;if(Rn){var af="oninput"in document;if(!af){var Sm=document.createElement("div");Sm.setAttribute("oninput","return;"),af=typeof Sm.oninput=="function"}nf=af}else nf=!1;ym=nf&&(!document.documentMode||9<document.documentMode)}function bm(){jo&&(jo.detachEvent("onpropertychange",Em),Yo=jo=null)}function Em(t){if(t.propertyName==="value"&&tc(Yo)){var n=[];vm(n,Yo,t,Ci(t)),Ni(p1,n)}}function m1(t,n,a){t==="focusin"?(bm(),jo=n,Yo=a,jo.attachEvent("onpropertychange",Em)):t==="focusout"&&bm()}function g1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return tc(Yo)}function x1(t,n){if(t==="click")return tc(n)}function _1(t,n){if(t==="input"||t==="change")return tc(n)}function v1(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var zi=typeof Object.is=="function"?Object.is:v1;function Zo(t,n){if(zi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!tn.call(n,u)||!zi(t[u],n[u]))return!1}return!0}function Tm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Am(t,n){var a=Tm(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Tm(a)}}function wm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?wm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Rm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=gt(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=gt(t.document)}return n}function sf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var M1=Rn&&"documentMode"in document&&11>=document.documentMode,Vr=null,rf=null,Ko=null,of=!1;function Cm(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;of||Vr==null||Vr!==gt(o)||(o=Vr,"selectionStart"in o&&sf(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Ko&&Zo(Ko,o)||(Ko=o,o=kc(rf,"onSelect"),0<o.length&&(n=new qa("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=Vr)))}function or(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var kr={animationend:or("Animation","AnimationEnd"),animationiteration:or("Animation","AnimationIteration"),animationstart:or("Animation","AnimationStart"),transitionrun:or("Transition","TransitionRun"),transitionstart:or("Transition","TransitionStart"),transitioncancel:or("Transition","TransitionCancel"),transitionend:or("Transition","TransitionEnd")},lf={},Nm={};Rn&&(Nm=document.createElement("div").style,"AnimationEvent"in window||(delete kr.animationend.animation,delete kr.animationiteration.animation,delete kr.animationstart.animation),"TransitionEvent"in window||delete kr.transitionend.transition);function lr(t){if(lf[t])return lf[t];if(!kr[t])return t;var n=kr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Nm)return lf[t]=n[a];return t}var Dm=lr("animationend"),Lm=lr("animationiteration"),Um=lr("animationstart"),y1=lr("transitionrun"),S1=lr("transitionstart"),b1=lr("transitioncancel"),Om=lr("transitionend"),zm=new Map,cf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cf.push("scrollEnd");function pa(t,n){zm.set(t,n),F(n,[t])}var nc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Qi=[],Xr=0,uf=0;function ic(){for(var t=Xr,n=uf=Xr=0;n<t;){var a=Qi[n];Qi[n++]=null;var o=Qi[n];Qi[n++]=null;var u=Qi[n];Qi[n++]=null;var d=Qi[n];if(Qi[n++]=null,o!==null&&u!==null){var v=o.pending;v===null?u.next=u:(u.next=v.next,v.next=u),o.pending=u}d!==0&&Pm(a,u,d)}}function ac(t,n,a,o){Qi[Xr++]=t,Qi[Xr++]=n,Qi[Xr++]=a,Qi[Xr++]=o,uf|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function ff(t,n,a,o){return ac(t,n,a,o),sc(t)}function cr(t,n){return ac(t,null,null,n),sc(t)}function Pm(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var u=!1,d=t.return;d!==null;)d.childLanes|=a,o=d.alternate,o!==null&&(o.childLanes|=a),d.tag===22&&(t=d.stateNode,t===null||t._visibility&1||(u=!0)),t=d,d=d.return;return t.tag===3?(d=t.stateNode,u&&n!==null&&(u=31-Ke(a),t=d.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=a|536870912),d):null}function sc(t){if(50<_l)throw _l=0,Md=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Wr={};function E1(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pi(t,n,a,o){return new E1(t,n,a,o)}function df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Za(t,n){var a=t.alternate;return a===null?(a=Pi(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Im(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function rc(t,n,a,o,u,d){var v=0;if(o=t,typeof t=="function")df(t)&&(v=1);else if(typeof t=="string")v=CM(t,a,Le.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case P:return t=Pi(31,a,n,u),t.elementType=P,t.lanes=d,t;case N:return ur(a.children,u,d,n);case b:v=8,u|=24;break;case M:return t=Pi(12,a,n,u|2),t.elementType=M,t.lanes=d,t;case L:return t=Pi(13,a,n,u),t.elementType=L,t.lanes=d,t;case D:return t=Pi(19,a,n,u),t.elementType=D,t.lanes=d,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case V:v=10;break e;case G:v=9;break e;case C:v=11;break e;case I:v=14;break e;case w:v=16,o=null;break e}v=29,a=Error(s(130,t===null?"null":typeof t,"")),o=null}return n=Pi(v,a,n,u),n.elementType=t,n.type=o,n.lanes=d,n}function ur(t,n,a,o){return t=Pi(7,t,o,n),t.lanes=a,t}function hf(t,n,a){return t=Pi(6,t,null,n),t.lanes=a,t}function Fm(t){var n=Pi(18,null,null,0);return n.stateNode=t,n}function pf(t,n,a){return n=Pi(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Bm=new WeakMap;function Ji(t,n){if(typeof t=="object"&&t!==null){var a=Bm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:mn(n)},Bm.set(t,n),n)}return{value:t,source:n,stack:mn(n)}}var qr=[],jr=0,oc=null,Qo=0,$i=[],ea=0,As=null,Ra=1,Ca="";function Ka(t,n){qr[jr++]=Qo,qr[jr++]=oc,oc=t,Qo=n}function Gm(t,n,a){$i[ea++]=Ra,$i[ea++]=Ca,$i[ea++]=As,As=t;var o=Ra;t=Ca;var u=32-Ke(o)-1;o&=~(1<<u),a+=1;var d=32-Ke(n)+u;if(30<d){var v=u-u%5;d=(o&(1<<v)-1).toString(32),o>>=v,u-=v,Ra=1<<32-Ke(n)+u|a<<u|o,Ca=d+t}else Ra=1<<d|a<<u|o,Ca=t}function mf(t){t.return!==null&&(Ka(t,1),Gm(t,1,0))}function gf(t){for(;t===oc;)oc=qr[--jr],qr[jr]=null,Qo=qr[--jr],qr[jr]=null;for(;t===As;)As=$i[--ea],$i[ea]=null,Ca=$i[--ea],$i[ea]=null,Ra=$i[--ea],$i[ea]=null}function Hm(t,n){$i[ea++]=Ra,$i[ea++]=Ca,$i[ea++]=As,Ra=n.id,Ca=n.overflow,As=t}var Qn=null,xn=null,Wt=!1,ws=null,ta=!1,xf=Error(s(519));function Rs(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Jo(Ji(n,t)),xf}function Vm(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[yn]=t,n[Pn]=o,a){case"dialog":Gt("cancel",n),Gt("close",n);break;case"iframe":case"object":case"embed":Gt("load",n);break;case"video":case"audio":for(a=0;a<Ml.length;a++)Gt(Ml[a],n);break;case"source":Gt("error",n);break;case"img":case"image":case"link":Gt("error",n),Gt("load",n);break;case"details":Gt("toggle",n);break;case"input":Gt("invalid",n),Be(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Gt("invalid",n);break;case"textarea":Gt("invalid",n),tt(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||sx(n.textContent,a)?(o.popover!=null&&(Gt("beforetoggle",n),Gt("toggle",n)),o.onScroll!=null&&Gt("scroll",n),o.onScrollEnd!=null&&Gt("scrollend",n),o.onClick!=null&&(n.onclick=Zn),n=!0):n=!1,n||Rs(t,!0)}function km(t){for(Qn=t.return;Qn;)switch(Qn.tag){case 5:case 31:case 13:ta=!1;return;case 27:case 3:ta=!0;return;default:Qn=Qn.return}}function Yr(t){if(t!==Qn)return!1;if(!Wt)return km(t),Wt=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||zd(t.type,t.memoizedProps)),a=!a),a&&xn&&Rs(t),km(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));xn=px(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));xn=px(t)}else n===27?(n=xn,Vs(t.type)?(t=Gd,Gd=null,xn=t):xn=n):xn=Qn?ia(t.stateNode.nextSibling):null;return!0}function fr(){xn=Qn=null,Wt=!1}function _f(){var t=ws;return t!==null&&(Ai===null?Ai=t:Ai.push.apply(Ai,t),ws=null),t}function Jo(t){ws===null?ws=[t]:ws.push(t)}var vf=U(null),dr=null,Qa=null;function Cs(t,n,a){ve(vf,n._currentValue),n._currentValue=a}function Ja(t){t._currentValue=vf.current,te(vf)}function Mf(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function yf(t,n,a,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var d=u.dependencies;if(d!==null){var v=u.child;d=d.firstContext;e:for(;d!==null;){var R=d;d=u;for(var X=0;X<n.length;X++)if(R.context===n[X]){d.lanes|=a,R=d.alternate,R!==null&&(R.lanes|=a),Mf(d.return,a,t),o||(v=null);break e}d=R.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(s(341));v.lanes|=a,d=v.alternate,d!==null&&(d.lanes|=a),Mf(v,a,t),v=null}else v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===t){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function Zr(t,n,a,o){t=null;for(var u=n,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var R=u.type;zi(u.pendingProps.value,v.value)||(t!==null?t.push(R):t=[R])}}else if(u===Ne.current){if(v=u.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Tl):t=[Tl])}u=u.return}t!==null&&yf(n,t,a,o),n.flags|=262144}function lc(t){for(t=t.firstContext;t!==null;){if(!zi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function hr(t){dr=t,Qa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Jn(t){return Xm(dr,t)}function cc(t,n){return dr===null&&hr(t),Xm(t,n)}function Xm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Qa===null){if(t===null)throw Error(s(308));Qa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Qa=Qa.next=n;return a}var T1=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},A1=r.unstable_scheduleCallback,w1=r.unstable_NormalPriority,In={$$typeof:V,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Sf(){return{controller:new T1,data:new Map,refCount:0}}function $o(t){t.refCount--,t.refCount===0&&A1(w1,function(){t.controller.abort()})}var el=null,bf=0,Kr=0,Qr=null;function R1(t,n){if(el===null){var a=el=[];bf=0,Kr=Ad(),Qr={status:"pending",value:void 0,then:function(o){a.push(o)}}}return bf++,n.then(Wm,Wm),n}function Wm(){if(--bf===0&&el!==null){Qr!==null&&(Qr.status="fulfilled");var t=el;el=null,Kr=0,Qr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function C1(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var qm=H.S;H.S=function(t,n){Cg=Yt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&R1(t,n),qm!==null&&qm(t,n)};var pr=U(null);function Ef(){var t=pr.current;return t!==null?t:dn.pooledCache}function uc(t,n){n===null?ve(pr,pr.current):ve(pr,n.pool)}function jm(){var t=Ef();return t===null?null:{parent:In._currentValue,pool:t}}var Jr=Error(s(460)),Tf=Error(s(474)),fc=Error(s(542)),dc={then:function(){}};function Ym(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Zm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Zn,Zn),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Qm(t),t;default:if(typeof n.status=="string")n.then(Zn,Zn);else{if(t=dn,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Qm(t),t}throw gr=n,Jr}}function mr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(gr=a,Jr):a}}var gr=null;function Km(){if(gr===null)throw Error(s(459));var t=gr;return gr=null,t}function Qm(t){if(t===Jr||t===fc)throw Error(s(483))}var $r=null,tl=0;function hc(t){var n=tl;return tl+=1,$r===null&&($r=[]),Zm($r,t,n)}function nl(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function pc(t,n){throw n.$$typeof===g?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Jm(t){function n(ne,K){if(t){var oe=ne.deletions;oe===null?(ne.deletions=[K],ne.flags|=16):oe.push(K)}}function a(ne,K){if(!t)return null;for(;K!==null;)n(ne,K),K=K.sibling;return null}function o(ne){for(var K=new Map;ne!==null;)ne.key!==null?K.set(ne.key,ne):K.set(ne.index,ne),ne=ne.sibling;return K}function u(ne,K){return ne=Za(ne,K),ne.index=0,ne.sibling=null,ne}function d(ne,K,oe){return ne.index=oe,t?(oe=ne.alternate,oe!==null?(oe=oe.index,oe<K?(ne.flags|=67108866,K):oe):(ne.flags|=67108866,K)):(ne.flags|=1048576,K)}function v(ne){return t&&ne.alternate===null&&(ne.flags|=67108866),ne}function R(ne,K,oe,Re){return K===null||K.tag!==6?(K=hf(oe,ne.mode,Re),K.return=ne,K):(K=u(K,oe),K.return=ne,K)}function X(ne,K,oe,Re){var pt=oe.type;return pt===N?Ee(ne,K,oe.props.children,Re,oe.key):K!==null&&(K.elementType===pt||typeof pt=="object"&&pt!==null&&pt.$$typeof===w&&mr(pt)===K.type)?(K=u(K,oe.props),nl(K,oe),K.return=ne,K):(K=rc(oe.type,oe.key,oe.props,null,ne.mode,Re),nl(K,oe),K.return=ne,K)}function ce(ne,K,oe,Re){return K===null||K.tag!==4||K.stateNode.containerInfo!==oe.containerInfo||K.stateNode.implementation!==oe.implementation?(K=pf(oe,ne.mode,Re),K.return=ne,K):(K=u(K,oe.children||[]),K.return=ne,K)}function Ee(ne,K,oe,Re,pt){return K===null||K.tag!==7?(K=ur(oe,ne.mode,Re,pt),K.return=ne,K):(K=u(K,oe),K.return=ne,K)}function Ce(ne,K,oe){if(typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint")return K=hf(""+K,ne.mode,oe),K.return=ne,K;if(typeof K=="object"&&K!==null){switch(K.$$typeof){case y:return oe=rc(K.type,K.key,K.props,null,ne.mode,oe),nl(oe,K),oe.return=ne,oe;case A:return K=pf(K,ne.mode,oe),K.return=ne,K;case w:return K=mr(K),Ce(ne,K,oe)}if(ee(K)||J(K))return K=ur(K,ne.mode,oe,null),K.return=ne,K;if(typeof K.then=="function")return Ce(ne,hc(K),oe);if(K.$$typeof===V)return Ce(ne,cc(ne,K),oe);pc(ne,K)}return null}function de(ne,K,oe,Re){var pt=K!==null?K.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number"||typeof oe=="bigint")return pt!==null?null:R(ne,K,""+oe,Re);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case y:return oe.key===pt?X(ne,K,oe,Re):null;case A:return oe.key===pt?ce(ne,K,oe,Re):null;case w:return oe=mr(oe),de(ne,K,oe,Re)}if(ee(oe)||J(oe))return pt!==null?null:Ee(ne,K,oe,Re,null);if(typeof oe.then=="function")return de(ne,K,hc(oe),Re);if(oe.$$typeof===V)return de(ne,K,cc(ne,oe),Re);pc(ne,oe)}return null}function ge(ne,K,oe,Re,pt){if(typeof Re=="string"&&Re!==""||typeof Re=="number"||typeof Re=="bigint")return ne=ne.get(oe)||null,R(K,ne,""+Re,pt);if(typeof Re=="object"&&Re!==null){switch(Re.$$typeof){case y:return ne=ne.get(Re.key===null?oe:Re.key)||null,X(K,ne,Re,pt);case A:return ne=ne.get(Re.key===null?oe:Re.key)||null,ce(K,ne,Re,pt);case w:return Re=mr(Re),ge(ne,K,oe,Re,pt)}if(ee(Re)||J(Re))return ne=ne.get(oe)||null,Ee(K,ne,Re,pt,null);if(typeof Re.then=="function")return ge(ne,K,oe,hc(Re),pt);if(Re.$$typeof===V)return ge(ne,K,oe,cc(K,Re),pt);pc(K,Re)}return null}function rt(ne,K,oe,Re){for(var pt=null,Kt=null,dt=K,Lt=K=0,kt=null;dt!==null&&Lt<oe.length;Lt++){dt.index>Lt?(kt=dt,dt=null):kt=dt.sibling;var Qt=de(ne,dt,oe[Lt],Re);if(Qt===null){dt===null&&(dt=kt);break}t&&dt&&Qt.alternate===null&&n(ne,dt),K=d(Qt,K,Lt),Kt===null?pt=Qt:Kt.sibling=Qt,Kt=Qt,dt=kt}if(Lt===oe.length)return a(ne,dt),Wt&&Ka(ne,Lt),pt;if(dt===null){for(;Lt<oe.length;Lt++)dt=Ce(ne,oe[Lt],Re),dt!==null&&(K=d(dt,K,Lt),Kt===null?pt=dt:Kt.sibling=dt,Kt=dt);return Wt&&Ka(ne,Lt),pt}for(dt=o(dt);Lt<oe.length;Lt++)kt=ge(dt,ne,Lt,oe[Lt],Re),kt!==null&&(t&&kt.alternate!==null&&dt.delete(kt.key===null?Lt:kt.key),K=d(kt,K,Lt),Kt===null?pt=kt:Kt.sibling=kt,Kt=kt);return t&&dt.forEach(function(js){return n(ne,js)}),Wt&&Ka(ne,Lt),pt}function _t(ne,K,oe,Re){if(oe==null)throw Error(s(151));for(var pt=null,Kt=null,dt=K,Lt=K=0,kt=null,Qt=oe.next();dt!==null&&!Qt.done;Lt++,Qt=oe.next()){dt.index>Lt?(kt=dt,dt=null):kt=dt.sibling;var js=de(ne,dt,Qt.value,Re);if(js===null){dt===null&&(dt=kt);break}t&&dt&&js.alternate===null&&n(ne,dt),K=d(js,K,Lt),Kt===null?pt=js:Kt.sibling=js,Kt=js,dt=kt}if(Qt.done)return a(ne,dt),Wt&&Ka(ne,Lt),pt;if(dt===null){for(;!Qt.done;Lt++,Qt=oe.next())Qt=Ce(ne,Qt.value,Re),Qt!==null&&(K=d(Qt,K,Lt),Kt===null?pt=Qt:Kt.sibling=Qt,Kt=Qt);return Wt&&Ka(ne,Lt),pt}for(dt=o(dt);!Qt.done;Lt++,Qt=oe.next())Qt=ge(dt,ne,Lt,Qt.value,Re),Qt!==null&&(t&&Qt.alternate!==null&&dt.delete(Qt.key===null?Lt:Qt.key),K=d(Qt,K,Lt),Kt===null?pt=Qt:Kt.sibling=Qt,Kt=Qt);return t&&dt.forEach(function(GM){return n(ne,GM)}),Wt&&Ka(ne,Lt),pt}function cn(ne,K,oe,Re){if(typeof oe=="object"&&oe!==null&&oe.type===N&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case y:e:{for(var pt=oe.key;K!==null;){if(K.key===pt){if(pt=oe.type,pt===N){if(K.tag===7){a(ne,K.sibling),Re=u(K,oe.props.children),Re.return=ne,ne=Re;break e}}else if(K.elementType===pt||typeof pt=="object"&&pt!==null&&pt.$$typeof===w&&mr(pt)===K.type){a(ne,K.sibling),Re=u(K,oe.props),nl(Re,oe),Re.return=ne,ne=Re;break e}a(ne,K);break}else n(ne,K);K=K.sibling}oe.type===N?(Re=ur(oe.props.children,ne.mode,Re,oe.key),Re.return=ne,ne=Re):(Re=rc(oe.type,oe.key,oe.props,null,ne.mode,Re),nl(Re,oe),Re.return=ne,ne=Re)}return v(ne);case A:e:{for(pt=oe.key;K!==null;){if(K.key===pt)if(K.tag===4&&K.stateNode.containerInfo===oe.containerInfo&&K.stateNode.implementation===oe.implementation){a(ne,K.sibling),Re=u(K,oe.children||[]),Re.return=ne,ne=Re;break e}else{a(ne,K);break}else n(ne,K);K=K.sibling}Re=pf(oe,ne.mode,Re),Re.return=ne,ne=Re}return v(ne);case w:return oe=mr(oe),cn(ne,K,oe,Re)}if(ee(oe))return rt(ne,K,oe,Re);if(J(oe)){if(pt=J(oe),typeof pt!="function")throw Error(s(150));return oe=pt.call(oe),_t(ne,K,oe,Re)}if(typeof oe.then=="function")return cn(ne,K,hc(oe),Re);if(oe.$$typeof===V)return cn(ne,K,cc(ne,oe),Re);pc(ne,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"||typeof oe=="bigint"?(oe=""+oe,K!==null&&K.tag===6?(a(ne,K.sibling),Re=u(K,oe),Re.return=ne,ne=Re):(a(ne,K),Re=hf(oe,ne.mode,Re),Re.return=ne,ne=Re),v(ne)):a(ne,K)}return function(ne,K,oe,Re){try{tl=0;var pt=cn(ne,K,oe,Re);return $r=null,pt}catch(dt){if(dt===Jr||dt===fc)throw dt;var Kt=Pi(29,dt,null,ne.mode);return Kt.lanes=Re,Kt.return=ne,Kt}finally{}}}var xr=Jm(!0),$m=Jm(!1),Ns=!1;function Af(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function wf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ds(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ls(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,($t&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=sc(t),Pm(t,null,a),n}return ac(t,o,n,a),sc(t)}function il(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,ai(t,a)}}function Rf(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,d=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};d===null?u=d=v:d=d.next=v,a=a.next}while(a!==null);d===null?u=d=n:d=d.next=n}else u=d=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Cf=!1;function al(){if(Cf){var t=Qr;if(t!==null)throw t}}function sl(t,n,a,o){Cf=!1;var u=t.updateQueue;Ns=!1;var d=u.firstBaseUpdate,v=u.lastBaseUpdate,R=u.shared.pending;if(R!==null){u.shared.pending=null;var X=R,ce=X.next;X.next=null,v===null?d=ce:v.next=ce,v=X;var Ee=t.alternate;Ee!==null&&(Ee=Ee.updateQueue,R=Ee.lastBaseUpdate,R!==v&&(R===null?Ee.firstBaseUpdate=ce:R.next=ce,Ee.lastBaseUpdate=X))}if(d!==null){var Ce=u.baseState;v=0,Ee=ce=X=null,R=d;do{var de=R.lane&-536870913,ge=de!==R.lane;if(ge?(Vt&de)===de:(o&de)===de){de!==0&&de===Kr&&(Cf=!0),Ee!==null&&(Ee=Ee.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});e:{var rt=t,_t=R;de=n;var cn=a;switch(_t.tag){case 1:if(rt=_t.payload,typeof rt=="function"){Ce=rt.call(cn,Ce,de);break e}Ce=rt;break e;case 3:rt.flags=rt.flags&-65537|128;case 0:if(rt=_t.payload,de=typeof rt=="function"?rt.call(cn,Ce,de):rt,de==null)break e;Ce=_({},Ce,de);break e;case 2:Ns=!0}}de=R.callback,de!==null&&(t.flags|=64,ge&&(t.flags|=8192),ge=u.callbacks,ge===null?u.callbacks=[de]:ge.push(de))}else ge={lane:de,tag:R.tag,payload:R.payload,callback:R.callback,next:null},Ee===null?(ce=Ee=ge,X=Ce):Ee=Ee.next=ge,v|=de;if(R=R.next,R===null){if(R=u.shared.pending,R===null)break;ge=R,R=ge.next,ge.next=null,u.lastBaseUpdate=ge,u.shared.pending=null}}while(!0);Ee===null&&(X=Ce),u.baseState=X,u.firstBaseUpdate=ce,u.lastBaseUpdate=Ee,d===null&&(u.shared.lanes=0),Is|=v,t.lanes=v,t.memoizedState=Ce}}function e0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function t0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)e0(a[t],n)}var eo=U(null),mc=U(0);function n0(t,n){t=os,ve(mc,t),ve(eo,n),os=t|n.baseLanes}function Nf(){ve(mc,os),ve(eo,eo.current)}function Df(){os=mc.current,te(eo),te(mc)}var Ii=U(null),na=null;function Us(t){var n=t.alternate;ve(On,On.current&1),ve(Ii,t),na===null&&(n===null||eo.current!==null||n.memoizedState!==null)&&(na=t)}function Lf(t){ve(On,On.current),ve(Ii,t),na===null&&(na=t)}function i0(t){t.tag===22?(ve(On,On.current),ve(Ii,t),na===null&&(na=t)):Os()}function Os(){ve(On,On.current),ve(Ii,Ii.current)}function Fi(t){te(Ii),na===t&&(na=null),te(On)}var On=U(0);function gc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Fd(a)||Bd(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var $a=0,Dt=null,on=null,Fn=null,xc=!1,to=!1,_r=!1,_c=0,rl=0,no=null,N1=0;function Nn(){throw Error(s(321))}function Uf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!zi(t[a],n[a]))return!1;return!0}function Of(t,n,a,o,u,d){return $a=d,Dt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,H.H=t===null||t.memoizedState===null?G0:Zf,_r=!1,d=a(o,u),_r=!1,to&&(d=s0(n,a,o,u)),a0(t),d}function a0(t){H.H=cl;var n=on!==null&&on.next!==null;if($a=0,Fn=on=Dt=null,xc=!1,rl=0,no=null,n)throw Error(s(300));t===null||Bn||(t=t.dependencies,t!==null&&lc(t)&&(Bn=!0))}function s0(t,n,a,o){Dt=t;var u=0;do{if(to&&(no=null),rl=0,to=!1,25<=u)throw Error(s(301));if(u+=1,Fn=on=null,t.updateQueue!=null){var d=t.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}H.H=H0,d=n(a,o)}while(to);return d}function D1(){var t=H.H,n=t.useState()[0];return n=typeof n.then=="function"?ol(n):n,t=t.useState()[0],(on!==null?on.memoizedState:null)!==t&&(Dt.flags|=1024),n}function zf(){var t=_c!==0;return _c=0,t}function Pf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function If(t){if(xc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}xc=!1}$a=0,Fn=on=Dt=null,to=!1,rl=_c=0,no=null}function gi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Fn===null?Dt.memoizedState=Fn=t:Fn=Fn.next=t,Fn}function zn(){if(on===null){var t=Dt.alternate;t=t!==null?t.memoizedState:null}else t=on.next;var n=Fn===null?Dt.memoizedState:Fn.next;if(n!==null)Fn=n,on=t;else{if(t===null)throw Dt.alternate===null?Error(s(467)):Error(s(310));on=t,t={memoizedState:on.memoizedState,baseState:on.baseState,baseQueue:on.baseQueue,queue:on.queue,next:null},Fn===null?Dt.memoizedState=Fn=t:Fn=Fn.next=t}return Fn}function vc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ol(t){var n=rl;return rl+=1,no===null&&(no=[]),t=Zm(no,t,n),n=Dt,(Fn===null?n.memoizedState:Fn.next)===null&&(n=n.alternate,H.H=n===null||n.memoizedState===null?G0:Zf),t}function Mc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ol(t);if(t.$$typeof===V)return Jn(t)}throw Error(s(438,String(t)))}function Ff(t){var n=null,a=Dt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=Dt.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=vc(),Dt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=Q;return n.index++,a}function es(t,n){return typeof n=="function"?n(t):n}function yc(t){var n=zn();return Bf(n,on,t)}function Bf(t,n,a){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=t.baseQueue,d=o.pending;if(d!==null){if(u!==null){var v=u.next;u.next=d.next,d.next=v}n.baseQueue=u=d,o.pending=null}if(d=t.baseState,u===null)t.memoizedState=d;else{n=u.next;var R=v=null,X=null,ce=n,Ee=!1;do{var Ce=ce.lane&-536870913;if(Ce!==ce.lane?(Vt&Ce)===Ce:($a&Ce)===Ce){var de=ce.revertLane;if(de===0)X!==null&&(X=X.next={lane:0,revertLane:0,gesture:null,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null}),Ce===Kr&&(Ee=!0);else if(($a&de)===de){ce=ce.next,de===Kr&&(Ee=!0);continue}else Ce={lane:0,revertLane:ce.revertLane,gesture:null,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null},X===null?(R=X=Ce,v=d):X=X.next=Ce,Dt.lanes|=de,Is|=de;Ce=ce.action,_r&&a(d,Ce),d=ce.hasEagerState?ce.eagerState:a(d,Ce)}else de={lane:Ce,revertLane:ce.revertLane,gesture:ce.gesture,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null},X===null?(R=X=de,v=d):X=X.next=de,Dt.lanes|=Ce,Is|=Ce;ce=ce.next}while(ce!==null&&ce!==n);if(X===null?v=d:X.next=R,!zi(d,t.memoizedState)&&(Bn=!0,Ee&&(a=Qr,a!==null)))throw a;t.memoizedState=d,t.baseState=v,t.baseQueue=X,o.lastRenderedState=d}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function Gf(t){var n=zn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var o=a.dispatch,u=a.pending,d=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do d=t(d,v.action),v=v.next;while(v!==u);zi(d,n.memoizedState)||(Bn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),a.lastRenderedState=d}return[d,o]}function r0(t,n,a){var o=Dt,u=zn(),d=Wt;if(d){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!zi((on||u).memoizedState,a);if(v&&(u.memoizedState=a,Bn=!0),u=u.queue,kf(c0.bind(null,o,u,t),[t]),u.getSnapshot!==n||v||Fn!==null&&Fn.memoizedState.tag&1){if(o.flags|=2048,io(9,{destroy:void 0},l0.bind(null,o,u,a,n),null),dn===null)throw Error(s(349));d||($a&127)!==0||o0(o,n,a)}return a}function o0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=Dt.updateQueue,n===null?(n=vc(),Dt.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function l0(t,n,a,o){n.value=a,n.getSnapshot=o,u0(n)&&f0(t)}function c0(t,n,a){return a(function(){u0(n)&&f0(t)})}function u0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!zi(t,a)}catch{return!0}}function f0(t){var n=cr(t,2);n!==null&&wi(n,t,2)}function Hf(t){var n=gi();if(typeof t=="function"){var a=t;if(t=a(),_r){Ge(!0);try{a()}finally{Ge(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:es,lastRenderedState:t},n}function d0(t,n,a,o){return t.baseState=a,Bf(t,on,typeof o=="function"?o:es)}function L1(t,n,a,o,u){if(Ec(t))throw Error(s(485));if(t=n.action,t!==null){var d={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){d.listeners.push(v)}};H.T!==null?a(!0):d.isTransition=!1,o(d),a=n.pending,a===null?(d.next=n.pending=d,h0(n,d)):(d.next=a.next,n.pending=a.next=d)}}function h0(t,n){var a=n.action,o=n.payload,u=t.state;if(n.isTransition){var d=H.T,v={};H.T=v;try{var R=a(u,o),X=H.S;X!==null&&X(v,R),p0(t,n,R)}catch(ce){Vf(t,n,ce)}finally{d!==null&&v.types!==null&&(d.types=v.types),H.T=d}}else try{d=a(u,o),p0(t,n,d)}catch(ce){Vf(t,n,ce)}}function p0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){m0(t,n,o)},function(o){return Vf(t,n,o)}):m0(t,n,a)}function m0(t,n,a){n.status="fulfilled",n.value=a,g0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,h0(t,a)))}function Vf(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,g0(n),n=n.next;while(n!==o)}t.action=null}function g0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function x0(t,n){return n}function _0(t,n){if(Wt){var a=dn.formState;if(a!==null){e:{var o=Dt;if(Wt){if(xn){t:{for(var u=xn,d=ta;u.nodeType!==8;){if(!d){u=null;break t}if(u=ia(u.nextSibling),u===null){u=null;break t}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){xn=ia(u.nextSibling),o=u.data==="F!";break e}}Rs(o)}o=!1}o&&(n=a[0])}}return a=gi(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:x0,lastRenderedState:n},a.queue=o,a=I0.bind(null,Dt,o),o.dispatch=a,o=Hf(!1),d=Yf.bind(null,Dt,!1,o.queue),o=gi(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,a=L1.bind(null,Dt,u,d,a),u.dispatch=a,o.memoizedState=t,[n,a,!1]}function v0(t){var n=zn();return M0(n,on,t)}function M0(t,n,a){if(n=Bf(t,n,x0)[0],t=yc(es)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=ol(n)}catch(v){throw v===Jr?fc:v}else o=n;n=zn();var u=n.queue,d=u.dispatch;return a!==n.memoizedState&&(Dt.flags|=2048,io(9,{destroy:void 0},U1.bind(null,u,a),null)),[o,d,t]}function U1(t,n){t.action=n}function y0(t){var n=zn(),a=on;if(a!==null)return M0(n,a,t);zn(),n=n.memoizedState,a=zn();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function io(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=Dt.updateQueue,n===null&&(n=vc(),Dt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function S0(){return zn().memoizedState}function Sc(t,n,a,o){var u=gi();Dt.flags|=t,u.memoizedState=io(1|n,{destroy:void 0},a,o===void 0?null:o)}function bc(t,n,a,o){var u=zn();o=o===void 0?null:o;var d=u.memoizedState.inst;on!==null&&o!==null&&Uf(o,on.memoizedState.deps)?u.memoizedState=io(n,d,a,o):(Dt.flags|=t,u.memoizedState=io(1|n,d,a,o))}function b0(t,n){Sc(8390656,8,t,n)}function kf(t,n){bc(2048,8,t,n)}function O1(t){Dt.flags|=4;var n=Dt.updateQueue;if(n===null)n=vc(),Dt.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function E0(t){var n=zn().memoizedState;return O1({ref:n,nextImpl:t}),function(){if(($t&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function T0(t,n){return bc(4,2,t,n)}function A0(t,n){return bc(4,4,t,n)}function w0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function R0(t,n,a){a=a!=null?a.concat([t]):null,bc(4,4,w0.bind(null,n,t),a)}function Xf(){}function C0(t,n){var a=zn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Uf(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function N0(t,n){var a=zn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Uf(n,o[1]))return o[0];if(o=t(),_r){Ge(!0);try{t()}finally{Ge(!1)}}return a.memoizedState=[o,n],o}function Wf(t,n,a){return a===void 0||($a&1073741824)!==0&&(Vt&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Dg(),Dt.lanes|=t,Is|=t,a)}function D0(t,n,a,o){return zi(a,n)?a:eo.current!==null?(t=Wf(t,a,o),zi(t,n)||(Bn=!0),t):($a&42)===0||($a&1073741824)!==0&&(Vt&261930)===0?(Bn=!0,t.memoizedState=a):(t=Dg(),Dt.lanes|=t,Is|=t,n)}function L0(t,n,a,o,u){var d=W.p;W.p=d!==0&&8>d?d:8;var v=H.T,R={};H.T=R,Yf(t,!1,n,a);try{var X=u(),ce=H.S;if(ce!==null&&ce(R,X),X!==null&&typeof X=="object"&&typeof X.then=="function"){var Ee=C1(X,o);ll(t,n,Ee,Hi(t))}else ll(t,n,o,Hi(t))}catch(Ce){ll(t,n,{then:function(){},status:"rejected",reason:Ce},Hi())}finally{W.p=d,v!==null&&R.types!==null&&(v.types=R.types),H.T=v}}function z1(){}function qf(t,n,a,o){if(t.tag!==5)throw Error(s(476));var u=U0(t).queue;L0(t,u,n,se,a===null?z1:function(){return O0(t),a(o)})}function U0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:se,baseState:se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:es,lastRenderedState:se},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:es,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function O0(t){var n=U0(t);n.next===null&&(n=t.alternate.memoizedState),ll(t,n.next.queue,{},Hi())}function jf(){return Jn(Tl)}function z0(){return zn().memoizedState}function P0(){return zn().memoizedState}function P1(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Hi();t=Ds(a);var o=Ls(n,t,a);o!==null&&(wi(o,n,a),il(o,n,a)),n={cache:Sf()},t.payload=n;return}n=n.return}}function I1(t,n,a){var o=Hi();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ec(t)?F0(n,a):(a=ff(t,n,a,o),a!==null&&(wi(a,t,o),B0(a,n,o)))}function I0(t,n,a){var o=Hi();ll(t,n,a,o)}function ll(t,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ec(t))F0(n,u);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var v=n.lastRenderedState,R=d(v,a);if(u.hasEagerState=!0,u.eagerState=R,zi(R,v))return ac(t,n,u,0),dn===null&&ic(),!1}catch{}finally{}if(a=ff(t,n,u,o),a!==null)return wi(a,t,o),B0(a,n,o),!0}return!1}function Yf(t,n,a,o){if(o={lane:2,revertLane:Ad(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Ec(t)){if(n)throw Error(s(479))}else n=ff(t,a,o,2),n!==null&&wi(n,t,2)}function Ec(t){var n=t.alternate;return t===Dt||n!==null&&n===Dt}function F0(t,n){to=xc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function B0(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,ai(t,a)}}var cl={readContext:Jn,use:Mc,useCallback:Nn,useContext:Nn,useEffect:Nn,useImperativeHandle:Nn,useLayoutEffect:Nn,useInsertionEffect:Nn,useMemo:Nn,useReducer:Nn,useRef:Nn,useState:Nn,useDebugValue:Nn,useDeferredValue:Nn,useTransition:Nn,useSyncExternalStore:Nn,useId:Nn,useHostTransitionStatus:Nn,useFormState:Nn,useActionState:Nn,useOptimistic:Nn,useMemoCache:Nn,useCacheRefresh:Nn};cl.useEffectEvent=Nn;var G0={readContext:Jn,use:Mc,useCallback:function(t,n){return gi().memoizedState=[t,n===void 0?null:n],t},useContext:Jn,useEffect:b0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Sc(4194308,4,w0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Sc(4194308,4,t,n)},useInsertionEffect:function(t,n){Sc(4,2,t,n)},useMemo:function(t,n){var a=gi();n=n===void 0?null:n;var o=t();if(_r){Ge(!0);try{t()}finally{Ge(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=gi();if(a!==void 0){var u=a(n);if(_r){Ge(!0);try{a(n)}finally{Ge(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=I1.bind(null,Dt,t),[o.memoizedState,t]},useRef:function(t){var n=gi();return t={current:t},n.memoizedState=t},useState:function(t){t=Hf(t);var n=t.queue,a=I0.bind(null,Dt,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Xf,useDeferredValue:function(t,n){var a=gi();return Wf(a,t,n)},useTransition:function(){var t=Hf(!1);return t=L0.bind(null,Dt,t.queue,!0,!1),gi().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=Dt,u=gi();if(Wt){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),dn===null)throw Error(s(349));(Vt&127)!==0||o0(o,n,a)}u.memoizedState=a;var d={value:a,getSnapshot:n};return u.queue=d,b0(c0.bind(null,o,d,t),[t]),o.flags|=2048,io(9,{destroy:void 0},l0.bind(null,o,d,a,n),null),a},useId:function(){var t=gi(),n=dn.identifierPrefix;if(Wt){var a=Ca,o=Ra;a=(o&~(1<<32-Ke(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=_c++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=N1++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:jf,useFormState:_0,useActionState:_0,useOptimistic:function(t){var n=gi();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Yf.bind(null,Dt,!0,a),a.dispatch=n,[t,n]},useMemoCache:Ff,useCacheRefresh:function(){return gi().memoizedState=P1.bind(null,Dt)},useEffectEvent:function(t){var n=gi(),a={impl:t};return n.memoizedState=a,function(){if(($t&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Zf={readContext:Jn,use:Mc,useCallback:C0,useContext:Jn,useEffect:kf,useImperativeHandle:R0,useInsertionEffect:T0,useLayoutEffect:A0,useMemo:N0,useReducer:yc,useRef:S0,useState:function(){return yc(es)},useDebugValue:Xf,useDeferredValue:function(t,n){var a=zn();return D0(a,on.memoizedState,t,n)},useTransition:function(){var t=yc(es)[0],n=zn().memoizedState;return[typeof t=="boolean"?t:ol(t),n]},useSyncExternalStore:r0,useId:z0,useHostTransitionStatus:jf,useFormState:v0,useActionState:v0,useOptimistic:function(t,n){var a=zn();return d0(a,on,t,n)},useMemoCache:Ff,useCacheRefresh:P0};Zf.useEffectEvent=E0;var H0={readContext:Jn,use:Mc,useCallback:C0,useContext:Jn,useEffect:kf,useImperativeHandle:R0,useInsertionEffect:T0,useLayoutEffect:A0,useMemo:N0,useReducer:Gf,useRef:S0,useState:function(){return Gf(es)},useDebugValue:Xf,useDeferredValue:function(t,n){var a=zn();return on===null?Wf(a,t,n):D0(a,on.memoizedState,t,n)},useTransition:function(){var t=Gf(es)[0],n=zn().memoizedState;return[typeof t=="boolean"?t:ol(t),n]},useSyncExternalStore:r0,useId:z0,useHostTransitionStatus:jf,useFormState:y0,useActionState:y0,useOptimistic:function(t,n){var a=zn();return on!==null?d0(a,on,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Ff,useCacheRefresh:P0};H0.useEffectEvent=E0;function Kf(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:_({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Qf={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=Hi(),u=Ds(o);u.payload=n,a!=null&&(u.callback=a),n=Ls(t,u,o),n!==null&&(wi(n,t,o),il(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=Hi(),u=Ds(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ls(t,u,o),n!==null&&(wi(n,t,o),il(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Hi(),o=Ds(a);o.tag=2,n!=null&&(o.callback=n),n=Ls(t,o,a),n!==null&&(wi(n,t,a),il(n,t,a))}};function V0(t,n,a,o,u,d,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,d,v):n.prototype&&n.prototype.isPureReactComponent?!Zo(a,o)||!Zo(u,d):!0}function k0(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&Qf.enqueueReplaceState(n,n.state,null)}function vr(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=_({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function X0(t){nc(t)}function W0(t){console.error(t)}function q0(t){nc(t)}function Tc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function j0(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Jf(t,n,a){return a=Ds(a),a.tag=3,a.payload={element:null},a.callback=function(){Tc(t,n)},a}function Y0(t){return t=Ds(t),t.tag=3,t}function Z0(t,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var d=o.value;t.payload=function(){return u(d)},t.callback=function(){j0(n,a,o)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){j0(n,a,o),typeof u!="function"&&(Fs===null?Fs=new Set([this]):Fs.add(this));var R=o.stack;this.componentDidCatch(o.value,{componentStack:R!==null?R:""})})}function F1(t,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Zr(n,a,u,!0),a=Ii.current,a!==null){switch(a.tag){case 31:case 13:return na===null?Ic():a.alternate===null&&Dn===0&&(Dn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===dc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),bd(t,o,u)),!1;case 22:return a.flags|=65536,o===dc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),bd(t,o,u)),!1}throw Error(s(435,a.tag))}return bd(t,o,u),Ic(),!1}if(Wt)return n=Ii.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==xf&&(t=Error(s(422),{cause:o}),Jo(Ji(t,a)))):(o!==xf&&(n=Error(s(423),{cause:o}),Jo(Ji(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=Ji(o,a),u=Jf(t.stateNode,o,u),Rf(t,u),Dn!==4&&(Dn=2)),!1;var d=Error(s(520),{cause:o});if(d=Ji(d,a),xl===null?xl=[d]:xl.push(d),Dn!==4&&(Dn=2),n===null)return!0;o=Ji(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Jf(a.stateNode,o,t),Rf(a,t),!1;case 1:if(n=a.type,d=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Fs===null||!Fs.has(d))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Y0(u),Z0(u,t,a,o),Rf(a,u),!1}a=a.return}while(a!==null);return!1}var $f=Error(s(461)),Bn=!1;function $n(t,n,a,o){n.child=t===null?$m(n,null,a,o):xr(n,t.child,a,o)}function K0(t,n,a,o,u){a=a.render;var d=n.ref;if("ref"in o){var v={};for(var R in o)R!=="ref"&&(v[R]=o[R])}else v=o;return hr(n),o=Of(t,n,a,v,d,u),R=zf(),t!==null&&!Bn?(Pf(t,n,u),ts(t,n,u)):(Wt&&R&&mf(n),n.flags|=1,$n(t,n,o,u),n.child)}function Q0(t,n,a,o,u){if(t===null){var d=a.type;return typeof d=="function"&&!df(d)&&d.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=d,J0(t,n,d,o,u)):(t=rc(a.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,!od(t,u)){var v=d.memoizedProps;if(a=a.compare,a=a!==null?a:Zo,a(v,o)&&t.ref===n.ref)return ts(t,n,u)}return n.flags|=1,t=Za(d,o),t.ref=n.ref,t.return=n,n.child=t}function J0(t,n,a,o,u){if(t!==null){var d=t.memoizedProps;if(Zo(d,o)&&t.ref===n.ref)if(Bn=!1,n.pendingProps=o=d,od(t,u))(t.flags&131072)!==0&&(Bn=!0);else return n.lanes=t.lanes,ts(t,n,u)}return ed(t,n,a,o,u)}function $0(t,n,a,o){var u=o.children,d=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|a:a,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~d}else o=0,n.child=null;return eg(t,n,d,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&uc(n,d!==null?d.cachePool:null),d!==null?n0(n,d):Nf(),i0(n);else return o=n.lanes=536870912,eg(t,n,d!==null?d.baseLanes|a:a,a,o)}else d!==null?(uc(n,d.cachePool),n0(n,d),Os(),n.memoizedState=null):(t!==null&&uc(n,null),Nf(),Os());return $n(t,n,u,a),n.child}function ul(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function eg(t,n,a,o,u){var d=Ef();return d=d===null?null:{parent:In._currentValue,pool:d},n.memoizedState={baseLanes:a,cachePool:d},t!==null&&uc(n,null),Nf(),i0(n),t!==null&&Zr(t,n,o,!0),n.childLanes=u,null}function Ac(t,n){return n=Rc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function tg(t,n,a){return xr(n,t.child,null,a),t=Ac(n,n.pendingProps),t.flags|=2,Fi(n),n.memoizedState=null,t}function B1(t,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Wt){if(o.mode==="hidden")return t=Ac(n,o),n.lanes=536870912,ul(null,t);if(Lf(n),(t=xn)?(t=hx(t,ta),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:As!==null?{id:Ra,overflow:Ca}:null,retryLane:536870912,hydrationErrors:null},a=Fm(t),a.return=n,n.child=a,Qn=n,xn=null)):t=null,t===null)throw Rs(n);return n.lanes=536870912,null}return Ac(n,o)}var d=t.memoizedState;if(d!==null){var v=d.dehydrated;if(Lf(n),u)if(n.flags&256)n.flags&=-257,n=tg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(Bn||Zr(t,n,a,!1),u=(a&t.childLanes)!==0,Bn||u){if(o=dn,o!==null&&(v=si(o,a),v!==0&&v!==d.retryLane))throw d.retryLane=v,cr(t,v),wi(o,t,v),$f;Ic(),n=tg(t,n,a)}else t=d.treeContext,xn=ia(v.nextSibling),Qn=n,Wt=!0,ws=null,ta=!1,t!==null&&Hm(n,t),n=Ac(n,o),n.flags|=4096;return n}return t=Za(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function wc(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ed(t,n,a,o,u){return hr(n),a=Of(t,n,a,o,void 0,u),o=zf(),t!==null&&!Bn?(Pf(t,n,u),ts(t,n,u)):(Wt&&o&&mf(n),n.flags|=1,$n(t,n,a,u),n.child)}function ng(t,n,a,o,u,d){return hr(n),n.updateQueue=null,a=s0(n,o,a,u),a0(t),o=zf(),t!==null&&!Bn?(Pf(t,n,d),ts(t,n,d)):(Wt&&o&&mf(n),n.flags|=1,$n(t,n,a,d),n.child)}function ig(t,n,a,o,u){if(hr(n),n.stateNode===null){var d=Wr,v=a.contextType;typeof v=="object"&&v!==null&&(d=Jn(v)),d=new a(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=Qf,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},Af(n),v=a.contextType,d.context=typeof v=="object"&&v!==null?Jn(v):Wr,d.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(Kf(n,a,v,o),d.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(v=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),v!==d.state&&Qf.enqueueReplaceState(d,d.state,null),sl(n,o,d,u),al(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){d=n.stateNode;var R=n.memoizedProps,X=vr(a,R);d.props=X;var ce=d.context,Ee=a.contextType;v=Wr,typeof Ee=="object"&&Ee!==null&&(v=Jn(Ee));var Ce=a.getDerivedStateFromProps;Ee=typeof Ce=="function"||typeof d.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,Ee||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(R||ce!==v)&&k0(n,d,o,v),Ns=!1;var de=n.memoizedState;d.state=de,sl(n,o,d,u),al(),ce=n.memoizedState,R||de!==ce||Ns?(typeof Ce=="function"&&(Kf(n,a,Ce,o),ce=n.memoizedState),(X=Ns||V0(n,a,X,o,de,ce,v))?(Ee||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=ce),d.props=o,d.state=ce,d.context=v,o=X):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,wf(t,n),v=n.memoizedProps,Ee=vr(a,v),d.props=Ee,Ce=n.pendingProps,de=d.context,ce=a.contextType,X=Wr,typeof ce=="object"&&ce!==null&&(X=Jn(ce)),R=a.getDerivedStateFromProps,(ce=typeof R=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(v!==Ce||de!==X)&&k0(n,d,o,X),Ns=!1,de=n.memoizedState,d.state=de,sl(n,o,d,u),al();var ge=n.memoizedState;v!==Ce||de!==ge||Ns||t!==null&&t.dependencies!==null&&lc(t.dependencies)?(typeof R=="function"&&(Kf(n,a,R,o),ge=n.memoizedState),(Ee=Ns||V0(n,a,Ee,o,de,ge,X)||t!==null&&t.dependencies!==null&&lc(t.dependencies))?(ce||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,ge,X),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,ge,X)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||v===t.memoizedProps&&de===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&de===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ge),d.props=o,d.state=ge,d.context=X,o=Ee):(typeof d.componentDidUpdate!="function"||v===t.memoizedProps&&de===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&de===t.memoizedState||(n.flags|=1024),o=!1)}return d=o,wc(t,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,t!==null&&o?(n.child=xr(n,t.child,null,u),n.child=xr(n,null,a,u)):$n(t,n,a,u),n.memoizedState=d.state,t=n.child):t=ts(t,n,u),t}function ag(t,n,a,o){return fr(),n.flags|=256,$n(t,n,a,o),n.child}var td={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function nd(t){return{baseLanes:t,cachePool:jm()}}function id(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=Gi),t}function sg(t,n,a){var o=n.pendingProps,u=!1,d=(n.flags&128)!==0,v;if((v=d)||(v=t!==null&&t.memoizedState===null?!1:(On.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(Wt){if(u?Us(n):Os(),(t=xn)?(t=hx(t,ta),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:As!==null?{id:Ra,overflow:Ca}:null,retryLane:536870912,hydrationErrors:null},a=Fm(t),a.return=n,n.child=a,Qn=n,xn=null)):t=null,t===null)throw Rs(n);return Bd(t)?n.lanes=32:n.lanes=536870912,null}var R=o.children;return o=o.fallback,u?(Os(),u=n.mode,R=Rc({mode:"hidden",children:R},u),o=ur(o,u,a,null),R.return=n,o.return=n,R.sibling=o,n.child=R,o=n.child,o.memoizedState=nd(a),o.childLanes=id(t,v,a),n.memoizedState=td,ul(null,o)):(Us(n),ad(n,R))}var X=t.memoizedState;if(X!==null&&(R=X.dehydrated,R!==null)){if(d)n.flags&256?(Us(n),n.flags&=-257,n=sd(t,n,a)):n.memoizedState!==null?(Os(),n.child=t.child,n.flags|=128,n=null):(Os(),R=o.fallback,u=n.mode,o=Rc({mode:"visible",children:o.children},u),R=ur(R,u,a,null),R.flags|=2,o.return=n,R.return=n,o.sibling=R,n.child=o,xr(n,t.child,null,a),o=n.child,o.memoizedState=nd(a),o.childLanes=id(t,v,a),n.memoizedState=td,n=ul(null,o));else if(Us(n),Bd(R)){if(v=R.nextSibling&&R.nextSibling.dataset,v)var ce=v.dgst;v=ce,o=Error(s(419)),o.stack="",o.digest=v,Jo({value:o,source:null,stack:null}),n=sd(t,n,a)}else if(Bn||Zr(t,n,a,!1),v=(a&t.childLanes)!==0,Bn||v){if(v=dn,v!==null&&(o=si(v,a),o!==0&&o!==X.retryLane))throw X.retryLane=o,cr(t,o),wi(v,t,o),$f;Fd(R)||Ic(),n=sd(t,n,a)}else Fd(R)?(n.flags|=192,n.child=t.child,n=null):(t=X.treeContext,xn=ia(R.nextSibling),Qn=n,Wt=!0,ws=null,ta=!1,t!==null&&Hm(n,t),n=ad(n,o.children),n.flags|=4096);return n}return u?(Os(),R=o.fallback,u=n.mode,X=t.child,ce=X.sibling,o=Za(X,{mode:"hidden",children:o.children}),o.subtreeFlags=X.subtreeFlags&65011712,ce!==null?R=Za(ce,R):(R=ur(R,u,a,null),R.flags|=2),R.return=n,o.return=n,o.sibling=R,n.child=o,ul(null,o),o=n.child,R=t.child.memoizedState,R===null?R=nd(a):(u=R.cachePool,u!==null?(X=In._currentValue,u=u.parent!==X?{parent:X,pool:X}:u):u=jm(),R={baseLanes:R.baseLanes|a,cachePool:u}),o.memoizedState=R,o.childLanes=id(t,v,a),n.memoizedState=td,ul(t.child,o)):(Us(n),a=t.child,t=a.sibling,a=Za(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function ad(t,n){return n=Rc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Rc(t,n){return t=Pi(22,t,null,n),t.lanes=0,t}function sd(t,n,a){return xr(n,t.child,null,a),t=ad(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function rg(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Mf(t.return,n,a)}function rd(t,n,a,o,u,d){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:d}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=o,v.tail=a,v.tailMode=u,v.treeForkCount=d)}function og(t,n,a){var o=n.pendingProps,u=o.revealOrder,d=o.tail;o=o.children;var v=On.current,R=(v&2)!==0;if(R?(v=v&1|2,n.flags|=128):v&=1,ve(On,v),$n(t,n,o,a),o=Wt?Qo:0,!R&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&rg(t,a,n);else if(t.tag===19)rg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&gc(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),rd(n,!1,u,a,d,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&gc(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}rd(n,!0,a,null,d,o);break;case"together":rd(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function ts(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Is|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Zr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Za(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Za(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function od(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&lc(t)))}function G1(t,n,a){switch(n.tag){case 3:Ue(n,n.stateNode.containerInfo),Cs(n,In,t.memoizedState.cache),fr();break;case 27:case 5:xt(n);break;case 4:Ue(n,n.stateNode.containerInfo);break;case 10:Cs(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Lf(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Us(n),n.flags|=128,null):(a&n.child.childLanes)!==0?sg(t,n,a):(Us(n),t=ts(t,n,a),t!==null?t.sibling:null);Us(n);break;case 19:var u=(t.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(Zr(t,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return og(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),ve(On,On.current),o)break;return null;case 22:return n.lanes=0,$0(t,n,a,n.pendingProps);case 24:Cs(n,In,t.memoizedState.cache)}return ts(t,n,a)}function lg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)Bn=!0;else{if(!od(t,a)&&(n.flags&128)===0)return Bn=!1,G1(t,n,a);Bn=(t.flags&131072)!==0}else Bn=!1,Wt&&(n.flags&1048576)!==0&&Gm(n,Qo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=mr(n.elementType),n.type=t,typeof t=="function")df(t)?(o=vr(t,o),n.tag=1,n=ig(null,n,t,o,a)):(n.tag=0,n=ed(null,n,t,o,a));else{if(t!=null){var u=t.$$typeof;if(u===C){n.tag=11,n=K0(null,n,t,o,a);break e}else if(u===I){n.tag=14,n=Q0(null,n,t,o,a);break e}}throw n=Me(t)||t,Error(s(306,n,""))}}return n;case 0:return ed(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=vr(o,n.pendingProps),ig(t,n,o,u,a);case 3:e:{if(Ue(n,n.stateNode.containerInfo),t===null)throw Error(s(387));o=n.pendingProps;var d=n.memoizedState;u=d.element,wf(t,n),sl(n,o,null,a);var v=n.memoizedState;if(o=v.cache,Cs(n,In,o),o!==d.cache&&yf(n,[In],a,!0),al(),o=v.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=ag(t,n,o,a);break e}else if(o!==u){u=Ji(Error(s(424)),n),Jo(u),n=ag(t,n,o,a);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(xn=ia(t.firstChild),Qn=n,Wt=!0,ws=null,ta=!0,a=$m(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(fr(),o===u){n=ts(t,n,a);break e}$n(t,n,o,a)}n=n.child}return n;case 26:return wc(t,n),t===null?(a=vx(n.type,null,n.pendingProps,null))?n.memoizedState=a:Wt||(a=n.type,t=n.pendingProps,o=Xc(re.current).createElement(a),o[yn]=n,o[Pn]=t,ei(o,a,t),wn(o),n.stateNode=o):n.memoizedState=vx(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return xt(n),t===null&&Wt&&(o=n.stateNode=gx(n.type,n.pendingProps,re.current),Qn=n,ta=!0,u=xn,Vs(n.type)?(Gd=u,xn=ia(o.firstChild)):xn=u),$n(t,n,n.pendingProps.children,a),wc(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Wt&&((u=o=xn)&&(o=gM(o,n.type,n.pendingProps,ta),o!==null?(n.stateNode=o,Qn=n,xn=ia(o.firstChild),ta=!1,u=!0):u=!1),u||Rs(n)),xt(n),u=n.type,d=n.pendingProps,v=t!==null?t.memoizedProps:null,o=d.children,zd(u,d)?o=null:v!==null&&zd(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=Of(t,n,D1,null,null,a),Tl._currentValue=u),wc(t,n),$n(t,n,o,a),n.child;case 6:return t===null&&Wt&&((t=a=xn)&&(a=xM(a,n.pendingProps,ta),a!==null?(n.stateNode=a,Qn=n,xn=null,t=!0):t=!1),t||Rs(n)),null;case 13:return sg(t,n,a);case 4:return Ue(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=xr(n,null,o,a):$n(t,n,o,a),n.child;case 11:return K0(t,n,n.type,n.pendingProps,a);case 7:return $n(t,n,n.pendingProps,a),n.child;case 8:return $n(t,n,n.pendingProps.children,a),n.child;case 12:return $n(t,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,Cs(n,n.type,o.value),$n(t,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,hr(n),u=Jn(u),o=o(u),n.flags|=1,$n(t,n,o,a),n.child;case 14:return Q0(t,n,n.type,n.pendingProps,a);case 15:return J0(t,n,n.type,n.pendingProps,a);case 19:return og(t,n,a);case 31:return B1(t,n,a);case 22:return $0(t,n,a,n.pendingProps);case 24:return hr(n),o=Jn(In),t===null?(u=Ef(),u===null&&(u=dn,d=Sf(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=a),u=d),n.memoizedState={parent:o,cache:u},Af(n),Cs(n,In,u)):((t.lanes&a)!==0&&(wf(t,n),sl(n,null,null,a),al()),u=t.memoizedState,d=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Cs(n,In,o)):(o=d.cache,Cs(n,In,o),o!==u.cache&&yf(n,[In],a,!0))),$n(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ns(t){t.flags|=4}function ld(t,n,a,o,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(zg())t.flags|=8192;else throw gr=dc,Tf}else t.flags&=-16777217}function cg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Ex(n))if(zg())t.flags|=8192;else throw gr=dc,Tf}function Cc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?De():536870912,t.lanes|=n,oo|=n)}function fl(t,n){if(!Wt)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function _n(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function H1(t,n,a){var o=n.pendingProps;switch(gf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _n(n),null;case 1:return _n(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Ja(In),et(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Yr(n)?ns(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_f())),_n(n),null;case 26:var u=n.type,d=n.memoizedState;return t===null?(ns(n),d!==null?(_n(n),cg(n,d)):(_n(n),ld(n,u,null,o,a))):d?d!==t.memoizedState?(ns(n),_n(n),cg(n,d)):(_n(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&ns(n),_n(n),ld(n,u,t,o,a)),null;case 27:if(ut(n),a=re.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&ns(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return _n(n),null}t=Le.current,Yr(n)?Vm(n):(t=gx(u,o,a),n.stateNode=t,ns(n))}return _n(n),null;case 5:if(ut(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&ns(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return _n(n),null}if(d=Le.current,Yr(n))Vm(n);else{var v=Xc(re.current);switch(d){case 1:d=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=v.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof o.is=="string"?v.createElement("select",{is:o.is}):v.createElement("select"),o.multiple?d.multiple=!0:o.size&&(d.size=o.size);break;default:d=typeof o.is=="string"?v.createElement(u,{is:o.is}):v.createElement(u)}}d[yn]=n,d[Pn]=o;e:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)d.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break e;for(;v.sibling===null;){if(v.return===null||v.return===n)break e;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=d;e:switch(ei(d,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&ns(n)}}return _n(n),ld(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&ns(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(t=re.current,Yr(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,u=Qn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[yn]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||sx(t.nodeValue,a)),t||Rs(n,!0)}else t=Xc(t).createTextNode(o),t[yn]=n,n.stateNode=t}return _n(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=Yr(n),a!==null){if(t===null){if(!o)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[yn]=n}else fr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;_n(n),t=!1}else a=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Fi(n),n):(Fi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return _n(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Yr(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[yn]=n}else fr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;_n(n),u=!1}else u=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Fi(n),n):(Fi(n),null)}return Fi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),d=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==u&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Cc(n,n.updateQueue),_n(n),null);case 4:return et(),t===null&&Nd(n.stateNode.containerInfo),_n(n),null;case 10:return Ja(n.type),_n(n),null;case 19:if(te(On),o=n.memoizedState,o===null)return _n(n),null;if(u=(n.flags&128)!==0,d=o.rendering,d===null)if(u)fl(o,!1);else{if(Dn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(d=gc(t),d!==null){for(n.flags|=128,fl(o,!1),t=d.updateQueue,n.updateQueue=t,Cc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Im(a,t),a=a.sibling;return ve(On,On.current&1|2),Wt&&Ka(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&Yt()>Oc&&(n.flags|=128,u=!0,fl(o,!1),n.lanes=4194304)}else{if(!u)if(t=gc(d),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Cc(n,t),fl(o,!0),o.tail===null&&o.tailMode==="hidden"&&!d.alternate&&!Wt)return _n(n),null}else 2*Yt()-o.renderingStartTime>Oc&&a!==536870912&&(n.flags|=128,u=!0,fl(o,!1),n.lanes=4194304);o.isBackwards?(d.sibling=n.child,n.child=d):(t=o.last,t!==null?t.sibling=d:n.child=d,o.last=d)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=Yt(),t.sibling=null,a=On.current,ve(On,u?a&1|2:a&1),Wt&&Ka(n,o.treeForkCount),t):(_n(n),null);case 22:case 23:return Fi(n),Df(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(_n(n),n.subtreeFlags&6&&(n.flags|=8192)):_n(n),a=n.updateQueue,a!==null&&Cc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&te(pr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ja(In),_n(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function V1(t,n){switch(gf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ja(In),et(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ut(n),null;case 31:if(n.memoizedState!==null){if(Fi(n),n.alternate===null)throw Error(s(340));fr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Fi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));fr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return te(On),null;case 4:return et(),null;case 10:return Ja(n.type),null;case 22:case 23:return Fi(n),Df(),t!==null&&te(pr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ja(In),null;case 25:return null;default:return null}}function ug(t,n){switch(gf(n),n.tag){case 3:Ja(In),et();break;case 26:case 27:case 5:ut(n);break;case 4:et();break;case 31:n.memoizedState!==null&&Fi(n);break;case 13:Fi(n);break;case 19:te(On);break;case 10:Ja(n.type);break;case 22:case 23:Fi(n),Df(),t!==null&&te(pr);break;case 24:Ja(In)}}function dl(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&t)===t){o=void 0;var d=a.create,v=a.inst;o=d(),v.destroy=o}a=a.next}while(a!==u)}}catch(R){sn(n,n.return,R)}}function zs(t,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var d=u.next;o=d;do{if((o.tag&t)===t){var v=o.inst,R=v.destroy;if(R!==void 0){v.destroy=void 0,u=n;var X=a,ce=R;try{ce()}catch(Ee){sn(u,X,Ee)}}}o=o.next}while(o!==d)}}catch(Ee){sn(n,n.return,Ee)}}function fg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{t0(n,a)}catch(o){sn(t,t.return,o)}}}function dg(t,n,a){a.props=vr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){sn(t,n,o)}}function hl(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(u){sn(t,n,u)}}function Na(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){sn(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){sn(t,n,u)}else a.current=null}function hg(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){sn(t,t.return,u)}}function cd(t,n,a){try{var o=t.stateNode;uM(o,t.type,a,n),o[Pn]=n}catch(u){sn(t,t.return,u)}}function pg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Vs(t.type)||t.tag===4}function ud(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||pg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Vs(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function fd(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Zn));else if(o!==4&&(o===27&&Vs(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(fd(t,n,a),t=t.sibling;t!==null;)fd(t,n,a),t=t.sibling}function Nc(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(o!==4&&(o===27&&Vs(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Nc(t,n,a),t=t.sibling;t!==null;)Nc(t,n,a),t=t.sibling}function mg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);ei(n,o,a),n[yn]=t,n[Pn]=a}catch(d){sn(t,t.return,d)}}var is=!1,Gn=!1,dd=!1,gg=typeof WeakSet=="function"?WeakSet:Set,qn=null;function k1(t,n){if(t=t.containerInfo,Ud=Qc,t=Rm(t),sf(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,d=o.focusNode;o=o.focusOffset;try{a.nodeType,d.nodeType}catch{a=null;break e}var v=0,R=-1,X=-1,ce=0,Ee=0,Ce=t,de=null;t:for(;;){for(var ge;Ce!==a||u!==0&&Ce.nodeType!==3||(R=v+u),Ce!==d||o!==0&&Ce.nodeType!==3||(X=v+o),Ce.nodeType===3&&(v+=Ce.nodeValue.length),(ge=Ce.firstChild)!==null;)de=Ce,Ce=ge;for(;;){if(Ce===t)break t;if(de===a&&++ce===u&&(R=v),de===d&&++Ee===o&&(X=v),(ge=Ce.nextSibling)!==null)break;Ce=de,de=Ce.parentNode}Ce=ge}a=R===-1||X===-1?null:{start:R,end:X}}else a=null}a=a||{start:0,end:0}}else a=null;for(Od={focusedElem:t,selectionRange:a},Qc=!1,qn=n;qn!==null;)if(n=qn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,qn=t;else for(;qn!==null;){switch(n=qn,d=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)u=t[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&d!==null){t=void 0,a=n,u=d.memoizedProps,d=d.memoizedState,o=a.stateNode;try{var rt=vr(a.type,u);t=o.getSnapshotBeforeUpdate(rt,d),o.__reactInternalSnapshotBeforeUpdate=t}catch(_t){sn(a,a.return,_t)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)Id(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Id(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(s(163))}if(t=n.sibling,t!==null){t.return=n.return,qn=t;break}qn=n.return}}function xg(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:ss(t,a),o&4&&dl(5,a);break;case 1:if(ss(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){sn(a,a.return,v)}else{var u=vr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){sn(a,a.return,v)}}o&64&&fg(a),o&512&&hl(a,a.return);break;case 3:if(ss(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{t0(t,n)}catch(v){sn(a,a.return,v)}}break;case 27:n===null&&o&4&&mg(a);case 26:case 5:ss(t,a),n===null&&o&4&&hg(a),o&512&&hl(a,a.return);break;case 12:ss(t,a);break;case 31:ss(t,a),o&4&&Mg(t,a);break;case 13:ss(t,a),o&4&&yg(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=J1.bind(null,a),_M(t,a))));break;case 22:if(o=a.memoizedState!==null||is,!o){n=n!==null&&n.memoizedState!==null||Gn,u=is;var d=Gn;is=o,(Gn=n)&&!d?rs(t,a,(a.subtreeFlags&8772)!==0):ss(t,a),is=u,Gn=d}break;case 30:break;default:ss(t,a)}}function _g(t){var n=t.alternate;n!==null&&(t.alternate=null,_g(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ea(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var vn=null,bi=!1;function as(t,n,a){for(a=a.child;a!==null;)vg(t,n,a),a=a.sibling}function vg(t,n,a){if(me&&typeof me.onCommitFiberUnmount=="function")try{me.onCommitFiberUnmount(xe,a)}catch{}switch(a.tag){case 26:Gn||Na(a,n),as(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Gn||Na(a,n);var o=vn,u=bi;Vs(a.type)&&(vn=a.stateNode,bi=!1),as(t,n,a),Sl(a.stateNode),vn=o,bi=u;break;case 5:Gn||Na(a,n);case 6:if(o=vn,u=bi,vn=null,as(t,n,a),vn=o,bi=u,vn!==null)if(bi)try{(vn.nodeType===9?vn.body:vn.nodeName==="HTML"?vn.ownerDocument.body:vn).removeChild(a.stateNode)}catch(d){sn(a,n,d)}else try{vn.removeChild(a.stateNode)}catch(d){sn(a,n,d)}break;case 18:vn!==null&&(bi?(t=vn,fx(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),go(t)):fx(vn,a.stateNode));break;case 4:o=vn,u=bi,vn=a.stateNode.containerInfo,bi=!0,as(t,n,a),vn=o,bi=u;break;case 0:case 11:case 14:case 15:zs(2,a,n),Gn||zs(4,a,n),as(t,n,a);break;case 1:Gn||(Na(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&dg(a,n,o)),as(t,n,a);break;case 21:as(t,n,a);break;case 22:Gn=(o=Gn)||a.memoizedState!==null,as(t,n,a),Gn=o;break;default:as(t,n,a)}}function Mg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{go(t)}catch(a){sn(n,n.return,a)}}}function yg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{go(t)}catch(a){sn(n,n.return,a)}}function X1(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new gg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new gg),n;default:throw Error(s(435,t.tag))}}function Dc(t,n){var a=X1(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=$1.bind(null,t,o);o.then(u,u)}})}function Ei(t,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],d=t,v=n,R=v;e:for(;R!==null;){switch(R.tag){case 27:if(Vs(R.type)){vn=R.stateNode,bi=!1;break e}break;case 5:vn=R.stateNode,bi=!1;break e;case 3:case 4:vn=R.stateNode.containerInfo,bi=!0;break e}R=R.return}if(vn===null)throw Error(s(160));vg(d,v,u),vn=null,bi=!1,d=u.alternate,d!==null&&(d.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Sg(n,t),n=n.sibling}var ma=null;function Sg(t,n){var a=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Ei(n,t),Ti(t),o&4&&(zs(3,t,t.return),dl(3,t),zs(5,t,t.return));break;case 1:Ei(n,t),Ti(t),o&512&&(Gn||a===null||Na(a,a.return)),o&64&&is&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=ma;if(Ei(n,t),Ti(t),o&512&&(Gn||a===null||Na(a,a.return)),o&4){var d=a!==null?a.memoizedState:null;if(o=t.memoizedState,a===null)if(o===null)if(t.stateNode===null){e:{o=t.type,a=t.memoizedProps,u=u.ownerDocument||u;t:switch(o){case"title":d=u.getElementsByTagName("title")[0],(!d||d[ba]||d[yn]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=u.createElement(o),u.head.insertBefore(d,u.querySelector("head > title"))),ei(d,o,a),d[yn]=t,wn(d),o=d;break e;case"link":var v=Sx("link","href",u).get(o+(a.href||""));if(v){for(var R=0;R<v.length;R++)if(d=v[R],d.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&d.getAttribute("rel")===(a.rel==null?null:a.rel)&&d.getAttribute("title")===(a.title==null?null:a.title)&&d.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){v.splice(R,1);break t}}d=u.createElement(o),ei(d,o,a),u.head.appendChild(d);break;case"meta":if(v=Sx("meta","content",u).get(o+(a.content||""))){for(R=0;R<v.length;R++)if(d=v[R],d.getAttribute("content")===(a.content==null?null:""+a.content)&&d.getAttribute("name")===(a.name==null?null:a.name)&&d.getAttribute("property")===(a.property==null?null:a.property)&&d.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&d.getAttribute("charset")===(a.charSet==null?null:a.charSet)){v.splice(R,1);break t}}d=u.createElement(o),ei(d,o,a),u.head.appendChild(d);break;default:throw Error(s(468,o))}d[yn]=t,wn(d),o=d}t.stateNode=o}else bx(u,t.type,t.stateNode);else t.stateNode=yx(u,o,t.memoizedProps);else d!==o?(d===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):d.count--,o===null?bx(u,t.type,t.stateNode):yx(u,o,t.memoizedProps)):o===null&&t.stateNode!==null&&cd(t,t.memoizedProps,a.memoizedProps)}break;case 27:Ei(n,t),Ti(t),o&512&&(Gn||a===null||Na(a,a.return)),a!==null&&o&4&&cd(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Ei(n,t),Ti(t),o&512&&(Gn||a===null||Na(a,a.return)),t.flags&32){u=t.stateNode;try{at(u,"")}catch(rt){sn(t,t.return,rt)}}o&4&&t.stateNode!=null&&(u=t.memoizedProps,cd(t,u,a!==null?a.memoizedProps:u)),o&1024&&(dd=!0);break;case 6:if(Ei(n,t),Ti(t),o&4){if(t.stateNode===null)throw Error(s(162));o=t.memoizedProps,a=t.stateNode;try{a.nodeValue=o}catch(rt){sn(t,t.return,rt)}}break;case 3:if(jc=null,u=ma,ma=Wc(n.containerInfo),Ei(n,t),ma=u,Ti(t),o&4&&a!==null&&a.memoizedState.isDehydrated)try{go(n.containerInfo)}catch(rt){sn(t,t.return,rt)}dd&&(dd=!1,bg(t));break;case 4:o=ma,ma=Wc(t.stateNode.containerInfo),Ei(n,t),Ti(t),ma=o;break;case 12:Ei(n,t),Ti(t);break;case 31:Ei(n,t),Ti(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Dc(t,o)));break;case 13:Ei(n,t),Ti(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Uc=Yt()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Dc(t,o)));break;case 22:u=t.memoizedState!==null;var X=a!==null&&a.memoizedState!==null,ce=is,Ee=Gn;if(is=ce||u,Gn=Ee||X,Ei(n,t),Gn=Ee,is=ce,Ti(t),o&8192)e:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||X||is||Gn||Mr(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){X=a=n;try{if(d=X.stateNode,u)v=d.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none";else{R=X.stateNode;var Ce=X.memoizedProps.style,de=Ce!=null&&Ce.hasOwnProperty("display")?Ce.display:null;R.style.display=de==null||typeof de=="boolean"?"":(""+de).trim()}}catch(rt){sn(X,X.return,rt)}}}else if(n.tag===6){if(a===null){X=n;try{X.stateNode.nodeValue=u?"":X.memoizedProps}catch(rt){sn(X,X.return,rt)}}}else if(n.tag===18){if(a===null){X=n;try{var ge=X.stateNode;u?dx(ge,!0):dx(X.stateNode,!1)}catch(rt){sn(X,X.return,rt)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Dc(t,a))));break;case 19:Ei(n,t),Ti(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Dc(t,o)));break;case 30:break;case 21:break;default:Ei(n,t),Ti(t)}}function Ti(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(pg(o)){a=o;break}o=o.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,d=ud(t);Nc(t,d,u);break;case 5:var v=a.stateNode;a.flags&32&&(at(v,""),a.flags&=-33);var R=ud(t);Nc(t,R,v);break;case 3:case 4:var X=a.stateNode.containerInfo,ce=ud(t);fd(t,ce,X);break;default:throw Error(s(161))}}catch(Ee){sn(t,t.return,Ee)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function bg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;bg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function ss(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)xg(t,n.alternate,n),n=n.sibling}function Mr(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:zs(4,n,n.return),Mr(n);break;case 1:Na(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&dg(n,n.return,a),Mr(n);break;case 27:Sl(n.stateNode);case 26:case 5:Na(n,n.return),Mr(n);break;case 22:n.memoizedState===null&&Mr(n);break;case 30:Mr(n);break;default:Mr(n)}t=t.sibling}}function rs(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=t,d=n,v=d.flags;switch(d.tag){case 0:case 11:case 15:rs(u,d,a),dl(4,d);break;case 1:if(rs(u,d,a),o=d,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ce){sn(o,o.return,ce)}if(o=d,u=o.updateQueue,u!==null){var R=o.stateNode;try{var X=u.shared.hiddenCallbacks;if(X!==null)for(u.shared.hiddenCallbacks=null,u=0;u<X.length;u++)e0(X[u],R)}catch(ce){sn(o,o.return,ce)}}a&&v&64&&fg(d),hl(d,d.return);break;case 27:mg(d);case 26:case 5:rs(u,d,a),a&&o===null&&v&4&&hg(d),hl(d,d.return);break;case 12:rs(u,d,a);break;case 31:rs(u,d,a),a&&v&4&&Mg(u,d);break;case 13:rs(u,d,a),a&&v&4&&yg(u,d);break;case 22:d.memoizedState===null&&rs(u,d,a),hl(d,d.return);break;case 30:break;default:rs(u,d,a)}n=n.sibling}}function hd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&$o(a))}function pd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&$o(t))}function ga(t,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Eg(t,n,a,o),n=n.sibling}function Eg(t,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:ga(t,n,a,o),u&2048&&dl(9,n);break;case 1:ga(t,n,a,o);break;case 3:ga(t,n,a,o),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&$o(t)));break;case 12:if(u&2048){ga(t,n,a,o),t=n.stateNode;try{var d=n.memoizedProps,v=d.id,R=d.onPostCommit;typeof R=="function"&&R(v,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(X){sn(n,n.return,X)}}else ga(t,n,a,o);break;case 31:ga(t,n,a,o);break;case 13:ga(t,n,a,o);break;case 23:break;case 22:d=n.stateNode,v=n.alternate,n.memoizedState!==null?d._visibility&2?ga(t,n,a,o):pl(t,n):d._visibility&2?ga(t,n,a,o):(d._visibility|=2,ao(t,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&hd(v,n);break;case 24:ga(t,n,a,o),u&2048&&pd(n.alternate,n);break;default:ga(t,n,a,o)}}function ao(t,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=t,v=n,R=a,X=o,ce=v.flags;switch(v.tag){case 0:case 11:case 15:ao(d,v,R,X,u),dl(8,v);break;case 23:break;case 22:var Ee=v.stateNode;v.memoizedState!==null?Ee._visibility&2?ao(d,v,R,X,u):pl(d,v):(Ee._visibility|=2,ao(d,v,R,X,u)),u&&ce&2048&&hd(v.alternate,v);break;case 24:ao(d,v,R,X,u),u&&ce&2048&&pd(v.alternate,v);break;default:ao(d,v,R,X,u)}n=n.sibling}}function pl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,u=o.flags;switch(o.tag){case 22:pl(a,o),u&2048&&hd(o.alternate,o);break;case 24:pl(a,o),u&2048&&pd(o.alternate,o);break;default:pl(a,o)}n=n.sibling}}var ml=8192;function so(t,n,a){if(t.subtreeFlags&ml)for(t=t.child;t!==null;)Tg(t,n,a),t=t.sibling}function Tg(t,n,a){switch(t.tag){case 26:so(t,n,a),t.flags&ml&&t.memoizedState!==null&&NM(a,ma,t.memoizedState,t.memoizedProps);break;case 5:so(t,n,a);break;case 3:case 4:var o=ma;ma=Wc(t.stateNode.containerInfo),so(t,n,a),ma=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=ml,ml=16777216,so(t,n,a),ml=o):so(t,n,a));break;default:so(t,n,a)}}function Ag(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function gl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];qn=o,Rg(o,t)}Ag(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)wg(t),t=t.sibling}function wg(t){switch(t.tag){case 0:case 11:case 15:gl(t),t.flags&2048&&zs(9,t,t.return);break;case 3:gl(t);break;case 12:gl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Lc(t)):gl(t);break;default:gl(t)}}function Lc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];qn=o,Rg(o,t)}Ag(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:zs(8,n,n.return),Lc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Lc(n));break;default:Lc(n)}t=t.sibling}}function Rg(t,n){for(;qn!==null;){var a=qn;switch(a.tag){case 0:case 11:case 15:zs(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:$o(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,qn=o;else e:for(a=t;qn!==null;){o=qn;var u=o.sibling,d=o.return;if(_g(o),o===a){qn=null;break e}if(u!==null){u.return=d,qn=u;break e}qn=d}}}var W1={getCacheForType:function(t){var n=Jn(In),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Jn(In).controller.signal}},q1=typeof WeakMap=="function"?WeakMap:Map,$t=0,dn=null,Bt=null,Vt=0,an=0,Bi=null,Ps=!1,ro=!1,md=!1,os=0,Dn=0,Is=0,yr=0,gd=0,Gi=0,oo=0,xl=null,Ai=null,xd=!1,Uc=0,Cg=0,Oc=1/0,zc=null,Fs=null,Vn=0,Bs=null,lo=null,ls=0,_d=0,vd=null,Ng=null,_l=0,Md=null;function Hi(){return($t&2)!==0&&Vt!==0?Vt&-Vt:H.T!==null?Ad():sr()}function Dg(){if(Gi===0)if((Vt&536870912)===0||Wt){var t=mt;mt<<=1,(mt&3932160)===0&&(mt=262144),Gi=t}else Gi=536870912;return t=Ii.current,t!==null&&(t.flags|=32),Gi}function wi(t,n,a){(t===dn&&(an===2||an===9)||t.cancelPendingCommit!==null)&&(co(t,0),Gs(t,Vt,Gi,!1)),nt(t,a),(($t&2)===0||t!==dn)&&(t===dn&&(($t&2)===0&&(yr|=a),Dn===4&&Gs(t,Vt,Gi,!1)),Da(t))}function Lg(t,n,a){if(($t&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Xe(t,n),u=o?Z1(t,n):Sd(t,n,!0),d=o;do{if(u===0){ro&&!o&&Gs(t,n,0,!1);break}else{if(a=t.current.alternate,d&&!j1(a)){u=Sd(t,n,!1),d=!1;continue}if(u===2){if(d=n,t.errorRecoveryDisabledLanes&d)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;e:{var R=t;u=xl;var X=R.current.memoizedState.isDehydrated;if(X&&(co(R,v).flags|=256),v=Sd(R,v,!1),v!==2){if(md&&!X){R.errorRecoveryDisabledLanes|=d,yr|=d,u=4;break e}d=Ai,Ai=u,d!==null&&(Ai===null?Ai=d:Ai.push.apply(Ai,d))}u=v}if(d=!1,u!==2)continue}}if(u===1){co(t,0),Gs(t,n,0,!0);break}e:{switch(o=t,d=u,d){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Gs(o,n,Gi,!Ps);break e;case 2:Ai=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Uc+300-Yt(),10<u)){if(Gs(o,n,Gi,!Ps),Se(o,0,!0)!==0)break e;ls=n,o.timeoutHandle=cx(Ug.bind(null,o,a,Ai,zc,xd,n,Gi,yr,oo,Ps,d,"Throttled",-0,0),u);break e}Ug(o,a,Ai,zc,xd,n,Gi,yr,oo,Ps,d,null,-0,0)}}break}while(!0);Da(t)}function Ug(t,n,a,o,u,d,v,R,X,ce,Ee,Ce,de,ge){if(t.timeoutHandle=-1,Ce=n.subtreeFlags,Ce&8192||(Ce&16785408)===16785408){Ce={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zn},Tg(n,d,Ce);var rt=(d&62914560)===d?Uc-Yt():(d&4194048)===d?Cg-Yt():0;if(rt=DM(Ce,rt),rt!==null){ls=d,t.cancelPendingCommit=rt(Hg.bind(null,t,n,d,a,o,u,v,R,X,Ee,Ce,null,de,ge)),Gs(t,d,v,!ce);return}}Hg(t,n,d,a,o,u,v,R,X)}function j1(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],d=u.getSnapshot;u=u.value;try{if(!zi(d(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Gs(t,n,a,o){n&=~gd,n&=~yr,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var d=31-Ke(u),v=1<<d;o[d]=-1,u&=~v}a!==0&&Zt(t,a,n)}function Pc(){return($t&6)===0?(vl(0),!1):!0}function yd(){if(Bt!==null){if(an===0)var t=Bt.return;else t=Bt,Qa=dr=null,If(t),$r=null,tl=0,t=Bt;for(;t!==null;)ug(t.alternate,t),t=t.return;Bt=null}}function co(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,hM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ls=0,yd(),dn=t,Bt=a=Za(t.current,null),Vt=n,an=0,Bi=null,Ps=!1,ro=Xe(t,n),md=!1,oo=Gi=gd=yr=Is=Dn=0,Ai=xl=null,xd=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var u=31-Ke(o),d=1<<u;n|=t[u],o&=~d}return os=n,ic(),a}function Og(t,n){Dt=null,H.H=cl,n===Jr||n===fc?(n=Km(),an=3):n===Tf?(n=Km(),an=4):an=n===$f?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Bi=n,Bt===null&&(Dn=1,Tc(t,Ji(n,t.current)))}function zg(){var t=Ii.current;return t===null?!0:(Vt&4194048)===Vt?na===null:(Vt&62914560)===Vt||(Vt&536870912)!==0?t===na:!1}function Pg(){var t=H.H;return H.H=cl,t===null?cl:t}function Ig(){var t=H.A;return H.A=W1,t}function Ic(){Dn=4,Ps||(Vt&4194048)!==Vt&&Ii.current!==null||(ro=!0),(Is&134217727)===0&&(yr&134217727)===0||dn===null||Gs(dn,Vt,Gi,!1)}function Sd(t,n,a){var o=$t;$t|=2;var u=Pg(),d=Ig();(dn!==t||Vt!==n)&&(zc=null,co(t,n)),n=!1;var v=Dn;e:do try{if(an!==0&&Bt!==null){var R=Bt,X=Bi;switch(an){case 8:yd(),v=6;break e;case 3:case 2:case 9:case 6:Ii.current===null&&(n=!0);var ce=an;if(an=0,Bi=null,uo(t,R,X,ce),a&&ro){v=0;break e}break;default:ce=an,an=0,Bi=null,uo(t,R,X,ce)}}Y1(),v=Dn;break}catch(Ee){Og(t,Ee)}while(!0);return n&&t.shellSuspendCounter++,Qa=dr=null,$t=o,H.H=u,H.A=d,Bt===null&&(dn=null,Vt=0,ic()),v}function Y1(){for(;Bt!==null;)Fg(Bt)}function Z1(t,n){var a=$t;$t|=2;var o=Pg(),u=Ig();dn!==t||Vt!==n?(zc=null,Oc=Yt()+500,co(t,n)):ro=Xe(t,n);e:do try{if(an!==0&&Bt!==null){n=Bt;var d=Bi;t:switch(an){case 1:an=0,Bi=null,uo(t,n,d,1);break;case 2:case 9:if(Ym(d)){an=0,Bi=null,Bg(n);break}n=function(){an!==2&&an!==9||dn!==t||(an=7),Da(t)},d.then(n,n);break e;case 3:an=7;break e;case 4:an=5;break e;case 7:Ym(d)?(an=0,Bi=null,Bg(n)):(an=0,Bi=null,uo(t,n,d,7));break;case 5:var v=null;switch(Bt.tag){case 26:v=Bt.memoizedState;case 5:case 27:var R=Bt;if(v?Ex(v):R.stateNode.complete){an=0,Bi=null;var X=R.sibling;if(X!==null)Bt=X;else{var ce=R.return;ce!==null?(Bt=ce,Fc(ce)):Bt=null}break t}}an=0,Bi=null,uo(t,n,d,5);break;case 6:an=0,Bi=null,uo(t,n,d,6);break;case 8:yd(),Dn=6;break e;default:throw Error(s(462))}}K1();break}catch(Ee){Og(t,Ee)}while(!0);return Qa=dr=null,H.H=o,H.A=u,$t=a,Bt!==null?0:(dn=null,Vt=0,ic(),Dn)}function K1(){for(;Bt!==null&&!pn();)Fg(Bt)}function Fg(t){var n=lg(t.alternate,t,os);t.memoizedProps=t.pendingProps,n===null?Fc(t):Bt=n}function Bg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=ng(a,n,n.pendingProps,n.type,void 0,Vt);break;case 11:n=ng(a,n,n.pendingProps,n.type.render,n.ref,Vt);break;case 5:If(n);default:ug(a,n),n=Bt=Im(n,os),n=lg(a,n,os)}t.memoizedProps=t.pendingProps,n===null?Fc(t):Bt=n}function uo(t,n,a,o){Qa=dr=null,If(n),$r=null,tl=0;var u=n.return;try{if(F1(t,u,n,a,Vt)){Dn=1,Tc(t,Ji(a,t.current)),Bt=null;return}}catch(d){if(u!==null)throw Bt=u,d;Dn=1,Tc(t,Ji(a,t.current)),Bt=null;return}n.flags&32768?(Wt||o===1?t=!0:ro||(Vt&536870912)!==0?t=!1:(Ps=t=!0,(o===2||o===9||o===3||o===6)&&(o=Ii.current,o!==null&&o.tag===13&&(o.flags|=16384))),Gg(n,t)):Fc(n)}function Fc(t){var n=t;do{if((n.flags&32768)!==0){Gg(n,Ps);return}t=n.return;var a=H1(n.alternate,n,os);if(a!==null){Bt=a;return}if(n=n.sibling,n!==null){Bt=n;return}Bt=n=t}while(n!==null);Dn===0&&(Dn=5)}function Gg(t,n){do{var a=V1(t.alternate,t);if(a!==null){a.flags&=32767,Bt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Bt=t;return}Bt=t=a}while(t!==null);Dn=6,Bt=null}function Hg(t,n,a,o,u,d,v,R,X){t.cancelPendingCommit=null;do Bc();while(Vn!==0);if(($t&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));if(d=n.lanes|n.childLanes,d|=uf,fn(t,a,d,v,R,X),t===dn&&(Bt=dn=null,Vt=0),lo=n,Bs=t,ls=a,_d=d,vd=u,Ng=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,eM(ie,function(){return qg(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=H.T,H.T=null,u=W.p,W.p=2,v=$t,$t|=4;try{k1(t,n,a)}finally{$t=v,W.p=u,H.T=o}}Vn=1,Vg(),kg(),Xg()}}function Vg(){if(Vn===1){Vn=0;var t=Bs,n=lo,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=H.T,H.T=null;var o=W.p;W.p=2;var u=$t;$t|=4;try{Sg(n,t);var d=Od,v=Rm(t.containerInfo),R=d.focusedElem,X=d.selectionRange;if(v!==R&&R&&R.ownerDocument&&wm(R.ownerDocument.documentElement,R)){if(X!==null&&sf(R)){var ce=X.start,Ee=X.end;if(Ee===void 0&&(Ee=ce),"selectionStart"in R)R.selectionStart=ce,R.selectionEnd=Math.min(Ee,R.value.length);else{var Ce=R.ownerDocument||document,de=Ce&&Ce.defaultView||window;if(de.getSelection){var ge=de.getSelection(),rt=R.textContent.length,_t=Math.min(X.start,rt),cn=X.end===void 0?_t:Math.min(X.end,rt);!ge.extend&&_t>cn&&(v=cn,cn=_t,_t=v);var ne=Am(R,_t),K=Am(R,cn);if(ne&&K&&(ge.rangeCount!==1||ge.anchorNode!==ne.node||ge.anchorOffset!==ne.offset||ge.focusNode!==K.node||ge.focusOffset!==K.offset)){var oe=Ce.createRange();oe.setStart(ne.node,ne.offset),ge.removeAllRanges(),_t>cn?(ge.addRange(oe),ge.extend(K.node,K.offset)):(oe.setEnd(K.node,K.offset),ge.addRange(oe))}}}}for(Ce=[],ge=R;ge=ge.parentNode;)ge.nodeType===1&&Ce.push({element:ge,left:ge.scrollLeft,top:ge.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<Ce.length;R++){var Re=Ce[R];Re.element.scrollLeft=Re.left,Re.element.scrollTop=Re.top}}Qc=!!Ud,Od=Ud=null}finally{$t=u,W.p=o,H.T=a}}t.current=n,Vn=2}}function kg(){if(Vn===2){Vn=0;var t=Bs,n=lo,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=H.T,H.T=null;var o=W.p;W.p=2;var u=$t;$t|=4;try{xg(t,n.alternate,n)}finally{$t=u,W.p=o,H.T=a}}Vn=3}}function Xg(){if(Vn===4||Vn===3){Vn=0,$();var t=Bs,n=lo,a=ls,o=Ng;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?Vn=5:(Vn=0,lo=Bs=null,Wg(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(Fs=null),ys(a),n=n.stateNode,me&&typeof me.onCommitFiberRoot=="function")try{me.onCommitFiberRoot(xe,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=H.T,u=W.p,W.p=2,H.T=null;try{for(var d=t.onRecoverableError,v=0;v<o.length;v++){var R=o[v];d(R.value,{componentStack:R.stack})}}finally{H.T=n,W.p=u}}(ls&3)!==0&&Bc(),Da(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===Md?_l++:(_l=0,Md=t):_l=0,vl(0)}}function Wg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,$o(n)))}function Bc(){return Vg(),kg(),Xg(),qg()}function qg(){if(Vn!==5)return!1;var t=Bs,n=_d;_d=0;var a=ys(ls),o=H.T,u=W.p;try{W.p=32>a?32:a,H.T=null,a=vd,vd=null;var d=Bs,v=ls;if(Vn=0,lo=Bs=null,ls=0,($t&6)!==0)throw Error(s(331));var R=$t;if($t|=4,wg(d.current),Eg(d,d.current,v,a),$t=R,vl(0,!1),me&&typeof me.onPostCommitFiberRoot=="function")try{me.onPostCommitFiberRoot(xe,d)}catch{}return!0}finally{W.p=u,H.T=o,Wg(t,n)}}function jg(t,n,a){n=Ji(a,n),n=Jf(t.stateNode,n,2),t=Ls(t,n,2),t!==null&&(nt(t,2),Da(t))}function sn(t,n,a){if(t.tag===3)jg(t,t,a);else for(;n!==null;){if(n.tag===3){jg(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Fs===null||!Fs.has(o))){t=Ji(a,t),a=Y0(2),o=Ls(n,a,2),o!==null&&(Z0(a,o,n,t),nt(o,2),Da(o));break}}n=n.return}}function bd(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new q1;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(md=!0,u.add(a),t=Q1.bind(null,t,n,a),n.then(t,t))}function Q1(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,dn===t&&(Vt&a)===a&&(Dn===4||Dn===3&&(Vt&62914560)===Vt&&300>Yt()-Uc?($t&2)===0&&co(t,0):gd|=a,oo===Vt&&(oo=0)),Da(t)}function Yg(t,n){n===0&&(n=De()),t=cr(t,n),t!==null&&(nt(t,n),Da(t))}function J1(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Yg(t,a)}function $1(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),Yg(t,a)}function eM(t,n){return hn(t,n)}var Gc=null,fo=null,Ed=!1,Hc=!1,Td=!1,Hs=0;function Da(t){t!==fo&&t.next===null&&(fo===null?Gc=fo=t:fo=fo.next=t),Hc=!0,Ed||(Ed=!0,nM())}function vl(t,n){if(!Td&&Hc){Td=!0;do for(var a=!1,o=Gc;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var d=0;else{var v=o.suspendedLanes,R=o.pingedLanes;d=(1<<31-Ke(42|t)+1)-1,d&=u&~(v&~R),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(a=!0,Jg(o,d))}else d=Vt,d=Se(o,o===dn?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||Xe(o,d)||(a=!0,Jg(o,d));o=o.next}while(a);Td=!1}}function tM(){Zg()}function Zg(){Hc=Ed=!1;var t=0;Hs!==0&&dM()&&(t=Hs);for(var n=Yt(),a=null,o=Gc;o!==null;){var u=o.next,d=Kg(o,n);d===0?(o.next=null,a===null?Gc=u:a.next=u,u===null&&(fo=a)):(a=o,(t!==0||(d&3)!==0)&&(Hc=!0)),o=u}Vn!==0&&Vn!==5||vl(t),Hs!==0&&(Hs=0)}function Kg(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,d=t.pendingLanes&-62914561;0<d;){var v=31-Ke(d),R=1<<v,X=u[v];X===-1?((R&a)===0||(R&o)!==0)&&(u[v]=Qe(R,n)):X<=n&&(t.expiredLanes|=R),d&=~R}if(n=dn,a=Vt,a=Se(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(an===2||an===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&Jt(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Xe(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&Jt(o),ys(a)){case 2:case 8:a=T;break;case 32:a=ie;break;case 268435456:a=_e;break;default:a=ie}return o=Qg.bind(null,t),a=hn(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&Jt(o),t.callbackPriority=2,t.callbackNode=null,2}function Qg(t,n){if(Vn!==0&&Vn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Bc()&&t.callbackNode!==a)return null;var o=Vt;return o=Se(t,t===dn?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(Lg(t,o,n),Kg(t,Yt()),t.callbackNode!=null&&t.callbackNode===a?Qg.bind(null,t):null)}function Jg(t,n){if(Bc())return null;Lg(t,n,!0)}function nM(){pM(function(){($t&6)!==0?hn(z,tM):Zg()})}function Ad(){if(Hs===0){var t=Kr;t===0&&(t=ft,ft<<=1,(ft&261888)===0&&(ft=256)),Hs=t}return Hs}function $g(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Si(""+t)}function ex(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function iM(t,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var d=$g((u[Pn]||null).action),v=o.submitter;v&&(n=(n=v[Pn]||null)?$g(n.formAction):v.getAttribute("formAction"),n!==null&&(d=n,v=null));var R=new qa("action","action",null,o,u);t.push({event:R,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Hs!==0){var X=v?ex(u,v):new FormData(u);qf(a,{pending:!0,data:X,method:u.method,action:d},null,X)}}else typeof d=="function"&&(R.preventDefault(),X=v?ex(u,v):new FormData(u),qf(a,{pending:!0,data:X,method:u.method,action:d},d,X))},currentTarget:u}]})}}for(var wd=0;wd<cf.length;wd++){var Rd=cf[wd],aM=Rd.toLowerCase(),sM=Rd[0].toUpperCase()+Rd.slice(1);pa(aM,"on"+sM)}pa(Dm,"onAnimationEnd"),pa(Lm,"onAnimationIteration"),pa(Um,"onAnimationStart"),pa("dblclick","onDoubleClick"),pa("focusin","onFocus"),pa("focusout","onBlur"),pa(y1,"onTransitionRun"),pa(S1,"onTransitionStart"),pa(b1,"onTransitionCancel"),pa(Om,"onTransitionEnd"),k("onMouseEnter",["mouseout","mouseover"]),k("onMouseLeave",["mouseout","mouseover"]),k("onPointerEnter",["pointerout","pointerover"]),k("onPointerLeave",["pointerout","pointerover"]),F("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),F("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),F("onBeforeInput",["compositionend","keypress","textInput","paste"]),F("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),F("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),F("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ml="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),rM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ml));function tx(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],u=o.event;o=o.listeners;e:{var d=void 0;if(n)for(var v=o.length-1;0<=v;v--){var R=o[v],X=R.instance,ce=R.currentTarget;if(R=R.listener,X!==d&&u.isPropagationStopped())break e;d=R,u.currentTarget=ce;try{d(u)}catch(Ee){nc(Ee)}u.currentTarget=null,d=X}else for(v=0;v<o.length;v++){if(R=o[v],X=R.instance,ce=R.currentTarget,R=R.listener,X!==d&&u.isPropagationStopped())break e;d=R,u.currentTarget=ce;try{d(u)}catch(Ee){nc(Ee)}u.currentTarget=null,d=X}}}}function Gt(t,n){var a=n[Va];a===void 0&&(a=n[Va]=new Set);var o=t+"__bubble";a.has(o)||(nx(n,t,2,!1),a.add(o))}function Cd(t,n,a){var o=0;n&&(o|=4),nx(a,t,o,n)}var Vc="_reactListening"+Math.random().toString(36).slice(2);function Nd(t){if(!t[Vc]){t[Vc]=!0,ae.forEach(function(a){a!=="selectionchange"&&(rM.has(a)||Cd(a,!1,t),Cd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Vc]||(n[Vc]=!0,Cd("selectionchange",!1,n))}}function nx(t,n,a,o){switch(Dx(n)){case 2:var u=OM;break;case 8:u=zM;break;default:u=Wd}a=u.bind(null,n,a,t),u=void 0,!Di||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Dd(t,n,a,o,u){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var v=o.tag;if(v===3||v===4){var R=o.stateNode.containerInfo;if(R===u)break;if(v===4)for(v=o.return;v!==null;){var X=v.tag;if((X===3||X===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;R!==null;){if(v=ua(R),v===null)return;if(X=v.tag,X===5||X===6||X===26||X===27){o=d=v;continue e}R=R.parentNode}}o=o.return}Ni(function(){var ce=d,Ee=Ci(a),Ce=[];e:{var de=zm.get(t);if(de!==void 0){var ge=qa,rt=t;switch(t){case"keypress":if(Li(a)===0)break e;case"keydown":case"keyup":ge=Oi;break;case"focusin":rt="focus",ge=Ts;break;case"focusout":rt="blur",ge=Ts;break;case"beforeblur":case"afterblur":ge=Ts;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ge=Jl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ge=Ku;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ge=n1;break;case Dm:case Lm:case Um:ge=ec;break;case Om:ge=a1;break;case"scroll":case"scrollend":ge=Ql;break;case"wheel":ge=r1;break;case"copy":case"cut":case"paste":ge=$u;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ge=dm;break;case"toggle":case"beforetoggle":ge=l1}var _t=(n&4)!==0,cn=!_t&&(t==="scroll"||t==="scrollend"),ne=_t?de!==null?de+"Capture":null:de;_t=[];for(var K=ce,oe;K!==null;){var Re=K;if(oe=Re.stateNode,Re=Re.tag,Re!==5&&Re!==26&&Re!==27||oe===null||ne===null||(Re=gn(K,ne),Re!=null&&_t.push(yl(K,Re,oe))),cn)break;K=K.return}0<_t.length&&(de=new ge(de,rt,null,a,Ee),Ce.push({event:de,listeners:_t}))}}if((n&7)===0){e:{if(de=t==="mouseover"||t==="pointerover",ge=t==="mouseout"||t==="pointerout",de&&a!==da&&(rt=a.relatedTarget||a.fromElement)&&(ua(rt)||rt[ri]))break e;if((ge||de)&&(de=Ee.window===Ee?Ee:(de=Ee.ownerDocument)?de.defaultView||de.parentWindow:window,ge?(rt=a.relatedTarget||a.toElement,ge=ce,rt=rt?ua(rt):null,rt!==null&&(cn=c(rt),_t=rt.tag,rt!==cn||_t!==5&&_t!==27&&_t!==6)&&(rt=null)):(ge=null,rt=ce),ge!==rt)){if(_t=Jl,Re="onMouseLeave",ne="onMouseEnter",K="mouse",(t==="pointerout"||t==="pointerover")&&(_t=dm,Re="onPointerLeave",ne="onPointerEnter",K="pointer"),cn=ge==null?de:Xa(ge),oe=rt==null?de:Xa(rt),de=new _t(Re,K+"leave",ge,a,Ee),de.target=cn,de.relatedTarget=oe,Re=null,ua(Ee)===ce&&(_t=new _t(ne,K+"enter",rt,a,Ee),_t.target=oe,_t.relatedTarget=cn,Re=_t),cn=Re,ge&&rt)t:{for(_t=oM,ne=ge,K=rt,oe=0,Re=ne;Re;Re=_t(Re))oe++;Re=0;for(var pt=K;pt;pt=_t(pt))Re++;for(;0<oe-Re;)ne=_t(ne),oe--;for(;0<Re-oe;)K=_t(K),Re--;for(;oe--;){if(ne===K||K!==null&&ne===K.alternate){_t=ne;break t}ne=_t(ne),K=_t(K)}_t=null}else _t=null;ge!==null&&ix(Ce,de,ge,_t,!1),rt!==null&&cn!==null&&ix(Ce,cn,rt,_t,!0)}}e:{if(de=ce?Xa(ce):window,ge=de.nodeName&&de.nodeName.toLowerCase(),ge==="select"||ge==="input"&&de.type==="file")var Kt=Mm;else if(_m(de))if(ym)Kt=_1;else{Kt=g1;var dt=m1}else ge=de.nodeName,!ge||ge.toLowerCase()!=="input"||de.type!=="checkbox"&&de.type!=="radio"?ce&&Et(ce.elementType)&&(Kt=Mm):Kt=x1;if(Kt&&(Kt=Kt(t,ce))){vm(Ce,Kt,a,Ee);break e}dt&&dt(t,de,ce),t==="focusout"&&ce&&de.type==="number"&&ce.memoizedProps.value!=null&&Ve(de,"number",de.value)}switch(dt=ce?Xa(ce):window,t){case"focusin":(_m(dt)||dt.contentEditable==="true")&&(Vr=dt,rf=ce,Ko=null);break;case"focusout":Ko=rf=Vr=null;break;case"mousedown":of=!0;break;case"contextmenu":case"mouseup":case"dragend":of=!1,Cm(Ce,a,Ee);break;case"selectionchange":if(M1)break;case"keydown":case"keyup":Cm(Ce,a,Ee)}var Lt;if(tf)e:{switch(t){case"compositionstart":var kt="onCompositionStart";break e;case"compositionend":kt="onCompositionEnd";break e;case"compositionupdate":kt="onCompositionUpdate";break e}kt=void 0}else Hr?gm(t,a)&&(kt="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(kt="onCompositionStart");kt&&(hm&&a.locale!=="ko"&&(Hr||kt!=="onCompositionStart"?kt==="onCompositionEnd"&&Hr&&(Lt=Fr()):(mi=Ee,Aa="value"in mi?mi.value:mi.textContent,Hr=!0)),dt=kc(ce,kt),0<dt.length&&(kt=new Ae(kt,t,null,a,Ee),Ce.push({event:kt,listeners:dt}),Lt?kt.data=Lt:(Lt=xm(a),Lt!==null&&(kt.data=Lt)))),(Lt=u1?f1(t,a):d1(t,a))&&(kt=kc(ce,"onBeforeInput"),0<kt.length&&(dt=new Ae("onBeforeInput","beforeinput",null,a,Ee),Ce.push({event:dt,listeners:kt}),dt.data=Lt)),iM(Ce,t,ce,a,Ee)}tx(Ce,n)})}function yl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function kc(t,n){for(var a=n+"Capture",o=[];t!==null;){var u=t,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=gn(t,a),u!=null&&o.unshift(yl(t,u,d)),u=gn(t,n),u!=null&&o.push(yl(t,u,d))),t.tag===3)return o;t=t.return}return[]}function oM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function ix(t,n,a,o,u){for(var d=n._reactName,v=[];a!==null&&a!==o;){var R=a,X=R.alternate,ce=R.stateNode;if(R=R.tag,X!==null&&X===o)break;R!==5&&R!==26&&R!==27||ce===null||(X=ce,u?(ce=gn(a,d),ce!=null&&v.unshift(yl(a,ce,X))):u||(ce=gn(a,d),ce!=null&&v.push(yl(a,ce,X)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var lM=/\r\n?/g,cM=/\u0000|\uFFFD/g;function ax(t){return(typeof t=="string"?t:""+t).replace(lM,`
`).replace(cM,"")}function sx(t,n){return n=ax(n),ax(t)===n}function ln(t,n,a,o,u,d){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||at(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&at(t,""+o);break;case"className":ze(t,"class",o);break;case"tabIndex":ze(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":ze(t,a,o);break;case"style":Ot(t,o,d);break;case"data":if(n!=="object"){ze(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Si(""+o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(a==="formAction"?(n!=="input"&&ln(t,n,"name",u.name,u,null),ln(t,n,"formEncType",u.formEncType,u,null),ln(t,n,"formMethod",u.formMethod,u,null),ln(t,n,"formTarget",u.formTarget,u,null)):(ln(t,n,"encType",u.encType,u,null),ln(t,n,"method",u.method,u,null),ln(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Si(""+o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=Zn);break;case"onScroll":o!=null&&Gt("scroll",t);break;case"onScrollEnd":o!=null&&Gt("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=Si(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""+o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":Gt("beforetoggle",t),Gt("toggle",t),Te(t,"popover",o);break;case"xlinkActuate":fe(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":fe(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":fe(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":fe(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":fe(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":fe(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":fe(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":fe(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":fe(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Te(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Yn.get(a)||a,Te(t,a,o))}}function Ld(t,n,a,o,u,d){switch(a){case"style":Ot(t,o,d);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"children":typeof o=="string"?at(t,o):(typeof o=="number"||typeof o=="bigint")&&at(t,""+o);break;case"onScroll":o!=null&&Gt("scroll",t);break;case"onScrollEnd":o!=null&&Gt("scrollend",t);break;case"onClick":o!=null&&(t.onclick=Zn);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!E.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),d=t[Pn]||null,d=d!=null?d[a]:null,typeof d=="function"&&t.removeEventListener(n,d,u),typeof o=="function")){typeof d!="function"&&d!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,o,u);break e}a in t?t[a]=o:o===!0?t.setAttribute(a,""):Te(t,a,o)}}}function ei(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Gt("error",t),Gt("load",t);var o=!1,u=!1,d;for(d in a)if(a.hasOwnProperty(d)){var v=a[d];if(v!=null)switch(d){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ln(t,n,d,v,a,null)}}u&&ln(t,n,"srcSet",a.srcSet,a,null),o&&ln(t,n,"src",a.src,a,null);return;case"input":Gt("invalid",t);var R=d=v=u=null,X=null,ce=null;for(o in a)if(a.hasOwnProperty(o)){var Ee=a[o];if(Ee!=null)switch(o){case"name":u=Ee;break;case"type":v=Ee;break;case"checked":X=Ee;break;case"defaultChecked":ce=Ee;break;case"value":d=Ee;break;case"defaultValue":R=Ee;break;case"children":case"dangerouslySetInnerHTML":if(Ee!=null)throw Error(s(137,n));break;default:ln(t,n,o,Ee,a,null)}}Be(t,d,R,X,ce,v,u,!1);return;case"select":Gt("invalid",t),o=v=d=null;for(u in a)if(a.hasOwnProperty(u)&&(R=a[u],R!=null))switch(u){case"value":d=R;break;case"defaultValue":v=R;break;case"multiple":o=R;default:ln(t,n,u,R,a,null)}n=d,a=v,t.multiple=!!o,n!=null?ct(t,!!o,n,!1):a!=null&&ct(t,!!o,a,!0);return;case"textarea":Gt("invalid",t),d=u=o=null;for(v in a)if(a.hasOwnProperty(v)&&(R=a[v],R!=null))switch(v){case"value":o=R;break;case"defaultValue":u=R;break;case"children":d=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(91));break;default:ln(t,n,v,R,a,null)}tt(t,o,u,d);return;case"option":for(X in a)if(a.hasOwnProperty(X)&&(o=a[X],o!=null))switch(X){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:ln(t,n,X,o,a,null)}return;case"dialog":Gt("beforetoggle",t),Gt("toggle",t),Gt("cancel",t),Gt("close",t);break;case"iframe":case"object":Gt("load",t);break;case"video":case"audio":for(o=0;o<Ml.length;o++)Gt(Ml[o],t);break;case"image":Gt("error",t),Gt("load",t);break;case"details":Gt("toggle",t);break;case"embed":case"source":case"link":Gt("error",t),Gt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ce in a)if(a.hasOwnProperty(ce)&&(o=a[ce],o!=null))switch(ce){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ln(t,n,ce,o,a,null)}return;default:if(Et(n)){for(Ee in a)a.hasOwnProperty(Ee)&&(o=a[Ee],o!==void 0&&Ld(t,n,Ee,o,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(o=a[R],o!=null&&ln(t,n,R,o,a,null))}function uM(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,v=null,R=null,X=null,ce=null,Ee=null;for(ge in a){var Ce=a[ge];if(a.hasOwnProperty(ge)&&Ce!=null)switch(ge){case"checked":break;case"value":break;case"defaultValue":X=Ce;default:o.hasOwnProperty(ge)||ln(t,n,ge,null,o,Ce)}}for(var de in o){var ge=o[de];if(Ce=a[de],o.hasOwnProperty(de)&&(ge!=null||Ce!=null))switch(de){case"type":d=ge;break;case"name":u=ge;break;case"checked":ce=ge;break;case"defaultChecked":Ee=ge;break;case"value":v=ge;break;case"defaultValue":R=ge;break;case"children":case"dangerouslySetInnerHTML":if(ge!=null)throw Error(s(137,n));break;default:ge!==Ce&&ln(t,n,de,ge,o,Ce)}}Y(t,v,R,X,ce,Ee,d,u);return;case"select":ge=v=R=de=null;for(d in a)if(X=a[d],a.hasOwnProperty(d)&&X!=null)switch(d){case"value":break;case"multiple":ge=X;default:o.hasOwnProperty(d)||ln(t,n,d,null,o,X)}for(u in o)if(d=o[u],X=a[u],o.hasOwnProperty(u)&&(d!=null||X!=null))switch(u){case"value":de=d;break;case"defaultValue":R=d;break;case"multiple":v=d;default:d!==X&&ln(t,n,u,d,o,X)}n=R,a=v,o=ge,de!=null?ct(t,!!a,de,!1):!!o!=!!a&&(n!=null?ct(t,!!a,n,!0):ct(t,!!a,a?[]:"",!1));return;case"textarea":ge=de=null;for(R in a)if(u=a[R],a.hasOwnProperty(R)&&u!=null&&!o.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:ln(t,n,R,null,o,u)}for(v in o)if(u=o[v],d=a[v],o.hasOwnProperty(v)&&(u!=null||d!=null))switch(v){case"value":de=u;break;case"defaultValue":ge=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==d&&ln(t,n,v,u,o,d)}$e(t,de,ge);return;case"option":for(var rt in a)if(de=a[rt],a.hasOwnProperty(rt)&&de!=null&&!o.hasOwnProperty(rt))switch(rt){case"selected":t.selected=!1;break;default:ln(t,n,rt,null,o,de)}for(X in o)if(de=o[X],ge=a[X],o.hasOwnProperty(X)&&de!==ge&&(de!=null||ge!=null))switch(X){case"selected":t.selected=de&&typeof de!="function"&&typeof de!="symbol";break;default:ln(t,n,X,de,o,ge)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _t in a)de=a[_t],a.hasOwnProperty(_t)&&de!=null&&!o.hasOwnProperty(_t)&&ln(t,n,_t,null,o,de);for(ce in o)if(de=o[ce],ge=a[ce],o.hasOwnProperty(ce)&&de!==ge&&(de!=null||ge!=null))switch(ce){case"children":case"dangerouslySetInnerHTML":if(de!=null)throw Error(s(137,n));break;default:ln(t,n,ce,de,o,ge)}return;default:if(Et(n)){for(var cn in a)de=a[cn],a.hasOwnProperty(cn)&&de!==void 0&&!o.hasOwnProperty(cn)&&Ld(t,n,cn,void 0,o,de);for(Ee in o)de=o[Ee],ge=a[Ee],!o.hasOwnProperty(Ee)||de===ge||de===void 0&&ge===void 0||Ld(t,n,Ee,de,o,ge);return}}for(var ne in a)de=a[ne],a.hasOwnProperty(ne)&&de!=null&&!o.hasOwnProperty(ne)&&ln(t,n,ne,null,o,de);for(Ce in o)de=o[Ce],ge=a[Ce],!o.hasOwnProperty(Ce)||de===ge||de==null&&ge==null||ln(t,n,Ce,de,o,ge)}function rx(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function fM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],d=u.transferSize,v=u.initiatorType,R=u.duration;if(d&&R&&rx(v)){for(v=0,R=u.responseEnd,o+=1;o<a.length;o++){var X=a[o],ce=X.startTime;if(ce>R)break;var Ee=X.transferSize,Ce=X.initiatorType;Ee&&rx(Ce)&&(X=X.responseEnd,v+=Ee*(X<R?1:(R-ce)/(X-ce)))}if(--o,n+=8*(d+v)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Ud=null,Od=null;function Xc(t){return t.nodeType===9?t:t.ownerDocument}function ox(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function lx(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function zd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Pd=null;function dM(){var t=window.event;return t&&t.type==="popstate"?t===Pd?!1:(Pd=t,!0):(Pd=null,!1)}var cx=typeof setTimeout=="function"?setTimeout:void 0,hM=typeof clearTimeout=="function"?clearTimeout:void 0,ux=typeof Promise=="function"?Promise:void 0,pM=typeof queueMicrotask=="function"?queueMicrotask:typeof ux<"u"?function(t){return ux.resolve(null).then(t).catch(mM)}:cx;function mM(t){setTimeout(function(){throw t})}function Vs(t){return t==="head"}function fx(t,n){var a=n,o=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(u),go(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Sl(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Sl(a);for(var d=a.firstChild;d;){var v=d.nextSibling,R=d.nodeName;d[ba]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&d.rel.toLowerCase()==="stylesheet"||a.removeChild(d),d=v}}else a==="body"&&Sl(t.ownerDocument.body);a=u}while(a);go(n)}function dx(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function Id(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Id(a),Ea(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function gM(t,n,a,o){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[ba])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(d=t.getAttribute("rel"),d==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(d!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(d=t.getAttribute("src"),(d!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===d)return t}else return t;if(t=ia(t.nextSibling),t===null)break}return null}function xM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=ia(t.nextSibling),t===null))return null;return t}function hx(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=ia(t.nextSibling),t===null))return null;return t}function Fd(t){return t.data==="$?"||t.data==="$~"}function Bd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function _M(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function ia(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Gd=null;function px(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return ia(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function mx(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function gx(t,n,a){switch(n=Xc(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Sl(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ea(t)}var aa=new Map,xx=new Set;function Wc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var cs=W.d;W.d={f:vM,r:MM,D:yM,C:SM,L:bM,m:EM,X:AM,S:TM,M:wM};function vM(){var t=cs.f(),n=Pc();return t||n}function MM(t){var n=fa(t);n!==null&&n.tag===5&&n.type==="form"?O0(n):cs.r(t)}var ho=typeof document>"u"?null:document;function _x(t,n,a){var o=ho;if(o&&typeof n=="string"&&n){var u=Nt(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),xx.has(u)||(xx.add(u),t={rel:t,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),ei(n,"link",t),wn(n),o.head.appendChild(n)))}}function yM(t){cs.D(t),_x("dns-prefetch",t,null)}function SM(t,n){cs.C(t,n),_x("preconnect",t,n)}function bM(t,n,a){cs.L(t,n,a);var o=ho;if(o&&t&&n){var u='link[rel="preload"][as="'+Nt(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Nt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Nt(a.imageSizes)+'"]')):u+='[href="'+Nt(t)+'"]';var d=u;switch(n){case"style":d=po(t);break;case"script":d=mo(t)}aa.has(d)||(t=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),aa.set(d,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(bl(d))||n==="script"&&o.querySelector(El(d))||(n=o.createElement("link"),ei(n,"link",t),wn(n),o.head.appendChild(n)))}}function EM(t,n){cs.m(t,n);var a=ho;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Nt(o)+'"][href="'+Nt(t)+'"]',d=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=mo(t)}if(!aa.has(d)&&(t=_({rel:"modulepreload",href:t},n),aa.set(d,t),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(El(d)))return}o=a.createElement("link"),ei(o,"link",t),wn(o),a.head.appendChild(o)}}}function TM(t,n,a){cs.S(t,n,a);var o=ho;if(o&&t){var u=Ta(o).hoistableStyles,d=po(t);n=n||"default";var v=u.get(d);if(!v){var R={loading:0,preload:null};if(v=o.querySelector(bl(d)))R.loading=5;else{t=_({rel:"stylesheet",href:t,"data-precedence":n},a),(a=aa.get(d))&&Hd(t,a);var X=v=o.createElement("link");wn(X),ei(X,"link",t),X._p=new Promise(function(ce,Ee){X.onload=ce,X.onerror=Ee}),X.addEventListener("load",function(){R.loading|=1}),X.addEventListener("error",function(){R.loading|=2}),R.loading|=4,qc(v,n,o)}v={type:"stylesheet",instance:v,count:1,state:R},u.set(d,v)}}}function AM(t,n){cs.X(t,n);var a=ho;if(a&&t){var o=Ta(a).hoistableScripts,u=mo(t),d=o.get(u);d||(d=a.querySelector(El(u)),d||(t=_({src:t,async:!0},n),(n=aa.get(u))&&Vd(t,n),d=a.createElement("script"),wn(d),ei(d,"link",t),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function wM(t,n){cs.M(t,n);var a=ho;if(a&&t){var o=Ta(a).hoistableScripts,u=mo(t),d=o.get(u);d||(d=a.querySelector(El(u)),d||(t=_({src:t,async:!0,type:"module"},n),(n=aa.get(u))&&Vd(t,n),d=a.createElement("script"),wn(d),ei(d,"link",t),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function vx(t,n,a,o){var u=(u=re.current)?Wc(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=po(a.href),a=Ta(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=po(a.href);var d=Ta(u).hoistableStyles,v=d.get(t);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(t,v),(d=u.querySelector(bl(t)))&&!d._p&&(v.instance=d,v.state.loading=5),aa.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},aa.set(t,a),d||RM(u,t,a,v.state))),n&&o===null)throw Error(s(528,""));return v}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=mo(a),a=Ta(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function po(t){return'href="'+Nt(t)+'"'}function bl(t){return'link[rel="stylesheet"]['+t+"]"}function Mx(t){return _({},t,{"data-precedence":t.precedence,precedence:null})}function RM(t,n,a,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),ei(n,"link",a),wn(n),t.head.appendChild(n))}function mo(t){return'[src="'+Nt(t)+'"]'}function El(t){return"script[async]"+t}function yx(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Nt(a.href)+'"]');if(o)return n.instance=o,wn(o),o;var u=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),wn(o),ei(o,"style",u),qc(o,a.precedence,t),n.instance=o;case"stylesheet":u=po(a.href);var d=t.querySelector(bl(u));if(d)return n.state.loading|=4,n.instance=d,wn(d),d;o=Mx(a),(u=aa.get(u))&&Hd(o,u),d=(t.ownerDocument||t).createElement("link"),wn(d);var v=d;return v._p=new Promise(function(R,X){v.onload=R,v.onerror=X}),ei(d,"link",o),n.state.loading|=4,qc(d,a.precedence,t),n.instance=d;case"script":return d=mo(a.src),(u=t.querySelector(El(d)))?(n.instance=u,wn(u),u):(o=a,(u=aa.get(d))&&(o=_({},a),Vd(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),wn(u),ei(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,qc(o,a.precedence,t));return n.instance}function qc(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,d=u,v=0;v<o.length;v++){var R=o[v];if(R.dataset.precedence===n)d=R;else if(d!==u)break}d?d.parentNode.insertBefore(t,d.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Hd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Vd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var jc=null;function Sx(t,n,a){if(jc===null){var o=new Map,u=jc=new Map;u.set(a,o)}else u=jc,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var d=a[u];if(!(d[ba]||d[yn]||t==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var v=d.getAttribute(n)||"";v=t+v;var R=o.get(v);R?R.push(d):o.set(v,[d])}}return o}function bx(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function CM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Ex(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function NM(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=po(o.href),d=n.querySelector(bl(u));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Yc.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=d,wn(d);return}d=n.ownerDocument||n,o=Mx(o),(u=aa.get(u))&&Hd(o,u),d=d.createElement("link"),wn(d);var v=d;v._p=new Promise(function(R,X){v.onload=R,v.onerror=X}),ei(d,"link",o),a.instance=d}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Yc.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var kd=0;function DM(t,n){return t.stylesheets&&t.count===0&&Kc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&Kc(t,t.stylesheets),t.unsuspend){var d=t.unsuspend;t.unsuspend=null,d()}},6e4+n);0<t.imgBytes&&kd===0&&(kd=62500*fM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Kc(t,t.stylesheets),t.unsuspend)){var d=t.unsuspend;t.unsuspend=null,d()}},(t.imgBytes>kd?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function Yc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Kc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Zc=null;function Kc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Zc=new Map,n.forEach(LM,t),Zc=null,Yc.call(t))}function LM(t,n){if(!(n.state.loading&4)){var a=Zc.get(t);if(a)var o=a.get(null);else{a=new Map,Zc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var v=u[d];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),o=v)}o&&a.set(null,o)}u=n.instance,v=u.getAttribute("data-precedence"),d=a.get(v)||o,d===o&&a.set(null,u),a.set(v,u),this.count++,o=Yc.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),d?d.parentNode.insertBefore(u,d.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Tl={$$typeof:V,Provider:null,Consumer:null,_currentValue:se,_currentValue2:se,_threadCount:0};function UM(t,n,a,o,u,d,v,R,X){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=st(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=st(0),this.hiddenUpdates=st(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=X,this.incompleteTransitions=new Map}function Tx(t,n,a,o,u,d,v,R,X,ce,Ee,Ce){return t=new UM(t,n,a,v,X,ce,Ee,Ce,R),n=1,d===!0&&(n|=24),d=Pi(3,null,null,n),t.current=d,d.stateNode=t,n=Sf(),n.refCount++,t.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:a,cache:n},Af(d),t}function Ax(t){return t?(t=Wr,t):Wr}function wx(t,n,a,o,u,d){u=Ax(u),o.context===null?o.context=u:o.pendingContext=u,o=Ds(n),o.payload={element:a},d=d===void 0?null:d,d!==null&&(o.callback=d),a=Ls(t,o,n),a!==null&&(wi(a,t,n),il(a,t,n))}function Rx(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Xd(t,n){Rx(t,n),(t=t.alternate)&&Rx(t,n)}function Cx(t){if(t.tag===13||t.tag===31){var n=cr(t,67108864);n!==null&&wi(n,t,67108864),Xd(t,67108864)}}function Nx(t){if(t.tag===13||t.tag===31){var n=Hi();n=Ha(n);var a=cr(t,n);a!==null&&wi(a,t,n),Xd(t,n)}}var Qc=!0;function OM(t,n,a,o){var u=H.T;H.T=null;var d=W.p;try{W.p=2,Wd(t,n,a,o)}finally{W.p=d,H.T=u}}function zM(t,n,a,o){var u=H.T;H.T=null;var d=W.p;try{W.p=8,Wd(t,n,a,o)}finally{W.p=d,H.T=u}}function Wd(t,n,a,o){if(Qc){var u=qd(o);if(u===null)Dd(t,n,o,Jc,a),Lx(t,o);else if(IM(u,t,n,a,o))o.stopPropagation();else if(Lx(t,o),n&4&&-1<PM.indexOf(t)){for(;u!==null;){var d=fa(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var v=He(d.pendingLanes);if(v!==0){var R=d;for(R.pendingLanes|=2,R.entangledLanes|=2;v;){var X=1<<31-Ke(v);R.entanglements[1]|=X,v&=~X}Da(d),($t&6)===0&&(Oc=Yt()+500,vl(0))}}break;case 31:case 13:R=cr(d,2),R!==null&&wi(R,d,2),Pc(),Xd(d,2)}if(d=qd(o),d===null&&Dd(t,n,o,Jc,a),d===u)break;u=d}u!==null&&o.stopPropagation()}else Dd(t,n,o,null,a)}}function qd(t){return t=Ci(t),jd(t)}var Jc=null;function jd(t){if(Jc=null,t=ua(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=f(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Jc=t,null}function Dx(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Xt()){case z:return 2;case T:return 8;case ie:case ue:return 32;case _e:return 268435456;default:return 32}default:return 32}}var Yd=!1,ks=null,Xs=null,Ws=null,Al=new Map,wl=new Map,qs=[],PM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Lx(t,n){switch(t){case"focusin":case"focusout":ks=null;break;case"dragenter":case"dragleave":Xs=null;break;case"mouseover":case"mouseout":Ws=null;break;case"pointerover":case"pointerout":Al.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":wl.delete(n.pointerId)}}function Rl(t,n,a,o,u,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:d,targetContainers:[u]},n!==null&&(n=fa(n),n!==null&&Cx(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function IM(t,n,a,o,u){switch(n){case"focusin":return ks=Rl(ks,t,n,a,o,u),!0;case"dragenter":return Xs=Rl(Xs,t,n,a,o,u),!0;case"mouseover":return Ws=Rl(Ws,t,n,a,o,u),!0;case"pointerover":var d=u.pointerId;return Al.set(d,Rl(Al.get(d)||null,t,n,a,o,u)),!0;case"gotpointercapture":return d=u.pointerId,wl.set(d,Rl(wl.get(d)||null,t,n,a,o,u)),!0}return!1}function Ux(t){var n=ua(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){t.blockedOn=n,Ss(t.priority,function(){Nx(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Ss(t.priority,function(){Nx(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function $c(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=qd(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);da=o,a.target.dispatchEvent(o),da=null}else return n=fa(a),n!==null&&Cx(n),t.blockedOn=a,!1;n.shift()}return!0}function Ox(t,n,a){$c(t)&&a.delete(n)}function FM(){Yd=!1,ks!==null&&$c(ks)&&(ks=null),Xs!==null&&$c(Xs)&&(Xs=null),Ws!==null&&$c(Ws)&&(Ws=null),Al.forEach(Ox),wl.forEach(Ox)}function eu(t,n){t.blockedOn===n&&(t.blockedOn=null,Yd||(Yd=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,FM)))}var tu=null;function zx(t){tu!==t&&(tu=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){tu===t&&(tu=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(jd(o||a)===null)continue;break}var d=fa(a);d!==null&&(t.splice(n,3),n-=3,qf(d,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function go(t){function n(X){return eu(X,t)}ks!==null&&eu(ks,t),Xs!==null&&eu(Xs,t),Ws!==null&&eu(Ws,t),Al.forEach(n),wl.forEach(n);for(var a=0;a<qs.length;a++){var o=qs[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<qs.length&&(a=qs[0],a.blockedOn===null);)Ux(a),a.blockedOn===null&&qs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],d=a[o+1],v=u[Pn]||null;if(typeof d=="function")v||zx(a);else if(v){var R=null;if(d&&d.hasAttribute("formAction")){if(u=d,v=d[Pn]||null)R=v.formAction;else if(jd(u)!==null)continue}else R=v.action;typeof R=="function"?a[o+1]=R:(a.splice(o,3),o-=3),zx(a)}}}function Px(){function t(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Zd(t){this._internalRoot=t}nu.prototype.render=Zd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=Hi();wx(a,o,t,n,null,null)},nu.prototype.unmount=Zd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;wx(t.current,2,null,t,null,null),Pc(),n[ri]=null}};function nu(t){this._internalRoot=t}nu.prototype.unstable_scheduleHydration=function(t){if(t){var n=sr();t={blockedOn:null,target:t,priority:n};for(var a=0;a<qs.length&&n!==0&&n<qs[a].priority;a++);qs.splice(a,0,t),a===0&&Ux(t)}};var Ix=e.version;if(Ix!=="19.2.7")throw Error(s(527,Ix,"19.2.7"));W.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var BM={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:H,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var iu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!iu.isDisabled&&iu.supportsFiber)try{xe=iu.inject(BM),me=iu}catch{}}return Nl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,o="",u=X0,d=W0,v=q0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=Tx(t,1,!1,null,null,a,o,null,u,d,v,Px),t[ri]=n.current,Nd(t),new Zd(n)},Nl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var o=!1,u="",d=X0,v=W0,R=q0,X=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(d=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(X=a.formState)),n=Tx(t,1,!0,n,a??null,o,u,X,d,v,R,Px),n.context=Ax(null),a=n.current,o=Hi(),o=Ha(o),u=Ds(o),u.callback=null,Ls(a,u,o),a=o,n.current.lanes=a,nt(n,a),Da(n),t[ri]=n.current,Nd(t),new nu(n)},Nl.version="19.2.7",Nl}var jx;function ZM(){if(jx)return Jd.exports;jx=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Jd.exports=YM(),Jd.exports}var KM=ZM();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vp="185",QM=0,Yx=1,JM=2,Ru=1,mv=2,Il=3,ir=0,yi=1,oa=2,xs=0,Uo=1,Zx=2,Kx=3,Qx=4,$M=5,wr=100,ey=101,ty=102,ny=103,iy=104,ay=200,sy=201,ry=202,oy=203,kh=204,Xh=205,ly=206,cy=207,uy=208,fy=209,dy=210,hy=211,py=212,my=213,gy=214,Wh=0,qh=1,jh=2,Io=3,Yh=4,Zh=5,Kh=6,Qh=7,gv=0,xy=1,_y=2,Ia=0,xv=1,_v=2,vv=3,kp=4,Mv=5,yv=6,Sv=7,bv=300,Lr=301,Fo=302,nh=303,ih=304,qu=306,qi=1e3,gs=1001,Jh=1002,ni=1003,vy=1004,au=1005,di=1006,ah=1007,Cr=1008,Wi=1009,Ev=1010,Tv=1011,Wl=1012,Xp=1013,Ba=1014,za=1015,vs=1016,Wp=1017,qp=1018,ql=1020,Av=35902,wv=35899,Rv=1021,Cv=1022,Sa=1023,Ms=1026,Nr=1027,Nv=1028,jp=1029,Ur=1030,Yp=1031,Zp=1033,Cu=33776,Nu=33777,Du=33778,Lu=33779,$h=35840,ep=35841,tp=35842,np=35843,ip=36196,ap=37492,sp=37496,rp=37488,op=37489,Pu=37490,lp=37491,cp=37808,up=37809,fp=37810,dp=37811,hp=37812,pp=37813,mp=37814,gp=37815,xp=37816,_p=37817,vp=37818,Mp=37819,yp=37820,Sp=37821,bp=36492,Ep=36494,Tp=36495,Ap=36283,wp=36284,Iu=36285,Rp=36286,My=3200,Cp=0,yy=1,tr="",ra="srgb",Fu="srgb-linear",Bu="linear",rn="srgb",xo=7680,Jx=519,Sy=512,by=513,Ey=514,Kp=515,Ty=516,Ay=517,Qp=518,wy=519,$x=35044,e_="300 es",Pa=2e3,jl=2001;function Ry(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Gu(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Cy(){const r=Gu("canvas");return r.style.display="block",r}const t_={};function n_(...r){const e="THREE."+r.shift();console.log(e,...r)}function Dv(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=r[1];i&&i.isStackTrace?r[0]+=" "+i.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Mt(...r){r=Dv(r);const e="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...r)}}function jt(...r){r=Dv(r);const e="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...r)}}function Oo(...r){const e=r.join(" ");e in t_||(t_[e]=!0,Mt(...r))}function Ny(r,e,i){return new Promise(function(s,l){function c(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const Dy={[Wh]:qh,[jh]:Kh,[Yh]:Qh,[Io]:Zh,[qh]:Wh,[Kh]:jh,[Qh]:Yh,[Zh]:Io};class Or{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,e);e.target=null}}}const ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let i_=1234567;const kl=Math.PI/180,Bo=180/Math.PI;function Vo(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(ui[r&255]+ui[r>>8&255]+ui[r>>16&255]+ui[r>>24&255]+"-"+ui[e&255]+ui[e>>8&255]+"-"+ui[e>>16&15|64]+ui[e>>24&255]+"-"+ui[i&63|128]+ui[i>>8&255]+"-"+ui[i>>16&255]+ui[i>>24&255]+ui[s&255]+ui[s>>8&255]+ui[s>>16&255]+ui[s>>24&255]).toLowerCase()}function It(r,e,i){return Math.max(e,Math.min(i,r))}function Jp(r,e){return(r%e+e)%e}function Ly(r,e,i,s,l){return s+(r-e)*(l-s)/(i-e)}function Uy(r,e,i){return r!==e?(i-r)/(e-r):0}function Xl(r,e,i){return(1-i)*r+i*e}function Oy(r,e,i,s){return Xl(r,e,1-Math.exp(-i*s))}function zy(r,e=1){return e-Math.abs(Jp(r,e*2)-e)}function Py(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*(3-2*r))}function Iy(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*r*(r*(r*6-15)+10))}function Fy(r,e){return r+Math.floor(Math.random()*(e-r+1))}function By(r,e){return r+Math.random()*(e-r)}function Gy(r){return r*(.5-Math.random())}function Hy(r){r!==void 0&&(i_=r);let e=i_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vy(r){return r*kl}function ky(r){return r*Bo}function Xy(r){return(r&r-1)===0&&r!==0}function Wy(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function qy(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function jy(r,e,i,s,l){const c=Math.cos,f=Math.sin,h=c(i/2),m=f(i/2),p=c((e+s)/2),x=f((e+s)/2),_=c((e-s)/2),g=f((e-s)/2),y=c((s-e)/2),A=f((s-e)/2);switch(l){case"XYX":r.set(h*x,m*_,m*g,h*p);break;case"YZY":r.set(m*g,h*x,m*_,h*p);break;case"ZXZ":r.set(m*_,m*g,h*x,h*p);break;case"XZX":r.set(h*x,m*A,m*y,h*p);break;case"YXY":r.set(m*y,h*x,m*A,h*p);break;case"ZYZ":r.set(m*A,m*y,h*x,h*p);break;default:Mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Do(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function xi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const us={DEG2RAD:kl,RAD2DEG:Bo,generateUUID:Vo,clamp:It,euclideanModulo:Jp,mapLinear:Ly,inverseLerp:Uy,lerp:Xl,damp:Oy,pingpong:zy,smoothstep:Py,smootherstep:Iy,randInt:Fy,randFloat:By,randFloatSpread:Gy,seededRandom:Hy,degToRad:Vy,radToDeg:ky,isPowerOfTwo:Xy,ceilPowerOfTwo:Wy,floorPowerOfTwo:qy,setQuaternionFromProperEuler:jy,normalize:xi,denormalize:Do},rm=class rm{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=It(this.x,e.x,i.x),this.y=It(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=It(this.x,e,i),this.y=It(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(It(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(It(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,f=this.y-e.y;return this.x=c*s-f*l+e.x,this.y=c*l+f*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rm.prototype.isVector2=!0;let Ht=rm;class ko{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,f,h){let m=s[l+0],p=s[l+1],x=s[l+2],_=s[l+3],g=c[f+0],y=c[f+1],A=c[f+2],N=c[f+3];if(_!==N||m!==g||p!==y||x!==A){let b=m*g+p*y+x*A+_*N;b<0&&(g=-g,y=-y,A=-A,N=-N,b=-b);let M=1-h;if(b<.9995){const G=Math.acos(b),V=Math.sin(G);M=Math.sin(M*G)/V,h=Math.sin(h*G)/V,m=m*M+g*h,p=p*M+y*h,x=x*M+A*h,_=_*M+N*h}else{m=m*M+g*h,p=p*M+y*h,x=x*M+A*h,_=_*M+N*h;const G=1/Math.sqrt(m*m+p*p+x*x+_*_);m*=G,p*=G,x*=G,_*=G}}e[i]=m,e[i+1]=p,e[i+2]=x,e[i+3]=_}static multiplyQuaternionsFlat(e,i,s,l,c,f){const h=s[l],m=s[l+1],p=s[l+2],x=s[l+3],_=c[f],g=c[f+1],y=c[f+2],A=c[f+3];return e[i]=h*A+x*_+m*y-p*g,e[i+1]=m*A+x*g+p*_-h*y,e[i+2]=p*A+x*y+h*g-m*_,e[i+3]=x*A-h*_-m*g-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,f=e._order,h=Math.cos,m=Math.sin,p=h(s/2),x=h(l/2),_=h(c/2),g=m(s/2),y=m(l/2),A=m(c/2);switch(f){case"XYZ":this._x=g*x*_+p*y*A,this._y=p*y*_-g*x*A,this._z=p*x*A+g*y*_,this._w=p*x*_-g*y*A;break;case"YXZ":this._x=g*x*_+p*y*A,this._y=p*y*_-g*x*A,this._z=p*x*A-g*y*_,this._w=p*x*_+g*y*A;break;case"ZXY":this._x=g*x*_-p*y*A,this._y=p*y*_+g*x*A,this._z=p*x*A+g*y*_,this._w=p*x*_-g*y*A;break;case"ZYX":this._x=g*x*_-p*y*A,this._y=p*y*_+g*x*A,this._z=p*x*A-g*y*_,this._w=p*x*_+g*y*A;break;case"YZX":this._x=g*x*_+p*y*A,this._y=p*y*_+g*x*A,this._z=p*x*A-g*y*_,this._w=p*x*_-g*y*A;break;case"XZY":this._x=g*x*_-p*y*A,this._y=p*y*_-g*x*A,this._z=p*x*A+g*y*_,this._w=p*x*_+g*y*A;break;default:Mt("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],f=i[1],h=i[5],m=i[9],p=i[2],x=i[6],_=i[10],g=s+h+_;if(g>0){const y=.5/Math.sqrt(g+1);this._w=.25/y,this._x=(x-m)*y,this._y=(c-p)*y,this._z=(f-l)*y}else if(s>h&&s>_){const y=2*Math.sqrt(1+s-h-_);this._w=(x-m)/y,this._x=.25*y,this._y=(l+f)/y,this._z=(c+p)/y}else if(h>_){const y=2*Math.sqrt(1+h-s-_);this._w=(c-p)/y,this._x=(l+f)/y,this._y=.25*y,this._z=(m+x)/y}else{const y=2*Math.sqrt(1+_-s-h);this._w=(f-l)/y,this._x=(c+p)/y,this._y=(m+x)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,f=e._w,h=i._x,m=i._y,p=i._z,x=i._w;return this._x=s*x+f*h+l*p-c*m,this._y=l*x+f*m+c*h-s*p,this._z=c*x+f*p+s*m-l*h,this._w=f*x-s*h-l*m-c*p,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,c=e._z,f=e._w,h=this.dot(e);h<0&&(s=-s,l=-l,c=-c,f=-f,h=-h);let m=1-i;if(h<.9995){const p=Math.acos(h),x=Math.sin(p);m=Math.sin(m*p)/x,i=Math.sin(i*p)/x,this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+f*i,this._onChangeCallback()}else this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+f*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const om=class om{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(a_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(a_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,f=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*f,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,f=e.y,h=e.z,m=e.w,p=2*(f*l-h*s),x=2*(h*i-c*l),_=2*(c*s-f*i);return this.x=i+m*p+f*_-h*x,this.y=s+m*x+h*p-c*_,this.z=l+m*_+c*x-f*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=It(this.x,e.x,i.x),this.y=It(this.y,e.y,i.y),this.z=It(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=It(this.x,e,i),this.y=It(this.y,e,i),this.z=It(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(It(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,f=i.x,h=i.y,m=i.z;return this.x=l*m-c*h,this.y=c*f-s*m,this.z=s*h-l*f,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return sh.copy(this).projectOnVector(e),this.sub(sh)}reflect(e){return this.sub(sh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(It(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};om.prototype.isVector3=!0;let O=om;const sh=new O,a_=new ko,lm=class lm{constructor(e,i,s,l,c,f,h,m,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,f,h,m,p)}set(e,i,s,l,c,f,h,m,p){const x=this.elements;return x[0]=e,x[1]=l,x[2]=h,x[3]=i,x[4]=c,x[5]=m,x[6]=s,x[7]=f,x[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,f=s[0],h=s[3],m=s[6],p=s[1],x=s[4],_=s[7],g=s[2],y=s[5],A=s[8],N=l[0],b=l[3],M=l[6],G=l[1],V=l[4],C=l[7],L=l[2],D=l[5],I=l[8];return c[0]=f*N+h*G+m*L,c[3]=f*b+h*V+m*D,c[6]=f*M+h*C+m*I,c[1]=p*N+x*G+_*L,c[4]=p*b+x*V+_*D,c[7]=p*M+x*C+_*I,c[2]=g*N+y*G+A*L,c[5]=g*b+y*V+A*D,c[8]=g*M+y*C+A*I,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],f=e[4],h=e[5],m=e[6],p=e[7],x=e[8];return i*f*x-i*h*p-s*c*x+s*h*m+l*c*p-l*f*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],f=e[4],h=e[5],m=e[6],p=e[7],x=e[8],_=x*f-h*p,g=h*m-x*c,y=p*c-f*m,A=i*_+s*g+l*y;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const N=1/A;return e[0]=_*N,e[1]=(l*p-x*s)*N,e[2]=(h*s-l*f)*N,e[3]=g*N,e[4]=(x*i-l*m)*N,e[5]=(l*c-h*i)*N,e[6]=y*N,e[7]=(s*m-p*i)*N,e[8]=(f*i-s*c)*N,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,f,h){const m=Math.cos(c),p=Math.sin(c);return this.set(s*m,s*p,-s*(m*f+p*h)+f+e,-l*p,l*m,-l*(-p*f+m*h)+h+i,0,0,1),this}scale(e,i){return Oo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rh.makeScale(e,i)),this}rotate(e){return Oo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rh.makeRotation(-e)),this}translate(e,i){return Oo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lm.prototype.isMatrix3=!0;let Rt=lm;const rh=new Rt,s_=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r_=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yy(){const r={enabled:!0,workingColorSpace:Fu,spaces:{},convert:function(l,c,f){return this.enabled===!1||c===f||!c||!f||(this.spaces[c].transfer===rn&&(l.r=_s(l.r),l.g=_s(l.g),l.b=_s(l.b)),this.spaces[c].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===rn&&(l.r=zo(l.r),l.g=zo(l.g),l.b=zo(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===tr?Bu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,f){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return Oo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return Oo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[Fu]:{primaries:e,whitePoint:s,transfer:Bu,toXYZ:s_,fromXYZ:r_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ra},outputColorSpaceConfig:{drawingBufferColorSpace:ra}},[ra]:{primaries:e,whitePoint:s,transfer:rn,toXYZ:s_,fromXYZ:r_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ra}}}),r}const qt=Yy();function _s(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function zo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let _o;class Zy{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{_o===void 0&&(_o=Gu("canvas")),_o.width=e.width,_o.height=e.height;const l=_o.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=_o}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Gu("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=_s(c[f]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(_s(i[s]/255)*255):i[s]=_s(i[s]);return{data:i,width:e.width,height:e.height}}else return Mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ky=0;class $p{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ky++}),this.uuid=Vo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,h=l.length;f<h;f++)l[f].isDataTexture?c.push(oh(l[f].image)):c.push(oh(l[f]))}else c=oh(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function oh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Zy.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Mt("Texture: Unable to serialize Texture."),{})}let Qy=0;const lh=new O;class hi extends Or{constructor(e=hi.DEFAULT_IMAGE,i=hi.DEFAULT_MAPPING,s=gs,l=gs,c=di,f=Cr,h=Sa,m=Wi,p=hi.DEFAULT_ANISOTROPY,x=tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=Vo(),this.name="",this.source=new $p(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){Mt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){Mt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case gs:e.x=e.x<0?0:1;break;case Jh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case gs:e.y=e.y<0?0:1;break;case Jh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=bv;hi.DEFAULT_ANISOTROPY=1;const cm=class cm{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*s+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*s+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*s+f[11]*l+f[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const m=e.elements,p=m[0],x=m[4],_=m[8],g=m[1],y=m[5],A=m[9],N=m[2],b=m[6],M=m[10];if(Math.abs(x-g)<.01&&Math.abs(_-N)<.01&&Math.abs(A-b)<.01){if(Math.abs(x+g)<.1&&Math.abs(_+N)<.1&&Math.abs(A+b)<.1&&Math.abs(p+y+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const V=(p+1)/2,C=(y+1)/2,L=(M+1)/2,D=(x+g)/4,I=(_+N)/4,w=(A+b)/4;return V>C&&V>L?V<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(V),l=D/s,c=I/s):C>L?C<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(C),s=D/l,c=w/l):L<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(L),s=I/c,l=w/c),this.set(s,l,c,i),this}let G=Math.sqrt((b-A)*(b-A)+(_-N)*(_-N)+(g-x)*(g-x));return Math.abs(G)<.001&&(G=1),this.x=(b-A)/G,this.y=(_-N)/G,this.z=(g-x)/G,this.w=Math.acos((p+y+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=It(this.x,e.x,i.x),this.y=It(this.y,e.y,i.y),this.z=It(this.z,e.z,i.z),this.w=It(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=It(this.x,e,i),this.y=It(this.y,e,i),this.z=It(this.z,e,i),this.w=It(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(It(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cm.prototype.isVector4=!0;let Tn=cm;class Jy extends Or{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new Tn(0,0,e,i),this.scissorTest=!1,this.viewport=new Tn(0,0,e,i),this.textures=[];const l={width:e,height:i,depth:s.depth},c=new hi(l),f=s.count;for(let h=0;h<f;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new $p(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fa extends Jy{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Lv extends hi{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=ni,this.minFilter=ni,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $y extends hi{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=ni,this.minFilter=ni,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wu=class Wu{constructor(e,i,s,l,c,f,h,m,p,x,_,g,y,A,N,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,f,h,m,p,x,_,g,y,A,N,b)}set(e,i,s,l,c,f,h,m,p,x,_,g,y,A,N,b){const M=this.elements;return M[0]=e,M[4]=i,M[8]=s,M[12]=l,M[1]=c,M[5]=f,M[9]=h,M[13]=m,M[2]=p,M[6]=x,M[10]=_,M[14]=g,M[3]=y,M[7]=A,M[11]=N,M[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wu().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/vo.setFromMatrixColumn(e,0).length(),c=1/vo.setFromMatrixColumn(e,1).length(),f=1/vo.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*f,i[9]=s[9]*f,i[10]=s[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,f=Math.cos(s),h=Math.sin(s),m=Math.cos(l),p=Math.sin(l),x=Math.cos(c),_=Math.sin(c);if(e.order==="XYZ"){const g=f*x,y=f*_,A=h*x,N=h*_;i[0]=m*x,i[4]=-m*_,i[8]=p,i[1]=y+A*p,i[5]=g-N*p,i[9]=-h*m,i[2]=N-g*p,i[6]=A+y*p,i[10]=f*m}else if(e.order==="YXZ"){const g=m*x,y=m*_,A=p*x,N=p*_;i[0]=g+N*h,i[4]=A*h-y,i[8]=f*p,i[1]=f*_,i[5]=f*x,i[9]=-h,i[2]=y*h-A,i[6]=N+g*h,i[10]=f*m}else if(e.order==="ZXY"){const g=m*x,y=m*_,A=p*x,N=p*_;i[0]=g-N*h,i[4]=-f*_,i[8]=A+y*h,i[1]=y+A*h,i[5]=f*x,i[9]=N-g*h,i[2]=-f*p,i[6]=h,i[10]=f*m}else if(e.order==="ZYX"){const g=f*x,y=f*_,A=h*x,N=h*_;i[0]=m*x,i[4]=A*p-y,i[8]=g*p+N,i[1]=m*_,i[5]=N*p+g,i[9]=y*p-A,i[2]=-p,i[6]=h*m,i[10]=f*m}else if(e.order==="YZX"){const g=f*m,y=f*p,A=h*m,N=h*p;i[0]=m*x,i[4]=N-g*_,i[8]=A*_+y,i[1]=_,i[5]=f*x,i[9]=-h*x,i[2]=-p*x,i[6]=y*_+A,i[10]=g-N*_}else if(e.order==="XZY"){const g=f*m,y=f*p,A=h*m,N=h*p;i[0]=m*x,i[4]=-_,i[8]=p*x,i[1]=g*_+N,i[5]=f*x,i[9]=y*_-A,i[2]=A*_-y,i[6]=h*x,i[10]=N*_+g}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eS,e,tS)}lookAt(e,i,s){const l=this.elements;return Vi.subVectors(e,i),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),Ys.crossVectors(s,Vi),Ys.lengthSq()===0&&(Math.abs(s.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),Ys.crossVectors(s,Vi)),Ys.normalize(),su.crossVectors(Vi,Ys),l[0]=Ys.x,l[4]=su.x,l[8]=Vi.x,l[1]=Ys.y,l[5]=su.y,l[9]=Vi.y,l[2]=Ys.z,l[6]=su.z,l[10]=Vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,f=s[0],h=s[4],m=s[8],p=s[12],x=s[1],_=s[5],g=s[9],y=s[13],A=s[2],N=s[6],b=s[10],M=s[14],G=s[3],V=s[7],C=s[11],L=s[15],D=l[0],I=l[4],w=l[8],P=l[12],Q=l[1],j=l[5],J=l[9],he=l[13],Me=l[2],ee=l[6],H=l[10],W=l[14],se=l[3],we=l[7],Oe=l[11],U=l[15];return c[0]=f*D+h*Q+m*Me+p*se,c[4]=f*I+h*j+m*ee+p*we,c[8]=f*w+h*J+m*H+p*Oe,c[12]=f*P+h*he+m*W+p*U,c[1]=x*D+_*Q+g*Me+y*se,c[5]=x*I+_*j+g*ee+y*we,c[9]=x*w+_*J+g*H+y*Oe,c[13]=x*P+_*he+g*W+y*U,c[2]=A*D+N*Q+b*Me+M*se,c[6]=A*I+N*j+b*ee+M*we,c[10]=A*w+N*J+b*H+M*Oe,c[14]=A*P+N*he+b*W+M*U,c[3]=G*D+V*Q+C*Me+L*se,c[7]=G*I+V*j+C*ee+L*we,c[11]=G*w+V*J+C*H+L*Oe,c[15]=G*P+V*he+C*W+L*U,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],f=e[1],h=e[5],m=e[9],p=e[13],x=e[2],_=e[6],g=e[10],y=e[14],A=e[3],N=e[7],b=e[11],M=e[15],G=m*y-p*g,V=h*y-p*_,C=h*g-m*_,L=f*y-p*x,D=f*g-m*x,I=f*_-h*x;return i*(N*G-b*V+M*C)-s*(A*G-b*L+M*D)+l*(A*V-N*L+M*I)-c*(A*C-N*D+b*I)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[1],f=e[5],h=e[9],m=e[2],p=e[6],x=e[10];return i*(f*x-h*p)-s*(c*x-h*m)+l*(c*p-f*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],f=e[4],h=e[5],m=e[6],p=e[7],x=e[8],_=e[9],g=e[10],y=e[11],A=e[12],N=e[13],b=e[14],M=e[15],G=i*h-s*f,V=i*m-l*f,C=i*p-c*f,L=s*m-l*h,D=s*p-c*h,I=l*p-c*m,w=x*N-_*A,P=x*b-g*A,Q=x*M-y*A,j=_*b-g*N,J=_*M-y*N,he=g*M-y*b,Me=G*he-V*J+C*j+L*Q-D*P+I*w;if(Me===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ee=1/Me;return e[0]=(h*he-m*J+p*j)*ee,e[1]=(l*J-s*he-c*j)*ee,e[2]=(N*I-b*D+M*L)*ee,e[3]=(g*D-_*I-y*L)*ee,e[4]=(m*Q-f*he-p*P)*ee,e[5]=(i*he-l*Q+c*P)*ee,e[6]=(b*C-A*I-M*V)*ee,e[7]=(x*I-g*C+y*V)*ee,e[8]=(f*J-h*Q+p*w)*ee,e[9]=(s*Q-i*J-c*w)*ee,e[10]=(A*D-N*C+M*G)*ee,e[11]=(_*C-x*D-y*G)*ee,e[12]=(h*P-f*j-m*w)*ee,e[13]=(i*j-s*P+l*w)*ee,e[14]=(N*V-A*L-b*G)*ee,e[15]=(x*L-_*V+g*G)*ee,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,f=e.x,h=e.y,m=e.z,p=c*f,x=c*h;return this.set(p*f+s,p*h-l*m,p*m+l*h,0,p*h+l*m,x*h+s,x*m-l*f,0,p*m-l*h,x*m+l*f,c*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,f){return this.set(1,s,c,0,e,1,f,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,f=i._y,h=i._z,m=i._w,p=c+c,x=f+f,_=h+h,g=c*p,y=c*x,A=c*_,N=f*x,b=f*_,M=h*_,G=m*p,V=m*x,C=m*_,L=s.x,D=s.y,I=s.z;return l[0]=(1-(N+M))*L,l[1]=(y+C)*L,l[2]=(A-V)*L,l[3]=0,l[4]=(y-C)*D,l[5]=(1-(g+M))*D,l[6]=(b+G)*D,l[7]=0,l[8]=(A+V)*I,l[9]=(b-G)*I,l[10]=(1-(g+N))*I,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const c=this.determinantAffine();if(c===0)return s.set(1,1,1),i.identity(),this;let f=vo.set(l[0],l[1],l[2]).length();const h=vo.set(l[4],l[5],l[6]).length(),m=vo.set(l[8],l[9],l[10]).length();c<0&&(f=-f),xa.copy(this);const p=1/f,x=1/h,_=1/m;return xa.elements[0]*=p,xa.elements[1]*=p,xa.elements[2]*=p,xa.elements[4]*=x,xa.elements[5]*=x,xa.elements[6]*=x,xa.elements[8]*=_,xa.elements[9]*=_,xa.elements[10]*=_,i.setFromRotationMatrix(xa),s.x=f,s.y=h,s.z=m,this}makePerspective(e,i,s,l,c,f,h=Pa,m=!1){const p=this.elements,x=2*c/(i-e),_=2*c/(s-l),g=(i+e)/(i-e),y=(s+l)/(s-l);let A,N;if(m)A=c/(f-c),N=f*c/(f-c);else if(h===Pa)A=-(f+c)/(f-c),N=-2*f*c/(f-c);else if(h===jl)A=-f/(f-c),N=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=x,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=_,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=A,p[14]=N,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,f,h=Pa,m=!1){const p=this.elements,x=2/(i-e),_=2/(s-l),g=-(i+e)/(i-e),y=-(s+l)/(s-l);let A,N;if(m)A=1/(f-c),N=f/(f-c);else if(h===Pa)A=-2/(f-c),N=-(f+c)/(f-c);else if(h===jl)A=-1/(f-c),N=-c/(f-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=x,p[4]=0,p[8]=0,p[12]=g,p[1]=0,p[5]=_,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=A,p[14]=N,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};Wu.prototype.isMatrix4=!0;let Mn=Wu;const vo=new O,xa=new Mn,eS=new O(0,0,0),tS=new O(1,1,1),Ys=new O,su=new O,Vi=new O,o_=new Mn,l_=new ko;class ar{constructor(e=0,i=0,s=0,l=ar.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],f=l[4],h=l[8],m=l[1],p=l[5],x=l[9],_=l[2],g=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(It(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,y),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-It(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(It(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,y),this._z=Math.atan2(-f,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-It(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,y),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-f,p));break;case"YZX":this._z=Math.asin(It(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-x,p),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-It(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-x,y),this._y=0);break;default:Mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return o_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(o_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return l_.setFromEuler(this),this.setFromQuaternion(l_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ar.DEFAULT_ORDER="XYZ";class Uv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nS=0;const c_=new O,Mo=new ko,fs=new Mn,ru=new O,Dl=new O,iS=new O,aS=new ko,u_=new O(1,0,0),f_=new O(0,1,0),d_=new O(0,0,1),h_={type:"added"},sS={type:"removed"},yo={type:"childadded",child:null},ch={type:"childremoved",child:null};class Ln extends Or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nS++}),this.uuid=Vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const e=new O,i=new ar,s=new ko,l=new O(1,1,1);function c(){s.setFromEuler(i,!1)}function f(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Mn},normalMatrix:{value:new Rt}}),this.matrix=new Mn,this.matrixWorld=new Mn,this.matrixAutoUpdate=Ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Mo.setFromAxisAngle(e,i),this.quaternion.multiply(Mo),this}rotateOnWorldAxis(e,i){return Mo.setFromAxisAngle(e,i),this.quaternion.premultiply(Mo),this}rotateX(e){return this.rotateOnAxis(u_,e)}rotateY(e){return this.rotateOnAxis(f_,e)}rotateZ(e){return this.rotateOnAxis(d_,e)}translateOnAxis(e,i){return c_.copy(e).applyQuaternion(this.quaternion),this.position.add(c_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(u_,e)}translateY(e){return this.translateOnAxis(f_,e)}translateZ(e){return this.translateOnAxis(d_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?ru.copy(e):ru.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Dl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Dl,ru,this.up):fs.lookAt(ru,Dl,this.up),this.quaternion.setFromRotationMatrix(fs),l&&(fs.extractRotation(l.matrixWorld),Mo.setFromRotationMatrix(fs),this.quaternion.premultiply(Mo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(jt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(h_),yo.child=e,this.dispatchEvent(yo),yo.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(sS),ch.child=e,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(h_),yo.child=e,this.dispatchEvent(yo),yo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const f=this.children[s].getObjectByProperty(e,i);if(f!==void 0)return f}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dl,e,iS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dl,aS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),this.static!==!1&&(l.static=this.static),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,x=m.length;p<x;p++){const _=m[p];c(e.shapes,_)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(c(e.materials,this.material[m]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(c(e.animations,m))}}if(i){const h=f(e.geometries),m=f(e.materials),p=f(e.textures),x=f(e.images),_=f(e.shapes),g=f(e.skeletons),y=f(e.animations),A=f(e.nodes);h.length>0&&(s.geometries=h),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),x.length>0&&(s.images=x),_.length>0&&(s.shapes=_),g.length>0&&(s.skeletons=g),y.length>0&&(s.animations=y),A.length>0&&(s.nodes=A)}return s.object=l,s;function f(h){const m=[];for(const p in h){const x=h[p];delete x.metadata,m.push(x)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Ln.DEFAULT_UP=new O(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class bn extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rS={type:"move"};class uh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,f=null;const h=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){f=!0;for(const N of e.hand.values()){const b=i.getJointPose(N,s),M=this._getHandJoint(p,N);b!==null&&(M.matrix.fromArray(b.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=b.radius),M.visible=b!==null}const x=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],g=x.position.distanceTo(_.position),y=.02,A=.005;p.inputState.pinching&&g>y+A?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&g<=y-A&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(rS)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=f!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new bn;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const Ov={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zs={h:0,s:0,l:0},ou={h:0,s:0,l:0};function fh(r,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(e-r)*6*i:i<1/2?e:i<2/3?r+(e-r)*6*(2/3-i):r}class Ft{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ra){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qt.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=qt.workingColorSpace){return this.r=e,this.g=i,this.b=s,qt.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=qt.workingColorSpace){if(e=Jp(e,1),i=It(i,0,1),s=It(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,f=2*s-c;this.r=fh(f,c,e+1/3),this.g=fh(f,c,e),this.b=fh(f,c,e-1/3)}return qt.colorSpaceToWorking(this,l),this}setStyle(e,i=ra){function s(c){c!==void 0&&parseFloat(c)<1&&Mt("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const f=l[1],h=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:Mt("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);Mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ra){const s=Ov[e.toLowerCase()];return s!==void 0?this.setHex(s,i):Mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=zo(e.r),this.g=zo(e.g),this.b=zo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ra){return qt.workingToColorSpace(fi.copy(this),e),Math.round(It(fi.r*255,0,255))*65536+Math.round(It(fi.g*255,0,255))*256+Math.round(It(fi.b*255,0,255))}getHexString(e=ra){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=qt.workingColorSpace){qt.workingToColorSpace(fi.copy(this),i);const s=fi.r,l=fi.g,c=fi.b,f=Math.max(s,l,c),h=Math.min(s,l,c);let m,p;const x=(h+f)/2;if(h===f)m=0,p=0;else{const _=f-h;switch(p=x<=.5?_/(f+h):_/(2-f-h),f){case s:m=(l-c)/_+(l<c?6:0);break;case l:m=(c-s)/_+2;break;case c:m=(s-l)/_+4;break}m/=6}return e.h=m,e.s=p,e.l=x,e}getRGB(e,i=qt.workingColorSpace){return qt.workingToColorSpace(fi.copy(this),i),e.r=fi.r,e.g=fi.g,e.b=fi.b,e}getStyle(e=ra){qt.workingToColorSpace(fi.copy(this),e);const i=fi.r,s=fi.g,l=fi.b;return e!==ra?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Zs),this.setHSL(Zs.h+e,Zs.s+i,Zs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Zs),e.getHSL(ou);const s=Xl(Zs.h,ou.h,i),l=Xl(Zs.s,ou.s,i),c=Xl(Zs.l,ou.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fi=new Ft;Ft.NAMES=Ov;class Hu{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(e),this.density=i}clone(){return new Hu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class oS extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ar,this.environmentIntensity=1,this.environmentRotation=new ar,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const _a=new O,ds=new O,dh=new O,hs=new O,So=new O,bo=new O,p_=new O,hh=new O,ph=new O,mh=new O,gh=new Tn,xh=new Tn,_h=new Tn;class ya{constructor(e=new O,i=new O,s=new O){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),_a.subVectors(e,i),l.cross(_a);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){_a.subVectors(l,i),ds.subVectors(s,i),dh.subVectors(e,i);const f=_a.dot(_a),h=_a.dot(ds),m=_a.dot(dh),p=ds.dot(ds),x=ds.dot(dh),_=f*p-h*h;if(_===0)return c.set(0,0,0),null;const g=1/_,y=(p*m-h*x)*g,A=(f*x-h*m)*g;return c.set(1-y-A,A,y)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(e,i,s,l,c,f,h,m){return this.getBarycoord(e,i,s,l,hs)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,hs.x),m.addScaledVector(f,hs.y),m.addScaledVector(h,hs.z),m)}static getInterpolatedAttribute(e,i,s,l,c,f){return gh.setScalar(0),xh.setScalar(0),_h.setScalar(0),gh.fromBufferAttribute(e,i),xh.fromBufferAttribute(e,s),_h.fromBufferAttribute(e,l),f.setScalar(0),f.addScaledVector(gh,c.x),f.addScaledVector(xh,c.y),f.addScaledVector(_h,c.z),f}static isFrontFacing(e,i,s,l){return _a.subVectors(s,i),ds.subVectors(e,i),_a.cross(ds).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _a.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),_a.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ya.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return ya.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return ya.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return ya.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ya.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let f,h;So.subVectors(l,s),bo.subVectors(c,s),hh.subVectors(e,s);const m=So.dot(hh),p=bo.dot(hh);if(m<=0&&p<=0)return i.copy(s);ph.subVectors(e,l);const x=So.dot(ph),_=bo.dot(ph);if(x>=0&&_<=x)return i.copy(l);const g=m*_-x*p;if(g<=0&&m>=0&&x<=0)return f=m/(m-x),i.copy(s).addScaledVector(So,f);mh.subVectors(e,c);const y=So.dot(mh),A=bo.dot(mh);if(A>=0&&y<=A)return i.copy(c);const N=y*p-m*A;if(N<=0&&p>=0&&A<=0)return h=p/(p-A),i.copy(s).addScaledVector(bo,h);const b=x*A-y*_;if(b<=0&&_-x>=0&&y-A>=0)return p_.subVectors(c,l),h=(_-x)/(_-x+(y-A)),i.copy(l).addScaledVector(p_,h);const M=1/(b+N+g);return f=N*M,h=g*M,i.copy(s).addScaledVector(So,f).addScaledVector(bo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zl{constructor(e=new O(1/0,1/0,1/0),i=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(va.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(va.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=va.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let f=0,h=c.count;f<h;f++)e.isMesh===!0?e.getVertexPosition(f,va):va.fromBufferAttribute(c,f),va.applyMatrix4(e.matrixWorld),this.expandByPoint(va);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),lu.copy(s.boundingBox)),lu.applyMatrix4(e.matrixWorld),this.union(lu)}const l=e.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,va),va.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ll),cu.subVectors(this.max,Ll),Eo.subVectors(e.a,Ll),To.subVectors(e.b,Ll),Ao.subVectors(e.c,Ll),Ks.subVectors(To,Eo),Qs.subVectors(Ao,To),Sr.subVectors(Eo,Ao);let i=[0,-Ks.z,Ks.y,0,-Qs.z,Qs.y,0,-Sr.z,Sr.y,Ks.z,0,-Ks.x,Qs.z,0,-Qs.x,Sr.z,0,-Sr.x,-Ks.y,Ks.x,0,-Qs.y,Qs.x,0,-Sr.y,Sr.x,0];return!vh(i,Eo,To,Ao,cu)||(i=[1,0,0,0,1,0,0,0,1],!vh(i,Eo,To,Ao,cu))?!1:(uu.crossVectors(Ks,Qs),i=[uu.x,uu.y,uu.z],vh(i,Eo,To,Ao,cu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,va).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(va).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ps=[new O,new O,new O,new O,new O,new O,new O,new O],va=new O,lu=new Zl,Eo=new O,To=new O,Ao=new O,Ks=new O,Qs=new O,Sr=new O,Ll=new O,cu=new O,uu=new O,br=new O;function vh(r,e,i,s,l){for(let c=0,f=r.length-3;c<=f;c+=3){br.fromArray(r,c);const h=l.x*Math.abs(br.x)+l.y*Math.abs(br.y)+l.z*Math.abs(br.z),m=e.dot(br),p=i.dot(br),x=s.dot(br);if(Math.max(-Math.max(m,p,x),Math.min(m,p,x))>h)return!1}return!0}const Hn=new O,fu=new Ht;let lS=0;class ca extends Or{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lS++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=$x,this.updateRanges=[],this.gpuType=za,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)fu.fromBufferAttribute(this,i),fu.applyMatrix3(e),this.setXY(i,fu.x,fu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Hn.fromBufferAttribute(this,i),Hn.applyMatrix3(e),this.setXYZ(i,Hn.x,Hn.y,Hn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)Hn.fromBufferAttribute(this,i),Hn.applyMatrix4(e),this.setXYZ(i,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Hn.fromBufferAttribute(this,i),Hn.applyNormalMatrix(e),this.setXYZ(i,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Hn.fromBufferAttribute(this,i),Hn.transformDirection(e),this.setXYZ(i,Hn.x,Hn.y,Hn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Do(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=xi(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Do(i,this.array)),i}setX(e,i){return this.normalized&&(i=xi(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Do(i,this.array)),i}setY(e,i){return this.normalized&&(i=xi(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Do(i,this.array)),i}setZ(e,i){return this.normalized&&(i=xi(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Do(i,this.array)),i}setW(e,i){return this.normalized&&(i=xi(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=xi(i,this.array),s=xi(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=xi(i,this.array),s=xi(s,this.array),l=xi(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=xi(i,this.array),s=xi(s,this.array),l=xi(l,this.array),c=xi(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$x&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class zv extends ca{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Pv extends ca{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class An extends ca{constructor(e,i,s){super(new Float32Array(e),i,s)}}const cS=new Zl,Ul=new O,Mh=new O;class ju{constructor(e=new O,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):cS.setFromPoints(e).getCenter(s);let l=0;for(let c=0,f=e.length;c<f;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ul.subVectors(e,this.center);const i=Ul.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ul,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ul.copy(e.center).add(Mh)),this.expandByPoint(Ul.copy(e.center).sub(Mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let uS=0;const sa=new Mn,yh=new Ln,wo=new O,ki=new Zl,Ol=new Zl,jn=new O;class ii extends Or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uS++}),this.uuid=Vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ry(e)?Pv:zv)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new Rt().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return sa.makeRotationFromQuaternion(e),this.applyMatrix4(sa),this}rotateX(e){return sa.makeRotationX(e),this.applyMatrix4(sa),this}rotateY(e){return sa.makeRotationY(e),this.applyMatrix4(sa),this}rotateZ(e){return sa.makeRotationZ(e),this.applyMatrix4(sa),this}translate(e,i,s){return sa.makeTranslation(e,i,s),this.applyMatrix4(sa),this}scale(e,i,s){return sa.makeScale(e,i,s),this.applyMatrix4(sa),this}lookAt(e){return yh.lookAt(e),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const f=e[l];s.push(f.x,f.y,f.z||0)}this.setAttribute("position",new An(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&Mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];ki.setFromBufferAttribute(c),this.morphTargetsRelative?(jn.addVectors(this.boundingBox.min,ki.min),this.boundingBox.expandByPoint(jn),jn.addVectors(this.boundingBox.max,ki.max),this.boundingBox.expandByPoint(jn)):(this.boundingBox.expandByPoint(ki.min),this.boundingBox.expandByPoint(ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ju);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const s=this.boundingSphere.center;if(ki.setFromBufferAttribute(e),i)for(let c=0,f=i.length;c<f;c++){const h=i[c];Ol.setFromBufferAttribute(h),this.morphTargetsRelative?(jn.addVectors(ki.min,Ol.min),ki.expandByPoint(jn),jn.addVectors(ki.max,Ol.max),ki.expandByPoint(jn)):(ki.expandByPoint(Ol.min),ki.expandByPoint(Ol.max))}ki.getCenter(s);let l=0;for(let c=0,f=e.count;c<f;c++)jn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(jn));if(i)for(let c=0,f=i.length;c<f;c++){const h=i[c],m=this.morphTargetsRelative;for(let p=0,x=h.count;p<x;p++)jn.fromBufferAttribute(h,p),m&&(wo.fromBufferAttribute(e,p),jn.add(wo)),l=Math.max(l,s.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;let f=this.getAttribute("tangent");(f===void 0||f.count!==s.count)&&(f=new ca(new Float32Array(4*s.count),4),this.setAttribute("tangent",f));const h=[],m=[];for(let w=0;w<s.count;w++)h[w]=new O,m[w]=new O;const p=new O,x=new O,_=new O,g=new Ht,y=new Ht,A=new Ht,N=new O,b=new O;function M(w,P,Q){p.fromBufferAttribute(s,w),x.fromBufferAttribute(s,P),_.fromBufferAttribute(s,Q),g.fromBufferAttribute(c,w),y.fromBufferAttribute(c,P),A.fromBufferAttribute(c,Q),x.sub(p),_.sub(p),y.sub(g),A.sub(g);const j=1/(y.x*A.y-A.x*y.y);isFinite(j)&&(N.copy(x).multiplyScalar(A.y).addScaledVector(_,-y.y).multiplyScalar(j),b.copy(_).multiplyScalar(y.x).addScaledVector(x,-A.x).multiplyScalar(j),h[w].add(N),h[P].add(N),h[Q].add(N),m[w].add(b),m[P].add(b),m[Q].add(b))}let G=this.groups;G.length===0&&(G=[{start:0,count:e.count}]);for(let w=0,P=G.length;w<P;++w){const Q=G[w],j=Q.start,J=Q.count;for(let he=j,Me=j+J;he<Me;he+=3)M(e.getX(he+0),e.getX(he+1),e.getX(he+2))}const V=new O,C=new O,L=new O,D=new O;function I(w){L.fromBufferAttribute(l,w),D.copy(L);const P=h[w];V.copy(P),V.sub(L.multiplyScalar(L.dot(P))).normalize(),C.crossVectors(D,P);const j=C.dot(m[w])<0?-1:1;f.setXYZW(w,V.x,V.y,V.z,j)}for(let w=0,P=G.length;w<P;++w){const Q=G[w],j=Q.start,J=Q.count;for(let he=j,Me=j+J;he<Me;he+=3)I(e.getX(he+0)),I(e.getX(he+1)),I(e.getX(he+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new ca(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let g=0,y=s.count;g<y;g++)s.setXYZ(g,0,0,0);const l=new O,c=new O,f=new O,h=new O,m=new O,p=new O,x=new O,_=new O;if(e)for(let g=0,y=e.count;g<y;g+=3){const A=e.getX(g+0),N=e.getX(g+1),b=e.getX(g+2);l.fromBufferAttribute(i,A),c.fromBufferAttribute(i,N),f.fromBufferAttribute(i,b),x.subVectors(f,c),_.subVectors(l,c),x.cross(_),h.fromBufferAttribute(s,A),m.fromBufferAttribute(s,N),p.fromBufferAttribute(s,b),h.add(x),m.add(x),p.add(x),s.setXYZ(A,h.x,h.y,h.z),s.setXYZ(N,m.x,m.y,m.z),s.setXYZ(b,p.x,p.y,p.z)}else for(let g=0,y=i.count;g<y;g+=3)l.fromBufferAttribute(i,g+0),c.fromBufferAttribute(i,g+1),f.fromBufferAttribute(i,g+2),x.subVectors(f,c),_.subVectors(l,c),x.cross(_),s.setXYZ(g+0,x.x,x.y,x.z),s.setXYZ(g+1,x.x,x.y,x.z),s.setXYZ(g+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)jn.fromBufferAttribute(e,i),jn.normalize(),e.setXYZ(i,jn.x,jn.y,jn.z)}toNonIndexed(){function e(h,m){const p=h.array,x=h.itemSize,_=h.normalized,g=new p.constructor(m.length*x);let y=0,A=0;for(let N=0,b=m.length;N<b;N++){h.isInterleavedBufferAttribute?y=m[N]*h.data.stride+h.offset:y=m[N]*x;for(let M=0;M<x;M++)g[A++]=p[y++]}return new ca(g,x,_)}if(this.index===null)return Mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ii,s=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=e(m,s);i.setAttribute(h,p)}const c=this.morphAttributes;for(const h in c){const m=[],p=c[h];for(let x=0,_=p.length;x<_;x++){const g=p[x],y=e(g,s);m.push(y)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let h=0,m=f.length;h<m;h++){const p=f[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],x=[];for(let _=0,g=p.length;_<g;_++){const y=p[_];x.push(y.toJSON(e.data))}x.length>0&&(l[m]=x,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const x=l[p];this.setAttribute(p,x.clone(i))}const c=e.morphAttributes;for(const p in c){const x=[],_=c[p];for(let g=0,y=_.length;g<y;g++)x.push(_[g].clone(i));this.morphAttributes[p]=x}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let p=0,x=f.length;p<x;p++){const _=f[p];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let fS=0;class Xo extends Or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fS++}),this.uuid=Vo(),this.name="",this.type="Material",this.blending=Uo,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=Xh,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){Mt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){Mt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Uo&&(s.blending=this.blending),this.side!==ir&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==kh&&(s.blendSrc=this.blendSrc),this.blendDst!==Xh&&(s.blendDst=this.blendDst),this.blendEquation!==wr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Io&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jx&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xo&&(s.stencilFail=this.stencilFail),this.stencilZFail!==xo&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==xo&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.allowOverride===!1&&(s.allowOverride=!1),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const f=[];for(const h in c){const m=c[h];delete m.metadata,f.push(m)}return f}if(i){const c=l(e.textures),f=l(e.images);c.length>0&&(s.textures=c),f.length>0&&(s.images=f)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Ht().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ms=new O,Sh=new O,du=new O,Js=new O,bh=new O,hu=new O,Eh=new O;class Iv{constructor(e=new O,i=new O(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ms)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ms.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ms.copy(this.origin).addScaledVector(this.direction,i),ms.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Sh.copy(e).add(i).multiplyScalar(.5),du.copy(i).sub(e).normalize(),Js.copy(this.origin).sub(Sh);const c=e.distanceTo(i)*.5,f=-this.direction.dot(du),h=Js.dot(this.direction),m=-Js.dot(du),p=Js.lengthSq(),x=Math.abs(1-f*f);let _,g,y,A;if(x>0)if(_=f*m-h,g=f*h-m,A=c*x,_>=0)if(g>=-A)if(g<=A){const N=1/x;_*=N,g*=N,y=_*(_+f*g+2*h)+g*(f*_+g+2*m)+p}else g=c,_=Math.max(0,-(f*g+h)),y=-_*_+g*(g+2*m)+p;else g=-c,_=Math.max(0,-(f*g+h)),y=-_*_+g*(g+2*m)+p;else g<=-A?(_=Math.max(0,-(-f*c+h)),g=_>0?-c:Math.min(Math.max(-c,-m),c),y=-_*_+g*(g+2*m)+p):g<=A?(_=0,g=Math.min(Math.max(-c,-m),c),y=g*(g+2*m)+p):(_=Math.max(0,-(f*c+h)),g=_>0?c:Math.min(Math.max(-c,-m),c),y=-_*_+g*(g+2*m)+p);else g=f>0?-c:c,_=Math.max(0,-(f*g+h)),y=-_*_+g*(g+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Sh).addScaledVector(du,g),y}intersectSphere(e,i){ms.subVectors(e.center,this.origin);const s=ms.dot(this.direction),l=ms.dot(ms)-s*s,c=e.radius*e.radius;if(l>c)return null;const f=Math.sqrt(c-l),h=s-f,m=s+f;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,f,h,m;const p=1/this.direction.x,x=1/this.direction.y,_=1/this.direction.z,g=this.origin;return p>=0?(s=(e.min.x-g.x)*p,l=(e.max.x-g.x)*p):(s=(e.max.x-g.x)*p,l=(e.min.x-g.x)*p),x>=0?(c=(e.min.y-g.y)*x,f=(e.max.y-g.y)*x):(c=(e.max.y-g.y)*x,f=(e.min.y-g.y)*x),s>f||c>l||((c>s||isNaN(s))&&(s=c),(f<l||isNaN(l))&&(l=f),_>=0?(h=(e.min.z-g.z)*_,m=(e.max.z-g.z)*_):(h=(e.max.z-g.z)*_,m=(e.min.z-g.z)*_),s>m||h>l)||((h>s||s!==s)&&(s=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,ms)!==null}intersectTriangle(e,i,s,l,c){bh.subVectors(i,e),hu.subVectors(s,e),Eh.crossVectors(bh,hu);let f=this.direction.dot(Eh),h;if(f>0){if(l)return null;h=1}else if(f<0)h=-1,f=-f;else return null;Js.subVectors(this.origin,e);const m=h*this.direction.dot(hu.crossVectors(Js,hu));if(m<0)return null;const p=h*this.direction.dot(bh.cross(Js));if(p<0||m+p>f)return null;const x=-h*Js.dot(Eh);return x<0?null:this.at(x/f,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _i extends Xo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.combine=gv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const m_=new Mn,Er=new Iv,pu=new ju,g_=new O,mu=new O,gu=new O,xu=new O,Th=new O,_u=new O,x_=new O,vu=new O;class je extends Ln{constructor(e=new ii,i=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,f=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){_u.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const x=h[m],_=c[m];x!==0&&(Th.fromBufferAttribute(_,e),f?_u.addScaledVector(Th,x):_u.addScaledVector(Th.sub(i),x))}i.add(_u)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),pu.copy(s.boundingSphere),pu.applyMatrix4(c),Er.copy(e.ray).recast(e.near),!(pu.containsPoint(Er.origin)===!1&&(Er.intersectSphere(pu,g_)===null||Er.origin.distanceToSquared(g_)>(e.far-e.near)**2))&&(m_.copy(c).invert(),Er.copy(e.ray).applyMatrix4(m_),!(s.boundingBox!==null&&Er.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Er)))}_computeIntersections(e,i,s){let l;const c=this.geometry,f=this.material,h=c.index,m=c.attributes.position,p=c.attributes.uv,x=c.attributes.uv1,_=c.attributes.normal,g=c.groups,y=c.drawRange;if(h!==null)if(Array.isArray(f))for(let A=0,N=g.length;A<N;A++){const b=g[A],M=f[b.materialIndex],G=Math.max(b.start,y.start),V=Math.min(h.count,Math.min(b.start+b.count,y.start+y.count));for(let C=G,L=V;C<L;C+=3){const D=h.getX(C),I=h.getX(C+1),w=h.getX(C+2);l=Mu(this,M,e,s,p,x,_,D,I,w),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const A=Math.max(0,y.start),N=Math.min(h.count,y.start+y.count);for(let b=A,M=N;b<M;b+=3){const G=h.getX(b),V=h.getX(b+1),C=h.getX(b+2);l=Mu(this,f,e,s,p,x,_,G,V,C),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(f))for(let A=0,N=g.length;A<N;A++){const b=g[A],M=f[b.materialIndex],G=Math.max(b.start,y.start),V=Math.min(m.count,Math.min(b.start+b.count,y.start+y.count));for(let C=G,L=V;C<L;C+=3){const D=C,I=C+1,w=C+2;l=Mu(this,M,e,s,p,x,_,D,I,w),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const A=Math.max(0,y.start),N=Math.min(m.count,y.start+y.count);for(let b=A,M=N;b<M;b+=3){const G=b,V=b+1,C=b+2;l=Mu(this,f,e,s,p,x,_,G,V,C),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}}}function dS(r,e,i,s,l,c,f,h){let m;if(e.side===yi?m=s.intersectTriangle(f,c,l,!0,h):m=s.intersectTriangle(l,c,f,e.side===ir,h),m===null)return null;vu.copy(h),vu.applyMatrix4(r.matrixWorld);const p=i.ray.origin.distanceTo(vu);return p<i.near||p>i.far?null:{distance:p,point:vu.clone(),object:r}}function Mu(r,e,i,s,l,c,f,h,m,p){r.getVertexPosition(h,mu),r.getVertexPosition(m,gu),r.getVertexPosition(p,xu);const x=dS(r,e,i,s,mu,gu,xu,x_);if(x){const _=new O;ya.getBarycoord(x_,mu,gu,xu,_),l&&(x.uv=ya.getInterpolatedAttribute(l,h,m,p,_,new Ht)),c&&(x.uv1=ya.getInterpolatedAttribute(c,h,m,p,_,new Ht)),f&&(x.normal=ya.getInterpolatedAttribute(f,h,m,p,_,new O),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const g={a:h,b:m,c:p,normal:new O,materialIndex:0};ya.getNormal(mu,gu,xu,g.normal),x.face=g,x.barycoord=_}return x}class hS extends hi{constructor(e=null,i=1,s=1,l,c,f,h,m,p=ni,x=ni,_,g){super(null,f,h,m,p,x,l,c,_,g),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ah=new O,pS=new O,mS=new Rt;class Ar{constructor(e=new O(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Ah.subVectors(s,i).cross(pS.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(Ah),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return s===!0&&(f<0||f>1)?null:i.copy(e.start).addScaledVector(l,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||mS.getNormalMatrix(e),l=this.coplanarPoint(Ah).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Tr=new ju,gS=new Ht(.5,.5),yu=new O;class em{constructor(e=new Ar,i=new Ar,s=new Ar,l=new Ar,c=new Ar,f=new Ar){this.planes=[e,i,s,l,c,f]}set(e,i,s,l,c,f){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(f),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Pa,s=!1){const l=this.planes,c=e.elements,f=c[0],h=c[1],m=c[2],p=c[3],x=c[4],_=c[5],g=c[6],y=c[7],A=c[8],N=c[9],b=c[10],M=c[11],G=c[12],V=c[13],C=c[14],L=c[15];if(l[0].setComponents(p-f,y-x,M-A,L-G).normalize(),l[1].setComponents(p+f,y+x,M+A,L+G).normalize(),l[2].setComponents(p+h,y+_,M+N,L+V).normalize(),l[3].setComponents(p-h,y-_,M-N,L-V).normalize(),s)l[4].setComponents(m,g,b,C).normalize(),l[5].setComponents(p-m,y-g,M-b,L-C).normalize();else if(l[4].setComponents(p-m,y-g,M-b,L-C).normalize(),i===Pa)l[5].setComponents(p+m,y+g,M+b,L+C).normalize();else if(i===jl)l[5].setComponents(m,g,b,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Tr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){Tr.center.set(0,0,0);const i=gS.distanceTo(e.center);return Tr.radius=.7071067811865476+i,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(yu.x=l.normal.x>0?e.max.x:e.min.x,yu.y=l.normal.y>0?e.max.y:e.min.y,yu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(yu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Np extends Xo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const __=new Mn,Dp=new Iv,Su=new ju,bu=new O;class v_ extends Ln{constructor(e=new ii,i=new Np){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,f=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Su.copy(s.boundingSphere),Su.applyMatrix4(l),Su.radius+=c,e.ray.intersectsSphere(Su)===!1)return;__.copy(l).invert(),Dp.copy(e.ray).applyMatrix4(__);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=s.index,_=s.attributes.position;if(p!==null){const g=Math.max(0,f.start),y=Math.min(p.count,f.start+f.count);for(let A=g,N=y;A<N;A++){const b=p.getX(A);bu.fromBufferAttribute(_,b),M_(bu,b,m,l,e,i,this)}}else{const g=Math.max(0,f.start),y=Math.min(_.count,f.start+f.count);for(let A=g,N=y;A<N;A++)bu.fromBufferAttribute(_,A),M_(bu,A,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function M_(r,e,i,s,l,c,f){const h=Dp.distanceSqToPoint(r);if(h<i){const m=new O;Dp.closestPointToPoint(r,m),m.applyMatrix4(s);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(h),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:f})}}class Fv extends hi{constructor(e=[],i=Lr,s,l,c,f,h,m,p,x){super(e,i,s,l,c,f,h,m,p,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zr extends hi{constructor(e,i,s,l,c,f,h,m,p){super(e,i,s,l,c,f,h,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Go extends hi{constructor(e,i,s=Ba,l,c,f,h=ni,m=ni,p,x=Ms,_=1){if(x!==Ms&&x!==Nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:i,depth:_};super(g,l,c,f,h,m,x,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $p(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class xS extends Go{constructor(e,i=Ba,s=Lr,l,c,f=ni,h=ni,m,p=Ms){const x={width:e,height:e,depth:1},_=[x,x,x,x,x,x];super(e,e,i,s,l,c,f,h,m,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Bv extends hi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zt extends ii{constructor(e=1,i=1,s=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:f};const h=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const m=[],p=[],x=[],_=[];let g=0,y=0;A("z","y","x",-1,-1,s,i,e,f,c,0),A("z","y","x",1,-1,s,i,-e,f,c,1),A("x","z","y",1,1,e,s,i,l,f,2),A("x","z","y",1,-1,e,s,-i,l,f,3),A("x","y","z",1,-1,e,i,s,l,c,4),A("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new An(p,3)),this.setAttribute("normal",new An(x,3)),this.setAttribute("uv",new An(_,2));function A(N,b,M,G,V,C,L,D,I,w,P){const Q=C/I,j=L/w,J=C/2,he=L/2,Me=D/2,ee=I+1,H=w+1;let W=0,se=0;const we=new O;for(let Oe=0;Oe<H;Oe++){const U=Oe*j-he;for(let te=0;te<ee;te++){const ve=te*Q-J;we[N]=ve*G,we[b]=U*V,we[M]=Me,p.push(we.x,we.y,we.z),we[N]=0,we[b]=0,we[M]=D>0?1:-1,x.push(we.x,we.y,we.z),_.push(te/I),_.push(1-Oe/w),W+=1}}for(let Oe=0;Oe<w;Oe++)for(let U=0;U<I;U++){const te=g+U+ee*Oe,ve=g+U+ee*(Oe+1),Le=g+(U+1)+ee*(Oe+1),Ie=g+(U+1)+ee*Oe;m.push(te,ve,Ie),m.push(ve,Le,Ie),se+=6}h.addGroup(y,se,P),y+=se,g+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class tm extends ii{constructor(e=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const c=[],f=[],h=[],m=[],p=new O,x=new Ht;f.push(0,0,0),h.push(0,0,1),m.push(.5,.5);for(let _=0,g=3;_<=i;_++,g+=3){const y=s+_/i*l;p.x=e*Math.cos(y),p.y=e*Math.sin(y),f.push(p.x,p.y,p.z),h.push(0,0,1),x.x=(f[g]/e+1)/2,x.y=(f[g+1]/e+1)/2,m.push(x.x,x.y)}for(let _=1;_<=i;_++)c.push(_,_+1,0);this.setIndex(c),this.setAttribute("position",new An(f,3)),this.setAttribute("normal",new An(h,3)),this.setAttribute("uv",new An(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xi extends ii{constructor(e=1,i=1,s=1,l=32,c=1,f=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:f,thetaStart:h,thetaLength:m};const p=this;l=Math.floor(l),c=Math.floor(c);const x=[],_=[],g=[],y=[];let A=0;const N=[],b=s/2;let M=0;G(),f===!1&&(e>0&&V(!0),i>0&&V(!1)),this.setIndex(x),this.setAttribute("position",new An(_,3)),this.setAttribute("normal",new An(g,3)),this.setAttribute("uv",new An(y,2));function G(){const C=new O,L=new O;let D=0;const I=(i-e)/s;for(let w=0;w<=c;w++){const P=[],Q=w/c,j=Q*(i-e)+e;for(let J=0;J<=l;J++){const he=J/l,Me=he*m+h,ee=Math.sin(Me),H=Math.cos(Me);L.x=j*ee,L.y=-Q*s+b,L.z=j*H,_.push(L.x,L.y,L.z),C.set(ee,I,H).normalize(),g.push(C.x,C.y,C.z),y.push(he,1-Q),P.push(A++)}N.push(P)}for(let w=0;w<l;w++)for(let P=0;P<c;P++){const Q=N[P][w],j=N[P+1][w],J=N[P+1][w+1],he=N[P][w+1];(e>0||P!==0)&&(x.push(Q,j,he),D+=3),(i>0||P!==c-1)&&(x.push(j,J,he),D+=3)}p.addGroup(M,D,0),M+=D}function V(C){const L=A,D=new Ht,I=new O;let w=0;const P=C===!0?e:i,Q=C===!0?1:-1;for(let J=1;J<=l;J++)_.push(0,b*Q,0),g.push(0,Q,0),y.push(.5,.5),A++;const j=A;for(let J=0;J<=l;J++){const Me=J/l*m+h,ee=Math.cos(Me),H=Math.sin(Me);I.x=P*H,I.y=b*Q,I.z=P*ee,_.push(I.x,I.y,I.z),g.push(0,Q,0),D.x=ee*.5+.5,D.y=H*.5*Q+.5,y.push(D.x,D.y),A++}for(let J=0;J<l;J++){const he=L+J,Me=j+J;C===!0?x.push(Me,Me+1,he):x.push(Me+1,Me,he),w+=3}p.addGroup(M,w,C===!0?1:2),M+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Lo extends Xi{constructor(e=1,i=1,s=32,l=1,c=!1,f=0,h=Math.PI*2){super(0,e,i,s,l,c,f,h),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:s,heightSegments:l,openEnded:c,thetaStart:f,thetaLength:h}}static fromJSON(e){return new Lo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _S{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Mt("Curve: .getPoint() not implemented.")}getPointAt(e,i){const s=this.getUtoTmapping(e);return this.getPoint(s,i)}getPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return i}getSpacedPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPointAt(s/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let f=1;f<=e;f++)s=this.getPoint(f/e),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const s=this.getLengths();let l=0;const c=s.length;let f;i?f=i:f=e*s[c-1];let h=0,m=c-1,p;for(;h<=m;)if(l=Math.floor(h+(m-h)/2),p=s[l]-f,p<0)h=l+1;else if(p>0)m=l-1;else{m=l;break}if(l=m,s[l]===f)return l/(c-1);const x=s[l],g=s[l+1]-x,y=(f-x)/g;return(l+y)/(c-1)}getTangent(e,i){let l=e-1e-4,c=e+1e-4;l<0&&(l=0),c>1&&(c=1);const f=this.getPoint(l),h=this.getPoint(c),m=i||(f.isVector2?new Ht:new O);return m.copy(h).sub(f).normalize(),m}getTangentAt(e,i){const s=this.getUtoTmapping(e);return this.getTangent(s,i)}computeFrenetFrames(e,i=!1){const s=new O,l=[],c=[],f=[],h=new O,m=new Mn;for(let y=0;y<=e;y++){const A=y/e;l[y]=this.getTangentAt(A,new O)}c[0]=new O,f[0]=new O;let p=Number.MAX_VALUE;const x=Math.abs(l[0].x),_=Math.abs(l[0].y),g=Math.abs(l[0].z);x<=p&&(p=x,s.set(1,0,0)),_<=p&&(p=_,s.set(0,1,0)),g<=p&&s.set(0,0,1),h.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],h),f[0].crossVectors(l[0],c[0]);for(let y=1;y<=e;y++){if(c[y]=c[y-1].clone(),f[y]=f[y-1].clone(),h.crossVectors(l[y-1],l[y]),h.length()>Number.EPSILON){h.normalize();const A=Math.acos(It(l[y-1].dot(l[y]),-1,1));c[y].applyMatrix4(m.makeRotationAxis(h,A))}f[y].crossVectors(l[y],c[y])}if(i===!0){let y=Math.acos(It(c[0].dot(c[e]),-1,1));y/=e,l[0].dot(h.crossVectors(c[0],c[e]))>0&&(y=-y);for(let A=1;A<=e;A++)c[A].applyMatrix4(m.makeRotationAxis(l[A],y*A)),f[A].crossVectors(l[A],c[A])}return{tangents:l,normals:c,binormals:f}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function nm(){let r=0,e=0,i=0,s=0;function l(c,f,h,m){r=c,e=h,i=-3*c+3*f-2*h-m,s=2*c-2*f+h+m}return{initCatmullRom:function(c,f,h,m,p){l(f,h,p*(h-c),p*(m-f))},initNonuniformCatmullRom:function(c,f,h,m,p,x,_){let g=(f-c)/p-(h-c)/(p+x)+(h-f)/x,y=(h-f)/x-(m-f)/(x+_)+(m-h)/_;g*=x,y*=x,l(f,h,g,y)},calc:function(c){const f=c*c,h=f*c;return r+e*c+i*f+s*h}}}const y_=new O,S_=new O,wh=new nm,Rh=new nm,Ch=new nm;class vS extends _S{constructor(e=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=s,this.tension=l}getPoint(e,i=new O){const s=i,l=this.points,c=l.length,f=(c-(this.closed?0:1))*e;let h=Math.floor(f),m=f-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/c)+1)*c:m===0&&h===c-1&&(h=c-2,m=1);let p,x;this.closed||h>0?p=l[(h-1)%c]:(S_.subVectors(l[0],l[1]).add(l[0]),p=S_);const _=l[h%c],g=l[(h+1)%c];if(this.closed||h+2<c?x=l[(h+2)%c]:(y_.subVectors(l[c-1],l[c-2]).add(l[c-1]),x=y_),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let A=Math.pow(p.distanceToSquared(_),y),N=Math.pow(_.distanceToSquared(g),y),b=Math.pow(g.distanceToSquared(x),y);N<1e-4&&(N=1),A<1e-4&&(A=N),b<1e-4&&(b=N),wh.initNonuniformCatmullRom(p.x,_.x,g.x,x.x,A,N,b),Rh.initNonuniformCatmullRom(p.y,_.y,g.y,x.y,A,N,b),Ch.initNonuniformCatmullRom(p.z,_.z,g.z,x.z,A,N,b)}else this.curveType==="catmullrom"&&(wh.initCatmullRom(p.x,_.x,g.x,x.x,this.tension),Rh.initCatmullRom(p.y,_.y,g.y,x.y,this.tension),Ch.initCatmullRom(p.z,_.z,g.z,x.z,this.tension));return s.set(wh.calc(m),Rh.calc(m),Ch.calc(m)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new O().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class Dr extends ii{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,f=i/2,h=Math.floor(s),m=Math.floor(l),p=h+1,x=m+1,_=e/h,g=i/m,y=[],A=[],N=[],b=[];for(let M=0;M<x;M++){const G=M*g-f;for(let V=0;V<p;V++){const C=V*_-c;A.push(C,-G,0),N.push(0,0,1),b.push(V/h),b.push(1-M/m)}}for(let M=0;M<m;M++)for(let G=0;G<h;G++){const V=G+p*M,C=G+p*(M+1),L=G+1+p*(M+1),D=G+1+p*M;y.push(V,C,D),y.push(C,L,D)}this.setIndex(y),this.setAttribute("position",new An(A,3)),this.setAttribute("normal",new An(N,3)),this.setAttribute("uv",new An(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dr(e.width,e.height,e.widthSegments,e.heightSegments)}}class vi extends ii{constructor(e=1,i=32,s=16,l=0,c=Math.PI*2,f=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:f,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const m=Math.min(f+h,Math.PI);let p=0;const x=[],_=new O,g=new O,y=[],A=[],N=[],b=[];for(let M=0;M<=s;M++){const G=[],V=M/s,C=f+V*h,L=e*Math.cos(C),D=Math.sqrt(e*e-L*L);let I=0;M===0&&f===0?I=.5/i:M===s&&m===Math.PI&&(I=-.5/i);for(let w=0;w<=i;w++){const P=w/i,Q=l+P*c;_.x=-D*Math.cos(Q),_.y=L,_.z=D*Math.sin(Q),A.push(_.x,_.y,_.z),g.copy(_).normalize(),N.push(g.x,g.y,g.z),b.push(P+I,1-V),G.push(p++)}x.push(G)}for(let M=0;M<s;M++)for(let G=0;G<i;G++){const V=x[M][G+1],C=x[M][G],L=x[M+1][G],D=x[M+1][G+1];(M!==0||f>0)&&y.push(V,C,D),(M!==s-1||m<Math.PI)&&y.push(C,L,D)}this.setIndex(y),this.setAttribute("position",new An(A,3)),this.setAttribute("normal",new An(N,3)),this.setAttribute("uv",new An(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Vu extends ii{constructor(e=1,i=.4,s=12,l=48,c=Math.PI*2,f=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:c,thetaStart:f,thetaLength:h},s=Math.floor(s),l=Math.floor(l);const m=[],p=[],x=[],_=[],g=new O,y=new O,A=new O;for(let N=0;N<=s;N++){const b=f+N/s*h;for(let M=0;M<=l;M++){const G=M/l*c;y.x=(e+i*Math.cos(b))*Math.cos(G),y.y=(e+i*Math.cos(b))*Math.sin(G),y.z=i*Math.sin(b),p.push(y.x,y.y,y.z),g.x=e*Math.cos(G),g.y=e*Math.sin(G),A.subVectors(y,g).normalize(),x.push(A.x,A.y,A.z),_.push(M/l),_.push(N/s)}}for(let N=1;N<=s;N++)for(let b=1;b<=l;b++){const M=(l+1)*N+b-1,G=(l+1)*(N-1)+b-1,V=(l+1)*(N-1)+b,C=(l+1)*N+b;m.push(M,G,C),m.push(G,V,C)}this.setIndex(m),this.setAttribute("position",new An(p,3)),this.setAttribute("normal",new An(x,3)),this.setAttribute("uv",new An(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function Ho(r){const e={};for(const i in r){e[i]={};for(const s in r[i]){const l=r[i][s];if(b_(l))l.isRenderTargetTexture?(Mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(b_(l[0])){const c=[];for(let f=0,h=l.length;f<h;f++)c[f]=l[f].clone();e[i][s]=c}else e[i][s]=l.slice();else e[i][s]=l}}return e}function Mi(r){const e={};for(let i=0;i<r.length;i++){const s=Ho(r[i]);for(const l in s)e[l]=s[l]}return e}function b_(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function MS(r){const e=[];for(let i=0;i<r.length;i++)e.push(r[i].clone());return e}function Gv(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qt.workingColorSpace}const yS={clone:Ho,merge:Mi};var SS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ga extends Xo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=SS,this.fragmentShader=bS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ho(e.uniforms),this.uniformsGroups=MS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Ft().setHex(l.value);break;case"v2":this.uniforms[s].value=new Ht().fromArray(l.value);break;case"v3":this.uniforms[s].value=new O().fromArray(l.value);break;case"v4":this.uniforms[s].value=new Tn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new Rt().fromArray(l.value);break;case"m4":this.uniforms[s].value=new Mn().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ES extends Ga{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class St extends Xo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cp,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class TS extends Xo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=My,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class AS extends Xo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Kl extends Ln{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(e),this.intensity=i}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class wS extends Kl{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}toJSON(e){const i=super.toJSON(e);return i.object.groundColor=this.groundColor.getHex(),i}}const Nh=new Mn,E_=new O,T_=new O;class im{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=Wi,this.map=null,this.mapPass=null,this.matrix=new Mn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new em,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;E_.setFromMatrixPosition(e.matrixWorld),i.position.copy(E_),T_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(T_),i.updateMatrixWorld(),Nh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nh,i.coordinateSystem,i.reversedDepth),i.coordinateSystem===jl||i.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Eu=new O,Tu=new ko,La=new O;let Hv=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mn,this.projectionMatrix=new Mn,this.projectionMatrixInverse=new Mn,this.coordinateSystem=Pa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eu,Tu,La),La.x===1&&La.y===1&&La.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eu,Tu,La.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(Eu,Tu,La),La.x===1&&La.y===1&&La.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eu,Tu,La.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const $s=new O,A_=new Ht,w_=new Ht;class Ri extends Hv{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Bo*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(kl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){$s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($s.x,$s.y).multiplyScalar(-e/$s.z),$s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set($s.x,$s.y).multiplyScalar(-e/$s.z)}getViewSize(e,i){return this.getViewBounds(e,A_,w_),i.subVectors(w_,A_)}setViewOffset(e,i,s,l,c,f){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(kl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const m=f.fullWidth,p=f.fullHeight;c+=f.offsetX*l/m,i-=f.offsetY*s/p,l*=f.width/m,s*=f.height/p}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class RS extends im{constructor(){super(new Ri(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const i=this.camera,s=Bo*2*e.angle*this.focus,l=this.mapSize.width/this.mapSize.height*this.aspect,c=e.distance||i.far;(s!==i.fov||l!==i.aspect||c!==i.far)&&(i.fov=s,i.aspect=l,i.far=c,i.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class CS extends Kl{constructor(e,i,s=0,l=Math.PI/3,c=0,f=2){super(e,i),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.distance=s,this.angle=l,this.penumbra=c,this.decay=f,this.map=null,this.shadow=new RS}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.distance=this.distance,i.object.angle=this.angle,i.object.decay=this.decay,i.object.penumbra=this.penumbra,i.object.target=this.target.uuid,this.map&&this.map.isTexture&&(i.object.map=this.map.toJSON(e).uuid),i.object.shadow=this.shadow.toJSON(),i}}class NS extends im{constructor(){super(new Ri(90,1,.5,500)),this.isPointLightShadow=!0}}class DS extends Kl{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new NS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class am extends Hv{constructor(e=-1,i=1,s=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,f=s+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,f=c+p*this.view.width,h-=x*this.view.offsetY,m=h-x*this.view.height}this.projectionMatrix.makeOrthographic(c,f,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class LS extends im{constructor(){super(new am(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class R_ extends Kl{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new LS}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}class US extends Kl{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ro=-90,Co=1;class OS extends Ln{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ri(Ro,Co,e,i);l.layers=this.layers,this.add(l);const c=new Ri(Ro,Co,e,i);c.layers=this.layers,this.add(c);const f=new Ri(Ro,Co,e,i);f.layers=this.layers,this.add(f);const h=new Ri(Ro,Co,e,i);h.layers=this.layers,this.add(h);const m=new Ri(Ro,Co,e,i);m.layers=this.layers,this.add(m);const p=new Ri(Ro,Co,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,f,h,m]=i;for(const p of i)this.remove(p);if(e===Pa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===jl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,f,h,m,p,x]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;const N=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,c),e.setRenderTarget(s,1,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(s,2,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,3,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(s,4,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),s.texture.generateMipmaps=N,e.setRenderTarget(s,5,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,x),e.setRenderTarget(_,g,y),e.xr.enabled=A,s.texture.needsPMREMUpdate=!0}}class zS extends Ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class PS{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Mt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}const um=class um{constructor(e,i,s,l){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,s,l)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let s=0;s<4;s++)this.elements[s]=e[s+i];return this}set(e,i,s,l){const c=this.elements;return c[0]=e,c[2]=i,c[1]=s,c[3]=l,this}};um.prototype.isMatrix2=!0;let C_=um;function N_(r,e,i,s){const l=IS(s);switch(i){case Rv:return r*e;case Nv:return r*e/l.components*l.byteLength;case jp:return r*e/l.components*l.byteLength;case Ur:return r*e*2/l.components*l.byteLength;case Yp:return r*e*2/l.components*l.byteLength;case Cv:return r*e*3/l.components*l.byteLength;case Sa:return r*e*4/l.components*l.byteLength;case Zp:return r*e*4/l.components*l.byteLength;case Cu:case Nu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Du:case Lu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ep:case np:return Math.max(r,16)*Math.max(e,8)/4;case $h:case tp:return Math.max(r,8)*Math.max(e,8)/2;case ip:case ap:case rp:case op:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case sp:case Pu:case lp:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case cp:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case up:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case fp:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case dp:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case hp:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case pp:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case mp:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case gp:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case xp:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case _p:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case vp:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Mp:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case yp:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Sp:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case bp:case Ep:case Tp:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ap:case wp:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Iu:case Rp:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function IS(r){switch(r){case Wi:case Ev:return{byteLength:1,components:1};case Wl:case Tv:case vs:return{byteLength:2,components:1};case Wp:case qp:return{byteLength:2,components:4};case Ba:case Xp:case za:return{byteLength:4,components:1};case Av:case wv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vp}}));typeof window<"u"&&(window.__THREE__?Mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vv(){let r=null,e=!1,i=null,s=null;function l(c,f){i(c,f),s=r.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&r!==null&&(s=r.requestAnimationFrame(l),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function FS(r){const e=new WeakMap;function i(h,m){const p=h.array,x=h.usage,_=p.byteLength,g=r.createBuffer();r.bindBuffer(m,g),r.bufferData(m,p,x),h.onUploadCallback();let y;if(p instanceof Float32Array)y=r.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=r.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?y=r.HALF_FLOAT:y=r.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=r.SHORT;else if(p instanceof Uint32Array)y=r.UNSIGNED_INT;else if(p instanceof Int32Array)y=r.INT;else if(p instanceof Int8Array)y=r.BYTE;else if(p instanceof Uint8Array)y=r.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:_}}function s(h,m,p){const x=m.array,_=m.updateRanges;if(r.bindBuffer(p,h),_.length===0)r.bufferSubData(p,0,x);else{_.sort((y,A)=>y.start-A.start);let g=0;for(let y=1;y<_.length;y++){const A=_[g],N=_[y];N.start<=A.start+A.count+1?A.count=Math.max(A.count,N.start+N.count-A.start):(++g,_[g]=N)}_.length=g+1;for(let y=0,A=_.length;y<A;y++){const N=_[y];r.bufferSubData(p,N.start*x.BYTES_PER_ELEMENT,x,N.start,N.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(r.deleteBuffer(m.buffer),e.delete(h))}function f(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const x=e.get(h);(!x||x.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,h,m),p.version=h.version}}return{get:l,remove:c,update:f}}var BS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,GS=`#ifdef USE_ALPHAHASH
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
#endif`,HS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,VS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,XS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WS=`#ifdef USE_AOMAP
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
#endif`,qS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jS=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,YS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ZS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,KS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,QS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,JS=`#ifdef USE_IRIDESCENCE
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
#endif`,$S=`#ifdef USE_BUMPMAP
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
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ib=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ab=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,lb=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,cb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ub=`vec3 transformedNormal = objectNormal;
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
#endif`,fb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,db=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mb="gl_FragColor = linearToOutputTexel( gl_FragColor );",gb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_b=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,vb=`#ifdef USE_ENVMAP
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
#endif`,Mb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Sb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ab=`#ifdef USE_GRADIENTMAP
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
}`,wb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nb=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Db=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,Lb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ob=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Ib=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fb=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Gb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hb=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Vb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zb=`#if defined( USE_POINTS_UV )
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
#endif`,Kb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$b=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tE=`#ifdef USE_MORPHTARGETS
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
#endif`,nE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,aE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lE=`#ifdef USE_NORMALMAP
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
#endif`,cE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,mE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_E=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ME=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,SE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,EE=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,TE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,AE=`#ifdef USE_SKINNING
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
#endif`,wE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RE=`#ifdef USE_SKINNING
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
#endif`,CE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,NE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,DE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,LE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,UE=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,OE=`#ifdef USE_TRANSMISSION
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
#endif`,zE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const BE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,GE=`uniform sampler2D t2D;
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
}`,HE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WE=`#include <common>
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
}`,qE=`#if DEPTH_PACKING == 3200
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
}`,jE=`#define DISTANCE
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
}`,YE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ZE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QE=`uniform float scale;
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
}`,JE=`uniform vec3 diffuse;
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
}`,$E=`#include <common>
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
}`,eT=`uniform vec3 diffuse;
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
}`,tT=`#define LAMBERT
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
}`,nT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,iT=`#define MATCAP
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
}`,aT=`#define MATCAP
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
}`,sT=`#define NORMAL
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
}`,rT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,oT=`#define PHONG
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
}`,lT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,cT=`#define STANDARD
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
}`,uT=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,fT=`#define TOON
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
}`,dT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,hT=`uniform float size;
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
}`,pT=`uniform vec3 diffuse;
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
}`,mT=`#include <common>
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
}`,gT=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,xT=`uniform float rotation;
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
}`,_T=`uniform vec3 diffuse;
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
}`,Ut={alphahash_fragment:BS,alphahash_pars_fragment:GS,alphamap_fragment:HS,alphamap_pars_fragment:VS,alphatest_fragment:kS,alphatest_pars_fragment:XS,aomap_fragment:WS,aomap_pars_fragment:qS,batching_pars_vertex:jS,batching_vertex:YS,begin_vertex:ZS,beginnormal_vertex:KS,bsdfs:QS,iridescence_fragment:JS,bumpmap_pars_fragment:$S,clipping_planes_fragment:eb,clipping_planes_pars_fragment:tb,clipping_planes_pars_vertex:nb,clipping_planes_vertex:ib,color_fragment:ab,color_pars_fragment:sb,color_pars_vertex:rb,color_vertex:ob,common:lb,cube_uv_reflection_fragment:cb,defaultnormal_vertex:ub,displacementmap_pars_vertex:fb,displacementmap_vertex:db,emissivemap_fragment:hb,emissivemap_pars_fragment:pb,colorspace_fragment:mb,colorspace_pars_fragment:gb,envmap_fragment:xb,envmap_common_pars_fragment:_b,envmap_pars_fragment:vb,envmap_pars_vertex:Mb,envmap_physical_pars_fragment:Db,envmap_vertex:yb,fog_vertex:Sb,fog_pars_vertex:bb,fog_fragment:Eb,fog_pars_fragment:Tb,gradientmap_pars_fragment:Ab,lightmap_pars_fragment:wb,lights_lambert_fragment:Rb,lights_lambert_pars_fragment:Cb,lights_pars_begin:Nb,lights_toon_fragment:Lb,lights_toon_pars_fragment:Ub,lights_phong_fragment:Ob,lights_phong_pars_fragment:zb,lights_physical_fragment:Pb,lights_physical_pars_fragment:Ib,lights_fragment_begin:Fb,lights_fragment_maps:Bb,lights_fragment_end:Gb,lightprobes_pars_fragment:Hb,logdepthbuf_fragment:Vb,logdepthbuf_pars_fragment:kb,logdepthbuf_pars_vertex:Xb,logdepthbuf_vertex:Wb,map_fragment:qb,map_pars_fragment:jb,map_particle_fragment:Yb,map_particle_pars_fragment:Zb,metalnessmap_fragment:Kb,metalnessmap_pars_fragment:Qb,morphinstance_vertex:Jb,morphcolor_vertex:$b,morphnormal_vertex:eE,morphtarget_pars_vertex:tE,morphtarget_vertex:nE,normal_fragment_begin:iE,normal_fragment_maps:aE,normal_pars_fragment:sE,normal_pars_vertex:rE,normal_vertex:oE,normalmap_pars_fragment:lE,clearcoat_normal_fragment_begin:cE,clearcoat_normal_fragment_maps:uE,clearcoat_pars_fragment:fE,iridescence_pars_fragment:dE,opaque_fragment:hE,packing:pE,premultiplied_alpha_fragment:mE,project_vertex:gE,dithering_fragment:xE,dithering_pars_fragment:_E,roughnessmap_fragment:vE,roughnessmap_pars_fragment:ME,shadowmap_pars_fragment:yE,shadowmap_pars_vertex:SE,shadowmap_vertex:bE,shadowmask_pars_fragment:EE,skinbase_vertex:TE,skinning_pars_vertex:AE,skinning_vertex:wE,skinnormal_vertex:RE,specularmap_fragment:CE,specularmap_pars_fragment:NE,tonemapping_fragment:DE,tonemapping_pars_fragment:LE,transmission_fragment:UE,transmission_pars_fragment:OE,uv_pars_fragment:zE,uv_pars_vertex:PE,uv_vertex:IE,worldpos_vertex:FE,background_vert:BE,background_frag:GE,backgroundCube_vert:HE,backgroundCube_frag:VE,cube_vert:kE,cube_frag:XE,depth_vert:WE,depth_frag:qE,distance_vert:jE,distance_frag:YE,equirect_vert:ZE,equirect_frag:KE,linedashed_vert:QE,linedashed_frag:JE,meshbasic_vert:$E,meshbasic_frag:eT,meshlambert_vert:tT,meshlambert_frag:nT,meshmatcap_vert:iT,meshmatcap_frag:aT,meshnormal_vert:sT,meshnormal_frag:rT,meshphong_vert:oT,meshphong_frag:lT,meshphysical_vert:cT,meshphysical_frag:uT,meshtoon_vert:fT,meshtoon_frag:dT,points_vert:hT,points_frag:pT,shadow_vert:mT,shadow_frag:gT,sprite_vert:xT,sprite_frag:_T},Je={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new O},probesMax:{value:new O},probesResolution:{value:new O}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},Oa={basic:{uniforms:Mi([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:Mi([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:Mi([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:Mi([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:Mi([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:Mi([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:Mi([Je.points,Je.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:Mi([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:Mi([Je.common,Je.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:Mi([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:Mi([Je.sprite,Je.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distance:{uniforms:Mi([Je.common,Je.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distance_vert,fragmentShader:Ut.distance_frag},shadow:{uniforms:Mi([Je.lights,Je.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};Oa.physical={uniforms:Mi([Oa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};const Au={r:0,b:0,g:0},vT=new Mn,kv=new Rt;kv.set(-1,0,0,0,1,0,0,0,1);function MT(r,e,i,s,l,c){const f=new Ft(0);let h=l===!0?0:1,m,p,x=null,_=0,g=null;function y(G){let V=G.isScene===!0?G.background:null;if(V&&V.isTexture){const C=G.backgroundBlurriness>0;V=e.get(V,C)}return V}function A(G){let V=!1;const C=y(G);C===null?b(f,h):C&&C.isColor&&(b(C,1),V=!0);const L=r.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,c):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(r.autoClear||V)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function N(G,V){const C=y(V);C&&(C.isCubeTexture||C.mapping===qu)?(p===void 0&&(p=new je(new zt(1,1,1),new Ga({name:"BackgroundCubeMaterial",uniforms:Ho(Oa.backgroundCube.uniforms),vertexShader:Oa.backgroundCube.vertexShader,fragmentShader:Oa.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(L,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=C,p.material.uniforms.backgroundBlurriness.value=V.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=V.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(vT.makeRotationFromEuler(V.backgroundRotation)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(kv),p.material.toneMapped=qt.getTransfer(C.colorSpace)!==rn,(x!==C||_!==C.version||g!==r.toneMapping)&&(p.material.needsUpdate=!0,x=C,_=C.version,g=r.toneMapping),p.layers.enableAll(),G.unshift(p,p.geometry,p.material,0,0,null)):C&&C.isTexture&&(m===void 0&&(m=new je(new Dr(2,2),new Ga({name:"BackgroundMaterial",uniforms:Ho(Oa.background.uniforms),vertexShader:Oa.background.vertexShader,fragmentShader:Oa.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=C,m.material.uniforms.backgroundIntensity.value=V.backgroundIntensity,m.material.toneMapped=qt.getTransfer(C.colorSpace)!==rn,C.matrixAutoUpdate===!0&&C.updateMatrix(),m.material.uniforms.uvTransform.value.copy(C.matrix),(x!==C||_!==C.version||g!==r.toneMapping)&&(m.material.needsUpdate=!0,x=C,_=C.version,g=r.toneMapping),m.layers.enableAll(),G.unshift(m,m.geometry,m.material,0,0,null))}function b(G,V){G.getRGB(Au,Gv(r)),i.buffers.color.setClear(Au.r,Au.g,Au.b,V,c)}function M(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return f},setClearColor:function(G,V=1){f.set(G),h=V,b(f,h)},getClearAlpha:function(){return h},setClearAlpha:function(G){h=G,b(f,h)},render:A,addToRenderList:N,dispose:M}}function yT(r,e){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=g(null);let c=l,f=!1;function h(j,J,he,Me,ee){let H=!1;const W=_(j,Me,he,J);c!==W&&(c=W,p(c.object)),H=y(j,Me,he,ee),H&&A(j,Me,he,ee),ee!==null&&e.update(ee,r.ELEMENT_ARRAY_BUFFER),(H||f)&&(f=!1,C(j,J,he,Me),ee!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function m(){return r.createVertexArray()}function p(j){return r.bindVertexArray(j)}function x(j){return r.deleteVertexArray(j)}function _(j,J,he,Me){const ee=Me.wireframe===!0;let H=s[J.id];H===void 0&&(H={},s[J.id]=H);const W=j.isInstancedMesh===!0?j.id:0;let se=H[W];se===void 0&&(se={},H[W]=se);let we=se[he.id];we===void 0&&(we={},se[he.id]=we);let Oe=we[ee];return Oe===void 0&&(Oe=g(m()),we[ee]=Oe),Oe}function g(j){const J=[],he=[],Me=[];for(let ee=0;ee<i;ee++)J[ee]=0,he[ee]=0,Me[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:he,attributeDivisors:Me,object:j,attributes:{},index:null}}function y(j,J,he,Me){const ee=c.attributes,H=J.attributes;let W=0;const se=he.getAttributes();for(const we in se)if(se[we].location>=0){const U=ee[we];let te=H[we];if(te===void 0&&(we==="instanceMatrix"&&j.instanceMatrix&&(te=j.instanceMatrix),we==="instanceColor"&&j.instanceColor&&(te=j.instanceColor)),U===void 0||U.attribute!==te||te&&U.data!==te.data)return!0;W++}return c.attributesNum!==W||c.index!==Me}function A(j,J,he,Me){const ee={},H=J.attributes;let W=0;const se=he.getAttributes();for(const we in se)if(se[we].location>=0){let U=H[we];U===void 0&&(we==="instanceMatrix"&&j.instanceMatrix&&(U=j.instanceMatrix),we==="instanceColor"&&j.instanceColor&&(U=j.instanceColor));const te={};te.attribute=U,U&&U.data&&(te.data=U.data),ee[we]=te,W++}c.attributes=ee,c.attributesNum=W,c.index=Me}function N(){const j=c.newAttributes;for(let J=0,he=j.length;J<he;J++)j[J]=0}function b(j){M(j,0)}function M(j,J){const he=c.newAttributes,Me=c.enabledAttributes,ee=c.attributeDivisors;he[j]=1,Me[j]===0&&(r.enableVertexAttribArray(j),Me[j]=1),ee[j]!==J&&(r.vertexAttribDivisor(j,J),ee[j]=J)}function G(){const j=c.newAttributes,J=c.enabledAttributes;for(let he=0,Me=J.length;he<Me;he++)J[he]!==j[he]&&(r.disableVertexAttribArray(he),J[he]=0)}function V(j,J,he,Me,ee,H,W){W===!0?r.vertexAttribIPointer(j,J,he,ee,H):r.vertexAttribPointer(j,J,he,Me,ee,H)}function C(j,J,he,Me){N();const ee=Me.attributes,H=he.getAttributes(),W=J.defaultAttributeValues;for(const se in H){const we=H[se];if(we.location>=0){let Oe=ee[se];if(Oe===void 0&&(se==="instanceMatrix"&&j.instanceMatrix&&(Oe=j.instanceMatrix),se==="instanceColor"&&j.instanceColor&&(Oe=j.instanceColor)),Oe!==void 0){const U=Oe.normalized,te=Oe.itemSize,ve=e.get(Oe);if(ve===void 0)continue;const Le=ve.buffer,Ie=ve.type,re=ve.bytesPerElement,Ne=Ie===r.INT||Ie===r.UNSIGNED_INT||Oe.gpuType===Xp;if(Oe.isInterleavedBufferAttribute){const Ue=Oe.data,et=Ue.stride,xt=Oe.offset;if(Ue.isInstancedInterleavedBuffer){for(let ut=0;ut<we.locationSize;ut++)M(we.location+ut,Ue.meshPerAttribute);j.isInstancedMesh!==!0&&Me._maxInstanceCount===void 0&&(Me._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let ut=0;ut<we.locationSize;ut++)b(we.location+ut);r.bindBuffer(r.ARRAY_BUFFER,Le);for(let ut=0;ut<we.locationSize;ut++)V(we.location+ut,te/we.locationSize,Ie,U,et*re,(xt+te/we.locationSize*ut)*re,Ne)}else{if(Oe.isInstancedBufferAttribute){for(let Ue=0;Ue<we.locationSize;Ue++)M(we.location+Ue,Oe.meshPerAttribute);j.isInstancedMesh!==!0&&Me._maxInstanceCount===void 0&&(Me._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let Ue=0;Ue<we.locationSize;Ue++)b(we.location+Ue);r.bindBuffer(r.ARRAY_BUFFER,Le);for(let Ue=0;Ue<we.locationSize;Ue++)V(we.location+Ue,te/we.locationSize,Ie,U,te*re,te/we.locationSize*Ue*re,Ne)}}else if(W!==void 0){const U=W[se];if(U!==void 0)switch(U.length){case 2:r.vertexAttrib2fv(we.location,U);break;case 3:r.vertexAttrib3fv(we.location,U);break;case 4:r.vertexAttrib4fv(we.location,U);break;default:r.vertexAttrib1fv(we.location,U)}}}}G()}function L(){P();for(const j in s){const J=s[j];for(const he in J){const Me=J[he];for(const ee in Me){const H=Me[ee];for(const W in H)x(H[W].object),delete H[W];delete Me[ee]}}delete s[j]}}function D(j){if(s[j.id]===void 0)return;const J=s[j.id];for(const he in J){const Me=J[he];for(const ee in Me){const H=Me[ee];for(const W in H)x(H[W].object),delete H[W];delete Me[ee]}}delete s[j.id]}function I(j){for(const J in s){const he=s[J];for(const Me in he){const ee=he[Me];if(ee[j.id]===void 0)continue;const H=ee[j.id];for(const W in H)x(H[W].object),delete H[W];delete ee[j.id]}}}function w(j){for(const J in s){const he=s[J],Me=j.isInstancedMesh===!0?j.id:0,ee=he[Me];if(ee!==void 0){for(const H in ee){const W=ee[H];for(const se in W)x(W[se].object),delete W[se];delete ee[H]}delete he[Me],Object.keys(he).length===0&&delete s[J]}}}function P(){Q(),f=!0,c!==l&&(c=l,p(c.object))}function Q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:P,resetDefaultState:Q,dispose:L,releaseStatesOfGeometry:D,releaseStatesOfObject:w,releaseStatesOfProgram:I,initAttributes:N,enableAttribute:b,disableUnusedAttributes:G}}function ST(r,e,i){let s;function l(m){s=m}function c(m,p){r.drawArrays(s,m,p),i.update(p,s,1)}function f(m,p,x){x!==0&&(r.drawArraysInstanced(s,m,p,x),i.update(p,s,x))}function h(m,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,p,0,x);let g=0;for(let y=0;y<x;y++)g+=p[y];i.update(g,s,1)}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=h}function bT(r,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");l=r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(I){return!(I!==Sa&&s.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(I){const w=I===vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Wi&&s.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==za&&!w)}function m(I){if(I==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const x=m(p);x!==p&&(Mt("WebGLRenderer:",p,"not supported, using",x,"instead."),p=x);const _=i.logarithmicDepthBuffer===!0,g=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&g===!1&&Mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const y=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),A=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=r.getParameter(r.MAX_TEXTURE_SIZE),b=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),M=r.getParameter(r.MAX_VERTEX_ATTRIBS),G=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),V=r.getParameter(r.MAX_VARYING_VECTORS),C=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),L=r.getParameter(r.MAX_SAMPLES),D=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:f,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:A,maxTextureSize:N,maxCubemapSize:b,maxAttributes:M,maxVertexUniforms:G,maxVaryings:V,maxFragmentUniforms:C,maxSamples:L,samples:D}}function ET(r){const e=this;let i=null,s=0,l=!1,c=!1;const f=new Ar,h=new Rt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){const y=_.length!==0||g||s!==0||l;return l=g,s=_.length,y},this.beginShadows=function(){c=!0,x(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,g){i=x(_,g,0)},this.setState=function(_,g,y){const A=_.clippingPlanes,N=_.clipIntersection,b=_.clipShadows,M=r.get(_);if(!l||A===null||A.length===0||c&&!b)c?x(null):p();else{const G=c?0:s,V=G*4;let C=M.clippingState||null;m.value=C,C=x(A,g,V,y);for(let L=0;L!==V;++L)C[L]=i[L];M.clippingState=C,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=G}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function x(_,g,y,A){const N=_!==null?_.length:0;let b=null;if(N!==0){if(b=m.value,A!==!0||b===null){const M=y+N*4,G=g.matrixWorldInverse;h.getNormalMatrix(G),(b===null||b.length<M)&&(b=new Float32Array(M));for(let V=0,C=y;V!==N;++V,C+=4)f.copy(_[V]).applyMatrix4(G,h),f.normal.toArray(b,C),b[C+3]=f.constant}m.value=b,m.needsUpdate=!0}return e.numPlanes=N,e.numIntersection=0,b}}const nr=4,D_=[.125,.215,.35,.446,.526,.582],Rr=20,TT=256,zl=new am,L_=new Ft;let Dh=null,Lh=0,Uh=0,Oh=!1;const AT=new O;class U_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,s=.1,l=100,c={}){const{size:f=256,position:h=AT}=c;Dh=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,l,m,h),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=P_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Dh,Lh,Uh),this._renderer.xr.enabled=Oh,e.scissorTest=!1,No(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Lr||e.mapping===Fo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dh=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:di,minFilter:di,generateMipmaps:!1,type:vs,format:Sa,colorSpace:Fu,depthBuffer:!1},l=O_(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=O_(e,i,s);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=wT(c)),this._blurMaterial=CT(c,e,i),this._ggxMaterial=RT(c,e,i)}return l}_compileMaterial(e){const i=new je(new ii,e);this._renderer.compile(i,zl)}_sceneToCubeUV(e,i,s,l,c){const m=new Ri(90,1,i,s),p=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,y=_.toneMapping;_.getClearColor(L_),_.toneMapping=Ia,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(l),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new je(new zt,new _i({name:"PMREM.Background",side:yi,depthWrite:!1,depthTest:!1})));const N=this._backgroundBox,b=N.material;let M=!1;const G=e.background;G?G.isColor&&(b.color.copy(G),e.background=null,M=!0):(b.color.copy(L_),M=!0);for(let V=0;V<6;V++){const C=V%3;C===0?(m.up.set(0,p[V],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+x[V],c.y,c.z)):C===1?(m.up.set(0,0,p[V]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+x[V],c.z)):(m.up.set(0,p[V],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+x[V]));const L=this._cubeSize;No(l,C*L,V>2?L:0,L,L),_.setRenderTarget(l),M&&_.render(N,m),_.render(e,m)}_.toneMapping=y,_.autoClear=g,e.background=G}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Lr||e.mapping===Fo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=P_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=z_());const c=l?this._cubemapMaterial:this._equirectMaterial,f=this._lodMeshes[0];f.material=c;const h=c.uniforms;h.envMap.value=e;const m=this._cubeSize;No(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(f,zl)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(e,c-1,c);i.autoClear=s}_applyGGXFilter(e,i,s){const l=this._renderer,c=this._pingPongRenderTarget,f=this._ggxMaterial,h=this._lodMeshes[s];h.material=f;const m=f.uniforms,p=s/(this._lodMeshes.length-1),x=i/(this._lodMeshes.length-1),_=Math.sqrt(p*p-x*x),g=0+p*1.25,y=_*g,{_lodMax:A}=this,N=this._sizeLods[s],b=3*N*(s>A-nr?s-A+nr:0),M=4*(this._cubeSize-N);m.envMap.value=e.texture,m.roughness.value=y,m.mipInt.value=A-i,No(c,b,M,3*N,2*N),l.setRenderTarget(c),l.render(h,zl),m.envMap.value=c.texture,m.roughness.value=0,m.mipInt.value=A-s,No(e,b,M,3*N,2*N),l.setRenderTarget(e),l.render(h,zl)}_blur(e,i,s,l,c){const f=this._pingPongRenderTarget;this._halfBlur(e,f,i,s,l,"latitudinal",c),this._halfBlur(f,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,f,h){const m=this._renderer,p=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&jt("blur direction must be either latitudinal or longitudinal!");const x=3,_=this._lodMeshes[l];_.material=p;const g=p.uniforms,y=this._sizeLods[s]-1,A=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*Rr-1),N=c/A,b=isFinite(c)?1+Math.floor(x*N):Rr;b>Rr&&Mt(`sigmaRadians, ${c}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${Rr}`);const M=[];let G=0;for(let I=0;I<Rr;++I){const w=I/N,P=Math.exp(-w*w/2);M.push(P),I===0?G+=P:I<b&&(G+=2*P)}for(let I=0;I<M.length;I++)M[I]=M[I]/G;g.envMap.value=e.texture,g.samples.value=b,g.weights.value=M,g.latitudinal.value=f==="latitudinal",h&&(g.poleAxis.value=h);const{_lodMax:V}=this;g.dTheta.value=A,g.mipInt.value=V-s;const C=this._sizeLods[l],L=3*C*(l>V-nr?l-V+nr:0),D=4*(this._cubeSize-C);No(i,L,D,3*C,2*C),m.setRenderTarget(i),m.render(_,zl)}}function wT(r){const e=[],i=[],s=[];let l=r;const c=r-nr+1+D_.length;for(let f=0;f<c;f++){const h=Math.pow(2,l);e.push(h);let m=1/h;f>r-nr?m=D_[f-r+nr-1]:f===0&&(m=0),i.push(m);const p=1/(h-2),x=-p,_=1+p,g=[x,x,_,x,_,_,x,x,_,_,x,_],y=6,A=6,N=3,b=2,M=1,G=new Float32Array(N*A*y),V=new Float32Array(b*A*y),C=new Float32Array(M*A*y);for(let D=0;D<y;D++){const I=D%3*2/3-1,w=D>2?0:-1,P=[I,w,0,I+2/3,w,0,I+2/3,w+1,0,I,w,0,I+2/3,w+1,0,I,w+1,0];G.set(P,N*A*D),V.set(g,b*A*D);const Q=[D,D,D,D,D,D];C.set(Q,M*A*D)}const L=new ii;L.setAttribute("position",new ca(G,N)),L.setAttribute("uv",new ca(V,b)),L.setAttribute("faceIndex",new ca(C,M)),s.push(new je(L,null)),l>nr&&l--}return{lodMeshes:s,sizeLods:e,sigmas:i}}function O_(r,e,i){const s=new Fa(r,e,i);return s.texture.mapping=qu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function No(r,e,i,s,l){r.viewport.set(e,i,s,l),r.scissor.set(e,i,s,l)}function RT(r,e,i){return new Ga({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:TT,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Yu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function CT(r,e,i){const s=new Float32Array(Rr),l=new O(0,1,0);return new Ga({name:"SphericalGaussianBlur",defines:{n:Rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function z_(){return new Ga({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function P_(){return new Ga({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function Yu(){return`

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
	`}class Xv extends Fa{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Fv(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new zt(5,5,5),c=new Ga({name:"CubemapFromEquirect",uniforms:Ho(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:yi,blending:xs});c.uniforms.tEquirect.value=i;const f=new je(l,c),h=i.minFilter;return i.minFilter===Cr&&(i.minFilter=di),new OS(1,10,this).update(e,f),i.minFilter=h,f.geometry.dispose(),f.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(i,s,l);e.setRenderTarget(c)}}function NT(r){let e=new WeakMap,i=new WeakMap,s=null;function l(g,y=!1){return g==null?null:y?f(g):c(g)}function c(g){if(g&&g.isTexture){const y=g.mapping;if(y===nh||y===ih)if(e.has(g)){const A=e.get(g).texture;return h(A,g.mapping)}else{const A=g.image;if(A&&A.height>0){const N=new Xv(A.height);return N.fromEquirectangularTexture(r,g),e.set(g,N),g.addEventListener("dispose",p),h(N.texture,g.mapping)}else return null}}return g}function f(g){if(g&&g.isTexture){const y=g.mapping,A=y===nh||y===ih,N=y===Lr||y===Fo;if(A||N){let b=i.get(g);const M=b!==void 0?b.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==M)return s===null&&(s=new U_(r)),b=A?s.fromEquirectangular(g,b):s.fromCubemap(g,b),b.texture.pmremVersion=g.pmremVersion,i.set(g,b),b.texture;if(b!==void 0)return b.texture;{const G=g.image;return A&&G&&G.height>0||N&&G&&m(G)?(s===null&&(s=new U_(r)),b=A?s.fromEquirectangular(g):s.fromCubemap(g),b.texture.pmremVersion=g.pmremVersion,i.set(g,b),g.addEventListener("dispose",x),b.texture):null}}}return g}function h(g,y){return y===nh?g.mapping=Lr:y===ih&&(g.mapping=Fo),g}function m(g){let y=0;const A=6;for(let N=0;N<A;N++)g[N]!==void 0&&y++;return y===A}function p(g){const y=g.target;y.removeEventListener("dispose",p);const A=e.get(y);A!==void 0&&(e.delete(y),A.dispose())}function x(g){const y=g.target;y.removeEventListener("dispose",x);const A=i.get(y);A!==void 0&&(i.delete(y),A.dispose())}function _(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:_}}function DT(r){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=r.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Oo("WebGLRenderer: "+s+" extension not supported."),l}}}function LT(r,e,i,s){const l={},c=new WeakMap;function f(_){const g=_.target;g.index!==null&&e.remove(g.index);for(const A in g.attributes)e.remove(g.attributes[A]);g.removeEventListener("dispose",f),delete l[g.id];const y=c.get(g);y&&(e.remove(y),c.delete(g)),s.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function h(_,g){return l[g.id]===!0||(g.addEventListener("dispose",f),l[g.id]=!0,i.memory.geometries++),g}function m(_){const g=_.attributes;for(const y in g)e.update(g[y],r.ARRAY_BUFFER)}function p(_){const g=[],y=_.index,A=_.attributes.position;let N=0;if(A===void 0)return;if(y!==null){const G=y.array;N=y.version;for(let V=0,C=G.length;V<C;V+=3){const L=G[V+0],D=G[V+1],I=G[V+2];g.push(L,D,D,I,I,L)}}else{const G=A.array;N=A.version;for(let V=0,C=G.length/3-1;V<C;V+=3){const L=V+0,D=V+1,I=V+2;g.push(L,D,D,I,I,L)}}const b=new(A.count>=65535?Pv:zv)(g,1);b.version=N;const M=c.get(_);M&&e.remove(M),c.set(_,b)}function x(_){const g=c.get(_);if(g){const y=_.index;y!==null&&g.version<y.version&&p(_)}else p(_);return c.get(_)}return{get:h,update:m,getWireframeAttribute:x}}function UT(r,e,i){let s;function l(_){s=_}let c,f;function h(_){c=_.type,f=_.bytesPerElement}function m(_,g){r.drawElements(s,g,c,_*f),i.update(g,s,1)}function p(_,g,y){y!==0&&(r.drawElementsInstanced(s,g,c,_*f,y),i.update(g,s,y))}function x(_,g,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,g,0,c,_,0,y);let N=0;for(let b=0;b<y;b++)N+=g[b];i.update(N,s,1)}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=x}function OT(r){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,f,h){switch(i.calls++,f){case r.TRIANGLES:i.triangles+=h*(c/3);break;case r.LINES:i.lines+=h*(c/2);break;case r.LINE_STRIP:i.lines+=h*(c-1);break;case r.LINE_LOOP:i.lines+=h*c;break;case r.POINTS:i.points+=h*c;break;default:jt("WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function zT(r,e,i){const s=new WeakMap,l=new Tn;function c(f,h,m){const p=f.morphTargetInfluences,x=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=x!==void 0?x.length:0;let g=s.get(h);if(g===void 0||g.count!==_){let Q=function(){w.dispose(),s.delete(h),h.removeEventListener("dispose",Q)};var y=Q;g!==void 0&&g.texture.dispose();const A=h.morphAttributes.position!==void 0,N=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],G=h.morphAttributes.normal||[],V=h.morphAttributes.color||[];let C=0;A===!0&&(C=1),N===!0&&(C=2),b===!0&&(C=3);let L=h.attributes.position.count*C,D=1;L>e.maxTextureSize&&(D=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const I=new Float32Array(L*D*4*_),w=new Lv(I,L,D,_);w.type=za,w.needsUpdate=!0;const P=C*4;for(let j=0;j<_;j++){const J=M[j],he=G[j],Me=V[j],ee=L*D*4*j;for(let H=0;H<J.count;H++){const W=H*P;A===!0&&(l.fromBufferAttribute(J,H),I[ee+W+0]=l.x,I[ee+W+1]=l.y,I[ee+W+2]=l.z,I[ee+W+3]=0),N===!0&&(l.fromBufferAttribute(he,H),I[ee+W+4]=l.x,I[ee+W+5]=l.y,I[ee+W+6]=l.z,I[ee+W+7]=0),b===!0&&(l.fromBufferAttribute(Me,H),I[ee+W+8]=l.x,I[ee+W+9]=l.y,I[ee+W+10]=l.z,I[ee+W+11]=Me.itemSize===4?l.w:1)}}g={count:_,texture:w,size:new Ht(L,D)},s.set(h,g),h.addEventListener("dispose",Q)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)m.getUniforms().setValue(r,"morphTexture",f.morphTexture,i);else{let A=0;for(let b=0;b<p.length;b++)A+=p[b];const N=h.morphTargetsRelative?1:1-A;m.getUniforms().setValue(r,"morphTargetBaseInfluence",N),m.getUniforms().setValue(r,"morphTargetInfluences",p)}m.getUniforms().setValue(r,"morphTargetsTexture",g.texture,i),m.getUniforms().setValue(r,"morphTargetsTextureSize",g.size)}return{update:c}}function PT(r,e,i,s,l){let c=new WeakMap;function f(p){const x=l.render.frame,_=p.geometry,g=e.get(p,_);if(c.get(g)!==x&&(e.update(g),c.set(g,x)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),c.get(p)!==x&&(i.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,r.ARRAY_BUFFER),c.set(p,x))),p.isSkinnedMesh){const y=p.skeleton;c.get(y)!==x&&(y.update(),c.set(y,x))}return g}function h(){c=new WeakMap}function m(p){const x=p.target;x.removeEventListener("dispose",m),s.releaseStatesOfObject(x),i.remove(x.instanceMatrix),x.instanceColor!==null&&i.remove(x.instanceColor)}return{update:f,dispose:h}}const IT={[xv]:"LINEAR_TONE_MAPPING",[_v]:"REINHARD_TONE_MAPPING",[vv]:"CINEON_TONE_MAPPING",[kp]:"ACES_FILMIC_TONE_MAPPING",[yv]:"AGX_TONE_MAPPING",[Sv]:"NEUTRAL_TONE_MAPPING",[Mv]:"CUSTOM_TONE_MAPPING"};function FT(r,e,i,s,l,c){const f=new Fa(e,i,{type:r,depthBuffer:l,stencilBuffer:c,samples:s?4:0,depthTexture:l?new Go(e,i):void 0}),h=new Fa(e,i,{type:vs,depthBuffer:!1,stencilBuffer:!1}),m=new ii;m.setAttribute("position",new An([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new An([0,2,0,0,2,0],2));const p=new ES({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),x=new je(m,p),_=new am(-1,1,1,-1,0,1);let g=null,y=null,A=!1,N,b=null,M=[],G=!1;this.setSize=function(V,C){f.setSize(V,C),h.setSize(V,C);for(let L=0;L<M.length;L++){const D=M[L];D.setSize&&D.setSize(V,C)}},this.setEffects=function(V){M=V,G=M.length>0&&M[0].isRenderPass===!0;const C=f.width,L=f.height;for(let D=0;D<M.length;D++){const I=M[D];I.setSize&&I.setSize(C,L)}},this.begin=function(V,C){if(A||V.toneMapping===Ia&&M.length===0)return!1;if(b=C,C!==null){const L=C.width,D=C.height;(f.width!==L||f.height!==D)&&this.setSize(L,D)}return G===!1&&V.setRenderTarget(f),N=V.toneMapping,V.toneMapping=Ia,!0},this.hasRenderPass=function(){return G},this.end=function(V,C){V.toneMapping=N,A=!0;let L=f,D=h;for(let I=0;I<M.length;I++){const w=M[I];if(w.enabled!==!1&&(w.render(V,D,L,C),w.needsSwap!==!1)){const P=L;L=D,D=P}}if(g!==V.outputColorSpace||y!==V.toneMapping){g=V.outputColorSpace,y=V.toneMapping,p.defines={},qt.getTransfer(g)===rn&&(p.defines.SRGB_TRANSFER="");const I=IT[y];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=L.texture,V.setRenderTarget(b),V.render(x,_),b=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){f.depthTexture&&f.depthTexture.dispose(),f.dispose(),h.dispose(),m.dispose(),p.dispose()}}const Wv=new hi,Lp=new Go(1,1),qv=new Lv,jv=new $y,Yv=new Fv,I_=[],F_=[],B_=new Float32Array(16),G_=new Float32Array(9),H_=new Float32Array(4);function Wo(r,e,i){const s=r[0];if(s<=0||s>0)return r;const l=e*i;let c=I_[l];if(c===void 0&&(c=new Float32Array(l),I_[l]=c),e!==0){s.toArray(c,0);for(let f=1,h=0;f!==e;++f)h+=i,r[f].toArray(c,h)}return c}function kn(r,e){if(r.length!==e.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==e[i])return!1;return!0}function Xn(r,e){for(let i=0,s=e.length;i<s;i++)r[i]=e[i]}function Zu(r,e){let i=F_[e];i===void 0&&(i=new Int32Array(e),F_[e]=i);for(let s=0;s!==e;++s)i[s]=r.allocateTextureUnit();return i}function BT(r,e){const i=this.cache;i[0]!==e&&(r.uniform1f(this.addr,e),i[0]=e)}function GT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(kn(i,e))return;r.uniform2fv(this.addr,e),Xn(i,e)}}function HT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(kn(i,e))return;r.uniform3fv(this.addr,e),Xn(i,e)}}function VT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(kn(i,e))return;r.uniform4fv(this.addr,e),Xn(i,e)}}function kT(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(kn(i,e))return;r.uniformMatrix2fv(this.addr,!1,e),Xn(i,e)}else{if(kn(i,s))return;H_.set(s),r.uniformMatrix2fv(this.addr,!1,H_),Xn(i,s)}}function XT(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(kn(i,e))return;r.uniformMatrix3fv(this.addr,!1,e),Xn(i,e)}else{if(kn(i,s))return;G_.set(s),r.uniformMatrix3fv(this.addr,!1,G_),Xn(i,s)}}function WT(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(kn(i,e))return;r.uniformMatrix4fv(this.addr,!1,e),Xn(i,e)}else{if(kn(i,s))return;B_.set(s),r.uniformMatrix4fv(this.addr,!1,B_),Xn(i,s)}}function qT(r,e){const i=this.cache;i[0]!==e&&(r.uniform1i(this.addr,e),i[0]=e)}function jT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(kn(i,e))return;r.uniform2iv(this.addr,e),Xn(i,e)}}function YT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(kn(i,e))return;r.uniform3iv(this.addr,e),Xn(i,e)}}function ZT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(kn(i,e))return;r.uniform4iv(this.addr,e),Xn(i,e)}}function KT(r,e){const i=this.cache;i[0]!==e&&(r.uniform1ui(this.addr,e),i[0]=e)}function QT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(kn(i,e))return;r.uniform2uiv(this.addr,e),Xn(i,e)}}function JT(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(kn(i,e))return;r.uniform3uiv(this.addr,e),Xn(i,e)}}function $T(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(kn(i,e))return;r.uniform4uiv(this.addr,e),Xn(i,e)}}function e2(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?(Lp.compareFunction=i.isReversedDepthBuffer()?Qp:Kp,c=Lp):c=Wv,i.setTexture2D(e||c,l)}function t2(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||jv,l)}function n2(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Yv,l)}function i2(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||qv,l)}function a2(r){switch(r){case 5126:return BT;case 35664:return GT;case 35665:return HT;case 35666:return VT;case 35674:return kT;case 35675:return XT;case 35676:return WT;case 5124:case 35670:return qT;case 35667:case 35671:return jT;case 35668:case 35672:return YT;case 35669:case 35673:return ZT;case 5125:return KT;case 36294:return QT;case 36295:return JT;case 36296:return $T;case 35678:case 36198:case 36298:case 36306:case 35682:return e2;case 35679:case 36299:case 36307:return t2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}function s2(r,e){r.uniform1fv(this.addr,e)}function r2(r,e){const i=Wo(e,this.size,2);r.uniform2fv(this.addr,i)}function o2(r,e){const i=Wo(e,this.size,3);r.uniform3fv(this.addr,i)}function l2(r,e){const i=Wo(e,this.size,4);r.uniform4fv(this.addr,i)}function c2(r,e){const i=Wo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function u2(r,e){const i=Wo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function f2(r,e){const i=Wo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function d2(r,e){r.uniform1iv(this.addr,e)}function h2(r,e){r.uniform2iv(this.addr,e)}function p2(r,e){r.uniform3iv(this.addr,e)}function m2(r,e){r.uniform4iv(this.addr,e)}function g2(r,e){r.uniform1uiv(this.addr,e)}function x2(r,e){r.uniform2uiv(this.addr,e)}function _2(r,e){r.uniform3uiv(this.addr,e)}function v2(r,e){r.uniform4uiv(this.addr,e)}function M2(r,e,i){const s=this.cache,l=e.length,c=Zu(i,l);kn(s,c)||(r.uniform1iv(this.addr,c),Xn(s,c));let f;this.type===r.SAMPLER_2D_SHADOW?f=Lp:f=Wv;for(let h=0;h!==l;++h)i.setTexture2D(e[h]||f,c[h])}function y2(r,e,i){const s=this.cache,l=e.length,c=Zu(i,l);kn(s,c)||(r.uniform1iv(this.addr,c),Xn(s,c));for(let f=0;f!==l;++f)i.setTexture3D(e[f]||jv,c[f])}function S2(r,e,i){const s=this.cache,l=e.length,c=Zu(i,l);kn(s,c)||(r.uniform1iv(this.addr,c),Xn(s,c));for(let f=0;f!==l;++f)i.setTextureCube(e[f]||Yv,c[f])}function b2(r,e,i){const s=this.cache,l=e.length,c=Zu(i,l);kn(s,c)||(r.uniform1iv(this.addr,c),Xn(s,c));for(let f=0;f!==l;++f)i.setTexture2DArray(e[f]||qv,c[f])}function E2(r){switch(r){case 5126:return s2;case 35664:return r2;case 35665:return o2;case 35666:return l2;case 35674:return c2;case 35675:return u2;case 35676:return f2;case 5124:case 35670:return d2;case 35667:case 35671:return h2;case 35668:case 35672:return p2;case 35669:case 35673:return m2;case 5125:return g2;case 36294:return x2;case 36295:return _2;case 36296:return v2;case 35678:case 36198:case 36298:case 36306:case 35682:return M2;case 35679:case 36299:case 36307:return y2;case 35680:case 36300:case 36308:case 36293:return S2;case 36289:case 36303:case 36311:case 36292:return b2}}class T2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=a2(i.type)}}class A2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=E2(i.type)}}class w2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const h=l[c];h.setValue(e,i[h.id],s)}}}const zh=/(\w+)(\])?(\[|\.)?/g;function V_(r,e){r.seq.push(e),r.map[e.id]=e}function R2(r,e,i){const s=r.name,l=s.length;for(zh.lastIndex=0;;){const c=zh.exec(s),f=zh.lastIndex;let h=c[1];const m=c[2]==="]",p=c[3];if(m&&(h=h|0),p===void 0||p==="["&&f+2===l){V_(i,p===void 0?new T2(h,r,e):new A2(h,r,e));break}else{let _=i.map[h];_===void 0&&(_=new w2(h),V_(i,_)),i=_}}}class Uu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let f=0;f<s;++f){const h=e.getActiveUniform(i,f),m=e.getUniformLocation(i,h.name);R2(h,m,this)}const l=[],c=[];for(const f of this.seq)f.type===e.SAMPLER_2D_SHADOW||f.type===e.SAMPLER_CUBE_SHADOW||f.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(f):c.push(f);l.length>0&&(this.seq=l.concat(c))}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,f=i.length;c!==f;++c){const h=i[c],m=s[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const f=e[l];f.id in i&&s.push(f)}return s}}function k_(r,e,i){const s=r.createShader(e);return r.shaderSource(s,i),r.compileShader(s),s}const C2=37297;let N2=0;function D2(r,e){const i=r.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let f=l;f<c;f++){const h=f+1;s.push(`${h===e?">":" "} ${h}: ${i[f]}`)}return s.join(`
`)}const X_=new Rt;function L2(r){qt._getMatrix(X_,qt.workingColorSpace,r);const e=`mat3( ${X_.elements.map(i=>i.toFixed(4))} )`;switch(qt.getTransfer(r)){case Bu:return[e,"LinearTransferOETF"];case rn:return[e,"sRGBTransferOETF"];default:return Mt("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function W_(r,e,i){const s=r.getShaderParameter(e,r.COMPILE_STATUS),c=(r.getShaderInfoLog(e)||"").trim();if(s&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+D2(r.getShaderSource(e),h)}else return c}function U2(r,e){const i=L2(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const O2={[xv]:"Linear",[_v]:"Reinhard",[vv]:"Cineon",[kp]:"ACESFilmic",[yv]:"AgX",[Sv]:"Neutral",[Mv]:"Custom"};function z2(r,e){const i=O2[e];return i===void 0?(Mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const wu=new O;function P2(){qt.getLuminanceCoefficients(wu);const r=wu.x.toFixed(4),e=wu.y.toFixed(4),i=wu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I2(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fl).join(`
`)}function F2(r){const e=[];for(const i in r){const s=r[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function B2(r,e){const i={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=r.getActiveAttrib(e,l),f=c.name;let h=1;c.type===r.FLOAT_MAT2&&(h=2),c.type===r.FLOAT_MAT3&&(h=3),c.type===r.FLOAT_MAT4&&(h=4),i[f]={type:c.type,location:r.getAttribLocation(e,f),locationSize:h}}return i}function Fl(r){return r!==""}function q_(r,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function j_(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const G2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Up(r){return r.replace(G2,V2)}const H2=new Map;function V2(r,e){let i=Ut[e];if(i===void 0){const s=H2.get(e);if(s!==void 0)i=Ut[s],Mt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Up(i)}const k2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Y_(r){return r.replace(k2,X2)}function X2(r,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Z_(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const W2={[Ru]:"SHADOWMAP_TYPE_PCF",[Il]:"SHADOWMAP_TYPE_VSM"};function q2(r){return W2[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const j2={[Lr]:"ENVMAP_TYPE_CUBE",[Fo]:"ENVMAP_TYPE_CUBE",[qu]:"ENVMAP_TYPE_CUBE_UV"};function Y2(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":j2[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const Z2={[Fo]:"ENVMAP_MODE_REFRACTION"};function K2(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Z2[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Q2={[gv]:"ENVMAP_BLENDING_MULTIPLY",[xy]:"ENVMAP_BLENDING_MIX",[_y]:"ENVMAP_BLENDING_ADD"};function J2(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Q2[r.combine]||"ENVMAP_BLENDING_NONE"}function $2(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function eA(r,e,i,s){const l=r.getContext(),c=i.defines;let f=i.vertexShader,h=i.fragmentShader;const m=q2(i),p=Y2(i),x=K2(i),_=J2(i),g=$2(i),y=I2(i),A=F2(c),N=l.createProgram();let b,M,G=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(b=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(Fl).join(`
`),b.length>0&&(b+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(Fl).join(`
`),M.length>0&&(M+=`
`)):(b=[Z_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fl).join(`
`),M=[Z_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+x:"",i.envMap?"#define "+_:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ia?"#define TONE_MAPPING":"",i.toneMapping!==Ia?Ut.tonemapping_pars_fragment:"",i.toneMapping!==Ia?z2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,U2("linearToOutputTexel",i.outputColorSpace),P2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Fl).join(`
`)),f=Up(f),f=q_(f,i),f=j_(f,i),h=Up(h),h=q_(h,i),h=j_(h,i),f=Y_(f),h=Y_(h),i.isRawShaderMaterial!==!0&&(G=`#version 300 es
`,b=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,M=["#define varying in",i.glslVersion===e_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===e_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const V=G+b+f,C=G+M+h,L=k_(l,l.VERTEX_SHADER,V),D=k_(l,l.FRAGMENT_SHADER,C);l.attachShader(N,L),l.attachShader(N,D),i.index0AttributeName!==void 0?l.bindAttribLocation(N,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(N,0,"position"),l.linkProgram(N);function I(j){if(r.debug.checkShaderErrors){const J=l.getProgramInfoLog(N)||"",he=l.getShaderInfoLog(L)||"",Me=l.getShaderInfoLog(D)||"",ee=J.trim(),H=he.trim(),W=Me.trim();let se=!0,we=!0;if(l.getProgramParameter(N,l.LINK_STATUS)===!1)if(se=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,N,L,D);else{const Oe=W_(l,L,"vertex"),U=W_(l,D,"fragment");jt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(N,l.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+ee+`
`+Oe+`
`+U)}else ee!==""?Mt("WebGLProgram: Program Info Log:",ee):(H===""||W==="")&&(we=!1);we&&(j.diagnostics={runnable:se,programLog:ee,vertexShader:{log:H,prefix:b},fragmentShader:{log:W,prefix:M}})}l.deleteShader(L),l.deleteShader(D),w=new Uu(l,N),P=B2(l,N)}let w;this.getUniforms=function(){return w===void 0&&I(this),w};let P;this.getAttributes=function(){return P===void 0&&I(this),P};let Q=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=l.getProgramParameter(N,C2)),Q},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(N),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=N2++,this.cacheKey=e,this.usedTimes=1,this.program=N,this.vertexShader=L,this.fragmentShader=D,this}let tA=0;class nA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new iA(e),i.set(e,s)),s}}class iA{constructor(e){this.id=tA++,this.code=e,this.usedTimes=0}}function aA(r){return r===Ur||r===Pu||r===Iu}function sA(r,e,i,s,l,c){const f=new Uv,h=new nA,m=new Set,p=[],x=new Map,_=s.logarithmicDepthBuffer;let g=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(w){return m.add(w),w===0?"uv":`uv${w}`}function N(w,P,Q,j,J,he){const Me=j.fog,ee=J.geometry,H=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?j.environment:null,W=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,se=e.get(w.envMap||H,W),we=se&&se.mapping===qu?se.image.height:null,Oe=y[w.type];w.precision!==null&&(g=s.getMaxPrecision(w.precision),g!==w.precision&&Mt("WebGLProgram.getParameters:",w.precision,"not supported, using",g,"instead."));const U=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,te=U!==void 0?U.length:0;let ve=0;ee.morphAttributes.position!==void 0&&(ve=1),ee.morphAttributes.normal!==void 0&&(ve=2),ee.morphAttributes.color!==void 0&&(ve=3);let Le,Ie,re,Ne;if(Oe){const nt=Oa[Oe];Le=nt.vertexShader,Ie=nt.fragmentShader}else{Le=w.vertexShader,Ie=w.fragmentShader;const nt=h.getVertexShaderStage(w),fn=h.getFragmentShaderStage(w);h.update(w,nt,fn),re=nt.id,Ne=fn.id}const Ue=r.getRenderTarget(),et=r.state.buffers.depth.getReversed(),xt=J.isInstancedMesh===!0,ut=J.isBatchedMesh===!0,en=!!w.map,Tt=!!w.matcap,Ct=!!se,vt=!!w.aoMap,bt=!!w.lightMap,Pt=!!w.bumpMap&&w.wireframe===!1,mn=!!w.normalMap,tn=!!w.displacementMap,hn=!!w.emissiveMap,Jt=!!w.metalnessMap,pn=!!w.roughnessMap,$=w.anisotropy>0,Yt=w.clearcoat>0,Xt=w.dispersion>0,z=w.iridescence>0,T=w.sheen>0,ie=w.transmission>0,ue=$&&!!w.anisotropyMap,_e=Yt&&!!w.clearcoatMap,ke=Yt&&!!w.clearcoatNormalMap,Ye=Yt&&!!w.clearcoatRoughnessMap,xe=z&&!!w.iridescenceMap,me=z&&!!w.iridescenceThicknessMap,Ge=T&&!!w.sheenColorMap,Ke=T&&!!w.sheenRoughnessMap,qe=!!w.specularMap,We=!!w.specularColorMap,lt=!!w.specularIntensityMap,ft=ie&&!!w.transmissionMap,mt=ie&&!!w.thicknessMap,Z=!!w.gradientMap,He=!!w.alphaMap,Se=w.alphaTest>0,Xe=!!w.alphaHash,Qe=!!w.extensions;let De=Ia;w.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(De=r.toneMapping);const st={shaderID:Oe,shaderType:w.type,shaderName:w.name,vertexShader:Le,fragmentShader:Ie,defines:w.defines,customVertexShaderID:re,customFragmentShaderID:Ne,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:g,batching:ut,batchingColor:ut&&J._colorsTexture!==null,instancing:xt,instancingColor:xt&&J.instanceColor!==null,instancingMorph:xt&&J.morphTexture!==null,outputColorSpace:Ue===null?r.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:en,matcap:Tt,envMap:Ct,envMapMode:Ct&&se.mapping,envMapCubeUVHeight:we,aoMap:vt,lightMap:bt,bumpMap:Pt,normalMap:mn,displacementMap:tn,emissiveMap:hn,normalMapObjectSpace:mn&&w.normalMapType===yy,normalMapTangentSpace:mn&&w.normalMapType===Cp,packedNormalMap:mn&&w.normalMapType===Cp&&aA(w.normalMap.format),metalnessMap:Jt,roughnessMap:pn,anisotropy:$,anisotropyMap:ue,clearcoat:Yt,clearcoatMap:_e,clearcoatNormalMap:ke,clearcoatRoughnessMap:Ye,dispersion:Xt,iridescence:z,iridescenceMap:xe,iridescenceThicknessMap:me,sheen:T,sheenColorMap:Ge,sheenRoughnessMap:Ke,specularMap:qe,specularColorMap:We,specularIntensityMap:lt,transmission:ie,transmissionMap:ft,thicknessMap:mt,gradientMap:Z,opaque:w.transparent===!1&&w.blending===Uo&&w.alphaToCoverage===!1,alphaMap:He,alphaTest:Se,alphaHash:Xe,combine:w.combine,mapUv:en&&A(w.map.channel),aoMapUv:vt&&A(w.aoMap.channel),lightMapUv:bt&&A(w.lightMap.channel),bumpMapUv:Pt&&A(w.bumpMap.channel),normalMapUv:mn&&A(w.normalMap.channel),displacementMapUv:tn&&A(w.displacementMap.channel),emissiveMapUv:hn&&A(w.emissiveMap.channel),metalnessMapUv:Jt&&A(w.metalnessMap.channel),roughnessMapUv:pn&&A(w.roughnessMap.channel),anisotropyMapUv:ue&&A(w.anisotropyMap.channel),clearcoatMapUv:_e&&A(w.clearcoatMap.channel),clearcoatNormalMapUv:ke&&A(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ye&&A(w.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&A(w.iridescenceMap.channel),iridescenceThicknessMapUv:me&&A(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&A(w.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&A(w.sheenRoughnessMap.channel),specularMapUv:qe&&A(w.specularMap.channel),specularColorMapUv:We&&A(w.specularColorMap.channel),specularIntensityMapUv:lt&&A(w.specularIntensityMap.channel),transmissionMapUv:ft&&A(w.transmissionMap.channel),thicknessMapUv:mt&&A(w.thicknessMap.channel),alphaMapUv:He&&A(w.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(mn||$),vertexNormals:!!ee.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!ee.attributes.uv&&(en||He),fog:!!Me,useFog:w.fog===!0,fogExp2:!!Me&&Me.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||ee.attributes.normal===void 0&&mn===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:et,skinning:J.isSkinnedMesh===!0,hasPositionAttribute:ee.attributes.position!==void 0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ve,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:he.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&Q.length>0,shadowMapType:r.shadowMap.type,toneMapping:De,decodeVideoTexture:en&&w.map.isVideoTexture===!0&&qt.getTransfer(w.map.colorSpace)===rn,decodeVideoTextureEmissive:hn&&w.emissiveMap.isVideoTexture===!0&&qt.getTransfer(w.emissiveMap.colorSpace)===rn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===oa,flipSided:w.side===yi,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Qe&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&w.extensions.multiDraw===!0||ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return st.vertexUv1s=m.has(1),st.vertexUv2s=m.has(2),st.vertexUv3s=m.has(3),m.clear(),st}function b(w){const P=[];if(w.shaderID?P.push(w.shaderID):(P.push(w.customVertexShaderID),P.push(w.customFragmentShaderID)),w.defines!==void 0)for(const Q in w.defines)P.push(Q),P.push(w.defines[Q]);return w.isRawShaderMaterial===!1&&(M(P,w),G(P,w),P.push(r.outputColorSpace)),P.push(w.customProgramCacheKey),P.join()}function M(w,P){w.push(P.precision),w.push(P.outputColorSpace),w.push(P.envMapMode),w.push(P.envMapCubeUVHeight),w.push(P.mapUv),w.push(P.alphaMapUv),w.push(P.lightMapUv),w.push(P.aoMapUv),w.push(P.bumpMapUv),w.push(P.normalMapUv),w.push(P.displacementMapUv),w.push(P.emissiveMapUv),w.push(P.metalnessMapUv),w.push(P.roughnessMapUv),w.push(P.anisotropyMapUv),w.push(P.clearcoatMapUv),w.push(P.clearcoatNormalMapUv),w.push(P.clearcoatRoughnessMapUv),w.push(P.iridescenceMapUv),w.push(P.iridescenceThicknessMapUv),w.push(P.sheenColorMapUv),w.push(P.sheenRoughnessMapUv),w.push(P.specularMapUv),w.push(P.specularColorMapUv),w.push(P.specularIntensityMapUv),w.push(P.transmissionMapUv),w.push(P.thicknessMapUv),w.push(P.combine),w.push(P.fogExp2),w.push(P.sizeAttenuation),w.push(P.morphTargetsCount),w.push(P.morphAttributeCount),w.push(P.numDirLights),w.push(P.numPointLights),w.push(P.numSpotLights),w.push(P.numSpotLightMaps),w.push(P.numHemiLights),w.push(P.numRectAreaLights),w.push(P.numDirLightShadows),w.push(P.numPointLightShadows),w.push(P.numSpotLightShadows),w.push(P.numSpotLightShadowsWithMaps),w.push(P.numLightProbes),w.push(P.shadowMapType),w.push(P.toneMapping),w.push(P.numClippingPlanes),w.push(P.numClipIntersection),w.push(P.depthPacking)}function G(w,P){f.disableAll(),P.instancing&&f.enable(0),P.instancingColor&&f.enable(1),P.instancingMorph&&f.enable(2),P.matcap&&f.enable(3),P.envMap&&f.enable(4),P.normalMapObjectSpace&&f.enable(5),P.normalMapTangentSpace&&f.enable(6),P.clearcoat&&f.enable(7),P.iridescence&&f.enable(8),P.alphaTest&&f.enable(9),P.vertexColors&&f.enable(10),P.vertexAlphas&&f.enable(11),P.vertexUv1s&&f.enable(12),P.vertexUv2s&&f.enable(13),P.vertexUv3s&&f.enable(14),P.vertexTangents&&f.enable(15),P.anisotropy&&f.enable(16),P.alphaHash&&f.enable(17),P.batching&&f.enable(18),P.dispersion&&f.enable(19),P.batchingColor&&f.enable(20),P.gradientMap&&f.enable(21),P.packedNormalMap&&f.enable(22),P.vertexNormals&&f.enable(23),w.push(f.mask),f.disableAll(),P.fog&&f.enable(0),P.useFog&&f.enable(1),P.flatShading&&f.enable(2),P.logarithmicDepthBuffer&&f.enable(3),P.reversedDepthBuffer&&f.enable(4),P.skinning&&f.enable(5),P.morphTargets&&f.enable(6),P.morphNormals&&f.enable(7),P.morphColors&&f.enable(8),P.premultipliedAlpha&&f.enable(9),P.shadowMapEnabled&&f.enable(10),P.doubleSided&&f.enable(11),P.flipSided&&f.enable(12),P.useDepthPacking&&f.enable(13),P.dithering&&f.enable(14),P.transmission&&f.enable(15),P.sheen&&f.enable(16),P.opaque&&f.enable(17),P.pointsUvs&&f.enable(18),P.decodeVideoTexture&&f.enable(19),P.decodeVideoTextureEmissive&&f.enable(20),P.alphaToCoverage&&f.enable(21),P.numLightProbeGrids>0&&f.enable(22),P.hasPositionAttribute&&f.enable(23),w.push(f.mask)}function V(w){const P=y[w.type];let Q;if(P){const j=Oa[P];Q=yS.clone(j.uniforms)}else Q=w.uniforms;return Q}function C(w,P){let Q=x.get(P);return Q!==void 0?++Q.usedTimes:(Q=new eA(r,P,w,l),p.push(Q),x.set(P,Q)),Q}function L(w){if(--w.usedTimes===0){const P=p.indexOf(w);p[P]=p[p.length-1],p.pop(),x.delete(w.cacheKey),w.destroy()}}function D(w){h.remove(w)}function I(){h.dispose()}return{getParameters:N,getProgramCacheKey:b,getUniforms:V,acquireProgram:C,releaseProgram:L,releaseShaderCache:D,programs:p,dispose:I}}function rA(){let r=new WeakMap;function e(f){return r.has(f)}function i(f){let h=r.get(f);return h===void 0&&(h={},r.set(f,h)),h}function s(f){r.delete(f)}function l(f,h,m){r.get(f)[h]=m}function c(){r=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function oA(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function K_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Q_(){const r=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function f(g){let y=0;return g.isInstancedMesh&&(y+=2),g.isSkinnedMesh&&(y+=1),y}function h(g,y,A,N,b,M){let G=r[e];return G===void 0?(G={id:g.id,object:g,geometry:y,material:A,materialVariant:f(g),groupOrder:N,renderOrder:g.renderOrder,z:b,group:M},r[e]=G):(G.id=g.id,G.object=g,G.geometry=y,G.material=A,G.materialVariant=f(g),G.groupOrder=N,G.renderOrder=g.renderOrder,G.z=b,G.group=M),e++,G}function m(g,y,A,N,b,M){const G=h(g,y,A,N,b,M);A.transmission>0?s.push(G):A.transparent===!0?l.push(G):i.push(G)}function p(g,y,A,N,b,M){const G=h(g,y,A,N,b,M);A.transmission>0?s.unshift(G):A.transparent===!0?l.unshift(G):i.unshift(G)}function x(g,y,A){i.length>1&&i.sort(g||oA),s.length>1&&s.sort(y||K_),l.length>1&&l.sort(y||K_),A&&(i.reverse(),s.reverse(),l.reverse())}function _(){for(let g=e,y=r.length;g<y;g++){const A=r[g];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:m,unshift:p,finish:_,sort:x}}function lA(){let r=new WeakMap;function e(s,l){const c=r.get(s);let f;return c===void 0?(f=new Q_,r.set(s,[f])):l>=c.length?(f=new Q_,c.push(f)):f=c[l],f}function i(){r=new WeakMap}return{get:e,dispose:i}}function cA(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new O,color:new Ft};break;case"SpotLight":i={position:new O,direction:new O,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new O,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":i={direction:new O,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":i={color:new Ft,position:new O,halfWidth:new O,halfHeight:new O};break}return r[e.id]=i,i}}}function uA(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=i,i}}}let fA=0;function dA(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function hA(r){const e=new cA,i=uA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new O);const l=new O,c=new Mn,f=new Mn;function h(p){let x=0,_=0,g=0;for(let P=0;P<9;P++)s.probe[P].set(0,0,0);let y=0,A=0,N=0,b=0,M=0,G=0,V=0,C=0,L=0,D=0,I=0;p.sort(dA);for(let P=0,Q=p.length;P<Q;P++){const j=p[P],J=j.color,he=j.intensity,Me=j.distance;let ee=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===Ur?ee=j.shadow.map.texture:ee=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)x+=J.r*he,_+=J.g*he,g+=J.b*he;else if(j.isLightProbe){for(let H=0;H<9;H++)s.probe[H].addScaledVector(j.sh.coefficients[H],he);I++}else if(j.isDirectionalLight){const H=e.get(j);if(H.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const W=j.shadow,se=i.get(j);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize=W.mapSize,s.directionalShadow[y]=se,s.directionalShadowMap[y]=ee,s.directionalShadowMatrix[y]=j.shadow.matrix,G++}s.directional[y]=H,y++}else if(j.isSpotLight){const H=e.get(j);H.position.setFromMatrixPosition(j.matrixWorld),H.color.copy(J).multiplyScalar(he),H.distance=Me,H.coneCos=Math.cos(j.angle),H.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),H.decay=j.decay,s.spot[N]=H;const W=j.shadow;if(j.map&&(s.spotLightMap[L]=j.map,L++,W.updateMatrices(j),j.castShadow&&D++),s.spotLightMatrix[N]=W.matrix,j.castShadow){const se=i.get(j);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize=W.mapSize,s.spotShadow[N]=se,s.spotShadowMap[N]=ee,C++}N++}else if(j.isRectAreaLight){const H=e.get(j);H.color.copy(J).multiplyScalar(he),H.halfWidth.set(j.width*.5,0,0),H.halfHeight.set(0,j.height*.5,0),s.rectArea[b]=H,b++}else if(j.isPointLight){const H=e.get(j);if(H.color.copy(j.color).multiplyScalar(j.intensity),H.distance=j.distance,H.decay=j.decay,j.castShadow){const W=j.shadow,se=i.get(j);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize=W.mapSize,se.shadowCameraNear=W.camera.near,se.shadowCameraFar=W.camera.far,s.pointShadow[A]=se,s.pointShadowMap[A]=ee,s.pointShadowMatrix[A]=j.shadow.matrix,V++}s.point[A]=H,A++}else if(j.isHemisphereLight){const H=e.get(j);H.skyColor.copy(j.color).multiplyScalar(he),H.groundColor.copy(j.groundColor).multiplyScalar(he),s.hemi[M]=H,M++}}b>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Je.LTC_FLOAT_1,s.rectAreaLTC2=Je.LTC_FLOAT_2):(s.rectAreaLTC1=Je.LTC_HALF_1,s.rectAreaLTC2=Je.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=_,s.ambient[2]=g;const w=s.hash;(w.directionalLength!==y||w.pointLength!==A||w.spotLength!==N||w.rectAreaLength!==b||w.hemiLength!==M||w.numDirectionalShadows!==G||w.numPointShadows!==V||w.numSpotShadows!==C||w.numSpotMaps!==L||w.numLightProbes!==I)&&(s.directional.length=y,s.spot.length=N,s.rectArea.length=b,s.point.length=A,s.hemi.length=M,s.directionalShadow.length=G,s.directionalShadowMap.length=G,s.pointShadow.length=V,s.pointShadowMap.length=V,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=G,s.pointShadowMatrix.length=V,s.spotLightMatrix.length=C+L-D,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=I,w.directionalLength=y,w.pointLength=A,w.spotLength=N,w.rectAreaLength=b,w.hemiLength=M,w.numDirectionalShadows=G,w.numPointShadows=V,w.numSpotShadows=C,w.numSpotMaps=L,w.numLightProbes=I,s.version=fA++)}function m(p,x){let _=0,g=0,y=0,A=0,N=0;const b=x.matrixWorldInverse;for(let M=0,G=p.length;M<G;M++){const V=p[M];if(V.isDirectionalLight){const C=s.directional[_];C.direction.setFromMatrixPosition(V.matrixWorld),l.setFromMatrixPosition(V.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(b),_++}else if(V.isSpotLight){const C=s.spot[y];C.position.setFromMatrixPosition(V.matrixWorld),C.position.applyMatrix4(b),C.direction.setFromMatrixPosition(V.matrixWorld),l.setFromMatrixPosition(V.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(b),y++}else if(V.isRectAreaLight){const C=s.rectArea[A];C.position.setFromMatrixPosition(V.matrixWorld),C.position.applyMatrix4(b),f.identity(),c.copy(V.matrixWorld),c.premultiply(b),f.extractRotation(c),C.halfWidth.set(V.width*.5,0,0),C.halfHeight.set(0,V.height*.5,0),C.halfWidth.applyMatrix4(f),C.halfHeight.applyMatrix4(f),A++}else if(V.isPointLight){const C=s.point[g];C.position.setFromMatrixPosition(V.matrixWorld),C.position.applyMatrix4(b),g++}else if(V.isHemisphereLight){const C=s.hemi[N];C.direction.setFromMatrixPosition(V.matrixWorld),C.direction.transformDirection(b),N++}}}return{setup:h,setupView:m,state:s}}function J_(r){const e=new hA(r),i=[],s=[],l=[];function c(g){_.camera=g,i.length=0,s.length=0,l.length=0}function f(g){i.push(g)}function h(g){s.push(g)}function m(g){l.push(g)}function p(){e.setup(i)}function x(g){e.setupView(i,g)}const _={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:_,setupLights:p,setupLightsView:x,pushLight:f,pushShadow:h,pushLightProbeGrid:m}}function pA(r){let e=new WeakMap;function i(l,c=0){const f=e.get(l);let h;return f===void 0?(h=new J_(r),e.set(l,[h])):c>=f.length?(h=new J_(r),f.push(h)):h=f[c],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const mA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xA=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],_A=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],$_=new Mn,Pl=new O,Ph=new O;function vA(r,e,i){let s=new em;const l=new Ht,c=new Ht,f=new Tn,h=new TS,m=new AS,p={},x=i.maxTextureSize,_={[ir]:yi,[yi]:ir,[oa]:oa},g=new Ga({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:mA,fragmentShader:gA}),y=g.clone();y.defines.HORIZONTAL_PASS=1;const A=new ii;A.setAttribute("position",new ca(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new je(A,g),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let M=this.type;this.render=function(D,I,w){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||D.length===0)return;this.type===mv&&(Mt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ru);const P=r.getRenderTarget(),Q=r.getActiveCubeFace(),j=r.getActiveMipmapLevel(),J=r.state;J.setBlending(xs),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const he=M!==this.type;he&&I.traverse(function(Me){Me.material&&(Array.isArray(Me.material)?Me.material.forEach(ee=>ee.needsUpdate=!0):Me.material.needsUpdate=!0)});for(let Me=0,ee=D.length;Me<ee;Me++){const H=D[Me],W=H.shadow;if(W===void 0){Mt("WebGLShadowMap:",H,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;l.copy(W.mapSize);const se=W.getFrameExtents();l.multiply(se),c.copy(W.mapSize),(l.x>x||l.y>x)&&(l.x>x&&(c.x=Math.floor(x/se.x),l.x=c.x*se.x,W.mapSize.x=c.x),l.y>x&&(c.y=Math.floor(x/se.y),l.y=c.y*se.y,W.mapSize.y=c.y));const we=r.state.buffers.depth.getReversed();if(W.camera._reversedDepth=we,W.map===null||he===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Il){if(H.isPointLight){Mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Fa(l.x,l.y,{format:Ur,type:vs,minFilter:di,magFilter:di,generateMipmaps:!1}),W.map.texture.name=H.name+".shadowMap",W.map.depthTexture=new Go(l.x,l.y,za),W.map.depthTexture.name=H.name+".shadowMapDepth",W.map.depthTexture.format=Ms,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ni,W.map.depthTexture.magFilter=ni}else H.isPointLight?(W.map=new Xv(l.x),W.map.depthTexture=new xS(l.x,Ba)):(W.map=new Fa(l.x,l.y),W.map.depthTexture=new Go(l.x,l.y,Ba)),W.map.depthTexture.name=H.name+".shadowMap",W.map.depthTexture.format=Ms,this.type===Ru?(W.map.depthTexture.compareFunction=we?Qp:Kp,W.map.depthTexture.minFilter=di,W.map.depthTexture.magFilter=di):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ni,W.map.depthTexture.magFilter=ni);W.camera.updateProjectionMatrix()}const Oe=W.map.isWebGLCubeRenderTarget?6:1;for(let U=0;U<Oe;U++){if(W.map.isWebGLCubeRenderTarget)r.setRenderTarget(W.map,U),r.clear();else{U===0&&(r.setRenderTarget(W.map),r.clear());const te=W.getViewport(U);f.set(c.x*te.x,c.y*te.y,c.x*te.z,c.y*te.w),J.viewport(f)}if(H.isPointLight){const te=W.camera,ve=W.matrix,Le=H.distance||te.far;Le!==te.far&&(te.far=Le,te.updateProjectionMatrix()),Pl.setFromMatrixPosition(H.matrixWorld),te.position.copy(Pl),Ph.copy(te.position),Ph.add(xA[U]),te.up.copy(_A[U]),te.lookAt(Ph),te.updateMatrixWorld(),ve.makeTranslation(-Pl.x,-Pl.y,-Pl.z),$_.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),W._frustum.setFromProjectionMatrix($_,te.coordinateSystem,te.reversedDepth)}else W.updateMatrices(H);s=W.getFrustum(),C(I,w,W.camera,H,this.type)}W.isPointLightShadow!==!0&&this.type===Il&&G(W,w),W.needsUpdate=!1}M=this.type,b.needsUpdate=!1,r.setRenderTarget(P,Q,j)};function G(D,I){const w=e.update(N);g.defines.VSM_SAMPLES!==D.blurSamples&&(g.defines.VSM_SAMPLES=D.blurSamples,y.defines.VSM_SAMPLES=D.blurSamples,g.needsUpdate=!0,y.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Fa(l.x,l.y,{format:Ur,type:vs})),g.uniforms.shadow_pass.value=D.map.depthTexture,g.uniforms.resolution.value=D.mapSize,g.uniforms.radius.value=D.radius,r.setRenderTarget(D.mapPass),r.clear(),r.renderBufferDirect(I,null,w,g,N,null),y.uniforms.shadow_pass.value=D.mapPass.texture,y.uniforms.resolution.value=D.mapSize,y.uniforms.radius.value=D.radius,r.setRenderTarget(D.map),r.clear(),r.renderBufferDirect(I,null,w,y,N,null)}function V(D,I,w,P){let Q=null;const j=w.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(j!==void 0)Q=j;else if(Q=w.isPointLight===!0?m:h,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const J=Q.uuid,he=I.uuid;let Me=p[J];Me===void 0&&(Me={},p[J]=Me);let ee=Me[he];ee===void 0&&(ee=Q.clone(),Me[he]=ee,I.addEventListener("dispose",L)),Q=ee}if(Q.visible=I.visible,Q.wireframe=I.wireframe,P===Il?Q.side=I.shadowSide!==null?I.shadowSide:I.side:Q.side=I.shadowSide!==null?I.shadowSide:_[I.side],Q.alphaMap=I.alphaMap,Q.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,Q.map=I.map,Q.clipShadows=I.clipShadows,Q.clippingPlanes=I.clippingPlanes,Q.clipIntersection=I.clipIntersection,Q.displacementMap=I.displacementMap,Q.displacementScale=I.displacementScale,Q.displacementBias=I.displacementBias,Q.wireframeLinewidth=I.wireframeLinewidth,Q.linewidth=I.linewidth,w.isPointLight===!0&&Q.isMeshDistanceMaterial===!0){const J=r.properties.get(Q);J.light=w}return Q}function C(D,I,w,P,Q){if(D.visible===!1)return;if(D.layers.test(I.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&Q===Il)&&(!D.frustumCulled||s.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,D.matrixWorld);const he=e.update(D),Me=D.material;if(Array.isArray(Me)){const ee=he.groups;for(let H=0,W=ee.length;H<W;H++){const se=ee[H],we=Me[se.materialIndex];if(we&&we.visible){const Oe=V(D,we,P,Q);D.onBeforeShadow(r,D,I,w,he,Oe,se),r.renderBufferDirect(w,null,he,Oe,D,se),D.onAfterShadow(r,D,I,w,he,Oe,se)}}}else if(Me.visible){const ee=V(D,Me,P,Q);D.onBeforeShadow(r,D,I,w,he,ee,null),r.renderBufferDirect(w,null,he,ee,D,null),D.onAfterShadow(r,D,I,w,he,ee,null)}}const J=D.children;for(let he=0,Me=J.length;he<Me;he++)C(J[he],I,w,P,Q)}function L(D){D.target.removeEventListener("dispose",L);for(const w in p){const P=p[w],Q=D.target.uuid;Q in P&&(P[Q].dispose(),delete P[Q])}}}function MA(r,e){function i(){let Z=!1;const He=new Tn;let Se=null;const Xe=new Tn(0,0,0,0);return{setMask:function(Qe){Se!==Qe&&!Z&&(r.colorMask(Qe,Qe,Qe,Qe),Se=Qe)},setLocked:function(Qe){Z=Qe},setClear:function(Qe,De,st,nt,fn){fn===!0&&(Qe*=nt,De*=nt,st*=nt),He.set(Qe,De,st,nt),Xe.equals(He)===!1&&(r.clearColor(Qe,De,st,nt),Xe.copy(He))},reset:function(){Z=!1,Se=null,Xe.set(-1,0,0,0)}}}function s(){let Z=!1,He=!1,Se=null,Xe=null,Qe=null;return{setReversed:function(De){if(He!==De){const st=e.get("EXT_clip_control");De?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),He=De;const nt=Qe;Qe=null,this.setClear(nt)}},getReversed:function(){return He},setTest:function(De){De?Ue(r.DEPTH_TEST):et(r.DEPTH_TEST)},setMask:function(De){Se!==De&&!Z&&(r.depthMask(De),Se=De)},setFunc:function(De){if(He&&(De=Dy[De]),Xe!==De){switch(De){case Wh:r.depthFunc(r.NEVER);break;case qh:r.depthFunc(r.ALWAYS);break;case jh:r.depthFunc(r.LESS);break;case Io:r.depthFunc(r.LEQUAL);break;case Yh:r.depthFunc(r.EQUAL);break;case Zh:r.depthFunc(r.GEQUAL);break;case Kh:r.depthFunc(r.GREATER);break;case Qh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Xe=De}},setLocked:function(De){Z=De},setClear:function(De){Qe!==De&&(Qe=De,He&&(De=1-De),r.clearDepth(De))},reset:function(){Z=!1,Se=null,Xe=null,Qe=null,He=!1}}}function l(){let Z=!1,He=null,Se=null,Xe=null,Qe=null,De=null,st=null,nt=null,fn=null;return{setTest:function(Zt){Z||(Zt?Ue(r.STENCIL_TEST):et(r.STENCIL_TEST))},setMask:function(Zt){He!==Zt&&!Z&&(r.stencilMask(Zt),He=Zt)},setFunc:function(Zt,ai,si){(Se!==Zt||Xe!==ai||Qe!==si)&&(r.stencilFunc(Zt,ai,si),Se=Zt,Xe=ai,Qe=si)},setOp:function(Zt,ai,si){(De!==Zt||st!==ai||nt!==si)&&(r.stencilOp(Zt,ai,si),De=Zt,st=ai,nt=si)},setLocked:function(Zt){Z=Zt},setClear:function(Zt){fn!==Zt&&(r.clearStencil(Zt),fn=Zt)},reset:function(){Z=!1,He=null,Se=null,Xe=null,Qe=null,De=null,st=null,nt=null,fn=null}}}const c=new i,f=new s,h=new l,m=new WeakMap,p=new WeakMap;let x={},_={},g={},y=new WeakMap,A=[],N=null,b=!1,M=null,G=null,V=null,C=null,L=null,D=null,I=null,w=new Ft(0,0,0),P=0,Q=!1,j=null,J=null,he=null,Me=null,ee=null;const H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,se=0;const we=r.getParameter(r.VERSION);we.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(we)[1]),W=se>=1):we.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(we)[1]),W=se>=2);let Oe=null,U={};const te=r.getParameter(r.SCISSOR_BOX),ve=r.getParameter(r.VIEWPORT),Le=new Tn().fromArray(te),Ie=new Tn().fromArray(ve);function re(Z,He,Se,Xe){const Qe=new Uint8Array(4),De=r.createTexture();r.bindTexture(Z,De),r.texParameteri(Z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(Z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let st=0;st<Se;st++)Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY?r.texImage3D(He,0,r.RGBA,1,1,Xe,0,r.RGBA,r.UNSIGNED_BYTE,Qe):r.texImage2D(He+st,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Qe);return De}const Ne={};Ne[r.TEXTURE_2D]=re(r.TEXTURE_2D,r.TEXTURE_2D,1),Ne[r.TEXTURE_CUBE_MAP]=re(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[r.TEXTURE_2D_ARRAY]=re(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ne[r.TEXTURE_3D]=re(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),h.setClear(0),Ue(r.DEPTH_TEST),f.setFunc(Io),Pt(!1),mn(Yx),Ue(r.CULL_FACE),vt(xs);function Ue(Z){x[Z]!==!0&&(r.enable(Z),x[Z]=!0)}function et(Z){x[Z]!==!1&&(r.disable(Z),x[Z]=!1)}function xt(Z,He){return g[Z]!==He?(r.bindFramebuffer(Z,He),g[Z]=He,Z===r.DRAW_FRAMEBUFFER&&(g[r.FRAMEBUFFER]=He),Z===r.FRAMEBUFFER&&(g[r.DRAW_FRAMEBUFFER]=He),!0):!1}function ut(Z,He){let Se=A,Xe=!1;if(Z){Se=y.get(He),Se===void 0&&(Se=[],y.set(He,Se));const Qe=Z.textures;if(Se.length!==Qe.length||Se[0]!==r.COLOR_ATTACHMENT0){for(let De=0,st=Qe.length;De<st;De++)Se[De]=r.COLOR_ATTACHMENT0+De;Se.length=Qe.length,Xe=!0}}else Se[0]!==r.BACK&&(Se[0]=r.BACK,Xe=!0);Xe&&r.drawBuffers(Se)}function en(Z){return N!==Z?(r.useProgram(Z),N=Z,!0):!1}const Tt={[wr]:r.FUNC_ADD,[ey]:r.FUNC_SUBTRACT,[ty]:r.FUNC_REVERSE_SUBTRACT};Tt[ny]=r.MIN,Tt[iy]=r.MAX;const Ct={[ay]:r.ZERO,[sy]:r.ONE,[ry]:r.SRC_COLOR,[kh]:r.SRC_ALPHA,[dy]:r.SRC_ALPHA_SATURATE,[uy]:r.DST_COLOR,[ly]:r.DST_ALPHA,[oy]:r.ONE_MINUS_SRC_COLOR,[Xh]:r.ONE_MINUS_SRC_ALPHA,[fy]:r.ONE_MINUS_DST_COLOR,[cy]:r.ONE_MINUS_DST_ALPHA,[hy]:r.CONSTANT_COLOR,[py]:r.ONE_MINUS_CONSTANT_COLOR,[my]:r.CONSTANT_ALPHA,[gy]:r.ONE_MINUS_CONSTANT_ALPHA};function vt(Z,He,Se,Xe,Qe,De,st,nt,fn,Zt){if(Z===xs){b===!0&&(et(r.BLEND),b=!1);return}if(b===!1&&(Ue(r.BLEND),b=!0),Z!==$M){if(Z!==M||Zt!==Q){if((G!==wr||L!==wr)&&(r.blendEquation(r.FUNC_ADD),G=wr,L=wr),Zt)switch(Z){case Uo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zx:r.blendFunc(r.ONE,r.ONE);break;case Kx:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Qx:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:jt("WebGLState: Invalid blending: ",Z);break}else switch(Z){case Uo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zx:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Kx:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qx:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",Z);break}V=null,C=null,D=null,I=null,w.set(0,0,0),P=0,M=Z,Q=Zt}return}Qe=Qe||He,De=De||Se,st=st||Xe,(He!==G||Qe!==L)&&(r.blendEquationSeparate(Tt[He],Tt[Qe]),G=He,L=Qe),(Se!==V||Xe!==C||De!==D||st!==I)&&(r.blendFuncSeparate(Ct[Se],Ct[Xe],Ct[De],Ct[st]),V=Se,C=Xe,D=De,I=st),(nt.equals(w)===!1||fn!==P)&&(r.blendColor(nt.r,nt.g,nt.b,fn),w.copy(nt),P=fn),M=Z,Q=!1}function bt(Z,He){Z.side===oa?et(r.CULL_FACE):Ue(r.CULL_FACE);let Se=Z.side===yi;He&&(Se=!Se),Pt(Se),Z.blending===Uo&&Z.transparent===!1?vt(xs):vt(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),f.setFunc(Z.depthFunc),f.setTest(Z.depthTest),f.setMask(Z.depthWrite),c.setMask(Z.colorWrite);const Xe=Z.stencilWrite;h.setTest(Xe),Xe&&(h.setMask(Z.stencilWriteMask),h.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),h.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),hn(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?Ue(r.SAMPLE_ALPHA_TO_COVERAGE):et(r.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(Z){j!==Z&&(Z?r.frontFace(r.CW):r.frontFace(r.CCW),j=Z)}function mn(Z){Z!==QM?(Ue(r.CULL_FACE),Z!==J&&(Z===Yx?r.cullFace(r.BACK):Z===JM?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):et(r.CULL_FACE),J=Z}function tn(Z){Z!==he&&(W&&r.lineWidth(Z),he=Z)}function hn(Z,He,Se){Z?(Ue(r.POLYGON_OFFSET_FILL),(Me!==He||ee!==Se)&&(Me=He,ee=Se,f.getReversed()&&(He=-He),r.polygonOffset(He,Se))):et(r.POLYGON_OFFSET_FILL)}function Jt(Z){Z?Ue(r.SCISSOR_TEST):et(r.SCISSOR_TEST)}function pn(Z){Z===void 0&&(Z=r.TEXTURE0+H-1),Oe!==Z&&(r.activeTexture(Z),Oe=Z)}function $(Z,He,Se){Se===void 0&&(Oe===null?Se=r.TEXTURE0+H-1:Se=Oe);let Xe=U[Se];Xe===void 0&&(Xe={type:void 0,texture:void 0},U[Se]=Xe),(Xe.type!==Z||Xe.texture!==He)&&(Oe!==Se&&(r.activeTexture(Se),Oe=Se),r.bindTexture(Z,He||Ne[Z]),Xe.type=Z,Xe.texture=He)}function Yt(){const Z=U[Oe];Z!==void 0&&Z.type!==void 0&&(r.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function Xt(){try{r.compressedTexImage2D(...arguments)}catch(Z){jt("WebGLState:",Z)}}function z(){try{r.compressedTexImage3D(...arguments)}catch(Z){jt("WebGLState:",Z)}}function T(){try{r.texSubImage2D(...arguments)}catch(Z){jt("WebGLState:",Z)}}function ie(){try{r.texSubImage3D(...arguments)}catch(Z){jt("WebGLState:",Z)}}function ue(){try{r.compressedTexSubImage2D(...arguments)}catch(Z){jt("WebGLState:",Z)}}function _e(){try{r.compressedTexSubImage3D(...arguments)}catch(Z){jt("WebGLState:",Z)}}function ke(){try{r.texStorage2D(...arguments)}catch(Z){jt("WebGLState:",Z)}}function Ye(){try{r.texStorage3D(...arguments)}catch(Z){jt("WebGLState:",Z)}}function xe(){try{r.texImage2D(...arguments)}catch(Z){jt("WebGLState:",Z)}}function me(){try{r.texImage3D(...arguments)}catch(Z){jt("WebGLState:",Z)}}function Ge(Z){return _[Z]!==void 0?_[Z]:r.getParameter(Z)}function Ke(Z,He){_[Z]!==He&&(r.pixelStorei(Z,He),_[Z]=He)}function qe(Z){Le.equals(Z)===!1&&(r.scissor(Z.x,Z.y,Z.z,Z.w),Le.copy(Z))}function We(Z){Ie.equals(Z)===!1&&(r.viewport(Z.x,Z.y,Z.z,Z.w),Ie.copy(Z))}function lt(Z,He){let Se=p.get(He);Se===void 0&&(Se=new WeakMap,p.set(He,Se));let Xe=Se.get(Z);Xe===void 0&&(Xe=r.getUniformBlockIndex(He,Z.name),Se.set(Z,Xe))}function ft(Z,He){const Xe=p.get(He).get(Z);m.get(He)!==Xe&&(r.uniformBlockBinding(He,Xe,Z.__bindingPointIndex),m.set(He,Xe))}function mt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),f.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),x={},_={},Oe=null,U={},g={},y=new WeakMap,A=[],N=null,b=!1,M=null,G=null,V=null,C=null,L=null,D=null,I=null,w=new Ft(0,0,0),P=0,Q=!1,j=null,J=null,he=null,Me=null,ee=null,Le.set(0,0,r.canvas.width,r.canvas.height),Ie.set(0,0,r.canvas.width,r.canvas.height),c.reset(),f.reset(),h.reset()}return{buffers:{color:c,depth:f,stencil:h},enable:Ue,disable:et,bindFramebuffer:xt,drawBuffers:ut,useProgram:en,setBlending:vt,setMaterial:bt,setFlipSided:Pt,setCullFace:mn,setLineWidth:tn,setPolygonOffset:hn,setScissorTest:Jt,activeTexture:pn,bindTexture:$,unbindTexture:Yt,compressedTexImage2D:Xt,compressedTexImage3D:z,texImage2D:xe,texImage3D:me,pixelStorei:Ke,getParameter:Ge,updateUBOMapping:lt,uniformBlockBinding:ft,texStorage2D:ke,texStorage3D:Ye,texSubImage2D:T,texSubImage3D:ie,compressedTexSubImage2D:ue,compressedTexSubImage3D:_e,scissor:qe,viewport:We,reset:mt}}function yA(r,e,i,s,l,c,f){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Ht,x=new WeakMap,_=new Set;let g;const y=new WeakMap;let A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function N(z,T){return A?new OffscreenCanvas(z,T):Gu("canvas")}function b(z,T,ie){let ue=1;const _e=Xt(z);if((_e.width>ie||_e.height>ie)&&(ue=ie/Math.max(_e.width,_e.height)),ue<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const ke=Math.floor(ue*_e.width),Ye=Math.floor(ue*_e.height);g===void 0&&(g=N(ke,Ye));const xe=T?N(ke,Ye):g;return xe.width=ke,xe.height=Ye,xe.getContext("2d").drawImage(z,0,0,ke,Ye),Mt("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+ke+"x"+Ye+")."),xe}else return"data"in z&&Mt("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),z;return z}function M(z){return z.generateMipmaps}function G(z){r.generateMipmap(z)}function V(z){return z.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?r.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function C(z,T,ie,ue,_e,ke=!1){if(z!==null){if(r[z]!==void 0)return r[z];Mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Ye;ue&&(Ye=e.get("EXT_texture_norm16"),Ye||Mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xe=T;if(T===r.RED&&(ie===r.FLOAT&&(xe=r.R32F),ie===r.HALF_FLOAT&&(xe=r.R16F),ie===r.UNSIGNED_BYTE&&(xe=r.R8),ie===r.UNSIGNED_SHORT&&Ye&&(xe=Ye.R16_EXT),ie===r.SHORT&&Ye&&(xe=Ye.R16_SNORM_EXT)),T===r.RED_INTEGER&&(ie===r.UNSIGNED_BYTE&&(xe=r.R8UI),ie===r.UNSIGNED_SHORT&&(xe=r.R16UI),ie===r.UNSIGNED_INT&&(xe=r.R32UI),ie===r.BYTE&&(xe=r.R8I),ie===r.SHORT&&(xe=r.R16I),ie===r.INT&&(xe=r.R32I)),T===r.RG&&(ie===r.FLOAT&&(xe=r.RG32F),ie===r.HALF_FLOAT&&(xe=r.RG16F),ie===r.UNSIGNED_BYTE&&(xe=r.RG8),ie===r.UNSIGNED_SHORT&&Ye&&(xe=Ye.RG16_EXT),ie===r.SHORT&&Ye&&(xe=Ye.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(ie===r.UNSIGNED_BYTE&&(xe=r.RG8UI),ie===r.UNSIGNED_SHORT&&(xe=r.RG16UI),ie===r.UNSIGNED_INT&&(xe=r.RG32UI),ie===r.BYTE&&(xe=r.RG8I),ie===r.SHORT&&(xe=r.RG16I),ie===r.INT&&(xe=r.RG32I)),T===r.RGB_INTEGER&&(ie===r.UNSIGNED_BYTE&&(xe=r.RGB8UI),ie===r.UNSIGNED_SHORT&&(xe=r.RGB16UI),ie===r.UNSIGNED_INT&&(xe=r.RGB32UI),ie===r.BYTE&&(xe=r.RGB8I),ie===r.SHORT&&(xe=r.RGB16I),ie===r.INT&&(xe=r.RGB32I)),T===r.RGBA_INTEGER&&(ie===r.UNSIGNED_BYTE&&(xe=r.RGBA8UI),ie===r.UNSIGNED_SHORT&&(xe=r.RGBA16UI),ie===r.UNSIGNED_INT&&(xe=r.RGBA32UI),ie===r.BYTE&&(xe=r.RGBA8I),ie===r.SHORT&&(xe=r.RGBA16I),ie===r.INT&&(xe=r.RGBA32I)),T===r.RGB&&(ie===r.UNSIGNED_SHORT&&Ye&&(xe=Ye.RGB16_EXT),ie===r.SHORT&&Ye&&(xe=Ye.RGB16_SNORM_EXT),ie===r.UNSIGNED_INT_5_9_9_9_REV&&(xe=r.RGB9_E5),ie===r.UNSIGNED_INT_10F_11F_11F_REV&&(xe=r.R11F_G11F_B10F)),T===r.RGBA){const me=ke?Bu:qt.getTransfer(_e);ie===r.FLOAT&&(xe=r.RGBA32F),ie===r.HALF_FLOAT&&(xe=r.RGBA16F),ie===r.UNSIGNED_BYTE&&(xe=me===rn?r.SRGB8_ALPHA8:r.RGBA8),ie===r.UNSIGNED_SHORT&&Ye&&(xe=Ye.RGBA16_EXT),ie===r.SHORT&&Ye&&(xe=Ye.RGBA16_SNORM_EXT),ie===r.UNSIGNED_SHORT_4_4_4_4&&(xe=r.RGBA4),ie===r.UNSIGNED_SHORT_5_5_5_1&&(xe=r.RGB5_A1)}return(xe===r.R16F||xe===r.R32F||xe===r.RG16F||xe===r.RG32F||xe===r.RGBA16F||xe===r.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function L(z,T){let ie;return z?T===null||T===Ba||T===ql?ie=r.DEPTH24_STENCIL8:T===za?ie=r.DEPTH32F_STENCIL8:T===Wl&&(ie=r.DEPTH24_STENCIL8,Mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ba||T===ql?ie=r.DEPTH_COMPONENT24:T===za?ie=r.DEPTH_COMPONENT32F:T===Wl&&(ie=r.DEPTH_COMPONENT16),ie}function D(z,T){return M(z)===!0||z.isFramebufferTexture&&z.minFilter!==ni&&z.minFilter!==di?Math.log2(Math.max(T.width,T.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?T.mipmaps.length:1}function I(z){const T=z.target;T.removeEventListener("dispose",I),P(T),T.isVideoTexture&&x.delete(T),T.isHTMLTexture&&_.delete(T)}function w(z){const T=z.target;T.removeEventListener("dispose",w),j(T)}function P(z){const T=s.get(z);if(T.__webglInit===void 0)return;const ie=z.source,ue=y.get(ie);if(ue){const _e=ue[T.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&Q(z),Object.keys(ue).length===0&&y.delete(ie)}s.remove(z)}function Q(z){const T=s.get(z);r.deleteTexture(T.__webglTexture);const ie=z.source,ue=y.get(ie);delete ue[T.__cacheKey],f.memory.textures--}function j(z){const T=s.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),s.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(T.__webglFramebuffer[ue]))for(let _e=0;_e<T.__webglFramebuffer[ue].length;_e++)r.deleteFramebuffer(T.__webglFramebuffer[ue][_e]);else r.deleteFramebuffer(T.__webglFramebuffer[ue]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[ue])}else{if(Array.isArray(T.__webglFramebuffer))for(let ue=0;ue<T.__webglFramebuffer.length;ue++)r.deleteFramebuffer(T.__webglFramebuffer[ue]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ue=0;ue<T.__webglColorRenderbuffer.length;ue++)T.__webglColorRenderbuffer[ue]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[ue]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ie=z.textures;for(let ue=0,_e=ie.length;ue<_e;ue++){const ke=s.get(ie[ue]);ke.__webglTexture&&(r.deleteTexture(ke.__webglTexture),f.memory.textures--),s.remove(ie[ue])}s.remove(z)}let J=0;function he(){J=0}function Me(){return J}function ee(z){J=z}function H(){const z=J;return z>=l.maxTextures&&Mt("WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+l.maxTextures),J+=1,z}function W(z){const T=[];return T.push(z.wrapS),T.push(z.wrapT),T.push(z.wrapR||0),T.push(z.magFilter),T.push(z.minFilter),T.push(z.anisotropy),T.push(z.internalFormat),T.push(z.format),T.push(z.type),T.push(z.generateMipmaps),T.push(z.premultiplyAlpha),T.push(z.flipY),T.push(z.unpackAlignment),T.push(z.colorSpace),T.join()}function se(z,T){const ie=s.get(z);if(z.isVideoTexture&&$(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ie.__version!==z.version){const ue=z.image;if(ue===null)Mt("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Mt("WebGLRenderer: Texture marked for update but image is incomplete");else{et(ie,z,T);return}}else z.isExternalTexture&&(ie.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(r.TEXTURE_2D,ie.__webglTexture,r.TEXTURE0+T)}function we(z,T){const ie=s.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ie.__version!==z.version){et(ie,z,T);return}else z.isExternalTexture&&(ie.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(r.TEXTURE_2D_ARRAY,ie.__webglTexture,r.TEXTURE0+T)}function Oe(z,T){const ie=s.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ie.__version!==z.version){et(ie,z,T);return}i.bindTexture(r.TEXTURE_3D,ie.__webglTexture,r.TEXTURE0+T)}function U(z,T){const ie=s.get(z);if(z.isCubeDepthTexture!==!0&&z.version>0&&ie.__version!==z.version){xt(ie,z,T);return}i.bindTexture(r.TEXTURE_CUBE_MAP,ie.__webglTexture,r.TEXTURE0+T)}const te={[qi]:r.REPEAT,[gs]:r.CLAMP_TO_EDGE,[Jh]:r.MIRRORED_REPEAT},ve={[ni]:r.NEAREST,[vy]:r.NEAREST_MIPMAP_NEAREST,[au]:r.NEAREST_MIPMAP_LINEAR,[di]:r.LINEAR,[ah]:r.LINEAR_MIPMAP_NEAREST,[Cr]:r.LINEAR_MIPMAP_LINEAR},Le={[Sy]:r.NEVER,[wy]:r.ALWAYS,[by]:r.LESS,[Kp]:r.LEQUAL,[Ey]:r.EQUAL,[Qp]:r.GEQUAL,[Ty]:r.GREATER,[Ay]:r.NOTEQUAL};function Ie(z,T){if(T.type===za&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===di||T.magFilter===ah||T.magFilter===au||T.magFilter===Cr||T.minFilter===di||T.minFilter===ah||T.minFilter===au||T.minFilter===Cr)&&Mt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(z,r.TEXTURE_WRAP_S,te[T.wrapS]),r.texParameteri(z,r.TEXTURE_WRAP_T,te[T.wrapT]),(z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(z,r.TEXTURE_WRAP_R,te[T.wrapR]),r.texParameteri(z,r.TEXTURE_MAG_FILTER,ve[T.magFilter]),r.texParameteri(z,r.TEXTURE_MIN_FILTER,ve[T.minFilter]),T.compareFunction&&(r.texParameteri(z,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(z,r.TEXTURE_COMPARE_FUNC,Le[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ni||T.minFilter!==au&&T.minFilter!==Cr||T.type===za&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");r.texParameterf(z,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function re(z,T){let ie=!1;z.__webglInit===void 0&&(z.__webglInit=!0,T.addEventListener("dispose",I));const ue=T.source;let _e=y.get(ue);_e===void 0&&(_e={},y.set(ue,_e));const ke=W(T);if(ke!==z.__cacheKey){_e[ke]===void 0&&(_e[ke]={texture:r.createTexture(),usedTimes:0},f.memory.textures++,ie=!0),_e[ke].usedTimes++;const Ye=_e[z.__cacheKey];Ye!==void 0&&(_e[z.__cacheKey].usedTimes--,Ye.usedTimes===0&&Q(T)),z.__cacheKey=ke,z.__webglTexture=_e[ke].texture}return ie}function Ne(z,T,ie){return Math.floor(Math.floor(z/ie)/T)}function Ue(z,T,ie,ue){const ke=z.updateRanges;if(ke.length===0)i.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,ie,ue,T.data);else{ke.sort((Ke,qe)=>Ke.start-qe.start);let Ye=0;for(let Ke=1;Ke<ke.length;Ke++){const qe=ke[Ye],We=ke[Ke],lt=qe.start+qe.count,ft=Ne(We.start,T.width,4),mt=Ne(qe.start,T.width,4);We.start<=lt+1&&ft===mt&&Ne(We.start+We.count-1,T.width,4)===ft?qe.count=Math.max(qe.count,We.start+We.count-qe.start):(++Ye,ke[Ye]=We)}ke.length=Ye+1;const xe=i.getParameter(r.UNPACK_ROW_LENGTH),me=i.getParameter(r.UNPACK_SKIP_PIXELS),Ge=i.getParameter(r.UNPACK_SKIP_ROWS);i.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let Ke=0,qe=ke.length;Ke<qe;Ke++){const We=ke[Ke],lt=Math.floor(We.start/4),ft=Math.ceil(We.count/4),mt=lt%T.width,Z=Math.floor(lt/T.width),He=ft,Se=1;i.pixelStorei(r.UNPACK_SKIP_PIXELS,mt),i.pixelStorei(r.UNPACK_SKIP_ROWS,Z),i.texSubImage2D(r.TEXTURE_2D,0,mt,Z,He,Se,ie,ue,T.data)}z.clearUpdateRanges(),i.pixelStorei(r.UNPACK_ROW_LENGTH,xe),i.pixelStorei(r.UNPACK_SKIP_PIXELS,me),i.pixelStorei(r.UNPACK_SKIP_ROWS,Ge)}}function et(z,T,ie){let ue=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ue=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ue=r.TEXTURE_3D);const _e=re(z,T),ke=T.source;i.bindTexture(ue,z.__webglTexture,r.TEXTURE0+ie);const Ye=s.get(ke);if(ke.version!==Ye.__version||_e===!0){if(i.activeTexture(r.TEXTURE0+ie),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Se=qt.getPrimaries(qt.workingColorSpace),Xe=T.colorSpace===tr?null:qt.getPrimaries(T.colorSpace),Qe=T.colorSpace===tr||Se===Xe?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}i.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let me=b(T.image,!1,l.maxTextureSize);me=Yt(T,me);const Ge=c.convert(T.format,T.colorSpace),Ke=c.convert(T.type);let qe=C(T.internalFormat,Ge,Ke,T.normalized,T.colorSpace,T.isVideoTexture);Ie(ue,T);let We;const lt=T.mipmaps,ft=T.isVideoTexture!==!0,mt=Ye.__version===void 0||_e===!0,Z=ke.dataReady,He=D(T,me);if(T.isDepthTexture)qe=L(T.format===Nr,T.type),mt&&(ft?i.texStorage2D(r.TEXTURE_2D,1,qe,me.width,me.height):i.texImage2D(r.TEXTURE_2D,0,qe,me.width,me.height,0,Ge,Ke,null));else if(T.isDataTexture)if(lt.length>0){ft&&mt&&i.texStorage2D(r.TEXTURE_2D,He,qe,lt[0].width,lt[0].height);for(let Se=0,Xe=lt.length;Se<Xe;Se++)We=lt[Se],ft?Z&&i.texSubImage2D(r.TEXTURE_2D,Se,0,0,We.width,We.height,Ge,Ke,We.data):i.texImage2D(r.TEXTURE_2D,Se,qe,We.width,We.height,0,Ge,Ke,We.data);T.generateMipmaps=!1}else ft?(mt&&i.texStorage2D(r.TEXTURE_2D,He,qe,me.width,me.height),Z&&Ue(T,me,Ge,Ke)):i.texImage2D(r.TEXTURE_2D,0,qe,me.width,me.height,0,Ge,Ke,me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ft&&mt&&i.texStorage3D(r.TEXTURE_2D_ARRAY,He,qe,lt[0].width,lt[0].height,me.depth);for(let Se=0,Xe=lt.length;Se<Xe;Se++)if(We=lt[Se],T.format!==Sa)if(Ge!==null)if(ft){if(Z)if(T.layerUpdates.size>0){const Qe=N_(We.width,We.height,T.format,T.type);for(const De of T.layerUpdates){const st=We.data.subarray(De*Qe/We.data.BYTES_PER_ELEMENT,(De+1)*Qe/We.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Se,0,0,De,We.width,We.height,1,Ge,st)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Se,0,0,0,We.width,We.height,me.depth,Ge,We.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Se,qe,We.width,We.height,me.depth,0,We.data,0,0);else Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Z&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,Se,0,0,0,We.width,We.height,me.depth,Ge,Ke,We.data):i.texImage3D(r.TEXTURE_2D_ARRAY,Se,qe,We.width,We.height,me.depth,0,Ge,Ke,We.data)}else{ft&&mt&&i.texStorage2D(r.TEXTURE_2D,He,qe,lt[0].width,lt[0].height);for(let Se=0,Xe=lt.length;Se<Xe;Se++)We=lt[Se],T.format!==Sa?Ge!==null?ft?Z&&i.compressedTexSubImage2D(r.TEXTURE_2D,Se,0,0,We.width,We.height,Ge,We.data):i.compressedTexImage2D(r.TEXTURE_2D,Se,qe,We.width,We.height,0,We.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Z&&i.texSubImage2D(r.TEXTURE_2D,Se,0,0,We.width,We.height,Ge,Ke,We.data):i.texImage2D(r.TEXTURE_2D,Se,qe,We.width,We.height,0,Ge,Ke,We.data)}else if(T.isDataArrayTexture)if(ft){if(mt&&i.texStorage3D(r.TEXTURE_2D_ARRAY,He,qe,me.width,me.height,me.depth),Z)if(T.layerUpdates.size>0){const Se=N_(me.width,me.height,T.format,T.type);for(const Xe of T.layerUpdates){const Qe=me.data.subarray(Xe*Se/me.data.BYTES_PER_ELEMENT,(Xe+1)*Se/me.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Xe,me.width,me.height,1,Ge,Ke,Qe)}T.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ge,Ke,me.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,qe,me.width,me.height,me.depth,0,Ge,Ke,me.data);else if(T.isData3DTexture)ft?(mt&&i.texStorage3D(r.TEXTURE_3D,He,qe,me.width,me.height,me.depth),Z&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ge,Ke,me.data)):i.texImage3D(r.TEXTURE_3D,0,qe,me.width,me.height,me.depth,0,Ge,Ke,me.data);else if(T.isFramebufferTexture){if(mt)if(ft)i.texStorage2D(r.TEXTURE_2D,He,qe,me.width,me.height);else{let Se=me.width,Xe=me.height;for(let Qe=0;Qe<He;Qe++)i.texImage2D(r.TEXTURE_2D,Qe,qe,Se,Xe,0,Ge,Ke,null),Se>>=1,Xe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){const Se=r.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),me.parentNode!==Se){Se.appendChild(me),_.add(T),Se.onpaint=Xe=>{const Qe=Xe.changedElements;for(const De of _)Qe.includes(De.image)&&(De.needsUpdate=!0)},Se.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,me);else{const Qe=r.RGBA,De=r.RGBA,st=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Qe,De,st,me)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ft&&mt){const Se=Xt(lt[0]);i.texStorage2D(r.TEXTURE_2D,He,qe,Se.width,Se.height)}for(let Se=0,Xe=lt.length;Se<Xe;Se++)We=lt[Se],ft?Z&&i.texSubImage2D(r.TEXTURE_2D,Se,0,0,Ge,Ke,We):i.texImage2D(r.TEXTURE_2D,Se,qe,Ge,Ke,We);T.generateMipmaps=!1}else if(ft){if(mt){const Se=Xt(me);i.texStorage2D(r.TEXTURE_2D,He,qe,Se.width,Se.height)}Z&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Ge,Ke,me)}else i.texImage2D(r.TEXTURE_2D,0,qe,Ge,Ke,me);M(T)&&G(ue),Ye.__version=ke.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function xt(z,T,ie){if(T.image.length!==6)return;const ue=re(z,T),_e=T.source;i.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+ie);const ke=s.get(_e);if(_e.version!==ke.__version||ue===!0){i.activeTexture(r.TEXTURE0+ie);const Ye=qt.getPrimaries(qt.workingColorSpace),xe=T.colorSpace===tr?null:qt.getPrimaries(T.colorSpace),me=T.colorSpace===tr||Ye===xe?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ge=T.isCompressedTexture||T.image[0].isCompressedTexture,Ke=T.image[0]&&T.image[0].isDataTexture,qe=[];for(let De=0;De<6;De++)!Ge&&!Ke?qe[De]=b(T.image[De],!0,l.maxCubemapSize):qe[De]=Ke?T.image[De].image:T.image[De],qe[De]=Yt(T,qe[De]);const We=qe[0],lt=c.convert(T.format,T.colorSpace),ft=c.convert(T.type),mt=C(T.internalFormat,lt,ft,T.normalized,T.colorSpace),Z=T.isVideoTexture!==!0,He=ke.__version===void 0||ue===!0,Se=_e.dataReady;let Xe=D(T,We);Ie(r.TEXTURE_CUBE_MAP,T);let Qe;if(Ge){Z&&He&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Xe,mt,We.width,We.height);for(let De=0;De<6;De++){Qe=qe[De].mipmaps;for(let st=0;st<Qe.length;st++){const nt=Qe[st];T.format!==Sa?lt!==null?Z?Se&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+De,st,0,0,nt.width,nt.height,lt,nt.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+De,st,mt,nt.width,nt.height,0,nt.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?Se&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+De,st,0,0,nt.width,nt.height,lt,ft,nt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+De,st,mt,nt.width,nt.height,0,lt,ft,nt.data)}}}else{if(Qe=T.mipmaps,Z&&He){Qe.length>0&&Xe++;const De=Xt(qe[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Xe,mt,De.width,De.height)}for(let De=0;De<6;De++)if(Ke){Z?Se&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,qe[De].width,qe[De].height,lt,ft,qe[De].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,mt,qe[De].width,qe[De].height,0,lt,ft,qe[De].data);for(let st=0;st<Qe.length;st++){const fn=Qe[st].image[De].image;Z?Se&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+De,st+1,0,0,fn.width,fn.height,lt,ft,fn.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+De,st+1,mt,fn.width,fn.height,0,lt,ft,fn.data)}}else{Z?Se&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,lt,ft,qe[De]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,mt,lt,ft,qe[De]);for(let st=0;st<Qe.length;st++){const nt=Qe[st];Z?Se&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+De,st+1,0,0,lt,ft,nt.image[De]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+De,st+1,mt,lt,ft,nt.image[De])}}}M(T)&&G(r.TEXTURE_CUBE_MAP),ke.__version=_e.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function ut(z,T,ie,ue,_e,ke){const Ye=c.convert(ie.format,ie.colorSpace),xe=c.convert(ie.type),me=C(ie.internalFormat,Ye,xe,ie.normalized,ie.colorSpace),Ge=s.get(T),Ke=s.get(ie);if(Ke.__renderTarget=T,!Ge.__hasExternalTextures){const qe=Math.max(1,T.width>>ke),We=Math.max(1,T.height>>ke);_e===r.TEXTURE_3D||_e===r.TEXTURE_2D_ARRAY?i.texImage3D(_e,ke,me,qe,We,T.depth,0,Ye,xe,null):i.texImage2D(_e,ke,me,qe,We,0,Ye,xe,null)}i.bindFramebuffer(r.FRAMEBUFFER,z),pn(T)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ue,_e,Ke.__webglTexture,0,Jt(T)):(_e===r.TEXTURE_2D||_e>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ue,_e,Ke.__webglTexture,ke),i.bindFramebuffer(r.FRAMEBUFFER,null)}function en(z,T,ie){if(r.bindRenderbuffer(r.RENDERBUFFER,z),T.depthBuffer){const ue=T.depthTexture,_e=ue&&ue.isDepthTexture?ue.type:null,ke=L(T.stencilBuffer,_e),Ye=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;pn(T)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Jt(T),ke,T.width,T.height):ie?r.renderbufferStorageMultisample(r.RENDERBUFFER,Jt(T),ke,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ke,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ye,r.RENDERBUFFER,z)}else{const ue=T.textures;for(let _e=0;_e<ue.length;_e++){const ke=ue[_e],Ye=c.convert(ke.format,ke.colorSpace),xe=c.convert(ke.type),me=C(ke.internalFormat,Ye,xe,ke.normalized,ke.colorSpace);pn(T)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Jt(T),me,T.width,T.height):ie?r.renderbufferStorageMultisample(r.RENDERBUFFER,Jt(T),me,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,me,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Tt(z,T,ie){const ue=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(r.FRAMEBUFFER,z),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const _e=s.get(T.depthTexture);if(_e.__renderTarget=T,(!_e.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ue){if(_e.__webglInit===void 0&&(_e.__webglInit=!0,T.depthTexture.addEventListener("dispose",I)),_e.__webglTexture===void 0){_e.__webglTexture=r.createTexture(),i.bindTexture(r.TEXTURE_CUBE_MAP,_e.__webglTexture),Ie(r.TEXTURE_CUBE_MAP,T.depthTexture);const Ge=c.convert(T.depthTexture.format),Ke=c.convert(T.depthTexture.type);let qe;T.depthTexture.format===Ms?qe=r.DEPTH_COMPONENT24:T.depthTexture.format===Nr&&(qe=r.DEPTH24_STENCIL8);for(let We=0;We<6;We++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,qe,T.width,T.height,0,Ge,Ke,null)}}else se(T.depthTexture,0);const ke=_e.__webglTexture,Ye=Jt(T),xe=ue?r.TEXTURE_CUBE_MAP_POSITIVE_X+ie:r.TEXTURE_2D,me=T.depthTexture.format===Nr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ms)pn(T)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,xe,ke,0,Ye):r.framebufferTexture2D(r.FRAMEBUFFER,me,xe,ke,0);else if(T.depthTexture.format===Nr)pn(T)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,xe,ke,0,Ye):r.framebufferTexture2D(r.FRAMEBUFFER,me,xe,ke,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(z){const T=s.get(z),ie=z.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==z.depthTexture){const ue=z.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ue){const _e=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",_e)};ue.addEventListener("dispose",_e),T.__depthDisposeCallback=_e}T.__boundDepthTexture=ue}if(z.depthTexture&&!T.__autoAllocateDepthBuffer)if(ie)for(let ue=0;ue<6;ue++)Tt(T.__webglFramebuffer[ue],z,ue);else{const ue=z.texture.mipmaps;ue&&ue.length>0?Tt(T.__webglFramebuffer[0],z,0):Tt(T.__webglFramebuffer,z,0)}else if(ie){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=r.createRenderbuffer(),en(T.__webglDepthbuffer[ue],z,!1);else{const _e=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ke=T.__webglDepthbuffer[ue];r.bindRenderbuffer(r.RENDERBUFFER,ke),r.framebufferRenderbuffer(r.FRAMEBUFFER,_e,r.RENDERBUFFER,ke)}}else{const ue=z.texture.mipmaps;if(ue&&ue.length>0?i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),en(T.__webglDepthbuffer,z,!1);else{const _e=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ke=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ke),r.framebufferRenderbuffer(r.FRAMEBUFFER,_e,r.RENDERBUFFER,ke)}}i.bindFramebuffer(r.FRAMEBUFFER,null)}function vt(z,T,ie){const ue=s.get(z);T!==void 0&&ut(ue.__webglFramebuffer,z,z.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ie!==void 0&&Ct(z)}function bt(z){const T=z.texture,ie=s.get(z),ue=s.get(T);z.addEventListener("dispose",w);const _e=z.textures,ke=z.isWebGLCubeRenderTarget===!0,Ye=_e.length>1;if(Ye||(ue.__webglTexture===void 0&&(ue.__webglTexture=r.createTexture()),ue.__version=T.version,f.memory.textures++),ke){ie.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(T.mipmaps&&T.mipmaps.length>0){ie.__webglFramebuffer[xe]=[];for(let me=0;me<T.mipmaps.length;me++)ie.__webglFramebuffer[xe][me]=r.createFramebuffer()}else ie.__webglFramebuffer[xe]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ie.__webglFramebuffer=[];for(let xe=0;xe<T.mipmaps.length;xe++)ie.__webglFramebuffer[xe]=r.createFramebuffer()}else ie.__webglFramebuffer=r.createFramebuffer();if(Ye)for(let xe=0,me=_e.length;xe<me;xe++){const Ge=s.get(_e[xe]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=r.createTexture(),f.memory.textures++)}if(z.samples>0&&pn(z)===!1){ie.__webglMultisampledFramebuffer=r.createFramebuffer(),ie.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let xe=0;xe<_e.length;xe++){const me=_e[xe];ie.__webglColorRenderbuffer[xe]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ie.__webglColorRenderbuffer[xe]);const Ge=c.convert(me.format,me.colorSpace),Ke=c.convert(me.type),qe=C(me.internalFormat,Ge,Ke,me.normalized,me.colorSpace,z.isXRRenderTarget===!0),We=Jt(z);r.renderbufferStorageMultisample(r.RENDERBUFFER,We,qe,z.width,z.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xe,r.RENDERBUFFER,ie.__webglColorRenderbuffer[xe])}r.bindRenderbuffer(r.RENDERBUFFER,null),z.depthBuffer&&(ie.__webglDepthRenderbuffer=r.createRenderbuffer(),en(ie.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ke){i.bindTexture(r.TEXTURE_CUBE_MAP,ue.__webglTexture),Ie(r.TEXTURE_CUBE_MAP,T);for(let xe=0;xe<6;xe++)if(T.mipmaps&&T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)ut(ie.__webglFramebuffer[xe][me],z,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,me);else ut(ie.__webglFramebuffer[xe],z,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);M(T)&&G(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ye){for(let xe=0,me=_e.length;xe<me;xe++){const Ge=_e[xe],Ke=s.get(Ge);let qe=r.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(qe=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(qe,Ke.__webglTexture),Ie(qe,Ge),ut(ie.__webglFramebuffer,z,Ge,r.COLOR_ATTACHMENT0+xe,qe,0),M(Ge)&&G(qe)}i.unbindTexture()}else{let xe=r.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(xe=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(xe,ue.__webglTexture),Ie(xe,T),T.mipmaps&&T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)ut(ie.__webglFramebuffer[me],z,T,r.COLOR_ATTACHMENT0,xe,me);else ut(ie.__webglFramebuffer,z,T,r.COLOR_ATTACHMENT0,xe,0);M(T)&&G(xe),i.unbindTexture()}z.depthBuffer&&Ct(z)}function Pt(z){const T=z.textures;for(let ie=0,ue=T.length;ie<ue;ie++){const _e=T[ie];if(M(_e)){const ke=V(z),Ye=s.get(_e).__webglTexture;i.bindTexture(ke,Ye),G(ke),i.unbindTexture()}}}const mn=[],tn=[];function hn(z){if(z.samples>0){if(pn(z)===!1){const T=z.textures,ie=z.width,ue=z.height;let _e=r.COLOR_BUFFER_BIT;const ke=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ye=s.get(z),xe=T.length>1;if(xe)for(let Ge=0;Ge<T.length;Ge++)i.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ge,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ge,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer);const me=z.texture.mipmaps;me&&me.length>0?i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer[0]):i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Ge=0;Ge<T.length;Ge++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(_e|=r.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(_e|=r.STENCIL_BUFFER_BIT)),xe){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ge]);const Ke=s.get(T[Ge]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ke,0)}r.blitFramebuffer(0,0,ie,ue,0,0,ie,ue,_e,r.NEAREST),m===!0&&(mn.length=0,tn.length=0,mn.push(r.COLOR_ATTACHMENT0+Ge),z.depthBuffer&&z.resolveDepthBuffer===!1&&(mn.push(ke),tn.push(ke),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,tn)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,mn))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),xe)for(let Ge=0;Ge<T.length;Ge++){i.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ge,r.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ge]);const Ke=s.get(T[Ge]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ge,r.TEXTURE_2D,Ke,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&m){const T=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Jt(z){return Math.min(l.maxSamples,z.samples)}function pn(z){const T=s.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $(z){const T=f.render.frame;x.get(z)!==T&&(x.set(z,T),z.update())}function Yt(z,T){const ie=z.colorSpace,ue=z.format,_e=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ie!==Fu&&ie!==tr&&(qt.getTransfer(ie)===rn?(ue!==Sa||_e!==Wi)&&Mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",ie)),T}function Xt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(p.width=z.naturalWidth||z.width,p.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(p.width=z.displayWidth,p.height=z.displayHeight):(p.width=z.width,p.height=z.height),p}this.allocateTextureUnit=H,this.resetTextureUnits=he,this.getTextureUnits=Me,this.setTextureUnits=ee,this.setTexture2D=se,this.setTexture2DArray=we,this.setTexture3D=Oe,this.setTextureCube=U,this.rebindTextures=vt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=pn,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function SA(r,e){function i(s,l=tr){let c;const f=qt.getTransfer(l);if(s===Wi)return r.UNSIGNED_BYTE;if(s===Wp)return r.UNSIGNED_SHORT_4_4_4_4;if(s===qp)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Av)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===wv)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===Ev)return r.BYTE;if(s===Tv)return r.SHORT;if(s===Wl)return r.UNSIGNED_SHORT;if(s===Xp)return r.INT;if(s===Ba)return r.UNSIGNED_INT;if(s===za)return r.FLOAT;if(s===vs)return r.HALF_FLOAT;if(s===Rv)return r.ALPHA;if(s===Cv)return r.RGB;if(s===Sa)return r.RGBA;if(s===Ms)return r.DEPTH_COMPONENT;if(s===Nr)return r.DEPTH_STENCIL;if(s===Nv)return r.RED;if(s===jp)return r.RED_INTEGER;if(s===Ur)return r.RG;if(s===Yp)return r.RG_INTEGER;if(s===Zp)return r.RGBA_INTEGER;if(s===Cu||s===Nu||s===Du||s===Lu)if(f===rn)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Cu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Nu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Du)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Lu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Cu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Nu)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Du)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Lu)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===$h||s===ep||s===tp||s===np)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===$h)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===ep)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===tp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===np)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===ip||s===ap||s===sp||s===rp||s===op||s===Pu||s===lp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===ip||s===ap)return f===rn?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===sp)return f===rn?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===rp)return c.COMPRESSED_R11_EAC;if(s===op)return c.COMPRESSED_SIGNED_R11_EAC;if(s===Pu)return c.COMPRESSED_RG11_EAC;if(s===lp)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===cp||s===up||s===fp||s===dp||s===hp||s===pp||s===mp||s===gp||s===xp||s===_p||s===vp||s===Mp||s===yp||s===Sp)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===cp)return f===rn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===up)return f===rn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===fp)return f===rn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===dp)return f===rn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===hp)return f===rn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===pp)return f===rn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===mp)return f===rn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===gp)return f===rn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===xp)return f===rn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===_p)return f===rn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===vp)return f===rn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Mp)return f===rn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===yp)return f===rn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Sp)return f===rn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===bp||s===Ep||s===Tp)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===bp)return f===rn?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Ep)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Tp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Ap||s===wp||s===Iu||s===Rp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Ap)return c.COMPRESSED_RED_RGTC1_EXT;if(s===wp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Iu)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Rp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ql?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const bA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,EA=`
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

}`;class TA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new Bv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Ga({vertexShader:bA,fragmentShader:EA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new je(new Dr(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class AA extends Or{constructor(e,i){super();const s=this;let l=null,c=1,f=null,h="local-floor",m=1,p=null,x=null,_=null,g=null,y=null,A=null;const N=typeof XRWebGLBinding<"u",b=new TA,M={},G=i.getContextAttributes();let V=null,C=null;const L=[],D=[],I=new Ht;let w=null;const P=new Ri;P.viewport=new Tn;const Q=new Ri;Q.viewport=new Tn;const j=[P,Q],J=new zS;let he=null,Me=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Ne=L[re];return Ne===void 0&&(Ne=new uh,L[re]=Ne),Ne.getTargetRaySpace()},this.getControllerGrip=function(re){let Ne=L[re];return Ne===void 0&&(Ne=new uh,L[re]=Ne),Ne.getGripSpace()},this.getHand=function(re){let Ne=L[re];return Ne===void 0&&(Ne=new uh,L[re]=Ne),Ne.getHandSpace()};function ee(re){const Ne=D.indexOf(re.inputSource);if(Ne===-1)return;const Ue=L[Ne];Ue!==void 0&&(Ue.update(re.inputSource,re.frame,p||f),Ue.dispatchEvent({type:re.type,data:re.inputSource}))}function H(){l.removeEventListener("select",ee),l.removeEventListener("selectstart",ee),l.removeEventListener("selectend",ee),l.removeEventListener("squeeze",ee),l.removeEventListener("squeezestart",ee),l.removeEventListener("squeezeend",ee),l.removeEventListener("end",H),l.removeEventListener("inputsourceschange",W);for(let re=0;re<L.length;re++){const Ne=D[re];Ne!==null&&(D[re]=null,L[re].disconnect(Ne))}he=null,Me=null,b.reset();for(const re in M)delete M[re];e.setRenderTarget(V),y=null,g=null,_=null,l=null,C=null,Ie.stop(),s.isPresenting=!1,e.setPixelRatio(w),e.setSize(I.width,I.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){c=re,s.isPresenting===!0&&Mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){h=re,s.isPresenting===!0&&Mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||f},this.setReferenceSpace=function(re){p=re},this.getBaseLayer=function(){return g!==null?g:y},this.getBinding=function(){return _===null&&N&&(_=new XRWebGLBinding(l,i)),_},this.getFrame=function(){return A},this.getSession=function(){return l},this.setSession=async function(re){if(l=re,l!==null){if(V=e.getRenderTarget(),l.addEventListener("select",ee),l.addEventListener("selectstart",ee),l.addEventListener("selectend",ee),l.addEventListener("squeeze",ee),l.addEventListener("squeezestart",ee),l.addEventListener("squeezeend",ee),l.addEventListener("end",H),l.addEventListener("inputsourceschange",W),G.xrCompatible!==!0&&await i.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(I),N&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,et=null,xt=null;G.depth&&(xt=G.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ue=G.stencil?Nr:Ms,et=G.stencil?ql:Ba);const ut={colorFormat:i.RGBA8,depthFormat:xt,scaleFactor:c};_=this.getBinding(),g=_.createProjectionLayer(ut),l.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),C=new Fa(g.textureWidth,g.textureHeight,{format:Sa,type:Wi,depthTexture:new Go(g.textureWidth,g.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:G.stencil,colorSpace:e.outputColorSpace,samples:G.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const Ue={antialias:G.antialias,alpha:!0,depth:G.depth,stencil:G.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,Ue),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),C=new Fa(y.framebufferWidth,y.framebufferHeight,{format:Sa,type:Wi,colorSpace:e.outputColorSpace,stencilBuffer:G.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(m),p=null,f=await l.requestReferenceSpace(h),Ie.setContext(l),Ie.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function W(re){for(let Ne=0;Ne<re.removed.length;Ne++){const Ue=re.removed[Ne],et=D.indexOf(Ue);et>=0&&(D[et]=null,L[et].disconnect(Ue))}for(let Ne=0;Ne<re.added.length;Ne++){const Ue=re.added[Ne];let et=D.indexOf(Ue);if(et===-1){for(let ut=0;ut<L.length;ut++)if(ut>=D.length){D.push(Ue),et=ut;break}else if(D[ut]===null){D[ut]=Ue,et=ut;break}if(et===-1)break}const xt=L[et];xt&&xt.connect(Ue)}}const se=new O,we=new O;function Oe(re,Ne,Ue){se.setFromMatrixPosition(Ne.matrixWorld),we.setFromMatrixPosition(Ue.matrixWorld);const et=se.distanceTo(we),xt=Ne.projectionMatrix.elements,ut=Ue.projectionMatrix.elements,en=xt[14]/(xt[10]-1),Tt=xt[14]/(xt[10]+1),Ct=(xt[9]+1)/xt[5],vt=(xt[9]-1)/xt[5],bt=(xt[8]-1)/xt[0],Pt=(ut[8]+1)/ut[0],mn=en*bt,tn=en*Pt,hn=et/(-bt+Pt),Jt=hn*-bt;if(Ne.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(Jt),re.translateZ(hn),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),xt[10]===-1)re.projectionMatrix.copy(Ne.projectionMatrix),re.projectionMatrixInverse.copy(Ne.projectionMatrixInverse);else{const pn=en+hn,$=Tt+hn,Yt=mn-Jt,Xt=tn+(et-Jt),z=Ct*Tt/$*pn,T=vt*Tt/$*pn;re.projectionMatrix.makePerspective(Yt,Xt,z,T,pn,$),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function U(re,Ne){Ne===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Ne.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(l===null)return;let Ne=re.near,Ue=re.far;b.texture!==null&&(b.depthNear>0&&(Ne=b.depthNear),b.depthFar>0&&(Ue=b.depthFar)),J.near=Q.near=P.near=Ne,J.far=Q.far=P.far=Ue,(he!==J.near||Me!==J.far)&&(l.updateRenderState({depthNear:J.near,depthFar:J.far}),he=J.near,Me=J.far),J.layers.mask=re.layers.mask|6,P.layers.mask=J.layers.mask&-5,Q.layers.mask=J.layers.mask&-3;const et=re.parent,xt=J.cameras;U(J,et);for(let ut=0;ut<xt.length;ut++)U(xt[ut],et);xt.length===2?Oe(J,P,Q):J.projectionMatrix.copy(P.projectionMatrix),te(re,J,et)};function te(re,Ne,Ue){Ue===null?re.matrix.copy(Ne.matrixWorld):(re.matrix.copy(Ue.matrixWorld),re.matrix.invert(),re.matrix.multiply(Ne.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Ne.projectionMatrix),re.projectionMatrixInverse.copy(Ne.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Bo*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(g===null&&y===null))return m},this.setFoveation=function(re){m=re,g!==null&&(g.fixedFoveation=re),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=re)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(J)},this.getCameraTexture=function(re){return M[re]};let ve=null;function Le(re,Ne){if(x=Ne.getViewerPose(p||f),A=Ne,x!==null){const Ue=x.views;y!==null&&(e.setRenderTargetFramebuffer(C,y.framebuffer),e.setRenderTarget(C));let et=!1;Ue.length!==J.cameras.length&&(J.cameras.length=0,et=!0);for(let Tt=0;Tt<Ue.length;Tt++){const Ct=Ue[Tt];let vt=null;if(y!==null)vt=y.getViewport(Ct);else{const Pt=_.getViewSubImage(g,Ct);vt=Pt.viewport,Tt===0&&(e.setRenderTargetTextures(C,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(C))}let bt=j[Tt];bt===void 0&&(bt=new Ri,bt.layers.enable(Tt),bt.viewport=new Tn,j[Tt]=bt),bt.matrix.fromArray(Ct.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Ct.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(vt.x,vt.y,vt.width,vt.height),Tt===0&&(J.matrix.copy(bt.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),et===!0&&J.cameras.push(bt)}const xt=l.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&N){_=s.getBinding();const Tt=_.getDepthInformation(Ue[0]);Tt&&Tt.isValid&&Tt.texture&&b.init(Tt,l.renderState)}if(xt&&xt.includes("camera-access")&&N){e.state.unbindTexture(),_=s.getBinding();for(let Tt=0;Tt<Ue.length;Tt++){const Ct=Ue[Tt].camera;if(Ct){let vt=M[Ct];vt||(vt=new Bv,M[Ct]=vt);const bt=_.getCameraImage(Ct);vt.sourceTexture=bt}}}}for(let Ue=0;Ue<L.length;Ue++){const et=D[Ue],xt=L[Ue];et!==null&&xt!==void 0&&xt.update(et,Ne,p||f)}ve&&ve(re,Ne),Ne.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Ne}),A=null}const Ie=new Vv;Ie.setAnimationLoop(Le),this.setAnimationLoop=function(re){ve=re},this.dispose=function(){}}}const wA=new Mn,Zv=new Rt;Zv.set(-1,0,0,0,1,0,0,0,1);function RA(r,e){function i(b,M){b.matrixAutoUpdate===!0&&b.updateMatrix(),M.value.copy(b.matrix)}function s(b,M){M.color.getRGB(b.fogColor.value,Gv(r)),M.isFog?(b.fogNear.value=M.near,b.fogFar.value=M.far):M.isFogExp2&&(b.fogDensity.value=M.density)}function l(b,M,G,V,C){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?c(b,M):M.isMeshLambertMaterial?(c(b,M),M.envMap&&(b.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(c(b,M),_(b,M)):M.isMeshPhongMaterial?(c(b,M),x(b,M),M.envMap&&(b.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(c(b,M),g(b,M),M.isMeshPhysicalMaterial&&y(b,M,C)):M.isMeshMatcapMaterial?(c(b,M),A(b,M)):M.isMeshDepthMaterial?c(b,M):M.isMeshDistanceMaterial?(c(b,M),N(b,M)):M.isMeshNormalMaterial?c(b,M):M.isLineBasicMaterial?(f(b,M),M.isLineDashedMaterial&&h(b,M)):M.isPointsMaterial?m(b,M,G,V):M.isSpriteMaterial?p(b,M):M.isShadowMaterial?(b.color.value.copy(M.color),b.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function c(b,M){b.opacity.value=M.opacity,M.color&&b.diffuse.value.copy(M.color),M.emissive&&b.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(b.map.value=M.map,i(M.map,b.mapTransform)),M.alphaMap&&(b.alphaMap.value=M.alphaMap,i(M.alphaMap,b.alphaMapTransform)),M.bumpMap&&(b.bumpMap.value=M.bumpMap,i(M.bumpMap,b.bumpMapTransform),b.bumpScale.value=M.bumpScale,M.side===yi&&(b.bumpScale.value*=-1)),M.normalMap&&(b.normalMap.value=M.normalMap,i(M.normalMap,b.normalMapTransform),b.normalScale.value.copy(M.normalScale),M.side===yi&&b.normalScale.value.negate()),M.displacementMap&&(b.displacementMap.value=M.displacementMap,i(M.displacementMap,b.displacementMapTransform),b.displacementScale.value=M.displacementScale,b.displacementBias.value=M.displacementBias),M.emissiveMap&&(b.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,b.emissiveMapTransform)),M.specularMap&&(b.specularMap.value=M.specularMap,i(M.specularMap,b.specularMapTransform)),M.alphaTest>0&&(b.alphaTest.value=M.alphaTest);const G=e.get(M),V=G.envMap,C=G.envMapRotation;V&&(b.envMap.value=V,b.envMapRotation.value.setFromMatrix4(wA.makeRotationFromEuler(C)).transpose(),V.isCubeTexture&&V.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(Zv),b.reflectivity.value=M.reflectivity,b.ior.value=M.ior,b.refractionRatio.value=M.refractionRatio),M.lightMap&&(b.lightMap.value=M.lightMap,b.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,b.lightMapTransform)),M.aoMap&&(b.aoMap.value=M.aoMap,b.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,b.aoMapTransform))}function f(b,M){b.diffuse.value.copy(M.color),b.opacity.value=M.opacity,M.map&&(b.map.value=M.map,i(M.map,b.mapTransform))}function h(b,M){b.dashSize.value=M.dashSize,b.totalSize.value=M.dashSize+M.gapSize,b.scale.value=M.scale}function m(b,M,G,V){b.diffuse.value.copy(M.color),b.opacity.value=M.opacity,b.size.value=M.size*G,b.scale.value=V*.5,M.map&&(b.map.value=M.map,i(M.map,b.uvTransform)),M.alphaMap&&(b.alphaMap.value=M.alphaMap,i(M.alphaMap,b.alphaMapTransform)),M.alphaTest>0&&(b.alphaTest.value=M.alphaTest)}function p(b,M){b.diffuse.value.copy(M.color),b.opacity.value=M.opacity,b.rotation.value=M.rotation,M.map&&(b.map.value=M.map,i(M.map,b.mapTransform)),M.alphaMap&&(b.alphaMap.value=M.alphaMap,i(M.alphaMap,b.alphaMapTransform)),M.alphaTest>0&&(b.alphaTest.value=M.alphaTest)}function x(b,M){b.specular.value.copy(M.specular),b.shininess.value=Math.max(M.shininess,1e-4)}function _(b,M){M.gradientMap&&(b.gradientMap.value=M.gradientMap)}function g(b,M){b.metalness.value=M.metalness,M.metalnessMap&&(b.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,b.metalnessMapTransform)),b.roughness.value=M.roughness,M.roughnessMap&&(b.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,b.roughnessMapTransform)),M.envMap&&(b.envMapIntensity.value=M.envMapIntensity)}function y(b,M,G){b.ior.value=M.ior,M.sheen>0&&(b.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),b.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(b.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,b.sheenColorMapTransform)),M.sheenRoughnessMap&&(b.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,b.sheenRoughnessMapTransform))),M.clearcoat>0&&(b.clearcoat.value=M.clearcoat,b.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(b.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,b.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(b.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===yi&&b.clearcoatNormalScale.value.negate())),M.dispersion>0&&(b.dispersion.value=M.dispersion),M.iridescence>0&&(b.iridescence.value=M.iridescence,b.iridescenceIOR.value=M.iridescenceIOR,b.iridescenceThicknessMinimum.value=M.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=M.iridescenceThicknessRange[1],M.iridescenceMap&&(b.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,b.iridescenceMapTransform)),M.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),M.transmission>0&&(b.transmission.value=M.transmission,b.transmissionSamplerMap.value=G.texture,b.transmissionSamplerSize.value.set(G.width,G.height),M.transmissionMap&&(b.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,b.transmissionMapTransform)),b.thickness.value=M.thickness,M.thicknessMap&&(b.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=M.attenuationDistance,b.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(b.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(b.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=M.specularIntensity,b.specularColor.value.copy(M.specularColor),M.specularColorMap&&(b.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,b.specularColorMapTransform)),M.specularIntensityMap&&(b.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,b.specularIntensityMapTransform))}function A(b,M){M.matcap&&(b.matcap.value=M.matcap)}function N(b,M){const G=e.get(M).light;b.referencePosition.value.setFromMatrixPosition(G.matrixWorld),b.nearDistance.value=G.shadow.camera.near,b.farDistance.value=G.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function CA(r,e,i,s){let l={},c={},f=[];const h=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function m(C,L){const D=L.program;s.uniformBlockBinding(C,D)}function p(C,L){let D=l[C.id];D===void 0&&(b(C),D=x(C),l[C.id]=D,C.addEventListener("dispose",G));const I=L.program;s.updateUBOMapping(C,I);const w=e.render.frame;c[C.id]!==w&&(g(C),c[C.id]=w)}function x(C){const L=_();C.__bindingPointIndex=L;const D=r.createBuffer(),I=C.__size,w=C.usage;return r.bindBuffer(r.UNIFORM_BUFFER,D),r.bufferData(r.UNIFORM_BUFFER,I,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,L,D),D}function _(){for(let C=0;C<h;C++)if(f.indexOf(C)===-1)return f.push(C),C;return jt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(C){const L=l[C.id],D=C.uniforms,I=C.__cache;r.bindBuffer(r.UNIFORM_BUFFER,L);for(let w=0,P=D.length;w<P;w++){const Q=D[w];if(Array.isArray(Q))for(let j=0,J=Q.length;j<J;j++)y(Q[j],w,j,I);else y(Q,w,0,I)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function y(C,L,D,I){if(N(C,L,D,I)===!0){const w=C.__offset,P=C.value;if(Array.isArray(P)){let Q=0;for(let j=0;j<P.length;j++){const J=P[j],he=M(J);A(J,C.__data,Q),typeof J!="number"&&typeof J!="boolean"&&!J.isMatrix3&&!ArrayBuffer.isView(J)&&(Q+=he.storage/Float32Array.BYTES_PER_ELEMENT)}}else A(P,C.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,w,C.__data)}}function A(C,L,D){typeof C=="number"||typeof C=="boolean"?L[0]=C:C.isMatrix3?(L[0]=C.elements[0],L[1]=C.elements[1],L[2]=C.elements[2],L[3]=0,L[4]=C.elements[3],L[5]=C.elements[4],L[6]=C.elements[5],L[7]=0,L[8]=C.elements[6],L[9]=C.elements[7],L[10]=C.elements[8],L[11]=0):ArrayBuffer.isView(C)?L.set(new C.constructor(C.buffer,C.byteOffset,L.length)):C.toArray(L,D)}function N(C,L,D,I){const w=C.value,P=L+"_"+D;if(I[P]===void 0)return typeof w=="number"||typeof w=="boolean"?I[P]=w:ArrayBuffer.isView(w)?I[P]=w.slice():I[P]=w.clone(),!0;{const Q=I[P];if(typeof w=="number"||typeof w=="boolean"){if(Q!==w)return I[P]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(Q.equals(w)===!1)return Q.copy(w),!0}}return!1}function b(C){const L=C.uniforms;let D=0;const I=16;for(let P=0,Q=L.length;P<Q;P++){const j=Array.isArray(L[P])?L[P]:[L[P]];for(let J=0,he=j.length;J<he;J++){const Me=j[J],ee=Array.isArray(Me.value)?Me.value:[Me.value];for(let H=0,W=ee.length;H<W;H++){const se=ee[H],we=M(se),Oe=D%I,U=Oe%we.boundary,te=Oe+U;D+=U,te!==0&&I-te<we.storage&&(D+=I-te),Me.__data=new Float32Array(we.storage/Float32Array.BYTES_PER_ELEMENT),Me.__offset=D,D+=we.storage}}}const w=D%I;return w>0&&(D+=I-w),C.__size=D,C.__cache={},this}function M(C){const L={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(L.boundary=4,L.storage=4):C.isVector2?(L.boundary=8,L.storage=8):C.isVector3||C.isColor?(L.boundary=16,L.storage=12):C.isVector4?(L.boundary=16,L.storage=16):C.isMatrix3?(L.boundary=48,L.storage=48):C.isMatrix4?(L.boundary=64,L.storage=64):C.isTexture?Mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(L.boundary=16,L.storage=C.byteLength):Mt("WebGLRenderer: Unsupported uniform value type.",C),L}function G(C){const L=C.target;L.removeEventListener("dispose",G);const D=f.indexOf(L.__bindingPointIndex);f.splice(D,1),r.deleteBuffer(l[L.id]),delete l[L.id],delete c[L.id]}function V(){for(const C in l)r.deleteBuffer(l[C]);f=[],l={},c={}}return{bind:m,update:p,dispose:V}}const NA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ua=null;function DA(){return Ua===null&&(Ua=new hS(NA,16,16,Ur,vs),Ua.name="DFG_LUT",Ua.minFilter=di,Ua.magFilter=di,Ua.wrapS=gs,Ua.wrapT=gs,Ua.generateMipmaps=!1,Ua.needsUpdate=!0),Ua}class LA{constructor(e={}){const{canvas:i=Cy(),context:s=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:y=Wi}=e;this.isWebGLRenderer=!0;let A;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=s.getContextAttributes().alpha}else A=f;const N=y,b=new Set([Zp,Yp,jp]),M=new Set([Wi,Ba,Wl,ql,Wp,qp]),G=new Uint32Array(4),V=new Int32Array(4),C=new O;let L=null,D=null;const I=[],w=[];let P=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ia,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const Q=this;let j=!1,J=null,he=null,Me=null,ee=null;this._outputColorSpace=ra;let H=0,W=0,se=null,we=-1,Oe=null;const U=new Tn,te=new Tn;let ve=null;const Le=new Ft(0);let Ie=0,re=i.width,Ne=i.height,Ue=1,et=null,xt=null;const ut=new Tn(0,0,re,Ne),en=new Tn(0,0,re,Ne);let Tt=!1;const Ct=new em;let vt=!1,bt=!1;const Pt=new Mn,mn=new O,tn=new Tn,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function pn(){return se===null?Ue:1}let $=s;function Yt(E,F){return i.getContext(E,F)}try{const E={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:x,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Vp}`),i.addEventListener("webglcontextlost",fn,!1),i.addEventListener("webglcontextrestored",Zt,!1),i.addEventListener("webglcontextcreationerror",ai,!1),$===null){const F="webgl2";if($=Yt(F,E),$===null)throw Yt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(E){throw jt("WebGLRenderer: "+E.message),E}let Xt,z,T,ie,ue,_e,ke,Ye,xe,me,Ge,Ke,qe,We,lt,ft,mt,Z,He,Se,Xe,Qe,De;function st(){Xt=new DT($),Xt.init(),Xe=new SA($,Xt),z=new bT($,Xt,e,Xe),T=new MA($,Xt),z.reversedDepthBuffer&&g&&T.buffers.depth.setReversed(!0),he=$.createFramebuffer(),Me=$.createFramebuffer(),ee=$.createFramebuffer(),ie=new OT($),ue=new rA,_e=new yA($,Xt,T,ue,z,Xe,ie),ke=new NT(Q),Ye=new FS($),Qe=new yT($,Ye),xe=new LT($,Ye,ie,Qe),me=new PT($,xe,Ye,Qe,ie),Z=new zT($,z,_e),lt=new ET(ue),Ge=new sA(Q,ke,Xt,z,Qe,lt),Ke=new RA(Q,ue),qe=new lA,We=new pA(Xt),mt=new MT(Q,ke,T,me,A,m),ft=new vA(Q,me,z),De=new CA($,ie,z,T),He=new ST($,Xt,ie),Se=new UT($,Xt,ie),ie.programs=Ge.programs,Q.capabilities=z,Q.extensions=Xt,Q.properties=ue,Q.renderLists=qe,Q.shadowMap=ft,Q.state=T,Q.info=ie}st(),N!==Wi&&(P=new FT(N,i.width,i.height,h,l,c));const nt=new AA(Q,$);this.xr=nt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const E=Xt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Xt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Ue},this.setPixelRatio=function(E){E!==void 0&&(Ue=E,this.setSize(re,Ne,!1))},this.getSize=function(E){return E.set(re,Ne)},this.setSize=function(E,F,k=!0){if(nt.isPresenting){Mt("WebGLRenderer: Can't change size while VR device is presenting.");return}re=E,Ne=F,i.width=Math.floor(E*Ue),i.height=Math.floor(F*Ue),k===!0&&(i.style.width=E+"px",i.style.height=F+"px"),P!==null&&P.setSize(i.width,i.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(re*Ue,Ne*Ue).floor()},this.setDrawingBufferSize=function(E,F,k){re=E,Ne=F,Ue=k,i.width=Math.floor(E*k),i.height=Math.floor(F*k),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(N===Wi){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(U)},this.getViewport=function(E){return E.copy(ut)},this.setViewport=function(E,F,k,B){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,F,k,B),T.viewport(U.copy(ut).multiplyScalar(Ue).round())},this.getScissor=function(E){return E.copy(en)},this.setScissor=function(E,F,k,B){E.isVector4?en.set(E.x,E.y,E.z,E.w):en.set(E,F,k,B),T.scissor(te.copy(en).multiplyScalar(Ue).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(E){T.setScissorTest(Tt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){xt=E},this.getClearColor=function(E){return E.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,k=!0){let B=0;if(E){let q=!1;if(se!==null){const ye=se.texture.format;q=b.has(ye)}if(q){const ye=se.texture.type,be=M.has(ye),Te=mt.getClearColor(),ze=mt.getClearAlpha(),fe=Te.r,le=Te.g,Fe=Te.b;be?(G[0]=fe,G[1]=le,G[2]=Fe,G[3]=ze,$.clearBufferuiv($.COLOR,0,G)):(V[0]=fe,V[1]=le,V[2]=Fe,V[3]=ze,$.clearBufferiv($.COLOR,0,V))}else B|=$.COLOR_BUFFER_BIT}F&&(B|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(B|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&$.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),J=E},this.dispose=function(){i.removeEventListener("webglcontextlost",fn,!1),i.removeEventListener("webglcontextrestored",Zt,!1),i.removeEventListener("webglcontextcreationerror",ai,!1),mt.dispose(),qe.dispose(),We.dispose(),ue.dispose(),ke.dispose(),me.dispose(),Qe.dispose(),De.dispose(),Ge.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",yn),nt.removeEventListener("sessionend",Pn),ri.stop()};function fn(E){E.preventDefault(),n_("WebGLRenderer: Context Lost."),j=!0}function Zt(){n_("WebGLRenderer: Context Restored."),j=!1;const E=ie.autoReset,F=ft.enabled,k=ft.autoUpdate,B=ft.needsUpdate,q=ft.type;st(),ie.autoReset=E,ft.enabled=F,ft.autoUpdate=k,ft.needsUpdate=B,ft.type=q}function ai(E){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function si(E){const F=E.target;F.removeEventListener("dispose",si),Ha(F)}function Ha(E){ys(E),ue.remove(E)}function ys(E){const F=ue.get(E).programs;F!==void 0&&(F.forEach(function(k){Ge.releaseProgram(k)}),E.isShaderMaterial&&Ge.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,k,B,q,ye){F===null&&(F=hn);const be=q.isMesh&&q.matrixWorld.determinantAffine()<0,Te=Ta(E,F,k,B,q);T.setMaterial(B,be);let ze=k.index,fe=1;if(B.wireframe===!0){if(ze=xe.getWireframeAttribute(k),ze===void 0)return;fe=2}const le=k.drawRange,Fe=k.attributes.position;let pe=le.start*fe,it=(le.start+le.count)*fe;ye!==null&&(pe=Math.max(pe,ye.start*fe),it=Math.min(it,(ye.start+ye.count)*fe)),ze!==null?(pe=Math.max(pe,0),it=Math.min(it,ze.count)):Fe!=null&&(pe=Math.max(pe,0),it=Math.min(it,Fe.count));const ot=it-pe;if(ot<0||ot===1/0)return;Qe.setup(q,B,Te,k,ze);let gt,ht=He;if(ze!==null&&(gt=Ye.get(ze),ht=Se,ht.setIndex(gt)),q.isMesh)B.wireframe===!0?(T.setLineWidth(B.wireframeLinewidth*pn()),ht.setMode($.LINES)):ht.setMode($.TRIANGLES);else if(q.isLine){let Nt=B.linewidth;Nt===void 0&&(Nt=1),T.setLineWidth(Nt*pn()),q.isLineSegments?ht.setMode($.LINES):q.isLineLoop?ht.setMode($.LINE_LOOP):ht.setMode($.LINE_STRIP)}else q.isPoints?ht.setMode($.POINTS):q.isSprite&&ht.setMode($.TRIANGLES);if(q.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))ht.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Nt=q._multiDrawStarts,Y=q._multiDrawCounts,Be=q._multiDrawCount,Ve=ze?Ye.get(ze).bytesPerElement:1,ct=ue.get(B).currentProgram.getUniforms();for(let $e=0;$e<Be;$e++)ct.setValue($,"_gl_DrawID",$e),ht.render(Nt[$e]/Ve,Y[$e])}else if(q.isInstancedMesh)ht.renderInstances(pe,ot,q.count);else if(k.isInstancedBufferGeometry){const Nt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Y=Math.min(k.instanceCount,Nt);ht.renderInstances(pe,ot,Y)}else ht.render(pe,ot)};function sr(E,F,k){E.transparent===!0&&E.side===oa&&E.forceSinglePass===!1?(E.side=yi,E.needsUpdate=!0,Ea(E,F,k),E.side=ir,E.needsUpdate=!0,Ea(E,F,k),E.side=oa):Ea(E,F,k)}this.compile=function(E,F,k=null){k===null&&(k=E),D=We.get(k),D.init(F),w.push(D),k.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(D.pushLight(q),q.castShadow&&D.pushShadow(q))}),E!==k&&E.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(D.pushLight(q),q.castShadow&&D.pushShadow(q))}),D.setupLights();const B=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const ye=q.material;if(ye)if(Array.isArray(ye))for(let be=0;be<ye.length;be++){const Te=ye[be];sr(Te,k,q),B.add(Te)}else sr(ye,k,q),B.add(ye)}),D=w.pop(),B},this.compileAsync=function(E,F,k=null){const B=this.compile(E,F,k);return new Promise(q=>{function ye(){if(B.forEach(function(be){ue.get(be).currentProgram.isReady()&&B.delete(be)}),B.size===0){q(E);return}setTimeout(ye,10)}Xt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Ss=null;function ji(E){Ss&&Ss(E)}function yn(){ri.stop()}function Pn(){ri.start()}const ri=new Vv;ri.setAnimationLoop(ji),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(E){Ss=E,nt.setAnimationLoop(E),E===null?ri.stop():ri.start()},nt.addEventListener("sessionstart",yn),nt.addEventListener("sessionend",Pn),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;J!==null&&J.renderStart(E,F);const k=nt.enabled===!0&&nt.isPresenting===!0,B=P!==null&&(se===null||k)&&P.begin(Q,se);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(F),F=nt.getCamera()),E.isScene===!0&&E.onBeforeRender(Q,E,F,se),D=We.get(E,w.length),D.init(F),D.state.textureUnits=_e.getTextureUnits(),w.push(D),Pt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Ct.setFromProjectionMatrix(Pt,Pa,F.reversedDepth),bt=this.localClippingEnabled,vt=lt.init(this.clippingPlanes,bt),L=qe.get(E,I.length),L.init(),I.push(L),nt.enabled===!0&&nt.isPresenting===!0){const be=Q.xr.getDepthSensingMesh();be!==null&&Va(be,F,-1/0,Q.sortObjects)}Va(E,F,0,Q.sortObjects),L.finish(),Q.sortObjects===!0&&L.sort(et,xt,F.reversedDepth),Jt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Jt&&mt.addToRenderList(L,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),vt===!0&&lt.beginShadows();const q=D.state.shadowsArray;if(ft.render(q,E,F),vt===!0&&lt.endShadows(),(B&&P.hasRenderPass())===!1){const be=L.opaque,Te=L.transmissive;if(D.setupLights(),F.isArrayCamera){const ze=F.cameras;if(Te.length>0)for(let fe=0,le=ze.length;fe<le;fe++){const Fe=ze[fe];Ir(be,Te,E,Fe)}Jt&&mt.render(E);for(let fe=0,le=ze.length;fe<le;fe++){const Fe=ze[fe];Pr(L,E,Fe,Fe.viewport)}}else Te.length>0&&Ir(be,Te,E,F),Jt&&mt.render(E),Pr(L,E,F)}se!==null&&W===0&&(_e.updateMultisampleRenderTarget(se),_e.updateRenderTargetMipmap(se)),B&&P.end(Q),E.isScene===!0&&E.onAfterRender(Q,E,F),Qe.resetDefaultState(),we=-1,Oe=null,w.pop(),w.length>0?(D=w[w.length-1],_e.setTextureUnits(D.state.textureUnits),vt===!0&&lt.setGlobalState(Q.clippingPlanes,D.state.camera)):D=null,I.pop(),I.length>0?L=I[I.length-1]:L=null,J!==null&&J.renderEnd()};function Va(E,F,k,B){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLightProbeGrid)D.pushLightProbeGrid(E);else if(E.isLight)D.pushLight(E),E.castShadow&&D.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ct.intersectsSprite(E)){B&&tn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pt);const be=me.update(E),Te=E.material;Te.visible&&L.push(E,be,Te,k,tn.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ct.intersectsObject(E))){const be=me.update(E),Te=E.material;if(B&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),tn.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),tn.copy(be.boundingSphere.center)),tn.applyMatrix4(E.matrixWorld).applyMatrix4(Pt)),Array.isArray(Te)){const ze=be.groups;for(let fe=0,le=ze.length;fe<le;fe++){const Fe=ze[fe],pe=Te[Fe.materialIndex];pe&&pe.visible&&L.push(E,be,pe,k,tn.z,Fe)}}else Te.visible&&L.push(E,be,Te,k,tn.z,null)}}const ye=E.children;for(let be=0,Te=ye.length;be<Te;be++)Va(ye[be],F,k,B)}function Pr(E,F,k,B){const{opaque:q,transmissive:ye,transparent:be}=E;D.setupLightsView(k),vt===!0&&lt.setGlobalState(Q.clippingPlanes,k),B&&T.viewport(U.copy(B)),q.length>0&&ka(q,F,k),ye.length>0&&ka(ye,F,k),be.length>0&&ka(be,F,k),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Ir(E,F,k,B){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[B.id]===void 0){const pe=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[B.id]=new Fa(1,1,{generateMipmaps:!0,type:pe?vs:Wi,minFilter:Cr,samples:Math.max(4,z.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace})}const ye=D.state.transmissionRenderTarget[B.id],be=B.viewport||U;ye.setSize(be.z*Q.transmissionResolutionScale,be.w*Q.transmissionResolutionScale);const Te=Q.getRenderTarget(),ze=Q.getActiveCubeFace(),fe=Q.getActiveMipmapLevel();Q.setRenderTarget(ye),Q.getClearColor(Le),Ie=Q.getClearAlpha(),Ie<1&&Q.setClearColor(16777215,.5),Q.clear(),Jt&&mt.render(k);const le=Q.toneMapping;Q.toneMapping=Ia;const Fe=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),D.setupLightsView(B),vt===!0&&lt.setGlobalState(Q.clippingPlanes,B),ka(E,k,B),_e.updateMultisampleRenderTarget(ye),_e.updateRenderTargetMipmap(ye),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let it=0,ot=F.length;it<ot;it++){const gt=F[it],{object:ht,geometry:Nt,material:Y,group:Be}=gt;if(Y.side===oa&&ht.layers.test(B.layers)){const Ve=Y.side;Y.side=yi,Y.needsUpdate=!0,ba(ht,k,B,Nt,Y,Be),Y.side=Ve,Y.needsUpdate=!0,pe=!0}}pe===!0&&(_e.updateMultisampleRenderTarget(ye),_e.updateRenderTargetMipmap(ye))}Q.setRenderTarget(Te,ze,fe),Q.setClearColor(Le,Ie),Fe!==void 0&&(B.viewport=Fe),Q.toneMapping=le}function ka(E,F,k){const B=F.isScene===!0?F.overrideMaterial:null;for(let q=0,ye=E.length;q<ye;q++){const be=E[q],{object:Te,geometry:ze,group:fe}=be;let le=be.material;le.allowOverride===!0&&B!==null&&(le=B),Te.layers.test(k.layers)&&ba(Te,F,k,ze,le,fe)}}function ba(E,F,k,B,q,ye){E.onBeforeRender(Q,F,k,B,q,ye),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(Q,F,k,B,E,ye),q.transparent===!0&&q.side===oa&&q.forceSinglePass===!1?(q.side=yi,q.needsUpdate=!0,Q.renderBufferDirect(k,F,B,q,E,ye),q.side=ir,q.needsUpdate=!0,Q.renderBufferDirect(k,F,B,q,E,ye),q.side=oa):Q.renderBufferDirect(k,F,B,q,E,ye),E.onAfterRender(Q,F,k,B,q,ye)}function Ea(E,F,k){F.isScene!==!0&&(F=hn);const B=ue.get(E),q=D.state.lights,ye=D.state.shadowsArray,be=q.state.version,Te=Ge.getParameters(E,q.state,ye,F,k,D.state.lightProbeGridArray),ze=Ge.getProgramCacheKey(Te);let fe=B.programs;B.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,B.fog=F.fog;const le=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;B.envMap=ke.get(E.envMap||B.environment,le),B.envMapRotation=B.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,fe===void 0&&(E.addEventListener("dispose",si),fe=new Map,B.programs=fe);let Fe=fe.get(ze);if(Fe!==void 0){if(B.currentProgram===Fe&&B.lightsStateVersion===be)return fa(E,Te),Fe}else Te.uniforms=Ge.getUniforms(E),J!==null&&E.isNodeMaterial&&J.build(E,k,Te),E.onBeforeCompile(Te,Q),Fe=Ge.acquireProgram(Te,ze),fe.set(ze,Fe),B.uniforms=Te.uniforms;const pe=B.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(pe.clippingPlanes=lt.uniform),fa(E,Te),B.needsLights=ae(E),B.lightsStateVersion=be,B.needsLights&&(pe.ambientLightColor.value=q.state.ambient,pe.lightProbe.value=q.state.probe,pe.directionalLights.value=q.state.directional,pe.directionalLightShadows.value=q.state.directionalShadow,pe.spotLights.value=q.state.spot,pe.spotLightShadows.value=q.state.spotShadow,pe.rectAreaLights.value=q.state.rectArea,pe.ltc_1.value=q.state.rectAreaLTC1,pe.ltc_2.value=q.state.rectAreaLTC2,pe.pointLights.value=q.state.point,pe.pointLightShadows.value=q.state.pointShadow,pe.hemisphereLights.value=q.state.hemi,pe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,pe.spotLightMatrix.value=q.state.spotLightMatrix,pe.spotLightMap.value=q.state.spotLightMap,pe.pointShadowMatrix.value=q.state.pointShadowMatrix),B.lightProbeGrid=D.state.lightProbeGridArray.length>0,B.currentProgram=Fe,B.uniformsList=null,Fe}function ua(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Uu.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function fa(E,F){const k=ue.get(E);k.outputColorSpace=F.outputColorSpace,k.batching=F.batching,k.batchingColor=F.batchingColor,k.instancing=F.instancing,k.instancingColor=F.instancingColor,k.instancingMorph=F.instancingMorph,k.skinning=F.skinning,k.morphTargets=F.morphTargets,k.morphNormals=F.morphNormals,k.morphColors=F.morphColors,k.morphTargetsCount=F.morphTargetsCount,k.numClippingPlanes=F.numClippingPlanes,k.numIntersection=F.numClipIntersection,k.vertexAlphas=F.vertexAlphas,k.vertexTangents=F.vertexTangents,k.toneMapping=F.toneMapping}function Xa(E,F){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;C.setFromMatrixPosition(F.matrixWorld);for(let k=0,B=E.length;k<B;k++){const q=E[k];if(q.texture!==null&&q.boundingBox.containsPoint(C))return q}return null}function Ta(E,F,k,B,q){F.isScene!==!0&&(F=hn),_e.resetTextureUnits();const ye=F.fog,be=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?F.environment:null,Te=se===null?Q.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:qt.workingColorSpace,ze=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,fe=ke.get(B.envMap||be,ze),le=B.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Fe=!!k.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),pe=!!k.morphAttributes.position,it=!!k.morphAttributes.normal,ot=!!k.morphAttributes.color;let gt=Ia;B.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(gt=Q.toneMapping);const ht=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Nt=ht!==void 0?ht.length:0,Y=ue.get(B),Be=D.state.lights;if(vt===!0&&(bt===!0||E!==Oe)){const Et=E===Oe&&B.id===we;lt.setState(B,E,Et)}let Ve=!1;B.version===Y.__version?(Y.needsLights&&Y.lightsStateVersion!==Be.state.version||Y.outputColorSpace!==Te||q.isBatchedMesh&&Y.batching===!1||!q.isBatchedMesh&&Y.batching===!0||q.isBatchedMesh&&Y.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Y.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Y.instancing===!1||!q.isInstancedMesh&&Y.instancing===!0||q.isSkinnedMesh&&Y.skinning===!1||!q.isSkinnedMesh&&Y.skinning===!0||q.isInstancedMesh&&Y.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Y.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Y.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Y.instancingMorph===!1&&q.morphTexture!==null||Y.envMap!==fe||B.fog===!0&&Y.fog!==ye||Y.numClippingPlanes!==void 0&&(Y.numClippingPlanes!==lt.numPlanes||Y.numIntersection!==lt.numIntersection)||Y.vertexAlphas!==le||Y.vertexTangents!==Fe||Y.morphTargets!==pe||Y.morphNormals!==it||Y.morphColors!==ot||Y.toneMapping!==gt||Y.morphTargetsCount!==Nt||!!Y.lightProbeGrid!=D.state.lightProbeGridArray.length>0)&&(Ve=!0):(Ve=!0,Y.__version=B.version);let ct=Y.currentProgram;Ve===!0&&(ct=Ea(B,F,q),J&&B.isNodeMaterial&&J.onUpdateProgram(B,ct,Y));let $e=!1,tt=!1,at=!1;const yt=ct.getUniforms(),Ze=Y.uniforms;if(T.useProgram(ct.program)&&($e=!0,tt=!0,at=!0),B.id!==we&&(we=B.id,tt=!0),Y.needsLights){const Et=Xa(D.state.lightProbeGridArray,q);Y.lightProbeGrid!==Et&&(Y.lightProbeGrid=Et,tt=!0)}if($e||Oe!==E){T.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),yt.setValue($,"projectionMatrix",E.projectionMatrix),yt.setValue($,"viewMatrix",E.matrixWorldInverse);const Yn=yt.map.cameraPosition;Yn!==void 0&&Yn.setValue($,mn.setFromMatrixPosition(E.matrixWorld)),z.logarithmicDepthBuffer&&yt.setValue($,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&yt.setValue($,"isOrthographic",E.isOrthographicCamera===!0),Oe!==E&&(Oe=E,tt=!0,at=!0)}if(Y.needsLights&&(Be.state.directionalShadowMap.length>0&&yt.setValue($,"directionalShadowMap",Be.state.directionalShadowMap,_e),Be.state.spotShadowMap.length>0&&yt.setValue($,"spotShadowMap",Be.state.spotShadowMap,_e),Be.state.pointShadowMap.length>0&&yt.setValue($,"pointShadowMap",Be.state.pointShadowMap,_e)),q.isSkinnedMesh){yt.setOptional($,q,"bindMatrix"),yt.setOptional($,q,"bindMatrixInverse");const Et=q.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),yt.setValue($,"boneTexture",Et.boneTexture,_e))}q.isBatchedMesh&&(yt.setOptional($,q,"batchingTexture"),yt.setValue($,"batchingTexture",q._matricesTexture,_e),yt.setOptional($,q,"batchingIdTexture"),yt.setValue($,"batchingIdTexture",q._indirectTexture,_e),yt.setOptional($,q,"batchingColorTexture"),q._colorsTexture!==null&&yt.setValue($,"batchingColorTexture",q._colorsTexture,_e));const Ot=k.morphAttributes;if((Ot.position!==void 0||Ot.normal!==void 0||Ot.color!==void 0)&&Z.update(q,k,ct),(tt||Y.receiveShadow!==q.receiveShadow)&&(Y.receiveShadow=q.receiveShadow,yt.setValue($,"receiveShadow",q.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&F.environment!==null&&(Ze.envMapIntensity.value=F.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=DA()),tt){if(yt.setValue($,"toneMappingExposure",Q.toneMappingExposure),Y.needsLights&&wn(Ze,at),ye&&B.fog===!0&&Ke.refreshFogUniforms(Ze,ye),Ke.refreshMaterialUniforms(Ze,B,Ue,Ne,D.state.transmissionRenderTarget[E.id]),Y.needsLights&&Y.lightProbeGrid){const Et=Y.lightProbeGrid;Ze.probesSH.value=Et.texture,Ze.probesMin.value.copy(Et.boundingBox.min),Ze.probesMax.value.copy(Et.boundingBox.max),Ze.probesResolution.value.copy(Et.resolution)}Uu.upload($,ua(Y),Ze,_e)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Uu.upload($,ua(Y),Ze,_e),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&yt.setValue($,"center",q.center),yt.setValue($,"modelViewMatrix",q.modelViewMatrix),yt.setValue($,"normalMatrix",q.normalMatrix),yt.setValue($,"modelMatrix",q.matrixWorld),B.uniformsGroups!==void 0){const Et=B.uniformsGroups;for(let Yn=0,pi=Et.length;Yn<pi;Yn++){const Si=Et[Yn];De.update(Si,ct),De.bind(Si,ct)}}return ct}function wn(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function ae(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(E,F,k){const B=ue.get(E);B.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),ue.get(E.texture).__webglTexture=F,ue.get(E.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:k,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const k=ue.get(E);k.__webglFramebuffer=F,k.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,k=0){se=E,H=F,W=k;let B=null,q=!1,ye=!1;if(E){const Te=ue.get(E);if(Te.__useDefaultFramebuffer!==void 0){T.bindFramebuffer($.FRAMEBUFFER,Te.__webglFramebuffer),U.copy(E.viewport),te.copy(E.scissor),ve=E.scissorTest,T.viewport(U),T.scissor(te),T.setScissorTest(ve),we=-1;return}else if(Te.__webglFramebuffer===void 0)_e.setupRenderTarget(E);else if(Te.__hasExternalTextures)_e.rebindTextures(E,ue.get(E.texture).__webglTexture,ue.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const le=E.depthTexture;if(Te.__boundDepthTexture!==le){if(le!==null&&ue.has(le)&&(E.width!==le.image.width||E.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(E)}}const ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(ye=!0);const fe=ue.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(fe[F])?B=fe[F][k]:B=fe[F],q=!0):E.samples>0&&_e.useMultisampledRTT(E)===!1?B=ue.get(E).__webglMultisampledFramebuffer:Array.isArray(fe)?B=fe[k]:B=fe,U.copy(E.viewport),te.copy(E.scissor),ve=E.scissorTest}else U.copy(ut).multiplyScalar(Ue).floor(),te.copy(en).multiplyScalar(Ue).floor(),ve=Tt;if(k!==0&&(B=he),T.bindFramebuffer($.FRAMEBUFFER,B)&&T.drawBuffers(E,B),T.viewport(U),T.scissor(te),T.setScissorTest(ve),q){const Te=ue.get(E.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te.__webglTexture,k)}else if(ye){const Te=F;for(let ze=0;ze<E.textures.length;ze++){const fe=ue.get(E.textures[ze]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+ze,fe.__webglTexture,k,Te)}}else if(E!==null&&k!==0){const Te=ue.get(E.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Te.__webglTexture,k)}we=-1},this.readRenderTargetPixels=function(E,F,k,B,q,ye,be,Te=0){if(!(E&&E.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(ze=ze[be]),ze){T.bindFramebuffer($.FRAMEBUFFER,ze);try{const fe=E.textures[Te],le=fe.format,Fe=fe.type;if(E.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Te),!z.textureFormatReadable(le)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!z.textureTypeReadable(Fe)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-B&&k>=0&&k<=E.height-q&&$.readPixels(F,k,B,q,Xe.convert(le),Xe.convert(Fe),ye)}finally{const fe=se!==null?ue.get(se).__webglFramebuffer:null;T.bindFramebuffer($.FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(E,F,k,B,q,ye,be,Te=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(ze=ze[be]),ze)if(F>=0&&F<=E.width-B&&k>=0&&k<=E.height-q){T.bindFramebuffer($.FRAMEBUFFER,ze);const fe=E.textures[Te],le=fe.format,Fe=fe.type;if(E.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Te),!z.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!z.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pe=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,pe),$.bufferData($.PIXEL_PACK_BUFFER,ye.byteLength,$.STREAM_READ),$.readPixels(F,k,B,q,Xe.convert(le),Xe.convert(Fe),0);const it=se!==null?ue.get(se).__webglFramebuffer:null;T.bindFramebuffer($.FRAMEBUFFER,it);const ot=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Ny($,ot,4),$.bindBuffer($.PIXEL_PACK_BUFFER,pe),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,ye),$.deleteBuffer(pe),$.deleteSync(ot),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,k=0){const B=Math.pow(2,-k),q=Math.floor(E.image.width*B),ye=Math.floor(E.image.height*B),be=F!==null?F.x:0,Te=F!==null?F.y:0;_e.setTexture2D(E,0),$.copyTexSubImage2D($.TEXTURE_2D,k,0,0,be,Te,q,ye),T.unbindTexture()},this.copyTextureToTexture=function(E,F,k=null,B=null,q=0,ye=0){let be,Te,ze,fe,le,Fe,pe,it,ot;const gt=E.isCompressedTexture?E.mipmaps[ye]:E.image;if(k!==null)be=k.max.x-k.min.x,Te=k.max.y-k.min.y,ze=k.isBox3?k.max.z-k.min.z:1,fe=k.min.x,le=k.min.y,Fe=k.isBox3?k.min.z:0;else{const Ze=Math.pow(2,-q);be=Math.floor(gt.width*Ze),Te=Math.floor(gt.height*Ze),E.isDataArrayTexture?ze=gt.depth:E.isData3DTexture?ze=Math.floor(gt.depth*Ze):ze=1,fe=0,le=0,Fe=0}B!==null?(pe=B.x,it=B.y,ot=B.z):(pe=0,it=0,ot=0);const ht=Xe.convert(F.format),Nt=Xe.convert(F.type);let Y;F.isData3DTexture?(_e.setTexture3D(F,0),Y=$.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(_e.setTexture2DArray(F,0),Y=$.TEXTURE_2D_ARRAY):(_e.setTexture2D(F,0),Y=$.TEXTURE_2D),T.activeTexture($.TEXTURE0),T.pixelStorei($.UNPACK_FLIP_Y_WEBGL,F.flipY),T.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),T.pixelStorei($.UNPACK_ALIGNMENT,F.unpackAlignment);const Be=T.getParameter($.UNPACK_ROW_LENGTH),Ve=T.getParameter($.UNPACK_IMAGE_HEIGHT),ct=T.getParameter($.UNPACK_SKIP_PIXELS),$e=T.getParameter($.UNPACK_SKIP_ROWS),tt=T.getParameter($.UNPACK_SKIP_IMAGES);T.pixelStorei($.UNPACK_ROW_LENGTH,gt.width),T.pixelStorei($.UNPACK_IMAGE_HEIGHT,gt.height),T.pixelStorei($.UNPACK_SKIP_PIXELS,fe),T.pixelStorei($.UNPACK_SKIP_ROWS,le),T.pixelStorei($.UNPACK_SKIP_IMAGES,Fe);const at=E.isDataArrayTexture||E.isData3DTexture,yt=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const Ze=ue.get(E),Ot=ue.get(F),Et=ue.get(Ze.__renderTarget),Yn=ue.get(Ot.__renderTarget);T.bindFramebuffer($.READ_FRAMEBUFFER,Et.__webglFramebuffer),T.bindFramebuffer($.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let pi=0;pi<ze;pi++)at&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ue.get(E).__webglTexture,q,Fe+pi),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ue.get(F).__webglTexture,ye,ot+pi)),$.blitFramebuffer(fe,le,be,Te,pe,it,be,Te,$.DEPTH_BUFFER_BIT,$.NEAREST);T.bindFramebuffer($.READ_FRAMEBUFFER,null),T.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||ue.has(E)){const Ze=ue.get(E),Ot=ue.get(F);T.bindFramebuffer($.READ_FRAMEBUFFER,Me),T.bindFramebuffer($.DRAW_FRAMEBUFFER,ee);for(let Et=0;Et<ze;Et++)at?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ze.__webglTexture,q,Fe+Et):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ze.__webglTexture,q),yt?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ot.__webglTexture,ye,ot+Et):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ot.__webglTexture,ye),q!==0?$.blitFramebuffer(fe,le,be,Te,pe,it,be,Te,$.COLOR_BUFFER_BIT,$.NEAREST):yt?$.copyTexSubImage3D(Y,ye,pe,it,ot+Et,fe,le,be,Te):$.copyTexSubImage2D(Y,ye,pe,it,fe,le,be,Te);T.bindFramebuffer($.READ_FRAMEBUFFER,null),T.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else yt?E.isDataTexture||E.isData3DTexture?$.texSubImage3D(Y,ye,pe,it,ot,be,Te,ze,ht,Nt,gt.data):F.isCompressedArrayTexture?$.compressedTexSubImage3D(Y,ye,pe,it,ot,be,Te,ze,ht,gt.data):$.texSubImage3D(Y,ye,pe,it,ot,be,Te,ze,ht,Nt,gt):E.isDataTexture?$.texSubImage2D($.TEXTURE_2D,ye,pe,it,be,Te,ht,Nt,gt.data):E.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,ye,pe,it,gt.width,gt.height,ht,gt.data):$.texSubImage2D($.TEXTURE_2D,ye,pe,it,be,Te,ht,Nt,gt);T.pixelStorei($.UNPACK_ROW_LENGTH,Be),T.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ve),T.pixelStorei($.UNPACK_SKIP_PIXELS,ct),T.pixelStorei($.UNPACK_SKIP_ROWS,$e),T.pixelStorei($.UNPACK_SKIP_IMAGES,tt),ye===0&&F.generateMipmaps&&$.generateMipmap(Y),T.unbindTexture()},this.initRenderTarget=function(E){ue.get(E).__webglFramebuffer===void 0&&_e.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?_e.setTextureCube(E,0):E.isData3DTexture?_e.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?_e.setTexture2DArray(E,0):_e.setTexture2D(E,0),T.unbindTexture()},this.resetState=function(){H=0,W=0,se=null,T.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(e),i.unpackColorSpace=qt._getUnpackColorSpace()}}class UA{constructor(){this.ctx=null,this.isMuted=!1,this.engineOsc1=null,this.engineOsc2=null,this.engineFilter=null,this.engineGain=null,this.cylinderMod=null,this.cylinderModGain=null,this.screechNoise=null,this.screechFilter=null,this.screechGain=null,this.grindNoise=null,this.grindFilter=null,this.grindGain=null,this.hornOsc1=null,this.hornOsc2=null,this.hornGain=null,this.signalTimer=0,this.signalActive="OFF",this.masterGain=null}init(){if(!this.ctx)try{const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.setupMaster(),this.setupEngine(),this.setupScreech(),this.setupGrind(),this.setupHorn()}catch(e){console.error("Web Audio API not supported",e)}}setupMaster(){this.ctx&&(this.masterGain=this.ctx.createGain(),this.masterGain.gain.setValueAtTime(.5,this.ctx.currentTime),this.masterGain.connect(this.ctx.destination))}setupEngine(){!this.ctx||!this.masterGain||(this.engineOsc1=this.ctx.createOscillator(),this.engineOsc1.type="sawtooth",this.engineOsc2=this.ctx.createOscillator(),this.engineOsc2.type="triangle",this.cylinderMod=this.ctx.createOscillator(),this.cylinderMod.type="sawtooth",this.cylinderMod.frequency.setValueAtTime(8,this.ctx.currentTime),this.cylinderModGain=this.ctx.createGain(),this.cylinderModGain.gain.setValueAtTime(.15,this.ctx.currentTime),this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.Q.setValueAtTime(2,this.ctx.currentTime),this.engineGain=this.ctx.createGain(),this.engineGain.gain.setValueAtTime(0,this.ctx.currentTime),this.cylinderMod.connect(this.cylinderModGain),this.cylinderModGain.connect(this.engineGain.gain),this.engineOsc1.connect(this.engineFilter),this.engineOsc2.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOsc1.start(),this.engineOsc2.start(),this.cylinderMod.start())}setupScreech(){if(!this.ctx||!this.masterGain)return;const e=2*this.ctx.sampleRate,i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=i.getChannelData(0);for(let l=0;l<e;l++)s[l]=Math.random()*2-1;this.screechNoise=this.ctx.createBufferSource(),this.screechNoise.buffer=i,this.screechNoise.loop=!0,this.screechFilter=this.ctx.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.setValueAtTime(1100,this.ctx.currentTime),this.screechFilter.Q.setValueAtTime(3,this.ctx.currentTime),this.screechGain=this.ctx.createGain(),this.screechGain.gain.setValueAtTime(0,this.ctx.currentTime),this.screechNoise.connect(this.screechFilter),this.screechFilter.connect(this.screechGain),this.screechGain.connect(this.masterGain),this.screechNoise.start()}setupGrind(){if(!this.ctx||!this.masterGain)return;const e=1*this.ctx.sampleRate,i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=i.getChannelData(0);for(let l=0;l<e;l++)s[l]=Math.random()*2-1;this.grindNoise=this.ctx.createBufferSource(),this.grindNoise.buffer=i,this.grindNoise.loop=!0,this.grindFilter=this.ctx.createBiquadFilter(),this.grindFilter.type="bandpass",this.grindFilter.frequency.setValueAtTime(2400,this.ctx.currentTime),this.grindFilter.Q.setValueAtTime(8,this.ctx.currentTime),this.grindGain=this.ctx.createGain(),this.grindGain.gain.setValueAtTime(0,this.ctx.currentTime),this.grindNoise.connect(this.grindFilter),this.grindFilter.connect(this.grindGain),this.grindGain.connect(this.masterGain),this.grindNoise.start()}updateGrind(e){if(!this.ctx||!this.grindGain||this.isMuted)return;const i=Math.max(0,Math.min(.35,e*.35));this.grindGain.gain.setTargetAtTime(i,this.ctx.currentTime,.03),this.grindFilter&&this.grindFilter.frequency.setTargetAtTime(2200+e*600,this.ctx.currentTime,.05)}updateEngine(e,i,s,l,c){if(!this.ctx)return;if(this.isMuted){this.engineGain&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05);return}if(this.ctx.state==="suspended"&&this.ctx.resume(),!s){this.engineGain&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05);return}const f=32,h=Math.max(0,Math.min(1,e/8e3)),m=f+h*130,p=f*1.5+h*260;if(this.engineOsc1&&this.engineOsc2&&this.cylinderMod&&this.engineFilter&&this.engineGain){this.engineOsc1.frequency.setTargetAtTime(m,this.ctx.currentTime,.05),this.engineOsc2.frequency.setTargetAtTime(p,this.ctx.currentTime,.05);const x=4+h*35;this.cylinderMod.frequency.setTargetAtTime(x,this.ctx.currentTime,.05);const _=250+i*300+h*1200;this.engineFilter.frequency.setTargetAtTime(_,this.ctx.currentTime,.05);let g=.2+i*.35+h*.25;if(c){const y=.5+.5*Math.sin(this.ctx.currentTime*40);g*=.4+.4*y}this.engineGain.gain.setTargetAtTime(g,this.ctx.currentTime,.08)}}updateScreech(e){if(!this.ctx||!this.screechGain||!this.screechFilter||this.isMuted)return;if(e<.15){this.screechGain.gain.setTargetAtTime(0,this.ctx.currentTime,.15);return}const i=Math.min(.25,e*.12);this.screechGain.gain.setTargetAtTime(i,this.ctx.currentTime,.05);const s=1e3+Math.min(600,e*40);this.screechFilter.frequency.setTargetAtTime(s,this.ctx.currentTime,.05)}playStarter(){if(!this.ctx||!this.masterGain||this.isMuted)return;this.init();const e=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="triangle",i.frequency.setValueAtTime(65,e);const s=this.ctx.createGain();s.gain.setValueAtTime(.4,e),s.gain.exponentialRampToValueAtTime(.01,e+.6);const l=this.ctx.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(9,e);const c=this.ctx.createGain();c.gain.setValueAtTime(25,e),l.connect(c),c.connect(i.frequency),i.connect(s),s.connect(this.masterGain),l.start(e),i.start(e),l.stop(e+.7),i.stop(e+.7)}playGearShift(){if(!this.ctx||!this.masterGain||this.isMuted)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="triangle",i.frequency.setValueAtTime(140,e),i.frequency.exponentialRampToValueAtTime(45,e+.08);const s=this.ctx.createGain();s.gain.setValueAtTime(.35,e),s.gain.exponentialRampToValueAtTime(.01,e+.09),i.connect(s),s.connect(this.masterGain),i.start(e),i.stop(e+.1)}playCrash(e){if(!this.ctx||!this.masterGain||this.isMuted)return;const i=this.ctx.currentTime,s=Math.min(.8,e*.4),l=this.ctx.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(100,i),l.frequency.linearRampToValueAtTime(30,i+.4);const c=this.ctx.createGain();c.gain.setValueAtTime(s*.6,i),c.gain.exponentialRampToValueAtTime(.001,i+.4),l.connect(c),c.connect(this.masterGain),l.start(i),l.stop(i+.5);const f=this.ctx.createBuffer(1,.3*this.ctx.sampleRate,this.ctx.sampleRate),h=f.getChannelData(0);for(let _=0;_<f.length;_++)h[_]=Math.random()*2-1;const m=this.ctx.createBufferSource();m.buffer=f;const p=this.ctx.createBiquadFilter();p.type="lowpass",p.frequency.setValueAtTime(500,i);const x=this.ctx.createGain();x.gain.setValueAtTime(s*.8,i),x.gain.exponentialRampToValueAtTime(.001,i+.3),m.connect(p),p.connect(x),x.connect(this.masterGain),m.start(i),m.stop(i+.32)}playStall(){if(!this.ctx||!this.masterGain||this.isMuted)return;const e=this.ctx.currentTime;[0,.07,.14,.22].forEach((c,f)=>{const h=e+c,m=this.ctx.createOscillator();m.type="square",m.frequency.setValueAtTime(180-f*30,h),m.frequency.exponentialRampToValueAtTime(40,h+.05);const p=this.ctx.createGain(),x=.25-f*.04;p.gain.setValueAtTime(Math.max(.05,x),h),p.gain.exponentialRampToValueAtTime(.001,h+.07),m.connect(p),p.connect(this.masterGain),m.start(h),m.stop(h+.08)});const s=this.ctx.createOscillator();s.type="sine",s.frequency.setValueAtTime(70,e+.28),s.frequency.exponentialRampToValueAtTime(28,e+.5);const l=this.ctx.createGain();l.gain.setValueAtTime(.4,e+.28),l.gain.exponentialRampToValueAtTime(.001,e+.55),s.connect(l),l.connect(this.masterGain),s.start(e+.28),s.stop(e+.6)}playClutchDump(){if(!this.ctx||!this.masterGain||this.isMuted)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.setValueAtTime(120,e),i.frequency.exponentialRampToValueAtTime(35,e+.15);const s=this.ctx.createGain();s.gain.setValueAtTime(.35,e),s.gain.exponentialRampToValueAtTime(.001,e+.2),i.connect(s),s.connect(this.masterGain),i.start(e),i.stop(e+.22)}toggleMute(){return this.isMuted=!this.isMuted,this.masterGain&&this.ctx&&this.masterGain.gain.setValueAtTime(this.isMuted?0:.4,this.ctx.currentTime),this.isMuted}getMuteState(){return this.isMuted}setupHorn(){!this.ctx||!this.masterGain||(this.hornOsc1=this.ctx.createOscillator(),this.hornOsc1.type="sawtooth",this.hornOsc1.frequency.setValueAtTime(400,this.ctx.currentTime),this.hornOsc2=this.ctx.createOscillator(),this.hornOsc2.type="square",this.hornOsc2.frequency.setValueAtTime(500,this.ctx.currentTime),this.hornGain=this.ctx.createGain(),this.hornGain.gain.setValueAtTime(0,this.ctx.currentTime),this.hornOsc1.connect(this.hornGain),this.hornOsc2.connect(this.hornGain),this.hornGain.connect(this.masterGain),this.hornOsc1.start(),this.hornOsc2.start())}updateHorn(e){if(!this.ctx||!this.hornGain||this.isMuted)return;const i=e?.25:0;this.hornGain.gain.setTargetAtTime(i,this.ctx.currentTime,.02)}updateSignal(e,i){if(!this.isMuted){if(e==="OFF"){this.signalTimer=0,this.signalActive="OFF";return}e!==this.signalActive&&(this.signalActive=e,this.signalTimer=0),this.signalTimer-=i,this.signalTimer<=0&&(this.signalTimer=.4,this.playSignalTick())}}playSignalTick(){if(!this.ctx||!this.masterGain||this.isMuted)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="square",i.frequency.setValueAtTime(1200,e);const s=this.ctx.createGain();s.gain.setValueAtTime(.06,e),s.gain.exponentialRampToValueAtTime(.001,e+.04),i.connect(s),s.connect(this.masterGain),i.start(e),i.stop(e+.05)}playWarningBeep(){if(!this.ctx||!this.masterGain||this.isMuted)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="square",i.frequency.setValueAtTime(880,e);const s=this.ctx.createGain();s.gain.setValueAtTime(.08,e),s.gain.exponentialRampToValueAtTime(.001,e+.12),i.connect(s),s.connect(this.masterGain),i.start(e),i.stop(e+.13)}playDoor(e){if(!this.ctx||!this.masterGain||this.isMuted)return;const i=this.ctx.currentTime,s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(e?220:320,i),s.frequency.exponentialRampToValueAtTime(e?110:180,i+.25);const l=this.ctx.createGain();l.gain.setValueAtTime(.18,i),l.gain.exponentialRampToValueAtTime(.001,i+.3),s.connect(l),l.connect(this.masterGain),s.start(i),s.stop(i+.32)}playWiperSwipe(){if(!this.ctx||!this.masterGain||this.isMuted)return;const e=this.ctx.currentTime,i=.18*this.ctx.sampleRate,s=this.ctx.createBuffer(1,i,this.ctx.sampleRate),l=s.getChannelData(0);for(let m=0;m<i;m++)l[m]=(Math.random()*2-1)*(1-m/i);const c=this.ctx.createBufferSource();c.buffer=s;const f=this.ctx.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(700,e),f.Q.setValueAtTime(2,e);const h=this.ctx.createGain();h.gain.setValueAtTime(.12,e),h.gain.exponentialRampToValueAtTime(.001,e+.18),c.connect(f),f.connect(h),h.connect(this.masterGain),c.start(e),c.stop(e+.2)}playPedestrianHit(){if(!this.ctx||!this.masterGain||this.isMuted)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="sine",i.frequency.setValueAtTime(150,e),i.frequency.exponentialRampToValueAtTime(40,e+.25);const s=this.ctx.createGain();s.gain.setValueAtTime(.35,e),s.gain.exponentialRampToValueAtTime(.001,e+.3),i.connect(s),s.connect(this.masterGain),i.start(e),i.stop(e+.32)}playRefuel(){if(!this.ctx||!this.masterGain||this.isMuted)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="square",i.frequency.setValueAtTime(900,e);const s=this.ctx.createGain();s.gain.setValueAtTime(.12,e),s.gain.exponentialRampToValueAtTime(.001,e+.06),i.connect(s),s.connect(this.masterGain),i.start(e),i.stop(e+.07)}playRedLightAlarm(){if(!this.ctx||!this.masterGain||this.isMuted)return;const e=this.ctx.currentTime;for(let i=0;i<3;i++){const s=e+i*.18,l=this.ctx.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(880,s),l.frequency.exponentialRampToValueAtTime(440,s+.12);const c=this.ctx.createGain();c.gain.setValueAtTime(.2,s),c.gain.exponentialRampToValueAtTime(.001,s+.15),l.connect(c),c.connect(this.masterGain),l.start(s),l.stop(s+.16)}}}const wt=new UA,Op={[-1]:-3.4,0:0,1:3.6,2:2.2,3:1.5,4:1.1,5:.85,6:.68},Ou=3.8,zu=.42,En=850,Ma=8e3,OA=8500,zA=450,ev=1100,PA=250,tv=.35,Ih=.7,Fh=.22,nv=75,IA=8,er={THROTTLE_UP:1.6,THROTTLE_DOWN:4.5,BRAKE_UP:2.2,BRAKE_DOWN:5.5,CLUTCH_UP:3.2,CLUTCH_DOWN:5},la=[new O(0,0,0),new O(0,0,-100),new O(30,0,-180),new O(100,0,-220),new O(180,0,-220),new O(240,0,-160),new O(240,0,-80),new O(170,0,-30),new O(120,0,10),new O(120,0,90),new O(180,0,150),new O(270,0,160),new O(350,0,100),new O(350,0,-20),new O(400,0,-100),new O(480,0,-140),new O(560,0,-100),new O(580,0,0),new O(530,0,80),new O(450,0,160),new O(450,0,240),new O(500,0,310),new O(580,0,310),new O(650,0,240),new O(650,0,100),new O(720,0,20),new O(800,0,0),new O(880,0,-50),new O(950,0,-120),new O(950,0,-200),new O(880,0,-260),new O(760,0,-260),new O(680,0,-320),new O(640,0,-400),new O(680,0,-480),new O(780,0,-500),new O(900,0,-480),new O(1e3,0,-420),new O(1050,0,-320),new O(1050,0,-100),new O(1120,0,0),new O(1200,0,30),new O(1300,0,30),new O(1400,0,-20),new O(1450,0,-100),new O(1450,0,-200),new O(1380,0,-280),new O(1280,0,-320),new O(1150,0,-320)];function FA(){const r=[];return[{p:new O(25,0,-140),type:"cone",col:"#ff5500"},{p:new O(35,0,-145),type:"cone",col:"#ff5500"},{p:new O(45,0,-150),type:"cone",col:"#ff5500"},{p:new O(260,0,-120),type:"barrel",col:"#cc1111"},{p:new O(255,0,-100),type:"barrel",col:"#cc1111"},{p:new O(105,0,50),type:"container",col:"#2244aa"},{p:new O(210,0,150),type:"barrier",col:"#dddddd"},{p:new O(320,0,130),type:"barrier",col:"#dddddd"},{p:new O(370,0,40),type:"barrel",col:"#ffaa00"},{p:new O(430,0,120),type:"cone",col:"#ff5500"},{p:new O(430,0,200),type:"cone",col:"#ff5500"},{p:new O(550,0,270),type:"container",col:"#33aa33"},{p:new O(920,0,-90),type:"barrel",col:"#cc1111"},{p:new O(910,0,-230),type:"barrier",col:"#cc1111"},{p:new O(720,0,-290),type:"barrier",col:"#ffaa00"},{p:new O(1020,0,-210),type:"cone",col:"#ff5500"},{p:new O(1080,0,-50),type:"barrel",col:"#cc1111"},{p:new O(1350,0,0),type:"container",col:"#aa22aa"},{p:new O(1420,0,-150),type:"barrier",col:"#dddddd"}].forEach((i,s)=>{let l=1,c=1.2;i.type==="cone"?(l=.5,c=.8):i.type==="barrier"?(l=1.1,c=.9):i.type==="container"&&(l=2,c=2.6),r.push({id:`obs_${s}`,position:i.p,type:i.type,radius:l,height:c,color:i.col})}),r}function BA(){const r=[];return[5,10,18,26,34,42,la.length-1].forEach((i,s)=>{const l=la[i],c=la[i===la.length-1?i-1:i+1],f=new O().subVectors(c,l).normalize(),h=Math.atan2(f.x,f.z);r.push({position:l.clone(),width:26,rotationY:h})}),r}const ti={GRAVITY:9.81,MASS:1400,DRAG:.35,MAX_STEER:.52,STEER_SPEED:2.8,STEER_RETURN:4.5,STEER_RETURN_SPEED_GAIN:.04,BRAKE_FORCE:16e3,HANDBRAKE_FORCE:24e3,ENGINE_TORQUE:390};function Bh(r){if(r<=0)return 0;if(r<En)return Math.max(0,r/En)*.4;const e=Math.min(1,(r-En)/(Ma-En)),i=.85+.15*Math.sin(Math.PI*e),s=Math.min(1,e/.18);return Math.min(1,s*i)}function GA(r){if(r>=Ih)return 0;if(r<=tv)return 1;const e=(Ih-r)/(Ih-tv);return e*e*(3-2*e)}function Gh(r,e){const i=Op[e];return i===0?En:Math.abs(r)/zu*Math.abs(i)*Ou*60/(2*Math.PI)}function Hh(r){switch(r){case"RAINY":return{grip:.62,drag:.4,brakeFactor:.7,weatherEffectColor:"#3a4a66",visibility:90,ambientLight:.35,sunIntensity:.35};case"FOGGY":return{grip:.88,drag:.36,brakeFactor:.9,weatherEffectColor:"#9aa0a8",visibility:35,ambientLight:.45,sunIntensity:.3};case"SNOWY":return{grip:.45,drag:.42,brakeFactor:.55,weatherEffectColor:"#c8d2dc",visibility:120,ambientLight:.55,sunIntensity:.45};case"NIGHT":return{grip:1,drag:.35,brakeFactor:1,weatherEffectColor:"#050810",visibility:60,ambientLight:.1,sunIntensity:.05};case"SUNNY":default:return{grip:1,drag:.35,brakeFactor:1,weatherEffectColor:"#88aaff",visibility:300,ambientLight:.6,sunIntensity:1.2}}}const HA=8e-4,VA=.012,kA=6e-5,XA=15,WA=8,qA=6,Bl=22,iv=90,jA=110,YA=125,ZA=4.5,KA=14,QA=.4,JA=16,$A=55,av=18,ew=22,tw=18,nw=14,iw=12,aw=[{x:-380,z:380,rx:90,rz:60},{x:1480,z:380,rx:110,rz:80},{x:-200,z:-480,rx:80,rz:50}],sw=[{x:320,z:180,r:35},{x:880,z:60,r:28},{x:1280,z:-40,r:32}],sv=12,rw=3,rv=15,zp=30,ow=240,Kv=[{position:{x:200,z:-100},rotationY:0},{position:{x:700,z:-100},rotationY:Math.PI},{position:{x:1e3,z:-300},rotationY:0}],Qv=[{x:240,z:-160},{x:580,z:0},{x:950,z:-120},{x:1200,z:30}],Jv=[{position:{x:50,z:0},limit:50,rotationY:0},{position:{x:250,z:-180},limit:80,rotationY:Math.PI/4},{position:{x:600,z:-50},limit:100,rotationY:0},{position:{x:950,z:-200},limit:50,rotationY:Math.PI},{position:{x:1200,z:30},limit:30,rotationY:-Math.PI/2},{position:{x:1450,z:-200},limit:80,rotationY:Math.PI/2}];function lw(r,e,i,s,l,c){if(!l)return(Bl-r)*.05*c;const f=e/Ma,h=ZA*(.3+f*.7)+i*KA*f,m=1+s/80*QA,p=r>iv?(r-iv)*.4*m:0;return(h-p)*c}function cw(r,e,i,s,l){let f=$A/3.6;if(e){const A=Math.hypot(r.position.x-e.position.x,r.position.z-e.position.z);A<av&&(f*=Math.max(0,(A-4)/av))}if(i){const A=Math.hypot(r.position.x-i.position.x,r.position.z-i.position.z);A<zp&&A>5&&(i.state==="RED"?f=0:i.state==="YELLOW"&&(f*=.4))}r.speed+=(f-r.speed)*Math.min(1,l*2);const h=s.getLength(),m=r.speed*l/h;r.splineProgress+=m*r.direction,r.splineProgress>1&&(r.splineProgress-=1),r.splineProgress<0&&(r.splineProgress+=1);const p=new O;s.getPointAt(r.splineProgress,p),r.position.x=p.x,r.position.z=p.z;const x=new O,_=(r.splineProgress+.005*r.direction+1)%1;s.getPointAt(_,x);const g=x.x-p.x,y=x.z-p.z;r.heading=Math.atan2(g,y)}const Gl=14,Po=new vS(la,!0),uw=Po.getSpacedPoints(900);function $v(r,e){let i=1/0;for(const s of uw){const l=(s.x-r)**2+(s.z-e)**2;l<i&&(i=l)}return Math.sqrt(i)}function Vh(r,e,i=Gl*2){const l=Po.getLength(),c=[],f=[],h=[];for(let p=0;p<=1200;p++){const x=p/1200,_=Po.getPointAt(x%1),g=Po.getTangentAt(x%1),y=Math.hypot(g.x,g.z)||1,A=g.z/y,N=-g.x/y;if([r,e].forEach(([b,M],G)=>{c.push(_.x+A*b,M,_.z+N*b),f.push(G,x*l/i)}),p<1200){const b=p*2;h.push(b,b+2,b+1,b+1,b+2,b+3)}}const m=new ii;return m.setAttribute("position",new An(c,3)),m.setAttribute("uv",new An(f,2)),m.setIndex(h),m.computeVertexNormals(),m}function fw(){const r=[],e=[9080209,11119027,7106682,11577749,8030876,13154458,5598074],i={x:580,z:-80};for(let f=0;f<70;f++){const h=Math.random()*Math.PI*2,m=40+Math.random()*110,p=i.x+Math.cos(h)*m,x=i.z+Math.sin(h)*m;if(Hl(p,x,18))continue;const _=Math.random()<.3?"tower":Math.random()<.5?"office":Math.random()<.5?"shop":"house",g={tower:24+Math.random()*28,office:12+Math.random()*12,shop:5+Math.random()*3,house:4+Math.random()*2};r.push({position:{x:p,z:x},width:6+Math.random()*10,depth:6+Math.random()*10,height:g[_],color:e[Math.floor(Math.random()*e.length)],hasWindows:_!=="house",type:_})}const s={x:100,z:-50};for(let f=0;f<40;f++){const h=Math.random()*Math.PI*2,m=25+Math.random()*70,p=s.x+Math.cos(h)*m,x=s.z+Math.sin(h)*m;Hl(p,x,18)||r.push({position:{x:p,z:x},width:5+Math.random()*4,depth:5+Math.random()*4,height:3.5+Math.random()*2.5,color:[11577749,13154458,11119027,10259066][Math.floor(Math.random()*4)],hasWindows:!0,type:"house"})}const l={x:1100,z:-150};for(let f=0;f<28;f++){const h=Math.random()*Math.PI*2,m=30+Math.random()*70,p=l.x+Math.cos(h)*m,x=l.z+Math.sin(h)*m;Hl(p,x,18)||r.push({position:{x:p,z:x},width:10+Math.random()*10,depth:10+Math.random()*10,height:6+Math.random()*8,color:7106682,hasWindows:!1,type:"shop"})}const c={x:1400,z:200};for(let f=0;f<22;f++){const h=Math.random()*Math.PI*2,m=40+Math.random()*90,p=c.x+Math.cos(h)*m,x=c.z+Math.sin(h)*m;Hl(p,x,18)||r.push({position:{x:p,z:x},width:8+Math.random()*8,depth:8+Math.random()*8,height:30+Math.random()*40,color:e[Math.floor(Math.random()*e.length)],hasWindows:!0,type:"tower"})}return r}function dw(){const r=[];return[{x:300,z:100,count:60},{x:800,z:80,count:70},{x:1300,z:-200,count:50},{x:200,z:-350,count:60},{x:700,z:-400,count:45},{x:-200,z:100,count:50},{x:1500,z:-400,count:40}].forEach(i=>{for(let s=0;s<i.count;s++){const l=Math.random()*Math.PI*2,c=5+Math.random()*40,f=i.x+Math.cos(l)*c,h=i.z+Math.sin(l)*c;if(Hl(f,h,16))continue;const m=["pine","oak","palm"];r.push({position:{x:f,z:h},scale:.7+Math.random()*.8,type:m[Math.floor(Math.random()*m.length)]})}}),la.forEach((i,s)=>{if(s%3!==0)return;const l=la[(s+1)%la.length],c=l.x-i.x,f=l.z-i.z,h=Math.hypot(c,f);if(h<.01)return;const m=-f/h,p=c/h;for(const x of[-1,1]){const _=18+Math.random()*4;r.push({position:{x:i.x+m*_*x,z:i.z+p*_*x},scale:.6+Math.random()*.6,type:Math.random()<.5?"oak":"pine"})}}),r}function hw(){const r=[];return la.forEach((e,i)=>{if(i%2!==0)return;const s=la[(i+1)%la.length],l=s.x-e.x,c=s.z-e.z,f=Math.hypot(l,c);if(f<.01)return;const h=-c/f,m=l/f,p=Math.atan2(l,c);for(const x of[-1,1])r.push({position:{x:e.x+h*15*x,z:e.z+m*15*x},rotationY:p+(x===1?0:Math.PI)})}),r}function pw(){const r=[];return Jv.forEach(e=>{let i="speedLimit50";e.limit<=30?i="speedLimit30":e.limit<=50?i="speedLimit50":e.limit<=80?i="speedLimit80":i="speedLimit100";const s=la[0],l=s.x-e.position.x,c=s.z-e.position.z,f=Math.hypot(l,c)||1;r.push({position:{x:e.position.x+-c/f*16,z:e.position.z+l/f*16},rotationY:e.rotationY,type:i})}),r.push({position:{x:8,z:-8},rotationY:0,type:"stop"}),r.push({position:{x:240,z:-80},rotationY:Math.PI/4,type:"yield"}),r.push({position:{x:100,z:-220},rotationY:Math.PI/3,type:"curveAhead"}),r}function mw(r,e){const i=[],s=[3900150,15680580,16096779,1096065,9133302,15485081,440020,7041664,2042167,16708551],l=["sedan","suv","hatch","truck"];for(let c=0;c<e;c++){const f=c/e,h=Math.random()<.5?1:-1,m=new O;r.getPointAt(f,m),i.push({id:`npc_${c}`,position:{x:m.x,y:.4,z:m.z},heading:0,speed:10+Math.random()*8,color:s[Math.floor(Math.random()*s.length)],splineProgress:f,direction:h,bodyType:l[Math.floor(Math.random()*l.length)],isAlive:!0})}return i}function gw(r){const e=[],i=[16639626,16557477,12573694,12318672,16502760,15324671,16701354],s=[{x:100,z:-50},{x:580,z:-80},{x:1100,z:-150},{x:250,z:-180},{x:950,z:-200},{x:1450,z:-200}];for(let l=0;l<r;l++){const c=s[l%s.length],f=Math.random()*Math.PI*2,h=5+Math.random()*25;e.push({id:`ped_${l}`,position:{x:c.x+Math.cos(f)*h,y:0,z:c.z+Math.sin(f)*h},heading:Math.random()*Math.PI*2,speed:1+Math.random()*.8,walkPhase:Math.random()*Math.PI*2,isAlive:!0,color:i[Math.floor(Math.random()*i.length)]})}return e}function xw(r){const e=[];for(let i=0;i<r;i++)e.push({position:{x:(Math.random()-.5)*800,y:30+Math.random()*20,z:(Math.random()-.5)*600},velocity:{x:(Math.random()-.5)*6,y:0,z:(Math.random()-.5)*6},wingPhase:Math.random()*Math.PI*2});return e}function Hl(r,e,i){return $v(r,e)<i+6}function _w(r,e){let i=50,s=1/0;return Jv.forEach(l=>{const c=Math.hypot(l.position.x-r,l.position.z-e);c<s&&(s=c,i=l.limit)}),i}function vw(r,e){let i=null,s=1/0;return Qv.forEach((l,c)=>{const f=Math.hypot(l.x-r,l.z-e);f<s&&(s=f,i={position:{x:l.x,z:l.z},index:c})}),i}function Mw(r,e){let i=null,s=1/0;return Kv.forEach(l=>{const c=Math.hypot(l.position.x-r,l.position.z-e);c<s&&(s=c,i={position:l.position,rotationY:l.rotationY,distance:c})}),i}function yw(r){const e=[];for(let i=0;i<r;i++)e.push({position:{x:(Math.random()-.5)*2400,y:120+Math.random()*80,z:(Math.random()-.5)*2e3},scale:18+Math.random()*30,velocity:{x:.6+Math.random()*1.4,z:(Math.random()-.5)*.4}});return e}function Sw(r){const e=[];for(let i=0;i<r;i++){const s=i/r*Math.PI*2+Math.random()*.2,l=1300+Math.random()*400;e.push({position:{x:600+Math.cos(s)*l,z:-150+Math.sin(s)*l},height:80+Math.random()*120,radius:110+Math.random()*90,hasSnowCap:Math.random()<.6})}return e}function bw(){return aw.map(r=>({position:{x:r.x,z:r.z},rx:r.rx,rz:r.rz}))}function Ew(){return sw.map(r=>({position:{x:r.x,z:r.z},radius:r.r}))}function Tw(r=30,e=!1){const i=document.createElement("canvas");i.width=512,i.height=512;const s=i.getContext("2d");s.fillStyle="#3a3a40",s.fillRect(0,0,512,512);const l=s.getImageData(0,0,512,512),c=l.data;for(let h=0;h<c.length;h+=4){const m=(Math.random()-.5)*36;c[h]=Math.max(0,Math.min(255,c[h]+m)),c[h+1]=Math.max(0,Math.min(255,c[h+1]+m)),c[h+2]=Math.max(0,Math.min(255,c[h+2]+m))}s.putImageData(l,0,0);for(let h=0;h<220;h++){const m=60+Math.random()*80;s.fillStyle=`rgba(${m},${m},${m+6},0.6)`,s.beginPath(),s.arc(Math.random()*512,Math.random()*512,.8+Math.random()*1.8,0,Math.PI*2),s.fill()}s.strokeStyle="rgba(0,0,0,0.25)",s.lineWidth=.8;for(let h=0;h<8;h++){s.beginPath();let m=Math.random()*512,p=Math.random()*512;s.moveTo(m,p);for(let x=0;x<4;x++)m+=(Math.random()-.5)*60,p+=(Math.random()-.5)*60,s.lineTo(m,p);s.stroke()}if(e){s.fillStyle="#f3f3e8",s.fillRect(20,0,6,512),s.fillRect(486,0,6,512);for(let h=0;h<512;h+=64)s.fillRect(250,h,12,36)}const f=new zr(i);return f.wrapS=qi,f.wrapT=qi,f.repeat.set(r,r),f.anisotropy=8,f.needsUpdate=!0,f}function Aw(r=32,e=!1){const i=document.createElement("canvas");i.width=512,i.height=512;const s=i.getContext("2d");s.fillStyle=e?"#e8eef2":"#3a6a25",s.fillRect(0,0,512,512);const l=s.getImageData(0,0,512,512),c=l.data;for(let h=0;h<c.length;h+=4)if(e){const m=(Math.random()-.5)*14;c[h]=Math.max(0,Math.min(255,c[h]+m)),c[h+1]=Math.max(0,Math.min(255,c[h+1]+m)),c[h+2]=Math.max(0,Math.min(255,c[h+2]+m))}else{const m=(Math.random()-.5)*35;c[h]=Math.max(0,Math.min(255,c[h]+m*.5)),c[h+1]=Math.max(0,Math.min(255,c[h+1]+m)),c[h+2]=Math.max(0,Math.min(255,c[h+2]+m*.2))}s.putImageData(l,0,0),s.fillStyle=e?"rgba(200,210,220,0.5)":"rgba(30,55,18,0.4)";for(let h=0;h<18;h++){const m=Math.random()*512,p=Math.random()*512,x=15+Math.random()*45;s.beginPath(),s.arc(m,p,x,0,Math.PI*2),s.fill()}s.fillStyle=e?"rgba(255,255,255,0.4)":"rgba(120,180,80,0.3)";for(let h=0;h<12;h++){const m=Math.random()*512,p=Math.random()*512,x=8+Math.random()*30;s.beginPath(),s.arc(m,p,x,0,Math.PI*2),s.fill()}const f=new zr(i);return f.wrapS=qi,f.wrapT=qi,f.repeat.set(r,r),f.anisotropy=8,f.needsUpdate=!0,f}function ww(r,e,i,s=!1){const l=document.createElement("canvas");l.width=256,l.height=256;const c=l.getContext("2d");c.fillStyle=r,c.fillRect(0,0,256,256);const f=c.getImageData(0,0,256,256),h=f.data;for(let M=0;M<h.length;M+=4){const G=(Math.random()-.5)*18;h[M]=Math.max(0,Math.min(255,h[M]+G)),h[M+1]=Math.max(0,Math.min(255,h[M+1]+G)),h[M+2]=Math.max(0,Math.min(255,h[M+2]+G))}c.putImageData(f,0,0),c.fillStyle="rgba(0,0,0,0.12)";for(let M=0;M<256;M+=64)c.fillRect(M,0,6,256);c.fillStyle="rgba(0,0,0,0.18)";const m=256/Math.max(1,e);for(let M=0;M<=e;M++)c.fillRect(0,Math.floor(M*m)-2,256,3);const p=10,x=256-p*2,_=256-p*2,g=x/i*.7,y=_/e*.7,A=x/i,N=_/e;for(let M=0;M<e;M++)for(let G=0;G<i;G++){const V=p+G*A+(A-g)/2,C=p+M*N+(N-y)/2;if(c.fillStyle="#0d0d12",c.fillRect(V-1.5,C-1.5,g+3,y+3),s&&Math.random()<.6){const D=c.createLinearGradient(V,C,V,C+y);D.addColorStop(0,"#fff5b0"),D.addColorStop(.6,"#f4cf5a"),D.addColorStop(1,"#c8a040"),c.fillStyle=D}else{const D=c.createLinearGradient(V,C,V,C+y);D.addColorStop(0,"#3a4a55"),D.addColorStop(1,"#1a2530"),c.fillStyle=D}c.fillRect(V,C,g,y),c.fillStyle="rgba(255,255,255,0.22)",c.fillRect(V,C,g,y*.28),c.fillStyle="rgba(0,0,0,0.4)",c.fillRect(V+g/2-.5,C,1,y),c.fillRect(V,C+y/2-.5,g,1)}c.fillStyle="rgba(0,0,0,0.25)",c.fillRect(0,0,256,18);const b=new zr(l);return b.wrapS=qi,b.wrapT=qi,b.needsUpdate=!0,b}function ov(r,e){const i=document.createElement("canvas");i.width=32,i.height=512;const s=i.getContext("2d"),l=s.createLinearGradient(0,0,0,512);l.addColorStop(0,r),l.addColorStop(.55,e),l.addColorStop(1,e),s.fillStyle=l,s.fillRect(0,0,32,512);const c=new zr(i);return c.needsUpdate=!0,c}function Rw(r=6){const e=document.createElement("canvas");e.width=256,e.height=256;const i=e.getContext("2d"),s=i.createLinearGradient(0,0,256,256);s.addColorStop(0,"#1f5a7a"),s.addColorStop(1,"#2d6b8c"),i.fillStyle=s,i.fillRect(0,0,256,256),i.strokeStyle="rgba(160,210,240,0.45)",i.lineWidth=1;for(let c=0;c<256;c+=8){i.beginPath();for(let f=0;f<256;f+=4){const h=c+Math.sin((f+c)*.05)*2.5;f===0?i.moveTo(f,h):i.lineTo(f,h)}i.stroke()}i.fillStyle="rgba(255,255,255,0.4)";for(let c=0;c<25;c++)i.beginPath(),i.arc(Math.random()*256,Math.random()*256,.8,0,Math.PI*2),i.fill();const l=new zr(e);return l.wrapS=qi,l.wrapT=qi,l.repeat.set(r,r),l.needsUpdate=!0,l}function Cw(r=12){const e=document.createElement("canvas");e.width=256,e.height=256;const i=e.getContext("2d");i.fillStyle="#7b5a35",i.fillRect(0,0,256,256);const s=i.getImageData(0,0,256,256),l=s.data;for(let f=0;f<l.length;f+=4){const h=(Math.random()-.5)*32;l[f]=Math.max(0,Math.min(255,l[f]+h*.8)),l[f+1]=Math.max(0,Math.min(255,l[f+1]+h*.6)),l[f+2]=Math.max(0,Math.min(255,l[f+2]+h*.3))}i.putImageData(s,0,0);for(let f=0;f<40;f++)i.fillStyle=`rgba(60,40,20,${.3+Math.random()*.4})`,i.beginPath(),i.arc(Math.random()*256,Math.random()*256,1+Math.random()*2,0,Math.PI*2),i.fill();const c=new zr(e);return c.wrapS=qi,c.wrapT=qi,c.repeat.set(r,r),c.needsUpdate=!0,c}const Nw=({carState:r,setCarState:e,stats:i,setStats:s})=>{const l=Pe.useRef(null),c=Pe.useRef(null),f=Pe.useRef({}),h=Pe.useRef(r);Pe.useEffect(()=>{h.current=r},[r]);const m=Pe.useRef(r.isEngineOn),p=Pe.useRef(r.isStalled),x=Pe.useRef(!1),_=Pe.useRef(!1),g=Pe.useRef(!1),y=Pe.useRef(r.rpm),A=Pe.useRef(r.gear),N=Pe.useRef(r.fuel),b=Pe.useRef(r.engineTemp),M=Pe.useRef(!1),G=Pe.useRef(!1),V=Pe.useRef("OFF"),C=Pe.useRef(!1),L=Pe.useRef(!1),D=Pe.useRef(!1),I=Pe.useRef(!1),w=Pe.useRef(0),P=Pe.useRef(0),Q=Pe.useRef(!0),j=Pe.useRef(0),J=Pe.useRef(0),he=Pe.useRef(0),Me=Pe.useRef(0),ee=Pe.useRef(0),H=Pe.useRef(0),W=Pe.useRef(0),se=Pe.useRef(0),we=Pe.useRef(0),Oe=Pe.useRef(0);Pe.useEffect(()=>{m.current=r.isEngineOn,p.current=r.isStalled,y.current=r.rpm,A.current=r.gear},[]);const U=Pe.useRef(i);Pe.useEffect(()=>{U.current=i},[i]);const te=Pe.useRef(new PS),ve=Pe.useRef(new O(0,.4,0)),Le=Pe.useRef(new O(0,0,0)),Ie=Pe.useRef(Math.PI),re=Pe.useRef(0);Pe.useRef(0),Pe.useRef(!1);const Ne=Pe.useRef(BA()),Ue=Pe.useRef(FA()),et=Pe.useRef(0),xt=Pe.useRef(Po),ut=Pe.useRef([]),en=Pe.useRef([]),Tt=Pe.useRef([]),Ct=Pe.useRef([]),vt=Pe.useRef(null),bt=Pe.useRef(null),Pt=Pe.useRef(null),mn=Pe.useRef(new O),tn=Pe.useRef(null),hn=Pe.useRef(null),Jt=Pe.useRef(null),pn=Pe.useRef(null),$=Pe.useRef(null),Yt=Pe.useRef(null),Xt=Pe.useRef(null),z=Pe.useRef([]),T=Pe.useRef([]),ie=Pe.useRef([]),ue=Pe.useRef([]),_e=Pe.useRef(null),ke=Pe.useRef(null),Ye=Pe.useRef(null),xe=Pe.useRef(null),me=Pe.useRef(null),Ge=Pe.useRef(null),Ke=Pe.useRef(null),qe=Pe.useRef(null),We=Pe.useRef(null),lt=Pe.useRef(null),ft=Pe.useRef(null),mt=Pe.useRef(null),Z=Pe.useRef(null),He=Pe.useRef(null),Se=Pe.useRef(null),Xe=Pe.useRef(null),Qe=Pe.useRef([]),De=Pe.useRef([]),st=Pe.useRef([]),nt=Pe.useRef([]),fn=Pe.useRef([]),Zt=Pe.useRef([]),ai=Pe.useRef([]),si=Pe.useRef([]),Ha=Pe.useRef([]);Pe.useEffect(()=>{if(!l.current||!c.current)return;const ae=new oS;vt.current=ae;const E=Hh(i.weather),F=i.weather==="NIGHT"?{top:"#020817",bottom:"#1a1f3a"}:i.weather==="SNOWY"?{top:"#6b7a8c",bottom:"#aab4c0"}:i.weather==="RAINY"?{top:"#2a3038",bottom:"#5a6470"}:i.weather==="FOGGY"?{top:"#8a8d91",bottom:"#b5b8bc"}:{top:"#3a7bd5",bottom:"#c2d4e6"},k=ov(F.top,F.bottom),B=new vi(1800,32,16),q=new _i({map:k,side:yi,fog:!1}),ye=new je(B,q);ae.add(ye),He.current=ye,ae.background=new Ft(E.weatherEffectColor),ae.fog=new Hu(E.weatherEffectColor,i.weather==="FOGGY"?.025:.002);const be=l.current.clientWidth,Te=l.current.clientHeight,ze=new LA({canvas:c.current,antialias:!0,powerPreference:"high-performance"});ze.setSize(be,Te),ze.setPixelRatio(Math.min(window.devicePixelRatio,2)),ze.shadowMap.enabled=!0,ze.shadowMap.type=mv,ze.toneMapping=kp,ze.toneMappingExposure=1.05,bt.current=ze;const fe=new Ri(60,be/Te,.1,4e3);Pt.current=fe;const le=new wS(12112127,5917232,.85);ae.add(le),mt.current=le;const Fe=new US(16777215,Math.max(.55,E.ambientLight));ae.add(Fe),ft.current=Fe;const pe=new R_(16774360,Math.max(.85,E.sunIntensity));pe.position.set(100,150,50),pe.castShadow=!0,pe.shadow.mapSize.width=2048,pe.shadow.mapSize.height=2048,pe.shadow.camera.near=.5,pe.shadow.camera.far=600;const it=180;pe.shadow.camera.left=-it,pe.shadow.camera.right=it,pe.shadow.camera.top=it,pe.shadow.camera.bottom=-it,pe.shadow.bias=-3e-4,ae.add(pe),lt.current=pe;const ot=new R_(13162239,.35);ot.position.set(-100,80,-50),ae.add(ot),Z.current=ot;const gt=new je(new vi(15,16,16),new _i({color:16772744,fog:!1}));gt.position.set(300,200,-200),ae.add(gt),Xe.current=gt;const ht=new je(new vi(10,16,16),new _i({color:14544639,fog:!1}));ht.position.set(-300,200,-200),ht.visible=!1,ae.add(ht),Se.current=ht,Va(ae),ri(ae);const Nt=new bn;ae.add(Nt),Ke.current=Nt;const Y=new bn;ae.add(Y),qe.current=Y;const Be=new bn;ae.add(Be),We.current=Be,ut.current=mw(xt.current,JA),ut.current.forEach(tt=>{const at=Pr(tt);ae.add(at),Qe.current.push(at)}),en.current=gw(ew),en.current.forEach(tt=>{const at=Ir(tt);ae.add(at),De.current.push(at)}),Tt.current=xw(nw),Tt.current.forEach(tt=>{const at=ka();ae.add(at),st.current.push(at)}),Ct.current=Qv.map((tt,at)=>({position:{x:tt.x,z:tt.z},state:at%2===0?"GREEN":"RED",timer:at%2===0?sv:rv})),Ct.current.forEach(tt=>{const at=ba(tt);ae.add(at),nt.current.push(at)}),i.weather==="RAINY"&&yn(ae),i.weather==="SNOWY"&&Pn(ae),te.current.start();const Ve=new ResizeObserver(tt=>{if(!tt||tt.length===0)return;const{width:at,height:yt}=tt[0].contentRect;Pt.current&&bt.current&&(Pt.current.aspect=at/yt,Pt.current.updateProjectionMatrix(),bt.current.setSize(at,yt))});Ve.observe(l.current);let ct=requestAnimationFrame($e);function $e(){Ea(),Ta(),bt.current&&vt.current&&Pt.current&&bt.current.render(vt.current,Pt.current),ct=requestAnimationFrame($e)}return()=>{cancelAnimationFrame(ct),Ve.disconnect(),bt.current&&bt.current.dispose(),wt.updateScreech(0),wt.updateHorn(!1)}},[i.weather]),Pe.useEffect(()=>{if(!vt.current)return;const ae=Hh(i.weather);if(vt.current.background=new Ft(ae.weatherEffectColor),vt.current.fog=new Hu(ae.weatherEffectColor,i.weather==="FOGGY"?.025:.002),He.current){const E=i.weather==="NIGHT"?{top:"#020817",bottom:"#1a1f3a"}:i.weather==="SNOWY"?{top:"#6b7a8c",bottom:"#aab4c0"}:i.weather==="RAINY"?{top:"#2a3038",bottom:"#5a6470"}:i.weather==="FOGGY"?{top:"#8a8d91",bottom:"#b5b8bc"}:{top:"#3a7bd5",bottom:"#c2d4e6"},F=ov(E.top,E.bottom);He.current.material.map=F,He.current.material.needsUpdate=!0}ft.current&&(ft.current.intensity=Math.max(.55,ae.ambientLight)),lt.current&&(lt.current.intensity=Math.max(.85,ae.sunIntensity)),mt.current&&(mt.current.intensity=i.weather==="NIGHT"?.4:.85),Z.current&&(Z.current.intensity=i.weather==="NIGHT"?.15:.35),i.weather==="RAINY"?!me.current&&vt.current&&yn(vt.current):me.current&&vt.current&&(vt.current.remove(me.current),me.current=null),i.weather==="SNOWY"?!Ge.current&&vt.current&&Pn(vt.current):Ge.current&&vt.current&&(vt.current.remove(Ge.current),Ge.current=null)},[i.weather]),Pe.useEffect(()=>{const ae=F=>{const k=F.key.toLowerCase();if(f.current[F.key]=!0,f.current[k]=!0,k==="i"){if(g.current)return;m.current?(m.current=!1,y.current=0,e(B=>({...B,isEngineOn:!1,rpm:0}))):sr()}k==="c"&&s(B=>{let q="CHASE";return B.cameraView==="CHASE"?q="COCKPIT":B.cameraView==="COCKPIT"?q="BUMPER":B.cameraView==="BUMPER"&&(q="DRONE"),{...B,cameraView:q}}),k==="q"&&ys(-1),k==="e"&&ys(1),k==="r"&&ji(),k==="l"&&(M.current=!M.current,M.current||(G.current=!1),e(B=>({...B,headlightsOn:M.current,highBeamOn:G.current}))),k==="k"&&M.current&&(G.current=!G.current,e(B=>({...B,highBeamOn:G.current}))),k==="h"&&(D.current=!0,e(B=>({...B,hornActive:!0}))),k==="z"&&(V.current=V.current==="LEFT"?"OFF":"LEFT",e(B=>({...B,turnSignal:V.current}))),k==="x"&&(V.current=V.current==="RIGHT"?"OFF":"RIGHT",e(B=>({...B,turnSignal:V.current}))),k==="j"&&(V.current=V.current==="HAZARD"?"OFF":"HAZARD",e(B=>({...B,turnSignal:V.current}))),k==="b"&&(C.current=!C.current,wt.playDoor(!1),e(B=>({...B,seatbeltOn:C.current}))),k==="f"&&(L.current=!L.current,wt.playDoor(!L.current),e(B=>({...B,doorClosed:L.current,isDoorOpen:!L.current}))),k==="v"&&(I.current=!I.current,e(B=>({...B,wipersOn:I.current})))},E=F=>{f.current[F.key]=!1,f.current[F.key.toLowerCase()]=!1,F.key.toLowerCase()==="h"&&(D.current=!1,e(B=>({...B,hornActive:!1})))};return window.addEventListener("keydown",ae),window.addEventListener("keyup",E),()=>{window.removeEventListener("keydown",ae),window.removeEventListener("keyup",E)}},[]);const ys=ae=>{const E=A.current,F=Math.max(-1,Math.min(6,E+ae));if(F===E)return;const k=U.current.clutchInputActive,B=f.current.Shift||f.current.shift,q=k?B:Me.current>.5;if(F===-1&&Le.current.length()*3.6>IA){ee.current=.4,_.current=!0,wt.updateGrind(.8);return}if(k&&!q&&m.current){ee.current=.35,_.current=!0,wt.updateGrind(.9),y.current=Math.max(En,y.current+(Math.random()-.5)*400),e(Te=>({...Te,isGrinding:!0}));return}wt.playGearShift();let ye=y.current;const be=Le.current.dot(new O(Math.sin(Ie.current),0,Math.cos(Ie.current)));if(F===0)ye=Math.max(En,y.current);else if(E===0){const Te=Gh(be,F);ye=Math.max(En,Math.min(Ma,Te))}else{const Te=Gh(be,F);ye=Math.max(En,Math.min(Ma,Te))}A.current=F,y.current=ye,_.current=!1,e(Te=>({...Te,gear:F,rpm:Math.round(ye),isGrinding:!1}))},sr=()=>{if(g.current)return;const ae=U.current.clutchInputActive,E=f.current.Shift||f.current.shift,F=A.current;if(ae&&F!==0&&!E){g.current=!0,_.current=!0,ee.current=.3,wt.playStarter(),wt.updateGrind(.7);const k=F===-1?-1:1,B=new O(Math.sin(Ie.current),0,Math.cos(Ie.current));Le.current.addScaledVector(B,k*1.2),setTimeout(()=>{g.current=!1,_.current=!1,wt.updateGrind(0),wt.playStall(),m.current=!1,p.current=!0,y.current=0,e(q=>({...q,isEngineOn:!1,isStalled:!0,rpm:0,isCranking:!1,isGrinding:!1}))},500);return}if(N.current<=0){Ss();return}g.current=!0,e(k=>({...k,isCranking:!0})),wt.playStarter(),setTimeout(()=>{if(g.current=!1,ae&&A.current!==0&&!(f.current.Shift||f.current.shift)){wt.playStall();const B=A.current===-1?-1:1,q=new O(Math.sin(Ie.current),0,Math.cos(Ie.current));Le.current.addScaledVector(q,B*1.2),m.current=!1,p.current=!0,y.current=0,e(ye=>({...ye,isEngineOn:!1,isStalled:!0,rpm:0,isCranking:!1}));return}m.current=!0,p.current=!1,y.current=En,e(B=>({...B,isEngineOn:!0,rpm:En,isStalled:!1,isCranking:!1}))},700)},Ss=()=>{wt.playWarningBeep()},ji=()=>{ve.current.set(0,.4,0),Le.current.set(0,0,0),Ie.current=Math.PI,re.current=0,m.current=!1,p.current=!1,x.current=!1,_.current=!1,g.current=!1,y.current=0,A.current=0,j.current=0,J.current=0,he.current=0,Me.current=0,ee.current=0,N.current=78,b.current=Bl,M.current=!1,G.current=!1,V.current="OFF",C.current=!1,L.current=!1,D.current=!1,I.current=!1,w.current=0,P.current=0,Q.current=!0,wt.updateGrind(0),wt.updateScreech(0),wt.updateHorn(!1),e(ae=>({...ae,speedKmh:0,rpm:0,gear:0,isEngineOn:!1,steeringAngle:0,isDrifting:!1,damage:0,isStalled:!1,isBogging:!1,isGrinding:!1,isCranking:!1,clutchPosition:0,throttleInput:0,brakeInput:0,clutchPressed:!1,handbrakeActive:!1,fuel:78,engineTemp:Bl,headlightsOn:!1,highBeamOn:!1,turnSignal:"OFF",seatbeltOn:!1,doorClosed:!1,hornActive:!1,wipersOn:!1,odometer:0,tripMeter:0,isOverheating:!1,isLowFuel:!1,isDoorOpen:!0,isSeatbeltOff:!0,isSpeeding:!1,handbrakeEngaged:!0})),s(ae=>({...ae,checkpointIdx:0,isFinished:!1,timer:0,isStarted:!1,pedestriansHit:0,npcCollisions:0,redLightsRun:0}))},yn=ae=>{const F=new ii,k=new Float32Array(3500*3),B=new Float32Array(3500);for(let be=0;be<3500*3;be+=3)k[be]=Math.random()*400-200,k[be+1]=Math.random()*80+5,k[be+2]=Math.random()*400-200,B[be/3]=Math.random()*25+20;F.setAttribute("position",new ca(k,3));const q=new Np({color:10070732,size:.12,transparent:!0,opacity:.45}),ye=new v_(F,q);ae.add(ye),me.current=ye,ye.velocities=B},Pn=ae=>{const F=new ii,k=new Float32Array(2e3*3),B=new Float32Array(2e3);for(let be=0;be<2e3*3;be+=3)k[be]=Math.random()*400-200,k[be+1]=Math.random()*80+5,k[be+2]=Math.random()*400-200,B[be/3]=Math.random()*2+1;F.setAttribute("position",new ca(k,3));const q=new Np({color:16777215,size:.25,transparent:!0,opacity:.85}),ye=new v_(F,q);ae.add(ye),Ge.current=ye,ye.velocities=B},ri=ae=>{const E=new bn;E.castShadow=!0,E.receiveShadow=!0;const F=15080476,k=new St({color:F,roughness:.15,metalness:.75}),B=new St({color:2236962,roughness:.4,metalness:.3}),q=new St({color:1118485,roughness:.1,metalness:.9,transparent:!0,opacity:.75}),ye=new St({color:1579032,roughness:.85}),be=new St({color:11908533,metalness:.9,roughness:.2}),Te=new je(new zt(1.8,.4,4.4),k);Te.position.y=.25,Te.castShadow=!0,Te.receiveShadow=!0,E.add(Te);const ze=new je(new zt(1.4,.5,2),q);ze.position.set(0,.65,-.2),ze.castShadow=!0,E.add(ze);const fe=new zt(.08,.3,.08),le=new je(fe,B);le.position.set(-.7,.5,-2);const Fe=le.clone();Fe.position.x=.7,E.add(le),E.add(Fe);const pe=new je(new zt(1.8,.05,.4),B);pe.position.set(0,.65,-2),pe.castShadow=!0,E.add(pe);const it=new _i({color:16777198}),ot=new je(new zt(.2,.1,.1),it);ot.position.set(-.7,.3,2.15);const gt=ot.clone();gt.position.x=.7,E.add(ot),E.add(gt),T.current=[ot,gt];const ht=new CS(16775917,0,60,Math.PI/5,.5,1);ht.position.set(-.7,.3,2.15),ht.castShadow=!0,ht.shadow.mapSize.width=512,ht.shadow.mapSize.height=512;const Nt=new Ln;Nt.position.set(-.7,0,20),E.add(Nt),ht.target=Nt;const Y=ht.clone();Y.position.x=.7;const Be=new Ln;Be.position.set(.7,0,20),E.add(Be),Y.target=Be,E.add(ht),E.add(Y),z.current=[ht,Y];const Ve=new zt(.2,.08,.05),ct=new St({color:6684672,roughness:.5}),$e=new St({color:6684672,roughness:.5}),tt=new je(Ve,ct);tt.position.set(-.7,.35,-2.18);const at=new je(Ve,$e);at.position.set(.7,.35,-2.18),E.add(tt),E.add(at),ie.current=[tt,at];const yt=new zt(.15,.06,.05),Ze=new St({color:2236962,roughness:.5,emissive:0}),Ot=new St({color:2236962,roughness:.5,emissive:0}),Et=new je(yt,Ze);Et.position.set(-.4,.35,-2.19);const Yn=new je(yt,Ot);Yn.position.set(.4,.35,-2.19),E.add(Et),E.add(Yn),ue.current=[Et,Yn];const pi=new zt(.12,.08,.05),Si=li=>new St({color:li,roughness:.4,emissive:0}),Zn=new je(pi,Si(16746496));Zn.position.set(-.85,.3,2.15);const da=new je(pi,Si(16746496));da.position.set(.85,.3,2.15);const Ci=new je(pi,Si(16746496));Ci.position.set(-.85,.35,-2.18);const oi=new je(pi,Si(16746496));oi.position.set(.85,.35,-2.18),E.add(Zn),E.add(da),E.add(Ci),E.add(oi),_e.current=Zn,ke.current=da,Ye.current=Ci,xe.current=oi;const Yi=new Xi(.06,.06,.4,8);Yi.rotateX(Math.PI/2);const bs=new je(Yi,be);bs.position.set(-.5,.1,-2.15);const Wa=bs.clone();Wa.position.x=.5,E.add(bs),E.add(Wa);const Ni=new Xi(.42,.42,.32,16);Ni.rotateZ(Math.PI/2);const gn=new Xi(.24,.24,.34,12);gn.rotateZ(Math.PI/2);const Rn=()=>{const li=new bn,Ql=new je(Ni,ye),ja=new je(gn,be),Ya=new zt(.1,.18,.15),Ki=new je(Ya,new _i({color:14487825}));return Ki.position.set(0,.15,0),li.add(Ql),li.add(ja),li.add(Ki),li.castShadow=!0,li},Di=Rn();Di.position.set(-.95,.1,1.4),E.add(Di),hn.current=Di;const Wn=Rn();Wn.position.set(.95,.1,1.4),E.add(Wn),Jt.current=Wn;const mi=Rn();mi.position.set(-.95,.1,-1.4),E.add(mi),pn.current=mi;const Aa=Rn();Aa.position.set(.95,.1,-1.4),E.add(Aa),$.current=Aa;const Kn=new bn;Kn.position.set(0,.45,.3);const Fr=new je(new zt(1.2,.25,.4),B);Kn.add(Fr);const Li=new bn;Li.position.set(-.35,.15,-.15),Li.rotation.x=-Math.PI/6;const Es=new je(new Vu(.18,.03,8,24),B);Li.add(Es);const Br=new je(new zt(.3,.03,.03),be);Li.add(Br),Kn.add(Li),Yt.current=Li;const Cn=new bn;Cn.position.set(.1,.05,-.1);const Zi=new je(new Xi(.015,.015,.15,8),be);Cn.add(Zi);const qa=new je(new vi(.035,8,8),B);qa.position.y=.08,Cn.add(qa),Kn.add(Cn),Xt.current=Cn,E.add(Kn),ae.add(E),tn.current=E},Va=ae=>{const k=new Dr(3500,3500,140,140),B=k.attributes.position;for(let Y=0;Y<B.count;Y++){const Be=B.getX(Y),Ve=B.getY(Y),ct=Math.min(1,Math.max(0,($v(Be,-Ve)-110)/250)),$e=Math.sin(Be*.0035)*6+Math.cos(Ve*.0042)*5+Math.sin((Be+Ve)*.0019)*9+Math.cos(Be*8e-4-Ve*.0011)*4;B.setZ(Y,$e*ct)}k.computeVertexNormals(),k.rotateX(-Math.PI/2);const q=Aw(60,i.weather==="SNOWY"),ye=new St({map:q,color:16777215,roughness:i.weather==="RAINY"?.85:.95,metalness:0}),be=new je(k,ye);be.position.y=-.05,be.receiveShadow=!0,ae.add(be);const Te=Rw(8);bw().forEach(Y=>{const Be=new Dr(Y.rx*2,Y.rz*2,8,8),Ve=new St({map:Te,color:2976652,roughness:.15,metalness:.4,transparent:!0,opacity:.92}),ct=new je(Be,Ve);ct.rotation.x=-Math.PI/2,ct.position.set(Y.position.x,.05,Y.position.z),ae.add(ct),ai.current.push(ct)});const ze=Cw(6);Ew().forEach(Y=>{const Be=new tm(Y.radius,32),Ve=new St({color:7047738,roughness:.9,map:ze}),ct=new je(Be,Ve);ct.rotation.x=-Math.PI/2,ct.position.set(Y.position.x,.02,Y.position.z),ct.receiveShadow=!0,ae.add(ct)}),Sw(iw).forEach(Y=>{const Be=new bn,Ve=new Lo(Y.radius,Y.height,8,1),ct=new St({color:4871520,roughness:.95,flatShading:!0}),$e=new je(Ve,ct);if($e.position.y=Y.height/2,Be.add($e),Y.hasSnowCap){const tt=new Lo(Y.radius*.45,Y.height*.35,8,1),at=new St({color:16119802,roughness:.6}),yt=new je(tt,at);yt.position.y=Y.height*.825,Be.add(yt)}Be.position.set(Y.position.x,0,Y.position.z),ae.add(Be)}),yw(tw).forEach(Y=>{const Be=new bn,Ve=new St({color:i.weather==="NIGHT"?4475477:16645629,roughness:1,flatShading:!0,transparent:!0,opacity:.85});for(let ct=0;ct<5;ct++){const $e=new je(new vi(.55+Math.random()*.3,8,6),Ve);$e.position.set((Math.random()-.5)*1.5,(Math.random()-.5)*.4,(Math.random()-.5)*1.5),Be.add($e)}Be.position.set(Y.position.x,Y.position.y,Y.position.z),Be.scale.setScalar(Y.scale),Be.userData=Y,ae.add(Be),Zt.current.push(Be)}),xt.current=Po;const le=Tw(30,!1),Fe=new St({map:le,color:16777215,roughness:i.weather==="RAINY"?.25:.85,metalness:i.weather==="RAINY"?.35:.05}),pe=new je(Vh([-Gl,.05],[Gl,.05]),Fe);pe.receiveShadow=!0,ae.add(pe);const it=new St({color:16775368,emissive:16775368,emissiveIntensity:.15,roughness:.6}),ot=new je(Vh([-.25,.09],[.25,.09]),it);ae.add(ot);const gt=new St({color:15658734,roughness:.5,side:oa});[-1,1].forEach(Y=>{const Be=new je(Vh([Y*Gl,.05],[Y*(Gl+.6),.2]),gt);Be.receiveShadow=!0,ae.add(Be)}),si.current=[],Ha.current=[];const ht=new Vu(12,.4,8,32);ht.rotateY(Math.PI/2),Ne.current.forEach((Y,Be)=>{const Ve=new bn;Ve.position.copy(Y.position),Ve.rotation.y=Y.rotationY;const ct=new _i({color:Be===i.checkpointIdx?65416:16724804,transparent:!0,opacity:.5,wireframe:!0}),$e=new je(ht,ct);$e.position.y=8,Ve.add($e);const tt=new je(new zt(.2,1.5,8),new St({color:1118481}));tt.position.y=12.5,Ve.add(tt),ae.add(Ve),$e.cpIndex=Be,Ha.current.push($e)}),Ue.current.forEach(Y=>{let Be;if(Y.type==="cone"){const Ve=new Lo(Y.radius,Y.height,16);Ve.translate(0,Y.height/2,0),Be=new je(Ve,new St({color:Y.color,roughness:.4}))}else if(Y.type==="barrier"){const Ve=new zt(Y.radius*2,Y.height,.6);Ve.translate(0,Y.height/2,0),Be=new je(Ve,new St({color:Y.color,roughness:.6}))}else if(Y.type==="container"){const Ve=new zt(Y.radius*2,Y.height,2.4);Ve.translate(0,Y.height/2,0),Be=new je(Ve,new St({color:Y.color,roughness:.6,metalness:.4}))}else{const Ve=new Xi(Y.radius,Y.radius,Y.height,16);Ve.translate(0,Y.height/2,0),Be=new je(Ve,new St({color:Y.color,metalness:.6,roughness:.3}))}Be.position.copy(Y.position),Be.castShadow=!0,Be.receiveShadow=!0,Be.obstacleId=Y.id,ae.add(Be),si.current.push(Be)});const Nt=["#8a8d91","#a9a9b3","#6c707a","#b0a995","#7a8a9c","#c8b89a","#556b7a","#9a8470","#6b7d8c"];fw().forEach((Y,Be)=>{const Ve=Nt[Be%Nt.length],ct=Math.max(1,Math.floor(Y.height/3)),$e=Math.max(2,Math.floor(Y.width/2.5));let tt;if(Y.hasWindows){const yt=ww(Ve,ct,$e,i.weather==="NIGHT"||i.timeOfDay==="NIGHT"||i.timeOfDay==="DUSK");tt=new St({map:yt,roughness:.7,metalness:.15})}else tt=new St({color:Y.color,roughness:.8,metalness:.05});const at=new je(new zt(Y.width,Y.height,Y.depth),tt);if(at.position.set(Y.position.x,Y.height/2,Y.position.z),at.castShadow=!0,at.receiveShadow=!0,ae.add(at),Y.type==="office"||Y.type==="tower"){const yt=new St({color:3355443,roughness:.8}),Ze=new je(new zt(Y.width*.3,.6,Y.depth*.3),yt);Ze.position.set(Y.position.x+(Math.random()-.5)*Y.width*.4,Y.height+.3,Y.position.z+(Math.random()-.5)*Y.depth*.4),Ze.castShadow=!0,ae.add(Ze)}}),dw().forEach(Y=>{const Be=new bn,Ve=new St({color:7031339,roughness:.9}),ct=new je(new Xi(.2,.3,2,8),Ve);ct.position.y=1,Be.add(ct);let $e,tt;Y.type==="pine"?($e=new St({color:1727770,roughness:.8}),tt=new je(new Lo(1.5,4,8),$e),tt.position.y=4):Y.type==="palm"?($e=new St({color:2783786,roughness:.8}),tt=new je(new vi(1.8,8,6),$e),tt.position.y=4,tt.scale.y=.5):($e=new St({color:3836474,roughness:.8}),tt=new je(new vi(2.2,8,6),$e),tt.position.y=4),Be.add(tt),Be.position.set(Y.position.x,0,Y.position.z),Be.scale.setScalar(Y.scale),Be.castShadow=!0,ae.add(Be)}),hw().forEach(Y=>{const Be=new bn,Ve=new St({color:4473924,metalness:.7,roughness:.3}),ct=new je(new Xi(.1,.12,6,8),Ve);ct.position.y=3,Be.add(ct);const $e=new je(new zt(.08,.08,1.2),Ve);$e.position.set(0,6,.6),Be.add($e);const tt=new je(new zt(.4,.15,.4),new St({color:16775344,emissive:16775344,emissiveIntensity:.6}));tt.position.set(0,5.95,1.2),Be.add(tt),Be.position.set(Y.position.x,0,Y.position.z),Be.rotation.y=Y.rotationY,ae.add(Be);const at=new DS(16775344,0,18,2);at.position.set(0,6,1.2),Be.add(at),fn.current.push(at)}),pw().forEach(Y=>{const Be=new bn,Ve=new St({color:6710886,metalness:.6}),ct=new je(new Xi(.06,.06,2.5,6),Ve);ct.position.y=1.25,Be.add(ct);let $e=16777215,tt="",at="#000000";Y.type==="speedLimit30"?($e=16777215,tt="30"):Y.type==="speedLimit50"?($e=16777215,tt="50"):Y.type==="speedLimit80"?($e=16777215,tt="80"):Y.type==="speedLimit100"?($e=16777215,tt="100"):Y.type==="stop"?($e=13369344,tt="STOP",at="#ffffff"):Y.type==="yield"?($e=16763904,tt="YIELD"):Y.type==="noEntry"?($e=13369344,tt="NO ENTRY",at="#ffffff"):Y.type==="curveAhead"&&($e=16763904,tt="CURVE");const yt=new je(new Dr(.8,.8),new St({color:$e,roughness:.4,side:oa}));yt.position.y=2.7,Be.add(yt);const Ze=document.createElement("canvas");Ze.width=128,Ze.height=128;const Ot=Ze.getContext("2d");Ot&&(Ot.fillStyle="#"+$e.toString(16).padStart(6,"0"),Ot.fillRect(0,0,128,128),Y.type.startsWith("speedLimit")&&(Ot.strokeStyle="#cc0000",Ot.lineWidth=10,Ot.beginPath(),Ot.arc(64,64,56,0,Math.PI*2),Ot.stroke()),Ot.fillStyle=at,Ot.font=`bold ${tt.length>3?36:56}px Arial`,Ot.textAlign="center",Ot.textBaseline="middle",Ot.fillText(tt,64,64));const Et=new zr(Ze);yt.material=new St({map:Et,roughness:.4,side:oa}),Be.position.set(Y.position.x,0,Y.position.z),Be.rotation.y=Y.rotationY,ae.add(Be)}),Kv.forEach(Y=>{const Be=new bn,Ve=new je(new zt(10,.3,6),new St({color:15658734,roughness:.5}));Ve.position.y=4,Be.add(Ve),[-4.5,4.5].forEach(ct=>{const $e=new je(new zt(.3,4,.3),new St({color:8947848,roughness:.6}));$e.position.set(ct,2,0),Be.add($e)}),[-1,1].forEach(ct=>{const $e=new je(new zt(.8,1.6,.5),new St({color:13378082,roughness:.5}));$e.position.set(0,.8,ct),Be.add($e);const tt=new je(new zt(.9,.3,.6),new St({color:2236962,roughness:.4,emissive:1118481}));tt.position.set(0,1.75,ct),Be.add(tt)}),Be.position.set(Y.position.x,0,Y.position.z),Be.rotation.y=Y.rotationY,Be.castShadow=!0,ae.add(Be)})},Pr=ae=>{const E=new bn,F=new St({color:ae.color,roughness:.3,metalness:.5}),k=new St({color:1118485,roughness:.1,metalness:.9,transparent:!0,opacity:.7});let B=1.8,q=.6,ye=4.2,be=.5,Te=1.8;ae.bodyType==="suv"&&(q=.8,be=.8,ye=4.4),ae.bodyType==="hatch"&&(ye=3.6,Te=1.4),ae.bodyType==="truck"&&(q=.9,be=1,ye=5.5,B=2);const ze=new je(new zt(B,q,ye),F);ze.position.y=.5,ze.castShadow=!0,E.add(ze);const fe=new je(new zt(B*.85,be,Te),k);fe.position.set(0,.5+q/2+be/2-.1,-.2),fe.castShadow=!0,E.add(fe);const le=new _i({color:16777164});[-B/2+.2,B/2-.2].forEach(ot=>{const gt=new je(new zt(.18,.1,.05),le);gt.position.set(ot,.4,ye/2),E.add(gt)});const Fe=new _i({color:16711680});[-B/2+.2,B/2-.2].forEach(ot=>{const gt=new je(new zt(.18,.1,.05),Fe);gt.position.set(ot,.4,-ye/2),E.add(gt)});const pe=new St({color:1118481,roughness:.9}),it=new Xi(.35,.35,.25,12);return it.rotateZ(Math.PI/2),[[-B/2+.1,ye/2-.8],[B/2-.1,ye/2-.8],[-B/2+.1,-ye/2+.8],[B/2-.1,-ye/2+.8]].forEach(([ot,gt])=>{const ht=new je(it,pe);ht.position.set(ot,.35,gt),E.add(ht)}),E.position.set(ae.position.x,ae.position.y,ae.position.z),E},Ir=ae=>{const E=new bn,F=new St({color:ae.color,roughness:.6}),k=new St({color:16764057,roughness:.6}),B=new je(new zt(.4,.6,.25),F);B.position.y=1.1,E.add(B);const q=new je(new vi(.15,8,8),k);q.position.y=1.65,E.add(q);const ye=new St({color:3355494,roughness:.7}),be=new je(new zt(.15,.7,.15),ye);be.position.set(-.1,.45,0),be.name="legL",E.add(be);const Te=new je(new zt(.15,.7,.15),ye);Te.position.set(.1,.45,0),Te.name="legR",E.add(Te);const ze=new je(new zt(.1,.55,.1),F);ze.position.set(-.28,1.15,0),ze.name="armL",E.add(ze);const fe=new je(new zt(.1,.55,.1),F);return fe.position.set(.28,1.15,0),fe.name="armR",E.add(fe),E.position.set(ae.position.x,ae.position.y,ae.position.z),E},ka=()=>{const ae=new bn,E=new _i({color:2236962}),F=new je(new vi(.3,6,6),E);ae.add(F);const k=new zt(1.5,.05,.3),B=new je(k,E);B.position.x=-.8,B.name="wingL",ae.add(B);const q=new je(k,E);return q.position.x=.8,q.name="wingR",ae.add(q),ae},ba=ae=>{const E=new bn,F=new St({color:3355443,metalness:.7}),k=new je(new Xi(.1,.12,5,8),F);k.position.y=2.5,E.add(k);const B=new je(new zt(.6,1.4,.4),new St({color:2236962,roughness:.6}));B.position.y=5.5,E.add(B);const q=(ze,fe)=>{const le=new je(new vi(.18,12,12),new St({color:1114112,emissive:0,emissiveIntensity:0}));return le.position.set(0,5.5+fe,.21),E.add(le),le},ye=q(16711680,.45),be=q(16776960,0),Te=q(65280,-.45);return E.redLight=ye,E.yellowLight=be,E.greenLight=Te,E.trafficLightIdx=-1,E.position.set(ae.position.x,0,ae.position.z),E},Ea=()=>{const ae=Math.min(.03,te.current.getDelta());if(ae===0)return;const E=h.current,F=f.current.w||f.current.ArrowUp,k=f.current.s||f.current.ArrowDown,B=f.current.a||f.current.ArrowLeft,q=f.current.d||f.current.ArrowRight,ye=f.current[" "]||f.current.Spacebar,be=f.current.Shift||f.current.shift,Te=Hh(U.current.weather),ze=new O(Math.sin(Ie.current),0,Math.cos(Ie.current)),fe=new O(-Math.cos(Ie.current),0,Math.sin(Ie.current)),le=Le.current.dot(ze),Fe=Le.current.dot(fe),pe=Math.abs(le)*3.6,it=U.current.clutchInputActive,ot=ye;ot&&pe<1&&(Q.current=!0),Math.abs(le)>.5&&(Q.current=!1);const gt=!L.current,ht=F&&!gt?1:0;ht>j.current?j.current=Math.min(ht,j.current+er.THROTTLE_UP*ae):j.current=Math.max(ht,j.current-er.THROTTLE_DOWN*ae),E.damage>80&&(j.current*=.5);const Nt=j.current,Y=Math.sign(Nt)*Math.sqrt(Math.abs(Nt)),Be=k?1:0;Be>J.current?J.current=Math.min(Be,J.current+er.BRAKE_UP*ae):J.current=Math.max(Be,J.current-er.BRAKE_DOWN*ae);const Ve=Math.sign(J.current)*Math.sqrt(Math.abs(J.current));if(it){const Ae=be?1:0;Ae>he.current?he.current=Math.min(Ae,he.current+er.CLUTCH_DOWN*ae):he.current=Math.max(Ae,he.current-er.CLUTCH_UP*ae)}else{const Ae=pe<9&&Y<.05,nn=Ae?er.CLUTCH_DOWN:er.CLUTCH_UP;Me.current=us.clamp(Me.current+(Ae?nn:-nn)*ae,0,1),he.current=Me.current}const ct=he.current,$e=GA(ct);let tt=p.current,at=m.current,yt=g.current,Ze=y.current;const Ot=A.current;let Et=!1;if(ee.current>0&&(ee.current-=ae,ee.current<=0&&(ee.current=0,_.current=!1,wt.updateGrind(0),e(Ae=>({...Ae,isGrinding:!1})))),at&&N.current<=0&&(at=!1,tt=!0,Ze=0,wt.playStall()),at){const Ae=Ot===0?En:Gh(le,Ot);if(Ot===0||$e<.05){const nn=Bh(Ze),wa=(Y*ti.ENGINE_TORQUE*nn-15)/Fh*(60/(2*Math.PI));if(Ze+=wa*ae,Ze>=Ma&&(Ze=Ma-200,wt.playCrash(.08)),Y<.05&&Ze>En){const Un=(Ze-En)*2.5;Ze=Math.max(En,Ze-Un*ae)}Ze<En&&(Ze=En+(En-Ze)*.5,Ze=Math.min(En+100,Math.max(En,Ze)))}else{const nn=Bh(Ze),Sn=Y*ti.ENGINE_TORQUE*nn,ha=(1-Y)*nv;let Ui=Sn;Ze>=Ma-100&&(Ui=0);const wa=Ui-ha;if($e>=.95){let Un=Math.max(0,Ae);if(pe<15){const rr=En*.9+Y*2200;Un=Math.max(Un,rr)}const Oi=1/Fh*.05;Ze=us.lerp(Ze,Un,Math.min(1,Oi*60*ae)),Ze<ev&&Y>.3&&Math.abs(le)>.5&&(Et=!0,Ze-=800*ae*Y)}else{const Un=wa/Fh*(60/(2*Math.PI));Ze+=Un*ae;const Oi=$e*8;Ze=us.lerp(Ze,Ae,Math.min(1,Oi*ae)),Ze<En&&Y<.1&&(Ze=us.lerp(Ze,En,Math.min(1,4*ae)))}if(Ze>=Ma&&(Ze=Ma-150,wt.playCrash(.1)),$e>.5&&Ze<zA&&Y<.2&&Math.abs(le)<.2&&(at=!1,tt=!0,Ze=0,wt.playStall(),Le.current.multiplyScalar(.4)),at&&pe<1.5&&$e>.85&&Y<.03&&Ze<1e3){at=!1,tt=!0,Ze=0,wt.playStall(),wt.playClutchDump();const Un=Ot===-1?-1:1,Oi=new O(Math.sin(Ie.current),0,Math.cos(Ie.current));Le.current.addScaledVector(Oi,Un*.4),Le.current.multiplyScalar(.5)}at&&pe<1&&$e>.8&&Ve>.5&&Ze<900&&(at=!1,tt=!0,Ze=0,wt.playStall(),Le.current.multiplyScalar(.3))}}else yt?Ze=PA:Ze=0;if(Ze=Math.max(0,Math.min(OA,Ze)),x.current=Et,at){const Ae=(HA+Y*VA+Ze*kA)*ae;N.current=Math.max(0,N.current-Ae*1.4)}const Yn=Mw(ve.current.x,ve.current.z);if(Yn&&Yn.distance<qA&&pe<2){const Ae=WA*ae;N.current<100&&(N.current=Math.min(100,N.current+Ae),Math.random()<.05&&wt.playRefuel())}const pi=N.current<XA,Si=lw(b.current,Ze,Y,pe,at,ae);b.current+=Si,b.current<Bl&&(b.current=Bl);const Zn=b.current>jA;if(Zn&&at){const Ae=(b.current>YA?4:1.5)*ae;e(nn=>({...nn,damage:Math.min(100,nn.damage+Ae)})),se.current-=ae,se.current<=0&&(se.current=1.2,wt.playWarningBeep())}Oe.current+=ae/ow,Oe.current>=1&&(Oe.current-=1);const da=Oe.current*Math.PI*2,Ci=Math.sin(da);Xe.current&&(Xe.current.position.set(Math.cos(da)*300,Ci*250,-200),Xe.current.visible=Ci>-.1),Se.current&&(Se.current.position.set(Math.cos(da+Math.PI)*300,-Ci*250,-200),Se.current.visible=-Ci>-.1);const oi=Ci<-.05;if(ft.current){const Ae=oi?.4:Math.max(.55,Te.ambientLight);ft.current.intensity=us.lerp(ft.current.intensity,Ae,ae*.5)}if(lt.current){const Ae=oi?.15:Math.max(.85,Te.sunIntensity);lt.current.intensity=us.lerp(lt.current.intensity,Ae,ae*.5)}if(mt.current){const Ae=oi?.45:.85;mt.current.intensity=us.lerp(mt.current.intensity,Ae,ae*.5)}if(Z.current){const Ae=oi?.2:.35;Z.current.intensity=us.lerp(Z.current.intensity,Ae,ae*.5)}fn.current.forEach(Ae=>{Ae.intensity=oi?1.5:0}),Zt.current.forEach(Ae=>{const nn=Ae.userData;nn&&nn.velocity&&(Ae.position.x+=nn.velocity.x*ae,Ae.position.z+=nn.velocity.z*ae,Ae.position.x>1300&&(Ae.position.x=-1300),Ae.position.x<-1300&&(Ae.position.x=1300))}),ai.current.forEach(Ae=>{const nn=Ae.material;nn.map&&(nn.map.offset.x+=ae*.008,nn.map.offset.y+=ae*.005)}),Ct.current.forEach(Ae=>{Ae.timer-=ae,Ae.timer<=0&&(Ae.state==="GREEN"?(Ae.state="YELLOW",Ae.timer=rw):Ae.state==="YELLOW"?(Ae.state="RED",Ae.timer=rv):(Ae.state="GREEN",Ae.timer=sv))});const Yi=vw(ve.current.x,ve.current.z);if(Yi){const Ae=Ct.current[Yi.index],nn=Math.hypot(ve.current.x-Ae.position.x,ve.current.z-Ae.position.z);nn<zp&&nn>4&&Ae.state==="RED"&&Math.abs(le)>1.5&&(we.current-=ae,we.current<=0&&(we.current=5,wt.playRedLightAlarm(),s(Sn=>({...Sn,redLightsRun:Sn.redLightsRun+1}))))}U.current.npcTrafficEnabled&&ut.current.forEach((Ae,nn)=>{let Sn=null,ha=null,Ui=1/0;Ct.current.forEach(Un=>{const Oi=Math.hypot(Ae.position.x-Un.position.x,Ae.position.z-Un.position.z);Oi<Ui&&Oi<zp&&(Ui=Oi,ha={state:Un.state,position:Un.position})});let wa=1/0;ut.current.forEach((Un,Oi)=>{if(Oi===nn||Un.direction!==Ae.direction)return;const rr=Math.hypot(Ae.position.x-Un.position.x,Ae.position.z-Un.position.z);rr<wa&&rr<30&&(wa=rr,Sn={position:Un.position})}),cw(Ae,Sn,ha,xt.current,ae)}),U.current.pedestriansEnabled&&en.current.forEach(Ae=>{if(!Ae.isAlive)return;Ae.heading+=(Math.random()-.5)*.1,Ae.position.x+=Math.sin(Ae.heading)*Ae.speed*ae,Ae.position.z+=Math.cos(Ae.heading)*Ae.speed*ae,Ae.walkPhase+=ae*6,Math.abs(Ae.position.x)>1500&&(Ae.heading+=Math.PI),Math.abs(Ae.position.z)>600&&(Ae.heading+=Math.PI),Math.hypot(Ae.position.x-ve.current.x,Ae.position.z-ve.current.z)<1.5&&pe>5&&(Ae.isAlive=!1,wt.playPedestrianHit(),s(Sn=>({...Sn,pedestriansHit:Sn.pedestriansHit+1})),e(Sn=>({...Sn,damage:Math.min(100,Sn.damage+8)})),setTimeout(()=>{Ae.isAlive=!0;const Sn={x:580,z:-80},ha=Math.random()*Math.PI*2,Ui=5+Math.random()*25;Ae.position.x=Sn.x+Math.cos(ha)*Ui,Ae.position.z=Sn.z+Math.sin(ha)*Ui},8e3))}),Tt.current.forEach(Ae=>{Ae.position.x+=Ae.velocity.x*ae,Ae.position.y+=Ae.velocity.y*ae,Ae.position.z+=Ae.velocity.z*ae,Ae.wingPhase+=ae*8,Math.random()<.005&&(Ae.velocity.x=(Math.random()-.5)*8,Ae.velocity.z=(Math.random()-.5)*8),Math.abs(Ae.position.x)>600&&(Ae.velocity.x=-Math.sign(Ae.position.x)*5),Math.abs(Ae.position.z)>600&&(Ae.velocity.z=-Math.sign(Ae.position.z)*5),Ae.position.y<20&&(Ae.velocity.y=.5),Ae.position.y>60&&(Ae.velocity.y=-.5)});const bs=Math.max(.14,1-pe/210),Wa=ti.MAX_STEER*bs;let Ni=0;if(B&&(Ni=Wa),q&&(Ni=-Wa),E.damage>40||Et){et.current+=ae*18;const Ae=(E.damage>40?(E.damage-40)*.0035:0)+(Et?.04*(1-Ze/1500):0);Ni+=Math.sin(et.current)*Ae}let gn=E.steeringAngle;if(Ni>gn?gn=Math.min(Ni,gn+ti.STEER_SPEED*ae):Ni<gn&&(gn=Math.max(Ni,gn-ti.STEER_SPEED*ae)),!B&&!q){const Ae=ti.STEER_RETURN+pe*ti.STEER_RETURN_SPEED_GAIN;gn>0?gn=Math.max(0,gn-Ae*ae):gn<0&&(gn=Math.min(0,gn+Ae*ae))}let Rn=0;if(at&&Ot!==0&&$e>.02){const Ae=Op[Ot],nn=Bh(Ze);let Sn=Y*ti.ENGINE_TORQUE*nn;if(Et&&(Sn*=Math.max(.1,Ze/ev)),Ze>=Ma-100&&(Sn=0),Rn=Sn*Math.abs(Ae)*Ou*$e/zu,Rn*=Math.sign(Ae),Y<.05&&pe<12&&(Ot===1||Ot===-1)){const Ui=80*Math.abs(Ae)*Ou*$e/zu;Rn+=Ui*Math.sign(Ae)}E.damage>50&&(Rn*=1-(E.damage-50)*.015),Zn&&(Rn*=.7)}let Di=0;if(at&&Ot!==0&&$e>.3&&Y<.1&&Math.abs(le)>.3){const Ae=Op[Ot];Di=nv*$e*Math.abs(Ae)*Ou/zu,Di*=Math.sign(Ae),Math.abs(le)>.1?Di*=-Math.sign(le):Di=0}let Wn=Ve*ti.BRAKE_FORCE*Te.brakeFactor;ot&&(Wn+=ti.HANDBRAKE_FORCE);let mi=!1;Ve>.7&&pe>25&&Math.abs(Fe)<.5&&Wn/ti.MASS>8&&Te.grip<1&&(mi=!0,Wn*=.6+.4*Math.sin(performance.now()*.05));let Aa=!1;Y>.6&&Te.grip<.8&&pe<30&&(Aa=!0,Rn*=.5);const Kn=Le.current.length(),Fr=ti.DRAG*Kn*Kn,Li=Kn>.01?Le.current.clone().normalize().multiplyScalar(-Fr):new O,Es=Kn>.01?Le.current.clone().normalize().multiplyScalar(-15):new O,Br=ze.clone().multiplyScalar(Rn),Cn=ze.clone().multiplyScalar(Di);let Zi=new O;if(Kn>.1){const Ae=Kn/ae*ti.MASS;Wn=Math.min(Wn,Ae),Zi=Le.current.clone().normalize().multiplyScalar(-Wn)}else Wn>0&&(Le.current.set(0,0,0),Wn=0);const qa=7.6*ti.GRAVITY*Te.grip,li=ot&&pe>10,ja=qa*(li?.22:1),Ya=Math.abs(Fe)>ja*ae*2||li,Ki=-Fe/ae,Gr=Math.abs(Ki)>ja?Math.sign(Ki)*ja:Ki,Jl=fe.clone().multiplyScalar(Gr*ti.MASS),Ku=new O().add(Br).add(Cn).add(Zi).add(Li).add(Es).add(Jl).divideScalar(ti.MASS);Le.current.addScaledVector(Ku,ae),!F&&!k&&Le.current.length()<.15&&Le.current.set(0,0,0);const Qu=2.6;let Ts=0;Math.abs(gn)>.02&&Math.abs(le)>.05&&(Ts=le/Qu*Math.sin(gn)),Ya&&Math.abs(le)>2&&(Ts+=gn*le*.015,Ts-=Fe*.08),re.current=us.lerp(re.current,Ts,ae*8),Ie.current+=re.current*ae,ve.current.addScaledVector(Le.current,ae),ve.current.y=.12;const $l=Le.current.length()*ae;w.current+=$l/1e3,P.current+=$l/1e3,ua(),fa();const ec=_w(ve.current.x,ve.current.z),Ju=pe>ec+10;wt.updateHorn(D.current),wt.updateSignal(V.current,ae),I.current&&(U.current.weather==="RAINY"||U.current.weather==="SNOWY")&&(H.current-=ae,H.current<=0&&(H.current=1.2,wt.playWiperSwipe())),!C.current&&pe>5||!L.current&&pe>5?(se.current-=ae,se.current<=0&&(se.current=1.5,wt.playWarningBeep())):se.current=0,V.current!=="OFF"&&(W.current+=ae,W.current>.8&&(W.current=0)),m.current=at,p.current=tt,y.current=Ze,x.current=Et;const $u=Math.round(pe);e(Ae=>({...Ae,isEngineOn:at,speedKmh:$u,rpm:Math.round(Ze),clutchPressed:ct>.5,clutchPosition:ct,throttleInput:Y,brakeInput:Ve,handbrakeActive:ot,steeringAngle:gn,isDrifting:Ya,isStalled:tt,isBogging:Et,isCranking:yt,isGrinding:_.current,fuel:N.current,engineTemp:b.current,headlightsOn:M.current,highBeamOn:G.current,turnSignal:V.current,seatbeltOn:C.current,doorClosed:L.current,hornActive:D.current,wipersOn:I.current,absActive:mi,tcsActive:Aa,reverseLightsOn:Ot===-1,odometer:w.current,tripMeter:P.current,isOverheating:Zn,isLowFuel:pi,isDoorOpen:!L.current,isSeatbeltOff:!C.current,isSpeeding:Ju,currentSpeedLimit:ec,handbrakeEngaged:Q.current})),wt.updateEngine(Ze,Y,at,pe,Et);const ef=Math.abs(Fe);wt.updateScreech(Ya?ef:0),U.current.isStarted&&!U.current.isFinished&&s(Ae=>({...Ae,timer:Ae.timer+ae})),!U.current.isStarted&&F&&s(Ae=>({...Ae,isStarted:!0}))},ua=()=>{Ue.current.forEach(F=>{const k=ve.current.distanceTo(F.position),B=1.9+F.radius;if(k<B){const q=new O().subVectors(ve.current,F.position).normalize(),ye=B-k;ve.current.addScaledVector(q,ye);const Te=Le.current.clone().dot(q);if(Te<0){const ze=Math.abs(Te)/15;if(ze>.15){wt.playCrash(ze),Xa(ve.current,q);const fe=Math.round(ze*22);e(le=>({...le,damage:Math.min(100,le.damage+fe)}))}Le.current.addScaledVector(q,Te*-.32),re.current+=q.x*1.1}}}),U.current.npcTrafficEnabled&&ut.current.forEach(F=>{const k=Math.hypot(ve.current.x-F.position.x,ve.current.z-F.position.z),B=1.9+2;if(k<B){const q=new O(ve.current.x-F.position.x,0,ve.current.z-F.position.z).normalize(),ye=B-k;ve.current.addScaledVector(q,ye);const be=Le.current.dot(q);if(be<0){const Te=Math.abs(be)/12;Te>.1&&(wt.playCrash(Te),e(ze=>({...ze,damage:Math.min(100,ze.damage+Math.round(Te*14))})),s(ze=>({...ze,npcCollisions:ze.npcCollisions+1}))),Le.current.addScaledVector(q,be*-.28),F.speed*=.6}}})},fa=()=>{const ae=U.current.checkpointIdx;if(ae>=Ne.current.length)return;const E=Ne.current[ae];if(ve.current.distanceTo(E.position)<E.width/2)if(ae===Ne.current.length-1)s(B=>{const q=B.bestTime,ye=B.timer,be=q===null?ye:Math.min(q,ye);return{...B,checkpointIdx:ae+1,isFinished:!0,bestTime:be}});else{s(q=>({...q,checkpointIdx:ae+1}));const B=Ha.current[ae];if(B){const q=B.material;q.color.setHex(65416),q.opacity=.9}wt.playGearShift()}},Xa=(ae,E)=>{if(!qe.current)return;const F=35,k=new vi(.06,4,4),B=new _i({color:16755200,transparent:!0});for(let q=0;q<F;q++){const ye=new je(k,B.clone());ye.position.copy(ae);const be=E.clone().multiplyScalar(Math.random()*8+3);be.x+=(Math.random()-.5)*6,be.y+=Math.random()*5+1,be.z+=(Math.random()-.5)*6,ye.velocity=be,ye.life=1,qe.current.add(ye)}},Ta=()=>{tn.current&&(tn.current.position.copy(ve.current),tn.current.rotation.set(0,Ie.current,0));const F=r.speedKmh/3.6/.42*.016;if(hn.current&&Jt.current&&pn.current&&$.current&&(hn.current.rotation.y=r.steeringAngle,Jt.current.rotation.y=r.steeringAngle,hn.current.children[0].rotation.x+=F,Jt.current.children[0].rotation.x+=F,pn.current.children[0].rotation.x+=F,$.current.children[0].rotation.x+=F),Yt.current&&(Yt.current.rotation.z=r.steeringAngle*3.5),Xt.current){let fe=0,le=0;r.gear===-1?(fe=-.15,le=-.15):r.gear===1?(fe=-.15,le=.15):r.gear===2?(fe=-.15,le=-.15):r.gear===3?(fe=0,le=.15):r.gear===4?(fe=0,le=-.15):r.gear===5?(fe=.15,le=.15):r.gear===6&&(fe=.15,le=-.15),Xt.current.rotation.set(le,0,fe)}if(r.isEngineOn&&Ke.current&&tn.current){const le=r.rpm/Ma>.6?2:1;for(let Fe=0;Fe<le;Fe++){const pe=new vi(.1+Math.random()*.1,4,4),it=new _i({color:r.isOverheating?5583667:10066329,transparent:!0,opacity:r.isOverheating?.55:.35}),ot=new je(pe,it),gt=new O(-.5,.1,-2.15).applyAxisAngle(new O(0,1,0),Ie.current);ot.position.copy(ve.current).add(gt);const ht=new O(0,.5,-3).applyAxisAngle(new O(0,1,0),Ie.current).multiplyScalar(.4+Math.random()*.6);ot.velocity=ht,ot.life=1,Ke.current.add(ot)}}if(r.isDrifting&&Ke.current&&tn.current){for(let fe=0;fe<3;fe++){const le=new vi(.18+Math.random()*.18,5,5),Fe=new _i({color:14540253,transparent:!0,opacity:.28}),pe=new je(le,Fe),it=Math.random()>.5?-.95:.95,ot=new O(it,.05,-1.4).applyAxisAngle(new O(0,1,0),Ie.current);pe.position.copy(ve.current).add(ot);const gt=new O((Math.random()-.5)*1.5,Math.random()*.8+.3,-Math.random()*2).applyAxisAngle(new O(0,1,0),Ie.current);pe.velocity=gt,pe.life=1,Ke.current.add(pe)}if(We.current){const fe=new zt(.32,.005,.5),le=new _i({color:328965,transparent:!0,opacity:.45});[-.95,.95].forEach(Fe=>{var ot;const pe=new je(fe,le),it=new O(Fe,-.05,-1.4).applyAxisAngle(new O(0,1,0),Ie.current);pe.position.copy(ve.current).add(it),pe.rotation.y=Ie.current,(ot=We.current)==null||ot.add(pe)}),We.current.children.length>500&&We.current.remove(We.current.children[0])}}if(Ke.current)for(let fe=Ke.current.children.length-1;fe>=0;fe--){const le=Ke.current.children[fe];le.position.addScaledVector(le.velocity,.016),le.life-=.016*1.5,le.scale.addScalar(.016*.9),le.material.opacity=le.life*.45,le.life<=0&&Ke.current.remove(le)}if(qe.current)for(let fe=qe.current.children.length-1;fe>=0;fe--){const le=qe.current.children[fe];le.position.addScaledVector(le.velocity,.016),le.velocity.y-=ti.GRAVITY*.016,le.life-=.016*2.2,le.material.opacity=le.life,le.life<=0&&qe.current.remove(le)}if(me.current){const fe=me.current.geometry,le=fe.attributes.position.array,Fe=me.current.velocities;for(let pe=1;pe<le.length;pe+=3){const it=Math.floor(pe/3);le[pe]-=Fe[it]*.016,le[pe]<=.05&&(le[pe]=Math.random()*60+20)}fe.attributes.position.needsUpdate=!0}if(Ge.current){const fe=Ge.current.geometry,le=fe.attributes.position.array,Fe=Ge.current.velocities;for(let pe=0;pe<le.length;pe+=3){const it=Math.floor(pe/3);le[pe+1]-=Fe[it]*.016,le[pe]+=Math.sin(performance.now()*.001+pe)*.016*.5,le[pe+1]<=.05&&(le[pe+1]=Math.random()*60+20,le[pe]=Math.random()*400-200,le[pe+2]=Math.random()*400-200)}fe.attributes.position.needsUpdate=!0}const k=U.current.weather==="NIGHT"||Xe.current&&Xe.current.position.y<0,B=r.headlightsOn?k?r.highBeamOn?60:35:r.highBeamOn?25:12:0;z.current.forEach(fe=>{fe.intensity=B,fe.angle=r.highBeamOn?Math.PI/4:Math.PI/5,fe.distance=r.highBeamOn?100:60}),T.current.forEach(fe=>{fe.material.color.setHex(r.headlightsOn?r.highBeamOn?16777198:16772778:4473907)});const q=f.current.s||f.current.ArrowDown||r.handbrakeActive;ie.current.forEach(fe=>{const le=fe.material;q?(le.emissive.setHex(16711680),le.emissiveIntensity=4,le.color.setHex(16724787)):(le.emissive.setHex(0),le.emissiveIntensity=0,le.color.setHex(5570560))}),ue.current.forEach(fe=>{const le=fe.material;r.reverseLightsOn?(le.emissive.setHex(16777215),le.emissiveIntensity=2,le.color.setHex(16777215)):(le.emissive.setHex(0),le.emissiveIntensity=0,le.color.setHex(2236962))});const ye=W.current<.4,be=(fe,le)=>{if(!fe)return;const Fe=fe.material;le?(Fe.emissive.setHex(16746496),Fe.emissiveIntensity=3):(Fe.emissive.setHex(0),Fe.emissiveIntensity=0)},Te=(r.turnSignal==="LEFT"||r.turnSignal==="HAZARD")&&ye,ze=(r.turnSignal==="RIGHT"||r.turnSignal==="HAZARD")&&ye;be(_e.current,Te),be(Ye.current,Te),be(ke.current,ze),be(xe.current,ze),U.current.npcTrafficEnabled?Qe.current.forEach((fe,le)=>{const Fe=ut.current[le];Fe&&(fe.position.set(Fe.position.x,Fe.position.y,Fe.position.z),fe.rotation.y=Fe.heading,fe.visible=Fe.isAlive)}):Qe.current.forEach(fe=>{fe.visible=!1}),U.current.pedestriansEnabled?De.current.forEach((fe,le)=>{const Fe=en.current[le];if(!Fe)return;fe.position.set(Fe.position.x,Fe.position.y,Fe.position.z),fe.rotation.y=Fe.heading,fe.visible=Fe.isAlive;const pe=fe.getObjectByName("legL"),it=fe.getObjectByName("legR"),ot=fe.getObjectByName("armL"),gt=fe.getObjectByName("armR");pe&&(pe.rotation.x=Math.sin(Fe.walkPhase)*.5),it&&(it.rotation.x=-Math.sin(Fe.walkPhase)*.5),ot&&(ot.rotation.x=-Math.sin(Fe.walkPhase)*.4),gt&&(gt.rotation.x=Math.sin(Fe.walkPhase)*.4)}):De.current.forEach(fe=>{fe.visible=!1}),st.current.forEach((fe,le)=>{const Fe=Tt.current[le];if(!Fe)return;fe.position.set(Fe.position.x,Fe.position.y,Fe.position.z);const pe=fe.getObjectByName("wingL"),it=fe.getObjectByName("wingR");pe&&(pe.rotation.z=Math.sin(Fe.wingPhase)*.6),it&&(it.rotation.z=-Math.sin(Fe.wingPhase)*.6)}),nt.current.forEach((fe,le)=>{const Fe=Ct.current[le];if(!Fe)return;const pe=fe.redLight.material,it=fe.yellowLight.material,ot=fe.greenLight.material;pe.emissive.setHex(0),pe.emissiveIntensity=0,it.emissive.setHex(0),it.emissiveIntensity=0,ot.emissive.setHex(0),ot.emissiveIntensity=0,Fe.state==="RED"?(pe.emissive.setHex(16711680),pe.emissiveIntensity=2):Fe.state==="YELLOW"?(it.emissive.setHex(16776960),it.emissiveIntensity=2):(ot.emissive.setHex(65280),ot.emissiveIntensity=2)}),wn()},wn=()=>{if(!Pt.current||!tn.current)return;const ae=ve.current;if(U.current.cameraView==="CHASE"){const E=6.8+h.current.speedKmh*.015,F=1.95+h.current.speedKmh*.005,k=Ie.current,B=new O(ae.x-Math.sin(k)*E,ae.y+F,ae.z-Math.cos(k)*E);Pt.current.position.lerp(B,.08);const q=ae.clone().add(new O(Math.sin(k),.2,Math.cos(k)).multiplyScalar(1.5));mn.current.lerp(q,.1),Pt.current.lookAt(mn.current)}else if(U.current.cameraView==="COCKPIT"){const F=new O(-.35,.72,.18).clone().applyAxisAngle(new O(0,1,0),Ie.current).add(ae);Pt.current.position.copy(F);const k=new O(Math.sin(Ie.current),-.05,Math.cos(Ie.current)),B=F.clone().add(k.multiplyScalar(10));Pt.current.lookAt(B)}else if(U.current.cameraView==="BUMPER"){const F=new O(0,.35,2.15).clone().applyAxisAngle(new O(0,1,0),Ie.current).add(ae);Pt.current.position.copy(F);const k=new O(Math.sin(Ie.current),.02,Math.cos(Ie.current)),B=F.clone().add(k.multiplyScalar(20));Pt.current.lookAt(B)}else if(U.current.cameraView==="DRONE"){const E=new O(ae.x,ae.y+35,ae.z-5);Pt.current.position.lerp(E,.05),Pt.current.lookAt(ae)}};return S.jsx("div",{ref:l,className:"relative w-full h-full select-none outline-none",children:S.jsx("canvas",{ref:c,className:"absolute inset-0 w-full h-full block"})})};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dw=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Lw=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,s)=>s?s.toUpperCase():i.toLowerCase()),lv=r=>{const e=Lw(r);return e.charAt(0).toUpperCase()+e.slice(1)},e1=(...r)=>r.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim(),Uw=r=>{for(const e in r)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ow={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zw=Pe.forwardRef(({color:r="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:f,...h},m)=>Pe.createElement("svg",{ref:m,...Ow,width:e,height:e,stroke:r,strokeWidth:s?Number(i)*24/Number(e):i,className:e1("lucide",l),...!c&&!Uw(h)&&{"aria-hidden":"true"},...h},[...f.map(([p,x])=>Pe.createElement(p,x)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const un=(r,e)=>{const i=Pe.forwardRef(({className:s,...l},c)=>Pe.createElement(zw,{ref:c,iconNode:e,className:e1(`lucide-${Dw(lv(r))}`,`lucide-${r}`,s),...l}));return i.displayName=lv(r),i};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pw=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Iw=un("camera",Pw);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fw=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],Yl=un("car",Fw);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bw=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],cv=un("check",Bw);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gw=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],uv=un("circle-alert",Gw);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hw=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Vw=un("circle-question-mark",Hw);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"M16 14v6",key:"1j4efv"}],["path",{d:"M8 14v6",key:"17c4r9"}],["path",{d:"M12 16v6",key:"c8a4gj"}]],Xw=un("cloud-rain",kw);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ww=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Pp=un("compass",Ww);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qw=[["path",{d:"M11 20H2",key:"nlcfvz"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z",key:"au4z13"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14",key:"74r1mk"}],["path",{d:"M14 12h.01",key:"1jfl7z"}],["path",{d:"M22 20h-3",key:"vhrsz"}]],fv=un("door-open",qw);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jw=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Yw=un("eye",jw);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zw=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5",key:"1wtuz0"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16",key:"e09ifn"}],["path",{d:"M2 21h13",key:"1x0fut"}],["path",{d:"M3 9h11",key:"1p7c0w"}]],ku=un("fuel",Zw);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kw=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],dv=un("info",Kw);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qw=[["path",{d:"m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4",key:"g0fldk"}],["path",{d:"m21 2-9.6 9.6",key:"1j0ho8"}],["circle",{cx:"7.5",cy:"15.5",r:"5.5",key:"yqb3hr"}]],Ip=un("key",Qw);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jw=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],Fp=un("lightbulb",Jw);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $w=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]],Bp=un("moon",$w);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eR=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],tR=un("refresh-cw",eR);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nR=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],iR=un("shield-alert",nR);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aR=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],Vl=un("shield",aR);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sR=[["path",{d:"m10 20-1.25-2.5L6 18",key:"18frcb"}],["path",{d:"M10 4 8.75 6.5 6 6",key:"7mghy3"}],["path",{d:"m14 20 1.25-2.5L18 18",key:"1chtki"}],["path",{d:"m14 4 1.25 2.5L18 6",key:"1b4wsy"}],["path",{d:"m17 21-3-6h-4",key:"15hhxa"}],["path",{d:"m17 3-3 6 1.5 3",key:"11697g"}],["path",{d:"M2 12h6.5L10 9",key:"kv9z4n"}],["path",{d:"m20 10-1.5 2 1.5 2",key:"1swlpi"}],["path",{d:"M22 12h-6.5L14 15",key:"1mxi28"}],["path",{d:"m4 10 1.5 2L4 14",key:"k9enpj"}],["path",{d:"m7 21 3-6-1.5-3",key:"j8hb9u"}],["path",{d:"m7 3 3 6h4",key:"1otusx"}]],rR=un("snowflake",sR);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oR=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],lR=un("sparkles",oR);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cR=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],hv=un("sun",cR);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uR=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z",key:"17jzev"}]],Gp=un("thermometer",uR);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fR=[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]],dR=un("timer",fR);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hR=[["path",{d:"M16.05 10.966a5 2.5 0 0 1-8.1 0",key:"m5jpwb"}],["path",{d:"m16.923 14.049 4.48 2.04a1 1 0 0 1 .001 1.831l-8.574 3.9a2 2 0 0 1-1.66 0l-8.574-3.91a1 1 0 0 1 0-1.83l4.484-2.04",key:"rbg3g8"}],["path",{d:"M16.949 14.14a5 2.5 0 1 1-9.9 0L10.063 3.5a2 2 0 0 1 3.874 0z",key:"vap8c8"}],["path",{d:"M9.194 6.57a5 2.5 0 0 0 5.61 0",key:"15hn5c"}]],sm=un("traffic-cone",hR);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pR=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],pv=un("triangle-alert",pR);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mR=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Xu=un("users",mR);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gR=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],xR=un("volume-2",gR);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _R=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],vR=un("volume-x",_R);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MR=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2",key:"148xed"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2",key:"1u4tom"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2",key:"75valh"}]],yR=un("wind",MR),SR=({carState:r,setCarState:e,stats:i,setStats:s})=>{const l=L=>{const D=Math.floor(L/60),I=Math.floor(L%60),w=Math.floor(L%1*100);return`${D.toString().padStart(2,"0")}:${I.toString().padStart(2,"0")}.${w.toString().padStart(2,"0")}`},c=L=>L===-1?"R":L===0?"N":L.toString(),f=()=>{wt.toggleMute(),s(L=>({...L}))},h=L=>{s(D=>({...D,weather:L}))},m=()=>{window.dispatchEvent(new KeyboardEvent("keydown",{key:"i"}))},p=()=>{s(L=>{let D="CHASE";return L.cameraView==="CHASE"?D="COCKPIT":L.cameraView==="COCKPIT"?D="BUMPER":L.cameraView==="BUMPER"&&(D="DRONE"),{...L,cameraView:D}})},x=()=>{window.dispatchEvent(new KeyboardEvent("keydown",{key:"r"}))},_=L=>{window.dispatchEvent(new KeyboardEvent("keydown",{key:L})),setTimeout(()=>window.dispatchEvent(new KeyboardEvent("keyup",{key:L})),50)},g=Math.min(100,r.rpm/8500*100),y=Math.min(100,r.speedKmh/260*100),A=(L,D=-120,I=120)=>({transform:`rotate(${D+L/100*(I-D)}deg)`,transformOrigin:"50px 50px",transition:"transform 0.08s cubic-bezier(0.25, 1, 0.5, 1)"}),N=L=>{const D=r.damage;if(D===0)return 0;switch(L){case"engine":return Math.min(100,Math.round(D*1.15));case"steering":return Math.min(100,D>35?Math.round((D-35)*1.5):0);case"suspension":return Math.min(100,Math.round(D*.85));case"chassis":return D}},b=Math.round(r.throttleInput*100),M=Math.round(r.handbrakeActive?100:r.brakeInput*100),G=Math.round(r.clutchPosition*100),V=Math.round(r.fuel),C=Math.min(100,Math.max(0,(r.engineTemp-20)/110*100));return S.jsxs("div",{className:"absolute inset-0 flex flex-col justify-between p-4 pointer-events-none text-white font-sans z-10",children:[S.jsxs("div",{className:"w-full flex justify-between items-start",children:[S.jsxs("div",{className:"flex flex-col gap-2 pointer-events-auto bg-black/65 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10 shadow-lg",children:[S.jsxs("div",{className:"flex items-center gap-2 text-emerald-400",children:[S.jsx(dR,{className:"w-5 h-5 animate-pulse"}),S.jsx("span",{className:"font-mono text-2xl font-bold tracking-wider",children:l(i.timer)})]}),i.bestTime!==null&&S.jsxs("div",{className:"text-xs text-white/50 flex gap-1 font-mono",children:[S.jsx("span",{children:"BEST LAP:"}),S.jsx("span",{className:"text-emerald-400 font-bold",children:l(i.bestTime)})]}),S.jsxs("div",{className:"text-sm font-semibold tracking-wide mt-1 flex justify-between items-center bg-white/5 px-2 py-1 rounded",children:[S.jsx("span",{className:"text-zinc-400",children:"CHECKPOINT"}),S.jsxs("span",{className:"font-mono font-bold text-white bg-amber-500/80 px-1.5 rounded text-xs ml-2",children:[i.checkpointIdx," / ",i.totalCheckpoints]})]}),S.jsxs("div",{className:"flex justify-between text-[10px] font-mono text-zinc-400 mt-1",children:[S.jsxs("span",{children:["ODO: ",S.jsxs("span",{className:"text-white",children:[r.odometer.toFixed(2)," km"]})]}),S.jsxs("span",{className:"ml-3",children:["TRIP: ",S.jsxs("span",{className:"text-amber-300",children:[r.tripMeter.toFixed(2)," km"]})]})]})]}),S.jsxs("div",{className:"flex flex-col gap-2 items-end pointer-events-auto",children:[S.jsx("div",{className:"bg-black/65 backdrop-blur-md p-1.5 rounded-xl border border-white/10 flex gap-1 shadow-lg",children:["SUNNY","RAINY","FOGGY","SNOWY","NIGHT"].map(L=>S.jsx("button",{onClick:()=>h(L),className:`px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all ${i.weather===L?"bg-amber-500 text-black shadow":"hover:bg-white/10 text-white/70"}`,children:L},L))}),S.jsxs("div",{className:"flex gap-2",children:[S.jsx("button",{onClick:p,title:"Change Camera Angle (C)",className:"bg-black/65 hover:bg-zinc-800 border border-white/10 p-2.5 rounded-xl backdrop-blur-md shadow-lg transition-all flex items-center justify-center",children:S.jsx(Iw,{className:"w-5 h-5 text-zinc-300"})}),S.jsx("button",{onClick:x,title:"Reset level position (R)",className:"bg-black/65 hover:bg-zinc-800 border border-white/10 p-2.5 rounded-xl backdrop-blur-md shadow-lg transition-all flex items-center justify-center",children:S.jsx(tR,{className:"w-5 h-5 text-amber-400"})}),S.jsx("button",{onClick:f,className:`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border transition-all ${wt.getMuteState()?"bg-red-500/20 border-red-500 text-red-400":"bg-emerald-500/20 border-emerald-500 text-emerald-400"}`,children:wt.getMuteState()?S.jsx(vR,{className:"w-4 h-4"}):S.jsx(xR,{className:"w-4 h-4"})})]}),S.jsxs("div",{className:"flex gap-1 bg-black/65 backdrop-blur-md p-1 rounded-lg border border-white/10 text-[10px]",children:[S.jsxs("button",{onClick:()=>s(L=>({...L,npcTrafficEnabled:!L.npcTrafficEnabled})),className:`px-2 py-1 rounded font-bold flex items-center gap-1 transition-all ${i.npcTrafficEnabled?"bg-cyan-500/20 text-cyan-300":"text-zinc-500"}`,children:[S.jsx(Yl,{className:"w-3 h-3"})," TRAFFIC"]}),S.jsxs("button",{onClick:()=>s(L=>({...L,pedestriansEnabled:!L.pedestriansEnabled})),className:`px-2 py-1 rounded font-bold flex items-center gap-1 transition-all ${i.pedestriansEnabled?"bg-pink-500/20 text-pink-300":"text-zinc-500"}`,children:[S.jsx(Xu,{className:"w-3 h-3"})," PEDS"]})]}),S.jsxs("div",{className:"bg-black/65 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10 text-[10px] font-mono flex gap-3 shadow-lg",children:[S.jsx("span",{className:"text-zinc-400",children:"PED HIT:"}),S.jsx("span",{className:i.pedestriansHit>0?"text-red-400 font-bold":"text-emerald-400 font-bold",children:i.pedestriansHit}),S.jsx("span",{className:"text-zinc-400 ml-2",children:"CRASHES:"}),S.jsx("span",{className:i.npcCollisions>0?"text-amber-400 font-bold":"text-emerald-400 font-bold",children:i.npcCollisions}),S.jsx("span",{className:"text-zinc-400 ml-2",children:"RED LIGHTS:"}),S.jsx("span",{className:i.redLightsRun>0?"text-red-500 font-bold":"text-emerald-400 font-bold",children:i.redLightsRun})]})]})]}),S.jsxs("div",{className:"self-center flex flex-col gap-2 items-center",children:[r.isCranking&&S.jsx("div",{className:"bg-blue-500/90 text-white px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg",children:"CRANKING ENGINE…"}),r.isBogging&&S.jsxs("div",{className:"bg-orange-500 text-black px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg flex items-center gap-1.5",children:[S.jsx(pv,{className:"w-4 h-4"}),S.jsx("span",{children:"ENGINE BOGGING — DOWNSHIFT OR RELEASE THROTTLE"})]}),r.isGrinding&&S.jsxs("div",{className:"bg-red-600 text-white px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg flex items-center gap-1.5",children:[S.jsx(pv,{className:"w-4 h-4"}),S.jsx("span",{children:"GEAR GRINDING — PRESS CLUTCH (SHIFT)"})]}),r.isOverheating&&S.jsxs("div",{className:"bg-red-600 text-white px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg flex items-center gap-1.5",children:[S.jsx(Gp,{className:"w-4 h-4"}),S.jsx("span",{children:"ENGINE OVERHEATING — STOP & LET COOL"})]}),r.isLowFuel&&S.jsxs("div",{className:"bg-amber-500 text-black px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg flex items-center gap-1.5",children:[S.jsx(ku,{className:"w-4 h-4"}),S.jsx("span",{children:"LOW FUEL — FIND A GAS STATION"})]}),r.isSpeeding&&S.jsxs("div",{className:"bg-red-700/90 text-white px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg flex items-center gap-1.5",children:[S.jsx(sm,{className:"w-4 h-4"}),S.jsxs("span",{children:["SPEEDING — LIMIT ",r.currentSpeedLimit," KM/H"]})]}),r.isDoorOpen&&r.speedKmh>1&&S.jsxs("div",{className:"bg-amber-600 text-white px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg flex items-center gap-1.5",children:[S.jsx(fv,{className:"w-4 h-4"}),S.jsx("span",{children:"DOOR OPEN — PRESS F TO CLOSE"})]}),r.isSeatbeltOff&&r.speedKmh>1&&S.jsxs("div",{className:"bg-amber-600 text-white px-4 py-1.5 text-xs font-black rounded-lg tracking-wider animate-pulse shadow-lg flex items-center gap-1.5",children:[S.jsx(Vl,{className:"w-4 h-4"}),S.jsx("span",{children:"SEATBELT OFF — PRESS B TO BUCKLE"})]})]}),i.isFinished&&S.jsxs("div",{className:"self-center bg-emerald-950/90 border border-emerald-400/30 p-6 rounded-2xl pointer-events-auto shadow-2xl backdrop-blur-lg flex flex-col items-center gap-3 animate-fade-in text-center max-w-sm",children:[S.jsx("h2",{className:"text-3xl font-extrabold tracking-wide text-emerald-300",children:"STAGE COMPLETED"}),S.jsx("p",{className:"text-sm text-zinc-300 font-medium",children:"Excellent driving performance!"}),S.jsxs("div",{className:"bg-emerald-900/40 p-4 rounded-xl border border-emerald-500/20 w-full flex flex-col gap-1 my-1 font-mono text-xs",children:[S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-emerald-400",children:"FINAL TIME:"}),S.jsx("span",{className:"font-bold",children:l(i.timer)})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-emerald-400",children:"FUEL LEFT:"}),S.jsxs("span",{className:"font-bold",children:[r.fuel.toFixed(1),"%"]})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-emerald-400",children:"DAMAGE:"}),S.jsxs("span",{className:`font-bold ${r.damage>40?"text-amber-400":"text-emerald-400"}`,children:[r.damage.toFixed(0),"%"]})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-emerald-400",children:"SAFETY:"}),S.jsx("span",{className:`font-bold ${i.pedestriansHit+i.npcCollisions+i.redLightsRun>0?"text-red-400":"text-emerald-400"}`,children:i.pedestriansHit+i.npcCollisions+i.redLightsRun===0?"PERFECT":`${i.pedestriansHit+i.npcCollisions+i.redLightsRun} INFRACTIONS`})]}),i.bestTime&&S.jsxs("div",{className:"flex justify-between text-xs mt-1 text-white/70",children:[S.jsx("span",{children:"BEST TIME:"}),S.jsx("span",{children:l(i.bestTime)})]})]}),S.jsx("button",{onClick:x,className:"w-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-2.5 rounded-xl transition-all shadow-md active:scale-95",children:"Drive Again"})]}),S.jsxs("div",{className:"w-full flex justify-between items-end gap-4 mt-auto",children:[S.jsxs("div",{className:"flex flex-col items-start gap-3 pointer-events-auto",children:[S.jsxs("div",{className:"bg-black/65 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10 shadow-lg flex gap-4 items-center",children:[S.jsx("div",{className:"relative w-12 h-24 bg-zinc-900/40 border border-white/5 rounded-lg flex items-center justify-center p-1",children:S.jsxs("svg",{viewBox:"0 0 40 80",className:"w-full h-full text-zinc-600",children:[S.jsx("rect",{x:"2",y:"10",width:"6",height:"14",rx:"2",fill:N("steering")>50?"#ef4444":"#52525b"}),S.jsx("rect",{x:"32",y:"10",width:"6",height:"14",rx:"2",fill:N("steering")>50?"#ef4444":"#52525b"}),S.jsx("rect",{x:"2",y:"54",width:"6",height:"14",rx:"2",fill:N("suspension")>50?"#ef4444":"#52525b"}),S.jsx("rect",{x:"32",y:"54",width:"6",height:"14",rx:"2",fill:N("suspension")>50?"#ef4444":"#52525b"}),S.jsx("path",{d:"M 10 12 L 30 12 L 34 26 L 34 60 L 30 72 L 10 72 L 6 60 L 6 26 Z",fill:"none",stroke:"#a1a1aa",strokeWidth:"2"}),S.jsx("rect",{x:"12",y:"16",width:"16",height:"10",fill:N("engine")>50?"#ef4444":"#22c55e",rx:"1"}),S.jsx("line",{x1:"20",y1:"26",x2:"20",y2:"72",stroke:"#71717a",strokeWidth:"2"})]})}),S.jsxs("div",{className:"flex flex-col gap-1.5",children:[S.jsx("div",{className:"text-[10px] tracking-widest font-black text-zinc-400",children:"VEHICLE HEALTH"}),S.jsxs("div",{className:"flex justify-between text-xs gap-6",children:[S.jsx("span",{className:"text-zinc-300",children:"Engine Core:"}),S.jsxs("span",{className:`font-mono font-bold ${N("engine")>60?"text-red-400":"text-emerald-400"}`,children:[100-N("engine"),"%"]})]}),S.jsxs("div",{className:"flex justify-between text-xs gap-6",children:[S.jsx("span",{className:"text-zinc-300",children:"Steering rack:"}),S.jsxs("span",{className:`font-mono font-bold ${N("steering")>40?"text-amber-400":"text-emerald-400"}`,children:[100-N("steering"),"%"]})]}),S.jsxs("div",{className:"flex justify-between text-xs gap-6",children:[S.jsx("span",{className:"text-zinc-300",children:"Suspension dampers:"}),S.jsxs("span",{className:`font-mono font-bold ${N("suspension")>50?"text-red-400":"text-emerald-400"}`,children:[100-N("suspension"),"%"]})]}),r.damage>0&&S.jsxs("div",{className:"mt-1.5 flex items-center gap-1.5 bg-red-950/60 text-red-300 text-[10px] font-bold px-2 py-0.5 rounded border border-red-500/20 animate-pulse",children:[S.jsx(iR,{className:"w-3.5 h-3.5"}),S.jsx("span",{children:"PERFORMANCE DEGRADED"})]})]})]}),S.jsxs("div",{className:"bg-black/65 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10 shadow-lg flex gap-1.5 flex-wrap max-w-md",children:[S.jsxs("button",{onClick:()=>_("l"),className:`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${r.headlightsOn?"bg-yellow-500/20 border-yellow-500 text-yellow-300":"bg-zinc-800 border-zinc-700 text-zinc-400"}`,title:"Headlights (L)",children:[S.jsx(Fp,{className:"w-3.5 h-3.5"})," LIGHTS"]}),S.jsxs("button",{onClick:()=>_("k"),disabled:!r.headlightsOn,className:`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${r.highBeamOn?"bg-yellow-400/30 border-yellow-400 text-yellow-200":"bg-zinc-800 border-zinc-700 text-zinc-400"} ${r.headlightsOn?"":"opacity-30"}`,title:"High-beam (K)",children:[S.jsx(Fp,{className:"w-3.5 h-3.5"})," HIGH"]}),S.jsx("button",{onMouseDown:()=>_("h"),className:`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${r.hornActive?"bg-amber-500/30 border-amber-500 text-amber-300 animate-pulse":"bg-zinc-800 border-zinc-700 text-zinc-400"}`,title:"Horn (H)",children:"📣 HORN"}),S.jsx("button",{onClick:()=>_("z"),className:`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${r.turnSignal==="LEFT"||r.turnSignal==="HAZARD"?"bg-emerald-500/20 border-emerald-500 text-emerald-300 animate-pulse":"bg-zinc-800 border-zinc-700 text-zinc-400"}`,title:"Left Signal (Z)",children:"← LEFT"}),S.jsx("button",{onClick:()=>_("x"),className:`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${r.turnSignal==="RIGHT"||r.turnSignal==="HAZARD"?"bg-emerald-500/20 border-emerald-500 text-emerald-300 animate-pulse":"bg-zinc-800 border-zinc-700 text-zinc-400"}`,title:"Right Signal (X)",children:"RIGHT →"}),S.jsx("button",{onClick:()=>_("j"),className:`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${r.turnSignal==="HAZARD"?"bg-orange-500/20 border-orange-500 text-orange-300 animate-pulse":"bg-zinc-800 border-zinc-700 text-zinc-400"}`,title:"Hazard (J)",children:"⚠ HAZARD"}),S.jsxs("button",{onClick:()=>_("b"),className:`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${r.seatbeltOn?"bg-emerald-500/20 border-emerald-500 text-emerald-300":"bg-red-900/40 border-red-700 text-red-300 animate-pulse"}`,title:"Seatbelt (B)",children:[S.jsx(Vl,{className:"w-3.5 h-3.5"})," BELT"]}),S.jsxs("button",{onClick:()=>_("f"),className:`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${r.doorClosed?"bg-emerald-500/20 border-emerald-500 text-emerald-300":"bg-red-900/40 border-red-700 text-red-300 animate-pulse"}`,title:"Door (F)",children:[S.jsx(fv,{className:"w-3.5 h-3.5"})," DOOR"]}),S.jsx("button",{onClick:()=>_("v"),className:`px-2 py-1.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 transition-all ${r.wipersOn?"bg-blue-500/20 border-blue-500 text-blue-300":"bg-zinc-800 border-zinc-700 text-zinc-400"}`,title:"Wipers (V)",children:"🪡 WIPER"})]}),S.jsxs("div",{className:"bg-black/65 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10 shadow-lg flex gap-3 items-center flex-wrap",children:[S.jsxs("button",{onClick:m,disabled:r.isCranking,className:`flex items-center gap-2 px-3 py-2 rounded-lg font-bold text-xs transition-all ${r.isCranking?"bg-blue-500/40 text-white/70 cursor-wait":r.isEngineOn?"bg-emerald-600 hover:bg-emerald-500 text-white shadow":"bg-red-700 hover:bg-red-600 text-white animate-pulse"}`,children:[S.jsx(Ip,{className:"w-4 h-4"}),S.jsx("span",{children:r.isCranking?"CRANKING…":r.isEngineOn?"ENGINE: ON":"START ENGINE"})]}),r.isStalled&&S.jsx("div",{className:"text-xs bg-amber-500 text-black px-2.5 py-1.5 font-extrabold rounded-lg animate-bounce",children:"⚠ STALLED: Q to neutral, then I"}),S.jsx("button",{onClick:()=>s(L=>({...L,clutchInputActive:!L.clutchInputActive})),className:`px-3 py-2 rounded-lg text-xs font-bold border transition-all ${i.clutchInputActive?"bg-amber-500/10 border-amber-500 text-amber-400":"bg-zinc-800 border-zinc-700 text-zinc-400"}`,children:i.clutchInputActive?"6-SPEED CLUTCH: MANUAL":"TRANSMISSION: SEMI-AUTO"})]})]}),S.jsxs("div",{className:"flex gap-4 pointer-events-auto bg-black/65 backdrop-blur-md px-6 py-4 rounded-3xl border border-white/10 shadow-xl self-end",children:[S.jsxs("div",{className:"relative w-28 h-28 flex items-center justify-center",children:[S.jsxs("svg",{viewBox:"0 0 100 100",className:"w-full h-full",children:[S.jsx("circle",{cx:"50",cy:"50",r:"45",stroke:"#27272a",strokeWidth:"6",fill:"none"}),S.jsx("path",{d:"M 18.2 81.8 A 45 45 0 1 1 81.8 81.8",stroke:"#52525b",strokeWidth:"4",strokeDasharray:"4 2",fill:"none"}),S.jsx("path",{d:"M 68.2 21.8 A 45 45 0 0 1 81.8 81.8",stroke:"#ef4444",strokeWidth:"5",fill:"none"}),S.jsx("circle",{cx:"50",cy:"50",r:"4",fill:r.isBogging?"#f97316":"#ef4444"}),S.jsx("text",{x:"22",y:"72",fill:"#a1a1aa",fontSize:"8",textAnchor:"middle",fontWeight:"bold",children:"0"}),S.jsx("text",{x:"18",y:"44",fill:"#a1a1aa",fontSize:"8",textAnchor:"middle",fontWeight:"bold",children:"2"}),S.jsx("text",{x:"36",y:"24",fill:"#a1a1aa",fontSize:"8",textAnchor:"middle",fontWeight:"bold",children:"4"}),S.jsx("text",{x:"64",y:"24",fill:"#a1a1aa",fontSize:"8",textAnchor:"middle",fontWeight:"bold",children:"6"}),S.jsx("text",{x:"82",y:"44",fill:"#ef4444",fontSize:"8",textAnchor:"middle",fontWeight:"bold",children:"8"}),S.jsx("line",{x1:"50",y1:"50",x2:"50",y2:"10",stroke:r.isBogging?"#f97316":"#ef4444",strokeWidth:"3.5",strokeLinecap:"round",style:A(g)})]}),S.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center mt-9 text-center",children:[S.jsx("span",{className:"text-xl font-black font-mono tracking-tighter leading-none",children:Math.round(r.rpm/100)*100}),S.jsx("span",{className:"text-[9px] font-bold text-zinc-500 tracking-wider",children:"RPM x100"})]})]}),S.jsxs("div",{className:`flex flex-col items-center justify-center bg-zinc-900 border ${r.isGrinding?"border-red-500 animate-pulse":"border-white/5"} rounded-2xl w-14 h-24 px-2 my-auto shadow-inner`,children:[S.jsx("span",{className:"text-xs text-zinc-500 font-extrabold tracking-wider",children:"GEAR"}),S.jsx("span",{className:`text-4xl font-black font-mono ${r.gear===-1?"text-red-500":r.gear===0?"text-amber-400":"text-emerald-400"}`,children:c(r.gear)})]}),S.jsxs("div",{className:"relative w-28 h-28 flex items-center justify-center",children:[S.jsxs("svg",{viewBox:"0 0 100 100",className:"w-full h-full",children:[S.jsx("circle",{cx:"50",cy:"50",r:"45",stroke:"#27272a",strokeWidth:"6",fill:"none"}),S.jsx("path",{d:"M 18.2 81.8 A 45 45 0 1 1 81.8 81.8",stroke:"#a1a1aa",strokeWidth:"4",strokeDasharray:"4 2",fill:"none"}),S.jsx("circle",{cx:"50",cy:"50",r:"4",fill:"#ffffff"}),S.jsx("text",{x:"22",y:"72",fill:"#a1a1aa",fontSize:"8",textAnchor:"middle",fontWeight:"bold",children:"0"}),S.jsx("text",{x:"18",y:"44",fill:"#a1a1aa",fontSize:"8",textAnchor:"middle",fontWeight:"bold",children:"80"}),S.jsx("text",{x:"36",y:"24",fill:"#a1a1aa",fontSize:"8",textAnchor:"middle",fontWeight:"bold",children:"160"}),S.jsx("text",{x:"64",y:"24",fill:"#a1a1aa",fontSize:"8",textAnchor:"middle",fontWeight:"bold",children:"240"}),S.jsx("line",{x1:"50",y1:"50",x2:"50",y2:"10",stroke:r.isSpeeding?"#ef4444":"#ffffff",strokeWidth:"3.5",strokeLinecap:"round",style:A(y,-120,120)})]}),S.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center mt-9 text-center",children:[S.jsx("span",{className:`text-2xl font-black font-mono tracking-tighter leading-none ${r.isSpeeding?"text-red-400":""}`,children:r.speedKmh}),S.jsx("span",{className:"text-[9px] font-bold text-zinc-500 tracking-wider",children:"KM/H"}),S.jsxs("span",{className:"text-[8px] text-amber-400 font-bold mt-0.5",children:["LIMIT ",r.currentSpeedLimit]})]})]}),S.jsxs("div",{className:"flex flex-col items-center justify-center w-14 h-28 px-1 my-auto",children:[S.jsxs("div",{className:"text-[10px] text-emerald-400 font-bold mb-1 flex items-center gap-0.5",children:[S.jsx(ku,{className:"w-3 h-3"})," FUEL"]}),S.jsx("div",{className:"relative w-7 h-20 bg-zinc-900 border border-white/5 rounded-md overflow-hidden flex items-end",children:S.jsx("div",{className:`w-full transition-all duration-300 ${r.fuel<15?"bg-red-500 animate-pulse":r.fuel<30?"bg-amber-500":"bg-emerald-500"}`,style:{height:`${V}%`}})}),S.jsxs("span",{className:"text-[9px] text-zinc-300 font-mono mt-0.5",children:[r.fuel.toFixed(0),"%"]})]}),S.jsxs("div",{className:"flex flex-col items-center justify-center w-14 h-28 px-1 my-auto",children:[S.jsxs("div",{className:`text-[10px] font-bold mb-1 flex items-center gap-0.5 ${r.isOverheating?"text-red-400 animate-pulse":"text-orange-400"}`,children:[S.jsx(Gp,{className:"w-3 h-3"})," TEMP"]}),S.jsx("div",{className:"relative w-7 h-20 bg-zinc-900 border border-white/5 rounded-md overflow-hidden flex items-end",children:S.jsx("div",{className:`w-full transition-all duration-300 ${r.engineTemp>110?"bg-red-500 animate-pulse":r.engineTemp>90?"bg-amber-500":"bg-cyan-500"}`,style:{height:`${C}%`}})}),S.jsxs("span",{className:"text-[9px] text-zinc-300 font-mono mt-0.5",children:[r.engineTemp.toFixed(0),"°C"]})]})]}),S.jsxs("div",{className:"flex flex-col gap-2 pointer-events-auto items-end",children:[S.jsxs("div",{className:"flex gap-1.5",children:[r.absActive&&S.jsxs("div",{className:"bg-amber-500 text-black px-2 py-1 text-[10px] font-black rounded-lg tracking-wider animate-pulse flex items-center gap-1",children:[S.jsx(Vl,{className:"w-3 h-3"})," ABS"]}),r.tcsActive&&S.jsxs("div",{className:"bg-cyan-500 text-black px-2 py-1 text-[10px] font-black rounded-lg tracking-wider animate-pulse flex items-center gap-1",children:[S.jsx(Vl,{className:"w-3 h-3"})," TCS"]}),r.isDrifting&&S.jsxs("div",{className:"bg-amber-500 text-black px-3 py-1 text-xs font-black rounded-lg tracking-wider animate-bounce flex items-center gap-1",children:[S.jsx(yR,{className:"w-4 h-4 animate-spin"}),S.jsx("span",{children:"DRIFTING"})]})]}),S.jsxs("div",{className:"bg-black/65 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 shadow-lg flex gap-3",children:[i.clutchInputActive&&S.jsxs("div",{className:"flex flex-col items-center gap-1",children:[S.jsx("span",{className:"text-[10px] text-amber-400 font-bold",children:"CLUTCH"}),S.jsx("div",{className:"w-6 h-16 bg-zinc-900 border border-white/5 rounded-md relative overflow-hidden flex items-end",children:S.jsx("div",{className:"w-full bg-amber-500/80 transition-all duration-75",style:{height:`${G}%`}})}),S.jsxs("span",{className:"text-[8px] text-zinc-500 font-mono",children:[G,"%"]})]}),S.jsxs("div",{className:"flex flex-col items-center gap-1",children:[S.jsx("span",{className:"text-[10px] text-red-400 font-bold",children:"BRAKE"}),S.jsx("div",{className:"w-6 h-16 bg-zinc-900 border border-white/5 rounded-md relative overflow-hidden flex items-end",children:S.jsx("div",{className:"w-full bg-red-600 transition-all duration-75",style:{height:`${M}%`}})}),S.jsxs("span",{className:"text-[8px] text-zinc-500 font-mono",children:[M,"%"]})]}),S.jsxs("div",{className:"flex flex-col items-center gap-1",children:[S.jsx("span",{className:"text-[10px] text-emerald-400 font-bold",children:"THROTTLE"}),S.jsx("div",{className:"w-6 h-16 bg-zinc-900 border border-white/5 rounded-md relative overflow-hidden flex items-end",children:S.jsx("div",{className:"w-full bg-emerald-500 transition-all duration-75",style:{height:`${b}%`}})}),S.jsxs("span",{className:"text-[8px] text-zinc-500 font-mono",children:[b,"%"]})]})]})]})]})]})},bR=({stats:r,setStats:e})=>r.showTutorial?S.jsxs("div",{className:"absolute top-20 left-4 max-w-xs bg-black/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-white pointer-events-auto z-10 shadow-2xl font-sans text-xs max-h-[80vh] overflow-y-auto",children:[S.jsxs("div",{className:"flex justify-between items-center mb-3",children:[S.jsxs("h3",{className:"font-bold text-sm tracking-wide text-amber-400 flex items-center gap-1.5 uppercase",children:[S.jsx(Pp,{className:"w-4 h-4 animate-spin"}),S.jsx("span",{children:"Open-World Manual"})]}),S.jsx("button",{onClick:()=>e(i=>({...i,showTutorial:!1})),className:"text-white/40 hover:text-white bg-white/5 hover:bg-white/10 px-2 py-0.5 rounded text-[10px] font-bold",children:"Hide"})]}),S.jsxs("div",{className:"space-y-3.5",children:[S.jsxs("div",{children:[S.jsx("div",{className:"font-semibold text-zinc-400 mb-1",children:"STEERING & ACCELERATION"}),S.jsxs("div",{className:"flex flex-col gap-1.5 font-mono",children:[S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Throttle (Gas):"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"W"})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Steering Wheel:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"A / D"})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Foot Brake:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"S"})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Handbrake (drift):"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"SPACE"})]})]}),S.jsxs("div",{className:"mt-1.5 text-[10px] text-zinc-500 flex gap-1 leading-normal",children:[S.jsx(dv,{className:"w-3 h-3 text-zinc-400 shrink-0 mt-0.5"}),S.jsx("span",{children:"Pedals are analog — they ramp up/down smoothly. ABS pulses brakes in low grip; TCS cuts power on wheelspin."})]})]}),S.jsxs("div",{children:[S.jsx("div",{className:"font-semibold text-zinc-400 mb-1",children:"6-SPEED GEARBOX"}),S.jsxs("div",{className:"flex flex-col gap-1.5 font-mono",children:[S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Gear Up:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"E"})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Gear Down:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"Q"})]}),r.clutchInputActive&&S.jsxs("div",{className:"flex justify-between mt-1 text-amber-300",children:[S.jsx("span",{children:"Hold Clutch pedal:"}),S.jsx("kbd",{className:"bg-zinc-800 text-amber-300 px-1.5 py-0.5 rounded text-[10px] border border-amber-500/20",children:"SHIFT"})]})]}),r.clutchInputActive?S.jsxs("div",{className:"mt-1.5 text-[10px] text-zinc-500 flex gap-1 leading-normal",children:[S.jsx(uv,{className:"w-3 h-3 text-amber-500 shrink-0 mt-0.5"}),S.jsxs("span",{children:[S.jsx("b",{children:"Manual:"})," Shifting without clutch → grinding. Dumping clutch at low RPM → stall. Starting in gear without clutch → car lurches & dies."]})]}):S.jsxs("div",{className:"mt-1.5 text-[10px] text-zinc-500 flex gap-1 leading-normal",children:[S.jsx(dv,{className:"w-3 h-3 text-zinc-400 shrink-0 mt-0.5"}),S.jsxs("span",{children:[S.jsx("b",{children:"Semi-auto:"})," Clutch is automated. Wrong gear at wrong speed will lug the engine and stall."]})]})]}),S.jsxs("div",{className:"bg-amber-950/30 border border-amber-500/20 p-2 rounded",children:[S.jsxs("div",{className:"font-semibold text-amber-400 mb-1 flex items-center gap-1",children:[S.jsx(Ip,{className:"w-3.5 h-3.5"}),S.jsx("span",{children:"VEHICLE SYSTEMS"})]}),S.jsxs("div",{className:"flex flex-col gap-1 font-mono text-[10px]",children:[S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Ignition:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"I"})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Headlights:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"L"})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"High-beam:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"K"})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Horn:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"H"})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Left signal:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"Z"})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Right signal:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"X"})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Hazard lights:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"J"})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Seatbelt:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"B"})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Door open/close:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"F"})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Wipers:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"V"})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Camera View:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"C"})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{className:"text-zinc-300",children:"Reset Level:"}),S.jsx("kbd",{className:"bg-zinc-800 text-white px-1.5 py-0.5 rounded text-[10px] border border-zinc-700",children:"R"})]})]})]}),S.jsxs("div",{className:"bg-zinc-950/40 p-2 rounded border border-white/5 space-y-1.5",children:[S.jsxs("div",{className:"font-semibold text-cyan-400 mb-1 flex items-center gap-1",children:[S.jsx(Yl,{className:"w-3.5 h-3.5"}),S.jsx("span",{children:"OPEN WORLD FEATURES"})]}),S.jsxs("div",{className:"text-[10px] text-zinc-400 leading-relaxed flex items-start gap-1",children:[S.jsx(ku,{className:"w-3 h-3 text-emerald-400 shrink-0 mt-0.5"}),S.jsxs("span",{children:[S.jsx("b",{className:"text-emerald-400",children:"Fuel:"})," Tank depletes with RPM/throttle. Refuel at any gas station (drive close & stop)."]})]}),S.jsxs("div",{className:"text-[10px] text-zinc-400 leading-relaxed flex items-start gap-1",children:[S.jsx(Gp,{className:"w-3 h-3 text-orange-400 shrink-0 mt-0.5"}),S.jsxs("span",{children:[S.jsx("b",{className:"text-orange-400",children:"Engine temp:"})," Heats up under load, cools at speed. Over 110°C → engine damages."]})]}),S.jsxs("div",{className:"text-[10px] text-zinc-400 leading-relaxed flex items-start gap-1",children:[S.jsx(Yl,{className:"w-3 h-3 text-cyan-400 shrink-0 mt-0.5"}),S.jsxs("span",{children:[S.jsx("b",{className:"text-cyan-400",children:"NPC Traffic:"})," AI cars follow the road, keep gaps, stop at red lights."]})]}),S.jsxs("div",{className:"text-[10px] text-zinc-400 leading-relaxed flex items-start gap-1",children:[S.jsx(Xu,{className:"w-3 h-3 text-pink-400 shrink-0 mt-0.5"}),S.jsxs("span",{children:[S.jsx("b",{className:"text-pink-400",children:"Pedestrians:"})," Walking people near buildings — please don't hit them!"]})]}),S.jsxs("div",{className:"text-[10px] text-zinc-400 leading-relaxed flex items-start gap-1",children:[S.jsx(sm,{className:"w-3 h-3 text-amber-400 shrink-0 mt-0.5"}),S.jsxs("span",{children:[S.jsx("b",{className:"text-amber-400",children:"Traffic lights:"})," RED = stop, GREEN = go. Running reds counts violations."]})]}),S.jsxs("div",{className:"text-[10px] text-zinc-400 leading-relaxed flex items-start gap-1",children:[S.jsx(Fp,{className:"w-3 h-3 text-yellow-400 shrink-0 mt-0.5"}),S.jsxs("span",{children:[S.jsx("b",{className:"text-yellow-400",children:"Headlights:"})," Required at night/fog. High-beam (K) extends reach."]})]}),S.jsxs("div",{className:"text-[10px] text-zinc-400 leading-relaxed flex items-start gap-1",children:[S.jsx(Bp,{className:"w-3 h-3 text-indigo-400 shrink-0 mt-0.5"}),S.jsxs("span",{children:[S.jsx("b",{className:"text-indigo-400",children:"Day/Night:"})," Sun & moon arc across the sky. Street lamps light up at dusk."]})]})]}),S.jsxs("div",{className:"bg-zinc-950/40 p-2 rounded border border-white/5",children:[S.jsxs("div",{className:"font-semibold text-amber-400 mb-1 flex items-center gap-1",children:[S.jsx(lR,{className:"w-3.5 h-3.5"}),S.jsx("span",{children:"HOW TO DRIFT"})]}),S.jsxs("p",{className:"text-zinc-400 leading-normal mb-2 text-[11px]",children:["Accelerate to high speed, steer sharply into a corner, then hold ",S.jsx("kbd",{className:"bg-zinc-800 text-white px-1 py-0.2 rounded font-mono text-[9px]",children:"SPACE"})," to lock the rear tires. Countersteer A/D to sustain!"]})]}),S.jsxs("div",{className:"bg-red-950/30 border border-red-500/20 p-2 rounded",children:[S.jsxs("div",{className:"font-semibold text-red-400 mb-1 flex items-center gap-1",children:[S.jsx(uv,{className:"w-3.5 h-3.5"}),S.jsx("span",{children:"WHEN ENGINE STALLS"})]}),S.jsxs("ul",{className:"text-[10px] text-zinc-400 leading-relaxed list-disc pl-3 space-y-0.5",children:[S.jsx("li",{children:"Releasing clutch too fast in gear at standstill with no throttle"}),S.jsx("li",{children:"Driving in too-high gear at low speed (engine bogs below idle)"}),S.jsx("li",{children:"Braking to a full stop in gear without clutch"}),S.jsx("li",{children:"Starting engine in gear without clutch pressed (car lurches & dies)"}),S.jsx("li",{children:"Running out of fuel (tank empty)"}),S.jsx("li",{children:"Engine overheating to critical temp (won't restart until cool)"})]}),S.jsxs("div",{className:"mt-1.5 text-[10px] text-emerald-400 font-bold flex items-center gap-1",children:[S.jsx(Ip,{className:"w-3 h-3"}),S.jsx("span",{children:"Restart: CLUTCH (Shift) + I, OR shift to N + I"})]})]}),S.jsxs("div",{className:"text-[10px] text-zinc-400",children:[S.jsx("div",{className:"font-semibold text-zinc-300 mb-1",children:"CAMERA VIEWS (press C)"}),S.jsxs("div",{className:"flex flex-wrap gap-1",children:[S.jsx("span",{className:"bg-zinc-800 px-1.5 py-0.5 rounded text-[9px]",children:"CHASE"}),S.jsx("span",{className:"bg-zinc-800 px-1.5 py-0.5 rounded text-[9px]",children:"COCKPIT"}),S.jsx("span",{className:"bg-zinc-800 px-1.5 py-0.5 rounded text-[9px]",children:"BUMPER"}),S.jsx("span",{className:"bg-zinc-800 px-1.5 py-0.5 rounded text-[9px]",children:"DRONE"})]})]})]})]}):null;function ER(){const[r,e]=Pe.useState(!1),[i,s]=Pe.useState({isEngineOn:!1,speedKmh:0,rpm:0,gear:0,clutchPressed:!1,clutchPosition:0,throttleInput:0,brakeInput:0,handbrakeActive:!1,steeringAngle:0,damage:0,isDrifting:!1,isStalled:!1,isBogging:!1,isGrinding:!1,isCranking:!1,fuel:78,engineTemp:22,headlightsOn:!1,highBeamOn:!1,turnSignal:"OFF",seatbeltOn:!1,doorClosed:!1,hornActive:!1,wipersOn:!1,absActive:!1,tcsActive:!1,reverseLightsOn:!1,odometer:0,tripMeter:0,isOverheating:!1,isLowFuel:!1,isDoorOpen:!0,isSeatbeltOff:!0,isSpeeding:!1,currentSpeedLimit:50,handbrakeEngaged:!0}),[l,c]=Pe.useState({timer:0,bestTime:null,checkpointIdx:0,totalCheckpoints:7,isFinished:!1,isStarted:!1,showTutorial:!1,weather:"SUNNY",cameraView:"CHASE",clutchInputActive:!1,timeOfDay:"DAY",npcTrafficEnabled:!0,pedestriansEnabled:!0,pedestriansHit:0,npcCollisions:0,redLightsRun:0,playerName:"Driver"}),f=()=>{wt.init(),e(!0)},h=y=>{c(A=>({...A,weather:y}))},m=y=>{c(A=>({...A,clutchInputActive:y}))},p=y=>{c(A=>({...A,timeOfDay:y}))},x=()=>{c(y=>({...y,npcTrafficEnabled:!y.npcTrafficEnabled}))},_=()=>{c(y=>({...y,pedestriansEnabled:!y.pedestriansEnabled}))},g=i.doorClosed?i.isEngineOn?i.gear===0?"Press E for first gear":i.speedKmh<3&&i.odometer<.02?"Hold W to drive, A and D to steer":null:i.isCranking?"Starting…":i.gear!==0&&!i.isStalled?"Press Q for neutral, then I to start":"Press I to start the engine":"Press F to close the door";return S.jsx("div",{className:"relative w-screen h-screen overflow-hidden bg-zinc-950 flex flex-col",children:r?S.jsxs("div",{className:"flex-1 relative w-full h-full",children:[S.jsx(Nw,{carState:i,setCarState:s,stats:l,setStats:c}),S.jsx(SR,{carState:i,setCarState:s,stats:l,setStats:c}),S.jsx(bR,{stats:l,setStats:c}),S.jsxs("button",{onClick:()=>c(y=>({...y,showTutorial:!y.showTutorial})),className:"absolute top-4 left-1/2 ml-1 pointer-events-auto bg-black/65 hover:bg-zinc-800 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all text-white/90 shadow-md backdrop-blur-md",children:[S.jsx(Vw,{className:"w-4 h-4"}),S.jsx("span",{children:l.showTutorial?"Hide keys":"Show keys"})]}),g&&S.jsx("div",{role:"status",className:"absolute top-16 left-1/2 -translate-x-1/2 bg-amber-400 text-black px-4 py-2 rounded-xl text-sm font-bold shadow-lg",children:g}),S.jsx("button",{onClick:()=>{wt.updateScreech(0),wt.updateHorn(!1),e(!1)},className:"absolute top-4 right-1/2 mr-1 pointer-events-auto bg-black/65 hover:bg-zinc-800 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-bold transition-all text-white/90 shadow-md backdrop-blur-md",children:"← Garage Menu"})]}):S.jsxs("div",{className:"flex-1 flex items-center justify-center p-6 relative bg-gradient-to-br from-zinc-950 via-zinc-900 to-black select-none text-white font-sans",children:[S.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(#2d3748_1px,transparent_1px)] [background-size:16px_16px] opacity-15"}),S.jsxs("div",{className:"max-w-3xl w-full bg-zinc-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative flex flex-col gap-6 animate-fade-in max-h-[95vh] overflow-y-auto",children:[S.jsxs("div",{className:"text-center flex flex-col gap-1.5",children:[S.jsx("div",{className:"mx-auto bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-black tracking-[0.2em] uppercase px-4 py-1 rounded-full w-fit",children:"Open-World Realistic Sim v2"}),S.jsxs("h1",{className:"text-4xl md:text-5xl font-black tracking-tight leading-none text-white mt-1 uppercase",children:["Drift & Drive ",S.jsx("span",{className:"text-amber-400",children:"3D"})]}),S.jsx("p",{className:"text-zinc-400 text-xs md:text-sm font-medium mt-1",children:"Full manual transmission, NPC traffic, pedestrians, traffic lights, fuel & engine-temperature systems, day/night cycle, and weather-dependent handling."})]}),S.jsxs("div",{className:"bg-zinc-950/50 rounded-2xl p-4 border border-white/5 flex flex-col gap-2",children:[S.jsx("div",{className:"text-[10px] tracking-wider font-black text-zinc-500 uppercase",children:"Mission Objective"}),S.jsxs("p",{className:"text-zinc-300 text-xs leading-normal",children:["Drive through a ",S.jsx("span",{className:"text-amber-300 font-bold",children:"living open world"})," with NPC cars & pedestrians. Obey ",S.jsx("span",{className:"text-white font-bold",children:"speed limits"})," & ",S.jsx("span",{className:"text-red-400 font-bold",children:"traffic lights"}),". Watch your ",S.jsx("span",{className:"text-emerald-400 font-bold",children:"fuel"})," & ",S.jsx("span",{className:"text-orange-400 font-bold",children:"engine temperature"}),". Complete all ",S.jsx("span",{className:"text-white font-bold",children:"7 checkpoints"})," without stalling, overheating, or running out of fuel."]})]}),S.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[S.jsxs("div",{className:"bg-zinc-950/40 p-4 rounded-2xl border border-white/5 flex flex-col gap-2",children:[S.jsx("span",{className:"text-[10px] tracking-wider font-black text-zinc-500 uppercase",children:"1. Environment Weather"}),S.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[S.jsxs("button",{onClick:()=>h("SUNNY"),className:`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${l.weather==="SUNNY"?"bg-amber-500/15 border-amber-500 text-amber-300":"bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800"}`,children:[S.jsx(hv,{className:"w-4 h-4 text-amber-400"}),S.jsx("span",{children:"Dry Sunny"})]}),S.jsxs("button",{onClick:()=>h("RAINY"),className:`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${l.weather==="RAINY"?"bg-blue-500/15 border-blue-500 text-blue-300":"bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800"}`,children:[S.jsx(Xw,{className:"w-4 h-4 text-blue-400"}),S.jsx("span",{children:"Rainy"})]}),S.jsxs("button",{onClick:()=>h("FOGGY"),className:`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${l.weather==="FOGGY"?"bg-zinc-500/15 border-zinc-500 text-zinc-300":"bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800"}`,children:[S.jsx(Yw,{className:"w-4 h-4 text-zinc-400"}),S.jsx("span",{children:"Foggy"})]}),S.jsxs("button",{onClick:()=>h("SNOWY"),className:`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${l.weather==="SNOWY"?"bg-cyan-500/15 border-cyan-500 text-cyan-300":"bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800"}`,children:[S.jsx(rR,{className:"w-4 h-4 text-cyan-400"}),S.jsx("span",{children:"Snowy"})]}),S.jsxs("button",{onClick:()=>h("NIGHT"),className:`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all col-span-2 ${l.weather==="NIGHT"?"bg-indigo-500/15 border-indigo-500 text-indigo-300":"bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800"}`,children:[S.jsx(Bp,{className:"w-4 h-4 text-indigo-400"}),S.jsx("span",{children:"Night Drive (Headlights required)"})]})]})]}),S.jsxs("div",{className:"bg-zinc-950/40 p-4 rounded-2xl border border-white/5 flex flex-col gap-2",children:[S.jsx("span",{className:"text-[10px] tracking-wider font-black text-zinc-500 uppercase",children:"2. Gearbox Transmission"}),S.jsxs("div",{className:"flex flex-col gap-1.5",children:[S.jsxs("button",{onClick:()=>m(!1),className:`flex items-center justify-between p-2.5 rounded-xl border text-xs font-bold transition-all ${l.clutchInputActive?"bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800":"bg-emerald-500/15 border-emerald-500 text-emerald-300"}`,children:[S.jsxs("div",{className:"flex flex-col items-start",children:[S.jsx("span",{children:"Semi-Automatic"}),S.jsx("span",{className:"text-[9px] font-medium text-zinc-500",children:"Automated clutch"})]}),!l.clutchInputActive&&S.jsx(cv,{className:"w-4 h-4 text-emerald-400"})]}),S.jsxs("button",{onClick:()=>m(!0),className:`flex items-center justify-between p-2.5 rounded-xl border text-xs font-bold transition-all ${l.clutchInputActive?"bg-amber-500/15 border-amber-500 text-amber-300":"bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800"}`,children:[S.jsxs("div",{className:"flex flex-col items-start",children:[S.jsx("span",{children:"Full Manual Gearbox"}),S.jsx("span",{className:"text-[9px] font-medium text-zinc-500",children:"Hold Shift = clutch pedal"})]}),l.clutchInputActive&&S.jsx(cv,{className:"w-4 h-4 text-amber-400"})]})]})]}),S.jsxs("div",{className:"bg-zinc-950/40 p-4 rounded-2xl border border-white/5 flex flex-col gap-2",children:[S.jsx("span",{className:"text-[10px] tracking-wider font-black text-zinc-500 uppercase",children:"3. Living World"}),S.jsxs("button",{onClick:x,className:`flex items-center justify-between p-2.5 rounded-xl border text-xs font-bold transition-all ${l.npcTrafficEnabled?"bg-cyan-500/15 border-cyan-500 text-cyan-300":"bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800"}`,children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx(Yl,{className:"w-4 h-4"}),S.jsx("span",{children:"NPC Traffic"})]}),S.jsx("span",{className:"text-[9px] font-mono",children:l.npcTrafficEnabled?"ON":"OFF"})]}),S.jsxs("button",{onClick:_,className:`flex items-center justify-between p-2.5 rounded-xl border text-xs font-bold transition-all ${l.pedestriansEnabled?"bg-pink-500/15 border-pink-500 text-pink-300":"bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800"}`,children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx(Xu,{className:"w-4 h-4"}),S.jsx("span",{children:"Pedestrians"})]}),S.jsx("span",{className:"text-[9px] font-mono",children:l.pedestriansEnabled?"ON":"OFF"})]})]}),S.jsxs("div",{className:"bg-zinc-950/40 p-4 rounded-2xl border border-white/5 flex flex-col gap-2",children:[S.jsx("span",{className:"text-[10px] tracking-wider font-black text-zinc-500 uppercase",children:"4. Time of Day"}),S.jsx("div",{className:"grid grid-cols-4 gap-1.5",children:["DAWN","DAY","DUSK","NIGHT"].map(y=>S.jsx("button",{onClick:()=>p(y),className:`p-2 rounded-lg border text-[10px] font-bold transition-all ${l.timeOfDay===y?"bg-amber-500/15 border-amber-500 text-amber-300":"bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800"}`,children:y},y))})]})]}),S.jsxs("div",{className:"bg-zinc-950/30 rounded-xl p-3 border border-white/5 grid grid-cols-2 md:grid-cols-4 gap-3 text-[10px]",children:[S.jsxs("div",{className:"flex items-center gap-1.5 text-zinc-300",children:[S.jsx(ku,{className:"w-3.5 h-3.5 text-emerald-400"}),S.jsx("span",{children:"Fuel & Refuel"})]}),S.jsxs("div",{className:"flex items-center gap-1.5 text-zinc-300",children:[S.jsx(sm,{className:"w-3.5 h-3.5 text-amber-400"}),S.jsx("span",{children:"Traffic Lights"})]}),S.jsxs("div",{className:"flex items-center gap-1.5 text-zinc-300",children:[S.jsx(Yl,{className:"w-3.5 h-3.5 text-cyan-400"}),S.jsx("span",{children:"NPC AI Cars"})]}),S.jsxs("div",{className:"flex items-center gap-1.5 text-zinc-300",children:[S.jsx(Xu,{className:"w-3.5 h-3.5 text-pink-400"}),S.jsx("span",{children:"Pedestrians"})]}),S.jsxs("div",{className:"flex items-center gap-1.5 text-zinc-300",children:[S.jsx(Vl,{className:"w-3.5 h-3.5 text-red-400"}),S.jsx("span",{children:"Damage System"})]}),S.jsxs("div",{className:"flex items-center gap-1.5 text-zinc-300",children:[S.jsx(hv,{className:"w-3.5 h-3.5 text-orange-400"}),S.jsx("span",{children:"Engine Temp"})]}),S.jsxs("div",{className:"flex items-center gap-1.5 text-zinc-300",children:[S.jsx(Bp,{className:"w-3.5 h-3.5 text-indigo-400"}),S.jsx("span",{children:"Day/Night"})]}),S.jsxs("div",{className:"flex items-center gap-1.5 text-zinc-300",children:[S.jsx(Pp,{className:"w-3.5 h-3.5 text-amber-400"}),S.jsx("span",{children:"Open World"})]})]}),S.jsxs("div",{className:"flex flex-wrap justify-center gap-x-4 gap-y-1.5 bg-zinc-950/30 py-2.5 px-4 rounded-xl border border-white/5 text-[11px] text-zinc-500 font-mono",children:[S.jsxs("div",{children:[S.jsx("kbd",{className:"bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700",children:"W A S D"})," Drive"]}),S.jsxs("div",{children:[S.jsx("kbd",{className:"bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700",children:"Q/E"})," Gears"]}),S.jsxs("div",{children:[S.jsx("kbd",{className:"bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700",children:"Shift"})," Clutch"]}),S.jsxs("div",{children:[S.jsx("kbd",{className:"bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700",children:"I"})," Ignition"]}),S.jsxs("div",{children:[S.jsx("kbd",{className:"bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700",children:"L"})," Lights"]}),S.jsxs("div",{children:[S.jsx("kbd",{className:"bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700",children:"H"})," Horn"]}),S.jsxs("div",{children:[S.jsx("kbd",{className:"bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700",children:"Z/X"})," Signals"]}),S.jsxs("div",{children:[S.jsx("kbd",{className:"bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700",children:"B"})," Seatbelt"]}),S.jsxs("div",{children:[S.jsx("kbd",{className:"bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700",children:"F"})," Door"]}),S.jsxs("div",{children:[S.jsx("kbd",{className:"bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700",children:"V"})," Wipers"]}),S.jsxs("div",{children:[S.jsx("kbd",{className:"bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700",children:"C"})," Camera"]}),S.jsxs("div",{children:[S.jsx("kbd",{className:"bg-zinc-800 px-1 py-0.5 rounded text-zinc-300 border border-zinc-700",children:"R"})," Reset"]})]}),S.jsxs("button",{onClick:f,className:"bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-black text-base py-3.5 rounded-2xl transition-all shadow-xl shadow-amber-950/20 active:scale-98 flex items-center justify-center gap-2",children:[S.jsx(Pp,{className:"w-5 h-5 animate-spin"}),S.jsx("span",{children:"LAUNCH SIMULATION"})]})]})]})})}KM.createRoot(document.getElementById("root")).render(S.jsx(Pe.StrictMode,{children:S.jsx(ER,{})}));
