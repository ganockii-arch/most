(function(){const v=document.createElement("link").relList;if(v&&v.supports&&v.supports("modulepreload"))return;for(const T of document.querySelectorAll('link[rel="modulepreload"]'))j(T);new MutationObserver(T=>{for(const _ of T)if(_.type==="childList")for(const R of _.addedNodes)R.tagName==="LINK"&&R.rel==="modulepreload"&&j(R)}).observe(document,{childList:!0,subtree:!0});function c(T){const _={};return T.integrity&&(_.integrity=T.integrity),T.referrerPolicy&&(_.referrerPolicy=T.referrerPolicy),T.crossOrigin==="use-credentials"?_.credentials="include":T.crossOrigin==="anonymous"?_.credentials="omit":_.credentials="same-origin",_}function j(T){if(T.ep)return;T.ep=!0;const _=c(T);fetch(T.href,_)}})();function Zd(h){return h&&h.__esModule&&Object.prototype.hasOwnProperty.call(h,"default")?h.default:h}var Vi={exports:{}},Qr={},qi={exports:{}},re={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uu;function ep(){if(Uu)return re;Uu=1;var h=Symbol.for("react.element"),v=Symbol.for("react.portal"),c=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),T=Symbol.for("react.profiler"),_=Symbol.for("react.provider"),R=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),le=Symbol.for("react.memo"),O=Symbol.for("react.lazy"),ae=Symbol.iterator;function X(p){return p===null||typeof p!="object"?null:(p=ae&&p[ae]||p["@@iterator"],typeof p=="function"?p:null)}var Se={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ce=Object.assign,de={};function Y(p,w,ee){this.props=p,this.context=w,this.refs=de,this.updater=ee||Se}Y.prototype.isReactComponent={},Y.prototype.setState=function(p,w){if(typeof p!="object"&&typeof p!="function"&&p!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,p,w,"setState")},Y.prototype.forceUpdate=function(p){this.updater.enqueueForceUpdate(this,p,"forceUpdate")};function We(){}We.prototype=Y.prototype;function je(p,w,ee){this.props=p,this.context=w,this.refs=de,this.updater=ee||Se}var Oe=je.prototype=new We;Oe.constructor=je,ce(Oe,Y.prototype),Oe.isPureReactComponent=!0;var ue=Array.isArray,De=Object.prototype.hasOwnProperty,ge={current:null},Te={key:!0,ref:!0,__self:!0,__source:!0};function Pe(p,w,ee){var G,se={},te=null,pe=null;if(w!=null)for(G in w.ref!==void 0&&(pe=w.ref),w.key!==void 0&&(te=""+w.key),w)De.call(w,G)&&!Te.hasOwnProperty(G)&&(se[G]=w[G]);var Z=arguments.length-2;if(Z===1)se.children=ee;else if(1<Z){for(var fe=Array(Z),He=0;He<Z;He++)fe[He]=arguments[He+2];se.children=fe}if(p&&p.defaultProps)for(G in Z=p.defaultProps,Z)se[G]===void 0&&(se[G]=Z[G]);return{$$typeof:h,type:p,key:te,ref:pe,props:se,_owner:ge.current}}function Je(p,w){return{$$typeof:h,type:p.type,key:w,ref:p.ref,props:p.props,_owner:p._owner}}function Le(p){return typeof p=="object"&&p!==null&&p.$$typeof===h}function ne(p){var w={"=":"=0",":":"=2"};return"$"+p.replace(/[=:]/g,function(ee){return w[ee]})}var Ze=/\/+/g;function Ie(p,w){return typeof p=="object"&&p!==null&&p.key!=null?ne(""+p.key):w.toString(36)}function y(p,w,ee,G,se){var te=typeof p;(te==="undefined"||te==="boolean")&&(p=null);var pe=!1;if(p===null)pe=!0;else switch(te){case"string":case"number":pe=!0;break;case"object":switch(p.$$typeof){case h:case v:pe=!0}}if(pe)return pe=p,se=se(pe),p=G===""?"."+Ie(pe,0):G,ue(se)?(ee="",p!=null&&(ee=p.replace(Ze,"$&/")+"/"),y(se,w,ee,"",function(He){return He})):se!=null&&(Le(se)&&(se=Je(se,ee+(!se.key||pe&&pe.key===se.key?"":(""+se.key).replace(Ze,"$&/")+"/")+p)),w.push(se)),1;if(pe=0,G=G===""?".":G+":",ue(p))for(var Z=0;Z<p.length;Z++){te=p[Z];var fe=G+Ie(te,Z);pe+=y(te,w,ee,fe,se)}else if(fe=X(p),typeof fe=="function")for(p=fe.call(p),Z=0;!(te=p.next()).done;)te=te.value,fe=G+Ie(te,Z++),pe+=y(te,w,ee,fe,se);else if(te==="object")throw w=String(p),Error("Objects are not valid as a React child (found: "+(w==="[object Object]"?"object with keys {"+Object.keys(p).join(", ")+"}":w)+"). If you meant to render a collection of children, use an array instead.");return pe}function q(p,w,ee){if(p==null)return p;var G=[],se=0;return y(p,G,"","",function(te){return w.call(ee,te,se++)}),G}function B(p){if(p._status===-1){var w=p._result;w=w(),w.then(function(ee){(p._status===0||p._status===-1)&&(p._status=1,p._result=ee)},function(ee){(p._status===0||p._status===-1)&&(p._status=2,p._result=ee)}),p._status===-1&&(p._status=0,p._result=w)}if(p._status===1)return p._result.default;throw p._result}var W={current:null},N={transition:null},F={ReactCurrentDispatcher:W,ReactCurrentBatchConfig:N,ReactCurrentOwner:ge};function C(){throw Error("act(...) is not supported in production builds of React.")}return re.Children={map:q,forEach:function(p,w,ee){q(p,function(){w.apply(this,arguments)},ee)},count:function(p){var w=0;return q(p,function(){w++}),w},toArray:function(p){return q(p,function(w){return w})||[]},only:function(p){if(!Le(p))throw Error("React.Children.only expected to receive a single React element child.");return p}},re.Component=Y,re.Fragment=c,re.Profiler=T,re.PureComponent=je,re.StrictMode=j,re.Suspense=$,re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=F,re.act=C,re.cloneElement=function(p,w,ee){if(p==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+p+".");var G=ce({},p.props),se=p.key,te=p.ref,pe=p._owner;if(w!=null){if(w.ref!==void 0&&(te=w.ref,pe=ge.current),w.key!==void 0&&(se=""+w.key),p.type&&p.type.defaultProps)var Z=p.type.defaultProps;for(fe in w)De.call(w,fe)&&!Te.hasOwnProperty(fe)&&(G[fe]=w[fe]===void 0&&Z!==void 0?Z[fe]:w[fe])}var fe=arguments.length-2;if(fe===1)G.children=ee;else if(1<fe){Z=Array(fe);for(var He=0;He<fe;He++)Z[He]=arguments[He+2];G.children=Z}return{$$typeof:h,type:p.type,key:se,ref:te,props:G,_owner:pe}},re.createContext=function(p){return p={$$typeof:R,_currentValue:p,_currentValue2:p,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},p.Provider={$$typeof:_,_context:p},p.Consumer=p},re.createElement=Pe,re.createFactory=function(p){var w=Pe.bind(null,p);return w.type=p,w},re.createRef=function(){return{current:null}},re.forwardRef=function(p){return{$$typeof:K,render:p}},re.isValidElement=Le,re.lazy=function(p){return{$$typeof:O,_payload:{_status:-1,_result:p},_init:B}},re.memo=function(p,w){return{$$typeof:le,type:p,compare:w===void 0?null:w}},re.startTransition=function(p){var w=N.transition;N.transition={};try{p()}finally{N.transition=w}},re.unstable_act=C,re.useCallback=function(p,w){return W.current.useCallback(p,w)},re.useContext=function(p){return W.current.useContext(p)},re.useDebugValue=function(){},re.useDeferredValue=function(p){return W.current.useDeferredValue(p)},re.useEffect=function(p,w){return W.current.useEffect(p,w)},re.useId=function(){return W.current.useId()},re.useImperativeHandle=function(p,w,ee){return W.current.useImperativeHandle(p,w,ee)},re.useInsertionEffect=function(p,w){return W.current.useInsertionEffect(p,w)},re.useLayoutEffect=function(p,w){return W.current.useLayoutEffect(p,w)},re.useMemo=function(p,w){return W.current.useMemo(p,w)},re.useReducer=function(p,w,ee){return W.current.useReducer(p,w,ee)},re.useRef=function(p){return W.current.useRef(p)},re.useState=function(p){return W.current.useState(p)},re.useSyncExternalStore=function(p,w,ee){return W.current.useSyncExternalStore(p,w,ee)},re.useTransition=function(){return W.current.useTransition()},re.version="18.3.1",re}var Fu;function el(){return Fu||(Fu=1,qi.exports=ep()),qi.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wu;function np(){if(Wu)return Qr;Wu=1;var h=el(),v=Symbol.for("react.element"),c=Symbol.for("react.fragment"),j=Object.prototype.hasOwnProperty,T=h.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,_={key:!0,ref:!0,__self:!0,__source:!0};function R(K,$,le){var O,ae={},X=null,Se=null;le!==void 0&&(X=""+le),$.key!==void 0&&(X=""+$.key),$.ref!==void 0&&(Se=$.ref);for(O in $)j.call($,O)&&!_.hasOwnProperty(O)&&(ae[O]=$[O]);if(K&&K.defaultProps)for(O in $=K.defaultProps,$)ae[O]===void 0&&(ae[O]=$[O]);return{$$typeof:v,type:K,key:X,ref:Se,props:ae,_owner:T.current}}return Qr.Fragment=c,Qr.jsx=R,Qr.jsxs=R,Qr}var $u;function tp(){return $u||($u=1,Vi.exports=np()),Vi.exports}var i=tp(),oo={},Qi={exports:{}},on={},Ki={exports:{}},Yi={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bu;function rp(){return Bu||(Bu=1,(function(h){function v(N,F){var C=N.length;N.push(F);e:for(;0<C;){var p=C-1>>>1,w=N[p];if(0<T(w,F))N[p]=F,N[C]=w,C=p;else break e}}function c(N){return N.length===0?null:N[0]}function j(N){if(N.length===0)return null;var F=N[0],C=N.pop();if(C!==F){N[0]=C;e:for(var p=0,w=N.length,ee=w>>>1;p<ee;){var G=2*(p+1)-1,se=N[G],te=G+1,pe=N[te];if(0>T(se,C))te<w&&0>T(pe,se)?(N[p]=pe,N[te]=C,p=te):(N[p]=se,N[G]=C,p=G);else if(te<w&&0>T(pe,C))N[p]=pe,N[te]=C,p=te;else break e}}return F}function T(N,F){var C=N.sortIndex-F.sortIndex;return C!==0?C:N.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var _=performance;h.unstable_now=function(){return _.now()}}else{var R=Date,K=R.now();h.unstable_now=function(){return R.now()-K}}var $=[],le=[],O=1,ae=null,X=3,Se=!1,ce=!1,de=!1,Y=typeof setTimeout=="function"?setTimeout:null,We=typeof clearTimeout=="function"?clearTimeout:null,je=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Oe(N){for(var F=c(le);F!==null;){if(F.callback===null)j(le);else if(F.startTime<=N)j(le),F.sortIndex=F.expirationTime,v($,F);else break;F=c(le)}}function ue(N){if(de=!1,Oe(N),!ce)if(c($)!==null)ce=!0,B(De);else{var F=c(le);F!==null&&W(ue,F.startTime-N)}}function De(N,F){ce=!1,de&&(de=!1,We(Pe),Pe=-1),Se=!0;var C=X;try{for(Oe(F),ae=c($);ae!==null&&(!(ae.expirationTime>F)||N&&!ne());){var p=ae.callback;if(typeof p=="function"){ae.callback=null,X=ae.priorityLevel;var w=p(ae.expirationTime<=F);F=h.unstable_now(),typeof w=="function"?ae.callback=w:ae===c($)&&j($),Oe(F)}else j($);ae=c($)}if(ae!==null)var ee=!0;else{var G=c(le);G!==null&&W(ue,G.startTime-F),ee=!1}return ee}finally{ae=null,X=C,Se=!1}}var ge=!1,Te=null,Pe=-1,Je=5,Le=-1;function ne(){return!(h.unstable_now()-Le<Je)}function Ze(){if(Te!==null){var N=h.unstable_now();Le=N;var F=!0;try{F=Te(!0,N)}finally{F?Ie():(ge=!1,Te=null)}}else ge=!1}var Ie;if(typeof je=="function")Ie=function(){je(Ze)};else if(typeof MessageChannel<"u"){var y=new MessageChannel,q=y.port2;y.port1.onmessage=Ze,Ie=function(){q.postMessage(null)}}else Ie=function(){Y(Ze,0)};function B(N){Te=N,ge||(ge=!0,Ie())}function W(N,F){Pe=Y(function(){N(h.unstable_now())},F)}h.unstable_IdlePriority=5,h.unstable_ImmediatePriority=1,h.unstable_LowPriority=4,h.unstable_NormalPriority=3,h.unstable_Profiling=null,h.unstable_UserBlockingPriority=2,h.unstable_cancelCallback=function(N){N.callback=null},h.unstable_continueExecution=function(){ce||Se||(ce=!0,B(De))},h.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Je=0<N?Math.floor(1e3/N):5},h.unstable_getCurrentPriorityLevel=function(){return X},h.unstable_getFirstCallbackNode=function(){return c($)},h.unstable_next=function(N){switch(X){case 1:case 2:case 3:var F=3;break;default:F=X}var C=X;X=F;try{return N()}finally{X=C}},h.unstable_pauseExecution=function(){},h.unstable_requestPaint=function(){},h.unstable_runWithPriority=function(N,F){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var C=X;X=N;try{return F()}finally{X=C}},h.unstable_scheduleCallback=function(N,F,C){var p=h.unstable_now();switch(typeof C=="object"&&C!==null?(C=C.delay,C=typeof C=="number"&&0<C?p+C:p):C=p,N){case 1:var w=-1;break;case 2:w=250;break;case 5:w=1073741823;break;case 4:w=1e4;break;default:w=5e3}return w=C+w,N={id:O++,callback:F,priorityLevel:N,startTime:C,expirationTime:w,sortIndex:-1},C>p?(N.sortIndex=C,v(le,N),c($)===null&&N===c(le)&&(de?(We(Pe),Pe=-1):de=!0,W(ue,C-p))):(N.sortIndex=w,v($,N),ce||Se||(ce=!0,B(De))),N},h.unstable_shouldYield=ne,h.unstable_wrapCallback=function(N){var F=X;return function(){var C=X;X=F;try{return N.apply(this,arguments)}finally{X=C}}}})(Yi)),Yi}var Hu;function sp(){return Hu||(Hu=1,Ki.exports=rp()),Ki.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vu;function op(){if(Vu)return on;Vu=1;var h=el(),v=sp();function c(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var j=new Set,T={};function _(e,n){R(e,n),R(e+"Capture",n)}function R(e,n){for(T[e]=n,e=0;e<n.length;e++)j.add(n[e])}var K=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$=Object.prototype.hasOwnProperty,le=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,O={},ae={};function X(e){return $.call(ae,e)?!0:$.call(O,e)?!1:le.test(e)?ae[e]=!0:(O[e]=!0,!1)}function Se(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function ce(e,n,t,r){if(n===null||typeof n>"u"||Se(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function de(e,n,t,r,s,o,l){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=o,this.removeEmptyString=l}var Y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Y[e]=new de(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];Y[n]=new de(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){Y[e]=new de(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Y[e]=new de(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Y[e]=new de(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){Y[e]=new de(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){Y[e]=new de(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){Y[e]=new de(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){Y[e]=new de(e,5,!1,e.toLowerCase(),null,!1,!1)});var We=/[\-:]([a-z])/g;function je(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(We,je);Y[n]=new de(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(We,je);Y[n]=new de(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(We,je);Y[n]=new de(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){Y[e]=new de(e,1,!1,e.toLowerCase(),null,!1,!1)}),Y.xlinkHref=new de("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){Y[e]=new de(e,1,!1,e.toLowerCase(),null,!0,!0)});function Oe(e,n,t,r){var s=Y.hasOwnProperty(n)?Y[n]:null;(s!==null?s.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(ce(n,t,s,r)&&(t=null),r||s===null?X(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):s.mustUseProperty?e[s.propertyName]=t===null?s.type===3?!1:"":t:(n=s.attributeName,r=s.attributeNamespace,t===null?e.removeAttribute(n):(s=s.type,t=s===3||s===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var ue=h.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,De=Symbol.for("react.element"),ge=Symbol.for("react.portal"),Te=Symbol.for("react.fragment"),Pe=Symbol.for("react.strict_mode"),Je=Symbol.for("react.profiler"),Le=Symbol.for("react.provider"),ne=Symbol.for("react.context"),Ze=Symbol.for("react.forward_ref"),Ie=Symbol.for("react.suspense"),y=Symbol.for("react.suspense_list"),q=Symbol.for("react.memo"),B=Symbol.for("react.lazy"),W=Symbol.for("react.offscreen"),N=Symbol.iterator;function F(e){return e===null||typeof e!="object"?null:(e=N&&e[N]||e["@@iterator"],typeof e=="function"?e:null)}var C=Object.assign,p;function w(e){if(p===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);p=n&&n[1]||""}return`
`+p+e}var ee=!1;function G(e,n){if(!e||ee)return"";ee=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(x){var r=x}Reflect.construct(e,[],n)}else{try{n.call()}catch(x){r=x}e.call(n.prototype)}else{try{throw Error()}catch(x){r=x}e()}}catch(x){if(x&&r&&typeof x.stack=="string"){for(var s=x.stack.split(`
`),o=r.stack.split(`
`),l=s.length-1,a=o.length-1;1<=l&&0<=a&&s[l]!==o[a];)a--;for(;1<=l&&0<=a;l--,a--)if(s[l]!==o[a]){if(l!==1||a!==1)do if(l--,a--,0>a||s[l]!==o[a]){var u=`
`+s[l].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=l&&0<=a);break}}}finally{ee=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?w(e):""}function se(e){switch(e.tag){case 5:return w(e.type);case 16:return w("Lazy");case 13:return w("Suspense");case 19:return w("SuspenseList");case 0:case 2:case 15:return e=G(e.type,!1),e;case 11:return e=G(e.type.render,!1),e;case 1:return e=G(e.type,!0),e;default:return""}}function te(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Te:return"Fragment";case ge:return"Portal";case Je:return"Profiler";case Pe:return"StrictMode";case Ie:return"Suspense";case y:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ne:return(e.displayName||"Context")+".Consumer";case Le:return(e._context.displayName||"Context")+".Provider";case Ze:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case q:return n=e.displayName||null,n!==null?n:te(e.type)||"Memo";case B:n=e._payload,e=e._init;try{return te(e(n))}catch{}}return null}function pe(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return te(n);case 8:return n===Pe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Z(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function fe(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function He(e){var n=fe(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var s=t.get,o=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return s.call(this)},set:function(l){r=""+l,o.call(this,l)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(l){r=""+l},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function ft(e){e._valueTracker||(e._valueTracker=He(e))}function ir(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=fe(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function Wn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function $n(e,n){var t=n.checked;return C({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function lr(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=Z(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Bn(e,n){n=n.checked,n!=null&&Oe(e,"checked",n,!1)}function Hn(e,n){Bn(e,n);var t=Z(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Dn(e,n.type,t):n.hasOwnProperty("defaultValue")&&Dn(e,n.type,Z(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function ar(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function Dn(e,n,t){(n!=="number"||Wn(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Vn=Array.isArray;function qn(e,n,t,r){if(e=e.options,n){n={};for(var s=0;s<t.length;s++)n["$"+t[s]]=!0;for(t=0;t<e.length;t++)s=n.hasOwnProperty("$"+e[t].value),e[t].selected!==s&&(e[t].selected=s),s&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Z(t),n=null,s=0;s<e.length;s++){if(e[s].value===t){e[s].selected=!0,r&&(e[s].defaultSelected=!0);return}n!==null||e[s].disabled||(n=e[s])}n!==null&&(n.selected=!0)}}function Rt(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(c(91));return C({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ur(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(c(92));if(Vn(t)){if(1<t.length)throw Error(c(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Z(t)}}function mt(e,n){var t=Z(n.value),r=Z(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function ht(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function Xr(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Dt(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?Xr(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Pt,Gr=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,s){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,s)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(Pt=Pt||document.createElement("div"),Pt.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Pt.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function gt(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var f={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},I=["Webkit","ms","Moz","O"];Object.keys(f).forEach(function(e){I.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),f[n]=f[e]})});function L(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||f.hasOwnProperty(e)&&f[e]?(""+n).trim():n+"px"}function J(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,s=L(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,s):e[t]=s}}var be=C({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ln(e,n){if(n){if(be[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(c(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(c(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(c(61))}if(n.style!=null&&typeof n.style!="object")throw Error(c(62))}}function Ne(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var jn=null;function vn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var cr=null,Qn=null,Lt=null;function tl(e){if(e=Dr(e)){if(typeof cr!="function")throw Error(c(280));var n=e.stateNode;n&&(n=ws(n),cr(e.stateNode,e.type,n))}}function rl(e){Qn?Lt?Lt.push(e):Lt=[e]:Qn=e}function sl(){if(Qn){var e=Qn,n=Lt;if(Lt=Qn=null,tl(e),n)for(e=0;e<n.length;e++)tl(n[e])}}function ol(e,n){return e(n)}function il(){}var lo=!1;function ll(e,n,t){if(lo)return e(n,t);lo=!0;try{return ol(e,n,t)}finally{lo=!1,(Qn!==null||Lt!==null)&&(il(),sl())}}function dr(e,n){var t=e.stateNode;if(t===null)return null;var r=ws(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(c(231,n,typeof t));return t}var ao=!1;if(K)try{var pr={};Object.defineProperty(pr,"passive",{get:function(){ao=!0}}),window.addEventListener("test",pr,pr),window.removeEventListener("test",pr,pr)}catch{ao=!1}function oc(e,n,t,r,s,o,l,a,u){var x=Array.prototype.slice.call(arguments,3);try{n.apply(t,x)}catch(S){this.onError(S)}}var fr=!1,Jr=null,Zr=!1,uo=null,ic={onError:function(e){fr=!0,Jr=e}};function lc(e,n,t,r,s,o,l,a,u){fr=!1,Jr=null,oc.apply(ic,arguments)}function ac(e,n,t,r,s,o,l,a,u){if(lc.apply(this,arguments),fr){if(fr){var x=Jr;fr=!1,Jr=null}else throw Error(c(198));Zr||(Zr=!0,uo=x)}}function xt(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function al(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function ul(e){if(xt(e)!==e)throw Error(c(188))}function uc(e){var n=e.alternate;if(!n){if(n=xt(e),n===null)throw Error(c(188));return n!==e?null:e}for(var t=e,r=n;;){var s=t.return;if(s===null)break;var o=s.alternate;if(o===null){if(r=s.return,r!==null){t=r;continue}break}if(s.child===o.child){for(o=s.child;o;){if(o===t)return ul(s),e;if(o===r)return ul(s),n;o=o.sibling}throw Error(c(188))}if(t.return!==r.return)t=s,r=o;else{for(var l=!1,a=s.child;a;){if(a===t){l=!0,t=s,r=o;break}if(a===r){l=!0,r=s,t=o;break}a=a.sibling}if(!l){for(a=o.child;a;){if(a===t){l=!0,t=o,r=s;break}if(a===r){l=!0,r=o,t=s;break}a=a.sibling}if(!l)throw Error(c(189))}}if(t.alternate!==r)throw Error(c(190))}if(t.tag!==3)throw Error(c(188));return t.stateNode.current===t?e:n}function cl(e){return e=uc(e),e!==null?dl(e):null}function dl(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=dl(e);if(n!==null)return n;e=e.sibling}return null}var pl=v.unstable_scheduleCallback,fl=v.unstable_cancelCallback,cc=v.unstable_shouldYield,dc=v.unstable_requestPaint,Ce=v.unstable_now,pc=v.unstable_getCurrentPriorityLevel,co=v.unstable_ImmediatePriority,ml=v.unstable_UserBlockingPriority,es=v.unstable_NormalPriority,fc=v.unstable_LowPriority,hl=v.unstable_IdlePriority,ns=null,Tn=null;function mc(e){if(Tn&&typeof Tn.onCommitFiberRoot=="function")try{Tn.onCommitFiberRoot(ns,e,void 0,(e.current.flags&128)===128)}catch{}}var yn=Math.clz32?Math.clz32:xc,hc=Math.log,gc=Math.LN2;function xc(e){return e>>>=0,e===0?32:31-(hc(e)/gc|0)|0}var ts=64,rs=4194304;function mr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function ss(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,s=e.suspendedLanes,o=e.pingedLanes,l=t&268435455;if(l!==0){var a=l&~s;a!==0?r=mr(a):(o&=l,o!==0&&(r=mr(o)))}else l=t&~s,l!==0?r=mr(l):o!==0&&(r=mr(o));if(r===0)return 0;if(n!==0&&n!==r&&(n&s)===0&&(s=r&-r,o=n&-n,s>=o||s===16&&(o&4194240)!==0))return n;if((r&4)!==0&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-yn(n),s=1<<t,r|=e[t],n&=~s;return r}function vc(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yc(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,s=e.expirationTimes,o=e.pendingLanes;0<o;){var l=31-yn(o),a=1<<l,u=s[l];u===-1?((a&t)===0||(a&r)!==0)&&(s[l]=vc(a,n)):u<=n&&(e.expiredLanes|=a),o&=~a}}function po(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function gl(){var e=ts;return ts<<=1,(ts&4194240)===0&&(ts=64),e}function fo(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function hr(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-yn(n),e[n]=t}function wc(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var s=31-yn(t),o=1<<s;n[s]=0,r[s]=-1,e[s]=-1,t&=~o}}function mo(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-yn(t),s=1<<r;s&n|e[r]&n&&(e[r]|=n),t&=~s}}var me=0;function xl(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var vl,ho,yl,wl,kl,go=!1,os=[],Kn=null,Yn=null,Xn=null,gr=new Map,xr=new Map,Gn=[],kc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Sl(e,n){switch(e){case"focusin":case"focusout":Kn=null;break;case"dragenter":case"dragleave":Yn=null;break;case"mouseover":case"mouseout":Xn=null;break;case"pointerover":case"pointerout":gr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":xr.delete(n.pointerId)}}function vr(e,n,t,r,s,o){return e===null||e.nativeEvent!==o?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:o,targetContainers:[s]},n!==null&&(n=Dr(n),n!==null&&ho(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,s!==null&&n.indexOf(s)===-1&&n.push(s),e)}function Sc(e,n,t,r,s){switch(n){case"focusin":return Kn=vr(Kn,e,n,t,r,s),!0;case"dragenter":return Yn=vr(Yn,e,n,t,r,s),!0;case"mouseover":return Xn=vr(Xn,e,n,t,r,s),!0;case"pointerover":var o=s.pointerId;return gr.set(o,vr(gr.get(o)||null,e,n,t,r,s)),!0;case"gotpointercapture":return o=s.pointerId,xr.set(o,vr(xr.get(o)||null,e,n,t,r,s)),!0}return!1}function bl(e){var n=vt(e.target);if(n!==null){var t=xt(n);if(t!==null){if(n=t.tag,n===13){if(n=al(t),n!==null){e.blockedOn=n,kl(e.priority,function(){yl(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function is(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=vo(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);jn=r,t.target.dispatchEvent(r),jn=null}else return n=Dr(t),n!==null&&ho(n),e.blockedOn=t,!1;n.shift()}return!0}function Nl(e,n,t){is(e)&&t.delete(n)}function bc(){go=!1,Kn!==null&&is(Kn)&&(Kn=null),Yn!==null&&is(Yn)&&(Yn=null),Xn!==null&&is(Xn)&&(Xn=null),gr.forEach(Nl),xr.forEach(Nl)}function yr(e,n){e.blockedOn===n&&(e.blockedOn=null,go||(go=!0,v.unstable_scheduleCallback(v.unstable_NormalPriority,bc)))}function wr(e){function n(s){return yr(s,e)}if(0<os.length){yr(os[0],e);for(var t=1;t<os.length;t++){var r=os[t];r.blockedOn===e&&(r.blockedOn=null)}}for(Kn!==null&&yr(Kn,e),Yn!==null&&yr(Yn,e),Xn!==null&&yr(Xn,e),gr.forEach(n),xr.forEach(n),t=0;t<Gn.length;t++)r=Gn[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<Gn.length&&(t=Gn[0],t.blockedOn===null);)bl(t),t.blockedOn===null&&Gn.shift()}var Mt=ue.ReactCurrentBatchConfig,ls=!0;function Nc(e,n,t,r){var s=me,o=Mt.transition;Mt.transition=null;try{me=1,xo(e,n,t,r)}finally{me=s,Mt.transition=o}}function Ec(e,n,t,r){var s=me,o=Mt.transition;Mt.transition=null;try{me=4,xo(e,n,t,r)}finally{me=s,Mt.transition=o}}function xo(e,n,t,r){if(ls){var s=vo(e,n,t,r);if(s===null)Mo(e,n,r,as,t),Sl(e,r);else if(Sc(s,e,n,t,r))r.stopPropagation();else if(Sl(e,r),n&4&&-1<kc.indexOf(e)){for(;s!==null;){var o=Dr(s);if(o!==null&&vl(o),o=vo(e,n,t,r),o===null&&Mo(e,n,r,as,t),o===s)break;s=o}s!==null&&r.stopPropagation()}else Mo(e,n,r,null,t)}}var as=null;function vo(e,n,t,r){if(as=null,e=vn(r),e=vt(e),e!==null)if(n=xt(e),n===null)e=null;else if(t=n.tag,t===13){if(e=al(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return as=e,null}function El(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(pc()){case co:return 1;case ml:return 4;case es:case fc:return 16;case hl:return 536870912;default:return 16}default:return 16}}var Jn=null,yo=null,us=null;function jl(){if(us)return us;var e,n=yo,t=n.length,r,s="value"in Jn?Jn.value:Jn.textContent,o=s.length;for(e=0;e<t&&n[e]===s[e];e++);var l=t-e;for(r=1;r<=l&&n[t-r]===s[o-r];r++);return us=s.slice(e,1<r?1-r:void 0)}function cs(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ds(){return!0}function Tl(){return!1}function an(e){function n(t,r,s,o,l){this._reactName=t,this._targetInst=s,this.type=r,this.nativeEvent=o,this.target=l,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(t=e[a],this[a]=t?t(o):o[a]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?ds:Tl,this.isPropagationStopped=Tl,this}return C(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ds)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ds)},persist:function(){},isPersistent:ds}),n}var At={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wo=an(At),kr=C({},At,{view:0,detail:0}),jc=an(kr),ko,So,Sr,ps=C({},kr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:No,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Sr&&(Sr&&e.type==="mousemove"?(ko=e.screenX-Sr.screenX,So=e.screenY-Sr.screenY):So=ko=0,Sr=e),ko)},movementY:function(e){return"movementY"in e?e.movementY:So}}),Cl=an(ps),Tc=C({},ps,{dataTransfer:0}),Cc=an(Tc),_c=C({},kr,{relatedTarget:0}),bo=an(_c),Ic=C({},At,{animationName:0,elapsedTime:0,pseudoElement:0}),Rc=an(Ic),Dc=C({},At,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Pc=an(Dc),Lc=C({},At,{data:0}),_l=an(Lc),Mc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ac={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Oc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zc(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Oc[e])?!!n[e]:!1}function No(){return zc}var Uc=C({},kr,{key:function(e){if(e.key){var n=Mc[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=cs(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ac[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:No,charCode:function(e){return e.type==="keypress"?cs(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?cs(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Fc=an(Uc),Wc=C({},ps,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Il=an(Wc),$c=C({},kr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:No}),Bc=an($c),Hc=C({},At,{propertyName:0,elapsedTime:0,pseudoElement:0}),Vc=an(Hc),qc=C({},ps,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Qc=an(qc),Kc=[9,13,27,32],Eo=K&&"CompositionEvent"in window,br=null;K&&"documentMode"in document&&(br=document.documentMode);var Yc=K&&"TextEvent"in window&&!br,Rl=K&&(!Eo||br&&8<br&&11>=br),Dl=" ",Pl=!1;function Ll(e,n){switch(e){case"keyup":return Kc.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ml(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ot=!1;function Xc(e,n){switch(e){case"compositionend":return Ml(n);case"keypress":return n.which!==32?null:(Pl=!0,Dl);case"textInput":return e=n.data,e===Dl&&Pl?null:e;default:return null}}function Gc(e,n){if(Ot)return e==="compositionend"||!Eo&&Ll(e,n)?(e=jl(),us=yo=Jn=null,Ot=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Rl&&n.locale!=="ko"?null:n.data;default:return null}}var Jc={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Al(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Jc[e.type]:n==="textarea"}function Ol(e,n,t,r){rl(r),n=xs(n,"onChange"),0<n.length&&(t=new wo("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Nr=null,Er=null;function Zc(e){na(e,0)}function fs(e){var n=$t(e);if(ir(n))return e}function ed(e,n){if(e==="change")return n}var zl=!1;if(K){var jo;if(K){var To="oninput"in document;if(!To){var Ul=document.createElement("div");Ul.setAttribute("oninput","return;"),To=typeof Ul.oninput=="function"}jo=To}else jo=!1;zl=jo&&(!document.documentMode||9<document.documentMode)}function Fl(){Nr&&(Nr.detachEvent("onpropertychange",Wl),Er=Nr=null)}function Wl(e){if(e.propertyName==="value"&&fs(Er)){var n=[];Ol(n,Er,e,vn(e)),ll(Zc,n)}}function nd(e,n,t){e==="focusin"?(Fl(),Nr=n,Er=t,Nr.attachEvent("onpropertychange",Wl)):e==="focusout"&&Fl()}function td(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return fs(Er)}function rd(e,n){if(e==="click")return fs(n)}function sd(e,n){if(e==="input"||e==="change")return fs(n)}function od(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var wn=typeof Object.is=="function"?Object.is:od;function jr(e,n){if(wn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var s=t[r];if(!$.call(n,s)||!wn(e[s],n[s]))return!1}return!0}function $l(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Bl(e,n){var t=$l(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=$l(t)}}function Hl(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Hl(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Vl(){for(var e=window,n=Wn();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Wn(e.document)}return n}function Co(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function id(e){var n=Vl(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Hl(t.ownerDocument.documentElement,t)){if(r!==null&&Co(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var s=t.textContent.length,o=Math.min(r.start,s);r=r.end===void 0?o:Math.min(r.end,s),!e.extend&&o>r&&(s=r,r=o,o=s),s=Bl(t,o);var l=Bl(t,r);s&&l&&(e.rangeCount!==1||e.anchorNode!==s.node||e.anchorOffset!==s.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(n=n.createRange(),n.setStart(s.node,s.offset),e.removeAllRanges(),o>r?(e.addRange(n),e.extend(l.node,l.offset)):(n.setEnd(l.node,l.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var ld=K&&"documentMode"in document&&11>=document.documentMode,zt=null,_o=null,Tr=null,Io=!1;function ql(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Io||zt==null||zt!==Wn(r)||(r=zt,"selectionStart"in r&&Co(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Tr&&jr(Tr,r)||(Tr=r,r=xs(_o,"onSelect"),0<r.length&&(n=new wo("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=zt)))}function ms(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Ut={animationend:ms("Animation","AnimationEnd"),animationiteration:ms("Animation","AnimationIteration"),animationstart:ms("Animation","AnimationStart"),transitionend:ms("Transition","TransitionEnd")},Ro={},Ql={};K&&(Ql=document.createElement("div").style,"AnimationEvent"in window||(delete Ut.animationend.animation,delete Ut.animationiteration.animation,delete Ut.animationstart.animation),"TransitionEvent"in window||delete Ut.transitionend.transition);function hs(e){if(Ro[e])return Ro[e];if(!Ut[e])return e;var n=Ut[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Ql)return Ro[e]=n[t];return e}var Kl=hs("animationend"),Yl=hs("animationiteration"),Xl=hs("animationstart"),Gl=hs("transitionend"),Jl=new Map,Zl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Zn(e,n){Jl.set(e,n),_(n,[e])}for(var Do=0;Do<Zl.length;Do++){var Po=Zl[Do],ad=Po.toLowerCase(),ud=Po[0].toUpperCase()+Po.slice(1);Zn(ad,"on"+ud)}Zn(Kl,"onAnimationEnd"),Zn(Yl,"onAnimationIteration"),Zn(Xl,"onAnimationStart"),Zn("dblclick","onDoubleClick"),Zn("focusin","onFocus"),Zn("focusout","onBlur"),Zn(Gl,"onTransitionEnd"),R("onMouseEnter",["mouseout","mouseover"]),R("onMouseLeave",["mouseout","mouseover"]),R("onPointerEnter",["pointerout","pointerover"]),R("onPointerLeave",["pointerout","pointerover"]),_("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),_("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),_("onBeforeInput",["compositionend","keypress","textInput","paste"]),_("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),_("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),_("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Cr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cd=new Set("cancel close invalid load scroll toggle".split(" ").concat(Cr));function ea(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,ac(r,n,void 0,e),e.currentTarget=null}function na(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],s=r.event;r=r.listeners;e:{var o=void 0;if(n)for(var l=r.length-1;0<=l;l--){var a=r[l],u=a.instance,x=a.currentTarget;if(a=a.listener,u!==o&&s.isPropagationStopped())break e;ea(s,a,x),o=u}else for(l=0;l<r.length;l++){if(a=r[l],u=a.instance,x=a.currentTarget,a=a.listener,u!==o&&s.isPropagationStopped())break e;ea(s,a,x),o=u}}}if(Zr)throw e=uo,Zr=!1,uo=null,e}function xe(e,n){var t=n[Wo];t===void 0&&(t=n[Wo]=new Set);var r=e+"__bubble";t.has(r)||(ta(n,e,2,!1),t.add(r))}function Lo(e,n,t){var r=0;n&&(r|=4),ta(t,e,r,n)}var gs="_reactListening"+Math.random().toString(36).slice(2);function _r(e){if(!e[gs]){e[gs]=!0,j.forEach(function(t){t!=="selectionchange"&&(cd.has(t)||Lo(t,!1,e),Lo(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[gs]||(n[gs]=!0,Lo("selectionchange",!1,n))}}function ta(e,n,t,r){switch(El(n)){case 1:var s=Nc;break;case 4:s=Ec;break;default:s=xo}t=s.bind(null,n,t,e),s=void 0,!ao||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(s=!0),r?s!==void 0?e.addEventListener(n,t,{capture:!0,passive:s}):e.addEventListener(n,t,!0):s!==void 0?e.addEventListener(n,t,{passive:s}):e.addEventListener(n,t,!1)}function Mo(e,n,t,r,s){var o=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var l=r.tag;if(l===3||l===4){var a=r.stateNode.containerInfo;if(a===s||a.nodeType===8&&a.parentNode===s)break;if(l===4)for(l=r.return;l!==null;){var u=l.tag;if((u===3||u===4)&&(u=l.stateNode.containerInfo,u===s||u.nodeType===8&&u.parentNode===s))return;l=l.return}for(;a!==null;){if(l=vt(a),l===null)return;if(u=l.tag,u===5||u===6){r=o=l;continue e}a=a.parentNode}}r=r.return}ll(function(){var x=o,S=vn(t),b=[];e:{var k=Jl.get(e);if(k!==void 0){var D=wo,A=e;switch(e){case"keypress":if(cs(t)===0)break e;case"keydown":case"keyup":D=Fc;break;case"focusin":A="focus",D=bo;break;case"focusout":A="blur",D=bo;break;case"beforeblur":case"afterblur":D=bo;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":D=Cl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":D=Cc;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":D=Bc;break;case Kl:case Yl:case Xl:D=Rc;break;case Gl:D=Vc;break;case"scroll":D=jc;break;case"wheel":D=Qc;break;case"copy":case"cut":case"paste":D=Pc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":D=Il}var z=(n&4)!==0,_e=!z&&e==="scroll",m=z?k!==null?k+"Capture":null:k;z=[];for(var d=x,g;d!==null;){g=d;var E=g.stateNode;if(g.tag===5&&E!==null&&(g=E,m!==null&&(E=dr(d,m),E!=null&&z.push(Ir(d,E,g)))),_e)break;d=d.return}0<z.length&&(k=new D(k,A,null,t,S),b.push({event:k,listeners:z}))}}if((n&7)===0){e:{if(k=e==="mouseover"||e==="pointerover",D=e==="mouseout"||e==="pointerout",k&&t!==jn&&(A=t.relatedTarget||t.fromElement)&&(vt(A)||A[Pn]))break e;if((D||k)&&(k=S.window===S?S:(k=S.ownerDocument)?k.defaultView||k.parentWindow:window,D?(A=t.relatedTarget||t.toElement,D=x,A=A?vt(A):null,A!==null&&(_e=xt(A),A!==_e||A.tag!==5&&A.tag!==6)&&(A=null)):(D=null,A=x),D!==A)){if(z=Cl,E="onMouseLeave",m="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(z=Il,E="onPointerLeave",m="onPointerEnter",d="pointer"),_e=D==null?k:$t(D),g=A==null?k:$t(A),k=new z(E,d+"leave",D,t,S),k.target=_e,k.relatedTarget=g,E=null,vt(S)===x&&(z=new z(m,d+"enter",A,t,S),z.target=g,z.relatedTarget=_e,E=z),_e=E,D&&A)n:{for(z=D,m=A,d=0,g=z;g;g=Ft(g))d++;for(g=0,E=m;E;E=Ft(E))g++;for(;0<d-g;)z=Ft(z),d--;for(;0<g-d;)m=Ft(m),g--;for(;d--;){if(z===m||m!==null&&z===m.alternate)break n;z=Ft(z),m=Ft(m)}z=null}else z=null;D!==null&&ra(b,k,D,z,!1),A!==null&&_e!==null&&ra(b,_e,A,z,!0)}}e:{if(k=x?$t(x):window,D=k.nodeName&&k.nodeName.toLowerCase(),D==="select"||D==="input"&&k.type==="file")var U=ed;else if(Al(k))if(zl)U=sd;else{U=td;var H=nd}else(D=k.nodeName)&&D.toLowerCase()==="input"&&(k.type==="checkbox"||k.type==="radio")&&(U=rd);if(U&&(U=U(e,x))){Ol(b,U,t,S);break e}H&&H(e,k,x),e==="focusout"&&(H=k._wrapperState)&&H.controlled&&k.type==="number"&&Dn(k,"number",k.value)}switch(H=x?$t(x):window,e){case"focusin":(Al(H)||H.contentEditable==="true")&&(zt=H,_o=x,Tr=null);break;case"focusout":Tr=_o=zt=null;break;case"mousedown":Io=!0;break;case"contextmenu":case"mouseup":case"dragend":Io=!1,ql(b,t,S);break;case"selectionchange":if(ld)break;case"keydown":case"keyup":ql(b,t,S)}var V;if(Eo)e:{switch(e){case"compositionstart":var Q="onCompositionStart";break e;case"compositionend":Q="onCompositionEnd";break e;case"compositionupdate":Q="onCompositionUpdate";break e}Q=void 0}else Ot?Ll(e,t)&&(Q="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(Q="onCompositionStart");Q&&(Rl&&t.locale!=="ko"&&(Ot||Q!=="onCompositionStart"?Q==="onCompositionEnd"&&Ot&&(V=jl()):(Jn=S,yo="value"in Jn?Jn.value:Jn.textContent,Ot=!0)),H=xs(x,Q),0<H.length&&(Q=new _l(Q,e,null,t,S),b.push({event:Q,listeners:H}),V?Q.data=V:(V=Ml(t),V!==null&&(Q.data=V)))),(V=Yc?Xc(e,t):Gc(e,t))&&(x=xs(x,"onBeforeInput"),0<x.length&&(S=new _l("onBeforeInput","beforeinput",null,t,S),b.push({event:S,listeners:x}),S.data=V))}na(b,n)})}function Ir(e,n,t){return{instance:e,listener:n,currentTarget:t}}function xs(e,n){for(var t=n+"Capture",r=[];e!==null;){var s=e,o=s.stateNode;s.tag===5&&o!==null&&(s=o,o=dr(e,t),o!=null&&r.unshift(Ir(e,o,s)),o=dr(e,n),o!=null&&r.push(Ir(e,o,s))),e=e.return}return r}function Ft(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ra(e,n,t,r,s){for(var o=n._reactName,l=[];t!==null&&t!==r;){var a=t,u=a.alternate,x=a.stateNode;if(u!==null&&u===r)break;a.tag===5&&x!==null&&(a=x,s?(u=dr(t,o),u!=null&&l.unshift(Ir(t,u,a))):s||(u=dr(t,o),u!=null&&l.push(Ir(t,u,a)))),t=t.return}l.length!==0&&e.push({event:n,listeners:l})}var dd=/\r\n?/g,pd=/\u0000|\uFFFD/g;function sa(e){return(typeof e=="string"?e:""+e).replace(dd,`
`).replace(pd,"")}function vs(e,n,t){if(n=sa(n),sa(e)!==n&&t)throw Error(c(425))}function ys(){}var Ao=null,Oo=null;function zo(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Uo=typeof setTimeout=="function"?setTimeout:void 0,fd=typeof clearTimeout=="function"?clearTimeout:void 0,oa=typeof Promise=="function"?Promise:void 0,md=typeof queueMicrotask=="function"?queueMicrotask:typeof oa<"u"?function(e){return oa.resolve(null).then(e).catch(hd)}:Uo;function hd(e){setTimeout(function(){throw e})}function Fo(e,n){var t=n,r=0;do{var s=t.nextSibling;if(e.removeChild(t),s&&s.nodeType===8)if(t=s.data,t==="/$"){if(r===0){e.removeChild(s),wr(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=s}while(t);wr(n)}function et(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function ia(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var Wt=Math.random().toString(36).slice(2),Cn="__reactFiber$"+Wt,Rr="__reactProps$"+Wt,Pn="__reactContainer$"+Wt,Wo="__reactEvents$"+Wt,gd="__reactListeners$"+Wt,xd="__reactHandles$"+Wt;function vt(e){var n=e[Cn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Pn]||t[Cn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=ia(e);e!==null;){if(t=e[Cn])return t;e=ia(e)}return n}e=t,t=e.parentNode}return null}function Dr(e){return e=e[Cn]||e[Pn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function $t(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(c(33))}function ws(e){return e[Rr]||null}var $o=[],Bt=-1;function nt(e){return{current:e}}function ve(e){0>Bt||(e.current=$o[Bt],$o[Bt]=null,Bt--)}function he(e,n){Bt++,$o[Bt]=e.current,e.current=n}var tt={},Ve=nt(tt),en=nt(!1),yt=tt;function Ht(e,n){var t=e.type.contextTypes;if(!t)return tt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var s={},o;for(o in t)s[o]=n[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=s),s}function nn(e){return e=e.childContextTypes,e!=null}function ks(){ve(en),ve(Ve)}function la(e,n,t){if(Ve.current!==tt)throw Error(c(168));he(Ve,n),he(en,t)}function aa(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var s in r)if(!(s in n))throw Error(c(108,pe(e)||"Unknown",s));return C({},t,r)}function Ss(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||tt,yt=Ve.current,he(Ve,e),he(en,en.current),!0}function ua(e,n,t){var r=e.stateNode;if(!r)throw Error(c(169));t?(e=aa(e,n,yt),r.__reactInternalMemoizedMergedChildContext=e,ve(en),ve(Ve),he(Ve,e)):ve(en),he(en,t)}var Ln=null,bs=!1,Bo=!1;function ca(e){Ln===null?Ln=[e]:Ln.push(e)}function vd(e){bs=!0,ca(e)}function rt(){if(!Bo&&Ln!==null){Bo=!0;var e=0,n=me;try{var t=Ln;for(me=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}Ln=null,bs=!1}catch(s){throw Ln!==null&&(Ln=Ln.slice(e+1)),pl(co,rt),s}finally{me=n,Bo=!1}}return null}var Vt=[],qt=0,Ns=null,Es=0,pn=[],fn=0,wt=null,Mn=1,An="";function kt(e,n){Vt[qt++]=Es,Vt[qt++]=Ns,Ns=e,Es=n}function da(e,n,t){pn[fn++]=Mn,pn[fn++]=An,pn[fn++]=wt,wt=e;var r=Mn;e=An;var s=32-yn(r)-1;r&=~(1<<s),t+=1;var o=32-yn(n)+s;if(30<o){var l=s-s%5;o=(r&(1<<l)-1).toString(32),r>>=l,s-=l,Mn=1<<32-yn(n)+s|t<<s|r,An=o+e}else Mn=1<<o|t<<s|r,An=e}function Ho(e){e.return!==null&&(kt(e,1),da(e,1,0))}function Vo(e){for(;e===Ns;)Ns=Vt[--qt],Vt[qt]=null,Es=Vt[--qt],Vt[qt]=null;for(;e===wt;)wt=pn[--fn],pn[fn]=null,An=pn[--fn],pn[fn]=null,Mn=pn[--fn],pn[fn]=null}var un=null,cn=null,ye=!1,kn=null;function pa(e,n){var t=xn(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function fa(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,un=e,cn=et(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,un=e,cn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=wt!==null?{id:Mn,overflow:An}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=xn(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,un=e,cn=null,!0):!1;default:return!1}}function qo(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Qo(e){if(ye){var n=cn;if(n){var t=n;if(!fa(e,n)){if(qo(e))throw Error(c(418));n=et(t.nextSibling);var r=un;n&&fa(e,n)?pa(r,t):(e.flags=e.flags&-4097|2,ye=!1,un=e)}}else{if(qo(e))throw Error(c(418));e.flags=e.flags&-4097|2,ye=!1,un=e}}}function ma(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;un=e}function js(e){if(e!==un)return!1;if(!ye)return ma(e),ye=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!zo(e.type,e.memoizedProps)),n&&(n=cn)){if(qo(e))throw ha(),Error(c(418));for(;n;)pa(e,n),n=et(n.nextSibling)}if(ma(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){cn=et(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}cn=null}}else cn=un?et(e.stateNode.nextSibling):null;return!0}function ha(){for(var e=cn;e;)e=et(e.nextSibling)}function Qt(){cn=un=null,ye=!1}function Ko(e){kn===null?kn=[e]:kn.push(e)}var yd=ue.ReactCurrentBatchConfig;function Pr(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(c(309));var r=t.stateNode}if(!r)throw Error(c(147,e));var s=r,o=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===o?n.ref:(n=function(l){var a=s.refs;l===null?delete a[o]:a[o]=l},n._stringRef=o,n)}if(typeof e!="string")throw Error(c(284));if(!t._owner)throw Error(c(290,e))}return e}function Ts(e,n){throw e=Object.prototype.toString.call(n),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function ga(e){var n=e._init;return n(e._payload)}function xa(e){function n(m,d){if(e){var g=m.deletions;g===null?(m.deletions=[d],m.flags|=16):g.push(d)}}function t(m,d){if(!e)return null;for(;d!==null;)n(m,d),d=d.sibling;return null}function r(m,d){for(m=new Map;d!==null;)d.key!==null?m.set(d.key,d):m.set(d.index,d),d=d.sibling;return m}function s(m,d){return m=dt(m,d),m.index=0,m.sibling=null,m}function o(m,d,g){return m.index=g,e?(g=m.alternate,g!==null?(g=g.index,g<d?(m.flags|=2,d):g):(m.flags|=2,d)):(m.flags|=1048576,d)}function l(m){return e&&m.alternate===null&&(m.flags|=2),m}function a(m,d,g,E){return d===null||d.tag!==6?(d=Ui(g,m.mode,E),d.return=m,d):(d=s(d,g),d.return=m,d)}function u(m,d,g,E){var U=g.type;return U===Te?S(m,d,g.props.children,E,g.key):d!==null&&(d.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===B&&ga(U)===d.type)?(E=s(d,g.props),E.ref=Pr(m,d,g),E.return=m,E):(E=Gs(g.type,g.key,g.props,null,m.mode,E),E.ref=Pr(m,d,g),E.return=m,E)}function x(m,d,g,E){return d===null||d.tag!==4||d.stateNode.containerInfo!==g.containerInfo||d.stateNode.implementation!==g.implementation?(d=Fi(g,m.mode,E),d.return=m,d):(d=s(d,g.children||[]),d.return=m,d)}function S(m,d,g,E,U){return d===null||d.tag!==7?(d=_t(g,m.mode,E,U),d.return=m,d):(d=s(d,g),d.return=m,d)}function b(m,d,g){if(typeof d=="string"&&d!==""||typeof d=="number")return d=Ui(""+d,m.mode,g),d.return=m,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case De:return g=Gs(d.type,d.key,d.props,null,m.mode,g),g.ref=Pr(m,null,d),g.return=m,g;case ge:return d=Fi(d,m.mode,g),d.return=m,d;case B:var E=d._init;return b(m,E(d._payload),g)}if(Vn(d)||F(d))return d=_t(d,m.mode,g,null),d.return=m,d;Ts(m,d)}return null}function k(m,d,g,E){var U=d!==null?d.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return U!==null?null:a(m,d,""+g,E);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case De:return g.key===U?u(m,d,g,E):null;case ge:return g.key===U?x(m,d,g,E):null;case B:return U=g._init,k(m,d,U(g._payload),E)}if(Vn(g)||F(g))return U!==null?null:S(m,d,g,E,null);Ts(m,g)}return null}function D(m,d,g,E,U){if(typeof E=="string"&&E!==""||typeof E=="number")return m=m.get(g)||null,a(d,m,""+E,U);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case De:return m=m.get(E.key===null?g:E.key)||null,u(d,m,E,U);case ge:return m=m.get(E.key===null?g:E.key)||null,x(d,m,E,U);case B:var H=E._init;return D(m,d,g,H(E._payload),U)}if(Vn(E)||F(E))return m=m.get(g)||null,S(d,m,E,U,null);Ts(d,E)}return null}function A(m,d,g,E){for(var U=null,H=null,V=d,Q=d=0,Fe=null;V!==null&&Q<g.length;Q++){V.index>Q?(Fe=V,V=null):Fe=V.sibling;var ie=k(m,V,g[Q],E);if(ie===null){V===null&&(V=Fe);break}e&&V&&ie.alternate===null&&n(m,V),d=o(ie,d,Q),H===null?U=ie:H.sibling=ie,H=ie,V=Fe}if(Q===g.length)return t(m,V),ye&&kt(m,Q),U;if(V===null){for(;Q<g.length;Q++)V=b(m,g[Q],E),V!==null&&(d=o(V,d,Q),H===null?U=V:H.sibling=V,H=V);return ye&&kt(m,Q),U}for(V=r(m,V);Q<g.length;Q++)Fe=D(V,m,Q,g[Q],E),Fe!==null&&(e&&Fe.alternate!==null&&V.delete(Fe.key===null?Q:Fe.key),d=o(Fe,d,Q),H===null?U=Fe:H.sibling=Fe,H=Fe);return e&&V.forEach(function(pt){return n(m,pt)}),ye&&kt(m,Q),U}function z(m,d,g,E){var U=F(g);if(typeof U!="function")throw Error(c(150));if(g=U.call(g),g==null)throw Error(c(151));for(var H=U=null,V=d,Q=d=0,Fe=null,ie=g.next();V!==null&&!ie.done;Q++,ie=g.next()){V.index>Q?(Fe=V,V=null):Fe=V.sibling;var pt=k(m,V,ie.value,E);if(pt===null){V===null&&(V=Fe);break}e&&V&&pt.alternate===null&&n(m,V),d=o(pt,d,Q),H===null?U=pt:H.sibling=pt,H=pt,V=Fe}if(ie.done)return t(m,V),ye&&kt(m,Q),U;if(V===null){for(;!ie.done;Q++,ie=g.next())ie=b(m,ie.value,E),ie!==null&&(d=o(ie,d,Q),H===null?U=ie:H.sibling=ie,H=ie);return ye&&kt(m,Q),U}for(V=r(m,V);!ie.done;Q++,ie=g.next())ie=D(V,m,Q,ie.value,E),ie!==null&&(e&&ie.alternate!==null&&V.delete(ie.key===null?Q:ie.key),d=o(ie,d,Q),H===null?U=ie:H.sibling=ie,H=ie);return e&&V.forEach(function(Jd){return n(m,Jd)}),ye&&kt(m,Q),U}function _e(m,d,g,E){if(typeof g=="object"&&g!==null&&g.type===Te&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case De:e:{for(var U=g.key,H=d;H!==null;){if(H.key===U){if(U=g.type,U===Te){if(H.tag===7){t(m,H.sibling),d=s(H,g.props.children),d.return=m,m=d;break e}}else if(H.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===B&&ga(U)===H.type){t(m,H.sibling),d=s(H,g.props),d.ref=Pr(m,H,g),d.return=m,m=d;break e}t(m,H);break}else n(m,H);H=H.sibling}g.type===Te?(d=_t(g.props.children,m.mode,E,g.key),d.return=m,m=d):(E=Gs(g.type,g.key,g.props,null,m.mode,E),E.ref=Pr(m,d,g),E.return=m,m=E)}return l(m);case ge:e:{for(H=g.key;d!==null;){if(d.key===H)if(d.tag===4&&d.stateNode.containerInfo===g.containerInfo&&d.stateNode.implementation===g.implementation){t(m,d.sibling),d=s(d,g.children||[]),d.return=m,m=d;break e}else{t(m,d);break}else n(m,d);d=d.sibling}d=Fi(g,m.mode,E),d.return=m,m=d}return l(m);case B:return H=g._init,_e(m,d,H(g._payload),E)}if(Vn(g))return A(m,d,g,E);if(F(g))return z(m,d,g,E);Ts(m,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,d!==null&&d.tag===6?(t(m,d.sibling),d=s(d,g),d.return=m,m=d):(t(m,d),d=Ui(g,m.mode,E),d.return=m,m=d),l(m)):t(m,d)}return _e}var Kt=xa(!0),va=xa(!1),Cs=nt(null),_s=null,Yt=null,Yo=null;function Xo(){Yo=Yt=_s=null}function Go(e){var n=Cs.current;ve(Cs),e._currentValue=n}function Jo(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function Xt(e,n){_s=e,Yo=Yt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(tn=!0),e.firstContext=null)}function mn(e){var n=e._currentValue;if(Yo!==e)if(e={context:e,memoizedValue:n,next:null},Yt===null){if(_s===null)throw Error(c(308));Yt=e,_s.dependencies={lanes:0,firstContext:e}}else Yt=Yt.next=e;return n}var St=null;function Zo(e){St===null?St=[e]:St.push(e)}function ya(e,n,t,r){var s=n.interleaved;return s===null?(t.next=t,Zo(n)):(t.next=s.next,s.next=t),n.interleaved=t,On(e,r)}function On(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var st=!1;function ei(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function wa(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function zn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function ot(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(oe&2)!==0){var s=r.pending;return s===null?n.next=n:(n.next=s.next,s.next=n),r.pending=n,On(e,t)}return s=r.interleaved,s===null?(n.next=n,Zo(r)):(n.next=s.next,s.next=n),r.interleaved=n,On(e,t)}function Is(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,mo(e,t)}}function ka(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var s=null,o=null;if(t=t.firstBaseUpdate,t!==null){do{var l={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};o===null?s=o=l:o=o.next=l,t=t.next}while(t!==null);o===null?s=o=n:o=o.next=n}else s=o=n;t={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function Rs(e,n,t,r){var s=e.updateQueue;st=!1;var o=s.firstBaseUpdate,l=s.lastBaseUpdate,a=s.shared.pending;if(a!==null){s.shared.pending=null;var u=a,x=u.next;u.next=null,l===null?o=x:l.next=x,l=u;var S=e.alternate;S!==null&&(S=S.updateQueue,a=S.lastBaseUpdate,a!==l&&(a===null?S.firstBaseUpdate=x:a.next=x,S.lastBaseUpdate=u))}if(o!==null){var b=s.baseState;l=0,S=x=u=null,a=o;do{var k=a.lane,D=a.eventTime;if((r&k)===k){S!==null&&(S=S.next={eventTime:D,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var A=e,z=a;switch(k=n,D=t,z.tag){case 1:if(A=z.payload,typeof A=="function"){b=A.call(D,b,k);break e}b=A;break e;case 3:A.flags=A.flags&-65537|128;case 0:if(A=z.payload,k=typeof A=="function"?A.call(D,b,k):A,k==null)break e;b=C({},b,k);break e;case 2:st=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,k=s.effects,k===null?s.effects=[a]:k.push(a))}else D={eventTime:D,lane:k,tag:a.tag,payload:a.payload,callback:a.callback,next:null},S===null?(x=S=D,u=b):S=S.next=D,l|=k;if(a=a.next,a===null){if(a=s.shared.pending,a===null)break;k=a,a=k.next,k.next=null,s.lastBaseUpdate=k,s.shared.pending=null}}while(!0);if(S===null&&(u=b),s.baseState=u,s.firstBaseUpdate=x,s.lastBaseUpdate=S,n=s.shared.interleaved,n!==null){s=n;do l|=s.lane,s=s.next;while(s!==n)}else o===null&&(s.shared.lanes=0);Et|=l,e.lanes=l,e.memoizedState=b}}function Sa(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],s=r.callback;if(s!==null){if(r.callback=null,r=t,typeof s!="function")throw Error(c(191,s));s.call(r)}}}var Lr={},_n=nt(Lr),Mr=nt(Lr),Ar=nt(Lr);function bt(e){if(e===Lr)throw Error(c(174));return e}function ni(e,n){switch(he(Ar,n),he(Mr,e),he(_n,Lr),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Dt(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Dt(n,e)}ve(_n),he(_n,n)}function Gt(){ve(_n),ve(Mr),ve(Ar)}function ba(e){bt(Ar.current);var n=bt(_n.current),t=Dt(n,e.type);n!==t&&(he(Mr,e),he(_n,t))}function ti(e){Mr.current===e&&(ve(_n),ve(Mr))}var we=nt(0);function Ds(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ri=[];function si(){for(var e=0;e<ri.length;e++)ri[e]._workInProgressVersionPrimary=null;ri.length=0}var Ps=ue.ReactCurrentDispatcher,oi=ue.ReactCurrentBatchConfig,Nt=0,ke=null,Me=null,ze=null,Ls=!1,Or=!1,zr=0,wd=0;function qe(){throw Error(c(321))}function ii(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!wn(e[t],n[t]))return!1;return!0}function li(e,n,t,r,s,o){if(Nt=o,ke=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ps.current=e===null||e.memoizedState===null?Nd:Ed,e=t(r,s),Or){o=0;do{if(Or=!1,zr=0,25<=o)throw Error(c(301));o+=1,ze=Me=null,n.updateQueue=null,Ps.current=jd,e=t(r,s)}while(Or)}if(Ps.current=Os,n=Me!==null&&Me.next!==null,Nt=0,ze=Me=ke=null,Ls=!1,n)throw Error(c(300));return e}function ai(){var e=zr!==0;return zr=0,e}function In(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ze===null?ke.memoizedState=ze=e:ze=ze.next=e,ze}function hn(){if(Me===null){var e=ke.alternate;e=e!==null?e.memoizedState:null}else e=Me.next;var n=ze===null?ke.memoizedState:ze.next;if(n!==null)ze=n,Me=e;else{if(e===null)throw Error(c(310));Me=e,e={memoizedState:Me.memoizedState,baseState:Me.baseState,baseQueue:Me.baseQueue,queue:Me.queue,next:null},ze===null?ke.memoizedState=ze=e:ze=ze.next=e}return ze}function Ur(e,n){return typeof n=="function"?n(e):n}function ui(e){var n=hn(),t=n.queue;if(t===null)throw Error(c(311));t.lastRenderedReducer=e;var r=Me,s=r.baseQueue,o=t.pending;if(o!==null){if(s!==null){var l=s.next;s.next=o.next,o.next=l}r.baseQueue=s=o,t.pending=null}if(s!==null){o=s.next,r=r.baseState;var a=l=null,u=null,x=o;do{var S=x.lane;if((Nt&S)===S)u!==null&&(u=u.next={lane:0,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null}),r=x.hasEagerState?x.eagerState:e(r,x.action);else{var b={lane:S,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null};u===null?(a=u=b,l=r):u=u.next=b,ke.lanes|=S,Et|=S}x=x.next}while(x!==null&&x!==o);u===null?l=r:u.next=a,wn(r,n.memoizedState)||(tn=!0),n.memoizedState=r,n.baseState=l,n.baseQueue=u,t.lastRenderedState=r}if(e=t.interleaved,e!==null){s=e;do o=s.lane,ke.lanes|=o,Et|=o,s=s.next;while(s!==e)}else s===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function ci(e){var n=hn(),t=n.queue;if(t===null)throw Error(c(311));t.lastRenderedReducer=e;var r=t.dispatch,s=t.pending,o=n.memoizedState;if(s!==null){t.pending=null;var l=s=s.next;do o=e(o,l.action),l=l.next;while(l!==s);wn(o,n.memoizedState)||(tn=!0),n.memoizedState=o,n.baseQueue===null&&(n.baseState=o),t.lastRenderedState=o}return[o,r]}function Na(){}function Ea(e,n){var t=ke,r=hn(),s=n(),o=!wn(r.memoizedState,s);if(o&&(r.memoizedState=s,tn=!0),r=r.queue,di(Ca.bind(null,t,r,e),[e]),r.getSnapshot!==n||o||ze!==null&&ze.memoizedState.tag&1){if(t.flags|=2048,Fr(9,Ta.bind(null,t,r,s,n),void 0,null),Ue===null)throw Error(c(349));(Nt&30)!==0||ja(t,n,s)}return s}function ja(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=ke.updateQueue,n===null?(n={lastEffect:null,stores:null},ke.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Ta(e,n,t,r){n.value=t,n.getSnapshot=r,_a(n)&&Ia(e)}function Ca(e,n,t){return t(function(){_a(n)&&Ia(e)})}function _a(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!wn(e,t)}catch{return!0}}function Ia(e){var n=On(e,1);n!==null&&En(n,e,1,-1)}function Ra(e){var n=In();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ur,lastRenderedState:e},n.queue=e,e=e.dispatch=bd.bind(null,ke,e),[n.memoizedState,e]}function Fr(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=ke.updateQueue,n===null?(n={lastEffect:null,stores:null},ke.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function Da(){return hn().memoizedState}function Ms(e,n,t,r){var s=In();ke.flags|=e,s.memoizedState=Fr(1|n,t,void 0,r===void 0?null:r)}function As(e,n,t,r){var s=hn();r=r===void 0?null:r;var o=void 0;if(Me!==null){var l=Me.memoizedState;if(o=l.destroy,r!==null&&ii(r,l.deps)){s.memoizedState=Fr(n,t,o,r);return}}ke.flags|=e,s.memoizedState=Fr(1|n,t,o,r)}function Pa(e,n){return Ms(8390656,8,e,n)}function di(e,n){return As(2048,8,e,n)}function La(e,n){return As(4,2,e,n)}function Ma(e,n){return As(4,4,e,n)}function Aa(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Oa(e,n,t){return t=t!=null?t.concat([e]):null,As(4,4,Aa.bind(null,n,e),t)}function pi(){}function za(e,n){var t=hn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&ii(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function Ua(e,n){var t=hn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&ii(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function Fa(e,n,t){return(Nt&21)===0?(e.baseState&&(e.baseState=!1,tn=!0),e.memoizedState=t):(wn(t,n)||(t=gl(),ke.lanes|=t,Et|=t,e.baseState=!0),n)}function kd(e,n){var t=me;me=t!==0&&4>t?t:4,e(!0);var r=oi.transition;oi.transition={};try{e(!1),n()}finally{me=t,oi.transition=r}}function Wa(){return hn().memoizedState}function Sd(e,n,t){var r=ut(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},$a(e))Ba(n,t);else if(t=ya(e,n,t,r),t!==null){var s=Ge();En(t,e,r,s),Ha(t,n,r)}}function bd(e,n,t){var r=ut(e),s={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if($a(e))Ba(n,s);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=n.lastRenderedReducer,o!==null))try{var l=n.lastRenderedState,a=o(l,t);if(s.hasEagerState=!0,s.eagerState=a,wn(a,l)){var u=n.interleaved;u===null?(s.next=s,Zo(n)):(s.next=u.next,u.next=s),n.interleaved=s;return}}catch{}finally{}t=ya(e,n,s,r),t!==null&&(s=Ge(),En(t,e,r,s),Ha(t,n,r))}}function $a(e){var n=e.alternate;return e===ke||n!==null&&n===ke}function Ba(e,n){Or=Ls=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Ha(e,n,t){if((t&4194240)!==0){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,mo(e,t)}}var Os={readContext:mn,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useInsertionEffect:qe,useLayoutEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useMutableSource:qe,useSyncExternalStore:qe,useId:qe,unstable_isNewReconciler:!1},Nd={readContext:mn,useCallback:function(e,n){return In().memoizedState=[e,n===void 0?null:n],e},useContext:mn,useEffect:Pa,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,Ms(4194308,4,Aa.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Ms(4194308,4,e,n)},useInsertionEffect:function(e,n){return Ms(4,2,e,n)},useMemo:function(e,n){var t=In();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=In();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=Sd.bind(null,ke,e),[r.memoizedState,e]},useRef:function(e){var n=In();return e={current:e},n.memoizedState=e},useState:Ra,useDebugValue:pi,useDeferredValue:function(e){return In().memoizedState=e},useTransition:function(){var e=Ra(!1),n=e[0];return e=kd.bind(null,e[1]),In().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=ke,s=In();if(ye){if(t===void 0)throw Error(c(407));t=t()}else{if(t=n(),Ue===null)throw Error(c(349));(Nt&30)!==0||ja(r,n,t)}s.memoizedState=t;var o={value:t,getSnapshot:n};return s.queue=o,Pa(Ca.bind(null,r,o,e),[e]),r.flags|=2048,Fr(9,Ta.bind(null,r,o,t,n),void 0,null),t},useId:function(){var e=In(),n=Ue.identifierPrefix;if(ye){var t=An,r=Mn;t=(r&~(1<<32-yn(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=zr++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=wd++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Ed={readContext:mn,useCallback:za,useContext:mn,useEffect:di,useImperativeHandle:Oa,useInsertionEffect:La,useLayoutEffect:Ma,useMemo:Ua,useReducer:ui,useRef:Da,useState:function(){return ui(Ur)},useDebugValue:pi,useDeferredValue:function(e){var n=hn();return Fa(n,Me.memoizedState,e)},useTransition:function(){var e=ui(Ur)[0],n=hn().memoizedState;return[e,n]},useMutableSource:Na,useSyncExternalStore:Ea,useId:Wa,unstable_isNewReconciler:!1},jd={readContext:mn,useCallback:za,useContext:mn,useEffect:di,useImperativeHandle:Oa,useInsertionEffect:La,useLayoutEffect:Ma,useMemo:Ua,useReducer:ci,useRef:Da,useState:function(){return ci(Ur)},useDebugValue:pi,useDeferredValue:function(e){var n=hn();return Me===null?n.memoizedState=e:Fa(n,Me.memoizedState,e)},useTransition:function(){var e=ci(Ur)[0],n=hn().memoizedState;return[e,n]},useMutableSource:Na,useSyncExternalStore:Ea,useId:Wa,unstable_isNewReconciler:!1};function Sn(e,n){if(e&&e.defaultProps){n=C({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function fi(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:C({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var zs={isMounted:function(e){return(e=e._reactInternals)?xt(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=Ge(),s=ut(e),o=zn(r,s);o.payload=n,t!=null&&(o.callback=t),n=ot(e,o,s),n!==null&&(En(n,e,s,r),Is(n,e,s))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=Ge(),s=ut(e),o=zn(r,s);o.tag=1,o.payload=n,t!=null&&(o.callback=t),n=ot(e,o,s),n!==null&&(En(n,e,s,r),Is(n,e,s))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Ge(),r=ut(e),s=zn(t,r);s.tag=2,n!=null&&(s.callback=n),n=ot(e,s,r),n!==null&&(En(n,e,r,t),Is(n,e,r))}};function Va(e,n,t,r,s,o,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,l):n.prototype&&n.prototype.isPureReactComponent?!jr(t,r)||!jr(s,o):!0}function qa(e,n,t){var r=!1,s=tt,o=n.contextType;return typeof o=="object"&&o!==null?o=mn(o):(s=nn(n)?yt:Ve.current,r=n.contextTypes,o=(r=r!=null)?Ht(e,s):tt),n=new n(t,o),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=zs,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=s,e.__reactInternalMemoizedMaskedChildContext=o),n}function Qa(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&zs.enqueueReplaceState(n,n.state,null)}function mi(e,n,t,r){var s=e.stateNode;s.props=t,s.state=e.memoizedState,s.refs={},ei(e);var o=n.contextType;typeof o=="object"&&o!==null?s.context=mn(o):(o=nn(n)?yt:Ve.current,s.context=Ht(e,o)),s.state=e.memoizedState,o=n.getDerivedStateFromProps,typeof o=="function"&&(fi(e,n,o,t),s.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(n=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),n!==s.state&&zs.enqueueReplaceState(s,s.state,null),Rs(e,t,s,r),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308)}function Jt(e,n){try{var t="",r=n;do t+=se(r),r=r.return;while(r);var s=t}catch(o){s=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:n,stack:s,digest:null}}function hi(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function gi(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var Td=typeof WeakMap=="function"?WeakMap:Map;function Ka(e,n,t){t=zn(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Vs||(Vs=!0,Ri=r),gi(e,n)},t}function Ya(e,n,t){t=zn(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var s=n.value;t.payload=function(){return r(s)},t.callback=function(){gi(e,n)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(t.callback=function(){gi(e,n),typeof r!="function"&&(lt===null?lt=new Set([this]):lt.add(this));var l=n.stack;this.componentDidCatch(n.value,{componentStack:l!==null?l:""})}),t}function Xa(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Td;var s=new Set;r.set(n,s)}else s=r.get(n),s===void 0&&(s=new Set,r.set(n,s));s.has(t)||(s.add(t),e=Wd.bind(null,e,n,t),n.then(e,e))}function Ga(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Ja(e,n,t,r,s){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=zn(-1,1),n.tag=2,ot(t,n,1))),t.lanes|=1),e):(e.flags|=65536,e.lanes=s,e)}var Cd=ue.ReactCurrentOwner,tn=!1;function Xe(e,n,t,r){n.child=e===null?va(n,null,t,r):Kt(n,e.child,t,r)}function Za(e,n,t,r,s){t=t.render;var o=n.ref;return Xt(n,s),r=li(e,n,t,r,o,s),t=ai(),e!==null&&!tn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~s,Un(e,n,s)):(ye&&t&&Ho(n),n.flags|=1,Xe(e,n,r,s),n.child)}function eu(e,n,t,r,s){if(e===null){var o=t.type;return typeof o=="function"&&!zi(o)&&o.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=o,nu(e,n,o,r,s)):(e=Gs(t.type,null,r,n,n.mode,s),e.ref=n.ref,e.return=n,n.child=e)}if(o=e.child,(e.lanes&s)===0){var l=o.memoizedProps;if(t=t.compare,t=t!==null?t:jr,t(l,r)&&e.ref===n.ref)return Un(e,n,s)}return n.flags|=1,e=dt(o,r),e.ref=n.ref,e.return=n,n.child=e}function nu(e,n,t,r,s){if(e!==null){var o=e.memoizedProps;if(jr(o,r)&&e.ref===n.ref)if(tn=!1,n.pendingProps=r=o,(e.lanes&s)!==0)(e.flags&131072)!==0&&(tn=!0);else return n.lanes=e.lanes,Un(e,n,s)}return xi(e,n,t,r,s)}function tu(e,n,t){var r=n.pendingProps,s=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},he(er,dn),dn|=t;else{if((t&1073741824)===0)return e=o!==null?o.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,he(er,dn),dn|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:t,he(er,dn),dn|=r}else o!==null?(r=o.baseLanes|t,n.memoizedState=null):r=t,he(er,dn),dn|=r;return Xe(e,n,s,t),n.child}function ru(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function xi(e,n,t,r,s){var o=nn(t)?yt:Ve.current;return o=Ht(n,o),Xt(n,s),t=li(e,n,t,r,o,s),r=ai(),e!==null&&!tn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~s,Un(e,n,s)):(ye&&r&&Ho(n),n.flags|=1,Xe(e,n,t,s),n.child)}function su(e,n,t,r,s){if(nn(t)){var o=!0;Ss(n)}else o=!1;if(Xt(n,s),n.stateNode===null)Fs(e,n),qa(n,t,r),mi(n,t,r,s),r=!0;else if(e===null){var l=n.stateNode,a=n.memoizedProps;l.props=a;var u=l.context,x=t.contextType;typeof x=="object"&&x!==null?x=mn(x):(x=nn(t)?yt:Ve.current,x=Ht(n,x));var S=t.getDerivedStateFromProps,b=typeof S=="function"||typeof l.getSnapshotBeforeUpdate=="function";b||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(a!==r||u!==x)&&Qa(n,l,r,x),st=!1;var k=n.memoizedState;l.state=k,Rs(n,r,l,s),u=n.memoizedState,a!==r||k!==u||en.current||st?(typeof S=="function"&&(fi(n,t,S,r),u=n.memoizedState),(a=st||Va(n,t,a,r,k,u,x))?(b||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(n.flags|=4194308)):(typeof l.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=u),l.props=r,l.state=u,l.context=x,r=a):(typeof l.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{l=n.stateNode,wa(e,n),a=n.memoizedProps,x=n.type===n.elementType?a:Sn(n.type,a),l.props=x,b=n.pendingProps,k=l.context,u=t.contextType,typeof u=="object"&&u!==null?u=mn(u):(u=nn(t)?yt:Ve.current,u=Ht(n,u));var D=t.getDerivedStateFromProps;(S=typeof D=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(a!==b||k!==u)&&Qa(n,l,r,u),st=!1,k=n.memoizedState,l.state=k,Rs(n,r,l,s);var A=n.memoizedState;a!==b||k!==A||en.current||st?(typeof D=="function"&&(fi(n,t,D,r),A=n.memoizedState),(x=st||Va(n,t,x,r,k,A,u)||!1)?(S||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(r,A,u),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(r,A,u)),typeof l.componentDidUpdate=="function"&&(n.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof l.componentDidUpdate!="function"||a===e.memoizedProps&&k===e.memoizedState||(n.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&k===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=A),l.props=r,l.state=A,l.context=u,r=x):(typeof l.componentDidUpdate!="function"||a===e.memoizedProps&&k===e.memoizedState||(n.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&k===e.memoizedState||(n.flags|=1024),r=!1)}return vi(e,n,t,r,o,s)}function vi(e,n,t,r,s,o){ru(e,n);var l=(n.flags&128)!==0;if(!r&&!l)return s&&ua(n,t,!1),Un(e,n,o);r=n.stateNode,Cd.current=n;var a=l&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&l?(n.child=Kt(n,e.child,null,o),n.child=Kt(n,null,a,o)):Xe(e,n,a,o),n.memoizedState=r.state,s&&ua(n,t,!0),n.child}function ou(e){var n=e.stateNode;n.pendingContext?la(e,n.pendingContext,n.pendingContext!==n.context):n.context&&la(e,n.context,!1),ni(e,n.containerInfo)}function iu(e,n,t,r,s){return Qt(),Ko(s),n.flags|=256,Xe(e,n,t,r),n.child}var yi={dehydrated:null,treeContext:null,retryLane:0};function wi(e){return{baseLanes:e,cachePool:null,transitions:null}}function lu(e,n,t){var r=n.pendingProps,s=we.current,o=!1,l=(n.flags&128)!==0,a;if((a=l)||(a=e!==null&&e.memoizedState===null?!1:(s&2)!==0),a?(o=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(s|=1),he(we,s&1),e===null)return Qo(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(l=r.children,e=r.fallback,o?(r=n.mode,o=n.child,l={mode:"hidden",children:l},(r&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=l):o=Js(l,r,0,null),e=_t(e,r,t,null),o.return=n,e.return=n,o.sibling=e,n.child=o,n.child.memoizedState=wi(t),n.memoizedState=yi,e):ki(n,l));if(s=e.memoizedState,s!==null&&(a=s.dehydrated,a!==null))return _d(e,n,l,r,a,s,t);if(o){o=r.fallback,l=n.mode,s=e.child,a=s.sibling;var u={mode:"hidden",children:r.children};return(l&1)===0&&n.child!==s?(r=n.child,r.childLanes=0,r.pendingProps=u,n.deletions=null):(r=dt(s,u),r.subtreeFlags=s.subtreeFlags&14680064),a!==null?o=dt(a,o):(o=_t(o,l,t,null),o.flags|=2),o.return=n,r.return=n,r.sibling=o,n.child=r,r=o,o=n.child,l=e.child.memoizedState,l=l===null?wi(t):{baseLanes:l.baseLanes|t,cachePool:null,transitions:l.transitions},o.memoizedState=l,o.childLanes=e.childLanes&~t,n.memoizedState=yi,r}return o=e.child,e=o.sibling,r=dt(o,{mode:"visible",children:r.children}),(n.mode&1)===0&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function ki(e,n){return n=Js({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Us(e,n,t,r){return r!==null&&Ko(r),Kt(n,e.child,null,t),e=ki(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function _d(e,n,t,r,s,o,l){if(t)return n.flags&256?(n.flags&=-257,r=hi(Error(c(422))),Us(e,n,l,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(o=r.fallback,s=n.mode,r=Js({mode:"visible",children:r.children},s,0,null),o=_t(o,s,l,null),o.flags|=2,r.return=n,o.return=n,r.sibling=o,n.child=r,(n.mode&1)!==0&&Kt(n,e.child,null,l),n.child.memoizedState=wi(l),n.memoizedState=yi,o);if((n.mode&1)===0)return Us(e,n,l,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var a=r.dgst;return r=a,o=Error(c(419)),r=hi(o,r,void 0),Us(e,n,l,r)}if(a=(l&e.childLanes)!==0,tn||a){if(r=Ue,r!==null){switch(l&-l){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=(s&(r.suspendedLanes|l))!==0?0:s,s!==0&&s!==o.retryLane&&(o.retryLane=s,On(e,s),En(r,e,s,-1))}return Oi(),r=hi(Error(c(421))),Us(e,n,l,r)}return s.data==="$?"?(n.flags|=128,n.child=e.child,n=$d.bind(null,e),s._reactRetry=n,null):(e=o.treeContext,cn=et(s.nextSibling),un=n,ye=!0,kn=null,e!==null&&(pn[fn++]=Mn,pn[fn++]=An,pn[fn++]=wt,Mn=e.id,An=e.overflow,wt=n),n=ki(n,r.children),n.flags|=4096,n)}function au(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Jo(e.return,n,t)}function Si(e,n,t,r,s){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:s}:(o.isBackwards=n,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=t,o.tailMode=s)}function uu(e,n,t){var r=n.pendingProps,s=r.revealOrder,o=r.tail;if(Xe(e,n,r.children,t),r=we.current,(r&2)!==0)r=r&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&au(e,t,n);else if(e.tag===19)au(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(he(we,r),(n.mode&1)===0)n.memoizedState=null;else switch(s){case"forwards":for(t=n.child,s=null;t!==null;)e=t.alternate,e!==null&&Ds(e)===null&&(s=t),t=t.sibling;t=s,t===null?(s=n.child,n.child=null):(s=t.sibling,t.sibling=null),Si(n,!1,s,t,o);break;case"backwards":for(t=null,s=n.child,n.child=null;s!==null;){if(e=s.alternate,e!==null&&Ds(e)===null){n.child=s;break}e=s.sibling,s.sibling=t,t=s,s=e}Si(n,!0,t,null,o);break;case"together":Si(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Fs(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Un(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Et|=n.lanes,(t&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(c(153));if(n.child!==null){for(e=n.child,t=dt(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=dt(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Id(e,n,t){switch(n.tag){case 3:ou(n),Qt();break;case 5:ba(n);break;case 1:nn(n.type)&&Ss(n);break;case 4:ni(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,s=n.memoizedProps.value;he(Cs,r._currentValue),r._currentValue=s;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(he(we,we.current&1),n.flags|=128,null):(t&n.child.childLanes)!==0?lu(e,n,t):(he(we,we.current&1),e=Un(e,n,t),e!==null?e.sibling:null);he(we,we.current&1);break;case 19:if(r=(t&n.childLanes)!==0,(e.flags&128)!==0){if(r)return uu(e,n,t);n.flags|=128}if(s=n.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),he(we,we.current),r)break;return null;case 22:case 23:return n.lanes=0,tu(e,n,t)}return Un(e,n,t)}var cu,bi,du,pu;cu=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}},bi=function(){},du=function(e,n,t,r){var s=e.memoizedProps;if(s!==r){e=n.stateNode,bt(_n.current);var o=null;switch(t){case"input":s=$n(e,s),r=$n(e,r),o=[];break;case"select":s=C({},s,{value:void 0}),r=C({},r,{value:void 0}),o=[];break;case"textarea":s=Rt(e,s),r=Rt(e,r),o=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ys)}ln(t,r);var l;t=null;for(x in s)if(!r.hasOwnProperty(x)&&s.hasOwnProperty(x)&&s[x]!=null)if(x==="style"){var a=s[x];for(l in a)a.hasOwnProperty(l)&&(t||(t={}),t[l]="")}else x!=="dangerouslySetInnerHTML"&&x!=="children"&&x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(T.hasOwnProperty(x)?o||(o=[]):(o=o||[]).push(x,null));for(x in r){var u=r[x];if(a=s!=null?s[x]:void 0,r.hasOwnProperty(x)&&u!==a&&(u!=null||a!=null))if(x==="style")if(a){for(l in a)!a.hasOwnProperty(l)||u&&u.hasOwnProperty(l)||(t||(t={}),t[l]="");for(l in u)u.hasOwnProperty(l)&&a[l]!==u[l]&&(t||(t={}),t[l]=u[l])}else t||(o||(o=[]),o.push(x,t)),t=u;else x==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,a=a?a.__html:void 0,u!=null&&a!==u&&(o=o||[]).push(x,u)):x==="children"?typeof u!="string"&&typeof u!="number"||(o=o||[]).push(x,""+u):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&(T.hasOwnProperty(x)?(u!=null&&x==="onScroll"&&xe("scroll",e),o||a===u||(o=[])):(o=o||[]).push(x,u))}t&&(o=o||[]).push("style",t);var x=o;(n.updateQueue=x)&&(n.flags|=4)}},pu=function(e,n,t,r){t!==r&&(n.flags|=4)};function Wr(e,n){if(!ye)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Qe(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var s=e.child;s!==null;)t|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)t|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function Rd(e,n,t){var r=n.pendingProps;switch(Vo(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return nn(n.type)&&ks(),Qe(n),null;case 3:return r=n.stateNode,Gt(),ve(en),ve(Ve),si(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(js(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,kn!==null&&(Li(kn),kn=null))),bi(e,n),Qe(n),null;case 5:ti(n);var s=bt(Ar.current);if(t=n.type,e!==null&&n.stateNode!=null)du(e,n,t,r,s),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(c(166));return Qe(n),null}if(e=bt(_n.current),js(n)){r=n.stateNode,t=n.type;var o=n.memoizedProps;switch(r[Cn]=n,r[Rr]=o,e=(n.mode&1)!==0,t){case"dialog":xe("cancel",r),xe("close",r);break;case"iframe":case"object":case"embed":xe("load",r);break;case"video":case"audio":for(s=0;s<Cr.length;s++)xe(Cr[s],r);break;case"source":xe("error",r);break;case"img":case"image":case"link":xe("error",r),xe("load",r);break;case"details":xe("toggle",r);break;case"input":lr(r,o),xe("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},xe("invalid",r);break;case"textarea":ur(r,o),xe("invalid",r)}ln(t,o),s=null;for(var l in o)if(o.hasOwnProperty(l)){var a=o[l];l==="children"?typeof a=="string"?r.textContent!==a&&(o.suppressHydrationWarning!==!0&&vs(r.textContent,a,e),s=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(o.suppressHydrationWarning!==!0&&vs(r.textContent,a,e),s=["children",""+a]):T.hasOwnProperty(l)&&a!=null&&l==="onScroll"&&xe("scroll",r)}switch(t){case"input":ft(r),ar(r,o,!0);break;case"textarea":ft(r),ht(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=ys)}r=s,n.updateQueue=r,r!==null&&(n.flags|=4)}else{l=s.nodeType===9?s:s.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Xr(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=l.createElement(t,{is:r.is}):(e=l.createElement(t),t==="select"&&(l=e,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):e=l.createElementNS(e,t),e[Cn]=n,e[Rr]=r,cu(e,n,!1,!1),n.stateNode=e;e:{switch(l=Ne(t,r),t){case"dialog":xe("cancel",e),xe("close",e),s=r;break;case"iframe":case"object":case"embed":xe("load",e),s=r;break;case"video":case"audio":for(s=0;s<Cr.length;s++)xe(Cr[s],e);s=r;break;case"source":xe("error",e),s=r;break;case"img":case"image":case"link":xe("error",e),xe("load",e),s=r;break;case"details":xe("toggle",e),s=r;break;case"input":lr(e,r),s=$n(e,r),xe("invalid",e);break;case"option":s=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},s=C({},r,{value:void 0}),xe("invalid",e);break;case"textarea":ur(e,r),s=Rt(e,r),xe("invalid",e);break;default:s=r}ln(t,s),a=s;for(o in a)if(a.hasOwnProperty(o)){var u=a[o];o==="style"?J(e,u):o==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&Gr(e,u)):o==="children"?typeof u=="string"?(t!=="textarea"||u!=="")&&gt(e,u):typeof u=="number"&&gt(e,""+u):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(T.hasOwnProperty(o)?u!=null&&o==="onScroll"&&xe("scroll",e):u!=null&&Oe(e,o,u,l))}switch(t){case"input":ft(e),ar(e,r,!1);break;case"textarea":ft(e),ht(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Z(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?qn(e,!!r.multiple,o,!1):r.defaultValue!=null&&qn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(e.onclick=ys)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return Qe(n),null;case 6:if(e&&n.stateNode!=null)pu(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(c(166));if(t=bt(Ar.current),bt(_n.current),js(n)){if(r=n.stateNode,t=n.memoizedProps,r[Cn]=n,(o=r.nodeValue!==t)&&(e=un,e!==null))switch(e.tag){case 3:vs(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&vs(r.nodeValue,t,(e.mode&1)!==0)}o&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[Cn]=n,n.stateNode=r}return Qe(n),null;case 13:if(ve(we),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ye&&cn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)ha(),Qt(),n.flags|=98560,o=!1;else if(o=js(n),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(c(318));if(o=n.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(c(317));o[Cn]=n}else Qt(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),o=!1}else kn!==null&&(Li(kn),kn=null),o=!0;if(!o)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(we.current&1)!==0?Ae===0&&(Ae=3):Oi())),n.updateQueue!==null&&(n.flags|=4),Qe(n),null);case 4:return Gt(),bi(e,n),e===null&&_r(n.stateNode.containerInfo),Qe(n),null;case 10:return Go(n.type._context),Qe(n),null;case 17:return nn(n.type)&&ks(),Qe(n),null;case 19:if(ve(we),o=n.memoizedState,o===null)return Qe(n),null;if(r=(n.flags&128)!==0,l=o.rendering,l===null)if(r)Wr(o,!1);else{if(Ae!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(l=Ds(e),l!==null){for(n.flags|=128,Wr(o,!1),r=l.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)o=t,e=r,o.flags&=14680066,l=o.alternate,l===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=l.childLanes,o.lanes=l.lanes,o.child=l.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=l.memoizedProps,o.memoizedState=l.memoizedState,o.updateQueue=l.updateQueue,o.type=l.type,e=l.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return he(we,we.current&1|2),n.child}e=e.sibling}o.tail!==null&&Ce()>nr&&(n.flags|=128,r=!0,Wr(o,!1),n.lanes=4194304)}else{if(!r)if(e=Ds(l),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),Wr(o,!0),o.tail===null&&o.tailMode==="hidden"&&!l.alternate&&!ye)return Qe(n),null}else 2*Ce()-o.renderingStartTime>nr&&t!==1073741824&&(n.flags|=128,r=!0,Wr(o,!1),n.lanes=4194304);o.isBackwards?(l.sibling=n.child,n.child=l):(t=o.last,t!==null?t.sibling=l:n.child=l,o.last=l)}return o.tail!==null?(n=o.tail,o.rendering=n,o.tail=n.sibling,o.renderingStartTime=Ce(),n.sibling=null,t=we.current,he(we,r?t&1|2:t&1),n):(Qe(n),null);case 22:case 23:return Ai(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&(n.mode&1)!==0?(dn&1073741824)!==0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),null;case 24:return null;case 25:return null}throw Error(c(156,n.tag))}function Dd(e,n){switch(Vo(n),n.tag){case 1:return nn(n.type)&&ks(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Gt(),ve(en),ve(Ve),si(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return ti(n),null;case 13:if(ve(we),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(c(340));Qt()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return ve(we),null;case 4:return Gt(),null;case 10:return Go(n.type._context),null;case 22:case 23:return Ai(),null;case 24:return null;default:return null}}var Ws=!1,Ke=!1,Pd=typeof WeakSet=="function"?WeakSet:Set,M=null;function Zt(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){Ee(e,n,r)}else t.current=null}function Ni(e,n,t){try{t()}catch(r){Ee(e,n,r)}}var fu=!1;function Ld(e,n){if(Ao=ls,e=Vl(),Co(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var s=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{t.nodeType,o.nodeType}catch{t=null;break e}var l=0,a=-1,u=-1,x=0,S=0,b=e,k=null;n:for(;;){for(var D;b!==t||s!==0&&b.nodeType!==3||(a=l+s),b!==o||r!==0&&b.nodeType!==3||(u=l+r),b.nodeType===3&&(l+=b.nodeValue.length),(D=b.firstChild)!==null;)k=b,b=D;for(;;){if(b===e)break n;if(k===t&&++x===s&&(a=l),k===o&&++S===r&&(u=l),(D=b.nextSibling)!==null)break;b=k,k=b.parentNode}b=D}t=a===-1||u===-1?null:{start:a,end:u}}else t=null}t=t||{start:0,end:0}}else t=null;for(Oo={focusedElem:e,selectionRange:t},ls=!1,M=n;M!==null;)if(n=M,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,M=e;else for(;M!==null;){n=M;try{var A=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(A!==null){var z=A.memoizedProps,_e=A.memoizedState,m=n.stateNode,d=m.getSnapshotBeforeUpdate(n.elementType===n.type?z:Sn(n.type,z),_e);m.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var g=n.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(c(163))}}catch(E){Ee(n,n.return,E)}if(e=n.sibling,e!==null){e.return=n.return,M=e;break}M=n.return}return A=fu,fu=!1,A}function $r(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&e)===e){var o=s.destroy;s.destroy=void 0,o!==void 0&&Ni(n,t,o)}s=s.next}while(s!==r)}}function $s(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function Ei(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function mu(e){var n=e.alternate;n!==null&&(e.alternate=null,mu(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Cn],delete n[Rr],delete n[Wo],delete n[gd],delete n[xd])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function hu(e){return e.tag===5||e.tag===3||e.tag===4}function gu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||hu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ji(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=ys));else if(r!==4&&(e=e.child,e!==null))for(ji(e,n,t),e=e.sibling;e!==null;)ji(e,n,t),e=e.sibling}function Ti(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ti(e,n,t),e=e.sibling;e!==null;)Ti(e,n,t),e=e.sibling}var $e=null,bn=!1;function it(e,n,t){for(t=t.child;t!==null;)xu(e,n,t),t=t.sibling}function xu(e,n,t){if(Tn&&typeof Tn.onCommitFiberUnmount=="function")try{Tn.onCommitFiberUnmount(ns,t)}catch{}switch(t.tag){case 5:Ke||Zt(t,n);case 6:var r=$e,s=bn;$e=null,it(e,n,t),$e=r,bn=s,$e!==null&&(bn?(e=$e,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):$e.removeChild(t.stateNode));break;case 18:$e!==null&&(bn?(e=$e,t=t.stateNode,e.nodeType===8?Fo(e.parentNode,t):e.nodeType===1&&Fo(e,t),wr(e)):Fo($e,t.stateNode));break;case 4:r=$e,s=bn,$e=t.stateNode.containerInfo,bn=!0,it(e,n,t),$e=r,bn=s;break;case 0:case 11:case 14:case 15:if(!Ke&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var o=s,l=o.destroy;o=o.tag,l!==void 0&&((o&2)!==0||(o&4)!==0)&&Ni(t,n,l),s=s.next}while(s!==r)}it(e,n,t);break;case 1:if(!Ke&&(Zt(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(a){Ee(t,n,a)}it(e,n,t);break;case 21:it(e,n,t);break;case 22:t.mode&1?(Ke=(r=Ke)||t.memoizedState!==null,it(e,n,t),Ke=r):it(e,n,t);break;default:it(e,n,t)}}function vu(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new Pd),n.forEach(function(r){var s=Bd.bind(null,e,r);t.has(r)||(t.add(r),r.then(s,s))})}}function Nn(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var s=t[r];try{var o=e,l=n,a=l;e:for(;a!==null;){switch(a.tag){case 5:$e=a.stateNode,bn=!1;break e;case 3:$e=a.stateNode.containerInfo,bn=!0;break e;case 4:$e=a.stateNode.containerInfo,bn=!0;break e}a=a.return}if($e===null)throw Error(c(160));xu(o,l,s),$e=null,bn=!1;var u=s.alternate;u!==null&&(u.return=null),s.return=null}catch(x){Ee(s,n,x)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)yu(n,e),n=n.sibling}function yu(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Nn(n,e),Rn(e),r&4){try{$r(3,e,e.return),$s(3,e)}catch(z){Ee(e,e.return,z)}try{$r(5,e,e.return)}catch(z){Ee(e,e.return,z)}}break;case 1:Nn(n,e),Rn(e),r&512&&t!==null&&Zt(t,t.return);break;case 5:if(Nn(n,e),Rn(e),r&512&&t!==null&&Zt(t,t.return),e.flags&32){var s=e.stateNode;try{gt(s,"")}catch(z){Ee(e,e.return,z)}}if(r&4&&(s=e.stateNode,s!=null)){var o=e.memoizedProps,l=t!==null?t.memoizedProps:o,a=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{a==="input"&&o.type==="radio"&&o.name!=null&&Bn(s,o),Ne(a,l);var x=Ne(a,o);for(l=0;l<u.length;l+=2){var S=u[l],b=u[l+1];S==="style"?J(s,b):S==="dangerouslySetInnerHTML"?Gr(s,b):S==="children"?gt(s,b):Oe(s,S,b,x)}switch(a){case"input":Hn(s,o);break;case"textarea":mt(s,o);break;case"select":var k=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!o.multiple;var D=o.value;D!=null?qn(s,!!o.multiple,D,!1):k!==!!o.multiple&&(o.defaultValue!=null?qn(s,!!o.multiple,o.defaultValue,!0):qn(s,!!o.multiple,o.multiple?[]:"",!1))}s[Rr]=o}catch(z){Ee(e,e.return,z)}}break;case 6:if(Nn(n,e),Rn(e),r&4){if(e.stateNode===null)throw Error(c(162));s=e.stateNode,o=e.memoizedProps;try{s.nodeValue=o}catch(z){Ee(e,e.return,z)}}break;case 3:if(Nn(n,e),Rn(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{wr(n.containerInfo)}catch(z){Ee(e,e.return,z)}break;case 4:Nn(n,e),Rn(e);break;case 13:Nn(n,e),Rn(e),s=e.child,s.flags&8192&&(o=s.memoizedState!==null,s.stateNode.isHidden=o,!o||s.alternate!==null&&s.alternate.memoizedState!==null||(Ii=Ce())),r&4&&vu(e);break;case 22:if(S=t!==null&&t.memoizedState!==null,e.mode&1?(Ke=(x=Ke)||S,Nn(n,e),Ke=x):Nn(n,e),Rn(e),r&8192){if(x=e.memoizedState!==null,(e.stateNode.isHidden=x)&&!S&&(e.mode&1)!==0)for(M=e,S=e.child;S!==null;){for(b=M=S;M!==null;){switch(k=M,D=k.child,k.tag){case 0:case 11:case 14:case 15:$r(4,k,k.return);break;case 1:Zt(k,k.return);var A=k.stateNode;if(typeof A.componentWillUnmount=="function"){r=k,t=k.return;try{n=r,A.props=n.memoizedProps,A.state=n.memoizedState,A.componentWillUnmount()}catch(z){Ee(r,t,z)}}break;case 5:Zt(k,k.return);break;case 22:if(k.memoizedState!==null){Su(b);continue}}D!==null?(D.return=k,M=D):Su(b)}S=S.sibling}e:for(S=null,b=e;;){if(b.tag===5){if(S===null){S=b;try{s=b.stateNode,x?(o=s.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(a=b.stateNode,u=b.memoizedProps.style,l=u!=null&&u.hasOwnProperty("display")?u.display:null,a.style.display=L("display",l))}catch(z){Ee(e,e.return,z)}}}else if(b.tag===6){if(S===null)try{b.stateNode.nodeValue=x?"":b.memoizedProps}catch(z){Ee(e,e.return,z)}}else if((b.tag!==22&&b.tag!==23||b.memoizedState===null||b===e)&&b.child!==null){b.child.return=b,b=b.child;continue}if(b===e)break e;for(;b.sibling===null;){if(b.return===null||b.return===e)break e;S===b&&(S=null),b=b.return}S===b&&(S=null),b.sibling.return=b.return,b=b.sibling}}break;case 19:Nn(n,e),Rn(e),r&4&&vu(e);break;case 21:break;default:Nn(n,e),Rn(e)}}function Rn(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(hu(t)){var r=t;break e}t=t.return}throw Error(c(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(gt(s,""),r.flags&=-33);var o=gu(e);Ti(e,o,s);break;case 3:case 4:var l=r.stateNode.containerInfo,a=gu(e);ji(e,a,l);break;default:throw Error(c(161))}}catch(u){Ee(e,e.return,u)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Md(e,n,t){M=e,wu(e)}function wu(e,n,t){for(var r=(e.mode&1)!==0;M!==null;){var s=M,o=s.child;if(s.tag===22&&r){var l=s.memoizedState!==null||Ws;if(!l){var a=s.alternate,u=a!==null&&a.memoizedState!==null||Ke;a=Ws;var x=Ke;if(Ws=l,(Ke=u)&&!x)for(M=s;M!==null;)l=M,u=l.child,l.tag===22&&l.memoizedState!==null?bu(s):u!==null?(u.return=l,M=u):bu(s);for(;o!==null;)M=o,wu(o),o=o.sibling;M=s,Ws=a,Ke=x}ku(e)}else(s.subtreeFlags&8772)!==0&&o!==null?(o.return=s,M=o):ku(e)}}function ku(e){for(;M!==null;){var n=M;if((n.flags&8772)!==0){var t=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:Ke||$s(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!Ke)if(t===null)r.componentDidMount();else{var s=n.elementType===n.type?t.memoizedProps:Sn(n.type,t.memoizedProps);r.componentDidUpdate(s,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=n.updateQueue;o!==null&&Sa(n,o,r);break;case 3:var l=n.updateQueue;if(l!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}Sa(n,l,t)}break;case 5:var a=n.stateNode;if(t===null&&n.flags&4){t=a;var u=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&t.focus();break;case"img":u.src&&(t.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var x=n.alternate;if(x!==null){var S=x.memoizedState;if(S!==null){var b=S.dehydrated;b!==null&&wr(b)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(c(163))}Ke||n.flags&512&&Ei(n)}catch(k){Ee(n,n.return,k)}}if(n===e){M=null;break}if(t=n.sibling,t!==null){t.return=n.return,M=t;break}M=n.return}}function Su(e){for(;M!==null;){var n=M;if(n===e){M=null;break}var t=n.sibling;if(t!==null){t.return=n.return,M=t;break}M=n.return}}function bu(e){for(;M!==null;){var n=M;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{$s(4,n)}catch(u){Ee(n,t,u)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var s=n.return;try{r.componentDidMount()}catch(u){Ee(n,s,u)}}var o=n.return;try{Ei(n)}catch(u){Ee(n,o,u)}break;case 5:var l=n.return;try{Ei(n)}catch(u){Ee(n,l,u)}}}catch(u){Ee(n,n.return,u)}if(n===e){M=null;break}var a=n.sibling;if(a!==null){a.return=n.return,M=a;break}M=n.return}}var Ad=Math.ceil,Bs=ue.ReactCurrentDispatcher,Ci=ue.ReactCurrentOwner,gn=ue.ReactCurrentBatchConfig,oe=0,Ue=null,Re=null,Be=0,dn=0,er=nt(0),Ae=0,Br=null,Et=0,Hs=0,_i=0,Hr=null,rn=null,Ii=0,nr=1/0,Fn=null,Vs=!1,Ri=null,lt=null,qs=!1,at=null,Qs=0,Vr=0,Di=null,Ks=-1,Ys=0;function Ge(){return(oe&6)!==0?Ce():Ks!==-1?Ks:Ks=Ce()}function ut(e){return(e.mode&1)===0?1:(oe&2)!==0&&Be!==0?Be&-Be:yd.transition!==null?(Ys===0&&(Ys=gl()),Ys):(e=me,e!==0||(e=window.event,e=e===void 0?16:El(e.type)),e)}function En(e,n,t,r){if(50<Vr)throw Vr=0,Di=null,Error(c(185));hr(e,t,r),((oe&2)===0||e!==Ue)&&(e===Ue&&((oe&2)===0&&(Hs|=t),Ae===4&&ct(e,Be)),sn(e,r),t===1&&oe===0&&(n.mode&1)===0&&(nr=Ce()+500,bs&&rt()))}function sn(e,n){var t=e.callbackNode;yc(e,n);var r=ss(e,e===Ue?Be:0);if(r===0)t!==null&&fl(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&fl(t),n===1)e.tag===0?vd(Eu.bind(null,e)):ca(Eu.bind(null,e)),md(function(){(oe&6)===0&&rt()}),t=null;else{switch(xl(r)){case 1:t=co;break;case 4:t=ml;break;case 16:t=es;break;case 536870912:t=hl;break;default:t=es}t=Pu(t,Nu.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Nu(e,n){if(Ks=-1,Ys=0,(oe&6)!==0)throw Error(c(327));var t=e.callbackNode;if(tr()&&e.callbackNode!==t)return null;var r=ss(e,e===Ue?Be:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||n)n=Xs(e,r);else{n=r;var s=oe;oe|=2;var o=Tu();(Ue!==e||Be!==n)&&(Fn=null,nr=Ce()+500,Tt(e,n));do try{Ud();break}catch(a){ju(e,a)}while(!0);Xo(),Bs.current=o,oe=s,Re!==null?n=0:(Ue=null,Be=0,n=Ae)}if(n!==0){if(n===2&&(s=po(e),s!==0&&(r=s,n=Pi(e,s))),n===1)throw t=Br,Tt(e,0),ct(e,r),sn(e,Ce()),t;if(n===6)ct(e,r);else{if(s=e.current.alternate,(r&30)===0&&!Od(s)&&(n=Xs(e,r),n===2&&(o=po(e),o!==0&&(r=o,n=Pi(e,o))),n===1))throw t=Br,Tt(e,0),ct(e,r),sn(e,Ce()),t;switch(e.finishedWork=s,e.finishedLanes=r,n){case 0:case 1:throw Error(c(345));case 2:Ct(e,rn,Fn);break;case 3:if(ct(e,r),(r&130023424)===r&&(n=Ii+500-Ce(),10<n)){if(ss(e,0)!==0)break;if(s=e.suspendedLanes,(s&r)!==r){Ge(),e.pingedLanes|=e.suspendedLanes&s;break}e.timeoutHandle=Uo(Ct.bind(null,e,rn,Fn),n);break}Ct(e,rn,Fn);break;case 4:if(ct(e,r),(r&4194240)===r)break;for(n=e.eventTimes,s=-1;0<r;){var l=31-yn(r);o=1<<l,l=n[l],l>s&&(s=l),r&=~o}if(r=s,r=Ce()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Ad(r/1960))-r,10<r){e.timeoutHandle=Uo(Ct.bind(null,e,rn,Fn),r);break}Ct(e,rn,Fn);break;case 5:Ct(e,rn,Fn);break;default:throw Error(c(329))}}}return sn(e,Ce()),e.callbackNode===t?Nu.bind(null,e):null}function Pi(e,n){var t=Hr;return e.current.memoizedState.isDehydrated&&(Tt(e,n).flags|=256),e=Xs(e,n),e!==2&&(n=rn,rn=t,n!==null&&Li(n)),e}function Li(e){rn===null?rn=e:rn.push.apply(rn,e)}function Od(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var s=t[r],o=s.getSnapshot;s=s.value;try{if(!wn(o(),s))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ct(e,n){for(n&=~_i,n&=~Hs,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-yn(n),r=1<<t;e[t]=-1,n&=~r}}function Eu(e){if((oe&6)!==0)throw Error(c(327));tr();var n=ss(e,0);if((n&1)===0)return sn(e,Ce()),null;var t=Xs(e,n);if(e.tag!==0&&t===2){var r=po(e);r!==0&&(n=r,t=Pi(e,r))}if(t===1)throw t=Br,Tt(e,0),ct(e,n),sn(e,Ce()),t;if(t===6)throw Error(c(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Ct(e,rn,Fn),sn(e,Ce()),null}function Mi(e,n){var t=oe;oe|=1;try{return e(n)}finally{oe=t,oe===0&&(nr=Ce()+500,bs&&rt())}}function jt(e){at!==null&&at.tag===0&&(oe&6)===0&&tr();var n=oe;oe|=1;var t=gn.transition,r=me;try{if(gn.transition=null,me=1,e)return e()}finally{me=r,gn.transition=t,oe=n,(oe&6)===0&&rt()}}function Ai(){dn=er.current,ve(er)}function Tt(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,fd(t)),Re!==null)for(t=Re.return;t!==null;){var r=t;switch(Vo(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ks();break;case 3:Gt(),ve(en),ve(Ve),si();break;case 5:ti(r);break;case 4:Gt();break;case 13:ve(we);break;case 19:ve(we);break;case 10:Go(r.type._context);break;case 22:case 23:Ai()}t=t.return}if(Ue=e,Re=e=dt(e.current,null),Be=dn=n,Ae=0,Br=null,_i=Hs=Et=0,rn=Hr=null,St!==null){for(n=0;n<St.length;n++)if(t=St[n],r=t.interleaved,r!==null){t.interleaved=null;var s=r.next,o=t.pending;if(o!==null){var l=o.next;o.next=s,r.next=l}t.pending=r}St=null}return e}function ju(e,n){do{var t=Re;try{if(Xo(),Ps.current=Os,Ls){for(var r=ke.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}Ls=!1}if(Nt=0,ze=Me=ke=null,Or=!1,zr=0,Ci.current=null,t===null||t.return===null){Ae=1,Br=n,Re=null;break}e:{var o=e,l=t.return,a=t,u=n;if(n=Be,a.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var x=u,S=a,b=S.tag;if((S.mode&1)===0&&(b===0||b===11||b===15)){var k=S.alternate;k?(S.updateQueue=k.updateQueue,S.memoizedState=k.memoizedState,S.lanes=k.lanes):(S.updateQueue=null,S.memoizedState=null)}var D=Ga(l);if(D!==null){D.flags&=-257,Ja(D,l,a,o,n),D.mode&1&&Xa(o,x,n),n=D,u=x;var A=n.updateQueue;if(A===null){var z=new Set;z.add(u),n.updateQueue=z}else A.add(u);break e}else{if((n&1)===0){Xa(o,x,n),Oi();break e}u=Error(c(426))}}else if(ye&&a.mode&1){var _e=Ga(l);if(_e!==null){(_e.flags&65536)===0&&(_e.flags|=256),Ja(_e,l,a,o,n),Ko(Jt(u,a));break e}}o=u=Jt(u,a),Ae!==4&&(Ae=2),Hr===null?Hr=[o]:Hr.push(o),o=l;do{switch(o.tag){case 3:o.flags|=65536,n&=-n,o.lanes|=n;var m=Ka(o,u,n);ka(o,m);break e;case 1:a=u;var d=o.type,g=o.stateNode;if((o.flags&128)===0&&(typeof d.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(lt===null||!lt.has(g)))){o.flags|=65536,n&=-n,o.lanes|=n;var E=Ya(o,a,n);ka(o,E);break e}}o=o.return}while(o!==null)}_u(t)}catch(U){n=U,Re===t&&t!==null&&(Re=t=t.return);continue}break}while(!0)}function Tu(){var e=Bs.current;return Bs.current=Os,e===null?Os:e}function Oi(){(Ae===0||Ae===3||Ae===2)&&(Ae=4),Ue===null||(Et&268435455)===0&&(Hs&268435455)===0||ct(Ue,Be)}function Xs(e,n){var t=oe;oe|=2;var r=Tu();(Ue!==e||Be!==n)&&(Fn=null,Tt(e,n));do try{zd();break}catch(s){ju(e,s)}while(!0);if(Xo(),oe=t,Bs.current=r,Re!==null)throw Error(c(261));return Ue=null,Be=0,Ae}function zd(){for(;Re!==null;)Cu(Re)}function Ud(){for(;Re!==null&&!cc();)Cu(Re)}function Cu(e){var n=Du(e.alternate,e,dn);e.memoizedProps=e.pendingProps,n===null?_u(e):Re=n,Ci.current=null}function _u(e){var n=e;do{var t=n.alternate;if(e=n.return,(n.flags&32768)===0){if(t=Rd(t,n,dn),t!==null){Re=t;return}}else{if(t=Dd(t,n),t!==null){t.flags&=32767,Re=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ae=6,Re=null;return}}if(n=n.sibling,n!==null){Re=n;return}Re=n=e}while(n!==null);Ae===0&&(Ae=5)}function Ct(e,n,t){var r=me,s=gn.transition;try{gn.transition=null,me=1,Fd(e,n,t,r)}finally{gn.transition=s,me=r}return null}function Fd(e,n,t,r){do tr();while(at!==null);if((oe&6)!==0)throw Error(c(327));t=e.finishedWork;var s=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(c(177));e.callbackNode=null,e.callbackPriority=0;var o=t.lanes|t.childLanes;if(wc(e,o),e===Ue&&(Re=Ue=null,Be=0),(t.subtreeFlags&2064)===0&&(t.flags&2064)===0||qs||(qs=!0,Pu(es,function(){return tr(),null})),o=(t.flags&15990)!==0,(t.subtreeFlags&15990)!==0||o){o=gn.transition,gn.transition=null;var l=me;me=1;var a=oe;oe|=4,Ci.current=null,Ld(e,t),yu(t,e),id(Oo),ls=!!Ao,Oo=Ao=null,e.current=t,Md(t),dc(),oe=a,me=l,gn.transition=o}else e.current=t;if(qs&&(qs=!1,at=e,Qs=s),o=e.pendingLanes,o===0&&(lt=null),mc(t.stateNode),sn(e,Ce()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)s=n[t],r(s.value,{componentStack:s.stack,digest:s.digest});if(Vs)throw Vs=!1,e=Ri,Ri=null,e;return(Qs&1)!==0&&e.tag!==0&&tr(),o=e.pendingLanes,(o&1)!==0?e===Di?Vr++:(Vr=0,Di=e):Vr=0,rt(),null}function tr(){if(at!==null){var e=xl(Qs),n=gn.transition,t=me;try{if(gn.transition=null,me=16>e?16:e,at===null)var r=!1;else{if(e=at,at=null,Qs=0,(oe&6)!==0)throw Error(c(331));var s=oe;for(oe|=4,M=e.current;M!==null;){var o=M,l=o.child;if((M.flags&16)!==0){var a=o.deletions;if(a!==null){for(var u=0;u<a.length;u++){var x=a[u];for(M=x;M!==null;){var S=M;switch(S.tag){case 0:case 11:case 15:$r(8,S,o)}var b=S.child;if(b!==null)b.return=S,M=b;else for(;M!==null;){S=M;var k=S.sibling,D=S.return;if(mu(S),S===x){M=null;break}if(k!==null){k.return=D,M=k;break}M=D}}}var A=o.alternate;if(A!==null){var z=A.child;if(z!==null){A.child=null;do{var _e=z.sibling;z.sibling=null,z=_e}while(z!==null)}}M=o}}if((o.subtreeFlags&2064)!==0&&l!==null)l.return=o,M=l;else e:for(;M!==null;){if(o=M,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:$r(9,o,o.return)}var m=o.sibling;if(m!==null){m.return=o.return,M=m;break e}M=o.return}}var d=e.current;for(M=d;M!==null;){l=M;var g=l.child;if((l.subtreeFlags&2064)!==0&&g!==null)g.return=l,M=g;else e:for(l=d;M!==null;){if(a=M,(a.flags&2048)!==0)try{switch(a.tag){case 0:case 11:case 15:$s(9,a)}}catch(U){Ee(a,a.return,U)}if(a===l){M=null;break e}var E=a.sibling;if(E!==null){E.return=a.return,M=E;break e}M=a.return}}if(oe=s,rt(),Tn&&typeof Tn.onPostCommitFiberRoot=="function")try{Tn.onPostCommitFiberRoot(ns,e)}catch{}r=!0}return r}finally{me=t,gn.transition=n}}return!1}function Iu(e,n,t){n=Jt(t,n),n=Ka(e,n,1),e=ot(e,n,1),n=Ge(),e!==null&&(hr(e,1,n),sn(e,n))}function Ee(e,n,t){if(e.tag===3)Iu(e,e,t);else for(;n!==null;){if(n.tag===3){Iu(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(lt===null||!lt.has(r))){e=Jt(t,e),e=Ya(n,e,1),n=ot(n,e,1),e=Ge(),n!==null&&(hr(n,1,e),sn(n,e));break}}n=n.return}}function Wd(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=Ge(),e.pingedLanes|=e.suspendedLanes&t,Ue===e&&(Be&t)===t&&(Ae===4||Ae===3&&(Be&130023424)===Be&&500>Ce()-Ii?Tt(e,0):_i|=t),sn(e,n)}function Ru(e,n){n===0&&((e.mode&1)===0?n=1:(n=rs,rs<<=1,(rs&130023424)===0&&(rs=4194304)));var t=Ge();e=On(e,n),e!==null&&(hr(e,n,t),sn(e,t))}function $d(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Ru(e,t)}function Bd(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,s=e.memoizedState;s!==null&&(t=s.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(c(314))}r!==null&&r.delete(n),Ru(e,t)}var Du;Du=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||en.current)tn=!0;else{if((e.lanes&t)===0&&(n.flags&128)===0)return tn=!1,Id(e,n,t);tn=(e.flags&131072)!==0}else tn=!1,ye&&(n.flags&1048576)!==0&&da(n,Es,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;Fs(e,n),e=n.pendingProps;var s=Ht(n,Ve.current);Xt(n,t),s=li(null,n,r,e,s,t);var o=ai();return n.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,nn(r)?(o=!0,Ss(n)):o=!1,n.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,ei(n),s.updater=zs,n.stateNode=s,s._reactInternals=n,mi(n,r,e,t),n=vi(null,n,r,!0,o,t)):(n.tag=0,ye&&o&&Ho(n),Xe(null,n,s,t),n=n.child),n;case 16:r=n.elementType;e:{switch(Fs(e,n),e=n.pendingProps,s=r._init,r=s(r._payload),n.type=r,s=n.tag=Vd(r),e=Sn(r,e),s){case 0:n=xi(null,n,r,e,t);break e;case 1:n=su(null,n,r,e,t);break e;case 11:n=Za(null,n,r,e,t);break e;case 14:n=eu(null,n,r,Sn(r.type,e),t);break e}throw Error(c(306,r,""))}return n;case 0:return r=n.type,s=n.pendingProps,s=n.elementType===r?s:Sn(r,s),xi(e,n,r,s,t);case 1:return r=n.type,s=n.pendingProps,s=n.elementType===r?s:Sn(r,s),su(e,n,r,s,t);case 3:e:{if(ou(n),e===null)throw Error(c(387));r=n.pendingProps,o=n.memoizedState,s=o.element,wa(e,n),Rs(n,r,null,t);var l=n.memoizedState;if(r=l.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},n.updateQueue.baseState=o,n.memoizedState=o,n.flags&256){s=Jt(Error(c(423)),n),n=iu(e,n,r,t,s);break e}else if(r!==s){s=Jt(Error(c(424)),n),n=iu(e,n,r,t,s);break e}else for(cn=et(n.stateNode.containerInfo.firstChild),un=n,ye=!0,kn=null,t=va(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Qt(),r===s){n=Un(e,n,t);break e}Xe(e,n,r,t)}n=n.child}return n;case 5:return ba(n),e===null&&Qo(n),r=n.type,s=n.pendingProps,o=e!==null?e.memoizedProps:null,l=s.children,zo(r,s)?l=null:o!==null&&zo(r,o)&&(n.flags|=32),ru(e,n),Xe(e,n,l,t),n.child;case 6:return e===null&&Qo(n),null;case 13:return lu(e,n,t);case 4:return ni(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Kt(n,null,r,t):Xe(e,n,r,t),n.child;case 11:return r=n.type,s=n.pendingProps,s=n.elementType===r?s:Sn(r,s),Za(e,n,r,s,t);case 7:return Xe(e,n,n.pendingProps,t),n.child;case 8:return Xe(e,n,n.pendingProps.children,t),n.child;case 12:return Xe(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,s=n.pendingProps,o=n.memoizedProps,l=s.value,he(Cs,r._currentValue),r._currentValue=l,o!==null)if(wn(o.value,l)){if(o.children===s.children&&!en.current){n=Un(e,n,t);break e}}else for(o=n.child,o!==null&&(o.return=n);o!==null;){var a=o.dependencies;if(a!==null){l=o.child;for(var u=a.firstContext;u!==null;){if(u.context===r){if(o.tag===1){u=zn(-1,t&-t),u.tag=2;var x=o.updateQueue;if(x!==null){x=x.shared;var S=x.pending;S===null?u.next=u:(u.next=S.next,S.next=u),x.pending=u}}o.lanes|=t,u=o.alternate,u!==null&&(u.lanes|=t),Jo(o.return,t,n),a.lanes|=t;break}u=u.next}}else if(o.tag===10)l=o.type===n.type?null:o.child;else if(o.tag===18){if(l=o.return,l===null)throw Error(c(341));l.lanes|=t,a=l.alternate,a!==null&&(a.lanes|=t),Jo(l,t,n),l=o.sibling}else l=o.child;if(l!==null)l.return=o;else for(l=o;l!==null;){if(l===n){l=null;break}if(o=l.sibling,o!==null){o.return=l.return,l=o;break}l=l.return}o=l}Xe(e,n,s.children,t),n=n.child}return n;case 9:return s=n.type,r=n.pendingProps.children,Xt(n,t),s=mn(s),r=r(s),n.flags|=1,Xe(e,n,r,t),n.child;case 14:return r=n.type,s=Sn(r,n.pendingProps),s=Sn(r.type,s),eu(e,n,r,s,t);case 15:return nu(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,s=n.pendingProps,s=n.elementType===r?s:Sn(r,s),Fs(e,n),n.tag=1,nn(r)?(e=!0,Ss(n)):e=!1,Xt(n,t),qa(n,r,s),mi(n,r,s,t),vi(null,n,r,!0,e,t);case 19:return uu(e,n,t);case 22:return tu(e,n,t)}throw Error(c(156,n.tag))};function Pu(e,n){return pl(e,n)}function Hd(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xn(e,n,t,r){return new Hd(e,n,t,r)}function zi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Vd(e){if(typeof e=="function")return zi(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ze)return 11;if(e===q)return 14}return 2}function dt(e,n){var t=e.alternate;return t===null?(t=xn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function Gs(e,n,t,r,s,o){var l=2;if(r=e,typeof e=="function")zi(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case Te:return _t(t.children,s,o,n);case Pe:l=8,s|=8;break;case Je:return e=xn(12,t,n,s|2),e.elementType=Je,e.lanes=o,e;case Ie:return e=xn(13,t,n,s),e.elementType=Ie,e.lanes=o,e;case y:return e=xn(19,t,n,s),e.elementType=y,e.lanes=o,e;case W:return Js(t,s,o,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Le:l=10;break e;case ne:l=9;break e;case Ze:l=11;break e;case q:l=14;break e;case B:l=16,r=null;break e}throw Error(c(130,e==null?e:typeof e,""))}return n=xn(l,t,n,s),n.elementType=e,n.type=r,n.lanes=o,n}function _t(e,n,t,r){return e=xn(7,e,r,n),e.lanes=t,e}function Js(e,n,t,r){return e=xn(22,e,r,n),e.elementType=W,e.lanes=t,e.stateNode={isHidden:!1},e}function Ui(e,n,t){return e=xn(6,e,null,n),e.lanes=t,e}function Fi(e,n,t){return n=xn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function qd(e,n,t,r,s){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=fo(0),this.expirationTimes=fo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fo(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Wi(e,n,t,r,s,o,l,a,u){return e=new qd(e,n,t,a,u),n===1?(n=1,o===!0&&(n|=8)):n=0,o=xn(3,null,null,n),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},ei(o),e}function Qd(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ge,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function Lu(e){if(!e)return tt;e=e._reactInternals;e:{if(xt(e)!==e||e.tag!==1)throw Error(c(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(nn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(c(171))}if(e.tag===1){var t=e.type;if(nn(t))return aa(e,t,n)}return n}function Mu(e,n,t,r,s,o,l,a,u){return e=Wi(t,r,!0,e,s,o,l,a,u),e.context=Lu(null),t=e.current,r=Ge(),s=ut(t),o=zn(r,s),o.callback=n??null,ot(t,o,s),e.current.lanes=s,hr(e,s,r),sn(e,r),e}function Zs(e,n,t,r){var s=n.current,o=Ge(),l=ut(s);return t=Lu(t),n.context===null?n.context=t:n.pendingContext=t,n=zn(o,l),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=ot(s,n,l),e!==null&&(En(e,s,l,o),Is(e,s,l)),l}function eo(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Au(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function $i(e,n){Au(e,n),(e=e.alternate)&&Au(e,n)}function Kd(){return null}var Ou=typeof reportError=="function"?reportError:function(e){console.error(e)};function Bi(e){this._internalRoot=e}no.prototype.render=Bi.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(c(409));Zs(e,n,null,null)},no.prototype.unmount=Bi.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;jt(function(){Zs(null,e,null,null)}),n[Pn]=null}};function no(e){this._internalRoot=e}no.prototype.unstable_scheduleHydration=function(e){if(e){var n=wl();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Gn.length&&n!==0&&n<Gn[t].priority;t++);Gn.splice(t,0,e),t===0&&bl(e)}};function Hi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function to(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function zu(){}function Yd(e,n,t,r,s){if(s){if(typeof r=="function"){var o=r;r=function(){var x=eo(l);o.call(x)}}var l=Mu(n,r,e,0,null,!1,!1,"",zu);return e._reactRootContainer=l,e[Pn]=l.current,_r(e.nodeType===8?e.parentNode:e),jt(),l}for(;s=e.lastChild;)e.removeChild(s);if(typeof r=="function"){var a=r;r=function(){var x=eo(u);a.call(x)}}var u=Wi(e,0,!1,null,null,!1,!1,"",zu);return e._reactRootContainer=u,e[Pn]=u.current,_r(e.nodeType===8?e.parentNode:e),jt(function(){Zs(n,u,t,r)}),u}function ro(e,n,t,r,s){var o=t._reactRootContainer;if(o){var l=o;if(typeof s=="function"){var a=s;s=function(){var u=eo(l);a.call(u)}}Zs(n,l,e,s)}else l=Yd(t,n,e,s,r);return eo(l)}vl=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=mr(n.pendingLanes);t!==0&&(mo(n,t|1),sn(n,Ce()),(oe&6)===0&&(nr=Ce()+500,rt()))}break;case 13:jt(function(){var r=On(e,1);if(r!==null){var s=Ge();En(r,e,1,s)}}),$i(e,1)}},ho=function(e){if(e.tag===13){var n=On(e,134217728);if(n!==null){var t=Ge();En(n,e,134217728,t)}$i(e,134217728)}},yl=function(e){if(e.tag===13){var n=ut(e),t=On(e,n);if(t!==null){var r=Ge();En(t,e,n,r)}$i(e,n)}},wl=function(){return me},kl=function(e,n){var t=me;try{return me=e,n()}finally{me=t}},cr=function(e,n,t){switch(n){case"input":if(Hn(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var s=ws(r);if(!s)throw Error(c(90));ir(r),Hn(r,s)}}}break;case"textarea":mt(e,t);break;case"select":n=t.value,n!=null&&qn(e,!!t.multiple,n,!1)}},ol=Mi,il=jt;var Xd={usingClientEntryPoint:!1,Events:[Dr,$t,ws,rl,sl,Mi]},qr={findFiberByHostInstance:vt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Gd={bundleType:qr.bundleType,version:qr.version,rendererPackageName:qr.rendererPackageName,rendererConfig:qr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ue.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=cl(e),e===null?null:e.stateNode},findFiberByHostInstance:qr.findFiberByHostInstance||Kd,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var so=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!so.isDisabled&&so.supportsFiber)try{ns=so.inject(Gd),Tn=so}catch{}}return on.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Xd,on.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Hi(n))throw Error(c(200));return Qd(e,n,null,t)},on.createRoot=function(e,n){if(!Hi(e))throw Error(c(299));var t=!1,r="",s=Ou;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),n=Wi(e,1,!1,null,null,t,!1,r,s),e[Pn]=n.current,_r(e.nodeType===8?e.parentNode:e),new Bi(n)},on.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=cl(n),e=e===null?null:e.stateNode,e},on.flushSync=function(e){return jt(e)},on.hydrate=function(e,n,t){if(!to(n))throw Error(c(200));return ro(null,e,n,!0,t)},on.hydrateRoot=function(e,n,t){if(!Hi(e))throw Error(c(405));var r=t!=null&&t.hydratedSources||null,s=!1,o="",l=Ou;if(t!=null&&(t.unstable_strictMode===!0&&(s=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),n=Mu(n,null,e,1,t??null,s,!1,o,l),e[Pn]=n.current,_r(e),r)for(e=0;e<r.length;e++)t=r[e],s=t._getVersion,s=s(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,s]:n.mutableSourceEagerHydrationData.push(t,s);return new no(n)},on.render=function(e,n,t){if(!to(n))throw Error(c(200));return ro(null,e,n,!1,t)},on.unmountComponentAtNode=function(e){if(!to(e))throw Error(c(40));return e._reactRootContainer?(jt(function(){ro(null,null,e,!1,function(){e._reactRootContainer=null,e[Pn]=null})}),!0):!1},on.unstable_batchedUpdates=Mi,on.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!to(t))throw Error(c(200));if(e==null||e._reactInternals===void 0)throw Error(c(38));return ro(e,n,t,!1,r)},on.version="18.3.1-next-f1338f8080-20240426",on}var qu;function ip(){if(qu)return Qi.exports;qu=1;function h(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h)}catch(v){console.error(v)}}return h(),Qi.exports=op(),Qi.exports}var Qu;function lp(){if(Qu)return oo;Qu=1;var h=ip();return oo.createRoot=h.createRoot,oo.hydrateRoot=h.hydrateRoot,oo}var ap=lp();const up=Zd(ap);var P=el();class cp{constructor(v){this.o=v,this.kind="rtc",this.onState=()=>{},this.onMsg=()=>{},this.onStream=()=>{},this.onRtt=()=>{},this.ws=null,this.pc=null,this.dc=null,this.pingT=null,this.iceQ=[],this.myId="",this.closed=!1,this.start()}setState(v,c){this.onState(v,c)}start(){this.setState("signal",this.o.broker);let v;try{v=new WebSocket(this.o.broker)}catch{this.setState("error","Некорректный адрес брокера");return}this.ws=v;const c=window.setTimeout(()=>{v.readyState!==WebSocket.OPEN&&(v.close(),this.setState("error","Брокер не отвечает (таймаут 8 c). Проверьте адрес сервера."))},8e3);v.onopen=()=>v.send(JSON.stringify({t:"hello",role:"operator",name:this.o.name})),v.onmessage=j=>{clearTimeout(c),this.signal(JSON.parse(j.data))},v.onerror=()=>{this.closed||this.setState("error","Ошибка соединения с брокером")},v.onclose=()=>{this.closed||this.setState("closed","Сигнальный канал закрыт")}}sendSig(v){var c;((c=this.ws)==null?void 0:c.readyState)===WebSocket.OPEN&&this.ws.send(JSON.stringify(v))}async signal(v){switch(v.t){case"hello-ok":this.myId=v.id,this.sendSig({t:"call",to:this.o.peerId.replace(/\s/g,""),pass:this.o.pass}),this.setState("waiting","Запрос доставлен — ждём подтверждения на хосте");break;case"busy":this.setState("busy","Агент занят другим сеансом");break;case"error":this.setState("error",v.msg??"Ошибка сервера");break;case"decline":this.setState("declined",v.reason??"Запрос отклонён на хосте");break;case"pong":this.onRtt(Date.now()-v.ts);break;case"accept":await this.negotiate();break;case"answer":this.pc&&v.sdp&&(await this.pc.setRemoteDescription({type:"answer",sdp:v.sdp}),await this.flushIce());break;case"ice":if(v.cand)if(this.pc&&this.pc.remoteDescription)try{await this.pc.addIceCandidate(v.cand)}catch{}else this.iceQ.push(v.cand);break;case"session-ack":this.onMsg({t:"chat",from:"system",msg:`Сеанс №${v.sid} зарегистрирован сервером`,ts:Date.now()});break}}async flushIce(){var c;const v=this.iceQ;this.iceQ=[];for(const j of v)try{await((c=this.pc)==null?void 0:c.addIceCandidate(j))}catch{}}async negotiate(){this.setState("ice","Доступ разрешён — строим защищённый P2P-канал"),this.pc=new RTCPeerConnection({iceServers:this.o.ice}),this.pc.addTransceiver("video",{direction:"recvonly"}),this.dc=this.pc.createDataChannel("most"),this.bindDc(this.dc),this.pc.ontrack=c=>this.onStream(c.streams[0]??new MediaStream([c.track])),this.pc.onicecandidate=c=>{var j;return this.sendSig({t:"ice",to:this.o.peerId.replace(/\s/g,""),cand:((j=c.candidate)==null?void 0:j.toJSON())??null})},this.pc.onconnectionstatechange=()=>{var j;const c=(j=this.pc)==null?void 0:j.connectionState;(c==="failed"||c==="disconnected")&&this.setState("closed","P2P-соединение разорвано ("+c+")")};const v=await this.pc.createOffer();await this.pc.setLocalDescription(v),this.sendSig({t:"offer",to:this.o.peerId.replace(/\s/g,""),sdp:v.sdp}),this.pingT=window.setInterval(()=>this.sendSig({t:"ping",ts:Date.now()}),2500)}bindDc(v){v.onopen=()=>{this.setState("live"),this.send({t:"ping",ts:Date.now()})},v.onclose=()=>{this.closed||this.setState("closed","Хост завершил сеанс")},v.onmessage=c=>{if(typeof c.data=="string"){const j=JSON.parse(c.data);j.t==="pong"?this.onRtt(Date.now()-j.ts):this.onMsg(j)}}}send(v){var c;((c=this.dc)==null?void 0:c.readyState)==="open"?this.dc.send(JSON.stringify(v)):v.t==="ping"&&this.sendSig(v)}close(v){var c,j,T;this.closed=!0,this.pingT&&clearInterval(this.pingT);try{this.sendSig({t:"session-end",sid:0,reason:v??"Оператор завершил сеанс"})}catch{}(c=this.dc)==null||c.close(),(j=this.pc)==null||j.close(),(T=this.ws)==null||T.close(),this.setState("closed",v??"Сеанс завершён")}}const nl="most-operator-v1",nc="wss://signal.most.example/ws";function Gi(h,v){try{const c=localStorage.getItem(nl+":"+h);return c?{...v,...JSON.parse(c)}:v}catch{return v}}function tc(h){try{return JSON.parse(localStorage.getItem(nl+":"+h)??"[]")}catch{return[]}}function or(h,v){try{localStorage.setItem(nl+":"+h,JSON.stringify(v))}catch{}}function Ji(){return tc("journal").filter(h=>h.kind!=="demo")}const dp={brokerMode:"custom",customUrl:"ws://127.0.0.1:8787/ws",name:"Оператор",stun:"stun:127.0.0.1:3478",turnUrl:"",turnUser:"most",turnCred:"most-turn-2026"},Kr=h=>h.replace(/\D/g,"").replace(/(\d{3})(\d{3})(\d{0,3})/,(v,c,j,T)=>T?`${c} ${j} ${T}`:`${c} ${j}`.trim()),pp=h=>h>=3600?`${Math.floor(h/3600)} ч ${Math.floor(h%3600/60)} мин`:h>=60?`${Math.floor(h/60)} мин ${h%60} с`:`${h} с`,Ku=h=>h>1048576?(h/1048576).toFixed(1)+" МБ":h>1024?(h/1024).toFixed(0)+" КБ":h+" Б",Yu=h=>{const v=Date.now()-h;return v<6e4?"только что":v<36e5?Math.floor(v/6e4)+" мин назад":v<864e5?Math.floor(v/36e5)+" ч назад":Math.floor(v/864e5)+" дн назад"},fp=h=>{const v=[{urls:h.stun||"stun:127.0.0.1:3478"}];return h.turnUrl&&v.push({urls:h.turnUrl,username:h.turnUser,credential:h.turnCred}),v},mp=h=>h.brokerMode==="cloud"?nc:h.customUrl;function hp(h){const v=Ji();v.unshift(h),or("journal",v.slice(0,100))}const io={idle:"Готов к подключению",signal:"Соединяемся с брокером…",waiting:"Ждём «Принять» на хосте…",ice:"Строим защищённый P2P-канал…",live:"Сеанс активен",closed:"Сеанс завершён",declined:"Отклонено на хосте",busy:"Агент занят",error:"Ошибка подключения"};function gp({notify:h,prefillId:v}){const[c,j]=P.useState(()=>Gi("settings",dp)),[T,_]=P.useState(!1),[R,K]=P.useState(""),[$,le]=P.useState(""),[O,ae]=P.useState("idle"),[X,Se]=P.useState(""),[ce,de]=P.useState(null),[Y,We]=P.useState(0),[je,Oe]=P.useState(null),[ue,De]=P.useState(null),[ge,Te]=P.useState({fps:0,kbps:0}),[Pe,Je]=P.useState(null),[Le,ne]=P.useState(null),[Ze,Ie]=P.useState([]),[y,q]=P.useState(""),[B,W]=P.useState([]),[N,F]=P.useState(()=>tc("book")),[C,p]=P.useState(()=>Ji()),[w,ee]=P.useState("contain"),[G,se]=P.useState(!1),[te,pe]=P.useState(!1),Z=P.useRef(null),fe=P.useRef(null),He=P.useRef(null),ft=P.useRef(null),ir=P.useRef(null),Wn=P.useRef([]),$n=P.useRef(new Map),lr=P.useRef(0),Bn=P.useRef(0),Hn=P.useRef("idle"),ar=mp(c),Dn=P.useCallback((f,I)=>{Hn.current=f,ae(f),Se(I??"")},[]);P.useEffect(()=>{v&&K(v)},[v]),P.useEffect(()=>{if(!ce)return;const f=setInterval(()=>We(Math.floor((Date.now()-ce.start)/1e3)),1e3);return()=>clearInterval(f)},[ce]),P.useEffect(()=>{const f=fe.current;f&&je&&(f.srcObject=je,f.play().catch(()=>{}))},[je,O]);const Vn=P.useCallback(f=>{switch(f.t){case"chat":Ie(I=>[...I,{from:f.from==="agent"?"agent":"system",msg:f.msg,ts:f.ts}]),Hn.current==="live"&&ne(I=>I??"chat");break;case"stats":Te({fps:f.fps,kbps:f.kbps});break;case"screen-info":Je({w:f.w,h:f.h});break;case"file-meta":$n.current.set(f.fid,{name:f.name,parts:[],size:f.size}),W(I=>[...I,{fid:f.fid,name:f.name,size:f.size,got:0,dir:f.dir,done:!1}]);break;case"file-chunk":{const I=$n.current.get(f.fid);I&&(I.parts[f.seq]=f.data),W(L=>L.map(J=>J.fid===f.fid?{...J,got:J.got+Math.round(f.data.length*.75)}:J));break}case"file-ack":W(I=>I.map(L=>L.fid===f.fid?{...L,got:Math.min(L.size,L.got+49152)}:L));break;case"file-done":{const I=$n.current.get(f.fid);if(I){try{const L=atob(I.parts.join("")),J=Uint8Array.from(L,ln=>ln.charCodeAt(0)),be=URL.createObjectURL(new Blob([J]));W(ln=>ln.map(Ne=>Ne.fid===f.fid?{...Ne,done:!0,got:Ne.size,url:be}:Ne)),h(`Файл «${I.name}» получен с хоста`,"ok")}catch{h("Ошибка сборки файла","err")}$n.current.delete(f.fid)}else W(L=>L.map(J=>J.fid===f.fid?{...J,done:!0,got:J.size}:J)),h("Файл сохранён на хосте","ok");break}}},[h]),qn=P.useCallback((f,I)=>{Z.current=f,f.onState=(L,J)=>{if(Dn(L,J),L==="live"&&(Bn.current=Date.now(),de({peer:I,start:Date.now()}),We(0),Ie([]),W([]),Ie([{from:"system",msg:"Канал защищён (DTLS-SRTP). Ввод передаётся на хост.",ts:Date.now()}]),h("Сеанс установлен","ok")),(L==="declined"||L==="busy"||L==="error")&&h(J||io[L],"err"),L==="closed"&&Bn.current){const be=Math.max(1,Math.floor((Date.now()-Bn.current)/1e3));hp({id:Math.random().toString(36).slice(2,8),peer:I,peerName:I,start:Bn.current,dur:be,kind:"rtc",result:"завершён"}),p(Ji()),Bn.current=0}},f.onMsg=Vn,f.onStream=L=>{Oe(L),L&&requestAnimationFrame(()=>{var J;return(J=fe.current)==null?void 0:J.play().catch(()=>{})})},f.onRtt=De},[h,Vn,Dn]),Rt=()=>{const f=R.replace(/\D/g,"");if(f.length!==9){h("ID агента — 9 цифр","err");return}if(!$){h("Введите пароль агента","err");return}Oe(null),De(null),Je(null),qn(new cp({broker:ar,ice:fp(c),peerId:f,pass:$,name:c.name}),f);const I=N.filter(L=>L.id!==f);I.unshift({id:f,name:c.name,last:Date.now()}),F(I),or("book",I.slice(0,12))},ur=P.useCallback(f=>{var I;(I=Z.current)==null||I.close(f),Z.current=null,de(null),Oe(null),se(!1),ne(null),Dn("idle")},[Dn]);P.useEffect(()=>{if(!G||!ce)return;const f=(J,be)=>{var ln;J.target instanceof HTMLInputElement||J.target instanceof HTMLTextAreaElement||(J.preventDefault(),(ln=Z.current)==null||ln.send({t:"input",k:"key",code:J.code,key:J.key,down:be,repeat:J.repeat}))},I=J=>f(J,!0),L=J=>f(J,!1);return window.addEventListener("keydown",I),window.addEventListener("keyup",L),()=>{window.removeEventListener("keydown",I),window.removeEventListener("keyup",L)}},[G,ce]);const mt=P.useCallback(f=>{const I=fe.current;if(!I)return null;const L=I.getBoundingClientRect(),J=I.videoWidth||1600,be=I.videoHeight||900;if(w==="fill")return{x:(f.clientX-L.left)/L.width,y:(f.clientY-L.top)/L.height};const Ne=w==="cover"?Math.max(L.width/J,L.height/be):Math.min(L.width/J,L.height/be),jn=J*Ne,vn=be*Ne,cr=L.left+(L.width-jn)/2,Qn=L.top+(L.height-vn)/2;return{x:Math.min(1,Math.max(0,(f.clientX-cr)/jn)),y:Math.min(1,Math.max(0,(f.clientY-Qn)/vn))}},[w]),ht=P.useCallback((f,I)=>{var J;if(Hn.current!=="live")return;const L=mt(f);if(L){if(I==="move"){const be=performance.now();if(be-lr.current<16)return;lr.current=be}(J=Z.current)==null||J.send({t:"input",k:I,x:L.x,y:L.y,b:I==="down"||I==="up"?f.button:void 0})}},[mt]),Xr=P.useCallback(f=>{var L;if(Hn.current!=="live")return;const I=mt(f);I&&((L=Z.current)==null||L.send({t:"input",k:"wheel",x:I.x,y:I.y,dx:f.deltaX/120,dy:-f.deltaY/120}))},[mt]),Dt=()=>{var I;const f=y.trim();f&&((I=Z.current)==null||I.send({t:"chat",from:"operator",msg:f,ts:Date.now()}),Ie(L=>[...L,{from:"me",msg:f,ts:Date.now()}]),q(""))},Pt=async f=>{const I=Z.current;if(!I)return;const L=Math.random().toString(36).slice(2,10);W(Ne=>[...Ne,{fid:L,name:f.name,size:f.size,got:0,dir:"to-host",done:!1}]);const J=await new Promise((Ne,jn)=>{const vn=new FileReader;vn.onload=()=>Ne(String(vn.result).split(",")[1]??""),vn.onerror=jn,vn.readAsDataURL(f)});I.send({t:"file-meta",fid:L,name:f.name,size:f.size,dir:"to-host"});const be=65536,ln=Math.ceil(J.length/be);for(let Ne=0;Ne<ln;Ne++)I.send({t:"file-chunk",fid:L,seq:Ne,data:J.slice(Ne*be,(Ne+1)*be)}),Ne%3===2&&await new Promise(jn=>setTimeout(jn,0));I.send({t:"file-done",fid:L,ok:!0})},Gr=()=>{var I;if(te){(I=ir.current)==null||I.stop(),pe(!1);return}if(!je){h("Нет видеопотока для записи","err");return}Wn.current=[];const f=new MediaRecorder(je,{mimeType:"video/webm"});f.ondataavailable=L=>L.data.size&&Wn.current.push(L.data),f.onstop=()=>{const L=new Blob(Wn.current,{type:"video/webm"}),J=URL.createObjectURL(L),be=document.createElement("a");be.href=J,be.download=`МОСТ-запись-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"-")}.webm`,be.click(),h(`Запись сохранена (${Ku(L.size)})`,"ok")},f.start(1e3),ir.current=f,pe(!0),h("Запись экрана начата","info")},gt=()=>{var f,I;return(I=(f=He.current)==null?void 0:f.requestFullscreen)==null?void 0:I.call(f).catch(()=>{})};return ce?i.jsxs("div",{className:"relative z-10 flex h-full flex-col rise",children:[i.jsxs("div",{className:"flex items-center gap-2 border-b border-line bg-panel/70 px-4 py-2.5 backdrop-blur",children:[i.jsx("span",{className:"led "+(te?"rec":"on")}),i.jsx("span",{className:"font-mono text-lg tracking-widest text-amber",children:Kr(ce.peer)}),i.jsxs("span",{className:"chip !border-teal/60 !text-teal",children:[i.jsx("i",{className:"led on"}),"WebRTC · DTLS-SRTP"]}),i.jsxs("span",{className:"font-mono text-sm text-mut",children:[String(Math.floor(Y/60)).padStart(2,"0"),":",String(Y%60).padStart(2,"0")]}),Pe&&i.jsxs("span",{className:"hidden font-mono text-xs text-dim md:inline",children:[Pe.w,"×",Pe.h]}),i.jsx("span",{className:"mx-2 h-5 w-px bg-line"}),i.jsxs("span",{className:"hidden items-center gap-3 font-mono text-xs text-mut sm:flex",children:[i.jsx("span",{className:ue!==null&&ue<80?"text-teal":"text-amber",children:ue!==null?ue+" мс":"— мс"}),i.jsxs("span",{children:[ge.fps||"—"," FPS"]}),i.jsx("span",{children:ge.kbps?(ge.kbps/1e3).toFixed(1)+" Мбит/с":"—"})]}),i.jsxs("div",{className:"ml-auto flex items-center gap-1.5",children:[i.jsxs(It,{active:G,title:"Передавать клавиатуру хосту",onClick:()=>se(f=>!f),children:[i.jsxs("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[i.jsx("rect",{x:"2",y:"6",width:"20",height:"12",rx:"2"}),i.jsx("path",{d:"M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"})]}),i.jsx("span",{className:"hidden lg:inline",children:G?"Клавиатура: вкл":"Клавиатура"})]}),i.jsxs(It,{active:Le==="files",onClick:()=>ne(Le==="files"?null:"files"),children:[i.jsxs("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[i.jsx("path",{d:"M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"}),i.jsx("path",{d:"M13 2v7h7"})]}),i.jsx("span",{className:"hidden lg:inline",children:"Файлы"}),B.some(f=>!f.done)&&i.jsx("i",{className:"led warn !h-1.5 !w-1.5"})]}),i.jsxs(It,{active:Le==="chat",onClick:()=>ne(Le==="chat"?null:"chat"),children:[i.jsx("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:i.jsx("path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"})}),i.jsx("span",{className:"hidden lg:inline",children:"Чат"})]}),i.jsxs(It,{title:"Отправить Ctrl+Alt+Del на хост",onClick:()=>{var f;(f=Z.current)==null||f.send({t:"cad"}),h("Ctrl+Alt+Del отправлен на хост","info")},children:[i.jsxs("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[i.jsx("path",{d:"M12 9v4M12 17h.01"}),i.jsx("path",{d:"M10.3 3.6 2.5 17a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0z"})]}),i.jsx("span",{className:"hidden lg:inline",children:"Ctrl+Alt+Del"})]}),i.jsxs(It,{title:"Системные действия",onClick:()=>{var f;return(f=Z.current)==null?void 0:f.send({t:"sys",action:"lock"})},children:[i.jsxs("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[i.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2"}),i.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),i.jsx("span",{className:"hidden lg:inline",children:"Блокировать"})]}),i.jsx("span",{className:"mx-1 h-5 w-px bg-line"}),i.jsxs("select",{className:"inp !w-auto !px-2 !py-1.5 !text-xs",value:w,onChange:f=>ee(f.target.value),children:[i.jsx("option",{value:"contain",children:"Вписать"}),i.jsx("option",{value:"cover",children:"Заполнить"}),i.jsx("option",{value:"fill",children:"Растянуть"})]}),i.jsx(It,{title:"Во весь экран",onClick:gt,children:i.jsx("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:i.jsx("path",{d:"M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3"})})}),i.jsxs(It,{active:te,danger:te,title:"Запись экрана (webm)",onClick:Gr,children:[i.jsx("i",{className:"h-2.5 w-2.5 rounded-full "+(te?"bg-alarm animate-pulse":"bg-current opacity-60")}),i.jsx("span",{className:"hidden lg:inline",children:te?"REC":"Запись"})]}),i.jsx("button",{className:"btn btn-red !px-4 !py-2 !text-xs",onClick:()=>ur("Завершено оператором"),children:"Завершить"})]})]}),i.jsxs("div",{className:"flex min-h-0 flex-1",children:[i.jsxs("div",{ref:He,className:"stage relative flex-1 "+(O==="live"?"scan":""),onMouseMove:f=>ht(f,"move"),onMouseDown:f=>ht(f,"down"),onMouseUp:f=>ht(f,"up"),onDoubleClick:f=>ht(f,"dbl"),onWheel:Xr,onContextMenu:f=>f.preventDefault(),children:[i.jsx("video",{ref:fe,autoPlay:!0,playsInline:!0,muted:!0,style:{objectFit:w==="contain"?"contain":w==="cover"?"cover":"fill",cursor:O==="live"?"none":"default"}}),G&&O==="live"&&i.jsx("span",{className:"chip absolute bottom-3 left-3 !border-teal/50 !bg-ink/70 !text-teal",children:"Клавиатура передаётся на хост — выключите кнопкой на панели"}),te&&i.jsxs("span",{className:"chip absolute right-3 top-3 !border-alarm/60 !bg-ink/70 !text-alarm",children:[i.jsx("i",{className:"led rec"}),"REC ",String(Math.floor(Y/60)).padStart(2,"0"),":",String(Y%60).padStart(2,"0")]}),O!=="live"&&i.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center bg-ink/80 backdrop-blur-sm",children:[i.jsx("div",{className:"radar"}),i.jsx("p",{className:"font-display mt-6 text-lg font-bold",children:io[O]??"Соединение…"}),i.jsx("p",{className:"mt-2 font-mono text-xs text-mut",children:X}),i.jsx("button",{className:"btn btn-ghost mt-6",onClick:()=>ur("Отменено оператором"),children:"Отключиться"})]})]}),Le&&i.jsxs("aside",{className:"flex w-[320px] flex-col border-l border-line bg-panel/80 backdrop-blur rise",children:[i.jsx("div",{className:"flex border-b border-line",children:["chat","files"].map(f=>i.jsx("button",{className:"flex-1 py-3 text-xs font-extrabold uppercase tracking-widest transition "+(Le===f?"text-amber":"text-dim hover:text-mut"),onClick:()=>ne(f),children:f==="chat"?"Чат":"Файлы"},f))}),Le==="chat"?i.jsxs(i.Fragment,{children:[i.jsx("div",{className:"flex-1 space-y-2 overflow-y-auto p-3",children:Ze.map((f,I)=>i.jsx("div",{className:"max-w-[88%] rounded-lg px-3 py-2 text-[13px] "+(f.from==="me"?"ml-auto bg-panel2":f.from==="system"?"mx-auto !bg-transparent text-center text-[11px] text-dim":"border border-line bg-ink2"),children:f.msg},I))}),i.jsxs("div",{className:"flex gap-2 border-t border-line p-3",children:[i.jsx("input",{className:"inp flex-1 !py-2 !text-[13px]",placeholder:"Сообщение хосту…",value:y,onChange:f=>q(f.target.value),onKeyDown:f=>f.key==="Enter"&&Dt()}),i.jsx("button",{className:"btn btn-amber !px-4 !py-2",onClick:Dt,children:"→"})]})]}):i.jsxs("div",{className:"flex-1 space-y-3 overflow-y-auto p-4",children:[i.jsx("input",{ref:ft,type:"file",className:"hidden",onChange:f=>{var L;const I=(L=f.target.files)==null?void 0:L[0];I&&Pt(I),f.target.value=""}}),i.jsxs("button",{className:"btn btn-amber w-full",onClick:()=>{var f;return(f=ft.current)==null?void 0:f.click()},children:[i.jsx("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",children:i.jsx("path",{d:"M12 19V5M5 12l7-7 7 7"})}),"Отправить файл на хост"]}),i.jsx("p",{className:"text-[11.5px] leading-relaxed text-dim",children:"Файлы идут кусками по защищённому DataChannel (end-to-end). Хост сохраняет их в «Загрузки/МОСТ»."}),B.length===0?i.jsx("p",{className:"pt-4 text-center text-sm text-dim",children:"Передач пока нет."}):i.jsx("ul",{className:"space-y-3",children:B.map(f=>{const I=Math.min(100,Math.round(f.got/Math.max(1,f.size)*100));return i.jsxs("li",{className:"rounded-lg border border-line bg-ink2 p-3",children:[i.jsxs("div",{className:"flex items-center gap-2 text-[13px]",children:[i.jsx("span",{className:"chip !text-[9.5px] "+(f.dir==="to-host"?"":"!border-teal/50 !text-teal"),children:f.dir==="to-host"?"на хост":"с хоста"}),i.jsx("span",{className:"truncate font-semibold",children:f.name}),i.jsx("span",{className:"ml-auto font-mono text-[11px] text-dim",children:Ku(f.size)})]}),i.jsx("div",{className:"mt-2 h-1.5 overflow-hidden rounded-full bg-line",children:i.jsx("div",{className:"h-full rounded-full bg-amber transition-all duration-300",style:{width:I+"%"}})}),i.jsxs("div",{className:"mt-1.5 flex justify-between font-mono text-[11px] text-dim",children:[i.jsx("span",{children:f.done?"готово":I+"%"}),f.url&&i.jsx("a",{className:"text-teal hover:underline",href:f.url,download:f.name,children:"скачать ↓"})]})]},f.fid)})})]})]})]})]}):i.jsxs("div",{className:"relative z-10 mx-auto max-w-6xl px-6 py-10 rise",children:[i.jsxs("div",{className:"grid gap-6 lg:grid-cols-[1.15fr_1fr]",children:[i.jsxs("div",{className:"space-y-6",children:[i.jsxs("div",{className:"panel relative overflow-hidden p-7 scan",children:[i.jsxs("div",{className:"flex items-center justify-between",children:[i.jsxs("div",{children:[i.jsx("p",{className:"label",children:"Новый сеанс доступа"}),i.jsx("h2",{className:"font-display mt-2 text-2xl font-bold tracking-tight",children:"Подключиться к агенту"})]}),i.jsxs("button",{className:"btn btn-ghost !px-3 !py-2 text-xs",onClick:()=>_(!0),children:[i.jsxs("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[i.jsx("circle",{cx:"12",cy:"12",r:"3"}),i.jsx("path",{d:"M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.01a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55h.01a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.01a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z"})]}),"Брокер и сеть"]})]}),O==="signal"||O==="waiting"||O==="ice"?i.jsxs("div",{className:"mt-8 flex flex-col items-center py-8 text-center",children:[i.jsx("div",{className:"radar"}),i.jsx("p",{className:"font-display mt-6 text-lg font-bold",children:io[O]}),i.jsx("p",{className:"mt-2 max-w-sm font-mono text-xs text-mut",children:X||ar}),i.jsx("button",{className:"btn btn-ghost mt-6",onClick:()=>{var f;(f=Z.current)==null||f.close("Отменено оператором"),Z.current=null,Dn("idle")},children:"Отменить"})]}):i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"mt-7 space-y-4",children:[i.jsxs("div",{children:[i.jsx("label",{className:"label",children:"ID агента · 9 цифр"}),i.jsx("input",{className:"inp font-mono mt-2 w-full !text-3xl tracking-[0.18em] !py-3",placeholder:"481 516 234",inputMode:"numeric",value:R,maxLength:11,onChange:f=>K(Kr(f.target.value).slice(0,11))})]}),i.jsxs("div",{children:[i.jsx("label",{className:"label",children:"Пароль агента"}),i.jsx("input",{className:"inp font-mono mt-2 w-full !text-xl tracking-[0.3em]",placeholder:"••••••",value:$,onChange:f=>le(f.target.value),onKeyDown:f=>f.key==="Enter"&&Rt()})]}),i.jsxs("button",{className:"btn btn-amber w-full !py-3.5 !text-[15px]",onClick:Rt,children:[i.jsx("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",children:i.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})}),"Установить соединение"]}),(O==="declined"||O==="busy"||O==="error"||O==="closed")&&i.jsxs("p",{className:"text-center font-mono text-xs "+(O==="closed"?"text-mut":"text-alarm"),children:[io[O],X?` — ${X}`:""]})]}),i.jsx("p",{className:"mt-4 text-center text-[11.5px] leading-relaxed text-dim",children:"ID и одноразовый пароль показывает агент на управляемом ПК. Трафик — WebRTC/DTLS end-to-end, брокер только знакомит пиров."})]})]}),i.jsxs("div",{className:"panel flex items-center justify-between px-5 py-3.5",children:[i.jsx("span",{className:"label",children:"Брокер"}),i.jsxs("span",{className:"flex items-center gap-2.5 font-mono text-xs text-mut",children:[i.jsx("i",{className:"led "+(c.brokerMode==="cloud"?"warn":"on")}),c.brokerMode==="cloud"?nc:c.customUrl]})]})]}),i.jsxs("div",{className:"space-y-6",children:[i.jsxs("div",{className:"panel p-6",children:[i.jsx("p",{className:"label",children:"Адресная книга"}),N.length===0?i.jsx("p",{className:"mt-4 text-sm text-dim",children:"Пусто. Подключитесь к агенту — ID появится здесь."}):i.jsx("ul",{className:"mt-3 divide-y divide-line",children:N.map(f=>i.jsxs("li",{className:"group flex items-center gap-3 py-2.5",children:[i.jsxs("button",{className:"flex flex-1 items-center gap-3 text-left",onClick:()=>{K(Kr(f.id)),h(`ID ${f.id} подставлен из книги`,"info")},children:[i.jsx("span",{className:"font-mono text-lg tracking-widest text-amber",children:Kr(f.id)}),i.jsx("span",{className:"text-xs text-dim",children:Yu(f.last)})]}),i.jsx("button",{className:"text-dim opacity-0 transition group-hover:opacity-100 hover:text-alarm",title:"Удалить",onClick:()=>{const I=N.filter(L=>L.id!==f.id);F(I),or("book",I)},children:i.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:i.jsx("path",{d:"M18 6 6 18M6 6l12 12"})})})]},f.id))})]}),i.jsxs("div",{className:"panel p-6",children:[i.jsx("p",{className:"label",children:"Журнал сеансов"}),C.length===0?i.jsx("p",{className:"mt-4 text-sm text-dim",children:"Сеансов ещё не было."}):i.jsx("ul",{className:"mt-3 divide-y divide-line",children:C.slice(0,8).map(f=>i.jsxs("li",{className:"flex items-center gap-3 py-2.5 text-sm",children:[i.jsx("span",{className:"chip !text-[10px] !border-teal/50 !text-teal",children:"rtc"}),i.jsx("span",{className:"font-mono text-amber",children:Kr(f.peer)}),i.jsx("span",{className:"flex-1 text-xs text-dim",children:Yu(f.start)}),i.jsx("span",{className:"font-mono text-xs text-mut",children:pp(f.dur)})]},f.id+f.start))})]})]})]}),T&&i.jsx(xp,{settings:c,onClose:()=>_(!1),onSave:f=>{j(f),or("settings",f),_(!1),h("Настройки сохранены","ok")}})]})}function It({children:h,onClick:v,title:c,active:j,danger:T}){return i.jsx("button",{title:c,onClick:v,className:"btn !px-2.5 !py-2 !text-xs "+(T?"btn-red":j?"btn-amber":"btn-ghost !border-transparent hover:!border-line2"),children:h})}function xp({settings:h,onClose:v,onSave:c}){const[j,T]=P.useState(h),_=P.useMemo(()=>[["customUrl","Адрес своего сервера (ws://host:8787/ws)"],["name","Имя оператора (видно хосту)"],["stun","STUN-сервер"],["turnUrl","TURN-сервер (turn:host:3478)"],["turnUser","TURN-логин"],["turnCred","TURN-пароль"]],[]);return i.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm",onClick:v,children:i.jsxs("div",{className:"panel w-full max-w-lg p-6 rise",onClick:R=>R.stopPropagation(),children:[i.jsx("p",{className:"label",children:"Настройки сети"}),i.jsx("h3",{className:"font-display mt-1 text-xl font-bold",children:"Брокер и каналы"}),i.jsxs("div",{className:"mt-5 grid grid-cols-2 gap-2",children:[i.jsx("button",{className:"btn "+(j.brokerMode==="cloud"?"btn-amber":"btn-ghost"),onClick:()=>T({...j,brokerMode:"cloud"}),children:"Облачный брокер МОСТ"}),i.jsx("button",{className:"btn "+(j.brokerMode==="custom"?"btn-amber":"btn-ghost"),onClick:()=>T({...j,brokerMode:"custom"}),children:"Свой сервер"})]}),i.jsx("div",{className:"mt-4 space-y-3",children:_.map(([R,K])=>i.jsxs("div",{children:[i.jsx("label",{className:"label",children:K}),i.jsx("input",{className:"inp font-mono mt-1.5 w-full !text-[13px]",value:String(j[R]),onChange:$=>T({...j,[R]:$.target.value})})]},R))}),i.jsxs("div",{className:"mt-6 flex justify-end gap-2",children:[i.jsx("button",{className:"btn btn-ghost",onClick:v,children:"Отмена"}),i.jsx("button",{className:"btn btn-amber",onClick:()=>c(j),children:"Сохранить"})]})]})})}const rr=864e5;function Xi(){const h=Array.from({length:14},(T,_)=>{const R=Math.round(7+5*Math.sin(_/2.1)+_*7%5);return{d:new Date(Date.now()-(13-_)*rr).toISOString().slice(5,10),sessions:R,minutes:R*(9+_%6)}}),v=[{uid:"481516234",name:"Бухгалтерия-03",os:"Windows 11",last_seen:Date.now()-12e4,blocked:0,online:!0},{uid:"271828182",name:"Касса-01",os:"Windows 10",last_seen:Date.now()-36e5,blocked:0,online:!0},{uid:"314159265",name:"Склад-Терминал",os:"Windows 10",last_seen:Date.now()-86e6,blocked:0,online:!1},{uid:"141421356",name:"ДИТ-Стенд",os:"Windows 11",last_seen:Date.now()-2*rr,blocked:1,online:!1}],c=[{id:1,login:"admin",role:"admin",blocked:0,created:Date.now()-90*rr},{id:2,login:"support-1",role:"operator",blocked:0,created:Date.now()-40*rr},{id:3,login:"support-2",role:"operator",blocked:0,created:Date.now()-12*rr},{id:4,login:"guest-audit",role:"operator",blocked:1,created:Date.now()-3*rr}],j=Array.from({length:9},(T,_)=>({id:100+_,agent_uid:v[_%4].uid,operator:"op-"+(_%2?"a1b2c3":"d4e5f6"),started:Date.now()-_*7e6,ended:Date.now()-_*7e6+(400+_*130)*1e3,duration:400+_*130,status:"closed"}));return j[0]={...j[0],ended:null,duration:null,status:"active"},{ov:{online_agents:2,online_operators:1,sessions_today:h[13].sessions,minutes_today:h[13].minutes,sessions_total:128,agents_total:4,series:h},agents:v,users:c,sessions:j}}const Xu=h=>h?new Date(h).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):"—",vp=h=>h==null?"—":`${Math.floor(h/60)} мин ${h%60} с`,Gu="most-admin-pol",sr=h=>h.trim().replace(/\/+$/,"");function yp({notify:h,onConnect:v}){const[c,j]=P.useState(()=>localStorage.getItem("most-admin-token")),[T,_]=P.useState(""),[R,K]=P.useState(""),[$,le]=P.useState(""),[O,ae]=P.useState(()=>sr(Gi("admin-api",{url:"http://127.0.0.1:8787"}).url)),[X,Se]=P.useState(!1),[ce,de]=P.useState("ov"),[Y,We]=P.useState(Xi),[je,Oe]=P.useState(""),[ue,De]=P.useState(()=>Gi(Gu,{require_accept:"1",unattended_allowed:"1",max_session_min:"480",record_by_default:"0",file_transfer:"1",chat:"1",ip_whitelist:""})),ge=(y,q,B)=>fetch(y+B,{headers:{Authorization:"Bearer "+q}}).then(W=>{if(!W.ok)throw new Error("HTTP "+W.status);return W.json()}),Te=async(y,q)=>{const B=sr(q);try{const[W,N,F,C,p]=await Promise.all([ge(B,y,"/api/stats/overview"),ge(B,y,"/api/agents"),ge(B,y,"/api/users"),ge(B,y,"/api/sessions"),ge(B,y,"/api/policies")]);We({ov:W,agents:N,users:F,sessions:C}),De(p),Se(!0),h("Подключено к серверу: данные LIVE","ok")}catch{Se(!1),We(Xi()),h("Сервер недоступен — показаны офлайн демо-данные","info")}},Pe=async()=>{le("");const y=sr(O);ae(y),or("admin-api",{url:y});try{const q=await fetch(y+"/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({login:T.trim(),pass:R})}),B=await q.json().catch(()=>({}));if(q.ok&&(B!=null&&B.token)){localStorage.setItem("most-admin-token",B.token),j(B.token),h(`Вход выполнен: ${B.login??T} · роль ${B.role??"admin"}`,"ok"),Te(B.token,y);return}le(String((B==null?void 0:B.error)??`Сервер ответил ошибкой ${q.status}`));return}catch{}if(T.trim()==="admin"&&R==="most-2026"){const q="offline-"+Date.now();localStorage.setItem("most-admin-token",q),j(q),We(Xi()),Se(!1),h("Офлайн-режим: сервер недоступен, вход admin / most-2026","info")}else le("Сервер недоступен; офлайн-вход возможен только для admin / most-2026")};P.useEffect(()=>{c&&!c.startsWith("offline")&&Te(c,O)},[]);const Je=(y,q,B)=>{X&&fetch(sr(O)+`/api/${y}/block`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+c},body:JSON.stringify(y==="agents"?{uid:q,blocked:B}:{id:q,blocked:B})}).catch(()=>{}),We(W=>y==="agents"?{...W,agents:W.agents.map(N=>N.uid===q?{...N,blocked:B?1:0}:N)}:{...W,users:W.users.map(N=>N.id===q?{...N,blocked:B?1:0}:N)}),h(B?"Заблокировано":"Разблокировано",B?"err":"ok")},Le=()=>{X&&fetch(sr(O)+"/api/policies",{method:"PUT",headers:{"Content-Type":"application/json",Authorization:"Bearer "+c},body:JSON.stringify(ue)}).catch(()=>{}),or(Gu,ue),h("Политики сохранены"+(X?" (PUT /api/policies)":" (localStorage)"),"ok")},ne=P.useMemo(()=>{const W=Y.ov.series,N=Math.max(1,...W.map(C=>C.sessions)),F=W.map((C,p)=>[26+p*568/(W.length-1),144-C.sessions/N*118]);return{W:620,H:170,P:26,pts:F,path:F.map((C,p)=>(p?"L":"M")+C[0].toFixed(1)+" "+C[1].toFixed(1)).join(" "),s:W}},[Y]);if(!c)return i.jsx("div",{className:"relative z-10 flex h-full items-center justify-center p-6",children:i.jsxs("div",{className:"panel w-full max-w-sm p-7 rise",children:[i.jsx("p",{className:"label",children:"МОСТ · админ-панель"}),i.jsx("h2",{className:"font-display mt-2 text-2xl font-bold",children:"Вход для администратора"}),i.jsxs("div",{className:"mt-5 space-y-3",children:[i.jsxs("div",{children:[i.jsx("label",{className:"label",children:"Сервер API"}),i.jsx("input",{className:"inp font-mono mt-1.5 w-full !text-[13px]",value:O,onChange:y=>ae(y.target.value)})]}),i.jsxs("div",{children:[i.jsx("label",{className:"label",children:"Логин"}),i.jsx("input",{className:"inp mt-1.5 w-full",value:T,onChange:y=>_(y.target.value),placeholder:"admin"})]}),i.jsxs("div",{children:[i.jsx("label",{className:"label",children:"Пароль"}),i.jsx("input",{className:"inp mt-1.5 w-full",type:"password",value:R,onChange:y=>K(y.target.value),onKeyDown:y=>y.key==="Enter"&&Pe(),placeholder:"••••••••"})]}),$&&i.jsx("p",{className:"font-mono text-xs text-alarm",children:$}),i.jsx("button",{className:"btn btn-amber w-full !py-3",onClick:Pe,children:"Войти"}),i.jsx("p",{className:"text-center text-[11.5px] text-dim",children:"Без сервера действует офлайн-вход admin / most-2026 с демо-данными"})]})]})});const Ze=Y.agents.filter(y=>(y.uid+y.name).toLowerCase().includes(je.toLowerCase())),Ie=Y.users.filter(y=>y.login.toLowerCase().includes(je.toLowerCase()));return i.jsxs("div",{className:"relative z-10 mx-auto max-w-6xl px-6 py-8 rise",children:[i.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[i.jsxs("div",{children:[i.jsx("p",{className:"label",children:"Платформа МОСТ"}),i.jsx("h2",{className:"font-display text-2xl font-bold",children:"Админ-панель"})]}),i.jsxs("span",{className:"chip "+(X?"!border-teal/60 !text-teal":"!border-amber/60 !text-amber"),children:[i.jsx("i",{className:"led "+(X?"on":"warn")}),X?"LIVE · "+sr(O):"ОФЛАЙН · демо-данные"]}),i.jsxs("div",{className:"ml-auto flex gap-2",children:[i.jsx("button",{className:"btn btn-ghost !text-xs",onClick:()=>Te(c,O),children:"Проверить сервер"}),i.jsx("button",{className:"btn btn-ghost !text-xs",onClick:()=>{localStorage.removeItem("most-admin-token"),j(null)},children:"Выйти"})]})]}),!X&&i.jsxs("div",{className:"mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-amber/50 bg-amber/10 px-4 py-2.5 text-[12.5px] text-amber",children:[i.jsx("i",{className:"led warn"}),i.jsxs("span",{children:[i.jsx("b",{children:"Офлайн-режим."})," Сервер API недоступен или токен не подтверждён — показаны локальные демо-данные."]}),i.jsx("button",{className:"btn btn-ghost !px-2.5 !py-1 !text-[11px]",onClick:()=>Te(c,O),children:"Перепроверить"})]}),i.jsx("div",{className:"mt-6 flex gap-2",children:[["ov","Обзор"],["dev","Устройства"],["ses","Сеансы"],["us","Пользователи"],["pol","Политики"]].map(([y,q])=>i.jsx("button",{className:"btn !text-xs "+(ce===y?"btn-amber":"btn-ghost"),onClick:()=>de(y),children:q},y))}),ce==="ov"&&i.jsxs("div",{className:"mt-6 space-y-4",children:[i.jsx("div",{className:"grid grid-cols-2 gap-4 lg:grid-cols-4",children:[[String(Y.ov.online_agents),"агентов в сети",!0],[String(Y.ov.sessions_today),"сеансов сегодня"],[String(Y.ov.minutes_today),"минут доступа сегодня"],[String(Y.ov.sessions_total),"сеансов всего"]].map(([y,q,B],W)=>i.jsxs("div",{className:"panel p-5",children:[i.jsx("p",{className:"font-display text-3xl font-bold "+(B?"text-teal":"text-amber"),children:y}),i.jsx("p",{className:"mt-1 text-xs text-mut",children:q})]},W))}),i.jsxs("div",{className:"grid gap-4 lg:grid-cols-[1.7fr_1fr]",children:[i.jsxs("div",{className:"panel p-5",children:[i.jsx("p",{className:"label",children:"Сеансы за 14 дней"}),i.jsxs("svg",{viewBox:`0 0 ${ne.W} ${ne.H}`,className:"mt-3 w-full",children:[[.25,.5,.75].map(y=>i.jsx("line",{x1:ne.P,x2:ne.W-ne.P,y1:ne.H-ne.P-y*(ne.H-2*ne.P),y2:ne.H-ne.P-y*(ne.H-2*ne.P),stroke:"#1c2a45"},y)),i.jsx("path",{d:ne.path+` L ${ne.W-ne.P} ${ne.H-ne.P} L ${ne.P} ${ne.H-ne.P} Z`,fill:"rgba(240,166,60,.08)"}),i.jsx("path",{d:ne.path,fill:"none",stroke:"#F0A63C",strokeWidth:"2.5",strokeLinecap:"round",strokeDasharray:"1500",strokeDashoffset:"1500",style:{animation:"dash 1.1s ease forwards"}}),ne.pts.map((y,q)=>i.jsx("circle",{cx:y[0],cy:y[1],r:"3.2",fill:"#0B1220",stroke:"#F0A63C",strokeWidth:"1.6"},q)),ne.s.map((y,q)=>q%2===0?i.jsx("text",{x:ne.pts[q][0],y:ne.H-7,textAnchor:"middle",fontSize:"10",fill:"#5c708f",fontFamily:"JetBrains Mono,monospace",children:y.d},q):null)]})]}),i.jsxs("div",{className:"panel p-5",children:[i.jsx("p",{className:"label",children:"Минуты по дням"}),i.jsxs("svg",{viewBox:"0 0 320 170",className:"mt-3 w-full",children:[Y.ov.series.map((y,q)=>{const B=Math.max(1,...Y.ov.series.map(N=>N.minutes)),W=y.minutes/B*120;return i.jsx("rect",{x:14+q*21.6,y:140-W,width:"14",height:W,rx:"2",fill:q===13?"#F0A63C":"#2b3d61",children:i.jsxs("title",{children:[y.d,": ",y.minutes," мин"]})},q)}),i.jsx("text",{x:"14",y:"158",fontSize:"10",fill:"#5c708f",fontFamily:"JetBrains Mono,monospace",children:"−14 дней"}),i.jsx("text",{x:"270",y:"158",fontSize:"10",fill:"#5c708f",fontFamily:"JetBrains Mono,monospace",children:"сегодня"})]})]})]})]}),ce==="dev"&&i.jsxs("div",{className:"panel mt-6 p-5",children:[i.jsxs("div",{className:"flex items-center gap-3",children:[i.jsxs("p",{className:"label",children:["Агенты (устройства) ",X&&i.jsx("span",{className:"text-teal",children:"· GET /api/agents"})]}),i.jsx("input",{className:"inp ml-auto !w-72 !py-2 !text-[13px]",placeholder:"Поиск: ID, имя…",value:je,onChange:y=>Oe(y.target.value)})]}),i.jsxs("table",{className:"mt-4 w-full text-[13px]",children:[i.jsx("thead",{children:i.jsx("tr",{className:"text-left text-[10.5px] uppercase tracking-widest text-dim",children:["ID","Имя","ОС","Статус","Активность",""].map((y,q)=>i.jsx("th",{className:"pb-2 font-semibold",children:y},q))})}),i.jsx("tbody",{className:"divide-y divide-line",children:Ze.map(y=>i.jsxs("tr",{className:"transition hover:bg-panel2/50",children:[i.jsx("td",{className:"py-2.5 font-mono tracking-wider text-amber",children:y.uid}),i.jsx("td",{children:y.name}),i.jsx("td",{className:"text-mut",children:y.os}),i.jsx("td",{children:y.blocked?i.jsx("span",{className:"text-alarm",children:"заблокирован"}):y.online?i.jsxs("span",{className:"flex items-center gap-2 text-teal",children:[i.jsx("i",{className:"led on"}),"в сети"]}):i.jsx("span",{className:"text-dim",children:"не в сети"})}),i.jsx("td",{className:"font-mono text-xs text-dim",children:new Date(y.last_seen).toLocaleString("ru-RU")}),i.jsxs("td",{className:"flex gap-1.5 py-2.5",children:[i.jsx("button",{className:"btn btn-amber !px-3 !py-1.5 !text-[11px]",onClick:()=>v==null?void 0:v(y.uid),title:"Открыть пульт с этим ID",children:"Подключиться"}),i.jsx("button",{className:"btn !px-3 !py-1.5 !text-[11px] "+(y.blocked?"btn-teal":"btn-red"),onClick:()=>Je("agents",y.uid,!y.blocked),children:y.blocked?"Разблок.":"Блок"})]})]},y.uid))})]})]}),ce==="us"&&i.jsxs("div",{className:"panel mt-6 p-5",children:[i.jsxs("div",{className:"flex items-center gap-3",children:[i.jsxs("p",{className:"label",children:["Пользователи ",X&&i.jsx("span",{className:"text-teal",children:"· GET /api/users"})]}),i.jsx("input",{className:"inp ml-auto !w-72 !py-2 !text-[13px]",placeholder:"Поиск: логин…",value:je,onChange:y=>Oe(y.target.value)})]}),i.jsxs("table",{className:"mt-4 w-full text-[13px]",children:[i.jsx("thead",{children:i.jsx("tr",{className:"text-left text-[10.5px] uppercase tracking-widest text-dim",children:["#","Логин","Роль","Создан","Статус",""].map((y,q)=>i.jsx("th",{className:"pb-2 font-semibold",children:y},q))})}),i.jsx("tbody",{className:"divide-y divide-line",children:Ie.map(y=>i.jsxs("tr",{className:"transition hover:bg-panel2/50",children:[i.jsxs("td",{className:"py-2.5 font-mono text-mut",children:["#",y.id]}),i.jsx("td",{children:y.login}),i.jsx("td",{className:"text-mut",children:y.role}),i.jsx("td",{className:"font-mono text-xs text-dim",children:new Date(y.created).toLocaleDateString("ru-RU")}),i.jsx("td",{children:y.blocked?i.jsx("span",{className:"text-alarm",children:"заблокирован"}):i.jsxs("span",{className:"flex items-center gap-2 text-teal",children:[i.jsx("i",{className:"led on"}),"активен"]})}),i.jsx("td",{children:y.login!=="admin"&&i.jsx("button",{className:"btn !px-3 !py-1.5 !text-[11px] "+(y.blocked?"btn-teal":"btn-red"),onClick:()=>Je("users",y.id,!y.blocked),children:y.blocked?"Разблок.":"Блок"})})]},"u"+y.id))})]})]}),ce==="ses"&&i.jsxs("div",{className:"panel mt-6 p-5",children:[i.jsxs("p",{className:"label",children:["Журнал сеансов ",X&&i.jsx("span",{className:"text-teal",children:"· GET /api/sessions"})]}),i.jsxs("table",{className:"mt-4 w-full text-[13px]",children:[i.jsx("thead",{children:i.jsx("tr",{className:"text-left text-[10.5px] uppercase tracking-widest text-dim",children:["#","Агент","Оператор","Начало","Окончание","Длительность","Статус"].map(y=>i.jsx("th",{className:"pb-2 font-semibold",children:y},y))})}),i.jsx("tbody",{className:"divide-y divide-line",children:Y.sessions.map(y=>i.jsxs("tr",{className:"transition hover:bg-panel2/50",children:[i.jsx("td",{className:"py-2.5 font-mono text-mut",children:y.id}),i.jsx("td",{className:"font-mono tracking-wider text-amber",children:y.agent_uid}),i.jsx("td",{className:"font-mono text-mut",children:y.operator}),i.jsx("td",{className:"font-mono text-xs text-dim",children:Xu(y.started)}),i.jsx("td",{className:"font-mono text-xs text-dim",children:Xu(y.ended)}),i.jsx("td",{className:"font-mono text-xs",children:vp(y.duration)}),i.jsx("td",{children:y.status==="active"?i.jsxs("span",{className:"flex items-center gap-2 text-teal",children:[i.jsx("i",{className:"led on"}),"активен"]}):i.jsx("span",{className:"text-dim",children:"закрыт"})})]},y.id))})]})]}),ce==="pol"&&i.jsxs("div",{className:"panel mt-6 max-w-2xl p-6",children:[i.jsx("p",{className:"label",children:"Политики платформы · применяются ко всем агентам"}),i.jsxs("div",{className:"mt-4 divide-y divide-line",children:[[["require_accept","Требовать «Принять» на хосте","Без подтверждения доступ невозможен (кроме неконтролируемого режима)"],["unattended_allowed","Неконтролируемый доступ по постоянному паролю","Для серверов, касс и машин без оператора"],["file_transfer","Передача файлов в сеансе","Кусками по DataChannel, end-to-end"],["chat","Чат в сеансе","Оператор ↔ человек за хостом"],["record_by_default","Запись экрана по умолчанию","Каждый сеанс пишется в webm"]].map(([y,q,B])=>i.jsxs("label",{className:"flex cursor-pointer items-center justify-between gap-4 py-3.5",children:[i.jsxs("span",{children:[i.jsx("span",{className:"block text-sm font-semibold",children:q}),i.jsx("span",{className:"text-xs text-dim",children:B})]}),i.jsx("input",{type:"checkbox",className:"h-4 w-4 accent-[#F0A63C]",checked:ue[y]==="1",onChange:W=>De({...ue,[y]:W.target.checked?"1":"0"})})]},y)),i.jsxs("label",{className:"flex items-center justify-between gap-4 py-3.5 text-sm font-semibold",children:["Лимит сеанса, минут",i.jsx("input",{className:"inp !w-24 font-mono",value:ue.max_session_min??"",onChange:y=>De({...ue,max_session_min:y.target.value})})]}),i.jsxs("div",{className:"py-3.5",children:[i.jsx("span",{className:"text-sm font-semibold",children:"Белый список IP операторов"}),i.jsx("textarea",{className:"inp font-mono mt-2 h-20 w-full !text-[12px]",placeholder:"по одному в строке; пусто — разрешены все",value:ue.ip_whitelist??"",onChange:y=>De({...ue,ip_whitelist:y.target.value})})]})]}),i.jsx("button",{className:"btn btn-amber mt-3",onClick:Le,children:"Сохранить политики"})]})]})}function Ye({children:h,className:v}){const c=P.useRef(null),[j,T]=P.useState(!1);return P.useEffect(()=>{const _=new IntersectionObserver(R=>R.forEach(K=>{K.isIntersecting&&(T(!0),_.disconnect())}),{threshold:.1});return c.current&&_.observe(c.current),()=>_.disconnect()},[]),i.jsx("div",{ref:c,className:(v??"")+" transition-all duration-700 "+(j?"translate-y-0 opacity-100":"translate-y-6 opacity-0"),children:h})}const rc=Object.assign({});var Zu;const wp=(Zu=Object.entries(rc).find(([h])=>/setup/i.test(h)))==null?void 0:Zu[1];var ec;const kp=(ec=Object.entries(rc).find(([h])=>/portable/i.test(h)))==null?void 0:ec[1],Sp=()=>i.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 512 512",children:[i.jsx("rect",{width:"512",height:"512",rx:"96",fill:"#0E1526"}),i.jsx("path",{d:"M96 336 C 96 208, 416 208, 416 336",fill:"none",stroke:"#F0A63C",strokeWidth:"42",strokeLinecap:"round"}),i.jsx("circle",{cx:"96",cy:"336",r:"34",fill:"#2FD3A6"}),i.jsx("circle",{cx:"416",cy:"336",r:"34",fill:"#2FD3A6"})]});function bp(){const[h,v]=P.useState(0);return i.jsxs("div",{className:"relative z-10 mx-auto max-w-6xl px-6 pb-20",children:[i.jsxs("section",{className:"grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_.95fr]",children:[i.jsxs("div",{children:[i.jsx("p",{className:"font-mono text-[13px] tracking-wide text-teal",children:"// платформа удалённого доступа · v1.0"}),i.jsxs("h1",{className:"font-display mt-4 text-4xl font-black leading-[1.07] tracking-tight md:text-[52px]",children:["Ваш компьютер —",i.jsx("br",{}),i.jsx("span",{className:"text-amber",children:"на расстоянии взгляда"})]}),i.jsxs("p",{className:"mt-5 max-w-[54ch] leading-relaxed text-mut",children:["МОСТ соединяет машины напрямую по WebRTC: оператор в браузере видит ",i.jsx("b",{className:"text-txt",children:"живой экран"}),", управляет мышью и клавиатурой, передаёт файлы и пишет в чат. Сервер только знакомит пиров и ведёт журнал — трафик идёт end-to-end, без сторонних облаков."]}),i.jsxs("div",{className:"mt-7 flex flex-wrap gap-3",children:[i.jsx("a",{className:"btn btn-amber",href:"#dl",children:"Скачать агент для Windows"}),i.jsx("a",{className:"btn btn-ghost",href:"#how",children:"Как это работает"})]}),i.jsx("ul",{className:"mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-mut",children:["ID из 9 цифр + одноразовый пароль","Все мониторы, 5–60 FPS","Ctrl+Alt+Del на хост","Запись сеанса в webm"].map(c=>i.jsxs("li",{className:"flex items-center gap-2",children:[i.jsx("span",{className:"font-bold text-teal",children:"✓"}),c]},c))})]}),i.jsxs(Ye,{children:[i.jsxs("div",{className:"overflow-hidden rounded-xl border border-line bg-[#0A0F1C] shadow-[0_30px_80px_rgba(0,0,0,.5),0_0_0_1px_rgba(240,166,60,.12)]",children:[i.jsxs("div",{className:"flex items-center gap-2 border-b border-line bg-[#101a2e] px-3.5 py-2.5 font-mono text-[11.5px] text-mut",children:[i.jsx("i",{className:"h-2.5 w-2.5 rounded-full bg-line2"}),i.jsx("i",{className:"h-2.5 w-2.5 rounded-full bg-line2"}),i.jsx("i",{className:"h-2.5 w-2.5 rounded-full bg-line2"}),i.jsx("span",{className:"ml-2",children:"сеанс · агент 481 516 234"}),i.jsx("b",{className:"ml-auto animate-pulse text-alarm",children:"● REC 00:42"})]}),i.jsxs("div",{className:"relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#12315e] via-[#0b1e3a] to-[#173b31]",children:[i.jsxs("div",{className:"absolute left-[7%] top-[9%] w-16 text-center text-[28px]",children:["🖥",i.jsx("span",{className:"block text-[10.5px] text-[#cfe3ff]",children:"Этот ПК"})]}),i.jsxs("div",{className:"absolute left-[7%] top-[31%] w-16 text-center text-[28px]",children:["📁",i.jsx("span",{className:"block text-[10.5px] text-[#cfe3ff]",children:"Отчёты"})]}),i.jsxs("div",{className:"absolute left-[7%] top-[53%] w-16 text-center text-[28px]",children:["📊",i.jsx("span",{className:"block text-[10.5px] text-[#cfe3ff]",children:"Q3.xlsx"})]}),i.jsxs("div",{className:"absolute left-[32%] top-[14%] w-[56%] overflow-hidden rounded-md bg-[#f4f6fb] text-[#1b2333] shadow-2xl",children:[i.jsx("div",{className:"bg-[#e2e7f2] px-2.5 py-1 text-[10.5px] text-[#5a6478]",children:"Блокнот — сводка"}),i.jsxs("pre",{className:"px-3 py-2.5 font-mono text-[11.5px] leading-relaxed",children:["Сводка за октябрь:",`
`,"— выручка 4,2 млн",`
`,"— заявок 1 284",`
`,"— конверсия 3,1%",i.jsx("span",{className:"animate-pulse",children:"▌"})]})]}),i.jsx("div",{className:"absolute left-[63%] top-[58%] text-white drop-shadow-[0_2px_3px_#000] transition-all duration-700",style:{fontSize:19},children:"➤"}),i.jsxs("div",{className:"absolute inset-x-0 bottom-0 flex h-8 items-center gap-2.5 bg-[#090e1a]/95 px-2.5",children:[i.jsx("b",{className:"text-[15px] text-amber",children:"⊞"}),i.jsx("span",{className:"rounded bg-[#1d2a42] px-2 py-0.5 text-[10.5px] text-white",children:"Блокнот"}),i.jsx("span",{className:"px-2 text-[10.5px] text-mut",children:"Проводник"}),i.jsx("span",{className:"ml-auto font-mono text-[11px] text-[#cfe3ff]",children:"14:07"})]})]}),i.jsxs("div",{className:"flex items-center gap-4 border-t border-line px-3.5 py-2 font-mono text-[10.5px] text-mut",children:[i.jsx("i",{className:"led on"}),"WebRTC · DTLS-SRTP ",i.jsx("span",{children:"30 FPS"}),i.jsx("span",{children:"2,4 Мбит/с"}),i.jsx("span",{children:"RTT 12 мс"})]})]}),i.jsx("p",{className:"mt-2.5 text-center text-[11.5px] text-dim",children:"Живой сеанс: курсор оператора печатает на удалённой машине"})]})]}),i.jsxs("section",{className:"py-12",children:[i.jsx(Ye,{children:i.jsxs("h2",{className:"font-display text-3xl font-bold",children:["Что умеет МОСТ",i.jsx("span",{className:"mt-3 block h-1 w-14 rounded bg-amber"})]})}),i.jsx("div",{className:"mt-8 grid gap-4 md:grid-cols-3",children:[["Живой экран и полное управление","Захват всех мониторов через desktopCapturer, инъекция мыши и клавиатуры напрямую в Windows (Win32 SendInput). Координаты нормируются под разрешение хоста — курсор попадает точно в цель.",!0],["Файлы в обе стороны","Передача кусками по DataChannel с прогрессом и подтверждениями. Хост сохраняет в «Загрузки/МОСТ»."],["Чат и запись сеанса","Чат внутри сеанса; запись экрана в webm одной кнопкой — у оператора и на хосте."],["Неконтролируемый доступ","Постоянный пароль (только хэш), автозапуск с ОС, жизнь в трее. Для серверов и касс."],["Журнал и админ-панель","Каждый сеанс фиксируется с обеих сторон: кто, к кому, когда и сколько. Админ блокирует агентов и настраивает политики: подтверждение, лимиты, белый список IP.",!0]].map(([c,j,T],_)=>i.jsx(Ye,{className:T?"md:col-span-2":"",children:i.jsxs("article",{className:"group h-full rounded-xl border border-line bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber",children:[i.jsx("h3",{className:"font-display text-[15.5px] font-bold",children:c}),i.jsx("p",{className:"mt-2.5 text-[13.5px] leading-relaxed text-mut",children:j}),_===0&&i.jsxs("p",{className:"mt-4 flex flex-wrap items-center gap-1.5 font-mono text-[11.5px] text-dim",children:[["Ctrl","Alt","Del"].map(R=>i.jsx("kbd",{className:"rounded border border-line2 border-b-2 bg-ink2 px-2 py-0.5 text-txt",children:R},R)),i.jsx("span",{className:"ml-1",children:"доставляется на хост · Win · Alt+Tab"})]})]})},_))})]}),i.jsxs("section",{className:"py-12",children:[i.jsx(Ye,{children:i.jsxs("h2",{className:"font-display text-3xl font-bold",children:["Безопасность — по умолчанию",i.jsx("span",{className:"mt-3 block h-1 w-14 rounded bg-teal"})]})}),i.jsx("div",{className:"mt-8 grid gap-4 md:grid-cols-3",children:[["01","End-to-end трафик","Видео, ввод и файлы — peer-to-peer по WebRTC/DTLS-SRTP. Сервер не видит содержимое."],["02","Явное согласие","Доступ после «Принять» на хосте (таймаут 30 с) либо по включённому неконтролируемому паролю."],["03","Пароли — только хэши","Одноразовый перегенерируется после сеанса, постоянный хранится как SHA-256 с солью."],["04","Свой сервер","Сигнализация в вашем контуре: docker-compose + coturn. WSS — через nginx."],["05","Полный аудит","Журнал сеансов и событий в SQLite; политики и блокировки — из админ-панели."],["06","Работает офлайн","Свой брокер и TURN в LAN — ноль внешних соединений."]].map(([c,j,T])=>i.jsx(Ye,{children:i.jsxs("article",{className:"h-full rounded-xl border border-line bg-panel2/60 p-5 transition hover:border-teal",children:[i.jsx("span",{className:"font-display text-[13px] font-bold text-teal",children:c}),i.jsx("h4",{className:"font-display mt-2 text-[14.5px] font-bold",children:j}),i.jsx("p",{className:"mt-1.5 text-[13px] leading-relaxed text-mut",children:T})]})},c))})]}),i.jsxs("section",{id:"how",className:"py-12",children:[i.jsx(Ye,{children:i.jsxs("h2",{className:"font-display text-3xl font-bold",children:["Три шага до сеанса",i.jsx("span",{className:"mt-3 block h-1 w-14 rounded bg-amber"})]})}),i.jsx("div",{className:"mt-8 flex flex-col gap-3 md:flex-row md:items-stretch",children:[["1","Установите агент на ПК-1","EXE-инсталлятор или portable. Агент живёт в трее и показывает ID и одноразовый пароль."],["2","Откройте пульт на ПК-2","Браузерный клиент: ввести ID и пароль. Никакой установки на машине оператора."],["3","Примите запрос — работайте","На хосте всплывает «Принять/Отклонить». Дальше — экран, мышь, клавиатура, файлы, чат."]].map(([c,j,T],_)=>i.jsxs(Ye,{className:"flex flex-1 items-center gap-3",children:[i.jsxs("article",{className:"h-full flex-1 rounded-xl border border-line bg-panel p-6",children:[i.jsx("span",{className:"font-display text-2xl font-black text-amber",children:c}),i.jsx("h4",{className:"font-display mt-2 text-[14.5px] font-bold",children:j}),i.jsx("p",{className:"mt-1.5 text-[13px] leading-relaxed text-mut",children:T})]}),_<2&&i.jsx("span",{className:"hidden rotate-0 text-xl text-amber md:block",children:"⟶"})]},c))})]}),i.jsxs("section",{className:"py-12",children:[i.jsx(Ye,{children:i.jsxs("h2",{className:"font-display text-3xl font-bold",children:["Тарифы",i.jsx("span",{className:"mt-3 block h-1 w-14 rounded bg-amber"})]})}),i.jsxs("div",{className:"mt-8 grid items-start gap-5 md:grid-cols-3",children:[i.jsx(Ye,{children:i.jsxs("div",{className:"rounded-2xl border border-line bg-panel p-7",children:[i.jsx("h4",{className:"font-display font-bold",children:"Личный"}),i.jsx("p",{className:"font-display mt-2 text-3xl font-black text-amber",children:"0 ₽"}),i.jsx("ul",{className:"mt-4 space-y-2 text-[13.5px] text-mut",children:["1 агент, 1 оператор","Все функции сеанса","Свой сервер (self-host)"].map(c=>i.jsx("li",{className:"border-b border-dashed border-line pb-2",children:c},c))}),i.jsx("a",{href:"#dl",className:"btn btn-ghost mt-5 w-full",children:"Скачать"})]})}),i.jsx(Ye,{children:i.jsxs("div",{className:"relative rounded-2xl border-2 border-amber bg-panel p-7 shadow-[0_18px_60px_rgba(240,166,60,.16)] md:-translate-y-4",children:[i.jsx("span",{className:"absolute -top-3.5 left-6 rounded-full bg-amber px-3.5 py-1 text-[11px] font-extrabold text-[#1a1204]",children:"выбор команд"}),i.jsx("h4",{className:"font-display font-bold",children:"Команда"}),i.jsxs("p",{className:"font-display mt-2 text-3xl font-black text-amber",children:["990 ₽",i.jsx("span",{className:"text-sm font-normal text-mut",children:"/мес"})]}),i.jsx("ul",{className:"mt-4 space-y-2 text-[13.5px] text-mut",children:["До 20 агентов","Админ-панель и политики","Журнал и запись сеансов","Поддержка в течение дня"].map(c=>i.jsx("li",{className:"border-b border-dashed border-line pb-2",children:c},c))}),i.jsx("a",{href:"#dl",className:"btn btn-amber mt-5 w-full",children:"Начать"})]})}),i.jsx(Ye,{children:i.jsxs("div",{className:"rounded-2xl border border-line bg-panel p-7 md:mt-6",children:[i.jsx("h4",{className:"font-display font-bold",children:"Предприятие"}),i.jsx("p",{className:"font-display mt-2 text-3xl font-black text-amber",children:"по запросу"}),i.jsx("ul",{className:"mt-4 space-y-2 text-[13.5px] text-mut",children:["Агенты без ограничений","SSO и белый список IP","Развёртывание в контуре","SLA 99,9 и аудит-экспорт"].map(c=>i.jsx("li",{className:"border-b border-dashed border-line pb-2",children:c},c))}),i.jsx("a",{href:"mailto:sales@most.example",className:"btn btn-ghost mt-5 w-full",children:"Обсудить"})]})})]})]}),i.jsxs("section",{id:"dl",className:"py-12",children:[i.jsx(Ye,{children:i.jsxs("h2",{className:"font-display text-3xl font-bold",children:["Скачать агент",i.jsx("span",{className:"mt-3 block h-1 w-14 rounded bg-teal"})]})}),i.jsxs("div",{className:"mt-8 grid gap-4 lg:grid-cols-[1.2fr_.8fr]",children:[i.jsx(Ye,{children:i.jsxs("div",{className:"rounded-xl border border-line bg-panel p-6",children:[i.jsx("p",{className:"font-display text-[15px] font-bold",children:"МОСТ Агент 1.0.0 · Windows x64"}),[["Инсталлятор (NSIS)","МОСТ-Агент-1.0.0-setup.exe",wp],["Portable — без установки","МОСТ-Агент-1.0.0-portable.exe",kp]].map(([c,j,T])=>i.jsxs("div",{className:"mt-3 flex items-center gap-3 border-b border-line pb-3 text-[13px] text-mut",children:[i.jsx("span",{children:c}),i.jsx("code",{className:"ml-auto font-mono text-[11.5px] text-amber",children:j}),T?i.jsx("a",{className:"btn btn-teal !px-3 !py-1.5 !text-[11px]",href:T,download:!0,children:"Скачать"}):i.jsx("button",{className:"btn btn-ghost !px-3 !py-1.5 !text-[11px]",onClick:()=>alert(`Артефакты ещё не собраны.
Сборка: cd apps/agent && npm run dist`),children:"Получить"})]},j)),i.jsx("p",{className:"mt-3 text-[12px] text-dim",children:"Требования: Windows 10/11 x64, 120 МБ. Без dev-окружения на машине."})]})}),i.jsx(Ye,{children:i.jsxs("div",{className:"rounded-xl border border-line bg-panel p-6",children:[i.jsx("p",{className:"font-display text-[15px] font-bold",children:"Сервер + TURN (docker)"}),i.jsx("pre",{className:"codebox mt-3 overflow-x-auto rounded-lg border border-line bg-[#0A0F1C] p-4 text-[12px] text-[#c8d6ee]",children:`git clone most && cd most/deploy
docker compose up -d --build
# signal :8787 · turn :3478`}),i.jsxs("p",{className:"mt-3 text-[12px] text-dim",children:["Пульт оператора — ",i.jsx("code",{className:"font-mono text-mut",children:"http://ваш-хост:8787/"}),", админка — вход admin / most-2026."]})]})})]})]}),i.jsxs("section",{className:"py-12",children:[i.jsx(Ye,{children:i.jsxs("h2",{className:"font-display text-3xl font-bold",children:["Вопросы и ответы",i.jsx("span",{className:"mt-3 block h-1 w-14 rounded bg-amber"})]})}),i.jsx("div",{className:"mt-8 max-w-3xl space-y-3",children:[["Это «демо в браузере» или настоящий доступ?","Настоящий. Агент — нативное Electron-приложение: захватывает экран ОС и инъектирует ввод через Win32 SendInput. Браузер — только клиент оператора, видео идёт WebRTC peer-to-peer. Никаких виртуальных машин: подключается только реальный агент."],["Нужен ли статический IP?","Нет. STUN/TURN (coturn из комплекта) проходит NAT. В одной LAN всё работает вообще без TURN."],["Как подключиться, когда за компьютером никого нет?","Включите неконтролируемый доступ в агенте и задайте постоянный пароль — подключение пройдёт без «Принять»."],["Можно ли полностью офлайн?","Да: сервер и coturn из docker-compose в своей сети — внешних соединений не будет вовсе."]].map(([c,j],T)=>i.jsx(Ye,{children:i.jsxs("div",{className:"rounded-xl border p-5 transition "+(h===T?"border-amber bg-panel":"border-line bg-panel/60 hover:border-line2"),children:[i.jsxs("button",{className:"flex w-full items-center justify-between text-left font-extrabold",onClick:()=>v(h===T?null:T),children:[c,i.jsx("span",{className:"font-display text-amber",children:h===T?"–":"+"})]}),h===T&&i.jsx("p",{className:"mt-3 text-[13.5px] leading-relaxed text-mut",children:j})]})},T))})]}),i.jsxs("footer",{className:"flex flex-wrap items-center gap-3 border-t border-line pt-6 text-[12.5px] text-dim",children:[i.jsx(Sp,{}),i.jsx("span",{className:"font-display font-bold text-txt",children:"МОСТ"}),i.jsx("span",{children:"© 2026 · платформа удалённого доступа"}),i.jsx("span",{className:"ml-auto font-mono",children:"WebRTC · Win32 SendInput · Node + SQLite"})]})]})}const Np=`# МОСТ — платформа удалённого доступа

Полноценный аналог «Контур.Доступ» / TeamViewer / AnyDesk / RustDesk: оператор из браузера
**реально видит экран удалённой машины и реально управляет её мышью и клавиатурой**.

- Видео — WebRTC (DTLS/SRTP, end-to-end, минуя сервер).
- Ввод — DataChannel того же WebRTC-соединения, инъекция в ОС через Win32 \`SendInput\` (koffi, prebuilt, без node-gyp).
- Знакомство пиров — WebSocket-сигнализация (свой сервер, без внешних SaaS).
- NAT traversal — STUN/TURN (coturn) из docker-compose.

## Архитектура (4 компонента)

\`\`\`
┌─────────────┐   WS-сигнализация (wss)    ┌──────────────────────┐
│  АГЕНТ-ХОСТ │◄──────────────────────────►│   СЕРВЕР СВЯЗИ        │
│  Electron   │  REST: журнал, политики     │ Node 22 + SQLite      │
│  (ПК-1)     │                             │ :8787  /ws  /api/*    │
└──────┬──────┘                             └──────────┬───────────┘
       │                                               │
       │  WebRTC: видео экрана + DataChannel           │ REST + статика
       │  (ввод/чат/файлы, E2E, DTLS)                  ▼
       │                                  ┌──────────────────────┐
       └─────────────────────────────────►│  КЛИЕНТ-ОПЕРАТОР      │
                                          │  React+TS (браузер)   │
                                          │  (ПК-2)               │
                                          └──────────────────────┘
   ИНФРАСТРУКТУРА: docker-compose → signal + coturn (STUN/TURN) + nginx (статика)
\`\`\`

## Дерево репозитория

\`\`\`
/                        корневой Vite-проект = КЛИЕНТ-ОПЕРАТОР (src/) + демо-стенд продукта
├─ apps/
│  ├─ agent/             АГЕНТ-ХОСТ: Electron + desktopCapturer + koffi(SendInput)
│  │  ├─ src/main.ts         главное окно, трей, автозапуск, IPC, журнал
│  │  ├─ src/preload.ts      безопасный мост renderer↔main
│  │  ├─ src/win32.ts        инъекция мыши/клавиатуры (SendInput), Ctrl+Alt+Del, lock, taskmgr
│  │  ├─ src/session.ts      WebRTC-answerer, захват монитора, FPS/битрейт, файлы, запись webm
│  │  └─ src/ui.html|ui.ts   интерфейс агента: ID, пароли, запрос «принять/отклонить»
│  ├─ operator/          обёртка-workspace: запускает корневой Vite-проект (клиент-оператор)
│  ├─ admin/             АДМИН-ПАНЕЛЬ: React, графики, пользователи, сеансы, политики
│  └─ site/              ЛЕНДИНГ: статика (возможности, безопасность, тарифы, «Скачать агент»)
├─ server/               СЕРВЕР СВЯЗИ: Node 22 + WS-сигнализация + REST + SQLite (node:sqlite)
├─ deploy/               docker-compose.yml, coturn/turnserver.conf, Dockerfile.server, скрипты
└─ src/                  исходники клиента-оператора (пульт, демо-хост для проверки UI)
\`\`\`

## Первый запуск (Windows 11, корпоративный стенд с EDR — проверено)

Пошаговый сценарий, который гарантированно поднимает живой сеанс. Сервер связи включает
**встроенный STUN (UDP 3478)**, поэтому внешний STUN/TURN не нужен; оба клиента по умолчанию
используют \`stun:127.0.0.1:3478\`.

1. **Откройте cmd НЕ от администратора.** Иначе DXGI Desktop Duplication вернёт
   \`Error 5 — «Отказано в доступе»\` к рабочему столу, и захват экрана не запустится.
2. Установите зависимости агента и разрешите его postinstall-скрипты:
   \`\`\`bat
   cd C:\\most-src\\apps\\agent
   npm install
   npm approve-scripts electron koffi
   \`\`\`
3. **Один раз, из cmd от администратора**, добавьте правило файрвола для Electron:
   \`\`\`bat
   netsh advfirewall firewall add rule name="MOST Agent (electron) in" ^
     dir=in action=allow ^
     program="C:\\most-src\\apps\\agent\\node_modules\\electron\\dist\\electron.exe" ^
     enable=yes
   \`\`\`
4. Запустите весь стек (из корня репозитория): \`scripts\\dev.bat\` — откроются **три окна**
   (сервер :8787 + STUN udp :3478 / агент / оператор :3000).
5. Окно агента должно показать зелёный статус **«в сети»**, ID (9 цифр) и одноразовый пароль.
6. **Запустите браузер с флагами** (без них ICE упадёт на mDNS-маскировке локальных адресов):
   \`\`\`bat
   msedge "--user-data-dir=C:\\edge-most --allow-loopback-peer-connection --disable-features=WebRtcHideLocalIpsWithMdns" http://localhost:3000
   \`\`\`
7. В пульте введите ID + пароль агента и нажмите **«Установить соединение»**.
8. В журнале агента ожидайте цепочку:
   \`Получен offer\` → \`Экран захвачен\` → \`Answer отправлен\` → \`ICE применён\` →
   \`PC: connected\` → \`DataChannel открыт\` → \`Сеанс удалённого доступа активен\`.
9. В браузере появится **живой экран ОС**: курсор, мышь и клавиатура управляют ПК-1.

> Если после 8-го шага сеанс не активен — почти всегда причина в п.1 (запуск от админа),
> п.3 (файрвол) или п.6 (флаги браузера). Проверьте их в указанном порядке.

## Быстрый старт (разработка, две машины в LAN — полностью офлайн)

### 0. Установка зависимостей и запуск в один клик (Windows)

\`\`\`bat
:: из корня репозитория — три установки:
npm install                     :: оператор (корневой Vite-проект)
cd server && npm install && cd ..
cd apps\\agent && npm install
npm approve-scripts --allow-scripts-pending   :: разрешить postinstall-скрипты (electron, koffi, esbuild)
cd ..\\..

:: запуск всего стека — ТРИ окна cmd (сервер, агент, оператор):
scripts\\dev.bat
\`\`\`

- **Где взять ID и пароль агента:** окно агента → блок «Данные для подключения»
  (кнопка «Скопировать ID+пароль» кладёт оба значения в буфер). Иконка также живёт в трее.
- **Куда ввести в пульте:** \`http://localhost:3000\` → раздел «Пульт» → Настройки →
  «Свой сервер» → \`ws://127.0.0.1:8787/ws\` (или \`ws://<IP-сервера>:8787/ws\`) →
  поля «ID агента» и «Пароль» → «Подключиться» → на ПК-1 нажать **Принять**.
- **Админка:** раздел «Админ» того же пульта, вход \`admin\` / \`most-2026\`
  (при живом сервере данные берутся из REST API; если сервер не поднят — офлайн-режим с баннером).
- Linux/macOS: тот же сценарий — \`bash scripts/dev.sh\`.

### 1. Сервер (сигнализация + REST + раздача статики)

\`\`\`bash
cd server
npm install
npm run dev        # поднимет http://<IP-ПК>:8787, ws на /ws
\`\`\`

### 2. TURN (только если машины за разными NAT; в LAN достаточно STUN)

\`\`\`bash
cd deploy
docker compose up -d coturn
\`\`\`

### 3. Агент на ПК-1 (управляемая машина, Windows)

\`\`\`bash
cd apps/agent
npm install        # electron + koffi — только prebuilt-бинари, компиляции НЕТ
npm start          # tsc && electron . — в трее появится ID (9 цифр) и одноразовый пароль
\`\`\`

Сборка инсталлятора и portable-версии:

\`\`\`bash
npm run dist       # dist/МОСТ-Агент-Setup-1.0.0.exe (NSIS) + МОСТ-Агент-1.0.0-portable.exe
# или скриптом: ../../deploy/scripts/build-installer.sh
\`\`\`

### 4. Оператор на ПК-2 (любой браузер: Chrome/Edge/Firefox)

\`\`\`bash
# в корне репозитория
npm install
npm run dev        # http://<IP-ПК-2>:3000
\`\`\`

В пульте: Настройки → «Свой сервер» → \`ws://<IP-ПК-1-или-сервера>:8787/ws\` →
ввести ID агента и пароль → **Принять** на ПК-1 → живой экран.

### 5. Продакшен (docker)

\`\`\`bash
cd deploy
docker compose up -d --build     # signal:8787 + coturn:3478 + web:8080 (оператор/админка/сайт)
\`\`\`

Админка: \`http://host:8080/admin/\`, вход \`admin\` / \`most-2026\`.

## Безопасность

- Видео и ввод идут **peer-to-peer (WebRTC/DTLS-SRTP)** — сервер видит только факт соединения.
- Сигнализация — WSS (TLS-терминация nginx в проде).
- Пароли агента хранятся как SHA-256-хэши с солью, одноразовый пароль перегенерируется после сеанса.
- Доступ — только после явного «Принять» на хосте либо по включённому неконтролируемому доступу с постоянным паролем.
- Каждый сеанс и событие пишутся в журнал SQLite (с обеих сторон).

## Ограничения и честные примечания

- \`Ctrl+Alt+Del\` перехватывается Windows на уровне ядра; \`SendInput\` доставляет сочетание
  в большинстве конфигураций, в доменных политиках требуется запуск агента службой (SAS-сервис) —
  архитектура \`win32.ts\` это предусматривает (точка расширения отмечена).
- Дистрибуция macOS/Linux заложена архитектурой (\`electron-builder\`, платформенные заглушки
  инъекции ввода в \`win32.ts\`), приоритет — Windows.

## Чек-лист «Как проверить»

1. ☐ ПК-1: \`npm start\` в \`apps/agent\` → в трее ID (9 цифр) и одноразовый пароль.
2. ☐ ПК-2: открыть пульт оператора, брокер = ваш сервер, ввести ID + пароль.
3. ☐ На ПК-1 всплывает запрос «Принять/Отклонить» (таймаут 30 с) → **Принять**.
4. ☐ На ПК-2 — **живой экран ПК-1** (движение мыши на ПК-1 видно в реальном времени).
5. ☐ Мышь оператора управляет ПК-1: движение, клики, колесо (координаты нормированы).
6. ☐ Клавиатура: включить «захват клавиатуры» — набор идёт на ПК-1 (проверить в Блокноте).
7. ☐ Чат: сообщение в обе стороны. Файлы: отправить файл оператор→хост (прогресс, файл
   сохранён в «Загрузки» ПК-1) и хост→оператор.
8. ☐ Ctrl+Alt+Del: на ПК-1 срабатывает системное действие (или lock/taskmgr из меню).
9. ☐ Запись: кнопка REC на ПК-2 пишет webm, по «Стоп» — скачивается файл.
10. ☐ Журнал: сеанс виден в журнале агента, в журнале оператора (localStorage) и в
    админке (\`GET /api/sessions\`); события — в \`GET /api/events\`.
11. ☐ Неконтролируемый доступ: включить в агенте, задать постоянный пароль, перезапустить
    сеанс — подключение проходит без «Принять».
`,Ep=`/**
 * МОСТ — сервер связи.
 * Node >= 22.5 (встроенный node:sqlite, БЕЗ нативных модулей и node-gyp).
 *  - WebSocket-сигнализация для знакомства пиров (агент ↔ оператор)      → /ws
 *  - REST API: пользователи, агенты, сеансы, события, политики, статистика → /api/*
 *  - Раздача статики клиента-оператора (STATIC_DIR) c SPA-fallback.
 * Пароли хранятся только как salt:SHA-256. Журнал пишется с обеих сторон.
 */
import http from "node:http";
import dgram from "node:dgram";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";
import { WebSocketServer, WebSocket } from "ws";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT ?? 8787);
const DB_PATH = process.env.DB_PATH ?? path.join(__dirname, "..", "data", "most.db");
const STATIC_DIR = process.env.STATIC_DIR ?? "";
const TOKEN_TTL_MS = 12 * 3600_000;

/* ─────────────────────────────── SQLite ─────────────────────────────── */
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
const db = new DatabaseSync(DB_PATH);
db.exec(\`PRAGMA journal_mode = WAL;\`);
db.exec(\`
CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT, login TEXT UNIQUE NOT NULL,
  pass TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'operator',
  blocked INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS agents(
  uid TEXT PRIMARY KEY, name TEXT, os TEXT, version TEXT,
  last_seen INTEGER, blocked INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS sessions(
  id INTEGER PRIMARY KEY AUTOINCREMENT, agent_uid TEXT NOT NULL, operator TEXT NOT NULL,
  started INTEGER NOT NULL, ended INTEGER, duration INTEGER,
  status TEXT NOT NULL DEFAULT 'active', meta TEXT
);
CREATE TABLE IF NOT EXISTS events(
  id INTEGER PRIMARY KEY AUTOINCREMENT, sid INTEGER, ts INTEGER NOT NULL,
  kind TEXT NOT NULL, text TEXT
);
CREATE TABLE IF NOT EXISTS policies( key TEXT PRIMARY KEY, value TEXT NOT NULL );
\`);

const sha256 = (s: string) => crypto.createHash("sha256").update(s).digest("hex");
const salted = (pass: string) => {
  const salt = crypto.randomBytes(8).toString("hex");
  return \`\${salt}:\${sha256(salt + pass)}\`;
};
const checkPass = (stored: string, pass: string) => {
  const [salt, hash] = stored.split(":");
  return !!salt && sha256(salt + pass) === hash;
};

const stmtUserByLogin = db.prepare("SELECT * FROM users WHERE login = ?");
if (!stmtUserByLogin.get("admin")) {
  db.prepare("INSERT INTO users(login, pass, role, created) VALUES (?,?,?,?)")
    .run("admin", salted("most-2026"), "admin", Date.now());
}
const defPolicies: Record<string, string> = {
  require_accept: "1",
  unattended_allowed: "1",
  max_session_min: "480",
  record_by_default: "0",
  file_transfer: "1",
  chat: "1",
  ip_whitelist: "",
};
const insPol = db.prepare("INSERT OR IGNORE INTO policies(key, value) VALUES (?,?)");
for (const [k, v] of Object.entries(defPolicies)) insPol.run(k, v);

/* ─────────────────────────── HTTP + REST API ────────────────────────── */
const tokens = new Map<string, { login: string; exp: number }>();

function send(res: http.ServerResponse, code: number, obj: unknown) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" });
  res.end(body);
}
function readBody(req: http.IncomingMessage): Promise<any> {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch { reject(new Error("bad json")); }
    });
    req.on("error", reject);
  });
}
function authed(req: http.IncomingMessage): string | null {
  const h = req.headers.authorization ?? "";
  const tok = h.startsWith("Bearer ") ? h.slice(7) : "";
  const s = tokens.get(tok);
  if (!s) return null;
  if (s.exp < Date.now()) { tokens.delete(tok); return null; }
  return s.login;
}

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".ico": "image/x-icon", ".webm": "video/webm", ".woff2": "font/woff2",
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", \`http://\${req.headers.host}\`);
  const p = url.pathname;
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type,Authorization",
    });
    return res.end();
  }

  try {
    /* health */
    if (p === "/api/health") return send(res, 200, { ok: true, name: "most-signal", v: "1.0.0", peers: peers.size });

    /* login */
    if (p === "/api/auth/login" && req.method === "POST") {
      const { login, pass } = await readBody(req);
      const row = stmtUserByLogin.get(String(login ?? "")) as any;
      if (!row || row.blocked || !checkPass(row.pass, String(pass ?? "")))
        return send(res, 401, { error: "Неверный логин или пароль" });
      const tok = crypto.randomBytes(24).toString("hex");
      tokens.set(tok, { login: row.login, exp: Date.now() + TOKEN_TTL_MS });
      return send(res, 200, { token: tok, login: row.login, role: row.role });
    }

    if (!p.startsWith("/api/")) return serveStatic(req, res, url);
    const who = authed(req);
    if (!who) return send(res, 401, { error: "Требуется авторизация" });

    /* ── агенты ── */
    if (p === "/api/agents" && req.method === "GET")
      return send(res, 200, (db.prepare("SELECT * FROM agents ORDER BY last_seen DESC").all() as any[])
        .map((a) => ({ ...a, online: peers.has(String(a.uid)) })));
    if (p === "/api/agents/register" && req.method === "POST") {
      const { uid, name, os, version } = await readBody(req);
      db.prepare(\`INSERT INTO agents(uid,name,os,version,last_seen) VALUES(?,?,?,?,?)
                  ON CONFLICT(uid) DO UPDATE SET name=?,os=?,version=?,last_seen=?\`)
        .run(uid, name, os, version, Date.now(), name, os, version, Date.now());
      return send(res, 200, { ok: true });
    }
    if (p === "/api/agents/block" && req.method === "POST") {
      const { uid, blocked } = await readBody(req);
      db.prepare("UPDATE agents SET blocked=? WHERE uid=?").run(blocked ? 1 : 0, String(uid));
      return send(res, 200, { ok: true });
    }

    /* ── пользователи ── */
    if (p === "/api/users" && req.method === "GET")
      return send(res, 200, db.prepare("SELECT id,login,role,blocked,created FROM users ORDER BY id").all());
    if (p === "/api/users/block" && req.method === "POST") {
      const { id, blocked } = await readBody(req);
      db.prepare("UPDATE users SET blocked=? WHERE id=? AND login<>'admin'").run(blocked ? 1 : 0, Number(id));
      return send(res, 200, { ok: true });
    }

    /* ── сеансы ── */
    if (p === "/api/sessions" && req.method === "GET") {
      const q = url.searchParams.get("agent") ?? "";
      const rows = q
        ? db.prepare("SELECT * FROM sessions WHERE agent_uid LIKE ? ORDER BY id DESC LIMIT 500").all(\`%\${q}%\`)
        : db.prepare("SELECT * FROM sessions ORDER BY id DESC LIMIT 500").all();
      return send(res, 200, rows);
    }
    if (p === "/api/sessions" && req.method === "POST") {
      const { agent_uid, operator, meta } = await readBody(req);
      const r = db.prepare("INSERT INTO sessions(agent_uid, operator, started, meta) VALUES(?,?,?,?)")
        .run(String(agent_uid), String(operator), Date.now(), JSON.stringify(meta ?? {}));
      logEvent(Number(r.lastInsertRowid), "start", \`Сеанс начат: агент \${agent_uid}, оператор \${operator}\`);
      return send(res, 200, { sid: Number(r.lastInsertRowid) });
    }
    const mEnd = p.match(/^\\/api\\/sessions\\/(\\d+)\\/end$/);
    if (mEnd && req.method === "POST") {
      const sid = Number(mEnd[1]);
      const row = db.prepare("SELECT started FROM sessions WHERE id=?").get(sid) as any;
      const dur = row ? Math.round((Date.now() - row.started) / 1000) : 0;
      db.prepare("UPDATE sessions SET ended=?, duration=?, status='closed' WHERE id=?").run(Date.now(), dur, sid);
      logEvent(sid, "end", \`Сеанс завершён, длительность \${dur} c\`);
      return send(res, 200, { ok: true, duration: dur });
    }

    /* ── события ── */
    if (p === "/api/events" && req.method === "GET") {
      const sid = url.searchParams.get("sid");
      const rows = sid
        ? db.prepare("SELECT * FROM events WHERE sid=? ORDER BY id DESC LIMIT 500").all(Number(sid))
        : db.prepare("SELECT * FROM events ORDER BY id DESC LIMIT 500").all();
      return send(res, 200, rows);
    }
    if (p === "/api/events" && req.method === "POST") {
      const { sid, kind, text } = await readBody(req);
      const r = logEvent(Number(sid ?? 0), String(kind), String(text ?? ""));
      return send(res, 200, { id: r });
    }

    /* ── политики ── */
    if (p === "/api/policies" && req.method === "GET") {
      const rows = db.prepare("SELECT key, value FROM policies").all() as { key: string; value: string }[];
      return send(res, 200, Object.fromEntries(rows.map((r) => [r.key, r.value])));
    }
    if (p === "/api/policies" && req.method === "PUT") {
      const body = await readBody(req);
      const up = db.prepare("INSERT INTO policies(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=?");
      for (const [k, v] of Object.entries(body)) up.run(k, String(v), String(v));
      return send(res, 200, { ok: true });
    }

    /* ── статистика для админки ── */
    if (p === "/api/stats/overview" && req.method === "GET") {
      const now = Date.now(), day = 86_400_000;
      const today0 = new Date(); today0.setHours(0, 0, 0, 0);
      const sessToday = (db.prepare("SELECT COUNT(*) c FROM sessions WHERE started>=?").get(+today0) as any).c;
      const minToday = (db.prepare("SELECT COALESCE(SUM(duration),0) s FROM sessions WHERE started>=?").get(+today0) as any).s;
      const series: { d: string; sessions: number; minutes: number }[] = [];
      for (let i = 13; i >= 0; i--) {
        const a = +today0 - i * day, b = a + day;
        const r = db.prepare("SELECT COUNT(*) c, COALESCE(SUM(duration),0) s FROM sessions WHERE started>=? AND started<?").get(a, b) as any;
        series.push({ d: new Date(a).toISOString().slice(5, 10), sessions: r.c, minutes: Math.round(r.s / 60) });
      }
      return send(res, 200, {
        online_agents: [...peers.values()].filter((x) => x.role === "agent").length,
        online_operators: [...peers.values()].filter((x) => x.role === "operator").length,
        sessions_today: sessToday,
        minutes_today: Math.round(minToday / 60),
        sessions_total: (db.prepare("SELECT COUNT(*) c FROM sessions").get() as any).c,
        agents_total: (db.prepare("SELECT COUNT(*) c FROM agents").get() as any).c,
        series,
      });
    }

    return send(res, 404, { error: "Not found" });
  } catch (e: any) {
    return send(res, 500, { error: e?.message ?? "server error" });
  }
});

function logEvent(sid: number, kind: string, text: string): number {
  const r = db.prepare("INSERT INTO events(sid, ts, kind, text) VALUES(?,?,?,?)").run(sid, Date.now(), kind, text);
  return Number(r.lastInsertRowid);
}

function serveStatic(req: http.IncomingMessage, res: http.ServerResponse, url: URL) {
  if (!STATIC_DIR) return send(res, 404, { error: "Статика не настроена (STATIC_DIR)" });
  let file = path.join(STATIC_DIR, decodeURIComponent(url.pathname));
  if (!file.startsWith(path.resolve(STATIC_DIR))) { res.writeHead(403); return res.end("forbidden"); }
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(STATIC_DIR, "index.html");
  if (!fs.existsSync(file)) return send(res, 404, { error: "Not found" });
  res.writeHead(200, { "Content-Type": MIME[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}

/* ──────────────────────── WS-сигнализация /ws ───────────────────────── */
type Peer = { ws: WebSocket; role: "agent" | "operator"; id: string; name: string; busy: boolean; partner: string | null };
const peers = new Map<string, Peer>();

const genAgentId = () => {
  for (;;) {
    const id = String(Math.floor(100_000_000 + Math.random() * 900_000_000));
    if (!peers.has(id)) return id;
  }
};

const wss = new WebSocketServer({ server, path: "/ws" });
wss.on("connection", (ws) => {
  let me: Peer | null = null;

  const to = (id: string, msg: object) => peers.get(id)?.ws.send(JSON.stringify(msg));
  /* снятие busy у пары оператор↔агент (decline / session-end / разрыв WS) */
  const releasePair = (id: string) => {
    const a = peers.get(id);
    if (!a || !a.partner) { if (a) { a.busy = false; } return; }
    const bId = a.partner;
    a.busy = false; a.partner = null;
    const b = peers.get(bId);
    if (b) { b.busy = false; b.partner = null; }
  };
  const heartbeat = setInterval(() => { if (ws.readyState === WebSocket.OPEN) ws.ping(); }, 25_000);

  ws.on("message", (raw) => {
    let m: any;
    try { m = JSON.parse(raw.toString()); } catch { return; }

    switch (m.t) {
      case "hello": {
        if (m.role === "agent") {
          const id = m.uid && !peers.has(String(m.uid)) ? String(m.uid) : genAgentId();
          me = { ws, role: "agent", id, name: m.name ?? "Агент", busy: false, partner: null };
          peers.set(id, me);
          db.prepare(\`INSERT INTO agents(uid,name,os,version,last_seen) VALUES(?,?,?,?,?)
                      ON CONFLICT(uid) DO UPDATE SET name=?,os=?,version=?,last_seen=?\`)
            .run(id, m.name ?? "Агент", m.os ?? "", m.version ?? "", Date.now(), m.name ?? "Агент", m.os ?? "", m.version ?? "", Date.now());
          ws.send(JSON.stringify({ t: "hello-ok", id, v: "most-signal/1.0.0" }));
        } else {
          const id = "op-" + crypto.randomBytes(3).toString("hex");
          me = { ws, role: "operator", id, name: m.name ?? "Оператор", busy: false, partner: null };
          peers.set(id, me);
          ws.send(JSON.stringify({ t: "hello-ok", id, v: "most-signal/1.0.0" }));
        }
        break;
      }
      case "ping": ws.send(JSON.stringify({ t: "pong", ts: m.ts ?? Date.now() })); break;

      case "call": {
        if (!me) return;
        const agent = peers.get(String(m.to));
        if (!agent || agent.role !== "agent") return ws.send(JSON.stringify({ t: "error", msg: "Агент не в сети или ID неверен" }));
        const row = db.prepare("SELECT blocked FROM agents WHERE uid=?").get(agent.id) as any;
        if (row?.blocked) return ws.send(JSON.stringify({ t: "error", msg: "Агент заблокирован администратором" }));
        if (agent.busy) return ws.send(JSON.stringify({ t: "busy" }));
        me.busy = true; agent.busy = true;
        me.partner = agent.id; agent.partner = me.id; // запоминаем пару
        logEvent(0, "call", \`Запрос подключения: оператор \${me.id} → агент \${agent.id}\`);
        to(agent.id, { t: "call", from: me.id, pass: m.pass ?? "", name: me.name });
        break;
      }
      case "accept": if (me) { to(String(m.to), { t: "accept" }); logEvent(0, "accept", \`Агент \${me.id} принял запрос\`); } break;
      case "decline": if (me) { to(String(m.to), { t: "decline", reason: m.reason }); releasePair(me.id); } break;

      case "offer":
      case "answer":
      case "ice":
        if (me) to(String(m.to), { t: m.t, sdp: m.sdp, cand: m.cand });
        break;

      case "session-start": {
        if (!me || me.role !== "agent") return;
        const r = db.prepare("INSERT INTO sessions(agent_uid, operator, started, meta) VALUES(?,?,?,?)")
          .run(me.id, String(m.op ?? ""), Date.now(), JSON.stringify(m.meta ?? {}));
        const sid = Number(r.lastInsertRowid);
        logEvent(sid, "start", \`Сеанс начат (агент \${me.id}, оператор \${m.op})\`);
        ws.send(JSON.stringify({ t: "session-ack", sid }));
        to(String(m.op), { t: "session-ack", sid });
        break;
      }
      case "session-end": {
        if (!me) return;
        const row = db.prepare("SELECT started FROM sessions WHERE id=?").get(Number(m.sid)) as any;
        if (row) {
          const dur = Math.round((Date.now() - row.started) / 1000);
          db.prepare("UPDATE sessions SET ended=?, duration=?, status='closed' WHERE id=?").run(Date.now(), dur, Number(m.sid));
          logEvent(Number(m.sid), "end", \`Сеанс завершён: \${m.reason ?? ""} (\${dur} c)\`);
        }
        releasePair(me.id); // сеанс закрыт — оба пира снова свободны
        break;
      }
      case "event": logEvent(Number(m.sid ?? 0), String(m.kind ?? "info"), String(m.text ?? "")); break;
    }
  });

  ws.on("close", () => {
    clearInterval(heartbeat);
    if (me) {
      releasePair(me.id); // разрыв WS любого из пары снимает busy у обоих
      if (me.role === "agent")
        db.prepare("UPDATE agents SET last_seen=? WHERE uid=?").run(Date.now(), me.id);
      logEvent(0, me.role === "agent" ? "offline" : "op-offline", \`\${me.role === "agent" ? "Агент" : "Оператор"} \${me.id} отключился\`);
      peers.delete(me.id);
    }
  });
  ws.on("error", () => ws.close());
});

/* ──────────────────── Встроенный STUN (UDP 3478, RFC 5389) ────────────────────
   Отвечает на Binding-Request (0x0001) пакетом Binding-Success с атрибутом
   XOR-MAPPED-ADDRESS (magic cookie 0x2112A442). Позволяет строить P2P в LAN/за NAT
   без внешнего STUN-сервера и без coturn. */
const STUN_PORT = Number(process.env.STUN_PORT ?? 3478);
const STUN_MAGIC = 0x2112a442;
const stun = dgram.createSocket("udp4");
stun.on("message", (msg, rinfo) => {
  try {
    if (msg.length < 20) return;
    if (msg.readUInt16BE(0) !== 0x0001) return; // только Binding-Request
    const ip = rinfo.address.split(".").map(Number);
    if (ip.length !== 4 || ip.some((n) => Number.isNaN(n))) return; // IPv4 only
    const txid = msg.subarray(8, 20);
    const xport = (rinfo.port ^ (STUN_MAGIC >>> 16)) & 0xffff;
    const xaddr = (((ip[0] ^ ((STUN_MAGIC >>> 24) & 0xff)) << 24) |
                   ((ip[1] ^ ((STUN_MAGIC >>> 16) & 0xff)) << 16) |
                   ((ip[2] ^ ((STUN_MAGIC >>> 8) & 0xff)) << 8) |
                   (ip[3] ^ (STUN_MAGIC & 0xff))) >>> 0;
    const res = Buffer.alloc(32); // 20 header + 12 (XOR-MAPPED-ADDRESS)
    res.writeUInt16BE(0x0101, 0);        // Binding-Success-Response
    res.writeUInt16BE(12, 2);            // длина атрибутов
    res.writeUInt32BE(STUN_MAGIC, 4);
    txid.copy(res, 8);                   // эхо transaction id
    res.writeUInt16BE(0x0020, 20);       // XOR-MAPPED-ADDRESS
    res.writeUInt16BE(8, 22);
    res.writeUInt8(0x00, 24);            // reserved
    res.writeUInt8(0x01, 25);            // family: IPv4
    res.writeUInt16BE(xport, 26);
    res.writeUInt32BE(xaddr, 28);
    stun.send(res, rinfo.port, rinfo.address);
  } catch { /* повреждённые пакеты игнорируем */ }
});
stun.on("error", (e: any) => console.warn("[most] STUN-сокет недоступен:", e?.message));
stun.bind(STUN_PORT, "0.0.0.0", () => console.log(\`STUN: udp 0.0.0.0:\${STUN_PORT}\`));

server.listen(PORT, "0.0.0.0", () => {
  console.log(\`\\n  ┌────────────────────────────────────────────┐\`);
  console.log(\`  │  МОСТ · сервер связи v1.0.0                │\`);
  console.log(\`  │  REST + статика : http://0.0.0.0:\${PORT}      │\`);
  console.log(\`  │  Сигнализация   : ws://0.0.0.0:\${PORT}/ws     │\`);
  console.log(\`  │  БД             : \${DB_PATH.slice(0, 24)}…  │\`);
  console.log(\`  └────────────────────────────────────────────┘\\n\`);
});
`,jp=`{
  "name": "@most/server",
  "version": "1.0.0",
  "private": true,
  "description": "МОСТ: сервер связи — WS-сигнализация + REST API + SQLite (Node 22, node:sqlite, без нативных модулей)",
  "type": "module",
  "engines": { "node": ">=22.5.0" },
  "main": "dist/index.js",
  "scripts": {
    "dev": "tsc && node dist/index.js",
    "build": "tsc",
    "start": "node dist/index.js"
  },
  "dependencies": {
    "ws": "^8.18.0"
  },
  "devDependencies": {
    "@types/node": "^22.9.0",
    "@types/ws": "^8.5.13",
    "typescript": "^5.7.2"
  }
}
`,Tp=`{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": ["ES2022"],
    "types": ["node"],
    "outDir": "dist",
    "rootDir": "src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "sourceMap": true
  },
  "include": ["src"]
}
`,Cp=`{
  "name": "@most/agent",
  "version": "1.0.0",
  "private": true,
  "description": "МОСТ Агент — управляемый хост: захват экрана (desktopCapturer), инъекция ввода Win32 SendInput (koffi, prebuilt, без node-gyp), WebRTC",
  "main": "dist/main.js",
  "author": "МОСТ",
  "scripts": {
    "compile": "tsc && esbuild src/ui.ts --bundle --platform=browser --target=chrome120 --outfile=dist/ui.js",
    "start": "npm run compile && electron .",
    "dist": "npm run compile && electron-builder --win nsis portable",
    "postinstall": "echo 'koffi, electron и esbuild используют prebuilt-бинари — компиляция не требуется'"
  },
  "dependencies": {
    "koffi": "^2.9.4"
  },
  "devDependencies": {
    "esbuild": "^0.24.0",
    "electron": "^33.2.0",
    "electron-builder": "^25.1.8",
    "typescript": "^5.7.2"
  }
}
`,_p=`/**
 * МОСТ Агент — главный процесс Electron.
 * Окно + трей + автозапуск + IPC (файлы, запись, ввод через win32.ts).
 * Сетевая часть (WS + WebRTC) живёт в renderer (session.ts), ввод исполняется здесь.
 */
import {
  app, BrowserWindow, Tray, Menu, ipcMain, nativeImage, screen,
  dialog, shell, Notification, desktopCapturer,
} from "electron";
import * as path from "node:path";
import * as fs from "node:fs";
import { inject, sendCAD, systemAction, hostInfo } from "./win32";

const IS_DEV = !app.isPackaged;

/* корпоративный прокси не должен перехватывать локальные соединения (брокер, TURN в LAN) */
app.commandLine.appendSwitch("proxy-bypass-list", "<local>;127.*;10.*;192.168.*");
/* ICE на loopback не должен маскироваться mDNS-кандидатами (локальный P2P без STUN-сервера) */
app.commandLine.appendSwitch("disable-features", "WebRtcHideLocalIpsWithMdns");
app.commandLine.appendSwitch("allow-loopback-peer-connection");

/* ── настройки ── */
const settingsFile = () => path.join(app.getPath("userData"), "settings.json");
type Settings = {
  broker: string; stun: string; turnUrl: string; turnUser: string; turnCred: string;
  fps: number; quality: "low" | "medium" | "high";
  unattended: boolean; passHash: string;
  autostart: boolean; startMinimized: boolean;
  downloadsDir: string; recordingsDir: string;
  persistentId: string;
};
const DEFAULTS: Settings = {
  broker: "ws://127.0.0.1:8787/ws",
  stun: "stun:127.0.0.1:3478", // встроенный STUN сервера связи (UDP 3478, RFC 5389)
  turnUrl: "", turnUser: "", turnCred: "",
  fps: 30, quality: "medium",
  unattended: false, passHash: "",
  autostart: false, startMinimized: false,
  downloadsDir: path.join(app.getPath("downloads"), "МОСТ"),
  recordingsDir: path.join(app.getPath("documents"), "МОСТ-Записи"),
  persistentId: "",
};
let settings: Settings = { ...DEFAULTS };
try {
  if (fs.existsSync(settingsFile())) settings = { ...DEFAULTS, ...JSON.parse(fs.readFileSync(settingsFile(), "utf8")) };
} catch { /* повреждённые настройки — используем значения по умолчанию */ }
const saveSettings = () => {
  fs.mkdirSync(path.dirname(settingsFile()), { recursive: true });
  fs.writeFileSync(settingsFile(), JSON.stringify(settings, null, 2));
};

/* ── single instance ── */
if (!app.requestSingleInstanceLock()) { app.quit(); }
app.on("second-instance", () => { win?.show(); win?.focus(); });

let win: BrowserWindow | null = null;
let tray: Tray | null = null;
let trayText = "МОСТ Агент";

function trayIcon(): Electron.NativeImage {
  const candidates = [
    path.join(__dirname, "..", "build", "icon.png"),
    path.join(process.resourcesPath ?? "", "build", "icon.png"),
    path.join(__dirname, "..", "..", "build", "icon.png"),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) { const img = nativeImage.createFromPath(c); if (!img.isEmpty()) return img.resize({ width: 16, height: 16 }); }
  }
  /* fallback: рисуем иконку 16×16 программно (RGBA) — трей создаётся ВСЕГДА */
  const S = 16;
  const px = Buffer.alloc(S * S * 4);
  const put = (x: number, y: number, r: number, g: number, b: number) => {
    if (x < 0 || y < 0 || x >= S || y >= S) return;
    const i = (y * S + x) * 4;
    px[i] = r; px[i + 1] = g; px[i + 2] = b; px[i + 3] = 255;
  };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) put(x, y, 14, 21, 38);        // фон
  for (let x = 2; x <= 13; x++) {                                                     // янтарная арка
    const t = (x - 2) / 11, lift = Math.round(6 * 4 * t * (1 - t));
    put(x, 11 - lift, 240, 166, 60); put(x, 10 - lift, 240, 166, 60);
  }
  for (let y = 11; y <= 13; y++) { put(2, y, 47, 211, 166); put(13, y, 47, 211, 166); } // опоры
  return nativeImage.createFromBuffer(px, { width: S, height: S });
}

function buildTrayMenu() {
  return Menu.buildFromTemplate([
    { label: trayText, enabled: false },
    { type: "separator" },
    { label: "Показать окно", click: () => { win?.show(); win?.focus(); } },
    {
      label: "Неконтролируемый доступ", type: "checkbox", checked: settings.unattended,
      click: (item) => { settings.unattended = item.checked; saveSettings(); win?.webContents.send("agent:incoming", { kind: "settings-changed" }); },
    },
    { label: "Автозапуск с ОС", type: "checkbox", checked: settings.autostart, click: (item) => setAutostart(item.checked) },
    { type: "separator" },
    { label: "Открыть папку записей", click: () => shell.openPath(settings.recordingsDir) },
    { label: "Выход", click: () => { app.quit(); } },
  ]);
}

function createTray() {
  try {
    tray = new Tray(trayIcon()); // иконка гарантированно непустая: файл build/icon.png либо программная
    tray.setToolTip(trayText);
    tray.setContextMenu(buildTrayMenu());
    tray.on("double-click", () => { win?.show(); win?.focus(); });
  } catch (e) { console.warn("[most] трей недоступен:", e); }
}

function setAutostart(on: boolean) {
  settings.autostart = on; saveSettings();
  app.setLoginItemSettings({ openAtLogin: on, openAsHidden: true, args: ["--hidden"] });
}

function createWindow() {
  win = new BrowserWindow({
    width: 460, height: 720, minWidth: 400, minHeight: 600,
    title: "МОСТ Агент", backgroundColor: "#0B1220",
    show: !(settings.startMinimized || process.argv.includes("--hidden")),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true, nodeIntegration: false, sandbox: false,
    },
  });
  const ui = IS_DEV ? path.join(__dirname, "..", "src", "ui.html") : path.join(__dirname, "..", "src", "ui.html");
  win.loadFile(ui);
  win.on("close", (e) => { if (!(app as any).quitting) { e.preventDefault(); win?.hide(); } });
  win.on("closed", () => { win = null; });
}

app.whenReady().then(() => {
  fs.mkdirSync(settings.downloadsDir, { recursive: true });
  fs.mkdirSync(settings.recordingsDir, { recursive: true });
  createWindow();
  createTray();
});
(app as any).quitting = false;
app.on("before-quit", () => { (app as any).quitting = true; });
app.on("window-all-closed", () => { /* живём в трее */ });

/* ─────────────────────────── IPC-обработчики ─────────────────────────── */
ipcMain.handle("settings:get", () => settings);
ipcMain.handle("settings:set", (_e, patch: Partial<Settings>) => {
  settings = { ...settings, ...patch };
  saveSettings();
  tray?.setContextMenu(buildTrayMenu());
  return settings;
});
ipcMain.handle("paths:get", () => ({ downloads: settings.downloadsDir, recordings: settings.recordingsDir }));
ipcMain.handle("host:info", () => hostInfo());
ipcMain.handle("monitors:list", () =>
  screen.getAllDisplays().map((d, i) => ({ id: i, label: \`Монитор \${i + 1} · \${d.size.width}×\${d.size.height}\`, ...d.bounds })));
/* desktopCapturer.getSources перенесён в main-процесс: в рендерере он зависал под EDR.
   Возвращаем только сериализуемые поля (NativeImage не проходит structuredClone). */
ipcMain.handle("monitors:sources", async () => {
  const srcs = await desktopCapturer.getSources({ types: ["screen"], thumbnailSize: { width: 160, height: 90 } });
  return srcs.map((s) => ({ id: s.id, name: s.name, display_id: s.display_id }));
});

/* ввод (win32 SendInput) исполняется в main-процессе */
ipcMain.on("input:inject", (_e, ev) => { try { inject(ev); } catch (err) { console.error("[most] inject:", err); } });
ipcMain.on("sys:cad", () => sendCAD());
ipcMain.on("sys:action", (_e, a) => systemAction(a));

ipcMain.handle("file:save", (_e, name: string, base64: string, dir: "downloads" | "recordings") => {
  const base = dir === "recordings" ? settings.recordingsDir : settings.downloadsDir;
  fs.mkdirSync(base, { recursive: true });
  const safe = path.basename(String(name)).replace(/[<>:"/\\\\|?*]/g, "_") || "file.bin";
  const full = path.join(base, safe);
  fs.writeFileSync(full, Buffer.from(base64, "base64"));
  return full;
});
ipcMain.handle("file:open", async () => {
  if (!win) return null;
  const r = await dialog.showOpenDialog(win, { properties: ["openFile"] });
  if (r.canceled || !r.filePaths[0]) return null;
  const p = r.filePaths[0];
  const st = fs.statSync(p);
  return { path: p, name: path.basename(p), size: st.size };
});
ipcMain.handle("file:read", (_e, p: string) => fs.readFileSync(p).toString("base64"));
ipcMain.handle("file:reveal", (_e, p: string) => shell.showItemInFolder(p));

ipcMain.handle("autostart:set", (_e, on: boolean) => setAutostart(!!on));
ipcMain.on("tray:text", (_e, s: string) => {
  trayText = \`МОСТ Агент · \${s}\`;
  tray?.setToolTip(trayText);
  tray?.setContextMenu(buildTrayMenu());
});
ipcMain.on("ui:attention", (_e, msg: string) => {
  /* модалка «Принять/Отклонить» обязана быть видна: показываем окно поверх и мигаем */
  if (win) {
    win.show();
    win.setAlwaysOnTop(true, "screen-saver");
    win.focus();
    win.flashFrame(true);
    setTimeout(() => win && !win.isDestroyed() && win.setAlwaysOnTop(false), 4000);
  }
  try { new Notification({ title: "МОСТ Агент", body: String(msg) }).show(); } catch { /* без уведомлений */ }
});
ipcMain.on("window:cmd", (_e, cmd: string) => {
  if (cmd === "show") { win?.show(); win?.focus(); }
  else if (cmd === "hide") win?.hide();
  else if (cmd === "minimize") win?.minimize();
  else if (cmd === "close") win?.hide();
});
ipcMain.on("app:quit", () => app.quit());
`,Ip=`/** МОСТ Агент — безопасный мост renderer ↔ main (contextBridge, без nodeIntegration). */
import { contextBridge, ipcRenderer } from "electron";

/* desktopCapturer.getSources исполняется в MAIN-процессе (monitors:sources):
   прямой вызов в renderer зависал под EDR. Таймаут 8 с, чтобы окно не висло вечно. */
contextBridge.exposeInMainWorld("electronDesktopCapturer", {
  getSources: (_opts: { types: string[]; thumbnailSize?: { width: number; height: number } }) =>
    Promise.race([
      ipcRenderer.invoke("monitors:sources") as Promise<{ id: string; name: string; display_id: string }[]>,
      new Promise<never>((_res, rej) => setTimeout(() => rej(new Error("monitors:sources: таймаут 8 с")), 8000)),
    ]),
});

contextBridge.exposeInMainWorld("most", {
  version: "1.0.0",
  settings: {
    get: () => ipcRenderer.invoke("settings:get"),
    set: (patch: unknown) => ipcRenderer.invoke("settings:set", patch),
  },
  paths: () => ipcRenderer.invoke("paths:get"),
  host: () => ipcRenderer.invoke("host:info"),
  monitors: () => ipcRenderer.invoke("monitors:list"),
  /* ввод и системные действия — исполняются в main-процессе (win32.ts) */
  input: (ev: unknown) => ipcRenderer.send("input:inject", ev),
  cad: () => ipcRenderer.send("sys:cad"),
  sysAction: (a: "lock" | "taskmgr" | "logout") => ipcRenderer.send("sys:action", a),
  /* файлы и запись */
  saveFile: (name: string, base64: string, dir: "downloads" | "recordings") =>
    ipcRenderer.invoke("file:save", name, base64, dir),
  openFileDialog: () => ipcRenderer.invoke("file:open"),
  readFileBase64: (p: string) => ipcRenderer.invoke("file:read", p),
  showInFolder: (p: string) => ipcRenderer.invoke("file:reveal", p),
  /* окно / трей / автозапуск */
  window: (cmd: "show" | "hide" | "close" | "minimize") => ipcRenderer.send("window:cmd", cmd),
  autostart: (on: boolean) => ipcRenderer.invoke("autostart:set", on),
  setTrayText: (s: string) => ipcRenderer.send("tray:text", s),
  requestAttention: (msg: string) => ipcRenderer.send("ui:attention", msg),
  onIncoming: (cb: (d: unknown) => void) => ipcRenderer.on("agent:incoming", (_e, d) => cb(d)),
  quit: () => ipcRenderer.send("app:quit"),
});
`,Rp=`/**
 * МОСТ Агент — инъекция мыши и клавиатуры в Windows через Win32 SendInput.
 * koffi — только prebuilt-бинари, БЕЗ node-gyp и нативной компиляции.
 * Координаты приходят от оператора НОРМИРОВАННЫМИ (0..1) — масштабируем под
 * виртуальный рабочий стол (все мониторы, GetSystemMetrics SM_*VIRTUALSCREEN).
 *
 * macOS/Linux: архитектура заложена (интерфейс inject/systemAction), реализации
 * подключаются отдельными модулями (например uiohook-napi, prebuilt).
 */
import koffi from "koffi";
import os from "node:os";

export type InputEvent =
  | { k: "move"; x: number; y: number }
  | { k: "down" | "up" | "dbl"; x: number; y: number; b: number }
  | { k: "wheel"; x: number; y: number; dx: number; dy: number }
  | { k: "key"; code: string; key: string; down: boolean; repeat?: boolean };

const IS_WIN = process.platform === "win32";
const X64 = process.arch === "x64" || process.arch === "arm64";
const INPUT_SIZE = X64 ? 40 : 28;
const UNI_OFF = X64 ? 8 : 4; // смещение union внутри INPUT

const MOUSEEVENTF_MOVE = 0x0001, LEFTDOWN = 0x0002, LEFTUP = 0x0004,
  RIGHTDOWN = 0x0008, RIGHTUP = 0x0010, MIDDLEDOWN = 0x0020, MIDDLEUP = 0x0040,
  XDOWN = 0x0080, XUP = 0x0100, WHEEL = 0x0800, HWHEEL = 0x1000,
  ABSOLUTE = 0x8000, VIRTUALDESKTOP = 0x4000;
const INPUT_MOUSE = 0, INPUT_KEYBOARD = 1;
const KEYEVENTF_EXTENDEDKEY = 0x0001, KEYEVENTF_KEYUP = 0x0002, KEYEVENTF_SCANCODE = 0x0008;
const SM_XVIRTUALSCREEN = 76, SM_YVIRTUALSCREEN = 77, SM_CXVIRTUALSCREEN = 78, SM_CYVIRTUALSCREEN = 79;
const WHEEL_DELTA = 120;

let SendInput: any = null, GetSystemMetrics: any = null, MapVirtualKeyW: any = null;
if (IS_WIN) {
  try {
    const user32 = koffi.load("user32.dll");
    /* koffi не знает алиас UINT — используем стандартные C-типы */
    SendInput = user32.func("uint32_t SendInput(uint32_t cInputs, void *pInputs, int cbSize)");
    GetSystemMetrics = user32.func("int GetSystemMetrics(int nIndex)");
    MapVirtualKeyW = user32.func("uint32_t MapVirtualKeyW(uint32_t uCode, uint32_t uMapType)");
  } catch (e) {
    console.error("[most] не удалось загрузить user32.dll:", e);
  }
}

export function screenBounds() {
  if (!IS_WIN || !GetSystemMetrics) return { x: 0, y: 0, w: 1920, h: 1080 };
  return {
    x: GetSystemMetrics(SM_XVIRTUALSCREEN), y: GetSystemMetrics(SM_YVIRTUALSCREEN),
    w: GetSystemMetrics(SM_CXVIRTUALSCREEN) || 1920, h: GetSystemMetrics(SM_CYVIRTUALSCREEN) || 1080,
  };
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const toAbs = (v: number) => Math.round(clamp01(v) * 65535);

function mouseInput(dx: number, dy: number, data: number, flags: number): Buffer {
  const b = Buffer.alloc(INPUT_SIZE);
  b.writeUInt32LE(INPUT_MOUSE, 0);
  b.writeInt32LE(dx, UNI_OFF);
  b.writeInt32LE(dy, UNI_OFF + 4);
  b.writeUInt32LE(data >>> 0, UNI_OFF + 8);
  b.writeUInt32LE(flags >>> 0, UNI_OFF + 12);
  b.writeUInt32LE(0, UNI_OFF + 16); // time
  if (X64) b.writeBigUInt64LE(0n, UNI_OFF + 24); else b.writeUInt32LE(0, UNI_OFF + 20);
  return b;
}
function keyInput(vk: number, scan: number, flags: number): Buffer {
  const b = Buffer.alloc(INPUT_SIZE);
  b.writeUInt32LE(INPUT_KEYBOARD, 0);
  b.writeUInt16LE(vk & 0xffff, UNI_OFF);
  b.writeUInt16LE(scan & 0xffff, UNI_OFF + 2);
  b.writeUInt32LE(flags >>> 0, UNI_OFF + 4);
  b.writeUInt32LE(0, UNI_OFF + 8); // time
  if (X64) b.writeBigUInt64LE(0n, UNI_OFF + 16); else b.writeUInt32LE(0, UNI_OFF + 12);
  return b;
}
function send(buf: Buffer) {
  if (!IS_WIN || !SendInput) { if (IS_WIN) console.warn("[most] SendInput недоступен"); return; }
  SendInput(1, buf, INPUT_SIZE);
}

const BUTTON_FLAGS: Record<number, [number, number]> = {
  0: [LEFTDOWN, LEFTUP], 1: [MIDDLEDOWN, MIDDLEUP], 2: [RIGHTDOWN, RIGHTUP],
  3: [XDOWN, XUP], 4: [XDOWN, XUP],
};

/* KeyboardEvent.code → virtual key (основные коды Windows) */
const VK: Record<string, number> = {
  Backspace: 0x08, Tab: 0x09, Enter: 0x0d, ShiftLeft: 0x10, ShiftRight: 0x10,
  ControlLeft: 0x11, ControlRight: 0x11, AltLeft: 0x12, AltRight: 0x12,
  Pause: 0x13, CapsLock: 0x14, Escape: 0x1b, Space: 0x20,
  PageUp: 0x21, PageDown: 0x22, End: 0x23, Home: 0x24,
  ArrowLeft: 0x25, ArrowUp: 0x26, ArrowRight: 0x27, ArrowDown: 0x28,
  PrintScreen: 0x2c, Insert: 0x2d, Delete: 0x2e,
  MetaLeft: 0x5b, MetaRight: 0x5c, ContextMenu: 0x5d,
  NumLock: 0x90, ScrollLock: 0x91,
  Semicolon: 0xba, Equal: 0xbb, Comma: 0xbc, Minus: 0xbd, Period: 0xbe,
  Slash: 0xbf, Backquote: 0xc0, BracketLeft: 0xdb, Backslash: 0xdc,
  BracketRight: 0xdd, Quote: 0xde,
};
for (let i = 0; i < 26; i++) VK["Key" + String.fromCharCode(65 + i)] = 0x41 + i;
for (let i = 0; i <= 9; i++) VK["Digit" + i] = 0x30 + i;
for (let i = 1; i <= 12; i++) VK["F" + i] = 0x6f + i;
const EXTENDED = new Set(["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown", "Insert", "Delete",
  "Home", "End", "PageUp", "PageDown", "Enter", "MetaLeft", "MetaRight", "ControlRight", "AltRight", "PrintScreen"]);

export function inject(ev: InputEvent) {
  if (!IS_WIN) {
    console.log(\`[most] (демо-инжекшен вне Windows) \${ev.k}\`, (ev as any).code ?? "");
    return;
  }
  switch (ev.k) {
    case "move":
      send(mouseInput(toAbs(ev.x), toAbs(ev.y), 0, MOUSEEVENTF_MOVE | ABSOLUTE | VIRTUALDESKTOP));
      break;
    case "down": case "up": case "dbl": {
      const [dn, up] = BUTTON_FLAGS[ev.b] ?? BUTTON_FLAGS[0];
      send(mouseInput(toAbs(ev.x), toAbs(ev.y), 0, MOUSEEVENTF_MOVE | ABSOLUTE | VIRTUALDESKTOP));
      send(mouseInput(0, 0, 0, ev.k === "up" ? up : dn));
      if (ev.k === "dbl") send(mouseInput(0, 0, 0, dn));
      break;
    }
    case "wheel": {
      send(mouseInput(toAbs(ev.x), toAbs(ev.y), 0, MOUSEEVENTF_MOVE | ABSOLUTE | VIRTUALDESKTOP));
      if (ev.dy) send(mouseInput(0, 0, Math.round(ev.dy * WHEEL_DELTA), WHEEL));
      if (ev.dx) send(mouseInput(0, 0, Math.round(ev.dx * WHEEL_DELTA), HWHEEL));
      break;
    }
    case "key": {
      let vk = VK[ev.code];
      if (!vk && ev.code.startsWith("Numpad")) {
        const d = ev.code.slice(6);
        vk = /^[0-9]$/.test(d) ? 0x60 + Number(d)
          : d === "Add" ? 0x6b : d === "Subtract" ? 0x6d : d === "Multiply" ? 0x6a
          : d === "Divide" ? 0x6f : d === "Decimal" ? 0x6e : d === "Enter" ? 0x0d : 0;
      }
      if (!vk && ev.key && ev.key.length === 1) {
        const up = ev.key.toUpperCase();
        if (/^[A-ZА-ЯЁ]$/.test(up)) vk = up.charCodeAt(0) > 127 ? 0 : up.charCodeAt(0); // латиница напрямую
      }
      if (!vk) return; // нераспознанный код — безопасно игнорируем
      let flags = 0;
      if (EXTENDED.has(ev.code)) flags |= KEYEVENTF_EXTENDEDKEY;
      if (!ev.down) flags |= KEYEVENTF_KEYUP;
      const scan = MapVirtualKeyW ? MapVirtualKeyW(vk, 0) : 0;
      send(keyInput(vk, scan, flags));
      // Кириллица: VK не различает раскладки, отправляем скан-код через KEYEVENTF_SCANCODE
      if (ev.key && /[а-яёА-ЯЁ]/.test(ev.key) && ev.down && !ev.repeat) {
        // печатаем через VK_PACKET (универсальный путь для Unicode-символов)
        send(keyInput(0, ev.key.charCodeAt(0), KEYEVENTF_SCANCODE | 0x0004)); // 0x0004 = UNICODE
        send(keyInput(0, ev.key.charCodeAt(0), KEYEVENTF_SCANCODE | 0x0004 | KEYEVENTF_KEYUP));
      }
      break;
    }
  }
}

/** Ctrl+Alt+Del: пытаемся SendInput (работает при запуске с правами пользователя).
 *  Точка расширения: SAS-служба (SendSAS) для доменных политик — см. README. */
export function sendCAD() {
  if (!IS_WIN) return console.log("[most] CAD недоступен вне Windows");
  const dn = (vk: number, ext = false) => send(keyInput(vk, 0, ext ? KEYEVENTF_EXTENDEDKEY : 0));
  const up = (vk: number, ext = false) => send(keyInput(vk, 0, (ext ? KEYEVENTF_EXTENDEDKEY : 0) | KEYEVENTF_KEYUP));
  dn(0x11); dn(0x12); dn(0x2e); up(0x2e); up(0x12); up(0x11);
}

export function systemAction(action: "lock" | "taskmgr" | "logout") {
  if (!IS_WIN) return console.log("[most] системное действие вне Windows:", action);
  const { execFile } = require("node:child_process");
  if (action === "lock") execFile("rundll32.exe", ["user32.dll,LockWorkStation"]);
  else if (action === "taskmgr") execFile("taskmgr.exe", []);
  else if (action === "logout") execFile("shutdown", ["/l"]);
}

export function hostInfo() {
  return {
    platform: process.platform, arch: process.arch, hostname: os.hostname(),
    cpus: os.cpus()[0]?.model ?? "?", mem: Math.round(os.totalmem() / 1073741824) + " ГБ",
    release: os.release(), win: IS_WIN,
  };
}
`,Dp=`/**
 * МОСТ Агент — сеансовая логика (renderer).
 * WebSocket-сигнализация (роль: agent) + WebRTC-answerer:
 *  - захват экрана ОС через desktopCapturer (Electron), выбор монитора, FPS/битрейт;
 *  - DataChannel «most»: ввод (→ main/win32 SendInput), чат, файлы кусками, CAD, ping;
 *  - запись экрана MediaRecorder → webm; статистика fps/kbps оператору.
 */
declare global { interface Window { most: any } }

export type SessionState = "offline" | "connecting" | "reconnecting" | "online" | "request" | "starting" | "active";

const sha256hex = async (s: string) => {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
};
const genPass = (n = 6) => {
  const abc = "23456789abcdefghjkmnpqrstuvwxyz";
  let s = ""; const a = new Uint32Array(n); crypto.getRandomValues(a);
  for (let i = 0; i < n; i++) s += abc[a[i] % abc.length];
  return s;
};

export interface AgentHooks {
  onState(s: SessionState, extra?: Record<string, unknown>): void;
  onLog(kind: string, text: string): void;
  onChat(msg: { from: string; msg: string; ts: number }): void;
  onFile(p: { name: string; size: number; got: number; dir: string }): void;
  prompt(d: { from: string; name: string }): Promise<boolean>;
  onDataChannel(open: boolean): void;
}

const CHUNK = 64 * 1024; // байт на кусок (base64)

export class AgentSession {
  private ws: WebSocket | null = null;
  private pc: RTCPeerConnection | null = null;
  private dc: RTCDataChannel | null = null;
  private stream: MediaStream | null = null;
  private rec: MediaRecorder | null = null;
  private recChunks: Blob[] = [];
  private statsTimer: number | null = null;
  private opts: { broker: string; name?: string; persistentId?: string } | null = null;
  private attempt = 0;
  private reconnectT: number | null = null;
  private manualClose = false;
  private iceQ: RTCIceCandidateInit[] = [];
  private opId = "";
  private sid = 0;
  private startedAt = 0;
  private incoming: Map<string, { meta: { name: string; size: number }; parts: string[]; got: number }> = new Map();
  id = "";
  oneTimePass = genPass();

  constructor(private hooks: AgentHooks) {}

  /* ── подключение к брокеру (с автореконнектом каждые 3 с) ── */
  connect(s: { broker: string; name?: string; persistentId?: string }) {
    this.opts = s;
    this.manualClose = false;
    this.attempt = 0;
    if (this.reconnectT) { clearTimeout(this.reconnectT); this.reconnectT = null; }
    this.open();
  }

  private open() {
    if (!this.opts) return;
    this.hooks.onState(this.attempt ? "reconnecting" : "connecting", { attempt: this.attempt });
    let ws: WebSocket;
    try { ws = new WebSocket(this.opts.broker); }
    catch { this.hooks.onLog("error", "Некорректный адрес брокера"); this.scheduleReconnect(); return; }
    this.ws = ws;
    ws.onopen = () => {
      this.attempt = 0;
      ws.send(JSON.stringify({ t: "hello", role: "agent", name: this.opts!.name ?? "Агент", uid: this.opts!.persistentId || undefined, os: "windows", version: window.most?.version ?? "1.0.0" }));
    };
    ws.onmessage = (e) => this.onSignal(JSON.parse(e.data));
    ws.onclose = () => { if (this.ws === ws) this.ws = null; this.scheduleReconnect(); };
    ws.onerror = () => this.hooks.onLog("error", "Ошибка соединения с брокером");
  }

  private scheduleReconnect() {
    if (this.manualClose || !this.opts) { this.hooks.onState("offline"); return; }
    this.attempt++;
    this.hooks.onState("reconnecting", { attempt: this.attempt });
    this.hooks.onLog("reconnect", \`Связь с брокером потеряна — переподключение, попытка \${this.attempt} (через 3 с)\`);
    this.reconnectT = window.setTimeout(() => { this.reconnectT = null; this.open(); }, 3000);
  }

  private send(o: object) { if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify(o)); }
  private dsend(o: object) { if (this.dc?.readyState === "open") this.dc.send(JSON.stringify(o)); }

  private async onSignal(m: any) {
    switch (m.t) {
      case "hello-ok":
        this.id = m.id;
        this.oneTimePass = genPass(); // одноразовый пароль свежий на каждое подключение
        this.hooks.onState("online");
        this.hooks.onLog("online", \`Агент в сети, ID \${m.id}\`);
        (window.most as any)?.setTrayText?.(this.id);
        break;

      case "call": {
        this.opId = m.from;
        const settings = await window.most.settings.get();
        let ok = false;
        if (settings.unattended && settings.passHash) {
          /* неконтролируемый доступ: хэш сверяется, ТОЛЬКО если постоянный пароль задан */
          ok = (await sha256hex(String(m.pass))) === settings.passHash;
          this.hooks.onLog("auth", ok ? "Неконтролируемый доступ: пароль верен" : "Неконтролируемый доступ: НЕВЕРНЫЙ пароль");
          if (!ok) { this.send({ t: "decline", to: m.from, reason: "Неверный пароль" }); break; }
        } else {
          /* пароль не задан (или режим выключен) — интерактивный запрос, как обычно */
          this.hooks.onState("request", { from: m.from, name: m.name });
          (window.most as any)?.requestAttention?.(\`Запрос удалённого доступа от «\${m.name ?? m.from}»\`);
          ok = await Promise.race([
            this.hooks.prompt({ from: m.from, name: m.name ?? m.from }),
            new Promise<boolean>((res) => setTimeout(() => res(false), 30_000)),
          ]);
          if (!ok) { this.send({ t: "decline", to: m.from, reason: "Отклонено на хосте" }); this.hooks.onLog("decline", \`Запрос оператора \${m.from} отклонён\`); break; }
        }
        this.send({ t: "accept", to: m.from });
        this.hooks.onLog("accept", \`Доступ разрешён оператору \${m.from}\`);
        break;
      }

      case "offer": await this.startAnswer(m.sdp); break;

      case "ice":
        /* trickle-гонка: пока экран захватывается и offer не применён — кандидаты в очередь */
        if (m.cand) {
          if (this.pc && this.pc.remoteDescription) {
            try { await this.pc.addIceCandidate(m.cand); } catch { /* гонка trickle, не критично */ }
          } else this.iceQ.push(m.cand);
        }
        break;

      case "session-ack":
        this.sid = m.sid;
        this.hooks.onLog("session", \`Сеанс #\${m.sid} зарегистрирован сервером\`);
        break;
    }
  }

  /* ── WebRTC: ответ, захват экрана ── */
  private async startAnswer(sdp: string) {
    this.hooks.onState("starting");
    this.hooks.onLog("offer", "Получен offer — захват экрана");
    const settings = await window.most.settings.get();
    // desktopCapturer исполняется в main-процессе (monitors:sources, таймаут 8 с).
    // Если недоступен/завис — берём весь экран без явного sourceId.
    let sourceId: string | undefined = settings.monitorId || undefined;
    if (!sourceId) {
      try {
        const sources: { id: string }[] = await (window as any).electronDesktopCapturer?.getSources({ types: ["screen"], thumbnailSize: { width: 160, height: 90 } }) ?? [];
        sourceId = sources[0]?.id;
      } catch (e: any) { this.hooks.onLog("error", "desktopCapturer: " + (e?.message ?? e) + " — беру весь экран"); }
    }
    const fps = Number(settings.fps ?? 30);
    try {
      this.stream = await (navigator.mediaDevices as any).getUserMedia({
        audio: false,
        video: {
          mandatory: {
            chromeMediaSource: "desktop",
            ...(sourceId ? { chromeMediaSourceId: sourceId } : {}),
            chromeMediaSourceFrameRate: fps,
          },
        },
      });
    } catch (e: any) {
      this.hooks.onLog("error", "Не удалось захватить экран: " + e?.message);
      this.send({ t: "decline", to: this.opId, reason: "Нет доступа к экрану" });
      this.hooks.onState("online");
      return;
    }

    this.hooks.onLog("capture", "Экран захвачен, строю P2P");
    const ice: RTCIceServer[] = [{ urls: settings.stun || "stun:127.0.0.1:3478" }];
    if (settings.turnUrl) ice.push({ urls: settings.turnUrl, username: settings.turnUser, credential: settings.turnCred });
    this.pc = new RTCPeerConnection({ iceServers: ice });
    const pc = this.pc, stream = this.stream;
    if (!stream || !pc) return; // guard: без потока/пира сеанс не стартует
    for (const tr of stream.getTracks()) pc.addTrack(tr, stream);

    pc.ondatachannel = (e) => this.bindDataChannel(e.channel);
    pc.onicecandidate = (e) => this.send({ t: "ice", to: this.opId, cand: e.candidate?.toJSON() ?? null });
    pc.onconnectionstatechange = () => {
      const st = pc.connectionState;
      if (st === "connected") this.hooks.onLog("pc", "PC: connected");
      else if (st === "failed" || st === "disconnected") this.hooks.onLog("pc", \`PC: \${st}\`);
    };

    await pc.setRemoteDescription({ type: "offer", sdp });
    await this.flushIce(); // применить кандидатов оператора, пришедших до offer
    const ans = await pc.createAnswer();
    await pc.setLocalDescription(ans);
    this.send({ t: "answer", to: this.opId, sdp: ans.sdp });
    this.hooks.onLog("answer", "Answer отправлен");

    /* битрейт по качеству */
    const kbps = settings.quality === "low" ? 900 : settings.quality === "high" ? 8000 : 3500;
    for (const s of pc.getSenders()) {
      if (s.track?.kind === "video") {
        const p = s.getParameters(); p.encodings = [{ maxBitrate: kbps * 1000, maxFramerate: fps }];
        s.setParameters(p).catch(() => { /* не все браузеры/версии поддерживают */ });
      }
    }
  }

  private async flushIce() {
    const q = this.iceQ; this.iceQ = [];
    for (const c of q) { try { await this.pc?.addIceCandidate(c); } catch { /* гонка trickle */ } }
    this.hooks.onLog("ice", q.length ? \`ICE применён (\${q.length} кандидатов из очереди)\` : "ICE применён");
  }

  private bindDataChannel(dc: RTCDataChannel) {
    this.dc = dc;
    dc.onopen = () => {
      this.hooks.onState("active");
      this.hooks.onDataChannel(true);
      this.startedAt = Date.now();
      const v = this.stream?.getVideoTracks()[0]?.getSettings();
      this.dsend({ t: "screen-info", w: v?.width ?? 1920, h: v?.height ?? 1080, mon: "primary" });
      this.send({ t: "session-start", op: this.opId, meta: { w: v?.width, h: v?.height } });
      this.hooks.onLog("dc", "DataChannel открыт");
      this.hooks.onLog("start", "Сеанс удалённого доступа активен");
      this.statsTimer = window.setInterval(() => this.pushStats(), 2000);
    };
    dc.onclose = () => { this.hooks.onDataChannel(false); this.endSession("DataChannel закрыт"); };
    dc.onmessage = (e) => this.onDc(e.data);
  }

  private onDc(raw: string | ArrayBuffer) {
    if (typeof raw !== "string") return;
    const m = JSON.parse(raw);
    switch (m.t) {
      case "input": (window.most as any)?.input?.(m); break;
      case "chat": this.hooks.onChat({ from: "operator", msg: m.msg, ts: m.ts }); break;
      case "cad": (window.most as any)?.cad?.(); this.hooks.onLog("cad", "Оператор запросил Ctrl+Alt+Del"); break;
      case "sys": (window.most as any)?.sysAction?.(m.action); this.hooks.onLog("sys", \`Системное действие: \${m.action}\`); break;
      case "ping": this.dsend({ t: "pong", ts: m.ts }); break;
      case "file-meta":
        this.incoming.set(m.fid, { meta: { name: m.name, size: m.size }, parts: [], got: 0 });
        this.hooks.onFile({ name: m.name, size: m.size, got: 0, dir: "to-host" });
        break;
      case "file-chunk": {
        const f = this.incoming.get(m.fid); if (!f) return;
        f.parts[m.seq] = m.data; f.got += m.data.length;
        this.hooks.onFile({ name: f.meta.name, size: f.meta.size, got: f.got, dir: "to-host" });
        this.dsend({ t: "file-ack", fid: m.fid, seq: m.seq });
        break;
      }
      case "file-done": {
        const f = this.incoming.get(m.fid); if (!f) return;
        Promise.resolve((window.most as any)?.saveFile?.(f.meta.name, f.parts.join(""), "downloads")).then((p: string) => {
          if (p) this.hooks.onLog("file", \`Файл «\${f.meta.name}» сохранён: \${p}\`);
          this.hooks.onFile({ name: f.meta.name, size: f.meta.size, got: f.meta.size, dir: "to-host" });
        }).catch((e: any) => this.hooks.onLog("error", "Ошибка сохранения файла: " + (e?.message ?? e)));
        this.incoming.delete(m.fid);
        break;
      }
    }
  }

  private async pushStats() {
    if (!this.pc) return;
    try {
      const st = await this.pc.getStats();
      let fps = 0, kbps = 0, last: any = null;
      st.forEach((r: any) => { if (r.type === "outbound-rtp" && r.kind === "video") last = r; });
      if (last) { fps = last.framesPerSecond ?? 0; kbps = Math.round(((last.bytesSent ?? 0) * 8) / Math.max(1, (Date.now() - this.startedAt)) / 1000); }
      this.dsend({ t: "stats", fps, kbps });
    } catch { /* stats best-effort */ }
  }

  /* ── файлы: хост → оператор ── */
  async sendFileToOperator() {
    const f = await window.most.openFileDialog();
    if (!f || !this.dc) return;
    this.hooks.onFile({ name: f.name, size: f.size, got: 0, dir: "to-op" });
    const b64: string = await window.most.readFileBase64(f.path);
    const fid = Math.random().toString(36).slice(2, 10);
    this.dsend({ t: "file-meta", fid, name: f.name, size: f.size, dir: "to-op" });
    const total = Math.ceil(b64.length / CHUNK);
    for (let seq = 0; seq < total; seq++) {
      const data = b64.slice(seq * CHUNK, (seq + 1) * CHUNK);
      this.dsend({ t: "file-chunk", fid, seq, data });
      this.hooks.onFile({ name: f.name, size: f.size, got: Math.min(f.size, (seq + 1) * CHUNK * 0.75), dir: "to-op" });
      if (seq % 4 === 3) await new Promise((r) => setTimeout(r, 0)); // даём каналу дышать
    }
    this.dsend({ t: "file-done", fid, ok: true });
    this.hooks.onLog("file", \`Файл «\${f.name}» отправлен оператору\`);
  }

  /* ── запись экрана ── */
  toggleRecording(): boolean {
    if (this.rec && this.rec.state === "recording") { this.rec.stop(); return false; }
    if (!this.stream) return false;
    this.recChunks = [];
    this.rec = new MediaRecorder(this.stream, { mimeType: "video/webm" });
    this.rec.ondataavailable = (e) => e.data.size && this.recChunks.push(e.data);
    this.rec.onstop = async () => {
      const blob = new Blob(this.recChunks, { type: "video/webm" });
      const b64 = await blobToBase64(blob);
      const name = \`МОСТ-\${new Date().toISOString().replace(/[:.]/g, "-")}.webm\`;
      const p = await window.most.saveFile(name, b64, "recordings");
      this.hooks.onLog("record", \`Запись сохранена: \${p} (\${(blob.size / 1048576).toFixed(1)} МБ)\`);
    };
    this.rec.start(1000);
    this.hooks.onLog("record", "Запись экрана начата");
    return true;
  }

  chat(msg: string) {
    this.dsend({ t: "chat", from: "agent", msg, ts: Date.now() });
    this.hooks.onChat({ from: "agent", msg, ts: Date.now() });
  }

  endSession(reason: string) {
    if (this.statsTimer) { clearInterval(this.statsTimer); this.statsTimer = null; }
    if (this.sid) this.send({ t: "session-end", sid: this.sid, reason });
    this.dc?.close(); this.pc?.close();
    this.stream?.getTracks().forEach((t) => t.stop());
    this.dc = null; this.pc = null; this.stream = null; this.sid = 0;
    this.opId = ""; this.iceQ = []; // сброс состояния пары — агент снова свободен
    this.oneTimePass = genPass();
    this.hooks.onState("online");
    this.hooks.onLog("end", \`Сеанс завершён: \${reason}\`);
  }

  disconnect() {
    this.manualClose = true;
    if (this.reconnectT) { clearTimeout(this.reconnectT); this.reconnectT = null; }
    this.endSession("Агент отключается");
    this.ws?.close(); this.ws = null;
    this.hooks.onState("offline");
  }
}

function blobToBase64(b: Blob): Promise<string> {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result).split(",")[1] ?? "");
    r.onerror = rej;
    r.readAsDataURL(b);
  });
}
`,Pp=`<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>МОСТ Агент</title>
<meta http-equiv="Content-Security-Policy" content="default-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src ws: wss: http: https:;">
<style>
  :root { --bg:#0B1220; --panel:#111A2C; --line:#22304a; --txt:#E8EDF6; --mut:#8CA0BE; --amber:#F0A63C; --green:#2FD3A6; --red:#F0564A; }
  * { box-sizing:border-box; margin:0; }
  body { background:var(--bg); color:var(--txt); font:14px/1.45 "Segoe UI",system-ui,sans-serif; overflow:hidden; }
  .wrap { height:100vh; display:flex; flex-direction:column; }
  header { padding:12px 16px; border-bottom:1px solid var(--line); display:flex; align-items:center; gap:10px; }
  header b { font-size:15px; letter-spacing:.04em; }
  .chip { margin-left:auto; font-size:11px; padding:3px 10px; border-radius:99px; border:1px solid var(--line); color:var(--mut); display:flex; gap:6px; align-items:center; }
  .led { width:8px; height:8px; border-radius:50%; background:var(--mut); }
  .led.on { background:var(--green); box-shadow:0 0 8px var(--green); animation:pulse 2s infinite; }
  .led.warn { background:var(--amber); box-shadow:0 0 8px var(--amber); }
  @keyframes pulse { 50% { opacity:.55; } }
  main { flex:1; overflow:auto; padding:14px 16px; display:flex; flex-direction:column; gap:12px; }
  .card { background:var(--panel); border:1px solid var(--line); border-radius:10px; padding:12px 14px; }
  .card h3 { font-size:11px; text-transform:uppercase; letter-spacing:.12em; color:var(--mut); margin-bottom:8px; font-weight:600; }
  .idline { font-family:Consolas,monospace; font-size:30px; letter-spacing:.12em; color:var(--amber); }
  .passline { font-family:Consolas,monospace; font-size:20px; letter-spacing:.2em; margin-top:4px; }
  label { display:flex; justify-content:space-between; align-items:center; gap:10px; margin:7px 0; font-size:13px; color:var(--mut); }
  input, select { background:#0D1526; color:var(--txt); border:1px solid var(--line); border-radius:6px; padding:6px 8px; font-size:13px; width:170px; }
  input[type=checkbox] { width:auto; accent-color:var(--amber); }
  input[type=range] { width:120px; }
  .btn { background:var(--amber); color:#1a1204; border:0; border-radius:7px; padding:7px 14px; font-weight:700; cursor:pointer; font-size:13px; }
  .btn:active { transform:scale(.97); }
  .btn.ghost { background:transparent; color:var(--txt); border:1px solid var(--line); font-weight:500; }
  .btn.red { background:var(--red); color:#fff; }
  .btn.green { background:var(--green); color:#06281e; }
  .row { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
  #log, #chatbox { max-height:150px; overflow:auto; font-size:12px; font-family:Consolas,monospace; display:flex; flex-direction:column; gap:3px; }
  #log div span { color:var(--mut); margin-right:6px; }
  .msg { padding:5px 9px; border-radius:8px; max-width:85%; }
  .msg.me { align-self:flex-end; background:#25344f; }
  .msg.op { align-self:flex-start; background:#1d2a42; border:1px solid var(--line); }
  /* модалка запроса доступа: fixed, строго по центру, поверх ВСЕГО (включая скролл) */
  #modal { position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(5,9,18,.85);
           display:none; align-items:center; justify-content:center; z-index:2147483000; }
  #modal.show { display:flex; }
  .mdlg { background:var(--panel); border:1px solid var(--amber); border-radius:12px; padding:22px; width:330px; text-align:center; }
  .mdlg h2 { font-size:17px; margin-bottom:6px; }
  .mdlg p { color:var(--mut); font-size:13px; margin-bottom:14px; }
  .bar { height:4px; background:#0D1526; border-radius:2px; overflow:hidden; margin-bottom:14px; }
  .bar i { display:block; height:100%; background:var(--amber); width:100%; transition:width .3s linear; }
  footer { padding:8px 16px; border-top:1px solid var(--line); font-size:11px; color:var(--mut); display:flex; gap:12px; }
  ::-webkit-scrollbar { width:8px; } ::-webkit-scrollbar-thumb { background:#243450; border-radius:4px; }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <svg width="22" height="22" viewBox="0 0 512 512"><rect width="512" height="512" rx="96" fill="#0E1526"/><path d="M96 336 C 96 208, 416 208, 416 336" fill="none" stroke="#F0A63C" stroke-width="42" stroke-linecap="round"/><circle cx="96" cy="336" r="34" fill="#2FD3A6"/><circle cx="416" cy="336" r="34" fill="#2FD3A6"/></svg>
    <b>МОСТ Агент</b>
    <span class="chip"><i class="led" id="led"></i><span id="state">офлайн</span></span>
  </header>
  <main>
    <section class="card">
      <h3>Данные для подключения</h3>
      <div class="idline" id="id">— — —</div>
      <div class="passline" id="pass">······</div>
      <div class="row" style="margin-top:10px">
        <button class="btn ghost" id="copy">Скопировать ID+пароль</button>
        <button class="btn ghost" id="reconnect">Переподключить</button>
        <button class="btn red" id="endbtn" style="display:none">Завершить сеанс</button>
      </div>
    </section>
    <section class="card">
      <h3>Неконтролируемый доступ</h3>
      <label>Разрешить вход по постоянному паролю <input type="checkbox" id="unatt"></label>
      <label>Постоянный пароль <input type="password" id="unatt-pass" placeholder="мин. 6 символов"></label>
      <div class="row"><button class="btn" id="unatt-save">Сохранить</button><span id="unatt-note" style="font-size:12px;color:var(--mut)"></span></div>
    </section>
    <section class="card">
      <h3>Настройки</h3>
      <label>Сервер сигнализации <input id="s-broker" style="width:220px"></label>
      <label>STUN <input id="s-stun"></label>
      <label>TURN (url) <input id="s-turn"></label>
      <label>Монитор <select id="s-mon"></select></label>
      <label>FPS <input type="range" id="s-fps" min="5" max="60" step="5"><b id="s-fps-v" style="color:var(--txt)">30</b></label>
      <label>Качество <select id="s-q"><option value="low">Эконом (≈900 кбит/с)</option><option value="medium">Стандарт (≈3,5 Мбит/с)</option><option value="high">Максимум (≈8 Мбит/с)</option></select></label>
      <label>Автозапуск с ОС <input type="checkbox" id="s-auto"></label>
      <label>Сворачиваться в трей <input type="checkbox" id="s-min"></label>
      <div class="row"><button class="btn" id="s-save">Сохранить</button></div>
    </section>
    <section class="card">
      <h3>Сеанс</h3>
      <div class="row">
        <button class="btn ghost" id="rec">● Запись экрана</button>
        <button class="btn ghost" id="sendfile">Отправить файл оператору</button>
      </div>
      <div id="files" style="margin-top:8px;font-size:12px;color:var(--mut)"></div>
      <div id="chatbox" style="margin-top:8px"></div>
      <div class="row" style="margin-top:6px"><input id="chat-in" placeholder="Сообщение оператору…" style="flex:1"><button class="btn" id="chat-send">→</button></div>
    </section>
    <section class="card">
      <h3>Журнал · последние 20 событий (брокер, запросы, сеансы, файлы, ошибки)</h3>
      <div id="log"></div>
    </section>
  </main>
  <footer><span id="host">…</span><span style="margin-left:auto">МОСТ Агент v1.0.0</span></footer>
</div>

<div id="modal">
  <div class="mdlg">
    <h2>Запрос удалённого доступа</h2>
    <p id="m-who">Оператор запрашивает управление этим компьютером</p>
    <div class="bar"><i id="m-bar"></i></div>
    <div class="row" style="justify-content:center">
      <button class="btn green" id="m-yes">Принять</button>
      <button class="btn red" id="m-no">Отклонить</button>
    </div>
  </div>
</div>
<script src="../dist/ui.js"><\/script>
</body>
</html>
`,Lp=`/** МОСТ Агент — интерфейс (renderer, бандлится esbuild в dist/ui.js). */
import { AgentSession, SessionState } from "./session";

declare global { interface Window { most: any; electronDesktopCapturer: any } }
const $ = <T extends HTMLElement = any>(s: string) => document.querySelector(s) as T;
const fmtTime = (ts: number) => new Date(ts).toLocaleTimeString("ru-RU");

const logBox = $("#log");
function log(kind: string, text: string) {
  const d = document.createElement("div");
  d.innerHTML = \`<span>\${fmtTime(Date.now())}</span>\${text}\`;
  logBox.prepend(d);
  while (logBox.children.length > 20) logBox.lastChild!.remove();
}

const STATE_TXT: Record<SessionState, string> = {
  offline: "офлайн", connecting: "подключение…", reconnecting: "переподключение",
  online: "в сети", request: "входящий запрос", starting: "запуск сеанса…", active: "СЕАНС АКТИВЕН",
};

/* ── входящий запрос: модалка с таймаутом 30 с ── */
let resolvePrompt: ((v: boolean) => void) | null = null;
let countTimer: number | null = null;
function promptIncoming(d: { from: string; name: string }): Promise<boolean> {
  $("#m-who").textContent = \`Оператор «\${d.name}» (\${d.from}) запрашивает управление этим компьютером.\`;
  $("#modal").classList.add("show");
  let left = 30;
  $("#m-bar").style.width = "100%";
  countTimer = window.setInterval(() => {
    left -= 0.3;
    $("#m-bar").style.width = Math.max(0, (left / 30) * 100) + "%";
  }, 300);
  return new Promise<boolean>((res) => {
    resolvePrompt = (v) => {
      if (countTimer) clearInterval(countTimer);
      $("#modal").classList.remove("show");
      resolvePrompt = null;
      res(v);
    };
  });
}
$("#m-yes").onclick = () => resolvePrompt?.(true);
$("#m-no").onclick = () => resolvePrompt?.(false);

/* ── чат и файлы ── */
function chatMsg(from: string, msg: string) {
  const d = document.createElement("div");
  d.className = "msg " + (from === "agent" ? "me" : "op");
  d.textContent = msg;
  $("#chatbox").appendChild(d);
  $("#chatbox").scrollTop = 1e6;
}
function fileLine(p: { name: string; size: number; got: number; dir: string }) {
  const pct = Math.min(100, Math.round((p.got / Math.max(1, p.size)) * 100));
  const dirTxt = p.dir === "to-host" ? "приём" : "отправка";
  $("#files").innerHTML = \`\${dirTxt}: \${p.name} — \${pct}% \${"▮".repeat(Math.round(pct / 10))}\${"▯".repeat(10 - Math.round(pct / 10))}\`;
  if (pct >= 100) setTimeout(() => ($("#files").innerHTML = ""), 4000);
}

const session = new AgentSession({
  onState: (s, extra) => {
    $("#state").textContent = STATE_TXT[s] + (s === "reconnecting" && extra?.attempt ? \`, попытка \${extra.attempt}\` : "");
    const led = $("#led");
    led.className = "led " + (s === "active" ? "on" : s === "online" ? "on" : s === "offline" ? "" : "warn");
    $("#id").textContent = session.id ? session.id.replace(/(\\d{3})(\\d{3})(\\d{3})/, "$1 $2 $3") : "— — —";
    $("#pass").textContent = s === "offline" || s === "connecting" ? "······" : session.oneTimePass;
    $("#endbtn").style.display = s === "active" ? "" : "none";
    /* модалку запроса показывает hooks.prompt (см. ниже) — здесь только индикация состояния */
    if (s === "online") (window.most as any)?.setTrayText?.(session.id);
    void extra;
  },
  onLog: log,
  onChat: (m) => chatMsg(m.from, m.msg),
  onFile: fileLine,
  prompt: promptIncoming,
  onDataChannel: (open) => { $("#rec").classList.toggle("red", open); },
});

/* ── настройки ── */
async function boot() {
  const s = await window.most.settings.get();
  $("#s-broker").value = s.broker; $("#s-stun").value = s.stun; $("#s-turn").value = s.turnUrl;
  $("#s-fps").value = String(s.fps); $("#s-fps-v").textContent = s.fps;
  $("#s-q").value = s.quality; $("#s-auto").checked = s.autostart; $("#s-min").checked = s.startMinimized;
  $("#unatt").checked = s.unattended;
  const host = await window.most.host();
  $("#host").textContent = \`\${host.hostname} · \${host.platform}/\${host.arch} · \${host.mem} RAM\`;
  try {
    /* список мониторов — из main-процесса (monitors:list), id источника — из desktopCapturer */
    const mons: any[] = await window.most.monitors();
    const sel = $("#s-mon") as HTMLSelectElement;
    sel.innerHTML = "";
    let srcs: any[] = [];
    try { srcs = await window.electronDesktopCapturer.getSources({ types: ["screen"], thumbnailSize: { width: 64, height: 36 } }); }
    catch (e: any) { log("monitor", "desktopCapturer недоступен (" + (e?.message ?? e) + ") — беру весь экран"); }
    mons.forEach((m: any, i: number) => {
      const src = srcs.find((x: any) => String(x.display_id) === String(m.id)) ?? srcs[i];
      const o = document.createElement("option");
      o.value = src?.id ?? \`screen:\${m.id}:0\`;
      o.textContent = m.label;
      sel.appendChild(o);
    });
    if (s.monitorId) sel.value = s.monitorId;
  } catch { /* один экран по умолчанию */ }
  session.connect({ broker: s.broker, persistentId: s.persistentId });
  log("boot", \`Брокер: \${s.broker}\`);
}

const sha256hex = async (s: string) => {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
};

$("#s-save").onclick = async () => {
  const s = await window.most.settings.get();
  await window.most.settings.set({
    broker: $("#s-broker").value.trim() || s.broker, stun: $("#s-stun").value.trim(),
    turnUrl: $("#s-turn").value.trim(), fps: Number($("#s-fps").value),
    quality: $("#s-q").value, autostart: $("#s-auto").checked, startMinimized: $("#s-min").checked,
    monitorId: $("#s-mon").value || undefined,
  });
  if ($("#s-auto").checked !== s.autostart) window.most.autostart($("#s-auto").checked);
  log("settings", "Настройки сохранены (переподключение для применения брокера)");
};
$("#unatt-save").onclick = async () => {
  const on = $("#unatt").checked, pass = $("#unatt-pass").value;
  if (on && pass.length < 6) { $("#unatt-note").textContent = "Пароль короче 6 символов"; return; }
  await window.most.settings.set({ unattended: on, passHash: on ? await sha256hex(pass) : "" });
  $("#unatt-note").textContent = on ? "Включено: пароль хранится только в виде хэша" : "Выключено";
  log("unattended", on ? "Неконтролируемый доступ включён" : "Неконтролируемый доступ выключен");
};
$("#s-fps").addEventListener("input", () => ($("#s-fps-v").textContent = $("#s-fps").value));
$("#copy").onclick = () => {
  navigator.clipboard?.writeText(\`ID: \${session.id}\\nПароль: \${session.oneTimePass}\`);
  log("ui", "ID и пароль скопированы в буфер");
};
$("#reconnect").onclick = async () => { const s = await window.most.settings.get(); session.connect({ broker: s.broker, persistentId: s.persistentId }); };
$("#endbtn").onclick = () => session.endSession("Завершено на хосте");
$("#rec").onclick = () => { const on = session.toggleRecording(); $("#rec").textContent = on ? "■ Стоп запись" : "● Запись экрана"; };
$("#sendfile").onclick = () => session.sendFileToOperator();
$("#chat-send").onclick = () => {
  const v = $("#chat-in").value.trim();
  if (v) { session.chat(v); $("#chat-in").value = ""; }
};
$("#chat-in").addEventListener("keydown", (e: any) => { if (e.key === "Enter") $("#chat-send").click(); });

boot();

export {}; // файл — модуль (declare global для window.most требует модульности)
`,Mp=`# МОСТ Агент — сборка .exe-инсталлятора (NSIS) и portable-версии.
# Команда: npm run dist  (в каталоге apps/agent)
appId: ru.most.agent
productName: "МОСТ Агент"
directories:
  output: release
  buildResources: build
files:
  - dist/**/*
  - src/ui.html
  - package.json
asar: true
win:
  target:
    - target: nsis
      arch: [x64]
    - target: portable
      arch: [x64]
  icon: build/icon.png
  artifactName: "МОСТ-Агент-\${version}-\${target}.\${ext}"
nsis:
  oneClick: false
  allowToChangeInstallationDirectory: true
  createDesktopShortcut: true
  createStartMenuShortcut: true
  shortcutName: "МОСТ Агент"
portable:
  artifactName: "МОСТ-Агент-\${version}-portable.\${ext}"
`,Ap=`{
  "name": "@most/operator",
  "version": "1.0.0",
  "private": true,
  "description": "МОСТ Клиент-оператор (React + TypeScript). Реализация живёт в корневом Vite-проекте монорепозитория — эта обёртка запускает её из каталога apps/operator.",
  "scripts": {
    "dev": "vite ../.. --port 3000",
    "build": "vite build ../.. --outDir apps/operator/dist",
    "preview": "vite preview ../.."
  }
}
`,Op=`/**
 * МОСТ · Админ-панель (отдельное приложение, React + Vite).
 * Обзор с графиками, пользователи (поиск/блокировка), сеансы, политики.
 * Работает против REST сервера связи (/api/*); без сервера — офлайн демо-данные.
 * Вход: admin / most-2026.
 */
import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

const CSS = \`
:root{--bg:#0B1220;--panel:#111A2C;--panel2:#0E1728;--line:#22304a;--txt:#E8EDF6;--mut:#8CA0BE;--amber:#F0A63C;--green:#2FD3A6;--red:#F0564A}
*{box-sizing:border-box;margin:0}body{background:var(--bg);color:var(--txt);font:14px/1.5 "Segoe UI",system-ui,sans-serif}
.app{max-width:1180px;margin:0 auto;padding:22px 20px 60px}
header{display:flex;align-items:center;gap:12px;margin-bottom:18px}
header h1{font-size:20px;letter-spacing:.04em}
.badge{font-size:11px;padding:3px 10px;border-radius:99px;border:1px solid var(--line);color:var(--mut)}
.badge.live{color:var(--green);border-color:var(--green)}
.tabs{display:flex;gap:6px;margin:16px 0}
.tab{background:none;border:1px solid var(--line);color:var(--mut);padding:7px 16px;border-radius:8px;cursor:pointer;font-size:13px}
.tab.on{background:var(--amber);color:#1a1204;border-color:var(--amber);font-weight:700}
.grid{display:grid;gap:12px}.c4{grid-template-columns:repeat(4,1fr)}.c2{grid-template-columns:2fr 1fr}
.card{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:14px 16px}
.card h3{font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:var(--mut);margin-bottom:10px}
.stat b{font-size:26px;display:block;font-family:Consolas,monospace;color:var(--amber)}
.stat span{font-size:12px;color:var(--mut)}
table{width:100%;border-collapse:collapse;font-size:13px}
th{text-align:left;color:var(--mut);font-weight:600;padding:7px 8px;border-bottom:1px solid var(--line);font-size:11px;text-transform:uppercase;letter-spacing:.08em}
td{padding:8px;border-bottom:1px solid #1a2740}
tr:hover td{background:#141f36}
input,select{background:#0D1526;color:var(--txt);border:1px solid var(--line);border-radius:6px;padding:7px 9px;font-size:13px}
.btn{background:var(--amber);border:0;color:#1a1204;border-radius:7px;padding:7px 14px;font-weight:700;cursor:pointer}
.btn.ghost{background:none;color:var(--txt);border:1px solid var(--line);font-weight:500}
.btn.red{background:var(--red);color:#fff}.btn.gr{background:var(--green);color:#06281e}
.login{max-width:360px;margin:12vh auto;background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:26px}
.login h1{font-size:22px;margin-bottom:4px}.login p{color:var(--mut);font-size:13px;margin-bottom:16px}
.login input{width:100%;margin-bottom:10px}
.dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px}
.dot.on{background:var(--green);box-shadow:0 0 6px var(--green)}.dot.off{background:#54617d}
.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.mut{color:var(--mut);font-size:12px}
label.pol{display:flex;justify-content:space-between;gap:14px;padding:9px 0;border-bottom:1px solid #1a2740;font-size:13px}
svg text{font-family:Consolas,monospace;font-size:10px;fill:var(--mut)}
@media(max-width:900px){.c4,.c2{grid-template-columns:1fr}}
\`;

type Overview = {
  online_agents: number; online_operators: number; sessions_today: number; minutes_today: number;
  sessions_total: number; agents_total: number; series: { d: string; sessions: number; minutes: number }[];
};
type Agent = { uid: string; name: string; os: string; last_seen: number; blocked: number };
type User = { id: number; login: string; role: string; blocked: number; created: number };
type Session = { id: number; agent_uid: string; operator: string; started: number; ended: number | null; duration: number | null; status: string };

/* детерминированные демо-данные (офлайн, без сервера) */
function demo(): { ov: Overview; agents: Agent[]; users: User[]; sessions: Session[] } {
  const series = Array.from({ length: 14 }, (_, i) => {
    const v = Math.round(6 + 5 * Math.sin(i / 2.1) + ((i * 7) % 5));
    return { d: new Date(Date.now() - (13 - i) * 864e5).toISOString().slice(5, 10), sessions: v, minutes: v * (9 + (i % 6)) };
  });
  const agents: Agent[] = [
    { uid: "481516234", name: "Бухгалтерия-03", os: "Windows 11", last_seen: Date.now() - 12e4, blocked: 0 },
    { uid: "271828182", name: "Касса-01", os: "Windows 10", last_seen: Date.now() - 36e5, blocked: 0 },
    { uid: "314159265", name: "Склад-Терминал", os: "Windows 10", last_seen: Date.now() - 86e6, blocked: 0 },
    { uid: "141421356", name: "ДИТ-Стенд", os: "Windows 11", last_seen: Date.now() - 2 * 864e5, blocked: 1 },
  ];
  const users: User[] = [
    { id: 1, login: "admin", role: "admin", blocked: 0, created: Date.now() - 90 * 864e5 },
    { id: 2, login: "support-1", role: "operator", blocked: 0, created: Date.now() - 40 * 864e5 },
    { id: 3, login: "support-2", role: "operator", blocked: 0, created: Date.now() - 12 * 864e5 },
    { id: 4, login: "guest-audit", role: "operator", blocked: 1, created: Date.now() - 3 * 864e5 },
  ];
  const sessions: Session[] = Array.from({ length: 9 }, (_, i) => ({
    id: 100 + i, agent_uid: agents[i % 4].uid, operator: "op-" + (i % 2 ? "a1b2c3" : "d4e5f6"),
    started: Date.now() - i * 7e6, ended: Date.now() - i * 7e6 + (400 + i * 130) * 1000,
    duration: 400 + i * 130, status: "closed",
  }));
  sessions[0] = { ...sessions[0], ended: null, duration: null, status: "active" };
  return {
    ov: {
      online_agents: 2, online_operators: 1, sessions_today: series[13].sessions,
      minutes_today: series[13].minutes, sessions_total: 128, agents_total: agents.length, series,
    },
    agents, users, sessions,
  };
}

const fmt = (ts: number | null) => (ts ? new Date(ts).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "—");
const dur = (s: number | null) => (s == null ? "—" : \`\${Math.floor(s / 60)} мин \${s % 60} с\`);

function LineChart({ data }: { data: Overview["series"] }) {
  const W = 560, H = 150, P = 24;
  const max = Math.max(1, ...data.map((d) => d.sessions));
  const pts = data.map((d, i) => [P + (i * (W - 2 * P)) / (data.length - 1), H - P - (d.sessions / max) * (H - 2 * P)]);
  const path = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const len = 1400;
  return (
    <svg viewBox={\`0 0 \${W} \${H}\`} style={{ width: "100%" }}>
      {[0.25, 0.5, 0.75].map((f) => <line key={f} x1={P} x2={W - P} y1={H - P - f * (H - 2 * P)} y2={H - P - f * (H - 2 * P)} stroke="#1c2a45" />)}
      <path d={path + \` L \${W - P} \${H - P} L \${P} \${H - P} Z\`} fill="rgba(240,166,60,.09)" />
      <path d={path} fill="none" stroke="#F0A63C" strokeWidth="2.5" strokeLinecap="round"
        strokeDasharray={len} strokeDashoffset={len} style={{ animation: "dash 1.2s ease forwards" }} />
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3" fill="#0B1220" stroke="#F0A63C" strokeWidth="1.6" />)}
      {data.map((d, i) => (i % 2 === 0 ? <text key={i} x={pts[i][0]} y={H - 6} textAnchor="middle">{d.d}</text> : null))}
      <style>{\`@keyframes dash{to{stroke-dashoffset:0}}\`}</style>
    </svg>
  );
}

function App() {
  const [auth, setAuth] = useState<string | null>(() => localStorage.getItem("most-admin-token"));
  const [login, setLogin] = useState(""); const [pass, setPass] = useState(""); const [err, setErr] = useState("");
  const [api, setApi] = useState(() => localStorage.getItem("most-admin-api") ?? "http://localhost:8787");
  const [live, setLive] = useState(false);
  const [tab, setTab] = useState<"ov" | "users" | "sessions" | "pol">("ov");
  const [data, setData] = useState(demo);
  const [q, setQ] = useState("");
  const [pol, setPol] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState("");

  const D = useMemo(() => data, [data]);

  const refresh = async (token: string, baseUrl: string, isLive: boolean) => {
    if (!isLive) { setData(demo()); setPol(JSON.parse(localStorage.getItem("most-admin-pol") || "null") ?? { require_accept: "1", unattended_allowed: "1", max_session_min: "480", record_by_default: "0", file_transfer: "1", chat: "1", ip_whitelist: "" }); return; }
    const H = { Authorization: "Bearer " + token };
    try {
      const [ov, ag, us, se, po] = await Promise.all([
        fetch(baseUrl + "/api/stats/overview", { headers: H }).then((r) => r.json()),
        fetch(baseUrl + "/api/agents", { headers: H }).then((r) => r.json()),
        fetch(baseUrl + "/api/users", { headers: H }).then((r) => r.json()),
        fetch(baseUrl + "/api/sessions", { headers: H }).then((r) => r.json()),
        fetch(baseUrl + "/api/policies", { headers: H }).then((r) => r.json()),
      ]);
      setData({ ov, agents: ag, users: us, sessions: se });
      setPol(po);
    } catch { setLive(false); }
  };

  const tryLive = async (token: string, baseUrl: string) => {
    try {
      const c = new AbortController(); const t = setTimeout(() => c.abort(), 1500);
      const r = await fetch(baseUrl + "/api/health", { signal: c.signal }); clearTimeout(t);
      if (r.ok) { setLive(true); refresh(token, baseUrl, true); return true; }
    } catch { /* сервер недоступен — остаёмся в демо */ }
    setLive(false); refresh(token, baseUrl, false); return false;
  };

  const submit = async () => {
    setErr("");
    localStorage.setItem("most-admin-api", api);
    try {
      const r = await fetch(api + "/api/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, pass }),
      });
      if (!r.ok) throw new Error();
      const j = await r.json();
      localStorage.setItem("most-admin-token", j.token);
      setAuth(j.token); setLive(true); refresh(j.token, api, true);
      return;
    } catch { /* офлайн-проверка */ }
    if (login === "admin" && pass === "most-2026") {
      const tok = "offline-" + Date.now();
      localStorage.setItem("most-admin-token", tok);
      setAuth(tok); tryLive(tok, api);
    } else setErr("Неверный логин или пароль");
  };

  useEffect(() => { if (auth) tryLive(auth, api); /* eslint-disable-next-line */ }, []);

  const block = async (kind: "agents" | "users", id: string | number, blocked: boolean) => {
    if (live && auth) {
      await fetch(api + \`/api/\${kind}/block\`, {
        method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + auth },
        body: JSON.stringify(kind === "agents" ? { uid: id, blocked } : { id, blocked }),
      }).catch(() => {});
    }
    setData((d) => kind === "agents"
      ? { ...d, agents: d.agents.map((a) => (a.uid === id ? { ...a, blocked: blocked ? 1 : 0 } : a)) }
      : { ...d, users: d.users.map((u) => (u.id === id ? { ...u, blocked: blocked ? 1 : 0 } : u)) });
  };

  const savePol = async () => {
    if (live && auth) await fetch(api + "/api/policies", { method: "PUT", headers: { "Content-Type": "application/json", Authorization: "Bearer " + auth }, body: JSON.stringify(pol) }).catch(() => {});
    else localStorage.setItem("most-admin-pol", JSON.stringify(pol));
    setSaved("Политики сохранены · " + new Date().toLocaleTimeString("ru-RU"));
    setTimeout(() => setSaved(""), 2500);
  };

  if (!auth) {
    return (
      <div className="login">
        <h1>МОСТ · Админ</h1>
        <p>Панель управления платформой удалённого доступа</p>
        <input placeholder="Сервер API (http://host:8787)" value={api} onChange={(e) => setApi(e.target.value)} />
        <input placeholder="Логин" value={login} onChange={(e) => setLogin(e.target.value)} />
        <input type="password" placeholder="Пароль" value={pass} onChange={(e) => setPass(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()} />
        {err && <p style={{ color: "var(--red)" }}>{err}</p>}
        <button className="btn" style={{ width: "100%" }} onClick={submit}>Войти</button>
        <p className="mut" style={{ marginTop: 12 }}>Без сервера действует офлайн-вход: admin / most-2026 (демо-данные)</p>
      </div>
    );
  }

  const agQ = D.agents.filter((a) => (a.uid + a.name).toLowerCase().includes(q.toLowerCase()));
  const usQ = D.users.filter((u) => u.login.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="app">
      <header>
        <svg width="26" height="26" viewBox="0 0 512 512"><rect width="512" height="512" rx="96" fill="#0E1526" /><path d="M96 336 C 96 208, 416 208, 416 336" fill="none" stroke="#F0A63C" strokeWidth="42" strokeLinecap="round" /><circle cx="96" cy="336" r="34" fill="#2FD3A6" /><circle cx="416" cy="336" r="34" fill="#2FD3A6" /></svg>
        <h1>МОСТ · Админ-панель</h1>
        <span className={"badge" + (live ? " live" : "")}>{live ? "LIVE · " + api : "ОФЛАЙН · демо-данные"}</span>
        <span style={{ marginLeft: "auto" }} className="row">
          <button className="btn ghost" onClick={() => tryLive(auth, api)}>Проверить сервер</button>
          <button className="btn ghost" onClick={() => refresh(auth, api, live)}>Обновить</button>
          <button className="btn ghost" onClick={() => { localStorage.removeItem("most-admin-token"); setAuth(null); }}>Выйти</button>
        </span>
      </header>

      <div className="tabs">
        {([["ov", "Обзор"], ["users", "Пользователи и агенты"], ["sessions", "Сеансы"], ["pol", "Политики"]] as const).map(([k, t]) => (
          <button key={k} className={"tab" + (tab === k ? " on" : "")} onClick={() => setTab(k)}>{t}</button>
        ))}
      </div>

      {tab === "ov" && (
        <>
          <div className="grid c4">
            <div className="card stat"><b>{D.ov.online_agents}</b><span><i className="dot on" />агентов в сети</span></div>
            <div className="card stat"><b>{D.ov.sessions_today}</b><span>сеансов сегодня</span></div>
            <div className="card stat"><b>{D.ov.minutes_today}</b><span>минут доступа сегодня</span></div>
            <div className="card stat"><b>{D.ov.sessions_total}</b><span>сеансов всего · агентов {D.ov.agents_total}</span></div>
          </div>
          <div className="grid c2" style={{ marginTop: 12 }}>
            <div className="card"><h3>Сеансы за 14 дней</h3><LineChart data={D.ov.series} /></div>
            <div className="card"><h3>Минуты по дням</h3>
              <svg viewBox="0 0 300 150" style={{ width: "100%" }}>
                {D.ov.series.map((d, i) => {
                  const max = Math.max(1, ...D.ov.series.map((x) => x.minutes));
                  const h = (d.minutes / max) * 110;
                  return <rect key={i} x={12 + i * 20.4} y={130 - h} width="13" height={h} rx="2" fill={i === 13 ? "#F0A63C" : "#2b3d61"} />;
                })}
                <text x="12" y="146">−14д</text><text x="268" y="146">сегодня</text>
              </svg>
            </div>
          </div>
        </>
      )}

      {(tab === "users") && (
        <div className="card">
          <div className="row" style={{ marginBottom: 10 }}>
            <h3 style={{ margin: 0 }}>Агенты и пользователи</h3>
            <input style={{ marginLeft: "auto" }} placeholder="Поиск по ID / имени / логину…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <h3>Агенты-хосты</h3>
          <table>
            <thead><tr><th>ID</th><th>Имя</th><th>ОС</th><th>Последний вход</th><th>Статус</th><th></th></tr></thead>
            <tbody>
              {agQ.map((a) => (
                <tr key={a.uid}>
                  <td style={{ fontFamily: "Consolas,monospace", color: "var(--amber)" }}>{a.uid}</td>
                  <td>{a.name}</td><td>{a.os}</td><td>{fmt(a.last_seen)}</td>
                  <td>{a.blocked ? <span style={{ color: "var(--red)" }}>заблокирован</span> : <><i className="dot on" />активен</>}</td>
                  <td><button className={"btn " + (a.blocked ? "gr" : "red")} onClick={() => block("agents", a.uid, !a.blocked)}>{a.blocked ? "Разблокировать" : "Блок"}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3 style={{ marginTop: 16 }}>Пользователи (операторы)</h3>
          <table>
            <thead><tr><th>ID</th><th>Логин</th><th>Роль</th><th>Создан</th><th>Статус</th><th></th></tr></thead>
            <tbody>
              {usQ.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td><td>{u.login}</td><td>{u.role}</td><td>{fmt(u.created)}</td>
                  <td>{u.blocked ? <span style={{ color: "var(--red)" }}>заблокирован</span> : <><i className="dot on" />активен</>}</td>
                  <td>{u.login !== "admin" && <button className={"btn " + (u.blocked ? "gr" : "red")} onClick={() => block("users", u.id, !u.blocked)}>{u.blocked ? "Разблокировать" : "Блок"}</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "sessions" && (
        <div className="card">
          <h3>Журнал сеансов</h3>
          <table>
            <thead><tr><th>#</th><th>Агент</th><th>Оператор</th><th>Начало</th><th>Окончание</th><th>Длительность</th><th>Статус</th></tr></thead>
            <tbody>
              {D.sessions.map((s) => (
                <tr key={s.id}>
                  <td style={{ fontFamily: "Consolas,monospace" }}>{s.id}</td>
                  <td style={{ fontFamily: "Consolas,monospace", color: "var(--amber)" }}>{s.agent_uid}</td>
                  <td>{s.operator}</td><td>{fmt(s.started)}</td><td>{fmt(s.ended)}</td><td>{dur(s.duration)}</td>
                  <td>{s.status === "active" ? <span style={{ color: "var(--green)" }}>● активен</span> : "закрыт"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "pol" && (
        <div className="card" style={{ maxWidth: 640 }}>
          <h3>Политики платформы {saved && <span style={{ color: "var(--green)", textTransform: "none", letterSpacing: 0 }}>— {saved}</span>}</h3>
          {([
            ["require_accept", "Требовать подтверждение на хосте (иначе только неконтролируемый доступ)"],
            ["unattended_allowed", "Разрешить неконтролируемый доступ по постоянному паролю"],
            ["file_transfer", "Разрешить передачу файлов"],
            ["chat", "Разрешить чат в сеансе"],
            ["record_by_default", "Включать запись экрана по умолчанию"],
          ] as const).map(([k, label]) => (
            <label key={k} className="pol">{label}
              <input type="checkbox" checked={pol[k] === "1"} onChange={(e) => setPol({ ...pol, [k]: e.target.checked ? "1" : "0" })} />
            </label>
          ))}
          <label className="pol">Максимальная длительность сеанса, мин
            <input style={{ width: 90 }} value={pol.max_session_min ?? ""} onChange={(e) => setPol({ ...pol, max_session_min: e.target.value })} />
          </label>
          <label className="pol" style={{ alignItems: "flex-start", flexDirection: "column", gap: 6 }}>Белый список IP (по одному в строке, пусто = все)
            <textarea style={{ width: "100%", minHeight: 70, background: "#0D1526", color: "var(--txt)", border: "1px solid var(--line)", borderRadius: 6, padding: 8 }}
              value={pol.ip_whitelist ?? ""} onChange={(e) => setPol({ ...pol, ip_whitelist: e.target.value })} />
          </label>
          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn" onClick={savePol}>Сохранить политики</button>
            <span className="mut">{live ? "будет отправлено PUT /api/policies" : "офлайн: хранится в localStorage"}</span>
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<><style>{CSS}</style><App /></>);
`,zp=`{
  "name": "@most/admin",
  "version": "1.0.0",
  "private": true,
  "description": "МОСТ Админ-панель: обзор с графиками, пользователи (поиск/блокировка), сеансы, политики. React + Vite.",
  "type": "module",
  "scripts": {
    "dev": "vite --port 3001",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "^5.7.2",
    "vite": "^6.3.5"
  }
}
`,Up=`<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>МОСТ — удалённый доступ к компьютерам | Официальный сайт</title>
<meta name="description" content="МОСТ — российская платформа удалённого доступа: живой экран, управление мышью и клавиатурой, файлы, чат, запись сеансов. WebRTC end-to-end, свой сервер.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700;900&family=Manrope:wght@400;600;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<nav class="nav">
  <a class="brand" href="#top">
    <svg width="26" height="26" viewBox="0 0 512 512"><rect width="512" height="512" rx="96" fill="#0E1526"/><path d="M96 336 C 96 208, 416 208, 416 336" fill="none" stroke="#F0A63C" stroke-width="42" stroke-linecap="round"/><circle cx="96" cy="336" r="34" fill="#2FD3A6"/><circle cx="416" cy="336" r="34" fill="#2FD3A6"/></svg>
    МОСТ
  </a>
  <div class="links">
    <a href="#features">Возможности</a><a href="#security">Безопасность</a>
    <a href="#how">Как работает</a><a href="#pricing">Тарифы</a><a href="#faq">Вопросы</a>
  </div>
  <a class="btn btn-amber" href="#download">Скачать агент</a>
</nav>

<header class="hero" id="top">
  <div class="hero-copy">
    <p class="eyebrow">// платформа удалённого доступа · v1.0</p>
    <h1>Ваш компьютер —<br><em>на расстоянии взгляда</em></h1>
    <p class="lead">МОСТ соединяет машины напрямую по WebRTC: оператор в браузере видит живой экран,
      управляет мышью и клавиатурой, передаёт файлы и пишет в чат. Без сторонних облаков —
      сервер знакомит пиров и ведёт журнал, трафик идёт end-to-end.</p>
    <div class="cta">
      <a class="btn btn-amber" href="#download">Скачать агент для Windows</a>
      <a class="btn btn-ghost" href="#how">Как это работает</a>
    </div>
    <ul class="ticks">
      <li>9-значный ID и одноразовый пароль</li>
      <li>Захват всех мониторов, 5–60 FPS</li>
      <li>Ctrl+Alt+Del и системные действия</li>
    </ul>
  </div>
  <div class="hero-demo">
    <div class="win">
      <div class="win-bar"><i></i><i></i><i></i><span>сеанс · агент 481 516 234</span><b class="rec">● REC 00:42</b></div>
      <div class="screen" id="screen">
        <div class="desk-icon" style="left:8%;top:10%">🖥<span>Этот ПК</span></div>
        <div class="desk-icon" style="left:8%;top:32%">📁<span>Отчёты</span></div>
        <div class="desk-icon" style="left:8%;top:54%">📊<span>Q3.xlsx</span></div>
        <div class="notepad">
          <div class="np-bar">Блокнот — сводка</div>
          <pre id="typed"></pre>
        </div>
        <div class="cursor" id="cur">➤</div>
        <div class="taskbar"><b class="start">⊞</b><span class="tb-app on">Блокнот</span><span class="tb-app">Проводник</span><span class="clock" id="clock">--:--</span></div>
      </div>
      <div class="win-meta">
        <span class="led-g"></span> WebRTC · DTLS-SRTP
        <span id="fps">30 FPS</span><span id="kbps">2,4 Мбит/с</span><span>RTT 12 мс</span>
      </div>
    </div>
    <p class="cap">Живой сеанс: курсор оператора печатает на удалённой машине</p>
  </div>
</header>

<section id="features" class="sec">
  <h2 class="h2">Что умеет МОСТ</h2>
  <div class="feat">
    <article class="f f-wide">
      <h3>Живой экран и полное управление</h3>
      <p>Захват всех мониторов через desktopCapturer, инъекция мыши и клавиатуры напрямую в Windows
        (Win32 SendInput). Координаты нормируются под любое разрешение хоста — курсор оператора
        попадает точно в цель.</p>
      <div class="kbd"><kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Del</kbd> — доставляется на хост · <kbd>Win</kbd> · <kbd>Alt+Tab</kbd></div>
    </article>
    <article class="f"><h3>Файлы в обе стороны</h3><p>Передача кусками по DataChannel с прогрессом и подтверждениями. Принятые файлы агент складывает в «Загрузки/МОСТ».</p></article>
    <article class="f"><h3>Чат и запись</h3><p>Чат внутри сеанса; запись экрана в webm одной кнопкой — у оператора и на хосте.</p></article>
    <article class="f"><h3>Неконтролируемый доступ</h3><p>Постоянный пароль (хранится хэшем), автозапуск с ОС, работа в трее. Идеально для серверов и касс.</p></article>
    <article class="f f-wide">
      <h3>Журнал и админ-панель</h3>
      <p>Каждый сеанс фиксируется с обеих сторон: кто, к кому, когда и сколько. Админ видит графики,
        блокирует агентов и пользователей, настраивает политики: подтверждение на хосте, лимиты,
        белый список IP.</p>
    </article>
  </div>
</section>

<section id="security" class="sec sec-dark">
  <h2 class="h2">Безопасность — по умолчанию</h2>
  <div class="sec-grid">
    <div class="s-item"><b>01</b><h4>End-to-end трафик</h4><p>Видео, ввод и файлы идут peer-to-peer по WebRTC/DTLS-SRTP. Сервер не видит содержимое — только факт соединения.</p></div>
    <div class="s-item"><b>02</b><h4>Явное согласие</h4><p>Доступ — после «Принять» на экране хоста (таймаут 30 с) либо по включённому неконтролируемому паролю.</p></div>
    <div class="s-item"><b>03</b><h4>Пароли — только хэши</h4><p>Одноразовый пароль перегенерируется после сеанса, постоянный хранится как SHA-256 с солью.</p></div>
    <div class="s-item"><b>04</b><h4>Свой сервер</h4><p>Сигнализация разворачивается в вашем контуре (docker-compose + coturn). WSS — через nginx.</p></div>
    <div class="s-item"><b>05</b><h4>Полный аудит</h4><p>Журнал сеансов и событий в SQLite, политики и блокировки — из админ-панели.</p></div>
    <div class="s-item"><b>06</b><h4>Без чужих облаков</h4><p>Работает полностью офлайн в LAN: свой брокер, свой TURN, ноль внешних зависимостей.</p></div>
  </div>
</section>

<section id="how" class="sec">
  <h2 class="h2">Три шага до сеанса</h2>
  <div class="steps">
    <div class="step"><span>1</span><h4>Установите агент на ПК-1</h4><p>EXE-инсталлятор или portable. Агент живёт в трее и показывает ID (9 цифр) и одноразовый пароль.</p></div>
    <div class="arrow">⟶</div>
    <div class="step"><span>2</span><h4>Откройте пульт на ПК-2</h4><p>Браузерный клиент: ввести ID и пароль, нажать «Подключиться». Никакой установки.</p></div>
    <div class="arrow">⟶</div>
    <div class="step"><span>3</span><h4>Примите запрос — и работайте</h4><p>На хосте всплывает «Принять/Отклонить». Дальше — живой экран, мышь, клавиатура, файлы, чат.</p></div>
  </div>
</section>

<section id="pricing" class="sec sec-dark">
  <h2 class="h2">Тарифы</h2>
  <div class="plans">
    <div class="plan"><h4>Личный</h4><div class="price">0 ₽</div><ul><li>1 агент, 1 оператор</li><li>Все функции сеанса</li><li>Свой сервер (self-host)</li></ul><a class="btn btn-ghost" href="#download">Скачать</a></div>
    <div class="plan hot"><span class="tag">выбор команд</span><h4>Команда</h4><div class="price">990 ₽<small>/мес</small></div><ul><li>До 20 агентов</li><li>Админ-панель и политики</li><li>Журнал и запись сеансов</li><li>Поддержка в течение дня</li></ul><a class="btn btn-amber" href="#download">Начать</a></div>
    <div class="plan tall"><h4>Предприятие</h4><div class="price">по запросу</div><ul><li>Агенты без ограничений</li><li>SSO и белый список IP</li><li>Развёртывание в контуре</li><li>SLA 99,9 и аудит-экспорт</li></ul><a class="btn btn-ghost" href="mailto:sales@most.example">Обсудить</a></div>
  </div>
</section>

<section id="download" class="sec">
  <h2 class="h2">Скачать агент</h2>
  <div class="dl">
    <div class="dl-card">
      <b>МОСТ Агент 1.0.0 · Windows x64</b>
      <div class="dl-row"><span>Инсталлятор (NSIS)</span><code>МОСТ-Агент-1.0.0-setup.exe</code><a class="btn btn-amber" href="#" onclick="alert('Соберите: cd apps/agent && npm run dist');return false;">Скачать .exe</a></div>
      <div class="dl-row"><span>Portable (без установки)</span><code>МОСТ-Агент-1.0.0-portable.exe</code><a class="btn btn-ghost" href="#" onclick="alert('Соберите: cd apps/agent && npm run dist');return false;">Скачать</a></div>
      <p class="mut">Требования: Windows 10/11 x64, 120 МБ места. Без dev-окружения на машине.</p>
    </div>
    <div class="dl-card">
      <b>Сервер связи + TURN (docker)</b>
      <pre class="code">git clone most && cd most/deploy
docker compose up -d --build
# signal :8787 · turn :3478 · web :8080</pre>
      <p class="mut">Оператор открывается по адресу <code>http://ваш-хост:8080/</code></p>
    </div>
  </div>
</section>

<section id="faq" class="sec sec-dark">
  <h2 class="h2">Вопросы и ответы</h2>
  <div class="faq">
    <details><summary>Это «демо в браузере» или настоящий доступ?</summary><p>Настоящий. Агент — нативное Electron-приложение: захватывает экран ОС и инъектирует ввод через Win32 SendInput. Браузер — только клиент оператора; видео идёт WebRTC peer-to-peer. Демо-хост есть лишь для проверки UI без второй машины.</p></details>
    <details><summary>Нужен ли статический IP?</summary><p>Нет. STUN/TURN (coturn из комплекта) проходит NAT. В одной LAN всё работает вообще без TURN.</p></details>
    <details><summary>Как подключиться, когда за компьютером никого нет?</summary><p>Включите неконтролируемый доступ в агенте и задайте постоянный пароль — подключение пройдёт без «Принять».</p></details>
    <details><summary>Работает ли Ctrl+Alt+Del?</summary><p>Да, в типовых конфигурациях Windows. В доменах с жёсткими политиками требуется запуск агента службой (SAS) — точка расширения предусмотрена.</p></details>
    <details><summary>Можно ли полностью офлайн?</summary><p>Да: поднимите сервер и coturn из docker-compose в своей сети — внешних соединений не будет вовсе.</p></details>
  </div>
</section>

<footer class="foot">
  <div>© 2026 МОСТ · платформа удалённого доступа</div>
  <div class="mut">Сделано на WebRTC · Win32 SendInput · Node + SQLite</div>
</footer>
<script src="script.js"><\/script>
</body>
</html>
`,Fp=`:root { --bg:#0B1220; --bg2:#0E1728; --panel:#111A2C; --line:#22304a; --txt:#E8EDF6; --mut:#8CA0BE; --amber:#F0A63C; --green:#2FD3A6; --red:#F0564A; }
* { box-sizing:border-box; margin:0; }
html { scroll-behavior:smooth; }
body { background:var(--bg); color:var(--txt); font:16px/1.6 "Manrope",system-ui,sans-serif;
  background-image:radial-gradient(1000px 500px at 85% -10%, rgba(240,166,60,.07), transparent 60%),
                   radial-gradient(800px 500px at -10% 40%, rgba(47,211,166,.05), transparent 60%); }
h1,h2,h3,h4,.brand,.price { font-family:"Unbounded",sans-serif; }
code,pre,.win-meta,.kbd,kbd { font-family:"JetBrains Mono",monospace; }

.nav { display:flex; align-items:center; gap:26px; padding:16px 5vw; position:sticky; top:0; z-index:50;
  background:rgba(11,18,32,.85); backdrop-filter:blur(10px); border-bottom:1px solid var(--line); }
.brand { display:flex; align-items:center; gap:10px; font-weight:900; font-size:20px; color:var(--txt); text-decoration:none; letter-spacing:.06em; }
.links { display:flex; gap:22px; margin-left:auto; }
.links a { color:var(--mut); text-decoration:none; font-size:14px; font-weight:600; transition:color .2s; }
.links a:hover { color:var(--amber); }

.btn { display:inline-block; padding:11px 22px; border-radius:9px; font-weight:800; font-size:14px; text-decoration:none; cursor:pointer; border:1px solid transparent; transition:transform .15s, box-shadow .2s; }
.btn:active { transform:scale(.96); }
.btn-amber { background:var(--amber); color:#1a1204; box-shadow:0 6px 24px rgba(240,166,60,.25); }
.btn-amber:hover { box-shadow:0 8px 32px rgba(240,166,60,.4); transform:translateY(-1px); }
.btn-ghost { border-color:var(--line); color:var(--txt); }
.btn-ghost:hover { border-color:var(--amber); color:var(--amber); }

.hero { display:grid; grid-template-columns:1.05fr .95fr; gap:48px; align-items:center; padding:72px 5vw 60px; max-width:1280px; margin:0 auto; }
.eyebrow { font-family:"JetBrains Mono",monospace; color:var(--green); font-size:13px; letter-spacing:.08em; margin-bottom:16px; }
.hero h1 { font-size:clamp(32px,4.4vw,56px); line-height:1.08; font-weight:900; letter-spacing:-.01em; }
.hero h1 em { font-style:normal; color:var(--amber); }
.lead { color:var(--mut); font-size:17px; margin:20px 0 26px; max-width:52ch; }
.cta { display:flex; gap:12px; flex-wrap:wrap; }
.ticks { list-style:none; display:flex; gap:18px; flex-wrap:wrap; margin-top:26px; padding:0; }
.ticks li { font-size:13px; color:var(--mut); }
.ticks li::before { content:"✓"; color:var(--green); font-weight:800; margin-right:7px; }

.win { background:#0A0F1C; border:1px solid var(--line); border-radius:12px; overflow:hidden; box-shadow:0 30px 80px rgba(0,0,0,.5), 0 0 0 1px rgba(240,166,60,.12); }
.win-bar { display:flex; align-items:center; gap:7px; padding:9px 13px; background:#101a2e; border-bottom:1px solid var(--line); font-family:"JetBrains Mono",monospace; font-size:12px; color:var(--mut); }
.win-bar i { width:10px; height:10px; border-radius:50%; background:#243450; }
.win-bar span { margin-left:8px; }
.win-bar .rec { margin-left:auto; color:var(--red); animation:blink 1.2s infinite; }
@keyframes blink { 50% { opacity:.35; } }
.screen { position:relative; aspect-ratio:16/10; background:linear-gradient(150deg,#12315e,#0b1e3a 55%,#173b31); overflow:hidden; }
.desk-icon { position:absolute; text-align:center; font-size:30px; width:70px; color:#cfe3ff; text-shadow:0 1px 3px #000; }
.desk-icon span { display:block; font-size:11px; }
.notepad { position:absolute; left:34%; top:16%; width:52%; height:58%; background:#f4f6fb; color:#1b2333; border-radius:6px; box-shadow:0 14px 34px rgba(0,0,0,.45); }
.np-bar { background:#e2e7f2; font-size:11px; padding:5px 10px; border-radius:6px 6px 0 0; color:#5a6478; }
.notepad pre { padding:12px 14px; font-size:12px; white-space:pre-wrap; min-height:110px; }
.cursor { position:absolute; color:#fff; font-size:19px; filter:drop-shadow(0 2px 3px #000); transition:left .55s cubic-bezier(.3,.7,.4,1), top .55s cubic-bezier(.3,.7,.4,1); pointer-events:none; }
.taskbar { position:absolute; bottom:0; left:0; right:0; height:34px; background:rgba(9,14,26,.92); display:flex; align-items:center; gap:10px; padding:0 10px; }
.taskbar .start { color:var(--amber); font-size:17px; }
.tb-app { font-size:11px; color:var(--mut); padding:3px 10px; border-radius:5px; }
.tb-app.on { background:#1d2a42; color:#fff; }
.clock { margin-left:auto; font-family:"JetBrains Mono",monospace; font-size:12px; color:#cfe3ff; }
.win-meta { display:flex; gap:16px; padding:9px 13px; font-size:11px; color:var(--mut); border-top:1px solid var(--line); }
.led-g { width:8px; height:8px; border-radius:50%; background:var(--green); box-shadow:0 0 8px var(--green); align-self:center; animation:pulse 2s infinite; }
@keyframes pulse { 50% { opacity:.5; } }
.cap { text-align:center; color:var(--mut); font-size:12px; margin-top:10px; }

.sec { max-width:1180px; margin:0 auto; padding:66px 5vw; }
.sec-dark { max-width:none; background:var(--bg2); border-block:1px solid var(--line); }
.sec-dark > * { max-width:1180px; margin-left:auto; margin-right:auto; }
.h2 { font-size:clamp(24px,3vw,36px); font-weight:700; margin-bottom:30px; }
.h2::after { content:""; display:block; width:56px; height:4px; background:var(--amber); border-radius:2px; margin-top:12px; }

.feat { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; }
.f { background:var(--panel); border:1px solid var(--line); border-radius:12px; padding:22px; transition:transform .2s, border-color .2s; }
.f:hover { transform:translateY(-4px); border-color:var(--amber); }
.f h3 { font-size:16px; margin-bottom:9px; }
.f p { color:var(--mut); font-size:14px; }
.f-wide { grid-column:span 2; }
.kbd { margin-top:14px; color:var(--mut); font-size:12px; }
kbd { background:#0D1526; border:1px solid var(--line); border-bottom-width:3px; border-radius:5px; padding:2px 8px; font-size:12px; color:var(--txt); }

.sec-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; }
.s-item { border:1px solid var(--line); border-radius:12px; padding:20px; background:rgba(17,26,44,.5); transition:border-color .2s; }
.s-item:hover { border-color:var(--green); }
.s-item b { font-family:"Unbounded",sans-serif; color:var(--green); font-size:13px; }
.s-item h4 { font-size:15px; margin:8px 0 6px; }
.s-item p { color:var(--mut); font-size:13.5px; }

.steps { display:flex; align-items:stretch; gap:10px; }
.step { flex:1; background:var(--panel); border:1px solid var(--line); border-radius:12px; padding:22px; }
.step span { font-family:"Unbounded",sans-serif; font-size:26px; color:var(--amber); }
.step h4 { font-size:15px; margin:10px 0 6px; }
.step p { color:var(--mut); font-size:13.5px; }
.arrow { align-self:center; color:var(--amber); font-size:22px; }

.plans { display:grid; grid-template-columns:1fr 1.15fr 1fr; gap:16px; align-items:start; }
.plan { background:var(--panel); border:1px solid var(--line); border-radius:14px; padding:26px; text-align:left; }
.plan h4 { font-size:17px; }
.price { font-size:34px; font-weight:900; color:var(--amber); margin:10px 0 14px; }
.price small { font-size:14px; color:var(--mut); font-weight:400; }
.plan ul { list-style:none; padding:0; margin:0 0 20px; }
.plan li { color:var(--mut); font-size:14px; padding:5px 0; border-bottom:1px dashed #1c2a45; }
.plan.hot { border-color:var(--amber); box-shadow:0 18px 50px rgba(240,166,60,.15); position:relative; transform:translateY(-12px); }
.plan.tall { margin-top:10px; }
.tag { position:absolute; top:-13px; left:22px; background:var(--amber); color:#1a1204; font-size:11px; font-weight:800; padding:3px 12px; border-radius:99px; }

.dl { display:grid; grid-template-columns:1.2fr .8fr; gap:16px; }
.dl-card { background:var(--panel); border:1px solid var(--line); border-radius:12px; padding:22px; }
.dl-card b { font-family:"Unbounded",sans-serif; font-size:15px; display:block; margin-bottom:14px; }
.dl-row { display:flex; align-items:center; gap:12px; padding:11px 0; border-bottom:1px solid #1a2740; font-size:13px; color:var(--mut); }
.dl-row code { color:var(--amber); font-size:12px; margin-left:auto; }
.mut { color:var(--mut); font-size:12.5px; margin-top:12px; }
.code { background:#0A0F1C; border:1px solid var(--line); border-radius:9px; padding:14px; font-size:12.5px; color:#c8d6ee; overflow:auto; }

.faq details { background:var(--panel); border:1px solid var(--line); border-radius:10px; margin-bottom:10px; padding:15px 18px; transition:border-color .2s; }
.faq details[open] { border-color:var(--amber); }
.faq summary { cursor:pointer; font-weight:800; font-size:15px; list-style:none; }
.faq summary::after { content:"+"; float:right; color:var(--amber); font-weight:900; }
.faq details[open] summary::after { content:"–"; }
.faq p { color:var(--mut); font-size:14px; margin-top:10px; }

.foot { display:flex; justify-content:space-between; gap:14px; flex-wrap:wrap; padding:26px 5vw; border-top:1px solid var(--line); color:var(--mut); font-size:13px; }

.reveal { opacity:0; transform:translateY(22px); transition:opacity .7s ease, transform .7s ease; }
.reveal.vis { opacity:1; transform:none; }

@media (max-width:960px) {
  .hero, .feat, .sec-grid, .plans, .dl { grid-template-columns:1fr; }
  .f-wide { grid-column:auto; } .steps { flex-direction:column; } .arrow { transform:rotate(90deg); }
  .links { display:none; } .plan.hot { transform:none; }
}
`,Wp=`/* МОСТ · лендинг: «живой сеанс» в шапке, часы, счётчики, scroll-reveal. */
(function () {
  "use strict";
  var cur = document.getElementById("cur");
  var typed = document.getElementById("typed");
  var clock = document.getElementById("clock");
  var fpsEl = document.getElementById("fps");
  var kbpsEl = document.getElementById("kbps");

  /* курсор оператора «ходит» по удалённому рабочему столу и печатает в Блокноте */
  var text = "Сводка за октябрь:\\n- выручка 4,2 млн\\n- заявок 1 284\\n- конверсия 3,1%\\nГотово, отправляю в 1С…";
  var stops = [
    [22, 20], [46, 34], [60, 44], [72, 58], [55, 66], [40, 30], [66, 40], [78, 30], [30, 70], [52, 52]
  ];
  var i = 0, ch = 0;
  if (cur) {
    setInterval(function () {
      var p = stops[i++ % stops.length];
      cur.style.left = p[0] + "%";
      cur.style.top = p[1] + "%";
    }, 900);
  }
  if (typed) {
    setInterval(function () {
      if (ch <= text.length) { typed.textContent = text.slice(0, ch) + (ch < text.length ? "▌" : ""); ch++; }
      else { setTimeout(function () { ch = 0; }, 2600); }
    }, 120);
  }
  function tick() { if (clock) clock.textContent = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }); }
  tick(); setInterval(tick, 1000);

  /* «живые» показатели канала */
  setInterval(function () {
    if (fpsEl) fpsEl.textContent = (28 + Math.round(Math.random() * 4)) + " FPS";
    if (kbpsEl) kbpsEl.textContent = (2.1 + Math.random() * 0.9).toFixed(1).replace(".", ",") + " Мбит/с";
  }, 1600);

  /* scroll-reveal */
  var els = document.querySelectorAll(".sec, .hero-copy, .hero-demo");
  els.forEach(function (el) { el.classList.add("reveal"); });
  var io = new IntersectionObserver(function (ents) {
    ents.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();
`,Zi=`# МОСТ — инфраструктура: сигнализация + STUN/TURN + статика.
# Запуск: cd deploy && docker compose up -d --build
# Перед первым запуском соберите статику (см. scripts/build-installer.sh и README):
#   оператор  → apps/operator/dist   (подаётся сервером связи как STATIC_DIR)
#   админка   → apps/admin/dist      (подаётся оператором по пути /admin)
version: "3.9"

services:
  signal:
    build:
      context: ..
      dockerfile_inline: |
        FROM node:22-alpine
        WORKDIR /app
        COPY server/package.json server/tsconfig.json ./
        RUN npm install
        COPY server/src ./src
        RUN npx tsc
        EXPOSE 8787
        CMD ["node", "dist/index.js"]
    container_name: most-signal
    restart: unless-stopped
    environment:
      PORT: "8787"
      DB_PATH: /data/most.db
      STATIC_DIR: /static/operator
    volumes:
      - most-data:/data
      - ../apps/operator/dist:/static/operator:ro
    ports:
      - "8787:8787"
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://localhost:8787/api/health"]
      interval: 20s
      timeout: 3s
      retries: 3

  coturn:
    image: coturn/coturn:latest
    container_name: most-turn
    restart: unless-stopped
    network_mode: host    # TURN: прямой доступ к UDP-портам без маппинга
    command:
      - "-n"
      - "--listening-port=3478"
      - "--realm=most.local"
      - "--lt-cred-mech"
      - "--user=most:most-turn-2026"
      - "--fingerprint"
      - "--min-port=49152"
      - "--max-port=49200"
      - "--log-file=stdout"

volumes:
  most-data:
`,$p=`#!/usr/bin/env bash
# МОСТ — единый скрипт сборки: агент (.exe NSIS + portable), оператор, админка.
# Запуск из корня репозитория: bash deploy/scripts/build-installer.sh [agent|web|all]
set -euo pipefail
cd "$(dirname "$0")/../.."

target="\${1:-all}"

build_agent() {
  echo "── Агент: установка зависимостей (prebuilt, без node-gyp)…"
  ( cd apps/agent && npm install )
  echo "── Агент: генерация icon.png из icon.svg (нужен ImageMagick; без него соберётся с системной иконкой)…"
  if command -v magick >/dev/null 2>&1; then
    magick apps/agent/build/icon.svg -resize 256x256 apps/agent/build/icon.png || true
  fi
  echo "── Агент: сборка инсталлятора NSIS + portable…"
  ( cd apps/agent && npm run dist )
  echo "✓ Артефакты: apps/agent/release/"
}

build_web() {
  echo "── Оператор: сборка статики…"
  npm install
  ( cd apps/operator && npm run build )
  echo "── Админка: сборка статики…"
  ( cd apps/admin && npm install && npm run build )
  # оператор раздаёт админку подкаталогом /admin через сервер связи
  rm -rf apps/operator/dist/admin
  cp -r apps/admin/dist apps/operator/dist/admin
  echo "✓ Статика: apps/operator/dist (STATIC_DIR для контейнера signal)"
}

case "$target" in
  agent) build_agent ;;
  web)   build_web ;;
  all)   build_agent; build_web ;;
  *) echo "Использование: $0 [agent|web|all]"; exit 1 ;;
esac
echo "Готово. Далее: cd deploy && docker compose up -d --build"
`,Bp=({size:h=30})=>i.jsxs("svg",{width:h,height:h,viewBox:"0 0 512 512",children:[i.jsx("rect",{width:"512",height:"512",rx:"96",fill:"#0E1526"}),i.jsx("path",{d:"M96 336 C 96 208, 416 208, 416 336",fill:"none",stroke:"#F0A63C",strokeWidth:"42",strokeLinecap:"round"}),i.jsx("line",{x1:"176",y1:"252",x2:"176",y2:"336",stroke:"#F0A63C",strokeWidth:"16"}),i.jsx("line",{x1:"256",y1:"236",x2:"256",y2:"336",stroke:"#F0A63C",strokeWidth:"16"}),i.jsx("line",{x1:"336",y1:"252",x2:"336",y2:"336",stroke:"#F0A63C",strokeWidth:"16"}),i.jsx("circle",{cx:"96",cy:"336",r:"34",fill:"#2FD3A6"}),i.jsx("circle",{cx:"416",cy:"336",r:"34",fill:"#2FD3A6"})]}),Hp=[{id:"operator",label:"Пульт",icon:i.jsxs("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[i.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),i.jsx("path",{d:"M8 21h8M12 17v4"})]})},{id:"admin",label:"Админ",icon:i.jsx("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:i.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})})},{id:"product",label:"О продукте",icon:i.jsxs("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[i.jsx("circle",{cx:"12",cy:"12",r:"10"}),i.jsx("path",{d:"M12 16v-4M12 8h.01"})]})},{id:"sources",label:"Исходники",icon:i.jsx("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:i.jsx("path",{d:"m16 18 6-6-6-6M8 6l-6 6 6 6"})})},{id:"deploy",label:"Развёртывание",icon:i.jsx("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:i.jsx("path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"})})}];function Vp(){const[h,v]=P.useState("operator"),[c,j]=P.useState([]),[T,_]=P.useState(()=>new Date),[R,K]=P.useState(""),$=(O,ae="info")=>{const X=Date.now()+Math.random();j(Se=>[...Se.slice(-3),{id:X,msg:O,kind:ae}]),setTimeout(()=>j(Se=>Se.filter(ce=>ce.id!==X)),3800)};P.useEffect(()=>{const O=setInterval(()=>_(new Date),1e3);return()=>clearInterval(O)},[]);const le=h==="operator";return i.jsxs("div",{className:"flex h-full flex-col overflow-hidden",children:[i.jsx("div",{className:"ambient"}),i.jsxs("header",{className:"relative z-20 flex items-center gap-3 border-b border-line bg-ink2/80 px-4 py-2.5 backdrop-blur",children:[i.jsx(Bp,{}),i.jsxs("div",{className:"leading-tight",children:[i.jsx("p",{className:"font-display text-[15px] font-black tracking-wide",children:"МОСТ"}),i.jsx("p",{className:"font-mono text-[10px] tracking-widest text-dim",children:"УДАЛЁННЫЙ ДОСТУП · v1.0"})]}),i.jsxs("span",{className:"chip ml-4 hidden sm:inline-flex",children:[i.jsx("i",{className:"led on"}),"клиент-оператор готов"]}),i.jsxs("div",{className:"ml-auto flex items-center gap-3",children:[i.jsx("span",{className:"hidden font-mono text-[11px] text-dim md:inline",children:"сервер связи: ваш контур · WebRTC E2E"}),i.jsx("span",{className:"font-mono text-sm text-mut tabular-nums",children:T.toLocaleTimeString("ru-RU")})]})]}),i.jsxs("div",{className:"relative z-10 flex min-h-0 flex-1",children:[i.jsxs("nav",{className:"flex w-[64px] flex-none flex-col items-center gap-1.5 border-r border-line bg-ink2/60 py-4 backdrop-blur lg:w-[190px] lg:items-stretch lg:px-3",children:[Hp.map(O=>i.jsxs("button",{onClick:()=>v(O.id),className:"group flex items-center justify-center gap-3 rounded-lg px-2 py-2.5 text-[13px] font-bold transition-all lg:justify-start lg:px-3 "+(h===O.id?"bg-amber text-[#1a1204] shadow-[0_6px_20px_rgba(240,166,60,.25)]":"text-mut hover:bg-panel hover:text-txt"),children:[i.jsx("span",{className:"flex-none",children:O.icon}),i.jsx("span",{className:"hidden lg:inline",children:O.label})]},O.id)),i.jsxs("div",{className:"mt-auto hidden rounded-lg border border-line bg-panel/60 p-3 lg:block",children:[i.jsx("p",{className:"label",children:"Канал"}),i.jsxs("p",{className:"mt-1.5 flex items-center gap-2 font-mono text-[11px] text-mut",children:[i.jsx("i",{className:"led "+(le?"on":"")}),le?"пульт активен":"ожидание"]}),i.jsx("p",{className:"mt-1 font-mono text-[11px] text-dim",children:"данные: localStorage"})]})]}),i.jsx("main",{className:"min-w-0 flex-1 overflow-y-auto",children:i.jsxs("div",{className:"h-full",children:[h==="operator"&&i.jsx(gp,{notify:$,prefillId:R}),h==="admin"&&i.jsx(yp,{notify:$,onConnect:O=>{K(O),v("operator"),$(`ID ${O} подставлен в пульт — введите пароль агента`,"info")}}),h==="product"&&i.jsx(bp,{}),h==="sources"&&i.jsx(qp,{notify:$}),h==="deploy"&&i.jsx(Kp,{notify:$})]},h)})]}),i.jsxs("footer",{className:"relative z-20 flex items-center gap-4 border-t border-line bg-ink2/80 px-4 py-1.5 font-mono text-[10.5px] text-dim backdrop-blur",children:[i.jsx("span",{children:"МОСТ · монорепозиторий: server / agent / operator / admin / site / deploy"}),i.jsx("span",{className:"hidden sm:inline",children:"сигнализация ws://host:8787/ws"}),i.jsxs("span",{className:"ml-auto flex items-center gap-2",children:[i.jsx("i",{className:"led on"}),"WebRTC · DTLS-SRTP"]})]}),i.jsx("div",{className:"pointer-events-none fixed bottom-8 right-5 z-50 flex flex-col gap-2",children:c.map(O=>i.jsxs("div",{className:"toast pointer-events-auto flex items-center gap-2.5 rounded-lg border px-4 py-2.5 text-[13px] font-semibold shadow-xl backdrop-blur "+(O.kind==="ok"?"border-teal/50 bg-[#0c221b]/95 text-teal":O.kind==="err"?"border-alarm/50 bg-[#2a110e]/95 text-alarm":"border-line2 bg-panel/95 text-txt"),children:[i.jsx("i",{className:"led "+(O.kind==="ok"?"on":O.kind==="err"?"err":"warn")}),O.msg]},O.id))})]})}const Ju=[{path:"README.md",lang:"md",content:Np},{path:"server/package.json",lang:"json",content:jp},{path:"server/tsconfig.json",lang:"json",content:Tp},{path:"server/src/index.ts",lang:"ts",content:Ep},{path:"apps/agent/package.json",lang:"json",content:Cp},{path:"apps/agent/electron-builder.yml",lang:"yml",content:Mp},{path:"apps/agent/src/main.ts",lang:"ts",content:_p},{path:"apps/agent/src/preload.ts",lang:"ts",content:Ip},{path:"apps/agent/src/win32.ts",lang:"ts",content:Rp},{path:"apps/agent/src/session.ts",lang:"ts",content:Dp},{path:"apps/agent/src/ui.html",lang:"html",content:Pp},{path:"apps/agent/src/ui.ts",lang:"ts",content:Lp},{path:"apps/operator/package.json",lang:"json",content:Ap},{path:"apps/admin/package.json",lang:"json",content:zp},{path:"apps/admin/src/main.tsx",lang:"ts",content:Op},{path:"apps/site/index.html",lang:"html",content:Up},{path:"apps/site/styles.css",lang:"css",content:Fp},{path:"apps/site/script.js",lang:"js",content:Wp},{path:"deploy/docker-compose.yml",lang:"yml",content:Zi},{path:"deploy/scripts/build-installer.sh",lang:"sh",content:$p}];function sc(h,v){const c=h.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),j=v==="ts"||v==="js"||v==="json"||v==="css"?/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/g:/(#[^\n]*)/g,T=/\b(const|let|var|function|return|import|from|export|type|interface|class|new|if|else|switch|case|break|continue|await|async|for|while|of|in|this|extends|implements|readonly|void|null|undefined|true|false|try|catch|throw|default|static|public|private|services|image|ports|volumes|environment|build|command|container_name|restart|depends_on|healthcheck|FROM|RUN|COPY|CMD|EXPOSE|WORKDIR|echo|cd|npm|docker|git|case|esac|then|fi|do|done|select)\b/g;return c.replace(/("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)/g,"$1").replace(j,"$1").replace(T,_=>""+_+"").replace(/\b(\d[\d._]*)\b/g,_=>""+_+"").replace(/\u0001/g,'<span class="s">').replace(/\u0003/g,'<span class="c">').replace(/\u0004/g,'<span class="k">').replace(/\u0005/g,'<span class="n">').replace(/\u0002/g,"</span>")}function qp({notify:h}){const[v,c]=P.useState(3),j=Ju[v],T=P.useMemo(()=>{const R=new Map;return Ju.forEach((K,$)=>{const le=K.path.split("/")[0]==="README.md"?"корень":K.path.split("/")[0];R.has(le)||R.set(le,[]),R.get(le).push({idx:$,file:K})}),R},[]),_=P.useMemo(()=>j.content.split(`
`),[j]);return i.jsxs("div",{className:"mx-auto max-w-6xl px-6 py-8 rise",children:[i.jsx("p",{className:"label",children:"Монорепозиторий · 4 компонента"}),i.jsx("h2",{className:"font-display mt-1 text-2xl font-bold",children:"Исходный код платформы"}),i.jsx("p",{className:"mt-2 max-w-[70ch] text-[13.5px] text-mut",children:"Полные исходники: сервер связи (Node 22 + SQLite + WS), агент-хост (Electron, desktopCapturer, koffi/SendInput), клиент-оператор (этот пульт), админ-панель, лендинг и docker-инфраструктура. Файлы открываются прямо здесь."}),i.jsxs("div",{className:"mt-6 grid gap-4 lg:grid-cols-[280px_1fr]",children:[i.jsx("aside",{className:"panel self-start overflow-hidden p-2",children:[...T.entries()].map(([R,K])=>i.jsxs("div",{children:[i.jsx("p",{className:"label px-3 pb-1 pt-3",children:R}),K.map(({idx:$,file:le})=>i.jsx("button",{onClick:()=>c($),className:"block w-full truncate rounded-md px-3 py-1.5 text-left font-mono text-[11.5px] transition "+($===v?"bg-amber text-[#1a1204] font-bold":"text-mut hover:bg-panel2 hover:text-txt"),children:le.path.split("/").slice(R==="корень"?0:1).join("/")},le.path))]},R))}),i.jsxs("div",{className:"panel min-w-0 overflow-hidden",children:[i.jsxs("div",{className:"flex items-center gap-3 border-b border-line px-4 py-2.5",children:[i.jsx("span",{className:"truncate font-mono text-[12.5px] text-amber",children:j.path}),i.jsx("span",{className:"chip !text-[10px]",children:j.lang}),i.jsxs("span",{className:"chip !text-[10px]",children:[(j.content.length/1024).toFixed(1)," КБ · ",_.length," строк"]}),i.jsx("button",{className:"btn btn-ghost ml-auto !px-3 !py-1.5 !text-[11px]",onClick:()=>{var R;(R=navigator.clipboard)==null||R.writeText(j.content),h("Файл скопирован в буфер","ok")},children:"Копировать"}),i.jsx("button",{className:"btn btn-ghost !px-3 !py-1.5 !text-[11px]",onClick:()=>{const R=document.createElement("a");R.href=URL.createObjectURL(new Blob([j.content],{type:"text/plain"})),R.download=j.path.split("/").pop(),R.click(),h("Файл скачивается","ok")},children:"Скачать"})]}),i.jsx("div",{className:"codebox max-h-[62vh] overflow-auto",children:i.jsx("table",{className:"w-full border-collapse",children:i.jsx("tbody",{children:_.map((R,K)=>i.jsxs("tr",{className:"align-top hover:bg-panel2/40",children:[i.jsx("td",{className:"w-10 select-none border-r border-line px-2 text-right text-[10.5px] leading-[1.55] text-dim",children:K+1}),i.jsx("td",{className:"whitespace-pre px-3 leading-[1.55]",dangerouslySetInnerHTML:{__html:sc(R,j.lang)||"&nbsp;"}})]},K))})})})]})]})]})}const Qp=[{t:"Сервер связи",d:"Сигнализация /ws + REST /api + SQLite + раздача статики оператора. Без нативных модулей (node:sqlite).",cmds:["cd server && npm install","npm run dev   # http://<IP>:8787, ws://<IP>:8787/ws"]},{t:"TURN для NAT (опционально в LAN)",d:"coturn с long-term credentials; оператор уже настроен на most / most-turn-2026.",cmds:["cd deploy && docker compose up -d coturn"]},{t:"Агент на ПК-1 (Windows)",d:"Electron + koffi (prebuilt, без node-gyp). В трее — ID и одноразовый пароль.",cmds:["cd apps/agent && npm install","npm start","npm run dist   # .exe-инсталлятор + portable"]},{t:"Пульт на ПК-2 (браузер)",d:"Настройки → «Свой сервер» → ws://<IP-сервера>:8787/ws. Ввести ID и пароль агента.",cmds:["# в корне репозитория","npm install && npm run dev   # http://<IP-ПК-2>:3000"]},{t:"Продакшен: docker",d:"Сервер + coturn одной командой; статика оператора монтируется в контейнер.",cmds:["bash deploy/scripts/build-installer.sh web","cd deploy && docker compose up -d --build"]},{t:"Админка",d:"Отдельное приложение apps/admin или раздел «Админ» этого пульта. Вход admin / most-2026.",cmds:["cd apps/admin && npm install && npm run dev   # :3001"]}],Yr=["ПК-1: агент запущен, в трее ID (9 цифр) и одноразовый пароль","ПК-2: пульт открыт, брокер = ваш сервер, ID и пароль введены","На ПК-1 всплыл запрос «Принять/Отклонить» (таймаут 30 с) → Принять","На ПК-2 живой экран ПК-1 (мышь хоста видна в реальном времени)","Мышь оператора управляет ПК-1: движение, клики, колесо","Клавиатура: «захват» включён — набор идёт на ПК-1 (проверка в Блокноте)","Чат работает в обе стороны","Файлы: оператор→хост (прогресс, файл в «Загрузки/МОСТ») и хост→оператор","Ctrl+Alt+Del срабатывает на ПК-1 (или Блокировать/Диспетчер задач)","REC пишет webm, по «Стоп» файл скачивается","Сеанс виден в журнале оператора, агента и в GET /api/sessions"];function Kp({notify:h}){const[v,c]=P.useState(()=>{try{return JSON.parse(localStorage.getItem("most-checks")??"null")??Yr.map(()=>!1)}catch{return Yr.map(()=>!1)}}),j=_=>{const R=v.map((K,$)=>$===_?!K:K);c(R),localStorage.setItem("most-checks",JSON.stringify(R))},T=Math.round(v.filter(Boolean).length/Yr.length*100);return i.jsxs("div",{className:"mx-auto max-w-6xl px-6 py-8 rise",children:[i.jsx("p",{className:"label",children:"Пошагово · от нуля до живого сеанса"}),i.jsx("h2",{className:"font-display mt-1 text-2xl font-bold",children:"Развёртывание"}),i.jsx("div",{className:"mt-6 grid gap-4 md:grid-cols-2",children:Qp.map((_,R)=>i.jsxs("div",{className:"panel p-5",children:[i.jsxs("p",{className:"flex items-center gap-3",children:[i.jsx("span",{className:"font-display text-xl font-black text-amber",children:R+1}),i.jsx("span",{className:"font-display text-[14.5px] font-bold",children:_.t})]}),i.jsx("p",{className:"mt-2 text-[13px] leading-relaxed text-mut",children:_.d}),i.jsx("div",{className:"mt-3 space-y-1.5",children:_.cmds.map(K=>i.jsxs("div",{className:"group flex items-center gap-2 rounded-lg border border-line bg-[#0A0F1C] px-3 py-2",children:[i.jsx("span",{className:"font-mono text-[11.5px] text-teal",children:"$"}),i.jsx("code",{className:"min-w-0 flex-1 truncate font-mono text-[11.5px] text-[#c8d6ee]",children:K.replace(/^#\s?/,"").replace(/^\$\s?/,"")}),i.jsx("button",{className:"text-dim opacity-0 transition group-hover:opacity-100 hover:text-amber",onClick:()=>{var $;($=navigator.clipboard)==null||$.writeText(K.replace(/^#\s?/,"")),h("Команда скопирована","ok")},title:"Копировать",children:i.jsxs("svg",{width:"13",height:"13",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[i.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),i.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})})]},K))})]},R))}),i.jsxs("div",{className:"mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]",children:[i.jsxs("div",{className:"panel overflow-hidden",children:[i.jsxs("div",{className:"flex items-center gap-3 border-b border-line px-4 py-2.5",children:[i.jsx("span",{className:"font-mono text-[12.5px] text-amber",children:"deploy/docker-compose.yml"}),i.jsx("button",{className:"btn btn-ghost ml-auto !px-3 !py-1.5 !text-[11px]",onClick:()=>{var _;(_=navigator.clipboard)==null||_.writeText(Zi),h("docker-compose.yml скопирован","ok")},children:"Копировать"})]}),i.jsx("pre",{className:"codebox max-h-72 overflow-auto px-4 py-3 text-[#c8d6ee]",dangerouslySetInnerHTML:{__html:sc(Zi,"yml")}}),i.jsxs("div",{className:"border-t border-line px-4 py-3",children:[i.jsx("p",{className:"label",children:"Офлайн-тест в LAN (без интернета)"}),i.jsxs("p",{className:"mt-1.5 text-[12.5px] leading-relaxed text-mut",children:["ПК-сервер: ",i.jsx("code",{className:"font-mono text-teal",children:"npm run dev"})," в server/ + ",i.jsx("code",{className:"font-mono text-teal",children:"docker compose up -d coturn"}),". ПК-1: агент с брокером ",i.jsx("code",{className:"font-mono text-teal",children:"ws://<IP-сервера>:8787/ws"}),". ПК-2: пульт с тем же брокером. Внешние соединения не требуются — только STUN coturn'а для разных подсетей."]})]})]}),i.jsxs("div",{className:"panel p-5",children:[i.jsxs("div",{className:"flex items-center justify-between",children:[i.jsx("p",{className:"label",children:"Чек-лист «Как проверить»"}),i.jsxs("span",{className:"font-mono text-[12px] text-amber",children:[T,"%"]})]}),i.jsx("div",{className:"mt-2 h-1.5 overflow-hidden rounded-full bg-line",children:i.jsx("div",{className:"h-full rounded-full bg-teal transition-all duration-500",style:{width:T+"%"}})}),i.jsx("ul",{className:"mt-4 space-y-1.5",children:Yr.map((_,R)=>i.jsx("li",{children:i.jsxs("button",{onClick:()=>j(R),className:"flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-[12.5px] transition "+(v[R]?"border-teal/40 bg-[#0c221b]/60 text-mut line-through":"border-line bg-ink2 hover:border-line2"),children:[i.jsx("span",{className:"mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded border text-[10px] font-black "+(v[R]?"border-teal bg-teal text-[#06281e]":"border-line2 text-transparent"),children:"✓"}),_]})},R))}),i.jsx("button",{className:"btn btn-ghost mt-3 w-full !text-xs",onClick:()=>{c(Yr.map(()=>!1)),localStorage.removeItem("most-checks"),h("Чек-лист сброшен","info")},children:"Сбросить чек-лист"})]})]})]})}up.createRoot(document.getElementById("root")).render(i.jsx(Vp,{}));
