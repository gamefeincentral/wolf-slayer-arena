(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bc="172",Sp=0,Nh=1,Ep=2,Fc=1,bp=2,ci=3,$n=0,an=1,Ot=2,Ni=0,os=1,Hn=2,Bh=3,Fh=4,wp=5,ts=100,Tp=101,Ap=102,Rp=103,Cp=104,Lp=200,Ip=201,Pp=202,Dp=203,Pl=204,Dl=205,Up=206,Np=207,Bp=208,Fp=209,Op=210,kp=211,zp=212,Hp=213,Gp=214,Ul=0,Nl=1,Bl=2,Js=3,Fl=4,Ol=5,kl=6,zl=7,Ju=0,Vp=1,Wp=2,Bi=0,Xp=1,qp=2,Yp=3,Qu=4,jp=5,Kp=6,Zp=7,Oh="attached",$p="detached",ef=300,Qs=301,er=302,Hl=303,Gl=304,Aa=306,ki=1e3,Ri=1001,ha=1002,ln=1003,tf=1004,Or=1005,Mn=1006,Qo=1007,ui=1008,_i=1009,nf=1010,sf=1011,Jr=1012,Oc=1013,cs=1014,Gn=1015,lo=1016,kc=1017,zc=1018,tr=1020,rf=35902,of=1021,af=1022,In=1023,lf=1024,cf=1025,Xs=1026,nr=1027,Hc=1028,Gc=1029,hf=1030,Vc=1031,Wc=1033,ea=33776,ta=33777,na=33778,ia=33779,Vl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,jl=37492,Kl=37496,Zl=37808,$l=37809,Jl=37810,Ql=37811,ec=37812,tc=37813,nc=37814,ic=37815,sc=37816,rc=37817,oc=37818,ac=37819,lc=37820,cc=37821,sa=36492,hc=36494,dc=36495,df=36283,uc=36284,fc=36285,pc=36286,Xc=2200,Qr=2201,Jp=2202,eo=2300,to=2301,Ga=2302,Os=2400,ks=2401,da=2402,qc=2500,Qp=2501,em=0,uf=1,mc=2,tm=3200,nm=3201,ff=0,im=1,Ti="",Tt="srgb",cn="srgb-linear",ua="linear",dt="srgb",ps=7680,kh=519,sm=512,rm=513,om=514,pf=515,am=516,lm=517,cm=518,hm=519,gc=35044,_c=35048,zh="300 es",fi=2e3,fa=2001;class ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hh=1234567;const Vr=Math.PI/180,ir=180/Math.PI;function Wn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[r&255]+Zt[r>>8&255]+Zt[r>>16&255]+Zt[r>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Ve(r,e,t){return Math.max(e,Math.min(t,r))}function Yc(r,e){return(r%e+e)%e}function dm(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function um(r,e,t){return r!==e?(t-r)/(e-r):0}function Wr(r,e,t){return(1-t)*r+t*e}function fm(r,e,t,n){return Wr(r,e,1-Math.exp(-t*n))}function pm(r,e=1){return e-Math.abs(Yc(r,e*2)-e)}function mm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function gm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function _m(r,e){return r+Math.floor(Math.random()*(e-r+1))}function xm(r,e){return r+Math.random()*(e-r)}function vm(r){return r*(.5-Math.random())}function ym(r){r!==void 0&&(Hh=r);let e=Hh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mm(r){return r*Vr}function Sm(r){return r*ir}function Em(r){return(r&r-1)===0&&r!==0}function bm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function wm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Tm(r,e,t,n,i){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),d=s((e-n)/2),u=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*h,l*d,l*u,a*c);break;case"YZY":r.set(l*u,a*h,l*d,a*c);break;case"ZXZ":r.set(l*d,l*u,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function kn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function lt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const De={DEG2RAD:Vr,RAD2DEG:ir,generateUUID:Wn,clamp:Ve,euclideanModulo:Yc,mapLinear:dm,inverseLerp:um,lerp:Wr,damp:fm,pingpong:pm,smoothstep:mm,smootherstep:gm,randInt:_m,randFloat:xm,randFloatSpread:vm,seededRandom:ym,degToRad:Mm,radToDeg:Sm,isPowerOfTwo:Em,ceilPowerOfTwo:bm,floorPowerOfTwo:wm,setQuaternionFromProperEuler:Tm,normalize:lt,denormalize:kn};class Ce{constructor(e=0,t=0){Ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fe{constructor(e,t,n,i,s,o,a,l,c){Fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],E=i[1],S=i[4],v=i[7],A=i[2],R=i[5],C=i[8];return s[0]=o*_+a*E+l*A,s[3]=o*m+a*S+l*R,s[6]=o*p+a*v+l*C,s[1]=c*_+h*E+d*A,s[4]=c*m+h*S+d*R,s[7]=c*p+h*v+d*C,s[2]=u*_+f*E+g*A,s[5]=u*m+f*S+g*R,s[8]=u*p+f*v+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*s,f=c*s-o*l,g=t*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=u*_,e[4]=(h*t-i*l)*_,e[5]=(i*s-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Va.makeScale(e,t)),this}rotate(e){return this.premultiply(Va.makeRotation(-e)),this}translate(e,t){return this.premultiply(Va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Va=new Fe;function mf(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function no(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Am(){const r=no("canvas");return r.style.display="block",r}const Gh={};function Fs(r){r in Gh||(Gh[r]=!0,console.warn(r))}function Rm(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Cm(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Lm(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Vh=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Im(){const r={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===dt&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(i.r=qs(i.r),i.g=qs(i.g),i.b=qs(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ti?ua:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[cn]:{primaries:e,whitePoint:n,transfer:ua,toXYZ:Vh,fromXYZ:Wh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Vh,fromXYZ:Wh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),r}const Ke=Im();function gi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function qs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ms;class Pm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ms===void 0&&(ms=no("canvas")),ms.width=e.width,ms.height=e.height;const n=ms.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ms}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=no("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=gi(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Dm=0;class gf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Wa(i[o].image)):s.push(Wa(i[o]))}else s=Wa(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Wa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Pm.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Um=0;class Ht extends ds{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,n=Ri,i=Ri,s=Mn,o=ui,a=In,l=_i,c=Ht.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Wn(),this.name="",this.source=new gf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ef)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ki:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ki:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=ef;Ht.DEFAULT_ANISOTROPY=1;class tt{constructor(e=0,t=0,n=0,i=1){tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,v=(f+1)/2,A=(p+1)/2,R=(h+u)/4,C=(d+_)/4,I=(g+m)/4;return S>v&&S>A?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=R/n,s=C/n):v>A?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=R/i,s=I/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=C/s,i=I/s),this.set(n,i,s,t),this}let E=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-_)/E,this.z=(u-h)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nm extends ds{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ht(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new gf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hs extends Nm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class _f extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bm extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==u||c!==f||h!==g){let m=1-a;const p=l*u+c*f+h*g+d*_,E=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const A=Math.sqrt(S),R=Math.atan2(A,p*E);m=Math.sin(m*R)/A,a=Math.sin(a*R)/A}const v=a*E;if(l=l*m+u*v,c=c*m+f*v,h=h*m+g*v,d=d*m+_*v,m===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),u=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(e=0,t=0,n=0){T.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=i+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xa.copy(this).projectOnVector(e),this.sub(Xa)}reflect(e){return this.sub(Xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xa=new T,Xh=new kt;class mn{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nn):Nn.fromBufferAttribute(s,o),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),xo.subVectors(this.max,yr),gs.subVectors(e.a,yr),_s.subVectors(e.b,yr),xs.subVectors(e.c,yr),xi.subVectors(_s,gs),vi.subVectors(xs,_s),Xi.subVectors(gs,xs);let t=[0,-xi.z,xi.y,0,-vi.z,vi.y,0,-Xi.z,Xi.y,xi.z,0,-xi.x,vi.z,0,-vi.x,Xi.z,0,-Xi.x,-xi.y,xi.x,0,-vi.y,vi.x,0,-Xi.y,Xi.x,0];return!qa(t,gs,_s,xs,xo)||(t=[1,0,0,0,1,0,0,0,1],!qa(t,gs,_s,xs,xo))?!1:(vo.crossVectors(xi,vi),t=[vo.x,vo.y,vo.z],qa(t,gs,_s,xs,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ni=[new T,new T,new T,new T,new T,new T,new T,new T],Nn=new T,_o=new mn,gs=new T,_s=new T,xs=new T,xi=new T,vi=new T,Xi=new T,yr=new T,xo=new T,vo=new T,qi=new T;function qa(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){qi.fromArray(r,s);const a=i.x*Math.abs(qi.x)+i.y*Math.abs(qi.y)+i.z*Math.abs(qi.z),l=e.dot(qi),c=t.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Fm=new mn,Mr=new T,Ya=new T;class Jn{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Fm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);const t=Mr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Mr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(Ya)),this.expandByPoint(Mr.copy(e.center).sub(Ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ii=new T,ja=new T,yo=new T,yi=new T,Ka=new T,Mo=new T,Za=new T;class Ra{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ja.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(ja);const s=e.distanceTo(t)*.5,o=-this.direction.dot(yo),a=yi.dot(this.direction),l=-yi.dot(yo),c=yi.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ja).addScaledVector(yo,u),f}intersectSphere(e,t){ii.subVectors(e.center,this.origin);const n=ii.dot(this.direction),i=ii.dot(ii)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,i,s){Ka.subVectors(t,e),Mo.subVectors(n,e),Za.crossVectors(Ka,Mo);let o=this.direction.dot(Za),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,e);const l=a*this.direction.dot(Mo.crossVectors(yi,Mo));if(l<0)return null;const c=a*this.direction.dot(Ka.cross(yi));if(c<0||l+c>o)return null;const h=-a*yi.dot(Za);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ue{constructor(e,t,n,i,s,o,a,l,c,h,d,u,f,g,_,m){Ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,h,d,u,f,g,_,m)}set(e,t,n,i,s,o,a,l,c,h,d,u,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/vs.setFromMatrixColumn(e,0).length(),s=1/vs.setFromMatrixColumn(e,1).length(),o=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=o*h,f=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u-_*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*h,f=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-_*d}else if(e.order==="XZY"){const u=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Om,e,km)}lookAt(e,t,n){const i=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Mi.crossVectors(n,_n),Mi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Mi.crossVectors(n,_n)),Mi.normalize(),So.crossVectors(_n,Mi),i[0]=Mi.x,i[4]=So.x,i[8]=_n.x,i[1]=Mi.y,i[5]=So.y,i[9]=_n.y,i[2]=Mi.z,i[6]=So.z,i[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],E=n[3],S=n[7],v=n[11],A=n[15],R=i[0],C=i[4],I=i[8],b=i[12],y=i[1],P=i[5],z=i[9],U=i[13],G=i[2],V=i[6],q=i[10],Y=i[14],W=i[3],ee=i[7],fe=i[11],Se=i[15];return s[0]=o*R+a*y+l*G+c*W,s[4]=o*C+a*P+l*V+c*ee,s[8]=o*I+a*z+l*q+c*fe,s[12]=o*b+a*U+l*Y+c*Se,s[1]=h*R+d*y+u*G+f*W,s[5]=h*C+d*P+u*V+f*ee,s[9]=h*I+d*z+u*q+f*fe,s[13]=h*b+d*U+u*Y+f*Se,s[2]=g*R+_*y+m*G+p*W,s[6]=g*C+_*P+m*V+p*ee,s[10]=g*I+_*z+m*q+p*fe,s[14]=g*b+_*U+m*Y+p*Se,s[3]=E*R+S*y+v*G+A*W,s[7]=E*C+S*P+v*V+A*ee,s[11]=E*I+S*z+v*q+A*fe,s[15]=E*b+S*U+v*Y+A*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*l*d-i*c*d-s*a*u+n*c*u+i*a*f-n*l*f)+_*(+t*l*f-t*c*u+s*o*u-i*o*f+i*c*h-s*l*h)+m*(+t*c*d-t*a*f-s*o*d+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-t*l*d+t*a*u+i*o*d-n*o*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],E=d*m*c-_*u*c+_*l*f-a*m*f-d*l*p+a*u*p,S=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,v=h*_*c-g*d*c+g*a*f-o*_*f-h*a*p+o*d*p,A=g*d*l-h*_*l-g*a*u+o*_*u+h*a*m-o*d*m,R=t*E+n*S+i*v+s*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return e[0]=E*C,e[1]=(_*u*s-d*m*s-_*i*f+n*m*f+d*i*p-n*u*p)*C,e[2]=(a*m*s-_*l*s+_*i*c-n*m*c-a*i*p+n*l*p)*C,e[3]=(d*l*s-a*u*s-d*i*c+n*u*c+a*i*f-n*l*f)*C,e[4]=S*C,e[5]=(h*m*s-g*u*s+g*i*f-t*m*f-h*i*p+t*u*p)*C,e[6]=(g*l*s-o*m*s-g*i*c+t*m*c+o*i*p-t*l*p)*C,e[7]=(o*u*s-h*l*s+h*i*c-t*u*c-o*i*f+t*l*f)*C,e[8]=v*C,e[9]=(g*d*s-h*_*s-g*n*f+t*_*f+h*n*p-t*d*p)*C,e[10]=(o*_*s-g*a*s+g*n*c-t*_*c-o*n*p+t*a*p)*C,e[11]=(h*a*s-o*d*s-h*n*c+t*d*c+o*n*f-t*a*f)*C,e[12]=A*C,e[13]=(h*_*i-g*d*i+g*n*u-t*_*u-h*n*m+t*d*m)*C,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*m-t*a*m)*C,e[15]=(o*d*i-h*a*i+h*n*l-t*d*l-o*n*u+t*a*u)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,u=s*c,f=s*h,g=s*d,_=o*h,m=o*d,p=a*d,E=l*c,S=l*h,v=l*d,A=n.x,R=n.y,C=n.z;return i[0]=(1-(_+p))*A,i[1]=(f+v)*A,i[2]=(g-S)*A,i[3]=0,i[4]=(f-v)*R,i[5]=(1-(u+p))*R,i[6]=(m+E)*R,i[7]=0,i[8]=(g+S)*C,i[9]=(m-E)*C,i[10]=(1-(u+_))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=vs.set(i[0],i[1],i[2]).length();const o=vs.set(i[4],i[5],i[6]).length(),a=vs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Bn.copy(this);const c=1/s,h=1/o,d=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,t.setFromRotationMatrix(Bn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=fi){const l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i);let f,g;if(a===fi)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===fa)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=fi){const l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(o-s),u=(t+e)*c,f=(n+i)*h;let g,_;if(a===fi)g=(o+s)*d,_=-2*d;else if(a===fa)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const vs=new T,Bn=new Ue,Om=new T(0,0,0),km=new T(1,1,1),Mi=new T,So=new T,_n=new T,qh=new Ue,Yh=new kt;class pn{constructor(e=0,t=0,n=0,i=pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pn.DEFAULT_ORDER="XYZ";class xf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zm=0;const jh=new T,ys=new kt,si=new Ue,Eo=new T,Sr=new T,Hm=new T,Gm=new kt,Kh=new T(1,0,0),Zh=new T(0,1,0),$h=new T(0,0,1),Jh={type:"added"},Vm={type:"removed"},Ms={type:"childadded",child:null},$a={type:"childremoved",child:null};class _t extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_t.DEFAULT_UP.clone();const e=new T,t=new pn,n=new kt,i=new T(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Fe}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=_t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(Kh,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis($h,e)}translateOnAxis(e,t){return jh.copy(e).applyQuaternion(this.quaternion),this.position.add(jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kh,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis($h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Eo.copy(e):Eo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Sr,Eo,this.up):si.lookAt(Eo,Sr,this.up),this.quaternion.setFromRotationMatrix(si),i&&(si.extractRotation(i.matrixWorld),ys.setFromRotationMatrix(si),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jh),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vm),$a.child=e,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jh),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}_t.DEFAULT_UP=new T(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new T,ri=new T,Ja=new T,oi=new T,Ss=new T,Es=new T,Qh=new T,Qa=new T,el=new T,tl=new T,nl=new tt,il=new tt,sl=new tt;class Ln{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fn.subVectors(e,t),i.cross(Fn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Fn.subVectors(i,t),ri.subVectors(n,t),Ja.subVectors(e,t);const o=Fn.dot(Fn),a=Fn.dot(ri),l=Fn.dot(Ja),c=ri.dot(ri),h=ri.dot(Ja),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return nl.setScalar(0),il.setScalar(0),sl.setScalar(0),nl.fromBufferAttribute(e,t),il.fromBufferAttribute(e,n),sl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(nl,s.x),o.addScaledVector(il,s.y),o.addScaledVector(sl,s.z),o}static isFrontFacing(e,t,n,i){return Fn.subVectors(n,t),ri.subVectors(e,t),Fn.cross(ri).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Fn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ln.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ln.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Ln.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Ln.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ln.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,a;Ss.subVectors(i,n),Es.subVectors(s,n),Qa.subVectors(e,n);const l=Ss.dot(Qa),c=Es.dot(Qa);if(l<=0&&c<=0)return t.copy(n);el.subVectors(e,i);const h=Ss.dot(el),d=Es.dot(el);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ss,o);tl.subVectors(e,s);const f=Ss.dot(tl),g=Es.dot(tl);if(g>=0&&f<=g)return t.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Es,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Qh.subVectors(s,i),a=(d-h)/(d-h+(f-g)),t.copy(i).addScaledVector(Qh,a);const p=1/(m+_+u);return o=_*p,a=u*p,t.copy(n).addScaledVector(Ss,o).addScaledVector(Es,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},bo={h:0,s:0,l:0};function rl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class we{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=Yc(e,1),t=Ve(t,0,1),n=Ve(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=rl(o,s,e+1/3),this.g=rl(o,s,e),this.b=rl(o,s,e-1/3)}return Ke.toWorkingColorSpace(this,i),this}setStyle(e,t=Tt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){const n=vf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Ke.fromWorkingColorSpace($t.copy(this),e),Math.round(Ve($t.r*255,0,255))*65536+Math.round(Ve($t.g*255,0,255))*256+Math.round(Ve($t.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace($t.copy(this),t);const n=$t.r,i=$t.g,s=$t.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Tt){Ke.fromWorkingColorSpace($t.copy(this),e);const t=$t.r,n=$t.g,i=$t.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(bo);const n=Wr(Si.h,bo.h,t),i=Wr(Si.s,bo.s,t),s=Wr(Si.l,bo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new we;we.NAMES=vf;let Wm=0;class Xn extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=os,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Dl,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pl&&(n.blendSrc=this.blendSrc),this.blendDst!==Dl&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ht extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ft=new T,wo=new Ce;class Nt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gc&&(e.usage=this.usage),e}}class yf extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Mf extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Xm=0;const Tn=new Ue,ol=new _t,bs=new T,xn=new mn,Er=new mn,Wt=new T;class Pt extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?Mf:yf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Fe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(xn.min,Er.min),xn.expandByPoint(Wt),Wt.addVectors(xn.max,Er.max),xn.expandByPoint(Wt)):(xn.expandByPoint(Er.min),xn.expandByPoint(Er.max))}xn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Wt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Wt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Wt.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(e,c),Wt.add(bs)),i=Math.max(i,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new T,l[I]=new T;const c=new T,h=new T,d=new T,u=new Ce,f=new Ce,g=new Ce,_=new T,m=new T;function p(I,b,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,y),u.fromBufferAttribute(s,I),f.fromBufferAttribute(s,b),g.fromBufferAttribute(s,y),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(_),a[b].add(_),a[y].add(_),l[I].add(m),l[b].add(m),l[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,b=E.length;I<b;++I){const y=E[I],P=y.start,z=y.count;for(let U=P,G=P+z;U<G;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const S=new T,v=new T,A=new T,R=new T;function C(I){A.fromBufferAttribute(i,I),R.copy(A);const b=a[I];S.copy(b),S.sub(A.multiplyScalar(A.dot(b))).normalize(),v.crossVectors(R,b);const P=v.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,P)}for(let I=0,b=E.length;I<b;++I){const y=E[I],P=y.start,z=y.count;for(let U=P,G=P+z;U<G;U+=3)C(e.getX(U+0)),C(e.getX(U+1)),C(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new T,s=new T,o=new T,a=new T,l=new T,c=new T,h=new T,d=new T;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Nt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ed=new Ue,Yi=new Ra,To=new Jn,td=new T,Ao=new T,Ro=new T,Co=new T,al=new T,Lo=new T,nd=new T,Io=new T;class oe extends _t{constructor(e=new Pt,t=new ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){Lo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],d=s[l];h!==0&&(al.fromBufferAttribute(d,e),o?Lo.addScaledVector(al,h):Lo.addScaledVector(al.sub(t),h))}t.add(Lo)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),Yi.copy(e.ray).recast(e.near),!(To.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(To,td)===null||Yi.origin.distanceToSquared(td)>(e.far-e.near)**2))&&(ed.copy(s).invert(),Yi.copy(e.ray).applyMatrix4(ed),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=E,A=S;v<A;v+=3){const R=a.getX(v),C=a.getX(v+1),I=a.getX(v+2);i=Po(this,p,e,n,c,h,d,R,C,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const E=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);i=Po(this,o,e,n,c,h,d,E,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=E,A=S;v<A;v+=3){const R=v,C=v+1,I=v+2;i=Po(this,p,e,n,c,h,d,R,C,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const E=m,S=m+1,v=m+2;i=Po(this,o,e,n,c,h,d,E,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function qm(r,e,t,n,i,s,o,a){let l;if(e.side===an?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===$n,a),l===null)return null;Io.copy(a),Io.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Io);return c<t.near||c>t.far?null:{distance:c,point:Io.clone(),object:r}}function Po(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Ao),r.getVertexPosition(l,Ro),r.getVertexPosition(c,Co);const h=qm(r,e,t,n,Ao,Ro,Co,nd);if(h){const d=new T;Ln.getBarycoord(nd,Ao,Ro,Co,d),i&&(h.uv=Ln.getInterpolatedAttribute(i,a,l,c,d,new Ce)),s&&(h.uv1=Ln.getInterpolatedAttribute(s,a,l,c,d,new Ce)),o&&(h.normal=Ln.getInterpolatedAttribute(o,a,l,c,d,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new T,materialIndex:0};Ln.getNormal(Ao,Ro,Co,u.normal),h.face=u,h.barycoord=d}return h}class vt extends Pt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2));function g(_,m,p,E,S,v,A,R,C,I,b){const y=v/C,P=A/I,z=v/2,U=A/2,G=R/2,V=C+1,q=I+1;let Y=0,W=0;const ee=new T;for(let fe=0;fe<q;fe++){const Se=fe*P-U;for(let He=0;He<V;He++){const ft=He*y-z;ee[_]=ft*E,ee[m]=Se*S,ee[p]=G,c.push(ee.x,ee.y,ee.z),ee[_]=0,ee[m]=0,ee[p]=R>0?1:-1,h.push(ee.x,ee.y,ee.z),d.push(He/C),d.push(1-fe/I),Y+=1}}for(let fe=0;fe<I;fe++)for(let Se=0;Se<C;Se++){const He=u+Se+V*fe,ft=u+Se+V*(fe+1),K=u+(Se+1)+V*(fe+1),ne=u+(Se+1)+V*fe;l.push(He,ft,ne),l.push(ft,K,ne),W+=6}a.addGroup(f,W,b),f+=W,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function sr(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function sn(r){const e={};for(let t=0;t<r.length;t++){const n=sr(r[t]);for(const i in n)e[i]=n[i]}return e}function Ym(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Sf(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const jm={clone:sr,merge:sn};var Km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zi extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Km,this.fragmentShader=Zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=Ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ef extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new T,id=new Ce,sd=new Ce;class on extends Ef{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,id,sd),t.subVectors(sd,id)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Vr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ws=-90,Ts=1;class $m extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new on(ws,Ts,e,t);i.layers=this.layers,this.add(i);const s=new on(ws,Ts,e,t);s.layers=this.layers,this.add(s);const o=new on(ws,Ts,e,t);o.layers=this.layers,this.add(o);const a=new on(ws,Ts,e,t);a.layers=this.layers,this.add(a);const l=new on(ws,Ts,e,t);l.layers=this.layers,this.add(l);const c=new on(ws,Ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class bf extends Ht{constructor(e,t,n,i,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Qs,super(e,t,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jm extends hs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new bf(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new vt(5,5,5),s=new zi({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ni});s.uniforms.tEquirect.value=t;const o=new oe(i,s),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=Mn),new $m(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}class zs{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new zs(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qm extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class wf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gc,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const tn=new T;class io{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new io(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ns extends Xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let As;const br=new T,Rs=new T,Cs=new T,Ls=new Ce,wr=new Ce,Tf=new Ue,Do=new T,Tr=new T,Uo=new T,rd=new Ce,ll=new Ce,od=new Ce;class kr extends _t{constructor(e=new ns){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wf(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new io(n,3,0,!1)),As.setAttribute("uv",new io(n,2,3,!1))}this.geometry=As,this.material=e,this.center=new Ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),Tf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;No(Do.set(-.5,-.5,0),Cs,o,Rs,i,s),No(Tr.set(.5,-.5,0),Cs,o,Rs,i,s),No(Uo.set(.5,.5,0),Cs,o,Rs,i,s),rd.set(0,0),ll.set(1,0),od.set(1,1);let a=e.ray.intersectTriangle(Do,Tr,Uo,!1,br);if(a===null&&(No(Tr.set(-.5,.5,0),Cs,o,Rs,i,s),ll.set(0,1),a=e.ray.intersectTriangle(Do,Uo,Tr,!1,br),a===null))return;const l=e.ray.origin.distanceTo(br);l<e.near||l>e.far||t.push({distance:l,point:br.clone(),uv:Ln.getInterpolation(br,Do,Tr,Uo,rd,ll,od,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function No(r,e,t,n,i,s){Ls.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(wr.x=s*Ls.x-i*Ls.y,wr.y=i*Ls.x+s*Ls.y):wr.copy(Ls),r.copy(e),r.x+=wr.x,r.y+=wr.y,r.applyMatrix4(Tf)}const ad=new T,ld=new tt,cd=new tt,e0=new T,hd=new Ue,Bo=new T,cl=new Jn,dd=new Ue,hl=new Ra;class t0 extends oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Oh,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bo),this.boundingBox.expandByPoint(Bo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bo),this.boundingSphere.expandByPoint(Bo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cl.copy(this.boundingSphere),cl.applyMatrix4(i),e.ray.intersectsSphere(cl)!==!1&&(dd.copy(i).invert(),hl.copy(e.ray).applyMatrix4(dd),!(this.boundingBox!==null&&hl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Oh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$p?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;ld.fromBufferAttribute(i.attributes.skinIndex,e),cd.fromBufferAttribute(i.attributes.skinWeight,e),ad.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=cd.getComponent(s);if(o!==0){const a=ld.getComponent(s);hd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(e0.copy(ad).applyMatrix4(hd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Af extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Rf extends Ht{constructor(e=null,t=1,n=1,i,s,o,a,l,c=ln,h=ln,d,u){super(null,o,a,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ud=new Ue,n0=new Ue;class jc{constructor(e=[],t=[]){this.uuid=Wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:n0;ud.multiplyMatrices(a,t[s]),ud.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new jc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Rf(t,e,e,In,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Af),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class xc extends Nt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Is=new Ue,fd=new Ue,Fo=[],pd=new mn,i0=new Ue,Ar=new oe,Rr=new Jn;class Hs extends oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,i0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),pd.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(pd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Rr.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Is),fd.multiplyMatrices(n,Is),Ar.matrixWorld=fd,Ar.raycast(e,Fo);for(let o=0,a=Fo.length;o<a;o++){const l=Fo[o];l.instanceId=s,l.object=this,t.push(l)}Fo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rf(new Float32Array(i*this.count),i,this.count,Hc,Gn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const dl=new T,s0=new T,r0=new Fe;class Qi{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=dl.subVectors(n,t).cross(s0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(dl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||r0.getNormalMatrix(e),i=this.coplanarPoint(dl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new Jn,Oo=new T;class Kc{constructor(e=new Qi,t=new Qi,n=new Qi,i=new Qi,s=new Qi,o=new Qi){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi){const n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],E=i[13],S=i[14],v=i[15];if(n[0].setComponents(l-s,u-c,m-f,v-p).normalize(),n[1].setComponents(l+s,u+c,m+f,v+p).normalize(),n[2].setComponents(l+o,u+h,m+g,v+E).normalize(),n[3].setComponents(l-o,u-h,m-g,v-E).normalize(),n[4].setComponents(l-a,u-d,m-_,v-S).normalize(),t===fi)n[5].setComponents(l+a,u+d,m+_,v+S).normalize();else if(t===fa)n[5].setComponents(a,d,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Oo.x=i.normal.x>0?e.max.x:e.min.x,Oo.y=i.normal.y>0?e.max.y:e.min.y,Oo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zc extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const pa=new T,ma=new T,md=new Ue,Cr=new Ra,ko=new Jn,ul=new T,gd=new T;class $c extends _t{constructor(e=new Pt,t=new Zc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)pa.fromBufferAttribute(t,i-1),ma.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=pa.distanceTo(ma);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(i),ko.radius+=s,e.ray.intersectsSphere(ko)===!1)return;md.copy(i).invert(),Cr.copy(e.ray).applyMatrix4(md);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),E=h.getX(_+1),S=zo(this,e,Cr,l,p,E);S&&t.push(S)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=zo(this,e,Cr,l,_,m);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=zo(this,e,Cr,l,_,_+1);p&&t.push(p)}if(this.isLineLoop){const _=zo(this,e,Cr,l,g-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function zo(r,e,t,n,i,s){const o=r.geometry.attributes.position;if(pa.fromBufferAttribute(o,i),ma.fromBufferAttribute(o,s),t.distanceSqToSegment(pa,ma,ul,gd)>n)return;ul.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(ul);if(!(l<e.near||l>e.far))return{distance:l,point:gd.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const _d=new T,xd=new T;class Cf extends $c{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)_d.fromBufferAttribute(t,i),xd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_d.distanceTo(xd);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class o0 extends $c{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Jc extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const vd=new Ue,vc=new Ra,Ho=new Jn,Go=new T;class Lf extends _t{constructor(e=new Pt,t=new Jc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(i),Ho.radius+=s,e.ray.intersectsSphere(Ho)===!1)return;vd.copy(i).invert(),vc.copy(e.ray).applyMatrix4(vd);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,_=f;g<_;g++){const m=c.getX(g);Go.fromBufferAttribute(d,m),yd(Go,m,l,i,e,t,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,_=f;g<_;g++)Go.fromBufferAttribute(d,g),yd(Go,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function yd(r,e,t,n,i,s,o){const a=vc.distanceSqToPoint(r);if(a<t){const l=new T;vc.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class qt extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}}class a0 extends Ht{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class If extends Ht{constructor(e,t,n,i,s,o,a,l,c,h=Xs){if(h!==Xs&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xs&&(n=cs),n===void 0&&h===nr&&(n=tr),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Qc extends Pt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new T,h=new Ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ut extends Pt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=n/2;let p=0;E(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(f,2));function E(){const v=new T,A=new T;let R=0;const C=(t-e)/n;for(let I=0;I<=s;I++){const b=[],y=I/s,P=y*(t-e)+e;for(let z=0;z<=i;z++){const U=z/i,G=U*l+a,V=Math.sin(G),q=Math.cos(G);A.x=P*V,A.y=-y*n+m,A.z=P*q,d.push(A.x,A.y,A.z),v.set(V,C,q).normalize(),u.push(v.x,v.y,v.z),f.push(U,1-y),b.push(g++)}_.push(b)}for(let I=0;I<i;I++)for(let b=0;b<s;b++){const y=_[b][I],P=_[b+1][I],z=_[b+1][I+1],U=_[b][I+1];(e>0||b!==0)&&(h.push(y,P,U),R+=3),(t>0||b!==s-1)&&(h.push(P,z,U),R+=3)}c.addGroup(p,R,0),p+=R}function S(v){const A=g,R=new Ce,C=new T;let I=0;const b=v===!0?e:t,y=v===!0?1:-1;for(let z=1;z<=i;z++)d.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),g++;const P=g;for(let z=0;z<=i;z++){const G=z/i*l+a,V=Math.cos(G),q=Math.sin(G);C.x=b*q,C.y=m*y,C.z=b*V,d.push(C.x,C.y,C.z),u.push(0,y,0),R.x=V*.5+.5,R.y=q*.5*y+.5,f.push(R.x,R.y),g++}for(let z=0;z<i;z++){const U=A+z,G=P+z;v===!0?h.push(G,G+1,U):h.push(G+1,G,U),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ca extends Ut{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ca(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class La extends Pt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const S=new T,v=new T,A=new T;for(let R=0;R<t.length;R+=3)f(t[R+0],S),f(t[R+1],v),f(t[R+2],A),l(S,v,A,E)}function l(E,S,v,A){const R=A+1,C=[];for(let I=0;I<=R;I++){C[I]=[];const b=E.clone().lerp(v,I/R),y=S.clone().lerp(v,I/R),P=R-I;for(let z=0;z<=P;z++)z===0&&I===R?C[I][z]=b:C[I][z]=b.clone().lerp(y,z/P)}for(let I=0;I<R;I++)for(let b=0;b<2*(R-I)-1;b++){const y=Math.floor(b/2);b%2===0?(u(C[I][y+1]),u(C[I+1][y]),u(C[I][y])):(u(C[I][y+1]),u(C[I+1][y+1]),u(C[I+1][y]))}}function c(E){const S=new T;for(let v=0;v<s.length;v+=3)S.x=s[v+0],S.y=s[v+1],S.z=s[v+2],S.normalize().multiplyScalar(E),s[v+0]=S.x,s[v+1]=S.y,s[v+2]=S.z}function h(){const E=new T;for(let S=0;S<s.length;S+=3){E.x=s[S+0],E.y=s[S+1],E.z=s[S+2];const v=m(E)/2/Math.PI+.5,A=p(E)/Math.PI+.5;o.push(v,1-A)}g(),d()}function d(){for(let E=0;E<o.length;E+=6){const S=o[E+0],v=o[E+2],A=o[E+4],R=Math.max(S,v,A),C=Math.min(S,v,A);R>.9&&C<.1&&(S<.2&&(o[E+0]+=1),v<.2&&(o[E+2]+=1),A<.2&&(o[E+4]+=1))}}function u(E){s.push(E.x,E.y,E.z)}function f(E,S){const v=E*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function g(){const E=new T,S=new T,v=new T,A=new T,R=new Ce,C=new Ce,I=new Ce;for(let b=0,y=0;b<s.length;b+=9,y+=6){E.set(s[b+0],s[b+1],s[b+2]),S.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),R.set(o[y+0],o[y+1]),C.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),A.copy(E).add(S).add(v).divideScalar(3);const P=m(A);_(R,y+0,E,P),_(C,y+2,S,P),_(I,y+4,v,P)}}function _(E,S,v,A){A<0&&E.x===1&&(o[S]=E.x-1),v.x===0&&v.z===0&&(o[S]=A/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new La(e.vertices,e.indices,e.radius,e.details)}}class Xr extends La{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Xr(e.radius,e.detail)}}class eh extends La{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new eh(e.radius,e.detail)}}class jt extends Pt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const E=p*u-o;for(let S=0;S<c;S++){const v=S*d-s;g.push(v,-E,0),_.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){const S=E+c*p,v=E+c*(p+1),A=E+1+c*(p+1),R=E+1+c*p;f.push(S,v,R),f.push(v,A,R)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.width,e.height,e.widthSegments,e.heightSegments)}}class co extends Pt{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let d=e;const u=(t-e)/i,f=new T,g=new Ce;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const E=p+m,S=E,v=E+n+1,A=E+n+2,R=E+1;a.push(S,v,R),a.push(v,A,R)}}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ss extends Pt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new T,u=new T,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const E=[],S=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){const R=A/t;d.x=-e*Math.cos(i+R*s)*Math.sin(o+S*a),d.y=e*Math.cos(o+S*a),d.z=e*Math.sin(i+R*s)*Math.sin(o+S*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(R+v,1-S),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){const S=h[p][E+1],v=h[p][E],A=h[p+1][E],R=h[p+1][E+1];(p!==0||o>0)&&f.push(S,v,R),(p!==n-1||l<Math.PI)&&f.push(v,A,R)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class th extends Pt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new T,d=new T,u=new T;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*s,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,E=(i+1)*f+g;o.push(_,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new th(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class pt extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ff,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qn extends pt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class l0 extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class c0 extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Vo(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function h0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function d0(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Md(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function Pf(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}class ho{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class u0 extends ho{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Os,endingEnd:Os}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ks:s=e,a=2*t-n;break;case da:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ks:o=e,l=2*n-t;break;case da:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,E=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,S=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let A=0;A!==a;++A)s[A]=p*o[h+A]+E*o[c+A]+S*o[l+A]+v*o[d+A];return s}}class Df extends ho{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}}class f0 extends ho{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ei{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vo(t,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vo(e.times,Array),values:Vo(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new f0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Df(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new u0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case eo:t=this.InterpolantFactoryMethodDiscrete;break;case to:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&h0(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ga,s=e.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){const _=t[d+g];if(_!==t[u+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=to;class fr extends ei{constructor(e,t,n){super(e,t,n)}}fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=eo;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;class Uf extends ei{}Uf.prototype.ValueTypeName="color";class rr extends ei{}rr.prototype.ValueTypeName="number";class p0 extends ho{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)kt.slerpFlat(s,0,o,c-a,o,c,l);return s}}class or extends ei{InterpolantFactoryMethodLinear(e){return new p0(this.times,this.values,this.getValueSize(),e)}}or.prototype.ValueTypeName="quaternion";or.prototype.InterpolantFactoryMethodSmooth=void 0;class pr extends ei{constructor(e,t,n){super(e,t,n)}}pr.prototype.ValueTypeName="string";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=eo;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;class ar extends ei{}ar.prototype.ValueTypeName="vector";class yc{constructor(e="",t=-1,n=[],i=qc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Wn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(g0(n[o]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(ei.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=d0(l);l=Md(l,1,h),c=Md(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new rr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(s);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,g,_){if(f.length!==0){const m=[],p=[];Pf(f,m,p,g),m.length!==0&&_.push(new d(u,m,p))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let _=0;_<u[g].morphTargets.length;_++)f[u[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let E=0;E!==u[g].morphTargets.length;++E){const S=u[g];m.push(S.time),p.push(S.morphTarget===_?1:0)}i.push(new rr(".morphTargetInfluence["+_+"]",m,p))}l=f.length*o}else{const f=".bones["+t[d].name+"]";n(ar,f+".position",u,"pos",i),n(or,f+".quaternion",u,"rot",i),n(ar,f+".scale",u,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function m0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rr;case"vector":case"vector2":case"vector3":case"vector4":return ar;case"color":return Uf;case"quaternion":return or;case"bool":case"boolean":return fr;case"string":return pr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function g0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=m0(r.type);if(r.times===void 0){const t=[],n=[];Pf(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const Ci={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class _0{constructor(e,t,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const x0=new _0;class mr{constructor(e){this.manager=e!==void 0?e:x0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}mr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ai={};class v0 extends Error{constructor(e,t){super(e),this.response=t}}class Nf extends mr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Ci.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(ai[e]!==void 0){ai[e].push({onLoad:t,onProgress:n,onError:i});return}ai[e]=[],ai[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ai[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){E();function E(){d.read().then(({done:S,value:v})=>{if(S)p.close();else{_+=v.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let R=0,C=h.length;R<C;R++){const I=h[R];I.onProgress&&I.onProgress(A)}p.enqueue(v),E()}},S=>{p.error(S)})}}});return new Response(m)}else throw new v0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ci.add(e,c);const h=ai[e];delete ai[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=ai[e];if(h===void 0)throw this.manager.itemError(e),c;delete ai[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class y0 extends mr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ci.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=no("img");function l(){h(),Ci.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),i&&i(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class Ia extends mr{constructor(e){super(e)}load(e,t,n,i){const s=new Ht,o=new y0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Pa extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class M0 extends Pa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const fl=new Ue,Sd=new T,Ed=new T;class nh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kc,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sd),Ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ed),t.updateMatrixWorld(),fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class S0 extends nh{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ir*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Bf extends Pa{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new S0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const bd=new Ue,Lr=new T,pl=new T;class E0 extends nh{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lr),pl.copy(n.position),pl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(pl),n.updateMatrixWorld(),i.makeTranslation(-Lr.x,-Lr.y,-Lr.z),bd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bd)}}class Ai extends Pa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new E0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ih extends Ef{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class b0 extends nh{constructor(){super(new ih(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mc extends Pa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new b0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class qr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class w0 extends mr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ci.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ci.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ci.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Ci.add(e,l),s.manager.itemStart(e)}}class T0 extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class A0{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){kt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const o=this._workIndex*s;kt.multiplyQuaternionsFlat(e,o,e,t,e,n),kt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const sh="\\[\\]\\.:\\/",R0=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",C0="[^"+sh.replace("\\.","")+"]",L0=/((?:WC+[\/:])*)/.source.replace("WC",rh),I0=/(WCOD+)?/.source.replace("WCOD",C0),P0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),D0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),U0=new RegExp("^"+L0+I0+P0+D0+"$"),N0=["material","materials","bones","map"];class B0{constructor(e,t,n){const i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class st{constructor(e,t,n){this.path=t,this.parsedPath=n||st.parseTrackName(t),this.node=st.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new st.Composite(e,t,n):new st(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(R0,"")}static parseTrackName(e){const t=U0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);N0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=st.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}st.Composite=B0;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class F0{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,o=s.length,a=new Array(o),l={endingStart:Os,endingEnd:Os};for(let c=0;c!==o;++c){const h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Qr,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Qp:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case qc:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const o=n===Jp;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===Xc){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=ks,i.endingEnd=ks):(e?i.endingStart=this.zeroSlopeAtStart?ks:Os:i.endingStart=da,t?i.endingEnd=this.zeroSlopeAtEnd?ks:Os:i.endingEnd=da)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}}const O0=new Float32Array(1);class Ff extends ds{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==s;++d){const u=i[d],f=u.name;let g=h[f];if(g!==void 0)++g.referenceCount,o[d]=g;else{if(g=o[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const _=t&&t._propertyBindings[d].binding.parsedPath;g=new A0(st.create(n,f,_),u.ValueTypeName,u.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[d]=g}a[d].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const d=a.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Df(new Float32Array(2),new Float32Array(2),1,O0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let o=typeof e=="string"?yc.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=qc),l!==void 0){const d=l.actionByRoot[s];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new F0(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?yc.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function wd(r,e,t,n){const i=k0(n);switch(t){case of:return r*e;case lf:return r*e;case cf:return r*e*2;case Hc:return r*e/i.components*i.byteLength;case Gc:return r*e/i.components*i.byteLength;case hf:return r*e*2/i.components*i.byteLength;case Vc:return r*e*2/i.components*i.byteLength;case af:return r*e*3/i.components*i.byteLength;case In:return r*e*4/i.components*i.byteLength;case Wc:return r*e*4/i.components*i.byteLength;case ea:case ta:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Wl:case ql:return Math.max(r,16)*Math.max(e,8)/4;case Vl:case Xl:return Math.max(r,8)*Math.max(e,8)/2;case Yl:case jl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Kl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case ec:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case tc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case nc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case ic:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case sc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case rc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case oc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case ac:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case lc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case cc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case sa:case hc:case dc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case df:case uc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case fc:case pc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function k0(r){switch(r){case _i:case nf:return{byteLength:1,components:1};case Jr:case sf:case lo:return{byteLength:2,components:1};case kc:case zc:return{byteLength:2,components:4};case cs:case Oc:case Gn:return{byteLength:4,components:1};case rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bc);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Of(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function z0(r){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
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
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K0=`#ifdef USE_BATCHING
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
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eg=`#ifdef USE_IRIDESCENCE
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
#endif`,tg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hg=`#define PI 3.141592653589793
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
} // validated`,dg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ug=`vec3 transformedNormal = objectNormal;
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
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_g="gl_FragColor = linearToOutputTexel( gl_FragColor );",xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pg=`uniform bool receiveShadow;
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
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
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
#endif`,kg=`struct PhysicalMaterial {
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
}`,zg=`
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zg=`#if defined( USE_POINTS_UV )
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
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`#ifdef USE_MORPHTARGETS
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
#endif`,i_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c_=`#ifdef USE_NORMALMAP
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
#endif`,h_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,__=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w_=`float getShadowMask() {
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
}`,T_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,R_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,L_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H_=`uniform sampler2D t2D;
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`#include <common>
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
}`,Y_=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,j_=`#define DISTANCE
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
}`,K_=`#define DISTANCE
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`uniform float scale;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,tx=`uniform vec3 diffuse;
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define MATCAP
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
}`,rx=`#define MATCAP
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
}`,ox=`#define NORMAL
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
}`,ax=`#define NORMAL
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
}`,lx=`#define PHONG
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
}`,cx=`#define PHONG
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
}`,hx=`#define STANDARD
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
}`,dx=`#define STANDARD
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
}`,ux=`#define TOON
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
}`,fx=`#define TOON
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
}`,px=`uniform float size;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,_x=`uniform vec3 color;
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
}`,xx=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:H0,alphahash_pars_fragment:G0,alphamap_fragment:V0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:Y0,aomap_pars_fragment:j0,batching_pars_vertex:K0,batching_vertex:Z0,begin_vertex:$0,beginnormal_vertex:J0,bsdfs:Q0,iridescence_fragment:eg,bumpmap_pars_fragment:tg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:sg,clipping_planes_vertex:rg,color_fragment:og,color_pars_fragment:ag,color_pars_vertex:lg,color_vertex:cg,common:hg,cube_uv_reflection_fragment:dg,defaultnormal_vertex:ug,displacementmap_pars_vertex:fg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:_g,colorspace_pars_fragment:xg,envmap_fragment:vg,envmap_common_pars_fragment:yg,envmap_pars_fragment:Mg,envmap_pars_vertex:Sg,envmap_physical_pars_fragment:Dg,envmap_vertex:Eg,fog_vertex:bg,fog_pars_vertex:wg,fog_fragment:Tg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Lg,lights_lambert_pars_fragment:Ig,lights_pars_begin:Pg,lights_toon_fragment:Ug,lights_toon_pars_fragment:Ng,lights_phong_fragment:Bg,lights_phong_pars_fragment:Fg,lights_physical_fragment:Og,lights_physical_pars_fragment:kg,lights_fragment_begin:zg,lights_fragment_maps:Hg,lights_fragment_end:Gg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Wg,logdepthbuf_pars_vertex:Xg,logdepthbuf_vertex:qg,map_fragment:Yg,map_pars_fragment:jg,map_particle_fragment:Kg,map_particle_pars_fragment:Zg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:Jg,morphinstance_vertex:Qg,morphcolor_vertex:e_,morphnormal_vertex:t_,morphtarget_pars_vertex:n_,morphtarget_vertex:i_,normal_fragment_begin:s_,normal_fragment_maps:r_,normal_pars_fragment:o_,normal_pars_vertex:a_,normal_vertex:l_,normalmap_pars_fragment:c_,clearcoat_normal_fragment_begin:h_,clearcoat_normal_fragment_maps:d_,clearcoat_pars_fragment:u_,iridescence_pars_fragment:f_,opaque_fragment:p_,packing:m_,premultiplied_alpha_fragment:g_,project_vertex:__,dithering_fragment:x_,dithering_pars_fragment:v_,roughnessmap_fragment:y_,roughnessmap_pars_fragment:M_,shadowmap_pars_fragment:S_,shadowmap_pars_vertex:E_,shadowmap_vertex:b_,shadowmask_pars_fragment:w_,skinbase_vertex:T_,skinning_pars_vertex:A_,skinning_vertex:R_,skinnormal_vertex:C_,specularmap_fragment:L_,specularmap_pars_fragment:I_,tonemapping_fragment:P_,tonemapping_pars_fragment:D_,transmission_fragment:U_,transmission_pars_fragment:N_,uv_pars_fragment:B_,uv_pars_vertex:F_,uv_vertex:O_,worldpos_vertex:k_,background_vert:z_,background_frag:H_,backgroundCube_vert:G_,backgroundCube_frag:V_,cube_vert:W_,cube_frag:X_,depth_vert:q_,depth_frag:Y_,distanceRGBA_vert:j_,distanceRGBA_frag:K_,equirect_vert:Z_,equirect_frag:$_,linedashed_vert:J_,linedashed_frag:Q_,meshbasic_vert:ex,meshbasic_frag:tx,meshlambert_vert:nx,meshlambert_frag:ix,meshmatcap_vert:sx,meshmatcap_frag:rx,meshnormal_vert:ox,meshnormal_frag:ax,meshphong_vert:lx,meshphong_frag:cx,meshphysical_vert:hx,meshphysical_frag:dx,meshtoon_vert:ux,meshtoon_frag:fx,points_vert:px,points_frag:mx,shadow_vert:gx,shadow_frag:_x,sprite_vert:xx,sprite_frag:vx},ie={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Yn={basic:{uniforms:sn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:sn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new we(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:sn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:sn([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:sn([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new we(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:sn([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:sn([ie.points,ie.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:sn([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:sn([ie.common,ie.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:sn([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:sn([ie.sprite,ie.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:sn([ie.common,ie.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:sn([ie.lights,ie.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Yn.physical={uniforms:sn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const Wo={r:0,b:0,g:0},Ki=new pn,yx=new Ue;function Mx(r,e,t,n,i,s,o){const a=new we(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function _(S){let v=!1;const A=g(S);A===null?p(a,l):A&&A.isColor&&(p(A,1),v=!0);const R=r.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(S,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===Aa)?(h===void 0&&(h=new oe(new vt(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:sr(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ki.copy(v.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yx.makeRotationFromEuler(Ki)),h.material.toneMapped=Ke.getTransfer(A.colorSpace)!==dt,(d!==A||u!==A.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=A,u=A.version,f=r.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new oe(new jt(2,2),new zi({name:"BackgroundMaterial",uniforms:sr(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(A.colorSpace)!==dt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||u!==A.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=A,u=A.version,f=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,v){S.getRGB(Wo,Sf(r)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,v,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:_,addToRenderList:m,dispose:E}}function Sx(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,o=!1;function a(y,P,z,U,G){let V=!1;const q=d(U,z,P);s!==q&&(s=q,c(s.object)),V=f(y,U,z,G),V&&g(y,U,z,G),G!==null&&e.update(G,r.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(y,P,z,U),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function d(y,P,z){const U=z.wireframe===!0;let G=n[y.id];G===void 0&&(G={},n[y.id]=G);let V=G[P.id];V===void 0&&(V={},G[P.id]=V);let q=V[U];return q===void 0&&(q=u(l()),V[U]=q),q}function u(y){const P=[],z=[],U=[];for(let G=0;G<t;G++)P[G]=0,z[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,P,z,U){const G=s.attributes,V=P.attributes;let q=0;const Y=z.getAttributes();for(const W in Y)if(Y[W].location>=0){const fe=G[W];let Se=V[W];if(Se===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(Se=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(Se=y.instanceColor)),fe===void 0||fe.attribute!==Se||Se&&fe.data!==Se.data)return!0;q++}return s.attributesNum!==q||s.index!==U}function g(y,P,z,U){const G={},V=P.attributes;let q=0;const Y=z.getAttributes();for(const W in Y)if(Y[W].location>=0){let fe=V[W];fe===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(fe=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(fe=y.instanceColor));const Se={};Se.attribute=fe,fe&&fe.data&&(Se.data=fe.data),G[W]=Se,q++}s.attributes=G,s.attributesNum=q,s.index=U}function _(){const y=s.newAttributes;for(let P=0,z=y.length;P<z;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){const z=s.newAttributes,U=s.enabledAttributes,G=s.attributeDivisors;z[y]=1,U[y]===0&&(r.enableVertexAttribArray(y),U[y]=1),G[y]!==P&&(r.vertexAttribDivisor(y,P),G[y]=P)}function E(){const y=s.newAttributes,P=s.enabledAttributes;for(let z=0,U=P.length;z<U;z++)P[z]!==y[z]&&(r.disableVertexAttribArray(z),P[z]=0)}function S(y,P,z,U,G,V,q){q===!0?r.vertexAttribIPointer(y,P,z,G,V):r.vertexAttribPointer(y,P,z,U,G,V)}function v(y,P,z,U){_();const G=U.attributes,V=z.getAttributes(),q=P.defaultAttributeValues;for(const Y in V){const W=V[Y];if(W.location>=0){let ee=G[Y];if(ee===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),ee!==void 0){const fe=ee.normalized,Se=ee.itemSize,He=e.get(ee);if(He===void 0)continue;const ft=He.buffer,K=He.type,ne=He.bytesPerElement,ve=K===r.INT||K===r.UNSIGNED_INT||ee.gpuType===Oc;if(ee.isInterleavedBufferAttribute){const ae=ee.data,Re=ae.stride,Ne=ee.offset;if(ae.isInstancedInterleavedBuffer){for(let Ge=0;Ge<W.locationSize;Ge++)p(W.location+Ge,ae.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ge=0;Ge<W.locationSize;Ge++)m(W.location+Ge);r.bindBuffer(r.ARRAY_BUFFER,ft);for(let Ge=0;Ge<W.locationSize;Ge++)S(W.location+Ge,Se/W.locationSize,K,fe,Re*ne,(Ne+Se/W.locationSize*Ge)*ne,ve)}else{if(ee.isInstancedBufferAttribute){for(let ae=0;ae<W.locationSize;ae++)p(W.location+ae,ee.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ae=0;ae<W.locationSize;ae++)m(W.location+ae);r.bindBuffer(r.ARRAY_BUFFER,ft);for(let ae=0;ae<W.locationSize;ae++)S(W.location+ae,Se/W.locationSize,K,fe,Se*ne,Se/W.locationSize*ae*ne,ve)}}else if(q!==void 0){const fe=q[Y];if(fe!==void 0)switch(fe.length){case 2:r.vertexAttrib2fv(W.location,fe);break;case 3:r.vertexAttrib3fv(W.location,fe);break;case 4:r.vertexAttrib4fv(W.location,fe);break;default:r.vertexAttrib1fv(W.location,fe)}}}}E()}function A(){I();for(const y in n){const P=n[y];for(const z in P){const U=P[z];for(const G in U)h(U[G].object),delete U[G];delete P[z]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const z in P){const U=P[z];for(const G in U)h(U[G].object),delete U[G];delete P[z]}delete n[y.id]}function C(y){for(const P in n){const z=n[P];if(z[y.id]===void 0)continue;const U=z[y.id];for(const G in U)h(U[G].object),delete U[G];delete z[y.id]}}function I(){b(),o=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function Ex(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(r.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bx(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==In&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===lo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==_i&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Gn&&!I)}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),E=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,R=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:A,maxSamples:R}}function wx(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new Qi,a=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=r.get(d);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const E=s?0:n,S=E*4;let v=p.clippingState||null;l.value=v,v=h(g,u,S,f);for(let A=0;A!==S;++A)v[A]=t[A];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=f;S!==_;++S,v+=4)o.copy(d[S]).applyMatrix4(E,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Tx(r){let e=new WeakMap;function t(o,a){return a===Hl?o.mapping=Qs:a===Gl&&(o.mapping=er),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Hl||a===Gl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Jm(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Gs=4,Td=[.125,.215,.35,.446,.526,.582],is=20,ml=new ih,Ad=new we;let gl=null,_l=0,xl=0,vl=!1;const es=(1+Math.sqrt(5))/2,Ps=1/es,Rd=[new T(-es,Ps,0),new T(es,Ps,0),new T(-Ps,0,es),new T(Ps,0,es),new T(0,es,-Ps),new T(0,es,Ps),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class Cd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){gl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gl,_l,xl),this._renderer.xr.enabled=vl,e.scissorTest=!1,Xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:lo,format:In,colorSpace:cn,depthBuffer:!1},i=Ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ld(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ax(s)),this._blurMaterial=Rx(s,e,t)}return i}_compileMaterial(e){const t=new oe(this._lodPlanes[0],e);this._renderer.compile(t,ml)}_sceneToCubeUV(e,t,n,i){const a=new on(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Ad),h.toneMapping=Bi,h.autoClear=!1;const f=new ht({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new oe(new vt,f);let _=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(Ad),_=!0);for(let p=0;p<6;p++){const E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const S=this._cubeSize;Xo(i,E*S,p>2?S:0,S,S),h.setRenderTarget(i),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Qs||e.mapping===er;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Id());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Xo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ml)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Rd[(i-s-1)%Rd.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new oe(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*is-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):is;m>is&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${is}`);const p=[];let E=0;for(let C=0;C<is;++C){const I=C/_,b=Math.exp(-I*I/2);p.push(b),C===0?E+=b:C<m&&(E+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/E;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;const v=this._sizeLods[i],A=3*v*(i>S-Gs?i-S+Gs:0),R=4*(this._cubeSize-v);Xo(t,A,R,3*v,2*v),l.setRenderTarget(t),l.render(d,ml)}}function Ax(r){const e=[],t=[],n=[];let i=r;const s=r-Gs+1+Td.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>r-Gs?l=Td[o-r+Gs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*f),S=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let R=0;R<f;R++){const C=R%3*2/3-1,I=R>2?0:-1,b=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];E.set(b,_*g*R),S.set(u,m*g*R);const y=[R,R,R,R,R,R];v.set(y,p*g*R)}const A=new Pt;A.setAttribute("position",new Nt(E,_)),A.setAttribute("uv",new Nt(S,m)),A.setAttribute("faceIndex",new Nt(v,p)),e.push(A),i>Gs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ld(r,e,t){const n=new hs(r,e,t);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xo(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Rx(r,e,t){const n=new Float32Array(is),i=new T(0,1,0);return new zi({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:oh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Id(){return new zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Pd(){return new zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function oh(){return`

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
	`}function Cx(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Hl||l===Gl,h=l===Qs||l===er;if(c||h){let d=e.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Cd(r)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Cd(r)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Lx(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Fs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ix(r,e,t,n){const i={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],r.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const E=f.array;_=f.version;for(let S=0,v=E.length;S<v;S+=3){const A=E[S+0],R=E[S+1],C=E[S+2];u.push(A,R,R,C,C,A)}}else if(g!==void 0){const E=g.array;_=g.version;for(let S=0,v=E.length/3-1;S<v;S+=3){const A=S+0,R=S+1,C=S+2;u.push(A,R,R,C,C,A)}}else return;const m=new(mf(u)?Mf:yf)(u,1);m.version=_;const p=s.get(d);p&&e.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Px(r,e,t){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,f){r.drawElements(n,f,s,u*o),t.update(f,n,1)}function c(u,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,u*o,g),t.update(f,n,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(u,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*_[E];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Dx(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ux(r,e,t){const n=new WeakMap,i=new tt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let y=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let A=a.attributes.position.count*v,R=1;A>e.maxTextureSize&&(R=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const C=new Float32Array(A*R*4*d),I=new _f(C,A,R,d);I.type=Gn,I.needsUpdate=!0;const b=v*4;for(let P=0;P<d;P++){const z=p[P],U=E[P],G=S[P],V=A*R*4*P;for(let q=0;q<z.count;q++){const Y=q*b;g===!0&&(i.fromBufferAttribute(z,q),C[V+Y+0]=i.x,C[V+Y+1]=i.y,C[V+Y+2]=i.z,C[V+Y+3]=0),_===!0&&(i.fromBufferAttribute(U,q),C[V+Y+4]=i.x,C[V+Y+5]=i.y,C[V+Y+6]=i.z,C[V+Y+7]=0),m===!0&&(i.fromBufferAttribute(G,q),C[V+Y+8]=i.x,C[V+Y+9]=i.y,C[V+Y+10]=i.z,C[V+Y+11]=G.itemSize===4?i.w:1)}}u={count:d,texture:I,size:new Ce(A,R)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Nx(r,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const kf=new Ht,Dd=new If(1,1),zf=new _f,Hf=new Bm,Gf=new bf,Ud=[],Nd=[],Bd=new Float32Array(16),Fd=new Float32Array(9),Od=new Float32Array(4);function gr(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Ud[i];if(s===void 0&&(s=new Float32Array(i),Ud[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Gt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Vt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Da(r,e){let t=Nd[e];t===void 0&&(t=new Int32Array(e),Nd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Bx(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Fx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;r.uniform2fv(this.addr,e),Vt(t,e)}}function Ox(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;r.uniform3fv(this.addr,e),Vt(t,e)}}function kx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;r.uniform4fv(this.addr,e),Vt(t,e)}}function zx(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Od.set(n),r.uniformMatrix2fv(this.addr,!1,Od),Vt(t,n)}}function Hx(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Fd.set(n),r.uniformMatrix3fv(this.addr,!1,Fd),Vt(t,n)}}function Gx(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Bd.set(n),r.uniformMatrix4fv(this.addr,!1,Bd),Vt(t,n)}}function Vx(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Wx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;r.uniform2iv(this.addr,e),Vt(t,e)}}function Xx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;r.uniform3iv(this.addr,e),Vt(t,e)}}function qx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;r.uniform4iv(this.addr,e),Vt(t,e)}}function Yx(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function jx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;r.uniform2uiv(this.addr,e),Vt(t,e)}}function Kx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;r.uniform3uiv(this.addr,e),Vt(t,e)}}function Zx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;r.uniform4uiv(this.addr,e),Vt(t,e)}}function $x(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Dd.compareFunction=pf,s=Dd):s=kf,t.setTexture2D(e||s,i)}function Jx(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Hf,i)}function Qx(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Gf,i)}function ev(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||zf,i)}function tv(r){switch(r){case 5126:return Bx;case 35664:return Fx;case 35665:return Ox;case 35666:return kx;case 35674:return zx;case 35675:return Hx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return jx;case 36295:return Kx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return ev}}function nv(r,e){r.uniform1fv(this.addr,e)}function iv(r,e){const t=gr(e,this.size,2);r.uniform2fv(this.addr,t)}function sv(r,e){const t=gr(e,this.size,3);r.uniform3fv(this.addr,t)}function rv(r,e){const t=gr(e,this.size,4);r.uniform4fv(this.addr,t)}function ov(r,e){const t=gr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function av(r,e){const t=gr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function lv(r,e){const t=gr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function cv(r,e){r.uniform1iv(this.addr,e)}function hv(r,e){r.uniform2iv(this.addr,e)}function dv(r,e){r.uniform3iv(this.addr,e)}function uv(r,e){r.uniform4iv(this.addr,e)}function fv(r,e){r.uniform1uiv(this.addr,e)}function pv(r,e){r.uniform2uiv(this.addr,e)}function mv(r,e){r.uniform3uiv(this.addr,e)}function gv(r,e){r.uniform4uiv(this.addr,e)}function _v(r,e,t){const n=this.cache,i=e.length,s=Da(t,i);Gt(n,s)||(r.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||kf,s[o])}function xv(r,e,t){const n=this.cache,i=e.length,s=Da(t,i);Gt(n,s)||(r.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Hf,s[o])}function vv(r,e,t){const n=this.cache,i=e.length,s=Da(t,i);Gt(n,s)||(r.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Gf,s[o])}function yv(r,e,t){const n=this.cache,i=e.length,s=Da(t,i);Gt(n,s)||(r.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||zf,s[o])}function Mv(r){switch(r){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return ov;case 35675:return av;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return hv;case 35668:case 35672:return dv;case 35669:case 35673:return uv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return yv}}class Sv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tv(t.type)}}class Ev{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mv(t.type)}}class bv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const yl=/(\w+)(\])?(\[|\.)?/g;function kd(r,e){r.seq.push(e),r.map[e.id]=e}function wv(r,e,t){const n=r.name,i=n.length;for(yl.lastIndex=0;;){const s=yl.exec(n),o=yl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){kd(t,c===void 0?new Sv(a,r,e):new Ev(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new bv(a),kd(t,d)),t=d}}}class ra{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);wv(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function zd(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const Tv=37297;let Av=0;function Rv(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Hd=new Fe;function Cv(r){Ke._getMatrix(Hd,Ke.workingColorSpace,r);const e=`mat3( ${Hd.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(r)){case ua:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Gd(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+Rv(r.getShaderSource(e),o)}else return i}function Lv(r,e){const t=Cv(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Iv(r,e){let t;switch(e){case Xp:t="Linear";break;case qp:t="Reinhard";break;case Yp:t="Cineon";break;case Qu:t="ACESFilmic";break;case Kp:t="AgX";break;case Zp:t="Neutral";break;case jp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qo=new T;function Pv(){Ke.getLuminanceCoefficients(qo);const r=qo.x.toFixed(4),e=qo.y.toFixed(4),t=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function Uv(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Nv(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function zr(r){return r!==""}function Vd(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(r){return r.replace(Bv,Ov)}const Fv=new Map;function Ov(r,e){let t=ze[e];if(t===void 0){const n=Fv.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Sc(t)}const kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(r){return r.replace(kv,zv)}function zv(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function qd(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function Hv(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Fc?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===bp?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Gv(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Qs:case er:e="ENVMAP_TYPE_CUBE";break;case Aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vv(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case er:e="ENVMAP_MODE_REFRACTION";break}return e}function Wv(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ju:e="ENVMAP_BLENDING_MULTIPLY";break;case Vp:e="ENVMAP_BLENDING_MIX";break;case Wp:e="ENVMAP_BLENDING_ADD";break}return e}function Xv(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function qv(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Hv(t),c=Gv(t),h=Vv(t),d=Wv(t),u=Xv(t),f=Dv(t),g=Uv(s),_=i.createProgram();let m,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),p.length>0&&(p+=`
`)):(m=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),p=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?ze.tonemapping_pars_fragment:"",t.toneMapping!==Bi?Iv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Lv("linearToOutputTexel",t.outputColorSpace),Pv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),o=Sc(o),o=Vd(o,t),o=Wd(o,t),a=Sc(a),a=Vd(a,t),a=Wd(a,t),o=Xd(o),a=Xd(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=E+m+o,v=E+p+a,A=zd(i,i.VERTEX_SHADER,S),R=zd(i,i.FRAGMENT_SHADER,v);i.attachShader(_,A),i.attachShader(_,R),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(P){if(r.debug.checkShaderErrors){const z=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(A).trim(),G=i.getShaderInfoLog(R).trim();let V=!0,q=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,A,R);else{const Y=Gd(i,A,"vertex"),W=Gd(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+Y+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(U===""||G==="")&&(q=!1);q&&(P.diagnostics={runnable:V,programLog:z,vertexShader:{log:U,prefix:m},fragmentShader:{log:G,prefix:p}})}i.deleteShader(A),i.deleteShader(R),I=new ra(i,_),b=Nv(i,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,Tv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Av++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=R,this}let Yv=0;class jv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Kv(e),t.set(e,n)),n}}class Kv{constructor(e){this.id=Yv++,this.code=e,this.usedTimes=0}}function Zv(r,e,t,n,i,s,o){const a=new xf,l=new jv,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,P,z,U){const G=z.fog,V=U.geometry,q=b.isMeshStandardMaterial?z.environment:null,Y=(b.isMeshStandardMaterial?t:e).get(b.envMap||q),W=Y&&Y.mapping===Aa?Y.image.height:null,ee=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const fe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Se=fe!==void 0?fe.length:0;let He=0;V.morphAttributes.position!==void 0&&(He=1),V.morphAttributes.normal!==void 0&&(He=2),V.morphAttributes.color!==void 0&&(He=3);let ft,K,ne,ve;if(ee){const ot=Yn[ee];ft=ot.vertexShader,K=ot.fragmentShader}else ft=b.vertexShader,K=b.fragmentShader,l.update(b),ne=l.getVertexShaderID(b),ve=l.getFragmentShaderID(b);const ae=r.getRenderTarget(),Re=r.state.buffers.depth.getReversed(),Ne=U.isInstancedMesh===!0,Ge=U.isBatchedMesh===!0,bt=!!b.map,Ze=!!b.matcap,Dt=!!Y,D=!!b.aoMap,En=!!b.lightMap,qe=!!b.bumpMap,Ye=!!b.normalMap,Ee=!!b.displacementMap,yt=!!b.emissiveMap,Me=!!b.metalnessMap,L=!!b.roughnessMap,M=b.anisotropy>0,O=b.clearcoat>0,Z=b.dispersion>0,J=b.iridescence>0,j=b.sheen>0,ye=b.transmission>0,le=M&&!!b.anisotropyMap,pe=O&&!!b.clearcoatMap,$e=O&&!!b.clearcoatNormalMap,te=O&&!!b.clearcoatRoughnessMap,me=J&&!!b.iridescenceMap,Ae=J&&!!b.iridescenceThicknessMap,Ie=j&&!!b.sheenColorMap,ge=j&&!!b.sheenRoughnessMap,je=!!b.specularMap,ke=!!b.specularColorMap,xt=!!b.specularIntensityMap,N=ye&&!!b.transmissionMap,se=ye&&!!b.thicknessMap,X=!!b.gradientMap,$=!!b.alphaMap,he=b.alphaTest>0,ce=!!b.alphaHash,Oe=!!b.extensions;let At=Bi;b.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(At=r.toneMapping);const Kt={shaderID:ee,shaderType:b.type,shaderName:b.name,vertexShader:ft,fragmentShader:K,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:ve,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ge,batchingColor:Ge&&U._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&U.instanceColor!==null,instancingMorph:Ne&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ae===null?r.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:cn,alphaToCoverage:!!b.alphaToCoverage,map:bt,matcap:Ze,envMap:Dt,envMapMode:Dt&&Y.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:En,bumpMap:qe,normalMap:Ye,displacementMap:u&&Ee,emissiveMap:yt,normalMapObjectSpace:Ye&&b.normalMapType===im,normalMapTangentSpace:Ye&&b.normalMapType===ff,metalnessMap:Me,roughnessMap:L,anisotropy:M,anisotropyMap:le,clearcoat:O,clearcoatMap:pe,clearcoatNormalMap:$e,clearcoatRoughnessMap:te,dispersion:Z,iridescence:J,iridescenceMap:me,iridescenceThicknessMap:Ae,sheen:j,sheenColorMap:Ie,sheenRoughnessMap:ge,specularMap:je,specularColorMap:ke,specularIntensityMap:xt,transmission:ye,transmissionMap:N,thicknessMap:se,gradientMap:X,opaque:b.transparent===!1&&b.blending===os&&b.alphaToCoverage===!1,alphaMap:$,alphaTest:he,alphaHash:ce,combine:b.combine,mapUv:bt&&_(b.map.channel),aoMapUv:D&&_(b.aoMap.channel),lightMapUv:En&&_(b.lightMap.channel),bumpMapUv:qe&&_(b.bumpMap.channel),normalMapUv:Ye&&_(b.normalMap.channel),displacementMapUv:Ee&&_(b.displacementMap.channel),emissiveMapUv:yt&&_(b.emissiveMap.channel),metalnessMapUv:Me&&_(b.metalnessMap.channel),roughnessMapUv:L&&_(b.roughnessMap.channel),anisotropyMapUv:le&&_(b.anisotropyMap.channel),clearcoatMapUv:pe&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:$e&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ge&&_(b.sheenRoughnessMap.channel),specularMapUv:je&&_(b.specularMap.channel),specularColorMapUv:ke&&_(b.specularColorMap.channel),specularIntensityMapUv:xt&&_(b.specularIntensityMap.channel),transmissionMapUv:N&&_(b.transmissionMap.channel),thicknessMapUv:se&&_(b.thicknessMap.channel),alphaMapUv:$&&_(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ye||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(bt||$),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Re,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:He,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:At,decodeVideoTexture:bt&&b.map.isVideoTexture===!0&&Ke.getTransfer(b.map.colorSpace)===dt,decodeVideoTextureEmissive:yt&&b.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(b.emissiveMap.colorSpace)===dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ot,flipSided:b.side===an,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Oe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&b.extensions.multiDraw===!0||Ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function p(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)y.push(P),y.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(E(y,b),S(y,b),y.push(r.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function E(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const y=g[b.type];let P;if(y){const z=Yn[y];P=jm.clone(z.uniforms)}else P=b.uniforms;return P}function A(b,y){let P;for(let z=0,U=h.length;z<U;z++){const G=h[z];if(G.cacheKey===y){P=G,++P.usedTimes;break}}return P===void 0&&(P=new qv(r,y,b,s),h.push(P)),P}function R(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:I}}function $v(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Jv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Yd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function jd(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(d,u,f,g,_,m){let p=r[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},r[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),e++,p}function a(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||Jv),n.length>1&&n.sort(u||Yd),i.length>1&&i.sort(u||Yd)}function h(){for(let d=e,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Qv(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new jd,r.set(n,[o])):i>=s.length?(o=new jd,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function ey(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new we};break;case"SpotLight":t={position:new T,direction:new T,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new T,halfWidth:new T,halfHeight:new T};break}return r[e.id]=t,t}}}function ty(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let ny=0;function iy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function sy(r){const e=new ey,t=ty(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);const i=new T,s=new Ue,o=new Ue;function a(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,E=0,S=0,v=0,A=0,R=0,C=0;c.sort(iy);for(let b=0,y=c.length;b<y;b++){const P=c[b],z=P.color,U=P.intensity,G=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*U,d+=z.g*U,u+=z.b*U;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],U);C++}else if(P.isDirectionalLight){const q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,W=t.get(P);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=P.shadow.matrix,E++}n.directional[f]=q,f++}else if(P.isSpotLight){const q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(z).multiplyScalar(U),q.distance=G,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[_]=q;const Y=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,Y.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[_]=Y.matrix,P.castShadow){const W=t.get(P);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=V,v++}_++}else if(P.isRectAreaLight){const q=e.get(P);q.color.copy(z).multiplyScalar(U),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=q,m++}else if(P.isPointLight){const q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){const Y=P.shadow,W=t.get(P);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=q,g++}else if(P.isHemisphereLight){const q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(U),q.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[p]=q,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==E||I.numPointShadows!==S||I.numSpotShadows!==v||I.numSpotMaps!==A||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+A-R,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=E,I.numPointShadows=S,I.numSpotShadows=v,I.numSpotMaps=A,I.numLightProbes=C,n.version=ny++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){const S=c[p];if(S.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(S.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Kd(r){const e=new sy(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function ry(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let a;return o===void 0?(a=new Kd(r),e.set(i,[a])):s>=o.length?(a=new Kd(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ay=`uniform sampler2D shadow_pass;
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
}`;function ly(r,e,t){let n=new Kc;const i=new Ce,s=new Ce,o=new tt,a=new l0({depthPacking:nm}),l=new c0,c={},h=t.maxTextureSize,d={[$n]:an,[an]:$n,[Ot]:Ot},u=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:oy,fragmentShader:ay}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Pt;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new oe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fc;let p=this.type;this.render=function(R,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const b=r.getRenderTarget(),y=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),z=r.state;z.setBlending(Ni),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const U=p!==ci&&this.type===ci,G=p===ci&&this.type!==ci;for(let V=0,q=R.length;V<q;V++){const Y=R[V],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const ee=W.getFrameExtents();if(i.multiply(ee),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ee.x),i.x=s.x*ee.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ee.y),i.y=s.y*ee.y,W.mapSize.y=s.y)),W.map===null||U===!0||G===!0){const Se=this.type!==ci?{minFilter:ln,magFilter:ln}:{};W.map!==null&&W.map.dispose(),W.map=new hs(i.x,i.y,Se),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const fe=W.getViewportCount();for(let Se=0;Se<fe;Se++){const He=W.getViewport(Se);o.set(s.x*He.x,s.y*He.y,s.x*He.z,s.y*He.w),z.viewport(o),W.updateMatrices(Y,Se),n=W.getFrustum(),v(C,I,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===ci&&E(W,I),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(b,y,P)};function E(R,C){const I=e.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new hs(i.x,i.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,r.setRenderTarget(R.mapPass),r.clear(),r.renderBufferDirect(C,null,I,u,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,r.setRenderTarget(R.map),r.clear(),r.renderBufferDirect(C,null,I,f,_,null)}function S(R,C,I,b){let y=null;const P=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)y=P;else if(y=I.isPointLight===!0?l:a,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const z=y.uuid,U=C.uuid;let G=c[z];G===void 0&&(G={},c[z]=G);let V=G[U];V===void 0&&(V=y.clone(),G[U]=V,C.addEventListener("dispose",A)),y=V}if(y.visible=C.visible,y.wireframe=C.wireframe,b===ci?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:d[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=r.properties.get(y);z.light=I}return y}function v(R,C,I,b,y){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===ci)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);const U=e.update(R),G=R.material;if(Array.isArray(G)){const V=U.groups;for(let q=0,Y=V.length;q<Y;q++){const W=V[q],ee=G[W.materialIndex];if(ee&&ee.visible){const fe=S(R,ee,b,y);R.onBeforeShadow(r,R,C,I,U,fe,W),r.renderBufferDirect(I,null,U,fe,R,W),R.onAfterShadow(r,R,C,I,U,fe,W)}}}else if(G.visible){const V=S(R,G,b,y);R.onBeforeShadow(r,R,C,I,U,V,null),r.renderBufferDirect(I,null,U,V,R,null),R.onAfterShadow(r,R,C,I,U,V,null)}}const z=R.children;for(let U=0,G=z.length;U<G;U++)v(z[U],C,I,b,y)}function A(R){R.target.removeEventListener("dispose",A);for(const I in c){const b=c[I],y=R.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const cy={[Ul]:Nl,[Bl]:kl,[Fl]:zl,[Js]:Ol,[Nl]:Ul,[kl]:Bl,[zl]:Fl,[Ol]:Js};function hy(r,e){function t(){let N=!1;const se=new tt;let X=null;const $=new tt(0,0,0,0);return{setMask:function(he){X!==he&&!N&&(r.colorMask(he,he,he,he),X=he)},setLocked:function(he){N=he},setClear:function(he,ce,Oe,At,Kt){Kt===!0&&(he*=At,ce*=At,Oe*=At),se.set(he,ce,Oe,At),$.equals(se)===!1&&(r.clearColor(he,ce,Oe,At),$.copy(se))},reset:function(){N=!1,X=null,$.set(-1,0,0,0)}}}function n(){let N=!1,se=!1,X=null,$=null,he=null;return{setReversed:function(ce){if(se!==ce){const Oe=e.get("EXT_clip_control");se?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);const At=he;he=null,this.setClear(At)}se=ce},getReversed:function(){return se},setTest:function(ce){ce?ae(r.DEPTH_TEST):Re(r.DEPTH_TEST)},setMask:function(ce){X!==ce&&!N&&(r.depthMask(ce),X=ce)},setFunc:function(ce){if(se&&(ce=cy[ce]),$!==ce){switch(ce){case Ul:r.depthFunc(r.NEVER);break;case Nl:r.depthFunc(r.ALWAYS);break;case Bl:r.depthFunc(r.LESS);break;case Js:r.depthFunc(r.LEQUAL);break;case Fl:r.depthFunc(r.EQUAL);break;case Ol:r.depthFunc(r.GEQUAL);break;case kl:r.depthFunc(r.GREATER);break;case zl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}$=ce}},setLocked:function(ce){N=ce},setClear:function(ce){he!==ce&&(se&&(ce=1-ce),r.clearDepth(ce),he=ce)},reset:function(){N=!1,X=null,$=null,he=null,se=!1}}}function i(){let N=!1,se=null,X=null,$=null,he=null,ce=null,Oe=null,At=null,Kt=null;return{setTest:function(ot){N||(ot?ae(r.STENCIL_TEST):Re(r.STENCIL_TEST))},setMask:function(ot){se!==ot&&!N&&(r.stencilMask(ot),se=ot)},setFunc:function(ot,Dn,ti){(X!==ot||$!==Dn||he!==ti)&&(r.stencilFunc(ot,Dn,ti),X=ot,$=Dn,he=ti)},setOp:function(ot,Dn,ti){(ce!==ot||Oe!==Dn||At!==ti)&&(r.stencilOp(ot,Dn,ti),ce=ot,Oe=Dn,At=ti)},setLocked:function(ot){N=ot},setClear:function(ot){Kt!==ot&&(r.clearStencil(ot),Kt=ot)},reset:function(){N=!1,se=null,X=null,$=null,he=null,ce=null,Oe=null,At=null,Kt=null}}}const s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,S=null,v=null,A=null,R=null,C=new we(0,0,0),I=0,b=!1,y=null,P=null,z=null,U=null,G=null;const V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Y=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=Y>=2);let ee=null,fe={};const Se=r.getParameter(r.SCISSOR_BOX),He=r.getParameter(r.VIEWPORT),ft=new tt().fromArray(Se),K=new tt().fromArray(He);function ne(N,se,X,$){const he=new Uint8Array(4),ce=r.createTexture();r.bindTexture(N,ce),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Oe=0;Oe<X;Oe++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(se,0,r.RGBA,1,1,$,0,r.RGBA,r.UNSIGNED_BYTE,he):r.texImage2D(se+Oe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,he);return ce}const ve={};ve[r.TEXTURE_2D]=ne(r.TEXTURE_2D,r.TEXTURE_2D,1),ve[r.TEXTURE_CUBE_MAP]=ne(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[r.TEXTURE_2D_ARRAY]=ne(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ve[r.TEXTURE_3D]=ne(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(r.DEPTH_TEST),o.setFunc(Js),qe(!1),Ye(Nh),ae(r.CULL_FACE),D(Ni);function ae(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function Re(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function Ne(N,se){return d[N]!==se?(r.bindFramebuffer(N,se),d[N]=se,N===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=se),N===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=se),!0):!1}function Ge(N,se){let X=f,$=!1;if(N){X=u.get(se),X===void 0&&(X=[],u.set(se,X));const he=N.textures;if(X.length!==he.length||X[0]!==r.COLOR_ATTACHMENT0){for(let ce=0,Oe=he.length;ce<Oe;ce++)X[ce]=r.COLOR_ATTACHMENT0+ce;X.length=he.length,$=!0}}else X[0]!==r.BACK&&(X[0]=r.BACK,$=!0);$&&r.drawBuffers(X)}function bt(N){return g!==N?(r.useProgram(N),g=N,!0):!1}const Ze={[ts]:r.FUNC_ADD,[Tp]:r.FUNC_SUBTRACT,[Ap]:r.FUNC_REVERSE_SUBTRACT};Ze[Rp]=r.MIN,Ze[Cp]=r.MAX;const Dt={[Lp]:r.ZERO,[Ip]:r.ONE,[Pp]:r.SRC_COLOR,[Pl]:r.SRC_ALPHA,[Op]:r.SRC_ALPHA_SATURATE,[Bp]:r.DST_COLOR,[Up]:r.DST_ALPHA,[Dp]:r.ONE_MINUS_SRC_COLOR,[Dl]:r.ONE_MINUS_SRC_ALPHA,[Fp]:r.ONE_MINUS_DST_COLOR,[Np]:r.ONE_MINUS_DST_ALPHA,[kp]:r.CONSTANT_COLOR,[zp]:r.ONE_MINUS_CONSTANT_COLOR,[Hp]:r.CONSTANT_ALPHA,[Gp]:r.ONE_MINUS_CONSTANT_ALPHA};function D(N,se,X,$,he,ce,Oe,At,Kt,ot){if(N===Ni){_===!0&&(Re(r.BLEND),_=!1);return}if(_===!1&&(ae(r.BLEND),_=!0),N!==wp){if(N!==m||ot!==b){if((p!==ts||v!==ts)&&(r.blendEquation(r.FUNC_ADD),p=ts,v=ts),ot)switch(N){case os:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Hn:r.blendFunc(r.ONE,r.ONE);break;case Bh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Fh:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case os:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Hn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Bh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Fh:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}E=null,S=null,A=null,R=null,C.set(0,0,0),I=0,m=N,b=ot}return}he=he||se,ce=ce||X,Oe=Oe||$,(se!==p||he!==v)&&(r.blendEquationSeparate(Ze[se],Ze[he]),p=se,v=he),(X!==E||$!==S||ce!==A||Oe!==R)&&(r.blendFuncSeparate(Dt[X],Dt[$],Dt[ce],Dt[Oe]),E=X,S=$,A=ce,R=Oe),(At.equals(C)===!1||Kt!==I)&&(r.blendColor(At.r,At.g,At.b,Kt),C.copy(At),I=Kt),m=N,b=!1}function En(N,se){N.side===Ot?Re(r.CULL_FACE):ae(r.CULL_FACE);let X=N.side===an;se&&(X=!X),qe(X),N.blending===os&&N.transparent===!1?D(Ni):D(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const $=N.stencilWrite;a.setTest($),$&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),yt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ae(r.SAMPLE_ALPHA_TO_COVERAGE):Re(r.SAMPLE_ALPHA_TO_COVERAGE)}function qe(N){y!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),y=N)}function Ye(N){N!==Sp?(ae(r.CULL_FACE),N!==P&&(N===Nh?r.cullFace(r.BACK):N===Ep?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Re(r.CULL_FACE),P=N}function Ee(N){N!==z&&(q&&r.lineWidth(N),z=N)}function yt(N,se,X){N?(ae(r.POLYGON_OFFSET_FILL),(U!==se||G!==X)&&(r.polygonOffset(se,X),U=se,G=X)):Re(r.POLYGON_OFFSET_FILL)}function Me(N){N?ae(r.SCISSOR_TEST):Re(r.SCISSOR_TEST)}function L(N){N===void 0&&(N=r.TEXTURE0+V-1),ee!==N&&(r.activeTexture(N),ee=N)}function M(N,se,X){X===void 0&&(ee===null?X=r.TEXTURE0+V-1:X=ee);let $=fe[X];$===void 0&&($={type:void 0,texture:void 0},fe[X]=$),($.type!==N||$.texture!==se)&&(ee!==X&&(r.activeTexture(X),ee=X),r.bindTexture(N,se||ve[N]),$.type=N,$.texture=se)}function O(){const N=fe[ee];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Z(){try{r.compressedTexImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{r.compressedTexImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{r.texSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{r.texSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function le(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $e(){try{r.texStorage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{r.texStorage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(){try{r.texImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{r.texImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(N){ft.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),ft.copy(N))}function ge(N){K.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function je(N,se){let X=c.get(se);X===void 0&&(X=new WeakMap,c.set(se,X));let $=X.get(N);$===void 0&&($=r.getUniformBlockIndex(se,N.name),X.set(N,$))}function ke(N,se){const $=c.get(se).get(N);l.get(se)!==$&&(r.uniformBlockBinding(se,$,N.__bindingPointIndex),l.set(se,$))}function xt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},ee=null,fe={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,S=null,v=null,A=null,R=null,C=new we(0,0,0),I=0,b=!1,y=null,P=null,z=null,U=null,G=null,ft.set(0,0,r.canvas.width,r.canvas.height),K.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ae,disable:Re,bindFramebuffer:Ne,drawBuffers:Ge,useProgram:bt,setBlending:D,setMaterial:En,setFlipSided:qe,setCullFace:Ye,setLineWidth:Ee,setPolygonOffset:yt,setScissorTest:Me,activeTexture:L,bindTexture:M,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:J,texImage2D:me,texImage3D:Ae,updateUBOMapping:je,uniformBlockBinding:ke,texStorage2D:$e,texStorage3D:te,texSubImage2D:j,texSubImage3D:ye,compressedTexSubImage2D:le,compressedTexSubImage3D:pe,scissor:Ie,viewport:ge,reset:xt}}function dy(r,e,t,n,i,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,M){return f?new OffscreenCanvas(L,M):no("canvas")}function _(L,M,O){let Z=1;const J=Me(L);if((J.width>O||J.height>O)&&(Z=O/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const j=Math.floor(Z*J.width),ye=Math.floor(Z*J.height);d===void 0&&(d=g(j,ye));const le=M?g(j,ye):d;return le.width=j,le.height=ye,le.getContext("2d").drawImage(L,0,0,j,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+j+"x"+ye+")."),le}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){r.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(L,M,O,Z,J=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=M;if(M===r.RED&&(O===r.FLOAT&&(j=r.R32F),O===r.HALF_FLOAT&&(j=r.R16F),O===r.UNSIGNED_BYTE&&(j=r.R8)),M===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(j=r.R8UI),O===r.UNSIGNED_SHORT&&(j=r.R16UI),O===r.UNSIGNED_INT&&(j=r.R32UI),O===r.BYTE&&(j=r.R8I),O===r.SHORT&&(j=r.R16I),O===r.INT&&(j=r.R32I)),M===r.RG&&(O===r.FLOAT&&(j=r.RG32F),O===r.HALF_FLOAT&&(j=r.RG16F),O===r.UNSIGNED_BYTE&&(j=r.RG8)),M===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(j=r.RG8UI),O===r.UNSIGNED_SHORT&&(j=r.RG16UI),O===r.UNSIGNED_INT&&(j=r.RG32UI),O===r.BYTE&&(j=r.RG8I),O===r.SHORT&&(j=r.RG16I),O===r.INT&&(j=r.RG32I)),M===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(j=r.RGB8UI),O===r.UNSIGNED_SHORT&&(j=r.RGB16UI),O===r.UNSIGNED_INT&&(j=r.RGB32UI),O===r.BYTE&&(j=r.RGB8I),O===r.SHORT&&(j=r.RGB16I),O===r.INT&&(j=r.RGB32I)),M===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),O===r.UNSIGNED_INT&&(j=r.RGBA32UI),O===r.BYTE&&(j=r.RGBA8I),O===r.SHORT&&(j=r.RGBA16I),O===r.INT&&(j=r.RGBA32I)),M===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),M===r.RGBA){const ye=J?ua:Ke.getTransfer(Z);O===r.FLOAT&&(j=r.RGBA32F),O===r.HALF_FLOAT&&(j=r.RGBA16F),O===r.UNSIGNED_BYTE&&(j=ye===dt?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(L,M){let O;return L?M===null||M===cs||M===tr?O=r.DEPTH24_STENCIL8:M===Gn?O=r.DEPTH32F_STENCIL8:M===Jr&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===cs||M===tr?O=r.DEPTH_COMPONENT24:M===Gn?O=r.DEPTH_COMPONENT32F:M===Jr&&(O=r.DEPTH_COMPONENT16),O}function A(L,M){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==ln&&L.minFilter!==Mn?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function R(L){const M=L.target;M.removeEventListener("dispose",R),I(M),M.isVideoTexture&&h.delete(M)}function C(L){const M=L.target;M.removeEventListener("dispose",C),y(M)}function I(L){const M=n.get(L);if(M.__webglInit===void 0)return;const O=L.source,Z=u.get(O);if(Z){const J=Z[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(L),Object.keys(Z).length===0&&u.delete(O)}n.remove(L)}function b(L){const M=n.get(L);r.deleteTexture(M.__webglTexture);const O=L.source,Z=u.get(O);delete Z[M.__cacheKey],o.memory.textures--}function y(L){const M=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let J=0;J<M.__webglFramebuffer[Z].length;J++)r.deleteFramebuffer(M.__webglFramebuffer[Z][J]);else r.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)r.deleteFramebuffer(M.__webglFramebuffer[Z]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=L.textures;for(let Z=0,J=O.length;Z<J;Z++){const j=n.get(O[Z]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(O[Z])}n.remove(L)}let P=0;function z(){P=0}function U(){const L=P;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),P+=1,L}function G(L){const M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function V(L,M){const O=n.get(L);if(L.isVideoTexture&&Ee(L),L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){const Z=L.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,L,M);return}}t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+M)}function q(L,M){const O=n.get(L);if(L.version>0&&O.__version!==L.version){K(O,L,M);return}t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+M)}function Y(L,M){const O=n.get(L);if(L.version>0&&O.__version!==L.version){K(O,L,M);return}t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+M)}function W(L,M){const O=n.get(L);if(L.version>0&&O.__version!==L.version){ne(O,L,M);return}t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+M)}const ee={[ki]:r.REPEAT,[Ri]:r.CLAMP_TO_EDGE,[ha]:r.MIRRORED_REPEAT},fe={[ln]:r.NEAREST,[tf]:r.NEAREST_MIPMAP_NEAREST,[Or]:r.NEAREST_MIPMAP_LINEAR,[Mn]:r.LINEAR,[Qo]:r.LINEAR_MIPMAP_NEAREST,[ui]:r.LINEAR_MIPMAP_LINEAR},Se={[sm]:r.NEVER,[hm]:r.ALWAYS,[rm]:r.LESS,[pf]:r.LEQUAL,[om]:r.EQUAL,[cm]:r.GEQUAL,[am]:r.GREATER,[lm]:r.NOTEQUAL};function He(L,M){if(M.type===Gn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Mn||M.magFilter===Qo||M.magFilter===Or||M.magFilter===ui||M.minFilter===Mn||M.minFilter===Qo||M.minFilter===Or||M.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,ee[M.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,ee[M.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,ee[M.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,fe[M.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,fe[M.minFilter]),M.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,Se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ln||M.minFilter!==Or&&M.minFilter!==ui||M.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ft(L,M){let O=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",R));const Z=M.source;let J=u.get(Z);J===void 0&&(J={},u.set(Z,J));const j=G(M);if(j!==L.__cacheKey){J[j]===void 0&&(J[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,O=!0),J[j].usedTimes++;const ye=J[L.__cacheKey];ye!==void 0&&(J[L.__cacheKey].usedTimes--,ye.usedTimes===0&&b(M)),L.__cacheKey=j,L.__webglTexture=J[j].texture}return O}function K(L,M,O){let Z=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=r.TEXTURE_3D);const J=ft(L,M),j=M.source;t.bindTexture(Z,L.__webglTexture,r.TEXTURE0+O);const ye=n.get(j);if(j.version!==ye.__version||J===!0){t.activeTexture(r.TEXTURE0+O);const le=Ke.getPrimaries(Ke.workingColorSpace),pe=M.colorSpace===Ti?null:Ke.getPrimaries(M.colorSpace),$e=M.colorSpace===Ti||le===pe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let te=_(M.image,!1,i.maxTextureSize);te=yt(M,te);const me=s.convert(M.format,M.colorSpace),Ae=s.convert(M.type);let Ie=S(M.internalFormat,me,Ae,M.colorSpace,M.isVideoTexture);He(Z,M);let ge;const je=M.mipmaps,ke=M.isVideoTexture!==!0,xt=ye.__version===void 0||J===!0,N=j.dataReady,se=A(M,te);if(M.isDepthTexture)Ie=v(M.format===nr,M.type),xt&&(ke?t.texStorage2D(r.TEXTURE_2D,1,Ie,te.width,te.height):t.texImage2D(r.TEXTURE_2D,0,Ie,te.width,te.height,0,me,Ae,null));else if(M.isDataTexture)if(je.length>0){ke&&xt&&t.texStorage2D(r.TEXTURE_2D,se,Ie,je[0].width,je[0].height);for(let X=0,$=je.length;X<$;X++)ge=je[X],ke?N&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,ge.width,ge.height,me,Ae,ge.data):t.texImage2D(r.TEXTURE_2D,X,Ie,ge.width,ge.height,0,me,Ae,ge.data);M.generateMipmaps=!1}else ke?(xt&&t.texStorage2D(r.TEXTURE_2D,se,Ie,te.width,te.height),N&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,te.width,te.height,me,Ae,te.data)):t.texImage2D(r.TEXTURE_2D,0,Ie,te.width,te.height,0,me,Ae,te.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ke&&xt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,se,Ie,je[0].width,je[0].height,te.depth);for(let X=0,$=je.length;X<$;X++)if(ge=je[X],M.format!==In)if(me!==null)if(ke){if(N)if(M.layerUpdates.size>0){const he=wd(ge.width,ge.height,M.format,M.type);for(const ce of M.layerUpdates){const Oe=ge.data.subarray(ce*he/ge.data.BYTES_PER_ELEMENT,(ce+1)*he/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,ce,ge.width,ge.height,1,me,Oe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,ge.width,ge.height,te.depth,me,ge.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,X,Ie,ge.width,ge.height,te.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?N&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,ge.width,ge.height,te.depth,me,Ae,ge.data):t.texImage3D(r.TEXTURE_2D_ARRAY,X,Ie,ge.width,ge.height,te.depth,0,me,Ae,ge.data)}else{ke&&xt&&t.texStorage2D(r.TEXTURE_2D,se,Ie,je[0].width,je[0].height);for(let X=0,$=je.length;X<$;X++)ge=je[X],M.format!==In?me!==null?ke?N&&t.compressedTexSubImage2D(r.TEXTURE_2D,X,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(r.TEXTURE_2D,X,Ie,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?N&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,ge.width,ge.height,me,Ae,ge.data):t.texImage2D(r.TEXTURE_2D,X,Ie,ge.width,ge.height,0,me,Ae,ge.data)}else if(M.isDataArrayTexture)if(ke){if(xt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,se,Ie,te.width,te.height,te.depth),N)if(M.layerUpdates.size>0){const X=wd(te.width,te.height,M.format,M.type);for(const $ of M.layerUpdates){const he=te.data.subarray($*X/te.data.BYTES_PER_ELEMENT,($+1)*X/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,$,te.width,te.height,1,me,Ae,he)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,me,Ae,te.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ie,te.width,te.height,te.depth,0,me,Ae,te.data);else if(M.isData3DTexture)ke?(xt&&t.texStorage3D(r.TEXTURE_3D,se,Ie,te.width,te.height,te.depth),N&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,me,Ae,te.data)):t.texImage3D(r.TEXTURE_3D,0,Ie,te.width,te.height,te.depth,0,me,Ae,te.data);else if(M.isFramebufferTexture){if(xt)if(ke)t.texStorage2D(r.TEXTURE_2D,se,Ie,te.width,te.height);else{let X=te.width,$=te.height;for(let he=0;he<se;he++)t.texImage2D(r.TEXTURE_2D,he,Ie,X,$,0,me,Ae,null),X>>=1,$>>=1}}else if(je.length>0){if(ke&&xt){const X=Me(je[0]);t.texStorage2D(r.TEXTURE_2D,se,Ie,X.width,X.height)}for(let X=0,$=je.length;X<$;X++)ge=je[X],ke?N&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,me,Ae,ge):t.texImage2D(r.TEXTURE_2D,X,Ie,me,Ae,ge);M.generateMipmaps=!1}else if(ke){if(xt){const X=Me(te);t.texStorage2D(r.TEXTURE_2D,se,Ie,X.width,X.height)}N&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,me,Ae,te)}else t.texImage2D(r.TEXTURE_2D,0,Ie,me,Ae,te);m(M)&&p(Z),ye.__version=j.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function ne(L,M,O){if(M.image.length!==6)return;const Z=ft(L,M),J=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+O);const j=n.get(J);if(J.version!==j.__version||Z===!0){t.activeTexture(r.TEXTURE0+O);const ye=Ke.getPrimaries(Ke.workingColorSpace),le=M.colorSpace===Ti?null:Ke.getPrimaries(M.colorSpace),pe=M.colorSpace===Ti||ye===le?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const $e=M.isCompressedTexture||M.image[0].isCompressedTexture,te=M.image[0]&&M.image[0].isDataTexture,me=[];for(let $=0;$<6;$++)!$e&&!te?me[$]=_(M.image[$],!0,i.maxCubemapSize):me[$]=te?M.image[$].image:M.image[$],me[$]=yt(M,me[$]);const Ae=me[0],Ie=s.convert(M.format,M.colorSpace),ge=s.convert(M.type),je=S(M.internalFormat,Ie,ge,M.colorSpace),ke=M.isVideoTexture!==!0,xt=j.__version===void 0||Z===!0,N=J.dataReady;let se=A(M,Ae);He(r.TEXTURE_CUBE_MAP,M);let X;if($e){ke&&xt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,se,je,Ae.width,Ae.height);for(let $=0;$<6;$++){X=me[$].mipmaps;for(let he=0;he<X.length;he++){const ce=X[he];M.format!==In?Ie!==null?ke?N&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,he,0,0,ce.width,ce.height,Ie,ce.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,he,je,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?N&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,he,0,0,ce.width,ce.height,Ie,ge,ce.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,he,je,ce.width,ce.height,0,Ie,ge,ce.data)}}}else{if(X=M.mipmaps,ke&&xt){X.length>0&&se++;const $=Me(me[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,se,je,$.width,$.height)}for(let $=0;$<6;$++)if(te){ke?N&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,me[$].width,me[$].height,Ie,ge,me[$].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,je,me[$].width,me[$].height,0,Ie,ge,me[$].data);for(let he=0;he<X.length;he++){const Oe=X[he].image[$].image;ke?N&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,he+1,0,0,Oe.width,Oe.height,Ie,ge,Oe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,he+1,je,Oe.width,Oe.height,0,Ie,ge,Oe.data)}}else{ke?N&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ie,ge,me[$]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,je,Ie,ge,me[$]);for(let he=0;he<X.length;he++){const ce=X[he];ke?N&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,he+1,0,0,Ie,ge,ce.image[$]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,he+1,je,Ie,ge,ce.image[$])}}}m(M)&&p(r.TEXTURE_CUBE_MAP),j.__version=J.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function ve(L,M,O,Z,J,j){const ye=s.convert(O.format,O.colorSpace),le=s.convert(O.type),pe=S(O.internalFormat,ye,le,O.colorSpace),$e=n.get(M),te=n.get(O);if(te.__renderTarget=M,!$e.__hasExternalTextures){const me=Math.max(1,M.width>>j),Ae=Math.max(1,M.height>>j);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?t.texImage3D(J,j,pe,me,Ae,M.depth,0,ye,le,null):t.texImage2D(J,j,pe,me,Ae,0,ye,le,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),Ye(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,J,te.__webglTexture,0,qe(M)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,J,te.__webglTexture,j),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ae(L,M,O){if(r.bindRenderbuffer(r.RENDERBUFFER,L),M.depthBuffer){const Z=M.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,j=v(M.stencilBuffer,J),ye=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=qe(M);Ye(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,le,j,M.width,M.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,le,j,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,j,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ye,r.RENDERBUFFER,L)}else{const Z=M.textures;for(let J=0;J<Z.length;J++){const j=Z[J],ye=s.convert(j.format,j.colorSpace),le=s.convert(j.type),pe=S(j.internalFormat,ye,le,j.colorSpace),$e=qe(M);O&&Ye(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,$e,pe,M.width,M.height):Ye(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$e,pe,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,pe,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Re(L,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),V(M.depthTexture,0);const J=Z.__webglTexture,j=qe(M);if(M.depthTexture.format===Xs)Ye(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(M.depthTexture.format===nr)Ye(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ne(L){const M=n.get(L),O=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){const Z=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){const J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=Z}if(L.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Re(M.__webglFramebuffer,L)}else if(O){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=r.createRenderbuffer(),ae(M.__webglDepthbuffer[Z],L,!1);else{const J=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,j)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),ae(M.__webglDepthbuffer,L,!1);else{const Z=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,J)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ge(L,M,O){const Z=n.get(L);M!==void 0&&ve(Z.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&Ne(L)}function bt(L){const M=L.texture,O=n.get(L),Z=n.get(M);L.addEventListener("dispose",C);const J=L.textures,j=L.isWebGLCubeRenderTarget===!0,ye=J.length>1;if(ye||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=M.version,o.memory.textures++),j){O.__webglFramebuffer=[];for(let le=0;le<6;le++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[le]=[];for(let pe=0;pe<M.mipmaps.length;pe++)O.__webglFramebuffer[le][pe]=r.createFramebuffer()}else O.__webglFramebuffer[le]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let le=0;le<M.mipmaps.length;le++)O.__webglFramebuffer[le]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(ye)for(let le=0,pe=J.length;le<pe;le++){const $e=n.get(J[le]);$e.__webglTexture===void 0&&($e.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&Ye(L)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let le=0;le<J.length;le++){const pe=J[le];O.__webglColorRenderbuffer[le]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[le]);const $e=s.convert(pe.format,pe.colorSpace),te=s.convert(pe.type),me=S(pe.internalFormat,$e,te,pe.colorSpace,L.isXRRenderTarget===!0),Ae=qe(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ae,me,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.RENDERBUFFER,O.__webglColorRenderbuffer[le])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),ae(O.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),He(r.TEXTURE_CUBE_MAP,M);for(let le=0;le<6;le++)if(M.mipmaps&&M.mipmaps.length>0)for(let pe=0;pe<M.mipmaps.length;pe++)ve(O.__webglFramebuffer[le][pe],L,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+le,pe);else ve(O.__webglFramebuffer[le],L,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(M)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let le=0,pe=J.length;le<pe;le++){const $e=J[le],te=n.get($e);t.bindTexture(r.TEXTURE_2D,te.__webglTexture),He(r.TEXTURE_2D,$e),ve(O.__webglFramebuffer,L,$e,r.COLOR_ATTACHMENT0+le,r.TEXTURE_2D,0),m($e)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let le=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(le=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(le,Z.__webglTexture),He(le,M),M.mipmaps&&M.mipmaps.length>0)for(let pe=0;pe<M.mipmaps.length;pe++)ve(O.__webglFramebuffer[pe],L,M,r.COLOR_ATTACHMENT0,le,pe);else ve(O.__webglFramebuffer,L,M,r.COLOR_ATTACHMENT0,le,0);m(M)&&p(le),t.unbindTexture()}L.depthBuffer&&Ne(L)}function Ze(L){const M=L.textures;for(let O=0,Z=M.length;O<Z;O++){const J=M[O];if(m(J)){const j=E(L),ye=n.get(J).__webglTexture;t.bindTexture(j,ye),p(j),t.unbindTexture()}}}const Dt=[],D=[];function En(L){if(L.samples>0){if(Ye(L)===!1){const M=L.textures,O=L.width,Z=L.height;let J=r.COLOR_BUFFER_BIT;const j=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=n.get(L),le=M.length>1;if(le)for(let pe=0;pe<M.length;pe++)t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let pe=0;pe<M.length;pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),le){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);const $e=n.get(M[pe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,$e,0)}r.blitFramebuffer(0,0,O,Z,0,0,O,Z,J,r.NEAREST),l===!0&&(Dt.length=0,D.length=0,Dt.push(r.COLOR_ATTACHMENT0+pe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Dt.push(j),D.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,D)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),le)for(let pe=0;pe<M.length;pe++){t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);const $e=n.get(M[pe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,$e,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const M=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function qe(L){return Math.min(i.maxSamples,L.samples)}function Ye(L){const M=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ee(L){const M=o.render.frame;h.get(L)!==M&&(h.set(L,M),L.update())}function yt(L,M){const O=L.colorSpace,Z=L.format,J=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||O!==cn&&O!==Ti&&(Ke.getTransfer(O)===dt?(Z!==In||J!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function Me(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=z,this.setTexture2D=V,this.setTexture2DArray=q,this.setTexture3D=Y,this.setTextureCube=W,this.rebindTextures=Ge,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=En,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ye}function uy(r,e){function t(n,i=Ti){let s;const o=Ke.getTransfer(i);if(n===_i)return r.UNSIGNED_BYTE;if(n===kc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===rf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===nf)return r.BYTE;if(n===sf)return r.SHORT;if(n===Jr)return r.UNSIGNED_SHORT;if(n===Oc)return r.INT;if(n===cs)return r.UNSIGNED_INT;if(n===Gn)return r.FLOAT;if(n===lo)return r.HALF_FLOAT;if(n===of)return r.ALPHA;if(n===af)return r.RGB;if(n===In)return r.RGBA;if(n===lf)return r.LUMINANCE;if(n===cf)return r.LUMINANCE_ALPHA;if(n===Xs)return r.DEPTH_COMPONENT;if(n===nr)return r.DEPTH_STENCIL;if(n===Hc)return r.RED;if(n===Gc)return r.RED_INTEGER;if(n===hf)return r.RG;if(n===Vc)return r.RG_INTEGER;if(n===Wc)return r.RGBA_INTEGER;if(n===ea||n===ta||n===na||n===ia)if(o===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Wl||n===Xl||n===ql)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===jl||n===Kl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Yl||n===jl)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Kl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zl||n===$l||n===Jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Zl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ec)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sa||n===hc||n===dc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===sa)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===df||n===uc||n===fc||n===pc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===sa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const fy={type:"move"};class Ml{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`;class gy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ht,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new zi({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oe(new jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _y extends ds{constructor(e,t){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const _=new gy,m=t.getContextAttributes();let p=null,E=null;const S=[],v=[],A=new Ce;let R=null;const C=new on;C.viewport=new tt;const I=new on;I.viewport=new tt;const b=[C,I],y=new T0;let P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ne=S[K];return ne===void 0&&(ne=new Ml,S[K]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(K){let ne=S[K];return ne===void 0&&(ne=new Ml,S[K]=ne),ne.getGripSpace()},this.getHand=function(K){let ne=S[K];return ne===void 0&&(ne=new Ml,S[K]=ne),ne.getHandSpace()};function U(K){const ne=v.indexOf(K.inputSource);if(ne===-1)return;const ve=S[ne];ve!==void 0&&(ve.update(K.inputSource,K.frame,c||o),ve.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",V);for(let K=0;K<S.length;K++){const ne=v[K];ne!==null&&(v[K]=null,S[K].disconnect(ne))}P=null,z=null,_.reset(),e.setRenderTarget(p),f=null,u=null,d=null,i=null,E=null,ft.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",G),i.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ve=null,ae=null,Re=null;m.depth&&(Re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=m.stencil?nr:Xs,ae=m.stencil?tr:cs);const Ne={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(Ne),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new hs(u.textureWidth,u.textureHeight,{format:In,type:_i,depthTexture:new If(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const ve={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new hs(f.framebufferWidth,f.framebufferHeight,{format:In,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ft.setContext(i),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(K){for(let ne=0;ne<K.removed.length;ne++){const ve=K.removed[ne],ae=v.indexOf(ve);ae>=0&&(v[ae]=null,S[ae].disconnect(ve))}for(let ne=0;ne<K.added.length;ne++){const ve=K.added[ne];let ae=v.indexOf(ve);if(ae===-1){for(let Ne=0;Ne<S.length;Ne++)if(Ne>=v.length){v.push(ve),ae=Ne;break}else if(v[Ne]===null){v[Ne]=ve,ae=Ne;break}if(ae===-1)break}const Re=S[ae];Re&&Re.connect(ve)}}const q=new T,Y=new T;function W(K,ne,ve){q.setFromMatrixPosition(ne.matrixWorld),Y.setFromMatrixPosition(ve.matrixWorld);const ae=q.distanceTo(Y),Re=ne.projectionMatrix.elements,Ne=ve.projectionMatrix.elements,Ge=Re[14]/(Re[10]-1),bt=Re[14]/(Re[10]+1),Ze=(Re[9]+1)/Re[5],Dt=(Re[9]-1)/Re[5],D=(Re[8]-1)/Re[0],En=(Ne[8]+1)/Ne[0],qe=Ge*D,Ye=Ge*En,Ee=ae/(-D+En),yt=Ee*-D;if(ne.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(yt),K.translateZ(Ee),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Re[10]===-1)K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Me=Ge+Ee,L=bt+Ee,M=qe-yt,O=Ye+(ae-yt),Z=Ze*bt/L*Me,J=Dt*bt/L*Me;K.projectionMatrix.makePerspective(M,O,Z,J,Me,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ee(K,ne){ne===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ne.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ne=K.near,ve=K.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),y.near=I.near=C.near=ne,y.far=I.far=C.far=ve,(P!==y.near||z!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,z=y.far),C.layers.mask=K.layers.mask|2,I.layers.mask=K.layers.mask|4,y.layers.mask=C.layers.mask|I.layers.mask;const ae=K.parent,Re=y.cameras;ee(y,ae);for(let Ne=0;Ne<Re.length;Ne++)ee(Re[Ne],ae);Re.length===2?W(y,C,I):y.projectionMatrix.copy(C.projectionMatrix),fe(K,y,ae)};function fe(K,ne,ve){ve===null?K.matrix.copy(ne.matrixWorld):(K.matrix.copy(ve.matrixWorld),K.matrix.invert(),K.matrix.multiply(ne.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ir*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let Se=null;function He(K,ne){if(h=ne.getViewerPose(c||o),g=ne,h!==null){const ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let ae=!1;ve.length!==y.cameras.length&&(y.cameras.length=0,ae=!0);for(let Ne=0;Ne<ve.length;Ne++){const Ge=ve[Ne];let bt=null;if(f!==null)bt=f.getViewport(Ge);else{const Dt=d.getViewSubImage(u,Ge);bt=Dt.viewport,Ne===0&&(e.setRenderTargetTextures(E,Dt.colorTexture,u.ignoreDepthValues?void 0:Dt.depthStencilTexture),e.setRenderTarget(E))}let Ze=b[Ne];Ze===void 0&&(Ze=new on,Ze.layers.enable(Ne),Ze.viewport=new tt,b[Ne]=Ze),Ze.matrix.fromArray(Ge.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Ge.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(bt.x,bt.y,bt.width,bt.height),Ne===0&&(y.matrix.copy(Ze.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ae===!0&&y.cameras.push(Ze)}const Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const Ne=d.getDepthInformation(ve[0]);Ne&&Ne.isValid&&Ne.texture&&_.init(e,Ne,i.renderState)}}for(let ve=0;ve<S.length;ve++){const ae=v[ve],Re=S[ve];ae!==null&&Re!==void 0&&Re.update(ae,ne,c||o)}Se&&Se(K,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const ft=new Of;ft.setAnimationLoop(He),this.setAnimationLoop=function(K){Se=K},this.dispose=function(){}}}const Zi=new pn,xy=new Ue;function vy(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Sf(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,E,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,E,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const E=e.get(p),S=E.envMap,v=E.envMapRotation;S&&(m.envMap.value=S,Zi.copy(v),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),m.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(Zi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function yy(r,e,t,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){const v=S.program;n.uniformBlockBinding(E,v)}function c(E,S){let v=i[E.id];v===void 0&&(g(E),v=h(E),i[E.id]=v,E.addEventListener("dispose",m));const A=S.program;n.updateUBOMapping(E,A);const R=e.render.frame;s[E.id]!==R&&(u(E),s[E.id]=R)}function h(E){const S=d();E.__bindingPointIndex=S;const v=r.createBuffer(),A=E.__size,R=E.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,A,R),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,v),v}function d(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){const S=i[E.id],v=E.uniforms,A=E.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let R=0,C=v.length;R<C;R++){const I=Array.isArray(v[R])?v[R]:[v[R]];for(let b=0,y=I.length;b<y;b++){const P=I[b];if(f(P,R,b,A)===!0){const z=P.__offset,U=Array.isArray(P.value)?P.value:[P.value];let G=0;for(let V=0;V<U.length;V++){const q=U[V],Y=_(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,r.bufferSubData(r.UNIFORM_BUFFER,z+G,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,G),G+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(E,S,v,A){const R=E.value,C=S+"_"+v;if(A[C]===void 0)return typeof R=="number"||typeof R=="boolean"?A[C]=R:A[C]=R.clone(),!0;{const I=A[C];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return A[C]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(E){const S=E.uniforms;let v=0;const A=16;for(let C=0,I=S.length;C<I;C++){const b=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,P=b.length;y<P;y++){const z=b[y],U=Array.isArray(z.value)?z.value:[z.value];for(let G=0,V=U.length;G<V;G++){const q=U[G],Y=_(q),W=v%A,ee=W%Y.boundary,fe=W+ee;v+=ee,fe!==0&&A-fe<Y.storage&&(v+=A-fe),z.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=Y.storage}}}const R=v%A;return R>0&&(v+=A-R),E.__size=v,E.__cache={},this}function _(E){const S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){const S=E.target;S.removeEventListener("dispose",m);const v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function p(){for(const E in i)r.deleteBuffer(i[E]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class My{constructor(e={}){const{canvas:t=Am(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const E=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this.toneMapping=Bi,this.toneMappingExposure=1;const v=this;let A=!1,R=0,C=0,I=null,b=-1,y=null;const P=new tt,z=new tt;let U=null;const G=new we(0);let V=0,q=t.width,Y=t.height,W=1,ee=null,fe=null;const Se=new tt(0,0,q,Y),He=new tt(0,0,q,Y);let ft=!1;const K=new Kc;let ne=!1,ve=!1;this.transmissionResolutionScale=1;const ae=new Ue,Re=new Ue,Ne=new T,Ge=new tt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function Dt(){return I===null?W:1}let D=n;function En(w,B){return t.getContext(w,B)}try{const w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bc}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ce,!1),D===null){const B="webgl2";if(D=En(B,w),D===null)throw En(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let qe,Ye,Ee,yt,Me,L,M,O,Z,J,j,ye,le,pe,$e,te,me,Ae,Ie,ge,je,ke,xt,N;function se(){qe=new Lx(D),qe.init(),ke=new uy(D,qe),Ye=new bx(D,qe,e,ke),Ee=new hy(D,qe),Ye.reverseDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),yt=new Dx(D),Me=new $v,L=new dy(D,qe,Ee,Me,Ye,ke,yt),M=new Tx(v),O=new Cx(v),Z=new z0(D),xt=new Sx(D,Z),J=new Ix(D,Z,yt,xt),j=new Nx(D,J,Z,yt),Ie=new Ux(D,Ye,L),te=new wx(Me),ye=new Zv(v,M,O,qe,Ye,xt,te),le=new vy(v,Me),pe=new Qv,$e=new ry(qe),Ae=new Mx(v,M,O,Ee,j,f,l),me=new ly(v,j,Ye),N=new yy(D,yt,Ye,Ee),ge=new Ex(D,qe,yt),je=new Px(D,qe,yt),yt.programs=ye.programs,v.capabilities=Ye,v.extensions=qe,v.properties=Me,v.renderLists=pe,v.shadowMap=me,v.state=Ee,v.info=yt}se();const X=new _y(v,D);this.xr=X,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=qe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=qe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(q,Y,!1))},this.getSize=function(w){return w.set(q,Y)},this.setSize=function(w,B,k=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,Y=B,t.width=Math.floor(w*W),t.height=Math.floor(B*W),k===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(q*W,Y*W).floor()},this.setDrawingBufferSize=function(w,B,k){q=w,Y=B,W=k,t.width=Math.floor(w*k),t.height=Math.floor(B*k),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(Se)},this.setViewport=function(w,B,k,H){w.isVector4?Se.set(w.x,w.y,w.z,w.w):Se.set(w,B,k,H),Ee.viewport(P.copy(Se).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(He)},this.setScissor=function(w,B,k,H){w.isVector4?He.set(w.x,w.y,w.z,w.w):He.set(w,B,k,H),Ee.scissor(z.copy(He).multiplyScalar(W).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(w){Ee.setScissorTest(ft=w)},this.setOpaqueSort=function(w){ee=w},this.setTransparentSort=function(w){fe=w},this.getClearColor=function(w){return w.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(w=!0,B=!0,k=!0){let H=0;if(w){let F=!1;if(I!==null){const Q=I.texture.format;F=Q===Wc||Q===Vc||Q===Gc}if(F){const Q=I.texture.type,re=Q===_i||Q===cs||Q===Jr||Q===tr||Q===kc||Q===zc,ue=Ae.getClearColor(),_e=Ae.getClearAlpha(),Pe=ue.r,Be=ue.g,be=ue.b;re?(g[0]=Pe,g[1]=Be,g[2]=be,g[3]=_e,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Pe,_[1]=Be,_[2]=be,_[3]=_e,D.clearBufferiv(D.COLOR,0,_))}else H|=D.COLOR_BUFFER_BIT}B&&(H|=D.DEPTH_BUFFER_BIT),k&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ae.dispose(),pe.dispose(),$e.dispose(),Me.dispose(),M.dispose(),O.dispose(),j.dispose(),xt.dispose(),N.dispose(),ye.dispose(),X.dispose(),X.removeEventListener("sessionstart",Rh),X.removeEventListener("sessionend",Ch),Vi.stop()};function $(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const w=yt.autoReset,B=me.enabled,k=me.autoUpdate,H=me.needsUpdate,F=me.type;se(),yt.autoReset=w,me.enabled=B,me.autoUpdate=k,me.needsUpdate=H,me.type=F}function ce(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Oe(w){const B=w.target;B.removeEventListener("dispose",Oe),At(B)}function At(w){Kt(w),Me.remove(w)}function Kt(w){const B=Me.get(w).programs;B!==void 0&&(B.forEach(function(k){ye.releaseProgram(k)}),w.isShaderMaterial&&ye.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,k,H,F,Q){B===null&&(B=bt);const re=F.isMesh&&F.matrixWorld.determinant()<0,ue=gp(w,B,k,H,F);Ee.setMaterial(H,re);let _e=k.index,Pe=1;if(H.wireframe===!0){if(_e=J.getWireframeAttribute(k),_e===void 0)return;Pe=2}const Be=k.drawRange,be=k.attributes.position;let Je=Be.start*Pe,nt=(Be.start+Be.count)*Pe;Q!==null&&(Je=Math.max(Je,Q.start*Pe),nt=Math.min(nt,(Q.start+Q.count)*Pe)),_e!==null?(Je=Math.max(Je,0),nt=Math.min(nt,_e.count)):be!=null&&(Je=Math.max(Je,0),nt=Math.min(nt,be.count));const Bt=nt-Je;if(Bt<0||Bt===1/0)return;xt.setup(F,H,ue,k,_e);let Rt,Qe=ge;if(_e!==null&&(Rt=Z.get(_e),Qe=je,Qe.setIndex(Rt)),F.isMesh)H.wireframe===!0?(Ee.setLineWidth(H.wireframeLinewidth*Dt()),Qe.setMode(D.LINES)):Qe.setMode(D.TRIANGLES);else if(F.isLine){let Te=H.linewidth;Te===void 0&&(Te=1),Ee.setLineWidth(Te*Dt()),F.isLineSegments?Qe.setMode(D.LINES):F.isLineLoop?Qe.setMode(D.LINE_LOOP):Qe.setMode(D.LINE_STRIP)}else F.isPoints?Qe.setMode(D.POINTS):F.isSprite&&Qe.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Qe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))Qe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Te=F._multiDrawStarts,Yt=F._multiDrawCounts,it=F._multiDrawCount,Un=_e?Z.get(_e).bytesPerElement:1,fs=Me.get(H).currentProgram.getUniforms();for(let gn=0;gn<it;gn++)fs.setValue(D,"_gl_DrawID",gn),Qe.render(Te[gn]/Un,Yt[gn])}else if(F.isInstancedMesh)Qe.renderInstances(Je,Bt,F.count);else if(k.isInstancedBufferGeometry){const Te=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Yt=Math.min(k.instanceCount,Te);Qe.renderInstances(Je,Bt,Yt)}else Qe.render(Je,Bt)};function ot(w,B,k){w.transparent===!0&&w.side===Ot&&w.forceSinglePass===!1?(w.side=an,w.needsUpdate=!0,go(w,B,k),w.side=$n,w.needsUpdate=!0,go(w,B,k),w.side=Ot):go(w,B,k)}this.compile=function(w,B,k=null){k===null&&(k=w),p=$e.get(k),p.init(B),S.push(p),k.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==k&&w.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const H=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const Q=F.material;if(Q)if(Array.isArray(Q))for(let re=0;re<Q.length;re++){const ue=Q[re];ot(ue,k,F),H.add(ue)}else ot(Q,k,F),H.add(Q)}),S.pop(),p=null,H},this.compileAsync=function(w,B,k=null){const H=this.compile(w,B,k);return new Promise(F=>{function Q(){if(H.forEach(function(re){Me.get(re).currentProgram.isReady()&&H.delete(re)}),H.size===0){F(w);return}setTimeout(Q,10)}qe.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Dn=null;function ti(w){Dn&&Dn(w)}function Rh(){Vi.stop()}function Ch(){Vi.start()}const Vi=new Of;Vi.setAnimationLoop(ti),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(w){Dn=w,X.setAnimationLoop(w),w===null?Vi.stop():Vi.start()},X.addEventListener("sessionstart",Rh),X.addEventListener("sessionend",Ch),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(B),B=X.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,B,I),p=$e.get(w,S.length),p.init(B),S.push(p),Re.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),K.setFromProjectionMatrix(Re),ve=this.localClippingEnabled,ne=te.init(this.clippingPlanes,ve),m=pe.get(w,E.length),m.init(),E.push(m),X.enabled===!0&&X.isPresenting===!0){const Q=v.xr.getDepthSensingMesh();Q!==null&&za(Q,B,-1/0,v.sortObjects)}za(w,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ee,fe),Ze=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ze&&Ae.addToRenderList(m,w),this.info.render.frame++,ne===!0&&te.beginShadows();const k=p.state.shadowsArray;me.render(k,w,B),ne===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,F=m.transmissive;if(p.setupLights(),B.isArrayCamera){const Q=B.cameras;if(F.length>0)for(let re=0,ue=Q.length;re<ue;re++){const _e=Q[re];Ih(H,F,w,_e)}Ze&&Ae.render(w);for(let re=0,ue=Q.length;re<ue;re++){const _e=Q[re];Lh(m,w,_e,_e.viewport)}}else F.length>0&&Ih(H,F,w,B),Ze&&Ae.render(w),Lh(m,w,B);I!==null&&C===0&&(L.updateMultisampleRenderTarget(I),L.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(v,w,B),xt.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],ne===!0&&te.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function za(w,B,k,H){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){H&&Ge.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Re);const re=j.update(w),ue=w.material;ue.visible&&m.push(w,re,ue,k,Ge.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){const re=j.update(w),ue=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ge.copy(w.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),Ge.copy(re.boundingSphere.center)),Ge.applyMatrix4(w.matrixWorld).applyMatrix4(Re)),Array.isArray(ue)){const _e=re.groups;for(let Pe=0,Be=_e.length;Pe<Be;Pe++){const be=_e[Pe],Je=ue[be.materialIndex];Je&&Je.visible&&m.push(w,re,Je,k,Ge.z,be)}}else ue.visible&&m.push(w,re,ue,k,Ge.z,null)}}const Q=w.children;for(let re=0,ue=Q.length;re<ue;re++)za(Q[re],B,k,H)}function Lh(w,B,k,H){const F=w.opaque,Q=w.transmissive,re=w.transparent;p.setupLightsView(k),ne===!0&&te.setGlobalState(v.clippingPlanes,k),H&&Ee.viewport(P.copy(H)),F.length>0&&mo(F,B,k),Q.length>0&&mo(Q,B,k),re.length>0&&mo(re,B,k),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Ih(w,B,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new hs(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?lo:_i,minFilter:ui,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const Q=p.state.transmissionRenderTarget[H.id],re=H.viewport||P;Q.setSize(re.z*v.transmissionResolutionScale,re.w*v.transmissionResolutionScale);const ue=v.getRenderTarget();v.setRenderTarget(Q),v.getClearColor(G),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),Ze&&Ae.render(k);const _e=v.toneMapping;v.toneMapping=Bi;const Pe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),ne===!0&&te.setGlobalState(v.clippingPlanes,H),mo(w,k,H),L.updateMultisampleRenderTarget(Q),L.updateRenderTargetMipmap(Q),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let be=0,Je=B.length;be<Je;be++){const nt=B[be],Bt=nt.object,Rt=nt.geometry,Qe=nt.material,Te=nt.group;if(Qe.side===Ot&&Bt.layers.test(H.layers)){const Yt=Qe.side;Qe.side=an,Qe.needsUpdate=!0,Ph(Bt,k,H,Rt,Qe,Te),Qe.side=Yt,Qe.needsUpdate=!0,Be=!0}}Be===!0&&(L.updateMultisampleRenderTarget(Q),L.updateRenderTargetMipmap(Q))}v.setRenderTarget(ue),v.setClearColor(G,V),Pe!==void 0&&(H.viewport=Pe),v.toneMapping=_e}function mo(w,B,k){const H=B.isScene===!0?B.overrideMaterial:null;for(let F=0,Q=w.length;F<Q;F++){const re=w[F],ue=re.object,_e=re.geometry,Pe=H===null?re.material:H,Be=re.group;ue.layers.test(k.layers)&&Ph(ue,B,k,_e,Pe,Be)}}function Ph(w,B,k,H,F,Q){w.onBeforeRender(v,B,k,H,F,Q),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(v,B,k,H,w,Q),F.transparent===!0&&F.side===Ot&&F.forceSinglePass===!1?(F.side=an,F.needsUpdate=!0,v.renderBufferDirect(k,B,H,F,w,Q),F.side=$n,F.needsUpdate=!0,v.renderBufferDirect(k,B,H,F,w,Q),F.side=Ot):v.renderBufferDirect(k,B,H,F,w,Q),w.onAfterRender(v,B,k,H,F,Q)}function go(w,B,k){B.isScene!==!0&&(B=bt);const H=Me.get(w),F=p.state.lights,Q=p.state.shadowsArray,re=F.state.version,ue=ye.getParameters(w,F.state,Q,B,k),_e=ye.getProgramCacheKey(ue);let Pe=H.programs;H.environment=w.isMeshStandardMaterial?B.environment:null,H.fog=B.fog,H.envMap=(w.isMeshStandardMaterial?O:M).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Pe===void 0&&(w.addEventListener("dispose",Oe),Pe=new Map,H.programs=Pe);let Be=Pe.get(_e);if(Be!==void 0){if(H.currentProgram===Be&&H.lightsStateVersion===re)return Uh(w,ue),Be}else ue.uniforms=ye.getUniforms(w),w.onBeforeCompile(ue,v),Be=ye.acquireProgram(ue,_e),Pe.set(_e,Be),H.uniforms=ue.uniforms;const be=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(be.clippingPlanes=te.uniform),Uh(w,ue),H.needsLights=xp(w),H.lightsStateVersion=re,H.needsLights&&(be.ambientLightColor.value=F.state.ambient,be.lightProbe.value=F.state.probe,be.directionalLights.value=F.state.directional,be.directionalLightShadows.value=F.state.directionalShadow,be.spotLights.value=F.state.spot,be.spotLightShadows.value=F.state.spotShadow,be.rectAreaLights.value=F.state.rectArea,be.ltc_1.value=F.state.rectAreaLTC1,be.ltc_2.value=F.state.rectAreaLTC2,be.pointLights.value=F.state.point,be.pointLightShadows.value=F.state.pointShadow,be.hemisphereLights.value=F.state.hemi,be.directionalShadowMap.value=F.state.directionalShadowMap,be.directionalShadowMatrix.value=F.state.directionalShadowMatrix,be.spotShadowMap.value=F.state.spotShadowMap,be.spotLightMatrix.value=F.state.spotLightMatrix,be.spotLightMap.value=F.state.spotLightMap,be.pointShadowMap.value=F.state.pointShadowMap,be.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Be,H.uniformsList=null,Be}function Dh(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=ra.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Uh(w,B){const k=Me.get(w);k.outputColorSpace=B.outputColorSpace,k.batching=B.batching,k.batchingColor=B.batchingColor,k.instancing=B.instancing,k.instancingColor=B.instancingColor,k.instancingMorph=B.instancingMorph,k.skinning=B.skinning,k.morphTargets=B.morphTargets,k.morphNormals=B.morphNormals,k.morphColors=B.morphColors,k.morphTargetsCount=B.morphTargetsCount,k.numClippingPlanes=B.numClippingPlanes,k.numIntersection=B.numClipIntersection,k.vertexAlphas=B.vertexAlphas,k.vertexTangents=B.vertexTangents,k.toneMapping=B.toneMapping}function gp(w,B,k,H,F){B.isScene!==!0&&(B=bt),L.resetTextureUnits();const Q=B.fog,re=H.isMeshStandardMaterial?B.environment:null,ue=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:cn,_e=(H.isMeshStandardMaterial?O:M).get(H.envMap||re),Pe=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Be=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),be=!!k.morphAttributes.position,Je=!!k.morphAttributes.normal,nt=!!k.morphAttributes.color;let Bt=Bi;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Bt=v.toneMapping);const Rt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Qe=Rt!==void 0?Rt.length:0,Te=Me.get(H),Yt=p.state.lights;if(ne===!0&&(ve===!0||w!==y)){const en=w===y&&H.id===b;te.setState(H,w,en)}let it=!1;H.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==Yt.state.version||Te.outputColorSpace!==ue||F.isBatchedMesh&&Te.batching===!1||!F.isBatchedMesh&&Te.batching===!0||F.isBatchedMesh&&Te.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Te.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Te.instancing===!1||!F.isInstancedMesh&&Te.instancing===!0||F.isSkinnedMesh&&Te.skinning===!1||!F.isSkinnedMesh&&Te.skinning===!0||F.isInstancedMesh&&Te.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Te.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Te.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Te.instancingMorph===!1&&F.morphTexture!==null||Te.envMap!==_e||H.fog===!0&&Te.fog!==Q||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==te.numPlanes||Te.numIntersection!==te.numIntersection)||Te.vertexAlphas!==Pe||Te.vertexTangents!==Be||Te.morphTargets!==be||Te.morphNormals!==Je||Te.morphColors!==nt||Te.toneMapping!==Bt||Te.morphTargetsCount!==Qe)&&(it=!0):(it=!0,Te.__version=H.version);let Un=Te.currentProgram;it===!0&&(Un=go(H,B,F));let fs=!1,gn=!1,vr=!1;const St=Un.getUniforms(),bn=Te.uniforms;if(Ee.useProgram(Un.program)&&(fs=!0,gn=!0,vr=!0),H.id!==b&&(b=H.id,gn=!0),fs||y!==w){Ee.buffers.depth.getReversed()?(ae.copy(w.projectionMatrix),Cm(ae),Lm(ae),St.setValue(D,"projectionMatrix",ae)):St.setValue(D,"projectionMatrix",w.projectionMatrix),St.setValue(D,"viewMatrix",w.matrixWorldInverse);const hn=St.map.cameraPosition;hn!==void 0&&hn.setValue(D,Ne.setFromMatrixPosition(w.matrixWorld)),Ye.logarithmicDepthBuffer&&St.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&St.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,gn=!0,vr=!0)}if(F.isSkinnedMesh){St.setOptional(D,F,"bindMatrix"),St.setOptional(D,F,"bindMatrixInverse");const en=F.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),St.setValue(D,"boneTexture",en.boneTexture,L))}F.isBatchedMesh&&(St.setOptional(D,F,"batchingTexture"),St.setValue(D,"batchingTexture",F._matricesTexture,L),St.setOptional(D,F,"batchingIdTexture"),St.setValue(D,"batchingIdTexture",F._indirectTexture,L),St.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&St.setValue(D,"batchingColorTexture",F._colorsTexture,L));const wn=k.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Ie.update(F,k,Un),(gn||Te.receiveShadow!==F.receiveShadow)&&(Te.receiveShadow=F.receiveShadow,St.setValue(D,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(bn.envMap.value=_e,bn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&B.environment!==null&&(bn.envMapIntensity.value=B.environmentIntensity),gn&&(St.setValue(D,"toneMappingExposure",v.toneMappingExposure),Te.needsLights&&_p(bn,vr),Q&&H.fog===!0&&le.refreshFogUniforms(bn,Q),le.refreshMaterialUniforms(bn,H,W,Y,p.state.transmissionRenderTarget[w.id]),ra.upload(D,Dh(Te),bn,L)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ra.upload(D,Dh(Te),bn,L),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&St.setValue(D,"center",F.center),St.setValue(D,"modelViewMatrix",F.modelViewMatrix),St.setValue(D,"normalMatrix",F.normalMatrix),St.setValue(D,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const en=H.uniformsGroups;for(let hn=0,Ha=en.length;hn<Ha;hn++){const Wi=en[hn];N.update(Wi,Un),N.bind(Wi,Un)}}return Un}function _p(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function xp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,B,k){Me.get(w.texture).__webglTexture=B,Me.get(w.depthTexture).__webglTexture=k;const H=Me.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){const k=Me.get(w);k.__webglFramebuffer=B,k.__useDefaultFramebuffer=B===void 0};const vp=D.createFramebuffer();this.setRenderTarget=function(w,B=0,k=0){I=w,R=B,C=k;let H=!0,F=null,Q=!1,re=!1;if(w){const _e=Me.get(w);if(_e.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(_e.__webglFramebuffer===void 0)L.setupRenderTarget(w);else if(_e.__hasExternalTextures)L.rebindTextures(w,Me.get(w.texture).__webglTexture,Me.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const be=w.depthTexture;if(_e.__boundDepthTexture!==be){if(be!==null&&Me.has(be)&&(w.width!==be.image.width||w.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(w)}}const Pe=w.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(re=!0);const Be=Me.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Be[B])?F=Be[B][k]:F=Be[B],Q=!0):w.samples>0&&L.useMultisampledRTT(w)===!1?F=Me.get(w).__webglMultisampledFramebuffer:Array.isArray(Be)?F=Be[k]:F=Be,P.copy(w.viewport),z.copy(w.scissor),U=w.scissorTest}else P.copy(Se).multiplyScalar(W).floor(),z.copy(He).multiplyScalar(W).floor(),U=ft;if(k!==0&&(F=vp),Ee.bindFramebuffer(D.FRAMEBUFFER,F)&&H&&Ee.drawBuffers(w,F),Ee.viewport(P),Ee.scissor(z),Ee.setScissorTest(U),Q){const _e=Me.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,_e.__webglTexture,k)}else if(re){const _e=Me.get(w.texture),Pe=B;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,_e.__webglTexture,k,Pe)}else if(w!==null&&k!==0){const _e=Me.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_e.__webglTexture,k)}b=-1},this.readRenderTargetPixels=function(w,B,k,H,F,Q,re){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&re!==void 0&&(ue=ue[re]),ue){Ee.bindFramebuffer(D.FRAMEBUFFER,ue);try{const _e=w.texture,Pe=_e.format,Be=_e.type;if(!Ye.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-H&&k>=0&&k<=w.height-F&&D.readPixels(B,k,H,F,ke.convert(Pe),ke.convert(Be),Q)}finally{const _e=I!==null?Me.get(I).__webglFramebuffer:null;Ee.bindFramebuffer(D.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(w,B,k,H,F,Q,re){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&re!==void 0&&(ue=ue[re]),ue){const _e=w.texture,Pe=_e.format,Be=_e.type;if(!Ye.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-H&&k>=0&&k<=w.height-F){Ee.bindFramebuffer(D.FRAMEBUFFER,ue);const be=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,be),D.bufferData(D.PIXEL_PACK_BUFFER,Q.byteLength,D.STREAM_READ),D.readPixels(B,k,H,F,ke.convert(Pe),ke.convert(Be),0);const Je=I!==null?Me.get(I).__webglFramebuffer:null;Ee.bindFramebuffer(D.FRAMEBUFFER,Je);const nt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Rm(D,nt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,be),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Q),D.deleteBuffer(be),D.deleteSync(nt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,k=0){w.isTexture!==!0&&(Fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);const H=Math.pow(2,-k),F=Math.floor(w.image.width*H),Q=Math.floor(w.image.height*H),re=B!==null?B.x:0,ue=B!==null?B.y:0;L.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,k,0,0,re,ue,F,Q),Ee.unbindTexture()};const yp=D.createFramebuffer(),Mp=D.createFramebuffer();this.copyTextureToTexture=function(w,B,k=null,H=null,F=0,Q=null){w.isTexture!==!0&&(Fs("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],B=arguments[2],Q=arguments[3]||0,k=null),Q===null&&(F!==0?(Fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=F,F=0):Q=0);let re,ue,_e,Pe,Be,be,Je,nt,Bt;const Rt=w.isCompressedTexture?w.mipmaps[Q]:w.image;if(k!==null)re=k.max.x-k.min.x,ue=k.max.y-k.min.y,_e=k.isBox3?k.max.z-k.min.z:1,Pe=k.min.x,Be=k.min.y,be=k.isBox3?k.min.z:0;else{const wn=Math.pow(2,-F);re=Math.floor(Rt.width*wn),ue=Math.floor(Rt.height*wn),w.isDataArrayTexture?_e=Rt.depth:w.isData3DTexture?_e=Math.floor(Rt.depth*wn):_e=1,Pe=0,Be=0,be=0}H!==null?(Je=H.x,nt=H.y,Bt=H.z):(Je=0,nt=0,Bt=0);const Qe=ke.convert(B.format),Te=ke.convert(B.type);let Yt;B.isData3DTexture?(L.setTexture3D(B,0),Yt=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),Yt=D.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),Yt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const it=D.getParameter(D.UNPACK_ROW_LENGTH),Un=D.getParameter(D.UNPACK_IMAGE_HEIGHT),fs=D.getParameter(D.UNPACK_SKIP_PIXELS),gn=D.getParameter(D.UNPACK_SKIP_ROWS),vr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Rt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Rt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Pe),D.pixelStorei(D.UNPACK_SKIP_ROWS,Be),D.pixelStorei(D.UNPACK_SKIP_IMAGES,be);const St=w.isDataArrayTexture||w.isData3DTexture,bn=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const wn=Me.get(w),en=Me.get(B),hn=Me.get(wn.__renderTarget),Ha=Me.get(en.__renderTarget);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,hn.__webglFramebuffer),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ha.__webglFramebuffer);for(let Wi=0;Wi<_e;Wi++)St&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Me.get(w).__webglTexture,F,be+Wi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Me.get(B).__webglTexture,Q,Bt+Wi)),D.blitFramebuffer(Pe,Be,re,ue,Je,nt,re,ue,D.DEPTH_BUFFER_BIT,D.NEAREST);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||Me.has(w)){const wn=Me.get(w),en=Me.get(B);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,yp),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,Mp);for(let hn=0;hn<_e;hn++)St?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wn.__webglTexture,F,be+hn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wn.__webglTexture,F),bn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,en.__webglTexture,Q,Bt+hn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,en.__webglTexture,Q),F!==0?D.blitFramebuffer(Pe,Be,re,ue,Je,nt,re,ue,D.COLOR_BUFFER_BIT,D.NEAREST):bn?D.copyTexSubImage3D(Yt,Q,Je,nt,Bt+hn,Pe,Be,re,ue):D.copyTexSubImage2D(Yt,Q,Je,nt,Pe,Be,re,ue);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else bn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Yt,Q,Je,nt,Bt,re,ue,_e,Qe,Te,Rt.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Yt,Q,Je,nt,Bt,re,ue,_e,Qe,Rt.data):D.texSubImage3D(Yt,Q,Je,nt,Bt,re,ue,_e,Qe,Te,Rt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Q,Je,nt,re,ue,Qe,Te,Rt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Q,Je,nt,Rt.width,Rt.height,Qe,Rt.data):D.texSubImage2D(D.TEXTURE_2D,Q,Je,nt,re,ue,Qe,Te,Rt);D.pixelStorei(D.UNPACK_ROW_LENGTH,it),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Un),D.pixelStorei(D.UNPACK_SKIP_PIXELS,fs),D.pixelStorei(D.UNPACK_SKIP_ROWS,gn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,vr),Q===0&&B.generateMipmaps&&D.generateMipmap(Yt),Ee.unbindTexture()},this.copyTextureToTexture3D=function(w,B,k=null,H=null,F=0){return w.isTexture!==!0&&(Fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,w=arguments[2],B=arguments[3],F=arguments[4]||0),Fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,k,H,F)},this.initRenderTarget=function(w){Me.get(w).__webglFramebuffer===void 0&&L.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?L.setTextureCube(w,0):w.isData3DTexture?L.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?L.setTexture2DArray(w,0):L.setTexture2D(w,0),Ee.unbindTexture()},this.resetState=function(){R=0,C=0,I=null,Ee.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}function Sy(r,e=!1){const t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Pt;let c=0;for(let h=0;h<r.length;++h){const d=r[h];let u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const d=[];for(let u=0;u<r.length;++u){const f=r[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=r[u].attributes.position.count}l.setIndex(d)}for(const h in s){const d=Zd(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][u]);const g=Zd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Zd(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const o=new e(s),a=new Nt(o,t,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const d=l/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){const _=h.getComponent(u,g);a.setComponent(u+d,g,_)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function $d(r,e){if(e===em)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===mc||e===uf){let t=r.getIndex();if(t===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===mc)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class Ey extends mr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ry(t)}),this.register(function(t){return new Cy(t)}),this.register(function(t){return new Oy(t)}),this.register(function(t){return new ky(t)}),this.register(function(t){return new zy(t)}),this.register(function(t){return new Iy(t)}),this.register(function(t){return new Py(t)}),this.register(function(t){return new Dy(t)}),this.register(function(t){return new Uy(t)}),this.register(function(t){return new Ay(t)}),this.register(function(t){return new Ny(t)}),this.register(function(t){return new Ly(t)}),this.register(function(t){return new Fy(t)}),this.register(function(t){return new By(t)}),this.register(function(t){return new wy(t)}),this.register(function(t){return new Hy(t)}),this.register(function(t){return new Gy(t)})}load(e,t,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=qr.extractUrlBase(e);o=qr.resolveURL(c,this.path)}else o=qr.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Nf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Vf){try{o[We.KHR_BINARY_GLTF]=new Vy(e)}catch(d){i&&i(d);return}s=JSON.parse(o[We.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new nM(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case We.KHR_MATERIALS_UNLIT:o[d]=new Ty;break;case We.KHR_DRACO_MESH_COMPRESSION:o[d]=new Wy(s,this.dracoLoader);break;case We.KHR_TEXTURE_TRANSFORM:o[d]=new Xy;break;case We.KHR_MESH_QUANTIZATION:o[d]=new qy;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function by(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const We={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class wy{constructor(e){this.parser=e,this.name=We.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new we(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],cn);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Mc(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ai(h),c.distance=d;break;case"spot":c=new Bf(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,hi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class Ty{constructor(){this.name=We.KHR_MATERIALS_UNLIT}getMaterialType(){return ht}extendParams(e,t,n){const i=[];e.color=new we(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],cn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Tt))}return Promise.all(i)}}class Ay{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class Ry{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(a,a)}return Promise.all(s)}}class Cy{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class Ly{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class Iy{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],cn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Tt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class Py{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class Dy{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(a[0],a[1],a[2],cn),Promise.all(s)}}class Uy{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Ny{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(a[0],a[1],a[2],cn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Tt)),Promise.all(s)}}class By{constructor(e){this.parser=e,this.name=We.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class Fy{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class Oy{constructor(e){this.parser=e,this.name=We.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class ky{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class zy{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Hy{constructor(e){this.name=We.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}}class Gy{constructor(e){this.name=We.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Rn.TRIANGLES&&c.mode!==Rn.TRIANGLE_STRIP&&c.mode!==Rn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(const g of d){const _=new Ue,m=new T,p=new kt,E=new T(1,1,1),S=new Hs(g.geometry,g.material,u);for(let v=0;v<u;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&E.fromBufferAttribute(l.SCALE,v),S.setMatrixAt(v,_.compose(m,p,E));for(const v in l)if(v==="_COLOR_0"){const A=l[v];S.instanceColor=new xc(A.array,A.itemSize,A.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);_t.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Vf="glTF",Ir=12,Jd={JSON:1313821514,BIN:5130562};class Vy{constructor(e){this.name=We.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ir),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ir,s=new DataView(e,Ir);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===Jd.JSON){const c=new Uint8Array(e,Ir+o,a);this.content=n.decode(c)}else if(l===Jd.BIN){const c=Ir+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Wy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=We.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const d=Ec[h]||h.toLowerCase();a[d]=o[h]}for(const h in e.attributes){const d=Ec[h]||h.toLowerCase();if(o[h]!==void 0){const u=n.accessors[e.attributes[h]],f=Ys[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}d(f)},a,c,cn,u)})})}}class Xy{constructor(){this.name=We.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class qy{constructor(){this.name=We.KHR_MESH_QUANTIZATION}}class Wf extends ho{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,g=e*c,_=g-c,m=-2*f+3*u,p=f-u,E=1-m,S=p-u+d;for(let v=0;v!==a;v++){const A=o[_+v+a],R=o[_+v+l]*h,C=o[g+v+a],I=o[g+v]*h;s[v]=E*A+S*R+m*C+p*I}return s}}const Yy=new kt;class jy extends Wf{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return Yy.fromArray(s).normalize().toArray(s),s}}const Rn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ys={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qd={9728:ln,9729:Mn,9984:tf,9985:Qo,9986:Or,9987:ui},eu={33071:Ri,33648:ha,10497:ki},Sl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ec={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ky={CUBICSPLINE:void 0,LINEAR:to,STEP:eo},El={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Zy(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),r.DefaultMaterial}function $i(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function hi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $y(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const d=e[c];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;o.push(u)}if(i){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;a.push(u)}if(s){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],u=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function Jy(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Qy(r){let e;const t=r.extensions&&r.extensions[We.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+bl(t.attributes):e=r.indices+":"+bl(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+bl(r.targets[n]);return e}function bl(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function bc(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const tM=new Ue;class nM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new by,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Ia(this.options.manager):this.textureLoader=new w0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return $i(s,a,i),hi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[We.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(qr.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Sl[i.type],a=Ys[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Nt(c,o,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=Sl[i.type],c=Ys[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==d){const p=Math.floor(u/f),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let S=t.cache.get(E);S||(_=new c(a,p*f,i.count*f/h),S=new wf(_,f/h),t.cache.add(E,S)),m=new io(S,l,u%f/h,g)}else a===null?_=new c(i.count*l):_=new c(a,u,i.count*l),m=new Nt(_,l,g);if(i.sparse!==void 0){const p=Sl.SCALAR,E=Ys[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,A=new E(o[1],S,i.sparse.count*p),R=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,I=A.length;C<I;C++){const b=A[C];if(m.setX(b,R[C*l]),l>=2&&m.setY(b,R[C*l+1]),l>=3&&m.setZ(b,R[C*l+2]),l>=4&&m.setW(b,R[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const u=(s.samplers||{})[o.sampler]||{};return h.magFilter=Qd[u.magFilter]||Mn,h.minFilter=Qd[u.minFilter]||ui,h.wrapS=eu[u.wrapS]||ki,h.wrapT=eu[u.wrapT]||ki,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ln&&h.minFilter!==Mn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;const u=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(d){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(_){const m=new Ht(_);m.needsUpdate=!0,u(m)}),t.load(qr.resolveURL(d,s.path),g,void 0,f)})}).then(function(d){return c===!0&&a.revokeObjectURL(l),hi(d,o),d.userData.mimeType=o.mimeType||eM(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[We.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[We.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[We.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Jc,Xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Zc,Xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return pt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let o;const a={},l=s.extensions||{},c=[];if(l[We.KHR_MATERIALS_UNLIT]){const d=i[We.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,s,t))}else{const d=s.pbrMetallicRoughness||{};if(a.color=new we(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],cn),a.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,Tt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Ot);const h=s.alphaMode||El.OPAQUE;if(h===El.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===El.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==ht&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ce(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==ht&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==ht){const d=s.emissiveFactor;a.emissive=new we().setRGB(d[0],d[1],d[2],cn)}return s.emissiveTexture!==void 0&&o!==ht&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Tt)),Promise.all(c).then(function(){const d=new o(a);return s.name&&(d.name=s.name),hi(d,s),t.associations.set(d,{materials:e}),s.extensions&&$i(i,d,s),d})}createUniqueName(e){const t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[We.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return tu(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=Qy(c),d=i[h];if(d)o.push(d.promise);else{let u;c.extensions&&c.extensions[We.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=tu(new Pt,c,t),i[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Zy(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],m=o[f];let p;const E=c[f];if(m.mode===Rn.TRIANGLES||m.mode===Rn.TRIANGLE_STRIP||m.mode===Rn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new t0(_,E):new oe(_,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Rn.TRIANGLE_STRIP?p.geometry=$d(p.geometry,uf):m.mode===Rn.TRIANGLE_FAN&&(p.geometry=$d(p.geometry,mc));else if(m.mode===Rn.LINES)p=new Cf(_,E);else if(m.mode===Rn.LINE_STRIP)p=new $c(_,E);else if(m.mode===Rn.LINE_LOOP)p=new o0(_,E);else if(m.mode===Rn.POINTS)p=new Lf(_,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Jy(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),hi(p,s),m.extensions&&$i(i,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&$i(i,d[0],s),d[0];const u=new qt;s.extensions&&$i(i,u,s),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(De.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ih(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const d=o[c];if(d){a.push(d);const u=new Ue;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new jc(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,E=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",E)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],g=d[2],_=d[3],m=d[4],p=[];for(let E=0,S=u.length;E<S;E++){const v=u[E],A=f[E],R=g[E],C=_[E],I=m[E];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const b=n._createAnimationTracks(v,A,R,C,I);if(b)for(let y=0;y<b.length;y++)p.push(b[y])}return new yc(s,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,tM)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Af:c.length>1?h=new qt:c.length===1?h=c[0]:h=new _t,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(s.name&&(h.userData.name=s.name,h.name=o),hi(h,s),s.extensions&&$i(n,h,s),s.matrix!==void 0){const d=new Ue;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new qt;n.name&&(s.name=i.createUniqueName(n.name)),hi(s,n),n.extensions&&$i(t,s,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,d=l.length;h<d;h++)s.add(l[h]);const c=h=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof Xn||u instanceof Ht)&&d.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const o=[],a=e.name?e.name:e.uuid,l=[];bi[s.path]===bi.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let c;switch(bi[s.path]){case bi.weights:c=rr;break;case bi.rotation:c=or;break;case bi.position:case bi.scale:c=ar;break;default:switch(n.itemSize){case 1:c=rr;break;case 2:case 3:default:c=ar;break}break}const h=i.interpolation!==void 0?Ky[i.interpolation]:to,d=this._getArrayFromAccessor(n);for(let u=0,f=l.length;u<f;u++){const g=new c(l[u]+"."+bi[s.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=bc(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof or?jy:Wf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function iM(r,e,t){const n=e.attributes,i=new mn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new T(l[0],l[1],l[2]),new T(c[0],c[1],c[2])),a.normalized){const h=bc(Ys[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new T,l=new T;for(let c=0,h=s.length;c<h;c++){const d=s[c];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const _=bc(Ys[u.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new Jn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function tu(r,e,t){const n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in n){const a=Ec[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){const o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return Ke.workingColorSpace!==cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),hi(r,e),iM(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?$y(r,e.targets,t):r})}function sM(r){const e=new Map,t=new Map,n=r.clone();return Xf(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Xf(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Xf(r.children[n],e.children[n],t)}const Et=26,ah=new Ia;function li(r,e=8,t=8){const n=ah.load(r);return n.wrapS=n.wrapT=ki,n.repeat.set(e,t),n.colorSpace=Tt,n}function Pr(r){const e=ah.load(r);return e.colorSpace=Tt,e}function wl(r,e=1,t=1,n=!0){const i=ah.load(r);return i.wrapS=i.wrapT=ki,i.repeat.set(e,t),n&&(i.colorSpace=Tt),i}class Tl{constructor(){this.buckets=new Map,this._mat4=new Ue,this._pos=new T,this._quat=new kt,this._euler=new pn,this._scale=new T(1,1,1)}_getBucket(e,t){const n=e+(t?"|S":"|N");let i=this.buckets.get(n);return i||(i={matKey:e,castShadow:t,geos:[]},this.buckets.set(n,i)),i}addGeo(e,t,n,i,s,o=0,a=0,l=0,c=!1){const h=t.index?t.toNonIndexed():t.clone();if(!h.attributes.uv){const d=h.attributes.position.count;h.setAttribute("uv",new Nt(new Float32Array(d*2),2))}this._pos.set(n,i,s),this._euler.set(o,a,l),this._quat.setFromEuler(this._euler),this._mat4.compose(this._pos,this._quat,this._scale),h.applyMatrix4(this._mat4),this._getBucket(e,c).geos.push(h),t.dispose()}addBox(e,t,n,i,s,o,a,l=0,c=0,h=0,d=!1){this.addGeo(e,new vt(t,n,i),s,o,a,l,c,h,d)}addCyl(e,t,n,i,s,o,a,l,c=0,h=0,d=0,u=!1){this.addGeo(e,new Ut(t,n,i,s),o,a,l,c,h,d,u)}addTorus(e,t,n,i,s,o,a,l,c=0,h=0,d=0,u=!1){this.addGeo(e,new th(t,n,i,s),o,a,l,c,h,d,u)}flush(e,t){for(const n of this.buckets.values()){const i=t[n.matKey];if(!i||n.geos.length===0){n.geos.forEach(a=>a.dispose());continue}const s=Sy(n.geos,!1);if(n.geos.forEach(a=>a.dispose()),!s)continue;const o=new oe(s,i);o.castShadow=n.castShadow,o.receiveShadow=!0,e.add(o)}this.buckets.clear()}}const nu=120,iu=48,Ds=new Ue,Us=new T,Dr=new kt,Yo=new pn,Ns=new T;class rM{constructor(e){this.scene=e,this.areaGroup=new qt,e.add(this.areaGroup),this.tex={forestFloor:li("./textures/forest_floor.jpg",10,10),mossyRock:li("./textures/mossy_rock.jpg",2,2),treeBark:li("./textures/tree_bark.jpg",2,4),deadTree:Pr("./textures/dead_tree.png"),forestBackdrop:li("./textures/forest_backdrop.jpg",3,1),rustyMetal:li("./textures/rusty_metal.jpg",2,2),stainedConcrete:li("./textures/stained_concrete.jpg",8,8),stainedConcreteWall:li("./textures/stained_concrete.jpg",2,1),chainlink:li("./textures/chainlink_fence.png",3,1),baseBackdrop:li("./textures/base_backdrop.jpg",3,1),fireFlame:Pr("./textures/fx_rage_flame.png"),fireExp:Pr("./textures/fx_exp_fire.png"),smoke:Pr("./textures/fx_smoke.png"),smoke2:Pr("./textures/fx_smoke2.png"),fireGlow:this._makeFireGlowTex()},this.pbrMatCache=new Map,this.sharedMats=new Set,this.fireMats={halo:new ns({map:this.tex.fireGlow,color:16742432,transparent:!0,opacity:.48,blending:Hn,depthWrite:!1}),outer:new ns({map:this.tex.fireFlame,color:16734744,transparent:!0,opacity:.84,blending:Hn,depthWrite:!1}),inner:new ns({map:this.tex.fireExp,color:16764760,transparent:!0,opacity:.8,blending:Hn,depthWrite:!1}),smokeA:new ns({map:this.tex.smoke,color:1709332,transparent:!0,opacity:.24,depthWrite:!1}),smokeB:new ns({map:this.tex.smoke2,color:1709332,transparent:!0,opacity:.22,depthWrite:!1})},Object.values(this.fireMats).forEach(s=>this.sharedMats.add(s)),this.hemi=new M0(10465992,3158840,1.35),e.add(this.hemi),this.moonLight=new Mc(13951728,2.25),this.moonLight.position.set(18,34,16),this.moonLight.castShadow=!0,this.moonLight.shadow.mapSize.set(1024,1024),this.moonLight.shadow.camera.near=4,this.moonLight.shadow.camera.far=92;const t=24;this.moonLight.shadow.camera.left=-t,this.moonLight.shadow.camera.right=t,this.moonLight.shadow.camera.top=t,this.moonLight.shadow.camera.bottom=-t,this.moonLight.shadow.bias=-6e-4,e.add(this.moonLight),e.add(this.moonLight.target),this.rimLight=new Mc(13689589,2.05),this.rimLight.position.set(-22,15,-24),e.add(this.rimLight);const n=360,i=new Float32Array(n*6);for(let s=0;s<n;s++){const o=(Math.random()-.5)*62,a=Math.random()*24,l=(Math.random()-.5)*62,c=s*6;i[c]=o,i[c+1]=a,i[c+2]=l,i[c+3]=o-.14,i[c+4]=a-.95,i[c+5]=l-.08}this.rainGeo=new Pt,this.rainGeo.setAttribute("position",new Nt(i,3)),this.rain=new Cf(this.rainGeo,new Zc({color:12109004,transparent:!0,opacity:.24})),e.add(this.rain),this.currentArea=0,this.isLinear=!1,this.pickups=[],this.colliders=[],this.fireFlames=[],this.fireLights=[],this.fireLightSources=[],this.smokePuffs=[],this.emberPoints=null,this.emberData=null,this.weaponTemplates={},this.breakables=[],this.woodDebrisInst=null,this.clayDebrisInst=null,this.woodDebris=[],this.clayDebris=[],this.woodCursor=0,this.clayCursor=0,this.drops=[],this._dropGeo=new eh(.24,0),this._dropMatHp=new ht({color:3727484}),this._dropMatRage=new ht({color:16747560}),this.sharedMats.add(this._dropMatHp),this.sharedMats.add(this._dropMatRage)}setWeaponTemplates(e){this.weaponTemplates=e}clearArea(){for(this.areaGroup.traverse(e=>{if((e.isMesh||e.isPoints||e.isLineSegments)&&(e.geometry&&e.geometry!==this._dropGeo&&e.geometry!==this.rainGeo&&e.geometry.dispose(),e.material)){const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t)n&&!this.sharedMats.has(n)&&n.dispose&&n.dispose()}});this.areaGroup.children.length>0;)this.areaGroup.remove(this.areaGroup.children[0]);this.pickups=[],this.colliders=[],this.fireFlames=[],this.fireLights=[],this.fireLightSources=[],this.smokePuffs=[],this.emberPoints=null,this.emberData=null,this.breakables=[],this.woodDebrisInst=null,this.clayDebrisInst=null,this.woodDebris=[],this.clayDebris=[],this.woodCursor=0,this.clayCursor=0,this.drops=[],this.isLinear=!1}loadArea(e){this.clearArea(),this.currentArea=e,e===1?this._buildForest():e===2?this._buildMilitaryBase():e===4?this._buildBurningTown():this._buildFinalSanctum()}_makePbrMat(e,t=1,n=1,i={}){const s=JSON.stringify([e,t,n,i.roughness,i.metalness,i.color,i.skipRoughnessMap,i.normalScale,i.side]);if(this.pbrMatCache.has(s))return this.pbrMatCache.get(s);const o="./textures/pbr/"+e,a={map:wl(o+"_albedo.jpg",t,n,!0),normalMap:wl(o+"_normal.png",t,n,!1),normalScale:new Ce(i.normalScale??1.15,i.normalScale??1.15),roughness:i.roughness??.92,metalness:i.metalness??.08,color:i.color??16777215,side:i.side??$n};i.skipRoughnessMap||(a.roughnessMap=wl(o+"_roughness.jpg",t,n,!1));const l=new pt(a);return this.pbrMatCache.set(s,l),this.sharedMats.add(l),l}getPlayerSpawn(){return this.currentArea===4?{x:0,y:0,z:53,yaw:Math.PI}:{x:0,y:0,z:8,yaw:Math.PI}}getCorridorHalfWidth(e){return e<-32||e<-4?23:e<34?29:25}constrainPosition(e,t=.85){if(!this.isLinear){const i=Math.hypot(e.x,e.z),s=Et-1.2;i>s&&(e.x=e.x/i*s,e.z=e.z/i*s);return}e.z>55.8-t&&(e.z=55.8-t),e.z<-65.5+t&&(e.z=-65.5+t);const n=this.getCorridorHalfWidth(e.z)-t;e.x>n&&(e.x=n),e.x<-n&&(e.x=-n);for(let i=0;i<this.colliders.length;i++){const s=this.colliders[i];if(s.active===!1)continue;const o=Math.max(s.minX,Math.min(e.x,s.maxX)),a=Math.max(s.minZ,Math.min(e.z,s.maxZ)),l=e.x-o,c=e.z-a,h=l*l+c*c;if(h<t*t)if(h>1e-5){const d=Math.sqrt(h);e.x=o+l/d*t,e.z=a+c/d*t}else{const d=Math.abs(e.x-s.minX),u=Math.abs(s.maxX-e.x),f=Math.abs(e.z-s.minZ),g=Math.abs(s.maxZ-e.z),_=Math.min(d,u,f,g);_===d?e.x=s.minX-t:_===u?e.x=s.maxX+t:_===f?e.z=s.minZ-t:e.z=s.maxZ+t}}}updateShadowFocus(e){if(!e)return;const t=2,n=Math.round(e.x/t)*t,i=Math.round(e.z/t)*t;this.moonLight.target.position.set(n,0,i),this.moonLight.position.set(n+18,34,i+16),this.moonLight.target.updateMatrixWorld(),this.rain&&this.rain.position.set(e.x,0,e.z)}getBurningTownEncounters(){return[{arch:"ninja",x:-3.5,z:42,zone:1},{arch:"ninja",x:4.5,z:39,zone:1},{arch:"cyber_hound",x:16.5,z:42,zone:1},{arch:"guard_g11",x:-8,z:22,zone:2},{arch:"guard_g11",x:9.5,z:19,zone:2},{arch:"ninja",x:-19,z:18,zone:2},{arch:"ninja",x:18.5,z:9,zone:2},{arch:"sniper",x:8.5,z:4,zone:2},{arch:"cyber_hound",x:-5.5,z:-12,zone:3},{arch:"guard_rocket",x:5,z:-18,zone:3},{arch:"ninja",x:-1.5,z:-25,zone:3},{arch:"ninja",x:-7.5,z:-44,zone:4},{arch:"guard_g11",x:7.2,z:-46,zone:4},{arch:"cyber_hound",x:0,z:-50,zone:4},{arch:"sniper",x:-5,z:-57,zone:4},{arch:"reaper_elite",x:2,z:-55,zone:4}]}_addBackdropCylinder(e,t=16777215,n=46,i=64){const s=new Ut(i,i,n,36,1,!0),o=new ht({map:e,color:t,side:an,fog:!1}),a=new oe(s,o);a.position.y=n*.36,this.areaGroup.add(a)}_addSodiumFloodlight(e,t=Et+1.2,n=38){const i=Math.cos(e)*t,s=Math.sin(e)*t,o=new pt({color:2500646,roughness:.72,metalness:.65}),a=new qt;a.position.set(i,0,s),a.rotation.y=-e+Math.PI/2;const l=new oe(new Ut(.14,.22,8.2,8),o);l.position.y=4.1,l.castShadow=!0,a.add(l);const c=new oe(new vt(1.4,.42,.7),o);c.position.set(0,8.2,-.35),a.add(c);const h=new oe(new vt(1.15,.22,.16),new ht({color:16765324}));h.position.set(0,8.15,-.72),a.add(h),this.areaGroup.add(a);const d=new Ai(16758114,n,30,1.5);d.position.set(Math.cos(e)*(t-2),7.6,Math.sin(e)*(t-2)),this.areaGroup.add(d)}_addWeaponCratePickup(e,t,n,i){const s=new pt({map:this.tex.rustyMetal,color:10660760,roughness:.74,metalness:.22}),o=new oe(new vt(1.8,.75,1),s);o.position.set(e,.375,t),o.castShadow=!0,o.receiveShadow=!0,this.areaGroup.add(o);const a=this.weaponTemplates[n];let l=null;a&&(l=a.clone(!0),l.scale.setScalar(1.35),l.position.set(e,1.12,t),this.areaGroup.add(l));const c=new Ai(14267244,6,5.5,1.6);c.position.set(e,1.6,t),this.areaGroup.add(c),this.pickups.push({x:e,z:t,weaponKey:n,label:i,prop:l,light:c,active:!0,respawnTimer:0})}_buildForest(){this.scene.background=new we(725010),this.scene.fog=new zs(1120542,.017),this.hemi.color.setHex(9744064),this.hemi.groundColor.setHex(2897450),this.hemi.intensity=1.85,this.moonLight.color.setHex(13361390),this.moonLight.intensity=3.1,this._addBackdropCylinder(this.tex.forestBackdrop,11057344,44,62);const e=new oe(new Ut(Et+4,Et+5,1,48),new pt({map:this.tex.forestFloor,roughness:.86,metalness:.05}));e.position.y=-.5,e.receiveShadow=!0,this.areaGroup.add(e);const t=new pt({map:this.tex.treeBark,roughness:.92}),n=new pt({map:this.tex.mossyRock,roughness:.88}),i=new pt({map:this.tex.deadTree,transparent:!0,alphaTest:.35,side:Ot,roughness:.9});for(let s=0;s<24;s++){const o=s/24*Math.PI*2+s%2*.08,a=Et+1.2+s%3*2.2,l=Math.cos(o)*a,c=Math.sin(o)*a;if(s%2===0){const h=11+s%4*2.2,d=h*.76,u=new oe(new jt(d,h),i);u.position.set(l,h*.46,c),u.rotation.y=o+Math.PI*.5;const f=u.clone();f.rotation.y=o,this.areaGroup.add(u,f)}else{const h=new oe(new Ut(.42,.72,13,8),t);h.position.set(l,6.2,c),h.rotation.z=(s%3-1)*.06,h.castShadow=!0,h.receiveShadow=!0,this.areaGroup.add(h)}}for(let s=0;s<14;s++){const o=s/14*Math.PI*2+.22,a=Et-.8+s%2*1.6,l=1.6+s%3*.8,c=1.1+s%2*.9,h=new oe(new Xr(1,1),n);h.scale.set(l,c,l*.85),h.position.set(Math.cos(o)*a,c*.45,Math.sin(o)*a),h.rotation.set(s*.5,s*1.1,0),h.castShadow=!0,h.receiveShadow=!0,this.areaGroup.add(h)}for(let s=0;s<3;s++){const o=s/4*Math.PI*2+Math.PI/4,a=Math.cos(o)*(Et-4.5),l=Math.sin(o)*(Et-4.5),c=new oe(new vt(.6,2.2,.6),n);c.position.set(a,1.1,l),c.castShadow=!0,this.areaGroup.add(c);const h=new Ai(14261074,16,18,1.6);h.position.set(a,2.5,l),this.areaGroup.add(h)}}_buildMilitaryBase(){this.scene.background=new we(856082),this.scene.fog=new zs(1317150,.014),this.hemi.color.setHex(9081754),this.hemi.groundColor.setHex(2434080),this.moonLight.color.setHex(13161176),this.hemi.intensity=1.75,this.moonLight.intensity=2.75,this._addBackdropCylinder(this.tex.baseBackdrop,10134700,46,64);const e=new oe(new Ut(Et+3,Et+4,1,48),new pt({map:this.tex.stainedConcrete,color:7238512,roughness:.56,metalness:.22}));e.position.y=-.5,e.receiveShadow=!0,this.areaGroup.add(e);const t=new pt({map:this.tex.stainedConcreteWall,roughness:.85}),n=new pt({map:this.tex.rustyMetal,roughness:.72,metalness:.45}),i=new pt({map:this.tex.chainlink,transparent:!0,alphaTest:.3,side:Ot,roughness:.6,metalness:.65}),s=new pt({color:6051652,roughness:.94}),o=20;for(let l=0;l<o;l++){const c=l/o*Math.PI*2,h=Math.cos(c)*(Et+.9),d=Math.sin(c)*(Et+.9),u=new oe(new jt(8.4,4.2),i);if(u.position.set(h,2.6,d),u.rotation.y=-c+Math.PI/2,this.areaGroup.add(u),l%2===0){const f=new oe(new vt(5.5,1.3,.95),t);f.position.set(Math.cos(c)*(Et+.2),.65,Math.sin(c)*(Et+.2)),f.rotation.y=-c+Math.PI/2,f.castShadow=!0,f.receiveShadow=!0,this.areaGroup.add(f)}}const a=[{x:-16,z:-15,ry:.45},{x:17,z:-13,ry:-.6},{x:-17,z:14,ry:-.35},{x:15,z:16,ry:.8}];for(const l of a){const c=new oe(new vt(6.2,2.9,2.6),n);c.position.set(l.x,1.45,l.z),c.rotation.y=l.ry,c.castShadow=!0,c.receiveShadow=!0,this.areaGroup.add(c)}for(let l=0;l<6;l++){const c=l/6*Math.PI*2+.5,h=13.5,d=new oe(new vt(3.2,.9,.95),s);d.position.set(Math.cos(c)*h,.45,Math.sin(c)*h),d.rotation.y=-c+Math.PI/2,d.castShadow=!0,d.receiveShadow=!0,this.areaGroup.add(d)}for(let l=0;l<4;l++)this._addSodiumFloodlight(l/4*Math.PI*2+Math.PI/4,Et+1.1,44);this._addWeaponCratePickup(-9.5,0,"shell_railgun","SHELL RAILGUN OVERDRIVE"),this._addWeaponCratePickup(9.5,0,"organic_rifle","ORGANIC RIFLE OVERDRIVE")}_buildFinalSanctum(){this.scene.background=new we(789262),this.scene.fog=new zs(1315350,.018),this.hemi.color.setHex(9210520),this.hemi.groundColor.setHex(2498338),this.moonLight.color.setHex(13946070),this.moonLight.intensity=1.95,this._addBackdropCylinder(this.tex.baseBackdrop,8156288,48,66);const e=new oe(new Ut(Et+3,Et+4,1,48),new pt({map:this.tex.stainedConcrete,color:6051930,roughness:.48,metalness:.28}));e.position.y=-.5,e.receiveShadow=!0,this.areaGroup.add(e);const t=new oe(new co(10.5,11.1,48),new ht({color:9076316,transparent:!0,opacity:.35,side:Ot}));t.rotation.x=-Math.PI/2,t.position.y=.02,this.areaGroup.add(t);const n=new pt({map:this.tex.stainedConcreteWall,roughness:.85}),i=new pt({map:this.tex.rustyMetal,roughness:.72,metalness:.5}),s=new pt({map:this.tex.chainlink,transparent:!0,alphaTest:.3,side:Ot,roughness:.65,metalness:.6});for(let o=0;o<16;o++){const a=o/16*Math.PI*2,l=Math.cos(a)*(Et+.6),c=Math.sin(a)*(Et+.6);if(o%2===0){const h=new oe(new vt(2.2,7.5,2.2),n);h.position.set(l,3.75,c),h.rotation.y=-a,h.castShadow=!0,h.receiveShadow=!0,this.areaGroup.add(h)}else{const h=new oe(new jt(9.6,4.4),s);h.position.set(l,2.2,c),h.rotation.y=-a+Math.PI/2,this.areaGroup.add(h)}}for(const o of[-1,1]){const a=new oe(new vt(7,3.4,3.8),i);a.position.set(o*18,1.7,-14),a.rotation.y=o*-.4,a.castShadow=!0,this.areaGroup.add(a)}for(let o=0;o<4;o++)this._addSodiumFloodlight(o/4*Math.PI*2,Et+1.1,46);this._addWeaponCratePickup(0,-12,"shell_railgun","SHELL RAILGUN OVERDRIVE")}_makeFireGlowTex(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,72,4,64,64,60);n.addColorStop(0,"rgba(255, 245, 190, 1.0)"),n.addColorStop(.28,"rgba(255, 150, 36, 0.85)"),n.addColorStop(.62,"rgba(220, 58, 12, 0.35)"),n.addColorStop(1,"rgba(80, 10, 0, 0.0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const i=new a0(e);return i.colorSpace=Tt,i}_addColliderBox(e,t,n,i){const s={minX:e-n*.5,maxX:e+n*.5,minZ:t-i*.5,maxZ:t+i*.5,active:!0};return this.colliders.push(s),s}_addFireCluster(e,t,n,i=1,s=!1,o=28,a=!0){const l=new kr(this.fireMats.halo);l.position.set(e,t+.65*i,n),l.scale.set(2.4*i,2.5*i,1),this.areaGroup.add(l),this.fireFlames.push({mesh:l,baseX:e,baseY:t+.65*i,baseZ:n,baseW:2.4*i,baseH:2.5*i,phase:Math.random()*Math.PI*2,speed:6.5+Math.random()*3});const c=new kr(this.fireMats.outer);c.position.set(e-.14*i,t+.9*i,n+.08*i),c.scale.set(1.55*i,2.35*i,1),this.areaGroup.add(c),this.fireFlames.push({mesh:c,baseX:e-.14*i,baseY:t+.9*i,baseZ:n+.08*i,baseW:1.55*i,baseH:2.35*i,phase:Math.random()*Math.PI*2,speed:9.5+Math.random()*2.5});const h=new kr(this.fireMats.inner);if(h.position.set(e+.12*i,t+.68*i,n-.06*i),h.scale.set(1.05*i,1.55*i,1),this.areaGroup.add(h),this.fireFlames.push({mesh:h,baseX:e+.12*i,baseY:t+.68*i,baseZ:n-.06*i,baseW:1.05*i,baseH:1.55*i,phase:Math.random()*Math.PI*2,speed:12.8+Math.random()*2.5}),a)for(let d=0;d<2;d++){const u=new kr(d===0?this.fireMats.smokeA:this.fireMats.smokeB);u.position.set(e,t+1.5+d*2.4,n),u.scale.setScalar(1.6*i),this.areaGroup.add(u),this.smokePuffs.push({mesh:u,originX:e+(Math.random()-.5)*.4*i,originY:t+1.1*i,originZ:n+(Math.random()-.5)*.4*i,life:d*.5+Math.random()*.2,speed:.18+Math.random()*.07,scale:i})}s&&this.fireLightSources.push({x:e,y:t+2.2*i,z:n,intensity:o,phase:Math.random()*Math.PI*2})}_addBatchedBuilding(e,t,n,i,s,o,a="east",l={}){const c=l.fireLevel??1,h=!!l.background,d=!h&&l.porch!==!1,u=!h,f=.85,g=s*.5,_=s-g,m=f+s+2.35;e.addBox("stone",i+.35,f,o+.35,t,f*.5,n,0,0,0,!1),e.addBox("plaster",i,g,o,t,f+g*.5,n,0,0,0,u),e.addBox("plaster",i+.36,_,o+.3,t,f+g+_*.5,n,0,0,0,u),e.addBox("woodCharred",i+.58,.28,o+.52,t,f+g,n,0,0,0,!1),e.addBox("woodCharred",i+.44,.22,o+.44,t,f+s-.12,n,0,0,0,!1);for(const A of[-1,1])for(const R of[-1,1])e.addBox("woodCharred",.34,s+.2,.34,t+A*(i*.5+.06),f+s*.5,n+R*(o*.5+.06),0,0,0,!1);if(o>=i){const A=(i*.5+1.05)/Math.cos(.46);e.addBox("woodCharred",A,.26,o+1.2,t-(i*.25+.26),f+s+1.15,n,0,0,.46,u),e.addBox("woodCharred",A,.26,o+1.2,t+(i*.25+.26),f+s+1.15,n,0,0,-.46,u),e.addBox("woodWeathered",.32,.34,o+1.35,t,m,n,0,0,0,!1);for(const R of[-o*.5,o*.5])e.addBox("plaster",i*.62,1.2,.25,t,f+s+.6,n+R,0,0,0,!1),e.addBox("plaster",i*.3,.9,.25,t,f+s+1.45,n+R,0,0,0,!1)}else{const A=(o*.5+1.05)/Math.cos(.46);e.addBox("woodCharred",i+1.2,.26,A,t,f+s+1.15,n-(o*.25+.26),-.46,0,0,u),e.addBox("woodCharred",i+1.2,.26,A,t,f+s+1.15,n+(o*.25+.26),.46,0,0,u),e.addBox("woodWeathered",i+1.35,.34,.32,t,m,n,0,0,0,!1);for(const R of[-i*.5,i*.5])e.addBox("plaster",.25,1.2,o*.62,t+R,f+s+.6,n,0,0,0,!1),e.addBox("plaster",.25,.9,o*.3,t+R,f+s+1.45,n,0,0,0,!1)}e.addBox("stone",1.15,2.5,1.15,t+i*.22,m+.5,n-o*.2,0,0,0,!1);const E=(A,R,C,I,b)=>{const y=b?"winFire":"winWarm";I?(e.addBox(y,1.2,1,.08,A,R,C),e.addBox("woodCharred",1.44,.14,.18,A,R+.55,C),e.addBox("woodCharred",1.44,.14,.18,A,R-.55,C),e.addBox("woodCharred",.14,1.1,.18,A-.65,R,C),e.addBox("woodCharred",.14,1.1,.18,A+.65,R,C)):(e.addBox(y,.08,1,1.2,A,R,C),e.addBox("woodCharred",.18,.14,1.44,A,R+.55,C),e.addBox("woodCharred",.18,.14,1.44,A,R-.55,C),e.addBox("woodCharred",.18,1.1,.14,A,R,C-.65),e.addBox("woodCharred",.18,1.1,.14,A,R,C+.65))},S=f+g*.54,v=f+g+_*.52;if(a==="east"||a==="west"){const A=a==="east"?1:-1,R=t+A*(i*.5+.06),C=t+A*(i*.5+.24);if(e.addBox("woodWeathered",.18,2.2,1.3,R,f+1.1,n-o*.22),E(R,S,n+o*.22,!1,c>.9),E(C,v,n-o*.24,!1,!0),E(C,v,n+o*.24,!1,c>1.05),d){e.addBox("woodWeathered",1.9,.15,o*.72,t+A*(i*.5+.95),f+g-.12,n,0,0,-A*.26);for(const I of[-o*.3,o*.3])e.addBox("woodCharred",.2,g+f-.3,.2,t+A*(i*.5+1.65),(g+f)*.5-.15,n+I)}}else{const A=a==="south"?1:-1,R=n+A*(o*.5+.06),C=n+A*(o*.5+.22);if(e.addBox("woodWeathered",1.3,2.2,.18,t-i*.22,f+1.1,R),E(t+i*.22,S,R,!0,c>.9),E(t-i*.24,v,C,!0,!0),E(t+i*.24,v,C,!0,c>1.05),d){e.addBox("woodWeathered",i*.72,.15,1.9,t,f+g-.12,n+A*(o*.5+.95),A*.26,0,0);for(const I of[-i*.3,i*.3])e.addBox("woodCharred",.2,g+f-.3,.2,t+I,(g+f)*.5-.15,n+A*(o*.5+1.65))}}if(c>.5&&(this._addFireCluster(t,m-.3,n,1.35*c,!h&&c>=1.1,32,!h),!h&&c>=1)){const A=a==="east"||a==="south"?1:-1,R=a==="east"||a==="west"?t+A*(i*.5+.3):t+i*.24,C=a==="south"||a==="north"?n+A*(o*.5+.3):n+o*.22;this._addFireCluster(R,v-.2,C,.95*c,!1,0,!1)}if(!h){const A=(a==="east"||a==="west")&&d?1.5:.4,R=(a==="south"||a==="north")&&d?1.5:.4;this._addColliderBox(t,n,i+A,o+R)}}_initDebrisPools(e){const t=new vt(.62,.12,.16);this.woodDebrisInst=new Hs(t,e.woodWeathered,nu),this.woodDebrisInst.instanceMatrix.setUsage(_c),this.woodDebrisInst.frustumCulled=!1,this.woodDebrisInst.count=0,this.areaGroup.add(this.woodDebrisInst);const n=new Xr(.14,0);this.clayDebrisInst=new Hs(n,e.clay,iu),this.clayDebrisInst.instanceMatrix.setUsage(_c),this.clayDebrisInst.frustumCulled=!1,this.clayDebrisInst.count=0,this.areaGroup.add(this.clayDebrisInst),this.woodDebris=[],this.clayDebris=[],this.woodCursor=0,this.clayCursor=0}_spawnDebris(e,t,n,i=8){const s=e?this.clayDebris:this.woodDebris,o=e?iu:nu;for(let a=0;a<i;a++){const l=e?this.clayCursor++%o:this.woodCursor++%o,c=Math.random()*Math.PI*2,h=2.8+Math.random()*5.2;s[l]={px:t.x+(Math.random()-.5)*.7,py:t.y+.25+Math.random()*.7,pz:t.z+(Math.random()-.5)*.7,vx:n.x*(3+Math.random()*3.5)+Math.cos(c)*h,vy:3.4+Math.random()*4.8,vz:n.z*(3+Math.random()*3.5)+Math.sin(c)*h,rx:Math.random()*Math.PI,ry:Math.random()*Math.PI,rz:Math.random()*Math.PI,vrx:(Math.random()-.5)*14,vry:(Math.random()-.5)*14,vrz:(Math.random()-.5)*14,sx:e?.7+Math.random()*.8:.65+Math.random()*.9,sy:e?.7+Math.random()*.8:.8+Math.random()*.6,sz:.7+Math.random()*.8,settled:!1,bounces:0}}}_addBreakable(e,t,n,i,s){const o=new qt;o.position.set(t,0,n),o.rotation.y=i;const a=new Tl;let l=1.1,c=1.1,h=.85,d=30,u=7,f=!1;if(e==="barrel")a.addCyl("woodWeathered",.38,.35,.96,8,-.32,.48,0),a.addCyl("woodWeathered",.38,.35,.96,8,.36,.48,.24),a.addCyl("woodCharred",.36,.34,.9,8,.18,.36,-.46,0,0,Math.PI/2),a.addCyl("metalWorn",.39,.39,.08,8,-.32,.72,0),a.addCyl("metalWorn",.39,.39,.08,8,.36,.72,.24),l=1.45,c=1.45,h=1.05,d=28,u=9;else if(e==="crate")a.addBox("woodWeathered",.95,.92,.95,-.35,.46,0),a.addBox("woodWeathered",.72,.7,.72,-.18,1.25,.06,0,-.35,0),a.addBox("woodCharred",.84,.82,.84,.45,.41,.25,0,.25,0),l=1.65,c=1.35,h=1.1,d=32,u=10;else if(e==="pot"){for(const[S,v,A]of[[-.28,.1,1],[.28,-.12,.85],[.05,.32,.72]])a.addCyl("clay",.18*A,.26*A,.62*A,8,S,.31*A,v),a.addCyl("clay",.15*A,.12*A,.16*A,8,S,.66*A,v);l=1,c=1,h=.85,d=18,u=9,f=!0}else if(e==="fence"){for(const S of[-1.2,0,1.2])a.addBox("woodCharred",.18,1.12,.18,S,.56,0);for(const S of[.38,.82])a.addBox("woodWeathered",2.8,.14,.1,0,S,0);l=2.8,c=.45,h=1.4,d=24,u=8}else if(e==="cart"){a.addBox("woodWeathered",2.4,.18,1.35,0,.58,0,0,0,.14),a.addBox("woodWeathered",.85,.7,.85,-.35,.98,0,0,.3,0),a.addTorus("woodWeathered",.46,.07,5,10,-.25,.46,.74),a.addTorus("woodWeathered",.44,.06,5,10,.85,.08,-.76,Math.PI/2,0,0);for(const S of[-.62,.62])a.addBox("woodCharred",2.4,.4,.1,0,.84,S,0,0,.14);l=2.5,c=1.5,h=1.55,d=46,u=12}else if(e==="stall"){a.addBox("woodWeathered",3.2,.95,1.3,0,.475,0);for(const S of[-1.45,1.45])for(const v of[-.55,.55])a.addBox("woodCharred",.16,2.55,.16,S,1.275,v);a.addBox("woodCharred",3.7,.16,.16,0,2.42,.95),a.addBox("woodCharred",.62,.46,.55,-.7,1.18,.1),a.addBox("stallCloth",3.6,.14,1.9,0,2.58,.05,.22,0,0),a.addCyl("clay",.18,.24,.52,7,.75,1.21,-.05),l=3.3,c=1.5,h=1.85,d=52,u=14}a.flush(o,s),this.areaGroup.add(o);const g=Math.abs(Math.cos(i)),_=Math.abs(Math.sin(i)),m=l*g+c*_,p=l*_+c*g,E=this._addColliderBox(t,n,m,p);this.breakables.push({id:this.breakables.length,kind:e,mesh:o,pos:new T(t,0,n),radius:h,hp:d,maxHp:d,broken:!1,shakeTimer:0,debrisCount:u,isClay:f,collider:E})}_breakProp(e,t,n){if(!e.broken){if(e.broken=!0,e.mesh.visible=!1,e.collider&&(e.collider.active=!1),this._spawnDebris(e.isClay,e.pos,t,e.debrisCount),Math.random()<.3&&this.drops.length<10){const i=Math.random()<.55,s=new oe(this._dropGeo,i?this._dropMatHp:this._dropMatRage);s.position.set(e.pos.x,.65,e.pos.z),this.areaGroup.add(s),this.drops.push({mesh:s,pos:s.position,kind:i?"hp":"rage",amount:i?10:14,age:0,life:20})}n&&n(e)}}hitBreakablesInArc(e,t,n,i,s,o){let a=0;for(let l=0;l<this.breakables.length;l++){const c=this.breakables[l];if(c.broken)continue;const h=c.pos.x-e.x,d=c.pos.z-e.z,u=Math.hypot(h,d);if(!(u>n+c.radius)&&!(i>-1&&u>.5&&h/u*t.x+d/u*t.z<i-.15)&&(c.hp-=s,c.shakeTimer=.16,c.hp<=0)){const f=u>.05?new T(h/u,0,d/u):t.clone();this._breakProp(c,f,o),a++}}return a}hitBreakablesInRadius(e,t,n,i){let s=0;for(let o=0;o<this.breakables.length;o++){const a=this.breakables[o];if(a.broken)continue;const l=a.pos.x-e.x,c=a.pos.z-e.z,h=Math.hypot(l,c);if(!(h>t+a.radius)&&(a.hp-=n,a.shakeTimer=.16,a.hp<=0)){const d=h>.05?new T(l/h,0,c/h):new T(0,0,-1);this._breakProp(a,d,i),s++}}return s}collectDropsNear(e,t){for(let n=this.drops.length-1;n>=0;n--){const i=this.drops[n],s=e.x-i.pos.x,o=e.z-i.pos.z,a=s*s+o*o;if(a<12){const l=Math.sqrt(a)||.01;i.pos.x+=s/l*.16,i.pos.z+=o/l*.16}a<1.8&&(this.areaGroup.remove(i.mesh),this.drops.splice(n,1),t&&t(i))}}getBreakablesDebug(){const e=this.breakables.length,t=this.breakables.filter(n=>n.broken).length;return{total:e,broken:t,intact:e-t,woodDebrisCount:this.woodDebris.length,clayDebrisCount:this.clayDebris.length,drops:this.drops.length,sample:this.breakables.slice(0,8).map(n=>({id:n.id,kind:n.kind,x:+n.pos.x.toFixed(1),z:+n.pos.z.toFixed(1),broken:n.broken}))}}_buildBurningTown(){this.isLinear=!0,this.scene.background=new we(788231),this.scene.fog=new zs(1444874,.0115),this.hemi.color.setHex(8941160),this.hemi.groundColor.setHex(2758418),this.hemi.intensity=1.32,this.moonLight.color.setHex(13153446),this.moonLight.intensity=1.82;const e={stoneRoad:this._makePbrMat("stone",10,22,{roughness:.86,color:9472130}),stonePlaza:this._makePbrMat("stone",12,10,{roughness:.86,color:9735044}),stone:this._makePbrMat("stone",2,2,{roughness:.9,color:8682871}),dirt:this._makePbrMat("dirt_packed",16,26,{roughness:1,metalness:0,skipRoughnessMap:!0,color:6442558}),forestTrail:this._makePbrMat("dirt_packed",3,8,{roughness:1,metalness:0,skipRoughnessMap:!0,color:7165506}),forestFloor:this._makePbrMat("foliage_forest_floor",16,14,{roughness:1,metalness:0,skipRoughnessMap:!0,color:7308642}),woodCharred:this._makePbrMat("wood_charred",2,2,{roughness:.92,color:8154984}),woodWeathered:this._makePbrMat("wood_weathered",2,2,{roughness:.88,color:9338478}),plaster:this._makePbrMat("stone",3,2,{roughness:.95,color:7891806}),metalWorn:this._makePbrMat("metal_worn",2,2,{roughness:.56,metalness:.68,color:10000020}),clay:new pt({color:9195058,roughness:.84,metalness:.04}),stallCloth:this._makePbrMat("wood_charred",2,1,{roughness:.96,metalness:0,color:8008744}),winFire:new ht({color:16745508}),winWarm:new ht({color:7223836}),pineLeaf:new pt({color:2110760,roughness:.94,metalness:.02})};this._initDebrisPools(e);const t=new Tl,n=new oe(new jt(92,96),e.dirt);n.rotation.x=-Math.PI/2,n.position.set(0,-.04,14),n.receiveShadow=!0,this.areaGroup.add(n);const i=new oe(new jt(16,90),e.stoneRoad);i.rotation.x=-Math.PI/2,i.position.set(0,0,13),i.receiveShadow=!0,this.areaGroup.add(i);const s=new oe(new jt(42,36),e.stonePlaza);s.rotation.x=-Math.PI/2,s.position.set(0,.008,15),s.receiveShadow=!0,this.areaGroup.add(s);const o=new oe(new jt(16,14),e.stone);o.rotation.x=-Math.PI/2,o.position.set(-22,.006,18),o.receiveShadow=!0,this.areaGroup.add(o);const a=new oe(new jt(14,14),e.stone);a.rotation.x=-Math.PI/2,a.position.set(21,.006,9),a.receiveShadow=!0,this.areaGroup.add(a),t.addBox("stone",.7,.22,22,-8.3,.11,45),t.addBox("stone",.7,.22,24,-8.3,.11,-18),t.addBox("stone",.7,.22,24,8.3,.11,-18);const l=new oe(new jt(88,56),e.forestFloor);l.rotation.x=-Math.PI/2,l.position.set(0,-.01,-59),l.receiveShadow=!0,this.areaGroup.add(l);const c=[{x:0,z:-35.5,w:5.2,d:8.5,rot:0},{x:-.4,z:-42.5,w:4.2,d:8.5,rot:.08},{x:-.8,z:-49.5,w:3.6,d:8.5,rot:.04},{x:-.3,z:-56.5,w:3.2,d:8.5,rot:-.08},{x:.3,z:-63,w:2.8,d:8.5,rot:-.05}];for(const U of c){const G=new oe(new jt(U.w,U.d),e.forestTrail);G.rotation.x=-Math.PI/2,G.rotation.z=U.rot,G.position.set(U.x,.012,U.z),G.receiveShadow=!0,this.areaGroup.add(G)}for(const U of[-1,1])t.addBox("stone",2.4,6.4,2.4,U*6.8,3.2,57.2,0,0,0,!0),t.addBox("woodCharred",2.7,.5,2.7,U*6.8,6.5,57.2),t.addBox("stone",18,3.8,1.5,U*16.5,1.9,57.2);t.addBox("woodCharred",16.4,.9,1.8,0,6.2,57.2,0,0,0,!0),this._addBatchedBuilding(t,-18.5,48,8.2,5.4,10.5,"east",{fireLevel:1.05}),this._addBatchedBuilding(t,-18.5,35,8.2,6.2,10,"east",{fireLevel:1.15}),this._addBatchedBuilding(t,16.5,52.5,8.5,5,7.2,"north",{fireLevel:.95,porch:!1}),this._addBatchedBuilding(t,29,43,7.8,5.8,13,"west",{fireLevel:1.1}),this._addBatchedBuilding(t,18,32.5,8.8,5.6,7.6,"west",{fireLevel:1.05}),this._addBatchedBuilding(t,-25.5,29.5,9,6,8.2,"south",{fireLevel:1.1}),this._addBatchedBuilding(t,-34.5,18,7.6,5.4,14,"east",{fireLevel:1.15}),this._addBatchedBuilding(t,-25.5,6,9,6.4,8.8,"north",{fireLevel:1.2}),t.addBox("stone",3.4,1.2,2.2,-28,.6,18),t.addBox("woodCharred",.24,3.2,.24,-29.5,1.6,16.8),t.addBox("woodCharred",.24,3.2,.24,-26.5,1.6,16.8),t.addBox("woodCharred",.24,3.2,.24,-29.5,1.6,19.2),t.addBox("woodCharred",.24,3.2,.24,-26.5,1.6,19.2),t.addBox("woodWeathered",4.2,.2,3.4,-28,3.3,18,.16,0,0),this._addColliderBox(-28,18,3.6,2.4),this._addFireCluster(-27.8,1.25,18,.78,!0,26,!0),this._addBatchedBuilding(t,25.5,22,8.6,6.2,10.5,"west",{fireLevel:1.15}),this._addBatchedBuilding(t,33,9,8.2,6.8,14.5,"west",{fireLevel:1.2}),this._addBatchedBuilding(t,24.5,-2.5,8.6,5.6,8.4,"north",{fireLevel:1.05}),this._addBatchedBuilding(t,-20.5,-6,8.4,5.6,8.5,"east",{fireLevel:1.1}),this._addBatchedBuilding(t,-27.5,-18.5,7.6,5.4,11.5,"east",{fireLevel:1.05}),this._addBatchedBuilding(t,-19.5,-27,8.4,5.8,7.6,"east",{fireLevel:1}),this._addBatchedBuilding(t,20.5,-10.5,8.2,5.4,8.8,"west",{fireLevel:1.1}),this._addBatchedBuilding(t,27.5,-21.5,7.6,6.2,10.5,"west",{fireLevel:1.15}),t.addBox("stone",5.2,4.5,5.2,-16.5,2.25,-4.5,0,0,0,!0),t.addBox("woodCharred",4.6,5.2,4.6,-16.5,7.1,-4.5,0,0,0,!1),t.addBox("woodWeathered",6.2,.35,6.2,-16.5,9.75,-4.5),t.addBox("woodCharred",5.6,.35,5.6,-16.5,11.8,-4.5);for(const U of[-2.2,2.2])for(const G of[-2.2,2.2])t.addBox("woodCharred",.32,2.1,.32,-16.5+U,10.75,-4.5+G);this._addColliderBox(-16.5,-4.5,5.4,5.4),this._addFireCluster(-16.5,9.9,-4.5,1.35,!1,0,!0),this._addBatchedBuilding(t,-32,46,9,7.2,11,"east",{background:!0,fireLevel:.9}),this._addBatchedBuilding(t,38,32,9,7.6,12,"west",{background:!0,fireLevel:.85}),this._addBatchedBuilding(t,-39,3,9,7,12,"east",{background:!0,fireLevel:.85}),this._addBatchedBuilding(t,38,-12,9,7.4,11,"west",{background:!0,fireLevel:.9}),this._addBatchedBuilding(t,-34,-27,9,6.8,10,"east",{background:!0,fireLevel:.7});const h=-3.5,d=16;t.addCyl("stone",1.45,1.62,1.08,12,h,.54,d,0,0,0,!0),t.addTorus("stone",1.35,.17,7,14,h,1.08,d,Math.PI/2,0,0);for(const U of[-1.22,1.22])t.addBox("woodCharred",.2,2.35,.2,h+U,2.15,d);t.addCyl("woodWeathered",.1,.1,2.3,8,h,2.05,d,0,0,Math.PI/2),t.addBox("woodCharred",3.05,.15,1.45,h,3.48,d-.5,-.46,0,0),t.addBox("woodCharred",3.05,.15,1.45,h,3.48,d+.5,.46,0,0);const u=new oe(new Qc(1.18,12),new ht({color:329224}));u.rotation.x=-Math.PI/2,u.position.set(h,1.04,d),this.areaGroup.add(u),this._addColliderBox(h,d,3,3);for(const U of[-1,1])t.addBox("stone",3.6,7.6,3.6,U*7.4,3.8,-32,0,0,0,!0),t.addBox("woodCharred",4.1,.45,4.1,U*7.4,7.7,-32),t.addBox("woodWeathered",2.4,4.8,.36,U*5.2,2.4,-30.5,0,U*.62,0),t.addBox("woodCharred",24,4.4,1.2,U*21,2.2,-32),this._addColliderBox(U*7.4,-32,3.8,3.8),this._addColliderBox(U*21,-32,24,1.8);t.addBox("woodCharred",17.5,1.15,2.2,0,7.1,-32,0,0,0,!0),t.addBox("stone",15.8,.45,2.6,0,7.9,-32),this._addFireCluster(-7.4,7.9,-32,1.15,!1,0,!0),this._addFireCluster(7.4,7.9,-32,1.15,!1,0,!0);const f=[{x:-7.6,z:48,inten:30},{x:7.6,z:44,inten:30},{x:18.5,z:41,inten:26},{x:-11.5,z:24,inten:32},{x:11.5,z:22,inten:32},{x:-10.5,z:6,inten:30},{x:12.5,z:5,inten:30},{x:22,z:10,inten:28},{x:-7.8,z:-12,inten:28},{x:7.8,z:-16,inten:28},{x:-5.4,z:-30.2,inten:26},{x:5.4,z:-30.2,inten:26}];for(const U of f){t.addCyl("metalWorn",.52,.28,.36,8,U.x,.86,U.z);for(let G=0;G<3;G++){const V=G/3*Math.PI*2;t.addCyl("metalWorn",.05,.06,.92,5,U.x+Math.cos(V)*.26,.44,U.z+Math.sin(V)*.26)}this._addFireCluster(U.x,1,U.z,.82,!0,U.inten,!1)}for(let U=0;U<3;U++){const G=new Ai(16739106,28,28,1.5),V=this.fireLightSources[U]||{x:0,y:3,z:40,intensity:28,phase:U};G.position.set(V.x,V.y,V.z),this.areaGroup.add(G),this.fireLights.push({light:G,baseIntensity:V.intensity,phase:V.phase})}const g=[["barrel",-5.4,46.5,.3],["crate",5.5,47,-.2],["pot",-6.8,43,.5],["cart",-6.2,37.5,.35],["fence",7.8,39,0],["barrel",6.4,34,-.4],["crate",15,46,.2],["barrel",20.5,44.5,-.3],["pot",17.5,47.5,.1],["cart",21.5,39.5,-.45],["fence",13.2,41.5,Math.PI/2],["stall",-12.5,22,.28],["stall",13,21.5,-.3],["stall",-12,6.5,.18],["stall",12.5,7.5,-.22],["barrel",-6.8,26,.4],["crate",6.5,26.5,-.3],["pot",-1.2,18.2,.2],["crate",4.8,15.5,.5],["cart",7.5,11.5,-.4],["barrel",-8,12.5,.6],["pot",10,15,-.2],["fence",-4.5,4,.1],["crate",3.5,2,-.35],["fence",-16.5,23,.15],["barrel",-20.5,22.5,-.4],["crate",-23.5,14.5,.3],["pot",-18.5,13,.2],["cart",-22,18.5,.5],["barrel",17.5,13.5,.25],["crate",23.5,13,-.2],["pot",24.5,6.5,.4],["cart",20,5.5,.35],["cart",-6,-10.5,.28],["fence",5.8,-11.5,-.18],["barrel",-7.2,-19.5,.4],["crate",6.5,-21,-.3],["pot",-4,-26.5,.2]];for(const[U,G,V,q]of g)this._addBreakable(U,G,V,q,e);t.flush(this.areaGroup,e);const _=[[-10.5,-37,1.05,!0],[-14,-42,1.25,!0],[-12,-49,1.15,!0],[-15.5,-55,1.3,!0],[-11.5,-61,1.2,!0],[-19,-45,1.35,!1],[-21.5,-53,1.4,!1],[-18.5,-62,1.3,!1],[10.5,-38,1.1,!0],[14.5,-43,1.25,!0],[12.5,-50,1.18,!0],[16,-56,1.32,!0],[11.8,-62,1.22,!0],[19.5,-46,1.36,!1],[22,-54,1.38,!1],[19,-63,1.28,!1],[-24,-67,1.45,!1],[-16,-69,1.4,!1],[-8,-70,1.35,!1],[0,-71,1.45,!1],[8,-70,1.38,!1],[16,-69,1.42,!1],[24,-67,1.4,!1],[-26,-39,1.3,!1],[26,-40,1.32,!1],[-28,-50,1.42,!1],[28,-51,1.4,!1],[-27,-60,1.35,!1],[27,-61,1.38,!1],[-11,-74,1.5,!1],[11,-74,1.48,!1],[-4,-75,1.44,!1],[4,-75,1.46,!1]],m=new Ut(.24,.42,4.4,7),p=new Hs(m,e.woodWeathered,_.length);p.receiveShadow=!0;const E=new Ca(2.1,3.6,7),S=new Hs(E,e.pineLeaf,_.length*3);S.receiveShadow=!0;let v=0;_.forEach(([U,G,V,q],Y)=>{Us.set(U,2.2*V,G),Yo.set(0,Y*1.1,0),Dr.setFromEuler(Yo),Ns.set(V,V,V),Ds.compose(Us,Dr,Ns),p.setMatrixAt(Y,Ds);const W=[{y:4.1,sx:1.08,sy:1.05},{y:6.1,sx:.84,sy:.96},{y:7.9,sx:.56,sy:.86}];for(const ee of W)Us.set(U,ee.y*V,G),Ns.set(V*ee.sx,V*ee.sy,V*ee.sx),Ds.compose(Us,Dr,Ns),S.setMatrixAt(v++,Ds);q&&this._addColliderBox(U,G,1.1*V,1.1*V)}),p.instanceMatrix.needsUpdate=!0,S.instanceMatrix.needsUpdate=!0,this.areaGroup.add(p,S);const A=new Tl,R=[[-8.5,-45,1.3],[9.2,-48,1.5],[-10,-57,1.6],[8.8,-59,1.35]];for(const[U,G,V]of R)A.addGeo("stone",new Xr(V,0),U,V*.48,G,.3,U,.2),this._addColliderBox(U,G,V*1.5,V*1.5);A.addCyl("woodWeathered",.36,.44,5.2,7,-6.5,.32,-52,0,.45,Math.PI/2),A.addCyl("woodWeathered",.32,.4,4.6,7,7.8,.3,-40,0,-.55,Math.PI/2),A.flush(this.areaGroup,e);const C=new Ai(7251676,40,48,1.25);C.position.set(0,11,-50),this.areaGroup.add(C);const I=160,b=new Float32Array(I*3),y=[];for(let U=0;U<I;U++)b[U*3]=(Math.random()-.5)*44,b[U*3+1]=Math.random()*14,b[U*3+2]=-32+Math.random()*88,y.push({vy:1.4+Math.random()*2.2,vx:(Math.random()-.5)*.9,phase:Math.random()*Math.PI*2});const P=new Pt;P.setAttribute("position",new Nt(b,3));const z=new Jc({color:16747560,size:.16,transparent:!0,opacity:.85,blending:Hn,depthWrite:!1});this.emberPoints=new Lf(P,z),this.emberData=y,this.areaGroup.add(this.emberPoints),this._addWeaponCratePickup(-21.5,18,"organic_rifle","ORGANIC RIFLE CACHE")}_updateDebrisPool(e,t,n){if(!t||e.length===0)return;let i=0,s=!1;const o=Math.pow(.015,n);for(let a=0;a<e.length;a++){const l=e[a];l&&(l.settled||(s=!0,l.vy-=22*n,l.px+=l.vx*n,l.py+=l.vy*n,l.pz+=l.vz*n,l.rx+=l.vrx*n,l.ry+=l.vry*n,l.rz+=l.vrz*n,l.py<=.08&&(l.py=.08,l.vy<-1.4&&l.bounces<2?(l.vy=-l.vy*.34,l.vx*=.62,l.vz*=.62,l.vrx*=.5,l.vry*=.5,l.vrz*=.5,l.bounces++):(l.vy=0,l.vx*=o,l.vz*=o,l.vrx*=o,l.vry*=o,l.vrz*=o,Math.abs(l.vx)+Math.abs(l.vz)<.08&&(l.vx=l.vy=l.vz=l.vrx=l.vry=l.vrz=0,l.settled=!0)))),Us.set(l.px,l.py,l.pz),Yo.set(l.rx,l.ry,l.rz),Dr.setFromEuler(Yo),Ns.set(l.sx,l.sy,l.sz),Ds.compose(Us,Dr,Ns),t.setMatrixAt(i++,Ds))}t.count=i,(s||i!==t._lastCount)&&(t.instanceMatrix.needsUpdate=!0,t._lastCount=i)}update(e,t,n=null){const i=this.rainGeo.attributes.position.array,s=32*e;for(let o=0;o<i.length;o+=6)if(i[o+1]-=s,i[o+4]-=s,i[o+1]<0){const a=22+Math.random()*6;i[o+1]=a,i[o+4]=a-.95}if(this.rainGeo.attributes.position.needsUpdate=!0,this.fireFlames.length>0)for(let o=0;o<this.fireFlames.length;o++){const a=this.fireFlames[o],l=Math.sin(t*a.speed+a.phase)*.16+Math.cos(t*a.speed*1.63+a.phase)*.09,c=Math.sin(t*(a.speed*.55)+a.phase*1.3)*.11;a.mesh.scale.set(a.baseW*(1+l*.28),a.baseH*(1+l*.52),1),a.mesh.position.set(a.baseX+c,a.baseY+l*.16,a.baseZ)}if(this.fireLights.length>0&&this.fireLightSources.length>0){if(n){const o=[];for(let l=0;l<this.fireLightSources.length;l++){const c=this.fireLightSources[l],h=c.x-n.x,d=c.z-n.z,u=h*h+d*d;o.length<this.fireLights.length?(o.push({s:c,d2:u}),o.sort((f,g)=>f.d2-g.d2)):u<o[o.length-1].d2&&(o[o.length-1]={s:c,d2:u},o.sort((f,g)=>f.d2-g.d2))}const a=1-Math.exp(-8*e);for(let l=0;l<o.length;l++){const c=this.fireLights[l],h=o[l].s;c.light.position.x+=(h.x-c.light.position.x)*a,c.light.position.y+=(h.y-c.light.position.y)*a,c.light.position.z+=(h.z-c.light.position.z)*a,c.baseIntensity=h.intensity,c.phase=h.phase}}for(let o=0;o<this.fireLights.length;o++){const a=this.fireLights[o];a.light.intensity=a.baseIntensity*(.86+.16*Math.sin(t*9.5+a.phase)+.08*Math.sin(t*21.3+a.phase*2))}}if(this.smokePuffs.length>0)for(let o=0;o<this.smokePuffs.length;o++){const a=this.smokePuffs[o];a.life+=e*a.speed,a.life>=1&&(a.life-=1),a.mesh.position.set(a.originX+Math.sin(t*.9+o)*.95*a.life,a.originY+a.life*8.2*a.scale,a.originZ+a.life*1.1);const l=(1.1+a.life*3.4)*a.scale;a.mesh.scale.set(l,l,1)}if(this.emberPoints&&this.emberData){const o=this.emberPoints.geometry.attributes.position.array;for(let a=0;a<this.emberData.length;a++){const l=this.emberData[a];o[a*3]+=(l.vx+Math.sin(t*2.2+l.phase)*.6)*e,o[a*3+1]+=l.vy*e,o[a*3+1]>15&&(o[a*3+1]=.2+Math.random()*1.5,o[a*3]=(Math.random()-.5)*44,o[a*3+2]=-32+Math.random()*88)}this.emberPoints.geometry.attributes.position.needsUpdate=!0}for(let o=0;o<this.breakables.length;o++){const a=this.breakables[o];if(!a.broken&&a.shakeTimer>0){a.shakeTimer=Math.max(0,a.shakeTimer-e);const l=a.shakeTimer>0?Math.sin(t*65)*.08:0;a.mesh.position.x=a.pos.x+l}}this._updateDebrisPool(this.woodDebris,this.woodDebrisInst,e),this._updateDebrisPool(this.clayDebris,this.clayDebrisInst,e);for(let o=this.drops.length-1;o>=0;o--){const a=this.drops[o];a.age+=e,a.mesh.rotation.y=t*2.6,a.mesh.position.y=.65+Math.sin(t*4+o)*.14,a.age>=a.life&&(this.areaGroup.remove(a.mesh),this.drops.splice(o,1))}for(const o of this.pickups)o.prop&&(o.prop.visible=o.active,o.active&&(o.prop.rotation.y=t*1.4,o.prop.position.y=1.15+Math.sin(t*2.6)*.08)),o.active||(o.respawnTimer-=e,o.respawnTimer<=0&&(o.active=!0))}}const oM=new Ia;function An(r){const e=oM.load(r);return e.colorSpace=Tt,e}class aM{constructor(e,t=20){this.maxSegments=t,this.points=[],this.pool=Array.from({length:t+2},()=>({base:new T,tip:new T})),this._emitAccum=0,this.colorA=new we(14412021),this.colorB=new we(7243164);const n=t*2;this.positions=new Float32Array(n*3),this.colors=new Float32Array(n*3);const i=[];for(let s=0;s<t-1;s++){const o=s*2,a=o+1,l=o+2,c=o+3;i.push(o,a,l,a,c,l)}this.geometry=new Pt,this.geometry.setAttribute("position",new Nt(this.positions,3)),this.geometry.setAttribute("color",new Nt(this.colors,3)),this.geometry.setIndex(i),this.material=new ht({vertexColors:!0,transparent:!0,opacity:.36,side:Ot,blending:Hn,depthWrite:!1}),this.mesh=new oe(this.geometry,this.material),this.mesh.frustumCulled=!1,e.add(this.mesh)}setColors(e,t){this.colorA.setHex(e),this.colorB.setHex(t)}clear(){for(;this.points.length>0;)this.pool.push(this.points.pop());this._emitAccum=0,this.geometry.setDrawRange(0,0)}update(e,t,n,i=1/60){this._emitAccum+=i;const s=1/62;if(n)if(this.points.length===0||this._emitAccum>=s){this._emitAccum=this._emitAccum>=s?this._emitAccum%s:0;const a=this.pool.length>0?this.pool.pop():this.points.pop();a.base.copy(e),a.tip.copy(t),this.points.unshift(a),this.points.length>this.maxSegments&&this.pool.push(this.points.pop())}else this.points.length>0&&(this.points[0].base.copy(e),this.points[0].tip.copy(t));else this.points.length>0&&this._emitAccum>=s&&(this._emitAccum=0,this.pool.push(this.points.pop()),this.points.length>0&&this.pool.push(this.points.pop()));const o=this.points.length;if(o<2){this.geometry.setDrawRange(0,0);return}for(let a=0;a<o;a++){const l=this.points[a],c=Math.pow(1-a/(o-1),1.5),h=a*6;this.positions[h]=l.tip.x,this.positions[h+1]=l.tip.y,this.positions[h+2]=l.tip.z,this.positions[h+3]=l.base.x,this.positions[h+4]=l.base.y,this.positions[h+5]=l.base.z,this.colors[h]=this.colorA.r*c,this.colors[h+1]=this.colorA.g*c,this.colors[h+2]=this.colorA.b*c,this.colors[h+3]=this.colorB.r*c*.65,this.colors[h+4]=this.colorB.g*c*.65,this.colors[h+5]=this.colorB.b*c*.65}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0,this.geometry.setDrawRange(0,(o-1)*6)}}const lM=44,cM=14;class hM{constructor(e){this.scene=e,this.sprites=[],this.spritePool=[],this.shockwaves=[],this.slashPool=[],this.ringPool=[],this.tex={wolfSlash:An("./textures/fx_wolf_slash.png"),ninjaSlash:An("./textures/fx_ninja_slash.png"),reaperSlash:An("./textures/fx_reaper_slash.png"),sparks:An("./textures/fx_spark_burst.png"),impact:An("./textures/fx_impact.png"),bloodMist:An("./textures/fx_blood_mist.png"),bloodSplatter:An("./textures/fx_blood_splatter.png"),smoke:An("./textures/fx_smoke2.png"),dust:An("./textures/fx_dust2.png"),expFire:An("./textures/fx_exp_fire.png"),expDebris:An("./textures/fx_exp_debris.png"),rageFlame:An("./textures/fx_rage_flame.png")},this.slashGeoWolf=new jt(4.4,2.4),this.slashGeoEnemy=new jt(3.2,1.8),this.ringGeo=new co(.84,1,28);for(let t=0;t<lM;t++){const n=new ns({map:this.tex.sparks,transparent:!0,opacity:0,depthWrite:!1}),i=new kr(n);i.visible=!1,this.scene.add(i),this.spritePool.push({sp:i,vel:new T,age:0,life:.3,s0:1,s1:1,initOpacity:1})}for(let t=0;t<cM;t++){const n=new ht({map:this.tex.wolfSlash,transparent:!0,opacity:0,blending:Hn,side:Ot,depthWrite:!1}),i=new oe(this.slashGeoWolf,n);i.visible=!1,this.scene.add(i),this.slashPool.push({mesh:i,age:0,duration:.22,maxRadius:1.35,isSlash:!0});const s=new ht({color:13213800,transparent:!0,opacity:0,side:Ot,blending:Hn,depthWrite:!1}),o=new oe(this.ringGeo,s);o.rotation.x=-Math.PI/2,o.visible=!1,this.scene.add(o),this.ringPool.push({mesh:o,age:0,duration:.34,maxRadius:6,isSlash:!1})}}spawnSprite(e,t,n={}){const i=this.tex[e];if(!i)return;let s=this.spritePool.pop();if(!s&&(s=this.sprites.shift(),!s))return;const o=n.additive??!1,a=s.sp.material;a.map=i,a.opacity=n.opacity??.95,a.blending=o?Hn:os,a.rotation=n.rotation??Math.random()*Math.PI*2,a.color.setHex(n.color??16777215),s.sp.position.copy(t);const l=n.startScale??1;s.sp.scale.set(l,l,1),s.sp.visible=!0,n.vel?s.vel.copy(n.vel):s.vel.set(0,.4,0),s.age=0,s.life=n.life??.32,s.s0=l,s.s1=n.endScale??l*1.65,s.initOpacity=n.opacity??.95,this.sprites.push(s)}spawnSlashArc(e,t,n){const i=e==="reaper"?"reaperSlash":e==="ninja"?"ninjaSlash":"wolfSlash",s=this.tex[i];if(!s)return;let o=this.slashPool.pop();if(!o){const a=this.shockwaves.findIndex(l=>l.isSlash);if(a>=0)o=this.shockwaves.splice(a,1)[0];else return}o.mesh.geometry=e==="wolf"?this.slashGeoWolf:this.slashGeoEnemy,o.mesh.material.map=s,o.mesh.material.opacity=.92,o.mesh.position.copy(t),o.mesh.rotation.set(-Math.PI*.42+(Math.random()-.5)*.4,n,(Math.random()-.5)*.6),o.mesh.scale.set(.85,.85,1),o.mesh.visible=!0,o.age=0,o.duration=.22,o.maxRadius=1.35,o.isSlash=!0,this.shockwaves.push(o)}burstHit(e,t=!1){this.spawnSprite("bloodMist",e,{startScale:t?1.5:1,endScale:t?2.7:1.9,life:.36,opacity:.92,color:13373982});const n=new T((Math.random()-.5)*.45,.18,(Math.random()-.5)*.45).add(e);this.spawnSprite("bloodSplatter",n,{startScale:1.05,endScale:2.1,life:.32,opacity:.88,color:12061976}),this.spawnSprite("sparks",e,{startScale:t?.95:.72,endScale:t?1.75:1.3,life:.18,opacity:.78,additive:!0,color:16765608}),t&&this.spawnSprite("impact",e,{startScale:.85,endScale:1.65,life:.18,opacity:.55,additive:!0,color:16744584})}burstPropBreak(e,t=!1){this.spawnDust(e,t?1.4:1.8),this.spawnSprite("sparks",e,{startScale:.7,endScale:1.5,life:.2,opacity:.72,additive:!0,color:t?14262388:16764040})}spawnExplosion(e){const t=e.clone();t.y+=1;const n=e.clone();n.y+=1.2;const i=e.clone();i.y+=1.5,this.spawnSprite("expFire",t,{startScale:2.2,endScale:5.4,life:.48,additive:!0}),this.spawnSprite("expDebris",n,{startScale:2.4,endScale:5.8,life:.52,additive:!0}),this.spawnSprite("smoke",i,{startScale:2,endScale:5.2,life:.85,opacity:.8,vel:new T(0,1.4,0)})}spawnSmoke(e,t=1.6){this.spawnSprite("smoke",e,{startScale:t*.7,endScale:t*1.9,life:.52,opacity:.72,vel:new T(0,.9,0)})}spawnDust(e,t=2.2){this.spawnSprite("dust",e,{startScale:t*.8,endScale:t*2.1,life:.55,opacity:.78,vel:new T(0,.5,0)})}spawnRageFlame(e){this.spawnSprite("rageFlame",e,{startScale:1.1,endScale:2,life:.36,additive:!0,opacity:.78,vel:new T(0,1.6,0)})}spawnShockwave(e,t=6,n=13213800,i=.34){const s=e.clone();s.y+=.25,this.spawnDust(s,Math.min(1.6,t*.26));let o=this.ringPool.pop();if(!o){const a=this.shockwaves.findIndex(l=>!l.isSlash);if(a>=0)o=this.shockwaves.splice(a,1)[0];else return}o.mesh.material.color.setHex(n),o.mesh.material.opacity=.46,o.mesh.position.set(e.x,.08,e.z),o.mesh.scale.set(.4,.4,1),o.mesh.visible=!0,o.age=0,o.duration=i,o.maxRadius=t,o.isSlash=!1,this.shockwaves.push(o)}update(e){for(let t=this.sprites.length-1;t>=0;t--){const n=this.sprites[t];n.age+=e;const i=n.age/n.life;if(i>=1){n.sp.visible=!1,this.sprites.splice(t,1),this.spritePool.push(n);continue}n.sp.position.addScaledVector(n.vel,e);const s=De.lerp(n.s0,n.s1,1-Math.pow(1-i,2));n.sp.scale.set(s,s,1),n.sp.material.opacity=n.initOpacity*(1-i)}for(let t=this.shockwaves.length-1;t>=0;t--){const n=this.shockwaves[t];n.age+=e;const i=n.age/n.duration;if(i>=1){n.mesh.visible=!1,this.shockwaves.splice(t,1),n.isSlash?this.slashPool.push(n):this.ringPool.push(n);continue}const s=n.isSlash?.85+.55*i:.4+n.maxRadius*(1-Math.pow(1-i,3));n.mesh.scale.set(s,s,1),n.mesh.material.opacity=(1-i)*.85}}}class dM{constructor(e){this.container=e,this.items=[],this._proj=new T}spawn(e,t,n=""){const i=document.createElement("div");i.className="dmg-pop"+(n?" "+n:""),i.textContent=t,this.container.appendChild(i),this.items.push({el:i,pos:e.clone(),vy:1.6+Math.random()*.4,vx:(Math.random()-.5)*.6,age:0,life:n==="callout"?.92:.7})}update(e,t){const n=window.innerWidth,i=window.innerHeight,s=Math.pow(.025,e);for(let o=this.items.length-1;o>=0;o--){const a=this.items[o];if(a.age+=e,a.age>=a.life){a.el.remove(),this.items.splice(o,1);continue}if(a.pos.y+=a.vy*e,a.pos.x+=a.vx*e,a.vy*=s,this._proj.copy(a.pos).project(t),this._proj.z>1){a.el.style.opacity="0";continue}const l=(this._proj.x*.5+.5)*n,c=(-this._proj.y*.5+.5)*i,h=a.age/a.life;a.el.style.left=l+"px",a.el.style.top=c+"px",a.el.style.opacity=(h>.65?1-(h-.65)/.35:1).toFixed(2)}}}const su={menu:"./audio/music/menu_theme.mp3",forest:"./audio/music/forest_combat.mp3",burning_town:"./audio/music/forest_combat.mp3",base:"./audio/music/military_base_combat.mp3",reaper:"./audio/music/reaper_boss.mp3",endless:"./audio/music/endless_escalating.mp3"},ru={forest:"./audio/ambience/amb_area1_forest.mp3",burning_town:"./audio/ambience/amb_area1_forest.mp3",base:"./audio/ambience/amb_area2_military_base.mp3",reaper:"./audio/ambience/amb_area3_reaper_sanctum.mp3"},Al={light1:["./audio/sfx/gs_light_slash_combo1_v1.mp3","./audio/sfx/gs_light_slash_combo1_v2.mp3"],light2:["./audio/sfx/gs_light_slash_combo2_v1.mp3","./audio/sfx/gs_light_slash_combo2_v2.mp3"],light3:["./audio/sfx/gs_light_slash_combo3_v1.mp3","./audio/sfx/gs_light_slash_combo3_v2.mp3"],heavy:["./audio/sfx/gs_heavy_slash_v1.mp3","./audio/sfx/gs_heavy_slash_v2.mp3","./audio/sfx/gs_heavy_slash_v3.mp3"],slam:["./audio/sfx/gs_ground_slam_v1.mp3","./audio/sfx/gs_ground_slam_v2.mp3"],hit_flesh:["./audio/sfx/impact_flesh_v1.mp3","./audio/sfx/impact_flesh_v2.mp3"],hit_heavy:["./audio/sfx/impact_flesh_heavy_v1.mp3","./audio/sfx/impact_armor_v1.mp3"],hit_armor:["./audio/sfx/impact_armor_v1.mp3","./audio/sfx/impact_armor_v2.mp3"],dismember:["./audio/sfx/dismember_v1.mp3","./audio/sfx/dismember_v2.mp3"],decap:["./audio/sfx/decapitation_v1.mp3"],dodge:["./audio/sfx/wolf_dodge_v1.mp3","./audio/sfx/wolf_dodge_v2.mp3"],perfect_dodge:["./audio/sfx/perfect_dodge_sting_v1.mp3","./audio/sfx/perfect_dodge_sting_v2.mp3"],throw:["./audio/sfx/sword_throw_v1.mp3","./audio/sfx/sword_throw_v2.mp3"],recall:["./audio/sfx/sword_recall_v1.mp3","./audio/sfx/sword_recall_v2.mp3"],catch:["./audio/sfx/sword_catch_v1.mp3","./audio/sfx/sword_catch_v2.mp3"],rage_howl:["./audio/sfx/wolf_rage_howl_v1.mp3","./audio/sfx/wolf_rage_howl_v2.mp3"],wolf_hurt:["./audio/sfx/wolf_hurt_v1.mp3","./audio/sfx/wolf_hurt_v2.mp3"],wolf_growl:["./audio/sfx/wolf_growl_v1.mp3"],guard_alert:["./audio/sfx/guard_alert_v1.mp3","./audio/sfx/guard_alert_v2.mp3"],g11_burst:["./audio/sfx/guard_g11_burst_v1.mp3","./audio/sfx/guard_g11_burst_v2.mp3"],sniper_shot:["./audio/sfx/sniper_shot_v1.mp3","./audio/sfx/sniper_shot_v2.mp3"],rocket_launch:["./audio/sfx/rocket_launch_v1.mp3"],rocket_exp:["./audio/sfx/rocket_explosion_v1.mp3"],hound_lunge:["./audio/sfx/cyberhound_lunge_v1.mp3"],ninja_swing:["./audio/sfx/ninja_blade_swing_v1.mp3","./audio/sfx/ninja_blade_swing_v2.mp3"],reaper_swing:["./audio/sfx/reaper_scythe_swing_v1.mp3"],death_ninja:["./audio/sfx/enemy_death_ninja_v1.mp3"],death_guard:["./audio/sfx/enemy_death_guard_v1.mp3"],death_hound:["./audio/sfx/enemy_death_cyberhound_v1.mp3"],menu_confirm:["./audio/sfx/menu_confirm_v1.mp3"],menu_back:["./audio/sfx/menu_back_v1.mp3"],pause:["./audio/sfx/pause.mp3"],victory:["./audio/sfx/victory_sting.mp3"],gameover:["./audio/sfx/game_over_sting.mp3"],reaper_intro:["./audio/sfx/reaper_boss_intro_sting.mp3"],prop_wood:["./audio/footsteps/footstep_wood_land_v1.mp3","./audio/footsteps/footstep_wood_land_v2.mp3","./audio/footsteps/footstep_wood_land_v3.mp3"],prop_clay:["./audio/footsteps/footstep_stone_land_v1.mp3","./audio/footsteps/footstep_stone_land_v2.mp3"]},uM=14;class fM{constructor(){this.ctx=null,this.muted=!1,this.unlocked=!1,this.activeVoices=0,this.buffers=new Map,this.loading=new Map,this.musicEl=null,this.currentMusicKey=null,this.pendingMusicKey="menu",this.musicVolume=.42,this.ambEl=null,this.currentAmbKey=null,this.pendingAmbKey=null,this.ambVolume=.28;const e=()=>{(!this.unlocked||this.ctx&&this.ctx.state!=="running"||!this.muted&&this.musicEl&&this.musicEl.paused)&&this.unlock()};window.addEventListener("pointerdown",e,{capture:!0,passive:!0}),window.addEventListener("touchstart",e,{capture:!0,passive:!0}),window.addEventListener("keydown",e,{capture:!0,passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden?(this.musicEl&&!this.musicEl.paused&&this.musicEl.pause(),this.ambEl&&!this.ambEl.paused&&this.ambEl.pause()):this.unlocked&&!this.muted&&(this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),this.musicEl&&this.musicEl.paused&&this.musicEl.play().catch(()=>{}),this.ambEl&&this.ambEl.paused&&this.ambEl.play().catch(()=>{}))})}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t)}this.ctx&&(this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{});const e=this.unlocked;this.unlocked=!0,e||this._preloadCoreSfx(),this.muted||(this.pendingMusicKey?this._startMusicNow(this.pendingMusicKey):this.musicEl&&this.musicEl.paused&&this.musicEl.play().catch(()=>{}),this.pendingAmbKey?this._startAmbienceNow(this.pendingAmbKey):this.ambEl&&this.ambEl.paused&&this.ambEl.play().catch(()=>{}))}_preloadCoreSfx(){const e=["light1","light2","light3","heavy","slam","hit_flesh","hit_heavy","hit_armor","dodge","throw","recall","catch","wolf_hurt","prop_wood","prop_clay"];for(const t of e){const n=Al[t];n&&n[0]&&this._loadBuffer(n[0])}}setMuted(e){this.muted=!!e,this.musicEl&&(this.muted?this.musicEl.pause():this.unlocked&&this.musicEl.play().catch(()=>{})),this.ambEl&&(this.muted?this.ambEl.pause():this.unlocked&&this.ambEl.play().catch(()=>{}))}playMusic(e){if(su[e]){if(this.currentMusicKey===e&&this.musicEl){!this.muted&&this.unlocked&&this.musicEl.paused&&this.musicEl.play().catch(()=>{});return}this.pendingMusicKey=e,this.unlocked&&!this.muted&&this._startMusicNow(e)}}_startMusicNow(e){const t=su[e];if(!t)return;if(this.currentMusicKey===e&&this.musicEl){!this.muted&&this.musicEl.paused&&this.musicEl.play().catch(()=>{});return}this.musicEl&&(this.musicEl.pause(),this.musicEl.currentTime=0);const n=new Audio(t);n.loop=!0,n.preload="auto",n.volume=this.musicVolume,this.musicEl=n,this.currentMusicKey=e,this.pendingMusicKey=null,this.muted||n.play().catch(()=>{})}playAmbience(e){if(!e||!ru[e]){this.pendingAmbKey=null,this.currentAmbKey=null,this.ambEl&&(this.ambEl.pause(),this.ambEl=null);return}if(this.currentAmbKey===e&&this.ambEl){!this.muted&&this.unlocked&&this.ambEl.paused&&this.ambEl.play().catch(()=>{});return}this.pendingAmbKey=e,this.unlocked&&!this.muted&&this._startAmbienceNow(e)}_startAmbienceNow(e){const t=ru[e];if(!t)return;if(this.currentAmbKey===e&&this.ambEl){!this.muted&&this.ambEl.paused&&this.ambEl.play().catch(()=>{});return}this.ambEl&&(this.ambEl.pause(),this.ambEl.currentTime=0);const n=new Audio(t);n.loop=!0,n.preload="auto",n.volume=this.ambVolume,this.ambEl=n,this.currentAmbKey=e,this.pendingAmbKey=null,this.muted||n.play().catch(()=>{})}_loadBuffer(e){if(!this.ctx)return Promise.resolve(null);if(this.buffers.has(e))return Promise.resolve(this.buffers.get(e));if(this.loading.has(e))return this.loading.get(e);const t=fetch(e).then(n=>{if(!n.ok)throw new Error("HTTP "+n.status);return n.arrayBuffer()}).then(n=>this.ctx.decodeAudioData(n)).then(n=>(this.buffers.set(e,n),this.loading.delete(e),n)).catch(()=>(this.loading.delete(e),null));return this.loading.set(e,t),t}_playUrl(e,t=.65,n=.06,i=1){if(!(this.muted||!this.unlocked)&&!(this.activeVoices>=uM)){if(this.ctx){(this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{});const s=this.buffers.get(e);if(s)try{const o=this.ctx.createBufferSource();o.buffer=s,o.playbackRate.value=i+(n>0?(Math.random()*2-1)*n:0);const a=this.ctx.createGain();a.gain.value=t,o.connect(a),a.connect(this.ctx.destination),this.activeVoices++,o.onended=()=>{this.activeVoices=Math.max(0,this.activeVoices-1);try{o.disconnect(),a.disconnect()}catch{}},o.start(0);return}catch{}else this._loadBuffer(e)}try{const s=new Audio(e);s.volume=Math.min(1,t),s.play().catch(()=>{})}catch{}}}_playGroup(e,t=.65,n=.06,i=1){const s=Al[e];if(!s||s.length===0)return;const o=s[Math.floor(Math.random()*s.length)];this._playUrl(o,t,n,i)}playSlash(e=1,t=!1){const n=e===1?"light1":e===2?"light2":"light3";this._playGroup(n,t?.78:.64,.07)}playHeavySlash(e=!1){this._playGroup(e?"slam":"heavy",e?.84:.74,.06)}playHit(e=!1,t=!1){this._playGroup(e?"hit_heavy":"hit_flesh",t?.82:e?.74:.6,.08)}playPropBreak(e="wood"){e==="clay"||e==="pot"?(this._playGroup("prop_clay",.68,.12,1.32),this._playGroup("hit_armor",.34,.1,1.45)):e==="stall"||e==="cart"?(this._playGroup("slam",.56,.08,1.15),this._playGroup("prop_wood",.72,.12,.85)):(this._playGroup("prop_wood",.7,.14,.92),this._playGroup("hit_armor",.4,.1,.82))}playDismember(e=!1){this._playGroup(e?"decap":"dismember",.82,.05)}playDodge(e=!1){this._playGroup("dodge",.56,.06),e&&this._playGroup("perfect_dodge",.78,.03)}playThrow(e=!1){this._playGroup(e?"recall":"throw",.68,.05)}playCatch(){this._playGroup("catch",.66,.05)}playRageHowl(){this._playGroup("rage_howl",.85,.04)}playGuardAlert(){this._playGroup("guard_alert",.5,.07)}playPlayerHurt(){this._playGroup("wolf_hurt",.72,.06)}playEnemyShot(e="g11"){e==="sniper"?this._playGroup("sniper_shot",.72,.04):e==="rocket"?this._playGroup("rocket_launch",.76,.04):this._playGroup("g11_burst",.55,.06)}playEnemyDeath(e="ninja"){e==="cyber_hound"?this._playGroup("death_hound",.66,.06):e.startsWith("guard")||e==="sniper"?this._playGroup("death_guard",.64,.06):this._playGroup("death_ninja",.64,.06)}playFootstep(e="stone",t="run"){const n=["grass","dirt","stone","wood","metal"].includes(e)?e:"stone",i=["walk","run","land"].includes(t)?t:"run",s=1+Math.floor(Math.random()*3),o=`./audio/footsteps/footstep_${n}_${i}_v${s}.mp3`,a=i==="land"?.56:i==="run"?.38:.28;this._playUrl(o,a,.07)}playSting(e){Al[e]&&this._playGroup(e,.7,0)}getDebugState(){return{unlocked:this.unlocked,muted:this.muted,ctxState:this.ctx?this.ctx.state:"none",activeVoices:this.activeVoices,musicKey:this.currentMusicKey,pendingMusicKey:this.pendingMusicKey,musicPaused:this.musicEl?this.musicEl.paused:!0,musicReadyState:this.musicEl?this.musicEl.readyState:0,musicSrc:this.musicEl?this.musicEl.src:null,ambKey:this.currentAmbKey,ambPaused:this.ambEl?this.ambEl.paused:!0,ambReadyState:this.ambEl?this.ambEl.readyState:0,decodedBuffers:this.buffers.size}}}const xe=new fM,pM=new Ia;function qf(r){const e=pM.load(r);return e.colorSpace=Tt,e}const wc=qf("./textures/fx_blood_splatter.png"),ou=qf("./textures/fx_blood2.png"),au={ninja:{head:15130582,accent:13178914,limb:2436420,cuff:8132644,skin:14202012},guard_g11:{head:2237999,accent:14685732,limb:2830394,cuff:4866868,skin:13608844},guard_rocket:{head:2237999,accent:14685732,limb:2830394,cuff:4866868,skin:13608844},sniper:{head:1777190,accent:16718379,limb:6449269,cuff:5134637,skin:13938326},reaper_boss:{head:1447452,accent:15737496,limb:2039080,cuff:13113978,skin:14729396},reaper_elite:{head:1447452,accent:15737496,limb:2039080,cuff:13113978,skin:14729396},cyber_hound:{head:2106155,accent:15734808,limb:2829880,cuff:12881954,skin:2236968}},mM={head:["mixamorig:Head","mixamorig:Neck","Head","head"],armL:["mixamorig:LeftArm","mixamorig:LeftForeArm","L_UpperArm","L_Forearm"],armR:["mixamorig:RightArm","mixamorig:RightForeArm","R_UpperArm","R_Forearm"],legL:["mixamorig:LeftUpLeg","mixamorig:LeftLeg","L_Thigh","BL_Upper"],legR:["mixamorig:RightUpLeg","mixamorig:RightLeg","R_Thigh","BR_Upper"]},jo=new mn,lu=new T(1,0,0),cu=new T(0,1,0),hu=new T(0,0,1),du=new kt,uu=new kt,fu=new kt,Ur=new T;new T;const pu=new T,oa=new pt({color:7210508,roughness:.18,metalness:.12,emissive:2884101,emissiveIntensity:.65}),Tc=new pt({color:14998212,roughness:.45,metalness:.05,emissive:1709584,emissiveIntensity:.2}),Yf=new ss(.034,5,5),jf=new ht({color:10225680}),Ac=new jt(1,1),Li={aLight:new ht({map:wc,color:9045776,transparent:!0,opacity:.86,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),aDark:new ht({map:wc,color:5637129,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),bLight:new ht({map:ou,color:9045776,transparent:!0,opacity:.86,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),bDark:new ht({map:ou,color:5637129,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})},Kf=new ht({map:wc,color:8127756,transparent:!0,opacity:.84,depthWrite:!1,side:Ot}),mu=110,gu=new Ue,_u=new T,xu=new T,gM=new kt;function vu(r){r&&r.traverse(e=>{e.isMesh&&(e.geometry&&e.geometry!==Ac&&e.geometry!==Yf&&e.geometry.dispose(),e.material&&e.material!==oa&&e.material!==Tc&&e.material!==jf&&e.material!==Kf&&e.material!==Li.aLight&&e.material!==Li.aDark&&e.material!==Li.bLight&&e.material!==Li.bDark&&(Array.isArray(e.material)?e.material.forEach(t=>t&&t.dispose&&t.dispose()):e.material.dispose&&e.material.dispose()))})}class _M{constructor(e,t){this.scene=e,this.screenBloodLayer=t,this.group=new qt,e.add(this.group),this.groundDecals=[],this.maxGroundDecals=36,this.severedParts=[],this.maxSeveredParts=14,this.bloodInst=new Hs(Yf,jf,mu),this.bloodInst.instanceMatrix.setUsage(_c),this.bloodInst.frustumCulled=!1,this.bloodInst.count=0,this.group.add(this.bloodInst),this.bloodDrops=[],this.arterialEmitters=[],this.screenSplats=[]}clearAll(){for(const e of this.groundDecals)this.group.remove(e);for(const e of this.severedParts)this.group.remove(e.mesh),vu(e.mesh);this.groundDecals.length=0,this.severedParts.length=0,this.bloodDrops.length=0,this.bloodInst.count=0,this.arterialEmitters.length=0,this.screenBloodLayer&&(this.screenBloodLayer.innerHTML=""),this.screenSplats.length=0}addGroundBlood(e,t,n=1.25,i=!1){const o=Math.random()<.55?i?Li.aDark:Li.aLight:i?Li.bDark:Li.bLight;let a;this.groundDecals.length>=this.maxGroundDecals?(a=this.groundDecals.shift(),a.material=o):(a=new oe(Ac,o),a.rotation.x=-Math.PI/2,this.group.add(a)),a.scale.set(n,n,1),a.rotation.z=Math.random()*Math.PI*2,a.position.set(e,.018+this.groundDecals.length%18*.001,t),this.groundDecals.push(a)}addCharacterBloodStain(e,t){if(!e||!e.model||(e.bloodStainCount||0)>=6)return;e.bloodStainCount=(e.bloodStainCount||0)+1;const n=e.root.worldToLocal(t.clone()),i=.3+Math.random()*.24,s=new oe(Ac,Kf);s.scale.set(i,i,1),s.position.set(De.clamp(n.x,-.25,.25),De.clamp(n.y,.4,1.55),De.clamp(n.z,-.22,.22)),s.rotation.set(Math.random()*.6,Math.random()*Math.PI*2,Math.random()*Math.PI),e.root.add(s)}spawnBloodSpray(e,t,n=12,i=6.5){const s=Math.min(n,14);for(let o=0;o<s;o++)this.bloodDrops.length>=mu&&this.bloodDrops.shift(),this.bloodDrops.push({px:e.x,py:e.y,pz:e.z,vx:t.x*i*(.35+Math.random()*.95)+(Math.random()-.5)*4.4,vy:2.4+Math.random()*4.8,vz:t.z*i*(.35+Math.random()*.95)+(Math.random()-.5)*4.4,sc:.45+Math.random()*.6,life:1.15})}addScreenBlood(e=1,t=!1){if(!this.screenBloodLayer)return;const n=t?2+Math.floor(Math.random()*2):1;for(let i=0;i<n;i++){const s=document.createElement("div");s.className="screen-blood-splat";const a=t&&i===0&&Math.random()<.55?230+Math.random()*150:(110+Math.random()*165)*e,l=Math.random()<.5?3+Math.random()*26:71+Math.random()*26,c=5+Math.random()*82;s.style.width=a+"px",s.style.height=a+"px",s.style.left=l+"%",s.style.top=c+"%";const h=Math.random()<.5?"fx_blood_splatter.png":"fx_blood2.png";s.style.backgroundImage="url('./textures/"+h+"')";const d=Math.floor(Math.random()*360);s.style.transform="translate(-50%, -50%) rotate("+d+"deg) scale(1.12)",s.style.opacity=String(Math.min(.86,.48+e*.28)),this.screenBloodLayer.appendChild(s),this.screenSplats.push({el:s,rot:d,yOffset:0,dripSpeed:7+Math.random()*15,life:5.5+Math.random()*3.5,maxLife:7.5}),this.screenSplats.length>14&&this.screenSplats.shift().el.remove()}}_findBone(e,t){let n=null;return e.traverse(i=>{n||!i.isBone||t.includes(i.name)&&(n=i)}),n||e.traverse(i=>{if(n||!i.isBone)return;const s=i.name.toLowerCase();for(const o of t)if(s.includes(o.toLowerCase().replace("mixamorig:",""))){n=i;break}}),n}enforceSeveredBones(e){if(!(!e||!e.severedBones||e.severedBones.length===0))for(const t of e.severedBones)t.scale.set(1e-4,1e-4,1e-4)}_buildSeveredProp(e,t){const n=au[t]||au.guard_g11,i=new qt,s=new pt({color:e==="head"?n.head:n.limb,roughness:.36,metalness:.3}),o=new pt({color:n.accent,roughness:.22,metalness:.35,emissive:n.accent,emissiveIntensity:.65}),a=new pt({color:n.cuff,roughness:.45,metalness:.22}),l=new pt({color:n.skin,roughness:.55,metalness:.05});if(e==="head"){if(t==="cyber_hound"){const d=new oe(new Ca(.18,.46,7),s);d.rotation.x=Math.PI/2,i.add(d);const u=new oe(new vt(.16,.08,.26),a);u.position.set(0,-.07,.08);const f=new oe(new vt(.06,.028,.07),o);f.position.set(-.075,.04,.11);const g=f.clone();g.position.x=.075,i.add(u,f,g)}else{const d=new oe(new ss(.165,14,12),s);if(d.scale.set(.9,1.08,.98),i.add(d),t==="guard_g11"||t==="guard_rocket"){const u=new oe(new Ut(.17,.18,.06,12),s);u.position.y=.03;const f=new oe(new vt(.22,.07,.1),o);f.position.set(0,.015,.11);const g=new oe(new vt(.16,.08,.1),a);g.position.set(0,-.07,.09),i.add(u,f,g)}else if(t==="sniper"){const u=new oe(new Ut(.036,.036,.045,12),o);u.rotation.x=Math.PI/2,u.position.set(.055,.02,.145),i.add(u)}else if(t==="ninja"){const u=new oe(new vt(.16,.11,.08),l);u.position.set(0,-.01,.115);const f=new oe(new Ut(.032,.032,.024,12),o);f.rotation.x=Math.PI/2,f.position.set(0,.085,.14),i.add(u,f)}else if(t.startsWith("reaper")){const u=new oe(new ss(.18,14,12,0,Math.PI*2,0,Math.PI*.68),s);u.position.y=.025;const f=new oe(new vt(.035,.018,.02),o);f.position.set(-.045,.01,.155);const g=f.clone();g.position.x=.045,i.add(u,f,g)}}const c=new oe(new Ut(.085,.095,.08,10),oa);c.position.y=-.15;const h=new oe(new Ut(.032,.032,.1,8),Tc);h.position.y=-.17,i.add(c,h)}else{const c=e==="legL"||e==="legR",h=c?.68:.56,d=c?.082:.058,u=new oe(new Ut(d*.8,d,h,10),s);i.add(u);const f=new oe(new Ut(d*1.02,d*.94,h*.34,10),a);f.position.y=-h*.16,i.add(f);const g=c?new vt(d*1.9,d*1.4,d*3):new vt(d*1.6,d*1.9,d*1.2),_=new oe(g,s);_.position.set(0,-h*.52,c?d*.65:0),i.add(_);const m=new oe(new ss(d*1.05,8,8),oa);m.position.y=h*.48;const p=new oe(new Ut(d*.36,d*.36,.11,8),Tc);p.position.y=h*.56,i.add(m,p)}return i.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),i}_extractSeveredPiece(e,t,n){if(!t)return null;const i=new Set;t.traverse(_=>{_.isBone&&i.add(_)}),e.model.updateMatrixWorld(!0);const s=new qt,o=new T,a=new T,l=new Fe;let c=0;if(e.model.traverse(_=>{if(!_.isSkinnedMesh||!_.skeleton)return;const m=_.geometry,p=m.attributes.position,E=m.attributes.normal,S=m.attributes.uv,v=m.attributes.skinIndex,A=m.attributes.skinWeight;if(!p||!v||!A)return;_.skeleton.update();const R=new Set;if(_.skeleton.bones.forEach((Y,W)=>{i.has(Y)&&R.add(W)}),R.size===0)return;const C=new Uint8Array(p.count);for(let Y=0;Y<p.count;Y++){let W=0;for(let ee=0;ee<4;ee++)R.has(v.getComponent(Y,ee))&&(W+=A.getComponent(Y,ee));C[Y]=W>=.5?1:0}const I=m.index,b=I?I.count/3:p.count/3,y=[],P=[],z=[];l.getNormalMatrix(_.matrixWorld);for(let Y=0;Y<b;Y++){const W=[0,1,2].map(ee=>I?I.getX(Y*3+ee):Y*3+ee);if(!(C[W[0]]+C[W[1]]+C[W[2]]<2)){for(const ee of W)o.fromBufferAttribute(p,ee),_.applyBoneTransform(ee,o),o.applyMatrix4(_.matrixWorld),y.push(o.x,o.y,o.z),E&&(a.fromBufferAttribute(E,ee).applyMatrix3(l).normalize(),P.push(a.x,a.y,a.z)),S&&z.push(S.getX(ee),S.getY(ee));c++}}if(!y.length)return;const U=new Pt;U.setAttribute("position",new rt(y,3)),P.length===y.length&&U.setAttribute("normal",new rt(P,3)),z.length&&U.setAttribute("uv",new rt(z,2)),U.attributes.normal||U.computeVertexNormals();const V=(Array.isArray(_.material)?_.material[0]:_.material).clone();V.side=Ot,V.emissive&&(V.emissive.setHex(0),V.emissiveIntensity=0);const q=new oe(U,V);q.castShadow=!0,q.receiveShadow=!0,s.add(q)}),t.traverse(_=>{if(!(_===t||_.isBone||_.isSkinnedMesh)&&_.parent&&_.parent.isBone&&(_.isMesh||_.isGroup)){const m=_.clone(!0),p=new T,E=new kt,S=new T;_.matrixWorld.decompose(p,E,S),m.position.copy(p),m.quaternion.copy(E),m.scale.copy(S),m.matrixAutoUpdate=!0,s.add(m),c+=10}}),c<6||s.children.length===0)return null;s.updateMatrixWorld(!0);const h=new mn().setFromObject(s),d=h.getCenter(new T),u=h.getSize(new T),f=new T;t.getWorldPosition(f);for(const _ of s.children)_.position.sub(d);const g=n==="head"?Math.min(u.x,u.z)*.28:Math.min(u.x,u.y,u.z)*.55;return{group:s,center:d,size:u,capR:Math.max(.03,g)}}_lowestY(e){return e.mesh.updateMatrixWorld(!0),jo.setFromObject(e.mesh),jo.min.y}dismember(e,t,n=null){if(!e||!e.model)return null;e.severedSet||(e.severedSet=new Set),e.severedBones||(e.severedBones=[]);const i=e.archetype==="cyber_hound"?["head","legL","legR"].filter(A=>!e.severedSet.has(A)):["head","armR","armL","legR","legL"].filter(A=>!e.severedSet.has(A));if(i.length===0)return null;const s=n&&i.includes(n)?n:i.includes("head")&&Math.random()<.55?"head":i[Math.floor(Math.random()*i.length)],o=this._findBone(e.model,mM[s]),a=new T,l=o?this._extractSeveredPiece(e,o,s):null;if(o){if(o.getWorldPosition(a),o.scale.set(1e-4,1e-4,1e-4),e.severedBones.includes(o)||e.severedBones.push(o),o.parent){const A=new oe(new ss(s==="head"?.085:.06,8,8),oa);A.position.copy(o.position),o.parent.add(A),this.arterialEmitters.push({node:A,life:1.1,tick:0})}}else a.copy(e.pos).add(new T(0,s==="head"?1.55:1.05,0));a.y=Math.max(.45,a.y),e.severedSet.add(s);let c,h,d=null;l?(c=l.group,a.copy(l.center),d=l.size.clone().multiplyScalar(.5),h=Math.min(d.x,d.y,d.z)):(c=this._buildSeveredProp(s,e.archetype),h=s==="head"?.165:.11),c.position.copy(a),c.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),this.group.add(c);const u=t.clone().normalize(),f=(Math.random()-.5)*1.1,g=Math.cos(f),_=Math.sin(f),m=u.x*g-u.z*_,p=u.x*_+u.z*g,E=3.2+Math.random()*3.4,S=new T(m*E,3.8+Math.random()*3.2,p*E),v=new T((Math.random()-.5)*15,(Math.random()-.5)*15,(Math.random()-.5)*15);if(this.severedParts.push({mesh:c,pos:a.clone(),vel:S,angVel:v,radius:h,halfExt:d,realPiece:!!l,age:0,bounces:0,settled:!1}),this.severedParts.length>this.maxSeveredParts){const A=this.severedParts.shift();this.group.remove(A.mesh),vu(A.mesh)}return this.spawnBloodSpray(a,u,9,5.6),this.addGroundBlood(e.pos.x+(Math.random()-.5)*.7,e.pos.z+(Math.random()-.5)*.7,1.75+Math.random()*.9,!0),s}_bottomOffset(e){e.mesh.position.set(0,0,0),e.mesh.updateMatrixWorld(!0),jo.setFromObject(e.mesh);const t=jo.min.y;return e.mesh.position.copy(e.pos),t}_layFlat(e,t){if(!e.halfExt)return!1;const n=e.halfExt,i=n.x<=n.y&&n.x<=n.z?lu:n.y<=n.z?cu:hu;return du.copy(e.mesh.quaternion),Ur.copy(i).applyQuaternion(du).normalize(),Math.abs(Ur.y)>.985?!0:(pu.set(0,Ur.y>=0?1:-1,0),uu.setFromUnitVectors(Ur,pu),fu.identity().slerp(uu,Math.min(1,t*4)),e.mesh.quaternion.premultiply(fu),e.mesh.quaternion.normalize(),!1)}_thinUp(e){const t=e.halfExt,n=t.x<=t.y&&t.x<=t.z?lu:t.y<=t.z?cu:hu;return Math.abs(Ur.copy(n).applyQuaternion(e.mesh.quaternion).normalize().y)}update(e,t=25){for(const i of this.severedParts){if(i.settled){if(i.lockedFlat)continue;const a=this._layFlat(i,e),l=this._bottomOffset(i);i.pos.y=-l+.002,i.mesh.position.copy(i.pos),a&&(i.lockedFlat=!0);continue}i.age+=e,i.vel.y-=21.5*e,i.pos.addScaledVector(i.vel,e),i.mesh.rotation.x+=i.angVel.x*e,i.mesh.rotation.y+=i.angVel.y*e,i.mesh.rotation.z+=i.angVel.z*e,i.mesh.position.copy(i.pos);let s=this._bottomOffset(i);if(i.pos.y+s<=.004)if(i.pos.y=-s+.002,i.vel.y<-1.25&&i.bounces<3)i.vel.y=-i.vel.y*.32,i.vel.x*=.62,i.vel.z*=.62,i.angVel.multiplyScalar(.5),i.bounces++,this.addGroundBlood(i.pos.x,i.pos.z,.55+Math.random()*.35,!1);else{i.vel.y=0,i.vel.x*=Math.pow(.02,e),i.vel.z*=Math.pow(.02,e),i.angVel.multiplyScalar(Math.pow(.01,e)),this._layFlat(i,e),s=this._bottomOffset(i),i.pos.y=-s+.002;const a=i.vel.lengthSq()<.02&&i.angVel.lengthSq()<.05,l=!i.halfExt||this._thinUp(i)>.97;l&&(a&&i.age>.6||i.age>2.6)&&(i.vel.set(0,0,0),i.angVel.set(0,0,0),i.settled=!0,i.lockedFlat=l,this.addGroundBlood(i.pos.x,i.pos.z,.8+Math.random()*.4,!0))}if(t>0){const a=Math.hypot(i.pos.x,i.pos.z);a>t-.8&&(i.pos.x=i.pos.x/a*(t-.8),i.pos.z=i.pos.z/a*(t-.8),i.vel.x*=-.4,i.vel.z*=-.4)}i.mesh.position.copy(i.pos)}let n=0;for(let i=this.bloodDrops.length-1;i>=0;i--){const s=this.bloodDrops[i];s.life-=e,s.vy-=21*e,s.px+=s.vx*e,s.py+=s.vy*e,s.pz+=s.vz*e,s.py<=.03||s.life<=0?(s.py<=.03&&Math.random()<.48&&this.addGroundBlood(s.px,s.pz,.42+Math.random()*.55,Math.random()<.4),this.bloodDrops.splice(i,1)):(_u.set(s.px,s.py,s.pz),xu.setScalar(s.sc),gu.compose(_u,gM,xu),this.bloodInst.setMatrixAt(n++,gu))}this.bloodInst.count=n,n>0&&(this.bloodInst.instanceMatrix.needsUpdate=!0);for(let i=this.arterialEmitters.length-1;i>=0;i--){const s=this.arterialEmitters[i];if(s.life-=e,s.tick-=e,s.tick<=0){s.tick=.12;const o=new T;s.node.getWorldPosition(o),this.spawnBloodSpray(o,new T(Math.random()-.5,1,Math.random()-.5),2,2.6)}s.life<=0&&this.arterialEmitters.splice(i,1)}for(let i=this.screenSplats.length-1;i>=0;i--){const s=this.screenSplats[i];s.life-=e,s.yOffset+=s.dripSpeed*e;const o=Math.max(0,Math.min(.86,s.life/s.maxLife*.95));s.el.style.opacity=o.toFixed(3),s.el.style.transform="translate(-50%, calc(-50% + "+s.yOffset.toFixed(1)+"px)) rotate("+s.rot+"deg)",s.life<=0&&(s.el.remove(),this.screenSplats.splice(i,1))}}}function Rc(r){return r<0?0:r>1?1:r}function at(r,e,t){const n=Rc((t-r)/(e-r));return n*n*(3-2*n)}function Xt(r,e,t){return r+(e-r)*t}const yu=new pn(0,0,0,"YXZ"),Mu=new kt;class xM{constructor(e){this.bones={},e.traverse(t=>{t.isBone&&(this.bones[t.name]=t)}),this.hitTimer=0,this.hitDuration=.28,this.hitDir=1,this.throwTimer=0,this.throwDuration=.3,this.recallTimer=0,this.recallDuration=.26,this.smoothedTurn=0,this.prevYaw=null,this.idleElapsed=0,this.nextIdleVarAt=4.2,this.idleVarPlaying=!1,this.headLookYaw=0}triggerHit(e=1){this.hitTimer=this.hitDuration,this.hitDir=e>=0?1:-1}triggerThrow(){this.throwTimer=this.throwDuration}triggerRecall(){this.recallTimer=this.recallDuration}_getBone(e){return this.bones[e]||this.bones[e.replace(/\./g,"")]}_addRot(e,t,n,i){const s=this._getBone(e);s&&(yu.set(t,n,i,"YXZ"),Mu.setFromEuler(yu),s.quaternion.multiply(Mu))}_addPos(e,t,n,i){const s=this._getBone(e);s&&(s.position.x+=t,s.position.y+=n,s.position.z+=i)}apply(e){const{dt:t,elapsed:n,yaw:i,moveMag:s,isDashing:o,dashDirLocalX:a=0,attackType:l,attackT:c=0,execType:h,execT:d=0,lookTargetYawOffset:u=0,rageActive:f=!1,isAirborne:g=!1,vy:_=0,playIdleVariation:m}=e;this.prevYaw===null&&(this.prevYaw=i);let p=i-this.prevYaw;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;this.prevYaw=i;const E=t>1e-4?De.clamp(p/t,-7,7):0;if(this.smoothedTurn=Xt(this.smoothedTurn,E,Math.min(1,t*10)),this.hitTimer>0&&(this.hitTimer=Math.max(0,this.hitTimer-t)),this.throwTimer>0&&(this.throwTimer=Math.max(0,this.throwTimer-t)),this.recallTimer>0&&(this.recallTimer=Math.max(0,this.recallTimer-t)),h==="armed"){this._applyExecArmed(d);return}if(h==="unarmed"){this._applyExecUnarmed(d);return}if(l)this.idleElapsed=0,this._applyAttack(l,c);else if(o)this.idleElapsed=0,this._applyDodge(a);else if(g)this.idleElapsed=0,this._applyAirborne(_,n);else if(s>.08)this.idleElapsed=0,this._applyLocomotion(s,f,n);else{this.idleElapsed+=t,this.idleElapsed>=this.nextIdleVarAt&&m&&(this.idleElapsed=0,this.nextIdleVarAt=5.5+Math.random()*3.5,m());const S=De.clamp(u,-.55,.55);this.headLookYaw=Xt(this.headLookYaw,S,Math.min(1,t*5)),this._addRot("neck1",f?.08:0,this.headLookYaw*.45,0),this._addRot("head",f?-.05:0,this.headLookYaw*.55,0);const v=Math.sin(n*2.3)>.94?.14:0;this._addRot("ear.L",-.05-(f?.25:0),0,v),this._addRot("ear.R",-.05-(f?.25:0),0,-v*.6)}if(this.throwTimer>0){const S=1-this.throwTimer/this.throwDuration;this._applyThrow(S)}if(this.recallTimer>0){const S=1-this.recallTimer/this.recallDuration;this._applyRecall(S)}if(this.hitTimer>0){const S=1-this.hitTimer/this.hitDuration;this._applyHitReaction(S)}}_applyLocomotion(e,t,n){const i=De.clamp(this.smoothedTurn*.055*e,-.28,.28);this._addRot("hips",.04*e,i*.35,-i*.85),this._addRot("spine2",.03*e,i*.55,-i*.35),this._addRot("chest",.04*e,i*.45,0),this._addRot("neck1",.08*e+(t?.1:0),i*.55,0),this._addRot("head",-.07*e,i*.35,i*.25);const s=.22*e+(t?.25:0);this._addRot("ear.L",-s,0,-.15*e),this._addRot("ear.R",-s,0,.15*e);const o=-i*.9+Math.sin(n*12)*.06*e;this._addRot("tail1",.12*e,o,0),this._addRot("tail2",.08*e,o*.7,0)}_applyDodge(e){const t=De.clamp(e*.35,-.35,.35);this._addPos("hips",0,-.08,.05),this._addRot("hips",.14,0,t),this._addRot("spine2",.1,-t*.3,0),this._addRot("chest",.08,0,0),this._addRot("neck1",.18,0,0),this._addRot("head",-.2,0,-t*.4),this._addRot("ear.L",-.52,0,-.25),this._addRot("ear.R",-.52,0,.25),this._addRot("clavicle.L",-.3,0,0),this._addRot("clavicle.R",-.3,0,0),this._addRot("rearUpr.L",.35,0,0),this._addRot("rearUpr.R",.35,0,0),this._addRot("tail1",.35,-t*.8,0)}_applyAirborne(e,t){const n=Rc((e+2)/14),i=1-n,s=Xt(.32,-.42,n);this._addPos("hips",0,.04*n,.03),this._addRot("hips",s*.55,0,0),this._addRot("spine2",s*.45,0,0),this._addRot("chest",s*.55,0,0),this._addRot("neck1",Xt(-.18,-.32,n),0,0),this._addRot("head",Xt(.12,-.15,n),0,0),this._addRot("clavicle.L",.62*n-.48*i,0,.12),this._addRot("clavicle.R",.62*n-.48*i,0,-.12),this._addRot("frontLwr.L",-.58*n+.35*i,0,0),this._addRot("frontLwr.R",-.58*n+.35*i,0,0),this._addRot("rearUpr.L",-.55*n+.25*i,0,0),this._addRot("rearUpr.R",-.55*n+.25*i,0,0),this._addRot("tail1",-.3*n+.38*i,Math.sin(t*10)*.08,0),this._addRot("ear.L",-.45,0,-.18),this._addRot("ear.R",-.45,0,.18)}_applyAttack(e,t){const n=1-at(.78,1,t);if(e==="light1"){const i=at(.16,.62,t),s=Xt(-.55,.68,i)*n,o=Math.sin(t*Math.PI)*.06;this._addPos("hips",0,-o,.04*i*n),this._addRot("hips",.1*n,s*.28,-s*.16),this._addRot("spine2",.08*n,s*.48,-s*.12),this._addRot("chest",.06*n,s*.55,0),this._addRot("neck1",.12*n,s*.65,-s*.18),this._addRot("neck2",.05*n,s*.45,0),this._addRot("head",-.08*n,s*.45,-s*.22),this._addRot("clavicle.R",-.38*i*n,0,0),this._addRot("frontLwr.R",.28*i*n,0,0),this._addRot("clavicle.L",.25*i*n,0,0),this._addRot("rearUpr.L",.22*n,0,0),this._addRot("rearUpr.R",-.15*n,0,0),this._addRot("ear.L",-.4*n,0,-.18*n),this._addRot("ear.R",-.4*n,0,.18*n),this._addRot("tail1",.2*n,-s*.9,0),this._addRot("tail2",.1*n,-s*.6,0)}else if(e==="light2"){const i=at(.14,.64,t),s=Xt(.6,-.72,i)*n,o=Xt(.18,-.22,i)*n;this._addPos("hips",0,-Math.sin(t*Math.PI)*.055,.05*i*n),this._addRot("hips",.08*n,s*.3,-s*.18),this._addRot("spine2",o*.45,s*.5,-s*.12),this._addRot("chest",o*.55,s*.58,0),this._addRot("neck1",o*.65,s*.62,-s*.2),this._addRot("head",o*.5,s*.45,-s*.25),this._addRot("clavicle.L",-.42*i*n,0,0),this._addRot("frontLwr.L",.3*i*n,0,0),this._addRot("clavicle.R",.24*i*n,0,0),this._addRot("ear.L",-.42*n,0,0),this._addRot("ear.R",-.42*n,0,0),this._addRot("tail1",.25*n,-s*.95,0)}else if(e==="light3"){const i=Math.sin(t*Math.PI);this._addPos("hips",0,-.1*i,0),this._addRot("hips",.18*i,.35*i,-.28*i),this._addRot("spine2",.12*i,.45*i,-.18*i),this._addRot("chest",.1*i,.4*i,0),this._addRot("neck1",.22*i,.45*i,-.22*i),this._addRot("head",-.18*i,.35*i,-.15*i),this._addRot("clavicle.L",-.35*i,0,.2*i),this._addRot("clavicle.R",.3*i,0,-.2*i),this._addRot("rearUpr.L",.38*i,0,0),this._addRot("rearUpr.R",-.25*i,0,0),this._addRot("tail1",.32*i,-.75*i,0),this._addRot("tail2",.18*i,-.55*i,0),this._addRot("ear.L",-.55*i,0,0),this._addRot("ear.R",-.55*i,0,0)}else if(e==="light4"){const i=at(0,.38,t)*(1-at(.38,.68,t)),s=at(.36,.72,t)*n,o=-.52*i+.55*s,a=at(.62,.78,t)*n;this._addPos("hips",0,.04*i-.11*a,.05*s),this._addRot("hips",o*.45,0,0),this._addRot("spine2",o*.55,0,0),this._addRot("chest",o*.62,0,0),this._addRot("neck1",o*.72,0,0),this._addRot("head",o*.55,0,0),this._addRot("clavicle.L",.65*i-.45*s,0,0),this._addRot("clavicle.R",.65*i-.45*s,0,0),this._addRot("frontLwr.L",-.55*i+.3*s,0,0),this._addRot("frontLwr.R",-.55*i+.3*s,0,0),this._addRot("rearUpr.L",-.45*i+.35*a,0,0),this._addRot("rearUpr.R",-.45*i+.35*a,0,0),this._addRot("tail1",-.35*i+.45*s,0,0),this._addRot("ear.L",-.48*n,0,0),this._addRot("ear.R",-.48*n,0,0)}else if(e==="heavy1"){const i=at(0,.34,t)*(1-at(.34,.5,t)),s=at(.36,.66,t)*n,o=at(.6,.8,t)*n,a=-.34*i+.24*s;this._addPos("hips",0,.04*i-.08*o,.06*s),this._addRot("hips",a*.38,0,0),this._addRot("spine2",a*.4,0,0),this._addRot("chest",a*.42,0,0),this._addRot("neck1",a*.44,0,0),this._addRot("head",a*.32,0,0),this._addRot("clavicle.L",.58*i-.42*s,0,.14*o),this._addRot("clavicle.R",.58*i-.42*s,0,-.14*o),this._addRot("frontLwr.L",-.46*i+.34*o,0,0),this._addRot("frontLwr.R",-.46*i+.34*o,0,0),this._addRot("rearUpr.L",-.36*i+.3*o,0,0),this._addRot("rearUpr.R",-.36*i+.3*o,0,0),this._addRot("tail1",-.32*i+.42*s,0,0),this._addRot("ear.L",-.48*n,0,0),this._addRot("ear.R",-.48*n,0,0)}else if(e==="heavy2"){const i=at(0,.22,t)*(1-at(.22,.38,t)),s=at(.22,.66,t)*n,o=Xt(-.22,.26,s)*n,a=.24*i-.34*s;this._addPos("hips",0,-.09*i+.03*s,.05*s),this._addRot("hips",a*.36,o*.24,0),this._addRot("spine2",a*.38,o*.32,0),this._addRot("chest",a*.42,o*.36,0),this._addRot("neck1",a*.45,o*.38,0),this._addRot("head",a*.3,o*.28,0),this._addRot("clavicle.L",-.3*i+.56*s,0,.1*s),this._addRot("clavicle.R",-.3*i+.56*s,0,-.1*s),this._addRot("frontLwr.L",.32*i-.44*s,0,0),this._addRot("frontLwr.R",.32*i-.44*s,0,0),this._addRot("rearUpr.L",.28*i-.22*s,0,0),this._addRot("rearUpr.R",.28*i-.22*s,0,0),this._addRot("tail1",.28*i-.34*s,-o*.75,0),this._addRot("ear.L",-.45*n,0,0),this._addRot("ear.R",-.45*n,0,0)}else if(e==="heavy3"){const i=Math.sin(t*Math.PI);this._addPos("hips",0,-.04*i,0),this._addRot("hips",.08*i,.22*i,-.05*i),this._addRot("spine2",.06*i,.26*i,0),this._addRot("chest",.05*i,.24*i,0),this._addRot("neck1",.08*i,.26*i,0),this._addRot("head",-.06*i,.2*i,0),this._addRot("clavicle.L",-.22*i,0,.14*i),this._addRot("clavicle.R",.18*i,0,-.14*i),this._addRot("rearUpr.L",.24*i,0,0),this._addRot("rearUpr.R",-.18*i,0,0),this._addRot("tail1",.26*i,-.68*i,0),this._addRot("tail2",.16*i,-.48*i,0),this._addRot("ear.L",-.52*i,0,0),this._addRot("ear.R",-.52*i,0,0)}else if(e==="launcher"){const i=at(0,.2,t)*(1-at(.2,.36,t)),s=at(.2,.65,t)*n,o=.22*i-.38*s;this._addPos("hips",0,-.08*i+.04*s,.05*s),this._addRot("hips",o*.38,0,0),this._addRot("spine2",o*.4,0,0),this._addRot("chest",o*.44,0,0),this._addRot("neck1",o*.48,0,0),this._addRot("head",o*.32,0,0),this._addRot("clavicle.L",-.28*i+.62*s,0,.12*s),this._addRot("clavicle.R",-.28*i+.62*s,0,-.12*s),this._addRot("frontLwr.L",.3*i-.48*s,0,0),this._addRot("frontLwr.R",.3*i-.48*s,0,0),this._addRot("rearUpr.L",.28*i-.28*s,0,0),this._addRot("rearUpr.R",.28*i-.28*s,0,0),this._addRot("tail1",.25*i-.36*s,0,0),this._addRot("ear.L",-.48*n,0,0),this._addRot("ear.R",-.48*n,0,0)}else if(e==="slam"){const i=at(0,.44,t)*(1-at(.44,.64,t)),s=at(.44,.72,t)*n,o=at(.66,.8,t)*n,a=-.68*i+.68*s;this._addPos("hips",0,.05*i-.14*o,.06*s),this._addRot("hips",a*.52,0,0),this._addRot("spine2",a*.6,0,0),this._addRot("chest",a*.68,0,0),this._addRot("neck1",a*.75,0,0),this._addRot("head",a*.55,0,0),this._addRot("clavicle.L",.78*i-.58*s,0,.18*o),this._addRot("clavicle.R",.78*i-.58*s,0,-.18*o),this._addRot("frontLwr.L",-.65*i+.42*o,0,0),this._addRot("frontLwr.R",-.65*i+.42*o,0,0),this._addRot("rearUpr.L",-.55*i+.45*o,0,0),this._addRot("rearUpr.R",-.55*i+.45*o,0,0),this._addRot("tail1",-.45*i+.55*s,0,0),this._addRot("ear.L",-.55*n,0,0),this._addRot("ear.R",-.55*n,0,0)}else if(e==="feral"){const i=at(.1,.52,t)*n,s=Math.sin(Rc((t-.25)/.45)*Math.PI);this._addPos("hips",0,-.07*i,.08*i),this._addRot("hips",.16*i,.22*s,0),this._addRot("spine2",.14*i,.28*s,0),this._addRot("chest",.12*i,.3*s,0),this._addRot("neck1",.2*i,-.35*s,.18*s),this._addRot("head",-.1*i,.48*s,-.25*s),this._addRot("clavicle.R",-.68*i,0,-.15*i),this._addRot("frontLwr.R",.45*i,0,0),this._addRot("clavicle.L",.22*i,0,0),this._addRot("ear.L",-.55*n,0,0),this._addRot("ear.R",-.55*n,0,0)}}_applyThrow(e){const t=Math.sin(e*Math.PI),n=Xt(-.55,.72,at(.18,.65,e))*t;this._addRot("spine2",0,n*.45,0),this._addRot("chest",-.08*t,n*.6,0),this._addRot("neck1",.06*t,n*.78,-n*.22),this._addRot("head",-.1*t,n*.55,-n*.25)}_applyRecall(e){const t=Math.sin(e*Math.PI);this._addPos("hips",0,-.05*t,-.05*t),this._addRot("chest",-.18*t,-.28*t,0),this._addRot("neck1",-.28*t,-.35*t,.15*t),this._addRot("head",-.22*t,-.25*t,.18*t),this._addRot("ear.L",-.35*t,0,0),this._addRot("ear.R",-.35*t,0,0)}_applyHitReaction(e){const t=Math.sin(e*Math.PI)*(1-e*.35),n=this.hitDir;this._addPos("hips",0,-.045*t,-.04*t),this._addRot("hips",-.12*t,.15*n*t,.16*n*t),this._addRot("spine2",-.16*t,.22*n*t,.12*n*t),this._addRot("chest",-.2*t,.25*n*t,0),this._addRot("neck1",-.25*t,.3*n*t,.22*n*t),this._addRot("head",-.18*t,.22*n*t,.2*n*t),this._addRot("ear.L",-.6*t,0,-.25*t),this._addRot("ear.R",-.6*t,0,.25*t)}_applyExecArmed(e){const t=1-at(.86,1,e);if(e<.44){const n=at(.18,.42,e),i=Xt(-.72,.65,n),s=Xt(.24,-.25,n);this._addPos("hips",0,-.08*(1-n),.06*n),this._addRot("hips",.12,i*.3,-i*.18),this._addRot("spine2",s*.45,i*.55,0),this._addRot("chest",s*.55,i*.62,0),this._addRot("neck1",s*.65,i*.7,-i*.22),this._addRot("head",s*.45,i*.52,-i*.25),this._addRot("clavicle.R",-.45*n,0,0),this._addRot("clavicle.L",.3*n,0,0),this._addRot("ear.L",-.55,0,0),this._addRot("ear.R",-.55,0,0)}else{const n=at(.46,.68,e),i=Xt(.75,-.88,n)*t,s=Xt(-.18,.22,n)*t;this._addPos("hips",0,-.1*t,.08*n*t),this._addRot("hips",.14*t,i*.35,-i*.22),this._addRot("spine2",s*.5,i*.58,-i*.14),this._addRot("chest",s*.55,i*.65,0),this._addRot("neck1",s*.6,i*.72,-i*.25),this._addRot("head",s*.45,i*.55,-i*.28),this._addRot("clavicle.L",-.5*n*t,0,0),this._addRot("clavicle.R",.35*n*t,0,0),this._addRot("tail1",.32*t,-i*1,0),this._addRot("ear.L",-.55*t,0,0),this._addRot("ear.R",-.55*t,0,0)}}_applyExecUnarmed(e){const t=1-at(.86,1,e);if(e<.26){const n=at(.08,.26,e);this._addPos("hips",0,-.09*(1-n)+.04*n,.1*n),this._addRot("hips",Xt(.24,-.35,n),0,0),this._addRot("spine2",Xt(.18,-.32,n),0,0),this._addRot("chest",Xt(.15,-.38,n),0,0),this._addRot("neck1",Xt(.2,-.3,n),0,0),this._addRot("clavicle.L",-.75*n,0,.18*n),this._addRot("clavicle.R",-.75*n,0,-.18*n),this._addRot("ear.L",-.6,0,0),this._addRot("ear.R",-.6,0,0)}else if(e<.66){const n=(e-.26)/.4,i=Math.sin(n*Math.PI*5)*.62,s=Math.sin(n*Math.PI*6);this._addPos("hips",0,-.04,.09),this._addRot("hips",-.26,i*.22,-i*.18),this._addRot("spine2",-.22,i*.42,0),this._addRot("chest",-.25,i*.52,-i*.15),this._addRot("neck1",-.18,i*.78,-i*.35),this._addRot("neck2",-.12,i*.6,-i*.3),this._addRot("head",.08,i*.65,-i*.4),this._addRot("clavicle.L",-.62+s*.35,0,.15),this._addRot("clavicle.R",-.62-s*.35,0,-.15),this._addRot("tail1",.35,-i*.85,0),this._addRot("ear.L",-.65,0,-.2),this._addRot("ear.R",-.65,0,.2)}else{const n=at(.66,.78,e)*t;this._addPos("hips",0,-.1*t,-.06*n),this._addRot("hips",.16*t,-.45*n,.18*n),this._addRot("spine2",-.2*n,-.55*n,0),this._addRot("chest",-.28*n,-.6*n,0),this._addRot("neck1",-.35*n,-.75*n,.35*n),this._addRot("head",-.28*n,-.62*n,.38*n),this._addRot("tail1",.3*t,.65*n,0),this._addRot("ear.L",-.55*t,0,0),this._addRot("ear.R",-.55*t,0,0)}}}const Su=new pn(0,0,0,"YXZ"),Eu=new kt;function dn(r,e){let t=null;return r.traverse(n=>{if(t||!n.isBone)return;const i=n.name.toLowerCase();for(const s of e)if(i===s||i.endsWith(":"+s)||i.includes(s)){t=n;return}}),t}function nn(r,e,t,n){r&&(Su.set(e,t,n,"YXZ"),Eu.setFromEuler(Su),r.quaternion.multiply(Eu))}function vM(r){const e=r.model;r.physBones={hips:dn(e,["hips","pelvis"]),spine:dn(e,["spine","spine2"]),spine1:dn(e,["spine1","chest"]),spine2:dn(e,["spine2","chest"]),neck:dn(e,["neck","neck1"]),head:dn(e,["head"]),armL:dn(e,["leftarm","clavicle.l","upperarm_l"]),armR:dn(e,["rightarm","clavicle.r","upperarm_r"]),foreArmL:dn(e,["leftforearm","frontlwr.l","lowerarm_l"]),foreArmR:dn(e,["rightforearm","frontlwr.r","lowerarm_r"]),upLegL:dn(e,["leftupleg","rearupr.l","thigh_l"]),upLegR:dn(e,["rightupleg","rearupr.r","thigh_r"]),legL:dn(e,["leftleg","rearlwr.l","calf_l"]),legR:dn(e,["rightleg","rearlwr.r","calf_r"])},r.baseModelY=r.model.position.y,r.phys={hitEnergy:0,hitLocalX:0,hitLocalZ:-1,airPitch:0,airRoll:0,airPitchVel:0,airRollVel:0,wasAirborne:!1,landSquash:0,ragdoll:null}}function Zf(r,e,t,n){const i=r.phys;if(!i)return;const s=Math.cos(-r.yaw),o=Math.sin(-r.yaw),a=e.x*s-e.z*o,l=e.x*o+e.z*s,c=Math.hypot(a,l)||1;if(i.hitLocalX=a/c,i.hitLocalZ=l/c,i.hitEnergy=Math.min(1.35,Math.max(i.hitEnergy*.5,t?1.15:.72)),n>0){const h=i.hitLocalZ<=0?-1:1;i.airPitchVel=h*(3.2+Math.min(3.5,n*.32)),i.airRollVel=i.hitLocalX*(2+Math.random()*1.4),i.wasAirborne=!0}else r.pos.y>.35&&(i.airPitchVel+=i.hitLocalZ<=0?-2.2:2.2,i.airRollVel+=i.hitLocalX*1.8)}function $f(r,e,t,n=!1){const i=r.phys;if(!i)return;const s=!!(r.hasDeathClip&&!n&&!t&&r.pos.y<.25),o=Math.cos(-r.yaw),a=Math.sin(-r.yaw),l=e.x*o-e.z*a,c=e.x*a+e.z*o;let h=-Math.PI*.485,d=(Math.random()-.5)*.38;Math.abs(l)>Math.abs(c)*1.15?(h=(c<0?-.35:.35)+(Math.random()-.5)*.2,d=(l>=0?1:-1)*Math.PI*.47):c>.2&&(h=Math.PI*.485,d=(Math.random()-.5)*.34);const u=Math.random(),f=.6+Math.random()*.8,g=.6+Math.random()*.8,_=.15+Math.random()*.55,m=.15+Math.random()*.55,p={};if(!s){r.mixer.stopAllAction();for(const[E,S]of Object.entries(r.physBones))S&&(p[E]=S.quaternion.clone())}return i.ragdoll={useDeadClip:s,settled:!1,age:0,settleProgress:0,pitch:i.airPitch,roll:i.airRoll,pitchVel:i.airPitchVel||(h<0?-3.4:3.4)*(t?1.25:.9),rollVel:i.airRollVel||d*1.6,yawSpin:(Math.random()-.5)*(t?2.6:1.1),targetPitch:h,targetRoll:d,restQuats:p,pose:{spineX:(h<0?-.18:.18)+(u-.5)*.16,spineZ:(u-.5)*.24,headX:h<0?-.25:.28,headY:(Math.random()-.5)*.75,armLX:-.35*f,armLZ:.55+Math.random()*.65,armRX:-.35*g,armRZ:-(.55+Math.random()*.65),foreL:.25+Math.random()*.55,foreR:.25+Math.random()*.55,upLegL:-.18*_,upLegR:-.18*m,legL:_*.85,legR:m*.85}},s}function yM(r,e){const t=r.phys,n=r.physBones;if(!(!t||!n)){if(r.pos.y>.08){t.wasAirborne=!0,t.airPitch+=t.airPitchVel*e,t.airRoll+=t.airRollVel*e,t.airPitch=De.clamp(t.airPitch,-Math.PI*.85,Math.PI*.85),t.airRoll=De.clamp(t.airRoll,-Math.PI*.65,Math.PI*.65),t.airPitchVel*=Math.pow(.28,e),t.airRollVel*=Math.pow(.28,e);const i=Math.min(1,r.pos.y/1.4);nn(n.spine,-.22*i,0,0),nn(n.armL,-.55*i,0,.65*i),nn(n.armR,-.55*i,0,-.65*i),nn(n.upLegL,-.45*i,0,.15*i),nn(n.upLegR,-.35*i,0,-.15*i),nn(n.legL,.65*i,0,0),nn(n.legR,.5*i,0,0)}else{t.wasAirborne&&(t.wasAirborne=!1,t.landSquash=1);const i=Math.min(1,e*11);t.airPitch=De.lerp(t.airPitch,0,i),t.airRoll=De.lerp(t.airRoll,0,i),t.airPitchVel*=Math.pow(.05,e),t.airRollVel*=Math.pow(.05,e)}if(t.landSquash>.005?(t.landSquash*=Math.pow(.008,e),nn(n.spine,.25*t.landSquash,0,0)):t.landSquash=0,r.model.rotation.x=t.airPitch,r.model.rotation.z=t.airRoll,r.model.position.y=r.baseModelY-t.landSquash*.12,t.hitEnergy>.01){const i=t.hitEnergy,s=-t.hitLocalZ*.42*i,o=t.hitLocalX*.36*i,a=-t.hitLocalX*.42*i;nn(n.spine,s*.45,a*.4,o*.4),nn(n.spine1,s*.55,a*.5,o*.35),nn(n.neck,s*.6,a*.3,0),nn(n.head,s*.5,a*.45,o*.3),nn(n.armL,-.35*i,0,.35*i),nn(n.armR,-.35*i,0,-.35*i),t.hitEnergy*=Math.pow(.018,e)}else t.hitEnergy=0}}function MM(r,e,t,n){const i=r.phys,s=i&&i.ragdoll;if(!s||s.settled)return!1;s.age+=e;const o=r.pos.y>0||Math.abs(r.vel.y)>.05||r.vel.x*r.vel.x+r.vel.z*r.vel.z>.03;if(o){r.vel.y-=23*e,r.pos.addScaledVector(r.vel,e),r.pos.y<=0&&(r.pos.y=0,Math.abs(r.vel.y)>1.8?(r.vel.y=-r.vel.y*.24,r.vel.x*=.52,r.vel.z*=.52,s.pitchVel*=.45,s.rollVel*=.45,s.yawSpin*=.4,n&&n.addGroundBlood(r.pos.x,r.pos.z,1.05,!0)):(r.vel.y=0,r.vel.x*=Math.pow(.012,e),r.vel.z*=Math.pow(.012,e)));const u=Math.hypot(r.pos.x,r.pos.z);u>t-1.2&&(r.pos.x=r.pos.x/u*(t-1.2),r.pos.z=r.pos.z/u*(t-1.2),r.vel.x*=-.3,r.vel.z*=-.3),r.root.position.copy(r.pos)}if(s.useDeadClip)return r.model.rotation.x=De.lerp(r.model.rotation.x,0,Math.min(1,e*8)),r.model.rotation.z=De.lerp(r.model.rotation.z,0,Math.min(1,e*8)),!o&&s.age>3.1?(s.settled=!0,!1):!0;if(r.pos.y>.08)s.pitch+=s.pitchVel*e,s.roll+=s.rollVel*e,r.yaw+=s.yawSpin*e,r.root.rotation.y=r.yaw,s.pitchVel*=Math.pow(.45,e),s.rollVel*=Math.pow(.45,e);else{const u=Math.min(1,e*7.5);s.pitch=De.lerp(s.pitch,s.targetPitch,u),s.roll=De.lerp(s.roll,s.targetRoll,u),s.settleProgress=Math.min(1,s.settleProgress+e*3)}r.model.rotation.x=s.pitch,r.model.rotation.z=s.roll;const a=Math.min(1,Math.max(Math.abs(s.pitch),Math.abs(s.roll))/(Math.PI*.48));r.model.position.y=r.baseModelY+a*.12;const l=r.physBones,c=s.pose,h=1-Math.pow(1-Math.min(1,s.age*2.4),3),d=(u,f,g,_)=>{const m=l[u],p=s.restQuats[u];!m||!p||(m.quaternion.copy(p),nn(m,f*h,g*h,_*h))};return d("spine",c.spineX,0,c.spineZ),d("head",c.headX,c.headY,0),d("armL",c.armLX,0,c.armLZ),d("armR",c.armRX,0,c.armRZ),d("foreArmL",c.foreL,0,0),d("foreArmR",c.foreR,0,0),d("upLegL",c.upLegL,0,.12),d("upLegR",c.upLegR,0,-.12),d("legL",c.legL,0,0),d("legR",c.legR,0,0),!o&&s.settleProgress>=.99&&Math.abs(s.pitch-s.targetPitch)<.02&&Math.abs(s.roll-s.targetRoll)<.02?(s.settled=!0,!1):!0}const Qt=document.getElementById("game-canvas"),so=document.getElementById("screen-fx"),SM=document.getElementById("blood-border"),EM=document.getElementById("screen-blood-layer"),lh=document.getElementById("level-select-overlay"),bu=document.getElementById("level-select-btn"),wu=document.getElementById("level-back-btn"),Fi=document.getElementById("endless-select-overlay"),Tu=document.getElementById("endless-back-btn"),Au=document.getElementById("controls-toggle-btn"),ro=document.getElementById("briefing-overlay"),Ru=document.getElementById("briefing-back-btn"),ch=document.getElementById("pause-overlay"),Cu=document.getElementById("pause-sector-badge"),Lu=document.getElementById("pause-resume-btn"),Iu=document.getElementById("pause-restart-btn"),Pu=document.getElementById("pause-levels-btn"),Du=document.getElementById("pause-briefing-btn"),Uu=document.getElementById("pause-dmg-nums-btn"),Ko=document.getElementById("pause-dmg-nums-pill"),Nu=document.getElementById("pause-notifs-btn"),Zo=document.getElementById("pause-notifs-pill"),Bu=document.getElementById("pause-menu-btn"),Fu=document.getElementById("menu-btn"),Ou=document.getElementById("end-level-btn"),ga=document.getElementById("floating-layer"),Nr=document.getElementById("lock-reticle"),di=document.getElementById("exec-prompt"),ku=document.getElementById("exec-tag-key"),zu=document.getElementById("exec-tag-label"),Jf="wolf_slayer_hide_damage_numbers";let Zn=!1;try{Zn=localStorage.getItem(Jf)==="1"}catch{}function Qf(){Ko&&(Ko.textContent=Zn?"HIDDEN":"SHOWN",Ko.classList.toggle("off",Zn),Ko.classList.toggle("on",!Zn))}function ep(r){Zn=!!r;try{localStorage.setItem(Jf,Zn?"1":"0")}catch{}Qf()}Qf();const tp="wolf_slayer_text_notifications";let fn=!1;try{fn=localStorage.getItem(tp)==="1"}catch{}function np(){Zo&&(Zo.textContent=fn?"ON":"OFF",Zo.classList.toggle("on",fn),Zo.classList.toggle("off",!fn))}function ip(r){fn=!!r;try{localStorage.setItem(tp,fn?"1":"0")}catch{}np(),fn||(lr&&lr.classList.add("hidden"),di&&di.classList.add("hidden"),oo&&oo.classList.add("hidden"),Yr&&Yr.classList.add("hidden"),ga&&Array.from(ga.children).forEach(e=>{(e.classList.contains("callout")||e.classList.contains("rage"))&&e.remove()}))}function Ii(r,e,t="callout"){fn&&Ua.spawn(r,e,t)}np();function Hu(r){return mt===1?"grass":mt===2?"stone":mt===3?"metal":mt===4?r.z<-24?"grass":Math.abs(r.x)<=5.4?"stone":"dirt":"stone"}const _r=document.getElementById("hud"),hh=document.getElementById("title-overlay"),sp=document.getElementById("end-overlay"),lr=document.getElementById("area-card"),bM=document.getElementById("area-card-sector"),wM=document.getElementById("area-card-title"),TM=document.getElementById("area-card-sub"),AM=document.getElementById("load-section"),RM=document.getElementById("load-bar-fill"),rp=document.getElementById("load-status"),CM=document.getElementById("mode-buttons"),LM=document.getElementById("start-btn"),IM=document.getElementById("endless-title-btn"),PM=document.getElementById("hp-fill"),DM=document.getElementById("hp-trail"),UM=document.getElementById("hp-text"),NM=document.getElementById("rage-fill"),BM=document.getElementById("rage-text"),Bs=document.getElementById("rage-label"),Hr=document.getElementById("area-hud-label"),Br=document.getElementById("wave-label"),FM=document.getElementById("enemies-left"),oo=document.getElementById("sword-status-pill"),Yr=document.getElementById("cache-pill"),Gu=document.getElementById("boss-bar"),OM=document.getElementById("boss-name"),kM=document.getElementById("boss-hp-text"),zM=document.getElementById("boss-fill"),Vu=document.getElementById("style-box"),jr=document.getElementById("style-letter"),HM=document.getElementById("style-word"),GM=document.getElementById("style-meter-fill"),VM=document.getElementById("combo-count"),WM=document.getElementById("score-val"),Wu=document.getElementById("mute-btn"),Hi=document.getElementById("touch-hud"),Fr=document.getElementById("joystick-zone"),Xu=document.getElementById("joystick-knob"),XM=document.getElementById("end-eyebrow"),qM=document.getElementById("end-title"),YM=document.getElementById("stat-score"),jM=document.getElementById("stat-style"),KM=document.getElementById("stat-combo"),ZM=document.getElementById("stat-kills"),$M=document.getElementById("stat-wave"),JM=document.getElementById("restart-btn"),QM=document.getElementById("continue-btn"),dh=()=>Math.min(window.innerWidth,window.innerHeight)<=520||"ontouchstart"in window,Ct=new My({canvas:Qt,antialias:!0,powerPreference:"high-performance"});Ct.setPixelRatio(Math.min(window.devicePixelRatio||1,dh()?1.5:2));Ct.setSize(window.innerWidth,window.innerHeight);Ct.shadowMap.enabled=!0;Ct.shadowMap.type=Fc;Qt.addEventListener("webglcontextlost",r=>{r.preventDefault()},!1);Qt.addEventListener("webglcontextrestored",()=>{Ct.setPixelRatio(Math.min(window.devicePixelRatio||1,dh()?1.5:2)),Ct.setSize(window.innerWidth,window.innerHeight)},!1);Ct.toneMapping=Qu;Ct.toneMappingExposure=1.34;const zt=new Qm,rn=new on(52,window.innerWidth/window.innerHeight,.1,220),Vs=new Ai(14477560,6.5,16,1.3);Vs.position.set(0,3.2,6.5);zt.add(Vs);const Pi=new Bf(15660543,26,20,Math.PI*.28,.55,1.2);Pi.position.set(2.4,3.4,8.6);Pi.target.position.set(0,.85,5);zt.add(Pi,Pi.target);const Di=new Ai(16718382,18,12,1.35);Di.position.set(-2.2,2.2,3.4);zt.add(Di);let Oi="title",op="title",zn=null;const It=new rM(zt),Mt=new hM(zt),_a=new aM(zt,18),Ua=new dM(ga),ct=new _M(zt,EM),js=[{letter:"D",word:"DISMAL",threshold:0},{letter:"C",word:"CRAZY",threshold:120},{letter:"B",word:"BADASS",threshold:280},{letter:"A",word:"APOCALYPTIC",threshold:480},{letter:"S",word:"SAVAGE!",threshold:720},{letter:"SS",word:"SICK SKILLS!!",threshold:1e3},{letter:"SSS",word:"SMOKIN' STYLE!!!",threshold:1350}];let Xe="loading",Gi="campaign",mt=1,pi=1,un=1,aa=4,Ks=0,la=0,Cn=0,ao=0,xa=0,$o=1,us=0,Na=0,Vn=0,cr=0,Kr=0,yn=0,va=0,qu="",Rl=0,Sn=0,mi=.33;const wi=new T;let gt=0,ut=null,uh=!1,fh=!1,Cc=0,Lc=0;const On={},Ui={x:0,y:0},uo="ontouchstart"in window||navigator.maxTouchPoints>0||window.innerWidth<=960&&window.innerHeight<=520||new URLSearchParams(window.location.search).has("mobile"),rs={},as=[],Le=[],Kn=new qt;zt.add(Kn);const wt=new qt;Kn.add(wt);let ya=null,Jt=null,qn={},ls="",Ma=!0,Cl=null,Ic=0;const et=new qt;let Lt=null;const ph=new _t,mh=new _t;ph.position.set(-.22,0,0);mh.position.set(-1.44,0,0);const x={hp:100,maxHp:100,rage:0,rageActive:!1,rageTimer:0,rageFlameTick:0,cacheTimer:0,cacheName:"",pos:new T(0,0,5),vel:new T,yaw:Math.PI,speed:10.6,invulnTimer:0,attackType:null,attackTimer:0,attackDuration:0,attackHitSet:new Set,vy:0,grounded:!0,footstepTimer:0,comboStep:0,heavyComboStep:0,comboWindow:0,queuedLight:!1,queuedHeavy:!1,launchHeld:!1,launchHoldTime:0,launchFollowed:!1,lastLaunchTime:-10,dashTimer:0,dashCooldown:0,dashDir:new T,exec:null},eS=.25,tS=.12,nS=4.8,de={state:"held",group:new qt,pos:new T,dir:new T,distTraveled:0,hoverTimer:0,tickTimer:0,hitSet:new Set};zt.add(de.group);const iS=new Ey,Sa=[["wolf","./assets/armored_wolf.glb"],["sword","./assets/greatsword.glb"],["ninja","./assets/ninja_kunoichi.glb"],["guard","./assets/guard_specops.glb"],["reaper","./assets/reaper_enemy.glb"],["sniper","./assets/sniper_enemy.glb"],["cyber_hound","./assets/cyber_hound.glb"],["g11","./assets/g11.glb"],["rocket_launcher","./assets/rocket_launcher.glb"],["shell_railgun","./assets/shell_railgun.glb"],["organic_rifle","./assets/organic_rifle.glb"]],Ea={};Sa.forEach(([r])=>Ea[r]=0);function Yu(){const r=Sa.reduce((t,[n])=>t+Ea[n],0)/Sa.length,e=Math.round(r*100);RM.style.width=e+"%",rp.textContent=`LOADING TACTICAL ASSETS... ${e}%`}function sS(r,e){return new Promise((t,n)=>{iS.load(e,i=>{Ea[r]=1,Yu(),i.scene.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0)}),rs[r]=i,t(i)},i=>{i.total>0&&(Ea[r]=Math.min(.99,i.loaded/i.total),Yu())},n)})}function rS(r){if(qn[r])return r;const e={Idle:["dog_idle","dog_idle1","Idle"],IdleVar:["dog_idle1","dog_idle","Idle"],Run:["dog_run","dog_walk","Run"],Walk:["dog_walk","dog_run"],Dodge:["dog_run","dog_walk","Dodge"],Attack1:["dog_idle","dog_walk","Attack1"],Attack2:["dog_idle","dog_walk","Attack2"],AttackHeavy:["dog_idle","dog_dog_squat","AttackHeavy"],AttackFeral:["dog_idle","dog_run","AttackFeral"],Exec:["dog_idle","dog_walk"]};for(const n of e[r]||[])if(qn[n])return n;const t=Object.keys(qn);return t.length?t[0]:null}function Pn(r,e=!0,t=1,n=.11){const i=rS(r);if(!i||!qn[i])return;const s=qn[i];if(ls===i&&e&&Ma&&s.loop===Qr&&s.isRunning()&&s.getEffectiveWeight()>.5){s.timeScale=De.lerp(s.timeScale,t,.35);return}const o=qn[ls];s.enabled=!0,s.reset(),s.setLoop(e?Qr:Xc,e?1/0:1),s.clampWhenFinished=!e,s.timeScale=t,s.setEffectiveWeight(1),s.play(),o&&o!==s&&o.crossFadeTo(s,n,!1),ls=i,Ma=e}async function oS(){try{await Promise.all(Sa.map(([o,a])=>sS(o,a)));const r=rs.wolf,e=r.scene;e.updateMatrixWorld(!0);const t=new mn().setFromObject(e),i=1.08/Math.max(.2,t.max.y-t.min.y);e.scale.setScalar(i),e.position.y=-t.min.y*i,wt.add(e),ya=new Ff(e);for(const o of r.animations)qn[o.name]=ya.clipAction(o);Jt=new xM(e);let s=null;e.traverse(o=>{o.isBone&&(o.name==="SwordSocket"&&(Cl=o),!s&&o.name.toLowerCase()==="head"&&(s=o))}),Lt=rs.sword.scene,Lt.scale.setScalar(1.16),Lt.add(ph),Lt.add(mh),Cl?(et.position.set(0,0,0),Cl.add(et)):s?(et.position.set(0,-.045,.23),et.scale.setScalar(1/i),s.add(et)):(et.position.set(0,.85,.78),wt.add(et)),et.add(Lt),Pn("Idle",!0),It.setWeaponTemplates({shell_railgun:rs.shell_railgun.scene,organic_rifle:rs.organic_rifle.scene}),It.loadArea(1),AM.classList.add("hidden"),CM.classList.remove("hidden"),Xe="title"}catch(r){console.error("Asset load error:",r),rp.textContent="ASSET LOAD FAILED. PLEASE REFRESH."}}function Ll(r,e,t,n=null,i=!0){const s=r==="ninja"?"ninja":r==="sniper"?"sniper":r==="cyber_hound"?"cyber_hound":r.startsWith("reaper")?"reaper":"guard",o=rs[s],a=new qt,l=sM(o.scene),c=[];l.traverse(I=>{I.isMesh&&I.material&&(Array.isArray(I.material)?I.material=I.material.map(b=>{const y=b.clone();return c.push(y),y}):(I.material=I.material.clone(),c.push(I.material)),I.castShadow=!0,I.receiveShadow=!0)});const h=Gi==="endless"?1+(un-1)*.14:1,u={ninja:{targetH:1.8,hp:Math.round(95*h),speed:7.8,dmg:13,range:2.6,windup:.44,poise:1,ranged:!1,score:250},guard_g11:{targetH:1.88,hp:Math.round(115*h),speed:5,dmg:14,range:13,windup:.62,poise:.85,ranged:!0,score:260},guard_rocket:{targetH:1.98,hp:Math.round(170*h),speed:4.1,dmg:24,range:16.5,windup:.95,poise:.55,ranged:!0,score:420},sniper:{targetH:1.82,hp:Math.round(85*h),speed:4.8,dmg:24,range:21,windup:1.25,poise:1,ranged:!0,score:360},cyber_hound:{targetH:1.18,hp:Math.round(110*h),speed:9.4,dmg:16,range:5.2,windup:.48,poise:.9,ranged:!1,score:340},reaper_boss:{targetH:2.12,hp:Math.round(620*h),speed:8.2,dmg:22,range:3.3,windup:.52,poise:.35,ranged:!1,score:1500},reaper_elite:{targetH:1.96,hp:Math.round(320*h),speed:7.8,dmg:18,range:3,windup:.54,poise:.5,ranged:!1,score:850}}[r];l.updateMatrixWorld(!0);const f=new mn().setFromObject(l),g=Math.max(.3,f.max.y-f.min.y),_=u.targetH/g;if(l.scale.setScalar(_),l.position.y=-f.min.y*_,a.add(l),r==="guard_g11"||r==="guard_rocket"){const b=rs[r==="guard_rocket"?"rocket_launcher":"g11"].scene.clone(!0);let y=null;l.traverse(P=>{P.isBone&&(P.name==="WeaponSocket"||P.name==="mixamorig:RightHand")&&(y=P)}),y?(b.scale.setScalar((r==="guard_rocket"?1.08:1.02)/_),b.rotation.set(0,Math.PI*.5,0),b.position.set(0,.08/_,.14/_),y.add(b)):(b.scale.setScalar(r==="guard_rocket"?1.05:1),b.position.set(.32,1.15,.35),l.add(b))}const m=new Ff(l),p={};for(const I of o.animations)p[I.name]=m.clipAction(I);let E=null;if(r==="sniper"){const I=new Ut(.012,.012,1,6);I.rotateX(Math.PI/2),I.translate(0,0,.5);const b=new ht({color:16716066,transparent:!0,opacity:0,blending:Hn,depthWrite:!1});E=new oe(I,b),E.position.set(.28,1.25,.45),a.add(E)}const S=new oe(new co(.22,.36,4),new ht({color:13379110,transparent:!0,opacity:0,side:Ot}));S.position.set(0,u.targetH+.25,0),a.add(S);const v=n?new T(n.x,0,n.z):new T(Math.cos(e)*t,0,Math.sin(e)*t);It.constrainPosition(v,.9);const A=v.x,R=v.z;a.position.set(A,0,R),zt.add(a),Mt.spawnSmoke(new T(A,.8,R),1.4);const C={archetype:r,root:a,model:l,mixer:m,actions:p,curAnim:"",mats:c,telegraphMesh:S,laserBeam:E,pos:new T(A,0,R),vel:new T,yaw:Math.atan2(x.pos.x-A,x.pos.z-R),hp:u.hp,maxHp:u.hp,speed:u.speed,dmg:u.dmg,range:u.range,windupDuration:u.windup,poise:u.poise,ranged:u.ranged,scoreVal:u.score,scale:_,state:"chase",stateTimer:0,attackCooldown:.8+Math.random()*1.1,hitFlash:0,strafeDir:Math.random()<.5?1:-1,deadFallProgress:0,hasDeathClip:!!(p.Dead||p.Death),strikeDealt:!1,flameTick:0,severedSet:new Set,curAnimLoop:!0,severedBones:[],bloodStainCount:0,aggroed:i};vM(C),vn(C,"Idle",!0),Le.push(C)}function aS(r,e){if(r.actions[e])return e;if(e==="Hit"){const n=["Face_Punch_Reaction","Face_Punch_Reaction_1","Face_Punch_Reaction_2"].filter(i=>r.actions[i]);if(n.length)return n[Math.floor(Math.random()*n.length)]}if(e==="Melee"){const n=["Roundhouse_Kick","Punch_Combo","Punch_Combo_1","Attack"].filter(i=>r.actions[i]);if(n.length)return n[Math.floor(Math.random()*n.length)]}const t={Idle:["Idle","Walking","Walk","Running","Run"],Run:["Running","Run","Walking","Walk"],Walk:["Walking","Walk","Running","Run"],WalkBack:["Walk_Backward_While_Shooting_inplace","Walking","Walk"],Attack:["Attack","Punch_Combo","Roundhouse_Kick","Walk_Forward_While_Shooting"],Shoot:["Walk_Forward_While_Shooting","Walk_Backward_While_Shooting_inplace","Attack"],Hit:["Hit","Face_Punch_Reaction","Face_Punch_Reaction_1","Face_Punch_Reaction_2"],Death:["Dead","Death"]};for(const n of t[e]||[])if(r.actions[n])return n;return null}function vn(r,e,t=!0,n=.14){const i=aS(r,e);if(!i||!r.actions[i])return;const s=r.actions[i];if(r.curAnim===i&&t&&r.curAnimLoop&&s.loop===Qr&&s.isRunning())return;const o=r.actions[r.curAnim];s.enabled=!0,s.reset(),s.setLoop(t?Qr:Xc,t?1/0:1),s.clampWhenFinished=!t,s.timeScale=e==="Idle"&&(i==="Walking"||i==="Walk")?.18:1,s.setEffectiveWeight(1),s.play(),o&&o!==s&&o.crossFadeTo(s,n,!1),r.curAnim=i,r.curAnimLoop=t}function Gr(r,e,t,n=2.8){if(!fn){lr.classList.add("hidden"),Ks=0;return}bM.textContent=r,wM.textContent=e,TM.textContent=t,lr.classList.remove("hidden"),Ks=n}function Ba(r){r&&(r.traverse(e=>{e.isSkinnedMesh&&e.skeleton&&e.skeleton.dispose&&e.skeleton.dispose()}),zt.remove(r))}function ba(r){mt=r,pi=1,ap();for(const t of Le)Ba(t.root);Le.length=0,ct.clearAll(),ut=null,It.loadArea(r);const e=It.getPlayerSpawn();x.pos.set(e.x,e.y,e.z),x.vel.set(0,0,0),x.vy=0,x.grounded=!0,x.yaw=e.yaw,r>1&&r!==4&&(x.hp=Math.min(x.maxHp,x.hp+35)),r===4?(Hr.textContent="STAGE 01: BURNING TOWN",Gr("STAGE 01","BURNING TOWN","LINEAR ASSAULT // ASHEN VILLAGE TO FOREST",3),xe.playMusic("burning_town"),xe.playAmbience("burning_town")):r===1?(Hr.textContent="AREA 1: FOREST",Gr("SECTOR 01","MISTWOOD FOREST","HOSTILES: KUNOICHI NINJAS"),xe.playMusic("forest"),xe.playAmbience("forest")):r===2?(Hr.textContent="AREA 2: MILITARY BASE",Gr("SECTOR 02","MILITARY COMPOUND","HOSTILES: SPEC-OPS GUARDS // SNIPERS // CYBER HOUNDS"),xe.playMusic("base"),xe.playAmbience("base")):(Hr.textContent="AREA 3: INNER SANCTUM",Gr("SECTOR 03 // FINAL TARGET","CODENAME: REAPER","BOSS ENGAGEMENT — FULL ASSAULT DIVISION",3.4),xe.playMusic("reaper"),xe.playAmbience("reaper"),xe.playSting("reaper_intro")),Zs()}function Zs(){const r=[];if(Gi==="campaign")if(mt===4){Br.textContent="TOWN TO FOREST";const e=It.getBurningTownEncounters();for(const t of e)Ll(t.arch,0,0,{x:t.x,z:t.z},t.zone===1);return}else if(mt===1){Br.textContent=`WAVE ${pi}/2`;const e=pi===1?4:6;for(let t=0;t<e;t++)r.push("ninja")}else mt===2?(Br.textContent=`WAVE ${pi}/2`,pi===1?r.push("guard_g11","guard_g11","sniper","cyber_hound","guard_rocket"):r.push("guard_g11","guard_g11","sniper","sniper","cyber_hound","cyber_hound","guard_rocket")):(Br.textContent="FINAL BATTLE",r.push("reaper_boss","ninja","guard_g11","sniper","cyber_hound","guard_rocket"));else{mt=aa;const e={1:"MISTWOOD FOREST",2:"MILITARY BASE",3:"INNER SANCTUM",4:"BURNING TOWN"},t={1:"FOREST",2:"BASE",3:"SANCTUM",4:"BURNING TOWN"};Hr.textContent=`ENDLESS: ${t[mt]||"ARENA"}`,un===1&&Gr("SLAYER ENDLESS // WAVE 1",e[mt]||"ARENA","LOCKED MAP // NONSTOP WAVES",2.2),Br.textContent=`WAVE ${un}`;const n=2+Math.floor(un*.5),i=2+Math.floor(un*.45);for(let s=0;s<n;s++)r.push("ninja");for(let s=0;s<i;s++)r.push(s%3===0?"guard_rocket":"guard_g11");r.push("sniper","cyber_hound"),un>=3&&r.push("cyber_hound"),un%2===0&&r.push("reaper_elite")}It.isLinear?r.forEach((e,t)=>{const n=(t%2===0?-1:1)*(10+t%4*3.5),i=De.clamp(x.pos.z+n,-54,50),s=Math.max(2.5,It.getCorridorHalfWidth(i)-2.2),o=t*3.7%(s*2)-s;Ll(e,0,0,{x:o,z:i},!0)}):r.forEach((e,t)=>{const n=t/r.length*Math.PI*2+Math.random()*.3,i=e==="reaper_boss"?14:13+Math.random()*8;Ll(e,n,i)})}function ap(){for(const r of as)zt.remove(r.mesh);as.length=0}const lp=new Ut(.08,.08,.72,8);lp.rotateX(Math.PI/2);const lS=new vt(.045,.045,1.85),cS=new vt(.06,.06,.75),hS=new ht({color:14252587}),dS=new ht({color:16720435}),uS=new ht({color:15915419});function fS(r,e,t,n=!1){const i=t?lp:n?lS:cS,s=t?hS:n?dS:uS,o=new oe(i,s);o.position.copy(r),o.lookAt(r.clone().add(e)),zt.add(o),as.push({mesh:o,pos:r.clone(),dir:e.clone().normalize(),speed:t?15.5:n?48:27,dmg:t?24:n?22:11,isRocket:t,life:2.8})}function pS(r){for(let e=as.length-1;e>=0;e--){const t=as[e];t.life-=r,t.pos.addScaledVector(t.dir,t.speed*r),t.mesh.position.copy(t.pos),t.isRocket&&Math.random()<.45&&Mt.spawnSmoke(t.pos,.75);const n=t.pos.distanceTo(x.pos.clone().add(new T(0,.9,0)))<(t.isRocket?1.55:1.05),i=Math.hypot(t.pos.x,t.pos.z)>Et+1.5||t.life<=0;(n||i)&&(t.isRocket?(Mt.spawnExplosion(t.pos),xe.playHeavySlash(!0),gt=Math.min(1,gt+.45),t.pos.distanceTo(x.pos)<3.6&&Pc(t.dmg)):n&&Pc(t.dmg),zt.remove(t.mesh),as.splice(e,1))}}function gh(r){let e=0;for(let t=js.length-1;t>=0;t--)if(r>=js[t].threshold){e=t;break}return e}function hr(r,e){let t=1;e&&e===qu?(Rl++,t=Math.max(.3,1-Rl*.22)):e&&(qu=e,Rl=0,t=1.25),yn=Math.min(1600,yn+r*t);const n=gh(yn);n>va&&(va=n),jr.classList.remove("pop"),jr.offsetWidth,jr.classList.add("pop")}function mS(r,e){Vn++,Vn>cr&&(cr=Vn),Kr=3.8,us+=Math.round(r*(1+gh(yn)*.35)),hr(42,e)}function cp(){if(ut&&ut.state!=="dead"){const t=new T().subVectors(ut.pos,x.pos);if(t.y=0,t.lengthSq()>.01)return t.normalize()}let r=null,e=7.5;for(const t of Le){if(t.state==="dead")continue;const n=t.pos.distanceTo(x.pos);n<e&&(e=n,r=t)}if(r){const t=new T().subVectors(r.pos,x.pos);if(t.y=0,t.lengthSq()>.01)return t.normalize()}return new T(Math.sin(x.yaw),0,Math.cos(x.yaw))}function _h(r){if(!r||r.state==="dead"||r.state==="executed"||r.hp<=0||r.pos.y>.85)return!1;const e=r.archetype==="reaper_boss"?tS:eS;return r.hp/r.maxHp<=e}function Fa(){if(x.exec)return null;const r=Math.sin(x.yaw),e=Math.cos(x.yaw);let t=null,n=1/0;for(const i of Le){if(!_h(i))continue;const s=i.pos.x-x.pos.x,o=i.pos.z-x.pos.z,a=Math.hypot(s,o);if(a>nS)continue;const l=a>.01?s/a*r+o/a*e:1,c=a-l*1.2;c<n&&(n=c,t=i)}return t}function xh(r){if(!r||x.exec)return!1;const e=de.state==="held"?"armed":"unarmed",t=new T().subVectors(r.pos,x.pos);t.y=0,t.lengthSq()<.001&&t.set(Math.sin(x.yaw),0,Math.cos(x.yaw)),t.normalize();const n=e==="armed"?.86:.92,i=e==="armed"?1.85:1.15,s=r.pos.clone().addScaledVector(t,-i);return x.attackType=null,x.dashTimer=0,x.queuedLight=!1,x.queuedHeavy=!1,x.invulnTimer=Math.max(x.invulnTimer,n+.42),x.yaw=Math.atan2(t.x,t.z),r.state="executed",r.vel.set(0,0,0),r.yaw=Math.atan2(-t.x,-t.z),r.root.rotation.y=r.yaw,r.laserBeam&&(r.laserBeam.material.opacity=0),vn(r,"Hit",!1,.08),Pn("Exec",!0,1,.08),x.exec={type:e,target:r,timer:0,duration:n,beat1:!1,beat2:!1,startPos:x.pos.clone(),standPos:s,dir:t},xe.playSlash(e==="armed"?4:2,!0),gt=Math.min(1,gt+.22),!0}function hp(){if(Xe!=="playing"||x.exec)return!1;const r=Fa();return r?(xe.unlock(),xh(r)):!1}function vh(){Xe!=="playing"||x.exec||(xe.unlock(),x.grounded&&(x.vy=12.4,x.grounded=!1,x.pos.y=Math.max(x.pos.y,.06),x.attackType=null,x.dashTimer=0,wt.position.y=0,wt.rotation.set(0,0,0),Mt.spawnDust(x.pos,1.1),xe.playDodge(!1)))}function fo(){if(Xe!=="playing"||x.exec)return;if(xe.unlock(),de.state!=="held"){const t=Fa();if(t){xh(t);return}if(x.attackType&&x.attackTimer<x.attackDuration*.6){x.queuedLight=!0;return}Zr("feral",.28),xe.playSlash(2,x.rageActive);return}if(!x.grounded&&x.pos.y>.25){if(x.attackType&&x.attackTimer<x.attackDuration*.55){x.queuedLight=!0;return}x.vy=Math.max(x.vy,3.2),Zr("air_slash",.3),xe.playSlash(2,x.rageActive);return}if(x.attackType&&x.attackTimer<x.attackDuration*.6){x.queuedLight=!0;return}const r=x.comboWindow>0?x.comboStep%4+1:1;x.comboStep=r;const e={1:.32,2:.34,3:.42,4:.48};Zr("light"+r,e[r]),xe.playSlash(r,x.rageActive)}function po(){if(Xe!=="playing"||x.exec)return;if(xe.unlock(),de.state!=="held"){dr();return}if(x.heavyComboStep===0||x.comboWindow<=0){const t=Fa();if(t){xh(t);return}}if(x.attackType&&x.attackTimer<x.attackDuration*.58){x.queuedHeavy=!0;return}const r=x.comboWindow>0&&x.heavyComboStep>0?x.heavyComboStep%3+1:1;x.heavyComboStep=r;const e={1:.46,2:.44,3:.54};Zr("heavy"+r,e[r]),xe.playHeavySlash(r===1||r===3)}function yh(){if(!(Xe!=="playing"||x.exec)){if(xe.unlock(),de.state!=="held"){dr();return}x.launchHeld=!0,x.launchHoldTime=0,x.launchFollowed=!1,!(x.attackType&&x.attackTimer<x.attackDuration*.45&&x.attackType!=="launcher")&&(Zr("launcher",.44),x.lastLaunchTime=Cn,xe.playHeavySlash(!1))}}function Mh(){x.launchHeld=!1}function Zr(r,e){const t=x.rageActive?1.24:1;x.attackType=r,x.attackTimer=0,x.attackDuration=e/t,x.attackHitSet.clear(),x.comboWindow=.85,x.queuedLight=!1,x.queuedHeavy=!1;const n=cp();x.yaw=Math.atan2(n.x,n.z);const i=r==="light3"?5.5:r==="slam"?9.5:r==="feral"?11:7.5;if(x.vel.x=n.x*i,x.vel.z=n.z*i,r==="feral"?Pn("AttackFeral",!0,t*1.15,.08):r==="light1"||r==="light3"?Pn("Attack1",!0,t*1.1,.08):r==="light2"?Pn("Attack2",!0,t*1.1,.08):Pn("AttackHeavy",!0,t*1.05,.08),r!=="feral"){const s=x.pos.clone().add(new T(n.x*1.8,1.05,n.z*1.8));Mt.spawnSlashArc("wolf",s,x.yaw)}}function Sh(){if(Xe!=="playing"||x.dashCooldown>0||x.exec)return;xe.unlock();const r=pp();r.lengthSq()>.05?(x.dashDir.copy(r).normalize(),x.yaw=Math.atan2(x.dashDir.x,x.dashDir.z)):x.dashDir.set(Math.sin(x.yaw),0,Math.cos(x.yaw)),x.dashTimer=.25,x.dashCooldown=.44,x.invulnTimer=.35,x.attackType=null,Pn("Dodge",!0,1.9,.07),Mt.spawnSmoke(x.pos.clone().add(new T(0,.7,0)),1.5);let e=!1;for(const t of Le)if(t.state==="windup"&&t.pos.distanceTo(x.pos)<(t.ranged?14:t.range+3)){e=!0;break}if(!e){for(const t of as)if(t.pos.distanceTo(x.pos)<4.5){e=!0;break}}e?(xa=.45,gt=Math.min(1,gt+.35),x.rage=Math.min(100,x.rage+18),hr(240,"perfect_dodge"),us+=350,xe.playDodge(!0),Ii(x.pos.clone().add(new T(0,1.8,0)),"PERFECT DODGE!","callout"),fp("perfect-dodge",380)):xe.playDodge(!1)}function dr(){if(!(Xe!=="playing"||!Lt))if(xe.unlock(),de.state==="held"){const r=cp();x.yaw=Math.atan2(r.x,r.z),x.attackType=null;const e=new T;et.getWorldPosition(e),et.remove(Lt),Lt.position.set(.6,0,0),Lt.rotation.set(0,0,0),de.group.add(Lt),de.pos.copy(e),de.pos.y=1.05,de.group.position.copy(de.pos),de.dir.copy(r),de.distTraveled=0,de.hoverTimer=0,de.tickTimer=0,de.hitSet.clear(),de.state="outbound",fn&&oo.classList.remove("hidden"),Jt&&Jt.triggerThrow(),xe.playThrow(!1),Mt.spawnDust(e,1.4)}else(de.state==="outbound"||de.state==="hovering")&&(de.state="returning",de.hitSet.clear(),xe.playThrow(!0),Ii(de.pos.clone().add(new T(0,.9,0)),"RECALL!","callout"))}function dp(){if(Xe==="playing"&&(xe.unlock(),!(x.rageActive||x.rage<100))){x.rageActive=!0,x.rageTimer=11,x.invulnTimer=.7,gt=Math.min(1,gt+.6),xe.playRageHowl(),so.classList.add("rage-active"),Mt.spawnShockwave(x.pos,9,11873067,.45),Mt.spawnRageFlame(x.pos.clone().add(new T(0,1.1,0))),Ii(x.pos.clone().add(new T(0,2,0)),"WOLF RAGE!","rage"),hr(180,"rage_burst");for(const r of Le)r.state!=="dead"&&r.pos.distanceTo(x.pos)<8.5&&$s(r,34,12,4.5,"rage_burst",!0)}}function up(){if(Xe!=="playing")return;if(ut&&ut.state!=="dead"){const e=Le.filter(t=>t.state!=="dead"&&t!==ut);e.length>0?(e.sort((t,n)=>t.pos.distanceTo(x.pos)-n.pos.distanceTo(x.pos)),ut=e[0]):ut=null;return}const r=Le.filter(e=>e.state!=="dead");if(r.length===0){ut=null;return}r.sort((e,t)=>e.pos.distanceTo(x.pos)-t.pos.distanceTo(x.pos)),ut=r[0]}function $s(r,e,t,n,i,s=!1){if(r.state==="dead")return;const o=x.rageActive?1.45:1,a=x.cacheTimer>0?1.35:1,l=r.pos.y>.5?1.25:1,c=Math.round(e*o*a*l*(.94+Math.random()*.12));r.hp-=c,r.hitFlash=.075,x.rageActive?x.hp=Math.min(x.maxHp,x.hp+4):x.rage=Math.min(100,x.rage+(s?8:5));const h=new T().subVectors(r.pos,x.pos);h.y=0,h.lengthSq()<.001&&h.set(Math.sin(x.yaw),0,Math.cos(x.yaw)),h.normalize(),r.vel.x=h.x*t*r.poise,r.vel.z=h.z*t*r.poise,Zf(r,h,s,n),n>0?(r.vel.y=Math.max(r.vel.y,n*(r.archetype==="reaper_boss"?.65:1)),r.state="stagger",r.stateTimer=.72,vn(r,"Hit",!1,.1)):r.pos.y>.35?(r.vel.y=Math.max(r.vel.y,4.6),r.state="stagger",r.stateTimer=.5):(r.archetype!=="reaper_boss"||s||r.state!=="windup")&&(r.state="stagger",r.stateTimer=s?.52:.34,vn(r,"Hit",!1,.1)),ao=Math.max(ao,s?.06:.036),gt=Math.min(1,gt+(s?.4:.17)),xe.playHit(s,x.rageActive);const d=r.pos.clone().add(new T(0,1.15,0));Mt.burstHit(d,s),ct.addCharacterBloodStain(r,d),ct.spawnBloodSpray(d,h,s?14:7,s?6.5:4.2),ct.addGroundBlood(r.pos.x+(Math.random()-.5)*.5,r.pos.z+(Math.random()-.5)*.5,s?1.15:.72),x.pos.distanceTo(r.pos)<6&&ct.addScreenBlood(s?.45:.25,!1),s&&r.hp>0&&Math.random()<.55&&ct.dismember(r,h,Math.random()<.5?"armR":"armL"),x.cacheTimer>0&&s&&Mt.spawnExplosion(r.pos);const u=x.rageActive?"rage":s?"heavy":"";if(Zn||Ua.spawn(d.clone().add(new T(0,.35,0)),s?`${c}!`:String(c),u),r.pos.y>.8&&hr(35,"air_juggle"),mS(c,i),r.hp<=0){r.hp=0,r.state="dead",r.vel.x=h.x*(s?9.5:6.2),r.vel.z=h.z*(s?9.5:6.2),r.vel.y=Math.max(r.vel.y,s?5.2:3.4),r.laserBeam&&(r.laserBeam.material.opacity=0),$f(r,h,s,!1)&&vn(r,"Death",!1,.14);const g=s?"head":null;ct.dismember(r,h,g),s&&ct.dismember(r,h,Math.random()<.5?"armR":"legR"),x.pos.distanceTo(r.pos)<9.5&&ct.addScreenBlood(1.25,!0),Na++,us+=r.scoreVal,hr(95,"kill_"+r.archetype),ut===r&&(ut=null),Mt.burstHit(d,!0);const _=Le.filter(m=>m.state==="dead");if(_.length>40){const m=_[0];zt.remove(m.root);const p=Le.indexOf(m);p>=0&&Le.splice(p,1)}}}function Pc(r){x.invulnTimer>0||Xe!=="playing"||(x.hp=Math.max(0,x.hp-r),x.invulnTimer=.55,gt=Math.min(1,gt+.5),yn=Math.max(0,yn-220),Vn=0,Jt&&Jt.triggerHit(Math.random()<.5?1:-1),xe.playPlayerHurt(),fp("hurt-flash",250),Zn||Ua.spawn(x.pos.clone().add(new T(0,1.5,0)),`-${r}`,"rage"),x.hp<=0&&Uc(!1))}function fp(r,e){so.classList.add(r),setTimeout(()=>so.classList.remove(r),e)}function pp(){let r=0,e=0;(On.KeyW||On.ArrowUp)&&(e-=1),(On.KeyS||On.ArrowDown)&&(e+=1),(On.KeyA||On.ArrowLeft)&&(r-=1),(On.KeyD||On.ArrowRight)&&(r+=1),(Math.abs(Ui.x)>.05||Math.abs(Ui.y)>.05)&&(r=Ui.x,e=Ui.y);const t=new T;if(r!==0||e!==0){const n=new T(-Math.sin(Sn),0,-Math.cos(Sn)),i=new T(Math.cos(Sn),0,-Math.sin(Sn));t.addScaledVector(n,-e),t.addScaledVector(i,r),t.lengthSq()>1&&t.normalize()}return t}window.addEventListener("keydown",r=>{if(On[r.code]=!0,r.code==="Escape"){r.preventDefault(),Xe==="playing"?bh():Xe==="paused"?ro.classList.contains("hidden")?wh():Dc():Xe==="title"&&(lh.classList.contains("hidden")?Fi&&!Fi.classList.contains("hidden")?ur():ro.classList.contains("hidden")||Dc():ur());return}Xe==="playing"&&(r.code==="KeyJ"?fo():r.code==="KeyK"?po():(r.code==="KeyL"||r.code==="KeyV")&&!r.repeat?yh():r.code==="Space"&&!r.repeat?(r.preventDefault(),vh()):r.code==="ShiftLeft"||r.code==="ShiftRight"||r.code==="KeyC"?(r.preventDefault(),Sh()):r.code==="KeyE"?dr():r.code==="KeyF"?hp()||dr():r.code==="KeyR"?dp():(r.code==="Tab"||r.code==="KeyQ")&&(r.preventDefault(),up()))});window.addEventListener("keyup",r=>{On[r.code]=!1,(r.code==="KeyL"||r.code==="KeyV")&&Mh()});Qt.addEventListener("contextmenu",r=>r.preventDefault());Qt.addEventListener("mousedown",r=>{if(Xe==="playing"){if(xe.unlock(),!uh&&!uo&&Qt.requestPointerLock)try{Qt.requestPointerLock()}catch{}r.button===0?(fo(),fh=!0,Cc=r.clientX,Lc=r.clientY):r.button===2&&po()}});window.addEventListener("mouseup",()=>{fh=!1});window.addEventListener("mousemove",r=>{Xe==="playing"&&(uh?(Sn-=r.movementX*.0028,mi=De.clamp(mi+r.movementY*.0022,.1,.85)):fh&&(Sn-=(r.clientX-Cc)*.005,mi=De.clamp(mi+(r.clientY-Lc)*.004,.1,.85),Cc=r.clientX,Lc=r.clientY))});document.addEventListener("pointerlockchange",()=>{uh=document.pointerLockElement===Qt});if(uo){let s=function(c){const h=Fr.getBoundingClientRect();let d=c.clientX-(h.left+h.width/2),u=c.clientY-(h.top+h.height/2);const f=Math.hypot(d,u);f>44&&(d=d/f*44,u=u/f*44),Xu.style.transform=`translate(${d}px,${u}px)`,Ui.x=d/44,Ui.y=u/44};var bS=s;let r=null,e=null,t=0,n=0;Fr.addEventListener("touchstart",c=>{c.preventDefault(),xe.unlock(),r=c.changedTouches[0].identifier,s(c.changedTouches[0])},{passive:!1}),Fr.addEventListener("touchmove",c=>{c.preventDefault();for(const h of c.changedTouches)h.identifier===r&&s(h)},{passive:!1});const i=c=>{for(const h of c.changedTouches)h.identifier===r&&(r=null,Ui.x=0,Ui.y=0,Xu.style.transform="translate(0,0)")};Fr.addEventListener("touchend",i),Fr.addEventListener("touchcancel",i),Qt.addEventListener("touchstart",c=>{Xe==="playing"&&e===null&&(e=c.changedTouches[0].identifier,t=c.changedTouches[0].clientX,n=c.changedTouches[0].clientY)},{passive:!0}),Qt.addEventListener("touchmove",c=>{for(const h of c.changedTouches)h.identifier===e&&(Sn-=(h.clientX-t)*.0065,mi=De.clamp(mi+(h.clientY-n)*.005,.12,.82),t=h.clientX,n=h.clientY)},{passive:!0});const o=c=>{for(const h of c.changedTouches)h.identifier===e&&(e=null)};Qt.addEventListener("touchend",o),Qt.addEventListener("touchcancel",o);const a=(c,h)=>{const d=document.getElementById(c);if(!d)return;d.addEventListener("touchstart",f=>{f.preventDefault(),f.stopPropagation(),d.classList.add("pressed"),h()},{passive:!1});const u=()=>d.classList.remove("pressed");d.addEventListener("touchend",u),d.addEventListener("touchcancel",u)};a("btn-light",fo),a("btn-heavy",po),a("btn-jump",vh),a("btn-dodge",Sh),a("btn-throw",dr),a("btn-rage",dp),a("btn-lock",up);const l=document.getElementById("btn-launch");if(l){l.addEventListener("touchstart",h=>{h.preventDefault(),h.stopPropagation(),l.classList.add("pressed"),yh()},{passive:!1});const c=()=>{l.classList.remove("pressed"),Mh()};l.addEventListener("touchend",c),l.addEventListener("touchcancel",c)}}Wu.addEventListener("click",r=>{r.stopPropagation(),xe.unlock(),xe.setMuted(!xe.muted),Wu.textContent=xe.muted?"SFX: OFF":"SFX: ON"});function xr(){hh.classList.add("hidden"),lh.classList.add("hidden"),Fi&&(Fi.classList.add("hidden"),Fi.classList.remove("active")),ch.classList.add("hidden"),ro.classList.add("hidden"),sp.classList.add("hidden")}function Oa(){Xe="title",Oi="level_select",xr(),_r.classList.add("hidden"),Hi.classList.add("hidden"),Fi&&(Fi.classList.remove("hidden"),Fi.classList.add("active")),xe.playMusic("menu"),xe.playAmbience(null)}function ur(){Xe="title",Oi="title",xe.playMusic("menu"),xe.playAmbience(null),zn=null,document.pointerLockElement===Qt&&document.exitPointerLock&&document.exitPointerLock(),_r.classList.add("hidden"),Hi.classList.add("hidden"),xr(),hh.classList.remove("hidden")}function ka(){Xe="title",Oi="level_select",zn=null,document.pointerLockElement===Qt&&document.exitPointerLock&&document.exitPointerLock(),_r.classList.add("hidden"),Hi.classList.add("hidden"),xr(),lh.classList.remove("hidden")}function Eh(r="title"){op=r,Oi="briefing",xr(),ro.classList.remove("hidden")}function Dc(){ro.classList.add("hidden"),op==="paused"?ch.classList.remove("hidden"):(Oi="title",hh.classList.remove("hidden"))}function bh(){Xe==="playing"&&(xe.playSting("pause"),Xe="paused",document.pointerLockElement===Qt&&document.exitPointerLock&&document.exitPointerLock(),_r.classList.add("hidden"),Hi.classList.add("hidden"),Cu&&(Cu.textContent=Gi==="endless"?`ENDLESS // WAVE ${un}`:`SECTOR 0${mt}`),ch.classList.remove("hidden"))}function wh(){Xe==="paused"&&(xr(),_r.classList.remove("hidden"),uo&&Hi.classList.remove("hidden"),Xe="playing")}function jn(r,e=1){if(Gi=r,zn=null,xe.unlock(),xr(),_r.classList.remove("hidden"),uo&&Hi.classList.remove("hidden"),de.state!=="held"&&Lt&&(de.group.remove(Lt),Lt.position.set(0,0,0),Lt.rotation.set(0,0,0),et.add(Lt),de.state="held",oo.classList.add("hidden")),x.hp=x.maxHp,x.rage=0,x.rageActive=!1,x.rageTimer=0,x.cacheTimer=0,x.attackType=null,x.comboStep=0,x.heavyComboStep=0,x.vy=0,x.grounded=!0,x.footstepTimer=0,x.launchHeld=!1,x.launchFollowed=!1,x.dashTimer=0,x.exec=null,x.dashCooldown=0,x.invulnTimer=.5,Sn=0,mi=.33,us=0,Na=0,Vn=0,cr=0,yn=0,va=0,un=1,la=0,so.classList.remove("rage-active","perfect-dodge","hurt-flash"),_a.clear(),Xe="playing",r==="campaign")ba(e);else{aa=e||aa||4,mt=aa;for(const n of Le)Ba(n.root);Le.length=0,ap(),ct.clearAll(),It.loadArea(mt);const t=It.getPlayerSpawn();x.pos.set(t.x,t.y,t.z),x.vel.set(0,0,0),x.vy=0,x.grounded=!0,x.yaw=t.yaw,xe.playMusic("endless"),xe.playAmbience(mt===1?"forest":mt===2?"base":mt===3?"reaper":"burning_town"),Zs()}}LM.addEventListener("click",()=>jn("campaign",1));IM.addEventListener("click",()=>Oa());JM.addEventListener("click",()=>jn(Gi,mt));QM.addEventListener("click",()=>Oa());Tu&&Tu.addEventListener("click",()=>ur());bu&&bu.addEventListener("click",()=>ka());wu&&wu.addEventListener("click",()=>ur());Au&&Au.addEventListener("click",()=>Eh("title"));Ru&&Ru.addEventListener("click",()=>Dc());Fu&&Fu.addEventListener("click",r=>{r.stopPropagation(),bh()});Lu&&Lu.addEventListener("click",()=>wh());Iu&&Iu.addEventListener("click",()=>jn(Gi,mt));Pu&&Pu.addEventListener("click",()=>ka());Du&&Du.addEventListener("click",()=>Eh("paused"));Uu&&Uu.addEventListener("click",()=>ep(!Zn));Nu&&Nu.addEventListener("click",()=>ip(!fn));Bu&&Bu.addEventListener("click",()=>ur());Ou&&Ou.addEventListener("click",()=>ka());document.querySelectorAll(".console-rail").forEach(r=>{const e=Array.from(r.querySelectorAll(".rail-item"));e.forEach(t=>{t.addEventListener("mouseenter",()=>{e.forEach(n=>n.classList.remove("selected")),t.classList.add("selected")})})});const wa={town:16739106,forest:3717244,base:16747563,reaper:16719480,endless:16718382},ju=Array.from(document.querySelectorAll("#level-select-overlay .sector-card"));ju.forEach(r=>{r.addEventListener("mouseenter",()=>{ju.forEach(t=>t.classList.remove("selected")),r.classList.add("selected");const e=r.getAttribute("data-tint");e&&wa[e]&&Di.color.setHex(wa[e])}),r.addEventListener("click",()=>{const e=r.getAttribute("data-level");e==="endless"?Oa():jn("campaign",Number(e)||1)})});const Ku=Array.from(document.querySelectorAll(".endless-map-card"));Ku.forEach(r=>{r.addEventListener("mouseenter",()=>{Ku.forEach(t=>t.classList.remove("selected")),r.classList.add("selected");const e=r.getAttribute("data-tint");e&&wa[e]&&Di.color.setHex(wa[e])}),r.addEventListener("click",()=>{const e=Number(r.getAttribute("data-endless-area"))||4;jn("endless",e)})});function Uc(r){Xe=r?"victory":"gameover",xe.playSting(r?"victory":"gameover"),document.pointerLockElement===Qt&&document.exitPointerLock&&document.exitPointerLock(),XM.textContent=r?"OPERATION COMPLETE // REAPER ELIMINATED":"MISSION FAILED",qM.innerHTML=r?"TARGET <span>NEUTRALIZED</span>":"KILLED IN <span>ACTION</span>",YM.textContent=us.toLocaleString(),jM.textContent=js[va].letter,KM.textContent=String(cr),ZM.textContent=String(Na),$M.textContent=Gi==="endless"?`W${un}`:`AREA ${mt}`,sp.classList.remove("hidden")}function gS(r){x.invulnTimer>0&&(x.invulnTimer-=r),x.dashCooldown>0&&(x.dashCooldown-=r),x.comboWindow>0&&(x.comboWindow-=r),x.cacheTimer>0&&(x.cacheTimer-=r,fn&&(Yr.classList.remove("hidden"),Yr.textContent=`${x.cacheName} (${Math.ceil(x.cacheTimer)}s)`),x.cacheTimer<=0&&Yr.classList.add("hidden")),It.collectDropsNear(x.pos,n=>{n.kind==="hp"?(x.hp=Math.min(x.maxHp,x.hp+n.amount),Ii(x.pos.clone().add(new T(0,1.8,0)),"+"+n.amount+" HP","callout")):(x.rage=Math.min(100,x.rage+n.amount),Ii(x.pos.clone().add(new T(0,1.8,0)),"+"+n.amount+" RAGE","callout")),xe.playCatch()});for(const n of It.pickups)n.active&&Math.hypot(x.pos.x-n.x,x.pos.z-n.z)<2.2&&(n.active=!1,n.respawnTimer=22,x.cacheTimer=12,x.cacheName=n.label,x.rage=Math.min(100,x.rage+25),xe.playCatch(),Ii(x.pos.clone().add(new T(0,1.9,0)),n.label,"callout"));x.rageActive?(x.rageTimer-=r,x.rage=Math.max(0,x.rageTimer/11*100),_a.setColors(15247467,10231326),x.rageFlameTick-=r,x.rageFlameTick<=0&&(x.rageFlameTick=.16,Mt.spawnRageFlame(x.pos.clone().add(new T((Math.random()-.5)*.8,.7,(Math.random()-.5)*.8)))),x.rageTimer<=0&&(x.rageActive=!1,x.rage=0,so.classList.remove("rage-active"))):_a.setColors(14412021,7243164);const e=pp(),t=x.rageActive?1.22:1;if(Ic=0,x.exec)_S(r);else if(x.dashTimer>0)x.dashTimer-=r,x.pos.x+=x.dashDir.x*22.5*t*r,x.pos.z+=x.dashDir.z*22.5*t*r,Pn("Dodge",!0,1.9*t,.06);else if(x.attackType){x.attackTimer+=r;const n=Math.min(1,x.attackTimer/x.attackDuration);if(x.pos.x+=x.vel.x*r,x.pos.z+=x.vel.z*r,x.vel.multiplyScalar(Math.pow(.06,r)),xS(x.attackType,n),vS(x.attackType,n),x.attackType==="launcher"&&x.launchHeld&&!x.launchFollowed&&n>=.26){x.launchFollowed=!0,x.vy=13.4,x.grounded=!1,x.pos.y=Math.max(x.pos.y,.32),Mt.spawnShockwave(x.pos,2.8,16763989,.26);const i=Le.find(s=>s.state!=="dead"&&(s.pos.y>.15||s.vel.y>3)&&s.pos.distanceTo(x.pos)<8);if(i){ut=i;const s=i.pos.x-x.pos.x,o=i.pos.z-x.pos.z,a=Math.hypot(s,o);a>1.35?(x.vel.x=s/a*Math.min(4.5,(a-1.2)*3),x.vel.z=o/a*Math.min(4.5,(a-1.2)*3)):(x.vel.x*=.25,x.vel.z*=.25)}Ii(x.pos.clone().add(new T(0,1.9,0)),"AIR LAUNCH!","callout")}x.attackTimer>=x.attackDuration&&(x.attackType=null,wt.position.y=0,wt.rotation.set(0,0,0),x.queuedHeavy?po():x.queuedLight&&fo())}else{const n=e.length();if(n>.08){const i=x.pos.x,s=x.pos.z,o=x.grounded?1:.88;x.pos.x+=e.x*x.speed*t*o*r,x.pos.z+=e.z*x.speed*t*o*r,It.constrainPosition(x.pos,.85);const a=r>1e-4?Math.hypot(x.pos.x-i,x.pos.z-s)/r:x.speed*n,l=De.clamp(a/x.speed,0,1.6);if(Ic=x.grounded?Math.min(1,l):0,x.yaw=$r(x.yaw,Math.atan2(e.x,e.z),Math.min(1,r*14)),x.grounded){const c=n<.45&&l<.5;c?Pn("Walk",!0,De.clamp(l*2.1,.65,1.4),.12):Pn("Run",!0,De.clamp(l*1.45,.85,2.15),.1),x.footstepTimer-=r,x.footstepTimer<=0&&l>.15&&(xe.playFootstep(Hu(x.pos),c?"walk":"run"),x.footstepTimer=c?.42:.27)}}else if(x.grounded){x.footstepTimer=.06;const i=qn.dog_idle1;ls==="dog_idle1"&&i&&i.isRunning()&&!Ma||Pn("Idle",!0,1,.14)}de.state==="held"&&(et.rotation.x=De.lerp(et.rotation.x,.08,r*12),et.rotation.y=De.lerp(et.rotation.y,.32,r*12),et.rotation.z=De.lerp(et.rotation.z,.12,r*12))}if(!x.exec&&(!x.grounded||x.pos.y>0||x.vy>0)){const n=x.attackType==="air_slash"?-14:-28;x.vy+=n*r,x.pos.y+=x.vy*r,x.pos.y<=0&&(x.pos.y=0,x.vy=0,x.grounded=!0,Mt.spawnDust(x.pos,.95),xe.playFootstep(Hu(x.pos),"land"))}It.constrainPosition(x.pos,.85),Kn.position.copy(x.pos),Kn.rotation.y=x.yaw}function _S(r){const e=x.exec;if(!e)return;const t=e.target;e.timer+=r;const n=Math.min(1,e.timer/e.duration),i=Math.min(1,n/.24),s=1-Math.pow(1-i,3);if(x.pos.lerpVectors(e.startPos,e.standPos,s),x.yaw=Math.atan2(e.dir.x,e.dir.z),e.type==="armed")if(n<.44){const a=De.smoothstep(n,.18,.42);et.rotation.set(.18,De.lerp(-1.55,1.45,a),-.25)}else{const a=De.smoothstep(n,.46,.68);et.rotation.set(-.12,De.lerp(1.75,-1.95,a),.18)}else wt.position.y=n<.26?Math.sin(n/.26*Math.PI)*.65:n<.64?.22:Math.max(0,(1-(n-.64)/.2)*.22);const o=t.pos.clone().add(new T(0,1.15,0));if(!e.beat1&&n>=(e.type==="armed"?.34:.3)&&(e.beat1=!0,t.hitFlash=.085,Zf(t,e.dir,!0,0),xe.playHit(!0,!0),Mt.burstHit(o,!0),ct.addCharacterBloodStain(t,o),ct.spawnBloodSpray(o,e.dir,14,6.2),ct.addGroundBlood(t.pos.x,t.pos.z,1.15),ct.addScreenBlood(.75,!1),gt=Math.min(1,gt+.32),e.type==="armed")){const a=x.pos.clone().addScaledVector(e.dir,1.6).add(new T(0,1.05,0));Mt.spawnSlashArc("wolf",a,x.yaw)}if(!e.beat2&&n>=(e.type==="armed"?.56:.62)){if(e.beat2=!0,ao=.065,xa=.3,gt=Math.min(1,gt+.62),xe.playHeavySlash(!0),xe.playHit(!0,!0),e.type==="armed"){const l=x.pos.clone().addScaledVector(e.dir,1.8).add(new T(0,1.1,0));Mt.spawnSlashArc("wolf",l,x.yaw),Mt.spawnShockwave(t.pos.clone(),4.2,13178408,.32)}t.hp=0,t.state="dead",t.vel.x=e.dir.x*(e.type==="armed"?10.5:7.5),t.vel.z=e.dir.z*(e.type==="armed"?10.5:7.5),t.vel.y=e.type==="armed"?4.8:3.6,t.laserBeam&&(t.laserBeam.material.opacity=0),$f(t,e.dir,!0,!0),ct.dismember(t,e.dir,"head"),e.type==="armed"&&ct.dismember(t,e.dir,Math.random()<.5?"armR":"armL"),ct.spawnBloodSpray(o,e.dir,22,7.8),ct.addGroundBlood(t.pos.x,t.pos.z,1.65,!0),ct.addScreenBlood(1.35,!0),Mt.burstHit(o,!0),x.hp=Math.min(x.maxHp,x.hp+15),x.rageActive||(x.rage=Math.min(100,x.rage+22)),Na++,us+=t.scoreVal+300,hr(420,e.type==="armed"?"armed_execution":"unarmed_execution"),Vn++,cr=Math.max(cr,Vn),Kr=3.8,ut===t&&(ut=null);const a=Le.filter(l=>l.state==="dead");if(a.length>40){const l=a[0];zt.remove(l.root);const c=Le.indexOf(l);c>=0&&Le.splice(c,1)}}e.timer>=e.duration&&(x.exec=null,wt.position.y=0,wt.rotation.set(0,0,0))}function xS(r,e){const t=1-Math.pow(1-e,3);if(r==="light1"||r==="air_slash")et.rotation.set(.05,De.lerp(-1.45,1.85,t),.08),wt.rotation.y=De.lerp(-.3,.4,t);else if(r==="light2")et.rotation.set(-.22,De.lerp(1.75,-1.65,t),-.32),wt.rotation.y=De.lerp(.4,-.35,t);else if(r==="light3")wt.rotation.y=e*Math.PI*2,et.rotation.set(0,.2,.02);else if(r==="light4")wt.position.y=Math.sin(e*Math.PI)*.85,et.rotation.set(0,-1.55,De.lerp(1.35,-1.05,t));else if(r==="heavy1"){const n=e<.34?e/.34:1,i=e<.34?0:Math.min(1,(e-.34)/.28);wt.position.y=e<.34?Math.sin(n*Math.PI*.5)*.52:Math.max(0,(1-i)*.52),wt.rotation.y=0,et.rotation.set(0,1.48,e<.34?De.lerp(-.25,-1.28,n):De.lerp(-1.28,.74,i))}else if(r==="heavy2"){const n=e<.22?e/.22:1,i=e<.22?0:Math.min(1,(e-.22)/.44),s=1-Math.pow(1-i,3);wt.position.y=e<.22?0:Math.sin(i*Math.PI)*.22,wt.rotation.y=De.lerp(-.18,.24,s),et.rotation.set(0,1.48,e<.22?De.lerp(.25,.72,n):De.lerp(.72,-1.22,s))}else if(r==="heavy3")wt.position.y=Math.sin(e*Math.PI)*.08,wt.rotation.y=e*Math.PI*2,et.rotation.set(0,.1,.02);else if(r==="launcher"){const n=e<.2?e/.2:1,i=e<.2?0:Math.min(1,(e-.2)/.45),s=1-Math.pow(1-i,3);wt.position.y=e<.2?0:Math.sin(i*Math.PI)*.2,wt.rotation.y=0,et.rotation.set(0,1.48,e<.2?De.lerp(.2,.68,n):De.lerp(.68,-1.24,s))}else r==="slam"&&(wt.position.y=e<.45?Math.sin(e/.45*Math.PI*.5)*2.1:Math.max(0,(1-(e-.45)/.35)*2.1),et.rotation.set(0,-1.55,e<.45?1.55:-1.15))}function vS(r,e){if(!(r==="slam"||r==="heavy1"?e>=.52&&e<=.85:e>=.2&&e<=.8))return;if((r==="slam"||r==="light4"||r==="heavy1"||r==="heavy3")&&!x.attackHitSet.has("_vfx")&&e>=(r==="heavy3"?.35:.58)){x.attackHitSet.add("_vfx");const s=new T(Math.sin(x.yaw),0,Math.cos(x.yaw)),o=r==="heavy3"?x.pos.clone():x.pos.clone().addScaledVector(s,2),a=r==="heavy3"?5.8:r==="heavy1"?4.8:r==="slam"?6.8:4.2;Mt.spawnShockwave(o,a,r==="heavy3"?14692914:14198359,.38),gt=Math.min(1,gt+(r==="heavy3"?.48:.35))}const n=new T(Math.sin(x.yaw),0,Math.cos(x.yaw)),i={light1:{range:4.3,arc:-.25,dmg:26,kb:5.5,launch:0,heavy:!1},light2:{range:4.4,arc:-.2,dmg:30,kb:6,launch:0,heavy:!1},light3:{range:4.7,arc:-1.1,dmg:34,kb:8.5,launch:2.2,heavy:!1},light4:{range:4.8,arc:-.1,dmg:46,kb:12,launch:3.5,heavy:!0},air_slash:{range:4.5,arc:-.3,dmg:32,kb:4.5,launch:3.8,heavy:!1},heavy1:{range:5,arc:-.15,dmg:52,kb:10.5,launch:2,heavy:!0},heavy2:{range:4.8,arc:-.15,dmg:56,kb:6,launch:7.2,heavy:!0},heavy3:{range:5.8,arc:-1.1,dmg:72,kb:14.5,launch:4.5,heavy:!0},launcher:{range:4.9,arc:-.15,dmg:38,kb:1.3,launch:13.8,heavy:!0},slam:{range:6.4,arc:-1.1,dmg:68,kb:14,launch:5.5,heavy:!0},feral:{range:3,arc:.1,dmg:22,kb:5,launch:0,heavy:!1}}[r];for(const s of Le){if(s.state==="dead"||x.attackHitSet.has(s))continue;const o=new T().subVectors(s.pos,x.pos),a=Math.hypot(o.x,o.z);a>i.range||i.arc>-1&&a>.6&&o.x/a*n.x+o.z/a*n.z<i.arc||(x.attackHitSet.add(s),$s(s,i.dmg,i.kb,i.launch,r,i.heavy))}x.attackHitSet.has("_props")||(x.attackHitSet.add("_props"),It.hitBreakablesInArc(x.pos,n,i.range+.35,i.arc,i.dmg,Th))}function Th(r){xe.playPropBreak(r.isClay?"clay":r.kind),Mt.burstPropBreak(new T(r.pos.x,.72,r.pos.z),r.isClay),gt=Math.min(1,gt+(r.kind==="stall"||r.kind==="cart"?.16:.08))}function yS(r){if(de.state!=="held"){if(de.group.rotation.y+=26*r,de.state==="outbound"){const e=31*r;de.pos.addScaledVector(de.dir,e),de.distTraveled+=e,It.hitBreakablesInRadius(de.pos,2.2,42,Th);for(const t of Le)t.state==="dead"||de.hitSet.has(t)||Math.hypot(t.pos.x-de.pos.x,t.pos.z-de.pos.z)<2.4&&(de.hitSet.add(t),$s(t,38,7,2.5,"sword_throw",!0));(de.distTraveled>=15.5||Math.hypot(de.pos.x,de.pos.z)>=Et-1.2)&&(de.state="hovering",de.hoverTimer=3,de.tickTimer=0)}else if(de.state==="hovering"){if(de.hoverTimer-=r,de.tickTimer-=r,de.tickTimer<=0){de.tickTimer=.24;for(const e of Le)e.state!=="dead"&&Math.hypot(e.pos.x-de.pos.x,e.pos.z-de.pos.z)<2.7&&$s(e,14,2.5,1.5,"sword_shred",!1)}de.hoverTimer<=0&&(de.state="returning",de.hitSet.clear(),xe.playThrow(!0))}else if(de.state==="returning"){const e=new T;et.getWorldPosition(e);const t=new T().subVectors(e,de.pos),n=t.length(),i=39*r;for(const s of Le)s.state==="dead"||de.hitSet.has(s)||Math.hypot(s.pos.x-de.pos.x,s.pos.z-de.pos.z)<2.6&&(de.hitSet.add(s),$s(s,48,10,4,"sword_recall",!0));n<=i+.85?(de.group.remove(Lt),Lt.position.set(0,0,0),Lt.rotation.set(0,0,0),et.add(Lt),de.state="held",oo.classList.add("hidden"),Jt&&Jt.triggerRecall(),xe.playCatch(),gt=Math.min(1,gt+.25)):(t.normalize(),de.pos.addScaledVector(t,i))}de.group.position.copy(de.pos)}}function MS(r){let e=null,t=0;for(let i=Le.length-1;i>=0;i--){const s=Le[i];if(s.state==="dead"){const u=s.phys&&s.phys.ragdoll;if(u&&!u.settled&&(u.useDeadClip&&s.mixer.update(r),MM(s,r,Et,ct),ct.enforceSeveredBones(s)),s.hitFlash>0){s.hitFlash-=r;for(const f of s.mats)f.emissive&&(f.emissive.setHex(0),f.emissiveIntensity=0)}continue}const o=Math.hypot(x.pos.x-s.pos.x,x.pos.z-s.pos.z);if(!s.aggroed&&o>36){s.root.visible&&(s.root.visible=!1),t++;continue}if(s.root.visible||(s.root.visible=!0),s.mixer.update(r),yM(s,r),ct.enforceSeveredBones(s),s.hitFlash>0){s.hitFlash-=r;const u=Math.max(0,Math.min(1,s.hitFlash/.085));for(const f of s.mats)f.emissive&&(f.emissive.setHex(6691346),f.emissiveIntensity=.55*u)}else if(s.state==="windup"){const u=.5+.5*Math.sin(Cn*24);for(const f of s.mats)f.emissive&&(f.emissive.setHex(10033176),f.emissiveIntensity=u);s.telegraphMesh.material.opacity=.9,s.telegraphMesh.lookAt(rn.position)}else if(_h(s)){const u=.25+.25*Math.sin(Cn*9);for(const f of s.mats)f.emissive&&(f.emissive.setHex(8917020),f.emissiveIntensity=u);s.telegraphMesh.material.opacity=0}else{for(const u of s.mats)u.emissive&&(u.emissive.setHex(0),u.emissiveIntensity=0);s.telegraphMesh.material.opacity=0}if(s.state==="executed"){t++,s.root.position.copy(s.pos);continue}t++,s.aggroed&&(s.archetype==="reaper_boss"||s.archetype==="reaper_elite"&&!e)&&(e=s,s.flameTick-=r,s.flameTick<=0&&(s.flameTick=.28,Mt.spawnRageFlame(s.pos.clone().add(new T((Math.random()-.5)*.7,.8,(Math.random()-.5)*.7))))),(s.pos.y>0||s.vel.y>0)&&(s.vel.y-=23*r,s.pos.y+=s.vel.y*r,s.pos.y<=0&&(s.pos.y=0,s.vel.y=0)),s.pos.x+=s.vel.x*r,s.pos.z+=s.vel.z*r,(s.pos.y>.25||s.vel.x*s.vel.x+s.vel.z*s.vel.z>28)&&It.hitBreakablesInRadius(s.pos,1.35,42,Th);const a=s.pos.y>.1?.35:.04;s.vel.x*=Math.pow(a,r),s.vel.z*=Math.pow(a,r);for(let u=i-1;u>=0;u--){const f=Le[u];if(f.state==="dead")continue;const g=s.pos.x-f.pos.x,_=s.pos.z-f.pos.z,m=g*g+_*_;if(m>1e-4&&m<2.1){const p=Math.sqrt(m),E=(1.45-p)*.5;s.pos.x+=g/p*E,s.pos.z+=_/p*E,f.pos.x-=g/p*E,f.pos.z-=_/p*E}}s.attackCooldown>0&&(s.attackCooldown-=r);const l=new T().subVectors(x.pos,s.pos),c=Math.hypot(l.x,l.z),h=c>.01?l.x/c:0,d=c>.01?l.z/c:1;if(!s.aggroed)if(c<22||s.hp<s.maxHp)s.aggroed=!0;else{s.yaw=$r(s.yaw,Math.atan2(h,d),Math.min(1,r*3)),vn(s,"Idle",!0),s.root.position.copy(s.pos),s.root.rotation.y=s.yaw;continue}if(s.state==="stagger")s.stateTimer-=r,s.stateTimer<=0&&s.pos.y<=.05&&(s.state="chase");else if(s.state==="chase"){s.yaw=$r(s.yaw,Math.atan2(h,d),Math.min(1,r*8)),s.laserBeam&&(s.laserBeam.material.opacity=0);const u=s.ranged?s.range*.78:s.range*.85;if(s.archetype==="sniper"&&c<8.5)s.pos.x-=h*s.speed*.9*r,s.pos.z-=d*s.speed*.9*r,vn(s,"Walk",!0);else if(c>u){const f=s.archetype==="ninja"||s.archetype.startsWith("reaper")||s.archetype==="cyber_hound"?.45:.2,g=h+-d*s.strafeDir*f,_=d+h*s.strafeDir*f,m=Math.hypot(g,_)||1;s.pos.x+=g/m*s.speed*r,s.pos.z+=_/m*s.speed*r,vn(s,"Run",!0)}else s.attackCooldown<=0&&(s.state="windup",s.stateTimer=s.windupDuration,s.strikeDealt=!1,xe.playGuardAlert()),vn(s,"Idle",!0)}else if(s.state==="windup"){if(s.yaw=$r(s.yaw,Math.atan2(h,d),Math.min(1,r*7)),s.stateTimer-=r,s.laserBeam){const u=Math.max(2,c);s.laserBeam.scale.set(1,1,u),s.laserBeam.material.opacity=.55+.4*Math.sin(Cn*32)}if(s.stateTimer<=0)if(s.state="strike",s.stateTimer=.28,s.laserBeam&&(s.laserBeam.material.opacity=0),s.ranged&&c<3&&(s.archetype==="guard_g11"||s.archetype==="guard_rocket")?vn(s,"Melee",!1,.1):vn(s,s.ranged?"Shoot":"Attack",!1,.1),s.ranged){const u=s.pos.clone().add(new T(h*.8,1.32,d*.8)),f=new T(h,-.02,d).normalize();fS(u,f,s.archetype==="guard_rocket",s.archetype==="sniper"),xe.playEnemyShot(s.archetype==="sniper"?"sniper":s.archetype==="guard_rocket"?"rocket":"g11"),s.strikeDealt=!0}else{const u=s.archetype==="cyber_hound"?19:s.archetype==="reaper_boss"?14:11;s.vel.x=h*u,s.vel.z=d*u;const f=s.pos.clone().add(new T(h*1.4,1.1,d*1.4));Mt.spawnSlashArc(s.archetype.startsWith("reaper")?"reaper":"ninja",f,s.yaw)}}else s.state==="strike"?(s.stateTimer-=r,!s.strikeDealt&&s.stateTimer<.16&&(s.strikeDealt=!0,c<s.range+.85&&Pc(s.dmg)),s.stateTimer<=0&&(s.state="recover",s.stateTimer=.45)):s.state==="recover"&&(s.stateTimer-=r,s.stateTimer<=0&&(s.state="chase",s.attackCooldown=s.ranged?s.archetype==="guard_rocket"?2.4:1.5:s.archetype==="reaper_boss"?.85:1.15));It.constrainPosition(s.pos,.85),s.root.position.copy(s.pos),s.root.rotation.y=s.yaw}let n=0;for(let i=Le.length-1;i>=0;i--){const s=Le[i];s.state==="dead"&&s.phys&&s.phys.ragdoll&&s.phys.ragdoll.settled&&(n++,n>8&&(Ba(s.root),Le.splice(i,1)))}FM.textContent=`${t} ${t===1?"HOSTILE":"HOSTILES"}`,e?(Gu.classList.remove("hidden"),OM.textContent="CODENAME: REAPER",kM.textContent=`${Math.ceil(e.hp)} / ${e.maxHp}`,zM.style.width=Math.max(0,e.hp/e.maxHp*100)+"%"):Gu.classList.add("hidden"),t===0&&Xe==="playing"&&(la+=r,la>=1.5&&(la=0,Gi==="campaign"?mt===4?Uc(!0):mt===1&&pi<2?(pi=2,Zs()):mt===1?ba(2):mt===2&&pi<2?(pi=2,Zs()):mt===2?ba(3):Uc(!0):(un++,x.hp=Math.min(x.maxHp,x.hp+18),Zs())))}function SS(r){if(ut)if(ut.state==="dead")ut=null;else{const d=ut.pos.x-x.pos.x,u=ut.pos.z-x.pos.z;Sn=$r(Sn,Math.atan2(-d,-u),1-Math.exp(-6.5*r))}const t=window.innerHeight<=500&&window.innerWidth>window.innerHeight?5.8:5.4,n=x.rageActive?t+.7:t,i=x.pos.clone().add(new T(0,1.15,0));ut&&i.lerp(ut.pos.clone().add(new T(0,1.25,0)),.28),wi.lerp(i,1-Math.exp(-11*r));const s=Math.cos(mi)*n;let o=new T(wi.x+Math.sin(Sn)*s,wi.y+Math.sin(mi)*n+1,wi.z+Math.cos(Sn)*s);if(x.exec&&x.exec.target){const d=x.pos.clone().lerp(x.exec.target.pos,.5).add(new T(0,1.05,0)),u=new T(-x.exec.dir.z,0,x.exec.dir.x);o=d.clone().addScaledVector(u,3.1).addScaledVector(x.exec.dir,-1.1).add(new T(0,.72,0)),wi.lerp(d,Math.min(1,r*16))}if(gt>0){gt=Math.max(0,gt-r*2.2);const d=gt*gt*.42;o.x+=(Math.random()-.5)*d,o.y+=(Math.random()-.5)*d,o.z+=(Math.random()-.5)*d}if(rn.position.lerp(o,1-Math.exp(-14*r)),rn.lookAt(wi),ut&&Xe==="playing"){const d=ut.pos.clone().add(new T(0,1.25*ut.scale,0)).project(rn);d.z<1?(Nr.classList.remove("hidden"),Nr.style.left=(d.x*.5+.5)*window.innerWidth+"px",Nr.style.top=(-d.y*.5+.5)*window.innerHeight+"px"):Nr.classList.add("hidden")}else Nr.classList.add("hidden");const a=Xe==="playing"?Fa():null,l=document.getElementById("btn-heavy"),c=document.getElementById("btn-light"),h=de.state==="held";if(a&&di&&fn){const d=a.pos.clone().add(new T(0,1.55*a.scale,0)).project(rn);if(d.z<1?(di.classList.remove("hidden"),di.style.left=(d.x*.5+.5)*window.innerWidth+"px",di.style.top=(-d.y*.5+.5)*window.innerHeight+"px",ku&&(ku.textContent=uo?h?"HEAVY":"SLASH":h?"F / RMB":"F / LMB"),zu&&(zu.textContent=h?"EXECUTE":"MAUL")):di.classList.add("hidden"),l){l.classList.toggle("exec-ready",h);const u=l.querySelector("span");u&&(u.textContent=h?"EXEC":"HEAVY")}if(c){c.classList.toggle("exec-ready",!h);const u=c.querySelector("span");u&&(u.textContent=h?"SLASH":"MAUL")}}else{if(di&&di.classList.add("hidden"),l){l.classList.remove("exec-ready");const d=l.querySelector("span");d&&(d.textContent="HEAVY")}if(c){c.classList.remove("exec-ready");const d=c.querySelector("span");d&&(d.textContent="SLASH")}}}function ES(r){const e=x.hp/x.maxHp*100;PM.style.width=e+"%",DM.style.width=e+"%",UM.textContent=`${Math.ceil(x.hp)} / ${x.maxHp}`,SM.style.opacity=e<45?String(Math.min(.85,(45-e)/45)):"0",NM.style.width=x.rage+"%";const t=document.getElementById("btn-rage");if(t&&t.classList.toggle("ready",x.rage>=100||x.rageActive),BM.textContent=Math.floor(x.rage)+"%",x.rageActive?(Bs.textContent="WOLF RAGE ACTIVE",Bs.classList.add("rage-ready")):x.rage>=100?(Bs.textContent="PRESS R // WOLF RAGE",Bs.classList.add("rage-ready")):(Bs.textContent="BLOODLUST // RAGE",Bs.classList.remove("rage-ready")),WM.textContent=us.toLocaleString(),Ks>0&&(Ks-=r,Ks<=0&&lr.classList.add("hidden")),Kr>0&&(Kr-=r,Kr<=0&&(Vn=0)),yn>0&&(yn=Math.max(0,yn-(Vn>0?28:85)*r)),yn>5||Vn>0){Vu.classList.remove("hidden");const n=gh(yn),i=js[n],s=n<js.length-1?js[n+1].threshold:1600;jr.textContent=i.letter,jr.className=`style-letter rank-${i.letter}`,HM.textContent=i.word,GM.style.width=Math.min(100,(yn-i.threshold)/(s-i.threshold)*100)+"%",VM.textContent=`${Vn} HITS`}else Vu.classList.add("hidden")}function $r(r,e,t){let n=(e-r+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),r+n*t}const Zu=new T,$u=new T;let Ta=performance.now(),Ws=new URLSearchParams(window.location.search).get("perf")==="1",Ji=null,Il=0,Jo=0,Nc=60,ca=16.6;function Ah(){return Ji||(Ji=document.createElement("div"),Ji.id="perf-readout",Ji.style.cssText="position:fixed;top:6px;left:6px;z-index:9999;padding:3px 7px;background:rgba(10,12,16,0.72);color:#9ef5a8;font:600 11px/1.3 monospace;border-radius:4px;pointer-events:none;display:none;",document.body.appendChild(Ji),Ji)}Ws&&(Ah().style.display="block");document.addEventListener("visibilitychange",()=>{document.hidden||(Ta=performance.now())});window.addEventListener("pageshow",()=>{Ta=performance.now()});function mp(r){requestAnimationFrame(mp);const e=Math.max(.1,r-Ta),t=Math.min(.05,e/1e3);if(Ta=r,Il++,Jo+=e,Jo>=400){if(ca=Jo/Il,Nc=1e3/ca,Ws){const i=Ah();i.style.display="block",i.textContent=`${Nc.toFixed(0)} FPS (${ca.toFixed(1)}ms) | DC:${Ct.info.render.calls} TRI:${(Ct.info.render.triangles/1e3).toFixed(1)}k`}Il=0,Jo=0}if(ao>0){ao-=t,Ct.render(zt,rn);return}xa>0?(xa-=t,$o=.25):$o=De.lerp($o,1,1-Math.exp(-10*t));const n=t*$o;if(Cn+=n,Xe==="paused"){Ct.render(zt,rn);return}if(It.update(n,Cn,Xe==="playing"?x.pos:null),ya&&ya.update(n),Jt&&Xe==="playing"){let i=0;const s=ut||Le.find(a=>a.state!=="dead"&&a.pos.distanceTo(x.pos)<10);if(s){for(i=Math.atan2(s.pos.x-x.pos.x,s.pos.z-x.pos.z)-x.yaw;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2}let o=0;x.dashTimer>0&&(o=x.dashDir.x*Math.cos(x.yaw)-x.dashDir.z*Math.sin(x.yaw)),Jt.apply({dt:n,elapsed:Cn,yaw:x.yaw,moveMag:Ic,isDashing:x.dashTimer>0,dashDirLocalX:o,attackType:x.attackType,attackT:x.attackType&&x.attackDuration>0?Math.min(1,x.attackTimer/x.attackDuration):0,execType:x.exec?x.exec.type:null,execT:x.exec?Math.min(1,x.exec.timer/x.exec.duration):0,lookTargetYawOffset:i,rageActive:x.rageActive,isAirborne:!x.grounded&&x.pos.y>.08,vy:x.vy,playIdleVariation:()=>{qn.dog_idle1&&Pn("IdleVar",!1,1,.25)}})}if(Xe==="playing")Pi.visible=!1,Di.visible=!1,Vs.intensity=7.2,Vs.position.set(x.pos.x+1.2,x.pos.y+3.4,x.pos.z+2.4),It.updateShadowFocus(x.pos),gS(n),yS(n),MS(n),pS(n),zn?(rn.position.copy(zn.pos),rn.lookAt(zn.look)):SS(t),ES(t),Lt&&(ph.getWorldPosition(Zu),mh.getWorldPosition($u),_a.update(Zu,$u,!!(x.attackType&&x.attackType!=="feral")||de.state!=="held",n));else{Pi.visible=!0,Di.visible=!0,Vs.intensity=3.5,Pi.intensity=28,Di.intensity=20,Oi==="title"&&Di.color.setHex(16718382),Kn.position.set(.85,0,5),Kn.rotation.y=-.58+Math.sin(Cn*.35)*.14,Lt&&de.state==="held"&&et.rotation.set(.06,.24,.08+Math.sin(Cn*1.4)*.03);const i=Math.sin(Cn*.42),s=Oi==="level_select"?new T(.4+i*1.1,2.35,9.2):new T(-.35+i*.45,1.38+Math.cos(Cn*.55)*.08,8.15),o=Oi==="level_select"?new T(.5,.65,5):new T(-.35,.88,5);rn.position.lerp(s,Math.min(1,t*4.5)),wi.lerp(o,Math.min(1,t*4.5)),rn.lookAt(wi),Pi.target.position.set(.85,.85,5),Vs.position.set(1.8,2.6,7.2)}ct.update(n,It.isLinear?0:Et),Mt.update(n),Ua.update(t,rn),Ct.render(zt,rn)}window.addEventListener("resize",()=>{rn.aspect=window.innerWidth/window.innerHeight,rn.updateProjectionMatrix(),Ct.setPixelRatio(Math.min(window.devicePixelRatio||1,dh()?1.5:2)),Ct.setSize(window.innerWidth,window.innerHeight)});window.__WOLF_DEBUG__={isReady:()=>Xe!=="loading",togglePerf:r=>(Ws=r!==void 0?!!r:!Ws,Ah().style.display=Ws?"block":"none",Ws),getPerfStats:()=>{let r=0,e=0,t=0;return zt.traverse(n=>{n.isPointLight&&n.visible&&n.intensity>0&&r++,n.isMesh&&n.visible&&(t++,n.castShadow&&e++)}),{fps:+Nc.toFixed(1),avgMs:+ca.toFixed(2),calls:Ct.info.render.calls,triangles:Ct.info.render.triangles,geometries:Ct.info.memory.geometries,textures:Ct.info.memory.textures,programs:Ct.info.programs?Ct.info.programs.length:0,pixelRatio:Ct.getPixelRatio(),pointLights:r,shadowCasters:e,visibleMeshes:t}},getBreakablesDebug:()=>It.getBreakablesDebug(),startCampaign:()=>jn("campaign"),startEndless:()=>jn("endless"),jumpArea:r=>{Xe!=="playing"&&jn("campaign"),ba(r),Ks=.01,lr.classList.add("hidden")},startBurningTown:()=>jn("campaign",4),openEndlessSelect:()=>Oa(),startEndlessOnArea:r=>jn("endless",r),getCurrentArea:()=>mt,getEndlessWave:()=>un,advanceEndlessWave:()=>{for(const r of Le)r.state="dead",Ba(r.root);return Le.length=0,un++,Zs(),{area:mt,wave:un,enemyCount:Le.length}},teleportPlayer:(r,e,t,n=Math.PI)=>{x.pos.set(r,e,t),x.vel.set(0,0,0),x.vy=0,x.grounded=e<=.01,x.yaw=n,Kn.position.copy(x.pos),Kn.rotation.y=x.yaw,Sn=Math.PI-n},getPlayerState:()=>({x:+x.pos.x.toFixed(2),y:+x.pos.y.toFixed(2),z:+x.pos.z.toFixed(2),vy:+x.vy.toFixed(2),grounded:x.grounded,attackType:x.attackType,heavyComboStep:x.heavyComboStep,launchHeld:x.launchHeld,launchFollowed:x.launchFollowed}),getAudioDebug:()=>xe.getDebugState(),triggerSlash:()=>fo(),triggerHeavy:()=>po(),triggerJump:()=>vh(),triggerLaunchPress:()=>yh(),triggerLaunchRelease:()=>Mh(),triggerDodge:()=>Sh(),triggerThrow:()=>dr(),triggerExecute:()=>hp(),setKey:(r,e)=>{On[r]=!!e},setHideDamageNumbers:r=>ep(r),getHideDamageNumbers:()=>Zn,setTextNotifications:r=>ip(r),getTextNotifications:()=>fn,spawnTestCallout:r=>Ii(x.pos.clone().add(new T(0,1.9,0)),r,"callout"),closePause:()=>wh(),getElapsed:()=>Cn,getFloatingTexts:()=>Array.from(ga.children).map(r=>r.textContent),getAnimDebug:()=>{const r=qn[ls],e=Jt&&(Jt.bones["frontFoot.L"]||Jt.bones.frontFootL),t=Jt&&Jt.bones.head,n=Jt&&Jt.bones.hips,i=new T;return e&&e.getWorldPosition(i),{clip:ls,loop:Ma,isRunning:r?r.isRunning():!1,time:r?+r.time.toFixed(4):0,timeScale:r?+r.timeScale.toFixed(3):0,attackType:x.attackType,execType:x.exec?x.exec.type:null,pos:x.pos.toArray().map(s=>+s.toFixed(3)),footLY:+i.y.toFixed(4),footLZ:+i.z.toFixed(4),headRotY:t?+t.rotation.y.toFixed(3):0,hipsRotX:n?+n.rotation.x.toFixed(3):0}},stageLowHpEnemy:(r,e=.2)=>{const t=Le.find(n=>n.state!=="dead"&&(!r||n.archetype===r))||Le.find(n=>n.state!=="dead");return t?(x.pos.set(0,0,5.5),x.yaw=Math.PI,t.pos.set(0,0,2.8),t.yaw=0,t.root.position.copy(t.pos),t.root.rotation.y=t.yaw,t.state="chase",t.attackCooldown=4,t.hp=Math.max(1,Math.round(t.maxHp*e)),{arch:t.archetype,hp:t.hp,maxHp:t.maxHp,executable:_h(t)}):!1},stageLaunchTest:()=>{const r=Le.find(e=>e.state!=="dead"&&e.archetype==="ninja")||Le.find(e=>e.state!=="dead");if(!r)return!1;x.pos.set(0,0,5.6),x.vy=0,x.grounded=!0,x.yaw=Math.PI,Kn.position.copy(x.pos),Kn.rotation.y=x.yaw;for(const e of Le)e===r||e.state==="dead"||Math.abs(e.pos.z-4)<12&&(e.pos.z=-18,e.root.position.copy(e.pos));return r.pos.set(0,0,3.3),r.vel.set(0,0,0),r.yaw=0,r.root.position.copy(r.pos),r.hp=r.maxHp,r.state="chase",r.attackCooldown=5,ut=r,!0},getRagdollInfo:()=>Le.map(r=>({arch:r.archetype,state:r.state,y:+r.pos.y.toFixed(3),rotX:+r.model.rotation.x.toFixed(3),rotZ:+r.model.rotation.z.toFixed(3),hitEnergy:r.phys?+r.phys.hitEnergy.toFixed(3):0,airPitch:r.phys?+r.phys.airPitch.toFixed(3):0,settled:r.phys&&r.phys.ragdoll?r.phys.ragdoll.settled:!1})),openLevelSelect:()=>ka(),openMainMenu:()=>ur(),openPause:()=>bh(),openBriefing:()=>Eh("title"),showTouchHud:()=>{Hi.classList.remove("hidden")},hideTouchHud:()=>{Hi.classList.add("hidden")},getState:()=>({gameMode:Xe,wolfAnims:Object.keys(qn),wolfCurAnim:ls,hasSword:!!Lt,enemyCount:Le.length,deadCount:Le.filter(r=>r.state==="dead").length,severedParts:ct.severedParts.length,groundBlood:ct.groundDecals.length,screenSplats:ct.screenSplats.length,enemiesInfo:Le.slice(0,6).map(r=>({arch:r.archetype,state:r.state,curAnim:r.curAnim,clips:Object.keys(r.actions),severed:Array.from(r.severedSet||[])}))}),stageCloseCombat:r=>{const e=Le.find(t=>t.state!=="dead"&&(!r||t.archetype===r))||Le[0];e&&(x.pos.set(0,0,5.5),x.yaw=Math.PI,e.pos.set(.35,0,3),e.yaw=0,e.root.position.copy(e.pos),e.root.rotation.y=e.yaw,e.state="chase",vn(e,e.ranged?"Shoot":"Attack",!0),zn={pos:new T(2.3,1.55,6.2),look:new T(.15,.95,4.1)})},resetCam:()=>{zn=null},demoDismemberment:()=>{const r=Le.filter(e=>e.state!=="dead");x.pos.set(0,0,6),x.yaw=Math.PI;for(let e=0;e<Math.min(2,r.length);e++){const t=r[e];t.pos.set(e===0?-1.1:1.1,0,3.6),t.root.position.copy(t.pos),$s(t,999,4.5,3.2,"heavy_finish",!0)}ct.addScreenBlood(1.2,!0),ct.addScreenBlood(1,!0)},goreInfo:()=>{const r=new mn;return{parts:ct.severedParts.map(e=>{e.mesh.updateMatrixWorld(!0),r.setFromObject(e.mesh);const t=r.getSize(new T);return{real:e.realPiece,settled:e.settled,pos:e.pos.toArray().map(n=>+n.toFixed(2)),minY:+r.min.y.toFixed(3),size:t.toArray().map(n=>+n.toFixed(2)),kids:e.mesh.children.length}}),dead:Le.filter(e=>e.state==="dead").map(e=>{e.root.updateMatrixWorld(!0),r.setFromObject(e.root);const t=r.getSize(new T);return{arch:e.archetype,anim:e.curAnim,minY:+r.min.y.toFixed(2),size:t.toArray().map(n=>+n.toFixed(2)),pos:e.pos.toArray().map(n=>+n.toFixed(2))}})}},closeGoreCam:()=>{const r=Le.filter(t=>t.state==="dead"),e=new T;r.forEach(t=>e.add(t.pos)),r.length&&e.divideScalar(r.length),zn={pos:new T(e.x+.6,2.3,e.z+4.6),look:new T(e.x,.2,e.z-.3)}},camAt:(r,e,t,n,i,s)=>{zn={pos:new T(r,e,t),look:new T(n,i,s)}},frameGoreScene:()=>{zn={pos:new T(.2,2.55,8.1),look:new T(0,.35,2.8)}}};oS();requestAnimationFrame(mp);
