(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function X_(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Bu={exports:{}},Va={},zu={exports:{}},Et={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tm;function $_(){if(tm)return Et;tm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),S=Symbol.iterator;function y(D){return D===null||typeof D!="object"?null:(D=S&&D[S]||D["@@iterator"],typeof D=="function"?D:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,b={};function x(D,re,Ae){this.props=D,this.context=re,this.refs=b,this.updater=Ae||E}x.prototype.isReactComponent={},x.prototype.setState=function(D,re){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,re,"setState")},x.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function _(){}_.prototype=x.prototype;function T(D,re,Ae){this.props=D,this.context=re,this.refs=b,this.updater=Ae||E}var I=T.prototype=new _;I.constructor=T,w(I,x.prototype),I.isPureReactComponent=!0;var L=Array.isArray,U=Object.prototype.hasOwnProperty,O={current:null},M={key:!0,ref:!0,__self:!0,__source:!0};function P(D,re,Ae){var J,pe={},Me=null,Fe=null;if(re!=null)for(J in re.ref!==void 0&&(Fe=re.ref),re.key!==void 0&&(Me=""+re.key),re)U.call(re,J)&&!M.hasOwnProperty(J)&&(pe[J]=re[J]);var _e=arguments.length-2;if(_e===1)pe.children=Ae;else if(1<_e){for(var we=Array(_e),at=0;at<_e;at++)we[at]=arguments[at+2];pe.children=we}if(D&&D.defaultProps)for(J in _e=D.defaultProps,_e)pe[J]===void 0&&(pe[J]=_e[J]);return{$$typeof:s,type:D,key:Me,ref:Fe,props:pe,_owner:O.current}}function Y(D,re){return{$$typeof:s,type:D.type,key:re,ref:D.ref,props:D.props,_owner:D._owner}}function z(D){return typeof D=="object"&&D!==null&&D.$$typeof===s}function Z(D){var re={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(Ae){return re[Ae]})}var k=/\/+/g;function se(D,re){return typeof D=="object"&&D!==null&&D.key!=null?Z(""+D.key):re.toString(36)}function W(D,re,Ae,J,pe){var Me=typeof D;(Me==="undefined"||Me==="boolean")&&(D=null);var Fe=!1;if(D===null)Fe=!0;else switch(Me){case"string":case"number":Fe=!0;break;case"object":switch(D.$$typeof){case s:case e:Fe=!0}}if(Fe)return Fe=D,pe=pe(Fe),D=J===""?"."+se(Fe,0):J,L(pe)?(Ae="",D!=null&&(Ae=D.replace(k,"$&/")+"/"),W(pe,re,Ae,"",function(at){return at})):pe!=null&&(z(pe)&&(pe=Y(pe,Ae+(!pe.key||Fe&&Fe.key===pe.key?"":(""+pe.key).replace(k,"$&/")+"/")+D)),re.push(pe)),1;if(Fe=0,J=J===""?".":J+":",L(D))for(var _e=0;_e<D.length;_e++){Me=D[_e];var we=J+se(Me,_e);Fe+=W(Me,re,Ae,we,pe)}else if(we=y(D),typeof we=="function")for(D=we.call(D),_e=0;!(Me=D.next()).done;)Me=Me.value,we=J+se(Me,_e++),Fe+=W(Me,re,Ae,we,pe);else if(Me==="object")throw re=String(D),Error("Objects are not valid as a React child (found: "+(re==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":re)+"). If you meant to render a collection of children, use an array instead.");return Fe}function ne(D,re,Ae){if(D==null)return D;var J=[],pe=0;return W(D,J,"","",function(Me){return re.call(Ae,Me,pe++)}),J}function ue(D){if(D._status===-1){var re=D._result;re=re(),re.then(function(Ae){(D._status===0||D._status===-1)&&(D._status=1,D._result=Ae)},function(Ae){(D._status===0||D._status===-1)&&(D._status=2,D._result=Ae)}),D._status===-1&&(D._status=0,D._result=re)}if(D._status===1)return D._result.default;throw D._result}var G={current:null},j={transition:null},X={ReactCurrentDispatcher:G,ReactCurrentBatchConfig:j,ReactCurrentOwner:O};function B(){throw Error("act(...) is not supported in production builds of React.")}return Et.Children={map:ne,forEach:function(D,re,Ae){ne(D,function(){re.apply(this,arguments)},Ae)},count:function(D){var re=0;return ne(D,function(){re++}),re},toArray:function(D){return ne(D,function(re){return re})||[]},only:function(D){if(!z(D))throw Error("React.Children.only expected to receive a single React element child.");return D}},Et.Component=x,Et.Fragment=t,Et.Profiler=o,Et.PureComponent=T,Et.StrictMode=r,Et.Suspense=m,Et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=X,Et.act=B,Et.cloneElement=function(D,re,Ae){if(D==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+D+".");var J=w({},D.props),pe=D.key,Me=D.ref,Fe=D._owner;if(re!=null){if(re.ref!==void 0&&(Me=re.ref,Fe=O.current),re.key!==void 0&&(pe=""+re.key),D.type&&D.type.defaultProps)var _e=D.type.defaultProps;for(we in re)U.call(re,we)&&!M.hasOwnProperty(we)&&(J[we]=re[we]===void 0&&_e!==void 0?_e[we]:re[we])}var we=arguments.length-2;if(we===1)J.children=Ae;else if(1<we){_e=Array(we);for(var at=0;at<we;at++)_e[at]=arguments[at+2];J.children=_e}return{$$typeof:s,type:D.type,key:pe,ref:Me,props:J,_owner:Fe}},Et.createContext=function(D){return D={$$typeof:c,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},D.Provider={$$typeof:l,_context:D},D.Consumer=D},Et.createElement=P,Et.createFactory=function(D){var re=P.bind(null,D);return re.type=D,re},Et.createRef=function(){return{current:null}},Et.forwardRef=function(D){return{$$typeof:d,render:D}},Et.isValidElement=z,Et.lazy=function(D){return{$$typeof:v,_payload:{_status:-1,_result:D},_init:ue}},Et.memo=function(D,re){return{$$typeof:p,type:D,compare:re===void 0?null:re}},Et.startTransition=function(D){var re=j.transition;j.transition={};try{D()}finally{j.transition=re}},Et.unstable_act=B,Et.useCallback=function(D,re){return G.current.useCallback(D,re)},Et.useContext=function(D){return G.current.useContext(D)},Et.useDebugValue=function(){},Et.useDeferredValue=function(D){return G.current.useDeferredValue(D)},Et.useEffect=function(D,re){return G.current.useEffect(D,re)},Et.useId=function(){return G.current.useId()},Et.useImperativeHandle=function(D,re,Ae){return G.current.useImperativeHandle(D,re,Ae)},Et.useInsertionEffect=function(D,re){return G.current.useInsertionEffect(D,re)},Et.useLayoutEffect=function(D,re){return G.current.useLayoutEffect(D,re)},Et.useMemo=function(D,re){return G.current.useMemo(D,re)},Et.useReducer=function(D,re,Ae){return G.current.useReducer(D,re,Ae)},Et.useRef=function(D){return G.current.useRef(D)},Et.useState=function(D){return G.current.useState(D)},Et.useSyncExternalStore=function(D,re,Ae){return G.current.useSyncExternalStore(D,re,Ae)},Et.useTransition=function(){return G.current.useTransition()},Et.version="18.3.1",Et}var nm;function hh(){return nm||(nm=1,zu.exports=$_()),zu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var im;function Y_(){if(im)return Va;im=1;var s=hh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(d,m,p){var v,S={},y=null,E=null;p!==void 0&&(y=""+p),m.key!==void 0&&(y=""+m.key),m.ref!==void 0&&(E=m.ref);for(v in m)r.call(m,v)&&!l.hasOwnProperty(v)&&(S[v]=m[v]);if(d&&d.defaultProps)for(v in m=d.defaultProps,m)S[v]===void 0&&(S[v]=m[v]);return{$$typeof:e,type:d,key:y,ref:E,props:S,_owner:o.current}}return Va.Fragment=t,Va.jsx=c,Va.jsxs=c,Va}var rm;function q_(){return rm||(rm=1,Bu.exports=Y_()),Bu.exports}var h=q_(),je=hh();const K_=X_(je);var xl={},Hu={exports:{}},Zn={},Gu={exports:{}},Vu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sm;function Z_(){return sm||(sm=1,(function(s){function e(j,X){var B=j.length;j.push(X);e:for(;0<B;){var D=B-1>>>1,re=j[D];if(0<o(re,X))j[D]=X,j[B]=re,B=D;else break e}}function t(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var X=j[0],B=j.pop();if(B!==X){j[0]=B;e:for(var D=0,re=j.length,Ae=re>>>1;D<Ae;){var J=2*(D+1)-1,pe=j[J],Me=J+1,Fe=j[Me];if(0>o(pe,B))Me<re&&0>o(Fe,pe)?(j[D]=Fe,j[Me]=B,D=Me):(j[D]=pe,j[J]=B,D=J);else if(Me<re&&0>o(Fe,B))j[D]=Fe,j[Me]=B,D=Me;else break e}}return X}function o(j,X){var B=j.sortIndex-X.sortIndex;return B!==0?B:j.id-X.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,d=c.now();s.unstable_now=function(){return c.now()-d}}var m=[],p=[],v=1,S=null,y=3,E=!1,w=!1,b=!1,x=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,T=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(j){for(var X=t(p);X!==null;){if(X.callback===null)r(p);else if(X.startTime<=j)r(p),X.sortIndex=X.expirationTime,e(m,X);else break;X=t(p)}}function L(j){if(b=!1,I(j),!w)if(t(m)!==null)w=!0,ue(U);else{var X=t(p);X!==null&&G(L,X.startTime-j)}}function U(j,X){w=!1,b&&(b=!1,_(P),P=-1),E=!0;var B=y;try{for(I(X),S=t(m);S!==null&&(!(S.expirationTime>X)||j&&!Z());){var D=S.callback;if(typeof D=="function"){S.callback=null,y=S.priorityLevel;var re=D(S.expirationTime<=X);X=s.unstable_now(),typeof re=="function"?S.callback=re:S===t(m)&&r(m),I(X)}else r(m);S=t(m)}if(S!==null)var Ae=!0;else{var J=t(p);J!==null&&G(L,J.startTime-X),Ae=!1}return Ae}finally{S=null,y=B,E=!1}}var O=!1,M=null,P=-1,Y=5,z=-1;function Z(){return!(s.unstable_now()-z<Y)}function k(){if(M!==null){var j=s.unstable_now();z=j;var X=!0;try{X=M(!0,j)}finally{X?se():(O=!1,M=null)}}else O=!1}var se;if(typeof T=="function")se=function(){T(k)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,ne=W.port2;W.port1.onmessage=k,se=function(){ne.postMessage(null)}}else se=function(){x(k,0)};function ue(j){M=j,O||(O=!0,se())}function G(j,X){P=x(function(){j(s.unstable_now())},X)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(j){j.callback=null},s.unstable_continueExecution=function(){w||E||(w=!0,ue(U))},s.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Y=0<j?Math.floor(1e3/j):5},s.unstable_getCurrentPriorityLevel=function(){return y},s.unstable_getFirstCallbackNode=function(){return t(m)},s.unstable_next=function(j){switch(y){case 1:case 2:case 3:var X=3;break;default:X=y}var B=y;y=X;try{return j()}finally{y=B}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(j,X){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var B=y;y=j;try{return X()}finally{y=B}},s.unstable_scheduleCallback=function(j,X,B){var D=s.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?D+B:D):B=D,j){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=B+re,j={id:v++,callback:X,priorityLevel:j,startTime:B,expirationTime:re,sortIndex:-1},B>D?(j.sortIndex=B,e(p,j),t(m)===null&&j===t(p)&&(b?(_(P),P=-1):b=!0,G(L,B-D))):(j.sortIndex=re,e(m,j),w||E||(w=!0,ue(U))),j},s.unstable_shouldYield=Z,s.unstable_wrapCallback=function(j){var X=y;return function(){var B=y;y=X;try{return j.apply(this,arguments)}finally{y=B}}}})(Vu)),Vu}var am;function J_(){return am||(am=1,Gu.exports=Z_()),Gu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var om;function Q_(){if(om)return Zn;om=1;var s=hh(),e=J_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),m=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},S={};function y(n){return m.call(S,n)?!0:m.call(v,n)?!1:p.test(n)?S[n]=!0:(v[n]=!0,!1)}function E(n,i,a,u){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,i,a,u){if(i===null||typeof i>"u"||E(n,i,a,u))return!0;if(u)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function b(n,i,a,u,f,g,R){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=g,this.removeEmptyString=R}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new b(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new b(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new b(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new b(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new b(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new b(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new b(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new b(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new b(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function T(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(_,T);x[i]=new b(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(_,T);x[i]=new b(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(_,T);x[i]=new b(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new b(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new b("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new b(n,1,!1,n.toLowerCase(),null,!0,!0)});function I(n,i,a,u){var f=x.hasOwnProperty(i)?x[i]:null;(f!==null?f.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,a,f,u)&&(a=null),u||f===null?y(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,u=f.attributeNamespace,a===null?n.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,u?n.setAttributeNS(u,i,a):n.setAttribute(i,a))))}var L=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,U=Symbol.for("react.element"),O=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),P=Symbol.for("react.strict_mode"),Y=Symbol.for("react.profiler"),z=Symbol.for("react.provider"),Z=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),se=Symbol.for("react.suspense"),W=Symbol.for("react.suspense_list"),ne=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),G=Symbol.for("react.offscreen"),j=Symbol.iterator;function X(n){return n===null||typeof n!="object"?null:(n=j&&n[j]||n["@@iterator"],typeof n=="function"?n:null)}var B=Object.assign,D;function re(n){if(D===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);D=i&&i[1]||""}return`
`+D+n}var Ae=!1;function J(n,i){if(!n||Ae)return"";Ae=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ge){var u=ge}Reflect.construct(n,[],i)}else{try{i.call()}catch(ge){u=ge}n.call(i.prototype)}else{try{throw Error()}catch(ge){u=ge}n()}}catch(ge){if(ge&&u&&typeof ge.stack=="string"){for(var f=ge.stack.split(`
`),g=u.stack.split(`
`),R=f.length-1,H=g.length-1;1<=R&&0<=H&&f[R]!==g[H];)H--;for(;1<=R&&0<=H;R--,H--)if(f[R]!==g[H]){if(R!==1||H!==1)do if(R--,H--,0>H||f[R]!==g[H]){var K=`
`+f[R].replace(" at new "," at ");return n.displayName&&K.includes("<anonymous>")&&(K=K.replace("<anonymous>",n.displayName)),K}while(1<=R&&0<=H);break}}}finally{Ae=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?re(n):""}function pe(n){switch(n.tag){case 5:return re(n.type);case 16:return re("Lazy");case 13:return re("Suspense");case 19:return re("SuspenseList");case 0:case 2:case 15:return n=J(n.type,!1),n;case 11:return n=J(n.type.render,!1),n;case 1:return n=J(n.type,!0),n;default:return""}}function Me(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case M:return"Fragment";case O:return"Portal";case Y:return"Profiler";case P:return"StrictMode";case se:return"Suspense";case W:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Z:return(n.displayName||"Context")+".Consumer";case z:return(n._context.displayName||"Context")+".Provider";case k:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ne:return i=n.displayName||null,i!==null?i:Me(n.type)||"Memo";case ue:i=n._payload,n=n._init;try{return Me(n(i))}catch{}}return null}function Fe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(i);case 8:return i===P?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function _e(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function we(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function at(n){var i=we(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,g=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(R){u=""+R,g.call(this,R)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return u},setValue:function(R){u=""+R},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function ze(n){n._valueTracker||(n._valueTracker=at(n))}function gt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),u="";return n&&(u=we(n)?n.checked?"true":"false":n.value),n=u,n!==a?(i.setValue(n),!0):!1}function Qe(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function et(n,i){var a=i.checked;return B({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function bt(n,i){var a=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;a=_e(i.value!=null?i.value:a),n._wrapperState={initialChecked:u,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Dt(n,i){i=i.checked,i!=null&&I(n,"checked",i,!1)}function qt(n,i){Dt(n,i);var a=_e(i.value),u=i.type;if(a!=null)u==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?ht(n,i.type,a):i.hasOwnProperty("defaultValue")&&ht(n,i.type,_e(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Pt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function ht(n,i,a){(i!=="number"||Qe(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var _t=Array.isArray;function Gt(n,i,a,u){if(n=n.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=i.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&u&&(n[a].defaultSelected=!0)}else{for(a=""+_e(a),i=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,u&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function Kt(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return B({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Xt(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(_t(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:_e(a)}}function Q(n,i){var a=_e(i.value),u=_e(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),u!=null&&(n.defaultValue=""+u)}function sn(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Bt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function It(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Bt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var De,Vt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,u,f){MSApp.execUnsafeLocalFunction(function(){return n(i,a,u,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(De=De||document.createElement("div"),De.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=De.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function it(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var tt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},F=["Webkit","ms","Moz","O"];Object.keys(tt).forEach(function(n){F.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),tt[i]=tt[n]})});function A(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||tt.hasOwnProperty(n)&&tt[n]?(""+i).trim():i+"px"}function oe(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var u=a.indexOf("--")===0,f=A(a,i[a],u);a==="float"&&(a="cssFloat"),u?n.setProperty(a,f):n[a]=f}}var Ee=B({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ye(n,i){if(i){if(Ee[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Pe(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ie=null;function xe(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ve=null,Ne=null,V=null;function $(n){if(n=Ra(n)){if(typeof ve!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Do(i),ve(n.stateNode,n.type,i))}}function ee(n){Ne?V?V.push(n):V=[n]:Ne=n}function N(){if(Ne){var n=Ne,i=V;if(V=Ne=null,$(n),i)for(n=0;n<i.length;n++)$(i[n])}}function te(n,i){return n(i)}function me(){}var Re=!1;function Ge(n,i,a){if(Re)return n(i,a);Re=!0;try{return te(n,i,a)}finally{Re=!1,(Ne!==null||V!==null)&&(me(),N())}}function Se(n,i){var a=n.stateNode;if(a===null)return null;var u=Do(a);if(u===null)return null;a=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Ve=!1;if(d)try{var Ze={};Object.defineProperty(Ze,"passive",{get:function(){Ve=!0}}),window.addEventListener("test",Ze,Ze),window.removeEventListener("test",Ze,Ze)}catch{Ve=!1}function Le(n,i,a,u,f,g,R,H,K){var ge=Array.prototype.slice.call(arguments,3);try{i.apply(a,ge)}catch(be){this.onError(be)}}var pt=!1,Nt=null,cn=!1,gn=null,vt={onError:function(n){pt=!0,Nt=n}};function Tn(n,i,a,u,f,g,R,H,K){pt=!1,Nt=null,Le.apply(vt,arguments)}function Xr(n,i,a,u,f,g,R,H,K){if(Tn.apply(this,arguments),pt){if(pt){var ge=Nt;pt=!1,Nt=null}else throw Error(t(198));cn||(cn=!0,gn=ge)}}function Di(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ii(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function ms(n){if(Di(n)!==n)throw Error(t(188))}function mo(n){var i=n.alternate;if(!i){if(i=Di(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,u=i;;){var f=a.return;if(f===null)break;var g=f.alternate;if(g===null){if(u=f.return,u!==null){a=u;continue}break}if(f.child===g.child){for(g=f.child;g;){if(g===a)return ms(f),n;if(g===u)return ms(f),i;g=g.sibling}throw Error(t(188))}if(a.return!==u.return)a=f,u=g;else{for(var R=!1,H=f.child;H;){if(H===a){R=!0,a=f,u=g;break}if(H===u){R=!0,u=f,a=g;break}H=H.sibling}if(!R){for(H=g.child;H;){if(H===a){R=!0,a=g,u=f;break}if(H===u){R=!0,u=g,a=f;break}H=H.sibling}if(!R)throw Error(t(189))}}if(a.alternate!==u)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function ca(n){return n=mo(n),n!==null?$r(n):null}function $r(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=$r(n);if(i!==null)return i;n=n.sibling}return null}var ua=e.unstable_scheduleCallback,da=e.unstable_cancelCallback,Yr=e.unstable_shouldYield,uc=e.unstable_requestPaint,Qt=e.unstable_now,go=e.unstable_getCurrentPriorityLevel,ha=e.unstable_ImmediatePriority,_o=e.unstable_UserBlockingPriority,gs=e.unstable_NormalPriority,xo=e.unstable_LowPriority,C=e.unstable_IdlePriority,q=null,he=null;function le(n){if(he&&typeof he.onCommitFiberRoot=="function")try{he.onCommitFiberRoot(q,n,void 0,(n.current.flags&128)===128)}catch{}}var ae=Math.clz32?Math.clz32:Oe,ke=Math.log,Xe=Math.LN2;function Oe(n){return n>>>=0,n===0?32:31-(ke(n)/Xe|0)|0}var Be=64,Ye=4194304;function ct(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function yt(n,i){var a=n.pendingLanes;if(a===0)return 0;var u=0,f=n.suspendedLanes,g=n.pingedLanes,R=a&268435455;if(R!==0){var H=R&~f;H!==0?u=ct(H):(g&=R,g!==0&&(u=ct(g)))}else R=a&~f,R!==0?u=ct(R):g!==0&&(u=ct(g));if(u===0)return 0;if(i!==0&&i!==u&&(i&f)===0&&(f=u&-u,g=i&-i,f>=g||f===16&&(g&4194240)!==0))return i;if((u&4)!==0&&(u|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)a=31-ae(i),f=1<<a,u|=n[a],i&=~f;return u}function qe(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Mt(n,i){for(var a=n.suspendedLanes,u=n.pingedLanes,f=n.expirationTimes,g=n.pendingLanes;0<g;){var R=31-ae(g),H=1<<R,K=f[R];K===-1?((H&a)===0||(H&u)!==0)&&(f[R]=qe(H,i)):K<=i&&(n.expiredLanes|=H),g&=~H}}function en(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Wt(){var n=Be;return Be<<=1,(Be&4194240)===0&&(Be=64),n}function zt(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function un(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ae(i),n[i]=a}function Ke(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-ae(a),g=1<<f;i[f]=0,u[f]=-1,n[f]=-1,a&=~g}}function _n(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var u=31-ae(a),f=1<<u;f&i|n[u]&i&&(n[u]|=i),a&=~f}}var rt=0;function Ui(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var xn,pr,xi,Fi,At,hn=!1,Un=[],Ut=null,$t=null,bn=null,mr=new Map,fa=new Map,gr=[],p0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Oh(n,i){switch(n){case"focusin":case"focusout":Ut=null;break;case"dragenter":case"dragleave":$t=null;break;case"mouseover":case"mouseout":bn=null;break;case"pointerover":case"pointerout":mr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":fa.delete(i.pointerId)}}function pa(n,i,a,u,f,g){return n===null||n.nativeEvent!==g?(n={blockedOn:i,domEventName:a,eventSystemFlags:u,nativeEvent:g,targetContainers:[f]},i!==null&&(i=Ra(i),i!==null&&pr(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function m0(n,i,a,u,f){switch(i){case"focusin":return Ut=pa(Ut,n,i,a,u,f),!0;case"dragenter":return $t=pa($t,n,i,a,u,f),!0;case"mouseover":return bn=pa(bn,n,i,a,u,f),!0;case"pointerover":var g=f.pointerId;return mr.set(g,pa(mr.get(g)||null,n,i,a,u,f)),!0;case"gotpointercapture":return g=f.pointerId,fa.set(g,pa(fa.get(g)||null,n,i,a,u,f)),!0}return!1}function kh(n){var i=qr(n.target);if(i!==null){var a=Di(i);if(a!==null){if(i=a.tag,i===13){if(i=Ii(a),i!==null){n.blockedOn=i,At(n.priority,function(){xi(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function vo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=hc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var u=new a.constructor(a.type,a);Ie=u,a.target.dispatchEvent(u),Ie=null}else return i=Ra(a),i!==null&&pr(i),n.blockedOn=a,!1;i.shift()}return!0}function Bh(n,i,a){vo(n)&&a.delete(i)}function g0(){hn=!1,Ut!==null&&vo(Ut)&&(Ut=null),$t!==null&&vo($t)&&($t=null),bn!==null&&vo(bn)&&(bn=null),mr.forEach(Bh),fa.forEach(Bh)}function ma(n,i){n.blockedOn===i&&(n.blockedOn=null,hn||(hn=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,g0)))}function ga(n){function i(f){return ma(f,n)}if(0<Un.length){ma(Un[0],n);for(var a=1;a<Un.length;a++){var u=Un[a];u.blockedOn===n&&(u.blockedOn=null)}}for(Ut!==null&&ma(Ut,n),$t!==null&&ma($t,n),bn!==null&&ma(bn,n),mr.forEach(i),fa.forEach(i),a=0;a<gr.length;a++)u=gr[a],u.blockedOn===n&&(u.blockedOn=null);for(;0<gr.length&&(a=gr[0],a.blockedOn===null);)kh(a),a.blockedOn===null&&gr.shift()}var _s=L.ReactCurrentBatchConfig,yo=!0;function _0(n,i,a,u){var f=rt,g=_s.transition;_s.transition=null;try{rt=1,dc(n,i,a,u)}finally{rt=f,_s.transition=g}}function x0(n,i,a,u){var f=rt,g=_s.transition;_s.transition=null;try{rt=4,dc(n,i,a,u)}finally{rt=f,_s.transition=g}}function dc(n,i,a,u){if(yo){var f=hc(n,i,a,u);if(f===null)Cc(n,i,u,So,a),Oh(n,u);else if(m0(f,n,i,a,u))u.stopPropagation();else if(Oh(n,u),i&4&&-1<p0.indexOf(n)){for(;f!==null;){var g=Ra(f);if(g!==null&&xn(g),g=hc(n,i,a,u),g===null&&Cc(n,i,u,So,a),g===f)break;f=g}f!==null&&u.stopPropagation()}else Cc(n,i,u,null,a)}}var So=null;function hc(n,i,a,u){if(So=null,n=xe(u),n=qr(n),n!==null)if(i=Di(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ii(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return So=n,null}function zh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(go()){case ha:return 1;case _o:return 4;case gs:case xo:return 16;case C:return 536870912;default:return 16}default:return 16}}var _r=null,fc=null,Mo=null;function Hh(){if(Mo)return Mo;var n,i=fc,a=i.length,u,f="value"in _r?_r.value:_r.textContent,g=f.length;for(n=0;n<a&&i[n]===f[n];n++);var R=a-n;for(u=1;u<=R&&i[a-u]===f[g-u];u++);return Mo=f.slice(n,1<u?1-u:void 0)}function Eo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function wo(){return!0}function Gh(){return!1}function ti(n){function i(a,u,f,g,R){this._reactName=a,this._targetInst=f,this.type=u,this.nativeEvent=g,this.target=R,this.currentTarget=null;for(var H in n)n.hasOwnProperty(H)&&(a=n[H],this[H]=a?a(g):g[H]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?wo:Gh,this.isPropagationStopped=Gh,this}return B(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=wo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=wo)},persist:function(){},isPersistent:wo}),i}var xs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pc=ti(xs),_a=B({},xs,{view:0,detail:0}),v0=ti(_a),mc,gc,xa,To=B({},_a,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==xa&&(xa&&n.type==="mousemove"?(mc=n.screenX-xa.screenX,gc=n.screenY-xa.screenY):gc=mc=0,xa=n),mc)},movementY:function(n){return"movementY"in n?n.movementY:gc}}),Vh=ti(To),y0=B({},To,{dataTransfer:0}),S0=ti(y0),M0=B({},_a,{relatedTarget:0}),_c=ti(M0),E0=B({},xs,{animationName:0,elapsedTime:0,pseudoElement:0}),w0=ti(E0),T0=B({},xs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),b0=ti(T0),A0=B({},xs,{data:0}),Wh=ti(A0),R0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},C0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},P0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function N0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=P0[n])?!!i[n]:!1}function xc(){return N0}var L0=B({},_a,{key:function(n){if(n.key){var i=R0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Eo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?C0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xc,charCode:function(n){return n.type==="keypress"?Eo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Eo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),D0=ti(L0),I0=B({},To,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),jh=ti(I0),U0=B({},_a,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xc}),F0=ti(U0),O0=B({},xs,{propertyName:0,elapsedTime:0,pseudoElement:0}),k0=ti(O0),B0=B({},To,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),z0=ti(B0),H0=[9,13,27,32],vc=d&&"CompositionEvent"in window,va=null;d&&"documentMode"in document&&(va=document.documentMode);var G0=d&&"TextEvent"in window&&!va,Xh=d&&(!vc||va&&8<va&&11>=va),$h=" ",Yh=!1;function qh(n,i){switch(n){case"keyup":return H0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Kh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var vs=!1;function V0(n,i){switch(n){case"compositionend":return Kh(i);case"keypress":return i.which!==32?null:(Yh=!0,$h);case"textInput":return n=i.data,n===$h&&Yh?null:n;default:return null}}function W0(n,i){if(vs)return n==="compositionend"||!vc&&qh(n,i)?(n=Hh(),Mo=fc=_r=null,vs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Xh&&i.locale!=="ko"?null:i.data;default:return null}}var j0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!j0[n.type]:i==="textarea"}function Jh(n,i,a,u){ee(u),i=Po(i,"onChange"),0<i.length&&(a=new pc("onChange","change",null,a,u),n.push({event:a,listeners:i}))}var ya=null,Sa=null;function X0(n){_f(n,0)}function bo(n){var i=ws(n);if(gt(i))return n}function $0(n,i){if(n==="change")return i}var Qh=!1;if(d){var yc;if(d){var Sc="oninput"in document;if(!Sc){var ef=document.createElement("div");ef.setAttribute("oninput","return;"),Sc=typeof ef.oninput=="function"}yc=Sc}else yc=!1;Qh=yc&&(!document.documentMode||9<document.documentMode)}function tf(){ya&&(ya.detachEvent("onpropertychange",nf),Sa=ya=null)}function nf(n){if(n.propertyName==="value"&&bo(Sa)){var i=[];Jh(i,Sa,n,xe(n)),Ge(X0,i)}}function Y0(n,i,a){n==="focusin"?(tf(),ya=i,Sa=a,ya.attachEvent("onpropertychange",nf)):n==="focusout"&&tf()}function q0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return bo(Sa)}function K0(n,i){if(n==="click")return bo(i)}function Z0(n,i){if(n==="input"||n==="change")return bo(i)}function J0(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var vi=typeof Object.is=="function"?Object.is:J0;function Ma(n,i){if(vi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),u=Object.keys(i);if(a.length!==u.length)return!1;for(u=0;u<a.length;u++){var f=a[u];if(!m.call(i,f)||!vi(n[f],i[f]))return!1}return!0}function rf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function sf(n,i){var a=rf(n);n=0;for(var u;a;){if(a.nodeType===3){if(u=n+a.textContent.length,n<=i&&u>=i)return{node:a,offset:i-n};n=u}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=rf(a)}}function af(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?af(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function of(){for(var n=window,i=Qe();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Qe(n.document)}return i}function Mc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Q0(n){var i=of(),a=n.focusedElem,u=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&af(a.ownerDocument.documentElement,a)){if(u!==null&&Mc(a)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,g=Math.min(u.start,f);u=u.end===void 0?g:Math.min(u.end,f),!n.extend&&g>u&&(f=u,u=g,g=f),f=sf(a,g);var R=sf(a,u);f&&R&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==R.node||n.focusOffset!==R.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),g>u?(n.addRange(i),n.extend(R.node,R.offset)):(i.setEnd(R.node,R.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var e_=d&&"documentMode"in document&&11>=document.documentMode,ys=null,Ec=null,Ea=null,wc=!1;function lf(n,i,a){var u=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;wc||ys==null||ys!==Qe(u)||(u=ys,"selectionStart"in u&&Mc(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),Ea&&Ma(Ea,u)||(Ea=u,u=Po(Ec,"onSelect"),0<u.length&&(i=new pc("onSelect","select",null,i,a),n.push({event:i,listeners:u}),i.target=ys)))}function Ao(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Ss={animationend:Ao("Animation","AnimationEnd"),animationiteration:Ao("Animation","AnimationIteration"),animationstart:Ao("Animation","AnimationStart"),transitionend:Ao("Transition","TransitionEnd")},Tc={},cf={};d&&(cf=document.createElement("div").style,"AnimationEvent"in window||(delete Ss.animationend.animation,delete Ss.animationiteration.animation,delete Ss.animationstart.animation),"TransitionEvent"in window||delete Ss.transitionend.transition);function Ro(n){if(Tc[n])return Tc[n];if(!Ss[n])return n;var i=Ss[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in cf)return Tc[n]=i[a];return n}var uf=Ro("animationend"),df=Ro("animationiteration"),hf=Ro("animationstart"),ff=Ro("transitionend"),pf=new Map,mf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function xr(n,i){pf.set(n,i),l(i,[n])}for(var bc=0;bc<mf.length;bc++){var Ac=mf[bc],t_=Ac.toLowerCase(),n_=Ac[0].toUpperCase()+Ac.slice(1);xr(t_,"on"+n_)}xr(uf,"onAnimationEnd"),xr(df,"onAnimationIteration"),xr(hf,"onAnimationStart"),xr("dblclick","onDoubleClick"),xr("focusin","onFocus"),xr("focusout","onBlur"),xr(ff,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),i_=new Set("cancel close invalid load scroll toggle".split(" ").concat(wa));function gf(n,i,a){var u=n.type||"unknown-event";n.currentTarget=a,Xr(u,i,void 0,n),n.currentTarget=null}function _f(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var u=n[a],f=u.event;u=u.listeners;e:{var g=void 0;if(i)for(var R=u.length-1;0<=R;R--){var H=u[R],K=H.instance,ge=H.currentTarget;if(H=H.listener,K!==g&&f.isPropagationStopped())break e;gf(f,H,ge),g=K}else for(R=0;R<u.length;R++){if(H=u[R],K=H.instance,ge=H.currentTarget,H=H.listener,K!==g&&f.isPropagationStopped())break e;gf(f,H,ge),g=K}}}if(cn)throw n=gn,cn=!1,gn=null,n}function Zt(n,i){var a=i[Uc];a===void 0&&(a=i[Uc]=new Set);var u=n+"__bubble";a.has(u)||(xf(i,n,2,!1),a.add(u))}function Rc(n,i,a){var u=0;i&&(u|=4),xf(a,n,u,i)}var Co="_reactListening"+Math.random().toString(36).slice(2);function Ta(n){if(!n[Co]){n[Co]=!0,r.forEach(function(a){a!=="selectionchange"&&(i_.has(a)||Rc(a,!1,n),Rc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Co]||(i[Co]=!0,Rc("selectionchange",!1,i))}}function xf(n,i,a,u){switch(zh(i)){case 1:var f=_0;break;case 4:f=x0;break;default:f=dc}a=f.bind(null,i,a,n),f=void 0,!Ve||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),u?f!==void 0?n.addEventListener(i,a,{capture:!0,passive:f}):n.addEventListener(i,a,!0):f!==void 0?n.addEventListener(i,a,{passive:f}):n.addEventListener(i,a,!1)}function Cc(n,i,a,u,f){var g=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var R=u.tag;if(R===3||R===4){var H=u.stateNode.containerInfo;if(H===f||H.nodeType===8&&H.parentNode===f)break;if(R===4)for(R=u.return;R!==null;){var K=R.tag;if((K===3||K===4)&&(K=R.stateNode.containerInfo,K===f||K.nodeType===8&&K.parentNode===f))return;R=R.return}for(;H!==null;){if(R=qr(H),R===null)return;if(K=R.tag,K===5||K===6){u=g=R;continue e}H=H.parentNode}}u=u.return}Ge(function(){var ge=g,be=xe(a),Ce=[];e:{var Te=pf.get(n);if(Te!==void 0){var We=pc,Je=n;switch(n){case"keypress":if(Eo(a)===0)break e;case"keydown":case"keyup":We=D0;break;case"focusin":Je="focus",We=_c;break;case"focusout":Je="blur",We=_c;break;case"beforeblur":case"afterblur":We=_c;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":We=Vh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":We=S0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":We=F0;break;case uf:case df:case hf:We=w0;break;case ff:We=k0;break;case"scroll":We=v0;break;case"wheel":We=z0;break;case"copy":case"cut":case"paste":We=b0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":We=jh}var nt=(i&4)!==0,fn=!nt&&n==="scroll",ce=nt?Te!==null?Te+"Capture":null:Te;nt=[];for(var ie=ge,fe;ie!==null;){fe=ie;var Ue=fe.stateNode;if(fe.tag===5&&Ue!==null&&(fe=Ue,ce!==null&&(Ue=Se(ie,ce),Ue!=null&&nt.push(ba(ie,Ue,fe)))),fn)break;ie=ie.return}0<nt.length&&(Te=new We(Te,Je,null,a,be),Ce.push({event:Te,listeners:nt}))}}if((i&7)===0){e:{if(Te=n==="mouseover"||n==="pointerover",We=n==="mouseout"||n==="pointerout",Te&&a!==Ie&&(Je=a.relatedTarget||a.fromElement)&&(qr(Je)||Je[Ki]))break e;if((We||Te)&&(Te=be.window===be?be:(Te=be.ownerDocument)?Te.defaultView||Te.parentWindow:window,We?(Je=a.relatedTarget||a.toElement,We=ge,Je=Je?qr(Je):null,Je!==null&&(fn=Di(Je),Je!==fn||Je.tag!==5&&Je.tag!==6)&&(Je=null)):(We=null,Je=ge),We!==Je)){if(nt=Vh,Ue="onMouseLeave",ce="onMouseEnter",ie="mouse",(n==="pointerout"||n==="pointerover")&&(nt=jh,Ue="onPointerLeave",ce="onPointerEnter",ie="pointer"),fn=We==null?Te:ws(We),fe=Je==null?Te:ws(Je),Te=new nt(Ue,ie+"leave",We,a,be),Te.target=fn,Te.relatedTarget=fe,Ue=null,qr(be)===ge&&(nt=new nt(ce,ie+"enter",Je,a,be),nt.target=fe,nt.relatedTarget=fn,Ue=nt),fn=Ue,We&&Je)t:{for(nt=We,ce=Je,ie=0,fe=nt;fe;fe=Ms(fe))ie++;for(fe=0,Ue=ce;Ue;Ue=Ms(Ue))fe++;for(;0<ie-fe;)nt=Ms(nt),ie--;for(;0<fe-ie;)ce=Ms(ce),fe--;for(;ie--;){if(nt===ce||ce!==null&&nt===ce.alternate)break t;nt=Ms(nt),ce=Ms(ce)}nt=null}else nt=null;We!==null&&vf(Ce,Te,We,nt,!1),Je!==null&&fn!==null&&vf(Ce,fn,Je,nt,!0)}}e:{if(Te=ge?ws(ge):window,We=Te.nodeName&&Te.nodeName.toLowerCase(),We==="select"||We==="input"&&Te.type==="file")var st=$0;else if(Zh(Te))if(Qh)st=Z0;else{st=q0;var ot=Y0}else(We=Te.nodeName)&&We.toLowerCase()==="input"&&(Te.type==="checkbox"||Te.type==="radio")&&(st=K0);if(st&&(st=st(n,ge))){Jh(Ce,st,a,be);break e}ot&&ot(n,Te,ge),n==="focusout"&&(ot=Te._wrapperState)&&ot.controlled&&Te.type==="number"&&ht(Te,"number",Te.value)}switch(ot=ge?ws(ge):window,n){case"focusin":(Zh(ot)||ot.contentEditable==="true")&&(ys=ot,Ec=ge,Ea=null);break;case"focusout":Ea=Ec=ys=null;break;case"mousedown":wc=!0;break;case"contextmenu":case"mouseup":case"dragend":wc=!1,lf(Ce,a,be);break;case"selectionchange":if(e_)break;case"keydown":case"keyup":lf(Ce,a,be)}var lt;if(vc)e:{switch(n){case"compositionstart":var ft="onCompositionStart";break e;case"compositionend":ft="onCompositionEnd";break e;case"compositionupdate":ft="onCompositionUpdate";break e}ft=void 0}else vs?qh(n,a)&&(ft="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(ft="onCompositionStart");ft&&(Xh&&a.locale!=="ko"&&(vs||ft!=="onCompositionStart"?ft==="onCompositionEnd"&&vs&&(lt=Hh()):(_r=be,fc="value"in _r?_r.value:_r.textContent,vs=!0)),ot=Po(ge,ft),0<ot.length&&(ft=new Wh(ft,n,null,a,be),Ce.push({event:ft,listeners:ot}),lt?ft.data=lt:(lt=Kh(a),lt!==null&&(ft.data=lt)))),(lt=G0?V0(n,a):W0(n,a))&&(ge=Po(ge,"onBeforeInput"),0<ge.length&&(be=new Wh("onBeforeInput","beforeinput",null,a,be),Ce.push({event:be,listeners:ge}),be.data=lt))}_f(Ce,i)})}function ba(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Po(n,i){for(var a=i+"Capture",u=[];n!==null;){var f=n,g=f.stateNode;f.tag===5&&g!==null&&(f=g,g=Se(n,a),g!=null&&u.unshift(ba(n,g,f)),g=Se(n,i),g!=null&&u.push(ba(n,g,f))),n=n.return}return u}function Ms(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function vf(n,i,a,u,f){for(var g=i._reactName,R=[];a!==null&&a!==u;){var H=a,K=H.alternate,ge=H.stateNode;if(K!==null&&K===u)break;H.tag===5&&ge!==null&&(H=ge,f?(K=Se(a,g),K!=null&&R.unshift(ba(a,K,H))):f||(K=Se(a,g),K!=null&&R.push(ba(a,K,H)))),a=a.return}R.length!==0&&n.push({event:i,listeners:R})}var r_=/\r\n?/g,s_=/\u0000|\uFFFD/g;function yf(n){return(typeof n=="string"?n:""+n).replace(r_,`
`).replace(s_,"")}function No(n,i,a){if(i=yf(i),yf(n)!==i&&a)throw Error(t(425))}function Lo(){}var Pc=null,Nc=null;function Lc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Dc=typeof setTimeout=="function"?setTimeout:void 0,a_=typeof clearTimeout=="function"?clearTimeout:void 0,Sf=typeof Promise=="function"?Promise:void 0,o_=typeof queueMicrotask=="function"?queueMicrotask:typeof Sf<"u"?function(n){return Sf.resolve(null).then(n).catch(l_)}:Dc;function l_(n){setTimeout(function(){throw n})}function Ic(n,i){var a=i,u=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(u===0){n.removeChild(f),ga(i);return}u--}else a!=="$"&&a!=="$?"&&a!=="$!"||u++;a=f}while(a);ga(i)}function vr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Mf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Es=Math.random().toString(36).slice(2),Oi="__reactFiber$"+Es,Aa="__reactProps$"+Es,Ki="__reactContainer$"+Es,Uc="__reactEvents$"+Es,c_="__reactListeners$"+Es,u_="__reactHandles$"+Es;function qr(n){var i=n[Oi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Ki]||a[Oi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Mf(n);n!==null;){if(a=n[Oi])return a;n=Mf(n)}return i}n=a,a=n.parentNode}return null}function Ra(n){return n=n[Oi]||n[Ki],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ws(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Do(n){return n[Aa]||null}var Fc=[],Ts=-1;function yr(n){return{current:n}}function Jt(n){0>Ts||(n.current=Fc[Ts],Fc[Ts]=null,Ts--)}function Yt(n,i){Ts++,Fc[Ts]=n.current,n.current=i}var Sr={},Fn=yr(Sr),Xn=yr(!1),Kr=Sr;function bs(n,i){var a=n.type.contextTypes;if(!a)return Sr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var f={},g;for(g in a)f[g]=i[g];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function $n(n){return n=n.childContextTypes,n!=null}function Io(){Jt(Xn),Jt(Fn)}function Ef(n,i,a){if(Fn.current!==Sr)throw Error(t(168));Yt(Fn,i),Yt(Xn,a)}function wf(n,i,a){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return a;u=u.getChildContext();for(var f in u)if(!(f in i))throw Error(t(108,Fe(n)||"Unknown",f));return B({},a,u)}function Uo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Sr,Kr=Fn.current,Yt(Fn,n),Yt(Xn,Xn.current),!0}function Tf(n,i,a){var u=n.stateNode;if(!u)throw Error(t(169));a?(n=wf(n,i,Kr),u.__reactInternalMemoizedMergedChildContext=n,Jt(Xn),Jt(Fn),Yt(Fn,n)):Jt(Xn),Yt(Xn,a)}var Zi=null,Fo=!1,Oc=!1;function bf(n){Zi===null?Zi=[n]:Zi.push(n)}function d_(n){Fo=!0,bf(n)}function Mr(){if(!Oc&&Zi!==null){Oc=!0;var n=0,i=rt;try{var a=Zi;for(rt=1;n<a.length;n++){var u=a[n];do u=u(!0);while(u!==null)}Zi=null,Fo=!1}catch(f){throw Zi!==null&&(Zi=Zi.slice(n+1)),ua(ha,Mr),f}finally{rt=i,Oc=!1}}return null}var As=[],Rs=0,Oo=null,ko=0,ci=[],ui=0,Zr=null,Ji=1,Qi="";function Jr(n,i){As[Rs++]=ko,As[Rs++]=Oo,Oo=n,ko=i}function Af(n,i,a){ci[ui++]=Ji,ci[ui++]=Qi,ci[ui++]=Zr,Zr=n;var u=Ji;n=Qi;var f=32-ae(u)-1;u&=~(1<<f),a+=1;var g=32-ae(i)+f;if(30<g){var R=f-f%5;g=(u&(1<<R)-1).toString(32),u>>=R,f-=R,Ji=1<<32-ae(i)+f|a<<f|u,Qi=g+n}else Ji=1<<g|a<<f|u,Qi=n}function kc(n){n.return!==null&&(Jr(n,1),Af(n,1,0))}function Bc(n){for(;n===Oo;)Oo=As[--Rs],As[Rs]=null,ko=As[--Rs],As[Rs]=null;for(;n===Zr;)Zr=ci[--ui],ci[ui]=null,Qi=ci[--ui],ci[ui]=null,Ji=ci[--ui],ci[ui]=null}var ni=null,ii=null,tn=!1,yi=null;function Rf(n,i){var a=pi(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Cf(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,ni=n,ii=vr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,ni=n,ii=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Zr!==null?{id:Ji,overflow:Qi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=pi(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,ni=n,ii=null,!0):!1;default:return!1}}function zc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Hc(n){if(tn){var i=ii;if(i){var a=i;if(!Cf(n,i)){if(zc(n))throw Error(t(418));i=vr(a.nextSibling);var u=ni;i&&Cf(n,i)?Rf(u,a):(n.flags=n.flags&-4097|2,tn=!1,ni=n)}}else{if(zc(n))throw Error(t(418));n.flags=n.flags&-4097|2,tn=!1,ni=n}}}function Pf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ni=n}function Bo(n){if(n!==ni)return!1;if(!tn)return Pf(n),tn=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Lc(n.type,n.memoizedProps)),i&&(i=ii)){if(zc(n))throw Nf(),Error(t(418));for(;i;)Rf(n,i),i=vr(i.nextSibling)}if(Pf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){ii=vr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}ii=null}}else ii=ni?vr(n.stateNode.nextSibling):null;return!0}function Nf(){for(var n=ii;n;)n=vr(n.nextSibling)}function Cs(){ii=ni=null,tn=!1}function Gc(n){yi===null?yi=[n]:yi.push(n)}var h_=L.ReactCurrentBatchConfig;function Ca(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var u=a.stateNode}if(!u)throw Error(t(147,n));var f=u,g=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===g?i.ref:(i=function(R){var H=f.refs;R===null?delete H[g]:H[g]=R},i._stringRef=g,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function zo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Lf(n){var i=n._init;return i(n._payload)}function Df(n){function i(ce,ie){if(n){var fe=ce.deletions;fe===null?(ce.deletions=[ie],ce.flags|=16):fe.push(ie)}}function a(ce,ie){if(!n)return null;for(;ie!==null;)i(ce,ie),ie=ie.sibling;return null}function u(ce,ie){for(ce=new Map;ie!==null;)ie.key!==null?ce.set(ie.key,ie):ce.set(ie.index,ie),ie=ie.sibling;return ce}function f(ce,ie){return ce=Pr(ce,ie),ce.index=0,ce.sibling=null,ce}function g(ce,ie,fe){return ce.index=fe,n?(fe=ce.alternate,fe!==null?(fe=fe.index,fe<ie?(ce.flags|=2,ie):fe):(ce.flags|=2,ie)):(ce.flags|=1048576,ie)}function R(ce){return n&&ce.alternate===null&&(ce.flags|=2),ce}function H(ce,ie,fe,Ue){return ie===null||ie.tag!==6?(ie=Du(fe,ce.mode,Ue),ie.return=ce,ie):(ie=f(ie,fe),ie.return=ce,ie)}function K(ce,ie,fe,Ue){var st=fe.type;return st===M?be(ce,ie,fe.props.children,Ue,fe.key):ie!==null&&(ie.elementType===st||typeof st=="object"&&st!==null&&st.$$typeof===ue&&Lf(st)===ie.type)?(Ue=f(ie,fe.props),Ue.ref=Ca(ce,ie,fe),Ue.return=ce,Ue):(Ue=ul(fe.type,fe.key,fe.props,null,ce.mode,Ue),Ue.ref=Ca(ce,ie,fe),Ue.return=ce,Ue)}function ge(ce,ie,fe,Ue){return ie===null||ie.tag!==4||ie.stateNode.containerInfo!==fe.containerInfo||ie.stateNode.implementation!==fe.implementation?(ie=Iu(fe,ce.mode,Ue),ie.return=ce,ie):(ie=f(ie,fe.children||[]),ie.return=ce,ie)}function be(ce,ie,fe,Ue,st){return ie===null||ie.tag!==7?(ie=as(fe,ce.mode,Ue,st),ie.return=ce,ie):(ie=f(ie,fe),ie.return=ce,ie)}function Ce(ce,ie,fe){if(typeof ie=="string"&&ie!==""||typeof ie=="number")return ie=Du(""+ie,ce.mode,fe),ie.return=ce,ie;if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case U:return fe=ul(ie.type,ie.key,ie.props,null,ce.mode,fe),fe.ref=Ca(ce,null,ie),fe.return=ce,fe;case O:return ie=Iu(ie,ce.mode,fe),ie.return=ce,ie;case ue:var Ue=ie._init;return Ce(ce,Ue(ie._payload),fe)}if(_t(ie)||X(ie))return ie=as(ie,ce.mode,fe,null),ie.return=ce,ie;zo(ce,ie)}return null}function Te(ce,ie,fe,Ue){var st=ie!==null?ie.key:null;if(typeof fe=="string"&&fe!==""||typeof fe=="number")return st!==null?null:H(ce,ie,""+fe,Ue);if(typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case U:return fe.key===st?K(ce,ie,fe,Ue):null;case O:return fe.key===st?ge(ce,ie,fe,Ue):null;case ue:return st=fe._init,Te(ce,ie,st(fe._payload),Ue)}if(_t(fe)||X(fe))return st!==null?null:be(ce,ie,fe,Ue,null);zo(ce,fe)}return null}function We(ce,ie,fe,Ue,st){if(typeof Ue=="string"&&Ue!==""||typeof Ue=="number")return ce=ce.get(fe)||null,H(ie,ce,""+Ue,st);if(typeof Ue=="object"&&Ue!==null){switch(Ue.$$typeof){case U:return ce=ce.get(Ue.key===null?fe:Ue.key)||null,K(ie,ce,Ue,st);case O:return ce=ce.get(Ue.key===null?fe:Ue.key)||null,ge(ie,ce,Ue,st);case ue:var ot=Ue._init;return We(ce,ie,fe,ot(Ue._payload),st)}if(_t(Ue)||X(Ue))return ce=ce.get(fe)||null,be(ie,ce,Ue,st,null);zo(ie,Ue)}return null}function Je(ce,ie,fe,Ue){for(var st=null,ot=null,lt=ie,ft=ie=0,Cn=null;lt!==null&&ft<fe.length;ft++){lt.index>ft?(Cn=lt,lt=null):Cn=lt.sibling;var Ft=Te(ce,lt,fe[ft],Ue);if(Ft===null){lt===null&&(lt=Cn);break}n&&lt&&Ft.alternate===null&&i(ce,lt),ie=g(Ft,ie,ft),ot===null?st=Ft:ot.sibling=Ft,ot=Ft,lt=Cn}if(ft===fe.length)return a(ce,lt),tn&&Jr(ce,ft),st;if(lt===null){for(;ft<fe.length;ft++)lt=Ce(ce,fe[ft],Ue),lt!==null&&(ie=g(lt,ie,ft),ot===null?st=lt:ot.sibling=lt,ot=lt);return tn&&Jr(ce,ft),st}for(lt=u(ce,lt);ft<fe.length;ft++)Cn=We(lt,ce,ft,fe[ft],Ue),Cn!==null&&(n&&Cn.alternate!==null&&lt.delete(Cn.key===null?ft:Cn.key),ie=g(Cn,ie,ft),ot===null?st=Cn:ot.sibling=Cn,ot=Cn);return n&&lt.forEach(function(Nr){return i(ce,Nr)}),tn&&Jr(ce,ft),st}function nt(ce,ie,fe,Ue){var st=X(fe);if(typeof st!="function")throw Error(t(150));if(fe=st.call(fe),fe==null)throw Error(t(151));for(var ot=st=null,lt=ie,ft=ie=0,Cn=null,Ft=fe.next();lt!==null&&!Ft.done;ft++,Ft=fe.next()){lt.index>ft?(Cn=lt,lt=null):Cn=lt.sibling;var Nr=Te(ce,lt,Ft.value,Ue);if(Nr===null){lt===null&&(lt=Cn);break}n&&lt&&Nr.alternate===null&&i(ce,lt),ie=g(Nr,ie,ft),ot===null?st=Nr:ot.sibling=Nr,ot=Nr,lt=Cn}if(Ft.done)return a(ce,lt),tn&&Jr(ce,ft),st;if(lt===null){for(;!Ft.done;ft++,Ft=fe.next())Ft=Ce(ce,Ft.value,Ue),Ft!==null&&(ie=g(Ft,ie,ft),ot===null?st=Ft:ot.sibling=Ft,ot=Ft);return tn&&Jr(ce,ft),st}for(lt=u(ce,lt);!Ft.done;ft++,Ft=fe.next())Ft=We(lt,ce,ft,Ft.value,Ue),Ft!==null&&(n&&Ft.alternate!==null&&lt.delete(Ft.key===null?ft:Ft.key),ie=g(Ft,ie,ft),ot===null?st=Ft:ot.sibling=Ft,ot=Ft);return n&&lt.forEach(function(j_){return i(ce,j_)}),tn&&Jr(ce,ft),st}function fn(ce,ie,fe,Ue){if(typeof fe=="object"&&fe!==null&&fe.type===M&&fe.key===null&&(fe=fe.props.children),typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case U:e:{for(var st=fe.key,ot=ie;ot!==null;){if(ot.key===st){if(st=fe.type,st===M){if(ot.tag===7){a(ce,ot.sibling),ie=f(ot,fe.props.children),ie.return=ce,ce=ie;break e}}else if(ot.elementType===st||typeof st=="object"&&st!==null&&st.$$typeof===ue&&Lf(st)===ot.type){a(ce,ot.sibling),ie=f(ot,fe.props),ie.ref=Ca(ce,ot,fe),ie.return=ce,ce=ie;break e}a(ce,ot);break}else i(ce,ot);ot=ot.sibling}fe.type===M?(ie=as(fe.props.children,ce.mode,Ue,fe.key),ie.return=ce,ce=ie):(Ue=ul(fe.type,fe.key,fe.props,null,ce.mode,Ue),Ue.ref=Ca(ce,ie,fe),Ue.return=ce,ce=Ue)}return R(ce);case O:e:{for(ot=fe.key;ie!==null;){if(ie.key===ot)if(ie.tag===4&&ie.stateNode.containerInfo===fe.containerInfo&&ie.stateNode.implementation===fe.implementation){a(ce,ie.sibling),ie=f(ie,fe.children||[]),ie.return=ce,ce=ie;break e}else{a(ce,ie);break}else i(ce,ie);ie=ie.sibling}ie=Iu(fe,ce.mode,Ue),ie.return=ce,ce=ie}return R(ce);case ue:return ot=fe._init,fn(ce,ie,ot(fe._payload),Ue)}if(_t(fe))return Je(ce,ie,fe,Ue);if(X(fe))return nt(ce,ie,fe,Ue);zo(ce,fe)}return typeof fe=="string"&&fe!==""||typeof fe=="number"?(fe=""+fe,ie!==null&&ie.tag===6?(a(ce,ie.sibling),ie=f(ie,fe),ie.return=ce,ce=ie):(a(ce,ie),ie=Du(fe,ce.mode,Ue),ie.return=ce,ce=ie),R(ce)):a(ce,ie)}return fn}var Ps=Df(!0),If=Df(!1),Ho=yr(null),Go=null,Ns=null,Vc=null;function Wc(){Vc=Ns=Go=null}function jc(n){var i=Ho.current;Jt(Ho),n._currentValue=i}function Xc(n,i,a){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===a)break;n=n.return}}function Ls(n,i){Go=n,Vc=Ns=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Yn=!0),n.firstContext=null)}function di(n){var i=n._currentValue;if(Vc!==n)if(n={context:n,memoizedValue:i,next:null},Ns===null){if(Go===null)throw Error(t(308));Ns=n,Go.dependencies={lanes:0,firstContext:n}}else Ns=Ns.next=n;return i}var Qr=null;function $c(n){Qr===null?Qr=[n]:Qr.push(n)}function Uf(n,i,a,u){var f=i.interleaved;return f===null?(a.next=a,$c(i)):(a.next=f.next,f.next=a),i.interleaved=a,er(n,u)}function er(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Er=!1;function Yc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ff(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function tr(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function wr(n,i,a){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Lt&2)!==0){var f=u.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),u.pending=i,er(n,a)}return f=u.interleaved,f===null?(i.next=i,$c(u)):(i.next=f.next,f.next=i),u.interleaved=i,er(n,a)}function Vo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,_n(n,a)}}function Of(n,i){var a=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,a===u)){var f=null,g=null;if(a=a.firstBaseUpdate,a!==null){do{var R={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};g===null?f=g=R:g=g.next=R,a=a.next}while(a!==null);g===null?f=g=i:g=g.next=i}else f=g=i;a={baseState:u.baseState,firstBaseUpdate:f,lastBaseUpdate:g,shared:u.shared,effects:u.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Wo(n,i,a,u){var f=n.updateQueue;Er=!1;var g=f.firstBaseUpdate,R=f.lastBaseUpdate,H=f.shared.pending;if(H!==null){f.shared.pending=null;var K=H,ge=K.next;K.next=null,R===null?g=ge:R.next=ge,R=K;var be=n.alternate;be!==null&&(be=be.updateQueue,H=be.lastBaseUpdate,H!==R&&(H===null?be.firstBaseUpdate=ge:H.next=ge,be.lastBaseUpdate=K))}if(g!==null){var Ce=f.baseState;R=0,be=ge=K=null,H=g;do{var Te=H.lane,We=H.eventTime;if((u&Te)===Te){be!==null&&(be=be.next={eventTime:We,lane:0,tag:H.tag,payload:H.payload,callback:H.callback,next:null});e:{var Je=n,nt=H;switch(Te=i,We=a,nt.tag){case 1:if(Je=nt.payload,typeof Je=="function"){Ce=Je.call(We,Ce,Te);break e}Ce=Je;break e;case 3:Je.flags=Je.flags&-65537|128;case 0:if(Je=nt.payload,Te=typeof Je=="function"?Je.call(We,Ce,Te):Je,Te==null)break e;Ce=B({},Ce,Te);break e;case 2:Er=!0}}H.callback!==null&&H.lane!==0&&(n.flags|=64,Te=f.effects,Te===null?f.effects=[H]:Te.push(H))}else We={eventTime:We,lane:Te,tag:H.tag,payload:H.payload,callback:H.callback,next:null},be===null?(ge=be=We,K=Ce):be=be.next=We,R|=Te;if(H=H.next,H===null){if(H=f.shared.pending,H===null)break;Te=H,H=Te.next,Te.next=null,f.lastBaseUpdate=Te,f.shared.pending=null}}while(!0);if(be===null&&(K=Ce),f.baseState=K,f.firstBaseUpdate=ge,f.lastBaseUpdate=be,i=f.shared.interleaved,i!==null){f=i;do R|=f.lane,f=f.next;while(f!==i)}else g===null&&(f.shared.lanes=0);ns|=R,n.lanes=R,n.memoizedState=Ce}}function kf(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],f=u.callback;if(f!==null){if(u.callback=null,u=a,typeof f!="function")throw Error(t(191,f));f.call(u)}}}var Pa={},ki=yr(Pa),Na=yr(Pa),La=yr(Pa);function es(n){if(n===Pa)throw Error(t(174));return n}function qc(n,i){switch(Yt(La,i),Yt(Na,n),Yt(ki,Pa),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:It(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=It(i,n)}Jt(ki),Yt(ki,i)}function Ds(){Jt(ki),Jt(Na),Jt(La)}function Bf(n){es(La.current);var i=es(ki.current),a=It(i,n.type);i!==a&&(Yt(Na,n),Yt(ki,a))}function Kc(n){Na.current===n&&(Jt(ki),Jt(Na))}var an=yr(0);function jo(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Zc=[];function Jc(){for(var n=0;n<Zc.length;n++)Zc[n]._workInProgressVersionPrimary=null;Zc.length=0}var Xo=L.ReactCurrentDispatcher,Qc=L.ReactCurrentBatchConfig,ts=0,on=null,vn=null,An=null,$o=!1,Da=!1,Ia=0,f_=0;function On(){throw Error(t(321))}function eu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!vi(n[a],i[a]))return!1;return!0}function tu(n,i,a,u,f,g){if(ts=g,on=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Xo.current=n===null||n.memoizedState===null?__:x_,n=a(u,f),Da){g=0;do{if(Da=!1,Ia=0,25<=g)throw Error(t(301));g+=1,An=vn=null,i.updateQueue=null,Xo.current=v_,n=a(u,f)}while(Da)}if(Xo.current=Ko,i=vn!==null&&vn.next!==null,ts=0,An=vn=on=null,$o=!1,i)throw Error(t(300));return n}function nu(){var n=Ia!==0;return Ia=0,n}function Bi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return An===null?on.memoizedState=An=n:An=An.next=n,An}function hi(){if(vn===null){var n=on.alternate;n=n!==null?n.memoizedState:null}else n=vn.next;var i=An===null?on.memoizedState:An.next;if(i!==null)An=i,vn=n;else{if(n===null)throw Error(t(310));vn=n,n={memoizedState:vn.memoizedState,baseState:vn.baseState,baseQueue:vn.baseQueue,queue:vn.queue,next:null},An===null?on.memoizedState=An=n:An=An.next=n}return An}function Ua(n,i){return typeof i=="function"?i(n):i}function iu(n){var i=hi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=vn,f=u.baseQueue,g=a.pending;if(g!==null){if(f!==null){var R=f.next;f.next=g.next,g.next=R}u.baseQueue=f=g,a.pending=null}if(f!==null){g=f.next,u=u.baseState;var H=R=null,K=null,ge=g;do{var be=ge.lane;if((ts&be)===be)K!==null&&(K=K.next={lane:0,action:ge.action,hasEagerState:ge.hasEagerState,eagerState:ge.eagerState,next:null}),u=ge.hasEagerState?ge.eagerState:n(u,ge.action);else{var Ce={lane:be,action:ge.action,hasEagerState:ge.hasEagerState,eagerState:ge.eagerState,next:null};K===null?(H=K=Ce,R=u):K=K.next=Ce,on.lanes|=be,ns|=be}ge=ge.next}while(ge!==null&&ge!==g);K===null?R=u:K.next=H,vi(u,i.memoizedState)||(Yn=!0),i.memoizedState=u,i.baseState=R,i.baseQueue=K,a.lastRenderedState=u}if(n=a.interleaved,n!==null){f=n;do g=f.lane,on.lanes|=g,ns|=g,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function ru(n){var i=hi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=a.dispatch,f=a.pending,g=i.memoizedState;if(f!==null){a.pending=null;var R=f=f.next;do g=n(g,R.action),R=R.next;while(R!==f);vi(g,i.memoizedState)||(Yn=!0),i.memoizedState=g,i.baseQueue===null&&(i.baseState=g),a.lastRenderedState=g}return[g,u]}function zf(){}function Hf(n,i){var a=on,u=hi(),f=i(),g=!vi(u.memoizedState,f);if(g&&(u.memoizedState=f,Yn=!0),u=u.queue,su(Wf.bind(null,a,u,n),[n]),u.getSnapshot!==i||g||An!==null&&An.memoizedState.tag&1){if(a.flags|=2048,Fa(9,Vf.bind(null,a,u,f,i),void 0,null),Rn===null)throw Error(t(349));(ts&30)!==0||Gf(a,i,f)}return f}function Gf(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=on.updateQueue,i===null?(i={lastEffect:null,stores:null},on.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Vf(n,i,a,u){i.value=a,i.getSnapshot=u,jf(i)&&Xf(n)}function Wf(n,i,a){return a(function(){jf(i)&&Xf(n)})}function jf(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!vi(n,a)}catch{return!0}}function Xf(n){var i=er(n,1);i!==null&&wi(i,n,1,-1)}function $f(n){var i=Bi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ua,lastRenderedState:n},i.queue=n,n=n.dispatch=g_.bind(null,on,n),[i.memoizedState,n]}function Fa(n,i,a,u){return n={tag:n,create:i,destroy:a,deps:u,next:null},i=on.updateQueue,i===null?(i={lastEffect:null,stores:null},on.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(u=a.next,a.next=n,n.next=u,i.lastEffect=n)),n}function Yf(){return hi().memoizedState}function Yo(n,i,a,u){var f=Bi();on.flags|=n,f.memoizedState=Fa(1|i,a,void 0,u===void 0?null:u)}function qo(n,i,a,u){var f=hi();u=u===void 0?null:u;var g=void 0;if(vn!==null){var R=vn.memoizedState;if(g=R.destroy,u!==null&&eu(u,R.deps)){f.memoizedState=Fa(i,a,g,u);return}}on.flags|=n,f.memoizedState=Fa(1|i,a,g,u)}function qf(n,i){return Yo(8390656,8,n,i)}function su(n,i){return qo(2048,8,n,i)}function Kf(n,i){return qo(4,2,n,i)}function Zf(n,i){return qo(4,4,n,i)}function Jf(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Qf(n,i,a){return a=a!=null?a.concat([n]):null,qo(4,4,Jf.bind(null,i,n),a)}function au(){}function ep(n,i){var a=hi();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&eu(i,u[1])?u[0]:(a.memoizedState=[n,i],n)}function tp(n,i){var a=hi();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&eu(i,u[1])?u[0]:(n=n(),a.memoizedState=[n,i],n)}function np(n,i,a){return(ts&21)===0?(n.baseState&&(n.baseState=!1,Yn=!0),n.memoizedState=a):(vi(a,i)||(a=Wt(),on.lanes|=a,ns|=a,n.baseState=!0),i)}function p_(n,i){var a=rt;rt=a!==0&&4>a?a:4,n(!0);var u=Qc.transition;Qc.transition={};try{n(!1),i()}finally{rt=a,Qc.transition=u}}function ip(){return hi().memoizedState}function m_(n,i,a){var u=Rr(n);if(a={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null},rp(n))sp(i,a);else if(a=Uf(n,i,a,u),a!==null){var f=Wn();wi(a,n,u,f),ap(a,i,u)}}function g_(n,i,a){var u=Rr(n),f={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null};if(rp(n))sp(i,f);else{var g=n.alternate;if(n.lanes===0&&(g===null||g.lanes===0)&&(g=i.lastRenderedReducer,g!==null))try{var R=i.lastRenderedState,H=g(R,a);if(f.hasEagerState=!0,f.eagerState=H,vi(H,R)){var K=i.interleaved;K===null?(f.next=f,$c(i)):(f.next=K.next,K.next=f),i.interleaved=f;return}}catch{}finally{}a=Uf(n,i,f,u),a!==null&&(f=Wn(),wi(a,n,u,f),ap(a,i,u))}}function rp(n){var i=n.alternate;return n===on||i!==null&&i===on}function sp(n,i){Da=$o=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function ap(n,i,a){if((a&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,_n(n,a)}}var Ko={readContext:di,useCallback:On,useContext:On,useEffect:On,useImperativeHandle:On,useInsertionEffect:On,useLayoutEffect:On,useMemo:On,useReducer:On,useRef:On,useState:On,useDebugValue:On,useDeferredValue:On,useTransition:On,useMutableSource:On,useSyncExternalStore:On,useId:On,unstable_isNewReconciler:!1},__={readContext:di,useCallback:function(n,i){return Bi().memoizedState=[n,i===void 0?null:i],n},useContext:di,useEffect:qf,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Yo(4194308,4,Jf.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Yo(4194308,4,n,i)},useInsertionEffect:function(n,i){return Yo(4,2,n,i)},useMemo:function(n,i){var a=Bi();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var u=Bi();return i=a!==void 0?a(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=m_.bind(null,on,n),[u.memoizedState,n]},useRef:function(n){var i=Bi();return n={current:n},i.memoizedState=n},useState:$f,useDebugValue:au,useDeferredValue:function(n){return Bi().memoizedState=n},useTransition:function(){var n=$f(!1),i=n[0];return n=p_.bind(null,n[1]),Bi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var u=on,f=Bi();if(tn){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),Rn===null)throw Error(t(349));(ts&30)!==0||Gf(u,i,a)}f.memoizedState=a;var g={value:a,getSnapshot:i};return f.queue=g,qf(Wf.bind(null,u,g,n),[n]),u.flags|=2048,Fa(9,Vf.bind(null,u,g,a,i),void 0,null),a},useId:function(){var n=Bi(),i=Rn.identifierPrefix;if(tn){var a=Qi,u=Ji;a=(u&~(1<<32-ae(u)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ia++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=f_++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},x_={readContext:di,useCallback:ep,useContext:di,useEffect:su,useImperativeHandle:Qf,useInsertionEffect:Kf,useLayoutEffect:Zf,useMemo:tp,useReducer:iu,useRef:Yf,useState:function(){return iu(Ua)},useDebugValue:au,useDeferredValue:function(n){var i=hi();return np(i,vn.memoizedState,n)},useTransition:function(){var n=iu(Ua)[0],i=hi().memoizedState;return[n,i]},useMutableSource:zf,useSyncExternalStore:Hf,useId:ip,unstable_isNewReconciler:!1},v_={readContext:di,useCallback:ep,useContext:di,useEffect:su,useImperativeHandle:Qf,useInsertionEffect:Kf,useLayoutEffect:Zf,useMemo:tp,useReducer:ru,useRef:Yf,useState:function(){return ru(Ua)},useDebugValue:au,useDeferredValue:function(n){var i=hi();return vn===null?i.memoizedState=n:np(i,vn.memoizedState,n)},useTransition:function(){var n=ru(Ua)[0],i=hi().memoizedState;return[n,i]},useMutableSource:zf,useSyncExternalStore:Hf,useId:ip,unstable_isNewReconciler:!1};function Si(n,i){if(n&&n.defaultProps){i=B({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function ou(n,i,a,u){i=n.memoizedState,a=a(u,i),a=a==null?i:B({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Zo={isMounted:function(n){return(n=n._reactInternals)?Di(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var u=Wn(),f=Rr(n),g=tr(u,f);g.payload=i,a!=null&&(g.callback=a),i=wr(n,g,f),i!==null&&(wi(i,n,f,u),Vo(i,n,f))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var u=Wn(),f=Rr(n),g=tr(u,f);g.tag=1,g.payload=i,a!=null&&(g.callback=a),i=wr(n,g,f),i!==null&&(wi(i,n,f,u),Vo(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Wn(),u=Rr(n),f=tr(a,u);f.tag=2,i!=null&&(f.callback=i),i=wr(n,f,u),i!==null&&(wi(i,n,u,a),Vo(i,n,u))}};function op(n,i,a,u,f,g,R){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,g,R):i.prototype&&i.prototype.isPureReactComponent?!Ma(a,u)||!Ma(f,g):!0}function lp(n,i,a){var u=!1,f=Sr,g=i.contextType;return typeof g=="object"&&g!==null?g=di(g):(f=$n(i)?Kr:Fn.current,u=i.contextTypes,g=(u=u!=null)?bs(n,f):Sr),i=new i(a,g),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Zo,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=g),i}function cp(n,i,a,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,u),i.state!==n&&Zo.enqueueReplaceState(i,i.state,null)}function lu(n,i,a,u){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},Yc(n);var g=i.contextType;typeof g=="object"&&g!==null?f.context=di(g):(g=$n(i)?Kr:Fn.current,f.context=bs(n,g)),f.state=n.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(ou(n,i,g,a),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Zo.enqueueReplaceState(f,f.state,null),Wo(n,a,f,u),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function Is(n,i){try{var a="",u=i;do a+=pe(u),u=u.return;while(u);var f=a}catch(g){f=`
Error generating stack: `+g.message+`
`+g.stack}return{value:n,source:i,stack:f,digest:null}}function cu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function uu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var y_=typeof WeakMap=="function"?WeakMap:Map;function up(n,i,a){a=tr(-1,a),a.tag=3,a.payload={element:null};var u=i.value;return a.callback=function(){rl||(rl=!0,Tu=u),uu(n,i)},a}function dp(n,i,a){a=tr(-1,a),a.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var f=i.value;a.payload=function(){return u(f)},a.callback=function(){uu(n,i)}}var g=n.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(a.callback=function(){uu(n,i),typeof u!="function"&&(br===null?br=new Set([this]):br.add(this));var R=i.stack;this.componentDidCatch(i.value,{componentStack:R!==null?R:""})}),a}function hp(n,i,a){var u=n.pingCache;if(u===null){u=n.pingCache=new y_;var f=new Set;u.set(i,f)}else f=u.get(i),f===void 0&&(f=new Set,u.set(i,f));f.has(a)||(f.add(a),n=I_.bind(null,n,i,a),i.then(n,n))}function fp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function pp(n,i,a,u,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=tr(-1,1),i.tag=2,wr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var S_=L.ReactCurrentOwner,Yn=!1;function Vn(n,i,a,u){i.child=n===null?If(i,null,a,u):Ps(i,n.child,a,u)}function mp(n,i,a,u,f){a=a.render;var g=i.ref;return Ls(i,f),u=tu(n,i,a,u,g,f),a=nu(),n!==null&&!Yn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,nr(n,i,f)):(tn&&a&&kc(i),i.flags|=1,Vn(n,i,u,f),i.child)}function gp(n,i,a,u,f){if(n===null){var g=a.type;return typeof g=="function"&&!Lu(g)&&g.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=g,_p(n,i,g,u,f)):(n=ul(a.type,null,u,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(g=n.child,(n.lanes&f)===0){var R=g.memoizedProps;if(a=a.compare,a=a!==null?a:Ma,a(R,u)&&n.ref===i.ref)return nr(n,i,f)}return i.flags|=1,n=Pr(g,u),n.ref=i.ref,n.return=i,i.child=n}function _p(n,i,a,u,f){if(n!==null){var g=n.memoizedProps;if(Ma(g,u)&&n.ref===i.ref)if(Yn=!1,i.pendingProps=u=g,(n.lanes&f)!==0)(n.flags&131072)!==0&&(Yn=!0);else return i.lanes=n.lanes,nr(n,i,f)}return du(n,i,a,u,f)}function xp(n,i,a){var u=i.pendingProps,f=u.children,g=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Yt(Fs,ri),ri|=a;else{if((a&1073741824)===0)return n=g!==null?g.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Yt(Fs,ri),ri|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=g!==null?g.baseLanes:a,Yt(Fs,ri),ri|=u}else g!==null?(u=g.baseLanes|a,i.memoizedState=null):u=a,Yt(Fs,ri),ri|=u;return Vn(n,i,f,a),i.child}function vp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function du(n,i,a,u,f){var g=$n(a)?Kr:Fn.current;return g=bs(i,g),Ls(i,f),a=tu(n,i,a,u,g,f),u=nu(),n!==null&&!Yn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,nr(n,i,f)):(tn&&u&&kc(i),i.flags|=1,Vn(n,i,a,f),i.child)}function yp(n,i,a,u,f){if($n(a)){var g=!0;Uo(i)}else g=!1;if(Ls(i,f),i.stateNode===null)Qo(n,i),lp(i,a,u),lu(i,a,u,f),u=!0;else if(n===null){var R=i.stateNode,H=i.memoizedProps;R.props=H;var K=R.context,ge=a.contextType;typeof ge=="object"&&ge!==null?ge=di(ge):(ge=$n(a)?Kr:Fn.current,ge=bs(i,ge));var be=a.getDerivedStateFromProps,Ce=typeof be=="function"||typeof R.getSnapshotBeforeUpdate=="function";Ce||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(H!==u||K!==ge)&&cp(i,R,u,ge),Er=!1;var Te=i.memoizedState;R.state=Te,Wo(i,u,R,f),K=i.memoizedState,H!==u||Te!==K||Xn.current||Er?(typeof be=="function"&&(ou(i,a,be,u),K=i.memoizedState),(H=Er||op(i,a,H,u,Te,K,ge))?(Ce||typeof R.UNSAFE_componentWillMount!="function"&&typeof R.componentWillMount!="function"||(typeof R.componentWillMount=="function"&&R.componentWillMount(),typeof R.UNSAFE_componentWillMount=="function"&&R.UNSAFE_componentWillMount()),typeof R.componentDidMount=="function"&&(i.flags|=4194308)):(typeof R.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=K),R.props=u,R.state=K,R.context=ge,u=H):(typeof R.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{R=i.stateNode,Ff(n,i),H=i.memoizedProps,ge=i.type===i.elementType?H:Si(i.type,H),R.props=ge,Ce=i.pendingProps,Te=R.context,K=a.contextType,typeof K=="object"&&K!==null?K=di(K):(K=$n(a)?Kr:Fn.current,K=bs(i,K));var We=a.getDerivedStateFromProps;(be=typeof We=="function"||typeof R.getSnapshotBeforeUpdate=="function")||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(H!==Ce||Te!==K)&&cp(i,R,u,K),Er=!1,Te=i.memoizedState,R.state=Te,Wo(i,u,R,f);var Je=i.memoizedState;H!==Ce||Te!==Je||Xn.current||Er?(typeof We=="function"&&(ou(i,a,We,u),Je=i.memoizedState),(ge=Er||op(i,a,ge,u,Te,Je,K)||!1)?(be||typeof R.UNSAFE_componentWillUpdate!="function"&&typeof R.componentWillUpdate!="function"||(typeof R.componentWillUpdate=="function"&&R.componentWillUpdate(u,Je,K),typeof R.UNSAFE_componentWillUpdate=="function"&&R.UNSAFE_componentWillUpdate(u,Je,K)),typeof R.componentDidUpdate=="function"&&(i.flags|=4),typeof R.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof R.componentDidUpdate!="function"||H===n.memoizedProps&&Te===n.memoizedState||(i.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||H===n.memoizedProps&&Te===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=Je),R.props=u,R.state=Je,R.context=K,u=ge):(typeof R.componentDidUpdate!="function"||H===n.memoizedProps&&Te===n.memoizedState||(i.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||H===n.memoizedProps&&Te===n.memoizedState||(i.flags|=1024),u=!1)}return hu(n,i,a,u,g,f)}function hu(n,i,a,u,f,g){vp(n,i);var R=(i.flags&128)!==0;if(!u&&!R)return f&&Tf(i,a,!1),nr(n,i,g);u=i.stateNode,S_.current=i;var H=R&&typeof a.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&R?(i.child=Ps(i,n.child,null,g),i.child=Ps(i,null,H,g)):Vn(n,i,H,g),i.memoizedState=u.state,f&&Tf(i,a,!0),i.child}function Sp(n){var i=n.stateNode;i.pendingContext?Ef(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Ef(n,i.context,!1),qc(n,i.containerInfo)}function Mp(n,i,a,u,f){return Cs(),Gc(f),i.flags|=256,Vn(n,i,a,u),i.child}var fu={dehydrated:null,treeContext:null,retryLane:0};function pu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Ep(n,i,a){var u=i.pendingProps,f=an.current,g=!1,R=(i.flags&128)!==0,H;if((H=R)||(H=n!==null&&n.memoizedState===null?!1:(f&2)!==0),H?(g=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),Yt(an,f&1),n===null)return Hc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(R=u.children,n=u.fallback,g?(u=i.mode,g=i.child,R={mode:"hidden",children:R},(u&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=R):g=dl(R,u,0,null),n=as(n,u,a,null),g.return=i,n.return=i,g.sibling=n,i.child=g,i.child.memoizedState=pu(a),i.memoizedState=fu,n):mu(i,R));if(f=n.memoizedState,f!==null&&(H=f.dehydrated,H!==null))return M_(n,i,R,u,H,f,a);if(g){g=u.fallback,R=i.mode,f=n.child,H=f.sibling;var K={mode:"hidden",children:u.children};return(R&1)===0&&i.child!==f?(u=i.child,u.childLanes=0,u.pendingProps=K,i.deletions=null):(u=Pr(f,K),u.subtreeFlags=f.subtreeFlags&14680064),H!==null?g=Pr(H,g):(g=as(g,R,a,null),g.flags|=2),g.return=i,u.return=i,u.sibling=g,i.child=u,u=g,g=i.child,R=n.child.memoizedState,R=R===null?pu(a):{baseLanes:R.baseLanes|a,cachePool:null,transitions:R.transitions},g.memoizedState=R,g.childLanes=n.childLanes&~a,i.memoizedState=fu,u}return g=n.child,n=g.sibling,u=Pr(g,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=a),u.return=i,u.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=u,i.memoizedState=null,u}function mu(n,i){return i=dl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Jo(n,i,a,u){return u!==null&&Gc(u),Ps(i,n.child,null,a),n=mu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function M_(n,i,a,u,f,g,R){if(a)return i.flags&256?(i.flags&=-257,u=cu(Error(t(422))),Jo(n,i,R,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(g=u.fallback,f=i.mode,u=dl({mode:"visible",children:u.children},f,0,null),g=as(g,f,R,null),g.flags|=2,u.return=i,g.return=i,u.sibling=g,i.child=u,(i.mode&1)!==0&&Ps(i,n.child,null,R),i.child.memoizedState=pu(R),i.memoizedState=fu,g);if((i.mode&1)===0)return Jo(n,i,R,null);if(f.data==="$!"){if(u=f.nextSibling&&f.nextSibling.dataset,u)var H=u.dgst;return u=H,g=Error(t(419)),u=cu(g,u,void 0),Jo(n,i,R,u)}if(H=(R&n.childLanes)!==0,Yn||H){if(u=Rn,u!==null){switch(R&-R){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(u.suspendedLanes|R))!==0?0:f,f!==0&&f!==g.retryLane&&(g.retryLane=f,er(n,f),wi(u,n,f,-1))}return Nu(),u=cu(Error(t(421))),Jo(n,i,R,u)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=U_.bind(null,n),f._reactRetry=i,null):(n=g.treeContext,ii=vr(f.nextSibling),ni=i,tn=!0,yi=null,n!==null&&(ci[ui++]=Ji,ci[ui++]=Qi,ci[ui++]=Zr,Ji=n.id,Qi=n.overflow,Zr=i),i=mu(i,u.children),i.flags|=4096,i)}function wp(n,i,a){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),Xc(n.return,i,a)}function gu(n,i,a,u,f){var g=n.memoizedState;g===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:a,tailMode:f}:(g.isBackwards=i,g.rendering=null,g.renderingStartTime=0,g.last=u,g.tail=a,g.tailMode=f)}function Tp(n,i,a){var u=i.pendingProps,f=u.revealOrder,g=u.tail;if(Vn(n,i,u.children,a),u=an.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&wp(n,a,i);else if(n.tag===19)wp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Yt(an,u),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)n=a.alternate,n!==null&&jo(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),gu(i,!1,f,a,g);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&jo(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}gu(i,!0,a,null,g);break;case"together":gu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Qo(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function nr(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),ns|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Pr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Pr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function E_(n,i,a){switch(i.tag){case 3:Sp(i),Cs();break;case 5:Bf(i);break;case 1:$n(i.type)&&Uo(i);break;case 4:qc(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,f=i.memoizedProps.value;Yt(Ho,u._currentValue),u._currentValue=f;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(Yt(an,an.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Ep(n,i,a):(Yt(an,an.current&1),n=nr(n,i,a),n!==null?n.sibling:null);Yt(an,an.current&1);break;case 19:if(u=(a&i.childLanes)!==0,(n.flags&128)!==0){if(u)return Tp(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Yt(an,an.current),u)break;return null;case 22:case 23:return i.lanes=0,xp(n,i,a)}return nr(n,i,a)}var bp,_u,Ap,Rp;bp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},_u=function(){},Ap=function(n,i,a,u){var f=n.memoizedProps;if(f!==u){n=i.stateNode,es(ki.current);var g=null;switch(a){case"input":f=et(n,f),u=et(n,u),g=[];break;case"select":f=B({},f,{value:void 0}),u=B({},u,{value:void 0}),g=[];break;case"textarea":f=Kt(n,f),u=Kt(n,u),g=[];break;default:typeof f.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=Lo)}ye(a,u);var R;a=null;for(ge in f)if(!u.hasOwnProperty(ge)&&f.hasOwnProperty(ge)&&f[ge]!=null)if(ge==="style"){var H=f[ge];for(R in H)H.hasOwnProperty(R)&&(a||(a={}),a[R]="")}else ge!=="dangerouslySetInnerHTML"&&ge!=="children"&&ge!=="suppressContentEditableWarning"&&ge!=="suppressHydrationWarning"&&ge!=="autoFocus"&&(o.hasOwnProperty(ge)?g||(g=[]):(g=g||[]).push(ge,null));for(ge in u){var K=u[ge];if(H=f!=null?f[ge]:void 0,u.hasOwnProperty(ge)&&K!==H&&(K!=null||H!=null))if(ge==="style")if(H){for(R in H)!H.hasOwnProperty(R)||K&&K.hasOwnProperty(R)||(a||(a={}),a[R]="");for(R in K)K.hasOwnProperty(R)&&H[R]!==K[R]&&(a||(a={}),a[R]=K[R])}else a||(g||(g=[]),g.push(ge,a)),a=K;else ge==="dangerouslySetInnerHTML"?(K=K?K.__html:void 0,H=H?H.__html:void 0,K!=null&&H!==K&&(g=g||[]).push(ge,K)):ge==="children"?typeof K!="string"&&typeof K!="number"||(g=g||[]).push(ge,""+K):ge!=="suppressContentEditableWarning"&&ge!=="suppressHydrationWarning"&&(o.hasOwnProperty(ge)?(K!=null&&ge==="onScroll"&&Zt("scroll",n),g||H===K||(g=[])):(g=g||[]).push(ge,K))}a&&(g=g||[]).push("style",a);var ge=g;(i.updateQueue=ge)&&(i.flags|=4)}},Rp=function(n,i,a,u){a!==u&&(i.flags|=4)};function Oa(n,i){if(!tn)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function kn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,u=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,u|=f.subtreeFlags&14680064,u|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,u|=f.subtreeFlags,u|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=u,n.childLanes=a,i}function w_(n,i,a){var u=i.pendingProps;switch(Bc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return kn(i),null;case 1:return $n(i.type)&&Io(),kn(i),null;case 3:return u=i.stateNode,Ds(),Jt(Xn),Jt(Fn),Jc(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(Bo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,yi!==null&&(Ru(yi),yi=null))),_u(n,i),kn(i),null;case 5:Kc(i);var f=es(La.current);if(a=i.type,n!==null&&i.stateNode!=null)Ap(n,i,a,u,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return kn(i),null}if(n=es(ki.current),Bo(i)){u=i.stateNode,a=i.type;var g=i.memoizedProps;switch(u[Oi]=i,u[Aa]=g,n=(i.mode&1)!==0,a){case"dialog":Zt("cancel",u),Zt("close",u);break;case"iframe":case"object":case"embed":Zt("load",u);break;case"video":case"audio":for(f=0;f<wa.length;f++)Zt(wa[f],u);break;case"source":Zt("error",u);break;case"img":case"image":case"link":Zt("error",u),Zt("load",u);break;case"details":Zt("toggle",u);break;case"input":bt(u,g),Zt("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!g.multiple},Zt("invalid",u);break;case"textarea":Xt(u,g),Zt("invalid",u)}ye(a,g),f=null;for(var R in g)if(g.hasOwnProperty(R)){var H=g[R];R==="children"?typeof H=="string"?u.textContent!==H&&(g.suppressHydrationWarning!==!0&&No(u.textContent,H,n),f=["children",H]):typeof H=="number"&&u.textContent!==""+H&&(g.suppressHydrationWarning!==!0&&No(u.textContent,H,n),f=["children",""+H]):o.hasOwnProperty(R)&&H!=null&&R==="onScroll"&&Zt("scroll",u)}switch(a){case"input":ze(u),Pt(u,g,!0);break;case"textarea":ze(u),sn(u);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(u.onclick=Lo)}u=f,i.updateQueue=u,u!==null&&(i.flags|=4)}else{R=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Bt(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=R.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=R.createElement(a,{is:u.is}):(n=R.createElement(a),a==="select"&&(R=n,u.multiple?R.multiple=!0:u.size&&(R.size=u.size))):n=R.createElementNS(n,a),n[Oi]=i,n[Aa]=u,bp(n,i,!1,!1),i.stateNode=n;e:{switch(R=Pe(a,u),a){case"dialog":Zt("cancel",n),Zt("close",n),f=u;break;case"iframe":case"object":case"embed":Zt("load",n),f=u;break;case"video":case"audio":for(f=0;f<wa.length;f++)Zt(wa[f],n);f=u;break;case"source":Zt("error",n),f=u;break;case"img":case"image":case"link":Zt("error",n),Zt("load",n),f=u;break;case"details":Zt("toggle",n),f=u;break;case"input":bt(n,u),f=et(n,u),Zt("invalid",n);break;case"option":f=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},f=B({},u,{value:void 0}),Zt("invalid",n);break;case"textarea":Xt(n,u),f=Kt(n,u),Zt("invalid",n);break;default:f=u}ye(a,f),H=f;for(g in H)if(H.hasOwnProperty(g)){var K=H[g];g==="style"?oe(n,K):g==="dangerouslySetInnerHTML"?(K=K?K.__html:void 0,K!=null&&Vt(n,K)):g==="children"?typeof K=="string"?(a!=="textarea"||K!=="")&&it(n,K):typeof K=="number"&&it(n,""+K):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(o.hasOwnProperty(g)?K!=null&&g==="onScroll"&&Zt("scroll",n):K!=null&&I(n,g,K,R))}switch(a){case"input":ze(n),Pt(n,u,!1);break;case"textarea":ze(n),sn(n);break;case"option":u.value!=null&&n.setAttribute("value",""+_e(u.value));break;case"select":n.multiple=!!u.multiple,g=u.value,g!=null?Gt(n,!!u.multiple,g,!1):u.defaultValue!=null&&Gt(n,!!u.multiple,u.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=Lo)}switch(a){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return kn(i),null;case 6:if(n&&i.stateNode!=null)Rp(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(a=es(La.current),es(ki.current),Bo(i)){if(u=i.stateNode,a=i.memoizedProps,u[Oi]=i,(g=u.nodeValue!==a)&&(n=ni,n!==null))switch(n.tag){case 3:No(u.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&No(u.nodeValue,a,(n.mode&1)!==0)}g&&(i.flags|=4)}else u=(a.nodeType===9?a:a.ownerDocument).createTextNode(u),u[Oi]=i,i.stateNode=u}return kn(i),null;case 13:if(Jt(an),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(tn&&ii!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Nf(),Cs(),i.flags|=98560,g=!1;else if(g=Bo(i),u!==null&&u.dehydrated!==null){if(n===null){if(!g)throw Error(t(318));if(g=i.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(t(317));g[Oi]=i}else Cs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;kn(i),g=!1}else yi!==null&&(Ru(yi),yi=null),g=!0;if(!g)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(an.current&1)!==0?yn===0&&(yn=3):Nu())),i.updateQueue!==null&&(i.flags|=4),kn(i),null);case 4:return Ds(),_u(n,i),n===null&&Ta(i.stateNode.containerInfo),kn(i),null;case 10:return jc(i.type._context),kn(i),null;case 17:return $n(i.type)&&Io(),kn(i),null;case 19:if(Jt(an),g=i.memoizedState,g===null)return kn(i),null;if(u=(i.flags&128)!==0,R=g.rendering,R===null)if(u)Oa(g,!1);else{if(yn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(R=jo(n),R!==null){for(i.flags|=128,Oa(g,!1),u=R.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=a,a=i.child;a!==null;)g=a,n=u,g.flags&=14680066,R=g.alternate,R===null?(g.childLanes=0,g.lanes=n,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=R.childLanes,g.lanes=R.lanes,g.child=R.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=R.memoizedProps,g.memoizedState=R.memoizedState,g.updateQueue=R.updateQueue,g.type=R.type,n=R.dependencies,g.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Yt(an,an.current&1|2),i.child}n=n.sibling}g.tail!==null&&Qt()>Os&&(i.flags|=128,u=!0,Oa(g,!1),i.lanes=4194304)}else{if(!u)if(n=jo(R),n!==null){if(i.flags|=128,u=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Oa(g,!0),g.tail===null&&g.tailMode==="hidden"&&!R.alternate&&!tn)return kn(i),null}else 2*Qt()-g.renderingStartTime>Os&&a!==1073741824&&(i.flags|=128,u=!0,Oa(g,!1),i.lanes=4194304);g.isBackwards?(R.sibling=i.child,i.child=R):(a=g.last,a!==null?a.sibling=R:i.child=R,g.last=R)}return g.tail!==null?(i=g.tail,g.rendering=i,g.tail=i.sibling,g.renderingStartTime=Qt(),i.sibling=null,a=an.current,Yt(an,u?a&1|2:a&1),i):(kn(i),null);case 22:case 23:return Pu(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(ri&1073741824)!==0&&(kn(i),i.subtreeFlags&6&&(i.flags|=8192)):kn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function T_(n,i){switch(Bc(i),i.tag){case 1:return $n(i.type)&&Io(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Ds(),Jt(Xn),Jt(Fn),Jc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Kc(i),null;case 13:if(Jt(an),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Cs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Jt(an),null;case 4:return Ds(),null;case 10:return jc(i.type._context),null;case 22:case 23:return Pu(),null;case 24:return null;default:return null}}var el=!1,Bn=!1,b_=typeof WeakSet=="function"?WeakSet:Set,$e=null;function Us(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(u){dn(n,i,u)}else a.current=null}function xu(n,i,a){try{a()}catch(u){dn(n,i,u)}}var Cp=!1;function A_(n,i){if(Pc=yo,n=of(),Mc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var u=a.getSelection&&a.getSelection();if(u&&u.rangeCount!==0){a=u.anchorNode;var f=u.anchorOffset,g=u.focusNode;u=u.focusOffset;try{a.nodeType,g.nodeType}catch{a=null;break e}var R=0,H=-1,K=-1,ge=0,be=0,Ce=n,Te=null;t:for(;;){for(var We;Ce!==a||f!==0&&Ce.nodeType!==3||(H=R+f),Ce!==g||u!==0&&Ce.nodeType!==3||(K=R+u),Ce.nodeType===3&&(R+=Ce.nodeValue.length),(We=Ce.firstChild)!==null;)Te=Ce,Ce=We;for(;;){if(Ce===n)break t;if(Te===a&&++ge===f&&(H=R),Te===g&&++be===u&&(K=R),(We=Ce.nextSibling)!==null)break;Ce=Te,Te=Ce.parentNode}Ce=We}a=H===-1||K===-1?null:{start:H,end:K}}else a=null}a=a||{start:0,end:0}}else a=null;for(Nc={focusedElem:n,selectionRange:a},yo=!1,$e=i;$e!==null;)if(i=$e,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,$e=n;else for(;$e!==null;){i=$e;try{var Je=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Je!==null){var nt=Je.memoizedProps,fn=Je.memoizedState,ce=i.stateNode,ie=ce.getSnapshotBeforeUpdate(i.elementType===i.type?nt:Si(i.type,nt),fn);ce.__reactInternalSnapshotBeforeUpdate=ie}break;case 3:var fe=i.stateNode.containerInfo;fe.nodeType===1?fe.textContent="":fe.nodeType===9&&fe.documentElement&&fe.removeChild(fe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ue){dn(i,i.return,Ue)}if(n=i.sibling,n!==null){n.return=i.return,$e=n;break}$e=i.return}return Je=Cp,Cp=!1,Je}function ka(n,i,a){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var f=u=u.next;do{if((f.tag&n)===n){var g=f.destroy;f.destroy=void 0,g!==void 0&&xu(i,a,g)}f=f.next}while(f!==u)}}function tl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var u=a.create;a.destroy=u()}a=a.next}while(a!==i)}}function vu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Pp(n){var i=n.alternate;i!==null&&(n.alternate=null,Pp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Oi],delete i[Aa],delete i[Uc],delete i[c_],delete i[u_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Np(n){return n.tag===5||n.tag===3||n.tag===4}function Lp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Np(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function yu(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Lo));else if(u!==4&&(n=n.child,n!==null))for(yu(n,i,a),n=n.sibling;n!==null;)yu(n,i,a),n=n.sibling}function Su(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(Su(n,i,a),n=n.sibling;n!==null;)Su(n,i,a),n=n.sibling}var Nn=null,Mi=!1;function Tr(n,i,a){for(a=a.child;a!==null;)Dp(n,i,a),a=a.sibling}function Dp(n,i,a){if(he&&typeof he.onCommitFiberUnmount=="function")try{he.onCommitFiberUnmount(q,a)}catch{}switch(a.tag){case 5:Bn||Us(a,i);case 6:var u=Nn,f=Mi;Nn=null,Tr(n,i,a),Nn=u,Mi=f,Nn!==null&&(Mi?(n=Nn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Nn.removeChild(a.stateNode));break;case 18:Nn!==null&&(Mi?(n=Nn,a=a.stateNode,n.nodeType===8?Ic(n.parentNode,a):n.nodeType===1&&Ic(n,a),ga(n)):Ic(Nn,a.stateNode));break;case 4:u=Nn,f=Mi,Nn=a.stateNode.containerInfo,Mi=!0,Tr(n,i,a),Nn=u,Mi=f;break;case 0:case 11:case 14:case 15:if(!Bn&&(u=a.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){f=u=u.next;do{var g=f,R=g.destroy;g=g.tag,R!==void 0&&((g&2)!==0||(g&4)!==0)&&xu(a,i,R),f=f.next}while(f!==u)}Tr(n,i,a);break;case 1:if(!Bn&&(Us(a,i),u=a.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=a.memoizedProps,u.state=a.memoizedState,u.componentWillUnmount()}catch(H){dn(a,i,H)}Tr(n,i,a);break;case 21:Tr(n,i,a);break;case 22:a.mode&1?(Bn=(u=Bn)||a.memoizedState!==null,Tr(n,i,a),Bn=u):Tr(n,i,a);break;default:Tr(n,i,a)}}function Ip(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new b_),i.forEach(function(u){var f=F_.bind(null,n,u);a.has(u)||(a.add(u),u.then(f,f))})}}function Ei(n,i){var a=i.deletions;if(a!==null)for(var u=0;u<a.length;u++){var f=a[u];try{var g=n,R=i,H=R;e:for(;H!==null;){switch(H.tag){case 5:Nn=H.stateNode,Mi=!1;break e;case 3:Nn=H.stateNode.containerInfo,Mi=!0;break e;case 4:Nn=H.stateNode.containerInfo,Mi=!0;break e}H=H.return}if(Nn===null)throw Error(t(160));Dp(g,R,f),Nn=null,Mi=!1;var K=f.alternate;K!==null&&(K.return=null),f.return=null}catch(ge){dn(f,i,ge)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Up(i,n),i=i.sibling}function Up(n,i){var a=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ei(i,n),zi(n),u&4){try{ka(3,n,n.return),tl(3,n)}catch(nt){dn(n,n.return,nt)}try{ka(5,n,n.return)}catch(nt){dn(n,n.return,nt)}}break;case 1:Ei(i,n),zi(n),u&512&&a!==null&&Us(a,a.return);break;case 5:if(Ei(i,n),zi(n),u&512&&a!==null&&Us(a,a.return),n.flags&32){var f=n.stateNode;try{it(f,"")}catch(nt){dn(n,n.return,nt)}}if(u&4&&(f=n.stateNode,f!=null)){var g=n.memoizedProps,R=a!==null?a.memoizedProps:g,H=n.type,K=n.updateQueue;if(n.updateQueue=null,K!==null)try{H==="input"&&g.type==="radio"&&g.name!=null&&Dt(f,g),Pe(H,R);var ge=Pe(H,g);for(R=0;R<K.length;R+=2){var be=K[R],Ce=K[R+1];be==="style"?oe(f,Ce):be==="dangerouslySetInnerHTML"?Vt(f,Ce):be==="children"?it(f,Ce):I(f,be,Ce,ge)}switch(H){case"input":qt(f,g);break;case"textarea":Q(f,g);break;case"select":var Te=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!g.multiple;var We=g.value;We!=null?Gt(f,!!g.multiple,We,!1):Te!==!!g.multiple&&(g.defaultValue!=null?Gt(f,!!g.multiple,g.defaultValue,!0):Gt(f,!!g.multiple,g.multiple?[]:"",!1))}f[Aa]=g}catch(nt){dn(n,n.return,nt)}}break;case 6:if(Ei(i,n),zi(n),u&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,g=n.memoizedProps;try{f.nodeValue=g}catch(nt){dn(n,n.return,nt)}}break;case 3:if(Ei(i,n),zi(n),u&4&&a!==null&&a.memoizedState.isDehydrated)try{ga(i.containerInfo)}catch(nt){dn(n,n.return,nt)}break;case 4:Ei(i,n),zi(n);break;case 13:Ei(i,n),zi(n),f=n.child,f.flags&8192&&(g=f.memoizedState!==null,f.stateNode.isHidden=g,!g||f.alternate!==null&&f.alternate.memoizedState!==null||(wu=Qt())),u&4&&Ip(n);break;case 22:if(be=a!==null&&a.memoizedState!==null,n.mode&1?(Bn=(ge=Bn)||be,Ei(i,n),Bn=ge):Ei(i,n),zi(n),u&8192){if(ge=n.memoizedState!==null,(n.stateNode.isHidden=ge)&&!be&&(n.mode&1)!==0)for($e=n,be=n.child;be!==null;){for(Ce=$e=be;$e!==null;){switch(Te=$e,We=Te.child,Te.tag){case 0:case 11:case 14:case 15:ka(4,Te,Te.return);break;case 1:Us(Te,Te.return);var Je=Te.stateNode;if(typeof Je.componentWillUnmount=="function"){u=Te,a=Te.return;try{i=u,Je.props=i.memoizedProps,Je.state=i.memoizedState,Je.componentWillUnmount()}catch(nt){dn(u,a,nt)}}break;case 5:Us(Te,Te.return);break;case 22:if(Te.memoizedState!==null){kp(Ce);continue}}We!==null?(We.return=Te,$e=We):kp(Ce)}be=be.sibling}e:for(be=null,Ce=n;;){if(Ce.tag===5){if(be===null){be=Ce;try{f=Ce.stateNode,ge?(g=f.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(H=Ce.stateNode,K=Ce.memoizedProps.style,R=K!=null&&K.hasOwnProperty("display")?K.display:null,H.style.display=A("display",R))}catch(nt){dn(n,n.return,nt)}}}else if(Ce.tag===6){if(be===null)try{Ce.stateNode.nodeValue=ge?"":Ce.memoizedProps}catch(nt){dn(n,n.return,nt)}}else if((Ce.tag!==22&&Ce.tag!==23||Ce.memoizedState===null||Ce===n)&&Ce.child!==null){Ce.child.return=Ce,Ce=Ce.child;continue}if(Ce===n)break e;for(;Ce.sibling===null;){if(Ce.return===null||Ce.return===n)break e;be===Ce&&(be=null),Ce=Ce.return}be===Ce&&(be=null),Ce.sibling.return=Ce.return,Ce=Ce.sibling}}break;case 19:Ei(i,n),zi(n),u&4&&Ip(n);break;case 21:break;default:Ei(i,n),zi(n)}}function zi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Np(a)){var u=a;break e}a=a.return}throw Error(t(160))}switch(u.tag){case 5:var f=u.stateNode;u.flags&32&&(it(f,""),u.flags&=-33);var g=Lp(n);Su(n,g,f);break;case 3:case 4:var R=u.stateNode.containerInfo,H=Lp(n);yu(n,H,R);break;default:throw Error(t(161))}}catch(K){dn(n,n.return,K)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function R_(n,i,a){$e=n,Fp(n)}function Fp(n,i,a){for(var u=(n.mode&1)!==0;$e!==null;){var f=$e,g=f.child;if(f.tag===22&&u){var R=f.memoizedState!==null||el;if(!R){var H=f.alternate,K=H!==null&&H.memoizedState!==null||Bn;H=el;var ge=Bn;if(el=R,(Bn=K)&&!ge)for($e=f;$e!==null;)R=$e,K=R.child,R.tag===22&&R.memoizedState!==null?Bp(f):K!==null?(K.return=R,$e=K):Bp(f);for(;g!==null;)$e=g,Fp(g),g=g.sibling;$e=f,el=H,Bn=ge}Op(n)}else(f.subtreeFlags&8772)!==0&&g!==null?(g.return=f,$e=g):Op(n)}}function Op(n){for(;$e!==null;){var i=$e;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Bn||tl(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!Bn)if(a===null)u.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:Si(i.type,a.memoizedProps);u.componentDidUpdate(f,a.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var g=i.updateQueue;g!==null&&kf(i,g,u);break;case 3:var R=i.updateQueue;if(R!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}kf(i,R,a)}break;case 5:var H=i.stateNode;if(a===null&&i.flags&4){a=H;var K=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":K.autoFocus&&a.focus();break;case"img":K.src&&(a.src=K.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ge=i.alternate;if(ge!==null){var be=ge.memoizedState;if(be!==null){var Ce=be.dehydrated;Ce!==null&&ga(Ce)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Bn||i.flags&512&&vu(i)}catch(Te){dn(i,i.return,Te)}}if(i===n){$e=null;break}if(a=i.sibling,a!==null){a.return=i.return,$e=a;break}$e=i.return}}function kp(n){for(;$e!==null;){var i=$e;if(i===n){$e=null;break}var a=i.sibling;if(a!==null){a.return=i.return,$e=a;break}$e=i.return}}function Bp(n){for(;$e!==null;){var i=$e;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{tl(4,i)}catch(K){dn(i,a,K)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var f=i.return;try{u.componentDidMount()}catch(K){dn(i,f,K)}}var g=i.return;try{vu(i)}catch(K){dn(i,g,K)}break;case 5:var R=i.return;try{vu(i)}catch(K){dn(i,R,K)}}}catch(K){dn(i,i.return,K)}if(i===n){$e=null;break}var H=i.sibling;if(H!==null){H.return=i.return,$e=H;break}$e=i.return}}var C_=Math.ceil,nl=L.ReactCurrentDispatcher,Mu=L.ReactCurrentOwner,fi=L.ReactCurrentBatchConfig,Lt=0,Rn=null,pn=null,Ln=0,ri=0,Fs=yr(0),yn=0,Ba=null,ns=0,il=0,Eu=0,za=null,qn=null,wu=0,Os=1/0,ir=null,rl=!1,Tu=null,br=null,sl=!1,Ar=null,al=0,Ha=0,bu=null,ol=-1,ll=0;function Wn(){return(Lt&6)!==0?Qt():ol!==-1?ol:ol=Qt()}function Rr(n){return(n.mode&1)===0?1:(Lt&2)!==0&&Ln!==0?Ln&-Ln:h_.transition!==null?(ll===0&&(ll=Wt()),ll):(n=rt,n!==0||(n=window.event,n=n===void 0?16:zh(n.type)),n)}function wi(n,i,a,u){if(50<Ha)throw Ha=0,bu=null,Error(t(185));un(n,a,u),((Lt&2)===0||n!==Rn)&&(n===Rn&&((Lt&2)===0&&(il|=a),yn===4&&Cr(n,Ln)),Kn(n,u),a===1&&Lt===0&&(i.mode&1)===0&&(Os=Qt()+500,Fo&&Mr()))}function Kn(n,i){var a=n.callbackNode;Mt(n,i);var u=yt(n,n===Rn?Ln:0);if(u===0)a!==null&&da(a),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(a!=null&&da(a),i===1)n.tag===0?d_(Hp.bind(null,n)):bf(Hp.bind(null,n)),o_(function(){(Lt&6)===0&&Mr()}),a=null;else{switch(Ui(u)){case 1:a=ha;break;case 4:a=_o;break;case 16:a=gs;break;case 536870912:a=C;break;default:a=gs}a=qp(a,zp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function zp(n,i){if(ol=-1,ll=0,(Lt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(ks()&&n.callbackNode!==a)return null;var u=yt(n,n===Rn?Ln:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=cl(n,u);else{i=u;var f=Lt;Lt|=2;var g=Vp();(Rn!==n||Ln!==i)&&(ir=null,Os=Qt()+500,rs(n,i));do try{L_();break}catch(H){Gp(n,H)}while(!0);Wc(),nl.current=g,Lt=f,pn!==null?i=0:(Rn=null,Ln=0,i=yn)}if(i!==0){if(i===2&&(f=en(n),f!==0&&(u=f,i=Au(n,f))),i===1)throw a=Ba,rs(n,0),Cr(n,u),Kn(n,Qt()),a;if(i===6)Cr(n,u);else{if(f=n.current.alternate,(u&30)===0&&!P_(f)&&(i=cl(n,u),i===2&&(g=en(n),g!==0&&(u=g,i=Au(n,g))),i===1))throw a=Ba,rs(n,0),Cr(n,u),Kn(n,Qt()),a;switch(n.finishedWork=f,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:ss(n,qn,ir);break;case 3:if(Cr(n,u),(u&130023424)===u&&(i=wu+500-Qt(),10<i)){if(yt(n,0)!==0)break;if(f=n.suspendedLanes,(f&u)!==u){Wn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=Dc(ss.bind(null,n,qn,ir),i);break}ss(n,qn,ir);break;case 4:if(Cr(n,u),(u&4194240)===u)break;for(i=n.eventTimes,f=-1;0<u;){var R=31-ae(u);g=1<<R,R=i[R],R>f&&(f=R),u&=~g}if(u=f,u=Qt()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*C_(u/1960))-u,10<u){n.timeoutHandle=Dc(ss.bind(null,n,qn,ir),u);break}ss(n,qn,ir);break;case 5:ss(n,qn,ir);break;default:throw Error(t(329))}}}return Kn(n,Qt()),n.callbackNode===a?zp.bind(null,n):null}function Au(n,i){var a=za;return n.current.memoizedState.isDehydrated&&(rs(n,i).flags|=256),n=cl(n,i),n!==2&&(i=qn,qn=a,i!==null&&Ru(i)),n}function Ru(n){qn===null?qn=n:qn.push.apply(qn,n)}function P_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var u=0;u<a.length;u++){var f=a[u],g=f.getSnapshot;f=f.value;try{if(!vi(g(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Cr(n,i){for(i&=~Eu,i&=~il,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-ae(i),u=1<<a;n[a]=-1,i&=~u}}function Hp(n){if((Lt&6)!==0)throw Error(t(327));ks();var i=yt(n,0);if((i&1)===0)return Kn(n,Qt()),null;var a=cl(n,i);if(n.tag!==0&&a===2){var u=en(n);u!==0&&(i=u,a=Au(n,u))}if(a===1)throw a=Ba,rs(n,0),Cr(n,i),Kn(n,Qt()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,ss(n,qn,ir),Kn(n,Qt()),null}function Cu(n,i){var a=Lt;Lt|=1;try{return n(i)}finally{Lt=a,Lt===0&&(Os=Qt()+500,Fo&&Mr())}}function is(n){Ar!==null&&Ar.tag===0&&(Lt&6)===0&&ks();var i=Lt;Lt|=1;var a=fi.transition,u=rt;try{if(fi.transition=null,rt=1,n)return n()}finally{rt=u,fi.transition=a,Lt=i,(Lt&6)===0&&Mr()}}function Pu(){ri=Fs.current,Jt(Fs)}function rs(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,a_(a)),pn!==null)for(a=pn.return;a!==null;){var u=a;switch(Bc(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&Io();break;case 3:Ds(),Jt(Xn),Jt(Fn),Jc();break;case 5:Kc(u);break;case 4:Ds();break;case 13:Jt(an);break;case 19:Jt(an);break;case 10:jc(u.type._context);break;case 22:case 23:Pu()}a=a.return}if(Rn=n,pn=n=Pr(n.current,null),Ln=ri=i,yn=0,Ba=null,Eu=il=ns=0,qn=za=null,Qr!==null){for(i=0;i<Qr.length;i++)if(a=Qr[i],u=a.interleaved,u!==null){a.interleaved=null;var f=u.next,g=a.pending;if(g!==null){var R=g.next;g.next=f,u.next=R}a.pending=u}Qr=null}return n}function Gp(n,i){do{var a=pn;try{if(Wc(),Xo.current=Ko,$o){for(var u=on.memoizedState;u!==null;){var f=u.queue;f!==null&&(f.pending=null),u=u.next}$o=!1}if(ts=0,An=vn=on=null,Da=!1,Ia=0,Mu.current=null,a===null||a.return===null){yn=1,Ba=i,pn=null;break}e:{var g=n,R=a.return,H=a,K=i;if(i=Ln,H.flags|=32768,K!==null&&typeof K=="object"&&typeof K.then=="function"){var ge=K,be=H,Ce=be.tag;if((be.mode&1)===0&&(Ce===0||Ce===11||Ce===15)){var Te=be.alternate;Te?(be.updateQueue=Te.updateQueue,be.memoizedState=Te.memoizedState,be.lanes=Te.lanes):(be.updateQueue=null,be.memoizedState=null)}var We=fp(R);if(We!==null){We.flags&=-257,pp(We,R,H,g,i),We.mode&1&&hp(g,ge,i),i=We,K=ge;var Je=i.updateQueue;if(Je===null){var nt=new Set;nt.add(K),i.updateQueue=nt}else Je.add(K);break e}else{if((i&1)===0){hp(g,ge,i),Nu();break e}K=Error(t(426))}}else if(tn&&H.mode&1){var fn=fp(R);if(fn!==null){(fn.flags&65536)===0&&(fn.flags|=256),pp(fn,R,H,g,i),Gc(Is(K,H));break e}}g=K=Is(K,H),yn!==4&&(yn=2),za===null?za=[g]:za.push(g),g=R;do{switch(g.tag){case 3:g.flags|=65536,i&=-i,g.lanes|=i;var ce=up(g,K,i);Of(g,ce);break e;case 1:H=K;var ie=g.type,fe=g.stateNode;if((g.flags&128)===0&&(typeof ie.getDerivedStateFromError=="function"||fe!==null&&typeof fe.componentDidCatch=="function"&&(br===null||!br.has(fe)))){g.flags|=65536,i&=-i,g.lanes|=i;var Ue=dp(g,H,i);Of(g,Ue);break e}}g=g.return}while(g!==null)}jp(a)}catch(st){i=st,pn===a&&a!==null&&(pn=a=a.return);continue}break}while(!0)}function Vp(){var n=nl.current;return nl.current=Ko,n===null?Ko:n}function Nu(){(yn===0||yn===3||yn===2)&&(yn=4),Rn===null||(ns&268435455)===0&&(il&268435455)===0||Cr(Rn,Ln)}function cl(n,i){var a=Lt;Lt|=2;var u=Vp();(Rn!==n||Ln!==i)&&(ir=null,rs(n,i));do try{N_();break}catch(f){Gp(n,f)}while(!0);if(Wc(),Lt=a,nl.current=u,pn!==null)throw Error(t(261));return Rn=null,Ln=0,yn}function N_(){for(;pn!==null;)Wp(pn)}function L_(){for(;pn!==null&&!Yr();)Wp(pn)}function Wp(n){var i=Yp(n.alternate,n,ri);n.memoizedProps=n.pendingProps,i===null?jp(n):pn=i,Mu.current=null}function jp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=w_(a,i,ri),a!==null){pn=a;return}}else{if(a=T_(a,i),a!==null){a.flags&=32767,pn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{yn=6,pn=null;return}}if(i=i.sibling,i!==null){pn=i;return}pn=i=n}while(i!==null);yn===0&&(yn=5)}function ss(n,i,a){var u=rt,f=fi.transition;try{fi.transition=null,rt=1,D_(n,i,a,u)}finally{fi.transition=f,rt=u}return null}function D_(n,i,a,u){do ks();while(Ar!==null);if((Lt&6)!==0)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var g=a.lanes|a.childLanes;if(Ke(n,g),n===Rn&&(pn=Rn=null,Ln=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||sl||(sl=!0,qp(gs,function(){return ks(),null})),g=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||g){g=fi.transition,fi.transition=null;var R=rt;rt=1;var H=Lt;Lt|=4,Mu.current=null,A_(n,a),Up(a,n),Q0(Nc),yo=!!Pc,Nc=Pc=null,n.current=a,R_(a),uc(),Lt=H,rt=R,fi.transition=g}else n.current=a;if(sl&&(sl=!1,Ar=n,al=f),g=n.pendingLanes,g===0&&(br=null),le(a.stateNode),Kn(n,Qt()),i!==null)for(u=n.onRecoverableError,a=0;a<i.length;a++)f=i[a],u(f.value,{componentStack:f.stack,digest:f.digest});if(rl)throw rl=!1,n=Tu,Tu=null,n;return(al&1)!==0&&n.tag!==0&&ks(),g=n.pendingLanes,(g&1)!==0?n===bu?Ha++:(Ha=0,bu=n):Ha=0,Mr(),null}function ks(){if(Ar!==null){var n=Ui(al),i=fi.transition,a=rt;try{if(fi.transition=null,rt=16>n?16:n,Ar===null)var u=!1;else{if(n=Ar,Ar=null,al=0,(Lt&6)!==0)throw Error(t(331));var f=Lt;for(Lt|=4,$e=n.current;$e!==null;){var g=$e,R=g.child;if(($e.flags&16)!==0){var H=g.deletions;if(H!==null){for(var K=0;K<H.length;K++){var ge=H[K];for($e=ge;$e!==null;){var be=$e;switch(be.tag){case 0:case 11:case 15:ka(8,be,g)}var Ce=be.child;if(Ce!==null)Ce.return=be,$e=Ce;else for(;$e!==null;){be=$e;var Te=be.sibling,We=be.return;if(Pp(be),be===ge){$e=null;break}if(Te!==null){Te.return=We,$e=Te;break}$e=We}}}var Je=g.alternate;if(Je!==null){var nt=Je.child;if(nt!==null){Je.child=null;do{var fn=nt.sibling;nt.sibling=null,nt=fn}while(nt!==null)}}$e=g}}if((g.subtreeFlags&2064)!==0&&R!==null)R.return=g,$e=R;else e:for(;$e!==null;){if(g=$e,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:ka(9,g,g.return)}var ce=g.sibling;if(ce!==null){ce.return=g.return,$e=ce;break e}$e=g.return}}var ie=n.current;for($e=ie;$e!==null;){R=$e;var fe=R.child;if((R.subtreeFlags&2064)!==0&&fe!==null)fe.return=R,$e=fe;else e:for(R=ie;$e!==null;){if(H=$e,(H.flags&2048)!==0)try{switch(H.tag){case 0:case 11:case 15:tl(9,H)}}catch(st){dn(H,H.return,st)}if(H===R){$e=null;break e}var Ue=H.sibling;if(Ue!==null){Ue.return=H.return,$e=Ue;break e}$e=H.return}}if(Lt=f,Mr(),he&&typeof he.onPostCommitFiberRoot=="function")try{he.onPostCommitFiberRoot(q,n)}catch{}u=!0}return u}finally{rt=a,fi.transition=i}}return!1}function Xp(n,i,a){i=Is(a,i),i=up(n,i,1),n=wr(n,i,1),i=Wn(),n!==null&&(un(n,1,i),Kn(n,i))}function dn(n,i,a){if(n.tag===3)Xp(n,n,a);else for(;i!==null;){if(i.tag===3){Xp(i,n,a);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(br===null||!br.has(u))){n=Is(a,n),n=dp(i,n,1),i=wr(i,n,1),n=Wn(),i!==null&&(un(i,1,n),Kn(i,n));break}}i=i.return}}function I_(n,i,a){var u=n.pingCache;u!==null&&u.delete(i),i=Wn(),n.pingedLanes|=n.suspendedLanes&a,Rn===n&&(Ln&a)===a&&(yn===4||yn===3&&(Ln&130023424)===Ln&&500>Qt()-wu?rs(n,0):Eu|=a),Kn(n,i)}function $p(n,i){i===0&&((n.mode&1)===0?i=1:(i=Ye,Ye<<=1,(Ye&130023424)===0&&(Ye=4194304)));var a=Wn();n=er(n,i),n!==null&&(un(n,i,a),Kn(n,a))}function U_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),$p(n,a)}function F_(n,i){var a=0;switch(n.tag){case 13:var u=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),$p(n,a)}var Yp;Yp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Xn.current)Yn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Yn=!1,E_(n,i,a);Yn=(n.flags&131072)!==0}else Yn=!1,tn&&(i.flags&1048576)!==0&&Af(i,ko,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;Qo(n,i),n=i.pendingProps;var f=bs(i,Fn.current);Ls(i,a),f=tu(null,i,u,n,f,a);var g=nu();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,$n(u)?(g=!0,Uo(i)):g=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Yc(i),f.updater=Zo,i.stateNode=f,f._reactInternals=i,lu(i,u,n,a),i=hu(null,i,u,!0,g,a)):(i.tag=0,tn&&g&&kc(i),Vn(null,i,f,a),i=i.child),i;case 16:u=i.elementType;e:{switch(Qo(n,i),n=i.pendingProps,f=u._init,u=f(u._payload),i.type=u,f=i.tag=k_(u),n=Si(u,n),f){case 0:i=du(null,i,u,n,a);break e;case 1:i=yp(null,i,u,n,a);break e;case 11:i=mp(null,i,u,n,a);break e;case 14:i=gp(null,i,u,Si(u.type,n),a);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Si(u,f),du(n,i,u,f,a);case 1:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Si(u,f),yp(n,i,u,f,a);case 3:e:{if(Sp(i),n===null)throw Error(t(387));u=i.pendingProps,g=i.memoizedState,f=g.element,Ff(n,i),Wo(i,u,null,a);var R=i.memoizedState;if(u=R.element,g.isDehydrated)if(g={element:u,isDehydrated:!1,cache:R.cache,pendingSuspenseBoundaries:R.pendingSuspenseBoundaries,transitions:R.transitions},i.updateQueue.baseState=g,i.memoizedState=g,i.flags&256){f=Is(Error(t(423)),i),i=Mp(n,i,u,a,f);break e}else if(u!==f){f=Is(Error(t(424)),i),i=Mp(n,i,u,a,f);break e}else for(ii=vr(i.stateNode.containerInfo.firstChild),ni=i,tn=!0,yi=null,a=If(i,null,u,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Cs(),u===f){i=nr(n,i,a);break e}Vn(n,i,u,a)}i=i.child}return i;case 5:return Bf(i),n===null&&Hc(i),u=i.type,f=i.pendingProps,g=n!==null?n.memoizedProps:null,R=f.children,Lc(u,f)?R=null:g!==null&&Lc(u,g)&&(i.flags|=32),vp(n,i),Vn(n,i,R,a),i.child;case 6:return n===null&&Hc(i),null;case 13:return Ep(n,i,a);case 4:return qc(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=Ps(i,null,u,a):Vn(n,i,u,a),i.child;case 11:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Si(u,f),mp(n,i,u,f,a);case 7:return Vn(n,i,i.pendingProps,a),i.child;case 8:return Vn(n,i,i.pendingProps.children,a),i.child;case 12:return Vn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(u=i.type._context,f=i.pendingProps,g=i.memoizedProps,R=f.value,Yt(Ho,u._currentValue),u._currentValue=R,g!==null)if(vi(g.value,R)){if(g.children===f.children&&!Xn.current){i=nr(n,i,a);break e}}else for(g=i.child,g!==null&&(g.return=i);g!==null;){var H=g.dependencies;if(H!==null){R=g.child;for(var K=H.firstContext;K!==null;){if(K.context===u){if(g.tag===1){K=tr(-1,a&-a),K.tag=2;var ge=g.updateQueue;if(ge!==null){ge=ge.shared;var be=ge.pending;be===null?K.next=K:(K.next=be.next,be.next=K),ge.pending=K}}g.lanes|=a,K=g.alternate,K!==null&&(K.lanes|=a),Xc(g.return,a,i),H.lanes|=a;break}K=K.next}}else if(g.tag===10)R=g.type===i.type?null:g.child;else if(g.tag===18){if(R=g.return,R===null)throw Error(t(341));R.lanes|=a,H=R.alternate,H!==null&&(H.lanes|=a),Xc(R,a,i),R=g.sibling}else R=g.child;if(R!==null)R.return=g;else for(R=g;R!==null;){if(R===i){R=null;break}if(g=R.sibling,g!==null){g.return=R.return,R=g;break}R=R.return}g=R}Vn(n,i,f.children,a),i=i.child}return i;case 9:return f=i.type,u=i.pendingProps.children,Ls(i,a),f=di(f),u=u(f),i.flags|=1,Vn(n,i,u,a),i.child;case 14:return u=i.type,f=Si(u,i.pendingProps),f=Si(u.type,f),gp(n,i,u,f,a);case 15:return _p(n,i,i.type,i.pendingProps,a);case 17:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Si(u,f),Qo(n,i),i.tag=1,$n(u)?(n=!0,Uo(i)):n=!1,Ls(i,a),lp(i,u,f),lu(i,u,f,a),hu(null,i,u,!0,n,a);case 19:return Tp(n,i,a);case 22:return xp(n,i,a)}throw Error(t(156,i.tag))};function qp(n,i){return ua(n,i)}function O_(n,i,a,u){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pi(n,i,a,u){return new O_(n,i,a,u)}function Lu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function k_(n){if(typeof n=="function")return Lu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===k)return 11;if(n===ne)return 14}return 2}function Pr(n,i){var a=n.alternate;return a===null?(a=pi(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function ul(n,i,a,u,f,g){var R=2;if(u=n,typeof n=="function")Lu(n)&&(R=1);else if(typeof n=="string")R=5;else e:switch(n){case M:return as(a.children,f,g,i);case P:R=8,f|=8;break;case Y:return n=pi(12,a,i,f|2),n.elementType=Y,n.lanes=g,n;case se:return n=pi(13,a,i,f),n.elementType=se,n.lanes=g,n;case W:return n=pi(19,a,i,f),n.elementType=W,n.lanes=g,n;case G:return dl(a,f,g,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case z:R=10;break e;case Z:R=9;break e;case k:R=11;break e;case ne:R=14;break e;case ue:R=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=pi(R,a,i,f),i.elementType=n,i.type=u,i.lanes=g,i}function as(n,i,a,u){return n=pi(7,n,u,i),n.lanes=a,n}function dl(n,i,a,u){return n=pi(22,n,u,i),n.elementType=G,n.lanes=a,n.stateNode={isHidden:!1},n}function Du(n,i,a){return n=pi(6,n,null,i),n.lanes=a,n}function Iu(n,i,a){return i=pi(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function B_(n,i,a,u,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=zt(0),this.expirationTimes=zt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zt(0),this.identifierPrefix=u,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Uu(n,i,a,u,f,g,R,H,K){return n=new B_(n,i,a,H,K),i===1?(i=1,g===!0&&(i|=8)):i=0,g=pi(3,null,null,i),n.current=g,g.stateNode=n,g.memoizedState={element:u,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Yc(g),n}function z_(n,i,a){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:u==null?null:""+u,children:n,containerInfo:i,implementation:a}}function Kp(n){if(!n)return Sr;n=n._reactInternals;e:{if(Di(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if($n(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if($n(a))return wf(n,a,i)}return i}function Zp(n,i,a,u,f,g,R,H,K){return n=Uu(a,u,!0,n,f,g,R,H,K),n.context=Kp(null),a=n.current,u=Wn(),f=Rr(a),g=tr(u,f),g.callback=i??null,wr(a,g,f),n.current.lanes=f,un(n,f,u),Kn(n,u),n}function hl(n,i,a,u){var f=i.current,g=Wn(),R=Rr(f);return a=Kp(a),i.context===null?i.context=a:i.pendingContext=a,i=tr(g,R),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=wr(f,i,R),n!==null&&(wi(n,f,R,g),Vo(n,f,R)),R}function fl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Jp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Fu(n,i){Jp(n,i),(n=n.alternate)&&Jp(n,i)}function H_(){return null}var Qp=typeof reportError=="function"?reportError:function(n){console.error(n)};function Ou(n){this._internalRoot=n}pl.prototype.render=Ou.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));hl(n,i,null,null)},pl.prototype.unmount=Ou.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;is(function(){hl(null,n,null,null)}),i[Ki]=null}};function pl(n){this._internalRoot=n}pl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Fi();n={blockedOn:null,target:n,priority:i};for(var a=0;a<gr.length&&i!==0&&i<gr[a].priority;a++);gr.splice(a,0,n),a===0&&kh(n)}};function ku(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ml(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function em(){}function G_(n,i,a,u,f){if(f){if(typeof u=="function"){var g=u;u=function(){var ge=fl(R);g.call(ge)}}var R=Zp(i,u,n,0,null,!1,!1,"",em);return n._reactRootContainer=R,n[Ki]=R.current,Ta(n.nodeType===8?n.parentNode:n),is(),R}for(;f=n.lastChild;)n.removeChild(f);if(typeof u=="function"){var H=u;u=function(){var ge=fl(K);H.call(ge)}}var K=Uu(n,0,!1,null,null,!1,!1,"",em);return n._reactRootContainer=K,n[Ki]=K.current,Ta(n.nodeType===8?n.parentNode:n),is(function(){hl(i,K,a,u)}),K}function gl(n,i,a,u,f){var g=a._reactRootContainer;if(g){var R=g;if(typeof f=="function"){var H=f;f=function(){var K=fl(R);H.call(K)}}hl(i,R,n,f)}else R=G_(a,i,n,f,u);return fl(R)}xn=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=ct(i.pendingLanes);a!==0&&(_n(i,a|1),Kn(i,Qt()),(Lt&6)===0&&(Os=Qt()+500,Mr()))}break;case 13:is(function(){var u=er(n,1);if(u!==null){var f=Wn();wi(u,n,1,f)}}),Fu(n,1)}},pr=function(n){if(n.tag===13){var i=er(n,134217728);if(i!==null){var a=Wn();wi(i,n,134217728,a)}Fu(n,134217728)}},xi=function(n){if(n.tag===13){var i=Rr(n),a=er(n,i);if(a!==null){var u=Wn();wi(a,n,i,u)}Fu(n,i)}},Fi=function(){return rt},At=function(n,i){var a=rt;try{return rt=n,i()}finally{rt=a}},ve=function(n,i,a){switch(i){case"input":if(qt(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var u=a[i];if(u!==n&&u.form===n.form){var f=Do(u);if(!f)throw Error(t(90));gt(u),qt(u,f)}}}break;case"textarea":Q(n,a);break;case"select":i=a.value,i!=null&&Gt(n,!!a.multiple,i,!1)}},te=Cu,me=is;var V_={usingClientEntryPoint:!1,Events:[Ra,ws,Do,ee,N,Cu]},Ga={findFiberByHostInstance:qr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},W_={bundleType:Ga.bundleType,version:Ga.version,rendererPackageName:Ga.rendererPackageName,rendererConfig:Ga.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:L.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ca(n),n===null?null:n.stateNode},findFiberByHostInstance:Ga.findFiberByHostInstance||H_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var _l=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!_l.isDisabled&&_l.supportsFiber)try{q=_l.inject(W_),he=_l}catch{}}return Zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=V_,Zn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ku(i))throw Error(t(200));return z_(n,i,null,a)},Zn.createRoot=function(n,i){if(!ku(n))throw Error(t(299));var a=!1,u="",f=Qp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Uu(n,1,!1,null,null,a,!1,u,f),n[Ki]=i.current,Ta(n.nodeType===8?n.parentNode:n),new Ou(i)},Zn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ca(i),n=n===null?null:n.stateNode,n},Zn.flushSync=function(n){return is(n)},Zn.hydrate=function(n,i,a){if(!ml(i))throw Error(t(200));return gl(null,n,i,!0,a)},Zn.hydrateRoot=function(n,i,a){if(!ku(n))throw Error(t(405));var u=a!=null&&a.hydratedSources||null,f=!1,g="",R=Qp;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(g=a.identifierPrefix),a.onRecoverableError!==void 0&&(R=a.onRecoverableError)),i=Zp(i,null,n,1,a??null,f,!1,g,R),n[Ki]=i.current,Ta(n),u)for(n=0;n<u.length;n++)a=u[n],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new pl(i)},Zn.render=function(n,i,a){if(!ml(i))throw Error(t(200));return gl(null,n,i,!1,a)},Zn.unmountComponentAtNode=function(n){if(!ml(n))throw Error(t(40));return n._reactRootContainer?(is(function(){gl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ki]=null})}),!0):!1},Zn.unstable_batchedUpdates=Cu,Zn.unstable_renderSubtreeIntoContainer=function(n,i,a,u){if(!ml(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return gl(n,i,a,!1,u)},Zn.version="18.3.1-next-f1338f8080-20240426",Zn}var lm;function ex(){if(lm)return Hu.exports;lm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Hu.exports=Q_(),Hu.exports}var cm;function tx(){if(cm)return xl;cm=1;var s=ex();return xl.createRoot=s.createRoot,xl.hydrateRoot=s.hydrateRoot,xl}var nx=tx();const ix="";async function Bs(s,e="GET",t){let r;try{r=await fetch(ix+s,{method:e,headers:t?{"Content-Type":"application/json"}:void 0,body:t?JSON.stringify(t):void 0})}catch{const l=new Error("offline");throw l.offline=!0,l}const o=await r.json().catch(()=>({}));if(!r.ok){const l=o.detail,c=new Error(typeof l=="string"?l:(l==null?void 0:l.message)||"The request failed");throw c.detail=l,c.status=r.status,c}return o}const rr={wedding:()=>Bs("/api/wedding"),solve:s=>Bs("/api/solve","POST",s||{}),rsvp:s=>Bs("/api/rsvp","POST",s||{}),undo:()=>Bs("/api/undo","POST"),reset:()=>Bs("/api/reset","POST"),generate:s=>Bs("/api/generate","POST",s||{})};function rx(s){var y,E,w,b,x,_;const e=((y=s==null?void 0:s.current)==null?void 0:y.plan)??null,t=(s==null?void 0:s.units)??[],r=(s==null?void 0:s.tables)??[],o=new Map(t.map(T=>[T.id,T])),l=new Map(r.map(T=>[T.id,[]]));if(e){for(const[T,I]of Object.entries(e)){const L=o.get(T);L&&((E=l.get(I))==null||E.push(L))}for(const T of l.values())T.sort((I,L)=>I.id.localeCompare(L.id))}const c=new Map,d=[];for(const T of((w=s==null?void 0:s.constraints)==null?void 0:w.conflicts)??[]){const I=o.get(T.family_a),L=o.get(T.family_b),U=((b=I==null?void 0:I.members.find(k=>k.guest_id===T.guest_a))==null?void 0:b.name)??T.guest_a,O=((x=L==null?void 0:L.members.find(k=>k.guest_id===T.guest_b))==null?void 0:x.name)??T.guest_b,M=(e==null?void 0:e[T.family_a])??null,P=(e==null?void 0:e[T.family_b])??null,Y=!!(M&&P&&M===P),z={self:U,other:O,otherUnit:T.family_b,otherTable:P,broken:Y},Z={self:O,other:U,otherUnit:T.family_a,otherTable:M,broken:Y};c.set(T.family_a,[...c.get(T.family_a)??[],z]),c.set(T.family_b,[...c.get(T.family_b)??[],Z]),d.push({id:`${T.guest_a}-${T.guest_b}`,guestA:U,guestB:O,unitA:T.family_a,unitB:T.family_b,tableA:M,tableB:P,broken:Y})}const m=new Set,p=new Set;for(const T of d)T.tableA&&m.add(T.tableA),T.tableB&&m.add(T.tableB),T.broken&&T.tableA&&p.add(T.tableA);const v=((_=s==null?void 0:s.constraints)==null?void 0:_.seats_lost_per_wheelchair)??2,S=new Map;for(const T of r){const I=l.get(T.id)??[];let L=0,U=0,O=0,M=0,P=0,Y=0;for(const z of I)L+=z.size,U+=z.size+z.wheelchair*v,O+=z.elderly,M+=z.wheelchair,z.side==="groom"?P+=z.size:Y+=z.size;S.set(T.id,{guests:L,used:U,free:Math.max(0,T.capacity-U),elderly:O,wheelchair:M,groom:P,bride:Y,unitCount:I.length})}return{plan:e,unitsById:o,tableUnits:l,tableStats:S,conflictInfo:c,conflictPairs:d,conflictTables:m,brokenTables:p}}function sx(s){return s?`Table ${Number(s.slice(1))}`:"unseated"}function Mn(s){return s?Number(s.slice(1)):""}function ax(s,e){return s.type==="friends"?s.size===1?e?e("oneFriend"):"1 friend":e?e("friendsCount",{n:s.size}):`${s.size} friends`:e?e("familyOf",{n:s.size}):`Family of ${s.size}`}function ox(s,e,t,r,o){const l=[],c=(r==null?void 0:r.elderly_min_warmth)??70,d=Math.round(e.warmth);if(s.elderly>0&&l.push(o?o("reasonWarmElderly",{w:d,min:c}):`Warmth ${d} meets the ${c}+ elderly threshold, away from draughts.`),s.wheelchair>0){const p=(r==null?void 0:r.seats_lost_per_wheelchair)??2;l.push(o?o("reasonWheelchair",{lost:p}):`Accessible table with ${p} clearance seats reserved beside the wheelchair.`)}const m=t.get(s.id)??[];for(const p of m)if(p.broken)l.push(o?o("reasonBroken",{self:p.self,other:p.other}):`Rule broken: ${p.self} shares this table with ${p.other}.`);else if(p.otherTable){const v=o?o("tableLabel",{n:Mn(p.otherTable)}):sx(p.otherTable);l.push(o?o("reasonApart",{self:p.self,other:p.other,table:v}):`Kept apart: ${p.self} sits away from ${p.other} (${v}).`)}else l.push(o?o("reasonMustApart",{other:p.other}):`Must sit away from ${p.other}.`);return!l.length&&e.warmth>=c&&l.push(o?o("reasonWarm",{w:d}):`Comfortable warm spot (${d}) near the heaters.`),l}function lx(s,e,t){const r=s.trim().toLowerCase();if(!r||!e)return[];const o=new Set,l=r.match(/^t?0*(\d+)$/);if(l){const c=Number(l[1]);for(const d of e.tables)Number(d.id.slice(1))===c&&o.add(d.id)}if(t)for(const c of e.units){const d=t[c.id];if(d){if(c.id.toLowerCase().includes(r)){o.add(d);continue}c.members.some(m=>m.name.toLowerCase().includes(r)||m.guest_id.toLowerCase().includes(r))&&o.add(d)}}return Array.from(o)}const Ja=[[0,[78,122,158]],[.28,[139,179,189]],[.52,[238,217,172]],[.76,[240,168,66]],[1,[207,83,46]]],um=54,cx=94;function Ri(s){const e=Math.max(0,Math.min(1,(s-um)/(cx-um)));for(let t=1;t<Ja.length;t++)if(e<=Ja[t][0]){const[r,o]=Ja[t-1],[l,c]=Ja[t],d=(e-r)/(l-r),m=o.map((p,v)=>Math.round(p+(c[v]-p)*d));return`rgb(${m[0]}, ${m[1]}, ${m[2]})`}return"rgb(207, 83, 46)"}function Or(s){return s>=87?"#FFFBF5":s<=61?"#F7FBFC":"#2A1F16"}function sc(s){return s>=82?"Toasty":s>=72?"Warm":s>=64?"Mild":"Cool"}const ux=`linear-gradient(90deg, ${Ja.map(([s,e])=>`rgb(${e.join(",")}) ${Math.round(s*100)}%`).join(", ")})`,dx=[{code:"en",label:"English",native:"English"},{code:"hi",label:"Hindi",native:"हिन्दी"},{code:"kn",label:"Kannada",native:"ಕನ್ನಡ"},{code:"te",label:"Telugu",native:"తెలుగు"},{code:"ta",label:"Tamil",native:"தமிழ்"},{code:"mr",label:"Marathi",native:"मराठी"},{code:"bn",label:"Bengali",native:"বাংলা"}],vl={en:{brand:"Event Seating Studio",tagline:"Smart layout & seating planner",hallAndGuests:"Hall & guests",seatEveryone:"Seat everyone",reseatHall:"Re-seat hall",undo:"Undo",reset:"Reset",tablesCount:"{n} tables",guestsCount:"{n} guests",latePlus:"+{n} late",loading:"Setting out the floor plan…",offlineTitle:"Seating service is offline",offlineBody:"Start the backend from the backend folder with: python -m uvicorn app:app --port 8000",noValidPlan:"No valid plan",errorTitle:"Something went wrong",dismiss:"Dismiss",busySeating:"Seating everyone",busyUndo:"Undoing last change",busyReset:"Clearing plan",busyRsvp:"Fitting late guests",busyGenerate:"Generating wedding",lensAll:"All",lensWarmth:"Warmth",lensElderly:"Elderly",lensWheelchair:"Wheelchair",lensKeepApart:"Keep apart",lensOpen:"Spare seats",sightlines:"Sightlines",routes:"Routes",searchPlaceholder:"Find table or guest…",invited:"Invited",groups:"Groups",status:"Status",unseated:"Unseated",seated:"Seated",spareSeats:"Spare seats",rules:"Rules",allMet:"All met",brokenRules:"{n} broken",tabOverview:"Overview",tabTable:"Table",tabRsvp:"Late RSVP",readyTitle:"Ready to seat the hall",readyDesc:"{attending} guests across {groups} families and friend groups are waiting for tables in the {hall}.",readyRules:"Elderly guests need warmth {min}+, wheelchair users receive accessible tables with clearance room, and conflicting relatives stay apart.",switchHallBtn:"Switch hall or generate another wedding",warmthByGroup:"Warmth by group",elderlyMinLine:"line = {min} elderly min",lblElderly:"Elderly",lblWheelchair:"Wheelchair",lblEveryone:"Everyone",lblGroomSide:"Groom side",lblBrideSide:"Bride side",tablesInUse:"{used} of {total} tables in use",loadedSaved:"Loaded saved plan",solvedIn:"Solved in {s}s",optimal:"(optimal)",currentPlan:"Current plan",keepApartPairs:"Keep-apart pairs",trackedCount:"{n} tracked",sameTable:"same table!",apartFrom:"apart from",showArc:"Show arc",hideArc:"Hide arc",familiesCount:"{n} families",friendsGroupsCount:"{n} friend groups",elderlyCount:"{n} elderly",wheelchairCount:"{n} wheelchair",selectTableTitle:"Select a table",selectTableDesc:"Click any round table on the floor plan to see who sits there, check spare seats, and read why each group was placed there.",tableLabel:"Table {n}",warmthSuffix:"{w} warmth",accessible:"Accessible",wcAccessible:"Wheelchair accessible",guestsStat:"{n} guests",clearanceStat:"+ {n} clearance",freeStat:"{n} free",noOneSeated:"No one is currently seated at this table.",groom:"Groom",bride:"Bride",viewOther:"View {name} ({table})",familyOf:"Family of {n}",friendsCount:"{n} friends",oneFriend:"1 friend",elderlyTag:"elderly",wheelchairTag:"wheelchair",reasonWarmElderly:"Warmth {w} meets the {min}+ elderly threshold, away from draughts.",reasonWheelchair:"Accessible table with {lost} clearance seats reserved beside the wheelchair.",reasonBroken:"Rule broken: {self} shares this table with {other}.",reasonApart:"Kept apart: {self} sits away from {other} ({table}).",reasonMustApart:"Must sit away from {other}.",reasonWarm:"Comfortable warm spot ({w}) near the heaters.",rsvpTitle:"Seat a late RSVP",rsvpDesc:"Everyone else stays put while the solver moves as few groups as possible to fit the newcomers.",groupType:"Group type",family:"Family",friends:"Friends",side:"Side",people:"People",findSeatsRsvp:"Find seats for late guests",preparedRsvp:"Prepared demo RSVP",seatFirstHint:"Seat everyone first before adding late guests.",seatingSlip:"Seating slip",nobodyMoved:"Nobody moved",groupsMoved:"{n} groups moved",oneGroupMoved:"1 group moved",placedAt:"New group ({size}, {side}) placed at",couldNotSeat:"Could not seat",noValidTable:"No valid table available",options:"Options",warmthDelta:"{d} warmth",provenMin:"Proven minimum number of moves.",timeLimitMin:"Time limit reached before minimum moves could be proven.",modalTitle:"Configure hall & wedding",modalDesc:"Choose any number of tables, seats per table, hall dimensions, and guest count. Generates a fresh guest list and clears the current plan.",hallLayout:"Hall layout",hallMandap:"Mandap Hall (front-centre mandap, configurable tables)",hallCourtyard:"Courtyard Hall (classic 50 tables, dance floor)",tablesRange:"Tables (4–100)",chairsRange:"Chairs per table (4–12)",arrangement:"Table arrangement",fanArcs:"Fan-shaped arcs",organizedRows:"Organized rows",hallWidth:"Hall width (m, optional)",hallDepth:"Hall depth (m, optional)",autoFit:"Auto-fit",guestsMax:"Guests (max {max})",auto:"Auto",seedNum:"Seed number",random:"Random",cancel:"Cancel",generateWedding:"Generate wedding",warmToasty:"Toasty",warmWarm:"Warm",warmMild:"Mild",warmCool:"Cool",cooler:"Cooler",warmer:"Warmer",mandap:"MANDAP",stage:"STAGE",stageRamp:"STAGE RAMP",mainEntrance:"MAIN ENTRANCE",exit:"EXIT",washrooms:"WASHROOMS →",accessibleWc:"Accessible WC · 12 m",mainWalkway:"MAIN WALKWAY",openSide:"open side · cool breeze",openVerandah:"open verandah",frontOfHall:"FRONT OF HALL",buffet1:"Main Buffet & Chaat",buffet1Sub:"Hot mains · Starters · Salads",buffet2:"Live Counters & Sweets",buffet2Sub:"Tandoor · Chai · Mithai",hoverIdleMandap:"Mandap is at front-centre (y = {y} m, not hall centre {cy} m). Hover or click any table to inspect guests & sightline.",hoverIdle:"Hover any table for a quick glance, or click to inspect guests and placement reasons.",keptApartPill:"kept apart",legendMandap:"Mandap",legendClearance:"Clearance",legendRoute:"Accessible route",legendExit:"Exit",legendHeater:"Heater",legendOpen:"Open side",doorBridal:"Bridal / VIP Door",doorGroom:"Groom / VIP Door",doorKitchen:"Kitchen Service",danceFloor:"Dance floor",arcLabel:"Arc {n}",rowLabel:"Row {n}",wingLeft:"Left",wingRight:"Right",viewPlan:"Floor plan",viewDashboard:"Dashboard",dashTitle:"Wedding seating dashboard",dashSubtitle:"Live breakdown of guests, warmth comfort, accessibility, and table utilization.",kpiTotalGuests:"Total guests",kpiSeatUtil:"Seat utilization",kpiElderlyWarmth:"Elderly warmth",kpiRulesHealth:"Rules status",kpiAboveMin:"+{d} above min",kpiNeedsReview:"Check seating",kpiAwaitingPlan:"Awaiting plan",sideSplitTitle:"Groom & bride split",familiesVsFriends:"Families vs friends",warmthZonesTitle:"Hall warmth zones",careReadinessTitle:"Special care & safety",tableDirTitle:"Table directory",filterOccupied:"Occupied",filterEmpty:"Empty",sortTable:"Table #",sortWarmth:"Warmest first",sortSeats:"Most full",colTable:"Table",colZone:"Zone",colWarmth:"Warmth",colOccupancy:"Occupancy",colFlags:"Flags",colGroups:"Groups",dashEmptyNote:"Run the solver to assign every family and unlock warmth & occupancy scores.",clearanceReserved:"{n} clearance seats reserved",allElderlyWarm:"All elderly in warm seats",allWcAccessible:"All wheelchair users accessible",amenitiesSummary:"1 entrance · 4 exits · {h} heaters · {b} buffets",tablesUnit:"{n} tables",ofTotalSeats:"{used} of {total} seats",freeAfterClearance:"{n} free"},hi:{brand:"इवेंट सीटिंग स्टूडियो",tagline:"स्मार्ट बैठक योजना",hallAndGuests:"हॉल और मेहमान",seatEveryone:"सभी को बिठाएँ",reseatHall:"फिर से बिठाएँ",undo:"पूर्ववत",reset:"रीसेट",tablesCount:"{n} मेज़ें",guestsCount:"{n} मेहमान",latePlus:"+{n} देर से",loading:"हॉल का नक्शा तैयार हो रहा है…",offlineTitle:"सीटिंग सेवा बंद है",offlineBody:"backend फ़ोल्डर से चलाएँ: python -m uvicorn app:app --port 8000",noValidPlan:"मान्य योजना नहीं मिली",errorTitle:"कुछ गड़बड़ हुई",dismiss:"बंद करें",busySeating:"सभी मेहमानों को बिठाया जा रहा है",busyUndo:"पिछला बदलाव हटाया जा रहा है",busyReset:"योजना साफ की जा रही है",busyRsvp:"देर से आए मेहमानों की जगह खोजी जा रही है",busyGenerate:"नई शादी तैयार हो रही है",lensAll:"सभी",lensWarmth:"गर्माहट",lensElderly:"बुज़ुर्ग",lensWheelchair:"व्हीलचेयर",lensKeepApart:"अलग रखें",lensOpen:"खाली सीटें",sightlines:"दृष्टि रेखा",routes:"रास्ते",searchPlaceholder:"मेज़ या मेहमान खोजें…",invited:"आमंत्रित",groups:"समूह",status:"स्थिति",unseated:"अव्यवस्थित",seated:"बैठे हुए",spareSeats:"खाली सीटें",rules:"नियम",allMet:"सभी पूरे",brokenRules:"{n} टूटे",tabOverview:"सारांश",tabTable:"मेज़",tabRsvp:"देर से RSVP",readyTitle:"मेहमानों को बिठाने के लिए तैयार",readyDesc:"{hall} में {groups} परिवारों और मित्र समूहों के {attending} मेहमान अपनी मेज़ की प्रतीक्षा कर रहे हैं।",readyRules:"बुज़ुर्ग मेहमानों को {min}+ गर्माहट, व्हीलचेयर उपयोगकर्ताओं को सुगम मेज़ें, और असहमत रिश्तेदारों को अलग-अलग मेज़ें मिलती हैं।",switchHallBtn:"हॉल बदलें या नई शादी बनाएँ",warmthByGroup:"समूह अनुसार गर्माहट",elderlyMinLine:"रेखा = {min} न्यूनतम",lblElderly:"बुज़ुर्ग",lblWheelchair:"व्हीलचेयर",lblEveryone:"सभी",lblGroomSide:"वर पक्ष",lblBrideSide:"वधू पक्ष",tablesInUse:"{total} में से {used} मेज़ें उपयोग में",loadedSaved:"सहेजी गई योजना लोड हुई",solvedIn:"{s} सेकंड में हल",optimal:"(सर्वोत्तम)",currentPlan:"वर्तमान योजना",keepApartPairs:"अलग रखे गए जोड़े",trackedCount:"{n} ट्रैक किए गए",sameTable:"एक ही मेज़!",apartFrom:"से अलग",showArc:"रेखा दिखाएँ",hideArc:"रेखा छुपाएँ",familiesCount:"{n} परिवार",friendsGroupsCount:"{n} मित्र समूह",elderlyCount:"{n} बुज़ुर्ग",wheelchairCount:"{n} व्हीलचेयर",selectTableTitle:"कोई मेज़ चुनें",selectTableDesc:"बैठे मेहमान, खाली सीटें और स्थान चुनने का कारण देखने के लिए नक्शे पर किसी भी गोल मेज़ पर क्लिक करें।",tableLabel:"मेज़ {n}",warmthSuffix:"{w} गर्माहट",accessible:"सुगम",wcAccessible:"व्हीलचेयर सुगम",guestsStat:"{n} मेहमान",clearanceStat:"+ {n} खाली जगह",freeStat:"{n} खाली",noOneSeated:"इस मेज़ पर अभी कोई नहीं बैठा है।",groom:"वर पक्ष",bride:"वधू पक्ष",viewOther:"{name} देखें ({table})",familyOf:"{n} का परिवार",friendsCount:"{n} दोस्त",oneFriend:"1 दोस्त",elderlyTag:"बुज़ुर्ग",wheelchairTag:"व्हीलचेयर",reasonWarmElderly:"गर्माहट {w} बुज़ुर्गों के न्यूनतम स्तर ({min}+) को पूरा करती है।",reasonWheelchair:"सुगम मेज़, व्हीलचेयर के लिए {lost} अतिरिक्त सीटें आरक्षित।",reasonBroken:"नियम टूटा: {self} और {other} एक ही मेज़ पर हैं।",reasonApart:"अलग रखा गया: {self}, {other} ({table}) से दूर बैठे हैं।",reasonMustApart:"{other} से अलग बिठाना ज़रूरी है।",reasonWarm:"हीटर के पास आरामदायक गर्म स्थान ({w})।",rsvpTitle:"देर से आए RSVP को बिठाएँ",rsvpDesc:"बाकी सभी को अपनी जगह पर रखते हुए कम से कम समूहों को हिलाकर नए मेहमानों को जगह दी जाती है।",groupType:"समूह प्रकार",family:"परिवार",friends:"दोस्त",side:"पक्ष",people:"लोग",findSeatsRsvp:"नए मेहमानों के लिए जगह खोजें",preparedRsvp:"तैयार डेमो RSVP",seatFirstHint:"देर से आए मेहमान जोड़ने से पहले सभी को बिठाएँ।",seatingSlip:"बैठक पर्ची",nobodyMoved:"कोई नहीं हिला",groupsMoved:"{n} समूह बदले गए",oneGroupMoved:"1 समूह बदला गया",placedAt:"नया समूह ({size}, {side}) बैठाया गया:",couldNotSeat:"जगह नहीं मिल सकी",noValidTable:"कोई मान्य मेज़ उपलब्ध नहीं",options:"उपाय",warmthDelta:"{d} गर्माहट",provenMin:"सबसे कम बदलाव सिद्ध हुए।",timeLimitMin:"समय सीमा समाप्त होने से पहले न्यूनतम बदलाव सिद्ध नहीं हो सका।",modalTitle:"हॉल और शादी सेट करें",modalDesc:"मेज़ों की संख्या, प्रति मेज़ कुर्सियाँ, हॉल का आकार और मेहमानों की संख्या चुनें।",hallLayout:"हॉल लेआउट",hallMandap:"मंडप हॉल (सामने केंद्र में मंडप, मनचाही मेज़ें)",hallCourtyard:"कोर्टयार्ड हॉल (50 मेज़ें, डांस फ़्लोर)",tablesRange:"मेज़ें (4–100)",chairsRange:"प्रति मेज़ कुर्सियाँ (4–12)",arrangement:"मेज़ों की व्यवस्था",fanArcs:"पंखाकार (आर्क)",organizedRows:"सीधी कतारें",hallWidth:"चौड़ाई (मी, वैकल्पिक)",hallDepth:"गहराई (मी, वैकल्पिक)",autoFit:"स्वचालित",guestsMax:"मेहमान (अधिकतम {max})",auto:"स्वचालित",seedNum:"सीड संख्या",random:"रैंडम",cancel:"रद्द करें",generateWedding:"शादी बनाएँ",warmToasty:"खूब गर्म",warmWarm:"गर्म",warmMild:"सामान्य",warmCool:"ठंडा",cooler:"ठंडा",warmer:"गर्म",mandap:"मंडप",stage:"मंच",stageRamp:"मंच रैंप",mainEntrance:"मुख्य प्रवेश",exit:"निकास",washrooms:"शौचालय →",accessibleWc:"सुगम शौचालय · 12 मी",mainWalkway:"मुख्य मार्ग",openSide:"खुली तरफ़ · ठंडी हवा",openVerandah:"खुला बरामदा",frontOfHall:"हॉल का अगला हिस्सा",buffet1:"मुख्य बुफ़े और चाट",buffet1Sub:"गरम भोजन · स्टार्टर · सलाद",buffet2:"लाइव काउंटर और मिठाई",buffet2Sub:"तंदूर · चाय · मिठाई",hoverIdleMandap:"मंडप सामने केंद्र में है (y = {y} मी, बीच में नहीं {cy} मी)। किसी भी मेज़ पर क्लिक करें।",hoverIdle:"झलक देखने के लिए मेज़ पर माउस ले जाएँ या क्लिक करें।",keptApartPill:"अलग रखें",legendMandap:"मंडप",legendClearance:"खाली जगह",legendRoute:"सुगम मार्ग",legendExit:"निकास",legendHeater:"हीटर",legendOpen:"खुली तरफ़",doorBridal:"वधू / VIP द्वार",doorGroom:"वर / VIP द्वार",doorKitchen:"रसोई सेवा",danceFloor:"डांस फ़्लोर",arcLabel:"आर्क {n}",rowLabel:"कतार {n}",wingLeft:"बायाँ",wingRight:"दायाँ",viewPlan:"फ़्लोर प्लान",viewDashboard:"डैशबोर्ड",dashTitle:"शादी बैठक डैशबोर्ड",dashSubtitle:"मेहमान, गर्माहट, सुगमता और मेज़ उपयोग का लाइव विवरण।",kpiTotalGuests:"कुल मेहमान",kpiSeatUtil:"सीट उपयोग",kpiElderlyWarmth:"बुज़ुर्ग गर्माहट",kpiRulesHealth:"नियम स्थिति",kpiAboveMin:"न्यूनतम से +{d}",kpiAwaitingPlan:"योजना प्रतीक्षित",sideSplitTitle:"वर व वधू पक्ष",familiesVsFriends:"परिवार बनाम दोस्त",warmthZonesTitle:"हॉल गर्माहट क्षेत्र",careReadinessTitle:"विशेष सुविधा व सुरक्षा",tableDirTitle:"मेज़ सूची",filterOccupied:"भरी हुई",filterEmpty:"खाली",sortTable:"मेज़ सं.",sortWarmth:"अधिक गर्म",sortSeats:"अधिक भरी",colTable:"मेज़",colZone:"क्षेत्र",colWarmth:"गर्माहट",colOccupancy:"भराव",colFlags:"चिह्न",colGroups:"समूह",dashEmptyNote:"सभी परिवारों को बिठाने और पूरा विश्लेषण देखने के लिए सॉल्वर चलाएँ।"},kn:{brand:"ಕಾರ್ಯಕ್ರಮ ಆಸನ ಸ್ಟುಡಿಯೋ",tagline:"ಸ್ಮಾರ್ಟ್ ಆಸನ ಯೋಜನೆ",hallAndGuests:"ಹಾಲ್ ಮತ್ತು ಅತಿಥಿಗಳು",seatEveryone:"ಎಲ್ಲರನ್ನೂ ಕೂರಿಸಿ",reseatHall:"ಮತ್ತೆ ಕೂರಿಸಿ",undo:"ಹಿಂತಿರುಗಿಸಿ",reset:"ಮರುಹೊಂದಿಸಿ",tablesCount:"{n} ಮೇಜುಗಳು",guestsCount:"{n} ಅತಿಥಿಗಳು",latePlus:"+{n} ತಡ",loading:"ವಿನ್ಯಾಸ ಸಿದ್ಧವಾಗುತ್ತಿದೆ…",offlineTitle:"ಸೇವೆ ಲಭ್ಯವಿಲ್ಲ",offlineBody:"backend ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ರನ್ ಮಾಡಿ: python -m uvicorn app:app --port 8000",noValidPlan:"ಸರಿಯಾದ ಯೋಜನೆ ಸಿಗಲಿಲ್ಲ",errorTitle:"ಏನೋ ತಪ್ಪಾಗಿದೆ",dismiss:"ಮುಚ್ಚಿ",busySeating:"ಎಲ್ಲರನ್ನೂ ಕೂರಿಸಲಾಗುತ್ತಿದೆ",busyUndo:"ಹಿಂದಿನ ಬದಲಾವಣೆ ರದ್ದು",busyReset:"ಯೋಜನೆ ತೆರವುಗೊಳಿಸಲಾಗುತ್ತಿದೆ",busyRsvp:"ತಡವಾಗಿ ಬಂದ ಅತಿಥಿಗಳಿಗೆ ಸ್ಥಳ",busyGenerate:"ಹೊಸ ಮದುವೆ ರಚನೆ",lensAll:"ಎಲ್ಲಾ",lensWarmth:"ಉಷ್ಣತೆ",lensElderly:"ಹಿರಿಯರು",lensWheelchair:"ವೀಲ್‌ಚೇರ್",lensKeepApart:"ಬೇರೆ ಇಡಿ",lensOpen:"ಖಾಲಿ ಸೀಟು",sightlines:"ದೃಷ್ಟಿರೇಖೆ",routes:"ಮಾರ್ಗಗಳು",searchPlaceholder:"ಮೇಜು / ಅತಿಥಿ ಹುಡುಕಿ…",invited:"ಆಹ್ವಾನಿತರು",groups:"ಗುಂಪುಗಳು",status:"ಸ್ಥಿತಿ",unseated:"ಕೂತಿಲ್ಲ",seated:"ಕೂತವರು",spareSeats:"ಖಾಲಿ ಸೀಟು",rules:"ನಿಯಮಗಳು",allMet:"ಎಲ್ಲಾ ಸರಿ",brokenRules:"{n} ಉಲ್ಲಂಘನೆ",tabOverview:"ಸಾರಾಂಶ",tabTable:"ಮೇಜು",tabRsvp:"ತಡ RSVP",readyTitle:"ಕೂರಿಸಲು ಸಿದ್ಧ",readyDesc:"{hall} ನಲ್ಲಿ {groups} ಗುಂಪುಗಳ {attending} ಅತಿಥಿಗಳು ಕಾಯುತ್ತಿದ್ದಾರೆ.",readyRules:"ಹಿರಿಯರಿಗೆ {min}+ ಉಷ್ಣತೆ, ವೀಲ್‌ಚೇರ್‌ಗೆ ಸುಗಮ ಮೇಜು, ವಿರೋಧಿಗಳಿಗೆ ಬೇರೆ ಮೇಜು.",switchHallBtn:"ಹಾಲ್ ಬದಲಿಸಿ / ಹೊಸ ಮದುವೆ",warmthByGroup:"ಗುಂಪಿನ ಉಷ್ಣತೆ",elderlyMinLine:"ಗೆರೆ = {min} ಕನಿಷ್ಠ",lblElderly:"ಹಿರಿಯರು",lblWheelchair:"ವೀಲ್‌ಚೇರ್",lblEveryone:"ಎಲ್ಲರೂ",lblGroomSide:"ವರನ ಕಡೆ",lblBrideSide:"ವಧುವಿನ ಕಡೆ",tablesInUse:"{total} ರಲ್ಲಿ {used} ಮೇಜುಗಳು",loadedSaved:"ಉಳಿಸಿದ ಯೋಜನೆ ಲೋಡ್ ಆಗಿದೆ",solvedIn:"{s} ಸೆ. ನಲ್ಲಿ ಪೂರ್ಣ",optimal:"(ಅತ್ಯುತ್ತಮ)",currentPlan:"ಪ್ರಸ್ತುತ ಯೋಜನೆ",keepApartPairs:"ಬೇರೆ ಇಟ್ಟ ಜೋಡಿಗಳು",trackedCount:"{n} ಜೋಡಿ",sameTable:"ಒಂದೇ ಮೇಜು!",apartFrom:"ರಿಂದ ಬೇರೆ",showArc:"ರೇಖೆ ತೋರಿಸಿ",hideArc:"ಮರೆಮಾಡಿ",familiesCount:"{n} ಕುಟುಂಬ",friendsGroupsCount:"{n} ಸ್ನೇಹಿತರ ಗುಂಪು",elderlyCount:"{n} ಹಿರಿಯರು",wheelchairCount:"{n} ವೀಲ್‌ಚೇರ್",selectTableTitle:"ಮೇಜನ್ನು ಆಯ್ಕೆಮಾಡಿ",selectTableDesc:"ವಿವರ ನೋಡಲು ನಕ್ಷೆಯಲ್ಲಿ ಯಾವುದೇ ಮೇಜನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.",tableLabel:"ಮೇಜು {n}",warmthSuffix:"{w} ಉಷ್ಣತೆ",accessible:"ಸುಗಮ",wcAccessible:"ವೀಲ್‌ಚೇರ್ ಸುಗಮ",guestsStat:"{n} ಅತಿಥಿಗಳು",clearanceStat:"+ {n} ಸ್ಥಳ",freeStat:"{n} ಖಾಲಿ",noOneSeated:"ಈ ಮೇಜಿನಲ್ಲಿ ಯಾರೂ ಕೂತಿಲ್ಲ.",groom:"ವರ",bride:"ವಧು",viewOther:"{name} ನೋಡಿ ({table})",familyOf:"{n} ಕುಟುಂಬ",friendsCount:"{n} ಸ್ನೇಹಿತರು",oneFriend:"1 ಸ್ನೇಹಿತ",elderlyTag:"ಹಿರಿಯ",wheelchairTag:"ವೀಲ್‌ಚೇರ್",reasonWarmElderly:"ಉಷ್ಣತೆ {w} ಹಿರಿಯರ ಕನಿಷ್ಠ ({min}+) ಮಟ್ಟದಲ್ಲಿದೆ.",reasonWheelchair:"ವೀಲ್‌ಚೇರ್‌ಗೆ {lost} ಹೆಚ್ಚುವರಿ ಸ್ಥಳ ಮೀಸಲಿದೆ.",reasonBroken:"ನಿಯಮ ಮುರಿದಿದೆ: {self} ಮತ್ತು {other} ಒಂದೇ ಮೇಜಿನಲ್ಲಿ.",reasonApart:"ಬೇರೆ ಇಡಲಾಗಿದೆ: {self}, {other} ({table}) ರಿಂದ ದೂರ.",reasonMustApart:"{other} ರಿಂದ ದೂರ ಕೂರಬೇಕು.",reasonWarm:"ಹೀಟರ್ ಹತ್ತಿರ ಬೆಚ್ಚಗಿನ ಸ್ಥಳ ({w}).",rsvpTitle:"ತಡವಾಗಿ ಬಂದ RSVP",rsvpDesc:"ಕನಿಷ್ಠ ಬದಲಾವಣೆಯೊಂದಿಗೆ ಹೊಸ ಅತಿಥಿಗಳಿಗೆ ಸ್ಥಳ ನೀಡಲಾಗುತ್ತದೆ.",groupType:"ಗುಂಪು",family:"ಕುಟುಂಬ",friends:"ಸ್ನೇಹಿತರು",side:"ಕಡೆ",people:"ಜನರು",findSeatsRsvp:"ಸ್ಥಳ ಹುಡುಕಿ",preparedRsvp:"ಸಿದ್ಧ ಡೆಮೊ RSVP",seatFirstHint:"ಮೊದಲು ಎಲ್ಲರನ್ನೂ ಕೂರಿಸಿ.",seatingSlip:"ಆಸನ ಚೀಟಿ",nobodyMoved:"ಯಾರೂ ಬದಲಾಗಿಲ್ಲ",groupsMoved:"{n} ಗುಂಪು ಬದಲಾವಣೆ",oneGroupMoved:"1 ಗುಂಪು ಬದಲಾವಣೆ",placedAt:"ಹೊಸ ಗುಂಪು ({size}, {side}) ಇಲ್ಲಿ ಕೂತಿದೆ:",couldNotSeat:"ಸ್ಥಳ ಸಿಗಲಿಲ್ಲ",noValidTable:"ಸರಿಯಾದ ಮೇಜು ಇಲ್ಲ",options:"ಪರಿಹಾರಗಳು",warmthDelta:"{d} ಉಷ್ಣತೆ",provenMin:"ಕನಿಷ್ಠ ಬದಲಾವಣೆ ಸಾಬೀತಾಗಿದೆ.",timeLimitMin:"ಸಮಯ ಮೀರಿದೆ.",modalTitle:"ಹಾಲ್ ಮತ್ತು ಮದುವೆ ಸೆಟ್ಟಿಂಗ್",modalDesc:"ಮೇಜುಗಳ ಸಂಖ್ಯೆ, ಕುರ್ಚಿಗಳು, ಗಾತ್ರ ಮತ್ತು ಅತಿಥಿಗಳ ಸಂಖ್ಯೆ ಆಯ್ಕೆಮಾಡಿ.",hallLayout:"ಹಾಲ್ ವಿನ್ಯಾಸ",hallMandap:"ಮಂಟಪ ಹಾಲ್ (ಮುಂಭಾಗದಲ್ಲಿ ಮಂಟಪ)",hallCourtyard:"ಕೋರ್ಟ್‌ಯಾರ್ಡ್ ಹಾಲ್ (50 ಮೇಜು)",tablesRange:"ಮೇಜುಗಳು (4–100)",chairsRange:"ಪ್ರತಿ ಮೇಜಿನ ಕುರ್ಚಿ (4–12)",arrangement:"ಮೇಜು ಜೋಡಣೆ",fanArcs:"ಫ್ಯಾನ್ ಆಕಾರ",organizedRows:"ಸಾಲುಗಳು",hallWidth:"ಅಗಲ (ಮೀ, ಐಚ್ಛಿಕ)",hallDepth:"ಆಳ (ಮೀ, ಐಚ್ಛಿಕ)",autoFit:"ಸ್ವಯಂ",guestsMax:"ಅತಿಥಿಗಳು (ಗರಿಷ್ಠ {max})",auto:"ಸ್ವಯಂ",seedNum:"ಸೀಡ್ ಸಂಖ್ಯೆ",random:"ರಾಂಡಮ್",cancel:"ರದ್ದು",generateWedding:"ರಚಿಸಿ",warmToasty:"ತುಂಬಾ ಬೆಚ್ಚಗೆ",warmWarm:"ಬೆಚ್ಚಗೆ",warmMild:"ಮಧ್ಯಮ",warmCool:"ತಂಪು",cooler:"ತಂಪು",warmer:"ಬೆಚ್ಚಗೆ",mandap:"ಮಂಟಪ",stage:"ವೇದಿಕೆ",stageRamp:"ವೇದಿಕೆ ರಾಂಪ್",mainEntrance:"ಮುಖ್ಯ ಪ್ರವೇಶ",exit:"ನಿರ್ಗಮನ",washrooms:"ಶೌಚಾಲಯ →",accessibleWc:"ಸುಗಮ WC · 12 ಮೀ",mainWalkway:"ಮುಖ್ಯ ದಾರಿ",openSide:"ತೆರೆದ ಬದಿ · ತಂಪು ಗಾಳಿ",openVerandah:"ತೆರೆದ ವರಾಂಡ",frontOfHall:"ಹಾಲ್ ಮುಂಭಾಗ",buffet1:"ಮುಖ್ಯ ಬಫೆ & ಚಾಟ್",buffet1Sub:"ಊಟ · ಸ್ಟಾರ್ಟರ್ · ಸಲಾಡ್",buffet2:"ಲೈವ್ ಕೌಂಟರ್ & ಸಿಹಿ",buffet2Sub:"ತಂದೂರ್ · ಚಹಾ · ಸಿಹಿತಿಂಡಿ",hoverIdleMandap:"ಮಂಟಪ ಮುಂಭಾಗದಲ್ಲಿದೆ (y = {y} ಮೀ, ಮಧ್ಯದಲ್ಲಿಲ್ಲ {cy} ಮೀ).",hoverIdle:"ವಿವರಕ್ಕಾಗಿ ಮೇಜನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.",keptApartPill:"ಬೇರೆ ಇಟ್ಟಿದೆ",legendMandap:"ಮಂಟಪ",legendClearance:"ಖಾಲಿ ಸ್ಥಳ",legendRoute:"ಸುಗಮ ಮಾರ್ಗ",legendExit:"ನಿರ್ಗಮನ",legendHeater:"ಹೀಟರ್",legendOpen:"ತೆರೆದ ಬದಿ",doorBridal:"ವಧು / VIP ಬಾಗಿಲು",doorGroom:"ವರ / VIP ಬಾಗಿಲು",doorKitchen:"ಅಡುಗೆ ದಾರಿ",danceFloor:"ನೃತ್ಯ ವೇದಿಕೆ",arcLabel:"ಆರ್ಕ್ {n}",rowLabel:"ಸಾಲು {n}",wingLeft:"ಎಡ",wingRight:"ಬಲ",viewPlan:"ನಕ್ಷೆ",viewDashboard:"ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",dashTitle:"ಮದುವೆ ಆಸನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",dashSubtitle:"ಅತಿಥಿಗಳು, ಉಷ್ಣತೆ ಮತ್ತು ಮೇಜು ಬಳಕೆಯ ಲೈವ್ ವಿವರ."},te:{brand:"ఈవెంట్ సీటింగ్ స్టూడియో",tagline:"స్మార్ట్ సీటింగ్ ప్లానర్",hallAndGuests:"హాల్ & అతిథులు",seatEveryone:"అందరినీ కూర్చోబెట్టు",reseatHall:"మళ్ళీ సర్దు",undo:"రద్దు చేయి",reset:"రీసెట్",tablesCount:"{n} టేబుళ్లు",guestsCount:"{n} అతిథులు",latePlus:"+{n} ఆలస్యం",loading:"ఫ్లోర్ ప్లాన్ సిద్ధమవుతోంది…",offlineTitle:"సేవ అందుబాటులో లేదు",offlineBody:"backend ఫోల్డర్‌లో రన్ చేయండి: python -m uvicorn app:app --port 8000",noValidPlan:"సరైన ప్లాన్ లేదు",errorTitle:"ఏదో తప్పు జరిగింది",dismiss:"మూసివేయి",busySeating:"అందరినీ కూర్చోబెడుతున్నాం",busyUndo:"చివరి మార్పు రద్దు",busyReset:"ప్లాన్ క్లియర్ అవుతోంది",busyRsvp:"ఆలస్యంగా వచ్చిన వారికి సీటు",busyGenerate:"కొత్త పెళ్లి తయారీ",lensAll:"అన్నీ",lensWarmth:"వెచ్చదనం",lensElderly:"పెద్దలు",lensWheelchair:"వీల్‌చైర్",lensKeepApart:"దూరంగా ఉంచు",lensOpen:"ఖాళీ సీట్లు",sightlines:"దృష్టిరేఖలు",routes:"మార్గాలు",searchPlaceholder:"టేబుల్ / అతిథి వెతుకు…",invited:"ఆహ్వానితులు",groups:"గుంపులు",status:"స్థితి",unseated:"కూర్చోలేదు",seated:"కూర్చున్నారు",spareSeats:"ఖాళీ సీట్లు",rules:"నియమాలు",allMet:"అన్నీ సరైనవి",brokenRules:"{n} విరిగాయి",tabOverview:"సారాంశం",tabTable:"టేబుల్",tabRsvp:"లేట్ RSVP",readyTitle:"కూర్చోబెట్టడానికి సిద్ధం",readyDesc:"{hall} లో {groups} గుంపుల {attending} అతిథులు వేచి ఉన్నారు.",readyRules:"పెద్దలకు {min}+ వెచ్చదనం, వీల్‌చైర్‌కు అనుకూలమైన టేబుళ్లు, విబేధాలు ఉన్నవారికి వేరే టేబుళ్లు.",switchHallBtn:"హాల్ మార్చు / కొత్త పెళ్లి",warmthByGroup:"గ్రూప్ వారీగా వెచ్చదనం",elderlyMinLine:"లైన్ = {min} కనీసం",lblElderly:"పెద్దలు",lblWheelchair:"వీల్‌చైర్",lblEveryone:"అందరూ",lblGroomSide:"వరుడి వైపు",lblBrideSide:"వధువు వైపు",tablesInUse:"{total} లో {used} టేబుళ్లు",loadedSaved:"సేవ్ చేసిన ప్లాన్ లోడ్ అయింది",solvedIn:"{s} సె. లో పరిష్కారం",optimal:"(ఉత్తమం)",currentPlan:"ప్రస్తుత ప్లాన్",keepApartPairs:"దూరంగా ఉంచిన జంటలు",trackedCount:"{n} ట్రాక్",sameTable:"ఒకే టేబుల్!",apartFrom:"నుండి దూరంగా",showArc:"రేఖ చూపు",hideArc:"దాచు",familiesCount:"{n} కుటుంబాలు",friendsGroupsCount:"{n} స్నేహితుల గుంపులు",elderlyCount:"{n} పెద్దలు",wheelchairCount:"{n} వీల్‌చైర్",selectTableTitle:"టేబుల్ ఎంచుకోండి",selectTableDesc:"వివరాలు చూడటానికి మ్యాప్‌లో ఏదైనా టేబుల్‌పై క్లిక్ చేయండి.",tableLabel:"టేబుల్ {n}",warmthSuffix:"{w} వెచ్చదనం",accessible:"అనుకూలం",wcAccessible:"వీల్‌చైర్ అనుకూలం",guestsStat:"{n} అతిథులు",clearanceStat:"+ {n} ఖాళీ స్థలం",freeStat:"{n} ఖాళీ",noOneSeated:"ఈ టేబుల్ వద్ద ఎవరూ కూర్చోలేదు.",groom:"వరుడు",bride:"వధువు",viewOther:"{name} చూడు ({table})",familyOf:"{n} కుటుంబం",friendsCount:"{n} స్నేహితులు",oneFriend:"1 స్నేహితుడు",elderlyTag:"పెద్దలు",wheelchairTag:"వీల్‌చైర్",reasonWarmElderly:"వెచ్చదనం {w} పెద్దల కనీస ({min}+) స్థాయిని చేరింది.",reasonWheelchair:"వీల్‌చైర్ కోసం {lost} సీట్లు రిజర్వ్.",reasonBroken:"నియమం విరిగింది: {self}, {other} ఒకే టేబుల్.",reasonApart:"దూరంగా: {self}, {other} ({table}) నుండి వేరు.",reasonMustApart:"{other} నుండి దూరంగా కూర్చోవాలి.",reasonWarm:"హీటర్ దగ్గర వెచ్చని స్థలం ({w}).",rsvpTitle:"లేట్ RSVP సీటింగ్",rsvpDesc:"మిగిలిన వారిని కదపకుండా తక్కువ మార్పులతో కొత్త అతిథులకు సీటు.",groupType:"గుంపు రకం",family:"కుటుంబం",friends:"స్నేహితులు",side:"వైపు",people:"మంది",findSeatsRsvp:"సీట్లు వెతుకు",preparedRsvp:"డెమో RSVP",seatFirstHint:"ముందు అందరినీ కూర్చోబెట్టండి.",seatingSlip:"సీటింగ్ స్లిప్",nobodyMoved:"ఎవరూ మారలేదు",groupsMoved:"{n} గుంపులు మారాయి",oneGroupMoved:"1 గుంపు మారింది",placedAt:"కొత్త గుంపు ({size}, {side}) సీటు:",couldNotSeat:"సీటు దొరకలేదు",noValidTable:"సరైన టేబుల్ లేదు",options:"మార్గాలు",warmthDelta:"{d} వెచ్చదనం",provenMin:"అత్యల్ప మార్పులు నిర్ధారించబడ్డాయి.",timeLimitMin:"సమయం ముగిసింది.",modalTitle:"హాల్ & పెళ్లి సెట్టింగ్స్",modalDesc:"టేబుళ్ల సంఖ్య, కుర్చీలు, హాల్ పరిమాణం, అతిథుల సంఖ్య ఎంచుకోండి.",hallLayout:"హాల్ లేఅవుట్",hallMandap:"మండపం హాల్ (ముందు మధ్యలో మండపం)",hallCourtyard:"కోర్ట్‌యార్డ్ హాల్ (50 టేబుళ్లు)",tablesRange:"టేబుళ్లు (4–100)",chairsRange:"టేబుల్‌కి కుర్చీలు (4–12)",arrangement:"అమరిక",fanArcs:"ఫ్యాన్ ఆకారం",organizedRows:"వరుసలు",hallWidth:"వెడల్పు (మీ, ఐచ్ఛికం)",hallDepth:"లోతు (మీ, ఐచ్ఛికం)",autoFit:"ఆటో",guestsMax:"అతిథులు (గరిష్టం {max})",auto:"ఆటో",seedNum:"సీడ్ నంబర్",random:"రాండమ్",cancel:"రద్దు",generateWedding:"సృష్టించు",warmToasty:"చాలా వెచ్చగా",warmWarm:"వెచ్చగా",warmMild:"మధ్యస్థం",warmCool:"చల్లగా",cooler:"చల్లగా",warmer:"వెచ్చగా",mandap:"మండపం",stage:"స్టేజ్",stageRamp:"స్టేజ్ ర్యాంప్",mainEntrance:"ప్రధాన ద్వారం",exit:"నిష్క్రమణ",washrooms:"వాష్‌రూమ్స్ →",accessibleWc:"సులభ WC · 12 మీ",mainWalkway:"ప్రధాన మార్గం",openSide:"తెరిచిన వైపు · చల్లగాలి",openVerandah:"తెరిచిన వరండా",frontOfHall:"హాల్ ముందు భాగం",buffet1:"మెయిన్ బఫే & చాట్",buffet1Sub:"భోజనం · స్టార్టర్స్ · సలాడ్",buffet2:"లైవ్ కౌంటర్ & స్వీట్స్",buffet2Sub:"తందూర్ · టీ · మిఠాయి",hoverIdleMandap:"మండపం ముందు మధ్యలో ఉంది (y = {y} మీ, మధ్యలో కాదు {cy} మీ).",hoverIdle:"వివరాల కోసం టేబుల్‌పై క్లిక్ చేయండి.",keptApartPill:"దూరంగా",legendMandap:"మండపం",legendClearance:"ఖాళీ స్థలం",legendRoute:"సులభ మార్గం",legendExit:"నిష్క్రమణ",legendHeater:"హీటర్",legendOpen:"తెరిచిన వైపు",doorBridal:"వధువు / VIP ద్వారం",doorGroom:"వరుడు / VIP ద్వారం",doorKitchen:"వంటగది దారి",danceFloor:"డాన్స్ ఫ్లోర్",arcLabel:"ఆర్క్ {n}",rowLabel:"వరుస {n}",wingLeft:"ఎడమ",wingRight:"కుడి",viewPlan:"ప్లాన్",viewDashboard:"డ్యాష్‌బోర్డ్",dashTitle:"పెళ్లి ఆసనాల డ్యాష్‌బోర్డ్",dashSubtitle:"అతిథులు, వెచ్చదనం మరియు టేబుల్ వినియోగం లైవ్ వివరాలు."},ta:{brand:"நிகழ்வு இருக்கை ஸ்டுடியோ",tagline:"ஸ்மார்ட் இருக்கை திட்டமிடல்",hallAndGuests:"மண்டபம் & விருந்தினர்",seatEveryone:"அனைவரையும் அமரவை",reseatHall:"மீண்டும் அமை",undo:"ரத்துசெய்",reset:"மீட்டமை",tablesCount:"{n} மேசைகள்",guestsCount:"{n} விருந்தினர்",latePlus:"+{n} தாமதம்",loading:"திட்டம் தயாராகிறது…",offlineTitle:"சேவை இயங்கவில்லை",offlineBody:"backend கோப்புறையில் இயக்கவும்: python -m uvicorn app:app --port 8000",noValidPlan:"சரியான திட்டம் இல்லை",errorTitle:"ஏதோ தவறு நடந்தது",dismiss:"மூடு",busySeating:"இருக்கைகள் அமைக்கப்படுகின்றன",busyUndo:"கடைசி மாற்றம் ரத்து",busyReset:"திட்டம் அழிக்கப்படுகிறது",busyRsvp:"தாமத விருந்தினருக்கு இடம்",busyGenerate:"புதிய திருமணம் உருவாக்கம்",lensAll:"அனைத்தும்",lensWarmth:"கதகதப்பு",lensElderly:"முதியோர்",lensWheelchair:"சக்கர நாற்காலி",lensKeepApart:"தனியாக வை",lensOpen:"காலி இடம்",sightlines:"பார்வைக் கோடு",routes:"பாதைகள்",searchPlaceholder:"மேசை / விருந்தினர் தேடு…",invited:"அழைக்கப்பட்டோர்",groups:"குழுக்கள்",status:"நிலை",unseated:"அமரவில்லை",seated:"அமர்ந்தோர்",spareSeats:"காலி இருக்கை",rules:"விதிகள்",allMet:"அனைத்தும் சரி",brokenRules:"{n} மீறல்",tabOverview:"சுருக்கம்",tabTable:"மேசை",tabRsvp:"தாமத RSVP",readyTitle:"அமரவைக்கத் தயார்",readyDesc:"{hall} இல் {groups} குழுக்களின் {attending} விருந்தினர்கள் காத்திருக்கின்றனர்.",readyRules:"முதியோருக்கு {min}+ கதகதப்பு, சக்கர நாற்காலிக்கு எளிய மேசை, முரண்படுவோருக்கு தனி மேசை.",switchHallBtn:"மண்டபம் மாற்று / புதிய திருமணம்",warmthByGroup:"குழு கதகதப்பு",elderlyMinLine:"கோடு = {min} குறைந்தபட்சம்",lblElderly:"முதியோர்",lblWheelchair:"சக்கர நாற்காலி",lblEveryone:"அனைவரும்",lblGroomSide:"மணமகன்",lblBrideSide:"மணமகள்",tablesInUse:"{total} இல் {used} மேசைகள்",loadedSaved:"சேமித்த திட்டம்",solvedIn:"{s} வி. இல் தீர்வு",optimal:"(சிறந்தது)",currentPlan:"தற்போதைய திட்டம்",keepApartPairs:"தனிமை இணைகள்",trackedCount:"{n} இணைகள்",sameTable:"ஒரே மேசை!",apartFrom:"தனியாக",showArc:"காட்டு",hideArc:"மறை",familiesCount:"{n} குடும்பம்",friendsGroupsCount:"{n} நண்பர் குழு",elderlyCount:"{n} முதியோர்",wheelchairCount:"{n} சக்கர நாற்காலி",selectTableTitle:"மேசையைத் தேர்ந்தெடுக்கவும்",selectTableDesc:"விவரங்களுக்கு வரைபடத்தில் எந்த மேசையையும் கிளிக் செய்யவும்.",tableLabel:"மேசை {n}",warmthSuffix:"{w} கதகதப்பு",accessible:"எளிய அணுகல்",wcAccessible:"சக்கர நாற்காலி வசதி",guestsStat:"{n} விருந்தினர்",clearanceStat:"+ {n} இடம்",freeStat:"{n} காலி",noOneSeated:"இங்கு யாரும் அமரவில்லை.",groom:"மணமகன்",bride:"மணமகள்",viewOther:"{name} பார் ({table})",familyOf:"{n} குடும்பம்",friendsCount:"{n} நண்பர்கள்",oneFriend:"1 நண்பர்",elderlyTag:"முதியோர்",wheelchairTag:"சக்கர நாற்காலி",reasonWarmElderly:"கதகதப்பு {w} முதியோர் குறைந்தபட்சத்தை ({min}+) பூர்த்தி செய்கிறது.",reasonWheelchair:"சக்கர நாற்காலிக்கு {lost} கூடுதல் இடம்.",reasonBroken:"விதி மீறல்: {self}, {other} ஒரே மேசை.",reasonApart:"தனியாக: {self}, {other} ({table}) இடம் விட்டு.",reasonMustApart:"{other} இடமிருந்து தனியாக.",reasonWarm:"ஹீட்டர் அருகே கதகதப்பான இடம் ({w}).",rsvpTitle:"தாமத RSVP",rsvpDesc:"குறைந்த மாற்றத்துடன் புதிய விருந்தினருக்கு இடம்.",groupType:"வகை",family:"குடும்பம்",friends:"நண்பர்கள்",side:"பக்கம்",people:"நபர்கள்",findSeatsRsvp:"இடம் தேடு",preparedRsvp:"டெமோ RSVP",seatFirstHint:"முதலில் அனைவரையும் அமரவைக்கவும்.",seatingSlip:"இருக்கை சீட்டு",nobodyMoved:"யாரும் மாறவில்லை",groupsMoved:"{n} குழுக்கள் மாற்றம்",oneGroupMoved:"1 குழு மாற்றம்",placedAt:"புதிய குழு ({size}, {side}) இடம்:",couldNotSeat:"இடம் கிடைக்கவில்லை",noValidTable:"சரியான மேசை இல்லை",options:"தீர்வுகள்",warmthDelta:"{d} கதகதப்பு",provenMin:"குறைந்தபட்ச மாற்றம் நிரூபிக்கப்பட்டது.",timeLimitMin:"நேரம் முடிந்தது.",modalTitle:"மண்டபம் & திருமண அமைப்பு",modalDesc:"மேசை எண்ணிக்கை, நாற்காலிகள், அளவு மற்றும் விருந்தினர் எண்ணிக்கையைத் தேர்ந்தெடுக்கவும்.",hallLayout:"அமைப்பு",hallMandap:"மண்டபம் ஹால் (முன் மையத்தில் மணமேடை)",hallCourtyard:"கோர்ட்யார்ட் ஹால் (50 மேசைகள்)",tablesRange:"மேசைகள் (4–100)",chairsRange:"மேசைக்கு நாற்காலி (4–12)",arrangement:"வரிசை",fanArcs:"விசிறி வடிவம்",organizedRows:"நேர் வரிசை",hallWidth:"அகலம் (மீ, விருப்பம்)",hallDepth:"ஆழம் (மீ, விருப்பம்)",autoFit:"தானியங்கி",guestsMax:"விருந்தினர் (அதிகபட்சம் {max})",auto:"தானியங்கி",seedNum:"சீட் எண்",random:"ரேண்டம்",cancel:"ரத்து",generateWedding:"உருவாக்கு",warmToasty:"மிக கதகதப்பு",warmWarm:"கதகதப்பு",warmMild:"மிதம்",warmCool:"குளிர்",cooler:"குளிர்",warmer:"கதகதப்பு",mandap:"மணமேடை",stage:"மேடை",stageRamp:"மேடை சரிவு",mainEntrance:"பிரதான வாயில்",exit:"வெளியேறும் வழி",washrooms:"கழிவறை →",accessibleWc:"எளிய WC · 12 மீ",mainWalkway:"பிரதான பாதை",openSide:"திறந்த பக்கம் · காற்று",openVerandah:"திறந்த வராண்டா",frontOfHall:"மண்டபம் முன்பக்கம்",buffet1:"முக்கிய உணவு & சாட்",buffet1Sub:"உணவு · ஸ்டார்டர் · சாலட்",buffet2:"லைவ் கவுண்டர் & இனிப்பு",buffet2Sub:"தந்தூர் · தேநீர் · இனிப்பு",hoverIdleMandap:"மணமேடை முன் மையத்தில் உள்ளது (y = {y} மீ, நடுவில் இல்லை {cy} மீ).",hoverIdle:"விவரங்களுக்கு மேசையைக் கிளிக் செய்க.",keptApartPill:"தனியாக",legendMandap:"மணமேடை",legendClearance:"காலி இடம்",legendRoute:"எளிய பாதை",legendExit:"வெளியேற்றம்",legendHeater:"ஹீட்டர்",legendOpen:"திறந்த பக்கம்",doorBridal:"மணமகள் / VIP வாயில்",doorGroom:"மணமகன் / VIP வாயில்",doorKitchen:"சமையலறை",danceFloor:"நடன தளம்",arcLabel:"வளைவு {n}",rowLabel:"வரிசை {n}",wingLeft:"இடது",wingRight:"வலது",viewPlan:"வரைபடம்",viewDashboard:"டாஷ்போர்டு"},mr:{brand:"इव्हेंट सीटिंग स्टुडिओ",tagline:"स्मार्ट बैठक नियोजन",hallAndGuests:"हॉल व पाहुणे",seatEveryone:"सर्वांना बसवा",reseatHall:"पुन्हा बसवा",undo:"पूर्ववत",reset:"रीसेट",tablesCount:"{n} टेबले",guestsCount:"{n} पाहुणे",latePlus:"+{n} उशिरा",loading:"हॉल नकाशा तयार होत आहे…",offlineTitle:"सेवा बंद आहे",offlineBody:"backend फोल्डरमधून चालवा: python -m uvicorn app:app --port 8000",noValidPlan:"योग्य योजना नाही",errorTitle:"काहीतरी चुकले",dismiss:"बंद करा",busySeating:"पाहुण्यांना बसवत आहे",busyUndo:"शेवटचा बदल रद्द",busyReset:"योजना साफ करत आहे",busyRsvp:"उशिरा आलेल्या पाहुण्यांसाठी जागा",busyGenerate:"नवीन लग्न तयार करत आहे",lensAll:"सर्व",lensWarmth:"ऊब",lensElderly:"ज्येष्ठ",lensWheelchair:"व्हीलचेअर",lensKeepApart:"वेगळे ठेवा",lensOpen:"रिकाम्या जागा",sightlines:"दृष्टीरेषा",routes:"मार्ग",searchPlaceholder:"टेबल किंवा पाहुणे शोधा…",invited:"निमंत्रित",groups:"गट",status:"स्थिती",unseated:"बसलेले नाहीत",seated:"बसलेले",spareSeats:"रिकाम्या जागा",rules:"नियम",allMet:"सर्व पूर्ण",brokenRules:"{n} मोडले",tabOverview:"आढावा",tabTable:"टेबल",tabRsvp:"उशिरा RSVP",readyTitle:"बसवायला तयार",readyDesc:"{hall} मध्ये {groups} गटांतील {attending} पाहुणे वाट पाहत आहेत.",readyRules:"ज्येष्ठांसाठी {min}+ ऊब, व्हीलचेअरसाठी सुलभ टेबले आणि वेगळे राहणारे नातेवाईक वेगळ्या टेबलावर.",switchHallBtn:"हॉल बदला / नवीन लग्न",warmthByGroup:"गटानुसार ऊब",elderlyMinLine:"रेषा = {min} किमान",lblElderly:"ज्येष्ठ",lblWheelchair:"व्हीलचेअर",lblEveryone:"सर्व",lblGroomSide:"वराकडे",lblBrideSide:"वधूकडे",tablesInUse:"{total} पैकी {used} टेबले",loadedSaved:"जतन योजना लोड झाली",solvedIn:"{s} से. मध्ये पूर्ण",optimal:"(सर्वोत्तम)",currentPlan:"सध्याची योजना",keepApartPairs:"वेगळ्या ठेवलेल्या जोड्या",trackedCount:"{n} जोड्या",sameTable:"एकच टेबल!",apartFrom:"पासून वेगळे",showArc:"रेषा दाखवा",hideArc:"लपवा",familiesCount:"{n} कुटुंबे",friendsGroupsCount:"{n} मित्र गट",elderlyCount:"{n} ज्येष्ठ",wheelchairCount:"{n} व्हीलचेअर",selectTableTitle:"टेबल निवडा",selectTableDesc:"माहिती पाहण्यासाठी नकाशावरील कोणत्याही टेबलावर क्लिक करा.",tableLabel:"टेबल {n}",warmthSuffix:"{w} ऊब",accessible:"सुलभ",wcAccessible:"व्हीलचेअर सुलभ",guestsStat:"{n} पाहुणे",clearanceStat:"+ {n} मोकळी जागा",freeStat:"{n} रिकामे",noOneSeated:"येथे कोणीही बसलेले नाही.",groom:"वर",bride:"वधू",viewOther:"{name} पहा ({table})",familyOf:"{n} चे कुटुंब",friendsCount:"{n} मित्र",oneFriend:"1 मित्र",elderlyTag:"ज्येष्ठ",wheelchairTag:"व्हीलचेअर",reasonWarmElderly:"ऊब {w} ज्येष्ठांसाठी किमान ({min}+) पूर्ण करते.",reasonWheelchair:"व्हीलचेअरसाठी {lost} अतिरिक्त जागा राखीव.",reasonBroken:"नियम मोडला: {self} व {other} एकाच टेबलावर.",reasonApart:"वेगळे ठेवले: {self}, {other} ({table}) पासून दूर.",reasonMustApart:"{other} पासून वेगळे बसवणे आवश्यक.",reasonWarm:"हिटरजवळ उबदार जागा ({w}).",rsvpTitle:"उशिरा आलेले RSVP",rsvpDesc:"कमीत कमी बदलांसह नवीन पाहुण्यांना जागा दिली जाते.",groupType:"प्रकार",family:"कुटुंब",friends:"मित्र",side:"बाजू",people:"लोक",findSeatsRsvp:"जागा शोधा",preparedRsvp:"तयार डेमो RSVP",seatFirstHint:"आधी सर्वांना बसवा.",seatingSlip:"बैठक चिठ्ठी",nobodyMoved:"कोणीही हलले नाही",groupsMoved:"{n} गट बदलले",oneGroupMoved:"1 गट बदलला",placedAt:"नवीन गट ({size}, {side}) बसवला:",couldNotSeat:"जागा मिळाली नाही",noValidTable:"योग्य टेबल उपलब्ध नाही",options:"पर्याय",warmthDelta:"{d} ऊब",provenMin:"किमान बदल सिद्ध झाले.",timeLimitMin:"वेळ मर्यादा संपली.",modalTitle:"हॉल व लग्न सेटिंग्ज",modalDesc:"टेबलांची संख्या, खुर्च्या, आकार व पाहुण्यांची संख्या निवडा.",hallLayout:"हॉल रचना",hallMandap:"मंडप हॉल (समोर मध्यभागी मंडप)",hallCourtyard:"कोर्टयार्ड हॉल (50 टेबले)",tablesRange:"टेबले (4–100)",chairsRange:"प्रत्येक टेबल खुर्च्या (4–12)",arrangement:"मांडणी",fanArcs:"पंखाकार",organizedRows:"ओळी",hallWidth:"रुंदी (मी, ऐच्छिक)",hallDepth:"खोली (मी, ऐच्छिक)",autoFit:"आपोआप",guestsMax:"पाहुणे (कमाल {max})",auto:"आपोआप",seedNum:"सीड क्रमांक",random:"रँडम",cancel:"रद्द करा",generateWedding:"तयार करा",warmToasty:"खूप उबदार",warmWarm:"उबदार",warmMild:"मध्यम",warmCool:"थंड",cooler:"थंड",warmer:"उबदार",mandap:"मंडप",stage:"व्यासपीठ",stageRamp:"रॅम्प",mainEntrance:"मुख्य प्रवेश",exit:"निर्गमन",washrooms:"स्वच्छतागृह →",accessibleWc:"सुलभ WC · 12 मी",mainWalkway:"मुख्य मार्ग",openSide:"खुली बाजू · गार वारा",openVerandah:"खुला व्हरांडा",frontOfHall:"हॉलची पुढची बाजू",buffet1:"मुख्य बुफे व चाट",buffet1Sub:"जेवण · स्टार्टर्स · कोशिंबीर",buffet2:"लाईव्ह काउंटर व मिठाई",buffet2Sub:"तंदूर · चहा · मिठाई",hoverIdleMandap:"मंडप समोर मध्यभागी आहे (y = {y} मी, मध्यभागी नाही {cy} मी).",hoverIdle:"माहितीसाठी कोणत्याही टेबलावर क्लिक करा.",keptApartPill:"वेगळे ठेवा",legendMandap:"मंडप",legendClearance:"मोकळी जागा",legendRoute:"सुलभ मार्ग",legendExit:"निर्गमन",legendHeater:"हिटर",legendOpen:"खुली बाजू",doorBridal:"वधू / VIP दार",doorGroom:"वर / VIP दार",doorKitchen:"स्वयंपाकघर",danceFloor:"डान्स फ्लोर",arcLabel:"कमान {n}",rowLabel:"ओळ {n}",wingLeft:"डावा",wingRight:"उजवा",viewPlan:"नकाशा",viewDashboard:"डॅशबोर्ड"},bn:{brand:"ইভেন্ট সিটিং স্টুডিও",tagline:"স্মার্ট আসন পরিকল্পনা",hallAndGuests:"হল ও অতিথি",seatEveryone:"সবাইকে বসান",reseatHall:"পুনরায় সাজান",undo:"পূর্বাবস্থা",reset:"রিসেট",tablesCount:"{n} টেবিল",guestsCount:"{n} অতিথি",latePlus:"+{n} দেরিতে",loading:"হলের নকশা তৈরি হচ্ছে…",offlineTitle:"সার্ভিস চালু নেই",offlineBody:"backend ফোল্ডার থেকে চালান: python -m uvicorn app:app --port 8000",noValidPlan:"সঠিক পরিকল্পনা পাওয়া যায়নি",errorTitle:"কিছু ভুল হয়েছে",dismiss:"বন্ধ করুন",busySeating:"সবাইকে বসানো হচ্ছে",busyUndo:"শেষ পরিবর্তন বাতিল",busyReset:"পরিকল্পনা মুছে ফেলা হচ্ছে",busyRsvp:"দেরিতে আসা অতিথিদের জায়গা",busyGenerate:"নতুন বিয়ে তৈরি হচ্ছে",lensAll:"সব",lensWarmth:"উষ্ণতা",lensElderly:"প্রবীণ",lensWheelchair:"হুইলচেয়ার",lensKeepApart:"আলাদা রাখুন",lensOpen:"খালি আসন",sightlines:"দৃষ্টিরেখা",routes:"পথ",searchPlaceholder:"টেবিল বা অতিথি খুঁজুন…",invited:"আমন্ত্রিত",groups:"দল",status:"অবস্থা",unseated:"বসেননি",seated:"বসেছেন",spareSeats:"খালি আসন",rules:"নিয়ম",allMet:"সব ঠিক",brokenRules:"{n} ভঙ্গ",tabOverview:"সারসংক্ষেপ",tabTable:"টেবিল",tabRsvp:"দেরির RSVP",readyTitle:"বসানোর জন্য প্রস্তুত",readyDesc:"{hall}-এ {groups}টি দলের {attending} জন অতিথি অপেক্ষা করছেন।",readyRules:"প্রবীণদের {min}+ উষ্ণতা, হুইলচেয়ারের জন্য সহজলভ্য টেবিল এবং আলাদা রাখার নিয়ম মেনে বসানো হবে।",switchHallBtn:"হল বদলান / নতুন বিয়ে",warmthByGroup:"দলভিত্তিক উষ্ণতা",elderlyMinLine:"রেখা = {min} সর্বনিম্ন",lblElderly:"প্রবীণ",lblWheelchair:"হুইলচেয়ার",lblEveryone:"সবাই",lblGroomSide:"বরপক্ষ",lblBrideSide:"কনেপক্ষ",tablesInUse:"{total}টির মধ্যে {used}টি টেবিল",loadedSaved:"সংরক্ষিত পরিকল্পনা লোড",solvedIn:"{s} সেকেন্ডে সমাধান",optimal:"(সেরা)",currentPlan:"বর্তমান পরিকল্পনা",keepApartPairs:"আলাদা রাখা জোড়া",trackedCount:"{n}টি জোড়া",sameTable:"একই টেবিল!",apartFrom:"থেকে আলাদা",showArc:"রেখা দেখান",hideArc:"লুকান",familiesCount:"{n} পরিবার",friendsGroupsCount:"{n} বন্ধু দল",elderlyCount:"{n} প্রবীণ",wheelchairCount:"{n} হুইলচেয়ার",selectTableTitle:"টেবিল নির্বাচন করুন",selectTableDesc:"বিস্তারিত জানতে নকশায় যেকোনো টেবিলে ক্লিক করুন।",tableLabel:"টেবিল {n}",warmthSuffix:"{w} উষ্ণতা",accessible:"সহজলভ্য",wcAccessible:"হুইলচেয়ার উপযোগী",guestsStat:"{n} অতিথি",clearanceStat:"+ {n} খালি জায়গা",freeStat:"{n} খালি",noOneSeated:"এখানে এখনো কেউ বসেননি।",groom:"বর",bride:"কনে",viewOther:"{name} দেখুন ({table})",familyOf:"{n} জনের পরিবার",friendsCount:"{n} বন্ধু",oneFriend:"1 বন্ধু",elderlyTag:"প্রবীণ",wheelchairTag:"হুইলচেয়ার",reasonWarmElderly:"উষ্ণতা {w} প্রবীণদের ন্যূনতম ({min}+) পূরণ করে।",reasonWheelchair:"হুইলচেয়ারের জন্য {lost}টি আসন সংরক্ষিত।",reasonBroken:"নিয়ম ভঙ্গ: {self} ও {other} একই টেবিলে।",reasonApart:"আলাদা: {self}, {other} ({table}) থেকে দূরে।",reasonMustApart:"{other} থেকে আলাদা বসানো জরুরি।",reasonWarm:"হিটারের কাছে আরামদায়ক উষ্ণ স্থান ({w})।",rsvpTitle:"দেরির RSVP",rsvpDesc:"কম পরিবর্তনে নতুন অতিথিদের জায়গা দেওয়া হয়।",groupType:"ধরন",family:"পরিবার",friends:"বন্ধু",side:"পক্ষ",people:"জন",findSeatsRsvp:"আসন খুঁজুন",preparedRsvp:"প্রস্তুত ডেমো RSVP",seatFirstHint:"আগে সবাইকে বসান।",seatingSlip:"আসন স্লিপ",nobodyMoved:"কেউ সরেননি",groupsMoved:"{n}টি দল সরেছে",oneGroupMoved:"1টি দল সরেছে",placedAt:"নতুন দল ({size}, {side}) বসেছে:",couldNotSeat:"জায়গা মেলেনি",noValidTable:"কোনো উপযুক্ত টেবিল নেই",options:"সমাধান",warmthDelta:"{d} উষ্ণতা",provenMin:"সর্বনিম্ন পরিবর্তন প্রমাণিত।",timeLimitMin:"সময় শেষ হয়েছে।",modalTitle:"হল ও বিয়ে কনফিগার",modalDesc:"টেবিলের সংখ্যা, চেয়ার, হলের মাপ ও অতিথি সংখ্যা বেছে নিন।",hallLayout:"হল লেআউট",hallMandap:"মণ্ডপ হল (সামনে মাঝখানে মণ্ডপ)",hallCourtyard:"কোর্টইয়ার্ড হল (50 টেবিল)",tablesRange:"টেবিল (4–100)",chairsRange:"প্রতি টেবিলে চেয়ার (4–12)",arrangement:"সাজসজ্জা",fanArcs:"পাখা আকৃতি",organizedRows:"সারি",hallWidth:"প্রস্থ (মি, ঐচ্ছিক)",hallDepth:"গভীরতা (মি, ঐচ্ছিক)",autoFit:"স্বয়ংক্রিয়",guestsMax:"অতিথি (সর্বোচ্চ {max})",auto:"স্বয়ংক্রিয়",seedNum:"সিড নম্বর",random:"এলোমেলো",cancel:"বাতিল",generateWedding:"তৈরি করুন",warmToasty:"বেশ গরম",warmWarm:"উষ্ণ",warmMild:"মাঝারি",warmCool:"ঠান্ডা",cooler:"ঠান্ডা",warmer:"উষ্ণ",mandap:"মণ্ডপ",stage:"মঞ্চ",stageRamp:"মঞ্চ র‍্যাম্প",mainEntrance:"প্রধান প্রবেশ",exit:"প্রস্থান",washrooms:"ওয়াশরুম →",accessibleWc:"সহজ WC · 12 মি",mainWalkway:"প্রধান পথ",openSide:"খোলা দিক · ঠান্ডা হাওয়া",openVerandah:"খোলা বারান্দা",frontOfHall:"হলের সামনের দিক",buffet1:"মূল বুফে ও চাট",buffet1Sub:"খাবার · স্টার্টার · সালাদ",buffet2:"লাইভ কাউন্টার ও মিষ্টি",buffet2Sub:"তন্দুর · চা · মিঠাই",hoverIdleMandap:"মণ্ডপ সামনে মাঝখানে (y = {y} মি, কেন্দ্রে নয় {cy} মি)।",hoverIdle:"বিস্তারিত জানতে টেবিলে ক্লিক করুন।",keptApartPill:"আলাদা",legendMandap:"মণ্ডপ",legendClearance:"খালি জায়গা",legendRoute:"সহজ পথ",legendExit:"প্রস্থান",legendHeater:"হিটার",legendOpen:"খোলা দিক",doorBridal:"কনে / VIP দরজা",doorGroom:"বর / VIP দরজা",doorKitchen:"রান্নাঘর",danceFloor:"ডান্স ফ্লোর",arcLabel:"ধনুক {n}",rowLabel:"সারি {n}",wingLeft:"বাম",wingRight:"ডান",viewPlan:"নকশা",viewDashboard:"ড্যাশবোর্ড"}},Sg=je.createContext({lang:"en",setLang:()=>{},t:s=>s});function hx(s,e){return e?s.replace(/\{(\w+)\}/g,(t,r)=>e[r]!==void 0?String(e[r]):`{${r}}`):s}function fx({children:s}){const[e,t]=je.useState(()=>{try{const l=window.localStorage.getItem("gb_lang");if(l&&vl[l])return l}catch{}return"en"}),r=l=>{if(vl[l]){t(l);try{window.localStorage.setItem("gb_lang",l)}catch{}}};je.useEffect(()=>{document.documentElement.lang=e},[e]);const o=(l,c)=>{var m;const d=((m=vl[e])==null?void 0:m[l])??vl.en[l]??l;return hx(d,c)};return h.jsx(Sg.Provider,{value:{lang:e,setLang:r,t:o},children:s})}function qi(){return je.useContext(Sg)}const ac=[{id:"wedding",label:"Wedding",swatch:"#c4412a",sideA:"Groom",sideB:"Bride",hasSides:!0,focal:"MANDAP",stageLabel:"STAGE",subtitle:"Wedding & ceremony seating",isWedding:!0,palette3d:{bg:"#f6efe2",outerFloor:"#eee3d1",hallFloor:"#fffbf3",wall:"#e6dac6",runner:"#c95b45",stage:"#f5e3da",trim:"#d49428",canopy:"#f2a93b",crest:"#c4412a",arch:"#b8442f",sideA:"#c4412a",sideB:"#18707a",buffet:"#6a8068"}},{id:"corporate",label:"Office",swatch:"#1e4d78",sideA:"Team A",sideB:"Team B",hasSides:!1,focal:"PODIUM",stageLabel:"STAGE",subtitle:"Office & conference seating",isWedding:!1,palette3d:{bg:"#edf2f7",outerFloor:"#e1e8f0",hallFloor:"#fbfdff",wall:"#cdd8e4",runner:"#2b6c9e",stage:"#e3ebf3",trim:"#1e4d78",canopy:"#326fa1",crest:"#1e4d78",arch:"#1e4d78",sideA:"#1e4d78",sideB:"#2e8b82",buffet:"#4f677d"}},{id:"concert",label:"Concert",swatch:"#6d2d6e",sideA:"Section A",sideB:"Section B",hasSides:!1,focal:"MAIN STAGE",stageLabel:"WINGS",subtitle:"Concert & gala seating",isWedding:!1,palette3d:{bg:"#f3eef5",outerFloor:"#e7deec",hallFloor:"#fdfbff",wall:"#d4c6dc",runner:"#8f3769",stage:"#ece1f0",trim:"#d49a2a",canopy:"#7b347c",crest:"#c4455e",arch:"#6d2d6e",sideA:"#8f3769",sideB:"#3a5b9c",buffet:"#624b6b"}},{id:"festive",label:"Banquet",swatch:"#1e6b52",sideA:"Group A",sideB:"Group B",hasSides:!1,focal:"HOST TABLE",stageLabel:"STAGE",subtitle:"Banquet & social event seating",isWedding:!1,palette3d:{bg:"#eef4f0",outerFloor:"#e0ebe3",hallFloor:"#fcfefb",wall:"#c8d8cd",runner:"#2b7a5e",stage:"#e6efe8",trim:"#d4961e",canopy:"#27795d",crest:"#c85a3a",arch:"#1e6b52",sideA:"#c85a3a",sideB:"#1e6b52",buffet:"#52705b"}}],Wu=Object.fromEntries(ac.map(s=>[s.id,s])),Mg=je.createContext({themeId:"wedding",theme:ac[0],setThemeId:()=>{}});function px({children:s}){const[e,t]=je.useState(()=>{try{const l=window.localStorage.getItem("gb_theme");if(l&&Wu[l])return l}catch{}return"wedding"}),r=l=>{if(Wu[l]){t(l);try{window.localStorage.setItem("gb_theme",l)}catch{}}};je.useEffect(()=>{document.documentElement.dataset.theme=e},[e]);const o=Wu[e]||ac[0];return h.jsx(Mg.Provider,{value:{themeId:e,theme:o,setThemeId:r},children:s})}function Li(){return je.useContext(Mg)}function mx(s,e){const t=sc(s);return e(t==="Toasty"?"warmToasty":t==="Warm"?"warmWarm":t==="Mild"?"warmMild":"warmCool")}function dm({aCount:s,bCount:e,labelA:t,labelB:r,t:o}){const l=s+e||1,c=s/l,d=42,m=2*Math.PI*d,p=c*m,v=(1-c)*m;return h.jsxs("div",{className:"dash-donut-wrap",children:[h.jsxs("svg",{viewBox:"0 0 116 116",className:"dash-donut",role:"img","aria-label":`${t} ${s}, ${r} ${e}`,children:[h.jsx("circle",{cx:"58",cy:"58",r:d,fill:"none",stroke:"#efe4d2",strokeWidth:"14"}),h.jsx("circle",{cx:"58",cy:"58",r:d,fill:"none",stroke:"var(--terracotta)",strokeWidth:"14",strokeDasharray:`${p} ${m}`,transform:"rotate(-90 58 58)",strokeLinecap:"butt"}),h.jsx("circle",{cx:"58",cy:"58",r:d,fill:"none",stroke:"var(--teal)",strokeWidth:"14",strokeDasharray:`${v} ${m}`,strokeDashoffset:-p,transform:"rotate(-90 58 58)",strokeLinecap:"butt"}),h.jsx("text",{x:"58",y:"54",textAnchor:"middle",className:"donut-big",children:s+e}),h.jsx("text",{x:"58",y:"68",textAnchor:"middle",className:"donut-sub",children:o("people")})]}),h.jsxs("div",{className:"donut-legend",children:[h.jsxs("div",{className:"dl-row",children:[h.jsx("i",{className:"dl-dot groom"}),h.jsx("span",{className:"dl-label",children:t}),h.jsx("strong",{children:s}),h.jsxs("span",{className:"dl-pct",children:[Math.round(c*100),"%"]})]}),h.jsxs("div",{className:"dl-row",children:[h.jsx("i",{className:"dl-dot bride"}),h.jsx("span",{className:"dl-label",children:r}),h.jsx("strong",{children:e}),h.jsxs("span",{className:"dl-pct",children:[Math.round((1-c)*100),"%"]})]})]})]})}function Wa({label:s,value:e,threshold:t}){if(e==null)return null;const r=Math.max(4,Math.min(100,(e-50)/50*100)),o=Math.max(4,Math.min(100,(t-50)/50*100));return h.jsxs("div",{className:"dash-warm-row",children:[h.jsx("span",{className:"dw-label",children:s}),h.jsxs("span",{className:"dw-track",children:[h.jsx("span",{className:"dw-fill",style:{width:`${r}%`,background:Ri(e)}}),h.jsx("i",{className:"dw-mark",style:{left:`${o}%`},"aria-hidden":"true"})]}),h.jsx("strong",{className:"dw-val",children:e})]})}function gx({wedding:s,derived:e,onOpenTable:t,onSeat:r,onOpenConfig:o,busy:l}){var Z,k,se,W,ne,ue;const{t:c}=qi(),{theme:d}=Li(),[m,p]=je.useState("all"),[v,S]=je.useState("number"),{tableUnits:y,tableStats:E,conflictPairs:w,conflictTables:b,plan:x}=e,_=s.current,T=!!(x&&_),I=((Z=s.constraints)==null?void 0:Z.elderly_min_warmth)??70,L=((k=s.constraints)==null?void 0:k.seats_lost_per_wheelchair)??2,U=je.useMemo(()=>{let G=0,j=0,X=0,B=0,D=0,re=0,Ae=0,J=0;for(const Qe of s.units)Qe.side==="groom"?G+=Qe.size:j+=Qe.size,Qe.type==="friends"?(B+=Qe.size,J+=1):(X+=Qe.size,Ae+=1),D+=Qe.elderly,re+=Qe.wheelchair;const pe=s.tables.reduce((Qe,et)=>Qe+et.capacity,0),Me=G+j,Fe=re*L,_e=Me+Fe,we=pe?Math.round(_e/pe*100):0,at=[{key:"toasty",label:c("warmToasty"),color:Ri(88),range:"82+",tables:0,guests:0},{key:"warm",label:c("warmWarm"),color:Ri(76),range:"72–81",tables:0,guests:0},{key:"mild",label:c("warmMild"),color:Ri(67),range:"64–71",tables:0,guests:0},{key:"cool",label:c("warmCool"),color:Ri(58),range:"<64",tables:0,guests:0}];for(const Qe of s.tables){const et=E.get(Qe.id),bt=Qe.warmth>=82?at[0]:Qe.warmth>=72?at[1]:Qe.warmth>=64?at[2]:at[3];bt.tables+=1,bt.guests+=(et==null?void 0:et.guests)??0}let ze=0,gt=0;if(T)for(const Qe of s.units){const et=x[Qe.id],bt=s.tables.find(Dt=>Dt.id===et);bt&&(Qe.elderly>0&&bt.warmth>=I&&(ze+=Qe.elderly),Qe.wheelchair>0&&bt.accessible&&(gt+=Qe.wheelchair))}return{groom:G,bride:j,familyGuests:X,friendGuests:B,familyUnits:Ae,friendUnits:J,elderly:D,wheelchair:re,totalSeats:pe,totalGuests:Me,clearanceSeats:Fe,usedSeats:_e,utilPct:we,zones:at,elderlyWarmOk:ze,wcAccessOk:gt}},[s,E,T,x,I,L,c]),O=je.useMemo(()=>s.tables.filter(j=>{const X=E.get(j.id);return m==="occupied"?((X==null?void 0:X.guests)??0)>0:m==="empty"?((X==null?void 0:X.guests)??0)===0:m==="accessible"?j.accessible:m==="conflicts"?b.has(j.id):!0}).sort((j,X)=>{var B,D;return v==="warmth"?X.warmth-j.warmth:v==="seats"?(((B=E.get(X.id))==null?void 0:B.used)??0)-(((D=E.get(j.id))==null?void 0:D.used)??0):Mn(j.id)-Mn(X.id)}),[s.tables,E,b,m,v]),M=Math.max(1,...U.zones.map(G=>G.tables)),P=((se=_==null?void 0:_.violations)==null?void 0:se.length)??0,Y=(W=_==null?void 0:_.stats)==null?void 0:W.avg_warmth_elderly,z=!!s.mandap;return h.jsxs("main",{className:"dash",children:[h.jsxs("div",{className:"dash-head",children:[h.jsxs("div",{children:[h.jsx("h2",{className:"dash-title",children:d.isWedding?c("dashTitle"):`${d.label} seating dashboard`}),h.jsx("p",{className:"dash-sub",children:c("dashSubtitle")})]}),!T&&h.jsx("div",{className:"dash-head-actions",children:h.jsx("button",{type:"button",className:"btn primary",disabled:l,onClick:r,children:c("seatEveryone")})})]}),!T&&h.jsxs("div",{className:"dash-banner",children:[h.jsx("span",{children:c("dashEmptyNote")}),h.jsx("button",{type:"button",className:"btn primary",disabled:l,onClick:r,children:c("seatEveryone")})]}),h.jsxs("section",{className:"dash-kpis",children:[h.jsxs("div",{className:"kpi-card kpi-sindoor",children:[h.jsx("span",{className:"kpi-label",children:c("kpiTotalGuests")}),h.jsx("strong",{className:"kpi-value",children:U.totalGuests}),h.jsxs("span",{className:"kpi-meta",children:[c("familiesCount",{n:U.familyUnits})," · ",c("friendsGroupsCount",{n:U.friendUnits})]})]}),h.jsxs("div",{className:"kpi-card kpi-marigold",children:[h.jsx("span",{className:"kpi-label",children:c("kpiSeatUtil")}),h.jsx("strong",{className:"kpi-value",children:T?`${U.utilPct}%`:`${U.totalSeats}`}),h.jsx("div",{className:"kpi-bar",children:h.jsx("span",{style:{width:`${U.utilPct}%`}})}),h.jsx("span",{className:"kpi-meta",children:c("ofTotalSeats",{used:U.usedSeats,total:U.totalSeats})})]}),h.jsxs("div",{className:"kpi-card kpi-teal",children:[h.jsx("span",{className:"kpi-label",children:c("kpiElderlyWarmth")}),h.jsx("strong",{className:"kpi-value",children:T&&Y!=null?Y:"—"}),h.jsx("span",{className:"kpi-meta",children:T&&Y!=null?Y>=I?c("kpiAboveMin",{d:(Y-I).toFixed(1)}):c("kpiNeedsReview"):`${c("elderlyMinLine",{min:I})}`})]}),h.jsxs("div",{className:`kpi-card ${T?P?"kpi-bad":"kpi-sage":"kpi-neutral"}`,children:[h.jsx("span",{className:"kpi-label",children:c("kpiRulesHealth")}),h.jsx("strong",{className:"kpi-value",children:T?P?c("brokenRules",{n:P}):c("allMet"):c("kpiAwaitingPlan")}),h.jsxs("span",{className:"kpi-meta",children:[c("elderlyCount",{n:U.elderly})," · ",c("wheelchairCount",{n:U.wheelchair})]})]})]}),h.jsxs("section",{className:"dash-grid",children:[h.jsxs("div",{className:"dash-card",children:[h.jsxs("div",{className:"dash-card-head",children:[h.jsx("h3",{children:d.hasSides?d.isWedding?c("sideSplitTitle"):`${d.sideA} & ${d.sideB} split`:"Attendee breakdown"}),h.jsx("span",{className:"micro-note",children:c("familiesVsFriends")})]}),d.hasSides?h.jsx(dm,{aCount:U.groom,bCount:U.bride,labelA:d.isWedding?c("lblGroomSide"):d.sideA,labelB:d.isWedding?c("lblBrideSide"):d.sideB,t:c}):h.jsx(dm,{aCount:U.familyGuests,bCount:U.friendGuests,labelA:c("family"),labelB:c("friends"),t:c}),h.jsxs("div",{className:"split-meter-wrap",children:[h.jsxs("div",{className:"split-meter",children:[h.jsx("span",{className:"sm-fam",style:{flex:U.familyGuests||1},title:`${c("family")}: ${U.familyGuests}`}),h.jsx("span",{className:"sm-fr",style:{flex:U.friendGuests||1},title:`${c("friends")}: ${U.friendGuests}`})]}),h.jsxs("div",{className:"split-meta",children:[h.jsxs("span",{children:[c("family"),": ",h.jsx("strong",{children:U.familyGuests})," (",U.familyUnits,")"]}),h.jsxs("span",{children:[c("friends"),": ",h.jsx("strong",{children:U.friendGuests})," (",U.friendUnits,")"]})]})]})]}),h.jsxs("div",{className:"dash-card",children:[h.jsxs("div",{className:"dash-card-head",children:[h.jsx("h3",{children:c("warmthByGroup")}),h.jsx("span",{className:"micro-note",children:c("elderlyMinLine",{min:I})})]}),T?h.jsxs("div",{className:"dash-warm-list",children:[h.jsx(Wa,{label:c("lblElderly"),value:_.stats.avg_warmth_elderly,threshold:I}),h.jsx(Wa,{label:c("lblWheelchair"),value:_.stats.avg_warmth_wheelchair,threshold:I}),h.jsx(Wa,{label:c("lblEveryone"),value:_.stats.avg_warmth,threshold:I}),d.hasSides&&h.jsxs(h.Fragment,{children:[h.jsx(Wa,{label:d.isWedding?c("lblGroomSide"):d.sideA,value:_.stats.avg_warmth_groom,threshold:I}),h.jsx(Wa,{label:d.isWedding?c("lblBrideSide"):d.sideB,value:_.stats.avg_warmth_bride,threshold:I})]})]}):h.jsx("p",{className:"dash-empty-inline",children:c("dashEmptyNote")}),h.jsx("div",{className:"dash-foot-note",children:T?`${c("tablesInUse",{used:_.stats.tables_used,total:s.tables.length})}${((ne=_.solver)==null?void 0:ne.seconds)!=null?` · ${c("solvedIn",{s:_.solver.seconds})}`:""}`:`${s.hall.name} · ${s.hall.width} m × ${s.hall.height} m`})]}),h.jsxs("div",{className:"dash-card",children:[h.jsxs("div",{className:"dash-card-head",children:[h.jsx("h3",{children:c("warmthZonesTitle")}),h.jsx("span",{className:"micro-note",children:c("tablesCount",{n:s.tables.length})})]}),h.jsx("div",{className:"zone-bars",children:U.zones.map(G=>h.jsxs("div",{className:"zone-col",children:[h.jsx("span",{className:"zone-count",children:G.tables}),h.jsx("div",{className:"zone-track",children:h.jsx("div",{className:"zone-fill",style:{height:`${Math.max(G.tables?8:0,G.tables/M*100)}%`,background:G.color}})}),h.jsx("strong",{className:"zone-name",children:G.label}),h.jsx("span",{className:"zone-sub",children:G.range}),T&&h.jsx("span",{className:"zone-guests",children:c("guestsCount",{n:G.guests})})]},G.key))})]}),h.jsxs("div",{className:"dash-card",children:[h.jsxs("div",{className:"dash-card-head",children:[h.jsx("h3",{children:c("careReadinessTitle")}),h.jsx("span",{className:"micro-note",children:s.hall.name})]}),h.jsxs("ul",{className:"care-list",children:[h.jsxs("li",{className:"care-item",children:[h.jsx("span",{className:"care-dot warm"}),h.jsxs("div",{children:[h.jsx("strong",{children:c("elderlyCount",{n:U.elderly})}),h.jsx("p",{children:T?`${U.elderlyWarmOk}/${U.elderly} · ${c("allElderlyWarm")}`:c("elderlyMinLine",{min:I})})]})]}),h.jsxs("li",{className:"care-item",children:[h.jsx("span",{className:"care-dot wc"}),h.jsxs("div",{children:[h.jsx("strong",{children:c("wheelchairCount",{n:U.wheelchair})}),h.jsx("p",{children:T?`${U.wcAccessOk}/${U.wheelchair} · ${c("clearanceReserved",{n:U.clearanceSeats})}`:c("clearanceReserved",{n:U.clearanceSeats})})]})]}),h.jsxs("li",{className:"care-item",children:[h.jsx("span",{className:"care-dot apart"}),h.jsxs("div",{children:[h.jsxs("strong",{children:[c("keepApartPairs")," (",w.length,")"]}),h.jsx("div",{className:"care-pairs",children:w.map(G=>h.jsxs("span",{className:"care-pair-chip",children:[G.guestA," ≠ ",G.guestB,T&&G.tableA&&G.tableB&&h.jsxs(h.Fragment,{children:[" (",h.jsxs("button",{type:"button",className:"text-link",onClick:()=>t(G.tableA),children:["T",Mn(G.tableA)]})," / ",h.jsxs("button",{type:"button",className:"text-link",onClick:()=>t(G.tableB),children:["T",Mn(G.tableB)]}),")"]})]},G.id))})]})]}),z&&h.jsxs("li",{className:"care-item",children:[h.jsx("span",{className:"care-dot sage"}),h.jsxs("div",{children:[h.jsxs("strong",{children:[s.hall.width," m × ",s.hall.height," m"]}),h.jsx("p",{children:c("amenitiesSummary",{h:s.heaters.length,b:((ue=s.buffets)==null?void 0:ue.length)??0})})]})]})]})]})]}),T&&_.scorecard&&h.jsxs("section",{className:"dash-grid",children:[h.jsxs("div",{className:"dash-card",children:[h.jsxs("div",{className:"dash-card-head",children:[h.jsx("h3",{children:"Hard constraints & guest roles"}),h.jsx("span",{className:`stat-pill ${_.scorecard.hard_ok?"good":"bad"}`,children:_.scorecard.hard_ok?"All enforced":"Violation"})]}),h.jsx("ul",{className:"hc-grid",children:[["All guests seated",_.scorecard.hard_constraints.all_seated],["Table capacity",_.scorecard.hard_constraints.capacity_ok],["Families together",_.scorecard.hard_constraints.families_together],["Uncles kept apart",_.scorecard.hard_constraints.conflicts_apart],["Wheelchair spaces",_.scorecard.hard_constraints.wheelchair_reserved],["Elderly warmth floor",_.scorecard.hard_constraints.elderly_warmth],["Exits & routes clear",_.scorecard.hard_constraints.exits_clear]].map(([G,j])=>h.jsxs("li",{className:j?"hc-ok":"hc-bad",children:[h.jsx("i",{"aria-hidden":"true",children:j?"✓":"✕"}),h.jsx("span",{children:G})]},G))}),h.jsx("div",{className:"role-pills",children:[["Grandparents",_.scorecard.role_counts.grandparents],["Parents",_.scorecard.role_counts.parents],["Couples",_.scorecard.role_counts.couples],["Children",_.scorecard.role_counts.children],["Friends",_.scorecard.role_counts.friends],["Relatives",_.scorecard.role_counts.relatives],["Wheelchair",_.scorecard.role_counts.wheelchair],["VIP",_.scorecard.role_counts.vip]].map(([G,j])=>h.jsxs("span",{className:"role-pill",children:[h.jsx("span",{children:G}),h.jsx("strong",{children:j})]},G))})]}),h.jsxs("div",{className:"dash-card",children:[h.jsxs("div",{className:"dash-card-head",children:[h.jsx("h3",{children:"Soft preference balance"}),h.jsxs("span",{className:"score-pill",children:[_.scorecard.soft_scores.overall," / 100"]})]}),h.jsx("div",{className:"dash-warm-list",children:[["Winter comfort",_.scorecard.soft_scores.winter_comfort,"#d4891a"],[d.isWedding?"Mandap visibility":"Stage visibility",_.scorecard.soft_scores.mandap_visibility,"var(--terracotta)"],["VIP visibility",_.scorecard.soft_scores.vip_visibility,"#a9321e"],["Draft avoidance",_.scorecard.soft_scores.draft_avoidance,"#18707a"],["Family clustering",_.scorecard.soft_scores.family_clustering,"#25704c"],["Kids w/ parents",_.scorecard.soft_scores.children_with_parents,"#3b6f99"],["Friends together",_.scorecard.soft_scores.friends_together,"#7c5670"],["Walking comfort",_.scorecard.soft_scores.walking_comfort,"#9a7450"]].map(([G,j,X])=>h.jsxs("div",{className:"dash-warm-row",children:[h.jsx("span",{className:"dw-label",children:G}),h.jsx("span",{className:"dw-track",children:h.jsx("span",{className:"dw-fill",style:{width:`${Math.max(4,Math.min(100,j))}%`,background:X}})}),h.jsx("strong",{className:"dw-val",children:j})]},G))})]})]}),h.jsxs("section",{className:"dash-card dash-table-card",children:[h.jsxs("div",{className:"dash-card-head wrap",children:[h.jsxs("div",{children:[h.jsx("h3",{children:c("tableDirTitle")}),h.jsx("span",{className:"micro-note",children:c("tablesUnit",{n:O.length})})]}),h.jsxs("div",{className:"dash-table-controls",children:[h.jsx("div",{className:"lens-group",children:[["all",c("lensAll")],["occupied",c("filterOccupied")],["empty",c("filterEmpty")],["accessible",c("accessible")],["conflicts",c("lensKeepApart")]].map(([G,j])=>h.jsx("button",{type:"button",className:`lens-pill${m===G?" active":""}`,onClick:()=>p(G),children:j},G))}),h.jsxs("select",{className:"dash-sort",value:v,onChange:G=>S(G.target.value),"aria-label":"Sort tables",children:[h.jsx("option",{value:"number",children:c("sortTable")}),h.jsx("option",{value:"warmth",children:c("sortWarmth")}),h.jsx("option",{value:"seats",children:c("sortSeats")})]})]})]}),h.jsx("div",{className:"dash-table-scroll",children:h.jsxs("table",{className:"dash-table",children:[h.jsx("thead",{children:h.jsxs("tr",{children:[h.jsx("th",{children:c("colTable")}),h.jsx("th",{children:c("colZone")}),h.jsx("th",{children:c("colWarmth")}),h.jsx("th",{children:c("colOccupancy")}),h.jsx("th",{children:c("colFlags")}),h.jsx("th",{children:c("colGroups")})]})}),h.jsx("tbody",{children:O.map(G=>{const j=E.get(G.id),X=y.get(G.id)??[],B=X.reduce((re,Ae)=>re+Ae.wheelchair*L,0),D=Math.max(0,G.capacity-((j==null?void 0:j.groom)??0)-((j==null?void 0:j.bride)??0)-B);return h.jsxs("tr",{onClick:()=>t(G.id),children:[h.jsx("td",{children:h.jsx("span",{className:"dt-badge",style:{background:Ri(G.warmth),color:Or(G.warmth)},children:Mn(G.id)})}),h.jsx("td",{className:"dt-muted",children:G.row&&G.wing?`${s.arrangement==="fan"?c("arcLabel",{n:G.row}):c("rowLabel",{n:G.row})} · ${G.wing==="Left"?c("wingLeft"):c("wingRight")}`:`(${Math.round(G.x)}m, ${Math.round(G.y)}m)`}),h.jsx("td",{children:h.jsxs("span",{className:"dt-warm",children:[h.jsx("strong",{children:Math.round(G.warmth)}),h.jsx("span",{children:mx(G.warmth,c)})]})}),h.jsx("td",{children:h.jsxs("div",{className:"dt-occ",children:[h.jsxs("div",{className:"seat-bar",children:[d.hasSides?h.jsxs(h.Fragment,{children:[((j==null?void 0:j.groom)??0)>0&&h.jsx("span",{className:"sb groom",style:{flex:j.groom}}),((j==null?void 0:j.bride)??0)>0&&h.jsx("span",{className:"sb bride",style:{flex:j.bride}})]}):((j==null?void 0:j.groom)??0)+((j==null?void 0:j.bride)??0)>0&&h.jsx("span",{className:"sb attendee",style:{flex:((j==null?void 0:j.groom)??0)+((j==null?void 0:j.bride)??0)}}),B>0&&h.jsx("span",{className:"sb clear",style:{flex:B}}),D>0&&h.jsx("span",{className:"sb free",style:{flex:D}})]}),h.jsxs("span",{className:"dt-occ-num",children:[(j==null?void 0:j.used)??0,"/",G.capacity]})]})}),h.jsx("td",{children:h.jsxs("div",{className:"dt-flags",children:[G.accessible&&h.jsx("em",{className:"mini-tag wc",children:c("accessible")}),((j==null?void 0:j.elderly)??0)>0&&h.jsx("em",{className:"mini-tag elder",children:c("elderlyTag")}),b.has(G.id)&&h.jsx("em",{className:"mini-tag apart",children:c("lensKeepApart")})]})}),h.jsx("td",{className:"dt-groups",children:X.length?X.map(re=>re.id).join(", "):"—"})]},G.id)})})]})})]})]})}const hm=1.2,ja=.84;function _x(s,e,t,r){const o=[];for(const v of s)for(const S of v.members)o.push({kind:"guest",side:v.side,elderly:S.elderly,wheelchair:S.wheelchair,name:S.name}),S.wheelchair&&o.push({kind:"clear"},{kind:"clear"});for(;o.length<e;)o.push({kind:"empty"});const l=o.slice(0,e);if(!r)return l.map((v,S)=>{const y=-Math.PI/2+S*2*Math.PI/e;return{...v,angle:y,cx:t.x+1.15*Math.cos(y),cy:t.y+1.15*Math.sin(y)}});const c=Math.atan2(r.cy-t.y,r.cx-t.x),d=e<=6?1.85:e<=8?1.55:1.26,m=Math.PI*2-d,p=c+d/2;return l.map((v,S)=>{const y=e===1?.5:S/(e-1),E=p+y*m;return{...v,angle:E,cx:t.x+hm*Math.cos(E),cy:t.y+hm*Math.sin(E),facingDeg:E*180/Math.PI-90}})}function xx(s,e){const t=sc(s);return e(t==="Toasty"?"warmToasty":t==="Warm"?"warmWarm":t==="Mild"?"warmMild":"warmCool")}function vx(s,e,t){if(!s)return"";const r=s.toLowerCase();return r.includes("bridal")?(t==null?void 0:t.isWedding)===!1?"Speaker / VIP Door":e("doorBridal"):r.includes("groom")?(t==null?void 0:t.isWedding)===!1?"Staff / VIP Door":e("doorGroom"):r.includes("kitchen")?e("doorKitchen"):s}function ju({d:s,W:e,H:t,kind:r="door",t:o,theme:l}){const c=s.x,d=s.y,p=(s.width||(r==="entrance"?3.4:r==="exit"?1.7:1.6))/2,v=Math.min(p,.92),S=s.side||(d===0?"top":d===t?"bottom":c===0?"left":c===e?"right":"bottom"),y=S==="top"||S==="bottom",E=r==="exit"?S==="left"||S==="top"?-1:1:S==="left"||S==="top"?1:-1;if(y){const w=r==="exit"?"mp-door-leaf exit":r==="entrance"?"mp-door-leaf entrance":"mp-door-leaf",b=r==="exit"?"mp-door-arc exit":"mp-door-arc";return h.jsxs("g",{className:`mp-door ${r}`,children:[h.jsx("line",{x1:c-p,y1:d,x2:c+p,y2:d,className:r==="entrance"?"mp-door-gap entrance":"mp-door-gap"}),h.jsx("line",{x1:c-p,y1:d,x2:c-p,y2:d+E*v,className:w}),h.jsx("line",{x1:c+p,y1:d,x2:c+p,y2:d+E*v,className:w}),h.jsx("path",{d:`M ${c-p} ${d+E*v} A ${v} ${v} 0 0 ${E>0?0:1} ${c-p+v} ${d}`,className:b}),h.jsx("path",{d:`M ${c+p} ${d+E*v} A ${v} ${v} 0 0 ${E>0?1:0} ${c+p-v} ${d}`,className:b}),r==="entrance"&&h.jsxs("g",{children:[h.jsx("path",{d:`M ${c-.36} ${d+.68} L ${c} ${d+.24} L ${c+.36} ${d+.68}`,className:"mp-entrance-chevron"}),h.jsx("rect",{x:c-2.6,y:d+.9,width:"5.2",height:"0.86",rx:"0.43",className:"mp-entrance-pill"}),h.jsx("text",{x:c,y:d+1.34,className:"mp-entrance-text",textAnchor:"middle",dominantBaseline:"central",children:o("mainEntrance")})]}),r==="door"&&s.label!==""&&h.jsx("text",{x:c,y:S==="top"?-.68:d+1.25,className:"mp-arch-label",textAnchor:"middle",dominantBaseline:"central",children:vx(s.label,o,l)||"door"})]})}return h.jsxs("g",{className:`mp-door ${r}`,children:[h.jsx("line",{x1:c,y1:d-p,x2:c,y2:d+p,className:"mp-door-gap"}),h.jsx("line",{x1:c,y1:d-p,x2:c+E*v,y2:d-p,className:"mp-door-leaf exit"}),h.jsx("line",{x1:c,y1:d+p,x2:c+E*v,y2:d+p,className:"mp-door-leaf exit"}),h.jsx("path",{d:`M ${c+E*v} ${d-p} A ${v} ${v} 0 0 ${E>0?1:0} ${c} ${d-p+v}`,className:"mp-door-arc exit"}),h.jsx("path",{d:`M ${c+E*v} ${d+p} A ${v} ${v} 0 0 ${E>0?0:1} ${c} ${d+p-v}`,className:"mp-door-arc exit"}),r==="exit"?(()=>{const w=o("exit"),b=Math.max(1.56,Math.min(2.75,w.length*.26+.5)),x=S==="left"?-b/2-.38:e+b/2+.38;return h.jsxs(h.Fragment,{children:[h.jsx("rect",{x:x-b/2,y:d-.38,width:b,height:"0.76",rx:"0.18",className:"mp-exit-badge"}),h.jsx("text",{x,y:d+.01,className:"mp-exit-text",style:w.length>5?{fontSize:"0.33px"}:void 0,textAnchor:"middle",dominantBaseline:"central",children:w})]})})():h.jsx("text",{x:S==="left"?-.72:e+.72,y:d,className:"arch-label",textAnchor:"middle",dominantBaseline:"central",transform:`rotate(${S==="left"?-90:90} ${S==="left"?-.72:e+.72} ${d})`,children:"door"})]})}function yx({s,W:e,H:t,t:r}){const[o,l]=s.start,[c,d]=s.end,m=Math.abs(d-l)<.01,p=(o+c)/2,v=(l+d)/2,S=(s.label||"").toLowerCase().includes("verandah")?r("openVerandah"):r("openSide");if(m){const I=l===0,L=I?-.68:t+.85,U=I?1:-1,O=Math.abs(c-o),M=Math.max(2,Math.floor(O/8)),P=Array.from({length:M},(Y,z)=>Math.min(o,c)+O*(z+1)/(M+1));return h.jsxs("g",{className:"open-group",children:[h.jsx("line",{x1:o,y1:l,x2:c,y2:d,className:"open-side-bg"}),h.jsx("line",{x1:o,y1:l,x2:c,y2:d,className:"open-side"}),P.map(Y=>h.jsx("path",{d:`M ${Y-.24} ${l+U*.22} L ${Y} ${l+U*.52} L ${Y+.24} ${l+U*.22}`,className:"breeze-arrow"},Y)),h.jsx("text",{x:p,y:L,className:"arch-label breeze",textAnchor:"middle",dominantBaseline:"central",children:S})]})}const y=o===0,E=y?-.88:e+.88,w=y?1:-1,b=y?-90:90,x=Math.abs(d-l),_=Math.max(2,Math.floor(x/6.5)),T=Array.from({length:_},(I,L)=>Math.min(l,d)+x*(L+1)/(_+1));return h.jsxs("g",{className:"open-group",children:[h.jsx("line",{x1:o,y1:l,x2:c,y2:d,className:"open-side-bg"}),h.jsx("line",{x1:o,y1:l,x2:c,y2:d,className:"open-side"}),T.map(I=>h.jsx("path",{d:`M ${o+w*.22} ${I-.24} L ${o+w*.52} ${I} L ${o+w*.22} ${I+.24}`,className:"breeze-arrow"},I)),h.jsx("text",{x:E,y:v,className:"arch-label breeze",textAnchor:"middle",dominantBaseline:"central",transform:`rotate(${b} ${E} ${v})`,children:S})]})}function Sx(s,e,t,r,o){if(o)return{x:s.x,y:s.y,moved:!1,labelDy:-.62};let l=null,c=1/0;for(const S of e){const y=Math.hypot(s.x-S.x,s.y-S.y);y<c&&(c=y,l=S)}if(!l||c>=1.75)return{x:s.x,y:s.y,moved:!1,labelDy:-.62};const d=s.x<t*.25,m=s.x>t*.75,p=s.y<r*.25,v=s.y>r*.75;return(d||m)&&(p||v)?{x:d?.68:t-.68,y:p?.68:r-.68,moved:!0,corner:!0,labelDx:d?.05:-.05,labelDy:p?-.98:1.08}:{x:s.x,y:s.y,moved:!1,labelDy:-.62}}function fm(s,e,t=1.25,r=t,o=.14){const l=e.x-s.x,c=e.y-s.y,d=Math.hypot(l,c)||1,m=-c/d,p=l/d,v=s.x+l/d*t,S=s.y+c/d*t,y=e.x-l/d*r,E=e.y-c/d*r,w=(s.x+e.x)/2+m*Math.min(3.2,d*o),b=(s.y+e.y)/2+p*Math.min(3.2,d*o);return{d:`M ${v} ${S} Q ${w} ${b} ${y} ${E}`,mx:(v+2*w+y)/4,my:(S+2*b+E)/4}}function Mx({wedding:s,tableUnits:e,tableStats:t,conflictPairs:r,conflictTables:o,brokenTables:l,selected:c,onSelect:d,diff:m,lens:p,searchMatches:v,focusPairId:S,showRoutes:y=!0,showSightlines:E=!1}){var ee;const{t:w}=qi(),{theme:b}=Li(),[x,_]=je.useState(null),[T,I]=je.useState(1),[L,U]=je.useState({x:0,y:0}),[O,M]=je.useState(!1),P=je.useRef(null),Y=je.useRef(!1),z=je.useRef(null),Z=.75,k=3,se=.25,{hall:W,tables:ne,heaters:ue,doors:G,open_sides:j,features:X=[],stage:B,mandap:D,buffets:re=[],main_entrance:Ae,emergency_exits:J=[],walkways:pe=[],accessible_routes:Me=[],washroom:Fe}=s,_e=W.width,we=W.height,at=!!(D&&B),ze=je.useMemo(()=>new Map(ne.map(N=>[N.id,N])),[ne]),gt=je.useMemo(()=>new Set(v??[]),[v]),Qe=m&&m.fits!==!1,et=Qe?m.moved??[]:[],bt=Qe?(ee=m.new_unit)==null?void 0:ee.table:null,Dt=je.useMemo(()=>new Set(et.flatMap(N=>[N.from,N.to])),[et]),qt=N=>{const te=t.get(N.id);return gt.size>0?gt.has(N.id):p==="elderly"?(te==null?void 0:te.elderly)>0:p==="wheelchair"?N.accessible||(te==null?void 0:te.wheelchair)>0:p==="conflicts"?o.has(N.id):p==="open"?((te==null?void 0:te.free)??N.capacity)>0:!0},Pt=gt.size>0||p&&p!=="all"&&p!=="warmth",ht=je.useMemo(()=>{const N=x||c;return r.filter(te=>!te.tableA||!te.tableB||te.tableA===te.tableB?!1:!!(S&&te.id===S||p==="conflicts"||N&&(te.tableA===N||te.tableB===N)))},[r,x,c,p,S]),_t=x?ze.get(x):null,Gt=x?t.get(x):null,Kt=x?e.get(x)??[]:[],Xt=at?2.8:1.9,Q=at?2.1:1.9,sn=at?2.9:1.9,Bt=-Xt,It=-Q,De=_e+Xt*2,Vt=we+Q+sn;je.useEffect(()=>{I(1),U({x:0,y:0})},[W.id,_e,we]);const it=N=>Math.max(Z,Math.min(k,Math.round(N*100)/100)),tt=(N,te,me)=>{const Re=Math.max(0,(De-De/me)*.58),Ge=Math.max(0,(Vt-Vt/me)*.58);return{x:Math.max(-Re,Math.min(Re,N)),y:Math.max(-Ge,Math.min(Ge,te))}},F=N=>{const te=it(N);I(te),U(me=>te<=1?{x:0,y:0}:tt(me.x,me.y,te))},A=()=>F(T+se),oe=()=>F(T-se),Ee=()=>{I(1),U({x:0,y:0})},ye=De/T,Pe=Vt/T,Ie=Bt+(De-ye)/2+L.x,xe=It+(Vt-Pe)/2+L.y,ve=N=>{T<=1||N.button!==0||(P.current={clientX:N.clientX,clientY:N.clientY,startPan:L},Y.current=!1,M(!0))},Ne=N=>{if(!P.current||!z.current)return;const te=N.clientX-P.current.clientX,me=N.clientY-P.current.clientY;(Math.abs(te)>4||Math.abs(me)>4)&&(Y.current=!0);const Re=z.current.getBoundingClientRect(),Ge=ye/(Re.width||1),Se=Pe/(Re.height||1);U(tt(P.current.startPan.x-te*Ge,P.current.startPan.y-me*Se,T))},V=()=>{P.current=null,M(!1)},$=N=>{!N.ctrlKey&&!N.metaKey||(N.preventDefault(),F(T+(N.deltaY<0?se:-se)))};return h.jsxs("div",{className:"floor-wrap",children:[h.jsx("div",{ref:z,className:`floor-viewport${T>1?" is-zoomed":""}${O?" is-dragging":""}`,onPointerDown:ve,onPointerMove:Ne,onPointerUp:V,onPointerLeave:V,onWheel:$,onDoubleClick:N=>{N.target.closest(".tbl")||Ee()},children:h.jsxs("svg",{className:"floor",viewBox:`${Ie} ${xe} ${ye} ${Pe}`,role:"group","aria-label":`${W.name} floor plan`,children:[h.jsxs("defs",{children:[h.jsxs("radialGradient",{id:"heat-wash",cx:"50%",cy:"50%",r:"50%",children:[h.jsx("stop",{offset:"0%",stopColor:"#D98A2B",stopOpacity:"0.24"}),h.jsx("stop",{offset:"45%",stopColor:"#E4A94F",stopOpacity:"0.10"}),h.jsx("stop",{offset:"100%",stopColor:"#E4A94F",stopOpacity:"0"})]}),h.jsx("pattern",{id:"draft-grid",width:"2",height:"2",patternUnits:"userSpaceOnUse",children:h.jsx("path",{d:"M 2 0 L 0 0 0 2",fill:"none",stroke:"rgba(110, 96, 76, 0.08)",strokeWidth:"0.035"})}),h.jsxs("pattern",{id:"parquet",width:"1.2",height:"1.2",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:[h.jsx("rect",{width:"1.2",height:"1.2",fill:"rgba(222, 206, 179, 0.25)"}),h.jsx("line",{x1:"0",y1:"0",x2:"0",y2:"1.2",stroke:"rgba(146, 118, 82, 0.16)",strokeWidth:"0.045"}),h.jsx("line",{x1:"0.6",y1:"0",x2:"0.6",y2:"1.2",stroke:"rgba(146, 118, 82, 0.10)",strokeWidth:"0.035"})]}),h.jsxs("pattern",{id:"mp-mandap-weave",width:"0.8",height:"0.8",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:[h.jsx("rect",{width:"0.8",height:"0.8",fill:b.isWedding?"#FFECC8":b.palette3d.stage}),h.jsx("line",{x1:"0",y1:"0",x2:"0",y2:"0.8",stroke:b.swatch,strokeOpacity:"0.22",strokeWidth:"0.075"})]}),h.jsx("marker",{id:"arrowhead",viewBox:"0 0 10 10",refX:"7.5",refY:"5",markerWidth:"4.6",markerHeight:"4.6",orient:"auto-start-reverse",children:h.jsx("path",{d:"M 0 1 L 9 5 L 0 9 z",fill:"#8C5214"})}),h.jsx("filter",{id:"disc-shadow",x:"-30%",y:"-30%",width:"160%",height:"160%",children:h.jsx("feDropShadow",{dx:"0",dy:"0.08",stdDeviation:"0.12",floodColor:"#2C2115",floodOpacity:"0.18"})}),h.jsx("filter",{id:"pill-shadow",x:"-30%",y:"-40%",width:"160%",height:"180%",children:h.jsx("feDropShadow",{dx:"0",dy:"0.07",stdDeviation:"0.1",floodColor:"#2C2115",floodOpacity:"0.18"})}),h.jsx("clipPath",{id:"hall-clip",children:h.jsx("rect",{x:"0",y:"0",width:_e,height:we,rx:"0.2"})})]}),h.jsxs("g",{className:"crop-marks",children:[h.jsx("path",{d:`M ${-Xt+.6} ${-.8} L ${-Xt+.6} ${-Q+.5} L ${-.8} ${-Q+.5}`}),h.jsx("path",{d:`M ${_e+.8} ${-Q+.5} L ${_e+Xt-.6} ${-Q+.5} L ${_e+Xt-.6} ${-.8}`}),h.jsx("path",{d:`M ${-Xt+.6} ${we+.8} L ${-Xt+.6} ${we+sn-.5} L ${-.8} ${we+sn-.5}`}),h.jsx("path",{d:`M ${_e+.8} ${we+sn-.5} L ${_e+Xt-.6} ${we+sn-.5} L ${_e+Xt-.6} ${we+.8}`})]}),h.jsx("rect",{x:"0",y:"0",width:_e,height:we,rx:"0.2",className:"hall-floor"}),h.jsx("rect",{x:"0",y:"0",width:_e,height:we,rx:"0.2",fill:"url(#draft-grid)"}),h.jsxs("g",{clipPath:"url(#hall-clip)",children:[ue.map(N=>h.jsx("circle",{cx:N.x,cy:N.y,r:at?8.2:9.2,fill:"url(#heat-wash)",className:"heat-wash"},`wash-${N.id}`)),at&&pe.map(N=>h.jsxs("g",{children:[h.jsx("rect",{x:N.x,y:N.y,width:N.w,height:N.h,className:N.id==="W-main"?"mp-aisle-main":"mp-aisle-cross"}),N.id==="W-main"&&h.jsxs(h.Fragment,{children:[h.jsx("line",{x1:N.x+.14,y1:N.y,x2:N.x+.14,y2:N.y+N.h,className:"mp-runner-edge"}),h.jsx("line",{x1:N.x+N.w-.14,y1:N.y,x2:N.x+N.w-.14,y2:N.y+N.h,className:"mp-runner-edge"}),h.jsxs("text",{x:_e/2,y:we*.72,className:"mp-aisle-label",textAnchor:"middle",dominantBaseline:"central",transform:`rotate(-90 ${_e/2} ${we*.72})`,children:[w("mainWalkway")," · ",N.w.toFixed(1)," m"]})]})]},N.id)),at&&(E||x||c)&&ne.map(N=>{const te=x===N.id||c===N.id;return!E&&!te?null:h.jsx("line",{x1:N.x,y1:N.y,x2:D.cx,y2:D.cy,className:te?"mp-sightline active":"mp-sightline"},`sl-${N.id}`)}),at&&y&&Me.map(N=>h.jsx("path",{d:N.d,className:"mp-accessible-route"},N.id))]}),at?h.jsxs("text",{x:_e/2,y:-1.08,className:"mp-front-caption",textAnchor:"middle",children:[w("frontOfHall")," — ",_e," m × ",we," m · ",w("tablesCount",{n:ne.length})]}):h.jsxs("text",{x:_e-.1,y:-.62,className:"dim-label",textAnchor:"end",children:[_e," m × ",we," m"]}),X.map((N,te)=>N.type==="dance_floor"?h.jsxs("g",{children:[h.jsx("rect",{x:N.x,y:N.y,width:N.width,height:N.height,rx:"0.22",fill:"url(#parquet)",className:"dance-floor"}),h.jsx("rect",{x:N.x+.25,y:N.y+.25,width:N.width-.5,height:N.height-.5,rx:"0.12",className:"dance-floor-inner"}),h.jsx("text",{x:N.x+N.width/2,y:N.y+N.height/2,className:"feature-label",textAnchor:"middle",dominantBaseline:"central",children:w("danceFloor")})]},te):null),h.jsx("rect",{x:"0",y:"0",width:_e,height:we,rx:"0.2",className:at?"mp-wall":"hall-wall"}),j.map(N=>h.jsx(yx,{s:N,W:_e,H:we,t:w},N.id)),B&&h.jsxs("g",{className:"mp-stage-group",filter:"url(#disc-shadow)",children:[h.jsx("rect",{x:B.x,y:B.y,width:B.w,height:B.h,rx:"0.3",className:"mp-stage"}),h.jsx("rect",{x:B.x+.24,y:B.y+.24,width:B.w-.48,height:B.h-.48,rx:"0.18",className:"mp-stage-trim"}),[B.steps_left,B.steps_right].filter(Boolean).map((N,te)=>h.jsxs("g",{children:[h.jsx("rect",{x:N.x,y:N.y,width:N.w,height:N.h,className:"mp-steps"}),h.jsx("line",{x1:N.x,y1:N.y+N.h*.35,x2:N.x+N.w,y2:N.y+N.h*.35,className:"mp-step-line"}),h.jsx("line",{x1:N.x,y1:N.y+N.h*.7,x2:N.x+N.w,y2:N.y+N.h*.7,className:"mp-step-line"})]},te)),B.ramp&&h.jsxs("g",{children:[h.jsx("rect",{x:B.ramp.x,y:B.ramp.y,width:B.ramp.w,height:B.ramp.h,rx:"0.12",className:"mp-ramp"}),h.jsx("path",{d:`M ${B.ramp.x+B.ramp.w-.42} ${B.ramp.y+B.ramp.h/2} L ${B.ramp.x+.42} ${B.ramp.y+B.ramp.h/2}`,className:"mp-ramp-arrow"}),h.jsx("path",{d:`M ${B.ramp.x+.82} ${B.ramp.y+B.ramp.h/2-.26} L ${B.ramp.x+.4} ${B.ramp.y+B.ramp.h/2} L ${B.ramp.x+.82} ${B.ramp.y+B.ramp.h/2+.26}`,className:"mp-ramp-arrow"}),h.jsx("text",{x:B.ramp.x+B.ramp.w/2+.18,y:B.ramp.y+B.ramp.h+.44,className:"mp-arch-label access",textAnchor:"middle",dominantBaseline:"central",children:w("stageRamp")})]}),at?h.jsxs(h.Fragment,{children:[h.jsx("text",{x:B.x+(D.x-B.x)/2,y:B.y+B.h*.52,className:"mp-stage-side-label",textAnchor:"middle",dominantBaseline:"central",children:w("stage")}),h.jsx("text",{x:D.x+D.w+(B.x+B.w-(D.x+D.w))/2,y:B.y+B.h*.52,className:"mp-stage-side-label",textAnchor:"middle",dominantBaseline:"central",children:w("stage")}),b.isWedding?h.jsxs(h.Fragment,{children:[h.jsx("rect",{x:D.x,y:D.y,width:D.w,height:D.h,rx:"0.2",fill:"url(#mp-mandap-weave)",className:"mp-mandap"}),h.jsx("line",{x1:D.x,y1:D.y,x2:D.x+D.w,y2:D.y+D.h,className:"mp-drape"}),h.jsx("line",{x1:D.x+D.w,y1:D.y,x2:D.x,y2:D.y+D.h,className:"mp-drape"}),h.jsx("rect",{x:D.cx-.56,y:D.cy-.56,width:"1.12",height:"1.12",rx:"0.08",className:"mp-kund-outer"}),h.jsx("rect",{x:D.cx-.32,y:D.cy-.32,width:"0.64",height:"0.64",rx:"0.06",className:"mp-kund-inner"}),h.jsx("circle",{cx:D.cx,cy:D.cy,r:"0.15",className:"mp-kund-fire"}),[[D.x,D.y],[D.x+D.w,D.y],[D.x,D.y+D.h],[D.x+D.w,D.y+D.h]].map(([N,te],me)=>h.jsx("circle",{cx:N,cy:te,r:"0.22",className:"mp-pillar"},me)),h.jsx("text",{x:D.cx,y:D.y+D.h-.4,className:"mp-mandap-label",textAnchor:"middle",dominantBaseline:"central",children:w("mandap")})]}):b.id==="corporate"?h.jsxs("g",{children:[h.jsx("rect",{x:B.x+2.4,y:B.y+.32,width:B.w-4.8,height:"0.22",rx:"0.08",fill:b.swatch,opacity:"0.85"}),h.jsx("rect",{x:D.cx-1.3,y:D.cy-.55,width:"2.6",height:"1.1",rx:"0.18",fill:"#ffffff",stroke:b.swatch,strokeWidth:"0.1"}),h.jsx("text",{x:D.cx,y:D.cy,className:"mp-mandap-label",textAnchor:"middle",dominantBaseline:"central",children:b.focal})]}):b.id==="concert"?h.jsxs("g",{children:[h.jsx("rect",{x:B.x+.7,y:B.y+.55,width:"1.1",height:"2.2",rx:"0.14",fill:"#3a2640",opacity:"0.82"}),h.jsx("rect",{x:B.x+B.w-1.8,y:B.y+.55,width:"1.1",height:"2.2",rx:"0.14",fill:"#3a2640",opacity:"0.82"}),h.jsx("text",{x:D.cx,y:D.cy+.15,className:"mp-mandap-label",style:{fontSize:"0.72px"},textAnchor:"middle",dominantBaseline:"central",children:b.focal})]}):h.jsxs("g",{children:[h.jsx("rect",{x:D.cx-2.6,y:D.cy-.65,width:"5.2",height:"1.3",rx:"0.22",fill:"#fcfefb",stroke:b.swatch,strokeWidth:"0.11"}),h.jsx("text",{x:D.cx,y:D.cy,className:"mp-mandap-label",textAnchor:"middle",dominantBaseline:"central",children:b.focal})]})]}):h.jsx("text",{x:B.x+B.w/2,y:B.y+B.h/2,className:"mp-mandap-label",textAnchor:"middle",dominantBaseline:"central",children:w("stage")})]}),re.map(N=>{const te=N.station_count||4,me=(N.w-.8-.4*(te-1))/te;return h.jsxs("g",{className:"mp-buffet-group",children:[h.jsx("rect",{x:N.x,y:N.y,width:N.w,height:N.h,rx:"0.2",className:"mp-buffet"}),h.jsx("line",{x1:N.x,y1:N.y+.12,x2:N.x+N.w,y2:N.y+.12,className:"mp-buffet-front"}),Array.from({length:te},(Re,Ge)=>h.jsx("rect",{x:N.x+.4+Ge*(me+.4),y:N.y+.28,width:me,height:"0.46",rx:"0.08",className:"mp-chafing"},Ge)),h.jsx("text",{x:N.x+N.w/2,y:N.y+1.1,className:"mp-buffet-title",textAnchor:"middle",dominantBaseline:"central",children:N.id==="B1"?w("buffet1"):N.id==="B2"?w("buffet2"):N.label}),h.jsx("text",{x:N.x+N.w/2,y:N.y+1.56,className:"mp-buffet-sub",textAnchor:"middle",dominantBaseline:"central",children:N.id==="B1"?w("buffet1Sub"):N.id==="B2"?w("buffet2Sub"):N.sub})]},N.id)}),G.map(N=>h.jsx(ju,{d:N,W:_e,H:we,kind:"door",t:w,theme:b},N.id)),J.map(N=>h.jsx(ju,{d:N,W:_e,H:we,kind:"exit",t:w,theme:b},N.id)),Ae&&h.jsx(ju,{d:Ae,W:_e,H:we,kind:"entrance",t:w,theme:b}),at&&h.jsxs("g",{className:"mp-geom-center",pointerEvents:"none",children:[h.jsx("line",{x1:_e/2-.65,y1:we/2,x2:_e/2+.65,y2:we/2,className:"mp-center-line"}),h.jsx("line",{x1:_e/2,y1:we/2-.65,x2:_e/2,y2:we/2+.65,className:"mp-center-line"}),h.jsx("circle",{cx:_e/2,cy:we/2,r:"0.22",className:"mp-center-dot"})]}),ne.map(N=>{const te=e.get(N.id)??[],me=_x(te,N.capacity,N,D),Re=t.get(N.id),Ge=(Re==null?void 0:Re.used)??0,Se=c===N.id,Ve=x===N.id,Ze=qt(N)||Se||Ve||Dt.has(N.id)||bt===N.id,Le=Pt&&!Ze,pt=l.has(N.id),Nt=o.has(N.id),cn=D?Math.atan2(D.cy-N.y,D.cx-N.x):null,gn=`Table ${Mn(N.id)}, warmth ${Math.round(N.warmth)} (${sc(N.warmth)}), ${Ge} of ${N.capacity} seats used${N.accessible?", wheelchair accessible":""}`;return h.jsxs("g",{className:`tbl${Le?" dimmed":""}${Se?" is-selected":""}`,tabIndex:0,role:"button","aria-label":gn,"aria-pressed":Se,onClick:()=>{Y.current||d(Se?null:N.id)},onMouseEnter:()=>_(N.id),onMouseLeave:()=>_(vt=>vt===N.id?null:vt),onFocus:()=>_(N.id),onBlur:()=>_(vt=>vt===N.id?null:vt),onKeyDown:vt=>{(vt.key==="Enter"||vt.key===" ")&&(vt.preventDefault(),d(Se?null:N.id))},children:[h.jsx("title",{children:gn}),gt.has(N.id)&&h.jsx("circle",{cx:N.x,cy:N.y,r:"1.62",className:"ring-search"}),Dt.has(N.id)&&h.jsx("circle",{cx:N.x,cy:N.y,r:"1.62",className:"ring-moved"}),bt===N.id&&h.jsx("circle",{cx:N.x,cy:N.y,r:"1.64",className:"ring-new"}),N.accessible&&h.jsx("circle",{cx:N.x,cy:N.y,r:ja+.14,className:"ring-access"}),Se&&h.jsx("circle",{cx:N.x,cy:N.y,r:ja+.25,className:"ring-selected"}),h.jsx("circle",{cx:N.x,cy:N.y,r:ja,fill:Ri(N.warmth),filter:Se||Ve?"url(#disc-shadow)":void 0,className:`table-disc${Se?" selected":""}`}),cn!==null&&h.jsx("circle",{cx:N.x+Math.cos(cn)*(ja-.15),cy:N.y+Math.sin(cn)*(ja-.15),r:"0.085",fill:Or(N.warmth),opacity:"0.72",pointerEvents:"none"}),p==="warmth"?h.jsxs(h.Fragment,{children:[h.jsx("text",{x:N.x,y:N.y-.04,className:"table-no",fill:Or(N.warmth),textAnchor:"middle",children:Math.round(N.warmth)}),h.jsxs("text",{x:N.x,y:N.y+.4,className:"table-count",fill:Or(N.warmth),textAnchor:"middle",children:["T",Mn(N.id)]})]}):h.jsxs(h.Fragment,{children:[h.jsx("text",{x:N.x,y:N.y-.05,className:"table-no",fill:Or(N.warmth),textAnchor:"middle",children:Mn(N.id)}),h.jsxs("text",{x:N.x,y:N.y+.4,className:"table-count",fill:Or(N.warmth),textAnchor:"middle",children:[Ge,"/",N.capacity]})]}),me.map((vt,Tn)=>{if(vt.kind==="empty")return h.jsx("circle",{cx:vt.cx,cy:vt.cy,r:"0.14",className:"seat-empty"},Tn);if(vt.kind==="clear")return h.jsx("circle",{cx:vt.cx,cy:vt.cy,r:"0.15",className:"seat-clear"},Tn);const Xr=`seat ${b.hasSides?vt.side:"attendee"}${vt.elderly?" elderly":""}`;return vt.wheelchair?h.jsxs("g",{children:[h.jsx("rect",{x:vt.cx-.18,y:vt.cy-.18,width:"0.36",height:"0.36",rx:"0.08",className:Xr}),h.jsx("circle",{cx:vt.cx,cy:vt.cy,r:"0.065",className:"wc-dot"})]},Tn):h.jsxs("g",{children:[vt.elderly&&h.jsx("circle",{cx:vt.cx,cy:vt.cy,r:"0.245",className:"seat-elder-halo"}),h.jsx("circle",{cx:vt.cx,cy:vt.cy,r:"0.17",className:Xr})]},Tn)}),pt?h.jsxs("g",{className:"marker-broken",children:[h.jsx("circle",{cx:N.x+.8,cy:N.y-.82,r:"0.26",className:"badge-broken"}),h.jsx("text",{x:N.x+.8,y:N.y-.81,className:"badge-mark",textAnchor:"middle",dominantBaseline:"central",children:"!"})]}):Nt?h.jsxs("g",{className:"marker-conflict",transform:`translate(${N.x+.82} ${N.y-.82})`,children:[h.jsx("rect",{x:"-0.2",y:"-0.2",width:"0.4",height:"0.4",rx:"0.06",transform:"rotate(45)",className:"badge-apart"}),h.jsx("circle",{cx:"0",cy:"0",r:"0.065",fill:"#FFFDF8"})]}):null]},N.id)}),ue.map(N=>{const te=Sx(N,ne,_e,we,at);return h.jsxs("g",{className:"heater-mark",children:[te.moved&&!te.corner&&h.jsx("line",{x1:te.x,y1:te.y,x2:N.x,y2:N.y,className:"heater-leader"}),h.jsx("circle",{cx:te.x,cy:te.y,r:"0.62",className:"heater-ripple"}),h.jsx("circle",{cx:te.x,cy:te.y,r:"0.38",className:"heater-ring"}),h.jsx("circle",{cx:te.x,cy:te.y,r:"0.16",className:"heater-core"}),h.jsx("text",{x:te.x+(te.labelDx??0),y:te.y+(te.labelDy??-.62),className:"heater-tag",textAnchor:"middle",dominantBaseline:"central",children:N.id})]},N.id)}),Fe&&h.jsxs("g",{className:"mp-washroom-sign",transform:`translate(${_e-6.6} ${we+1.32})`,children:[h.jsx("rect",{x:"0",y:"-0.5",width:"6.2",height:"1.05",rx:"0.26",className:"mp-wc-pill"}),h.jsx("text",{x:"0.45",y:"-0.08",className:"mp-wc-title",dominantBaseline:"central",children:w("washrooms")}),h.jsx("text",{x:"0.45",y:"0.28",className:"mp-wc-sub",dominantBaseline:"central",children:w("accessibleWc")})]}),ht.map(N=>{const te=ze.get(N.tableA),me=ze.get(N.tableB);if(!te||!me)return null;const Re=fm(te,me,1.38,1.38,.24);return h.jsxs("g",{className:"pair-arc-group",children:[h.jsx("path",{d:Re.d,className:"pair-arc-halo"}),h.jsx("path",{d:Re.d,className:"pair-arc"}),h.jsx("rect",{x:Re.mx-1.35,y:Re.my-.36,width:"2.7",height:"0.72",rx:"0.36",filter:"url(#pill-shadow)",className:"pair-pill"}),h.jsx("text",{x:Re.mx,y:Re.my+.02,className:"pair-pill-text",textAnchor:"middle",dominantBaseline:"central",children:w("keptApartPill")})]},`pair-${N.id}`)}),et.map(N=>{const te=ze.get(N.from),me=ze.get(N.to);if(!te||!me)return null;const Re=fm(te,me,1.54,1.68,.19);return h.jsx("path",{d:Re.d,pathLength:"100",className:"move-arrow",markerEnd:"url(#arrowhead)"},`arrow-${N.id}`)})]})}),h.jsxs("div",{className:"hover-strip","aria-live":"polite",children:[h.jsx("div",{className:"hover-strip-info",children:_t?h.jsxs(h.Fragment,{children:[h.jsxs("span",{className:"hs-title",children:[h.jsx("span",{className:"hs-swatch",style:{background:Ri(_t.warmth)}}),w("tableLabel",{n:Mn(_t.id)})]}),h.jsx("span",{className:"hs-sep",children:"·"}),h.jsxs("span",{children:[xx(_t.warmth,w)," (",Math.round(_t.warmth),")"]}),h.jsx("span",{className:"hs-sep",children:"·"}),h.jsxs("span",{children:[(Gt==null?void 0:Gt.used)??0,"/",_t.capacity]}),_t.row&&_t.wing&&h.jsxs(h.Fragment,{children:[h.jsx("span",{className:"hs-sep",children:"·"}),h.jsxs("span",{children:[s.arrangement==="fan"?w("arcLabel",{n:_t.row}):w("rowLabel",{n:_t.row})," ","· ",_t.wing==="Left"?w("wingLeft"):w("wingRight")]})]}),_t.accessible&&h.jsxs(h.Fragment,{children:[h.jsx("span",{className:"hs-sep",children:"·"}),h.jsx("span",{className:"hs-accent",children:w("accessible")})]}),Kt.length>0&&h.jsxs(h.Fragment,{children:[h.jsx("span",{className:"hs-sep",children:"·"}),h.jsx("span",{className:"hs-groups",children:Kt.map(N=>N.id).join(", ")})]})]}):h.jsx("span",{className:"hs-idle",children:at?b.isWedding?w("hoverIdleMandap",{y:D.cy,cy:we/2}):`${b.focal} is at front-centre (y = ${D.cy} m, not hall centre ${we/2} m). Hover or click any table to inspect guests & sightline.`:w("hoverIdle")})}),h.jsxs("div",{className:"zoom-controls",role:"group","aria-label":"Floor plan zoom",children:[h.jsx("button",{type:"button",className:"zoom-btn",onClick:oe,disabled:T<=Z,title:"Zoom out","aria-label":"Zoom out",children:"−"}),h.jsxs("button",{type:"button",className:"zoom-readout",onClick:Ee,title:"Reset zoom to 100%","aria-label":`Zoom ${Math.round(T*100)}%, click to reset`,children:[Math.round(T*100),"%"]}),h.jsx("button",{type:"button",className:"zoom-btn",onClick:A,disabled:T>=k,title:"Zoom in","aria-label":"Zoom in",children:"+"})]})]})]})}function Ex({hasMandap:s=!1}){const{t:e}=qi(),{theme:t}=Li();return h.jsxs("div",{className:"legend mp-legend",children:[h.jsxs("div",{className:"legend-warmth",children:[h.jsx("span",{className:"legend-end",children:e("cooler")}),h.jsx("span",{className:"legend-bar",style:{background:ux}}),h.jsx("span",{className:"legend-end",children:e("warmer")})]}),h.jsxs("ul",{className:"legend-keys",children:[s&&h.jsxs("li",{children:[h.jsx("i",{className:"mk-mandap"}),t.isWedding?e("legendMandap"):t.focal]}),t.hasSides?h.jsxs(h.Fragment,{children:[h.jsxs("li",{children:[h.jsx("i",{className:"key-dot groom"}),t.isWedding?e("groom"):t.sideA]}),h.jsxs("li",{children:[h.jsx("i",{className:"key-dot bride"}),t.isWedding?e("bride"):t.sideB]})]}):h.jsxs("li",{children:[h.jsx("i",{className:"key-dot attendee"}),"Attendees"]}),h.jsxs("li",{children:[h.jsx("i",{className:"key-elder"}),e("lblElderly")]}),h.jsxs("li",{children:[h.jsx("i",{className:"key-wc"}),e("lblWheelchair")]}),h.jsxs("li",{children:[h.jsx("i",{className:"key-clear"}),e("legendClearance")]}),h.jsxs("li",{children:[h.jsx("i",{className:"key-apart"}),e("lensKeepApart")]}),s&&h.jsxs("li",{children:[h.jsx("i",{className:"mk-access"}),e("legendRoute")]}),s&&h.jsxs("li",{children:[h.jsx("i",{className:"mk-exit"}),e("legendExit")]}),h.jsxs("li",{children:[h.jsx("i",{className:"key-heater"}),e("legendHeater")]}),h.jsxs("li",{children:[h.jsx("i",{className:"key-open"}),e("legendOpen")]})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fh="187",ea={ROTATE:0,DOLLY:1,PAN:2},Qs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wx=0,pm=1,Tx=2,Vl=1,Eg=2,Qa=3,hs=0,ei=1,Ci=2,ta=0,no=1,mm=2,gm=3,_m=4,bx=5,Js=100,Ax=101,Rx=102,Cx=103,Px=104,Nx=200,Lx=201,Dx=202,Ix=203,wg=204,Tg=205,Ux=206,Fx=207,Ox=208,kx=209,Bx=210,zx=211,Hx=212,Gx=213,Vx=214,Sd=0,Md=1,Ed=2,so=3,wd=4,Td=5,bd=6,Ad=7,bg=0,Wx=1,jx=2,hr=0,Ag=1,Rg=2,Cg=3,ph=4,Pg=5,Ng=6,Lg=7,Dg=300,ia=301,ao=302,Xu=303,$u=304,Rd=1e3,dr=1001,Cd=1002,Dn=1003,Xx=1004,yl=1005,Qn=1006,Yu=1007,zr=1008,li=1009,Ig=1010,Ug=1011,oo=1012,mh=1013,$i=1014,Wi=1015,Yi=1016,gh=1017,_h=1018,ra=1020,Fg=35902,Og=35899,kg=1021,Bg=1022,ji=1023,Gr=1026,Hr=1027,zg=1028,xh=1029,fs=1030,vh=1031,yh=1033,Wl=33776,jl=33777,Xl=33778,$l=33779,Pd=35840,Nd=35841,Ld=35842,Dd=35843,Id=36196,Ud=37492,Fd=37496,Od=37488,kd=37489,Zl=37490,Bd=37491,zd=37808,Hd=37809,Gd=37810,Vd=37811,Wd=37812,jd=37813,Xd=37814,$d=37815,Yd=37816,qd=37817,Kd=37818,Zd=37819,Jd=37820,Qd=37821,eh=36492,th=36494,nh=36495,ih=36283,rh=36284,Jl=36285,sh=36286,$x=3200,ah=0,Yx=1,kr="",oi="srgb",Ql="srgb-linear",ec="linear",jt="srgb",qu=7680,qx=519,Kx=512,Zx=513,Jx=514,Hg=515,Qx=516,ev=517,Gg=518,Vg=519,tv=35044,xm="300 es",Ni=2e3,lo=2001;function nv(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function tc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function iv(){const s=tc("canvas");return s.style.display="block",s}const vm={};function ym(...s){const e="THREE."+s.shift();console.log(e,...s)}function Wg(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function mt(...s){s=Wg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function kt(...s){s=Wg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Yl(...s){const e=s.join(" ");e in vm||(vm[e]=!0,mt(...s))}function rv(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const sv={[Sd]:Sd,[Ed]:bd,[wd]:wd,[so]:Td,[Md]:Md,[bd]:Ed,[Ad]:Ad,[Td]:so};class jr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ql=Math.PI/180,oh=180/Math.PI;function uo(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(zn[s&255]+zn[s>>8&255]+zn[s>>16&255]+zn[s>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[r&255]+zn[r>>8&255]+zn[r>>16&255]+zn[r>>24&255]).toLowerCase()}function Tt(s,e,t){return Math.max(e,Math.min(t,s))}function av(s,e){return(s%e+e)%e}function Ku(s,e,t){return(1-t)*s+t*e}function ov(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Sh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lv(s,e){if(e.constructor===Float32Array)return s;const t=Sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function cv(s,e){if(e.constructor===Float32Array)return s;const t=Sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const uv={DEG2RAD:ql},Dh=class Dh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Tt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Tt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*o+e.x,this.y=l*o+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dh.prototype.isVector2=!0;let dt=Dh;class Vr{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,c,d){let m=r[o+0],p=r[o+1],v=r[o+2],S=r[o+3],y=l[c+0],E=l[c+1],w=l[c+2],b=l[c+3];if(S!==b||m!==y||p!==E||v!==w){let x=m*y+p*E+v*w+S*b;x<0&&(y=-y,E=-E,w=-w,b=-b,x=-x);let _=1-d;if(x<.9995){const T=Math.acos(x),I=Math.sin(T);_=Math.sin(_*T)/I,d=Math.sin(d*T)/I,m=m*_+y*d,p=p*_+E*d,v=v*_+w*d,S=S*_+b*d}else{m=m*_+y*d,p=p*_+E*d,v=v*_+w*d,S=S*_+b*d;const T=1/Math.sqrt(m*m+p*p+v*v+S*S);m*=T,p*=T,v*=T,S*=T}}e[t]=m,e[t+1]=p,e[t+2]=v,e[t+3]=S}static multiplyQuaternionsFlat(e,t,r,o,l,c){const d=r[o],m=r[o+1],p=r[o+2],v=r[o+3],S=l[c],y=l[c+1],E=l[c+2],w=l[c+3];return e[t]=d*w+v*S+m*E-p*y,e[t+1]=m*w+v*y+p*S-d*E,e[t+2]=p*w+v*E+d*y-m*S,e[t+3]=v*w-d*S-m*y-p*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,c=e._order,d=Math.cos,m=Math.sin,p=d(r/2),v=d(o/2),S=d(l/2),y=m(r/2),E=m(o/2),w=m(l/2);switch(c){case"XYZ":this._x=y*v*S+p*E*w,this._y=p*E*S-y*v*w,this._z=p*v*w+y*E*S,this._w=p*v*S-y*E*w;break;case"YXZ":this._x=y*v*S+p*E*w,this._y=p*E*S-y*v*w,this._z=p*v*w-y*E*S,this._w=p*v*S+y*E*w;break;case"ZXY":this._x=y*v*S-p*E*w,this._y=p*E*S+y*v*w,this._z=p*v*w+y*E*S,this._w=p*v*S-y*E*w;break;case"ZYX":this._x=y*v*S-p*E*w,this._y=p*E*S+y*v*w,this._z=p*v*w-y*E*S,this._w=p*v*S+y*E*w;break;case"YZX":this._x=y*v*S+p*E*w,this._y=p*E*S+y*v*w,this._z=p*v*w-y*E*S,this._w=p*v*S-y*E*w;break;case"XZY":this._x=y*v*S-p*E*w,this._y=p*E*S-y*v*w,this._z=p*v*w+y*E*S,this._w=p*v*S+y*E*w;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],c=t[1],d=t[5],m=t[9],p=t[2],v=t[6],S=t[10],y=r+d+S;if(y>0){const E=.5/Math.sqrt(y+1);this._w=.25/E,this._x=(v-m)*E,this._y=(l-p)*E,this._z=(c-o)*E}else if(r>d&&r>S){const E=2*Math.sqrt(1+r-d-S);this._w=(v-m)/E,this._x=.25*E,this._y=(o+c)/E,this._z=(l+p)/E}else if(d>S){const E=2*Math.sqrt(1+d-r-S);this._w=(l-p)/E,this._x=(o+c)/E,this._y=.25*E,this._z=(m+v)/E}else{const E=2*Math.sqrt(1+S-r-d);this._w=(c-o)/E,this._x=(l+p)/E,this._y=(m+v)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,c=e._w,d=t._x,m=t._y,p=t._z,v=t._w;return this._x=r*v+c*d+o*p-l*m,this._y=o*v+c*m+l*d-r*p,this._z=l*v+c*p+r*m-o*d,this._w=c*v-r*d-o*m-l*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,c=e._w,d=this.dot(e);d<0&&(r=-r,o=-o,l=-l,c=-c,d=-d);let m=1-t;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);m=Math.sin(m*p)/v,t=Math.sin(t*p)/v,this._x=this._x*m+r*t,this._y=this._y*m+o*t,this._z=this._z*m+l*t,this._w=this._w*m+c*t,this._onChangeCallback()}else this._x=this._x*m+r*t,this._y=this._y*m+o*t,this._z=this._z*m+l*t,this._w=this._w*m+c*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ih=class Ih{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,c=e.y,d=e.z,m=e.w,p=2*(c*o-d*r),v=2*(d*t-l*o),S=2*(l*r-c*t);return this.x=t+m*p+c*S-d*v,this.y=r+m*v+d*p-l*S,this.z=o+m*S+l*v-c*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Tt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,c=t.x,d=t.y,m=t.z;return this.x=o*m-l*d,this.y=l*c-r*m,this.z=r*d-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Zu.copy(this).projectOnVector(e),this.sub(Zu)}reflect(e){return this.sub(Zu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Tt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ih.prototype.isVector3=!0;let de=Ih;const Zu=new de,Sm=new Vr,Uh=class Uh{constructor(e,t,r,o,l,c,d,m,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,d,m,p)}set(e,t,r,o,l,c,d,m,p){const v=this.elements;return v[0]=e,v[1]=o,v[2]=d,v[3]=t,v[4]=l,v[5]=m,v[6]=r,v[7]=c,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],d=r[3],m=r[6],p=r[1],v=r[4],S=r[7],y=r[2],E=r[5],w=r[8],b=o[0],x=o[3],_=o[6],T=o[1],I=o[4],L=o[7],U=o[2],O=o[5],M=o[8];return l[0]=c*b+d*T+m*U,l[3]=c*x+d*I+m*O,l[6]=c*_+d*L+m*M,l[1]=p*b+v*T+S*U,l[4]=p*x+v*I+S*O,l[7]=p*_+v*L+S*M,l[2]=y*b+E*T+w*U,l[5]=y*x+E*I+w*O,l[8]=y*_+E*L+w*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],d=e[5],m=e[6],p=e[7],v=e[8];return t*c*v-t*d*p-r*l*v+r*d*m+o*l*p-o*c*m}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],d=e[5],m=e[6],p=e[7],v=e[8],S=v*c-d*p,y=d*m-v*l,E=p*l-c*m,w=t*S+r*y+o*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/w;return e[0]=S*b,e[1]=(o*p-v*r)*b,e[2]=(d*r-o*c)*b,e[3]=y*b,e[4]=(v*t-o*m)*b,e[5]=(o*l-d*t)*b,e[6]=E*b,e[7]=(r*m-p*t)*b,e[8]=(c*t-r*l)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,c,d){const m=Math.cos(l),p=Math.sin(l);return this.set(r*m,r*p,-r*(m*c+p*d)+c+e,-o*p,o*m,-o*(-p*c+m*d)+d+t,0,0,1),this}scale(e,t){return Yl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ju.makeScale(e,t)),this}rotate(e){return Yl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ju.makeRotation(-e)),this}translate(e,t){return Yl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ju.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Uh.prototype.isMatrix3=!0;let xt=Uh;const Ju=new xt,Mm=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Em=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dv(){const s={enabled:!0,workingColorSpace:Ql,spaces:{},convert:function(o,l,c){return this.enabled===!1||l===c||!l||!c||(this.spaces[l].transfer===jt&&(o.r=fr(o.r),o.g=fr(o.g),o.b=fr(o.b)),this.spaces[l].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===jt&&(o.r=na(o.r),o.g=na(o.g),o.b=na(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===kr?ec:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,c){return o.copy(this.spaces[c].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Ql]:{primaries:e,whitePoint:r,transfer:ec,toXYZ:Mm,fromXYZ:Em,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:e,whitePoint:r,transfer:jt,toXYZ:Mm,fromXYZ:Em,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),s}const Ct=dv();function fr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function na(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let zs;class hv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{zs===void 0&&(zs=tc("canvas")),zs.width=e.width,zs.height=e.height;const o=zs.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=zs}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=tc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=fr(l[c]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(fr(t[r]/255)*255):t[r]=fr(t[r]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fv=0;class Mh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=uo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,d=o.length;c<d;c++)o[c].isDataTexture?l.push(Qu(o[c].image)):l.push(Qu(o[c]))}else l=Qu(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Qu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}let pv=0;const ed=new de;class Gn extends jr{constructor(e=Gn.DEFAULT_IMAGE,t=Gn.DEFAULT_MAPPING,r=dr,o=dr,l=Qn,c=zr,d=ji,m=li,p=Gn.DEFAULT_ANISOTROPY,v=kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=uo(),this.name="",this.source=new Mh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ed).x}get height(){return this.source.getSize(ed).y}get depth(){return this.source.getSize(ed).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rd:e.x=e.x-Math.floor(e.x);break;case dr:e.x=e.x<0?0:1;break;case Cd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rd:e.y=e.y-Math.floor(e.y);break;case dr:e.y=e.y<0?0:1;break;case Cd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Dg;Gn.DEFAULT_ANISOTROPY=1;const Fh=class Fh{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const m=e.elements,p=m[0],v=m[4],S=m[8],y=m[1],E=m[5],w=m[9],b=m[2],x=m[6],_=m[10];if(Math.abs(v-y)<.01&&Math.abs(S-b)<.01&&Math.abs(w-x)<.01){if(Math.abs(v+y)<.1&&Math.abs(S+b)<.1&&Math.abs(w+x)<.1&&Math.abs(p+E+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const I=(p+1)/2,L=(E+1)/2,U=(_+1)/2,O=(v+y)/4,M=(S+b)/4,P=(w+x)/4;return I>L&&I>U?I<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(I),o=O/r,l=M/r):L>U?L<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(L),r=O/o,l=P/o):U<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(U),r=M/l,o=P/l),this.set(r,o,l,t),this}let T=Math.sqrt((x-w)*(x-w)+(S-b)*(S-b)+(y-v)*(y-v));return Math.abs(T)<.001&&(T=1),this.x=(x-w)/T,this.y=(S-b)/T,this.z=(y-v)/T,this.w=Math.acos((p+E+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Tt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fh.prototype.isVector4=!0;let ln=Fh;class mv extends jr{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new ln(0,0,e,t),this.scissorTest=!1,this.viewport=new ln(0,0,e,t),this.textures=[];const o=r.count;for(let l=0;l<o;l++)this.textures[l]=new Gn({width:e,height:t,depth:r.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Mh(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends mv{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class jg extends Gn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gv extends Gn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const rc=class rc{constructor(e,t,r,o,l,c,d,m,p,v,S,y,E,w,b,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,d,m,p,v,S,y,E,w,b,x)}set(e,t,r,o,l,c,d,m,p,v,S,y,E,w,b,x){const _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=o,_[1]=l,_[5]=c,_[9]=d,_[13]=m,_[2]=p,_[6]=v,_[10]=S,_[14]=y,_[3]=E,_[7]=w,_[11]=b,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rc().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Hs.setFromMatrixColumn(e,0).length(),l=1/Hs.setFromMatrixColumn(e,1).length(),c=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,c=Math.cos(r),d=Math.sin(r),m=Math.cos(o),p=Math.sin(o),v=Math.cos(l),S=Math.sin(l);if(e.order==="XYZ"){const y=c*v,E=c*S,w=d*v,b=d*S;t[0]=m*v,t[4]=-m*S,t[8]=p,t[1]=E+w*p,t[5]=y-b*p,t[9]=-d*m,t[2]=b-y*p,t[6]=w+E*p,t[10]=c*m}else if(e.order==="YXZ"){const y=m*v,E=m*S,w=p*v,b=p*S;t[0]=y+b*d,t[4]=w*d-E,t[8]=c*p,t[1]=c*S,t[5]=c*v,t[9]=-d,t[2]=E*d-w,t[6]=b+y*d,t[10]=c*m}else if(e.order==="ZXY"){const y=m*v,E=m*S,w=p*v,b=p*S;t[0]=y-b*d,t[4]=-c*S,t[8]=w+E*d,t[1]=E+w*d,t[5]=c*v,t[9]=b-y*d,t[2]=-c*p,t[6]=d,t[10]=c*m}else if(e.order==="ZYX"){const y=c*v,E=c*S,w=d*v,b=d*S;t[0]=m*v,t[4]=w*p-E,t[8]=y*p+b,t[1]=m*S,t[5]=b*p+y,t[9]=E*p-w,t[2]=-p,t[6]=d*m,t[10]=c*m}else if(e.order==="YZX"){const y=c*m,E=c*p,w=d*m,b=d*p;t[0]=m*v,t[4]=b-y*S,t[8]=w*S+E,t[1]=S,t[5]=c*v,t[9]=-d*v,t[2]=-p*v,t[6]=E*S+w,t[10]=y-b*S}else if(e.order==="XZY"){const y=c*m,E=c*p,w=d*m,b=d*p;t[0]=m*v,t[4]=-S,t[8]=p*v,t[1]=y*S+b,t[5]=c*v,t[9]=E*S-w,t[2]=w*S-E,t[6]=d*v,t[10]=b*S+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_v,e,xv)}lookAt(e,t,r){const o=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Lr.crossVectors(r,si),Lr.lengthSq()===0&&(Math.abs(r.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Lr.crossVectors(r,si)),Lr.normalize(),Sl.crossVectors(si,Lr),o[0]=Lr.x,o[4]=Sl.x,o[8]=si.x,o[1]=Lr.y,o[5]=Sl.y,o[9]=si.y,o[2]=Lr.z,o[6]=Sl.z,o[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],d=r[4],m=r[8],p=r[12],v=r[1],S=r[5],y=r[9],E=r[13],w=r[2],b=r[6],x=r[10],_=r[14],T=r[3],I=r[7],L=r[11],U=r[15],O=o[0],M=o[4],P=o[8],Y=o[12],z=o[1],Z=o[5],k=o[9],se=o[13],W=o[2],ne=o[6],ue=o[10],G=o[14],j=o[3],X=o[7],B=o[11],D=o[15];return l[0]=c*O+d*z+m*W+p*j,l[4]=c*M+d*Z+m*ne+p*X,l[8]=c*P+d*k+m*ue+p*B,l[12]=c*Y+d*se+m*G+p*D,l[1]=v*O+S*z+y*W+E*j,l[5]=v*M+S*Z+y*ne+E*X,l[9]=v*P+S*k+y*ue+E*B,l[13]=v*Y+S*se+y*G+E*D,l[2]=w*O+b*z+x*W+_*j,l[6]=w*M+b*Z+x*ne+_*X,l[10]=w*P+b*k+x*ue+_*B,l[14]=w*Y+b*se+x*G+_*D,l[3]=T*O+I*z+L*W+U*j,l[7]=T*M+I*Z+L*ne+U*X,l[11]=T*P+I*k+L*ue+U*B,l[15]=T*Y+I*se+L*G+U*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],c=e[1],d=e[5],m=e[9],p=e[13],v=e[2],S=e[6],y=e[10],E=e[14],w=e[3],b=e[7],x=e[11],_=e[15],T=m*E-p*y,I=d*E-p*S,L=d*y-m*S,U=c*E-p*v,O=c*y-m*v,M=c*S-d*v;return t*(b*T-x*I+_*L)-r*(w*T-x*U+_*O)+o*(w*I-b*U+_*M)-l*(w*L-b*O+x*M)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],c=e[5],d=e[9],m=e[2],p=e[6],v=e[10];return t*(c*v-d*p)-r*(l*v-d*m)+o*(l*p-c*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],d=e[5],m=e[6],p=e[7],v=e[8],S=e[9],y=e[10],E=e[11],w=e[12],b=e[13],x=e[14],_=e[15],T=t*d-r*c,I=t*m-o*c,L=t*p-l*c,U=r*m-o*d,O=r*p-l*d,M=o*p-l*m,P=v*b-S*w,Y=v*x-y*w,z=v*_-E*w,Z=S*x-y*b,k=S*_-E*b,se=y*_-E*x,W=T*se-I*k+L*Z+U*z-O*Y+M*P;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ne=1/W;return e[0]=(d*se-m*k+p*Z)*ne,e[1]=(o*k-r*se-l*Z)*ne,e[2]=(b*M-x*O+_*U)*ne,e[3]=(y*O-S*M-E*U)*ne,e[4]=(m*z-c*se-p*Y)*ne,e[5]=(t*se-o*z+l*Y)*ne,e[6]=(x*L-w*M-_*I)*ne,e[7]=(v*M-y*L+E*I)*ne,e[8]=(c*k-d*z+p*P)*ne,e[9]=(r*z-t*k-l*P)*ne,e[10]=(w*O-b*L+_*T)*ne,e[11]=(S*L-v*O-E*T)*ne,e[12]=(d*Y-c*Z-m*P)*ne,e[13]=(t*Z-r*Y+o*P)*ne,e[14]=(b*I-w*U-x*T)*ne,e[15]=(v*U-S*I+y*T)*ne,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,c=e.x,d=e.y,m=e.z,p=l*c,v=l*d;return this.set(p*c+r,p*d-o*m,p*m+o*d,0,p*d+o*m,v*d+r,v*m-o*c,0,p*m-o*d,v*m+o*c,l*m*m+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,c){return this.set(1,r,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,c=t._y,d=t._z,m=t._w,p=l+l,v=c+c,S=d+d,y=l*p,E=l*v,w=l*S,b=c*v,x=c*S,_=d*S,T=m*p,I=m*v,L=m*S,U=r.x,O=r.y,M=r.z;return o[0]=(1-(b+_))*U,o[1]=(E+L)*U,o[2]=(w-I)*U,o[3]=0,o[4]=(E-L)*O,o[5]=(1-(y+_))*O,o[6]=(x+T)*O,o[7]=0,o[8]=(w+I)*M,o[9]=(x-T)*M,o[10]=(1-(y+b))*M,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let c=Hs.set(o[0],o[1],o[2]).length();const d=Hs.set(o[4],o[5],o[6]).length(),m=Hs.set(o[8],o[9],o[10]).length();l<0&&(c=-c),Ti.copy(this);const p=1/c,v=1/d,S=1/m;return Ti.elements[0]*=p,Ti.elements[1]*=p,Ti.elements[2]*=p,Ti.elements[4]*=v,Ti.elements[5]*=v,Ti.elements[6]*=v,Ti.elements[8]*=S,Ti.elements[9]*=S,Ti.elements[10]*=S,t.setFromRotationMatrix(Ti),r.x=c,r.y=d,r.z=m,this}makePerspective(e,t,r,o,l,c,d=Ni,m=!1){const p=this.elements,v=2*l/(t-e),S=2*l/(r-o),y=(t+e)/(t-e),E=(r+o)/(r-o);let w,b;if(m)w=l/(c-l),b=c*l/(c-l);else if(d===Ni)w=-(c+l)/(c-l),b=-2*c*l/(c-l);else if(d===lo)w=-c/(c-l),b=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=y,p[12]=0,p[1]=0,p[5]=S,p[9]=E,p[13]=0,p[2]=0,p[6]=0,p[10]=w,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,o,l,c,d=Ni,m=!1){const p=this.elements,v=2/(t-e),S=2/(r-o),y=-(t+e)/(t-e),E=-(r+o)/(r-o);let w,b;if(m)w=1/(c-l),b=c/(c-l);else if(d===Ni)w=-2/(c-l),b=-(c+l)/(c-l);else if(d===lo)w=-1/(c-l),b=-l/(c-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=y,p[1]=0,p[5]=S,p[9]=0,p[13]=E,p[2]=0,p[6]=0,p[10]=w,p[14]=b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};rc.prototype.isMatrix4=!0;let nn=rc;const Hs=new de,Ti=new nn,_v=new de(0,0,0),xv=new de(1,1,1),Lr=new de,Sl=new de,si=new de,wm=new nn,Tm=new Vr;class Wr{constructor(e=0,t=0,r=0,o=Wr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],c=o[4],d=o[8],m=o[1],p=o[5],v=o[9],S=o[2],y=o[6],E=o[10];switch(t){case"XYZ":this._y=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,E),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-S,l),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-S,E),this._z=Math.atan2(-c,p)):(this._y=0,this._z=Math.atan2(m,l));break;case"ZYX":this._y=Math.asin(-Tt(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(y,E),this._z=Math.atan2(m,l)):(this._x=0,this._z=Math.atan2(-c,p));break;case"YZX":this._z=Math.asin(Tt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-S,l)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-v,E),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return wm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tm.setFromEuler(this),this.setFromQuaternion(Tm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wr.DEFAULT_ORDER="XYZ";class Eh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let vv=0;const bm=new de,Gs=new Vr,sr=new nn,Ml=new de,Xa=new de,yv=new de,Sv=new Vr,Am=new de(1,0,0),Rm=new de(0,1,0),Cm=new de(0,0,1),Pm={type:"added"},Mv={type:"removed"},Vs={type:"childadded",child:null},td={type:"childremoved",child:null};class In extends jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const e=new de,t=new Wr,r=new Vr,o=new de(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new nn},normalMatrix:{value:new xt}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Am,e)}rotateY(e){return this.rotateOnAxis(Rm,e)}rotateZ(e){return this.rotateOnAxis(Cm,e)}translateOnAxis(e,t){return bm.copy(e).applyQuaternion(this.quaternion),this.position.add(bm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Am,e)}translateY(e){return this.translateOnAxis(Rm,e)}translateZ(e){return this.translateOnAxis(Cm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Ml.copy(e):Ml.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(Xa,Ml,this.up):sr.lookAt(Ml,Xa,this.up),this.quaternion.setFromRotationMatrix(sr),o&&(sr.extractRotation(o.matrixWorld),Gs.setFromRotationMatrix(sr),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(kt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pm),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mv),td.child=e,this.dispatchEvent(td),td.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pm),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,e,yv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,Sv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const S=m[p];l(e.shapes,S)}else l(e.shapes,m)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(l(e.materials,this.material[m]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];o.animations.push(l(e.animations,m))}}if(t){const d=c(e.geometries),m=c(e.materials),p=c(e.textures),v=c(e.images),S=c(e.shapes),y=c(e.skeletons),E=c(e.animations),w=c(e.nodes);d.length>0&&(r.geometries=d),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),S.length>0&&(r.shapes=S),y.length>0&&(r.skeletons=y),E.length>0&&(r.animations=E),w.length>0&&(r.nodes=w)}return r.object=o,r;function c(d){const m=[];for(const p in d){const v=d[p];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}In.DEFAULT_UP=new de(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class eo extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ev={type:"move"};class nd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new eo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new eo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new de,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new de),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new eo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new de,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new de,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,c=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){c=!0;for(const b of e.hand.values()){const x=t.getJointPose(b,r),_=this._getHandJoint(p,b);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}const v=p.joints["index-finger-tip"],S=p.joints["thumb-tip"],y=v.position.distanceTo(S.position),E=.02,w=.005;p.inputState.pinching&&y>E+w?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&y<=E-w&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(m.matrix.fromArray(l.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,l.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(l.linearVelocity)):m.hasLinearVelocity=!1,l.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(l.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Ev)))}return d!==null&&(d.visible=o!==null),m!==null&&(m.visible=l!==null),p!==null&&(p.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new eo;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Xg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},El={h:0,s:0,l:0};function id(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Rt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=r,Ct.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=Ct.workingColorSpace){if(e=av(e,1),t=Tt(t,0,1),r=Tt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=id(c,l,e+1/3),this.g=id(c,l,e),this.b=id(c,l,e-1/3)}return Ct.colorSpaceToWorking(this,o),this}setStyle(e,t=oi){function r(l){l!==void 0&&parseFloat(l)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=o[1],d=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){const r=Xg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return Ct.workingToColorSpace(Hn.copy(this),e),Math.round(Tt(Hn.r*255,0,255))*65536+Math.round(Tt(Hn.g*255,0,255))*256+Math.round(Tt(Hn.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Hn.copy(this),t);const r=Hn.r,o=Hn.g,l=Hn.b,c=Math.max(r,o,l),d=Math.min(r,o,l);let m,p;const v=(d+c)/2;if(d===c)m=0,p=0;else{const S=c-d;switch(p=v<=.5?S/(c+d):S/(2-c-d),c){case r:m=(o-l)/S+(o<l?6:0);break;case o:m=(l-r)/S+2;break;case l:m=(r-o)/S+4;break}m/=6}return e.h=m,e.s=p,e.l=v,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=oi){Ct.workingToColorSpace(Hn.copy(this),e);const t=Hn.r,r=Hn.g,o=Hn.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(El);const r=Ku(Dr.h,El.h,t),o=Ku(Dr.s,El.s,t),l=Ku(Dr.l,El.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new Rt;Rt.NAMES=Xg;class wh{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new Rt(e),this.near=t,this.far=r}clone(){return new wh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class wv extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wr,this.environmentIntensity=1,this.environmentRotation=new Wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const bi=new de,ar=new de,rd=new de,or=new de,Ws=new de,js=new de,Nm=new de,sd=new de,ad=new de,od=new de,ld=new ln,cd=new ln,ud=new ln;class Pi{constructor(e=new de,t=new de,r=new de){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),bi.subVectors(e,t),o.cross(bi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){bi.subVectors(o,t),ar.subVectors(r,t),rd.subVectors(e,t);const c=bi.dot(bi),d=bi.dot(ar),m=bi.dot(rd),p=ar.dot(ar),v=ar.dot(rd),S=c*p-d*d;if(S===0)return l.set(0,0,0),null;const y=1/S,E=(p*m-d*v)*y,w=(c*v-d*m)*y;return l.set(1-E-w,w,E)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,r,o,l,c,d,m){return this.getBarycoord(e,t,r,o,or)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(l,or.x),m.addScaledVector(c,or.y),m.addScaledVector(d,or.z),m)}static getInterpolatedAttribute(e,t,r,o,l,c){return ld.setScalar(0),cd.setScalar(0),ud.setScalar(0),ld.fromBufferAttribute(e,t),cd.fromBufferAttribute(e,r),ud.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(ld,l.x),c.addScaledVector(cd,l.y),c.addScaledVector(ud,l.z),c}static isFrontFacing(e,t,r,o){return bi.subVectors(r,t),ar.subVectors(e,t),bi.cross(ar).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),bi.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Pi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let c,d;Ws.subVectors(o,r),js.subVectors(l,r),sd.subVectors(e,r);const m=Ws.dot(sd),p=js.dot(sd);if(m<=0&&p<=0)return t.copy(r);ad.subVectors(e,o);const v=Ws.dot(ad),S=js.dot(ad);if(v>=0&&S<=v)return t.copy(o);const y=m*S-v*p;if(y<=0&&m>=0&&v<=0&&m-v>0)return c=m/(m-v),t.copy(r).addScaledVector(Ws,c);od.subVectors(e,l);const E=Ws.dot(od),w=js.dot(od);if(w>=0&&E<=w)return t.copy(l);const b=E*p-m*w;if(b<=0&&p>=0&&w<=0)return d=p/(p-w),t.copy(r).addScaledVector(js,d);const x=v*w-E*S;if(x<=0&&S-v>=0&&E-w>=0)return Nm.subVectors(l,o),d=(S-v)/(S-v+(E-w)),t.copy(o).addScaledVector(Nm,d);const _=1/(x+b+y);return c=b*_,d=y*_,t.copy(r).addScaledVector(Ws,c).addScaledVector(js,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ho{constructor(e=new de(1/0,1/0,1/0),t=new de(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let c=0,d=l.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,Ai):Ai.fromBufferAttribute(l,c),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),wl.copy(r.boundingBox)),wl.applyMatrix4(e.matrixWorld),this.union(wl)}const o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($a),Tl.subVectors(this.max,$a),Xs.subVectors(e.a,$a),$s.subVectors(e.b,$a),Ys.subVectors(e.c,$a),Ir.subVectors($s,Xs),Ur.subVectors(Ys,$s),os.subVectors(Xs,Ys);let t=[0,-Ir.z,Ir.y,0,-Ur.z,Ur.y,0,-os.z,os.y,Ir.z,0,-Ir.x,Ur.z,0,-Ur.x,os.z,0,-os.x,-Ir.y,Ir.x,0,-Ur.y,Ur.x,0,-os.y,os.x,0];return!dd(t,Xs,$s,Ys,Tl)||(t=[1,0,0,0,1,0,0,0,1],!dd(t,Xs,$s,Ys,Tl))?!1:(bl.crossVectors(Ir,Ur),t=[bl.x,bl.y,bl.z],dd(t,Xs,$s,Ys,Tl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(lr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),lr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),lr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),lr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),lr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),lr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),lr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),lr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(lr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const lr=[new de,new de,new de,new de,new de,new de,new de,new de],Ai=new de,wl=new ho,Xs=new de,$s=new de,Ys=new de,Ir=new de,Ur=new de,os=new de,$a=new de,Tl=new de,bl=new de,ls=new de;function dd(s,e,t,r,o){for(let l=0,c=s.length-3;l<=c;l+=3){ls.fromArray(s,l);const d=o.x*Math.abs(ls.x)+o.y*Math.abs(ls.y)+o.z*Math.abs(ls.z),m=e.dot(ls),p=t.dot(ls),v=r.dot(ls);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>d)return!1}return!0}const mn=new de,Al=new dt;let Tv=0;class ds extends jr{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=tv,this.updateRanges=[],this.gpuType=Wi,this.version=0,this._normalizationScale=e!==void 0?Sh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Al.fromBufferAttribute(this,t),Al.applyMatrix3(e),this.setXY(t,Al.x,Al.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lv(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):cv(e,this.array)}}class $g extends ds{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Yg extends ds{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class rn extends ds{constructor(e,t,r){super(new Float32Array(e),t,r)}}const bv=new ho,Ya=new de,hd=new de;class Th{constructor(e=new de,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):bv.setFromPoints(e).getCenter(r);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);const t=Ya.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Ya,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(hd)),this.expandByPoint(Ya.copy(e.center).sub(hd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Av=0;const mi=new nn,fd=new In,qs=new de,ai=new ho,qa=new ho,Pn=new de;class _i extends jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nv(e)?Yg:$g)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new xt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,r){return mi.makeTranslation(e,t,r),this.applyMatrix4(mi),this}scale(e,t,r){return mi.makeScale(e,t,r),this.applyMatrix4(mi),this}lookAt(e){return fd.lookAt(e),fd.updateMatrix(),this.applyMatrix4(fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new rn(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ho);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new de(-1/0,-1/0,-1/0),new de(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];ai.setFromBufferAttribute(l),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Th);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new de,1/0);return}if(e){const r=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const d=t[l];qa.setFromBufferAttribute(d),this.morphTargetsRelative?(Pn.addVectors(ai.min,qa.min),ai.expandByPoint(Pn),Pn.addVectors(ai.max,qa.max),ai.expandByPoint(Pn)):(ai.expandByPoint(qa.min),ai.expandByPoint(qa.max))}ai.getCenter(r);let o=0;for(let l=0,c=e.count;l<c;l++)Pn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(Pn));if(t)for(let l=0,c=t.length;l<c;l++){const d=t[l],m=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)Pn.fromBufferAttribute(d,p),m&&(qs.fromBufferAttribute(e,p),Pn.add(qs)),o=Math.max(o,r.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==r.count)&&(c=new ds(new Float32Array(4*r.count),4),this.setAttribute("tangent",c));const d=[],m=[],p=new Uint8Array(r.count);for(let Y=0;Y<r.count;Y++)d[Y]=new de,m[Y]=new de;const v=new de,S=new de,y=new de,E=new dt,w=new dt,b=new dt,x=new de,_=new de;function T(Y,z,Z){p[Y]=p[z]=p[Z]=1,v.fromBufferAttribute(r,Y),S.fromBufferAttribute(r,z),y.fromBufferAttribute(r,Z),E.fromBufferAttribute(l,Y),w.fromBufferAttribute(l,z),b.fromBufferAttribute(l,Z),S.sub(v),y.sub(v),w.sub(E),b.sub(E);const k=1/(w.x*b.y-b.x*w.y);isFinite(k)&&(x.copy(S).multiplyScalar(b.y).addScaledVector(y,-w.y).multiplyScalar(k),_.copy(y).multiplyScalar(w.x).addScaledVector(S,-b.x).multiplyScalar(k),d[Y].add(x),d[z].add(x),d[Z].add(x),m[Y].add(_),m[z].add(_),m[Z].add(_))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let Y=0,z=I.length;Y<z;++Y){const Z=I[Y],k=Z.start,se=Z.count;for(let W=k,ne=k+se;W<ne;W+=3)T(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const L=new de,U=new de,O=new de,M=new de;function P(Y){O.fromBufferAttribute(o,Y),M.copy(O);const z=d[Y];L.copy(z),L.sub(O.multiplyScalar(O.dot(z))).normalize(),U.crossVectors(M,z);const k=U.dot(m[Y])<0?-1:1;c.setXYZW(Y,L.x,L.y,L.z,k)}for(let Y=0,z=r.count;Y<z;++Y)p[Y]&&P(Y);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new ds(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let y=0,E=r.count;y<E;y++)r.setXYZ(y,0,0,0);const o=new de,l=new de,c=new de,d=new de,m=new de,p=new de,v=new de,S=new de;if(e)for(let y=0,E=e.count;y<E;y+=3){const w=e.getX(y+0),b=e.getX(y+1),x=e.getX(y+2);o.fromBufferAttribute(t,w),l.fromBufferAttribute(t,b),c.fromBufferAttribute(t,x),v.subVectors(c,l),S.subVectors(o,l),v.cross(S),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,b),p.fromBufferAttribute(r,x),d.add(v),m.add(v),p.add(v),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(b,m.x,m.y,m.z),r.setXYZ(x,p.x,p.y,p.z)}else for(let y=0,E=t.count;y<E;y+=3)o.fromBufferAttribute(t,y+0),l.fromBufferAttribute(t,y+1),c.fromBufferAttribute(t,y+2),v.subVectors(c,l),S.subVectors(o,l),v.cross(S),r.setXYZ(y+0,v.x,v.y,v.z),r.setXYZ(y+1,v.x,v.y,v.z),r.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Pn.fromBufferAttribute(e,t),Pn.normalize(),e.setXYZ(t,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function e(d,m){const p=d.array,v=d.itemSize,S=d.normalized,y=new p.constructor(m.length*v);let E=0,w=0;for(let b=0,x=m.length;b<x;b++){d.isInterleavedBufferAttribute?E=m[b]*d.data.stride+d.offset:E=m[b]*v;for(let _=0;_<v;_++)y[w++]=p[E++]}return new ds(y,v,S)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _i,r=this.index.array,o=this.attributes;for(const d in o){const m=o[d],p=e(m,r);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const m=[],p=l[d];for(let v=0,S=p.length;v<S;v++){const y=p[v],E=e(y,r);m.push(E)}t.morphAttributes[d]=m}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,m=c.length;d<m;d++){const p=c[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const m in r){const p=r[m];e.data.attributes[m]=p.toJSON(e.data)}const o={};let l=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let S=0,y=p.length;S<y;S++){const E=p[S];v.push(E.toJSON(e.data))}v.length>0&&(o[m]=v,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const p in o){const v=o[p];this.setAttribute(p,v.clone(t))}const l=e.morphAttributes;for(const p in l){const v=[],S=l[p];for(let y=0,E=S.length;y<E;y++)v.push(S[y].clone(t));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let p=0,v=c.length;p<v;p++){const S=c[p];this.addGroup(S.start,S.count,S.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pd=new de,Rv=new de,Cv=new xt;class ur{constructor(e=new de(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=pd.subVectors(r,t).cross(Rv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(pd),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(o,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Cv.getNormalMatrix(e),o=this.coplanarPoint(pd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Pv=0;class fo extends jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=uo(),this.name="",this.type="Material",this.blending=no,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wg,this.blendDst=Tg,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qu,this.stencilZFail=qu,this.stencilZPass=qu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const c=[];for(const d in l){const m=l[d];delete m.metadata,c.push(m)}return c}if(t){const l=o(e.textures),c=o(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new ur().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new dt().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const cr=new de,md=new de,Rl=new de,Cl=new de;class bh{constructor(e=new de,t=new de(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cr.copy(this.origin).addScaledVector(this.direction,t),cr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){md.copy(e).add(t).multiplyScalar(.5),Rl.copy(t).sub(e).normalize(),Cl.copy(this.origin).sub(md);const l=e.distanceTo(t)*.5,c=-this.direction.dot(Rl),d=Cl.dot(this.direction),m=-Cl.dot(Rl),p=Cl.lengthSq(),v=Math.abs(1-c*c);let S,y,E,w;if(v>0)if(S=c*m-d,y=c*d-m,w=l*v,S>=0)if(y>=-w)if(y<=w){const b=1/v;S*=b,y*=b,E=S*(S+c*y+2*d)+y*(c*S+y+2*m)+p}else y=l,S=Math.max(0,-(c*y+d)),E=-S*S+y*(y+2*m)+p;else y=-l,S=Math.max(0,-(c*y+d)),E=-S*S+y*(y+2*m)+p;else y<=-w?(S=Math.max(0,-(-c*l+d)),y=S>0?-l:Math.min(Math.max(-l,-m),l),E=-S*S+y*(y+2*m)+p):y<=w?(S=0,y=Math.min(Math.max(-l,-m),l),E=y*(y+2*m)+p):(S=Math.max(0,-(c*l+d)),y=S>0?l:Math.min(Math.max(-l,-m),l),E=-S*S+y*(y+2*m)+p);else y=c>0?-l:l,S=Math.max(0,-(c*y+d)),E=-S*S+y*(y+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,S),o&&o.copy(md).addScaledVector(Rl,y),E}intersectSphere(e,t){if(e.radius<0)return null;cr.subVectors(e.center,this.origin);const r=cr.dot(this.direction),o=cr.dot(cr)-r*r,l=e.radius*e.radius;if(o>l)return null;const c=Math.sqrt(l-o),d=r-c,m=r+c;return m<0?null:d<0?this.at(m,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,c,d,m;const p=1/this.direction.x,v=1/this.direction.y,S=1/this.direction.z,y=this.origin;return p>=0?(r=(e.min.x-y.x)*p,o=(e.max.x-y.x)*p):(r=(e.max.x-y.x)*p,o=(e.min.x-y.x)*p),v>=0?(l=(e.min.y-y.y)*v,c=(e.max.y-y.y)*v):(l=(e.max.y-y.y)*v,c=(e.min.y-y.y)*v),r>c||l>o||((l>r||isNaN(r))&&(r=l),(c<o||isNaN(o))&&(o=c),S>=0?(d=(e.min.z-y.z)*S,m=(e.max.z-y.z)*S):(d=(e.max.z-y.z)*S,m=(e.min.z-y.z)*S),r>m||d>o)||((d>r||r!==r)&&(r=d),(m<o||o!==o)&&(o=m),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,cr)!==null}intersectTriangle(e,t,r,o,l){const c=this.origin,d=this.direction,m=d.x,p=d.y,v=d.z,S=e.x-c.x,y=e.y-c.y,E=e.z-c.z,w=t.x-c.x,b=t.y-c.y,x=t.z-c.z,_=r.x-c.x,T=r.y-c.y,I=r.z-c.z,L=Math.abs(m),U=Math.abs(p),O=Math.abs(v);let M,P,Y,z,Z,k,se,W,ne,ue,G,j;if(L>=U&&L>=O?(Y=m,k=S,ne=w,j=_,m>=0?(M=p,P=v,z=y,Z=E,se=b,W=x,ue=T,G=I):(M=v,P=p,z=E,Z=y,se=x,W=b,ue=I,G=T)):U>=O?(Y=p,k=y,ne=b,j=T,p>=0?(M=v,P=m,z=E,Z=S,se=x,W=w,ue=I,G=_):(M=m,P=v,z=S,Z=E,se=w,W=x,ue=_,G=I)):(Y=v,k=E,ne=x,j=I,v>=0?(M=m,P=p,z=S,Z=y,se=w,W=b,ue=_,G=T):(M=p,P=m,z=y,Z=S,se=b,W=w,ue=T,G=_)),Y===0)return null;const X=M/Y,B=P/Y,D=1/Y,re=z-X*k,Ae=Z-B*k,J=se-X*ne,pe=W-B*ne,Me=ue-X*j,Fe=G-B*j,_e=Me*pe-Fe*J,we=re*Fe-Ae*Me,at=J*Ae-pe*re;if(o){if(_e<0||we<0||at<0)return null}else if((_e<0||we<0||at<0)&&(_e>0||we>0||at>0))return null;const ze=_e+we+at;if(ze===0)return null;const gt=D*(_e*k+we*ne+at*j);return(ze>0?gt<0:gt>0)?null:this.at(gt/ze,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lh extends fo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wr,this.combine=bg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lm=new nn,cs=new bh,Pl=new Th,Dm=new de,Nl=new de,Ll=new de,Dl=new de,gd=new de,Il=new de,Im=new de,Ul=new de;class ut extends In{constructor(e=new _i,t=new lh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){Il.set(0,0,0);for(let m=0,p=l.length;m<p;m++){const v=d[m],S=l[m];v!==0&&(gd.fromBufferAttribute(S,e),c?Il.addScaledVector(gd,v):Il.addScaledVector(gd.sub(t),v))}t.add(Il)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Pl.copy(r.boundingSphere),Pl.applyMatrix4(l),cs.copy(e.ray).recast(e.near),!(Pl.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Pl,Dm)===null||cs.origin.distanceToSquared(Dm)>(e.far-e.near)**2))&&(Lm.copy(l).invert(),cs.copy(e.ray).applyMatrix4(Lm),!(r.boundingBox!==null&&cs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,r){let o;const l=this.geometry,c=this.material,d=l.index,m=l.attributes.position,p=l.attributes.uv,v=l.attributes.uv1,S=l.attributes.normal,y=l.groups,E=l.drawRange;if(d!==null)if(Array.isArray(c))for(let w=0,b=y.length;w<b;w++){const x=y[w],_=c[x.materialIndex],T=Math.max(x.start,E.start),I=Math.min(d.count,Math.min(x.start+x.count,E.start+E.count));for(let L=T,U=I;L<U;L+=3){const O=d.getX(L),M=d.getX(L+1),P=d.getX(L+2);o=Fl(this,_,e,r,p,v,S,O,M,P),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const w=Math.max(0,E.start),b=Math.min(d.count,E.start+E.count);for(let x=w,_=b;x<_;x+=3){const T=d.getX(x),I=d.getX(x+1),L=d.getX(x+2);o=Fl(this,c,e,r,p,v,S,T,I,L),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(m!==void 0)if(Array.isArray(c))for(let w=0,b=y.length;w<b;w++){const x=y[w],_=c[x.materialIndex],T=Math.max(x.start,E.start),I=Math.min(m.count,Math.min(x.start+x.count,E.start+E.count));for(let L=T,U=I;L<U;L+=3){const O=L,M=L+1,P=L+2;o=Fl(this,_,e,r,p,v,S,O,M,P),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const w=Math.max(0,E.start),b=Math.min(m.count,E.start+E.count);for(let x=w,_=b;x<_;x+=3){const T=x,I=x+1,L=x+2;o=Fl(this,c,e,r,p,v,S,T,I,L),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function Nv(s,e,t,r,o,l,c,d){let m;if(e.side===ei?m=r.intersectTriangle(c,l,o,!0,d):m=r.intersectTriangle(o,l,c,e.side===hs,d),m===null)return null;Ul.copy(d),Ul.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Ul);return p<t.near||p>t.far?null:{distance:p,point:Ul.clone(),object:s}}function Fl(s,e,t,r,o,l,c,d,m,p){s.getVertexPosition(d,Nl),s.getVertexPosition(m,Ll),s.getVertexPosition(p,Dl);const v=Nv(s,e,t,r,Nl,Ll,Dl,Im);if(v){const S=new de;Pi.getBarycoord(Im,Nl,Ll,Dl,S),o&&(v.uv=Pi.getInterpolatedAttribute(o,d,m,p,S,new dt)),l&&(v.uv1=Pi.getInterpolatedAttribute(l,d,m,p,S,new dt)),c&&(v.normal=Pi.getInterpolatedAttribute(c,d,m,p,S,new de),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:m,c:p,normal:new de,materialIndex:0};Pi.getNormal(Nl,Ll,Dl,y.normal),v.face=y,v.barycoord=S}return v}class Lv extends Gn{constructor(e=null,t=1,r=1,o,l,c,d,m,p=Dn,v=Dn,S,y){super(null,c,d,m,p,v,o,l,S,y),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const us=new Th,Dv=new dt(.5,.5),Ol=new de;class co{constructor(e=new ur,t=new ur,r=new ur,o=new ur,l=new ur,c=new ur){this.planes=[e,t,r,o,l,c]}set(e,t,r,o,l,c){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(l),d[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ni,r=!1){const o=this.planes,l=e.elements,c=l[0],d=l[1],m=l[2],p=l[3],v=l[4],S=l[5],y=l[6],E=l[7],w=l[8],b=l[9],x=l[10],_=l[11],T=l[12],I=l[13],L=l[14],U=l[15];if(o[0].setComponents(p-c,E-v,_-w,U-T).normalize(),o[1].setComponents(p+c,E+v,_+w,U+T).normalize(),o[2].setComponents(p+d,E+S,_+b,U+I).normalize(),o[3].setComponents(p-d,E-S,_-b,U-I).normalize(),r)o[4].setComponents(m,y,x,L).normalize(),o[5].setComponents(p-m,E-y,_-x,U-L).normalize();else if(o[4].setComponents(p-m,E-y,_-x,U-L).normalize(),t===Ni)o[5].setComponents(p+m,E+y,_+x,U+L).normalize();else if(t===lo)o[5].setComponents(m,y,x,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);const t=Dv.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Ol.x=o.normal.x>0?e.max.x:e.min.x,Ol.y=o.normal.y>0?e.max.y:e.min.y,Ol.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Ol)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Um=new nn;class Ah{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];Um.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r[o]===void 0&&(r[o]=new co),r[o].setFromProjectionMatrix(Um,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new co),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new Ah().copy(this)}}class qg extends Gn{constructor(e=[],t=ia,r,o,l,c,d,m,p,v){super(e,t,r,o,l,c,d,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Iv extends Gn{constructor(e,t,r,o,l,c,d,m,p){super(e,t,r,o,l,c,d,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sa extends Gn{constructor(e,t,r=$i,o,l,c,d=Dn,m=Dn,p,v=Gr,S=1){if(v!==Gr&&v!==Hr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:t,depth:S};super(y,o,l,c,d,m,v,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Kg extends sa{constructor(e,t=$i,r=ia,o,l,c=Dn,d=Dn,m,p=Gr){const v={width:e,height:e,depth:1},S=[v,v,v,v,v,v];super(e,e,t,r,o,l,c,d,m,p),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zg extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ot extends _i{constructor(e=1,t=1,r=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:c};const d=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const m=[],p=[],v=[],S=[];let y=0,E=0;w("z","y","x",-1,-1,r,t,e,c,l,0),w("z","y","x",1,-1,r,t,-e,c,l,1),w("x","z","y",1,1,e,r,t,o,c,2),w("x","z","y",1,-1,e,r,-t,o,c,3),w("x","y","z",1,-1,e,t,r,o,l,4),w("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(m),this.setAttribute("position",new rn(p,3)),this.setAttribute("normal",new rn(v,3)),this.setAttribute("uv",new rn(S,2));function w(b,x,_,T,I,L,U,O,M,P,Y){const z=L/M,Z=U/P,k=L/2,se=U/2,W=O/2,ne=M+1,ue=P+1;let G=0,j=0;const X=new de;for(let B=0;B<ue;B++){const D=B*Z-se;for(let re=0;re<ne;re++){const Ae=re*z-k;X[b]=Ae*T,X[x]=D*I,X[_]=W,p.push(X.x,X.y,X.z),X[b]=0,X[x]=0,X[_]=O>0?1:-1,v.push(X.x,X.y,X.z),S.push(re/M),S.push(1-B/P),G+=1}}for(let B=0;B<P;B++)for(let D=0;D<M;D++){const re=y+D+ne*B,Ae=y+D+ne*(B+1),J=y+(D+1)+ne*(B+1),pe=y+(D+1)+ne*B;m.push(re,Ae,pe),m.push(Ae,J,pe),j+=6}d.addGroup(E,j,Y),E+=j,y+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Rh extends _i{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);const l=[],c=[],d=[],m=[],p=new de,v=new dt;c.push(0,0,0),d.push(0,0,1),m.push(.5,.5);for(let S=0,y=3;S<=t;S++,y+=3){const E=r+S/t*o;p.x=e*Math.cos(E),p.y=e*Math.sin(E),c.push(p.x,p.y,p.z),d.push(0,0,1),v.x=(c[y]/e+1)/2,v.y=(c[y+1]/e+1)/2,m.push(v.x,v.y)}for(let S=1;S<=t;S++)l.push(S,S+1,0);this.setIndex(l),this.setAttribute("position",new rn(c,3)),this.setAttribute("normal",new rn(d,3)),this.setAttribute("uv",new rn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Br extends _i{constructor(e=1,t=1,r=1,o=32,l=1,c=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:c,thetaStart:d,thetaLength:m};const p=this;o=Math.floor(o),l=Math.floor(l);const v=[],S=[],y=[],E=[];let w=0;const b=[],x=r/2;let _=0;T(),c===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(v),this.setAttribute("position",new rn(S,3)),this.setAttribute("normal",new rn(y,3)),this.setAttribute("uv",new rn(E,2));function T(){const L=new de,U=new de;let O=0;const M=(t-e)/r;for(let P=0;P<=l;P++){const Y=[],z=P/l,Z=z*(t-e)+e;for(let k=0;k<=o;k++){const se=k/o,W=se*m+d,ne=Math.sin(W),ue=Math.cos(W);U.x=Z*ne,U.y=-z*r+x,U.z=Z*ue,S.push(U.x,U.y,U.z),L.set(ne,M,ue).normalize(),y.push(L.x,L.y,L.z),E.push(se,1-z),Y.push(w++)}b.push(Y)}for(let P=0;P<o;P++)for(let Y=0;Y<l;Y++){const z=b[Y][P],Z=b[Y+1][P],k=b[Y+1][P+1],se=b[Y][P+1];(e>0||Y!==0)&&(v.push(z,Z,se),O+=3),(t>0||Y!==l-1)&&(v.push(Z,k,se),O+=3)}p.addGroup(_,O,0),_+=O}function I(L){const U=w,O=new dt,M=new de;let P=0;const Y=L===!0?e:t,z=L===!0?1:-1;for(let k=1;k<=o;k++)S.push(0,x*z,0),y.push(0,z,0),E.push(.5,.5),w++;const Z=w;for(let k=0;k<=o;k++){const W=k/o*m+d,ne=Math.cos(W),ue=Math.sin(W);M.x=Y*ue,M.y=x*z,M.z=Y*ne,S.push(M.x,M.y,M.z),y.push(0,z,0),O.x=ne*.5+.5,O.y=ue*.5*z+.5,E.push(O.x,O.y),w++}for(let k=0;k<o;k++){const se=U+k,W=Z+k;L===!0?v.push(W,W+1,se):v.push(W+1,W,se),P+=3}p.addGroup(_,P,L===!0?1:2),_+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Br(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class io extends Br{constructor(e=1,t=1,r=32,o=1,l=!1,c=0,d=Math.PI*2){super(0,e,t,r,o,l,c,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:c,thetaLength:d}}static fromJSON(e){return new io(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class aa extends _i{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,c=t/2,d=Math.floor(r),m=Math.floor(o),p=d+1,v=m+1,S=e/d,y=t/m,E=[],w=[],b=[],x=[];for(let _=0;_<v;_++){const T=_*y-c;for(let I=0;I<p;I++){const L=I*S-l;w.push(L,-T,0),b.push(0,0,1),x.push(I/d),x.push(1-_/m)}}for(let _=0;_<m;_++)for(let T=0;T<d;T++){const I=T+p*_,L=T+p*(_+1),U=T+1+p*(_+1),O=T+1+p*_;E.push(I,L,O),E.push(L,U,O)}this.setIndex(E),this.setAttribute("position",new rn(w,3)),this.setAttribute("normal",new rn(b,3)),this.setAttribute("uv",new rn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new aa(e.width,e.height,e.widthSegments,e.heightSegments)}}class nc extends _i{constructor(e=.5,t=1,r=32,o=1,l=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:l,thetaLength:c},r=Math.max(3,r),o=Math.max(1,o);const d=[],m=[],p=[],v=[];let S=e;const y=(t-e)/o,E=new de,w=new dt;for(let b=0;b<=o;b++){for(let x=0;x<=r;x++){const _=l+x/r*c;E.x=S*Math.cos(_),E.y=S*Math.sin(_),m.push(E.x,E.y,E.z),p.push(0,0,1),w.x=(E.x/t+1)/2,w.y=(E.y/t+1)/2,v.push(w.x,w.y)}S+=y}for(let b=0;b<o;b++){const x=b*(r+1);for(let _=0;_<r;_++){const T=_+x,I=T,L=T+r+1,U=T+r+2,O=T+1;d.push(I,L,O),d.push(L,U,O)}}this.setIndex(d),this.setAttribute("position",new rn(m,3)),this.setAttribute("normal",new rn(p,3)),this.setAttribute("uv",new rn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ch extends _i{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,c=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:c,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const m=Math.min(c+d,Math.PI);let p=0;const v=[],S=new de,y=new de,E=[],w=[],b=[],x=[];for(let _=0;_<=r;_++){const T=[],I=_/r,L=c+I*d,U=e*Math.cos(L),O=Math.sqrt(e*e-U*U);let M=0;_===0&&c===0?M=.5/t:_===r&&m===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){const Y=P/t,z=o+Y*l;S.x=-O*Math.cos(z),S.y=U,S.z=O*Math.sin(z),w.push(S.x,S.y,S.z),y.copy(S).normalize(),b.push(y.x,y.y,y.z),x.push(Y+M,1-I),T.push(p++)}v.push(T)}for(let _=0;_<r;_++)for(let T=0;T<t;T++){const I=v[_][T+1],L=v[_][T],U=v[_+1][T],O=v[_+1][T+1];(_!==0||c>0)&&E.push(I,L,O),(_!==r-1||m<Math.PI)&&E.push(L,U,O)}this.setIndex(E),this.setAttribute("position",new rn(w,3)),this.setAttribute("normal",new rn(b,3)),this.setAttribute("uv",new rn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ch(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ph extends _i{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2,c=0,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l,thetaStart:c,thetaLength:d},r=Math.floor(r),o=Math.floor(o);const m=[],p=[],v=[],S=[],y=new de,E=new de,w=new de;for(let b=0;b<=r;b++){const x=c+b/r*d;for(let _=0;_<=o;_++){const T=_/o*l;E.x=(e+t*Math.cos(x))*Math.cos(T),E.y=(e+t*Math.cos(x))*Math.sin(T),E.z=t*Math.sin(x),p.push(E.x,E.y,E.z),y.x=e*Math.cos(T),y.y=e*Math.sin(T),w.subVectors(E,y).normalize(),v.push(w.x,w.y,w.z),S.push(_/o),S.push(b/r)}}for(let b=1;b<=r;b++)for(let x=1;x<=o;x++){const _=(o+1)*b+x-1,T=(o+1)*(b-1)+x-1,I=(o+1)*(b-1)+x,L=(o+1)*b+x;m.push(_,T,L),m.push(T,I,L)}this.setIndex(m),this.setAttribute("position",new rn(p,3)),this.setAttribute("normal",new rn(v,3)),this.setAttribute("uv",new rn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ph(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function oa(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(Fm(o))o.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(Fm(o[0])){const l=[];for(let c=0,d=o.length;c<d;c++)l[c]=o[c].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function jn(s){const e={};for(let t=0;t<s.length;t++){const r=oa(s[t]);for(const o in r)e[o]=r[o]}return e}function Fm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Uv(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Jg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const Fv={clone:oa,merge:jn};var Ov=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ps extends fo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ov,this.fragmentShader=kv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oa(e.uniforms),this.uniformsGroups=Uv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new Rt().setHex(o.value);break;case"v2":this.uniforms[r].value=new dt().fromArray(o.value);break;case"v3":this.uniforms[r].value=new de().fromArray(o.value);break;case"v4":this.uniforms[r].value=new ln().fromArray(o.value);break;case"m3":this.uniforms[r].value=new xt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new nn().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Bv extends ps{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wt extends fo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zv extends fo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$x,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hv extends fo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class oc extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Gv extends oc{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const _d=new nn,Om=new de,km=new de;class Qg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new co,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Om.setFromMatrixPosition(e.matrixWorld),t.position.copy(Om),km.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(km),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){_d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(_d,e.coordinateSystem,e.reversedDepth);const l=this._frameExtents,c=o?o.z/l.x:1,d=o?o.w/l.y:1,m=o?o.x/l.x:0,p=o?o.y/l.y:0;e.coordinateSystem===lo||e.reversedDepth?t.set(.5*c,0,0,.5*c+m,0,.5*d,0,.5*d+p,0,0,1,0,0,0,0,1):t.set(.5*c,0,0,.5*c+m,0,.5*d,0,.5*d+p,0,0,.5,.5,0,0,0,1),t.multiply(_d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const kl=new de,Bl=new Vr,Hi=new de;class e0 extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kl,Bl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Bl,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(kl,Bl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Bl,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Fr=new de,Bm=new dt,zm=new dt;class gi extends e0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=oh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ql*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oh*2*Math.atan(Math.tan(ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z),Fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z)}getViewSize(e,t){return this.getViewBounds(e,Bm,zm),t.subVectors(zm,Bm)}setViewOffset(e,t,r,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ql*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const m=c.fullWidth,p=c.fullHeight;l+=c.offsetX*o/m,t-=c.offsetY*r/p,o*=c.width/m,r*=c.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Vv extends Qg{constructor(){super(new gi(90,1,.5,500)),this.isPointLightShadow=!0}}class Wv extends oc{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new Vv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class t0 extends e0{constructor(e=-1,t=1,r=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,c=r+e,d=o+t,m=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,c=l+p*this.view.width,d-=v*this.view.offsetY,m=d-v*this.view.height}this.projectionMatrix.makeOrthographic(l,c,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class jv extends Qg{constructor(){super(new t0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xv extends oc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new jv}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class $v extends oc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ks=-90,Zs=1;class ch extends In{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new gi(Ks,Zs,e,t);o.layers=this.layers,this.add(o);const l=new gi(Ks,Zs,e,t);l.layers=this.layers,this.add(l);const c=new gi(Ks,Zs,e,t);c.layers=this.layers,this.add(c);const d=new gi(Ks,Zs,e,t);d.layers=this.layers,this.add(d);const m=new gi(Ks,Zs,e,t);m.layers=this.layers,this.add(m);const p=new gi(Ks,Zs,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,c,d,m]=t;for(const p of t)this.remove(p);if(e===Ni)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===lo)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,d,m,p,v]=this.children,S=e.getRenderTarget(),y=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const b=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(r,2,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,3,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(r,4,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.mipmapsAutoUpdate=b,e.setRenderTarget(r,5,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,v),e.setRenderTarget(S,y,E),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class Yv extends gi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Hm=new nn;class qv{constructor(e,t,r=0,o=1/0){this.ray=new bh(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new Eh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):kt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hm),this}intersectObject(e,t=!0,r=[]){return uh(e,this,r,t),r.sort(Gm),r}intersectObjects(e,t=!0,r=[]){for(let o=0,l=e.length;o<l;o++)uh(e[o],this,r,t);return r.sort(Gm),r}}function Gm(s,e){return s.distance-e.distance}function uh(s,e,t,r){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const l=s.children;for(let c=0,d=l.length;c<d;c++)uh(l[c],e,t,!0)}}class Vm{constructor(e=1,t=0,r=0){this.radius=e,this.phi=t,this.theta=r}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Kv extends jr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Wm(s,e,t,r){const o=Zv(r);switch(t){case kg:return s*e;case zg:return s*e/o.components*o.byteLength;case xh:return s*e/o.components*o.byteLength;case fs:return s*e*2/o.components*o.byteLength;case vh:return s*e*2/o.components*o.byteLength;case Bg:return s*e*3/o.components*o.byteLength;case ji:return s*e*4/o.components*o.byteLength;case yh:return s*e*4/o.components*o.byteLength;case Wl:case jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xl:case $l:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nd:case Dd:return Math.max(s,16)*Math.max(e,8)/4;case Pd:case Ld:return Math.max(s,8)*Math.max(e,8)/2;case Id:case Ud:case Od:case kd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fd:case Zl:case Bd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Vd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case jd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case $d:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Yd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case qd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Kd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Zd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Jd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Qd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case eh:case th:case nh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ih:case rh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Jl:case sh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zv(s){switch(s){case li:case Ig:return{byteLength:1,components:1};case oo:case Ug:case Yi:return{byteLength:2,components:1};case gh:case _h:return{byteLength:2,components:4};case $i:case mh:case Wi:return{byteLength:4,components:1};case Fg:case Og:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fh}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function n0(){let s=null,e=!1,t=null,r=null;function o(l,c){r=s.requestAnimationFrame(o),t(l,c)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function Jv(s){const e=new WeakMap;function t(d,m){const p=d.array,v=d.usage,S=p.byteLength,y=s.createBuffer();s.bindBuffer(m,y),s.bufferData(m,p,v),d.onUploadCallback();let E;if(p instanceof Float32Array)E=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)E=s.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?E=s.HALF_FLOAT:E=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=s.SHORT;else if(p instanceof Uint32Array)E=s.UNSIGNED_INT;else if(p instanceof Int32Array)E=s.INT;else if(p instanceof Int8Array)E=s.BYTE;else if(p instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:S}}function r(d,m,p){const v=m.array,S=m.updateRanges;if(s.bindBuffer(p,d),S.length===0)s.bufferSubData(p,0,v);else{S.sort((E,w)=>E.start-w.start);let y=0;for(let E=1;E<S.length;E++){const w=S[y],b=S[E];b.start<=w.start+w.count+1?w.count=Math.max(w.count,b.start+b.count-w.start):(++y,S[y]=b)}S.length=y+1;for(let E=0,w=S.length;E<w;E++){const b=S[E];s.bufferSubData(p,b.start*v.BYTES_PER_ELEMENT,v,b.start,b.count)}m.clearUpdateRanges()}m.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(s.deleteBuffer(m.buffer),e.delete(d))}function c(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,m),p.version=d.version}}return{get:o,remove:l,update:c}}var Qv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ey=`#ifdef USE_ALPHAHASH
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
#endif`,ty=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ny=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ry=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sy=`#ifdef USE_AOMAP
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
#endif`,ay=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,oy=`#ifdef USE_BATCHING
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
#endif`,ly=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hy=`#ifdef USE_IRIDESCENCE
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
#endif`,fy=`#ifdef USE_BUMPMAP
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
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_y=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,My=`#define PI 3.141592653589793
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
} // validated`,Ey=`vec3 transformedNormal = objectNormal;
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
#endif`,wy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ty=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,by=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ay=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ry="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Py=`#ifdef USE_ENVMAP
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
#endif`,Ny=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ly=`#ifdef USE_ENVMAP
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
#endif`,Dy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iy=`#ifdef USE_ENVMAP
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
#endif`,Uy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Oy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ky=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,By=`#ifdef USE_GRADIENTMAP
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
}`,zy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vy=`uniform bool receiveShadow;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,Wy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,jy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$y=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,Ky=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Zy=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Jy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,tS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lS=`#if defined( USE_POINTS_UV )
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
#endif`,cS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hS=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pS=`#ifdef USE_MORPHTARGETS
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
#endif`,mS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_S=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,SS=`#ifdef USE_NORMALMAP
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
#endif`,MS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ES=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,TS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,RS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,CS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,NS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,LS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,US=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,FS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,OS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,kS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BS=`#ifdef USE_SKINNING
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
#endif`,zS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HS=`#ifdef USE_SKINNING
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
#endif`,GS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,XS=`#ifdef USE_TRANSMISSION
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
#endif`,$S=`#ifdef USE_TRANSMISSION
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
#endif`,YS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,qS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,KS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,ZS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const JS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QS=`uniform sampler2D t2D;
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
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`#include <common>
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
}`,sM=`#if DEPTH_PACKING == 3200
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
}`,aM=`#define DISTANCE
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
}`,oM=`#define DISTANCE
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
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uM=`uniform float scale;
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
}`,dM=`uniform vec3 diffuse;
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
}`,hM=`#include <common>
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
}`,fM=`uniform vec3 diffuse;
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
}`,pM=`#define LAMBERT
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
}`,mM=`#define LAMBERT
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
}`,gM=`#define MATCAP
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
}`,_M=`#define MATCAP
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
}`,xM=`#define NORMAL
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
}`,vM=`#define NORMAL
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
}`,yM=`#define PHONG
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
}`,SM=`#define PHONG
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
}`,MM=`#define STANDARD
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
}`,EM=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,wM=`#define TOON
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
}`,TM=`#define TOON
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
}`,bM=`uniform float size;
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
}`,AM=`uniform vec3 diffuse;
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
}`,RM=`#include <common>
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
}`,CM=`uniform vec3 color;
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
}`,PM=`uniform float rotation;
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
}`,NM=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:Qv,alphahash_pars_fragment:ey,alphamap_fragment:ty,alphamap_pars_fragment:ny,alphatest_fragment:iy,alphatest_pars_fragment:ry,aomap_fragment:sy,aomap_pars_fragment:ay,batching_pars_vertex:oy,batching_vertex:ly,begin_vertex:cy,beginnormal_vertex:uy,bsdfs:dy,iridescence_fragment:hy,bumpmap_pars_fragment:fy,clipping_planes_fragment:py,clipping_planes_pars_fragment:my,clipping_planes_pars_vertex:gy,clipping_planes_vertex:_y,color_fragment:xy,color_pars_fragment:vy,color_pars_vertex:yy,color_vertex:Sy,common:My,defaultnormal_vertex:Ey,displacementmap_pars_vertex:wy,displacementmap_vertex:Ty,emissivemap_fragment:by,emissivemap_pars_fragment:Ay,colorspace_fragment:Ry,colorspace_pars_fragment:Cy,envmap_fragment:Py,envmap_common_pars_fragment:Ny,envmap_pars_fragment:Ly,envmap_pars_vertex:Dy,envmap_physical_pars_fragment:Wy,envmap_vertex:Iy,fog_vertex:Uy,fog_pars_vertex:Fy,fog_fragment:Oy,fog_pars_fragment:ky,gradientmap_pars_fragment:By,lightmap_pars_fragment:zy,lights_lambert_fragment:Hy,lights_lambert_pars_fragment:Gy,lights_pars_begin:Vy,lights_toon_fragment:jy,lights_toon_pars_fragment:Xy,lights_phong_fragment:$y,lights_phong_pars_fragment:Yy,lights_physical_fragment:qy,lights_physical_pars_fragment:Ky,lights_fragment_begin:Zy,lights_fragment_maps:Jy,lights_fragment_end:Qy,lightprobes_pars_fragment:eS,logdepthbuf_fragment:tS,logdepthbuf_pars_fragment:nS,logdepthbuf_pars_vertex:iS,logdepthbuf_vertex:rS,map_fragment:sS,map_pars_fragment:aS,map_particle_fragment:oS,map_particle_pars_fragment:lS,metalnessmap_fragment:cS,metalnessmap_pars_fragment:uS,morphinstance_vertex:dS,morphcolor_vertex:hS,morphnormal_vertex:fS,morphtarget_pars_vertex:pS,morphtarget_vertex:mS,normal_fragment_begin:gS,normal_fragment_maps:_S,normal_pars_fragment:xS,normal_pars_vertex:vS,normal_vertex:yS,normalmap_pars_fragment:SS,clearcoat_normal_fragment_begin:MS,clearcoat_normal_fragment_maps:ES,clearcoat_pars_fragment:wS,iridescence_pars_fragment:TS,opaque_fragment:bS,packing:AS,premultiplied_alpha_fragment:RS,project_vertex:CS,dithering_fragment:PS,dithering_pars_fragment:NS,roughnessmap_fragment:LS,roughnessmap_pars_fragment:DS,shadowmap_pars_fragment:IS,shadowmap_pars_vertex:US,shadowmap_vertex:FS,shadowmask_pars_fragment:OS,skinbase_vertex:kS,skinning_pars_vertex:BS,skinning_vertex:zS,skinnormal_vertex:HS,specularmap_fragment:GS,specularmap_pars_fragment:VS,tonemapping_fragment:WS,tonemapping_pars_fragment:jS,transmission_fragment:XS,transmission_pars_fragment:$S,uv_pars_fragment:YS,uv_pars_vertex:qS,uv_vertex:KS,worldpos_vertex:ZS,background_vert:JS,background_frag:QS,backgroundCube_vert:eM,backgroundCube_frag:tM,cube_vert:nM,cube_frag:iM,depth_vert:rM,depth_frag:sM,distance_vert:aM,distance_frag:oM,equirect_vert:lM,equirect_frag:cM,linedashed_vert:uM,linedashed_frag:dM,meshbasic_vert:hM,meshbasic_frag:fM,meshlambert_vert:pM,meshlambert_frag:mM,meshmatcap_vert:gM,meshmatcap_frag:_M,meshnormal_vert:xM,meshnormal_frag:vM,meshphong_vert:yM,meshphong_frag:SM,meshphysical_vert:MM,meshphysical_frag:EM,meshtoon_vert:wM,meshtoon_frag:TM,points_vert:bM,points_frag:AM,shadow_vert:RM,shadow_frag:CM,sprite_vert:PM,sprite_frag:NM},He={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Vi={basic:{uniforms:jn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:jn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:jn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:jn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:jn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Rt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:jn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:jn([He.points,He.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:jn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:jn([He.common,He.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:jn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:jn([He.sprite,He.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:jn([He.common,He.displacementmap,{referencePosition:{value:new de},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:jn([He.lights,He.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Vi.physical={uniforms:jn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};const zl={r:0,b:0,g:0},LM=new nn,i0=new xt;i0.set(-1,0,0,0,1,0,0,0,1);function DM(s,e,t,r,o,l){const c=new Rt(0);let d=o===!0?0:1,m,p,v=null,S=0,y=null;function E(T){let I=T.isScene===!0?T.background:null;if(I&&I.isTexture){const L=T.backgroundBlurriness>0;I=e.get(I,L)}return I}function w(T){let I=!1;const L=E(T);L===null?x(c,d):L&&L.isColor&&(x(L,1),I=!0);const U=s.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,l):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(T,I){const L=E(I);L&&L.isCubeTexture?(p===void 0&&(p=new ut(new Ot(1,1,1),new ps({name:"BackgroundCubeMaterial",uniforms:oa(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(U,O,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=L,p.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(LM.makeRotationFromEuler(I.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(i0),p.material.toneMapped=Ct.getTransfer(L.colorSpace)!==jt,(v!==L||S!==L.version||y!==s.toneMapping)&&(p.material.needsUpdate=!0,v=L,S=L.version,y=s.toneMapping),p.layers.enableAll(),T.unshift(p,p.geometry,p.material,0,0,null)):L&&L.isTexture&&(m===void 0&&(m=new ut(new aa(2,2),new ps({name:"BackgroundMaterial",uniforms:oa(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=L,m.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,m.material.toneMapped=Ct.getTransfer(L.colorSpace)!==jt,L.matrixAutoUpdate===!0&&L.updateMatrix(),m.material.uniforms.uvTransform.value.copy(L.matrix),(v!==L||S!==L.version||y!==s.toneMapping)&&(m.material.needsUpdate=!0,v=L,S=L.version,y=s.toneMapping),m.layers.enableAll(),T.unshift(m,m.geometry,m.material,0,0,null))}function x(T,I){T.getRGB(zl,Jg(s)),t.buffers.color.setClear(zl.r,zl.g,zl.b,I,l)}function _(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return c},setClearColor:function(T,I=1){c.set(T),d=I,x(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(T){d=T,x(c,d)},render:w,addToRenderList:b,dispose:_}}function IM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=y(null);let l=o,c=!1;function d(Z,k,se,W,ne){let ue=!1;const G=S(Z,W,se,k);l!==G&&(l=G,p(l.object)),ue=E(Z,W,se,ne),ue&&w(Z,W,se,ne),ne!==null&&e.update(ne,s.ELEMENT_ARRAY_BUFFER),(ue||c)&&(c=!1,L(Z,k,se,W),ne!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function m(){return s.createVertexArray()}function p(Z){return s.bindVertexArray(Z)}function v(Z){return s.deleteVertexArray(Z)}function S(Z,k,se,W){const ne=W.wireframe===!0;let ue=r[k.id];ue===void 0&&(ue={},r[k.id]=ue);const G=Z.isInstancedMesh===!0?Z.id:0;let j=ue[G];j===void 0&&(j={},ue[G]=j);let X=j[se.id];X===void 0&&(X={},j[se.id]=X);let B=X[ne];return B===void 0&&(B=y(m()),X[ne]=B),B}function y(Z){const k=[],se=[],W=[];for(let ne=0;ne<t;ne++)k[ne]=0,se[ne]=0,W[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:se,attributeDivisors:W,object:Z,attributes:{},index:null}}function E(Z,k,se,W){const ne=l.attributes,ue=k.attributes;let G=0;const j=se.getAttributes();for(const X in j)if(j[X].location>=0){const D=ne[X];let re=ue[X];if(re===void 0&&(X==="instanceMatrix"&&Z.instanceMatrix&&(re=Z.instanceMatrix),X==="instanceColor"&&Z.instanceColor&&(re=Z.instanceColor)),D===void 0||D.attribute!==re||re&&D.data!==re.data)return!0;G++}return l.attributesNum!==G||l.index!==W}function w(Z,k,se,W){const ne={},ue=k.attributes;let G=0;const j=se.getAttributes();for(const X in j)if(j[X].location>=0){let D=ue[X];D===void 0&&(X==="instanceMatrix"&&Z.instanceMatrix&&(D=Z.instanceMatrix),X==="instanceColor"&&Z.instanceColor&&(D=Z.instanceColor));const re={};re.attribute=D,D&&D.data&&(re.data=D.data),ne[X]=re,G++}l.attributes=ne,l.attributesNum=G,l.index=W}function b(){const Z=l.newAttributes;for(let k=0,se=Z.length;k<se;k++)Z[k]=0}function x(Z){_(Z,0)}function _(Z,k){const se=l.newAttributes,W=l.enabledAttributes,ne=l.attributeDivisors;se[Z]=1,W[Z]===0&&(s.enableVertexAttribArray(Z),W[Z]=1),ne[Z]!==k&&(s.vertexAttribDivisor(Z,k),ne[Z]=k)}function T(){const Z=l.newAttributes,k=l.enabledAttributes;for(let se=0,W=k.length;se<W;se++)k[se]!==Z[se]&&(s.disableVertexAttribArray(se),k[se]=0)}function I(Z,k,se,W,ne,ue,G){G===!0?s.vertexAttribIPointer(Z,k,se,ne,ue):s.vertexAttribPointer(Z,k,se,W,ne,ue)}function L(Z,k,se,W){b();const ne=W.attributes,ue=se.getAttributes(),G=k.defaultAttributeValues;for(const j in ue){const X=ue[j];if(X.location>=0){let B=ne[j];if(B===void 0&&(j==="instanceMatrix"&&Z.instanceMatrix&&(B=Z.instanceMatrix),j==="instanceColor"&&Z.instanceColor&&(B=Z.instanceColor)),B!==void 0){const D=B.normalized,re=B.itemSize,Ae=e.get(B);if(Ae===void 0)continue;const J=Ae.buffer,pe=Ae.type,Me=Ae.bytesPerElement,Fe=pe===s.INT||pe===s.UNSIGNED_INT||B.gpuType===mh;if(B.isInterleavedBufferAttribute){const _e=B.data,we=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,at=B.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let ze=0;ze<X.locationSize;ze++)_(X.location+ze,_e.meshPerAttribute);Z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ze=0;ze<X.locationSize;ze++)x(X.location+ze);s.bindBuffer(s.ARRAY_BUFFER,J);for(let ze=0;ze<X.locationSize;ze++)I(X.location+ze,re/X.locationSize,pe,D,we*Me,(at+re/X.locationSize*ze)*Me,Fe)}else{if(B.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)_(X.location+_e,B.meshPerAttribute);Z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let _e=0;_e<X.locationSize;_e++)x(X.location+_e);s.bindBuffer(s.ARRAY_BUFFER,J);for(let _e=0;_e<X.locationSize;_e++)I(X.location+_e,re/X.locationSize,pe,D,re*Me,re/X.locationSize*_e*Me,Fe)}}else if(G!==void 0){const D=G[j];if(D!==void 0)switch(D.length){case 2:s.vertexAttrib2fv(X.location,D);break;case 3:s.vertexAttrib3fv(X.location,D);break;case 4:s.vertexAttrib4fv(X.location,D);break;default:s.vertexAttrib1fv(X.location,D)}}}}T()}function U(){Y();for(const Z in r){const k=r[Z];for(const se in k){const W=k[se];for(const ne in W){const ue=W[ne];for(const G in ue)v(ue[G].object),delete ue[G];delete W[ne]}}delete r[Z]}}function O(Z){if(r[Z.id]===void 0)return;const k=r[Z.id];for(const se in k){const W=k[se];for(const ne in W){const ue=W[ne];for(const G in ue)v(ue[G].object),delete ue[G];delete W[ne]}}delete r[Z.id]}function M(Z){for(const k in r){const se=r[k];for(const W in se){const ne=se[W];if(ne[Z.id]===void 0)continue;const ue=ne[Z.id];for(const G in ue)v(ue[G].object),delete ue[G];delete ne[Z.id]}}}function P(Z){for(const k in r){const se=r[k],W=Z.isInstancedMesh===!0?Z.id:0,ne=se[W];if(ne!==void 0){for(const ue in ne){const G=ne[ue];for(const j in G)v(G[j].object),delete G[j];delete ne[ue]}delete se[W],Object.keys(se).length===0&&delete r[k]}}}function Y(){z(),c=!0,l!==o&&(l=o,p(l.object))}function z(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:Y,resetDefaultState:z,dispose:U,releaseStatesOfGeometry:O,releaseStatesOfObject:P,releaseStatesOfProgram:M,initAttributes:b,enableAttribute:x,disableUnusedAttributes:T}}function UM(s,e,t){let r;function o(m){r=m}function l(m,p){s.drawArrays(r,m,p),t.update(p,r,1)}function c(m,p,v){v!==0&&(s.drawArraysInstanced(r,m,p,v),t.update(p,r,v))}function d(m,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,p,0,v);let y=0;for(let E=0;E<v;E++)y+=p[E];t.update(y,r,1)}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function FM(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(M){return!(M!==ji&&r.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(M){const P=M===Yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==li&&M!==Wi&&!P&&r.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function m(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const v=m(p);v!==p&&(mt("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const S=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),y=t.logarithmicDepthBuffer===!0&&S===!1;t.reversedDepthBuffer===!0&&S===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&S===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),I=s.getParameter(s.MAX_VARYING_VECTORS),L=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),U=s.getParameter(s.MAX_SAMPLES),O=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:m,textureFormatReadable:c,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:y,reversedDepthBuffer:S,maxTextures:E,maxVertexTextures:w,maxTextureSize:b,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:T,maxVaryings:I,maxFragmentUniforms:L,maxSamples:U,samples:O}}function OM(s){const e=this;let t=null,r=0,o=!1,l=!1;const c=new ur,d=new xt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(S,y){const E=S.length!==0||y||r!==0||o;return o=y,r=S.length,E},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(S,y){t=v(S,y,0)},this.setState=function(S,y,E){const w=S.clippingPlanes,b=S.clipIntersection,x=S.clipShadows,_=s.get(S);if(!o||w===null||w.length===0||l&&!x)l?v(null):p();else{const T=l?0:r,I=T*4;let L=_.clippingState||null;m.value=L,L=v(w,y,I,E);for(let U=0;U!==I;++U)L[U]=t[U];_.clippingState=L,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=T}};function p(){m.value!==t&&(m.value=t,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(S,y,E,w){const b=S!==null?S.length:0;let x=null;if(b!==0){if(x=m.value,w!==!0||x===null){const _=E+b*4,T=y.matrixWorldInverse;d.getNormalMatrix(T),(x===null||x.length<_)&&(x=new Float32Array(_));for(let I=0,L=E;I!==b;++I,L+=4)c.copy(S[I]).applyMatrix4(T,d),c.normal.toArray(x,L),x[L+3]=c.constant}m.value=x,m.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,x}}class Nh extends Xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new qg(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ot(5,5,5),l=new ps({name:"CubemapFromEquirect",uniforms:oa(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ei,blending:ta});l.uniforms.tEquirect.value=t;const c=new ut(o,l),d=t.minFilter;return t.minFilter===zr&&(t.minFilter=Qn),new ch(1,10,this).update(e,c),t.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,o);e.setRenderTarget(l)}}const jm=256,kM=3,BM=20,r0=256,s0=16,zM=3,HM=new de,GM=new Rt;class ic{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ch(1,10,null),this._boxMesh=new ut(new Ot(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:c=256,position:d=HM}=l,m=this._renderer;this._setSize(c);const p=this._allocateTarget(),v=this._getSourceTarget(!0);t>0&&(v.texture.mipmapsAutoUpdate=!1);const S=m.autoClear,y=m.autoClearColor,E=m.autoClearDepth,w=m.autoClearStencil,b=e.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,b===null&&(e.background=m.getClearColor(GM));const x=new ch(r,o,v);return x.position.copy(d),x.update(m,e),m.autoClear=S,m.autoClearColor=y,m.autoClearDepth=E,m.autoClearStencil=w,e.background=b,t>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$m(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jm,ov(e))}_fromTexture(e,t){e.mapping===ia||e.mapping===ao?this._setSize(e.image.length===0?jm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=Xm(e,!1,!1),r=Math.log2(e)-kM;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Xm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){const o=this._boxMesh,l=this._cubeCamera;o.material=r,l.renderTarget=e,l.activeMipmapLevel=t;const c=e.width>>t;e.viewport.set(0,0,c,c),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ia||e.mapping===ao?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ym()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$m()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=VM(),this._integrationMaterial=WM());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/s0);for(let c=0;c<=r;c++){const d=ic.lodToRoughness(c,r);if(c>r-zM)l.roughness.value=d,this._renderCube(e,c,this._integrationMaterial);else{const m=d>0?Math.log2(t)+.5*Math.log2(6/(r0*Math.pow(d,4)))+.5:0;o.roughness.value=d,o.lodBias.value=m,this._renderCube(e,c,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jM());const r=this._blurMaterial,o=r.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(l,0,r)}}function Xm(s,e,t){return new Nh(s,{minFilter:zr,generateMipmaps:e,type:Yi,colorSpace:Ql,depthBuffer:t})}function po(s,e,t){return new ps({name:s,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:ei,blending:ta,depthTest:!1,depthWrite:!1})}function VM(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${r0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function WM(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:s0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jM(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${BM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $m(){return po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ym(){return po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function XM(s){let e=new WeakMap,t=new WeakMap,r=null;function o(y,E=!1){return y==null?null:E?c(y):l(y)}function l(y){if(y&&y.isTexture){const E=y.mapping;if(E===Xu||E===$u)if(e.has(y)){const w=e.get(y).texture;return d(w,y.mapping)}else{const w=y.image;if(w&&w.height>0){const b=new Nh(w.height);return b.fromEquirectangularTexture(s,y),e.set(y,b),y.addEventListener("dispose",p),d(b.texture,y.mapping)}else return null}}return y}function c(y){if(y&&y.isTexture&&y.isPMREMTexture!==!0){const E=y.mapping,w=E===Xu||E===$u,b=E===ia||E===ao;if(w||b){let x=t.get(y);const _=x!==void 0?x.texture.pmremVersion:0;if(y.isRenderTargetTexture&&y.pmremVersion!==_)return r===null&&(r=new ic(s)),x=w?r.fromEquirectangular(y,x):r.fromCubemap(y,x),x.texture.pmremVersion=y.pmremVersion,t.set(y,x),x.texture;if(x!==void 0)return x.texture;{const T=y.image;return w&&T&&T.height>0||b&&T&&m(T)?(r===null&&(r=new ic(s)),x=w?r.fromEquirectangular(y):r.fromCubemap(y),x.texture.pmremVersion=y.pmremVersion,t.set(y,x),y.addEventListener("dispose",v),x.texture):null}}}return y}function d(y,E){return E===Xu?y.mapping=ia:E===$u&&(y.mapping=ao),y}function m(y){let E=0;const w=6;for(let b=0;b<w;b++)y[b]!==void 0&&E++;return E===w}function p(y){const E=y.target;E.removeEventListener("dispose",p);const w=e.get(E);w!==void 0&&(e.delete(E),w.dispose())}function v(y){const E=y.target;E.removeEventListener("dispose",v);const w=t.get(E);w!==void 0&&(t.delete(E),w.dispose())}function S(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:S}}function $M(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Yl("WebGLRenderer: "+r+" extension not supported."),o}}}function YM(s,e,t,r){const o={},l=new WeakMap,c=new FinalizationRegistry(w=>delete o[w]);function d(w){m(w.target)}function m(w){w.index!==null&&e.remove(w.index);for(const x in w.attributes)e.remove(w.attributes[x]);w.removeEventListener("dispose",d),delete o[w.id],c.unregister(w);const b=l.get(w);b&&(e.remove(b),l.delete(w)),r.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function p(w,b){return o[b.id]!==void 0||(b.addEventListener("dispose",d),o[b.id]=new WeakRef(b),c.register(b,b.id,b),t.memory.geometries++),b}function v(w){const b=w.attributes;for(const x in b)e.update(b[x],s.ARRAY_BUFFER)}function S(w){const b=w.index,x=w.attributes.position;let _=0;if(x===void 0)return;const T=b!==null?b.array.length:x.array.length/3-1,I=x.count>=65535?Yg:$g,L=new I(Math.ceil(T/3)*6,1),U=L.array;if(b!==null){const M=b.array;_=b.version;for(let P=0,Y=0;P<T;P+=3){const z=M[P+0],Z=M[P+1],k=M[P+2];U[Y++]=z,U[Y++]=Z,U[Y++]=Z,U[Y++]=k,U[Y++]=k,U[Y++]=z}}else{_=x.version;for(let M=0,P=0;M<T;M+=3){const Y=M+0,z=M+1,Z=M+2;U[P++]=Y,U[P++]=z,U[P++]=z,U[P++]=Z,U[P++]=Z,U[P++]=Y}}L.version=_;const O=l.get(w);O&&e.remove(O),l.set(w,L)}function y(w){const b=l.get(w);if(b){const x=w.index;x!==null&&b.version<x.version&&S(w)}else S(w);return l.get(w)}function E(){for(const w in o){const b=o[w].deref();b!==void 0&&m(b)}}return{get:p,update:v,getWireframeAttribute:y,dispose:E}}function qM(s,e,t){let r;function o(S){r=S}let l,c;function d(S){l=S.type,c=S.bytesPerElement}function m(S,y){s.drawElements(r,y,l,S*c),t.update(y,r,1)}function p(S,y,E){E!==0&&(s.drawElementsInstanced(r,y,l,S*c,E),t.update(y,r,E))}function v(S,y,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,l,S,0,E);let b=0;for(let x=0;x<E;x++)b+=y[x];t.update(b,r,1)}this.setMode=o,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=v}function KM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,d){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:kt("WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function ZM(s,e,t){const r=new WeakMap,o=new ln;function l(c,d,m){const p=c.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,S=v!==void 0?v.length:0;let y=r.get(d);if(y===void 0||y.count!==S){let z=function(){P.dispose(),r.delete(d),d.removeEventListener("dispose",z)};var E=z;y!==void 0&&y.texture.dispose();const w=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],T=d.morphAttributes.normal||[],I=d.morphAttributes.color||[];let L=0;w===!0&&(L=1),b===!0&&(L=2),x===!0&&(L=3);let U=d.attributes.position.count*L,O=1;U>e.maxTextureSize&&(O=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const M=new Float32Array(U*O*4*S),P=new jg(M,U,O,S);P.type=Wi,P.needsUpdate=!0;const Y=L*4;for(let Z=0;Z<S;Z++){const k=_[Z],se=T[Z],W=I[Z],ne=U*O*4*Z;for(let ue=0;ue<k.count;ue++){const G=ue*Y;w===!0&&(o.fromBufferAttribute(k,ue),M[ne+G+0]=o.x,M[ne+G+1]=o.y,M[ne+G+2]=o.z,M[ne+G+3]=0),b===!0&&(o.fromBufferAttribute(se,ue),M[ne+G+4]=o.x,M[ne+G+5]=o.y,M[ne+G+6]=o.z,M[ne+G+7]=0),x===!0&&(o.fromBufferAttribute(W,ue),M[ne+G+8]=o.x,M[ne+G+9]=o.y,M[ne+G+10]=o.z,M[ne+G+11]=W.itemSize===4?o.w:1)}}y={count:S,texture:P,size:new dt(U,O)},r.set(d,y),d.addEventListener("dispose",z)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let w=0;for(let x=0;x<p.length;x++)w+=p[x];const b=d.morphTargetsRelative?1:1-w;m.getUniforms().setValue(s,"morphTargetBaseInfluence",b),m.getUniforms().setValue(s,"morphTargetInfluences",p)}m.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),m.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}return{update:l}}function JM(s,e,t,r,o){let l=new WeakMap;function c(p){const v=o.render.frame,S=p.geometry,y=e.get(p,S);if(l.get(y)!==v&&(e.update(y),l.set(y,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),l.get(p)!==v&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,v))),p.isSkinnedMesh){const E=p.skeleton;l.get(E)!==v&&(E.update(),l.set(E,v))}return y}function d(){l=new WeakMap}function m(p){const v=p.target;v.removeEventListener("dispose",m),r.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:c,dispose:d}}const QM={[Ag]:"LINEAR_TONE_MAPPING",[Rg]:"REINHARD_TONE_MAPPING",[Cg]:"CINEON_TONE_MAPPING",[ph]:"ACES_FILMIC_TONE_MAPPING",[Ng]:"AGX_TONE_MAPPING",[Lg]:"NEUTRAL_TONE_MAPPING",[Pg]:"CUSTOM_TONE_MAPPING"};function eE(s,e,t,r,o,l){const c=new Xi(e,t,{type:s,depthBuffer:o,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,m=null,p=null;const v=new _i;v.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new rn([0,2,0,0,2,0],2));const S=new Bv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),y=new ut(v,S),E=new t0(-1,1,1,-1,0,1);let w=null,b=null,x=!1,_,T=null,I=[],L=!1;this.setSize=function(U,O){c.setSize(U,O),d!==null&&d.setSize(U,O),m!==null&&m.setSize(U,O);for(let M=0;M<I.length;M++){const P=I[M];P.setSize&&P.setSize(U,O)}},this.setEffects=function(U){I=U,L=I.length>0&&I[0].isRenderPass===!0;const O=c.width,M=c.height;I.length>0&&d===null&&(d=new Xi(O,M,{type:Yi,depthBuffer:!1,stencilBuffer:!1}),m=new Xi(O,M,{type:Yi,depthBuffer:!1,stencilBuffer:!1}));const P=o===!0&&I.some(Y=>Y.needsDepthTexture===!0);P!==(c.depthTexture!==null)&&(P===!0&&p===null&&(p=new sa(O,M),l===!0&&(p.format=Hr,p.type=ra)),c.dispose(),c.depthTexture=P?p:null,c.resolveDepthBuffer=P,c.storeMultisampledDepthBuffer=P);for(let Y=0;Y<I.length;Y++){const z=I[Y];z.setSize&&z.setSize(O,M),P&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(p)}},this.begin=function(U,O){if(x||U.toneMapping===hr&&I.length===0)return!1;if(T=O,O!==null){const M=O.width,P=O.height;(c.width!==M||c.height!==P)&&this.setSize(M,P)}return L===!1&&U.setRenderTarget(c),_=U.toneMapping,U.toneMapping=hr,!0},this.hasRenderPass=function(){return L},this.end=function(U,O){U.toneMapping=_,x=!0;let M=c,P=d;for(let Y=0;Y<I.length;Y++){const z=I[Y];z.enabled!==!1&&(z.render(U,P,M,O),z.needsSwap!==!1&&(M=P,P=P===d?m:d))}if(w!==U.outputColorSpace||b!==U.toneMapping){w=U.outputColorSpace,b=U.toneMapping,S.defines={},Ct.getTransfer(w)===jt&&(S.defines.SRGB_TRANSFER="");const Y=QM[b];Y&&(S.defines[Y]=""),S.needsUpdate=!0}S.uniforms.tDiffuse.value=M.texture,U.setRenderTarget(T),U.render(y,E),T=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){c.dispose(),d!==null&&d.dispose(),m!==null&&m.dispose(),v.dispose(),S.dispose()}}const a0=new Gn,o0=new sa(1,1),l0=new Kg(1),c0=new jg,u0=new gv,d0=new qg,qm=[],Km=[],Zm=new Float32Array(16),Jm=new Float32Array(9),Qm=new Float32Array(4);function la(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=qm[o];if(l===void 0&&(l=new Float32Array(o),qm[o]=l),e!==0){r.toArray(l,0);for(let c=1,d=0;c!==e;++c)d+=t,s[c].toArray(l,d)}return l}function En(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function wn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function lc(s,e){let t=Km[e];t===void 0&&(t=new Int32Array(e),Km[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function tE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function nE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;s.uniform2fv(this.addr,e),wn(t,e)}}function iE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;s.uniform3fv(this.addr,e),wn(t,e)}}function rE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;s.uniform4fv(this.addr,e),wn(t,e)}}function sE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(En(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(En(t,r))return;Qm.set(r),s.uniformMatrix2fv(this.addr,!1,Qm),wn(t,r)}}function aE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(En(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(En(t,r))return;Jm.set(r),s.uniformMatrix3fv(this.addr,!1,Jm),wn(t,r)}}function oE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(En(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(En(t,r))return;Zm.set(r),s.uniformMatrix4fv(this.addr,!1,Zm),wn(t,r)}}function lE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function cE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;s.uniform2iv(this.addr,e),wn(t,e)}}function uE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;s.uniform3iv(this.addr,e),wn(t,e)}}function dE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;s.uniform4iv(this.addr,e),wn(t,e)}}function hE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function fE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;s.uniform2uiv(this.addr,e),wn(t,e)}}function pE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;s.uniform3uiv(this.addr,e),wn(t,e)}}function mE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;s.uniform4uiv(this.addr,e),wn(t,e)}}function cc(s){return s.version===0&&(s.compareFunction=Vg,s.needsUpdate=!0),s}function gE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?l=cc(o0):l=a0,t.setTexture2D(e||l,o)}function _E(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||u0,o)}function xE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_CUBE_SHADOW?l=cc(l0):l=d0,t.setTextureCube(e||l,o)}function vE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||c0,o)}function yE(s){switch(s){case 5126:return tE;case 35664:return nE;case 35665:return iE;case 35666:return rE;case 35674:return sE;case 35675:return aE;case 35676:return oE;case 5124:case 35670:return lE;case 35667:case 35671:return cE;case 35668:case 35672:return uE;case 35669:case 35673:return dE;case 5125:return hE;case 36294:return fE;case 36295:return pE;case 36296:return mE;case 35678:case 36198:case 36298:case 36306:case 35682:return gE;case 35679:case 36299:case 36307:return _E;case 35680:case 36300:case 36308:case 36293:return xE;case 36289:case 36303:case 36311:case 36292:return vE}}function SE(s,e){s.uniform1fv(this.addr,e)}function ME(s,e){const t=la(e,this.size,2);s.uniform2fv(this.addr,t)}function EE(s,e){const t=la(e,this.size,3);s.uniform3fv(this.addr,t)}function wE(s,e){const t=la(e,this.size,4);s.uniform4fv(this.addr,t)}function TE(s,e){const t=la(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function bE(s,e){const t=la(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function AE(s,e){const t=la(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function RE(s,e){s.uniform1iv(this.addr,e)}function CE(s,e){s.uniform2iv(this.addr,e)}function PE(s,e){s.uniform3iv(this.addr,e)}function NE(s,e){s.uniform4iv(this.addr,e)}function LE(s,e){s.uniform1uiv(this.addr,e)}function DE(s,e){s.uniform2uiv(this.addr,e)}function IE(s,e){s.uniform3uiv(this.addr,e)}function UE(s,e){s.uniform4uiv(this.addr,e)}function FE(s,e,t){const r=this.cache,o=e.length,l=lc(t,o);En(r,l)||(s.uniform1iv(this.addr,l),wn(r,l));let c;this.type===s.SAMPLER_2D_SHADOW?c=cc(o0):c=a0;for(let d=0;d!==o;++d)t.setTexture2D(e[d]||c,l[d])}function OE(s,e,t){const r=this.cache,o=e.length,l=lc(t,o);En(r,l)||(s.uniform1iv(this.addr,l),wn(r,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||u0,l[c])}function kE(s,e,t){const r=this.cache,o=e.length,l=lc(t,o);En(r,l)||(s.uniform1iv(this.addr,l),wn(r,l));let c;this.type===s.SAMPLER_CUBE_SHADOW?c=cc(l0):c=d0;for(let d=0;d!==o;++d)t.setTextureCube(e[d]||c,l[d])}function BE(s,e,t){const r=this.cache,o=e.length,l=lc(t,o);En(r,l)||(s.uniform1iv(this.addr,l),wn(r,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||c0,l[c])}function zE(s){switch(s){case 5126:return SE;case 35664:return ME;case 35665:return EE;case 35666:return wE;case 35674:return TE;case 35675:return bE;case 35676:return AE;case 5124:case 35670:return RE;case 35667:case 35671:return CE;case 35668:case 35672:return PE;case 35669:case 35673:return NE;case 5125:return LE;case 36294:return DE;case 36295:return IE;case 36296:return UE;case 35678:case 36198:case 36298:case 36306:case 35682:return FE;case 35679:case 36299:case 36307:return OE;case 35680:case 36300:case 36308:case 36293:return kE;case 36289:case 36303:case 36311:case 36292:return BE}}class HE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=yE(t.type)}}class GE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zE(t.type)}}class VE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const d=o[l];d.setValue(e,t[d.id],r)}}}const xd=/(\w+)(\])?(\[|\.)?/g;function eg(s,e){s.seq.push(e),s.map[e.id]=e}function WE(s,e,t){const r=s.name,o=r.length;for(xd.lastIndex=0;;){const l=xd.exec(r),c=xd.lastIndex;let d=l[1];const m=l[2]==="]",p=l[3];if(m&&(d=d|0),p===void 0||p==="["&&c+2===o){eg(t,p===void 0?new HE(d,s,e):new GE(d,s,e));break}else{let S=t.map[d];S===void 0&&(S=new VE(d),eg(t,S)),t=S}}}class Kl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const d=e.getActiveUniform(t,c),m=e.getUniformLocation(t,d.name);WE(d,m,this)}const o=[],l=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(c):l.push(c);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,c=t.length;l!==c;++l){const d=t[l],m=r[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const c=e[o];c.id in t&&r.push(c)}return r}}function tg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const jE=37297;let XE=0;function $E(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){const d=c+1;r.push(`${d===e?">":" "} ${d}: ${t[c]}`)}return r.join(`
`)}const ng=new xt;function YE(s){Ct._getMatrix(ng,Ct.workingColorSpace,s);const e=`mat3( ${ng.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(s)){case ec:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ig(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return t.toUpperCase()+`

`+l+`

`+$E(s.getShaderSource(e),d)}else return l}function qE(s,e){const t=YE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const KE={[Ag]:"Linear",[Rg]:"Reinhard",[Cg]:"Cineon",[ph]:"ACESFilmic",[Ng]:"AgX",[Lg]:"Neutral",[Pg]:"Custom"};function ZE(s,e){const t=KE[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hl=new de;function JE(){Ct.getLuminanceCoefficients(Hl);const s=Hl.x.toFixed(4),e=Hl.y.toFixed(4),t=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function ew(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function tw(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),c=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:d}}return t}function to(s){return s!==""}function rg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nw=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(s){return s.replace(nw,iw)}function iw(s,e){const t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return dh(t)}const rw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ag(s){return s.replace(rw,sw)}function sw(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function og(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const aw={[Vl]:"SHADOWMAP_TYPE_PCF",[Qa]:"SHADOWMAP_TYPE_VSM"};function ow(s){return aw[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const lw={[ao]:"ENVMAP_MODE_REFRACTION"};function cw(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":lw[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const uw={[bg]:"ENVMAP_BLENDING_MULTIPLY",[Wx]:"ENVMAP_BLENDING_MIX",[jx]:"ENVMAP_BLENDING_ADD"};function dw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":uw[s.combine]||"ENVMAP_BLENDING_NONE"}function hw(s,e,t,r){const o=s.getContext(),l=t.defines;let c=t.vertexShader,d=t.fragmentShader;const m=ow(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=cw(t),S=dw(t),y=QE(t),E=ew(l),w=o.createProgram();let b,x,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(to).join(`
`),b.length>0&&(b+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(to).join(`
`),x.length>0&&(x+=`
`)):(b=[og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),x=[og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",t.envMap?"#define "+S:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hr?"#define TONE_MAPPING":"",t.toneMapping!==hr?St.tonemapping_pars_fragment:"",t.toneMapping!==hr?ZE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,qE("linearToOutputTexel",t.outputColorSpace),JE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(to).join(`
`)),c=dh(c),c=rg(c,t),c=sg(c,t),d=dh(d),d=rg(d,t),d=sg(d,t),c=ag(c),d=ag(d),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,b=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,x=["#define varying in",t.glslVersion===xm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const T=_+b+c,I=_+x+d,L=tg(o,o.VERTEX_SHADER,T),U=tg(o,o.FRAGMENT_SHADER,I);o.attachShader(w,L),o.attachShader(w,U),t.index0AttributeName!==void 0?o.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function O(z){if(s.debug.checkShaderErrors){const Z=o.getProgramInfoLog(w)||"",k=o.getShaderInfoLog(L)||"",se=o.getShaderInfoLog(U)||"",W=Z.trim(),ne=k.trim(),ue=se.trim();let G=!0,j=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,w,L,U);else{const X=ig(o,L,"vertex"),B=ig(o,U,"fragment");kt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+W+`
`+X+`
`+B)}else W!==""?mt("WebGLProgram: Program Info Log:",W):(ne===""||ue==="")&&(j=!1);j&&(z.diagnostics={runnable:G,programLog:W,vertexShader:{log:ne,prefix:b},fragmentShader:{log:ue,prefix:x}})}o.deleteShader(L),o.deleteShader(U),M=new Kl(o,w),P=tw(o,w)}let M;this.getUniforms=function(){return M===void 0&&O(this),M};let P;this.getAttributes=function(){return P===void 0&&O(this),P};let Y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=o.getProgramParameter(w,jE)),Y},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=XE++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=L,this.fragmentShader=U,this}let fw=0;class pw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new mw(e),t.set(e,r)),r}}class mw{constructor(e){this.id=fw++,this.code=e,this.usedTimes=0}}function gw(s){return s===fs||s===Zl||s===Jl}function _w(s,e,t,r,o,l){const c=new Eh,d=new pw,m=new Set,p=[],v=new Map,S=r.logarithmicDepthBuffer,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(M){return m.add(M),M===0?"uv":`uv${M}`}function w(M,P,Y,z,Z,k){const se=z.fog,W=Z.geometry,ne=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,ue=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,G=e.get(M.envMap||ne,ue),j=y[M.type];let X=r.precision;M.precision!==null&&(X=r.getMaxPrecision(M.precision),X!==M.precision&&mt("WebGLProgram.getParameters:",M.precision,"not supported, using",X,"instead."));const B=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,D=B!==void 0?B.length:0;let re=0;W.morphAttributes.position!==void 0&&(re=1),W.morphAttributes.normal!==void 0&&(re=2),W.morphAttributes.color!==void 0&&(re=3);let Ae,J,pe,Me;if(j){const Le=Vi[j];Ae=Le.vertexShader,J=Le.fragmentShader}else{Ae=M.vertexShader,J=M.fragmentShader;const Le=d.getVertexShaderStage(M),pt=d.getFragmentShaderStage(M);d.update(M,Le,pt),pe=Le.id,Me=pt.id}const Fe=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),we=Z.isInstancedMesh===!0,at=Z.isBatchedMesh===!0,ze=!!M.map,gt=!!M.matcap,Qe=!!G,et=Qe&&G.isPMREMTexture===!0,bt=!!M.aoMap,Dt=!!M.lightMap,qt=!!M.bumpMap&&M.wireframe===!1,Pt=!!M.normalMap,ht=!!M.displacementMap,_t=!!M.emissiveMap,Gt=!!M.metalnessMap,Kt=!!M.roughnessMap,Xt=M.anisotropy>0,Q=M.clearcoat>0,sn=M.diffuseRoughness>0,Bt=M.dispersion>0,It=M.retroreflectivity>0,De=M.iridescence>0,Vt=M.sheen>0,it=M.transmission>0,tt=Xt&&!!M.anisotropyMap,F=Q&&!!M.clearcoatMap,A=Q&&!!M.clearcoatNormalMap,oe=Q&&!!M.clearcoatRoughnessMap,Ee=sn&&!!M.diffuseRoughnessMap,ye=De&&!!M.iridescenceMap,Pe=De&&!!M.iridescenceThicknessMap,Ie=Vt&&!!M.sheenColorMap,xe=Vt&&!!M.sheenRoughnessMap,ve=!!M.specularMap,Ne=!!M.specularColorMap,V=!!M.specularIntensityMap,$=it&&!!M.transmissionMap,ee=it&&!!M.thicknessMap,N=!!M.gradientMap,te=!!M.alphaMap,me=M.alphaTest>0,Re=!!M.alphaHash,Ge=!!M.extensions;let Se=hr;M.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(Se=s.toneMapping);const Ve=et?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ze={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:Ae,fragmentShader:J,defines:M.defines,customVertexShaderID:pe,customFragmentShaderID:Me,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:X,batching:at,batchingColor:at&&Z._colorsTexture!==null,instancing:we,instancingColor:we&&Z.instanceColor!==null,instancingMorph:we&&Z.morphTexture!==null,outputColorSpace:Fe===null?s.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ze,matcap:gt,envMap:Qe,envMapMode:Qe&&G.mapping,envMapPMREM:et,envMapMaxLod:et?Ve.length-1:null,envMapSize:et?Ve[0].width:null,aoMap:bt,lightMap:Dt,bumpMap:qt,normalMap:Pt,displacementMap:ht,emissiveMap:_t,normalMapObjectSpace:Pt&&M.normalMapType===Yx,normalMapTangentSpace:Pt&&M.normalMapType===ah,packedNormalMap:Pt&&M.normalMapType===ah&&gw(M.normalMap.format),metalnessMap:Gt,roughnessMap:Kt,anisotropy:Xt,anisotropyMap:tt,clearcoat:Q,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:oe,diffuseRoughness:sn,diffuseRoughnessMap:Ee,dispersion:Bt,retroreflection:It,iridescence:De,iridescenceMap:ye,iridescenceThicknessMap:Pe,sheen:Vt,sheenColorMap:Ie,sheenRoughnessMap:xe,specularMap:ve,specularColorMap:Ne,specularIntensityMap:V,transmission:it,transmissionMap:$,thicknessMap:ee,gradientMap:N,opaque:M.transparent===!1&&M.blending===no&&M.alphaToCoverage===!1,alphaMap:te,alphaTest:me,alphaHash:Re,combine:M.combine,mapUv:ze&&E(M.map.channel),aoMapUv:bt&&E(M.aoMap.channel),lightMapUv:Dt&&E(M.lightMap.channel),bumpMapUv:qt&&E(M.bumpMap.channel),normalMapUv:Pt&&E(M.normalMap.channel),displacementMapUv:ht&&E(M.displacementMap.channel),emissiveMapUv:_t&&E(M.emissiveMap.channel),metalnessMapUv:Gt&&E(M.metalnessMap.channel),roughnessMapUv:Kt&&E(M.roughnessMap.channel),anisotropyMapUv:tt&&E(M.anisotropyMap.channel),clearcoatMapUv:F&&E(M.clearcoatMap.channel),clearcoatNormalMapUv:A&&E(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&E(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&E(M.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&E(M.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&E(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&E(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&E(M.sheenRoughnessMap.channel),specularMapUv:ve&&E(M.specularMap.channel),specularColorMapUv:Ne&&E(M.specularColorMap.channel),specularIntensityMapUv:V&&E(M.specularIntensityMap.channel),transmissionMapUv:$&&E(M.transmissionMap.channel),thicknessMapUv:ee&&E(M.thicknessMap.channel),alphaMapUv:te&&E(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Pt||Xt),vertexNormals:!!W.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!W.attributes.uv&&(ze||te),fog:!!se,useFog:M.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||W.attributes.normal===void 0&&Pt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:_e,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:re,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:k.filter(Le=>Le.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&Y.length>0,shadowMapType:s.shadowMap.type,toneMapping:Se,decodeVideoTexture:ze&&M.map.isVideoTexture===!0&&Ct.getTransfer(M.map.colorSpace)===jt,decodeVideoTextureEmissive:_t&&M.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(M.emissiveMap.colorSpace)===jt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ci,flipSided:M.side===ei,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ge&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&M.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ze.vertexUv1s=m.has(1),Ze.vertexUv2s=m.has(2),Ze.vertexUv3s=m.has(3),m.clear(),Ze}function b(M){const P=[];if(M.shaderID?P.push(M.shaderID):(P.push(M.customVertexShaderID),P.push(M.customFragmentShaderID)),M.defines!==void 0)for(const Y in M.defines)P.push(Y),P.push(M.defines[Y]);return M.isRawShaderMaterial===!1&&(x(P,M),_(P,M),P.push(s.outputColorSpace)),P.push(M.customProgramCacheKey),P.join()}function x(M,P){M.push(P.precision),M.push(P.outputColorSpace),M.push(P.envMapMode),M.push(P.envMapPMREM),M.push(P.envMapMaxLod),M.push(P.envMapSize),M.push(P.mapUv),M.push(P.alphaMapUv),M.push(P.lightMapUv),M.push(P.aoMapUv),M.push(P.bumpMapUv),M.push(P.normalMapUv),M.push(P.displacementMapUv),M.push(P.emissiveMapUv),M.push(P.metalnessMapUv),M.push(P.roughnessMapUv),M.push(P.anisotropyMapUv),M.push(P.clearcoatMapUv),M.push(P.clearcoatNormalMapUv),M.push(P.clearcoatRoughnessMapUv),M.push(P.diffuseRoughnessMapUv),M.push(P.iridescenceMapUv),M.push(P.iridescenceThicknessMapUv),M.push(P.sheenColorMapUv),M.push(P.sheenRoughnessMapUv),M.push(P.specularMapUv),M.push(P.specularColorMapUv),M.push(P.specularIntensityMapUv),M.push(P.transmissionMapUv),M.push(P.thicknessMapUv),M.push(P.combine),M.push(P.fogExp2),M.push(P.sizeAttenuation),M.push(P.morphTargetsCount),M.push(P.numSunLights),M.push(P.numDirLights),M.push(P.numPointLights),M.push(P.numSpotLights),M.push(P.numSpotLightMaps),M.push(P.numHemiLights),M.push(P.numRectAreaLights),M.push(P.numSunLightShadows),M.push(P.numDirLightShadows),M.push(P.numPointLightShadows),M.push(P.numSpotLightShadows),M.push(P.numSpotLightShadowsWithMaps),M.push(P.numLightProbes),M.push(P.numLightProbeGrids),M.push(P.shadowMapType),M.push(P.toneMapping),M.push(P.numClippingPlanes),M.push(P.numClipIntersection),M.push(P.depthPacking)}function _(M,P){c.disableAll(),P.instancing&&c.enable(0),P.instancingColor&&c.enable(1),P.instancingMorph&&c.enable(2),P.matcap&&c.enable(3),P.envMap&&c.enable(4),P.normalMapObjectSpace&&c.enable(5),P.normalMapTangentSpace&&c.enable(6),P.clearcoat&&c.enable(7),P.iridescence&&c.enable(8),P.alphaTest&&c.enable(9),P.vertexColors&&c.enable(10),P.vertexAlphas&&c.enable(11),P.vertexUv1s&&c.enable(12),P.vertexUv2s&&c.enable(13),P.vertexUv3s&&c.enable(14),P.vertexTangents&&c.enable(15),P.anisotropy&&c.enable(16),P.alphaHash&&c.enable(17),P.batching&&c.enable(18),P.dispersion&&c.enable(19),P.retroreflection&&c.enable(24),P.diffuseRoughness&&c.enable(25),P.batchingColor&&c.enable(20),P.gradientMap&&c.enable(21),P.packedNormalMap&&c.enable(22),P.vertexNormals&&c.enable(23),M.push(c.mask),c.disableAll(),P.fog&&c.enable(0),P.useFog&&c.enable(1),P.flatShading&&c.enable(2),P.logarithmicDepthBuffer&&c.enable(3),P.reversedDepthBuffer&&c.enable(4),P.skinning&&c.enable(5),P.morphTargets&&c.enable(6),P.morphNormals&&c.enable(7),P.morphColors&&c.enable(8),P.premultipliedAlpha&&c.enable(9),P.shadowMapEnabled&&c.enable(10),P.doubleSided&&c.enable(11),P.flipSided&&c.enable(12),P.useDepthPacking&&c.enable(13),P.dithering&&c.enable(14),P.transmission&&c.enable(15),P.sheen&&c.enable(16),P.opaque&&c.enable(17),P.pointsUvs&&c.enable(18),P.decodeVideoTexture&&c.enable(19),P.decodeVideoTextureEmissive&&c.enable(20),P.alphaToCoverage&&c.enable(21),P.numLightProbeGrids>0&&c.enable(22),P.hasPositionAttribute&&c.enable(23),M.push(c.mask)}function T(M){const P=y[M.type];let Y;if(P){const z=Vi[P];Y=Fv.clone(z.uniforms)}else Y=M.uniforms;return Y}function I(M,P){let Y=v.get(P);return Y!==void 0?++Y.usedTimes:(Y=new hw(s,P,M,o),p.push(Y),v.set(P,Y)),Y}function L(M){if(--M.usedTimes===0){const P=p.indexOf(M);p[P]=p[p.length-1],p.pop(),v.delete(M.cacheKey),M.destroy()}}function U(M){d.remove(M)}function O(){d.dispose()}return{getParameters:w,getProgramCacheKey:b,getUniforms:T,acquireProgram:I,releaseProgram:L,releaseShaderCache:U,programs:p,dispose:O}}function xw(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let d=s.get(c);return d===void 0&&(d={},s.set(c,d)),d}function r(c){s.delete(c)}function o(c,d,m){s.get(c)[d]=m}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function vw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function lg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function cg(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function c(y){let E=0;return y.isInstancedMesh&&(E+=2),y.isSkinnedMesh&&(E+=1),E}function d(y,E,w,b,x,_){let T=s[e];return T===void 0?(T={id:y.id,object:y,geometry:E,material:w,materialVariant:c(y),groupOrder:b,renderOrder:y.renderOrder,z:x,group:_},s[e]=T):(T.id=y.id,T.object=y,T.geometry=E,T.material=w,T.materialVariant=c(y),T.groupOrder=b,T.renderOrder=y.renderOrder,T.z=x,T.group=_),e++,T}function m(y,E,w,b,x,_,T){T.reversedDepth===!0&&(x=-x);const I=d(y,E,w,b,x,_);w.transmission>0?r.push(I):w.transparent===!0?o.push(I):t.push(I)}function p(y,E,w,b,x,_){const T=d(y,E,w,b,x,_);w.transmission>0?r.unshift(T):w.transparent===!0?o.unshift(T):t.unshift(T)}function v(y,E){t.length>1&&t.sort(y||vw),r.length>1&&r.sort(E||lg),o.length>1&&o.sort(E||lg)}function S(){for(let y=e,E=s.length;y<E;y++){const w=s[y];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:m,unshift:p,finish:S,sort:v}}function yw(){let s=new WeakMap;function e(r,o){const l=s.get(r);let c;return l===void 0?(c=new cg,s.set(r,[c])):o>=l.length?(c=new cg,l.push(c)):c=l[o],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function Sw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new de,color:new Rt};break;case"SpotLight":t={position:new de,direction:new de,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new de,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new de,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":t={color:new Rt,position:new de,halfWidth:new de,halfHeight:new de};break}return s[e.id]=t,t}}}function Mw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Ew=0;function ww(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Tw(s){const e=new Sw,t=Mw(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new de);const o=new de,l=new nn,c=new nn;function d(p){let v=0,S=0,y=0;for(let k=0;k<9;k++)r.probe[k].set(0,0,0);let E=0,w=0,b=0,x=0,_=0,T=0,I=0,L=0,U=0,O=0,M=0,P=0,Y=0,z=0;p.sort(ww);for(let k=0,se=p.length;k<se;k++){const W=p[k],ne=W.color,ue=W.intensity,G=W.distance;let j=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===fs?j=W.shadow.map.texture:j=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)v+=ne.r*ue,S+=ne.g*ue,y+=ne.b*ue;else if(W.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(W.sh.coefficients[X],ue);z++}else if(W.isSunLight){const X=e.get(W);if(X.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const B=W.shadow,D=t.get(W);D.shadowIntensity=B.intensity,D.shadowBias=B.bias,D.shadowNormalBias=B.normalBias,D.shadowRadius=B.radius,D.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),r.sunShadow[w]=D,r.sunShadowMap[w]=j;const re=B.getViewportCount();for(let Ae=0;Ae<re;Ae++)r.sunShadowMatrix[b+Ae]=B.getMatrix(Ae),r.sunShadowCascade[b+Ae]=B._cascadeData[Ae];b+=re,w++}r.sun[E]=X,E++}else if(W.isDirectionalLight){const X=e.get(W);if(X.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const B=W.shadow,D=t.get(W);D.shadowIntensity=B.intensity,D.shadowBias=B.bias,D.shadowNormalBias=B.normalBias,D.shadowRadius=B.radius,D.shadowMapSize=B.mapSize,r.directionalShadow[x]=D,r.directionalShadowMap[x]=j,r.directionalShadowMatrix[x]=W.shadow.matrix,U++}r.directional[x]=X,x++}else if(W.isSpotLight){const X=e.get(W);X.position.setFromMatrixPosition(W.matrixWorld),X.color.copy(ne).multiplyScalar(ue),X.distance=G,X.coneCos=Math.cos(W.angle),X.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),X.decay=W.decay,r.spot[T]=X;const B=W.shadow;if(W.map&&(r.spotLightMap[P]=W.map,P++,B.updateMatrices(W),W.castShadow&&Y++),r.spotLightMatrix[T]=B.matrix,W.castShadow){const D=t.get(W);D.shadowIntensity=B.intensity,D.shadowBias=B.bias,D.shadowNormalBias=B.normalBias,D.shadowRadius=B.radius,D.shadowMapSize=B.mapSize,r.spotShadow[T]=D,r.spotShadowMap[T]=j,M++}T++}else if(W.isRectAreaLight){const X=e.get(W);X.color.copy(ne).multiplyScalar(ue),X.halfWidth.set(W.width*.5,0,0),X.halfHeight.set(0,W.height*.5,0),r.rectArea[I]=X,I++}else if(W.isPointLight){const X=e.get(W);if(X.color.copy(W.color).multiplyScalar(W.intensity),X.distance=W.distance,X.decay=W.decay,W.castShadow){const B=W.shadow,D=t.get(W);D.shadowIntensity=B.intensity,D.shadowBias=B.bias,D.shadowNormalBias=B.normalBias,D.shadowRadius=B.radius,D.shadowMapSize=B.mapSize,D.shadowCameraNear=B.camera.near,D.shadowCameraFar=B.camera.far,r.pointShadow[_]=D,r.pointShadowMap[_]=j,r.pointShadowMatrix[_]=W.shadow.matrix,O++}r.point[_]=X,_++}else if(W.isHemisphereLight){const X=e.get(W);X.skyColor.copy(W.color).multiplyScalar(ue),X.groundColor.copy(W.groundColor).multiplyScalar(ue),r.hemi[L]=X,L++}}I>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=He.LTC_FLOAT_1,r.rectAreaLTC2=He.LTC_FLOAT_2):(r.rectAreaLTC1=He.LTC_HALF_1,r.rectAreaLTC2=He.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=S,r.ambient[2]=y;const Z=r.hash;(Z.sunLength!==E||Z.directionalLength!==x||Z.pointLength!==_||Z.spotLength!==T||Z.rectAreaLength!==I||Z.hemiLength!==L||Z.numSunShadows!==w||Z.numDirectionalShadows!==U||Z.numPointShadows!==O||Z.numSpotShadows!==M||Z.numSpotMaps!==P||Z.numLightProbes!==z)&&(r.sun.length=E,r.directional.length=x,r.spot.length=T,r.rectArea.length=I,r.point.length=_,r.hemi.length=L,r.sunShadow.length=w,r.sunShadowMap.length=w,r.sunShadowMatrix.length=b,r.sunShadowCascade.length=b,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.directionalShadowMatrix.length=U,r.pointShadow.length=O,r.pointShadowMap.length=O,r.pointShadowMatrix.length=O,r.spotShadow.length=M,r.spotShadowMap.length=M,r.spotLightMatrix.length=M+P-Y,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=Y,r.numLightProbes=z,Z.sunLength=E,Z.directionalLength=x,Z.pointLength=_,Z.spotLength=T,Z.rectAreaLength=I,Z.hemiLength=L,Z.numSunShadows=w,Z.numDirectionalShadows=U,Z.numPointShadows=O,Z.numSpotShadows=M,Z.numSpotMaps=P,Z.numLightProbes=z,r.version=Ew++)}function m(p,v){let S=0,y=0,E=0,w=0,b=0,x=0;const _=v.matrixWorldInverse;for(let T=0,I=p.length;T<I;T++){const L=p[T];if(L.isSunLight){const U=r.sun[S];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(_),S++}else if(L.isDirectionalLight){const U=r.directional[y];U.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(_),y++}else if(L.isSpotLight){const U=r.spot[w];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(_),U.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(o),U.direction.transformDirection(_),w++}else if(L.isRectAreaLight){const U=r.rectArea[b];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(_),c.identity(),l.copy(L.matrixWorld),l.premultiply(_),c.extractRotation(l),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),U.halfWidth.applyMatrix4(c),U.halfHeight.applyMatrix4(c),b++}else if(L.isPointLight){const U=r.point[E];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(_),E++}else if(L.isHemisphereLight){const U=r.hemi[x];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(_),x++}}}return{setup:d,setupView:m,state:r}}function ug(s){const e=new Tw(s),t=[],r=[],o=[];function l(S){v.camera=S,t.length=0,r.length=0,o.length=0}function c(S){S.isLightProbeGrid?o.push(S):t.push(S)}function d(S){r.push(S)}function m(){e.setup(t),o.sort((S,y)=>S.priority-y.priority||S.id-y.id)}function p(S){e.setupView(t,S)}const v={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:v,setupLights:m,setupLightsView:p,pushLight:c,pushShadow:d}}function bw(s){let e=new WeakMap;function t(o,l=0){const c=e.get(o);let d;return c===void 0?(d=new ug(s),e.set(o,[d])):l>=c.length?(d=new ug(s),c.push(d)):d=c[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const Aw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rw=`uniform sampler2D shadow_pass;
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
}`,Cw=[new de(1,0,0),new de(-1,0,0),new de(0,1,0),new de(0,-1,0),new de(0,0,1),new de(0,0,-1)],Pw=[new de(0,-1,0),new de(0,-1,0),new de(0,0,1),new de(0,0,-1),new de(0,-1,0),new de(0,-1,0)],dg=new nn,Ka=new de,vd=new de;function Nw(s,e,t){let r=new co;const o=new dt,l=new dt,c=new ln,d=new zv,m=new Hv,p={},v=t.maxTextureSize,S={[hs]:ei,[ei]:hs,[Ci]:Ci},y=new ps({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Aw,fragmentShader:Rw}),E=y.clone();E.defines.HORIZONTAL_PASS=1;const w=new _i;w.setAttribute("position",new ds(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new ut(w,y),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vl;let _=this.type;this.render=function(O,M,P){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||O.length===0)return;this.type===Eg&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vl);const Y=s.getRenderTarget(),z=s.getActiveCubeFace(),Z=s.getActiveMipmapLevel(),k=s.state;k.setBlending(ta),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const se=_!==this.type;se&&M.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(ne=>ne.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,ne=O.length;W<ne;W++){const ue=O[W],G=ue.shadow;if(G===void 0){mt("WebGLShadowMap:",ue,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;o.copy(G.mapSize);const j=G.getFrameExtents();o.multiply(j),l.copy(G.mapSize),(o.x>v||o.y>v)&&(o.x>v&&(l.x=Math.floor(v/j.x),o.x=l.x*j.x,G.mapSize.x=l.x),o.y>v&&(l.y=Math.floor(v/j.y),o.y=l.y*j.y,G.mapSize.y=l.y));const X=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||se===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Qa){if(ue.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Xi(o.x,o.y,{format:fs,type:Yi,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),G.map.texture.name=ue.name+".shadowMap",G.map.depthTexture=new sa(o.x,o.y,Wi),G.map.depthTexture.name=ue.name+".shadowMapDepth",G.map.depthTexture.format=Gr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Dn,G.map.depthTexture.magFilter=Dn}else ue.isPointLight?(G.map=new Nh(o.x),G.map.depthTexture=new Kg(o.x,$i)):(G.map=new Xi(o.x,o.y),G.map.depthTexture=new sa(o.x,o.y,$i)),G.map.depthTexture.name=ue.name+".shadowMap",G.map.depthTexture.format=Gr,this.type===Vl?(G.map.depthTexture.compareFunction=X?Gg:Hg,G.map.depthTexture.minFilter=Qn,G.map.depthTexture.magFilter=Qn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Dn,G.map.depthTexture.magFilter=Dn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==o.x||G.map.height!==o.y)&&G.map.setSize(o.x,o.y);const B=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();ue.isPointLight!==!0&&G.updateMatrices(ue,P);const D=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:P.layers;for(let re=0;re<B;re++){const Ae=G.getCamera(re);if(ue.isPointLight){const J=G.camera,pe=G.matrix,Me=ue.distance||J.far;Me!==J.far&&(J.far=Me,J.updateProjectionMatrix()),Ka.setFromMatrixPosition(ue.matrixWorld),J.position.copy(Ka),vd.copy(J.position),vd.add(Cw[re]),J.up.copy(Pw[re]),J.lookAt(vd),J.updateMatrixWorld(),pe.makeTranslation(-Ka.x,-Ka.y,-Ka.z),dg.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(dg,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,re),s.clear();else{re===0&&(s.setRenderTarget(G.map),s.clear());const J=G.getViewport(re);c.set(l.x*J.x,l.y*J.y,l.x*J.z,l.y*J.w),k.viewport(c)}r=G.getFrustum(re),L(M,P,Ae,ue,D,this.type)}G.isPointLightShadow!==!0&&this.type===Qa&&T(G,P),G.needsUpdate=!1}_=this.type,x.needsUpdate=!1,s.setRenderTarget(Y,z,Z)};function T(O,M){const P=e.update(b);y.defines.VSM_SAMPLES!==O.blurSamples&&(y.defines.VSM_SAMPLES=O.blurSamples,E.defines.VSM_SAMPLES=O.blurSamples,y.needsUpdate=!0,E.needsUpdate=!0),O.mapPass===null?O.mapPass=new Xi(o.x,o.y,{format:fs,type:Yi}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),y.uniforms.shadow_pass.value=O.map.depthTexture,y.uniforms.resolution.value.set(O.map.width,O.map.height),y.uniforms.radius.value=O.radius,s.setRenderTarget(O.mapPass),s.clear(),s.renderBufferDirect(M,null,P,y,b,null),E.uniforms.shadow_pass.value=O.mapPass.texture,E.uniforms.resolution.value.set(O.map.width,O.map.height),E.uniforms.radius.value=O.radius,s.setRenderTarget(O.map),s.clear(),s.renderBufferDirect(M,null,P,E,b,null)}function I(O,M,P,Y){let z=null;const Z=P.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(Z!==void 0)z=Z;else if(z=P.isPointLight===!0?m:d,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const k=z.uuid,se=M.uuid;let W=p[k];W===void 0&&(W={},p[k]=W);let ne=W[se];ne===void 0&&(ne=z.clone(),W[se]=ne,M.addEventListener("dispose",U)),z=ne}if(z.visible=M.visible,z.wireframe=M.wireframe,Y===Qa?z.side=M.shadowSide!==null?M.shadowSide:M.side:z.side=M.shadowSide!==null?M.shadowSide:S[M.side],z.alphaMap=M.alphaMap,z.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,z.map=M.map,z.clipShadows=M.clipShadows,z.clippingPlanes=M.clippingPlanes,z.clipIntersection=M.clipIntersection,z.displacementMap=M.displacementMap,z.displacementScale=M.displacementScale,z.displacementBias=M.displacementBias,z.wireframeLinewidth=M.wireframeLinewidth,z.linewidth=M.linewidth,P.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const k=s.properties.get(z);k.light=P}return z}function L(O,M,P,Y,z,Z){if(O.visible===!1)return;if(O.layers.test(z)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&Z===Qa)&&(!O.frustumCulled||O.intersectsFrustum(r))){O.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,O.matrixWorld);const W=e.update(O),ne=O.material;if(Array.isArray(ne)){const ue=W.groups;for(let G=0,j=ue.length;G<j;G++){const X=ue[G],B=ne[X.materialIndex];if(B&&B.visible){const D=I(O,B,Y,Z);O.onBeforeShadow(s,O,M,P,W,D,X),s.renderBufferDirect(P,null,W,D,O,X),O.onAfterShadow(s,O,M,P,W,D,X)}}}else if(ne.visible){const ue=I(O,ne,Y,Z);O.onBeforeShadow(s,O,M,P,W,ue,null),s.renderBufferDirect(P,null,W,ue,O,null),O.onAfterShadow(s,O,M,P,W,ue,null)}}const se=O.children;for(let W=0,ne=se.length;W<ne;W++)L(se[W],M,P,Y,z,Z)}function U(O){O.target.removeEventListener("dispose",U);for(const P in p){const Y=p[P],z=O.target.uuid;z in Y&&(Y[z].dispose(),delete Y[z])}}}function Lw(s,e){function t(){let V=!1;const $=new ln;let ee=null;const N=new ln(0,0,0,0);return{setMask:function(te){ee!==te&&!V&&(s.colorMask(te,te,te,te),ee=te)},setLocked:function(te){V=te},setClear:function(te,me,Re,Ge,Se){Se===!0&&(te*=Ge,me*=Ge,Re*=Ge),$.set(te,me,Re,Ge),N.equals($)===!1&&(s.clearColor(te,me,Re,Ge),N.copy($))},reset:function(){V=!1,ee=null,N.set(-1,0,0,0)}}}function r(){let V=!1,$=!1,ee=null,N=null,te=null;return{setReversed:function(me){if($!==me){const Re=e.get("EXT_clip_control");me?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),$=me;const Ge=te;te=null,this.setClear(Ge)}},getReversed:function(){return $},setTest:function(me){me?_e(s.DEPTH_TEST):we(s.DEPTH_TEST)},setMask:function(me){ee!==me&&!V&&(s.depthMask(me),ee=me)},setFunc:function(me){if($&&(me=sv[me]),N!==me){switch(me){case Sd:s.depthFunc(s.NEVER);break;case Md:s.depthFunc(s.ALWAYS);break;case Ed:s.depthFunc(s.LESS);break;case so:s.depthFunc(s.LEQUAL);break;case wd:s.depthFunc(s.EQUAL);break;case Td:s.depthFunc(s.GEQUAL);break;case bd:s.depthFunc(s.GREATER);break;case Ad:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}N=me}},setLocked:function(me){V=me},setClear:function(me){te!==me&&(te=me,$&&(me=1-me),s.clearDepth(me))},reset:function(){V=!1,ee=null,N=null,te=null,$=!1}}}function o(){let V=!1,$=null,ee=null,N=null,te=null,me=null,Re=null,Ge=null,Se=null;return{setTest:function(Ve){V||(Ve?_e(s.STENCIL_TEST):we(s.STENCIL_TEST))},setMask:function(Ve){$!==Ve&&!V&&(s.stencilMask(Ve),$=Ve)},setFunc:function(Ve,Ze,Le){(ee!==Ve||N!==Ze||te!==Le)&&(s.stencilFunc(Ve,Ze,Le),ee=Ve,N=Ze,te=Le)},setOp:function(Ve,Ze,Le){(me!==Ve||Re!==Ze||Ge!==Le)&&(s.stencilOp(Ve,Ze,Le),me=Ve,Re=Ze,Ge=Le)},setLocked:function(Ve){V=Ve},setClear:function(Ve){Se!==Ve&&(s.clearStencil(Ve),Se=Ve)},reset:function(){V=!1,$=null,ee=null,N=null,te=null,me=null,Re=null,Ge=null,Se=null}}}const l=new t,c=new r,d=new o;let m={};const p=new WeakMap;let v={},S={},y={},E=new WeakMap,w=[],b=null,x=!1,_=null,T=null,I=null,L=null,U=null,O=null,M=null,P=new Rt(0,0,0),Y=0,z=!1,Z=null,k=null,se=null,W=null,ne=null;const ue=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=j>=2);let B=null,D={};const re=s.getParameter(s.SCISSOR_BOX),Ae=s.getParameter(s.VIEWPORT),J=new ln().fromArray(re),pe=new ln().fromArray(Ae);function Me(V,$,ee,N){const te=new Uint8Array(4),me=s.createTexture();s.bindTexture(V,me),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Re=0;Re<ee;Re++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,N,0,s.RGBA,s.UNSIGNED_BYTE,te):s.texImage2D($+Re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,te);return me}const Fe={};Fe[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),Fe[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Fe[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),d.setClear(0),_e(s.DEPTH_TEST),c.setFunc(so),qt(!1),Pt(pm),_e(s.CULL_FACE),bt(ta);function _e(V){v[V]!==!0&&(s.enable(V),v[V]=!0)}function we(V){v[V]!==!1&&(s.disable(V),v[V]=!1)}function at(V,$){return y[V]!==$?(s.bindFramebuffer(V,$),y[V]=$,V===s.DRAW_FRAMEBUFFER&&(y[s.FRAMEBUFFER]=$),V===s.FRAMEBUFFER&&(y[s.DRAW_FRAMEBUFFER]=$),!0):!1}function ze(V,$){let ee=w,N=!1;if(V){ee=E.get($),ee===void 0&&(ee=[],E.set($,ee));const te=V.textures;if(ee.length!==te.length||ee[0]!==s.COLOR_ATTACHMENT0){for(let me=0,Re=te.length;me<Re;me++)ee[me]=s.COLOR_ATTACHMENT0+me;ee.length=te.length,N=!0}}else ee[0]!==s.BACK&&(ee[0]=s.BACK,N=!0);N&&s.drawBuffers(ee)}function gt(V){return b!==V?(s.useProgram(V),b=V,!0):!1}const Qe={[Js]:s.FUNC_ADD,[Ax]:s.FUNC_SUBTRACT,[Rx]:s.FUNC_REVERSE_SUBTRACT};Qe[Cx]=s.MIN,Qe[Px]=s.MAX;const et={[Nx]:s.ZERO,[Lx]:s.ONE,[Dx]:s.SRC_COLOR,[wg]:s.SRC_ALPHA,[Bx]:s.SRC_ALPHA_SATURATE,[Ox]:s.DST_COLOR,[Ux]:s.DST_ALPHA,[Ix]:s.ONE_MINUS_SRC_COLOR,[Tg]:s.ONE_MINUS_SRC_ALPHA,[kx]:s.ONE_MINUS_DST_COLOR,[Fx]:s.ONE_MINUS_DST_ALPHA,[zx]:s.CONSTANT_COLOR,[Hx]:s.ONE_MINUS_CONSTANT_COLOR,[Gx]:s.CONSTANT_ALPHA,[Vx]:s.ONE_MINUS_CONSTANT_ALPHA};function bt(V,$,ee,N,te,me,Re,Ge,Se,Ve){if(V===ta){x===!0&&(we(s.BLEND),x=!1);return}if(x===!1&&(_e(s.BLEND),x=!0),V!==bx){if(V!==_||Ve!==z){if((T!==Js||U!==Js)&&(s.blendEquation(s.FUNC_ADD),T=Js,U=Js),Ve)switch(V){case no:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mm:s.blendFunc(s.ONE,s.ONE);break;case gm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _m:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:kt("WebGLState: Invalid blending: ",V);break}else switch(V){case no:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mm:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case gm:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _m:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",V);break}I=null,L=null,O=null,M=null,P.set(0,0,0),Y=0,_=V,z=Ve}return}te=te||$,me=me||ee,Re=Re||N,($!==T||te!==U)&&(s.blendEquationSeparate(Qe[$],Qe[te]),T=$,U=te),(ee!==I||N!==L||me!==O||Re!==M)&&(s.blendFuncSeparate(et[ee],et[N],et[me],et[Re]),I=ee,L=N,O=me,M=Re),(Ge.equals(P)===!1||Se!==Y)&&(s.blendColor(Ge.r,Ge.g,Ge.b,Se),P.copy(Ge),Y=Se),_=V,z=!1}function Dt(V,$){V.side===Ci?we(s.CULL_FACE):_e(s.CULL_FACE);let ee=V.side===ei;$&&(ee=!ee),qt(ee),V.blending===no&&V.transparent===!1?bt(ta):bt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),c.setFunc(V.depthFunc),c.setTest(V.depthTest),c.setMask(V.depthWrite),l.setMask(V.colorWrite);const N=V.stencilWrite;d.setTest(N),N&&(d.setMask(V.stencilWriteMask),d.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),d.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),_t(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):we(s.SAMPLE_ALPHA_TO_COVERAGE)}function qt(V){Z!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),Z=V)}function Pt(V){V!==wx?(_e(s.CULL_FACE),V!==k&&(V===pm?s.cullFace(s.BACK):V===Tx?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):we(s.CULL_FACE),k=V}function ht(V){V!==se&&(G&&s.lineWidth(V),se=V)}function _t(V,$,ee){V?(_e(s.POLYGON_OFFSET_FILL),(W!==$||ne!==ee)&&(W=$,ne=ee,c.getReversed()&&($=-$,ee=-ee),s.polygonOffset($,ee))):we(s.POLYGON_OFFSET_FILL)}function Gt(V){V?_e(s.SCISSOR_TEST):we(s.SCISSOR_TEST)}function Kt(V){V===void 0&&(V=s.TEXTURE0+ue-1),B!==V&&(s.activeTexture(V),B=V)}function Xt(V,$,ee){ee===void 0&&(B===null?ee=s.TEXTURE0+ue-1:ee=B);let N=D[ee];N===void 0&&(N={type:void 0,texture:void 0},D[ee]=N),(N.type!==V||N.texture!==$)&&(B!==ee&&(s.activeTexture(ee),B=ee),s.bindTexture(V,$||Fe[V]),N.type=V,N.texture=$)}function Q(){const V=D[B];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function sn(){try{s.compressedTexImage2D(...arguments)}catch(V){kt("WebGLState:",V)}}function Bt(){try{s.compressedTexImage3D(...arguments)}catch(V){kt("WebGLState:",V)}}function It(){try{s.texSubImage2D(...arguments)}catch(V){kt("WebGLState:",V)}}function De(){try{s.texSubImage3D(...arguments)}catch(V){kt("WebGLState:",V)}}function Vt(){try{s.compressedTexSubImage2D(...arguments)}catch(V){kt("WebGLState:",V)}}function it(){try{s.compressedTexSubImage3D(...arguments)}catch(V){kt("WebGLState:",V)}}function tt(){try{s.texStorage2D(...arguments)}catch(V){kt("WebGLState:",V)}}function F(){try{s.texStorage3D(...arguments)}catch(V){kt("WebGLState:",V)}}function A(){try{s.texImage2D(...arguments)}catch(V){kt("WebGLState:",V)}}function oe(){try{s.texImage3D(...arguments)}catch(V){kt("WebGLState:",V)}}function Ee(V){return S[V]!==void 0?S[V]:s.getParameter(V)}function ye(V,$){S[V]!==$&&(s.pixelStorei(V,$),S[V]=$)}function Pe(V){J.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),J.copy(V))}function Ie(V){pe.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),pe.copy(V))}function xe(V,$){let ee=p.get($);ee===void 0&&(ee=new WeakMap,p.set($,ee));let N=ee.get(V);N===void 0&&(N=s.getUniformBlockIndex($,V.name),s.uniformBlockBinding($,N,N),ee.set(V,N))}function ve(V,$,ee){const te=p.get($).get(V);m[te]!==ee&&(s.bindBufferBase(s.UNIFORM_BUFFER,te,ee),m[te]=ee)}function Ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),v={},S={},B=null,D={},y={},m={},E=new WeakMap,w=[],b=null,x=!1,_=null,T=null,I=null,L=null,U=null,O=null,M=null,P=new Rt(0,0,0),Y=0,z=!1,Z=null,k=null,se=null,W=null,ne=null,J.set(0,0,s.canvas.width,s.canvas.height),pe.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),d.reset()}return{buffers:{color:l,depth:c,stencil:d},enable:_e,disable:we,bindFramebuffer:at,drawBuffers:ze,useProgram:gt,setBlending:bt,setMaterial:Dt,setFlipSided:qt,setCullFace:Pt,setLineWidth:ht,setPolygonOffset:_t,setScissorTest:Gt,activeTexture:Kt,bindTexture:Xt,unbindTexture:Q,compressedTexImage2D:sn,compressedTexImage3D:Bt,texImage2D:A,texImage3D:oe,pixelStorei:ye,getParameter:Ee,updateUBOMapping:xe,uniformBlockBinding:ve,texStorage2D:tt,texStorage3D:F,texSubImage2D:It,texSubImage3D:De,compressedTexSubImage2D:Vt,compressedTexSubImage3D:it,scissor:Pe,viewport:Ie,reset:Ne}}function Dw(s,e,t,r,o,l,c){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new dt,v=new WeakMap,S=new Set;let y;const E=new WeakMap,w=new Set,b=new FinalizationRegistry(F=>w.delete(F));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,A){return x?new OffscreenCanvas(F,A):tc("canvas")}function T(F,A,oe){let Ee=1;const ye=tt(F);if((ye.width>oe||ye.height>oe)&&(Ee=oe/Math.max(ye.width,ye.height)),Ee<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Pe=Math.floor(Ee*ye.width),Ie=Math.floor(Ee*ye.height);y===void 0&&(y=_(Pe,Ie));const xe=A?_(Pe,Ie):y;return xe.width=Pe,xe.height=Ie,xe.getContext("2d").drawImage(F,0,0,Pe,Ie),mt("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+Pe+"x"+Ie+")."),xe}else return"data"in F&&mt("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),F;return F}function I(F){return F.generateMipmaps}function L(F){s.generateMipmap(F)}function U(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function O(F,A,oe,Ee,ye,Pe=!1){if(F!==null){if(s[F]!==void 0)return s[F];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ie;Ee&&(Ie=e.get("EXT_texture_norm16"),Ie||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xe=A;if(A===s.RED&&(oe===s.FLOAT&&(xe=s.R32F),oe===s.HALF_FLOAT&&(xe=s.R16F),oe===s.UNSIGNED_BYTE&&(xe=s.R8),oe===s.UNSIGNED_SHORT&&Ie&&(xe=Ie.R16_EXT),oe===s.SHORT&&Ie&&(xe=Ie.R16_SNORM_EXT)),A===s.RED_INTEGER&&(oe===s.UNSIGNED_BYTE&&(xe=s.R8UI),oe===s.UNSIGNED_SHORT&&(xe=s.R16UI),oe===s.UNSIGNED_INT&&(xe=s.R32UI),oe===s.BYTE&&(xe=s.R8I),oe===s.SHORT&&(xe=s.R16I),oe===s.INT&&(xe=s.R32I)),A===s.RG&&(oe===s.FLOAT&&(xe=s.RG32F),oe===s.HALF_FLOAT&&(xe=s.RG16F),oe===s.UNSIGNED_BYTE&&(xe=s.RG8),oe===s.UNSIGNED_SHORT&&Ie&&(xe=Ie.RG16_EXT),oe===s.SHORT&&Ie&&(xe=Ie.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(oe===s.UNSIGNED_BYTE&&(xe=s.RG8UI),oe===s.UNSIGNED_SHORT&&(xe=s.RG16UI),oe===s.UNSIGNED_INT&&(xe=s.RG32UI),oe===s.BYTE&&(xe=s.RG8I),oe===s.SHORT&&(xe=s.RG16I),oe===s.INT&&(xe=s.RG32I)),A===s.RGB_INTEGER&&(oe===s.UNSIGNED_BYTE&&(xe=s.RGB8UI),oe===s.UNSIGNED_SHORT&&(xe=s.RGB16UI),oe===s.UNSIGNED_INT&&(xe=s.RGB32UI),oe===s.BYTE&&(xe=s.RGB8I),oe===s.SHORT&&(xe=s.RGB16I),oe===s.INT&&(xe=s.RGB32I)),A===s.RGBA_INTEGER&&(oe===s.UNSIGNED_BYTE&&(xe=s.RGBA8UI),oe===s.UNSIGNED_SHORT&&(xe=s.RGBA16UI),oe===s.UNSIGNED_INT&&(xe=s.RGBA32UI),oe===s.BYTE&&(xe=s.RGBA8I),oe===s.SHORT&&(xe=s.RGBA16I),oe===s.INT&&(xe=s.RGBA32I)),A===s.RGB&&(oe===s.UNSIGNED_SHORT&&Ie&&(xe=Ie.RGB16_EXT),oe===s.SHORT&&Ie&&(xe=Ie.RGB16_SNORM_EXT),oe===s.UNSIGNED_INT_5_9_9_9_REV&&(xe=s.RGB9_E5),oe===s.UNSIGNED_INT_10F_11F_11F_REV&&(xe=s.R11F_G11F_B10F)),A===s.RGBA){const ve=Pe?ec:Ct.getTransfer(ye);oe===s.FLOAT&&(xe=s.RGBA32F),oe===s.HALF_FLOAT&&(xe=s.RGBA16F),oe===s.UNSIGNED_BYTE&&(xe=ve===jt?s.SRGB8_ALPHA8:s.RGBA8),oe===s.UNSIGNED_SHORT&&Ie&&(xe=Ie.RGBA16_EXT),oe===s.SHORT&&Ie&&(xe=Ie.RGBA16_SNORM_EXT),oe===s.UNSIGNED_SHORT_4_4_4_4&&(xe=s.RGBA4),oe===s.UNSIGNED_SHORT_5_5_5_1&&(xe=s.RGB5_A1)}return(xe===s.R16F||xe===s.R32F||xe===s.RG16F||xe===s.RG32F||xe===s.RGBA16F||xe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function M(F,A){let oe;return F?A===null||A===$i||A===ra?oe=s.DEPTH24_STENCIL8:A===Wi?oe=s.DEPTH32F_STENCIL8:A===oo&&(oe=s.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===$i||A===ra?oe=s.DEPTH_COMPONENT24:A===Wi?oe=s.DEPTH_COMPONENT32F:A===oo&&(oe=s.DEPTH_COMPONENT16),oe}function P(F,A){return I(F)===!0||F.isFramebufferTexture&&F.minFilter!==Dn&&F.minFilter!==Qn?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function Y(F){const A=new WeakRef(F);r.get(F).__ref=A,w.add(A),b.register(F,A,A)}function z(F){const A=r.get(F).__ref;A!==void 0&&(w.delete(A),b.unregister(A))}function Z(F){se(F.target)}function k(F){W(F.target)}function se(F){F.removeEventListener("dispose",Z),z(F),ue(F),F.isVideoTexture&&v.delete(F),F.isHTMLTexture&&S.delete(F)}function W(F){F.removeEventListener("dispose",k),z(F),j(F)}function ne(){for(const F of w){const A=F.deref();A!==void 0&&(A.isRenderTarget===!0?W(A):se(A))}w.clear(),S.clear()}function ue(F){const A=r.get(F);if(A.__webglInit===void 0)return;const oe=F.source,Ee=E.get(oe);if(Ee){const ye=Ee[A.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&G(F),Object.keys(Ee).length===0&&E.delete(oe)}r.remove(F)}function G(F){const A=r.get(F);s.deleteTexture(A.__webglTexture);const oe=F.source,Ee=E.get(oe);delete Ee[A.__cacheKey],c.memory.textures--}function j(F){const A=r.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();const oe=F.depthTexture;if(oe&&oe.renderTarget===F&&se(oe),F.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(A.__webglFramebuffer[ye]))for(let Pe=0;Pe<A.__webglFramebuffer[ye].length;Pe++)s.deleteFramebuffer(A.__webglFramebuffer[ye][Pe]);else s.deleteFramebuffer(A.__webglFramebuffer[ye]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[ye])}else{if(Array.isArray(A.__webglFramebuffer))for(let ye=0;ye<A.__webglFramebuffer.length;ye++)s.deleteFramebuffer(A.__webglFramebuffer[ye]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ye=0;ye<A.__webglColorRenderbuffer.length;ye++)A.__webglColorRenderbuffer[ye]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[ye]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Ee=F.textures;for(let ye=0,Pe=Ee.length;ye<Pe;ye++){const Ie=r.get(Ee[ye]);Ie.__webglTexture&&(s.deleteTexture(Ie.__webglTexture),c.memory.textures--),r.remove(Ee[ye])}r.remove(F)}let X=0;function B(){X=0}function D(){return X}function re(F){X=F}function Ae(){const F=X;return F>=o.maxTextures&&mt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+o.maxTextures),X+=1,F}function J(F){const A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function pe(F,A){const oe=r.get(F);if(F.isVideoTexture&&Vt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&oe.__version!==F.version){const Ee=F.image;if(Ee===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(oe,F,A);return}}else F.isExternalTexture&&(oe.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,oe.__webglTexture,s.TEXTURE0+A)}function Me(F,A){const oe=r.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&oe.__version!==F.version){Dt(oe,F,A);return}else F.isExternalTexture&&(oe.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,oe.__webglTexture,s.TEXTURE0+A)}function Fe(F,A){const oe=r.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&oe.__version!==F.version){Dt(oe,F,A);return}t.bindTexture(s.TEXTURE_3D,oe.__webglTexture,s.TEXTURE0+A)}function _e(F,A){const oe=r.get(F);if(F.version>0&&oe.__version!==F.version){qt(oe,F,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture,s.TEXTURE0+A)}const we={[Rd]:s.REPEAT,[dr]:s.CLAMP_TO_EDGE,[Cd]:s.MIRRORED_REPEAT},at={[Dn]:s.NEAREST,[Xx]:s.NEAREST_MIPMAP_NEAREST,[yl]:s.NEAREST_MIPMAP_LINEAR,[Qn]:s.LINEAR,[Yu]:s.LINEAR_MIPMAP_NEAREST,[zr]:s.LINEAR_MIPMAP_LINEAR},ze={[Kx]:s.NEVER,[Vg]:s.ALWAYS,[Zx]:s.LESS,[Hg]:s.LEQUAL,[Jx]:s.EQUAL,[Gg]:s.GEQUAL,[Qx]:s.GREATER,[ev]:s.NOTEQUAL};function gt(F,A){if(A.type===Wi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Qn||A.magFilter===Yu||A.magFilter===yl||A.magFilter===zr||A.minFilter===Qn||A.minFilter===Yu||A.minFilter===yl||A.minFilter===zr)&&mt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,we[A.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,we[A.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,we[A.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,at[A.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,at[A.minFilter]),A.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,ze[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Dn||A.minFilter!==yl&&A.minFilter!==zr||A.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const oe=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Qe(F,A){let oe=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",Z),Y(A));const Ee=A.source;let ye=E.get(Ee);ye===void 0&&(ye={},E.set(Ee,ye));const Pe=J(A);if(Pe!==F.__cacheKey){ye[Pe]===void 0&&(ye[Pe]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,oe=!0),ye[Pe].usedTimes++;const Ie=ye[F.__cacheKey];Ie!==void 0&&(ye[F.__cacheKey].usedTimes--,Ie.usedTimes===0&&G(A)),F.__cacheKey=Pe,F.__webglTexture=ye[Pe].texture}return oe}function et(F,A,oe){return Math.floor(Math.floor(F/oe)/A)}function bt(F,A,oe,Ee){const Pe=F.updateRanges;if(Pe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,oe,Ee,A.data);else{Pe.sort((V,$)=>V.start-$.start);let Ie=0;for(let V=1;V<Pe.length;V++){const $=Pe[Ie],ee=Pe[V],N=$.start+$.count,te=et(ee.start,A.width,4),me=et($.start,A.width,4);ee.start<=N+1&&te===me&&et(ee.start+ee.count-1,A.width,4)===te?$.count=Math.max($.count,ee.start+ee.count-$.start):(++Ie,Pe[Ie]=ee)}Pe.length=Ie+1;const xe=t.getParameter(s.UNPACK_ROW_LENGTH),ve=t.getParameter(s.UNPACK_SKIP_PIXELS),Ne=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let V=0,$=Pe.length;V<$;V++){const ee=Pe[V],N=Math.floor(ee.start/4),te=Math.ceil(ee.count/4),me=N%A.width,Re=Math.floor(N/A.width),Ge=te,Se=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,me),t.pixelStorei(s.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(s.TEXTURE_2D,0,me,Re,Ge,Se,oe,Ee,A.data)}F.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,xe),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function Dt(F,A,oe){let Ee=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ee=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ee=s.TEXTURE_3D);const ye=Qe(F,A),Pe=A.source;t.bindTexture(Ee,F.__webglTexture,s.TEXTURE0+oe);const Ie=r.get(Pe);if(Pe.version!==Ie.__version||ye===!0){if(t.activeTexture(s.TEXTURE0+oe),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Se=Ct.getPrimaries(Ct.workingColorSpace),Ve=A.colorSpace===kr?null:Ct.getPrimaries(A.colorSpace),Ze=A.colorSpace===kr||Se===Ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let ve=T(A.image,!1,o.maxTextureSize);ve=it(A,ve);const Ne=l.convert(A.format,A.colorSpace),V=l.convert(A.type);let $=O(A.internalFormat,Ne,V,A.normalized,A.colorSpace,A.isVideoTexture);gt(Ee,A);let ee;const N=A.mipmaps,te=A.isVideoTexture!==!0,me=Ie.__version===void 0||ye===!0,Re=Pe.dataReady,Ge=P(A,ve);if(A.isDepthTexture)$=M(A.format===Hr,A.type),me&&(te?t.texStorage2D(s.TEXTURE_2D,1,$,ve.width,ve.height):t.texImage2D(s.TEXTURE_2D,0,$,ve.width,ve.height,0,Ne,V,null));else if(A.isDataTexture)if(N.length>0){te&&me&&t.texStorage2D(s.TEXTURE_2D,Ge,$,N[0].width,N[0].height);for(let Se=0,Ve=N.length;Se<Ve;Se++)ee=N[Se],te?Re&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,ee.width,ee.height,Ne,V,ee.data):t.texImage2D(s.TEXTURE_2D,Se,$,ee.width,ee.height,0,Ne,V,ee.data);A.generateMipmaps=!1}else te?(me&&t.texStorage2D(s.TEXTURE_2D,Ge,$,ve.width,ve.height),Re&&bt(A,ve,Ne,V)):t.texImage2D(s.TEXTURE_2D,0,$,ve.width,ve.height,0,Ne,V,ve.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){te&&me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,$,N[0].width,N[0].height,ve.depth);for(let Se=0,Ve=N.length;Se<Ve;Se++)if(ee=N[Se],A.format!==ji)if(Ne!==null)if(te){if(Re)if(A.layerUpdates.size>0){const Ze=Wm(ee.width,ee.height,A.format,A.type);for(const Le of A.layerUpdates){const pt=ee.data.subarray(Le*Ze/ee.data.BYTES_PER_ELEMENT,(Le+1)*Ze/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,Le,ee.width,ee.height,1,Ne,pt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,ee.width,ee.height,ve.depth,Ne,ee.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Se,$,ee.width,ee.height,ve.depth,0,ee.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?Re&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,ee.width,ee.height,ve.depth,Ne,V,ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Se,$,ee.width,ee.height,ve.depth,0,Ne,V,ee.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{te&&me&&t.texStorage2D(s.TEXTURE_2D,Ge,$,N[0].width,N[0].height);for(let Se=0,Ve=N.length;Se<Ve;Se++)ee=N[Se],A.format!==ji?Ne!==null?te?Re&&t.compressedTexSubImage2D(s.TEXTURE_2D,Se,0,0,ee.width,ee.height,Ne,ee.data):t.compressedTexImage2D(s.TEXTURE_2D,Se,$,ee.width,ee.height,0,ee.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?Re&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,ee.width,ee.height,Ne,V,ee.data):t.texImage2D(s.TEXTURE_2D,Se,$,ee.width,ee.height,0,Ne,V,ee.data)}else if(A.isDataArrayTexture)if(te){if(me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,$,ve.width,ve.height,ve.depth),Re)if(A.layerUpdates.size>0){const Se=Wm(ve.width,ve.height,A.format,A.type);for(const Ve of A.layerUpdates){const Ze=ve.data.subarray(Ve*Se/ve.data.BYTES_PER_ELEMENT,(Ve+1)*Se/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ve,ve.width,ve.height,1,Ne,V,Ze)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ne,V,ve.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,$,ve.width,ve.height,ve.depth,0,Ne,V,ve.data);else if(A.isData3DTexture)te?(me&&t.texStorage3D(s.TEXTURE_3D,Ge,$,ve.width,ve.height,ve.depth),Re&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ne,V,ve.data)):t.texImage3D(s.TEXTURE_3D,0,$,ve.width,ve.height,ve.depth,0,Ne,V,ve.data);else if(A.isFramebufferTexture){if(me)if(te)t.texStorage2D(s.TEXTURE_2D,Ge,$,ve.width,ve.height);else{let Se=ve.width,Ve=ve.height;for(let Ze=0;Ze<Ge;Ze++)t.texImage2D(s.TEXTURE_2D,Ze,$,Se,Ve,0,Ne,V,null),Se>>=1,Ve>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in s){const Se=s.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),ve.parentNode!==Se){Se.appendChild(ve),S.add(A),Se.onpaint=Ve=>{const Ze=Ve.changedElements;for(const Le of S)Ze.includes(Le.image)&&(Le.needsUpdate=!0)},Se.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ve);else{const Ze=s.RGBA,Le=s.RGBA,pt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ze,Le,pt,ve)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(N.length>0){if(te&&me){const Se=tt(N[0]);t.texStorage2D(s.TEXTURE_2D,Ge,$,Se.width,Se.height)}for(let Se=0,Ve=N.length;Se<Ve;Se++)ee=N[Se],te?Re&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,Ne,V,ee):t.texImage2D(s.TEXTURE_2D,Se,$,Ne,V,ee);A.generateMipmaps=!1}else if(te){if(me){const Se=tt(ve);t.texStorage2D(s.TEXTURE_2D,Ge,$,Se.width,Se.height)}Re&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ne,V,ve)}else t.texImage2D(s.TEXTURE_2D,0,$,Ne,V,ve);I(A)&&A.mipmapsAutoUpdate===!0&&L(Ee),Ie.__version=Pe.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function qt(F,A,oe){if(A.image.length!==6)return;const Ee=Qe(F,A),ye=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+oe);const Pe=r.get(ye);if(ye.version!==Pe.__version||Ee===!0){t.activeTexture(s.TEXTURE0+oe);const Ie=Ct.getPrimaries(Ct.workingColorSpace),xe=A.colorSpace===kr?null:Ct.getPrimaries(A.colorSpace),ve=A.colorSpace===kr||Ie===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Ne=A.isCompressedTexture||A.image[0].isCompressedTexture,V=A.image[0]&&A.image[0].isDataTexture,$=[];for(let Le=0;Le<6;Le++)!Ne&&!V?$[Le]=T(A.image[Le],!0,o.maxCubemapSize):$[Le]=V?A.image[Le].image:A.image[Le],$[Le]=it(A,$[Le]);const ee=$[0],N=l.convert(A.format,A.colorSpace),te=l.convert(A.type);let me=O(A.internalFormat,N,te,A.normalized,A.colorSpace);const Re=A.isVideoTexture!==!0,Ge=Pe.__version===void 0||Ee===!0,Se=ye.dataReady;let Ve=P(A,ee);gt(s.TEXTURE_CUBE_MAP,A);let Ze;if(A.isDepthTexture){if(me=M(A.format===Hr,A.type),Ge)if(Re)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,me,ee.width,ee.height);else for(let Le=0;Le<6;Le++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,me,ee.width,ee.height,0,N,te,null)}else if(Ne){Re&&Ge&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,me,ee.width,ee.height);for(let Le=0;Le<6;Le++){Ze=$[Le].mipmaps;for(let pt=0;pt<Ze.length;pt++){const Nt=Ze[pt];A.format!==ji?N!==null?Re?Se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt,0,0,Nt.width,Nt.height,N,Nt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt,me,Nt.width,Nt.height,0,Nt.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt,0,0,Nt.width,Nt.height,N,te,Nt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt,me,Nt.width,Nt.height,0,N,te,Nt.data)}}}else{if(Ze=A.mipmaps,Re&&Ge){Ze.length>0&&Ve++;const Le=tt($[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,me,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(V){Re?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,$[Le].width,$[Le].height,N,te,$[Le].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,me,$[Le].width,$[Le].height,0,N,te,$[Le].data);for(let pt=0;pt<Ze.length;pt++){const cn=Ze[pt].image[Le].image;Re?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt+1,0,0,cn.width,cn.height,N,te,cn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt+1,me,cn.width,cn.height,0,N,te,cn.data)}}else{Re?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,N,te,$[Le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,me,N,te,$[Le]);for(let pt=0;pt<Ze.length;pt++){const Nt=Ze[pt];Re?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt+1,0,0,N,te,Nt.image[Le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt+1,me,N,te,Nt.image[Le])}}}I(A)&&A.mipmapsAutoUpdate===!0&&L(s.TEXTURE_CUBE_MAP),Pe.__version=ye.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Pt(F,A,oe,Ee,ye,Pe){const Ie=l.convert(oe.format,oe.colorSpace),xe=l.convert(oe.type),ve=O(oe.internalFormat,Ie,xe,oe.normalized,oe.colorSpace),Ne=r.get(A),V=r.get(oe);if(V.__renderTarget=A,!Ne.__hasExternalTextures){const $=Math.max(1,A.width>>Pe),ee=Math.max(1,A.height>>Pe);ye===s.TEXTURE_3D||ye===s.TEXTURE_2D_ARRAY?t.texImage3D(ye,Pe,ve,$,ee,A.depth,0,Ie,xe,null):t.texImage2D(ye,Pe,ve,$,ee,0,Ie,xe,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),De(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ee,ye,V.__webglTexture,0,It(A)):(ye===s.TEXTURE_2D||ye>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Ee,ye,V.__webglTexture,Pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(F,A,oe){if(s.bindRenderbuffer(s.RENDERBUFFER,F),A.depthBuffer){const Ee=A.depthTexture,ye=Ee&&Ee.isDepthTexture?Ee.type:null,Pe=M(A.stencilBuffer,ye),Ie=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;De(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It(A),Pe,A.width,A.height):oe?s.renderbufferStorageMultisample(s.RENDERBUFFER,It(A),Pe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Pe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,F)}else{const Ee=A.textures;for(let ye=0;ye<Ee.length;ye++){const Pe=Ee[ye],Ie=l.convert(Pe.format,Pe.colorSpace),xe=l.convert(Pe.type),ve=O(Pe.internalFormat,Ie,xe,Pe.normalized,Pe.colorSpace);De(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It(A),ve,A.width,A.height):oe?s.renderbufferStorageMultisample(s.RENDERBUFFER,It(A),ve,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ve,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _t(F,A,oe){const Ee=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ye=r.get(A.depthTexture);ye.__renderTarget=A;const Pe=Ee?A.depthTexture.image[0]:A.depthTexture.image;(!ye.__webglTexture||Pe.width!==A.width||Pe.height!==A.height)&&(Pe.width=A.width,Pe.height=A.height,A.depthTexture.needsUpdate=!0),Ee?_e(A.depthTexture,0):pe(A.depthTexture,0);const Ie=ye.__webglTexture,xe=It(A),ve=Ee?s.TEXTURE_CUBE_MAP_POSITIVE_X+oe:s.TEXTURE_2D,Ne=A.depthTexture.format===Hr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===Gr)De(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ne,ve,Ie,0,xe):s.framebufferTexture2D(s.FRAMEBUFFER,Ne,ve,Ie,0);else if(A.depthTexture.format===Hr)De(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ne,ve,Ie,0,xe):s.framebufferTexture2D(s.FRAMEBUFFER,Ne,ve,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gt(F){const A=r.get(F),oe=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){const Ee=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ee){const ye=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ee.removeEventListener("dispose",ye)};Ee.addEventListener("dispose",ye),A.__depthDisposeCallback=ye}A.__boundDepthTexture=Ee}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(oe)for(let Ee=0;Ee<6;Ee++)_t(A.__webglFramebuffer[Ee],F,Ee);else F.texture.mipmaps.length>0?_t(A.__webglFramebuffer[0],F,0):_t(A.__webglFramebuffer,F,0);else if(oe){A.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[Ee]),A.__webglDepthbuffer[Ee]===void 0)A.__webglDepthbuffer[Ee]=s.createRenderbuffer(),ht(A.__webglDepthbuffer[Ee],F,!1);else{const ye=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=A.__webglDepthbuffer[Ee];s.bindRenderbuffer(s.RENDERBUFFER,Pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,Pe)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ht(A.__webglDepthbuffer,F,!1);else{const ye=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,Pe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Kt(F,A,oe){const Ee=r.get(F);A!==void 0&&Pt(Ee.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),oe!==void 0&&Gt(F)}function Xt(F){const A=F.texture,oe=r.get(F),Ee=r.get(A);F.addEventListener("dispose",k),Y(F);const ye=F.textures,Pe=F.isWebGLCubeRenderTarget===!0,Ie=ye.length>1;if(Ie||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=s.createTexture()),Ee.__version=A.version,c.memory.textures++),Pe){oe.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(A.mipmaps.length>0){oe.__webglFramebuffer[xe]=[];for(let ve=0;ve<A.mipmaps.length;ve++)oe.__webglFramebuffer[xe][ve]=s.createFramebuffer()}else oe.__webglFramebuffer[xe]=s.createFramebuffer()}else{if(A.mipmaps.length>0){oe.__webglFramebuffer=[];for(let xe=0;xe<A.mipmaps.length;xe++)oe.__webglFramebuffer[xe]=s.createFramebuffer()}else oe.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let xe=0,ve=ye.length;xe<ve;xe++){const Ne=r.get(ye[xe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),c.memory.textures++)}if(F.samples>0&&De(F)===!1){oe.__webglMultisampledFramebuffer=s.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let xe=0;xe<ye.length;xe++){const ve=ye[xe];oe.__webglColorRenderbuffer[xe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,oe.__webglColorRenderbuffer[xe]);const Ne=l.convert(ve.format,ve.colorSpace),V=l.convert(ve.type),$=O(ve.internalFormat,Ne,V,ve.normalized,ve.colorSpace,F.isXRRenderTarget===!0),ee=It(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,$,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,oe.__webglColorRenderbuffer[xe])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(oe.__webglDepthRenderbuffer=s.createRenderbuffer(),ht(oe.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(s.TEXTURE_CUBE_MAP,Ee.__webglTexture),gt(s.TEXTURE_CUBE_MAP,A);for(let xe=0;xe<6;xe++)if(A.mipmaps.length>0)for(let ve=0;ve<A.mipmaps.length;ve++)Pt(oe.__webglFramebuffer[xe][ve],F,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ve);else Pt(oe.__webglFramebuffer[xe],F,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);I(A)?L(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let xe=0,ve=ye.length;xe<ve;xe++){const Ne=ye[xe],V=r.get(Ne);let $=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&($=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($,V.__webglTexture),gt($,Ne),Pt(oe.__webglFramebuffer,F,Ne,s.COLOR_ATTACHMENT0+xe,$,0),I(Ne)&&L($)}t.unbindTexture()}else{let xe=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(xe=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(xe,Ee.__webglTexture),gt(xe,A),A.mipmaps.length>0)for(let ve=0;ve<A.mipmaps.length;ve++)Pt(oe.__webglFramebuffer[ve],F,A,s.COLOR_ATTACHMENT0,xe,ve);else Pt(oe.__webglFramebuffer,F,A,s.COLOR_ATTACHMENT0,xe,0);I(A)?L(xe):A.mipmaps.length>0&&s.texParameteri(xe,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Gt(F)}function Q(F){const A=F.textures;for(let oe=0,Ee=A.length;oe<Ee;oe++){const ye=A[oe];if(I(ye)&&ye.mipmapsAutoUpdate===!0){const Pe=U(F),Ie=r.get(ye).__webglTexture;t.bindTexture(Pe,Ie),L(Pe),t.unbindTexture()}}}const sn=[];function Bt(F){if(F.samples>0){if(De(F)===!1){const A=F.textures,oe=F.width,Ee=F.height;let ye=s.COLOR_BUFFER_BIT;const Pe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=r.get(F),xe=A.length>1;if(xe)for(let Ne=0;Ne<A.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ne=0;Ne<A.length;Ne++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ye|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ye|=s.STENCIL_BUFFER_BIT)),xe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ne]);const V=r.get(A[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,V,0)}s.blitFramebuffer(0,0,oe,Ee,0,0,oe,Ee,ye,s.NEAREST),m===!0&&(sn.length=0,sn.push(s.COLOR_ATTACHMENT0+Ne),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&sn.push(Pe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,sn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xe)for(let Ne=0;Ne<A.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ne]);const V=r.get(A[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,V,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&m){const A=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function It(F){return Math.min(o.maxSamples,F.samples)}function De(F){const A=r.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Vt(F){const A=c.render.frame;v.get(F)!==A&&(v.set(F,A),F.update())}function it(F,A){const oe=F.colorSpace,Ee=F.format,ye=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||oe!==Ql&&oe!==kr&&(Ct.getTransfer(oe)===jt?(Ee!==ji||ye!==li)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",oe)),A}function tt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(p.width=F.naturalWidth||F.width,p.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(p.width=F.displayWidth,p.height=F.displayHeight):(p.width=F.width,p.height=F.height),p}this.allocateTextureUnit=Ae,this.resetTextureUnits=B,this.getTextureUnits=D,this.setTextureUnits=re,this.setTexture2D=pe,this.setTexture2DArray=Me,this.setTexture3D=Fe,this.setTextureCube=_e,this.rebindTextures=Kt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=De,this.dispose=ne}function Iw(s,e){function t(r,o=kr){let l;const c=Ct.getTransfer(o);if(r===li)return s.UNSIGNED_BYTE;if(r===gh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===_h)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Fg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Og)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Ig)return s.BYTE;if(r===Ug)return s.SHORT;if(r===oo)return s.UNSIGNED_SHORT;if(r===mh)return s.INT;if(r===$i)return s.UNSIGNED_INT;if(r===Wi)return s.FLOAT;if(r===Yi)return s.HALF_FLOAT;if(r===kg)return s.ALPHA;if(r===Bg)return s.RGB;if(r===ji)return s.RGBA;if(r===Gr)return s.DEPTH_COMPONENT;if(r===Hr)return s.DEPTH_STENCIL;if(r===zg)return s.RED;if(r===xh)return s.RED_INTEGER;if(r===fs)return s.RG;if(r===vh)return s.RG_INTEGER;if(r===yh)return s.RGBA_INTEGER;if(r===Wl||r===jl||r===Xl||r===$l)if(c===jt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Wl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Xl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$l)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Wl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===jl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Xl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$l)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Pd||r===Nd||r===Ld||r===Dd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Pd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Nd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ld)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Dd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Id||r===Ud||r===Fd||r===Od||r===kd||r===Zl||r===Bd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Id||r===Ud)return c===jt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Fd)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===Od)return l.COMPRESSED_R11_EAC;if(r===kd)return l.COMPRESSED_SIGNED_R11_EAC;if(r===Zl)return l.COMPRESSED_RG11_EAC;if(r===Bd)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===zd||r===Hd||r===Gd||r===Vd||r===Wd||r===jd||r===Xd||r===$d||r===Yd||r===qd||r===Kd||r===Zd||r===Jd||r===Qd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===zd)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Hd)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Gd)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Vd)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Wd)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===jd)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Xd)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===$d)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Yd)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===qd)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Kd)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Zd)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Jd)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Qd)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===eh||r===th||r===nh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===eh)return c===jt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===th)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===nh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ih||r===rh||r===Jl||r===sh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===ih)return l.COMPRESSED_RED_RGTC1_EXT;if(r===rh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Jl)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===sh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ra?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const Uw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fw=`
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

}`;class Ow{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new Zg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new ps({vertexShader:Uw,fragmentShader:Fw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new aa(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kw extends jr{constructor(e,t){super();const r=this;let o=null,l=1,c=null,d="local-floor",m=1,p=null,v=null,S=null,y=null,E=null,w=null;const b=typeof XRWebGLBinding<"u",x=new Ow,_={},T=t.getContextAttributes();let I=null,L=null;const U=[],O=[],M=new dt;let P=null,Y=null;const z=new gi;z.viewport=new ln;const Z=new gi;Z.viewport=new ln;const k=[z,Z],se=new Yv;let W=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pe=U[J];return pe===void 0&&(pe=new nd,U[J]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(J){let pe=U[J];return pe===void 0&&(pe=new nd,U[J]=pe),pe.getGripSpace()},this.getHand=function(J){let pe=U[J];return pe===void 0&&(pe=new nd,U[J]=pe),pe.getHandSpace()};function ue(J){const pe=O.indexOf(J.inputSource);if(pe===-1)return;const Me=U[pe];Me!==void 0&&(Me.update(J.inputSource,J.frame,p||c),Me.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){o.removeEventListener("select",ue),o.removeEventListener("selectstart",ue),o.removeEventListener("selectend",ue),o.removeEventListener("squeeze",ue),o.removeEventListener("squeezestart",ue),o.removeEventListener("squeezeend",ue),o.removeEventListener("end",G),o.removeEventListener("inputsourceschange",j);for(let J=0;J<U.length;J++){const pe=O[J];pe!==null&&(O[J]=null,U[J].disconnect(pe))}W=null,ne=null,x.reset();for(const J in _)delete _[J];if(e.setRenderTarget(I),E=null,y=null,S=null,o=null,L=null,Ae.stop(),r.isPresenting=!1,e.setPixelRatio(P),e.setSize(M.width,M.height,!1),Y!==null){const J=Y.camera;J.fov=Y.fov,J.zoom=Y.zoom,J.updateProjectionMatrix(),Y=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,r.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){d=J,r.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||c},this.setReferenceSpace=function(J){p=J},this.getBaseLayer=function(){return y!==null?y:E},this.getBinding=function(){return S===null&&b&&(S=new XRWebGLBinding(o,t)),S},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(I=e.getRenderTarget(),o.addEventListener("select",ue),o.addEventListener("selectstart",ue),o.addEventListener("selectend",ue),o.addEventListener("squeeze",ue),o.addEventListener("squeezestart",ue),o.addEventListener("squeezeend",ue),o.addEventListener("end",G),o.addEventListener("inputsourceschange",j),T.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(M),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Fe=null,_e=null;T.depth&&(_e=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=T.stencil?Hr:Gr,Fe=T.stencil?ra:$i);const we={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:l};S=this.getBinding(),y=S.createProjectionLayer(we),o.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),L=new Xi(y.textureWidth,y.textureHeight,{format:ji,type:li,depthTexture:new sa(y.textureWidth,y.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}else{const Me={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:l};E=new XRWebGLLayer(o,t,Me),o.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),L=new Xi(E.framebufferWidth,E.framebufferHeight,{format:ji,type:li,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(m),p=null,c=await o.requestReferenceSpace(d),Ae.setContext(o),Ae.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(J){for(let pe=0;pe<J.removed.length;pe++){const Me=J.removed[pe],Fe=O.indexOf(Me);Fe>=0&&(O[Fe]=null,U[Fe].disconnect(Me))}for(let pe=0;pe<J.added.length;pe++){const Me=J.added[pe];let Fe=O.indexOf(Me);if(Fe===-1){for(let we=0;we<U.length;we++)if(we>=O.length){O.push(Me),Fe=we;break}else if(O[we]===null){O[we]=Me,Fe=we;break}if(Fe===-1)break}const _e=U[Fe];_e&&_e.connect(Me)}}function X(J,pe){pe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let pe=J.near,Me=J.far;x.texture!==null&&(x.depthNear>0&&(pe=x.depthNear),x.depthFar>0&&(Me=x.depthFar)),se.near=Z.near=z.near=pe,se.far=Z.far=z.far=Me,(W!==se.near||ne!==se.far)&&(o.updateRenderState({depthNear:se.near,depthFar:se.far}),W=se.near,ne=se.far),se.layers.mask=J.layers.mask|6,z.layers.mask=se.layers.mask&-5,Z.layers.mask=se.layers.mask&-3;const Fe=J.parent,_e=se.cameras;X(se,Fe);for(let we=0;we<_e.length;we++)X(_e[we],Fe);se.projectionMatrix.copy(z.projectionMatrix),se.projectionMatrixInverse.copy(z.projectionMatrixInverse),Y===null&&J.isPerspectiveCamera&&(Y={camera:J,fov:J.fov,zoom:J.zoom}),B(J,se,Fe)};function B(J,pe,Me){Me===null?J.matrix.copy(pe.matrixWorld):(J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply(pe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pe.projectionMatrix),J.projectionMatrixInverse.copy(pe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=oh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return se},this.getFoveation=function(){if(!(y===null&&E===null))return m},this.setFoveation=function(J){m=J,y!==null&&(y.fixedFoveation=J),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(se)},this.getCameraTexture=function(J){return _[J]};let D=null;function re(J,pe){if(v=pe.getViewerPose(p||c),w=pe,v!==null){const Me=v.views;E!==null&&(e.setRenderTargetFramebuffer(L,E.framebuffer),e.setRenderTarget(L));let Fe=!1;Me.length!==se.cameras.length&&(se.cameras.length=0,Fe=!0);for(let ze=0;ze<Me.length;ze++){const gt=Me[ze];let Qe=null;if(E!==null)Qe=E.getViewport(gt);else{const bt=S.getViewSubImage(y,gt);Qe=bt.viewport,ze===0&&(e.setRenderTargetTextures(L,bt.colorTexture,bt.depthStencilTexture),e.setRenderTarget(L))}let et=k[ze];et===void 0&&(et=new gi,et.layers.enable(ze),et.viewport=new ln,k[ze]=et),et.matrix.fromArray(gt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(gt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),ze===0&&(se.matrix.copy(et.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale)),Fe===!0&&se.cameras.push(et)}const _e=o.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&b){S=r.getBinding();const ze=S.getDepthInformation(Me[0]);ze&&ze.isValid&&ze.texture&&x.init(ze,o.renderState)}if(_e&&_e.includes("camera-access")&&b){e.state.unbindTexture(),S=r.getBinding();for(let ze=0;ze<Me.length;ze++){const gt=Me[ze].camera;if(gt){let Qe=_[gt];Qe||(Qe=new Zg,_[gt]=Qe);const et=S.getCameraImage(gt);Qe.sourceTexture=et}}}}for(let Me=0;Me<U.length;Me++){const Fe=O[Me],_e=U[Me];Fe!==null&&_e!==void 0&&_e.update(Fe,pe,p||c)}D&&D(J,pe),pe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:pe}),w=null}const Ae=new n0;Ae.setAnimationLoop(re),this.setAnimationLoop=function(J){D=J},this.dispose=function(){}}}const Bw=new nn,h0=new xt;h0.set(-1,0,0,0,1,0,0,0,1);function zw(s,e){function t(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function r(x,_){_.color.getRGB(x.fogColor.value,Jg(s)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function o(x,_,T,I,L){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?l(x,_):_.isMeshLambertMaterial?(l(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(l(x,_),S(x,_)):_.isMeshPhongMaterial?(l(x,_),v(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(l(x,_),y(x,_),_.isMeshPhysicalMaterial&&E(x,_,L)):_.isMeshMatcapMaterial?(l(x,_),w(x,_)):_.isMeshDepthMaterial?l(x,_):_.isMeshDistanceMaterial?(l(x,_),b(x,_)):_.isMeshNormalMaterial?l(x,_):_.isLineBasicMaterial?(c(x,_),_.isLineDashedMaterial&&d(x,_)):_.isPointsMaterial?m(x,_,T,I):_.isSpriteMaterial?p(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,t(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===ei&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,t(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===ei&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,t(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,t(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);const T=e.get(_),I=T.envMap,L=T.envMapRotation;I&&(x.envMap.value=I,x.envMapRotation.value.setFromMatrix4(Bw.makeRotationFromEuler(L)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(h0),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,x.aoMapTransform))}function c(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform))}function d(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function m(x,_,T,I){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*T,x.scale.value=I*.5,_.map&&(x.map.value=_.map,t(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function p(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function v(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function S(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function y(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function E(x,_,T){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ei&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=T.texture,x.transmissionSamplerSize.value.set(T.width,T.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,x.specularIntensityMapTransform))}function w(x,_){_.matcap&&(x.matcap.value=_.matcap)}function b(x,_){const T=e.get(_).light;x.referencePosition.value.setFromMatrixPosition(T.matrixWorld),x.nearDistance.value=T.shadow.camera.near,x.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Hw(s,e,t,r){let o={},l={};function c(T,I){const L=I.program;r.uniformBlockBinding(T,L,o[T.id])}function d(T,I){let L=o[T.id];L===void 0&&(w(T),L=m(T),o[T.id]=L,T.addEventListener("dispose",x));const U=I.program;r.updateUBOMapping(T,U);const O=e.render.frame;l[T.id]!==O&&(p(T),l[T.id]=O)}function m(T){const I=s.createBuffer(),L=T.__size,U=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,I),s.bufferData(s.UNIFORM_BUFFER,L,U),s.bindBuffer(s.UNIFORM_BUFFER,null),I}function p(T){const I=o[T.id],L=T.uniforms,U=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,I);for(let O=0,M=L.length;O<M;O++){const P=L[O];if(Array.isArray(P))for(let Y=0,z=P.length;Y<z;Y++)v(P[Y],O,Y,U);else v(P,O,0,U)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function v(T,I,L,U){if(y(T,I,L,U)===!0){const O=T.__offset,M=T.value;if(Array.isArray(M)){let P=0;for(let Y=0;Y<M.length;Y++){const z=M[Y],Z=b(z,!0);S(z,T.__data,P),P+=Z.storage/Float32Array.BYTES_PER_ELEMENT}}else S(M,T.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,O,T.__data)}}function S(T,I,L){typeof T=="number"||typeof T=="boolean"?I[L]=T:T.isMatrix3?(I[L]=T.elements[0],I[L+1]=T.elements[1],I[L+2]=T.elements[2],I[L+3]=0,I[L+4]=T.elements[3],I[L+5]=T.elements[4],I[L+6]=T.elements[5],I[L+7]=0,I[L+8]=T.elements[6],I[L+9]=T.elements[7],I[L+10]=T.elements[8],I[L+11]=0):ArrayBuffer.isView(T)?I.set(T.subarray(0,I.length-L),L):T.toArray(I,L)}function y(T,I,L,U){const O=T.value,M=I+"_"+L;if(Array.isArray(O)){U[M]===void 0&&(U[M]=[]);const P=U[M];let Y=!1;for(let z=0;z<O.length;z++)E(O[z],P,z)===!0&&(Y=!0);return Y}return E(O,U,M)}function E(T,I,L){if(I[L]===void 0)return typeof T=="number"||typeof T=="boolean"?I[L]=T:ArrayBuffer.isView(T)?I[L]=T.slice():I[L]=T.clone(),!0;{const U=I[L];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return I[L]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(U.equals(T)===!1)return U.copy(T),!0}}return!1}function w(T){const I=T.uniforms;let L=0;const U=16;for(let M=0,P=I.length;M<P;M++){const Y=Array.isArray(I[M])?I[M]:[I[M]];for(let z=0,Z=Y.length;z<Z;z++){const k=Y[z],se=Array.isArray(k.value)?k.value:[k.value],W=Array.isArray(I[M])||Array.isArray(k.value);let ne=L;for(let G=0,j=se.length;G<j;G++){const X=se[G],B=b(X,W),D=L%U,re=D%B.boundary,Ae=D+re;L+=re,Ae!==0&&U-Ae<B.storage&&(L+=U-Ae),G===0&&(ne=L),L+=B.storage}const ue=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new ue((L-ne)/Float32Array.BYTES_PER_ELEMENT),k.__offset=ne}}const O=L%U;return O>0&&(L+=U-O),T.__size=L,T.__cache={},this}function b(T,I){const L={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(L.boundary=4,L.storage=4):T.isVector2?(L.boundary=8,L.storage=8):T.isVector3||T.isColor?(L.boundary=16,L.storage=12):T.isVector4?(L.boundary=16,L.storage=16):T.isMatrix3?(L.boundary=16,L.storage=48):T.isMatrix4?(L.boundary=16,L.storage=64):T.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(L.boundary=16,L.storage=T.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",T),I===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function x(T){const I=T.target;I.removeEventListener("dispose",x),s.deleteBuffer(o[I.id]),delete o[I.id],delete l[I.id]}function _(){for(const T in o)s.deleteBuffer(o[T]);o={},l={}}return{bind:c,update:d,dispose:_}}const Gw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gi=null;function Vw(){return Gi===null&&(Gi=new Lv(Gw,16,16,fs,Yi),Gi.name="DFG_LUT",Gi.minFilter=Qn,Gi.magFilter=Qn,Gi.wrapS=dr,Gi.wrapT=dr,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}class Ww{constructor(e={}){const{canvas:t=iv(),context:r=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:y=!1,outputBufferType:E=li}=e;this.isWebGLRenderer=!0;let w;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=r.getContextAttributes().alpha}else w=c;const b=E,x=new Set([yh,vh,xh]),_=new Set([li,$i,oo,ra,gh,_h]),T=new Uint32Array(4),I=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]};let U=null,O=null;const M=[],P=[];let Y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const z=this;let Z=!1,k=null,se=null,W=null,ne=null;this._outputColorSpace=oi;let ue=0,G=0,j=null,X=-1,B=null;const D=new ln,re=new ln;let Ae=null;const J=new Rt(0);let pe=0,Me=t.width,Fe=t.height,_e=1,we=null,at=null;const ze=new ln(0,0,Me,Fe),gt=new ln(0,0,Me,Fe);let Qe=!1;const et=new co,bt=new Ah;let Dt=!1,qt=!1;const Pt=new nn,ht=new de,_t=new ln,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function Xt(){return j===null?_e:1}let Q=r;function sn(C,q){return t.getContext(C,q)}let Bt,It,De,Vt,it,tt,F,A,oe,Ee,ye,Pe,Ie,xe,ve,Ne,V,$,ee,N,te,me,Re;try{const C={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:S};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${fh}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",Le,!1),Q===null){const q="webgl2";if(Q=sn(q,C),Q===null)throw sn(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(C){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),kt("WebGLRenderer: "+C.message),C}function Ge(){Bt=new $M(Q),Bt.init(),te=new Iw(Q,Bt),It=new FM(Q,Bt,e,te),De=new Lw(Q,Bt),It.reversedDepthBuffer&&y&&De.buffers.depth.setReversed(!0),se=Q.createFramebuffer(),W=Q.createFramebuffer(),ne=Q.createFramebuffer(),Vt=new KM(Q),it=new xw,tt=new Dw(Q,Bt,De,it,It,te,Vt),F=new XM(z),A=new Jv(Q),me=new IM(Q,A),oe=new YM(Q,A,Vt,me),Ee=new JM(Q,oe,A,me,Vt),$=new ZM(Q,It,tt),ve=new OM(it),ye=new _w(z,F,Bt,It,me,ve),Pe=new zw(z,it),Ie=new yw,xe=new bw(Bt),V=new DM(z,F,De,Ee,w,m),Ne=new Nw(z,Ee,It),Re=new Hw(Q,Vt,It,De),ee=new UM(Q,Bt,Vt),N=new qM(Q,Bt,Vt),Vt.programs=ye.programs,z.capabilities=It,z.extensions=Bt,z.properties=it,z.renderLists=Ie,z.shadowMap=Ne,z.state=De,z.info=Vt}b!==li&&(Y=new eE(b,t.width,t.height,d,o,l));const Se=new kw(z,Q);this.xr=Se,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const C=Bt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Bt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(C){C!==void 0&&(_e=C,this.setSize(Me,Fe,!1))},this.getSize=function(C){return C.set(Me,Fe)},this.setSize=function(C,q,he=!0){if(Se.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=C,Fe=q,t.width=Math.floor(C*_e),t.height=Math.floor(q*_e),he===!0&&(t.style.width=C+"px",t.style.height=q+"px"),Y!==null&&Y.setSize(t.width,t.height),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(Me*_e,Fe*_e).floor()},this.setDrawingBufferSize=function(C,q,he){Me=C,Fe=q,_e=he,t.width=Math.floor(C*he),t.height=Math.floor(q*he),this.setViewport(0,0,C,q)},this.setEffects=function(C){if(b===li){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let q=0;q<C.length;q++)if(C[q].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(ze)},this.setViewport=function(C,q,he,le){C.isVector4?ze.set(C.x,C.y,C.z,C.w):ze.set(C,q,he,le),De.viewport(D.copy(ze).multiplyScalar(Xt()).round())},this.getScissor=function(C){return C.copy(gt)},this.setScissor=function(C,q,he,le){C.isVector4?gt.set(C.x,C.y,C.z,C.w):gt.set(C,q,he,le),De.scissor(re.copy(gt).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(C){De.setScissorTest(Qe=C)},this.setOpaqueSort=function(C){we=C},this.setTransparentSort=function(C){at=C},this.getClearColor=function(C){return C.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,he=!0){let le=0;if(C){let ae=!1;if(j!==null){const ke=j.texture.format;ae=x.has(ke)}if(ae){const ke=j.texture.type,Xe=_.has(ke),Oe=V.getClearColor(),Be=V.getClearAlpha(),Ye=Oe.r,ct=Oe.g,yt=Oe.b;Xe?(T[0]=Ye,T[1]=ct,T[2]=yt,T[3]=Be,Q.clearBufferuiv(Q.COLOR,0,T)):(I[0]=Ye,I[1]=ct,I[2]=yt,I[3]=Be,Q.clearBufferiv(Q.COLOR,0,I))}else le|=Q.COLOR_BUFFER_BIT}q&&(le|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(le|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&Q.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),k=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),V.dispose(),Ie.dispose(),xe.dispose(),tt.dispose(),it.dispose(),F.dispose(),Ee.dispose(),oe.dispose(),me.dispose(),Re.dispose(),ye.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Xr),Se.removeEventListener("sessionend",Di),Ii.stop()};function Ve(C){C.preventDefault(),ym("WebGLRenderer: Context Lost."),Z=!0}function Ze(){ym("WebGLRenderer: Context Restored."),Z=!1;const C=Vt.autoReset,q=Ne.enabled,he=Ne.autoUpdate,le=Ne.needsUpdate,ae=Ne.type;Ge(),Vt.autoReset=C,Ne.enabled=q,Ne.autoUpdate=he,Ne.needsUpdate=le,Ne.type=ae}function Le(C){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function pt(C){const q=C.target;q.removeEventListener("dispose",pt),Nt(q)}function Nt(C){cn(C),it.remove(C)}function cn(C){const q=it.get(C).programs;q!==void 0&&(q.forEach(function(he){ye.releaseProgram(he)}),C.isShaderMaterial&&ye.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,he,le,ae,ke){q===null&&(q=Gt);const Xe=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Oe=ha(C,q,he,le,ae);De.setMaterial(le,Xe);let Be=he.index,Ye=1;if(le.wireframe===!0){if(Be=oe.getWireframeAttribute(he),Be===void 0)return;Ye=2}const ct=he.drawRange,yt=he.attributes.position;let qe=ct.start*Ye,Mt=(ct.start+ct.count)*Ye;ke!==null&&(qe=Math.max(qe,ke.start*Ye),Mt=Math.min(Mt,(ke.start+ke.count)*Ye)),Be!==null?(qe=Math.max(qe,0),Mt=Math.min(Mt,Be.count)):yt!=null&&(qe=Math.max(qe,0),Mt=Math.min(Mt,yt.count));const en=Mt-qe;if(en<0||en===1/0)return;me.setup(ae,le,Oe,he,Be);let Wt,zt=ee;if(Be!==null&&(Wt=A.get(Be),zt=N,zt.setIndex(Wt)),ae.isMesh)le.wireframe===!0?(De.setLineWidth(le.wireframeLinewidth*Xt()),zt.setMode(Q.LINES)):zt.setMode(Q.TRIANGLES);else if(ae.isLine){let un=le.linewidth;un===void 0&&(un=1),De.setLineWidth(un*Xt()),ae.isLineSegments?zt.setMode(Q.LINES):ae.isLineLoop?zt.setMode(Q.LINE_LOOP):zt.setMode(Q.LINE_STRIP)}else ae.isPoints?zt.setMode(Q.POINTS):ae.isSprite&&zt.setMode(Q.TRIANGLES);if(ae.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))zt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{const un=ae._multiDrawStarts,Ke=ae._multiDrawCounts,_n=ae._multiDrawCount,rt=Be?A.get(Be).bytesPerElement:1,Ui=it.get(le).currentProgram.getUniforms();for(let xn=0;xn<_n;xn++)Ui.setValue(Q,"_gl_DrawID",xn),zt.render(un[xn]/rt,Ke[xn])}else if(ae.isInstancedMesh)zt.renderInstances(qe,en,ae.count);else if(he.isInstancedBufferGeometry){const un=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Ke=Math.min(he.instanceCount,un);zt.renderInstances(qe,en,Ke)}else zt.render(qe,en)};function gn(C,q,he,le){k!==null&&C.isNodeMaterial&&k.setObject(le,C),Dt===!0&&ve.setState(C,he,!1),C.transparent===!0&&C.side===Ci&&C.forceSinglePass===!1?(C.side=ei,C.needsUpdate=!0,Yr(C,q,le),C.side=hs,C.needsUpdate=!0,Yr(C,q,le),C.side=Ci):Yr(C,q,le)}this.compile=function(C,q,he=null){he===null&&(he=C),k!==null&&k.renderStart(C,q,he),O=xe.get(he),O.init(q),P.push(O),he.traverseVisible(function(ae){ae.isLight&&ae.layers.test(q.layers)&&(O.pushLight(ae),ae.castShadow&&O.pushShadow(ae))}),C!==he&&C.traverseVisible(function(ae){ae.isLight&&ae.layers.test(q.layers)&&(O.pushLight(ae),ae.castShadow&&O.pushShadow(ae))}),O.setupLights(),k!==null&&k.updateLights(O.state.lightsArray),qt=this.localClippingEnabled,Dt=ve.init(this.clippingPlanes,qt),Dt===!0&&ve.setGlobalState(this.clippingPlanes,q),k!==null&&Ne.render(O.state.shadowsArray,he,q);const le=new Set;return C.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;const ke=ae.material;if(ke)if(Array.isArray(ke))for(let Xe=0;Xe<ke.length;Xe++){const Oe=ke[Xe];gn(Oe,he,q,ae),le.add(Oe)}else gn(ke,he,q,ae),le.add(ke)}),O=P.pop(),k!==null&&k.renderEnd(),le},this.compileAsync=function(C,q,he=null){const le=this.compile(C,q,he);return new Promise(ae=>{function ke(){if(le.forEach(function(Xe){const Be=it.get(Xe).currentProgram;(Be===void 0||Be.isReady())&&le.delete(Xe)}),le.size===0){ae(C);return}setTimeout(ke,10)}Bt.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let vt=null;function Tn(C){vt&&vt(C)}function Xr(){Ii.stop()}function Di(){Ii.start()}const Ii=new n0;Ii.setAnimationLoop(Tn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(C){vt=C,Se.setAnimationLoop(C),C===null?Ii.stop():Ii.start()},Se.addEventListener("sessionstart",Xr),Se.addEventListener("sessionend",Di),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;k!==null&&k.renderStart(C,q);const he=Se.enabled===!0&&Se.isPresenting===!0,le=Y!==null&&(j===null||he)&&Y.begin(z,j);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(q),q=Se.getCamera()),C.isScene===!0&&C.onBeforeRender(z,C,q,j),O=xe.get(C,P.length),O.init(q),O.state.textureUnits=tt.getTextureUnits(),P.push(O),Pt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?bt.setFromArrayCamera(q):et.setFromProjectionMatrix(Pt,Ni,q.reversedDepth),qt=this.localClippingEnabled,Dt=ve.init(this.clippingPlanes,qt),U=Ie.get(C,M.length),U.init(),M.push(U),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){const Xe=z.xr.getDepthSensingMesh();Xe!==null&&ms(Xe,q,-1/0,z.sortObjects)}ms(C,q,0,z.sortObjects),U.finish(),k!==null&&k.updateLights(O.state.lightsArray),z.sortObjects===!0&&U.sort(we,at),Kt=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Kt&&V.addToRenderList(U,C),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&ve.beginShadows();const ae=O.state.shadowsArray;if(Ne.render(ae,C,q),Dt===!0&&ve.endShadows(),(le&&Y.hasRenderPass())===!1){const Xe=U.opaque,Oe=U.transmissive;if(O.setupLights(),q.isArrayCamera){const Be=q.cameras;if(Oe.length>0)for(let Ye=0,ct=Be.length;Ye<ct;Ye++){const yt=Be[Ye];ca(Xe,Oe,C,yt)}Kt&&V.render(C);for(let Ye=0,ct=Be.length;Ye<ct;Ye++){const yt=Be[Ye];mo(U,C,yt,yt.viewport)}}else Oe.length>0&&ca(Xe,Oe,C,q),Kt&&V.render(C),mo(U,C,q)}j!==null&&G===0&&(tt.updateMultisampleRenderTarget(j),tt.updateRenderTargetMipmap(j)),le&&Y.end(z),C.isScene===!0&&C.onAfterRender(z,C,q),me.resetDefaultState(),X=-1,B=null,P.pop(),P.length>0?(O=P[P.length-1],tt.setTextureUnits(O.state.textureUnits),Dt===!0&&ve.setGlobalState(z.clippingPlanes,O.state.camera)):O=null,M.pop(),M.length>0?U=M[M.length-1]:U=null,k!==null&&k.renderEnd()};function ms(C,q,he,le){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)he=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)O.pushLight(C),C.castShadow&&O.pushShadow(C);else if(C.isSprite){const Xe=q.isArrayCamera?bt:et;if(!C.frustumCulled||C.intersectsFrustum(Xe)){le&&_t.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pt);const Oe=Ee.update(C),Be=C.material;Be.visible&&U.push(C,Oe,Be,he,_t.z,null,q)}}else if(C.isMesh||C.isLine||C.isPoints){const Xe=q.isArrayCamera?bt:et;if(!C.frustumCulled||C.intersectsFrustum(Xe)){const Oe=Ee.update(C),Be=C.material;if(le&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),_t.copy(C.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),_t.copy(Oe.boundingSphere.center)),_t.applyMatrix4(C.matrixWorld).applyMatrix4(Pt)),Array.isArray(Be)){const Ye=Oe.groups;for(let ct=0,yt=Ye.length;ct<yt;ct++){const qe=Ye[ct],Mt=Be[qe.materialIndex];Mt&&Mt.visible&&U.push(C,Oe,Mt,he,_t.z,qe,q)}}else Be.visible&&U.push(C,Oe,Be,he,_t.z,null,q)}}}const ke=C.children;for(let Xe=0,Oe=ke.length;Xe<Oe;Xe++)ms(ke[Xe],q,he,le)}function mo(C,q,he,le){const{opaque:ae,transmissive:ke,transparent:Xe}=C;O.setupLightsView(he),Dt===!0&&ve.setGlobalState(z.clippingPlanes,he),le&&De.viewport(D.copy(le)),ae.length>0&&$r(ae,q,he),ke.length>0&&$r(ke,q,he),Xe.length>0&&$r(Xe,q,he),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function ca(C,q,he,le){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[le.id]===void 0){const qe=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[le.id]=new Xi(1,1,{generateMipmaps:!0,type:qe?Yi:li,minFilter:zr,samples:Math.max(4,It.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}const ke=O.state.transmissionRenderTarget[le.id],Xe=le.viewport||D;ke.setSize(Xe.z*z.transmissionResolutionScale,Xe.w*z.transmissionResolutionScale);const Oe=z.getRenderTarget(),Be=z.getActiveCubeFace(),Ye=z.getActiveMipmapLevel();z.setRenderTarget(ke),z.getClearColor(J),pe=z.getClearAlpha(),pe<1&&z.setClearColor(16777215,.5),z.clear(),Kt&&V.render(he);const ct=z.toneMapping;z.toneMapping=hr;const yt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),O.setupLightsView(le),Dt===!0&&ve.setGlobalState(z.clippingPlanes,le),$r(C,he,le),tt.updateMultisampleRenderTarget(ke),tt.updateRenderTargetMipmap(ke),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Mt=0,en=q.length;Mt<en;Mt++){const Wt=q[Mt],{object:zt,geometry:un,material:Ke,group:_n}=Wt;if(Ke.side===Ci&&zt.layers.test(le.layers)){const rt=Ke.side;Ke.side=ei,Ke.needsUpdate=!0,ua(zt,he,le,un,Ke,_n),Ke.side=rt,Ke.needsUpdate=!0,qe=!0}}qe===!0&&(tt.updateMultisampleRenderTarget(ke),tt.updateRenderTargetMipmap(ke))}z.setRenderTarget(Oe,Be,Ye),z.setClearColor(J,pe),yt!==void 0&&(le.viewport=yt),z.toneMapping=ct}function $r(C,q,he){const le=q.isScene===!0?q.overrideMaterial:null;for(let ae=0,ke=C.length;ae<ke;ae++){const Xe=C[ae],{object:Oe,geometry:Be,group:Ye}=Xe;let ct=Xe.material;ct.allowOverride===!0&&le!==null&&(ct=le),Oe.layers.test(he.layers)&&ua(Oe,q,he,Be,ct,Ye)}}function ua(C,q,he,le,ae,ke){k!==null&&ae.isNodeMaterial&&k.setObject(C,ae),C.onBeforeRender(z,q,he,le,ae,ke),C.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ae.onBeforeRender(z,q,he,le,C,ke),ae.transparent===!0&&ae.side===Ci&&ae.forceSinglePass===!1?(ae.side=ei,ae.needsUpdate=!0,z.renderBufferDirect(he,q,le,ae,C,ke),ae.side=hs,ae.needsUpdate=!0,z.renderBufferDirect(he,q,le,ae,C,ke),ae.side=Ci):z.renderBufferDirect(he,q,le,ae,C,ke),C.onAfterRender(z,q,he,le,ae,ke)}function da(C){let q=0;for(const he of C)he.texture!==null&&q++;return q}function Yr(C,q,he){q.isScene!==!0&&(q=Gt);const le=it.get(C),ae=O.state.lights,ke=O.state.shadowsArray,Xe=ae.state.version,Oe=ye.getParameters(C,ae.state,ke,q,he,O.state.lightProbeGridArray),Be=ye.getProgramCacheKey(Oe);let Ye=le.programs;le.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?q.environment:null,le.fog=q.fog;const ct=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;le.envMap=F.get(C.envMap||le.environment,ct),le.envMapRotation=le.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,Ye===void 0&&(C.addEventListener("dispose",pt),Ye=new Map,le.programs=Ye,le.programVariants=new Map);let yt=Ye.get(Be);if(yt!==void 0){if(le.currentProgram===yt&&le.lightsStateVersion===Xe)return go(C,Oe),yt}else Oe.uniforms=ye.getUniforms(C),k!==null&&C.isNodeMaterial&&k.build(C,he,Oe),C.onBeforeCompile(Oe,z),yt=ye.acquireProgram(Oe,Be),Ye.set(Be,yt),le.uniforms=Oe.uniforms;const qe=le.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qe.clippingPlanes=ve.uniform),go(C,Oe),le.needsLights=gs(C),le.lightsStateVersion=Xe,le.needsLights&&(qe.ambientLightColor.value=ae.state.ambient,qe.lightProbe.value=ae.state.probe,qe.sunLights.value=ae.state.sun,qe.sunLightShadows.value=ae.state.sunShadow,qe.directionalLights.value=ae.state.directional,qe.directionalLightShadows.value=ae.state.directionalShadow,qe.spotLights.value=ae.state.spot,qe.spotLightShadows.value=ae.state.spotShadow,qe.rectAreaLights.value=ae.state.rectArea,qe.ltc_1.value=ae.state.rectAreaLTC1,qe.ltc_2.value=ae.state.rectAreaLTC2,qe.pointLights.value=ae.state.point,qe.pointLightShadows.value=ae.state.pointShadow,qe.hemisphereLights.value=ae.state.hemi,qe.sunShadowMatrix.value=ae.state.sunShadowMatrix,qe.sunShadowCascade.value=ae.state.sunShadowCascade,qe.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,qe.spotLightMatrix.value=ae.state.spotLightMatrix,qe.spotLightMap.value=ae.state.spotLightMap,qe.pointShadowMatrix.value=ae.state.pointShadowMatrix),le.numLightProbeGrids=da(O.state.lightProbeGridArray),le.currentProgram=yt,le.uniformsList=null,yt}function uc(C,q,he,le,ae){const ke=it.get(C),Xe=ke.currentProgram.id+","+le+","+ae;let Oe=ke.programVariants.get(Xe);return Oe===void 0?(Oe=Yr(C,q,he),ke.programVariants.set(Xe,Oe)):(ke.currentProgram=Oe,ke.uniformsList=null,ke.outputColorSpace=le,ke.toneMapping=ae),Oe}function Qt(C){if(C.uniformsList===null){const q=C.currentProgram.getUniforms();C.uniformsList=Kl.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function go(C,q){const he=it.get(C);he.outputColorSpace=q.outputColorSpace,he.batching=q.batching,he.batchingColor=q.batchingColor,he.instancing=q.instancing,he.instancingColor=q.instancingColor,he.instancingMorph=q.instancingMorph,he.skinning=q.skinning,he.morphTargets=q.morphTargets,he.morphNormals=q.morphNormals,he.morphColors=q.morphColors,he.morphTargetsCount=q.morphTargetsCount,he.numClippingPlanes=q.numClippingPlanes,he.numIntersection=q.numClipIntersection,he.vertexAlphas=q.vertexAlphas,he.vertexTangents=q.vertexTangents,he.toneMapping=q.toneMapping}function ha(C,q,he,le,ae){q.isScene!==!0&&(q=Gt),tt.resetTextureUnits();const ke=q.fog,Xe=le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial?q.environment:null,Oe=j===null?z.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ct.workingColorSpace,Be=le.isMeshStandardMaterial||le.isMeshLambertMaterial&&!le.envMap||le.isMeshPhongMaterial&&!le.envMap,Ye=F.get(le.envMap||Xe,Be),ct=le.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,yt=!!he.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),qe=!!he.morphAttributes.position,Mt=!!he.morphAttributes.normal,en=!!he.morphAttributes.color;let Wt=hr;le.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Wt=z.toneMapping);const zt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,un=zt!==void 0?zt.length:0,Ke=it.get(le),_n=O.state.lights;if(Dt===!0&&(qt===!0||C!==B)){const Ut=C===B&&le.id===X;ve.setState(le,C,Ut)}let rt=!1,Ui=!1;le.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==_n.state.version||ae.isBatchedMesh&&Ke.batching===!1||!ae.isBatchedMesh&&Ke.batching===!0||ae.isBatchedMesh&&Ke.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Ke.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Ke.instancing===!1||!ae.isInstancedMesh&&Ke.instancing===!0||ae.isSkinnedMesh&&Ke.skinning===!1||!ae.isSkinnedMesh&&Ke.skinning===!0||ae.isInstancedMesh&&Ke.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ke.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ke.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ke.instancingMorph===!1&&ae.morphTexture!==null||Ke.envMap!==Ye||le.fog===!0&&Ke.fog!==ke||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==ve.numPlanes||Ke.numIntersection!==ve.numIntersection)||Ke.vertexAlphas!==ct||Ke.vertexTangents!==yt||Ke.morphTargets!==qe||Ke.morphNormals!==Mt||Ke.morphColors!==en||Ke.morphTargetsCount!==un||Ke.numLightProbeGrids!==da(O.state.lightProbeGridArray)?rt=!0:(Ke.outputColorSpace!==Oe||Ke.toneMapping!==Wt)&&(Ui=!0):(rt=!0,Ke.__version=le.version);let xn=Ke.currentProgram;(rt===!0||Ui===!0)&&(xn=Ui===!0?uc(le,q,ae,Oe,Wt):Yr(le,q,ae),k&&le.isNodeMaterial&&k.onUpdateProgram(le,xn,Ke));let pr=!1,xi=!1,Fi=!1;const At=xn.getUniforms(),hn=Ke.uniforms;if(De.useProgram(xn.program)&&(pr=!0,xi=!0,Fi=!0),le.id!==X&&(X=le.id,xi=!0),pr||B!==C){De.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),At.setValue(Q,"projectionMatrix",C.projectionMatrix),At.setValue(Q,"viewMatrix",C.matrixWorldInverse);const $t=At.map.cameraPosition;$t!==void 0&&$t.setValue(Q,ht.setFromMatrixPosition(C.matrixWorld)),It.logarithmicDepthBuffer&&At.setValue(Q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&At.setValue(Q,"isOrthographic",C.isOrthographicCamera===!0),B!==C&&(B=C,xi=!0,Fi=!0)}if(Ke.needsLights&&(_n.state.sunShadowMap.length>0&&At.setValue(Q,"sunShadowMap",_n.state.sunShadowMap,tt),_n.state.directionalShadowMap.length>0&&At.setValue(Q,"directionalShadowMap",_n.state.directionalShadowMap,tt),_n.state.spotShadowMap.length>0&&At.setValue(Q,"spotShadowMap",_n.state.spotShadowMap,tt),_n.state.pointShadowMap.length>0&&At.setValue(Q,"pointShadowMap",_n.state.pointShadowMap,tt)),ae.isSkinnedMesh){At.setOptional(Q,ae,"bindMatrix"),At.setOptional(Q,ae,"bindMatrixInverse");const Ut=ae.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),At.setValue(Q,"boneTexture",Ut.boneTexture,tt))}ae.isBatchedMesh&&(At.setOptional(Q,ae,"batchingTexture"),At.setValue(Q,"batchingTexture",ae._matricesTexture,tt),At.setOptional(Q,ae,"batchingIdTexture"),At.setValue(Q,"batchingIdTexture",ae._indirectTexture,tt),At.setOptional(Q,ae,"batchingColorTexture"),ae._colorsTexture!==null&&At.setValue(Q,"batchingColorTexture",ae._colorsTexture,tt));const Un=he.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&$.update(ae,he,xn),(xi||Ke.receiveShadow!==ae.receiveShadow)&&(Ke.receiveShadow=ae.receiveShadow,At.setValue(Q,"receiveShadow",ae.receiveShadow)),(le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial)&&le.envMap===null&&q.environment!==null&&(hn.envMapIntensity.value=q.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=Vw()),xi){if(At.setValue(Q,"toneMappingExposure",z.toneMappingExposure),Ke.needsLights&&_o(hn,Fi),ke&&le.fog===!0&&Pe.refreshFogUniforms(hn,ke),Pe.refreshMaterialUniforms(hn,le,_e,Fe,O.state.transmissionRenderTarget[C.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){const Ut=L;let $t=0;for(const bn of O.state.lightProbeGridArray)bn.texture!==null&&(Ut.textures[$t]=bn.texture,Ut.min[$t]=bn.boundingBox.min,Ut.max[$t]=bn.boundingBox.max,Ut.resolution[$t]=bn.resolution,$t++);for(const bn in Ut)Ut[bn].length=$t;hn.probesSH.value=Ut.textures,hn.probesMin.value=Ut.min,hn.probesMax.value=Ut.max,hn.probesResolution.value=Ut.resolution}Kl.upload(Q,Qt(Ke),hn,tt)}if(le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Kl.upload(Q,Qt(Ke),hn,tt),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&At.setValue(Q,"center",ae.center),At.setValue(Q,"modelViewMatrix",ae.modelViewMatrix),At.setValue(Q,"normalMatrix",ae.normalMatrix),At.setValue(Q,"modelMatrix",ae.matrixWorld),le.uniformsGroups!==void 0){const Ut=le.uniformsGroups;for(let $t=0,bn=Ut.length;$t<bn;$t++){const mr=Ut[$t];Re.update(mr,xn),Re.bind(mr,xn)}}return xn}function _o(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.sunLights.needsUpdate=q,C.sunLightShadows.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function gs(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(C,q,he){const le=it.get(C);le.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),it.get(C.texture).__webglTexture=q,it.get(C.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:he,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){const he=it.get(C);he.__webglFramebuffer=q,he.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,he=0){j=C,ue=q,G=he;let le=null,ae=!1,ke=!1;if(C){const Oe=it.get(C);if(Oe.__useDefaultFramebuffer!==void 0){De.bindFramebuffer(Q.FRAMEBUFFER,Oe.__webglFramebuffer),D.copy(C.viewport),re.copy(C.scissor),Ae=C.scissorTest,De.viewport(D),De.scissor(re),De.setScissorTest(Ae),X=-1;return}else if(Oe.__webglFramebuffer===void 0)tt.setupRenderTarget(C);else if(Oe.__hasExternalTextures)tt.rebindTextures(C,it.get(C.texture).__webglTexture,it.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ct=C.depthTexture;if(Oe.__boundDepthTexture!==ct){if(ct!==null&&it.has(ct)&&(C.width!==ct.image.width||C.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(C)}}const Be=C.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ke=!0);const Ye=it.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[q])?le=Ye[q][he]:le=Ye[q],ae=!0):C.samples>0&&tt.useMultisampledRTT(C)===!1?le=it.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?le=Ye[he]:le=Ye,D.copy(C.viewport),re.copy(C.scissor),Ae=C.scissorTest}else D.copy(ze).multiplyScalar(_e).floor(),re.copy(gt).multiplyScalar(_e).floor(),Ae=Qe;if(he!==0&&(le=se),De.bindFramebuffer(Q.FRAMEBUFFER,le)&&De.drawBuffers(C,le),De.viewport(D),De.scissor(re),De.setScissorTest(Ae),ae){const Oe=it.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+q,Oe.__webglTexture,he)}else if(ke){const Oe=q;for(let Be=0;Be<C.textures.length;Be++){const Ye=it.get(C.textures[Be]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Be,Ye.__webglTexture,he,Oe)}}else if(C!==null&&he!==0){const Oe=it.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Oe.__webglTexture,he)}X=-1};function xo(C){const q=it.get(C);return(q.__readFormat!==C.format||q.__readType!==C.type)&&(q.__readFormat=C.format,q.__readType=C.type,q.__formatReadable=It.textureFormatReadable(C.format),q.__typeReadable=It.textureTypeReadable(C.type)),q}this.readRenderTargetPixels=function(C,q,he,le,ae,ke,Xe,Oe=0){if(!(C&&C.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=it.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe],Array.isArray(Be)&&(Be=Be[0])),Be){De.bindFramebuffer(Q.FRAMEBUFFER,Be);try{const Ye=C.textures[Oe],ct=Ye.format,yt=Ye.type;C.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Oe);const qe=xo(Ye);if(qe.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-le&&he>=0&&he<=C.height-ae&&Q.readPixels(q,he,le,ae,te.convert(ct),te.convert(yt),ke)}finally{const Ye=j!==null?it.get(j).__webglFramebuffer:null;De.bindFramebuffer(Q.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(C,q,he,le,ae,ke,Xe,Oe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=it.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe],Array.isArray(Be)&&(Be=Be[0])),Be)if(q>=0&&q<=C.width-le&&he>=0&&he<=C.height-ae){De.bindFramebuffer(Q.FRAMEBUFFER,Be);const Ye=C.textures[Oe],ct=Ye.format,yt=Ye.type;C.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Oe);const qe=xo(Ye);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Mt=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Mt),Q.bufferData(Q.PIXEL_PACK_BUFFER,ke.byteLength,Q.STREAM_READ),Q.readPixels(q,he,le,ae,te.convert(ct),te.convert(yt),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);const en=j!==null?it.get(j).__webglFramebuffer:null;De.bindFramebuffer(Q.FRAMEBUFFER,en);const Wt=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await rv(Q,Wt,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Mt),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,ke),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(Mt),Q.deleteSync(Wt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,he=0){const le=Math.pow(2,-he),ae=Math.floor(C.image.width*le),ke=Math.floor(C.image.height*le),Xe=q!==null?q.x:0,Oe=q!==null?q.y:0;tt.setTexture2D(C,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,he,0,0,Xe,Oe,ae,ke),De.unbindTexture()},this.copyTextureToTexture=function(C,q,he=null,le=null,ae=0,ke=0){let Xe,Oe,Be,Ye,ct,yt,qe,Mt,en;const Wt=C.isCompressedTexture?C.mipmaps[ke]:C.image;if(he!==null)Xe=he.max.x-he.min.x,Oe=he.max.y-he.min.y,Be=he.isBox3?he.max.z-he.min.z:1,Ye=he.min.x,ct=he.min.y,yt=he.isBox3?he.min.z:0;else{const At=Math.pow(2,-ae);Xe=Math.floor(Wt.width*At),Oe=Math.floor(Wt.height*At),C.isDataArrayTexture?Be=Wt.depth:C.isData3DTexture?Be=Math.floor(Wt.depth*At):Be=1,Ye=0,ct=0,yt=0}le!==null?(qe=le.x,Mt=le.y,en=le.z):(qe=0,Mt=0,en=0);const zt=te.convert(q.format),un=te.convert(q.type);let Ke;q.isData3DTexture?(tt.setTexture3D(q,0),Ke=Q.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(tt.setTexture2DArray(q,0),Ke=Q.TEXTURE_2D_ARRAY):(tt.setTexture2D(q,0),Ke=Q.TEXTURE_2D),De.activeTexture(Q.TEXTURE0),De.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,q.flipY),De.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),De.pixelStorei(Q.UNPACK_ALIGNMENT,q.unpackAlignment);const _n=De.getParameter(Q.UNPACK_ROW_LENGTH),rt=De.getParameter(Q.UNPACK_IMAGE_HEIGHT),Ui=De.getParameter(Q.UNPACK_SKIP_PIXELS),xn=De.getParameter(Q.UNPACK_SKIP_ROWS),pr=De.getParameter(Q.UNPACK_SKIP_IMAGES);De.pixelStorei(Q.UNPACK_ROW_LENGTH,Wt.width),De.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Wt.height),De.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ye),De.pixelStorei(Q.UNPACK_SKIP_ROWS,ct),De.pixelStorei(Q.UNPACK_SKIP_IMAGES,yt);const xi=C.isDataArrayTexture||C.isData3DTexture,Fi=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){const At=it.get(C),hn=it.get(q),Un=it.get(At.__renderTarget),Ut=it.get(hn.__renderTarget);De.bindFramebuffer(Q.READ_FRAMEBUFFER,Un.__webglFramebuffer),De.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let $t=0;$t<Be;$t++)xi&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,it.get(C).__webglTexture,ae,yt+$t),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,it.get(q).__webglTexture,ke,en+$t)),Q.blitFramebuffer(Ye,ct,Ye+Xe,ct+Oe,qe,Mt,qe+Xe,Mt+Oe,Q.DEPTH_BUFFER_BIT,Q.NEAREST);De.bindFramebuffer(Q.READ_FRAMEBUFFER,null),De.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(ae!==0||C.isRenderTargetTexture||it.has(C)){const At=it.get(C),hn=it.get(q);De.bindFramebuffer(Q.READ_FRAMEBUFFER,W),De.bindFramebuffer(Q.DRAW_FRAMEBUFFER,ne);for(let Un=0;Un<Be;Un++)xi?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,At.__webglTexture,ae,yt+Un):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,At.__webglTexture,ae),Fi?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,hn.__webglTexture,ke,en+Un):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,hn.__webglTexture,ke),ae!==0?Q.blitFramebuffer(Ye,ct,Ye+Xe,ct+Oe,qe,Mt,qe+Xe,Mt+Oe,Q.COLOR_BUFFER_BIT,Q.NEAREST):Fi?Q.copyTexSubImage3D(Ke,ke,qe,Mt,en+Un,Ye,ct,Xe,Oe):Q.copyTexSubImage2D(Ke,ke,qe,Mt,Ye,ct,Xe,Oe);De.bindFramebuffer(Q.READ_FRAMEBUFFER,null),De.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Fi?C.isDataTexture||C.isData3DTexture?Q.texSubImage3D(Ke,ke,qe,Mt,en,Xe,Oe,Be,zt,un,Wt.data):q.isCompressedArrayTexture?Q.compressedTexSubImage3D(Ke,ke,qe,Mt,en,Xe,Oe,Be,zt,Wt.data):Q.texSubImage3D(Ke,ke,qe,Mt,en,Xe,Oe,Be,zt,un,Wt):C.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,ke,qe,Mt,Xe,Oe,zt,un,Wt.data):C.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,ke,qe,Mt,Wt.width,Wt.height,zt,Wt.data):Q.texSubImage2D(Q.TEXTURE_2D,ke,qe,Mt,Xe,Oe,zt,un,Wt);De.pixelStorei(Q.UNPACK_ROW_LENGTH,_n),De.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,rt),De.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ui),De.pixelStorei(Q.UNPACK_SKIP_ROWS,xn),De.pixelStorei(Q.UNPACK_SKIP_IMAGES,pr),ke===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Q.generateMipmap(Ke),De.unbindTexture()},this.initRenderTarget=function(C){it.get(C).__webglFramebuffer===void 0&&tt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?tt.setTextureCube(C,0):C.isData3DTexture?tt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?tt.setTexture2DArray(C,0):tt.setTexture2D(C,0),De.unbindTexture()},this.resetState=function(){ue=0,G=0,j=null,De.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}const hg={type:"change"},Lh={type:"start"},f0={type:"end"},Gl=new bh,fg=new ur,jw=Math.cos(70*uv.DEG2RAD),Sn=new de,Jn=2*Math.PI,Ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yd=1e-6;class Xw extends Kv{constructor(e,t=null){super(e,t),this.state=Ht.NONE,this.target=new de,this.cursor=new de,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ea.ROTATE,MIDDLE:ea.DOLLY,RIGHT:ea.PAN},this.touches={ONE:Qs.ROTATE,TWO:Qs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new de,this._lastQuaternion=new Vr,this._lastTargetPosition=new de,this._quat=new Vr().setFromUnitVectors(e.up,new de(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vm,this._sphericalDelta=new Vm,this._scale=1,this._panOffset=new de,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new de,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Yw.bind(this),this._onPointerDown=$w.bind(this),this._onPointerUp=qw.bind(this),this._onContextMenu=nT.bind(this),this._onMouseWheel=Jw.bind(this),this._onKeyDown=Qw.bind(this),this._onTouchStart=eT.bind(this),this._onTouchMove=tT.bind(this),this._onMouseDown=Kw.bind(this),this._onMouseMove=Zw.bind(this),this._interceptControlDown=iT.bind(this),this._interceptControlUp=rT.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ht.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(hg),this.update(),this.state=Ht.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Sn.copy(t).sub(this.target),Sn.applyQuaternion(this._quat),this._spherical.setFromVector3(Sn),this.autoRotate&&this.state===Ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Jn:r>Math.PI&&(r-=Jn),o<-Math.PI?o+=Jn:o>Math.PI&&(o-=Jn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=c!=this._spherical.radius}if(Sn.setFromSpherical(this._spherical),Sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){const d=Sn.length();c=this._clampDistance(d*this._scale);const m=d-c;this.object.position.addScaledVector(this._dollyDirection,m),this.object.updateMatrixWorld(),l=!!m}else if(this.object.isOrthographicCamera){const d=new de(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const m=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=m!==this.object.zoom;const p=new de(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),c=Sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Gl.origin.copy(this.object.position),Gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Gl.direction))<jw?this.object.lookAt(this.target):(fg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Gl.intersectPlane(fg,this.target))))}else if(this.object.isOrthographicCamera){const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>yd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yd||this._lastTargetPosition.distanceToSquared(this.target)>yd?(this.dispatchEvent(hg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jn/60*this.autoRotateSpeed*e:Jn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Sn.setFromMatrixColumn(t,0),Sn.multiplyScalar(-e),this._panOffset.add(Sn)}_panUp(e,t){this.screenSpacePanning===!0?Sn.setFromMatrixColumn(t,1):(Sn.setFromMatrixColumn(t,0),Sn.crossVectors(this.object.up,Sn)),Sn.multiplyScalar(e),this._panOffset.add(Sn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;Sn.copy(o).sub(this.target);let l=Sn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,c=r.width,d=r.height;this._mouse.x=o/c*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const c=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(c,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new dt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function $w(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Yw(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function qw(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(f0),this.state=Ht.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Kw(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ea.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Ht.DOLLY;break;case ea.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ht.ROTATE}break;case ea.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ht.PAN}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(Lh)}function Zw(s){switch(this.state){case Ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Jw(s){this.enabled===!1||this.enableZoom===!1||this.state!==Ht.NONE||(s.preventDefault(),this.dispatchEvent(Lh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(f0))}function Qw(s){this.enabled!==!1&&this._handleKeyDown(s)}function eT(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Qs.ROTATE:if(this.enableRotate===!1){this.state=Ht.NONE;break}this._handleTouchStartRotate(s),this.state=Ht.TOUCH_ROTATE;break;case Qs.PAN:if(this.enablePan===!1){this.state=Ht.NONE;break}this._handleTouchStartPan(s),this.state=Ht.TOUCH_PAN;break;default:this.state=Ht.NONE}break;case 2:switch(this.touches.TWO){case Qs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Ht.TOUCH_DOLLY_PAN;break;case Qs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Ht.TOUCH_DOLLY_ROTATE;break;default:this.state=Ht.NONE}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(Lh)}function tT(s){switch(this._trackPointer(s),this.state){case Ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Ht.NONE}}function nT(s){this.enabled!==!1&&s.preventDefault()}function iT(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function rT(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sT(s,e,t){const o=document.createElement("canvas");o.width=256,o.height=256;const l=o.getContext("2d");l.fillStyle=e,l.fillRect(0,0,256,256),l.strokeStyle=t==="#2A1F16"?"rgba(42,31,22,0.18)":"rgba(255,255,255,0.28)",l.lineWidth=6,l.beginPath(),l.arc(256/2,256/2,256*.42,0,Math.PI*2),l.stroke(),l.fillStyle=t,l.font="700 84px 'DM Sans', 'Segoe UI', sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText(String(s),256/2,256/2+4);const c=new Iv(o);return c.colorSpace=oi,c.anisotropy=4,c}function aT(s,e,t,r){const o=[];for(const S of s)for(const y of S.members)o.push({kind:"guest",side:S.side,elderly:y.elderly,wheelchair:y.wheelchair}),y.wheelchair&&o.push({kind:"clear"},{kind:"clear"});for(;o.length<e;)o.push({kind:"empty"});const l=o.slice(0,e),c=1.24;if(!r)return l.map((S,y)=>{const E=-Math.PI/2+y*2*Math.PI/e;return{...S,angle:E,x:t.x+c*Math.cos(E),z:t.y+c*Math.sin(E)}});const d=Math.atan2(r.cy-t.y,r.cx-t.x),m=e<=6?1.85:e<=8?1.55:1.26,p=Math.PI*2-m,v=d+m/2;return l.map((S,y)=>{const E=e===1?.5:y/(e-1),w=v+E*p;return{...S,angle:w,x:t.x+c*Math.cos(w),z:t.y+c*Math.sin(w)}})}function pg(s,e,t){const r=e/2,o=t/2,l=Math.max(e,t);return s==="front"?{pos:[r,7.2,t+l*.22],target:[r,1.8,3]}:s==="top"?{pos:[r,l*1.05,o+.01],target:[r,0,o]}:s==="side"?{pos:[-l*.28,l*.28,o+2],target:[r,1.2,o-1]}:{pos:[r+e*.24,l*.72,t+l*.6],target:[r,.2,o]}}function oT({wedding:s,tableUnits:e,selected:t,onSelect:r}){const{theme:o}=Li(),l=o.palette3d,c=je.useRef(null),d=je.useRef(null),m=je.useRef(null),p=je.useRef(null),v=je.useRef(s.tables);v.current=s.tables;const S=je.useRef(r);S.current=r;const[y,E]=je.useState("overview"),[w,b]=je.useState(!1),x=s.hall.width,_=s.hall.height,T=I=>{if(E(I),!d.current||!m.current)return;const L=pg(I,x,_);d.current.position.set(...L.pos),m.current.target.set(...L.target),m.current.update()};return je.useEffect(()=>{const I=c.current;if(!I)return;let L;try{L=new Ww({antialias:!0,alpha:!1})}catch{b(!0);return}const U=I.clientWidth||800,O=I.clientHeight||540;L.setSize(U,O),L.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),L.shadowMap.enabled=!0,L.shadowMap.type=Eg,L.toneMapping=ph,L.toneMappingExposure=1.08,I.innerHTML="",I.appendChild(L.domElement);const M=new wv;M.background=new Rt(l.bg),M.fog=new wh(l.bg,Math.max(x,_)*1.45,Math.max(x,_)*3.1);const P=new gi(42,U/O,.2,400),Y=pg("overview",x,_);P.position.set(...Y.pos),d.current=P;const z=new Xw(P,L.domElement);z.enableDamping=!0,z.dampingFactor=.08,z.maxPolarAngle=Math.PI/2-.08,z.minDistance=8,z.maxDistance=Math.max(x,_)*2.2,z.target.set(...Y.target),z.update(),m.current=z;const Z=[],k=$=>(Z.push($),$);M.add(new $v("#fff6e8",.62)),M.add(new Gv("#fffaf0","#d8c4a6",.68));const se=new Xv("#fff1d6",1.15);se.position.set(x*.85,Math.max(x,_)*.9,_*.55),se.castShadow=!0,se.shadow.mapSize.set(2048,2048);const W=Math.max(x,_)*.72;se.shadow.camera.left=-W,se.shadow.camera.right=W,se.shadow.camera.top=W,se.shadow.camera.bottom=-W,se.shadow.camera.near=2,se.shadow.camera.far=Math.max(x,_)*2.8,se.shadow.bias=-5e-4,M.add(se);const ne=new ut(k(new aa(x+60,_+60)),k(new wt({color:l.outerFloor,roughness:.95})));ne.rotation.x=-Math.PI/2,ne.position.set(x/2,-.06,_/2),ne.receiveShadow=!0,M.add(ne);const ue=new ut(k(new Ot(x,.16,_)),k(new wt({color:l.hallFloor,roughness:.72,metalness:.02})));ue.position.set(x/2,-.08,_/2),ue.receiveShadow=!0,M.add(ue);const G=k(new wt({color:l.wall,roughness:.85})),j=1.65,X=.28,B=($,ee,N,te)=>{const me=new ut(k(new Ot(N,j,te)),G);me.position.set($,j/2,ee),me.castShadow=!0,me.receiveShadow=!0,M.add(me)};B(x/2,-X/2,x+X*2,X),B(-X/2,_/2,X,_),B(x+X/2,_/2,X,_);const D=s.main_entrance;if(D){const $=(D.width||3.4)/2,ee=Math.max(.5,D.x-$),N=Math.max(.5,x-(D.x+$));B(ee/2,_+X/2,ee,X),B(x-N/2,_+X/2,N,X);const te=k(new wt({color:l.arch,roughness:.5})),me=k(new Ot(.45,3.2,.55)),Re=new ut(me,te);Re.position.set(D.x-$,1.6,_+.14);const Ge=new ut(me,te);Ge.position.set(D.x+$,1.6,_+.14);const Se=new ut(k(new Ot(D.width+.9,.5,.6)),te);Se.position.set(D.x,3.2,_+.14),Re.castShadow=Ge.castShadow=Se.castShadow=!0,M.add(Re,Ge,Se)}else B(x/2,_+X/2,x+X*2,X);const re=k(new wt({color:"#5e90b5",roughness:.4,metalness:.25,transparent:!0,opacity:.55}));for(const $ of s.open_sides??[]){const[ee,N]=$.start,[te,me]=$.end,Re=Math.hypot(te-ee,me-N),Ge=new ut(k(new Ot(Re,.55,.12)),re);Ge.position.set((ee+te)/2,.4,(N+me)/2),Ge.rotation.y=-Math.atan2(me-N,te-ee),M.add(Ge)}const Ae=k(new wt({color:"#25704c",emissive:"#1b563a",emissiveIntensity:.35,roughness:.4}));for(const $ of s.emergency_exits??[]){const ee=new ut(k(new Ot(.18,.55,1.6)),Ae);ee.position.set($.x===0?-.18:x+.18,2,$.y),M.add(ee)}for(const $ of s.walkways??[]){const ee=$.id==="W-main",N=new ut(k(new aa($.w,$.h)),k(new wt({color:ee?l.runner:"#efe3cd",roughness:.92,transparent:!0,opacity:ee?.42:.35})));N.rotation.x=-Math.PI/2,N.position.set($.x+$.w/2,ee?.02:.012,$.y+$.h/2),N.receiveShadow=!0,M.add(N)}for(const $ of s.features??[])if($.type==="dance_floor"){const ee=new ut(k(new Ot($.width,.08,$.height)),k(new wt({color:"#d4ba92",roughness:.42,metalness:.08})));ee.position.set($.x+$.width/2,.04,$.y+$.height/2),ee.receiveShadow=!0,M.add(ee)}const J=s.stage,pe=s.mandap;if(J){const ee=new ut(k(new Ot(J.w,.65,J.h)),k(new wt({color:l.stage,roughness:.65})));ee.position.set(J.x+J.w/2,.65/2,J.y+J.h/2),ee.castShadow=!0,ee.receiveShadow=!0,M.add(ee);const N=new ut(k(new Ot(J.w+.14,.08,J.h+.14)),k(new wt({color:l.trim,roughness:.35,metalness:.55})));N.position.set(J.x+J.w/2,.65,J.y+J.h/2),M.add(N);for(const te of[J.steps_left,J.steps_right].filter(Boolean)){const me=new ut(k(new Ot(te.w,.325,te.h)),k(new wt({color:"#ecd9cf",roughness:.72})));me.position.set(te.x+te.w/2,.65*.25,te.y+te.h/2),me.receiveShadow=!0,M.add(me)}if(J.ramp){const te=k(new wt({color:"#d4e6f2",roughness:.7})),me=new ut(k(new Ot(J.ramp.w,.14,J.ramp.h)),te);me.position.set(J.ramp.x+J.ramp.w/2,.65/2-.04,J.ramp.y+J.ramp.h/2),me.rotation.z=Math.atan2(.65,J.ramp.w),me.receiveShadow=!0,M.add(me)}}if(J&&pe)if(o.isWedding){const ee=k(new wt({color:"#dca032",roughness:.3,metalness:.65})),N=3.8,te=k(new Br(.14,.2,N,16)),me=k(new Ot(.5,.22,.5)),Re=[[pe.x+.15,pe.y+.15],[pe.x+pe.w-.15,pe.y+.15],[pe.x+.15,pe.y+pe.h-.15],[pe.x+pe.w-.15,pe.y+pe.h-.15]];for(const[Nt,cn]of Re){const gn=new ut(me,ee);gn.position.set(Nt,.65+.11,cn),gn.castShadow=!0,M.add(gn);const vt=new ut(te,ee);vt.position.set(Nt,.65+N/2,cn),vt.castShadow=!0,M.add(vt)}const Ge=k(new wt({color:l.canopy,roughness:.62,transparent:!0,opacity:.92})),Se=new ut(k(new Ot(pe.w+.35,.26,pe.h+.35)),Ge);Se.position.set(pe.cx,.65+N+.1,pe.cy),Se.castShadow=!0,M.add(Se);const Ve=new ut(k(new io(pe.w*.52,1.3,4)),k(new wt({color:l.crest,roughness:.55})));Ve.position.set(pe.cx,.65+N+.85,pe.cy),Ve.rotation.y=Math.PI/4,Ve.castShadow=!0,M.add(Ve);const Ze=new ut(k(new Ot(1.05,.3,1.05)),k(new wt({color:"#b65a34",roughness:.8})));Ze.position.set(pe.cx,.65+.15,pe.cy),M.add(Ze);const Le=new ut(k(new io(.24,.55,8)),k(new wt({color:"#ff7e29",emissive:"#ff5500",emissiveIntensity:1.5,roughness:.2})));Le.position.set(pe.cx,.65+.5,pe.cy),M.add(Le);const pt=new Wv("#ff9a3c",2.2,14);pt.position.set(pe.cx,.65+1.8,pe.cy),M.add(pt)}else if(o.id==="corporate"){const ee=new ut(k(new Ot(J.w-3.6,2.8,.22)),k(new wt({color:"#ffffff",roughness:.35})));ee.position.set(pe.cx,.65+1.65,J.y+.45),ee.castShadow=!0,M.add(ee);const N=new ut(k(new Ot(J.w-3.3,3,.14)),k(new wt({color:l.crest,roughness:.45})));N.position.set(pe.cx,.65+1.65,J.y+.36),M.add(N);const te=new ut(k(new Ot(1.1,1.1,.65)),k(new wt({color:l.crest,roughness:.4})));te.position.set(pe.cx,.65+.55,pe.cy+.65),te.castShadow=!0,M.add(te)}else if(o.id==="concert"){const ee=k(new wt({color:"#2d1f33",roughness:.6,metalness:.25})),N=k(new Ot(1.2,2.8,1.1));for(const me of[J.x+1.1,J.x+J.w-1.1]){const Re=new ut(N,ee);Re.position.set(me,.65+1.4,J.y+J.h*.42),Re.castShadow=!0,M.add(Re)}const te=new ut(k(new Ot(J.w-4.2,3,.22)),k(new wt({color:l.canopy,roughness:.55})));te.position.set(pe.cx,.65+1.5,J.y+.4),te.castShadow=!0,M.add(te)}else{const ee=new ut(k(new Ot(5.2,.82,1.3)),k(new wt({color:"#fcfefb",roughness:.62})));ee.position.set(pe.cx,.65+.41,pe.cy),ee.castShadow=!0,M.add(ee);const N=new ut(k(new Ot(5.26,.05,.55)),k(new wt({color:l.crest,roughness:.5})));N.position.set(pe.cx,.65+.83,pe.cy),M.add(N)}for(const $ of s.buffets??[]){const ee=new ut(k(new Ot($.w,.95,$.h)),k(new wt({color:l.buffet,roughness:.72})));ee.position.set($.x+$.w/2,.475,$.y+$.h/2),ee.castShadow=!0,ee.receiveShadow=!0,M.add(ee);const N=new ut(k(new Ot($.w+.12,.08,$.h+.12)),k(new wt({color:"#f8f4ec",roughness:.45})));N.position.set($.x+$.w/2,.97,$.y+$.h/2),N.receiveShadow=!0,M.add(N);const te=$.station_count||4,me=k(new wt({color:"#d6a43e",metalness:.7,roughness:.28})),Re=k(new Ot(.95,.26,.65));for(let Ge=0;Ge<te;Ge++){const Se=$.x+$.w*(Ge+.5)/te,Ve=new ut(Re,me);Ve.position.set(Se,1.14,$.y+$.h*.45),Ve.castShadow=!0,M.add(Ve)}}const Me=k(new wt({color:"#b67e28",metalness:.7,roughness:.35})),Fe=k(new wt({color:"#ffbf5e",emissive:"#ff8c1a",emissiveIntensity:1.3})),_e=k(new Br(.06,.12,2.2,10)),we=k(new io(.45,.22,14)),at=k(new Br(.14,.14,.35,10));for(const $ of s.heaters??[]){const ee=new ut(_e,Me);ee.position.set($.x,1.1,$.y),ee.castShadow=!0,M.add(ee);const N=new ut(at,Fe);N.position.set($.x,2,$.y),M.add(N);const te=new ut(we,Me);te.position.set($.x,2.3,$.y),M.add(te)}const ze=[],gt=k(new Ot(.32,.08,.3)),Qe=k(new Ot(.32,.46,.06)),et=k(new wt({color:"#6c5947",roughness:.75})),bt=k(new wt({color:"#efe4d2",roughness:.85})),Dt=k(new Br(.11,.16,.46,10)),qt=k(new Ch(.115,12,10)),Pt=k(new wt({color:l.sideA,roughness:.55})),ht=k(new wt({color:l.sideB,roughness:.55})),_t=k(new wt({color:"#f0d2b6",roughness:.65})),Gt=k(new Ph(.22,.035,8,16)),Kt=k(new wt({color:"#e5a324",emissive:"#b57410",emissiveIntensity:.35})),Xt=k(new Ot(.42,.36,.42)),Q=k(new wt({color:"#3b6f99",roughness:.55})),sn=k(new Br(.86,.94,.78,28)),Bt=k(new Rh(.86,28)),It=k(new nc(1.06,1.18,28)),De=k(new lh({color:"#3b6f99",side:Ci,transparent:!0,opacity:.65})),Vt=k(new nc(1.42,1.62,32)),it=k(new lh({color:l.sideA,side:Ci})),tt=new ut(Vt,it);tt.rotation.x=-Math.PI/2,tt.position.set(0,.04,0),tt.visible=!1,M.add(tt),p.current=tt;for(const $ of s.tables){const ee=Ri($.warmth),N=Or($.warmth),te=k(new wt({color:ee,roughness:.72})),me=new ut(sn,te);me.position.set($.x,.39,$.y),me.castShadow=!0,me.receiveShadow=!0,me.userData.tableId=$.id,M.add(me),ze.push(me);const Re=k(sT(Mn($.id),ee,N)),Ge=new ut(Bt,k(new wt({map:Re,roughness:.62})));if(Ge.rotation.x=-Math.PI/2,Ge.position.set($.x,.785,$.y),Ge.userData.tableId=$.id,M.add(Ge),ze.push(Ge),$.accessible){const Ze=new ut(It,De);Ze.rotation.x=-Math.PI/2,Ze.position.set($.x,.025,$.y),M.add(Ze)}const Se=e.get($.id)??[],Ve=aT(Se,$.capacity,$,pe);for(const Ze of Ve){if(Ze.kind==="clear")continue;const Le=new eo;Le.position.set(Ze.x,0,Ze.z),Le.lookAt($.x,0,$.y);const pt=new ut(gt,bt);pt.position.y=.44,pt.castShadow=!0,pt.userData.tableId=$.id,Le.add(pt),ze.push(pt);const Nt=new ut(Qe,et);if(Nt.position.set(0,.68,-.13),Nt.castShadow=!0,Nt.userData.tableId=$.id,Le.add(Nt),ze.push(Nt),Ze.kind==="guest"){const cn=o.hasSides?Ze.side==="groom"?Pt:ht:Pt;if(Ze.wheelchair){const Tn=new ut(Xt,Q);Tn.position.set(0,.52,-.02),Tn.castShadow=!0,Tn.userData.tableId=$.id,Le.add(Tn),ze.push(Tn)}const gn=new ut(Dt,cn);gn.position.set(0,.72,.02),gn.castShadow=!0,gn.userData.tableId=$.id,Le.add(gn),ze.push(gn);const vt=new ut(qt,_t);if(vt.position.set(0,1.07,.02),vt.castShadow=!0,vt.userData.tableId=$.id,Le.add(vt),ze.push(vt),Ze.elderly){const Tn=new ut(Gt,Kt);Tn.rotation.x=Math.PI/2,Tn.position.set(0,1.24,.02),Le.add(Tn)}}M.add(Le)}}const F=s.tables.find($=>$.id===t);F&&(tt.position.set(F.x,.04,F.y),tt.visible=!0);const A=new qv,oe=new dt;let Ee=null;const ye=($,ee)=>{var me;const N=L.domElement.getBoundingClientRect();oe.x=($-N.left)/N.width*2-1,oe.y=-((ee-N.top)/N.height)*2+1,A.setFromCamera(oe,P);const te=A.intersectObjects(ze,!1);te.length>0&&te[0].object.userData.tableId&&((me=S.current)==null||me.call(S,te[0].object.userData.tableId))},Pe=$=>{Ee={x:$.clientX,y:$.clientY}},Ie=$=>{Ee&&Math.hypot($.clientX-Ee.x,$.clientY-Ee.y)>8||ye($.clientX,$.clientY)};L.domElement.addEventListener("pointerdown",Pe),L.domElement.addEventListener("click",Ie);const xe=()=>{if(!I)return;const $=I.clientWidth||800,ee=I.clientHeight||540;P.aspect=$/ee,P.updateProjectionMatrix(),L.setSize($,ee)},ve=new ResizeObserver(xe);ve.observe(I);let Ne=0;const V=()=>{Ne=requestAnimationFrame(V),z.update(),L.render(M,P)};return V(),()=>{var $;cancelAnimationFrame(Ne),ve.disconnect(),L.domElement.removeEventListener("pointerdown",Pe),L.domElement.removeEventListener("click",Ie),z.dispose(),p.current=null;for(const ee of Z)($=ee.dispose)==null||$.call(ee);L.dispose()}},[s,e,x,_,l,o.isWedding,o.id,o.hasSides]),je.useEffect(()=>{const I=p.current;if(!I)return;if(!t){I.visible=!1;return}const L=v.current.find(U=>U.id===t);L?(I.position.set(L.x,.04,L.y),I.visible=!0):I.visible=!1},[t]),w?h.jsx("div",{className:"v3d-fallback",children:h.jsx("p",{children:"3D preview needs WebGL enabled in your browser. Please use the 2D floor plan view."})}):h.jsxs("div",{className:"v3d-shell",children:[h.jsx("div",{ref:c,className:"v3d-canvas"}),h.jsx("div",{className:"v3d-bar",role:"group","aria-label":"3D camera angles",children:[["overview","Overview"],["front","Front view"],["side","Side wing"],["top","Top down"]].map(([I,L])=>h.jsx("button",{type:"button",className:`v3d-btn${y===I?" active":""}`,onClick:()=>T(I),children:L},I))}),h.jsx("div",{className:"v3d-hint",children:"Drag to rotate · Scroll to zoom · Click any table to inspect"})]})}const mg=50,lT=100;function gg(s){return Math.max(4,Math.min(100,(s-mg)/(lT-mg)*100))}function ro(s,e,t){return e.isWedding?t(s==="groom"?"groom":"bride"):s==="groom"?e.sideA:e.sideB}function cT(s,e){return e.isWedding||!s?s:s.replace(/^(Groom|Bride)Friend_/i,"Guest_")}function uT(s,e){const t=sc(s);return e(t==="Toasty"?"warmToasty":t==="Warm"?"warmWarm":t==="Mild"?"warmMild":"warmCool")}function dT({wedding:s}){const{t:e}=qi(),{theme:t}=Li(),r=s.current;if(!r)return h.jsxs("div",{className:"stats-strip empty",children:[h.jsxs("div",{className:"stat-item",children:[h.jsx("span",{className:"stat-label",children:e("invited")}),h.jsx("strong",{className:"stat-value",children:s.meta.attending})]}),h.jsxs("div",{className:"stat-item",children:[h.jsx("span",{className:"stat-label",children:e("groups")}),h.jsx("strong",{className:"stat-value",children:s.units.length})]}),h.jsxs("div",{className:"stat-item",children:[h.jsx("span",{className:"stat-label",children:e("status")}),h.jsx("strong",{className:"stat-value muted",children:e("unseated")})]})]});const o=r.stats,l=r.violations.length;return h.jsxs("div",{className:"stats-strip",children:[h.jsxs("div",{className:"stat-item",children:[h.jsx("span",{className:"stat-label",children:e("seated")}),h.jsx("strong",{className:"stat-value",children:o.guests})]}),h.jsxs("div",{className:"stat-item",children:[h.jsx("span",{className:"stat-label",children:e("spareSeats")}),h.jsx("strong",{className:"stat-value",children:o.seats_free})]}),h.jsxs("div",{className:"stat-item",children:[h.jsx("span",{className:"stat-label",children:e("rules")}),h.jsx("strong",{className:`stat-pill ${l?"bad":"good"}`,children:l?e("brokenRules",{n:l}):e("allMet")})]})]})}function Za({label:s,value:e,threshold:t}){if(e==null)return null;const r=gg(e),o=gg(t);return h.jsxs("div",{className:"warm-row",children:[h.jsx("span",{className:"warm-label",children:s}),h.jsxs("span",{className:"warm-track",title:`${e} / 100`,children:[h.jsx("span",{className:"warm-fill",style:{width:`${r}%`,background:Ri(e)}}),h.jsx("i",{className:"warm-mark",style:{left:`${o}%`},"aria-hidden":"true"})]}),h.jsx("span",{className:"warm-value",children:e})]})}function hT({wedding:s,conflictPairs:e,focusPairId:t,onFocusPair:r,onSelectTable:o,onOpenNewWedding:l,onSeat:c,busy:d}){var w;const{t:m}=qi(),{theme:p}=Li(),v=s.current,S=((w=s.constraints)==null?void 0:w.elderly_min_warmth)??70;if(!v)return h.jsxs("div",{className:"tab-body",children:[h.jsxs("div",{className:"empty-state",children:[h.jsx("h3",{children:m("readyTitle")}),h.jsx("p",{children:m("readyDesc",{attending:s.meta.attending,groups:s.units.length,hall:s.hall.name})}),h.jsx("p",{className:"hint-sm",children:m("readyRules",{min:S})}),h.jsx("button",{type:"button",className:"btn primary wide",disabled:d,onClick:c,children:m("seatEveryone")})]}),h.jsx("button",{type:"button",className:"subtle-action",onClick:l,children:p.isWedding?m("switchHallBtn"):"Switch hall or configure event"})]});const y=v.stats,E=v.solver;return h.jsxs("div",{className:"tab-body",children:[h.jsxs("div",{className:"section-block",children:[h.jsxs("div",{className:"section-head",children:[h.jsx("h3",{children:m("warmthByGroup")}),h.jsx("span",{className:"micro-note",children:m("elderlyMinLine",{min:S})})]}),h.jsxs("div",{className:"warm-list",children:[h.jsx(Za,{label:m("lblElderly"),value:y.avg_warmth_elderly,threshold:S}),h.jsx(Za,{label:m("lblWheelchair"),value:y.avg_warmth_wheelchair,threshold:S}),h.jsx(Za,{label:m("lblEveryone"),value:y.avg_warmth,threshold:S}),p.hasSides&&h.jsxs(h.Fragment,{children:[h.jsx(Za,{label:p.isWedding?m("lblGroomSide"):p.sideA,value:y.avg_warmth_groom,threshold:S}),h.jsx(Za,{label:p.isWedding?m("lblBrideSide"):p.sideB,value:y.avg_warmth_bride,threshold:S})]})]}),h.jsxs("p",{className:"meta-caption",children:[m("tablesInUse",{used:y.tables_used,total:s.tables.length})," ·"," ",(E==null?void 0:E.status)==="SAVED"?m("loadedSaved"):E?`${m("solvedIn",{s:E.seconds})}${E.status==="OPTIMAL"?` ${m("optimal")}`:""}`:m("currentPlan")]})]}),v.scorecard&&h.jsxs("div",{className:"section-block",children:[h.jsxs("div",{className:"section-head",children:[h.jsx("h3",{children:"Optimization score"}),h.jsxs("span",{className:"score-pill",children:[v.scorecard.soft_scores.overall,"/100"]})]}),h.jsxs("div",{className:"mini-score-grid",children:[h.jsxs("div",{children:[h.jsx("span",{children:p.isWedding?"Mandap view":"Stage view"}),h.jsx("strong",{children:v.scorecard.soft_scores.mandap_visibility})]}),h.jsxs("div",{children:[h.jsx("span",{children:"VIP view"}),h.jsx("strong",{children:v.scorecard.soft_scores.vip_visibility})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Draft shelter"}),h.jsx("strong",{children:v.scorecard.soft_scores.draft_avoidance})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Family cluster"}),h.jsxs("strong",{children:[v.scorecard.soft_scores.family_clustering,"%"]})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Kids w/ parents"}),h.jsxs("strong",{children:[v.scorecard.soft_scores.children_with_parents,"%"]})]}),h.jsxs("div",{children:[h.jsx("span",{children:"Friends together"}),h.jsxs("strong",{children:[v.scorecard.soft_scores.friends_together,"%"]})]})]})]}),e.length>0&&h.jsxs("div",{className:"section-block",children:[h.jsxs("div",{className:"section-head",children:[h.jsx("h3",{children:m("keepApartPairs")}),h.jsx("span",{className:"micro-note",children:m("trackedCount",{n:e.length})})]}),h.jsx("ul",{className:"pair-list",children:e.map(b=>{const x=t===b.id;return h.jsxs("li",{className:`pair-card${x?" active":""}${b.broken?" broken":""}`,children:[h.jsxs("div",{className:"pair-names",children:[h.jsx("strong",{children:b.guestA}),h.jsx("span",{className:"pair-sep",children:b.broken?m("sameTable"):m("apartFrom")}),h.jsx("strong",{children:b.guestB})]}),h.jsxs("div",{className:"pair-foot",children:[h.jsxs("span",{children:[h.jsx("button",{type:"button",className:"text-link",onClick:()=>b.tableA&&o(b.tableA),children:b.tableA?m("tableLabel",{n:Mn(b.tableA)}):m("unseated")})," · ",h.jsx("button",{type:"button",className:"text-link",onClick:()=>b.tableB&&o(b.tableB),children:b.tableB?m("tableLabel",{n:Mn(b.tableB)}):m("unseated")})]}),h.jsx("button",{type:"button",className:"chip-btn",onClick:()=>r(x?null:b.id),children:m(x?"hideArc":"showArc")})]})]},b.id)})})]}),h.jsxs("div",{className:"section-block compact",children:[h.jsxs("div",{className:"wedding-facts",children:[h.jsx("span",{children:m("familiesCount",{n:s.meta.families})}),h.jsx("span",{children:m("friendsGroupsCount",{n:s.meta.friend_groups})}),h.jsx("span",{children:m("elderlyCount",{n:s.meta.elderly})}),h.jsx("span",{children:m("wheelchairCount",{n:s.meta.wheelchair})})]}),h.jsx("button",{type:"button",className:"subtle-action",onClick:l,children:p.isWedding?m("switchHallBtn"):"Switch hall or configure event"})]})]})}function fT({table:s,units:e,stats:t,conflictInfo:r,constraints:o,onSelectTable:l}){const{t:c}=qi(),{theme:d}=Li();if(!s)return h.jsx("div",{className:"tab-body",children:h.jsxs("div",{className:"empty-state",children:[h.jsx("h3",{children:c("selectTableTitle")}),h.jsx("p",{children:c("selectTableDesc")})]})});const m=(o==null?void 0:o.seats_lost_per_wheelchair)??2,p=e.reduce((E,w)=>E+w.wheelchair*m,0),v=(t==null?void 0:t.groom)??0,S=(t==null?void 0:t.bride)??0,y=Math.max(0,s.capacity-v-S-p);return h.jsxs("div",{className:"tab-body",children:[h.jsxs("div",{className:"table-hero",children:[h.jsxs("div",{className:"table-hero-top",children:[h.jsx("span",{className:"table-badge",style:{background:Ri(s.warmth),color:Or(s.warmth)},children:Mn(s.id)}),h.jsxs("div",{children:[h.jsx("h3",{children:c("tableLabel",{n:Mn(s.id)})}),h.jsxs("p",{className:"table-sub",children:[uT(s.warmth,c)," · ",c("warmthSuffix",{w:Math.round(s.warmth)}),s.accessible?` · ${c("wcAccessible")}`:""]})]})]}),h.jsxs("div",{className:"seat-bar-wrap",children:[h.jsxs("div",{className:"seat-bar","aria-label":`${v+S+p} / ${s.capacity}`,children:[d.hasSides?h.jsxs(h.Fragment,{children:[v>0&&h.jsx("span",{className:"sb groom",style:{flex:v}}),S>0&&h.jsx("span",{className:"sb bride",style:{flex:S}})]}):v+S>0&&h.jsx("span",{className:"sb attendee",style:{flex:v+S}}),p>0&&h.jsx("span",{className:"sb clear",style:{flex:p}}),y>0&&h.jsx("span",{className:"sb free",style:{flex:y}})]}),h.jsxs("div",{className:"seat-bar-meta",children:[h.jsxs("span",{children:[c("guestsStat",{n:v+S}),p?` ${c("clearanceStat",{n:p})}`:""]}),h.jsx("span",{children:c("freeStat",{n:y})})]})]})]}),e.length===0?h.jsx("p",{className:"empty-inline",children:c("noOneSeated")}):h.jsx("div",{className:"unit-list",children:e.map(E=>{const w=ox(E,s,r,o,c),b=r.get(E.id)??[];return h.jsxs("article",{className:"unit-card",children:[h.jsxs("div",{className:"unit-head",children:[d.hasSides&&h.jsx("span",{className:`side-pill ${E.side}`,children:ro(E.side,d,c)}),h.jsx("strong",{children:ax(E,c)}),h.jsx("span",{className:"unit-id",children:E.id})]}),w.length>0&&h.jsx("div",{className:"why-list",children:w.map((x,_)=>h.jsx("p",{className:`why-line${_>0&&x.includes("!")?" bad":""}`,children:x},_))}),b.some(x=>x.otherTable&&!x.broken)&&h.jsx("div",{className:"jump-row",children:b.map((x,_)=>x.otherTable&&!x.broken&&h.jsx("button",{type:"button",className:"chip-btn",onClick:()=>l(x.otherTable),children:c("viewOther",{name:x.other,table:c("tableLabel",{n:Mn(x.otherTable)})})},_))}),h.jsx("ul",{className:"member-list",children:E.members.map(x=>h.jsxs("li",{className:"member-chip",children:[h.jsx("span",{children:cT(x.name,d)}),x.role&&x.role!=="relative"&&x.role!=="friend"&&h.jsx("em",{className:`mini-tag role-${x.role}`,children:x.role}),x.vip&&x.role!=="grandparent"&&h.jsx("em",{className:"mini-tag vip",children:"VIP"}),x.elderly&&x.role!=="grandparent"&&h.jsx("em",{className:"mini-tag elder",children:c("elderlyTag")}),x.wheelchair&&h.jsx("em",{className:"mini-tag wc",children:c("wheelchairTag")})]},x.guest_id))})]},E.id)})})]})}function pT({wedding:s,disabled:e,onSubmit:t,diff:r,onPickTable:o,onUndo:l,canUndo:c}){const{t:d}=qi(),{theme:m}=Li(),[p,v]=je.useState("family"),[S,y]=je.useState(4),[E,w]=je.useState("groom"),[b,x]=je.useState(0),[_,T]=je.useState(0),I=s.prepared_late_rsvp,[L,U]=p==="family"?[2,6]:[1,10],O=P=>{v(P);const[Y,z]=P==="family"?[2,6]:[1,10];y(Z=>Math.max(Y,Math.min(z,Z)))},M=P=>Math.max(0,parseInt(P,10)||0);return h.jsxs("div",{className:"tab-body",children:[h.jsxs("div",{className:"section-block",children:[h.jsx("h3",{children:d("rsvpTitle")}),h.jsx("p",{className:"hint-sm",children:d("rsvpDesc")}),h.jsxs("div",{className:m.hasSides?"form-grid":"form-single",children:[h.jsxs("div",{className:"field",children:[h.jsx("span",{className:"field-label",children:d("groupType")}),h.jsxs("div",{className:"seg",role:"group","aria-label":d("groupType"),children:[h.jsx("button",{type:"button",className:p==="family"?"on":"",onClick:()=>O("family"),children:d("family")}),h.jsx("button",{type:"button",className:p==="friends"?"on":"",onClick:()=>O("friends"),children:d("friends")})]})]}),m.hasSides&&h.jsxs("div",{className:"field",children:[h.jsx("span",{className:"field-label",children:d("side")}),h.jsxs("div",{className:"seg",role:"group","aria-label":d("side"),children:[h.jsx("button",{type:"button",className:E==="groom"?"on groom":"",onClick:()=>w("groom"),children:ro("groom",m,d)}),h.jsx("button",{type:"button",className:E==="bride"?"on bride":"",onClick:()=>w("bride"),children:ro("bride",m,d)})]})]})]}),h.jsxs("div",{className:"inputs-row",children:[h.jsxs("label",{children:[h.jsx("span",{children:d("people")}),h.jsx("input",{type:"number",min:L,max:U,value:S,onChange:P=>y(Math.max(L,Math.min(U,parseInt(P.target.value,10)||L)))})]}),h.jsxs("label",{children:[h.jsx("span",{children:d("lblElderly")}),h.jsx("input",{type:"number",min:"0",max:S,value:b,onChange:P=>x(Math.min(S,M(P.target.value)))})]}),h.jsxs("label",{children:[h.jsx("span",{children:d("lblWheelchair")}),h.jsx("input",{type:"number",min:"0",max:S,value:_,onChange:P=>T(Math.min(S,M(P.target.value)))})]})]}),h.jsx("button",{type:"button",className:"btn primary wide",disabled:e,onClick:()=>t({size:S,group_type:p,side:E,elderly:Math.min(b,S),wheelchair:Math.min(_,S)}),children:d("findSeatsRsvp")}),(I==null?void 0:I.available)&&h.jsxs("button",{type:"button",className:"prepared-btn",disabled:e,onClick:()=>t({}),children:[h.jsx("span",{className:"pb-kicker",children:d("preparedRsvp")}),h.jsxs("span",{className:"pb-main",children:[I.size," ",I.group_type==="friends"?d("friends"):d("family"),m.hasSides?` · ${ro(I.side,m,d)}`:"",I.elderly>0?` · ${d("elderlyCount",{n:I.elderly})}`:"",I.wheelchair>0?` · ${d("wheelchairCount",{n:I.wheelchair})}`:""]})]}),e&&!s.current&&h.jsx("p",{className:"hint-sm center-note",children:d("seatFirstHint")})]}),r&&h.jsx(mT,{diff:r,onPickTable:o,onUndo:l,canUndo:c})]})}function mT({diff:s,onPickTable:e,onUndo:t,canUndo:r}){var m;const{t:o}=qi(),{theme:l}=Li();if(s.fits===!1)return h.jsxs("div",{className:"receipt alert",children:[h.jsx("p",{className:"receipt-kicker",children:o("couldNotSeat")}),h.jsx("h4",{children:o("noValidTable")}),h.jsx("ul",{className:"plain-list",children:s.reasons.map((p,v)=>h.jsx("li",{children:p},v))}),((m=s.suggestions)==null?void 0:m.length)>0&&h.jsxs(h.Fragment,{children:[h.jsx("h5",{children:o("options")}),h.jsx("ul",{className:"plain-list",children:s.suggestions.map((p,v)=>h.jsx("li",{children:p},v))})]})]});const c=s.moved.length,d=s.new_unit;return h.jsxs("div",{className:"receipt",children:[h.jsxs("div",{className:"receipt-top",children:[h.jsxs("div",{children:[h.jsx("p",{className:"receipt-kicker",children:o("seatingSlip")}),h.jsx("h4",{children:c===0?o("nobodyMoved"):c===1?o("oneGroupMoved"):o("groupsMoved",{n:c})})]}),r&&h.jsx("button",{type:"button",className:"chip-btn",onClick:t,children:o("undo")})]}),h.jsxs("p",{className:"receipt-summary",children:[l.hasSides?o("placedAt",{size:d.type==="friends"?o("friendsCount",{n:d.size}):o("familyOf",{n:d.size}),side:ro(d.side,l,o)}):`New group (${d.type==="friends"?o("friendsCount",{n:d.size}):o("familyOf",{n:d.size})}) placed at`," ",h.jsx("button",{type:"button",className:"text-link",onClick:()=>e(d.table),children:o("tableLabel",{n:Mn(d.table)})}),"."]}),s.moved.length>0&&h.jsx("ul",{className:"moves-list",children:s.moved.map(p=>{const v=Math.round(p.to_warmth-p.from_warmth);return h.jsxs("li",{children:[h.jsxs("div",{className:"move-who",children:[h.jsx("strong",{children:p.id}),h.jsxs("span",{children:[p.type==="friends"?o("friendsCount",{n:p.size}):o("familyOf",{n:p.size}),p.elderly?` · ${o("elderlyTag")}`:"",p.wheelchair?` · ${o("wheelchairTag")}`:""]})]}),h.jsxs("div",{className:"move-route",children:[h.jsx("button",{type:"button",className:"text-link",onClick:()=>e(p.from),children:o("tableLabel",{n:Mn(p.from)})}),h.jsx("span",{className:"route-arrow",children:"→"}),h.jsx("button",{type:"button",className:"text-link",onClick:()=>e(p.to),children:o("tableLabel",{n:Mn(p.to)})}),h.jsx("span",{className:`delta-chip ${v<0?"cold":"warm"}`,children:o("warmthDelta",{d:v>0?`+${v}`:v})})]})]},p.id)})}),s.solver&&h.jsx("p",{className:"meta-caption",children:s.solver.minimum_moves_proven?o("provenMin"):o("timeLimitMin")})]})}function gT({open:s,onClose:e,onCreate:t,disabled:r,current:o}){var k,se,W;const{t:l}=qi(),{theme:c}=Li(),[d,m]=je.useState(((k=o==null?void 0:o.hall)==null?void 0:k.id)||"M"),[p,v]=je.useState((se=o==null?void 0:o.tables)!=null&&se.length?String(o.tables.length):"40"),[S,y]=je.useState((W=o==null?void 0:o.meta)!=null&&W.seats_per_table?String(o.meta.seats_per_table):"10"),[E,w]=je.useState((o==null?void 0:o.arrangement)||"fan"),[b,x]=je.useState(""),[_,T]=je.useState(""),[I,L]=je.useState(""),[U,O]=je.useState("");if(je.useEffect(()=>{var ue,G,j;if(!s)return;m(((ue=o==null?void 0:o.hall)==null?void 0:ue.id)||"M"),v((G=o==null?void 0:o.tables)!=null&&G.length?String(o.tables.length):"40"),y((j=o==null?void 0:o.meta)!=null&&j.seats_per_table?String(o.meta.seats_per_table):"10"),w((o==null?void 0:o.arrangement)||"fan");const ne=X=>{X.key==="Escape"&&e()};return window.addEventListener("keydown",ne),()=>window.removeEventListener("keydown",ne)},[s,e,o]),!s)return null;const M=d==="M",P=Math.max(4,Math.min(100,parseInt(p,10)||40)),Y=Math.max(4,Math.min(12,parseInt(S,10)||10)),z=M?P*Y:500,Z=ne=>{ne.preventDefault();const ue={hall:d};M&&(ue.tables=P,ue.seats_per_table=Y,ue.arrangement=E,_!==""&&(ue.width=parseFloat(_)),I!==""&&(ue.height=parseFloat(I))),b!==""&&(ue.attending=Math.max(8,Math.min(z,parseInt(b,10)||8))),U!==""&&(ue.seed=parseInt(U,10)),t(ue),e()};return h.jsx("div",{className:"modal-backdrop",role:"presentation",onClick:e,children:h.jsxs("div",{className:"modal-card modal-wide",role:"dialog","aria-modal":"true","aria-labelledby":"new-wedding-title",onClick:ne=>ne.stopPropagation(),children:[h.jsxs("div",{className:"modal-head",children:[h.jsx("h2",{id:"new-wedding-title",children:c.isWedding?l("modalTitle"):"Configure hall & event"}),h.jsx("button",{type:"button",className:"icon-close",onClick:e,"aria-label":"Close",children:"×"})]}),h.jsx("p",{className:"hint-sm",children:l("modalDesc")}),h.jsxs("form",{onSubmit:Z,className:"modal-form",children:[h.jsxs("label",{children:[h.jsx("span",{children:l("hallLayout")}),h.jsxs("select",{value:d,onChange:ne=>m(ne.target.value),children:[h.jsx("option",{value:"M",children:c.isWedding?l("hallMandap"):`${c.label} Hall (front-centre stage, configurable tables)`}),h.jsx("option",{value:"B",children:l("hallCourtyard")})]})]}),M&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"modal-row",children:[h.jsxs("label",{children:[h.jsx("span",{children:l("tablesRange")}),h.jsx("input",{type:"number",min:"4",max:"100",value:p,onChange:ne=>v(ne.target.value)})]}),h.jsxs("label",{children:[h.jsx("span",{children:l("chairsRange")}),h.jsx("input",{type:"number",min:"4",max:"12",value:S,onChange:ne=>y(ne.target.value)})]})]}),h.jsxs("div",{className:"field",children:[h.jsx("span",{className:"field-label",children:l("arrangement")}),h.jsxs("div",{className:"seg",role:"group","aria-label":l("arrangement"),children:[h.jsx("button",{type:"button",className:E==="fan"?"on":"",onClick:()=>w("fan"),children:l("fanArcs")}),h.jsx("button",{type:"button",className:E==="rows"?"on":"",onClick:()=>w("rows"),children:l("organizedRows")})]})]}),h.jsxs("div",{className:"modal-row",children:[h.jsxs("label",{children:[h.jsx("span",{children:l("hallWidth")}),h.jsx("input",{type:"number",min:"24",max:"90",step:"1",placeholder:l("autoFit"),value:_,onChange:ne=>T(ne.target.value)})]}),h.jsxs("label",{children:[h.jsx("span",{children:l("hallDepth")}),h.jsx("input",{type:"number",min:"18",max:"70",step:"1",placeholder:l("autoFit"),value:I,onChange:ne=>L(ne.target.value)})]})]})]}),h.jsxs("div",{className:"modal-row",children:[h.jsxs("label",{children:[h.jsx("span",{children:l("guestsMax",{max:z})}),h.jsx("input",{type:"number",min:"8",max:z,placeholder:l("auto"),value:b,onChange:ne=>x(ne.target.value)})]}),h.jsxs("label",{children:[h.jsx("span",{children:l("seedNum")}),h.jsx("input",{type:"number",min:"0",placeholder:l("random"),value:U,onChange:ne=>O(ne.target.value)})]})]}),h.jsxs("div",{className:"modal-actions",children:[h.jsx("button",{type:"button",className:"btn ghost",onClick:e,children:l("cancel")}),h.jsx("button",{type:"submit",className:"btn primary",disabled:r,children:c.isWedding?l("generateWedding"):"Generate layout"})]})]})]})})}const _T=[{id:"all",key:"lensAll"},{id:"warmth",key:"lensWarmth"},{id:"elderly",key:"lensElderly"},{id:"wheelchair",key:"lensWheelchair"},{id:"conflicts",key:"lensKeepApart"},{id:"open",key:"lensOpen"}];function _g(s,e){if(s.offline)return{title:e("offlineTitle"),body:e("offlineBody")};const t=s.detail;return Array.isArray(t)&&t.length>0?{title:e("errorTitle"),body:t.map(r=>r.msg||JSON.stringify(r)).join(" ")}:t&&typeof t=="object"?{title:e("noValidPlan"),body:[t.message,...t.suggestions??[]].filter(Boolean).join(" ")||s.message}:{title:e("errorTitle"),body:s.message}}function xT(){var Dt,qt,Pt;const{lang:s,setLang:e,t}=qi(),{themeId:r,theme:o,setThemeId:l}=Li(),[c,d]=je.useState(null),[m,p]=je.useState(null),[v,S]=je.useState(null),[y,E]=je.useState(null),[w,b]=je.useState(null),[x,_]=je.useState("overview"),[T,I]=je.useState("all"),[L,U]=je.useState(""),[O,M]=je.useState(null),[P,Y]=je.useState(!1),[z,Z]=je.useState(!0),[k,se]=je.useState(!1),[W,ne]=je.useState("plan"),[ue,G]=je.useState("2d"),j=je.useCallback(async()=>{const ht=await rr.wedding();return d(ht),ht},[]);je.useEffect(()=>{j().catch(ht=>S(_g(ht,t)))},[j]);const X=async(ht,_t,Gt)=>{p(ht),S(null);try{const Kt=await _t();await j(),Gt==null||Gt(Kt)}catch(Kt){S(_g(Kt,t))}finally{p(null)}},B=je.useMemo(()=>rx(c),[c]),D=je.useMemo(()=>lx(L,c,B.plan),[L,c,B.plan]),re=ht=>{E(ht),ht&&(_("table"),W!=="plan"&&(ne("plan"),window.scrollTo({top:0,behavior:"instant"})))},Ae=()=>{b(null),E(null),M(null),U(""),_("overview")};if(!c)return h.jsx("div",{className:"app app-loading",children:h.jsxs("div",{className:"loading-card",children:[h.jsx(xg,{t,theme:o}),h.jsx("div",{className:"loading-lang",children:h.jsx(vg,{lang:s,setLang:e})}),v?h.jsx(yg,{error:v,t}):h.jsx("p",{className:"loading-text",children:t("loading")})]})});const{tableUnits:J,tableStats:pe,conflictInfo:Me,conflictPairs:Fe,conflictTables:_e,brokenTables:we,plan:at}=B,ze=!!at,gt=!!(c.mandap&&c.stage),Qe=((Dt=c.current)==null?void 0:Dt.history)??[],et=y?c.tables.find(ht=>ht.id===y):null,bt=((Pt=(qt=c.current)==null?void 0:qt.stats)==null?void 0:Pt.guests)??c.meta.attending;return h.jsxs("div",{className:"app",children:[h.jsxs("header",{className:"masthead",children:[h.jsxs("div",{className:"masthead-left",children:[h.jsx(xg,{t,theme:o}),h.jsxs("div",{className:"mode-switch",role:"tablist","aria-label":"Workspace view",children:[h.jsx("button",{type:"button",role:"tab","aria-selected":W==="plan",className:`mode-btn${W==="plan"?" active":""}`,onClick:()=>ne("plan"),children:t("viewPlan")}),h.jsx("button",{type:"button",role:"tab","aria-selected":W==="dashboard",className:`mode-btn${W==="dashboard"?" active":""}`,onClick:()=>ne("dashboard"),children:t("viewDashboard")})]}),h.jsxs("div",{className:"context-line",children:[h.jsx("span",{children:!o.isWedding&&c.hall.id==="M"?`${o.label} Hall`:c.hall.name}),h.jsx("i",{className:"dot","aria-hidden":"true"}),h.jsx("span",{children:t("tablesCount",{n:c.tables.length})}),h.jsx("i",{className:"dot","aria-hidden":"true"}),h.jsxs("span",{children:[t("guestsCount",{n:bt}),bt>c.meta.attending?` (${t("latePlus",{n:bt-c.meta.attending})})`:""]}),h.jsx("i",{className:"dot","aria-hidden":"true"}),h.jsxs("span",{children:["#",c.meta.seed]})]})]}),h.jsxs("div",{className:"masthead-actions",children:[h.jsx(vT,{themeId:r,setThemeId:l,current:o}),h.jsx(vg,{lang:s,setLang:e}),h.jsx("button",{type:"button",className:"btn ghost",disabled:!!m,onClick:()=>Y(!0),children:t("hallAndGuests")}),h.jsx("button",{type:"button",className:"btn primary",disabled:!!m,onClick:()=>X("busySeating",()=>rr.solve({time_limit:8}),Ae),children:t(ze?"reseatHall":"seatEveryone")}),h.jsx("button",{type:"button",className:"btn ghost",disabled:!!m||Qe.length<2,onClick:()=>X("busyUndo",()=>rr.undo(),()=>b(null)),children:t("undo")}),h.jsx("button",{type:"button",className:"btn ghost",disabled:!!m,onClick:()=>X("busyReset",()=>rr.reset(),Ae),children:t("reset")})]})]}),v&&h.jsx(yg,{error:v,t,onClose:()=>S(null)}),W==="dashboard"?h.jsx(gx,{wedding:c,derived:B,onOpenTable:re,onSeat:()=>X("busySeating",()=>rr.solve({time_limit:8}),()=>b(null)),onOpenConfig:()=>Y(!0),busy:!!m}):h.jsxs("main",{className:"workspace",children:[h.jsxs("section",{className:"sheet","aria-busy":!!m,children:[h.jsxs("div",{className:"sheet-toolbar",children:[h.jsxs("div",{className:"lens-group",role:"tablist","aria-label":"Floor plan highlight",children:[h.jsxs("div",{className:"dim-switch",role:"group","aria-label":"2D or 3D view",children:[h.jsx("button",{type:"button",className:`dim-btn${ue==="2d"?" active":""}`,onClick:()=>G("2d"),children:"2D"}),h.jsx("button",{type:"button",className:`dim-btn${ue==="3d"?" active":""}`,onClick:()=>G("3d"),children:"3D"})]}),h.jsx("span",{className:"toolbar-sep","aria-hidden":"true"}),_T.map(ht=>h.jsx("button",{type:"button",role:"tab","aria-selected":T===ht.id,className:`lens-pill${T===ht.id?" active":""}`,onClick:()=>I(ht.id),children:t(ht.key)},ht.id)),gt&&h.jsxs(h.Fragment,{children:[h.jsx("span",{className:"toolbar-sep","aria-hidden":"true"}),h.jsx("button",{type:"button",className:`lens-pill${k?" active":""}`,onClick:()=>se(ht=>!ht),children:t("sightlines")}),h.jsx("button",{type:"button",className:`lens-pill${z?" active":""}`,onClick:()=>Z(ht=>!ht),children:t("routes")})]})]}),h.jsxs("div",{className:"search-box",children:[h.jsxs("svg",{viewBox:"0 0 16 16",className:"search-icon","aria-hidden":"true",children:[h.jsx("circle",{cx:"7",cy:"7",r:"4.6",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),h.jsx("line",{x1:"10.4",y1:"10.4",x2:"14",y2:"14",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]}),h.jsx("input",{type:"search",value:L,onChange:ht=>U(ht.target.value),onKeyDown:ht=>{ht.key==="Enter"&&D.length>0&&re(D[0])},placeholder:t("searchPlaceholder"),"aria-label":t("searchPlaceholder")}),L&&h.jsx("span",{className:"search-count","aria-live":"polite",children:D.length})]})]}),h.jsxs("div",{className:"floor-frame",children:[ue==="3d"?h.jsx(oT,{wedding:c,tableUnits:J,selected:y,onSelect:re}):h.jsx(Mx,{wedding:c,tableUnits:J,tableStats:pe,conflictPairs:Fe,conflictTables:_e,brokenTables:we,selected:y,onSelect:re,diff:w,lens:T,searchMatches:D,focusPairId:O,showRoutes:z,showSightlines:k}),m&&h.jsx("div",{className:"busy-veil",role:"status",children:h.jsxs("div",{className:"busy-chip",children:[h.jsx("span",{className:"busy-dot","aria-hidden":"true"}),h.jsxs("span",{children:[t(m),"…"]})]})})]}),h.jsx(Ex,{hasMandap:gt})]}),h.jsxs("aside",{className:"rail",children:[h.jsx(dT,{wedding:c}),h.jsxs("nav",{className:"rail-tabs","aria-label":"Inspector views",children:[h.jsx("button",{type:"button",className:`rail-tab${x==="overview"?" active":""}`,onClick:()=>_("overview"),children:t("tabOverview")}),h.jsxs("button",{type:"button",className:`rail-tab${x==="table"?" active":""}`,onClick:()=>_("table"),children:[t("tabTable"),et?` ${Number(et.id.slice(1))}`:""]}),h.jsxs("button",{type:"button",className:`rail-tab${x==="rsvp"?" active":""}`,onClick:()=>_("rsvp"),children:[t("tabRsvp"),w&&h.jsx("i",{className:"tab-dot","aria-hidden":"true"})]})]}),h.jsxs("div",{className:"rail-content",children:[x==="overview"&&h.jsx(hT,{wedding:c,conflictPairs:Fe,focusPairId:O,onFocusPair:M,onSelectTable:re,onOpenNewWedding:()=>Y(!0),onSeat:()=>X("busySeating",()=>rr.solve({time_limit:8}),Ae),busy:!!m}),x==="table"&&h.jsx(fT,{table:et,units:et?J.get(et.id)??[]:[],stats:et?pe.get(et.id):null,conflictInfo:Me,constraints:c.constraints,onSelectTable:re}),x==="rsvp"&&h.jsx(pT,{wedding:c,disabled:!ze||!!m,diff:w,onPickTable:re,canUndo:Qe.length>=2&&!m,onUndo:()=>X("busyUndo",()=>rr.undo(),()=>b(null)),onSubmit:ht=>X("busyRsvp",()=>rr.rsvp(ht),_t=>{b(_t),_("rsvp"),_t.fits!==!1&&E(_t.new_unit.table)})})]})]})]}),h.jsx(gT,{open:P,onClose:()=>Y(!1),disabled:!!m,current:c,onCreate:ht=>X("busyGenerate",()=>rr.generate(ht),Ae)})]})}function xg({t:s,theme:e}){return h.jsxs("div",{className:"wordmark-block",children:[h.jsxs("h1",{className:"wordmark",children:[s("brand"),h.jsx("i",{className:"wordmark-mark","aria-hidden":"true"})]}),h.jsx("p",{className:"tagline",children:e.isWedding?s("tagline"):e.subtitle})]})}function vT({themeId:s,setThemeId:e,current:t}){return h.jsxs("label",{className:"lang-picker",title:"Event theme",children:[h.jsx("i",{className:"theme-dot",style:{background:t.swatch},"aria-hidden":"true"}),h.jsx("select",{value:s,onChange:r=>e(r.target.value),"aria-label":"Select event theme",children:ac.map(r=>h.jsx("option",{value:r.id,children:r.label},r.id))})]})}function vg({lang:s,setLang:e}){return h.jsxs("label",{className:"lang-picker",title:"Language",children:[h.jsxs("svg",{viewBox:"0 0 18 18",className:"lang-icon","aria-hidden":"true",children:[h.jsx("circle",{cx:"9",cy:"9",r:"6.8",fill:"none",stroke:"currentColor",strokeWidth:"1.4"}),h.jsx("ellipse",{cx:"9",cy:"9",rx:"3",ry:"6.8",fill:"none",stroke:"currentColor",strokeWidth:"1.2"}),h.jsx("line",{x1:"2.4",y1:"9",x2:"15.6",y2:"9",stroke:"currentColor",strokeWidth:"1.2"})]}),h.jsx("select",{value:s,onChange:t=>e(t.target.value),"aria-label":"Select language",children:dx.map(t=>h.jsx("option",{value:t.code,children:t.native},t.code))})]})}function yg({error:s,onClose:e,t}){return h.jsxs("div",{className:"error-bar",role:"alert",children:[h.jsxs("div",{children:[h.jsx("strong",{children:s.title}),h.jsx("p",{children:s.body})]}),e&&h.jsx("button",{type:"button",className:"btn ghost",onClick:e,children:t("dismiss")})]})}nx.createRoot(document.getElementById("root")).render(h.jsx(K_.StrictMode,{children:h.jsx(px,{children:h.jsx(fx,{children:h.jsx(xT,{})})})}));
