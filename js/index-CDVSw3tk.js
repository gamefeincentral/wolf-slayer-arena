(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _l="172",Wf=0,dh=1,Xf=2,Su=1,wu=2,hi=3,Jn=0,$t=1,Pt=2,Ii=0,es=1,Kn=2,uh=3,fh=4,qf=5,Zi=100,Yf=101,jf=102,Kf=103,Zf=104,$f=200,Jf=201,Qf=202,ep=203,xc=204,vc=205,tp=206,np=207,ip=208,sp=209,rp=210,op=211,ap=212,cp=213,lp=214,yc=0,Mc=1,Sc=2,Ws=3,wc=4,Ec=5,bc=6,Tc=7,Eu=0,hp=1,dp=2,Pi=0,up=1,fp=2,pp=3,bu=4,mp=5,gp=6,_p=7,ph="attached",xp="detached",Tu=300,Xs=301,qs=302,Ac=303,Rc=304,_a=306,Ni=1e3,Ri=1001,ea=1002,on=1003,Au=1004,Lr=1005,yn=1006,Wo=1007,fi=1008,xi=1009,Ru=1010,Cu=1011,Wr=1012,xl=1013,rs=1014,zn=1015,to=1016,vl=1017,yl=1018,Ys=1020,Lu=35902,Iu=1021,Pu=1022,Cn=1023,Du=1024,Uu=1025,Bs=1026,js=1027,Ml=1028,Sl=1029,Nu=1030,wl=1031,El=1033,Xo=33776,qo=33777,Yo=33778,jo=33779,Cc=35840,Lc=35841,Ic=35842,Pc=35843,Dc=36196,Uc=37492,Nc=37496,Fc=37808,Bc=37809,Oc=37810,kc=37811,zc=37812,Hc=37813,Gc=37814,Vc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,jc=37820,Kc=37821,Ko=36492,Zc=36494,$c=36495,Fu=36283,Jc=36284,Qc=36285,el=36286,bl=2200,Xr=2201,vp=2202,qr=2300,Yr=2301,Ca=2302,Is=2400,Ps=2401,ta=2402,Tl=2500,yp=2501,Mp=0,Bu=1,tl=2,Sp=3200,wp=3201,Ou=0,Ep=1,Ai="",Ct="srgb",cn="srgb-linear",na="linear",gt="srgb",hs=7680,mh=519,bp=512,Tp=513,Ap=514,ku=515,Rp=516,Cp=517,Lp=518,Ip=519,nl=35044,gh="300 es",pi=2e3,ia=2001;class as{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _h=1234567;const Ur=Math.PI/180,Ks=180/Math.PI;function Vn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[s&255]+jt[s>>8&255]+jt[s>>16&255]+jt[s>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function Al(s,e){return(s%e+e)%e}function Pp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Dp(s,e,t){return s!==e?(t-s)/(e-s):0}function Nr(s,e,t){return(1-t)*s+t*e}function Up(s,e,t,n){return Nr(s,e,1-Math.exp(-t*n))}function Np(s,e=1){return e-Math.abs(Al(s,e*2)-e)}function Fp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Bp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Op(s,e){return s+Math.floor(Math.random()*(e-s+1))}function kp(s,e){return s+Math.random()*(e-s)}function zp(s){return s*(.5-Math.random())}function Hp(s){s!==void 0&&(_h=s);let e=_h+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gp(s){return s*Ur}function Vp(s){return s*Ks}function Wp(s){return(s&s-1)===0&&s!==0}function Xp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function qp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Yp(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*d,c*u,a*l);break;case"YZY":s.set(c*u,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*u,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function On(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Fe={DEG2RAD:Ur,RAD2DEG:Ks,generateUUID:Vn,clamp:Ye,euclideanModulo:Al,mapLinear:Pp,inverseLerp:Dp,lerp:Nr,damp:Up,pingpong:Np,smoothstep:Fp,smootherstep:Bp,randInt:Op,randFloat:kp,randFloatSpread:zp,seededRandom:Hp,degToRad:Gp,radToDeg:Vp,isPowerOfTwo:Wp,ceilPowerOfTwo:Xp,floorPowerOfTwo:qp,setQuaternionFromProperEuler:Yp,normalize:pt,denormalize:On};class De{constructor(e=0,t=0){De.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ze{constructor(e,t,n,i,r,o,a,c,l){ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],b=i[1],E=i[4],v=i[7],L=i[2],R=i[5],C=i[8];return r[0]=o*_+a*b+c*L,r[3]=o*m+a*E+c*R,r[6]=o*p+a*v+c*C,r[1]=l*_+h*b+d*L,r[4]=l*m+h*E+d*R,r[7]=l*p+h*v+d*C,r[2]=u*_+f*b+g*L,r[5]=u*m+f*E+g*R,r[8]=u*p+f*v+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=t*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(i*l-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=u*_,e[4]=(h*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(La.makeScale(e,t)),this}rotate(e){return this.premultiply(La.makeRotation(-e)),this}translate(e,t){return this.premultiply(La.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const La=new ze;function zu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function jr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function jp(){const s=jr("canvas");return s.style.display="block",s}const xh={};function Ls(s){s in xh||(xh[s]=!0,console.warn(s))}function Kp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Zp(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $p(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const vh=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){const s={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(i.r=Os(i.r),i.g=Os(i.g),i.b=Os(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ai?na:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[cn]:{primaries:e,whitePoint:n,transfer:na,toXYZ:vh,fromXYZ:yh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:vh,fromXYZ:yh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),s}const Je=Jp();function _i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ds;class Qp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ds===void 0&&(ds=jr("canvas")),ds.width=e.width,ds.height=e.height;const n=ds.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ds}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=jr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let em=0;class Hu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Vn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ia(i[o].image)):r.push(Ia(i[o]))}else r=Ia(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ia(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Qp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tm=0;class kt extends as{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=Ri,i=Ri,r=yn,o=fi,a=Cn,c=xi,l=kt.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Vn(),this.name="",this.source=new Hu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ni:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ni:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Tu;kt.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,n=0,i=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,v=(f+1)/2,L=(p+1)/2,R=(h+u)/4,C=(d+_)/4,I=(g+m)/4;return E>v&&E>L?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=R/n,r=C/n):v>L?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=R/i,r=I/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=C/r,i=I/r),this.set(n,i,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-_)/b,this.z=(u-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nm extends as{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new kt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Hu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class os extends nm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Gu extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class im extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==u||l!==f||h!==g){let m=1-a;const p=c*u+l*f+h*g+d*_,b=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const L=Math.sqrt(E),R=Math.atan2(L,p*b);m=Math.sin(m*R)/L,a=Math.sin(a*R)/L}const v=a*b;if(c=c*m+u*v,l=l*m+f*v,h=h*m+g*v,d=d*m+_*v,m===1-a){const L=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=L,l*=L,h*=L,d*=L}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-a*f,e[t+2]=l*g+h*f+a*u-c*d,e[t+3]=h*g-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),u=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(e=0,t=0,n=0){T.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pa.copy(this).projectOnVector(e),this.sub(Pa)}reflect(e){return this.sub(Pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pa=new T,Mh=new qt;class pn{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),ho.subVectors(this.max,fr),us.subVectors(e.a,fr),fs.subVectors(e.b,fr),ps.subVectors(e.c,fr),vi.subVectors(fs,us),yi.subVectors(ps,fs),Hi.subVectors(us,ps);let t=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Hi.z,Hi.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Hi.z,0,-Hi.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Hi.y,Hi.x,0];return!Da(t,us,fs,ps,ho)||(t=[1,0,0,0,1,0,0,0,1],!Da(t,us,fs,ps,ho))?!1:(uo.crossVectors(vi,yi),t=[uo.x,uo.y,uo.z],Da(t,us,fs,ps,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ii=[new T,new T,new T,new T,new T,new T,new T,new T],Un=new T,lo=new pn,us=new T,fs=new T,ps=new T,vi=new T,yi=new T,Hi=new T,fr=new T,ho=new T,uo=new T,Gi=new T;function Da(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Gi.fromArray(s,r);const a=i.x*Math.abs(Gi.x)+i.y*Math.abs(Gi.y)+i.z*Math.abs(Gi.z),c=e.dot(Gi),l=t.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const sm=new pn,pr=new T,Ua=new T;class Qn{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):sm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);const t=pr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(pr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(Ua)),this.expandByPoint(pr.copy(e.center).sub(Ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const si=new T,Na=new T,fo=new T,Mi=new T,Fa=new T,po=new T,Ba=new T;class xa{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Na.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(Na);const r=e.distanceTo(t)*.5,o=-this.direction.dot(fo),a=Mi.dot(this.direction),c=-Mi.dot(fo),l=Mi.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Na).addScaledVector(fo,u),f}intersectSphere(e,t){si.subVectors(e.center,this.origin);const n=si.dot(this.direction),i=si.dot(si)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,i,r){Fa.subVectors(t,e),po.subVectors(n,e),Ba.crossVectors(Fa,po);let o=this.direction.dot(Ba),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,e);const c=a*this.direction.dot(po.crossVectors(Mi,po));if(c<0)return null;const l=a*this.direction.dot(Fa.cross(Mi));if(l<0||c+l>o)return null;const h=-a*Mi.dot(Ba);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class He{constructor(e,t,n,i,r,o,a,c,l,h,d,u,f,g,_,m){He.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,d,u,f,g,_,m)}set(e,t,n,i,r,o,a,c,l,h,d,u,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new He().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/ms.setFromMatrixColumn(e,0).length(),r=1/ms.setFromMatrixColumn(e,1).length(),o=1/ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=o*h,f=o*d,g=a*h,_=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-_*l,t[9]=-a*c,t[2]=_-u*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const u=c*h,f=c*d,g=l*h,_=l*d;t[0]=u+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+u*a,t[10]=o*c}else if(e.order==="ZXY"){const u=c*h,f=c*d,g=l*h,_=l*d;t[0]=u-_*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const u=o*h,f=o*d,g=a*h,_=a*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-_*d}else if(e.order==="XZY"){const u=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+_,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rm,e,om)}lookAt(e,t,n){const i=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Si.crossVectors(n,gn),Si.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Si.crossVectors(n,gn)),Si.normalize(),mo.crossVectors(gn,Si),i[0]=Si.x,i[4]=mo.x,i[8]=gn.x,i[1]=Si.y,i[5]=mo.y,i[9]=gn.y,i[2]=Si.z,i[6]=mo.z,i[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],E=n[7],v=n[11],L=n[15],R=i[0],C=i[4],I=i[8],S=i[12],y=i[1],P=i[5],z=i[9],O=i[13],J=i[2],$=i[6],Y=i[10],Q=i[14],W=i[3],B=i[7],q=i[11],ee=i[15];return r[0]=o*R+a*y+c*J+l*W,r[4]=o*C+a*P+c*$+l*B,r[8]=o*I+a*z+c*Y+l*q,r[12]=o*S+a*O+c*Q+l*ee,r[1]=h*R+d*y+u*J+f*W,r[5]=h*C+d*P+u*$+f*B,r[9]=h*I+d*z+u*Y+f*q,r[13]=h*S+d*O+u*Q+f*ee,r[2]=g*R+_*y+m*J+p*W,r[6]=g*C+_*P+m*$+p*B,r[10]=g*I+_*z+m*Y+p*q,r[14]=g*S+_*O+m*Q+p*ee,r[3]=b*R+E*y+v*J+L*W,r[7]=b*C+E*P+v*$+L*B,r[11]=b*I+E*z+v*Y+L*q,r[15]=b*S+E*O+v*Q+L*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*d-i*l*d-r*a*u+n*l*u+i*a*f-n*c*f)+_*(+t*c*f-t*l*u+r*o*u-i*o*f+i*l*h-r*c*h)+m*(+t*l*d-t*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*d+t*a*u+i*o*d-n*o*u+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],b=d*m*l-_*u*l+_*c*f-a*m*f-d*c*p+a*u*p,E=g*u*l-h*m*l-g*c*f+o*m*f+h*c*p-o*u*p,v=h*_*l-g*d*l+g*a*f-o*_*f-h*a*p+o*d*p,L=g*d*c-h*_*c-g*a*u+o*_*u+h*a*m-o*d*m,R=t*b+n*E+i*v+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return e[0]=b*C,e[1]=(_*u*r-d*m*r-_*i*f+n*m*f+d*i*p-n*u*p)*C,e[2]=(a*m*r-_*c*r+_*i*l-n*m*l-a*i*p+n*c*p)*C,e[3]=(d*c*r-a*u*r-d*i*l+n*u*l+a*i*f-n*c*f)*C,e[4]=E*C,e[5]=(h*m*r-g*u*r+g*i*f-t*m*f-h*i*p+t*u*p)*C,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*C,e[7]=(o*u*r-h*c*r+h*i*l-t*u*l-o*i*f+t*c*f)*C,e[8]=v*C,e[9]=(g*d*r-h*_*r-g*n*f+t*_*f+h*n*p-t*d*p)*C,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*C,e[11]=(h*a*r-o*d*r-h*n*l+t*d*l+o*n*f-t*a*f)*C,e[12]=L*C,e[13]=(h*_*i-g*d*i+g*n*u-t*_*u-h*n*m+t*d*m)*C,e[14]=(g*a*i-o*_*i-g*n*c+t*_*c+o*n*m-t*a*m)*C,e[15]=(o*d*i-h*a*i+h*n*c-t*d*c-o*n*u+t*a*u)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,_=o*h,m=o*d,p=a*d,b=c*l,E=c*h,v=c*d,L=n.x,R=n.y,C=n.z;return i[0]=(1-(_+p))*L,i[1]=(f+v)*L,i[2]=(g-E)*L,i[3]=0,i[4]=(f-v)*R,i[5]=(1-(u+p))*R,i[6]=(m+b)*R,i[7]=0,i[8]=(g+E)*C,i[9]=(m-b)*C,i[10]=(1-(u+_))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=ms.set(i[0],i[1],i[2]).length();const o=ms.set(i[4],i[5],i[6]).length(),a=ms.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Nn.copy(this);const l=1/r,h=1/o,d=1/a;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,t.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=pi){const c=this.elements,l=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i);let f,g;if(a===pi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ia)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=pi){const c=this.elements,l=1/(t-e),h=1/(n-i),d=1/(o-r),u=(t+e)*l,f=(n+i)*h;let g,_;if(a===pi)g=(o+r)*d,_=-2*d;else if(a===ia)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ms=new T,Nn=new He,rm=new T(0,0,0),om=new T(1,1,1),Si=new T,mo=new T,gn=new T,Sh=new He,wh=new qt;class In{constructor(e=0,t=0,n=0,i=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wh.setFromEuler(this),this.setFromQuaternion(wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Vu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let am=0;const Eh=new T,gs=new qt,ri=new He,go=new T,mr=new T,cm=new T,lm=new qt,bh=new T(1,0,0),Th=new T(0,1,0),Ah=new T(0,0,1),Rh={type:"added"},hm={type:"removed"},_s={type:"childadded",child:null},Oa={type:"childremoved",child:null};class vt extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new T,t=new In,n=new qt,i=new T(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new ze}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(bh,e)}rotateY(e){return this.rotateOnAxis(Th,e)}rotateZ(e){return this.rotateOnAxis(Ah,e)}translateOnAxis(e,t){return Eh.copy(e).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bh,e)}translateY(e){return this.translateOnAxis(Th,e)}translateZ(e){return this.translateOnAxis(Ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?go.copy(e):go.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(mr,go,this.up):ri.lookAt(go,mr,this.up),this.quaternion.setFromRotationMatrix(ri),i&&(ri.extractRotation(i.matrixWorld),gs.setFromRotationMatrix(ri),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rh),_s.child=e,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hm),Oa.child=e,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rh),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}vt.DEFAULT_UP=new T(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new T,oi=new T,ka=new T,ai=new T,xs=new T,vs=new T,Ch=new T,za=new T,Ha=new T,Ga=new T,Va=new ot,Wa=new ot,Xa=new ot;class Rn{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fn.subVectors(e,t),i.cross(Fn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Fn.subVectors(i,t),oi.subVectors(n,t),ka.subVectors(e,t);const o=Fn.dot(Fn),a=Fn.dot(oi),c=Fn.dot(ka),l=oi.dot(oi),h=oi.dot(ka),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ai.x),c.addScaledVector(o,ai.y),c.addScaledVector(a,ai.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Va.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),Va.fromBufferAttribute(e,t),Wa.fromBufferAttribute(e,n),Xa.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Va,r.x),o.addScaledVector(Wa,r.y),o.addScaledVector(Xa,r.z),o}static isFrontFacing(e,t,n,i){return Fn.subVectors(n,t),oi.subVectors(e,t),Fn.cross(oi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Fn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Rn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;xs.subVectors(i,n),vs.subVectors(r,n),za.subVectors(e,n);const c=xs.dot(za),l=vs.dot(za);if(c<=0&&l<=0)return t.copy(n);Ha.subVectors(e,i);const h=xs.dot(Ha),d=vs.dot(Ha);if(h>=0&&d<=h)return t.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(xs,o);Ga.subVectors(e,r);const f=xs.dot(Ga),g=vs.dot(Ga);if(g>=0&&f<=g)return t.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(vs,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Ch.subVectors(r,i),a=(d-h)/(d-h+(f-g)),t.copy(i).addScaledVector(Ch,a);const p=1/(m+_+u);return o=_*p,a=u*p,t.copy(n).addScaledVector(xs,o).addScaledVector(vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},_o={h:0,s:0,l:0};function qa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=Al(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=qa(o,r,e+1/3),this.g=qa(o,r,e),this.b=qa(o,r,e-1/3)}return Je.toWorkingColorSpace(this,i),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){const n=Wu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return Je.fromWorkingColorSpace(Kt.copy(this),e),Math.round(Ye(Kt.r*255,0,255))*65536+Math.round(Ye(Kt.g*255,0,255))*256+Math.round(Ye(Kt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(Kt.copy(this),t);const n=Kt.r,i=Kt.g,r=Kt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Ct){Je.fromWorkingColorSpace(Kt.copy(this),e);const t=Kt.r,n=Kt.g,i=Kt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(_o);const n=Nr(wi.h,_o.h,t),i=Nr(wi.s,_o.s,t),r=Nr(wi.l,_o.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new Le;Le.NAMES=Wu;let dm=0;class Wn extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=es,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=vc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xc&&(n.blendSrc=this.blendSrc),this.blendDst!==vc&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class wt extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bt=new T,xo=new De;class zt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nl&&(e.usage=this.usage),e}}class Xu extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class qu extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let um=0;const En=new He,Ya=new vt,ys=new T,_n=new pn,gr=new pn,Vt=new T;class Nt extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zu(e)?qu:Xu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return Ya.lookAt(e),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(_n.min,gr.min),_n.expandByPoint(Vt),Vt.addVectors(_n.max,gr.max),_n.expandByPoint(Vt)):(_n.expandByPoint(gr.min),_n.expandByPoint(gr.max))}_n.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Vt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Vt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Vt.fromBufferAttribute(a,l),c&&(ys.fromBufferAttribute(e,l),Vt.add(ys)),i=Math.max(i,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new T,c[I]=new T;const l=new T,h=new T,d=new T,u=new De,f=new De,g=new De,_=new T,m=new T;function p(I,S,y){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(_),a[S].add(_),a[y].add(_),c[I].add(m),c[S].add(m),c[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,S=b.length;I<S;++I){const y=b[I],P=y.start,z=y.count;for(let O=P,J=P+z;O<J;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const E=new T,v=new T,L=new T,R=new T;function C(I){L.fromBufferAttribute(i,I),R.copy(L);const S=a[I];E.copy(S),E.sub(L.multiplyScalar(L.dot(S))).normalize(),v.crossVectors(R,S);const P=v.dot(c[I])<0?-1:1;o.setXYZW(I,E.x,E.y,E.z,P)}for(let I=0,S=b.length;I<S;++I){const y=b[I],P=y.start,z=y.count;for(let O=P,J=P+z;O<J;O+=3)C(e.getX(O+0)),C(e.getX(O+1)),C(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new T,r=new T,o=new T,a=new T,c=new T,l=new T,h=new T,d=new T;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new zt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lh=new He,Vi=new xa,vo=new Qn,Ih=new T,yo=new T,Mo=new T,So=new T,ja=new T,wo=new T,Ph=new T,Eo=new T;class X extends vt{constructor(e=new Nt,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(ja.fromBufferAttribute(d,e),o?wo.addScaledVector(ja,h):wo.addScaledVector(ja.sub(t),h))}t.add(wo)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),Vi.copy(e.ray).recast(e.near),!(vo.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(vo,Ih)===null||Vi.origin.distanceToSquared(Ih)>(e.far-e.near)**2))&&(Lh.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,L=E;v<L;v+=3){const R=a.getX(v),C=a.getX(v+1),I=a.getX(v+2);i=bo(this,p,e,n,l,h,d,R,C,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=a.getX(m),E=a.getX(m+1),v=a.getX(m+2);i=bo(this,o,e,n,l,h,d,b,E,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,L=E;v<L;v+=3){const R=v,C=v+1,I=v+2;i=bo(this,p,e,n,l,h,d,R,C,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=m,E=m+1,v=m+2;i=bo(this,o,e,n,l,h,d,b,E,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function fm(s,e,t,n,i,r,o,a){let c;if(e.side===$t?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Jn,a),c===null)return null;Eo.copy(a),Eo.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Eo);return l<t.near||l>t.far?null:{distance:l,point:Eo.clone(),object:s}}function bo(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,yo),s.getVertexPosition(c,Mo),s.getVertexPosition(l,So);const h=fm(s,e,t,n,yo,Mo,So,Ph);if(h){const d=new T;Rn.getBarycoord(Ph,yo,Mo,So,d),i&&(h.uv=Rn.getInterpolatedAttribute(i,a,c,l,d,new De)),r&&(h.uv1=Rn.getInterpolatedAttribute(r,a,c,l,d,new De)),o&&(h.normal=Rn.getInterpolatedAttribute(o,a,c,l,d,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new T,materialIndex:0};Rn.getNormal(yo,Mo,So,u.normal),h.face=u,h.barycoord=d}return h}class _e extends Nt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(d,2));function g(_,m,p,b,E,v,L,R,C,I,S){const y=v/C,P=L/I,z=v/2,O=L/2,J=R/2,$=C+1,Y=I+1;let Q=0,W=0;const B=new T;for(let q=0;q<Y;q++){const ee=q*P-O;for(let ce=0;ce<$;ce++){const he=ce*y-z;B[_]=he*b,B[m]=ee*E,B[p]=J,l.push(B.x,B.y,B.z),B[_]=0,B[m]=0,B[p]=R>0?1:-1,h.push(B.x,B.y,B.z),d.push(ce/C),d.push(1-q/I),Q+=1}}for(let q=0;q<I;q++)for(let ee=0;ee<C;ee++){const ce=u+ee+$*q,he=u+ee+$*(q+1),G=u+(ee+1)+$*(q+1),K=u+(ee+1)+$*q;c.push(ce,he,K),c.push(he,G,K),W+=6}a.addGroup(f,W,S),f+=W,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _e(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function nn(s){const e={};for(let t=0;t<s.length;t++){const n=Zs(s[t]);for(const i in n)e[i]=n[i]}return e}function pm(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Yu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const mm={clone:Zs,merge:nn};var gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fi extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ju extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new T,Dh=new De,Uh=new De;class rn extends ju{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,Dh,Uh),t.subVectors(Uh,Dh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ms=-90,Ss=1;class xm extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new rn(Ms,Ss,e,t);i.layers=this.layers,this.add(i);const r=new rn(Ms,Ss,e,t);r.layers=this.layers,this.add(r);const o=new rn(Ms,Ss,e,t);o.layers=this.layers,this.add(o);const a=new rn(Ms,Ss,e,t);a.layers=this.layers,this.add(a);const c=new rn(Ms,Ss,e,t);c.layers=this.layers,this.add(c);const l=new rn(Ms,Ss,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ku extends kt{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Xs,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vm extends os{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ku(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _e(5,5,5),r=new Fi({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Ii});r.uniforms.tEquirect.value=t;const o=new X(i,r),a=t.minFilter;return t.minFilter===fi&&(t.minFilter=yn),new xm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class Ds{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new Ds(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ym extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Zu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nl,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new T;class Kr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Kr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fr extends Wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ws;const _r=new T,Es=new T,bs=new T,Ts=new De,xr=new De,$u=new He,To=new T,vr=new T,Ao=new T,Nh=new De,Ka=new De,Fh=new De;class Zo extends vt{constructor(e=new Fr){if(super(),this.isSprite=!0,this.type="Sprite",ws===void 0){ws=new Nt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zu(t,5);ws.setIndex([0,1,2,0,2,3]),ws.setAttribute("position",new Kr(n,3,0,!1)),ws.setAttribute("uv",new Kr(n,2,3,!1))}this.geometry=ws,this.material=e,this.center=new De(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),$u.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-bs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Ro(To.set(-.5,-.5,0),bs,o,Es,i,r),Ro(vr.set(.5,-.5,0),bs,o,Es,i,r),Ro(Ao.set(.5,.5,0),bs,o,Es,i,r),Nh.set(0,0),Ka.set(1,0),Fh.set(1,1);let a=e.ray.intersectTriangle(To,vr,Ao,!1,_r);if(a===null&&(Ro(vr.set(-.5,.5,0),bs,o,Es,i,r),Ka.set(0,1),a=e.ray.intersectTriangle(To,Ao,vr,!1,_r),a===null))return;const c=e.ray.origin.distanceTo(_r);c<e.near||c>e.far||t.push({distance:c,point:_r.clone(),uv:Rn.getInterpolation(_r,To,vr,Ao,Nh,Ka,Fh,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ro(s,e,t,n,i,r){Ts.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(xr.x=r*Ts.x-i*Ts.y,xr.y=i*Ts.x+r*Ts.y):xr.copy(Ts),s.copy(e),s.x+=xr.x,s.y+=xr.y,s.applyMatrix4($u)}const Bh=new T,Oh=new ot,kh=new ot,Mm=new T,zh=new He,Co=new T,Za=new Qn,Hh=new He,$a=new xa;class Sm extends X{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ph,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Co),this.boundingBox.expandByPoint(Co)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Co),this.boundingSphere.expandByPoint(Co)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(i),e.ray.intersectsSphere(Za)!==!1&&(Hh.copy(i).invert(),$a.copy(e.ray).applyMatrix4(Hh),!(this.boundingBox!==null&&$a.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,$a)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Oh.fromBufferAttribute(i.attributes.skinIndex,e),kh.fromBufferAttribute(i.attributes.skinWeight,e),Bh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=kh.getComponent(r);if(o!==0){const a=Oh.getComponent(r);zh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Mm.copy(Bh).applyMatrix4(zh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Ju extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Qu extends kt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=on,h=on,d,u){super(null,o,a,c,l,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Gh=new He,wm=new He;class Rl{constructor(e=[],t=[]){this.uuid=Vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:wm;Gh.multiplyMatrices(a,t[r]),Gh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Rl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Qu(t,e,e,Cn,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ju),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class il extends zt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const As=new He,Vh=new He,Lo=[],Wh=new pn,Em=new He,yr=new X,Mr=new Qn;class bm extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Em)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),Wh.copy(e.boundingBox).applyMatrix4(As),this.boundingBox.union(Wh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),Mr.copy(e.boundingSphere).applyMatrix4(As),this.boundingSphere.union(Mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),e.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,As),Vh.multiplyMatrices(n,As),yr.matrixWorld=Vh,yr.raycast(e,Lo);for(let o=0,a=Lo.length;o<a;o++){const c=Lo[o];c.instanceId=r,c.object=this,t.push(c)}Lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qu(new Float32Array(i*this.count),i,this.count,Ml,zn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Ja=new T,Tm=new T,Am=new ze;class ji{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Ja.subVectors(n,t).cross(Tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ja),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Am.getNormalMatrix(e),i=this.coplanarPoint(Ja).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new Qn,Io=new T;class Cl{constructor(e=new ji,t=new ji,n=new ji,i=new ji,r=new ji,o=new ji){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],b=i[13],E=i[14],v=i[15];if(n[0].setComponents(c-r,u-l,m-f,v-p).normalize(),n[1].setComponents(c+r,u+l,m+f,v+p).normalize(),n[2].setComponents(c+o,u+h,m+g,v+b).normalize(),n[3].setComponents(c-o,u-h,m-g,v-b).normalize(),n[4].setComponents(c-a,u-d,m-_,v-E).normalize(),t===pi)n[5].setComponents(c+a,u+d,m+_,v+E).normalize();else if(t===ia)n[5].setComponents(a,d,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Io.x=i.normal.x>0?e.max.x:e.min.x,Io.y=i.normal.y>0?e.max.y:e.min.y,Io.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Io)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ll extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const sa=new T,ra=new T,Xh=new He,Sr=new xa,Po=new Qn,Qa=new T,qh=new T;class Il extends vt{constructor(e=new Nt,t=new Ll){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)sa.fromBufferAttribute(t,i-1),ra.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=sa.distanceTo(ra);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(i),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;Xh.copy(i).invert(),Sr.copy(e.ray).applyMatrix4(Xh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=h.getX(_),b=h.getX(_+1),E=Do(this,e,Sr,c,p,b);E&&t.push(E)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=Do(this,e,Sr,c,_,m);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=Do(this,e,Sr,c,_,_+1);p&&t.push(p)}if(this.isLineLoop){const _=Do(this,e,Sr,c,g-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Do(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(sa.fromBufferAttribute(o,i),ra.fromBufferAttribute(o,r),t.distanceSqToSegment(sa,ra,Qa,qh)>n)return;Qa.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Qa);if(!(c<e.near||c>e.far))return{distance:c,point:qh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Yh=new T,jh=new T;class ef extends Il{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Yh.fromBufferAttribute(t,i),jh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yh.distanceTo(jh);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Rm extends Il{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Pl extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Kh=new He,sl=new xa,Uo=new Qn,No=new T;class tf extends vt{constructor(e=new Nt,t=new Pl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(i),Uo.radius+=r,e.ray.intersectsSphere(Uo)===!1)return;Kh.copy(i).invert(),sl.copy(e.ray).applyMatrix4(Kh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=u,_=f;g<_;g++){const m=l.getX(g);No.fromBufferAttribute(d,m),Zh(No,m,c,i,e,t,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,_=f;g<_;g++)No.fromBufferAttribute(d,g),Zh(No,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zh(s,e,t,n,i,r,o){const a=sl.distanceSqToPoint(s);if(a<t){const c=new T;sl.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class St extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Cm extends kt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nf extends kt{constructor(e,t,n,i,r,o,a,c,l,h=Bs){if(h!==Bs&&h!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Bs&&(n=rs),n===void 0&&h===js&&(n=Ys),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:on,this.minFilter=c!==void 0?c:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Dl extends Nt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new T,h=new De;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class st extends Nt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=n/2;let p=0;b(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ht(d,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(f,2));function b(){const v=new T,L=new T;let R=0;const C=(t-e)/n;for(let I=0;I<=r;I++){const S=[],y=I/r,P=y*(t-e)+e;for(let z=0;z<=i;z++){const O=z/i,J=O*c+a,$=Math.sin(J),Y=Math.cos(J);L.x=P*$,L.y=-y*n+m,L.z=P*Y,d.push(L.x,L.y,L.z),v.set($,C,Y).normalize(),u.push(v.x,v.y,v.z),f.push(O,1-y),S.push(g++)}_.push(S)}for(let I=0;I<i;I++)for(let S=0;S<r;S++){const y=_[S][I],P=_[S+1][I],z=_[S+1][I+1],O=_[S][I+1];(e>0||S!==0)&&(h.push(y,P,O),R+=3),(t>0||S!==r-1)&&(h.push(P,z,O),R+=3)}l.addGroup(p,R,0),p+=R}function E(v){const L=g,R=new De,C=new T;let I=0;const S=v===!0?e:t,y=v===!0?1:-1;for(let z=1;z<=i;z++)d.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),g++;const P=g;for(let z=0;z<=i;z++){const J=z/i*c+a,$=Math.cos(J),Y=Math.sin(J);C.x=S*Y,C.y=m*y,C.z=S*$,d.push(C.x,C.y,C.z),u.push(0,y,0),R.x=$*.5+.5,R.y=Y*.5*y+.5,f.push(R.x,R.y),g++}for(let z=0;z<i;z++){const O=L+z,J=P+z;v===!0?h.push(J,J+1,O):h.push(J+1,J,O),I+=3}l.addGroup(p,I,v===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new st(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zr extends st{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Zr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ul extends Nt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const E=new T,v=new T,L=new T;for(let R=0;R<t.length;R+=3)f(t[R+0],E),f(t[R+1],v),f(t[R+2],L),c(E,v,L,b)}function c(b,E,v,L){const R=L+1,C=[];for(let I=0;I<=R;I++){C[I]=[];const S=b.clone().lerp(v,I/R),y=E.clone().lerp(v,I/R),P=R-I;for(let z=0;z<=P;z++)z===0&&I===R?C[I][z]=S:C[I][z]=S.clone().lerp(y,z/P)}for(let I=0;I<R;I++)for(let S=0;S<2*(R-I)-1;S++){const y=Math.floor(S/2);S%2===0?(u(C[I][y+1]),u(C[I+1][y]),u(C[I][y])):(u(C[I][y+1]),u(C[I+1][y+1]),u(C[I+1][y]))}}function l(b){const E=new T;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(b),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){const b=new T;for(let E=0;E<r.length;E+=3){b.x=r[E+0],b.y=r[E+1],b.z=r[E+2];const v=m(b)/2/Math.PI+.5,L=p(b)/Math.PI+.5;o.push(v,1-L)}g(),d()}function d(){for(let b=0;b<o.length;b+=6){const E=o[b+0],v=o[b+2],L=o[b+4],R=Math.max(E,v,L),C=Math.min(E,v,L);R>.9&&C<.1&&(E<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),L<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,E){const v=b*3;E.x=e[v+0],E.y=e[v+1],E.z=e[v+2]}function g(){const b=new T,E=new T,v=new T,L=new T,R=new De,C=new De,I=new De;for(let S=0,y=0;S<r.length;S+=9,y+=6){b.set(r[S+0],r[S+1],r[S+2]),E.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),R.set(o[y+0],o[y+1]),C.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),L.copy(b).add(E).add(v).divideScalar(3);const P=m(L);_(R,y+0,b,P),_(C,y+2,E,P),_(I,y+4,v,P)}}function _(b,E,v,L){L<0&&b.x===1&&(o[E]=b.x-1),v.x===0&&v.z===0&&(o[E]=L/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.vertices,e.indices,e.radius,e.details)}}class oa extends Ul{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new oa(e.radius,e.detail)}}class Ot extends Nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=e/a,u=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const b=p*u-o;for(let E=0;E<l;E++){const v=E*d-r;g.push(v,-b,0),_.push(0,0,1),m.push(E/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){const E=b+l*p,v=b+l*(p+1),L=b+1+l*(p+1),R=b+1+l*p;f.push(E,v,R),f.push(v,L,R)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.width,e.height,e.widthSegments,e.heightSegments)}}class no extends Nt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let d=e;const u=(t-e)/i,f=new T,g=new De;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const b=p+m,E=b,v=b+n+1,L=b+n+2,R=b+1;a.push(E,v,R),a.push(v,L,R)}}this.setIndex(a),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new no(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ji extends Nt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new T,u=new T,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const b=[],E=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let L=0;L<=t;L++){const R=L/t;d.x=-e*Math.cos(i+R*r)*Math.sin(o+E*a),d.y=e*Math.cos(o+E*a),d.z=e*Math.sin(i+R*r)*Math.sin(o+E*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(R+v,1-E),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){const E=h[p][b+1],v=h[p][b],L=h[p+1][b],R=h[p+1][b+1];(p!==0||o>0)&&f.push(E,v,R),(p!==n-1||c<Math.PI)&&f.push(v,L,R)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Br extends Nt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new T,d=new T,u=new T;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,b=(i+1)*f+g;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Br(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class it extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ou,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ei extends it{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Lm extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Im extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Fo(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Pm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Dm(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function $h(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function sf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class io{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Um extends io{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Is,endingEnd:Is}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ps:r=e,a=2*t-n;break;case ta:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ps:o=e,c=2*n-t;break;case ta:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,b=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,E=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+b*o[l+L]+E*o[c+L]+v*o[d+L];return r}}class rf extends io{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}}class Nm extends io{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ti{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fo(t,this.TimeBufferType),this.values=Fo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fo(e.times,Array),values:Fo(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Um(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qr:t=this.InterpolantFactoryMethodDiscrete;break;case Yr:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return Yr;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Pm(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ca,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{const d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){const _=t[d+g];if(_!==t[u+g]||_!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Yr;class or extends ti{constructor(e,t,n){super(e,t,n)}}or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=qr;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;class of extends ti{}of.prototype.ValueTypeName="color";class $s extends ti{}$s.prototype.ValueTypeName="number";class Fm extends io{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let h=l+a;l!==h;l+=4)qt.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Js extends ti{InterpolantFactoryMethodLinear(e){return new Fm(this.times,this.values,this.getValueSize(),e)}}Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;class ar extends ti{constructor(e,t,n){super(e,t,n)}}ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=qr;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;class Qs extends ti{}Qs.prototype.ValueTypeName="vector";class rl{constructor(e="",t=-1,n=[],i=Tl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Vn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Om(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ti.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=Dm(c);c=$h(c,1,h),l=$h(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new $s(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,g,_){if(f.length!==0){const m=[],p=[];sf(f,m,p,g),m.length!==0&&_.push(new d(u,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let d=0;d<l.length;d++){const u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let _=0;_<u[g].morphTargets.length;_++)f[u[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let b=0;b!==u[g].morphTargets.length;++b){const E=u[g];m.push(E.time),p.push(E.morphTarget===_?1:0)}i.push(new $s(".morphTargetInfluence["+_+"]",m,p))}c=f.length*o}else{const f=".bones["+t[d].name+"]";n(Qs,f+".position",u,"pos",i),n(Js,f+".quaternion",u,"rot",i),n(Qs,f+".scale",u,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Bm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $s;case"vector":case"vector2":case"vector3":case"vector4":return Qs;case"color":return of;case"quaternion":return Js;case"bool":case"boolean":return or;case"string":return ar}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Om(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Bm(s.type);if(s.times===void 0){const t=[],n=[];sf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Ci={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class km{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const zm=new km;class cr{constructor(e){this.manager=e!==void 0?e:zm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}cr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ci={};class Hm extends Error{constructor(e,t){super(e),this.response=t}}class af extends cr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ci.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ci[e]!==void 0){ci[e].push({onLoad:t,onProgress:n,onError:i});return}ci[e]=[],ci[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=ci[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){b();function b(){d.read().then(({done:E,value:v})=>{if(E)p.close();else{_+=v.byteLength;const L=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let R=0,C=h.length;R<C;R++){const I=h[R];I.onProgress&&I.onProgress(L)}p.enqueue(v),b()}},E=>{p.error(E)})}}});return new Response(m)}else throw new Hm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Ci.add(e,l);const h=ci[e];delete ci[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=ci[e];if(h===void 0)throw this.manager.itemError(e),l;delete ci[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Gm extends cr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ci.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=jr("img");function c(){h(),Ci.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(d){h(),i&&i(d),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class va extends cr{constructor(e){super(e)}load(e,t,n,i){const r=new kt,o=new Gm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ya extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Vm extends ya{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ec=new He,Jh=new T,Qh=new T;class Nl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cl,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jh),Qh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qh),t.updateMatrixWorld(),ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Wm extends Nl{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Ks*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class cf extends ya{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Wm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ed=new He,wr=new T,tc=new T;class Xm extends Nl{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wr.setFromMatrixPosition(e.matrixWorld),n.position.copy(wr),tc.copy(n.position),tc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tc),n.updateMatrixWorld(),i.makeTranslation(-wr.x,-wr.y,-wr.z),ed.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ed)}}class qn extends ya{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Fl extends ju{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qm extends Nl{constructor(){super(new Fl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ol extends ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new qm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Or{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Ym extends cr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ci.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ci.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Ci.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ci.add(e,c),r.manager.itemStart(e)}}class jm extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Km{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){qt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;qt.multiplyQuaternionsFlat(e,o,e,t,e,n),qt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Bl="\\[\\]\\.:\\/",Zm=new RegExp("["+Bl+"]","g"),Ol="[^"+Bl+"]",$m="[^"+Bl.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",Ol),Qm=/(WCOD+)?/.source.replace("WCOD",$m),e0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),t0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),n0=new RegExp("^"+Jm+Qm+e0+t0+"$"),i0=["material","materials","bones","map"];class s0{constructor(e,t,n){const i=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class lt{constructor(e,t,n){this.path=t,this.parsedPath=n||lt.parseTrackName(t),this.node=lt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new lt.Composite(e,t,n):new lt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zm,"")}static parseTrackName(e){const t=n0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);i0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=lt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}lt.Composite=s0;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class r0{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Is,endingEnd:Is};for(let l=0;l!==o;++l){const h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Xr,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case yp:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Tl:default:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===vp;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===bl){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Ps,i.endingEnd=Ps):(e?i.endingStart=this.zeroSlopeAtStart?Ps:Is:i.endingStart=ta,t?i.endingEnd=this.zeroSlopeAtEnd?Ps:Is:i.endingEnd=ta)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}}const o0=new Float32Array(1);class lf extends as{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let d=0;d!==r;++d){const u=i[d],f=u.name;let g=h[f];if(g!==void 0)++g.referenceCount,o[d]=g;else{if(g=o[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}const _=t&&t._propertyBindings[d].binding.parsedPath;g=new Km(lt.create(n,f,_),u.ValueTypeName,u.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),o[d]=g}a[d].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const d=a.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new rf(new Float32Array(2),new Float32Array(2),1,o0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?rl.findByName(i,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Tl),c!==void 0){const d=c.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const h=new r0(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?rl.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const h=l._cacheIndex,d=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function td(s,e,t,n){const i=a0(n);switch(t){case Iu:return s*e;case Du:return s*e;case Uu:return s*e*2;case Ml:return s*e/i.components*i.byteLength;case Sl:return s*e/i.components*i.byteLength;case Nu:return s*e*2/i.components*i.byteLength;case wl:return s*e*2/i.components*i.byteLength;case Pu:return s*e*3/i.components*i.byteLength;case Cn:return s*e*4/i.components*i.byteLength;case El:return s*e*4/i.components*i.byteLength;case Xo:case qo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yo:case jo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Lc:case Pc:return Math.max(s,16)*Math.max(e,8)/4;case Cc:case Ic:return Math.max(s,8)*Math.max(e,8)/2;case Dc:case Uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case kc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case zc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case jc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ko:case Zc:case $c:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Fu:case Jc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Qc:case el:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function a0(s){switch(s){case xi:case Ru:return{byteLength:1,components:1};case Wr:case Cu:case to:return{byteLength:2,components:1};case vl:case yl:return{byteLength:2,components:4};case rs:case xl:case zn:return{byteLength:4,components:1};case Lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_l}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_l);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function c0(s){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z0=`#ifdef USE_GRADIENTMAP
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
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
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
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,og=`PhysicalMaterial material;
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
#endif`,ag=`struct PhysicalMaterial {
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
}`,cg=`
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xg=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`#ifdef USE_MORPHTARGETS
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
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yg=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const c_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l_=`uniform sampler2D t2D;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`#include <common>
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
}`,m_=`#if DEPTH_PACKING == 3200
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
}`,g_=`#define DISTANCE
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
}`,__=`#define DISTANCE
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`uniform float scale;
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
}`,M_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,w_=`uniform vec3 diffuse;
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
}`,E_=`#define LAMBERT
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
}`,b_=`#define LAMBERT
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
}`,T_=`#define MATCAP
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
}`,A_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,C_=`#define NORMAL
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
}`,L_=`#define PHONG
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
}`,I_=`#define PHONG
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
}`,P_=`#define STANDARD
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
}`,D_=`#define STANDARD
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
}`,U_=`#define TOON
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
}`,N_=`#define TOON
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
}`,F_=`uniform float size;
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
}`,B_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,k_=`uniform vec3 color;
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
}`,z_=`uniform float rotation;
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
}`,H_=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:l0,alphahash_pars_fragment:h0,alphamap_fragment:d0,alphamap_pars_fragment:u0,alphatest_fragment:f0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:_0,batching_vertex:x0,begin_vertex:v0,beginnormal_vertex:y0,bsdfs:M0,iridescence_fragment:S0,bumpmap_pars_fragment:w0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:L0,color_vertex:I0,common:P0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:U0,displacementmap_pars_vertex:N0,displacementmap_vertex:F0,emissivemap_fragment:B0,emissivemap_pars_fragment:O0,colorspace_fragment:k0,colorspace_pars_fragment:z0,envmap_fragment:H0,envmap_common_pars_fragment:G0,envmap_pars_fragment:V0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:tg,envmap_vertex:X0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:j0,fog_pars_fragment:K0,gradientmap_pars_fragment:Z0,lightmap_pars_fragment:$0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:Q0,lights_pars_begin:eg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:og,lights_physical_pars_fragment:ag,lights_fragment_begin:cg,lights_fragment_maps:lg,lights_fragment_end:hg,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:pg,map_fragment:mg,map_pars_fragment:gg,map_particle_fragment:_g,map_particle_pars_fragment:xg,metalnessmap_fragment:vg,metalnessmap_pars_fragment:yg,morphinstance_vertex:Mg,morphcolor_vertex:Sg,morphnormal_vertex:wg,morphtarget_pars_vertex:Eg,morphtarget_vertex:bg,normal_fragment_begin:Tg,normal_fragment_maps:Ag,normal_pars_fragment:Rg,normal_pars_vertex:Cg,normal_vertex:Lg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Dg,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Ng,opaque_fragment:Fg,packing:Bg,premultiplied_alpha_fragment:Og,project_vertex:kg,dithering_fragment:zg,dithering_pars_fragment:Hg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Wg,shadowmap_pars_vertex:Xg,shadowmap_vertex:qg,shadowmask_pars_fragment:Yg,skinbase_vertex:jg,skinning_pars_vertex:Kg,skinning_vertex:Zg,skinnormal_vertex:$g,specularmap_fragment:Jg,specularmap_pars_fragment:Qg,tonemapping_fragment:e_,tonemapping_pars_fragment:t_,transmission_fragment:n_,transmission_pars_fragment:i_,uv_pars_fragment:s_,uv_pars_vertex:r_,uv_vertex:o_,worldpos_vertex:a_,background_vert:c_,background_frag:l_,backgroundCube_vert:h_,backgroundCube_frag:d_,cube_vert:u_,cube_frag:f_,depth_vert:p_,depth_frag:m_,distanceRGBA_vert:g_,distanceRGBA_frag:__,equirect_vert:x_,equirect_frag:v_,linedashed_vert:y_,linedashed_frag:M_,meshbasic_vert:S_,meshbasic_frag:w_,meshlambert_vert:E_,meshlambert_frag:b_,meshmatcap_vert:T_,meshmatcap_frag:A_,meshnormal_vert:R_,meshnormal_frag:C_,meshphong_vert:L_,meshphong_frag:I_,meshphysical_vert:P_,meshphysical_frag:D_,meshtoon_vert:U_,meshtoon_frag:N_,points_vert:F_,points_frag:B_,shadow_vert:O_,shadow_frag:k_,sprite_vert:z_,sprite_frag:H_},le={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Yn={basic:{uniforms:nn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:nn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Le(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:nn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:nn([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:nn([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Le(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:nn([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:nn([le.points,le.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:nn([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:nn([le.common,le.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:nn([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:nn([le.sprite,le.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:nn([le.common,le.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:nn([le.lights,le.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Yn.physical={uniforms:nn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Bo={r:0,b:0,g:0},Xi=new In,G_=new He;function V_(s,e,t,n,i,r,o){const a=new Le(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?t:e).get(v)),v}function _(E){let v=!1;const L=g(E);L===null?p(a,c):L&&L.isColor&&(p(L,1),v=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(E,v){const L=g(v);L&&(L.isCubeTexture||L.mapping===_a)?(h===void 0&&(h=new X(new _e(1,1,1),new Fi({name:"BackgroundCubeMaterial",uniforms:Zs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Xi.copy(v.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(Xi)),h.material.toneMapped=Je.getTransfer(L.colorSpace)!==gt,(d!==L||u!==L.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=L,u=L.version,f=s.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new X(new Ot(2,2),new Fi({name:"BackgroundMaterial",uniforms:Zs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Je.getTransfer(L.colorSpace)!==gt,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||u!==L.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=L,u=L.version,f=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,v){E.getRGB(Bo,Yu(s)),n.buffers.color.setClear(Bo.r,Bo.g,Bo.b,v,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(E,v=1){a.set(E),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:_,addToRenderList:m,dispose:b}}function W_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(y,P,z,O,J){let $=!1;const Y=d(O,z,P);r!==Y&&(r=Y,l(r.object)),$=f(y,O,z,J),$&&g(y,O,z,J),J!==null&&e.update(J,s.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(y,P,z,O),J!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function d(y,P,z){const O=z.wireframe===!0;let J=n[y.id];J===void 0&&(J={},n[y.id]=J);let $=J[P.id];$===void 0&&($={},J[P.id]=$);let Y=$[O];return Y===void 0&&(Y=u(c()),$[O]=Y),Y}function u(y){const P=[],z=[],O=[];for(let J=0;J<t;J++)P[J]=0,z[J]=0,O[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:O,object:y,attributes:{},index:null}}function f(y,P,z,O){const J=r.attributes,$=P.attributes;let Y=0;const Q=z.getAttributes();for(const W in Q)if(Q[W].location>=0){const q=J[W];let ee=$[W];if(ee===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),q===void 0||q.attribute!==ee||ee&&q.data!==ee.data)return!0;Y++}return r.attributesNum!==Y||r.index!==O}function g(y,P,z,O){const J={},$=P.attributes;let Y=0;const Q=z.getAttributes();for(const W in Q)if(Q[W].location>=0){let q=$[W];q===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(q=y.instanceColor));const ee={};ee.attribute=q,q&&q.data&&(ee.data=q.data),J[W]=ee,Y++}r.attributes=J,r.attributesNum=Y,r.index=O}function _(){const y=r.newAttributes;for(let P=0,z=y.length;P<z;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){const z=r.newAttributes,O=r.enabledAttributes,J=r.attributeDivisors;z[y]=1,O[y]===0&&(s.enableVertexAttribArray(y),O[y]=1),J[y]!==P&&(s.vertexAttribDivisor(y,P),J[y]=P)}function b(){const y=r.newAttributes,P=r.enabledAttributes;for(let z=0,O=P.length;z<O;z++)P[z]!==y[z]&&(s.disableVertexAttribArray(z),P[z]=0)}function E(y,P,z,O,J,$,Y){Y===!0?s.vertexAttribIPointer(y,P,z,J,$):s.vertexAttribPointer(y,P,z,O,J,$)}function v(y,P,z,O){_();const J=O.attributes,$=z.getAttributes(),Y=P.defaultAttributeValues;for(const Q in $){const W=$[Q];if(W.location>=0){let B=J[Q];if(B===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(B=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(B=y.instanceColor)),B!==void 0){const q=B.normalized,ee=B.itemSize,ce=e.get(B);if(ce===void 0)continue;const he=ce.buffer,G=ce.type,K=ce.bytesPerElement,Z=G===s.INT||G===s.UNSIGNED_INT||B.gpuType===xl;if(B.isInterleavedBufferAttribute){const se=B.data,pe=se.stride,ve=B.offset;if(se.isInstancedInterleavedBuffer){for(let ke=0;ke<W.locationSize;ke++)p(W.location+ke,se.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ke=0;ke<W.locationSize;ke++)m(W.location+ke);s.bindBuffer(s.ARRAY_BUFFER,he);for(let ke=0;ke<W.locationSize;ke++)E(W.location+ke,ee/W.locationSize,G,q,pe*K,(ve+ee/W.locationSize*ke)*K,Z)}else{if(B.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)p(W.location+se,B.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let se=0;se<W.locationSize;se++)m(W.location+se);s.bindBuffer(s.ARRAY_BUFFER,he);for(let se=0;se<W.locationSize;se++)E(W.location+se,ee/W.locationSize,G,q,ee*K,ee/W.locationSize*se*K,Z)}}else if(Y!==void 0){const q=Y[Q];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(W.location,q);break;case 3:s.vertexAttrib3fv(W.location,q);break;case 4:s.vertexAttrib4fv(W.location,q);break;default:s.vertexAttrib1fv(W.location,q)}}}}b()}function L(){I();for(const y in n){const P=n[y];for(const z in P){const O=P[z];for(const J in O)h(O[J].object),delete O[J];delete P[z]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const z in P){const O=P[z];for(const J in O)h(O[J].object),delete O[J];delete P[z]}delete n[y.id]}function C(y){for(const P in n){const z=n[P];if(z[y.id]===void 0)continue;const O=z[y.id];for(const J in O)h(O[J].object),delete O[J];delete z[y.id]}}function I(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function X_(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function q_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Cn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===to&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==xi&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==zn&&!I)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:v,vertexTextures:L,maxSamples:R}}function Y_(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new ji,a=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const b=r?0:n,E=b*4;let v=p.clippingState||null;c.value=v,v=h(g,u,E,f);for(let L=0;L!==E;++L)v[L]=t[L];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,v=f;E!==_;++E,v+=4)o.copy(d[E]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function j_(s){let e=new WeakMap;function t(o,a){return a===Ac?o.mapping=Xs:a===Rc&&(o.mapping=qs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ac||a===Rc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new vm(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Us=4,nd=[.125,.215,.35,.446,.526,.582],$i=20,nc=new Fl,id=new Le;let ic=null,sc=0,rc=0,oc=!1;const Ki=(1+Math.sqrt(5))/2,Rs=1/Ki,sd=[new T(-Ki,Rs,0),new T(Ki,Rs,0),new T(-Rs,0,Ki),new T(Rs,0,Ki),new T(0,Ki,-Rs),new T(0,Ki,Rs),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class rd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ic,sc,rc),this._renderer.xr.enabled=oc,e.scissorTest=!1,Oo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:to,format:Cn,colorSpace:cn,depthBuffer:!1},i=od(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K_(r)),this._blurMaterial=Z_(r,e,t)}return i}_compileMaterial(e){const t=new X(this._lodPlanes[0],e);this._renderer.compile(t,nc)}_sceneToCubeUV(e,t,n,i){const a=new rn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(id),h.toneMapping=Pi,h.autoClear=!1;const f=new wt({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),g=new X(new _e,f);let _=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(id),_=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):b===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const E=this._cubeSize;Oo(i,b*E,p>2?E:0,E,E),h.setRenderTarget(i),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Xs||e.mapping===qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new X(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Oo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,nc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sd[(i-r-1)%sd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new X(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*$i-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):$i;m>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$i}`);const p=[];let b=0;for(let C=0;C<$i;++C){const I=C/_,S=Math.exp(-I*I/2);p.push(S),C===0?b+=S:C<m&&(b+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:E}=this;u.dTheta.value=g,u.mipInt.value=E-n;const v=this._sizeLods[i],L=3*v*(i>E-Us?i-E+Us:0),R=4*(this._cubeSize-v);Oo(t,L,R,3*v,2*v),c.setRenderTarget(t),c.render(d,nc)}}function K_(s){const e=[],t=[],n=[];let i=s;const r=s-Us+1+nd.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Us?c=nd[o-s+Us-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),E=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let R=0;R<f;R++){const C=R%3*2/3-1,I=R>2?0:-1,S=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];b.set(S,_*g*R),E.set(u,m*g*R);const y=[R,R,R,R,R,R];v.set(y,p*g*R)}const L=new Nt;L.setAttribute("position",new zt(b,_)),L.setAttribute("uv",new zt(E,m)),L.setAttribute("faceIndex",new zt(v,p)),e.push(L),i>Us&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function od(s,e,t){const n=new os(s,e,t);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Z_(s,e,t){const n=new Float32Array($i),i=new T(0,1,0);return new Fi({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function ad(){return new Fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function cd(){return new Fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function $_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ac||c===Rc,h=c===Xs||c===qs;if(l||h){let d=e.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new rd(s)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new rd(s)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function J_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ls("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Q_(s,e,t,n){const i={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)e.update(u[f],s.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const b=f.array;_=f.version;for(let E=0,v=b.length;E<v;E+=3){const L=b[E+0],R=b[E+1],C=b[E+2];u.push(L,R,R,C,C,L)}}else if(g!==void 0){const b=g.array;_=g.version;for(let E=0,v=b.length/3-1;E<v;E+=3){const L=E+0,R=E+1,C=E+2;u.push(L,R,R,C,C,L)}}else return;const m=new(zu(u)?qu:Xu)(u,1);m.version=_;const p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function ex(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){s.drawElements(n,f,r,u*o),t.update(f,n,1)}function l(u,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,u*o,g),t.update(f,n,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(u,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*_[b];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function tx(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function nx(s,e,t){const n=new WeakMap,i=new ot;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let y=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let L=a.attributes.position.count*v,R=1;L>e.maxTextureSize&&(R=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const C=new Float32Array(L*R*4*d),I=new Gu(C,L,R,d);I.type=zn,I.needsUpdate=!0;const S=v*4;for(let P=0;P<d;P++){const z=p[P],O=b[P],J=E[P],$=L*R*4*P;for(let Y=0;Y<z.count;Y++){const Q=Y*S;g===!0&&(i.fromBufferAttribute(z,Y),C[$+Q+0]=i.x,C[$+Q+1]=i.y,C[$+Q+2]=i.z,C[$+Q+3]=0),_===!0&&(i.fromBufferAttribute(O,Y),C[$+Q+4]=i.x,C[$+Q+5]=i.y,C[$+Q+6]=i.z,C[$+Q+7]=0),m===!0&&(i.fromBufferAttribute(J,Y),C[$+Q+8]=i.x,C[$+Q+9]=i.y,C[$+Q+10]=i.z,C[$+Q+11]=J.itemSize===4?i.w:1)}}u={count:d,texture:I,size:new De(L,R)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function ix(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=e.get(c,h);if(i.get(d)!==l&&(e.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const df=new kt,ld=new nf(1,1),uf=new Gu,ff=new im,pf=new Ku,hd=[],dd=[],ud=new Float32Array(16),fd=new Float32Array(9),pd=new Float32Array(4);function lr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=hd[i];if(r===void 0&&(r=new Float32Array(i),hd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ht(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Gt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ma(s,e){let t=dd[e];t===void 0&&(t=new Int32Array(e),dd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function sx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function rx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2fv(this.addr,e),Gt(t,e)}}function ox(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;s.uniform3fv(this.addr,e),Gt(t,e)}}function ax(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4fv(this.addr,e),Gt(t,e)}}function cx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;pd.set(n),s.uniformMatrix2fv(this.addr,!1,pd),Gt(t,n)}}function lx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;fd.set(n),s.uniformMatrix3fv(this.addr,!1,fd),Gt(t,n)}}function hx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;ud.set(n),s.uniformMatrix4fv(this.addr,!1,ud),Gt(t,n)}}function dx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function ux(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2iv(this.addr,e),Gt(t,e)}}function fx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;s.uniform3iv(this.addr,e),Gt(t,e)}}function px(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4iv(this.addr,e),Gt(t,e)}}function mx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function gx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2uiv(this.addr,e),Gt(t,e)}}function _x(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;s.uniform3uiv(this.addr,e),Gt(t,e)}}function xx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4uiv(this.addr,e),Gt(t,e)}}function vx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ld.compareFunction=ku,r=ld):r=df,t.setTexture2D(e||r,i)}function yx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ff,i)}function Mx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||pf,i)}function Sx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||uf,i)}function wx(s){switch(s){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return cx;case 35675:return lx;case 35676:return hx;case 5124:case 35670:return dx;case 35667:case 35671:return ux;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return _x;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}function Ex(s,e){s.uniform1fv(this.addr,e)}function bx(s,e){const t=lr(e,this.size,2);s.uniform2fv(this.addr,t)}function Tx(s,e){const t=lr(e,this.size,3);s.uniform3fv(this.addr,t)}function Ax(s,e){const t=lr(e,this.size,4);s.uniform4fv(this.addr,t)}function Rx(s,e){const t=lr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Cx(s,e){const t=lr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Lx(s,e){const t=lr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ix(s,e){s.uniform1iv(this.addr,e)}function Px(s,e){s.uniform2iv(this.addr,e)}function Dx(s,e){s.uniform3iv(this.addr,e)}function Ux(s,e){s.uniform4iv(this.addr,e)}function Nx(s,e){s.uniform1uiv(this.addr,e)}function Fx(s,e){s.uniform2uiv(this.addr,e)}function Bx(s,e){s.uniform3uiv(this.addr,e)}function Ox(s,e){s.uniform4uiv(this.addr,e)}function kx(s,e,t){const n=this.cache,i=e.length,r=Ma(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||df,r[o])}function zx(s,e,t){const n=this.cache,i=e.length,r=Ma(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||ff,r[o])}function Hx(s,e,t){const n=this.cache,i=e.length,r=Ma(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||pf,r[o])}function Gx(s,e,t){const n=this.cache,i=e.length,r=Ma(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||uf,r[o])}function Vx(s){switch(s){case 5126:return Ex;case 35664:return bx;case 35665:return Tx;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Lx;case 5124:case 35670:return Ix;case 35667:case 35671:return Px;case 35668:case 35672:return Dx;case 35669:case 35673:return Ux;case 5125:return Nx;case 36294:return Fx;case 36295:return Bx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Gx}}class Wx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wx(t.type)}}class Xx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vx(t.type)}}class qx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const ac=/(\w+)(\])?(\[|\.)?/g;function md(s,e){s.seq.push(e),s.map[e.id]=e}function Yx(s,e,t){const n=s.name,i=n.length;for(ac.lastIndex=0;;){const r=ac.exec(n),o=ac.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){md(t,l===void 0?new Wx(a,s,e):new Xx(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new qx(a),md(t,d)),t=d}}}class $o{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Yx(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function gd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const jx=37297;let Kx=0;function Zx(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const _d=new ze;function $x(s){Je._getMatrix(_d,Je.workingColorSpace,s);const e=`mat3( ${_d.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(s)){case na:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function xd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Zx(s.getShaderSource(e),o)}else return i}function Jx(s,e){const t=$x(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qx(s,e){let t;switch(e){case up:t="Linear";break;case fp:t="Reinhard";break;case pp:t="Cineon";break;case bu:t="ACESFilmic";break;case gp:t="AgX";break;case _p:t="Neutral";break;case mp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ko=new T;function ev(){Je.getLuminanceCoefficients(ko);const s=ko.x.toFixed(4),e=ko.y.toFixed(4),t=ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function nv(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function iv(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ir(s){return s!==""}function vd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(s){return s.replace(sv,ov)}const rv=new Map;function ov(s,e){let t=We[e];if(t===void 0){const n=rv.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return al(t)}const av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(s){return s.replace(av,cv)}function cv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function lv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Su?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===wu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===hi&&(e="SHADOWMAP_TYPE_VSM"),e}function hv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case qs:e="ENVMAP_MODE_REFRACTION";break}return e}function uv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Eu:e="ENVMAP_BLENDING_MULTIPLY";break;case hp:e="ENVMAP_BLENDING_MIX";break;case dp:e="ENVMAP_BLENDING_ADD";break}return e}function fv(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function pv(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=lv(t),l=hv(t),h=dv(t),d=uv(t),u=fv(t),f=tv(t),g=nv(r),_=i.createProgram();let m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ir).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ir).join(`
`),p.length>0&&(p+=`
`)):(m=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),p=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?We.tonemapping_pars_fragment:"",t.toneMapping!==Pi?Qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Jx("linearToOutputTexel",t.outputColorSpace),ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ir).join(`
`)),o=al(o),o=vd(o,t),o=yd(o,t),a=al(a),a=vd(a,t),a=yd(a,t),o=Md(o),a=Md(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=b+m+o,v=b+p+a,L=gd(i,i.VERTEX_SHADER,E),R=gd(i,i.FRAGMENT_SHADER,v);i.attachShader(_,L),i.attachShader(_,R),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(P){if(s.debug.checkShaderErrors){const z=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(L).trim(),J=i.getShaderInfoLog(R).trim();let $=!0,Y=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,L,R);else{const Q=xd(i,L,"vertex"),W=xd(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+Q+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||J==="")&&(Y=!1);Y&&(P.diagnostics={runnable:$,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:J,prefix:p}})}i.deleteShader(L),i.deleteShader(R),I=new $o(i,_),S=iv(i,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,jx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=R,this}let mv=0;class gv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new _v(e),t.set(e,n)),n}}class _v{constructor(e){this.id=mv++,this.code=e,this.usedTimes=0}}function xv(s,e,t,n,i,r,o){const a=new Vu,c=new gv,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,P,z,O){const J=z.fog,$=O.geometry,Y=S.isMeshStandardMaterial?z.environment:null,Q=(S.isMeshStandardMaterial?t:e).get(S.envMap||Y),W=Q&&Q.mapping===_a?Q.image.height:null,B=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const q=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ee=q!==void 0?q.length:0;let ce=0;$.morphAttributes.position!==void 0&&(ce=1),$.morphAttributes.normal!==void 0&&(ce=2),$.morphAttributes.color!==void 0&&(ce=3);let he,G,K,Z;if(B){const ut=Yn[B];he=ut.vertexShader,G=ut.fragmentShader}else he=S.vertexShader,G=S.fragmentShader,c.update(S),K=c.getVertexShaderID(S),Z=c.getFragmentShaderID(S);const se=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),ve=O.isInstancedMesh===!0,ke=O.isBatchedMesh===!0,dt=!!S.map,Ze=!!S.matcap,Mt=!!Q,D=!!S.aoMap,Jt=!!S.lightMap,Xe=!!S.bumpMap,qe=!!S.normalMap,be=!!S.displacementMap,tt=!!S.emissiveMap,Re=!!S.metalnessMap,A=!!S.roughnessMap,M=S.anisotropy>0,k=S.clearcoat>0,ne=S.dispersion>0,re=S.iridescence>0,te=S.sheen>0,Ae=S.transmission>0,fe=M&&!!S.anisotropyMap,Me=k&&!!S.clearcoatMap,Qe=k&&!!S.clearcoatNormalMap,ae=k&&!!S.clearcoatRoughnessMap,Se=re&&!!S.iridescenceMap,Pe=re&&!!S.iridescenceThicknessMap,Ue=te&&!!S.sheenColorMap,we=te&&!!S.sheenRoughnessMap,$e=!!S.specularMap,Ve=!!S.specularColorMap,yt=!!S.specularIntensityMap,U=Ae&&!!S.transmissionMap,de=Ae&&!!S.thicknessMap,j=!!S.gradientMap,ie=!!S.alphaMap,ge=S.alphaTest>0,me=!!S.alphaHash,Ge=!!S.extensions;let Lt=Pi;S.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Lt=s.toneMapping);const Yt={shaderID:B,shaderType:S.type,shaderName:S.name,vertexShader:he,fragmentShader:G,defines:S.defines,customVertexShaderID:K,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ke,batchingColor:ke&&O._colorsTexture!==null,instancing:ve,instancingColor:ve&&O.instanceColor!==null,instancingMorph:ve&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:se===null?s.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:cn,alphaToCoverage:!!S.alphaToCoverage,map:dt,matcap:Ze,envMap:Mt,envMapMode:Mt&&Q.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:Jt,bumpMap:Xe,normalMap:qe,displacementMap:u&&be,emissiveMap:tt,normalMapObjectSpace:qe&&S.normalMapType===Ep,normalMapTangentSpace:qe&&S.normalMapType===Ou,metalnessMap:Re,roughnessMap:A,anisotropy:M,anisotropyMap:fe,clearcoat:k,clearcoatMap:Me,clearcoatNormalMap:Qe,clearcoatRoughnessMap:ae,dispersion:ne,iridescence:re,iridescenceMap:Se,iridescenceThicknessMap:Pe,sheen:te,sheenColorMap:Ue,sheenRoughnessMap:we,specularMap:$e,specularColorMap:Ve,specularIntensityMap:yt,transmission:Ae,transmissionMap:U,thicknessMap:de,gradientMap:j,opaque:S.transparent===!1&&S.blending===es&&S.alphaToCoverage===!1,alphaMap:ie,alphaTest:ge,alphaHash:me,combine:S.combine,mapUv:dt&&_(S.map.channel),aoMapUv:D&&_(S.aoMap.channel),lightMapUv:Jt&&_(S.lightMap.channel),bumpMapUv:Xe&&_(S.bumpMap.channel),normalMapUv:qe&&_(S.normalMap.channel),displacementMapUv:be&&_(S.displacementMap.channel),emissiveMapUv:tt&&_(S.emissiveMap.channel),metalnessMapUv:Re&&_(S.metalnessMap.channel),roughnessMapUv:A&&_(S.roughnessMap.channel),anisotropyMapUv:fe&&_(S.anisotropyMap.channel),clearcoatMapUv:Me&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:we&&_(S.sheenRoughnessMap.channel),specularMapUv:$e&&_(S.specularMap.channel),specularColorMapUv:Ve&&_(S.specularColorMap.channel),specularIntensityMapUv:yt&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:de&&_(S.thicknessMap.channel),alphaMapUv:ie&&_(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(qe||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!$.attributes.uv&&(dt||ie),fog:!!J,useFog:S.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:pe,skinning:O.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ce,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Lt,decodeVideoTexture:dt&&S.map.isVideoTexture===!0&&Je.getTransfer(S.map.colorSpace)===gt,decodeVideoTextureEmissive:tt&&S.emissiveMap.isVideoTexture===!0&&Je.getTransfer(S.emissiveMap.colorSpace)===gt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pt,flipSided:S.side===$t,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ge&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&S.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)y.push(P),y.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(b(y,S),E(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function b(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function E(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const y=g[S.type];let P;if(y){const z=Yn[y];P=mm.clone(z.uniforms)}else P=S.uniforms;return P}function L(S,y){let P;for(let z=0,O=h.length;z<O;z++){const J=h[z];if(J.cacheKey===y){P=J,++P.usedTimes;break}}return P===void 0&&(P=new pv(s,y,S,r),h.push(P)),P}function R(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:L,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:I}}function vv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function yv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function wd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ed(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,u,f,g,_,m){let p=s[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),e++,p}function a(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(d,u){t.length>1&&t.sort(d||yv),n.length>1&&n.sort(u||wd),i.length>1&&i.sort(u||wd)}function h(){for(let d=e,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Mv(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Ed,s.set(n,[o])):i>=r.length?(o=new Ed,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Sv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new Le};break;case"SpotLight":t={position:new T,direction:new T,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new T,halfWidth:new T,halfHeight:new T};break}return s[e.id]=t,t}}}function wv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Ev=0;function bv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Tv(s){const e=new Sv,t=wv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);const i=new T,r=new He,o=new He;function a(l){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,E=0,v=0,L=0,R=0,C=0;l.sort(bv);for(let S=0,y=l.length;S<y;S++){const P=l[S],z=P.color,O=P.intensity,J=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*O,d+=z.g*O,u+=z.b*O;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],O);C++}else if(P.isDirectionalLight){const Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,W=t.get(P);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=P.shadow.matrix,b++}n.directional[f]=Y,f++}else if(P.isSpotLight){const Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(z).multiplyScalar(O),Y.distance=J,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[_]=Y;const Q=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,Q.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[_]=Q.matrix,P.castShadow){const W=t.get(P);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=$,v++}_++}else if(P.isRectAreaLight){const Y=e.get(P);Y.color.copy(z).multiplyScalar(O),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=Y,m++}else if(P.isPointLight){const Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){const Q=P.shadow,W=t.get(P);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=P.shadow.matrix,E++}n.point[g]=Y,g++}else if(P.isHemisphereLight){const Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(O),Y.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[p]=Y,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==E||I.numSpotShadows!==v||I.numSpotMaps!==L||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=v+L-R,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=E,I.numSpotShadows=v,I.numSpotMaps=L,I.numLightProbes=C,n.version=Ev++)}function c(l,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){const E=l[p];if(E.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(E.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(E.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),u++}else if(E.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function bd(s){const e=new Tv(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Av(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new bd(s),e.set(i,[a])):r>=o.length?(a=new bd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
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
}`;function Lv(s,e,t){let n=new Cl;const i=new De,r=new De,o=new ot,a=new Lm({depthPacking:wp}),c=new Im,l={},h=t.maxTextureSize,d={[Jn]:$t,[$t]:Jn,[Pt]:Pt},u=new Fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Rv,fragmentShader:Cv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Nt;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new X(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let p=this.type;this.render=function(R,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Ii),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const O=p!==hi&&this.type===hi,J=p===hi&&this.type!==hi;for(let $=0,Y=R.length;$<Y;$++){const Q=R[$],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const B=W.getFrameExtents();if(i.multiply(B),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/B.x),i.x=r.x*B.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/B.y),i.y=r.y*B.y,W.mapSize.y=r.y)),W.map===null||O===!0||J===!0){const ee=this.type!==hi?{minFilter:on,magFilter:on}:{};W.map!==null&&W.map.dispose(),W.map=new os(i.x,i.y,ee),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const q=W.getViewportCount();for(let ee=0;ee<q;ee++){const ce=W.getViewport(ee);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),z.viewport(o),W.updateMatrices(Q,ee),n=W.getFrustum(),v(C,I,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===hi&&b(W,I),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,y,P)};function b(R,C){const I=e.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new os(i.x,i.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(C,null,I,u,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(C,null,I,f,_,null)}function E(R,C,I,S){let y=null;const P=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)y=P;else if(y=I.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const z=y.uuid,O=C.uuid;let J=l[z];J===void 0&&(J={},l[z]=J);let $=J[O];$===void 0&&($=y.clone(),J[O]=$,C.addEventListener("dispose",L)),y=$}if(y.visible=C.visible,y.wireframe=C.wireframe,S===hi?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:d[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=s.properties.get(y);z.light=I}return y}function v(R,C,I,S,y){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===hi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);const O=e.update(R),J=R.material;if(Array.isArray(J)){const $=O.groups;for(let Y=0,Q=$.length;Y<Q;Y++){const W=$[Y],B=J[W.materialIndex];if(B&&B.visible){const q=E(R,B,S,y);R.onBeforeShadow(s,R,C,I,O,q,W),s.renderBufferDirect(I,null,O,q,R,W),R.onAfterShadow(s,R,C,I,O,q,W)}}}else if(J.visible){const $=E(R,J,S,y);R.onBeforeShadow(s,R,C,I,O,$,null),s.renderBufferDirect(I,null,O,$,R,null),R.onAfterShadow(s,R,C,I,O,$,null)}}const z=R.children;for(let O=0,J=z.length;O<J;O++)v(z[O],C,I,S,y)}function L(R){R.target.removeEventListener("dispose",L);for(const I in l){const S=l[I],y=R.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Iv={[yc]:Mc,[Sc]:bc,[wc]:Tc,[Ws]:Ec,[Mc]:yc,[bc]:Sc,[Tc]:wc,[Ec]:Ws};function Pv(s,e){function t(){let U=!1;const de=new ot;let j=null;const ie=new ot(0,0,0,0);return{setMask:function(ge){j!==ge&&!U&&(s.colorMask(ge,ge,ge,ge),j=ge)},setLocked:function(ge){U=ge},setClear:function(ge,me,Ge,Lt,Yt){Yt===!0&&(ge*=Lt,me*=Lt,Ge*=Lt),de.set(ge,me,Ge,Lt),ie.equals(de)===!1&&(s.clearColor(ge,me,Ge,Lt),ie.copy(de))},reset:function(){U=!1,j=null,ie.set(-1,0,0,0)}}}function n(){let U=!1,de=!1,j=null,ie=null,ge=null;return{setReversed:function(me){if(de!==me){const Ge=e.get("EXT_clip_control");de?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const Lt=ge;ge=null,this.setClear(Lt)}de=me},getReversed:function(){return de},setTest:function(me){me?se(s.DEPTH_TEST):pe(s.DEPTH_TEST)},setMask:function(me){j!==me&&!U&&(s.depthMask(me),j=me)},setFunc:function(me){if(de&&(me=Iv[me]),ie!==me){switch(me){case yc:s.depthFunc(s.NEVER);break;case Mc:s.depthFunc(s.ALWAYS);break;case Sc:s.depthFunc(s.LESS);break;case Ws:s.depthFunc(s.LEQUAL);break;case wc:s.depthFunc(s.EQUAL);break;case Ec:s.depthFunc(s.GEQUAL);break;case bc:s.depthFunc(s.GREATER);break;case Tc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ie=me}},setLocked:function(me){U=me},setClear:function(me){ge!==me&&(de&&(me=1-me),s.clearDepth(me),ge=me)},reset:function(){U=!1,j=null,ie=null,ge=null,de=!1}}}function i(){let U=!1,de=null,j=null,ie=null,ge=null,me=null,Ge=null,Lt=null,Yt=null;return{setTest:function(ut){U||(ut?se(s.STENCIL_TEST):pe(s.STENCIL_TEST))},setMask:function(ut){de!==ut&&!U&&(s.stencilMask(ut),de=ut)},setFunc:function(ut,Pn,ni){(j!==ut||ie!==Pn||ge!==ni)&&(s.stencilFunc(ut,Pn,ni),j=ut,ie=Pn,ge=ni)},setOp:function(ut,Pn,ni){(me!==ut||Ge!==Pn||Lt!==ni)&&(s.stencilOp(ut,Pn,ni),me=ut,Ge=Pn,Lt=ni)},setLocked:function(ut){U=ut},setClear:function(ut){Yt!==ut&&(s.clearStencil(ut),Yt=ut)},reset:function(){U=!1,de=null,j=null,ie=null,ge=null,me=null,Ge=null,Lt=null,Yt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,E=null,v=null,L=null,R=null,C=new Le(0,0,0),I=0,S=!1,y=null,P=null,z=null,O=null,J=null;const $=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,Q=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=Q>=2);let B=null,q={};const ee=s.getParameter(s.SCISSOR_BOX),ce=s.getParameter(s.VIEWPORT),he=new ot().fromArray(ee),G=new ot().fromArray(ce);function K(U,de,j,ie){const ge=new Uint8Array(4),me=s.createTexture();s.bindTexture(U,me),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<j;Ge++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,ie,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage2D(de+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge);return me}const Z={};Z[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(s.DEPTH_TEST),o.setFunc(Ws),Xe(!1),qe(dh),se(s.CULL_FACE),D(Ii);function se(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function pe(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function ve(U,de){return d[U]!==de?(s.bindFramebuffer(U,de),d[U]=de,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=de),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=de),!0):!1}function ke(U,de){let j=f,ie=!1;if(U){j=u.get(de),j===void 0&&(j=[],u.set(de,j));const ge=U.textures;if(j.length!==ge.length||j[0]!==s.COLOR_ATTACHMENT0){for(let me=0,Ge=ge.length;me<Ge;me++)j[me]=s.COLOR_ATTACHMENT0+me;j.length=ge.length,ie=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,ie=!0);ie&&s.drawBuffers(j)}function dt(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const Ze={[Zi]:s.FUNC_ADD,[Yf]:s.FUNC_SUBTRACT,[jf]:s.FUNC_REVERSE_SUBTRACT};Ze[Kf]=s.MIN,Ze[Zf]=s.MAX;const Mt={[$f]:s.ZERO,[Jf]:s.ONE,[Qf]:s.SRC_COLOR,[xc]:s.SRC_ALPHA,[rp]:s.SRC_ALPHA_SATURATE,[ip]:s.DST_COLOR,[tp]:s.DST_ALPHA,[ep]:s.ONE_MINUS_SRC_COLOR,[vc]:s.ONE_MINUS_SRC_ALPHA,[sp]:s.ONE_MINUS_DST_COLOR,[np]:s.ONE_MINUS_DST_ALPHA,[op]:s.CONSTANT_COLOR,[ap]:s.ONE_MINUS_CONSTANT_COLOR,[cp]:s.CONSTANT_ALPHA,[lp]:s.ONE_MINUS_CONSTANT_ALPHA};function D(U,de,j,ie,ge,me,Ge,Lt,Yt,ut){if(U===Ii){_===!0&&(pe(s.BLEND),_=!1);return}if(_===!1&&(se(s.BLEND),_=!0),U!==qf){if(U!==m||ut!==S){if((p!==Zi||v!==Zi)&&(s.blendEquation(s.FUNC_ADD),p=Zi,v=Zi),ut)switch(U){case es:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kn:s.blendFunc(s.ONE,s.ONE);break;case uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,E=null,L=null,R=null,C.set(0,0,0),I=0,m=U,S=ut}return}ge=ge||de,me=me||j,Ge=Ge||ie,(de!==p||ge!==v)&&(s.blendEquationSeparate(Ze[de],Ze[ge]),p=de,v=ge),(j!==b||ie!==E||me!==L||Ge!==R)&&(s.blendFuncSeparate(Mt[j],Mt[ie],Mt[me],Mt[Ge]),b=j,E=ie,L=me,R=Ge),(Lt.equals(C)===!1||Yt!==I)&&(s.blendColor(Lt.r,Lt.g,Lt.b,Yt),C.copy(Lt),I=Yt),m=U,S=!1}function Jt(U,de){U.side===Pt?pe(s.CULL_FACE):se(s.CULL_FACE);let j=U.side===$t;de&&(j=!j),Xe(j),U.blending===es&&U.transparent===!1?D(Ii):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const ie=U.stencilWrite;a.setTest(ie),ie&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),tt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(s.SAMPLE_ALPHA_TO_COVERAGE):pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(U){y!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),y=U)}function qe(U){U!==Wf?(se(s.CULL_FACE),U!==P&&(U===dh?s.cullFace(s.BACK):U===Xf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pe(s.CULL_FACE),P=U}function be(U){U!==z&&(Y&&s.lineWidth(U),z=U)}function tt(U,de,j){U?(se(s.POLYGON_OFFSET_FILL),(O!==de||J!==j)&&(s.polygonOffset(de,j),O=de,J=j)):pe(s.POLYGON_OFFSET_FILL)}function Re(U){U?se(s.SCISSOR_TEST):pe(s.SCISSOR_TEST)}function A(U){U===void 0&&(U=s.TEXTURE0+$-1),B!==U&&(s.activeTexture(U),B=U)}function M(U,de,j){j===void 0&&(B===null?j=s.TEXTURE0+$-1:j=B);let ie=q[j];ie===void 0&&(ie={type:void 0,texture:void 0},q[j]=ie),(ie.type!==U||ie.texture!==de)&&(B!==j&&(s.activeTexture(j),B=j),s.bindTexture(U,de||Z[U]),ie.type=U,ie.texture=de)}function k(){const U=q[B];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ne(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Qe(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(U){he.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),he.copy(U))}function we(U){G.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),G.copy(U))}function $e(U,de){let j=l.get(de);j===void 0&&(j=new WeakMap,l.set(de,j));let ie=j.get(U);ie===void 0&&(ie=s.getUniformBlockIndex(de,U.name),j.set(U,ie))}function Ve(U,de){const ie=l.get(de).get(U);c.get(de)!==ie&&(s.uniformBlockBinding(de,ie,U.__bindingPointIndex),c.set(de,ie))}function yt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},B=null,q={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,E=null,v=null,L=null,R=null,C=new Le(0,0,0),I=0,S=!1,y=null,P=null,z=null,O=null,J=null,he.set(0,0,s.canvas.width,s.canvas.height),G.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:pe,bindFramebuffer:ve,drawBuffers:ke,useProgram:dt,setBlending:D,setMaterial:Jt,setFlipSided:Xe,setCullFace:qe,setLineWidth:be,setPolygonOffset:tt,setScissorTest:Re,activeTexture:A,bindTexture:M,unbindTexture:k,compressedTexImage2D:ne,compressedTexImage3D:re,texImage2D:Se,texImage3D:Pe,updateUBOMapping:$e,uniformBlockBinding:Ve,texStorage2D:Qe,texStorage3D:ae,texSubImage2D:te,texSubImage3D:Ae,compressedTexSubImage2D:fe,compressedTexSubImage3D:Me,scissor:Ue,viewport:we,reset:yt}}function Dv(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return f?new OffscreenCanvas(A,M):jr("canvas")}function _(A,M,k){let ne=1;const re=Re(A);if((re.width>k||re.height>k)&&(ne=k/Math.max(re.width,re.height)),ne<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const te=Math.floor(ne*re.width),Ae=Math.floor(ne*re.height);d===void 0&&(d=g(te,Ae));const fe=M?g(te,Ae):d;return fe.width=te,fe.height=Ae,fe.getContext("2d").drawImage(A,0,0,te,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+te+"x"+Ae+")."),fe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(A,M,k,ne,re=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let te=M;if(M===s.RED&&(k===s.FLOAT&&(te=s.R32F),k===s.HALF_FLOAT&&(te=s.R16F),k===s.UNSIGNED_BYTE&&(te=s.R8)),M===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(te=s.R8UI),k===s.UNSIGNED_SHORT&&(te=s.R16UI),k===s.UNSIGNED_INT&&(te=s.R32UI),k===s.BYTE&&(te=s.R8I),k===s.SHORT&&(te=s.R16I),k===s.INT&&(te=s.R32I)),M===s.RG&&(k===s.FLOAT&&(te=s.RG32F),k===s.HALF_FLOAT&&(te=s.RG16F),k===s.UNSIGNED_BYTE&&(te=s.RG8)),M===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(te=s.RG8UI),k===s.UNSIGNED_SHORT&&(te=s.RG16UI),k===s.UNSIGNED_INT&&(te=s.RG32UI),k===s.BYTE&&(te=s.RG8I),k===s.SHORT&&(te=s.RG16I),k===s.INT&&(te=s.RG32I)),M===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(te=s.RGB8UI),k===s.UNSIGNED_SHORT&&(te=s.RGB16UI),k===s.UNSIGNED_INT&&(te=s.RGB32UI),k===s.BYTE&&(te=s.RGB8I),k===s.SHORT&&(te=s.RGB16I),k===s.INT&&(te=s.RGB32I)),M===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(te=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(te=s.RGBA16UI),k===s.UNSIGNED_INT&&(te=s.RGBA32UI),k===s.BYTE&&(te=s.RGBA8I),k===s.SHORT&&(te=s.RGBA16I),k===s.INT&&(te=s.RGBA32I)),M===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(te=s.RGB9_E5),M===s.RGBA){const Ae=re?na:Je.getTransfer(ne);k===s.FLOAT&&(te=s.RGBA32F),k===s.HALF_FLOAT&&(te=s.RGBA16F),k===s.UNSIGNED_BYTE&&(te=Ae===gt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return(te===s.R16F||te===s.R32F||te===s.RG16F||te===s.RG32F||te===s.RGBA16F||te===s.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(A,M){let k;return A?M===null||M===rs||M===Ys?k=s.DEPTH24_STENCIL8:M===zn?k=s.DEPTH32F_STENCIL8:M===Wr&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===rs||M===Ys?k=s.DEPTH_COMPONENT24:M===zn?k=s.DEPTH_COMPONENT32F:M===Wr&&(k=s.DEPTH_COMPONENT16),k}function L(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==on&&A.minFilter!==yn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function R(A){const M=A.target;M.removeEventListener("dispose",R),I(M),M.isVideoTexture&&h.delete(M)}function C(A){const M=A.target;M.removeEventListener("dispose",C),y(M)}function I(A){const M=n.get(A);if(M.__webglInit===void 0)return;const k=A.source,ne=u.get(k);if(ne){const re=ne[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(A),Object.keys(ne).length===0&&u.delete(k)}n.remove(A)}function S(A){const M=n.get(A);s.deleteTexture(M.__webglTexture);const k=A.source,ne=u.get(k);delete ne[M.__cacheKey],o.memory.textures--}function y(A){const M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let re=0;re<M.__webglFramebuffer[ne].length;re++)s.deleteFramebuffer(M.__webglFramebuffer[ne][re]);else s.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)s.deleteFramebuffer(M.__webglFramebuffer[ne]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const k=A.textures;for(let ne=0,re=k.length;ne<re;ne++){const te=n.get(k[ne]);te.__webglTexture&&(s.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(k[ne])}n.remove(A)}let P=0;function z(){P=0}function O(){const A=P;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),P+=1,A}function J(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function $(A,M){const k=n.get(A);if(A.isVideoTexture&&be(A),A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){const ne=A.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(k,A,M);return}}t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+M)}function Y(A,M){const k=n.get(A);if(A.version>0&&k.__version!==A.version){G(k,A,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+M)}function Q(A,M){const k=n.get(A);if(A.version>0&&k.__version!==A.version){G(k,A,M);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+M)}function W(A,M){const k=n.get(A);if(A.version>0&&k.__version!==A.version){K(k,A,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+M)}const B={[Ni]:s.REPEAT,[Ri]:s.CLAMP_TO_EDGE,[ea]:s.MIRRORED_REPEAT},q={[on]:s.NEAREST,[Au]:s.NEAREST_MIPMAP_NEAREST,[Lr]:s.NEAREST_MIPMAP_LINEAR,[yn]:s.LINEAR,[Wo]:s.LINEAR_MIPMAP_NEAREST,[fi]:s.LINEAR_MIPMAP_LINEAR},ee={[bp]:s.NEVER,[Ip]:s.ALWAYS,[Tp]:s.LESS,[ku]:s.LEQUAL,[Ap]:s.EQUAL,[Lp]:s.GEQUAL,[Rp]:s.GREATER,[Cp]:s.NOTEQUAL};function ce(A,M){if(M.type===zn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===yn||M.magFilter===Wo||M.magFilter===Lr||M.magFilter===fi||M.minFilter===yn||M.minFilter===Wo||M.minFilter===Lr||M.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,B[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,B[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,B[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,q[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,q[M.minFilter]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===on||M.minFilter!==Lr&&M.minFilter!==fi||M.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function he(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",R));const ne=M.source;let re=u.get(ne);re===void 0&&(re={},u.set(ne,re));const te=J(M);if(te!==A.__cacheKey){re[te]===void 0&&(re[te]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),re[te].usedTimes++;const Ae=re[A.__cacheKey];Ae!==void 0&&(re[A.__cacheKey].usedTimes--,Ae.usedTimes===0&&S(M)),A.__cacheKey=te,A.__webglTexture=re[te].texture}return k}function G(A,M,k){let ne=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=s.TEXTURE_3D);const re=he(A,M),te=M.source;t.bindTexture(ne,A.__webglTexture,s.TEXTURE0+k);const Ae=n.get(te);if(te.version!==Ae.__version||re===!0){t.activeTexture(s.TEXTURE0+k);const fe=Je.getPrimaries(Je.workingColorSpace),Me=M.colorSpace===Ai?null:Je.getPrimaries(M.colorSpace),Qe=M.colorSpace===Ai||fe===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let ae=_(M.image,!1,i.maxTextureSize);ae=tt(M,ae);const Se=r.convert(M.format,M.colorSpace),Pe=r.convert(M.type);let Ue=E(M.internalFormat,Se,Pe,M.colorSpace,M.isVideoTexture);ce(ne,M);let we;const $e=M.mipmaps,Ve=M.isVideoTexture!==!0,yt=Ae.__version===void 0||re===!0,U=te.dataReady,de=L(M,ae);if(M.isDepthTexture)Ue=v(M.format===js,M.type),yt&&(Ve?t.texStorage2D(s.TEXTURE_2D,1,Ue,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,Ue,ae.width,ae.height,0,Se,Pe,null));else if(M.isDataTexture)if($e.length>0){Ve&&yt&&t.texStorage2D(s.TEXTURE_2D,de,Ue,$e[0].width,$e[0].height);for(let j=0,ie=$e.length;j<ie;j++)we=$e[j],Ve?U&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,we.width,we.height,Se,Pe,we.data):t.texImage2D(s.TEXTURE_2D,j,Ue,we.width,we.height,0,Se,Pe,we.data);M.generateMipmaps=!1}else Ve?(yt&&t.texStorage2D(s.TEXTURE_2D,de,Ue,ae.width,ae.height),U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae.width,ae.height,Se,Pe,ae.data)):t.texImage2D(s.TEXTURE_2D,0,Ue,ae.width,ae.height,0,Se,Pe,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ve&&yt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,Ue,$e[0].width,$e[0].height,ae.depth);for(let j=0,ie=$e.length;j<ie;j++)if(we=$e[j],M.format!==Cn)if(Se!==null)if(Ve){if(U)if(M.layerUpdates.size>0){const ge=td(we.width,we.height,M.format,M.type);for(const me of M.layerUpdates){const Ge=we.data.subarray(me*ge/we.data.BYTES_PER_ELEMENT,(me+1)*ge/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,me,we.width,we.height,1,Se,Ge)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,we.width,we.height,ae.depth,Se,we.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Ue,we.width,we.height,ae.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?U&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,we.width,we.height,ae.depth,Se,Pe,we.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,Ue,we.width,we.height,ae.depth,0,Se,Pe,we.data)}else{Ve&&yt&&t.texStorage2D(s.TEXTURE_2D,de,Ue,$e[0].width,$e[0].height);for(let j=0,ie=$e.length;j<ie;j++)we=$e[j],M.format!==Cn?Se!==null?Ve?U&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,we.width,we.height,Se,we.data):t.compressedTexImage2D(s.TEXTURE_2D,j,Ue,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?U&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,we.width,we.height,Se,Pe,we.data):t.texImage2D(s.TEXTURE_2D,j,Ue,we.width,we.height,0,Se,Pe,we.data)}else if(M.isDataArrayTexture)if(Ve){if(yt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,Ue,ae.width,ae.height,ae.depth),U)if(M.layerUpdates.size>0){const j=td(ae.width,ae.height,M.format,M.type);for(const ie of M.layerUpdates){const ge=ae.data.subarray(ie*j/ae.data.BYTES_PER_ELEMENT,(ie+1)*j/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ie,ae.width,ae.height,1,Se,Pe,ge)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,Pe,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ue,ae.width,ae.height,ae.depth,0,Se,Pe,ae.data);else if(M.isData3DTexture)Ve?(yt&&t.texStorage3D(s.TEXTURE_3D,de,Ue,ae.width,ae.height,ae.depth),U&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,Pe,ae.data)):t.texImage3D(s.TEXTURE_3D,0,Ue,ae.width,ae.height,ae.depth,0,Se,Pe,ae.data);else if(M.isFramebufferTexture){if(yt)if(Ve)t.texStorage2D(s.TEXTURE_2D,de,Ue,ae.width,ae.height);else{let j=ae.width,ie=ae.height;for(let ge=0;ge<de;ge++)t.texImage2D(s.TEXTURE_2D,ge,Ue,j,ie,0,Se,Pe,null),j>>=1,ie>>=1}}else if($e.length>0){if(Ve&&yt){const j=Re($e[0]);t.texStorage2D(s.TEXTURE_2D,de,Ue,j.width,j.height)}for(let j=0,ie=$e.length;j<ie;j++)we=$e[j],Ve?U&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,Se,Pe,we):t.texImage2D(s.TEXTURE_2D,j,Ue,Se,Pe,we);M.generateMipmaps=!1}else if(Ve){if(yt){const j=Re(ae);t.texStorage2D(s.TEXTURE_2D,de,Ue,j.width,j.height)}U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,Pe,ae)}else t.texImage2D(s.TEXTURE_2D,0,Ue,Se,Pe,ae);m(M)&&p(ne),Ae.__version=te.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function K(A,M,k){if(M.image.length!==6)return;const ne=he(A,M),re=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);const te=n.get(re);if(re.version!==te.__version||ne===!0){t.activeTexture(s.TEXTURE0+k);const Ae=Je.getPrimaries(Je.workingColorSpace),fe=M.colorSpace===Ai?null:Je.getPrimaries(M.colorSpace),Me=M.colorSpace===Ai||Ae===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Qe=M.isCompressedTexture||M.image[0].isCompressedTexture,ae=M.image[0]&&M.image[0].isDataTexture,Se=[];for(let ie=0;ie<6;ie++)!Qe&&!ae?Se[ie]=_(M.image[ie],!0,i.maxCubemapSize):Se[ie]=ae?M.image[ie].image:M.image[ie],Se[ie]=tt(M,Se[ie]);const Pe=Se[0],Ue=r.convert(M.format,M.colorSpace),we=r.convert(M.type),$e=E(M.internalFormat,Ue,we,M.colorSpace),Ve=M.isVideoTexture!==!0,yt=te.__version===void 0||ne===!0,U=re.dataReady;let de=L(M,Pe);ce(s.TEXTURE_CUBE_MAP,M);let j;if(Qe){Ve&&yt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,de,$e,Pe.width,Pe.height);for(let ie=0;ie<6;ie++){j=Se[ie].mipmaps;for(let ge=0;ge<j.length;ge++){const me=j[ge];M.format!==Cn?Ue!==null?Ve?U&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge,0,0,me.width,me.height,Ue,me.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge,$e,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge,0,0,me.width,me.height,Ue,we,me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge,$e,me.width,me.height,0,Ue,we,me.data)}}}else{if(j=M.mipmaps,Ve&&yt){j.length>0&&de++;const ie=Re(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,de,$e,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ae){Ve?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Se[ie].width,Se[ie].height,Ue,we,Se[ie].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,$e,Se[ie].width,Se[ie].height,0,Ue,we,Se[ie].data);for(let ge=0;ge<j.length;ge++){const Ge=j[ge].image[ie].image;Ve?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge+1,0,0,Ge.width,Ge.height,Ue,we,Ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge+1,$e,Ge.width,Ge.height,0,Ue,we,Ge.data)}}else{Ve?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ue,we,Se[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,$e,Ue,we,Se[ie]);for(let ge=0;ge<j.length;ge++){const me=j[ge];Ve?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge+1,0,0,Ue,we,me.image[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge+1,$e,Ue,we,me.image[ie])}}}m(M)&&p(s.TEXTURE_CUBE_MAP),te.__version=re.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Z(A,M,k,ne,re,te){const Ae=r.convert(k.format,k.colorSpace),fe=r.convert(k.type),Me=E(k.internalFormat,Ae,fe,k.colorSpace),Qe=n.get(M),ae=n.get(k);if(ae.__renderTarget=M,!Qe.__hasExternalTextures){const Se=Math.max(1,M.width>>te),Pe=Math.max(1,M.height>>te);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,te,Me,Se,Pe,M.depth,0,Ae,fe,null):t.texImage2D(re,te,Me,Se,Pe,0,Ae,fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),qe(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,re,ae.__webglTexture,0,Xe(M)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,re,ae.__webglTexture,te),t.bindFramebuffer(s.FRAMEBUFFER,null)}function se(A,M,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){const ne=M.depthTexture,re=ne&&ne.isDepthTexture?ne.type:null,te=v(M.stencilBuffer,re),Ae=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=Xe(M);qe(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe,te,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,te,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,te,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,A)}else{const ne=M.textures;for(let re=0;re<ne.length;re++){const te=ne[re],Ae=r.convert(te.format,te.colorSpace),fe=r.convert(te.type),Me=E(te.internalFormat,Ae,fe,te.colorSpace),Qe=Xe(M);k&&qe(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,Me,M.width,M.height):qe(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Qe,Me,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Me,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function pe(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=n.get(M.depthTexture);ne.__renderTarget=M,(!ne.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$(M.depthTexture,0);const re=ne.__webglTexture,te=Xe(M);if(M.depthTexture.format===Bs)qe(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0);else if(M.depthTexture.format===js)qe(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ve(A){const M=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const ne=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){const re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",re)};ne.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=ne}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");pe(M.__webglFramebuffer,A)}else if(k){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=s.createRenderbuffer(),se(M.__webglDepthbuffer[ne],A,!1);else{const re=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,te)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),se(M.__webglDepthbuffer,A,!1);else{const ne=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(A,M,k){const ne=n.get(A);M!==void 0&&Z(ne.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&ve(A)}function dt(A){const M=A.texture,k=n.get(A),ne=n.get(M);A.addEventListener("dispose",C);const re=A.textures,te=A.isWebGLCubeRenderTarget===!0,Ae=re.length>1;if(Ae||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=M.version,o.memory.textures++),te){k.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[fe]=[];for(let Me=0;Me<M.mipmaps.length;Me++)k.__webglFramebuffer[fe][Me]=s.createFramebuffer()}else k.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let fe=0;fe<M.mipmaps.length;fe++)k.__webglFramebuffer[fe]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Ae)for(let fe=0,Me=re.length;fe<Me;fe++){const Qe=n.get(re[fe]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&qe(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let fe=0;fe<re.length;fe++){const Me=re[fe];k.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[fe]);const Qe=r.convert(Me.format,Me.colorSpace),ae=r.convert(Me.type),Se=E(Me.internalFormat,Qe,ae,Me.colorSpace,A.isXRRenderTarget===!0),Pe=Xe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,Se,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,k.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),se(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(te){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),ce(s.TEXTURE_CUBE_MAP,M);for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Me=0;Me<M.mipmaps.length;Me++)Z(k.__webglFramebuffer[fe][Me],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Me);else Z(k.__webglFramebuffer[fe],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(M)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let fe=0,Me=re.length;fe<Me;fe++){const Qe=re[fe],ae=n.get(Qe);t.bindTexture(s.TEXTURE_2D,ae.__webglTexture),ce(s.TEXTURE_2D,Qe),Z(k.__webglFramebuffer,A,Qe,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,0),m(Qe)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let fe=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(fe=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,ne.__webglTexture),ce(fe,M),M.mipmaps&&M.mipmaps.length>0)for(let Me=0;Me<M.mipmaps.length;Me++)Z(k.__webglFramebuffer[Me],A,M,s.COLOR_ATTACHMENT0,fe,Me);else Z(k.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,fe,0);m(M)&&p(fe),t.unbindTexture()}A.depthBuffer&&ve(A)}function Ze(A){const M=A.textures;for(let k=0,ne=M.length;k<ne;k++){const re=M[k];if(m(re)){const te=b(A),Ae=n.get(re).__webglTexture;t.bindTexture(te,Ae),p(te),t.unbindTexture()}}}const Mt=[],D=[];function Jt(A){if(A.samples>0){if(qe(A)===!1){const M=A.textures,k=A.width,ne=A.height;let re=s.COLOR_BUFFER_BIT;const te=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=n.get(A),fe=M.length>1;if(fe)for(let Me=0;Me<M.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Me=0;Me<M.length;Me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Me]);const Qe=n.get(M[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qe,0)}s.blitFramebuffer(0,0,k,ne,0,0,k,ne,re,s.NEAREST),c===!0&&(Mt.length=0,D.length=0,Mt.push(s.COLOR_ATTACHMENT0+Me),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Mt.push(te),D.push(te),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let Me=0;Me<M.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Me]);const Qe=n.get(M[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,Qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Xe(A){return Math.min(i.maxSamples,A.samples)}function qe(A){const M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function be(A){const M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function tt(A,M){const k=A.colorSpace,ne=A.format,re=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==cn&&k!==Ai&&(Je.getTransfer(k)===gt?(ne!==Cn||re!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function Re(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=$,this.setTexture2DArray=Y,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=ke,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=qe}function Uv(s,e){function t(n,i=Ai){let r;const o=Je.getTransfer(i);if(n===xi)return s.UNSIGNED_BYTE;if(n===vl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Lu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return s.BYTE;if(n===Cu)return s.SHORT;if(n===Wr)return s.UNSIGNED_SHORT;if(n===xl)return s.INT;if(n===rs)return s.UNSIGNED_INT;if(n===zn)return s.FLOAT;if(n===to)return s.HALF_FLOAT;if(n===Iu)return s.ALPHA;if(n===Pu)return s.RGB;if(n===Cn)return s.RGBA;if(n===Du)return s.LUMINANCE;if(n===Uu)return s.LUMINANCE_ALPHA;if(n===Bs)return s.DEPTH_COMPONENT;if(n===js)return s.DEPTH_STENCIL;if(n===Ml)return s.RED;if(n===Sl)return s.RED_INTEGER;if(n===Nu)return s.RG;if(n===wl)return s.RG_INTEGER;if(n===El)return s.RGBA_INTEGER;if(n===Xo||n===qo||n===Yo||n===jo)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Lc||n===Ic||n===Pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Uc||n===Nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Uc)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fc||n===Bc||n===Oc||n===kc||n===zc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===jc||n===Kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ko||n===Zc||n===$c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ko)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fu||n===Jc||n===Qc||n===el)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Nv={type:"move"};class cc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nv)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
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

}`;class Ov{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new kt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Fi({vertexShader:Fv,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kv extends as{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const _=new Ov,m=t.getContextAttributes();let p=null,b=null;const E=[],v=[],L=new De;let R=null;const C=new rn;C.viewport=new ot;const I=new rn;I.viewport=new ot;const S=[C,I],y=new jm;let P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let K=E[G];return K===void 0&&(K=new cc,E[G]=K),K.getTargetRaySpace()},this.getControllerGrip=function(G){let K=E[G];return K===void 0&&(K=new cc,E[G]=K),K.getGripSpace()},this.getHand=function(G){let K=E[G];return K===void 0&&(K=new cc,E[G]=K),K.getHandSpace()};function O(G){const K=v.indexOf(G.inputSource);if(K===-1)return;const Z=E[K];Z!==void 0&&(Z.update(G.inputSource,G.frame,l||o),Z.dispatchEvent({type:G.type,data:G.inputSource}))}function J(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",$);for(let G=0;G<E.length;G++){const K=v[G];K!==null&&(v[G]=null,E[G].disconnect(K))}P=null,z=null,_.reset(),e.setRenderTarget(p),f=null,u=null,d=null,i=null,b=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",J),i.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(L),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let Z=null,se=null,pe=null;m.depth&&(pe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=m.stencil?js:Bs,se=m.stencil?Ys:rs);const ve={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(ve),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new os(u.textureWidth,u.textureHeight,{format:Cn,type:xi,depthTexture:new nf(u.textureWidth,u.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Z),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new os(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(G){for(let K=0;K<G.removed.length;K++){const Z=G.removed[K],se=v.indexOf(Z);se>=0&&(v[se]=null,E[se].disconnect(Z))}for(let K=0;K<G.added.length;K++){const Z=G.added[K];let se=v.indexOf(Z);if(se===-1){for(let ve=0;ve<E.length;ve++)if(ve>=v.length){v.push(Z),se=ve;break}else if(v[ve]===null){v[ve]=Z,se=ve;break}if(se===-1)break}const pe=E[se];pe&&pe.connect(Z)}}const Y=new T,Q=new T;function W(G,K,Z){Y.setFromMatrixPosition(K.matrixWorld),Q.setFromMatrixPosition(Z.matrixWorld);const se=Y.distanceTo(Q),pe=K.projectionMatrix.elements,ve=Z.projectionMatrix.elements,ke=pe[14]/(pe[10]-1),dt=pe[14]/(pe[10]+1),Ze=(pe[9]+1)/pe[5],Mt=(pe[9]-1)/pe[5],D=(pe[8]-1)/pe[0],Jt=(ve[8]+1)/ve[0],Xe=ke*D,qe=ke*Jt,be=se/(-D+Jt),tt=be*-D;if(K.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(tt),G.translateZ(be),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),pe[10]===-1)G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Re=ke+be,A=dt+be,M=Xe-tt,k=qe+(se-tt),ne=Ze*dt/A*Re,re=Mt*dt/A*Re;G.projectionMatrix.makePerspective(M,k,ne,re,Re,A),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function B(G,K){K===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(K.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let K=G.near,Z=G.far;_.texture!==null&&(_.depthNear>0&&(K=_.depthNear),_.depthFar>0&&(Z=_.depthFar)),y.near=I.near=C.near=K,y.far=I.far=C.far=Z,(P!==y.near||z!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,z=y.far),C.layers.mask=G.layers.mask|2,I.layers.mask=G.layers.mask|4,y.layers.mask=C.layers.mask|I.layers.mask;const se=G.parent,pe=y.cameras;B(y,se);for(let ve=0;ve<pe.length;ve++)B(pe[ve],se);pe.length===2?W(y,C,I):y.projectionMatrix.copy(C.projectionMatrix),q(G,y,se)};function q(G,K,Z){Z===null?G.matrix.copy(K.matrixWorld):(G.matrix.copy(Z.matrixWorld),G.matrix.invert(),G.matrix.multiply(K.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ks*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(G){c=G,u!==null&&(u.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ee=null;function ce(G,K){if(h=K.getViewerPose(l||o),g=K,h!==null){const Z=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let se=!1;Z.length!==y.cameras.length&&(y.cameras.length=0,se=!0);for(let ve=0;ve<Z.length;ve++){const ke=Z[ve];let dt=null;if(f!==null)dt=f.getViewport(ke);else{const Mt=d.getViewSubImage(u,ke);dt=Mt.viewport,ve===0&&(e.setRenderTargetTextures(b,Mt.colorTexture,u.ignoreDepthValues?void 0:Mt.depthStencilTexture),e.setRenderTarget(b))}let Ze=S[ve];Ze===void 0&&(Ze=new rn,Ze.layers.enable(ve),Ze.viewport=new ot,S[ve]=Ze),Ze.matrix.fromArray(ke.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(ke.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(dt.x,dt.y,dt.width,dt.height),ve===0&&(y.matrix.copy(Ze.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),se===!0&&y.cameras.push(Ze)}const pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")){const ve=d.getDepthInformation(Z[0]);ve&&ve.isValid&&ve.texture&&_.init(e,ve,i.renderState)}}for(let Z=0;Z<E.length;Z++){const se=v[Z],pe=E[Z];se!==null&&pe!==void 0&&pe.update(se,K,l||o)}ee&&ee(G,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}const he=new hf;he.setAnimationLoop(ce),this.setAnimationLoop=function(G){ee=G},this.dispose=function(){}}}const qi=new In,zv=new He;function Hv(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Yu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,E,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$t&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$t&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=e.get(p),E=b.envMap,v=b.envMapRotation;E&&(m.envMap.value=E,qi.copy(v),qi.x*=-1,qi.y*=-1,qi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(qi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Gv(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,E){const v=E.program;n.uniformBlockBinding(b,v)}function l(b,E){let v=i[b.id];v===void 0&&(g(b),v=h(b),i[b.id]=v,b.addEventListener("dispose",m));const L=E.program;n.updateUBOMapping(b,L);const R=e.render.frame;r[b.id]!==R&&(u(b),r[b.id]=R)}function h(b){const E=d();b.__bindingPointIndex=E;const v=s.createBuffer(),L=b.__size,R=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,L,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,E,v),v}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const E=i[b.id],v=b.uniforms,L=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let R=0,C=v.length;R<C;R++){const I=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,y=I.length;S<y;S++){const P=I[S];if(f(P,R,S,L)===!0){const z=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let J=0;for(let $=0;$<O.length;$++){const Y=O[$],Q=_(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,z+J,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,J),J+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,E,v,L){const R=b.value,C=E+"_"+v;if(L[C]===void 0)return typeof R=="number"||typeof R=="boolean"?L[C]=R:L[C]=R.clone(),!0;{const I=L[C];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return L[C]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(b){const E=b.uniforms;let v=0;const L=16;for(let C=0,I=E.length;C<I;C++){const S=Array.isArray(E[C])?E[C]:[E[C]];for(let y=0,P=S.length;y<P;y++){const z=S[y],O=Array.isArray(z.value)?z.value:[z.value];for(let J=0,$=O.length;J<$;J++){const Y=O[J],Q=_(Y),W=v%L,B=W%Q.boundary,q=W+B;v+=B,q!==0&&L-q<Q.storage&&(v+=L-q),z.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=Q.storage}}}const R=v%L;return R>0&&(v+=L-R),b.__size=v,b.__cache={},this}function _(b){const E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),E}function m(b){const E=b.target;E.removeEventListener("dispose",m);const v=o.indexOf(E.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function p(){for(const b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class Vv{constructor(e={}){const{canvas:t=jp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const b=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this.toneMapping=Pi,this.toneMappingExposure=1;const v=this;let L=!1,R=0,C=0,I=null,S=-1,y=null;const P=new ot,z=new ot;let O=null;const J=new Le(0);let $=0,Y=t.width,Q=t.height,W=1,B=null,q=null;const ee=new ot(0,0,Y,Q),ce=new ot(0,0,Y,Q);let he=!1;const G=new Cl;let K=!1,Z=!1;this.transmissionResolutionScale=1;const se=new He,pe=new He,ve=new T,ke=new ot,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function Mt(){return I===null?W:1}let D=n;function Jt(w,N){return t.getContext(w,N)}try{const w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_l}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",me,!1),D===null){const N="webgl2";if(D=Jt(N,w),D===null)throw Jt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Xe,qe,be,tt,Re,A,M,k,ne,re,te,Ae,fe,Me,Qe,ae,Se,Pe,Ue,we,$e,Ve,yt,U;function de(){Xe=new J_(D),Xe.init(),Ve=new Uv(D,Xe),qe=new q_(D,Xe,e,Ve),be=new Pv(D,Xe),qe.reverseDepthBuffer&&u&&be.buffers.depth.setReversed(!0),tt=new tx(D),Re=new vv,A=new Dv(D,Xe,be,Re,qe,Ve,tt),M=new j_(v),k=new $_(v),ne=new c0(D),yt=new W_(D,ne),re=new Q_(D,ne,tt,yt),te=new ix(D,re,ne,tt),Ue=new nx(D,qe,A),ae=new Y_(Re),Ae=new xv(v,M,k,Xe,qe,yt,ae),fe=new Hv(v,Re),Me=new Mv,Qe=new Av(Xe),Pe=new V_(v,M,k,be,te,f,c),Se=new Lv(v,te,qe),U=new Gv(D,tt,qe,be),we=new X_(D,Xe,tt),$e=new ex(D,Xe,tt),tt.programs=Ae.programs,v.capabilities=qe,v.extensions=Xe,v.properties=Re,v.renderLists=Me,v.shadowMap=Se,v.state=be,v.info=tt}de();const j=new kv(v,D);this.xr=j,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=Xe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Xe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(Y,Q,!1))},this.getSize=function(w){return w.set(Y,Q)},this.setSize=function(w,N,H=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,Q=N,t.width=Math.floor(w*W),t.height=Math.floor(N*W),H===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(Y*W,Q*W).floor()},this.setDrawingBufferSize=function(w,N,H){Y=w,Q=N,W=H,t.width=Math.floor(w*H),t.height=Math.floor(N*H),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(ee)},this.setViewport=function(w,N,H,V){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,N,H,V),be.viewport(P.copy(ee).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(ce)},this.setScissor=function(w,N,H,V){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,N,H,V),be.scissor(z.copy(ce).multiplyScalar(W).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(w){be.setScissorTest(he=w)},this.setOpaqueSort=function(w){B=w},this.setTransparentSort=function(w){q=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(w=!0,N=!0,H=!0){let V=0;if(w){let F=!1;if(I!==null){const oe=I.texture.format;F=oe===El||oe===wl||oe===Sl}if(F){const oe=I.texture.type,ue=oe===xi||oe===rs||oe===Wr||oe===Ys||oe===vl||oe===yl,ye=Pe.getClearColor(),Ee=Pe.getClearAlpha(),Ne=ye.r,Be=ye.g,Ce=ye.b;ue?(g[0]=Ne,g[1]=Be,g[2]=Ce,g[3]=Ee,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Ne,_[1]=Be,_[2]=Ce,_[3]=Ee,D.clearBufferiv(D.COLOR,0,_))}else V|=D.COLOR_BUFFER_BIT}N&&(V|=D.DEPTH_BUFFER_BIT),H&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Pe.dispose(),Me.dispose(),Qe.dispose(),Re.dispose(),M.dispose(),k.dispose(),te.dispose(),yt.dispose(),U.dispose(),Ae.dispose(),j.dispose(),j.removeEventListener("sessionstart",sh),j.removeEventListener("sessionend",rh),ki.stop()};function ie(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const w=tt.autoReset,N=Se.enabled,H=Se.autoUpdate,V=Se.needsUpdate,F=Se.type;de(),tt.autoReset=w,Se.enabled=N,Se.autoUpdate=H,Se.needsUpdate=V,Se.type=F}function me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ge(w){const N=w.target;N.removeEventListener("dispose",Ge),Lt(N)}function Lt(w){Yt(w),Re.remove(w)}function Yt(w){const N=Re.get(w).programs;N!==void 0&&(N.forEach(function(H){Ae.releaseProgram(H)}),w.isShaderMaterial&&Ae.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,H,V,F,oe){N===null&&(N=dt);const ue=F.isMesh&&F.matrixWorld.determinant()<0,ye=Of(w,N,H,V,F);be.setMaterial(V,ue);let Ee=H.index,Ne=1;if(V.wireframe===!0){if(Ee=re.getWireframeAttribute(H),Ee===void 0)return;Ne=2}const Be=H.drawRange,Ce=H.attributes.position;let et=Be.start*Ne,at=(Be.start+Be.count)*Ne;oe!==null&&(et=Math.max(et,oe.start*Ne),at=Math.min(at,(oe.start+oe.count)*Ne)),Ee!==null?(et=Math.max(et,0),at=Math.min(at,Ee.count)):Ce!=null&&(et=Math.max(et,0),at=Math.min(at,Ce.count));const Ft=at-et;if(Ft<0||Ft===1/0)return;yt.setup(F,V,ye,H,Ee);let It,nt=we;if(Ee!==null&&(It=ne.get(Ee),nt=$e,nt.setIndex(It)),F.isMesh)V.wireframe===!0?(be.setLineWidth(V.wireframeLinewidth*Mt()),nt.setMode(D.LINES)):nt.setMode(D.TRIANGLES);else if(F.isLine){let Ie=V.linewidth;Ie===void 0&&(Ie=1),be.setLineWidth(Ie*Mt()),F.isLineSegments?nt.setMode(D.LINES):F.isLineLoop?nt.setMode(D.LINE_LOOP):nt.setMode(D.LINE_STRIP)}else F.isPoints?nt.setMode(D.POINTS):F.isSprite&&nt.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)nt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))nt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ie=F._multiDrawStarts,Xt=F._multiDrawCounts,ct=F._multiDrawCount,Dn=Ee?ne.get(Ee).bytesPerElement:1,ls=Re.get(V).currentProgram.getUniforms();for(let mn=0;mn<ct;mn++)ls.setValue(D,"_gl_DrawID",mn),nt.render(Ie[mn]/Dn,Xt[mn])}else if(F.isInstancedMesh)nt.renderInstances(et,Ft,F.count);else if(H.isInstancedBufferGeometry){const Ie=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Xt=Math.min(H.instanceCount,Ie);nt.renderInstances(et,Ft,Xt)}else nt.render(et,Ft)};function ut(w,N,H){w.transparent===!0&&w.side===Pt&&w.forceSinglePass===!1?(w.side=$t,w.needsUpdate=!0,co(w,N,H),w.side=Jn,w.needsUpdate=!0,co(w,N,H),w.side=Pt):co(w,N,H)}this.compile=function(w,N,H=null){H===null&&(H=w),p=Qe.get(H),p.init(N),E.push(p),H.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==H&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const V=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const oe=F.material;if(oe)if(Array.isArray(oe))for(let ue=0;ue<oe.length;ue++){const ye=oe[ue];ut(ye,H,F),V.add(ye)}else ut(oe,H,F),V.add(oe)}),E.pop(),p=null,V},this.compileAsync=function(w,N,H=null){const V=this.compile(w,N,H);return new Promise(F=>{function oe(){if(V.forEach(function(ue){Re.get(ue).currentProgram.isReady()&&V.delete(ue)}),V.size===0){F(w);return}setTimeout(oe,10)}Xe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Pn=null;function ni(w){Pn&&Pn(w)}function sh(){ki.stop()}function rh(){ki.start()}const ki=new hf;ki.setAnimationLoop(ni),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(w){Pn=w,j.setAnimationLoop(w),w===null?ki.stop():ki.start()},j.addEventListener("sessionstart",sh),j.addEventListener("sessionend",rh),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(N),N=j.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,N,I),p=Qe.get(w,E.length),p.init(N),E.push(p),pe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),G.setFromProjectionMatrix(pe),Z=this.localClippingEnabled,K=ae.init(this.clippingPlanes,Z),m=Me.get(w,b.length),m.init(),b.push(m),j.enabled===!0&&j.isPresenting===!0){const oe=v.xr.getDepthSensingMesh();oe!==null&&Aa(oe,N,-1/0,v.sortObjects)}Aa(w,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(B,q),Ze=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Ze&&Pe.addToRenderList(m,w),this.info.render.frame++,K===!0&&ae.beginShadows();const H=p.state.shadowsArray;Se.render(H,w,N),K===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){const oe=N.cameras;if(F.length>0)for(let ue=0,ye=oe.length;ue<ye;ue++){const Ee=oe[ue];ah(V,F,w,Ee)}Ze&&Pe.render(w);for(let ue=0,ye=oe.length;ue<ye;ue++){const Ee=oe[ue];oh(m,w,Ee,Ee.viewport)}}else F.length>0&&ah(V,F,w,N),Ze&&Pe.render(w),oh(m,w,N);I!==null&&C===0&&(A.updateMultisampleRenderTarget(I),A.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(v,w,N),yt.resetDefaultState(),S=-1,y=null,E.pop(),E.length>0?(p=E[E.length-1],K===!0&&ae.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Aa(w,N,H,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||G.intersectsSprite(w)){V&&ke.setFromMatrixPosition(w.matrixWorld).applyMatrix4(pe);const ue=te.update(w),ye=w.material;ye.visible&&m.push(w,ue,ye,H,ke.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||G.intersectsObject(w))){const ue=te.update(w),ye=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ke.copy(w.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),ke.copy(ue.boundingSphere.center)),ke.applyMatrix4(w.matrixWorld).applyMatrix4(pe)),Array.isArray(ye)){const Ee=ue.groups;for(let Ne=0,Be=Ee.length;Ne<Be;Ne++){const Ce=Ee[Ne],et=ye[Ce.materialIndex];et&&et.visible&&m.push(w,ue,et,H,ke.z,Ce)}}else ye.visible&&m.push(w,ue,ye,H,ke.z,null)}}const oe=w.children;for(let ue=0,ye=oe.length;ue<ye;ue++)Aa(oe[ue],N,H,V)}function oh(w,N,H,V){const F=w.opaque,oe=w.transmissive,ue=w.transparent;p.setupLightsView(H),K===!0&&ae.setGlobalState(v.clippingPlanes,H),V&&be.viewport(P.copy(V)),F.length>0&&ao(F,N,H),oe.length>0&&ao(oe,N,H),ue.length>0&&ao(ue,N,H),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function ah(w,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new os(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?to:xi,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const oe=p.state.transmissionRenderTarget[V.id],ue=V.viewport||P;oe.setSize(ue.z*v.transmissionResolutionScale,ue.w*v.transmissionResolutionScale);const ye=v.getRenderTarget();v.setRenderTarget(oe),v.getClearColor(J),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),Ze&&Pe.render(H);const Ee=v.toneMapping;v.toneMapping=Pi;const Ne=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),K===!0&&ae.setGlobalState(v.clippingPlanes,V),ao(w,H,V),A.updateMultisampleRenderTarget(oe),A.updateRenderTargetMipmap(oe),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Ce=0,et=N.length;Ce<et;Ce++){const at=N[Ce],Ft=at.object,It=at.geometry,nt=at.material,Ie=at.group;if(nt.side===Pt&&Ft.layers.test(V.layers)){const Xt=nt.side;nt.side=$t,nt.needsUpdate=!0,ch(Ft,H,V,It,nt,Ie),nt.side=Xt,nt.needsUpdate=!0,Be=!0}}Be===!0&&(A.updateMultisampleRenderTarget(oe),A.updateRenderTargetMipmap(oe))}v.setRenderTarget(ye),v.setClearColor(J,$),Ne!==void 0&&(V.viewport=Ne),v.toneMapping=Ee}function ao(w,N,H){const V=N.isScene===!0?N.overrideMaterial:null;for(let F=0,oe=w.length;F<oe;F++){const ue=w[F],ye=ue.object,Ee=ue.geometry,Ne=V===null?ue.material:V,Be=ue.group;ye.layers.test(H.layers)&&ch(ye,N,H,Ee,Ne,Be)}}function ch(w,N,H,V,F,oe){w.onBeforeRender(v,N,H,V,F,oe),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(v,N,H,V,w,oe),F.transparent===!0&&F.side===Pt&&F.forceSinglePass===!1?(F.side=$t,F.needsUpdate=!0,v.renderBufferDirect(H,N,V,F,w,oe),F.side=Jn,F.needsUpdate=!0,v.renderBufferDirect(H,N,V,F,w,oe),F.side=Pt):v.renderBufferDirect(H,N,V,F,w,oe),w.onAfterRender(v,N,H,V,F,oe)}function co(w,N,H){N.isScene!==!0&&(N=dt);const V=Re.get(w),F=p.state.lights,oe=p.state.shadowsArray,ue=F.state.version,ye=Ae.getParameters(w,F.state,oe,N,H),Ee=Ae.getProgramCacheKey(ye);let Ne=V.programs;V.environment=w.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(w.isMeshStandardMaterial?k:M).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ne===void 0&&(w.addEventListener("dispose",Ge),Ne=new Map,V.programs=Ne);let Be=Ne.get(Ee);if(Be!==void 0){if(V.currentProgram===Be&&V.lightsStateVersion===ue)return hh(w,ye),Be}else ye.uniforms=Ae.getUniforms(w),w.onBeforeCompile(ye,v),Be=Ae.acquireProgram(ye,Ee),Ne.set(Ee,Be),V.uniforms=ye.uniforms;const Ce=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ce.clippingPlanes=ae.uniform),hh(w,ye),V.needsLights=zf(w),V.lightsStateVersion=ue,V.needsLights&&(Ce.ambientLightColor.value=F.state.ambient,Ce.lightProbe.value=F.state.probe,Ce.directionalLights.value=F.state.directional,Ce.directionalLightShadows.value=F.state.directionalShadow,Ce.spotLights.value=F.state.spot,Ce.spotLightShadows.value=F.state.spotShadow,Ce.rectAreaLights.value=F.state.rectArea,Ce.ltc_1.value=F.state.rectAreaLTC1,Ce.ltc_2.value=F.state.rectAreaLTC2,Ce.pointLights.value=F.state.point,Ce.pointLightShadows.value=F.state.pointShadow,Ce.hemisphereLights.value=F.state.hemi,Ce.directionalShadowMap.value=F.state.directionalShadowMap,Ce.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ce.spotShadowMap.value=F.state.spotShadowMap,Ce.spotLightMatrix.value=F.state.spotLightMatrix,Ce.spotLightMap.value=F.state.spotLightMap,Ce.pointShadowMap.value=F.state.pointShadowMap,Ce.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Be,V.uniformsList=null,Be}function lh(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=$o.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function hh(w,N){const H=Re.get(w);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Of(w,N,H,V,F){N.isScene!==!0&&(N=dt),A.resetTextureUnits();const oe=N.fog,ue=V.isMeshStandardMaterial?N.environment:null,ye=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:cn,Ee=(V.isMeshStandardMaterial?k:M).get(V.envMap||ue),Ne=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Be=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ce=!!H.morphAttributes.position,et=!!H.morphAttributes.normal,at=!!H.morphAttributes.color;let Ft=Pi;V.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ft=v.toneMapping);const It=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,nt=It!==void 0?It.length:0,Ie=Re.get(V),Xt=p.state.lights;if(K===!0&&(Z===!0||w!==y)){const Qt=w===y&&V.id===S;ae.setState(V,w,Qt)}let ct=!1;V.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Xt.state.version||Ie.outputColorSpace!==ye||F.isBatchedMesh&&Ie.batching===!1||!F.isBatchedMesh&&Ie.batching===!0||F.isBatchedMesh&&Ie.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ie.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ie.instancing===!1||!F.isInstancedMesh&&Ie.instancing===!0||F.isSkinnedMesh&&Ie.skinning===!1||!F.isSkinnedMesh&&Ie.skinning===!0||F.isInstancedMesh&&Ie.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ie.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ie.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ie.instancingMorph===!1&&F.morphTexture!==null||Ie.envMap!==Ee||V.fog===!0&&Ie.fog!==oe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ae.numPlanes||Ie.numIntersection!==ae.numIntersection)||Ie.vertexAlphas!==Ne||Ie.vertexTangents!==Be||Ie.morphTargets!==Ce||Ie.morphNormals!==et||Ie.morphColors!==at||Ie.toneMapping!==Ft||Ie.morphTargetsCount!==nt)&&(ct=!0):(ct=!0,Ie.__version=V.version);let Dn=Ie.currentProgram;ct===!0&&(Dn=co(V,N,F));let ls=!1,mn=!1,ur=!1;const bt=Dn.getUniforms(),Sn=Ie.uniforms;if(be.useProgram(Dn.program)&&(ls=!0,mn=!0,ur=!0),V.id!==S&&(S=V.id,mn=!0),ls||y!==w){be.buffers.depth.getReversed()?(se.copy(w.projectionMatrix),Zp(se),$p(se),bt.setValue(D,"projectionMatrix",se)):bt.setValue(D,"projectionMatrix",w.projectionMatrix),bt.setValue(D,"viewMatrix",w.matrixWorldInverse);const ln=bt.map.cameraPosition;ln!==void 0&&ln.setValue(D,ve.setFromMatrixPosition(w.matrixWorld)),qe.logarithmicDepthBuffer&&bt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&bt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,mn=!0,ur=!0)}if(F.isSkinnedMesh){bt.setOptional(D,F,"bindMatrix"),bt.setOptional(D,F,"bindMatrixInverse");const Qt=F.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),bt.setValue(D,"boneTexture",Qt.boneTexture,A))}F.isBatchedMesh&&(bt.setOptional(D,F,"batchingTexture"),bt.setValue(D,"batchingTexture",F._matricesTexture,A),bt.setOptional(D,F,"batchingIdTexture"),bt.setValue(D,"batchingIdTexture",F._indirectTexture,A),bt.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&bt.setValue(D,"batchingColorTexture",F._colorsTexture,A));const wn=H.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Ue.update(F,H,Dn),(mn||Ie.receiveShadow!==F.receiveShadow)&&(Ie.receiveShadow=F.receiveShadow,bt.setValue(D,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Sn.envMap.value=Ee,Sn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(Sn.envMapIntensity.value=N.environmentIntensity),mn&&(bt.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ie.needsLights&&kf(Sn,ur),oe&&V.fog===!0&&fe.refreshFogUniforms(Sn,oe),fe.refreshMaterialUniforms(Sn,V,W,Q,p.state.transmissionRenderTarget[w.id]),$o.upload(D,lh(Ie),Sn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&($o.upload(D,lh(Ie),Sn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&bt.setValue(D,"center",F.center),bt.setValue(D,"modelViewMatrix",F.modelViewMatrix),bt.setValue(D,"normalMatrix",F.normalMatrix),bt.setValue(D,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Qt=V.uniformsGroups;for(let ln=0,Ra=Qt.length;ln<Ra;ln++){const zi=Qt[ln];U.update(zi,Dn),U.bind(zi,Dn)}}return Dn}function kf(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function zf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,N,H){Re.get(w.texture).__webglTexture=N,Re.get(w.depthTexture).__webglTexture=H;const V=Re.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){const H=Re.get(w);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0};const Hf=D.createFramebuffer();this.setRenderTarget=function(w,N=0,H=0){I=w,R=N,C=H;let V=!0,F=null,oe=!1,ue=!1;if(w){const Ee=Re.get(w);if(Ee.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(D.FRAMEBUFFER,null),V=!1;else if(Ee.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(Ee.__hasExternalTextures)A.rebindTextures(w,Re.get(w.texture).__webglTexture,Re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ce=w.depthTexture;if(Ee.__boundDepthTexture!==Ce){if(Ce!==null&&Re.has(Ce)&&(w.width!==Ce.image.width||w.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const Ne=w.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ue=!0);const Be=Re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Be[N])?F=Be[N][H]:F=Be[N],oe=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?F=Re.get(w).__webglMultisampledFramebuffer:Array.isArray(Be)?F=Be[H]:F=Be,P.copy(w.viewport),z.copy(w.scissor),O=w.scissorTest}else P.copy(ee).multiplyScalar(W).floor(),z.copy(ce).multiplyScalar(W).floor(),O=he;if(H!==0&&(F=Hf),be.bindFramebuffer(D.FRAMEBUFFER,F)&&V&&be.drawBuffers(w,F),be.viewport(P),be.scissor(z),be.setScissorTest(O),oe){const Ee=Re.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ee.__webglTexture,H)}else if(ue){const Ee=Re.get(w.texture),Ne=N;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.__webglTexture,H,Ne)}else if(w!==null&&H!==0){const Ee=Re.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ee.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(w,N,H,V,F,oe,ue){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(ye=ye[ue]),ye){be.bindFramebuffer(D.FRAMEBUFFER,ye);try{const Ee=w.texture,Ne=Ee.format,Be=Ee.type;if(!qe.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-V&&H>=0&&H<=w.height-F&&D.readPixels(N,H,V,F,Ve.convert(Ne),Ve.convert(Be),oe)}finally{const Ee=I!==null?Re.get(I).__webglFramebuffer:null;be.bindFramebuffer(D.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(w,N,H,V,F,oe,ue){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(ye=ye[ue]),ye){const Ee=w.texture,Ne=Ee.format,Be=Ee.type;if(!qe.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-V&&H>=0&&H<=w.height-F){be.bindFramebuffer(D.FRAMEBUFFER,ye);const Ce=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ce),D.bufferData(D.PIXEL_PACK_BUFFER,oe.byteLength,D.STREAM_READ),D.readPixels(N,H,V,F,Ve.convert(Ne),Ve.convert(Be),0);const et=I!==null?Re.get(I).__webglFramebuffer:null;be.bindFramebuffer(D.FRAMEBUFFER,et);const at=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Kp(D,at,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ce),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,oe),D.deleteBuffer(Ce),D.deleteSync(at),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,H=0){w.isTexture!==!0&&(Ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);const V=Math.pow(2,-H),F=Math.floor(w.image.width*V),oe=Math.floor(w.image.height*V),ue=N!==null?N.x:0,ye=N!==null?N.y:0;A.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,ue,ye,F,oe),be.unbindTexture()};const Gf=D.createFramebuffer(),Vf=D.createFramebuffer();this.copyTextureToTexture=function(w,N,H=null,V=null,F=0,oe=null){w.isTexture!==!0&&(Ls("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],N=arguments[2],oe=arguments[3]||0,H=null),oe===null&&(F!==0?(Ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=F,F=0):oe=0);let ue,ye,Ee,Ne,Be,Ce,et,at,Ft;const It=w.isCompressedTexture?w.mipmaps[oe]:w.image;if(H!==null)ue=H.max.x-H.min.x,ye=H.max.y-H.min.y,Ee=H.isBox3?H.max.z-H.min.z:1,Ne=H.min.x,Be=H.min.y,Ce=H.isBox3?H.min.z:0;else{const wn=Math.pow(2,-F);ue=Math.floor(It.width*wn),ye=Math.floor(It.height*wn),w.isDataArrayTexture?Ee=It.depth:w.isData3DTexture?Ee=Math.floor(It.depth*wn):Ee=1,Ne=0,Be=0,Ce=0}V!==null?(et=V.x,at=V.y,Ft=V.z):(et=0,at=0,Ft=0);const nt=Ve.convert(N.format),Ie=Ve.convert(N.type);let Xt;N.isData3DTexture?(A.setTexture3D(N,0),Xt=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),Xt=D.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),Xt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const ct=D.getParameter(D.UNPACK_ROW_LENGTH),Dn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ls=D.getParameter(D.UNPACK_SKIP_PIXELS),mn=D.getParameter(D.UNPACK_SKIP_ROWS),ur=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,It.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,It.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ne),D.pixelStorei(D.UNPACK_SKIP_ROWS,Be),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ce);const bt=w.isDataArrayTexture||w.isData3DTexture,Sn=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const wn=Re.get(w),Qt=Re.get(N),ln=Re.get(wn.__renderTarget),Ra=Re.get(Qt.__renderTarget);be.bindFramebuffer(D.READ_FRAMEBUFFER,ln.__webglFramebuffer),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ra.__webglFramebuffer);for(let zi=0;zi<Ee;zi++)bt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(w).__webglTexture,F,Ce+zi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(N).__webglTexture,oe,Ft+zi)),D.blitFramebuffer(Ne,Be,ue,ye,et,at,ue,ye,D.DEPTH_BUFFER_BIT,D.NEAREST);be.bindFramebuffer(D.READ_FRAMEBUFFER,null),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||Re.has(w)){const wn=Re.get(w),Qt=Re.get(N);be.bindFramebuffer(D.READ_FRAMEBUFFER,Gf),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vf);for(let ln=0;ln<Ee;ln++)bt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wn.__webglTexture,F,Ce+ln):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wn.__webglTexture,F),Sn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qt.__webglTexture,oe,Ft+ln):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qt.__webglTexture,oe),F!==0?D.blitFramebuffer(Ne,Be,ue,ye,et,at,ue,ye,D.COLOR_BUFFER_BIT,D.NEAREST):Sn?D.copyTexSubImage3D(Xt,oe,et,at,Ft+ln,Ne,Be,ue,ye):D.copyTexSubImage2D(Xt,oe,et,at,Ne,Be,ue,ye);be.bindFramebuffer(D.READ_FRAMEBUFFER,null),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Sn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Xt,oe,et,at,Ft,ue,ye,Ee,nt,Ie,It.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Xt,oe,et,at,Ft,ue,ye,Ee,nt,It.data):D.texSubImage3D(Xt,oe,et,at,Ft,ue,ye,Ee,nt,Ie,It):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,oe,et,at,ue,ye,nt,Ie,It.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,oe,et,at,It.width,It.height,nt,It.data):D.texSubImage2D(D.TEXTURE_2D,oe,et,at,ue,ye,nt,Ie,It);D.pixelStorei(D.UNPACK_ROW_LENGTH,ct),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Dn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ls),D.pixelStorei(D.UNPACK_SKIP_ROWS,mn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ur),oe===0&&N.generateMipmaps&&D.generateMipmap(Xt),be.unbindTexture()},this.copyTextureToTexture3D=function(w,N,H=null,V=null,F=0){return w.isTexture!==!0&&(Ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,w=arguments[2],N=arguments[3],F=arguments[4]||0),Ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,H,V,F)},this.initRenderTarget=function(w){Re.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),be.unbindTexture()},this.resetState=function(){R=0,C=0,I=null,be.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}function Td(s,e){if(e===Mp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===tl||e===Bu){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===tl)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Wv extends cr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kv(t)}),this.register(function(t){return new Zv(t)}),this.register(function(t){return new ry(t)}),this.register(function(t){return new oy(t)}),this.register(function(t){return new ay(t)}),this.register(function(t){return new Jv(t)}),this.register(function(t){return new Qv(t)}),this.register(function(t){return new ey(t)}),this.register(function(t){return new ty(t)}),this.register(function(t){return new jv(t)}),this.register(function(t){return new ny(t)}),this.register(function(t){return new $v(t)}),this.register(function(t){return new sy(t)}),this.register(function(t){return new iy(t)}),this.register(function(t){return new qv(t)}),this.register(function(t){return new cy(t)}),this.register(function(t){return new ly(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Or.extractUrlBase(e);o=Or.resolveURL(l,this.path)}else o=Or.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new af(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===mf){try{o[je.KHR_BINARY_GLTF]=new hy(e)}catch(d){i&&i(d);return}r=JSON.parse(o[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new wy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case je.KHR_MATERIALS_UNLIT:o[d]=new Yv;break;case je.KHR_DRACO_MESH_COMPRESSION:o[d]=new dy(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:o[d]=new uy;break;case je.KHR_MESH_QUANTIZATION:o[d]=new fy;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Xv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class qv{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new Le(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],cn);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ol(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new qn(h),l.distance=d;break;case"spot":l=new cf(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,di(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Yv{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return wt}extendParams(e,t,n){const i=[];e.color=new Le(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],cn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(i)}}class jv{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Kv{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(a,a)}return Promise.all(r)}}class Zv{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class $v{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Jv{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],cn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ct)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Qv{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class ey{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(a[0],a[1],a[2],cn),Promise.all(r)}}class ty{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class ny{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(a[0],a[1],a[2],cn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ct)),Promise.all(r)}}class iy{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class sy{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class ry{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class oy{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class ay{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class cy{constructor(e){this.name=je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}}class ly{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Tn.TRIANGLES&&l.mode!==Tn.TRIANGLE_STRIP&&l.mode!==Tn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(const g of d){const _=new He,m=new T,p=new qt,b=new T(1,1,1),E=new bm(g.geometry,g.material,u);for(let v=0;v<u;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&b.fromBufferAttribute(c.SCALE,v),E.setMatrixAt(v,_.compose(m,p,b));for(const v in c)if(v==="_COLOR_0"){const L=c[v];E.instanceColor=new il(L.array,L.itemSize,L.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);vt.prototype.copy.call(E,g),this.parser.assignFinalMaterial(E),f.push(E)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const mf="glTF",Er=12,Ad={JSON:1313821514,BIN:5130562};class hy{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Er),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Er,r=new DataView(e,Er);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Ad.JSON){const l=new Uint8Array(e,Er+o,a);this.content=n.decode(l)}else if(c===Ad.BIN){const l=Er+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class dy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const d=cl[h]||h.toLowerCase();a[d]=o[h]}for(const h in e.attributes){const d=cl[h]||h.toLowerCase();if(o[h]!==void 0){const u=n.accessors[e.attributes[h]],f=ks[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}d(f)},a,l,cn,u)})})}}class uy{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class fy{constructor(){this.name=je.KHR_MESH_QUANTIZATION}}class gf extends io{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,g=e*l,_=g-l,m=-2*f+3*u,p=f-u,b=1-m,E=p-u+d;for(let v=0;v!==a;v++){const L=o[_+v+a],R=o[_+v+c]*h,C=o[g+v+a],I=o[g+v]*h;r[v]=b*L+E*R+m*C+p*I}return r}}const py=new qt;class my extends gf{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return py.fromArray(r).normalize().toArray(r),r}}const Tn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ks={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Rd={9728:on,9729:yn,9984:Au,9985:Wo,9986:Lr,9987:fi},Cd={33071:Ri,33648:ea,10497:Ni},lc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gy={CUBICSPLINE:void 0,LINEAR:Yr,STEP:qr},hc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _y(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new it({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),s.DefaultMaterial}function Yi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function di(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const d=e[l];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;o.push(u)}if(i){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(u)}if(r){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],d=l[1],u=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function vy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function yy(s){let e;const t=s.extensions&&s.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+dc(t.attributes):e=s.indices+":"+dc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+dc(s.targets[n]);return e}function dc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ll(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function My(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Sy=new He;class wy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new va(this.options.manager):this.textureLoader=new Ym(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new af(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Yi(r,a,i),di(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Or.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=lc[i.type],a=ks[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new zt(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=lc[i.type],l=ks[i.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==d){const p=Math.floor(u/f),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let E=t.cache.get(b);E||(_=new l(a,p*f,i.count*f/h),E=new Zu(_,f/h),t.cache.add(b,E)),m=new Kr(E,c,u%f/h,g)}else a===null?_=new l(i.count*c):_=new l(a,u,i.count*c),m=new zt(_,c,g);if(i.sparse!==void 0){const p=lc.SCALAR,b=ks[i.sparse.indices.componentType],E=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,L=new b(o[1],E,i.sparse.count*p),R=new l(o[2],v,i.sparse.count*c);a!==null&&(m=new zt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,I=L.length;C<I;C++){const S=L[C];if(m.setX(S,R[C*c]),c>=2&&m.setY(S,R[C*c+1]),c>=3&&m.setZ(S,R[C*c+2]),c>=4&&m.setW(S,R[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Rd[u.magFilter]||yn,h.minFilter=Rd[u.minFilter]||fi,h.wrapS=Cd[u.wrapS]||Ni,h.wrapT=Cd[u.wrapT]||Ni,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==on&&h.minFilter!==yn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;const u=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(u),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(_){const m=new kt(_);m.needsUpdate=!0,u(m)}),t.load(Or.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),di(d,o),d.userData.mimeType=o.mimeType||My(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Pl,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Ll,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return it}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[je.KHR_MATERIALS_UNLIT]){const d=i[je.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{const d=r.pbrMetallicRoughness||{};if(a.color=new Le(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],cn),a.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,Ct)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Pt);const h=r.alphaMode||hc.OPAQUE;if(h===hc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===hc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==wt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new De(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==wt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==wt){const d=r.emissiveFactor;a.emissive=new Le().setRGB(d[0],d[1],d[2],cn)}return r.emissiveTexture!==void 0&&o!==wt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(l).then(function(){const d=new o(a);return r.name&&(d.name=r.name),di(d,r),t.associations.set(d,{materials:e}),r.extensions&&Yi(i,d,r),d})}createUniqueName(e){const t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ld(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=yy(l),d=i[h];if(d)o.push(d.promise);else{let u;l.extensions&&l.extensions[je.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Ld(new Nt,l,t),i[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?_y(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],m=o[f];let p;const b=l[f];if(m.mode===Tn.TRIANGLES||m.mode===Tn.TRIANGLE_STRIP||m.mode===Tn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Sm(_,b):new X(_,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Tn.TRIANGLE_STRIP?p.geometry=Td(p.geometry,Bu):m.mode===Tn.TRIANGLE_FAN&&(p.geometry=Td(p.geometry,tl));else if(m.mode===Tn.LINES)p=new ef(_,b);else if(m.mode===Tn.LINE_STRIP)p=new Il(_,b);else if(m.mode===Tn.LINE_LOOP)p=new Rm(_,b);else if(m.mode===Tn.POINTS)p=new tf(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&vy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),di(p,r),m.extensions&&Yi(i,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Yi(i,d[0],r),d[0];const u=new St;r.extensions&&Yi(i,u,r),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new rn(Fe.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Fl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),di(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const d=o[l];if(d){a.push(d);const u=new He;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Rl(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],g=d[2],_=d[3],m=d[4],p=[];for(let b=0,E=u.length;b<E;b++){const v=u[b],L=f[b],R=g[b],C=_[b],I=m[b];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const S=n._createAnimationTracks(v,L,R,C,I);if(S)for(let y=0;y<S.length;y++)p.push(S[y])}return new rl(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,Sy)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Ju:l.length>1?h=new St:l.length===1?h=l[0]:h=new vt,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=o),di(h,r),r.extensions&&Yi(n,h,r),r.matrix!==void 0){const d=new He;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new St;n.name&&(r.name=i.createUniqueName(n.name)),di(r,n),n.extensions&&Yi(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,d=c.length;h<d;h++)r.add(c[h]);const l=h=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof Wn||u instanceof kt)&&d.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];bi[r.path]===bi.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(a);let l;switch(bi[r.path]){case bi.weights:l=$s;break;case bi.rotation:l=Js;break;case bi.position:case bi.scale:l=Qs;break;default:switch(n.itemSize){case 1:l=$s;break;case 2:case 3:default:l=Qs;break}break}const h=i.interpolation!==void 0?gy[i.interpolation]:Yr,d=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const g=new l(c[u]+"."+bi[r.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ll(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Js?my:gf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ey(s,e,t){const n=e.attributes,i=new pn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new T(c[0],c[1],c[2]),new T(l[0],l[1],l[2])),a.normalized){const h=ll(ks[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new T,c=new T;for(let l=0,h=r.length;l<h;l++){const d=r[l];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const _=ll(ks[u.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Qn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Ld(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=cl[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Je.workingColorSpace!==cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),di(s,e),Ey(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?xy(s,e.targets,t):s})}function by(s){const e=new Map,t=new Map,n=s.clone();return _f(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function _f(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)_f(s.children[n],e.children[n],t)}const Tt=26,zl=new va;function li(s,e=8,t=8){const n=zl.load(s);return n.wrapS=n.wrapT=Ni,n.repeat.set(e,t),n.colorSpace=Ct,n}function br(s){const e=zl.load(s);return e.colorSpace=Ct,e}function uc(s,e=1,t=1,n=!0){const i=zl.load(s);return i.wrapS=i.wrapT=Ni,i.repeat.set(e,t),n&&(i.colorSpace=Ct),i}class Ty{constructor(e){this.scene=e,this.areaGroup=new St,e.add(this.areaGroup),this.tex={forestFloor:li("./textures/forest_floor.jpg",10,10),mossyRock:li("./textures/mossy_rock.jpg",2,2),treeBark:li("./textures/tree_bark.jpg",2,4),deadTree:br("./textures/dead_tree.png"),forestBackdrop:li("./textures/forest_backdrop.jpg",3,1),rustyMetal:li("./textures/rusty_metal.jpg",2,2),stainedConcrete:li("./textures/stained_concrete.jpg",8,8),stainedConcreteWall:li("./textures/stained_concrete.jpg",2,1),chainlink:li("./textures/chainlink_fence.png",3,1),baseBackdrop:li("./textures/base_backdrop.jpg",3,1),fireFlame:br("./textures/fx_rage_flame.png"),fireExp:br("./textures/fx_exp_fire.png"),smoke:br("./textures/fx_smoke.png"),smoke2:br("./textures/fx_smoke2.png"),fireGlow:this._makeFireGlowTex()},this.hemi=new Vm(10465992,3158840,1.35),e.add(this.hemi),this.moonLight=new ol(13951728,2.25),this.moonLight.position.set(18,34,16),this.moonLight.castShadow=!0,this.moonLight.shadow.mapSize.set(2048,2048),this.moonLight.shadow.camera.near=4,this.moonLight.shadow.camera.far=95;const t=32;this.moonLight.shadow.camera.left=-t,this.moonLight.shadow.camera.right=t,this.moonLight.shadow.camera.top=t,this.moonLight.shadow.camera.bottom=-t,this.moonLight.shadow.bias=-5e-4,e.add(this.moonLight),this.rimLight=new ol(13689589,2.05),this.rimLight.position.set(-22,15,-24),e.add(this.rimLight);const n=620,i=new Float32Array(n*6);for(let r=0;r<n;r++){const o=(Math.random()-.5)*66,a=Math.random()*26,c=(Math.random()-.5)*66,l=r*6;i[l]=o,i[l+1]=a,i[l+2]=c,i[l+3]=o-.14,i[l+4]=a-.95,i[l+5]=c-.08}this.rainGeo=new Nt,this.rainGeo.setAttribute("position",new zt(i,3)),this.rain=new ef(this.rainGeo,new Ll({color:12109004,transparent:!0,opacity:.25})),e.add(this.rain),this.currentArea=0,this.isLinear=!1,this.pickups=[],this.colliders=[],this.fireFlames=[],this.fireLights=[],this.smokePuffs=[],this.emberPoints=null,this.emberData=null,this.weaponTemplates={}}setWeaponTemplates(e){this.weaponTemplates=e}clearArea(){for(;this.areaGroup.children.length>0;)this.areaGroup.remove(this.areaGroup.children[0]);this.pickups=[],this.colliders=[],this.fireFlames=[],this.fireLights=[],this.smokePuffs=[],this.emberPoints=null,this.emberData=null,this.isLinear=!1}loadArea(e){this.clearArea(),this.currentArea=e,e===1?this._buildForest():e===2?this._buildMilitaryBase():e===4?this._buildBurningTown():this._buildFinalSanctum()}_makePbrMat(e,t=1,n=1,i={}){const r="./textures/pbr/"+e,o={map:uc(r+"_albedo.jpg",t,n,!0),normalMap:uc(r+"_normal.png",t,n,!1),normalScale:new De(i.normalScale??1.15,i.normalScale??1.15),roughness:i.roughness??.92,metalness:i.metalness??.08,color:i.color??16777215,side:i.side??Jn};return i.skipRoughnessMap||(o.roughnessMap=uc(r+"_roughness.jpg",t,n,!1)),new it(o)}getPlayerSpawn(){return this.currentArea===4?{x:0,y:0,z:50,yaw:Math.PI}:{x:0,y:0,z:8,yaw:Math.PI}}getCorridorHalfWidth(e){return e<-26?16.5:e<-4?7.4:e<24?11.2:7.6}constrainPosition(e,t=.85){if(!this.isLinear){const i=Math.hypot(e.x,e.z),r=Tt-1.2;i>r&&(e.x=e.x/i*r,e.z=e.z/i*r);return}e.z>54-t&&(e.z=54-t),e.z<-57.5+t&&(e.z=-57.5+t);const n=this.getCorridorHalfWidth(e.z)-t;e.x>n&&(e.x=n),e.x<-n&&(e.x=-n);for(let i=0;i<this.colliders.length;i++){const r=this.colliders[i],o=Math.max(r.minX,Math.min(e.x,r.maxX)),a=Math.max(r.minZ,Math.min(e.z,r.maxZ)),c=e.x-o,l=e.z-a,h=c*c+l*l;if(h<t*t)if(h>1e-5){const d=Math.sqrt(h);e.x=o+c/d*t,e.z=a+l/d*t}else{const d=Math.abs(e.x-r.minX),u=Math.abs(r.maxX-e.x),f=Math.abs(e.z-r.minZ),g=Math.abs(r.maxZ-e.z),_=Math.min(d,u,f,g);_===d?e.x=r.minX-t:_===u?e.x=r.maxX+t:_===f?e.z=r.minZ-t:e.z=r.maxZ+t}}}getBurningTownEncounters(){return[{arch:"ninja",x:-2.4,z:36,zone:1},{arch:"ninja",x:2.6,z:34,zone:1},{arch:"cyber_hound",x:.2,z:29,zone:1},{arch:"guard_g11",x:-4.2,z:14,zone:2},{arch:"guard_g11",x:4.5,z:12,zone:2},{arch:"ninja",x:-1.5,z:8,zone:2},{arch:"sniper",x:5.5,z:3,zone:2},{arch:"cyber_hound",x:-2.5,z:-10,zone:3},{arch:"guard_rocket",x:2.2,z:-15,zone:3},{arch:"ninja",x:-1,z:-19,zone:3},{arch:"ninja",x:-5.5,z:-38,zone:4},{arch:"guard_g11",x:5.2,z:-40,zone:4},{arch:"cyber_hound",x:0,z:-43,zone:4},{arch:"sniper",x:-3,z:-49,zone:4},{arch:"reaper_elite",x:1.5,z:-48,zone:4}]}_addBackdropCylinder(e,t=16777215,n=46,i=64){const r=new st(i,i,n,36,1,!0),o=new wt({map:e,color:t,side:$t,fog:!1}),a=new X(r,o);a.position.y=n*.36,this.areaGroup.add(a)}_addSodiumFloodlight(e,t=Tt+1.2,n=38){const i=Math.cos(e)*t,r=Math.sin(e)*t,o=new it({color:2500646,roughness:.72,metalness:.65}),a=new St;a.position.set(i,0,r),a.rotation.y=-e+Math.PI/2;const c=new X(new st(.14,.22,8.2,8),o);c.position.y=4.1,c.castShadow=!0,a.add(c);const l=new X(new _e(1.4,.42,.7),o);l.position.set(0,8.2,-.35),a.add(l);const h=new X(new _e(1.15,.22,.16),new wt({color:16765324}));h.position.set(0,8.15,-.72),a.add(h),this.areaGroup.add(a);const d=new qn(16758114,n,30,1.5);d.position.set(Math.cos(e)*(t-2),7.6,Math.sin(e)*(t-2)),this.areaGroup.add(d)}_addWeaponCratePickup(e,t,n,i){const r=new it({map:this.tex.rustyMetal,color:10660760,roughness:.74,metalness:.22}),o=new X(new _e(1.8,.75,1),r);o.position.set(e,.375,t),o.castShadow=!0,o.receiveShadow=!0,this.areaGroup.add(o);const a=this.weaponTemplates[n];let c=null;a&&(c=a.clone(!0),c.scale.setScalar(1.35),c.position.set(e,1.12,t),this.areaGroup.add(c));const l=new qn(14267244,6,5.5,1.6);l.position.set(e,1.6,t),this.areaGroup.add(l),this.pickups.push({x:e,z:t,weaponKey:n,label:i,prop:c,light:l,active:!0,respawnTimer:0})}_buildForest(){this.scene.background=new Le(725010),this.scene.fog=new Ds(1120542,.017),this.hemi.color.setHex(9744064),this.hemi.groundColor.setHex(2897450),this.hemi.intensity=1.85,this.moonLight.color.setHex(13361390),this.moonLight.intensity=3.1,this._addBackdropCylinder(this.tex.forestBackdrop,11057344,44,62);const e=new X(new st(Tt+4,Tt+5,1,48),new it({map:this.tex.forestFloor,roughness:.86,metalness:.05}));e.position.y=-.5,e.receiveShadow=!0,this.areaGroup.add(e);const t=new it({map:this.tex.treeBark,roughness:.92}),n=new it({map:this.tex.mossyRock,roughness:.88}),i=new it({map:this.tex.deadTree,transparent:!0,alphaTest:.35,side:Pt,roughness:.9});for(let r=0;r<24;r++){const o=r/24*Math.PI*2+r%2*.08,a=Tt+1.2+r%3*2.2,c=Math.cos(o)*a,l=Math.sin(o)*a;if(r%2===0){const h=11+r%4*2.2,d=h*.76,u=new X(new Ot(d,h),i);u.position.set(c,h*.46,l),u.rotation.y=o+Math.PI*.5;const f=u.clone();f.rotation.y=o,this.areaGroup.add(u,f)}else{const h=new X(new st(.42,.72,13,8),t);h.position.set(c,6.2,l),h.rotation.z=(r%3-1)*.06,h.castShadow=!0,h.receiveShadow=!0,this.areaGroup.add(h)}}for(let r=0;r<14;r++){const o=r/14*Math.PI*2+.22,a=Tt-.8+r%2*1.6,c=1.6+r%3*.8,l=1.1+r%2*.9,h=new X(new oa(1,1),n);h.scale.set(c,l,c*.85),h.position.set(Math.cos(o)*a,l*.45,Math.sin(o)*a),h.rotation.set(r*.5,r*1.1,0),h.castShadow=!0,h.receiveShadow=!0,this.areaGroup.add(h)}for(let r=0;r<4;r++){const o=r/4*Math.PI*2+Math.PI/4,a=Math.cos(o)*(Tt-4.5),c=Math.sin(o)*(Tt-4.5),l=new X(new _e(.6,2.2,.6),n);l.position.set(a,1.1,c),l.castShadow=!0,this.areaGroup.add(l);const h=new qn(14261074,16,18,1.6);h.position.set(a,2.5,c),this.areaGroup.add(h)}}_buildMilitaryBase(){this.scene.background=new Le(856082),this.scene.fog=new Ds(1317150,.014),this.hemi.color.setHex(9081754),this.hemi.groundColor.setHex(2434080),this.moonLight.color.setHex(13161176),this.hemi.intensity=1.75,this.moonLight.intensity=2.75,this._addBackdropCylinder(this.tex.baseBackdrop,10134700,46,64);const e=new X(new st(Tt+3,Tt+4,1,48),new it({map:this.tex.stainedConcrete,color:7238512,roughness:.56,metalness:.22}));e.position.y=-.5,e.receiveShadow=!0,this.areaGroup.add(e);const t=new it({map:this.tex.stainedConcreteWall,roughness:.85}),n=new it({map:this.tex.rustyMetal,roughness:.72,metalness:.45}),i=new it({map:this.tex.chainlink,transparent:!0,alphaTest:.3,side:Pt,roughness:.6,metalness:.65}),r=new it({color:6051652,roughness:.94}),o=20;for(let c=0;c<o;c++){const l=c/o*Math.PI*2,h=Math.cos(l)*(Tt+.9),d=Math.sin(l)*(Tt+.9),u=new X(new Ot(8.4,4.2),i);if(u.position.set(h,2.6,d),u.rotation.y=-l+Math.PI/2,this.areaGroup.add(u),c%2===0){const f=new X(new _e(5.5,1.3,.95),t);f.position.set(Math.cos(l)*(Tt+.2),.65,Math.sin(l)*(Tt+.2)),f.rotation.y=-l+Math.PI/2,f.castShadow=!0,f.receiveShadow=!0,this.areaGroup.add(f)}}const a=[{x:-16,z:-15,ry:.45},{x:17,z:-13,ry:-.6},{x:-17,z:14,ry:-.35},{x:15,z:16,ry:.8}];for(const c of a){const l=new X(new _e(6.2,2.9,2.6),n);l.position.set(c.x,1.45,c.z),l.rotation.y=c.ry,l.castShadow=!0,l.receiveShadow=!0,this.areaGroup.add(l)}for(let c=0;c<6;c++){const l=c/6*Math.PI*2+.5,h=13.5,d=new X(new _e(3.2,.9,.95),r);d.position.set(Math.cos(l)*h,.45,Math.sin(l)*h),d.rotation.y=-l+Math.PI/2,d.castShadow=!0,d.receiveShadow=!0,this.areaGroup.add(d)}for(let c=0;c<4;c++)this._addSodiumFloodlight(c/4*Math.PI*2+Math.PI/4,Tt+1.1,44);this._addWeaponCratePickup(-9.5,0,"shell_railgun","SHELL RAILGUN OVERDRIVE"),this._addWeaponCratePickup(9.5,0,"organic_rifle","ORGANIC RIFLE OVERDRIVE")}_buildFinalSanctum(){this.scene.background=new Le(789262),this.scene.fog=new Ds(1315350,.018),this.hemi.color.setHex(9210520),this.hemi.groundColor.setHex(2498338),this.moonLight.color.setHex(13946070),this.moonLight.intensity=1.95,this._addBackdropCylinder(this.tex.baseBackdrop,8156288,48,66);const e=new X(new st(Tt+3,Tt+4,1,48),new it({map:this.tex.stainedConcrete,color:6051930,roughness:.48,metalness:.28}));e.position.y=-.5,e.receiveShadow=!0,this.areaGroup.add(e);const t=new X(new no(10.5,11.1,48),new wt({color:9076316,transparent:!0,opacity:.35,side:Pt}));t.rotation.x=-Math.PI/2,t.position.y=.02,this.areaGroup.add(t);const n=new it({map:this.tex.stainedConcreteWall,roughness:.85}),i=new it({map:this.tex.rustyMetal,roughness:.72,metalness:.5}),r=new it({map:this.tex.chainlink,transparent:!0,alphaTest:.3,side:Pt,roughness:.65,metalness:.6});for(let o=0;o<16;o++){const a=o/16*Math.PI*2,c=Math.cos(a)*(Tt+.6),l=Math.sin(a)*(Tt+.6);if(o%2===0){const h=new X(new _e(2.2,7.5,2.2),n);h.position.set(c,3.75,l),h.rotation.y=-a,h.castShadow=!0,h.receiveShadow=!0,this.areaGroup.add(h)}else{const h=new X(new Ot(9.6,4.4),r);h.position.set(c,2.2,l),h.rotation.y=-a+Math.PI/2,this.areaGroup.add(h)}}for(const o of[-1,1]){const a=new X(new _e(7,3.4,3.8),i);a.position.set(o*18,1.7,-14),a.rotation.y=o*-.4,a.castShadow=!0,this.areaGroup.add(a)}for(let o=0;o<4;o++)this._addSodiumFloodlight(o/4*Math.PI*2,Tt+1.1,46);this._addWeaponCratePickup(0,-12,"shell_railgun","SHELL RAILGUN OVERDRIVE")}_makeFireGlowTex(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,72,4,64,64,60);n.addColorStop(0,"rgba(255, 245, 190, 1.0)"),n.addColorStop(.28,"rgba(255, 150, 36, 0.85)"),n.addColorStop(.62,"rgba(220, 58, 12, 0.35)"),n.addColorStop(1,"rgba(80, 10, 0, 0.0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const i=new Cm(e);return i.colorSpace=Ct,i}_addColliderBox(e,t,n,i){this.colliders.push({minX:e-n*.5,maxX:e+n*.5,minZ:t-i*.5,maxZ:t+i*.5})}_addFireCluster(e,t,n,i=1,r=!1,o=24){const a=new St;a.position.set(e,t,n);const c=new X(new st(.32*i,.42*i,.14*i,8),new it({color:2756616,emissive:16731152,emissiveIntensity:1.4,roughness:.9}));c.position.y=.06*i,a.add(c);const l=new Fr({map:this.tex.fireGlow,color:16742432,transparent:!0,opacity:.52,blending:Kn,depthWrite:!1}),h=new Zo(l);h.position.set(0,.65*i,0),h.scale.set(2.3*i,2.5*i,1),a.add(h),this.fireFlames.push({mesh:h,baseX:0,baseY:.65*i,baseZ:0,baseW:2.3*i,baseH:2.5*i,baseOpacity:.52,phase:Math.random()*Math.PI*2,speed:6.5+Math.random()*3.5});const d=[{tex:this.tex.fireFlame,color:16734744,ox:-.18,oy:.85,oz:.1,w:1.35,h:2.15,op:.86,spd:9.2},{tex:this.tex.fireFlame,color:16754216,ox:.18,oy:.95,oz:-.1,w:1.15,h:1.95,op:.82,spd:11.4},{tex:this.tex.fireExp,color:16767076,ox:0,oy:.62,oz:0,w:.98,h:1.35,op:.78,spd:13.5}];for(const u of d){const f=new Fr({map:u.tex,color:u.color,transparent:!0,opacity:u.op,blending:Kn,depthWrite:!1}),g=new Zo(f),_=u.ox*i,m=u.oy*i,p=u.oz*i;g.position.set(_,m,p),g.scale.set(u.w*i,u.h*i,1),a.add(g),this.fireFlames.push({mesh:g,baseX:_,baseY:m,baseZ:p,baseW:u.w*i,baseH:u.h*i,baseOpacity:u.op,phase:Math.random()*Math.PI*2,speed:u.spd+Math.random()*2.5})}for(let u=0;u<3;u++){const f=new Fr({map:u%2===0?this.tex.smoke:this.tex.smoke2,color:1775125,transparent:!0,opacity:.28,depthWrite:!1}),g=new Zo(f);g.position.set(e,t+1.4+u*1.6,n),g.scale.setScalar(1.4*i),this.areaGroup.add(g),this.smokePuffs.push({mesh:g,originX:e+(Math.random()-.5)*.35*i,originY:t+.9*i,originZ:n+(Math.random()-.5)*.35*i,life:u/3+Math.random()*.2,speed:.19+Math.random()*.09,scale:i})}if(this.areaGroup.add(a),r){const u=new qn(16739106,o,24*Math.max(1,i*.85),1.55);u.position.set(e,t+1.8*i,n),this.areaGroup.add(u),this.fireLights.push({light:u,baseIntensity:o,phase:Math.random()*Math.PI*2})}}_addBurningBuilding(e,t,n,i,r,o,a,c=1){const l=new St;l.position.set(e,0,t);const h=.82,d=i*.52,u=i*.48,f=.42,g=new X(new _e(n+.35,h,r+.35),a.stone);g.position.y=h*.5,g.castShadow=!0,g.receiveShadow=!0,l.add(g);const _=o*(n*.5+.42),m=new X(new _e(.75,.36,2.3),a.stone);m.position.set(_,.18,0),m.receiveShadow=!0,l.add(m);const p=new X(new _e(n,d,r),a.woodWeathered);p.position.y=h+d*.5,p.castShadow=!0,p.receiveShadow=!0,l.add(p);const b=n+f,E=r+.25,v=new X(new _e(b,u,E),a.plaster);v.position.set(o*f*.35,h+d+u*.5,0),v.castShadow=!0,v.receiveShadow=!0,l.add(v);const L=new X(new _e(b+.35,.3,E+.35),a.woodCharred);L.position.set(o*f*.35,h+d,0),L.castShadow=!0,l.add(L);const R=o*(n*.5+.04),C=o*(b*.5+f*.35+.04);for(let K=-r*.38;K<=r*.39;K+=r*.25){const Z=new X(new _e(.45,.24,.22),a.woodCharred);Z.position.set(o*(n*.5+.14),h+d-.18,K),l.add(Z)}const I=new _e(.32,d+.15,.32),S=new _e(.28,u+.15,.28);for(const K of[-r*.48,-r*.16,r*.16,r*.48]){const Z=new X(I,a.woodCharred);Z.position.set(o*(n*.5-.04),h+d*.5,K),l.add(Z);const se=new X(S,a.woodCharred);se.position.set(C-o*.06,h+d+u*.5,K),l.add(se)}for(const K of[-r*.48,r*.48]){const Z=new X(new _e(.34,i+.2,.34),a.woodCharred);Z.position.set(-o*(n*.5-.05),h+i*.5,K),l.add(Z)}for(const K of[-r*.33,r*.33]){const Z=new X(new _e(.14,u*.92,.18),a.woodCharred);Z.position.set(C-o*.02,h+d+u*.5,K),Z.rotation.x=K<0?.52:-.52,l.add(Z)}const y=Math.min(2.15,d-.32),P=1.45,z=new X(new Ot(P,y),new wt({color:2492675}));z.position.set(R,h+y*.5,0),z.rotation.y=o>0?Math.PI/2:-Math.PI/2,l.add(z);const O=new X(new Ot(P*.86,y*.55),new wt({color:14239759,transparent:!0,opacity:.72}));O.position.set(R+o*.02,h+y*.34,0),O.rotation.y=o>0?Math.PI/2:-Math.PI/2,l.add(O);for(const K of[-P*.52,P*.52]){const Z=new X(new _e(.24,y+.15,.2),a.woodCharred);Z.position.set(R+o*.06,h+y*.5,K),l.add(Z)}const J=new X(new _e(.3,.24,P+.55),a.woodCharred);J.position.set(R+o*.08,h+y+.08,0),l.add(J);const $=new X(new _e(.1,y*.94,P*.55),a.woodWeathered);$.position.set(R+o*.26,h+y*.47,-P*.34),$.rotation.y=o*.65,l.add($);const Y=new X(new _e(1.15,.16,P+1.15),a.woodCharred);Y.position.set(R+o*.52,h+y+.32,0),Y.rotation.z=-o*.28,Y.castShadow=!0,l.add(Y);const Q=(K,Z,se,pe,ve,ke)=>{const dt=o>0?Math.PI/2:-Math.PI/2,Ze=new wt({color:ke?13124364:1446420}),Mt=new X(new Ot(pe,ve),Ze);if(Mt.position.set(K+o*.01,Z,se),Mt.rotation.y=dt,l.add(Mt),ke){const be=new X(new Ot(pe*.72,ve*.58),new wt({color:16747556,transparent:!0,opacity:.78}));be.position.set(K+o*.025,Z-ve*.08,se),be.rotation.y=dt,l.add(be)}const D=new X(new _e(.28,.14,pe+.36),a.woodCharred);D.position.set(K+o*.08,Z-ve*.5-.05,se),l.add(D);const Jt=new X(new _e(.24,.14,pe+.3),a.woodCharred);Jt.position.set(K+o*.06,Z+ve*.5+.05,se),l.add(Jt);for(const be of[-1,1]){const tt=new X(new _e(.2,ve+.12,.13),a.woodCharred);tt.position.set(K+o*.05,Z,se+be*(pe*.5+.04)),l.add(tt)}const Xe=new X(new _e(.08,ve,.08),a.woodCharred);Xe.position.set(K+o*.06,Z,se),l.add(Xe);const qe=new X(new _e(.08,.08,pe),a.woodCharred);qe.position.set(K+o*.06,Z,se),l.add(qe);for(const be of[-1,1]){const tt=new X(new _e(.08,ve*.96,pe*.46),a.woodWeathered);tt.position.set(K+o*.14,Z,se+be*(pe*.72)),tt.rotation.y=o*be*.38,l.add(tt)}};Q(C,h+d+u*.52,-r*.28,1.15,.95,!0),Q(C,h+d+u*.52,r*.28,1.15,.95,c>1.05),Q(R,h+d*.54,r*.3,1.05,.85,!0);const W=.5,B=b*.72,q=h+i+.95,ee=new _e(B,.26,E+1.45),ce=new X(ee,a.woodCharred);ce.position.set(o*f*.35-b*.27,q,0),ce.rotation.z=W,ce.castShadow=!0,l.add(ce);const he=new X(ee,a.woodCharred);he.position.set(o*f*.35+b*.27,q,0),he.rotation.z=-W,he.castShadow=!0,l.add(he);for(let K=-r*.44;K<=r*.45;K+=1.45){const Z=new X(new _e(.95,.15,.15),a.woodCharred);Z.position.set(C+o*.38,h+i+.12,K),Z.rotation.z=-o*W,l.add(Z)}const G=new X(new _e(.42,.44,E+1.85),a.metalWorn);G.position.set(o*f*.35,h+i+1.8,0),l.add(G);for(const K of[-1,1]){const Z=new X(new _e(.36,.58,.45),a.metalWorn);Z.position.set(o*f*.35,h+i+2.02,K*(E*.5+.85)),Z.rotation.x=K*-.25,l.add(Z)}this.areaGroup.add(l),c>0&&(this._addFireCluster(e+o*(n*.28),h+i+.55,t+(Math.random()-.5)*r*.35,1.25*c,!1),this._addFireCluster(e+o*(n*.55),h+d+.35,t-r*.28,.78*c,!1))}_buildBurningTown(){this.isLinear=!0,this.scene.background=new Le(853767),this.scene.fog=new Ds(1444874,.0145),this.hemi.color.setHex(8152160),this.hemi.groundColor.setHex(2626832),this.hemi.intensity=1.25,this.moonLight.color.setHex(12890274),this.moonLight.intensity=1.75;const e={stoneRoad:this._makePbrMat("stone",4,24,{roughness:.86,color:9472130}),stone:this._makePbrMat("stone",2,2,{roughness:.9,color:8551285}),dirt:this._makePbrMat("dirt_packed",10,24,{roughness:1,metalness:0,skipRoughnessMap:!0,color:6442558}),forestTrail:this._makePbrMat("dirt_packed",3,8,{roughness:1,metalness:0,skipRoughnessMap:!0,color:7165506}),forestFloor:this._makePbrMat("foliage_forest_floor",14,14,{roughness:1,metalness:0,skipRoughnessMap:!0,color:7308642}),woodCharred:this._makePbrMat("wood_charred",2,2,{roughness:.92,color:8154984}),woodWeathered:this._makePbrMat("wood_weathered",2,2,{roughness:.88,color:9206892}),plaster:this._makePbrMat("stone",3,2,{roughness:.95,color:5984326}),metalWorn:this._makePbrMat("metal_worn",2,2,{roughness:.56,metalness:.68,color:10000020})},t=new X(new Ot(48,86),e.dirt);t.rotation.x=-Math.PI/2,t.position.set(0,-.04,19),t.receiveShadow=!0,this.areaGroup.add(t);const n=new X(new Ot(10.6,82),e.stoneRoad);n.rotation.x=-Math.PI/2,n.position.set(0,0,17),n.receiveShadow=!0,this.areaGroup.add(n);for(const B of[-1,1]){const q=new X(new _e(.65,.24,34),e.stone);q.position.set(B*5.6,.12,41),q.receiveShadow=!0,this.areaGroup.add(q);const ee=new X(new _e(.65,.24,21),e.stone);ee.position.set(B*5.6,.12,-13.5),ee.receiveShadow=!0,this.areaGroup.add(ee);for(const[ce,he]of[[28,50],[-20,-6]]){const G=he-ce,K=(ce+he)*.5;for(const Z of[.42,.82]){const se=new X(new _e(.12,.12,G),e.woodWeathered);se.position.set(B*6.3,Z,K),this.areaGroup.add(se)}for(let Z=ce;Z<=he;Z+=3.2){const se=new X(new _e(.18,1.05,.18),e.woodCharred);se.position.set(B*6.3,.52,Z),se.castShadow=!0,this.areaGroup.add(se)}}}const i=new X(new Ot(66,56),e.forestFloor);i.rotation.x=-Math.PI/2,i.position.set(0,-.01,-51.5),i.receiveShadow=!0,this.areaGroup.add(i);const r=[{x:0,z:-27.5,w:4.4,d:8.5,rot:0},{x:-.3,z:-34.5,w:3.6,d:8.5,rot:.08},{x:-.6,z:-41.5,w:3.2,d:8.5,rot:.04},{x:-.2,z:-48.5,w:2.9,d:8.5,rot:-.08},{x:.3,z:-55,w:2.6,d:8,rot:-.05}];for(const B of r){const q=new X(new Ot(B.w,B.d),e.forestTrail);q.rotation.x=-Math.PI/2,q.rotation.z=B.rot,q.position.set(B.x,.012,B.z),q.receiveShadow=!0,this.areaGroup.add(q)}for(const B of[-1,1]){const q=new X(new _e(1.4,6.2,1.4),e.woodCharred);q.position.set(B*5.2,3.1,55.5),q.castShadow=!0,this.areaGroup.add(q);const ee=new X(new _e(8,3.4,1.2),e.stone);ee.position.set(B*9.8,1.7,55.5),ee.castShadow=!0,this.areaGroup.add(ee)}const o=new X(new _e(13.2,.85,1.6),e.woodCharred);o.position.set(0,5.9,55.5),o.castShadow=!0,this.areaGroup.add(o),this._addBurningBuilding(-11.8,45,7,5,9.5,1,e,1.05),this._addBurningBuilding(11.8,44,7,4.6,9,-1,e,.95),this._addBurningBuilding(-11.6,33,6.8,5.6,9.8,1,e,1.15),this._addBurningBuilding(11.6,32,6.8,5.2,9.2,-1,e,1.1),this._addBurningBuilding(-15.5,16,7.2,5.8,10.5,1,e,1.15),this._addBurningBuilding(15.5,15,7.2,5.4,10,-1,e,1.05),this._addBurningBuilding(-15.8,3,7.6,6.2,11,1,e,1.2),this._addBurningBuilding(15.8,2,7.6,5,10.5,-1,e,1.1),this._addBurningBuilding(-11.4,-12,6.8,5.4,10.2,1,e,1.15),this._addBurningBuilding(11.4,-13,6.8,5.8,10.2,-1,e,1.1);const a=new X(new _e(16.5,.52,.6),e.woodCharred);a.position.set(0,4.7,-11),a.rotation.z=.08,a.castShadow=!0,this.areaGroup.add(a),this._addFireCluster(-2.4,4.6,-11,.85,!1),this._addFireCluster(2.6,4.9,-11,.8,!1);const c=(B,q,ee=0,ce=!0)=>{const he=new St;he.position.set(B,0,q),he.rotation.y=ee;const G=new X(new _e(2.5,.18,1.35),e.woodWeathered);G.position.set(0,.56,0),G.rotation.z=.16,G.castShadow=!0,G.receiveShadow=!0,he.add(G);for(const pe of[-.62,.62]){const ve=new X(new _e(2.5,.42,.1),e.woodCharred);ve.position.set(0,.82,pe),ve.rotation.z=.16,he.add(ve)}const K=new X(new Br(.48,.07,6,12),e.woodWeathered);K.position.set(-.3,.48,.76),he.add(K);for(let pe=0;pe<4;pe++){const ve=new X(new _e(.92,.06,.06),e.woodCharred);ve.position.set(-.3,.48,.76),ve.rotation.z=pe*Math.PI/4,he.add(ve)}const Z=new X(new Br(.46,.06,6,12),e.woodWeathered);Z.position.set(.95,.08,-.78),Z.rotation.x=Math.PI/2,he.add(Z);const se=new X(new _e(.85,.72,.85),e.woodWeathered);se.position.set(-.4,.96,0),se.rotation.set(.08,.35,.15),se.castShadow=!0,he.add(se),this.areaGroup.add(he),this._addColliderBox(B,q,2.5,1.5),ce&&this._addFireCluster(B,.85,q,.72,!1)},l=(B,q,ee=0)=>{const ce=new St;ce.position.set(B,0,q),ce.rotation.y=ee;const he=(G,K,Z,se=!1)=>{const pe=new St,ve=new X(new st(.36,.34,.95,10),e.woodWeathered);ve.castShadow=!0,ve.receiveShadow=!0,pe.add(ve);for(const ke of[-.28,.28]){const dt=new X(new st(.375,.375,.07,10),e.metalWorn);dt.position.y=ke,pe.add(dt)}pe.position.set(G,K,Z),se&&(pe.rotation.z=Math.PI/2,pe.rotation.y=.55),ce.add(pe)};he(-.35,.48,0,!1),he(.38,.48,-.22,!1),he(.22,.36,.58,!0),this.areaGroup.add(ce),this._addColliderBox(B,q,1.6,1.5)},h=(B,q,ee=0,ce=!0)=>{const he=new St;he.position.set(B,0,q),he.rotation.y=ee;for(const K of[.28,.68]){const Z=new X(new _e(2.7,.26,.26),e.woodCharred);Z.position.set(0,K,0),Z.castShadow=!0,Z.receiveShadow=!0,he.add(Z)}for(const K of[-1,0,1]){const Z=new X(new _e(.18,1.25,.18),e.woodWeathered);Z.position.set(K,.54,.14),Z.rotation.x=.32,Z.castShadow=!0,he.add(Z)}const G=new X(new _e(.82,.78,.82),e.woodWeathered);G.position.set(.85,.39,-.35),G.rotation.y=.24,G.castShadow=!0,he.add(G),this.areaGroup.add(he),this._addColliderBox(B,q,2.5,1.2),ce&&this._addFireCluster(B-.3,.72,q,.74,!1)};c(-4.6,39,.32,!0),l(4.9,41,.4),h(4.8,28,-.22,!0),l(-5.1,25,-.5),c(-7.4,11,.48,!0),h(7.4,6,-.28,!0),l(6.2,16,.8),h(-4.5,-7,.18,!0),l(4.8,-14,-.3);const d=new St;d.position.set(-4.4,0,1.5);const u=new X(new st(1.38,1.52,1.05,12),e.stone);u.position.y=.525,u.castShadow=!0,u.receiveShadow=!0,d.add(u);const f=new X(new Br(1.28,.16,8,16),e.stone);f.rotation.x=Math.PI/2,f.position.y=1.05,d.add(f);const g=new X(new Dl(1.12,12),new wt({color:329224}));g.rotation.x=-Math.PI/2,g.position.y=1.02,d.add(g);for(const B of[-1.15,1.15]){const q=new X(new _e(.18,2.2,.18),e.woodCharred);q.position.set(B,2.05,0),q.castShadow=!0,d.add(q)}const _=new X(new st(.1,.1,2.2,8),e.woodWeathered);_.rotation.z=Math.PI/2,_.position.y=1.95,d.add(_);for(const B of[-1,1]){const q=new X(new _e(2.85,.14,1.35),e.woodCharred);q.position.set(0,3.35,B*.48),q.rotation.x=B*.48,q.castShadow=!0,d.add(q)}this.areaGroup.add(d),this._addColliderBox(-4.4,1.5,2.8,2.8);const m=[{x:-5.4,z:46,inten:26},{x:5.4,z:34,inten:28},{x:-7.5,z:18,inten:30},{x:7.5,z:8,inten:30},{x:-5.4,z:-6,inten:26},{x:5.4,z:-18,inten:26},{x:-4.2,z:-23.4,inten:22},{x:4.2,z:-23.4,inten:22}];for(const B of m){const q=new St;q.position.set(B.x,0,B.z);const ee=new X(new st(.52,.28,.36,8),e.metalWorn);ee.position.y=.86,ee.castShadow=!0,q.add(ee);for(let ce=0;ce<3;ce++){const he=ce/3*Math.PI*2,G=new X(new st(.05,.06,.92,5),e.metalWorn);G.position.set(Math.cos(he)*.28,.44,Math.sin(he)*.28),G.rotation.z=Math.cos(he)*.16,G.rotation.x=-Math.sin(he)*.16,q.add(G)}this.areaGroup.add(q),this._addFireCluster(B.x,.96,B.z,.92,!0,B.inten)}for(const B of[-1,1]){const q=new X(new _e(2,7,2.2),e.stone);q.position.set(B*5.6,3.5,-24),q.castShadow=!0,this.areaGroup.add(q),this._addColliderBox(B*5.6,-24,2.1,2.3);const ee=new X(new _e(.22,4.2,2.4),e.woodWeathered);ee.position.set(B*4.4,2.1,-25.1),ee.rotation.y=B*-.45,ee.castShadow=!0,this.areaGroup.add(ee);const ce=new X(new _e(14,4.4,1.2),e.woodCharred);ce.position.set(B*13.5,2.2,-24),ce.castShadow=!0,this.areaGroup.add(ce),this._addColliderBox(B*13.5,-24,14,1.5)}const p=new X(new _e(14.5,1.1,2),e.woodCharred);p.position.set(0,6.7,-24),p.castShadow=!0,this.areaGroup.add(p),this._addFireCluster(-4.8,7.1,-24,1.15,!1),this._addFireCluster(4.8,7.1,-24,1.15,!1);const b=new it({map:this.tex.treeBark,roughness:.94,color:8155238}),E=new it({color:1386780,roughness:.95}),v=new it({color:1848355,roughness:.95});new it({color:1781792,roughness:.96,side:Pt});const L=new it({map:this.tex.mossyRock,roughness:.92,color:8029560}),R=(B,q,ee=1,ce=!1)=>{const he=(8.5+Math.abs(Math.sin(B*1.7+q))*4.5)*ee,G=new X(new st(.26*ee,.56*ee,he,8),b);G.position.set(B,he*.5,q),G.castShadow=!0,G.receiveShadow=!0,this.areaGroup.add(G);const K=new X(new st(.5*ee,.88*ee,1.1*ee,7),b);K.position.set(B,.55*ee,q),this.areaGroup.add(K);for(let Z=0;Z<4;Z++){const se=new X(new Zr((2.85-Z*.5)*ee,(3-Z*.32)*ee,7),Z%2===0?E:v);se.position.set(B,he*.23+Z*1.42*ee,q),se.rotation.y=Z*.85,se.castShadow=!0,this.areaGroup.add(se)}ce&&this._addColliderBox(B,q,1.15*ee,1.15*ee)},C=[[-5.8,-28,.92,!0],[5.8,-28.5,.88,!0],[-9.5,-29.5,1.15],[9.8,-30,1.12],[-6.6,-34.2,.98,!0],[6.4,-34.8,.95,!0],[-12.5,-35.5,1.25],[12.5,-36,1.22],[-7.8,-40.5,1.08,!0],[7.6,-41,1.1,!0],[-14.5,-42.5,1.3],[14.5,-43,1.25],[-9.2,-47.5,1.18,!0],[8.8,-48,1.15,!0],[-16.5,-49,1.32],[16.5,-49.5,1.3],[-13.5,-56,1.3],[13.5,-56,1.28],[-8.2,-59.5,1.32],[8.2,-59.5,1.3],[-3.8,-62.5,1.38],[4,-62.5,1.35],[.2,-64.5,1.45],[-18.5,-33,1.35],[18.5,-34,1.32],[-19.5,-55,1.35],[19.5,-55,1.35]];for(const[B,q,ee,ce]of C)R(B,q,ee,!!ce);const I=[[-4.6,-30.5,.72],[4.8,-31.2,.68],[-5.2,-37.5,.78],[5,-38.8,.74],[-6.2,-44.8,.82],[6,-45.5,.78],[-4.8,-53.5,.85],[5.2,-54.2,.8]];for(const[B,q,ee]of I){const ce=new X(new st(.08*ee,.14*ee,1.2*ee,6),b);ce.position.set(B,.6*ee,q),this.areaGroup.add(ce);for(let he=0;he<2;he++){const G=new X(new Zr((1.25-he*.35)*ee,(1.45-he*.2)*ee,6),he===0?E:v);G.position.set(B,(1.05+he*.85)*ee,q),G.rotation.y=B+he,this.areaGroup.add(G)}}const S=new X(new st(.36,.44,4.4,8),b);S.rotation.z=Math.PI/2,S.rotation.y=.28,S.position.set(6.4,.34,-33.2),S.castShadow=!0,S.receiveShadow=!0,this.areaGroup.add(S);const y=new it({map:this.tex.deadTree,transparent:!0,alphaTest:.35,roughness:.9,side:Pt});for(const[B,q]of[[-11.5,-31.5],[11.8,-37],[-8.5,-54],[9,-55]]){const ee=new X(new Ot(7,9),y);ee.position.set(B,4.4,q),ee.rotation.y=Math.atan2(-B,-q-40),this.areaGroup.add(ee)}for(const[B,q,ee]of[[-6.8,-33,1.15],[7.6,-39.5,1.35],[-7.5,-51.5,1.45],[7.8,-53,1.3]]){const ce=new X(new oa(ee,0),L);ce.position.set(B,ee*.48,q),ce.rotation.set(.2,B,.15),ce.scale.set(1.25,.78,1.05),ce.castShadow=!0,ce.receiveShadow=!0,this.areaGroup.add(ce),this._addColliderBox(B,q,ee*1.7,ee*1.6)}const P=new X(new st(34,34,22,24,1,!0,Math.PI*.65,Math.PI*.7),new wt({map:this.tex.forestBackdrop,side:$t,color:3886428}));P.position.set(0,9.5,-42),this.areaGroup.add(P);const z=new qn(7251676,36,42,1.3);z.position.set(0,12,-38),this.areaGroup.add(z);const O=new qn(5408964,28,38,1.35);O.position.set(-6,9,-52),this.areaGroup.add(O);const J=220,$=new Float32Array(J*3),Y=[];for(let B=0;B<J;B++){const q=(Math.random()-.5)*26,ee=Math.random()*14,ce=-25+Math.random()*80;$[B*3]=q,$[B*3+1]=ee,$[B*3+2]=ce,Y.push({vy:1.4+Math.random()*2.4,vx:(Math.random()-.5)*.9,phase:Math.random()*Math.PI*2})}const Q=new Nt;Q.setAttribute("position",new zt($,3));const W=new Pl({color:16747560,size:.16,transparent:!0,opacity:.85,blending:Kn,depthWrite:!1});this.emberPoints=new tf(Q,W),this.emberData=Y,this.areaGroup.add(this.emberPoints),this._addWeaponCratePickup(5.8,12,"organic_rifle","ORGANIC RIFLE CACHE")}update(e,t){const n=this.rainGeo.attributes.position.array,i=32*e;for(let r=0;r<n.length;r+=6)if(n[r+1]-=i,n[r+4]-=i,n[r+1]<0){const o=22+Math.random()*6;n[r+1]=o,n[r+4]=o-.95}if(this.rainGeo.attributes.position.needsUpdate=!0,this.fireFlames.length>0)for(let r=0;r<this.fireFlames.length;r++){const o=this.fireFlames[r],a=Math.sin(t*o.speed+o.phase)*.18+Math.cos(t*o.speed*1.63+o.phase)*.1,c=Math.sin(t*(o.speed*.55)+o.phase*1.3)*.12;o.mesh.scale.set(o.baseW*(1+a*.28),o.baseH*(1+a*.55),1),o.mesh.position.set(o.baseX+c,o.baseY+a*.18,o.baseZ),o.mesh.material&&(o.mesh.material.opacity=Math.max(.25,Math.min(1,o.baseOpacity*(.88+a*.55))))}if(this.fireLights.length>0)for(let r=0;r<this.fireLights.length;r++){const o=this.fireLights[r];o.light.intensity=o.baseIntensity*(.86+.18*Math.sin(t*9.5+o.phase)+.08*Math.sin(t*21.3+o.phase*2))}if(this.smokePuffs.length>0)for(let r=0;r<this.smokePuffs.length;r++){const o=this.smokePuffs[r];o.life+=e*o.speed,o.life>=1&&(o.life-=1),o.mesh.position.set(o.originX+Math.sin(t*.9+r)*.95*o.life,o.originY+o.life*8.2*o.scale,o.originZ+o.life*1.1);const a=(1.1+o.life*3.4)*o.scale;o.mesh.scale.set(a,a,1);const c=o.life<.18?o.life/.18:1-(o.life-.18)/.82;o.mesh.material.opacity=Math.max(0,c*.34)}if(this.emberPoints&&this.emberData){const r=this.emberPoints.geometry.attributes.position.array;for(let o=0;o<this.emberData.length;o++){const a=this.emberData[o];r[o*3]+=(a.vx+Math.sin(t*2.2+a.phase)*.6)*e,r[o*3+1]+=a.vy*e,r[o*3+1]>15&&(r[o*3+1]=.2+Math.random()*1.5,r[o*3]=(Math.random()-.5)*24,r[o*3+2]=-26+Math.random()*82)}this.emberPoints.geometry.attributes.position.needsUpdate=!0}for(const r of this.pickups)r.prop&&(r.prop.visible=r.active,r.active&&(r.prop.rotation.y=t*1.4,r.prop.position.y=1.15+Math.sin(t*2.6)*.08)),r.active||(r.respawnTimer-=e,r.respawnTimer<=0&&(r.active=!0))}}const Ay=new va;function bn(s){const e=Ay.load(s);return e.colorSpace=Ct,e}class Ry{constructor(e,t=20){this.maxSegments=t,this.points=[],this.colorA=new Le(14412021),this.colorB=new Le(7243164);const n=t*2;this.positions=new Float32Array(n*3),this.colors=new Float32Array(n*3);const i=[];for(let r=0;r<t-1;r++){const o=r*2,a=o+1,c=o+2,l=o+3;i.push(o,a,c,a,l,c)}this.geometry=new Nt,this.geometry.setAttribute("position",new zt(this.positions,3)),this.geometry.setAttribute("color",new zt(this.colors,3)),this.geometry.setIndex(i),this.material=new wt({vertexColors:!0,transparent:!0,opacity:.36,side:Pt,blending:Kn,depthWrite:!1}),this.mesh=new X(this.geometry,this.material),this.mesh.frustumCulled=!1,e.add(this.mesh)}setColors(e,t){this.colorA.setHex(e),this.colorB.setHex(t)}clear(){this.points.length=0,this.geometry.setDrawRange(0,0)}update(e,t,n){n?(this.points.unshift({base:e.clone(),tip:t.clone()}),this.points.length>this.maxSegments&&this.points.pop()):this.points.length>0&&(this.points.pop(),this.points.length>0&&this.points.pop());const i=this.points.length;if(i<2){this.geometry.setDrawRange(0,0);return}for(let r=0;r<i;r++){const o=this.points[r],a=Math.pow(1-r/(i-1),1.5),c=r*6;this.positions[c]=o.tip.x,this.positions[c+1]=o.tip.y,this.positions[c+2]=o.tip.z,this.positions[c+3]=o.base.x,this.positions[c+4]=o.base.y,this.positions[c+5]=o.base.z,this.colors[c]=this.colorA.r*a,this.colors[c+1]=this.colorA.g*a,this.colors[c+2]=this.colorA.b*a,this.colors[c+3]=this.colorB.r*a*.65,this.colors[c+4]=this.colorB.g*a*.65,this.colors[c+5]=this.colorB.b*a*.65}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0,this.geometry.setDrawRange(0,(i-1)*6)}}class Cy{constructor(e){this.scene=e,this.sprites=[],this.shockwaves=[],this.tex={wolfSlash:bn("./textures/fx_wolf_slash.png"),ninjaSlash:bn("./textures/fx_ninja_slash.png"),reaperSlash:bn("./textures/fx_reaper_slash.png"),sparks:bn("./textures/fx_spark_burst.png"),impact:bn("./textures/fx_impact.png"),bloodMist:bn("./textures/fx_blood_mist.png"),bloodSplatter:bn("./textures/fx_blood_splatter.png"),smoke:bn("./textures/fx_smoke2.png"),dust:bn("./textures/fx_dust2.png"),expFire:bn("./textures/fx_exp_fire.png"),expDebris:bn("./textures/fx_exp_debris.png"),rageFlame:bn("./textures/fx_rage_flame.png")}}spawnSprite(e,t,n={}){const i=this.tex[e];if(!i)return;const r=n.additive??!1,o=new Fr({map:i,transparent:!0,opacity:n.opacity??.95,blending:r?Kn:es,depthWrite:!1,rotation:n.rotation??Math.random()*Math.PI*2,color:n.color??16777215}),a=new Zo(o);a.position.copy(t);const c=n.startScale??1;a.scale.set(c,c,1),this.scene.add(a),this.sprites.push({sp:a,vel:n.vel?n.vel.clone():new T(0,.4,0),age:0,life:n.life??.32,s0:c,s1:n.endScale??c*1.65,initOpacity:n.opacity??.95})}spawnSlashArc(e,t,n){const i=e==="reaper"?"reaperSlash":e==="ninja"?"ninjaSlash":"wolfSlash",r=this.tex[i];if(!r)return;const o=new Ot(e==="wolf"?4.4:3.2,e==="wolf"?2.4:1.8),a=new wt({map:r,transparent:!0,opacity:.92,blending:Kn,side:Pt,depthWrite:!1}),c=new X(o,a);c.position.copy(t),c.rotation.set(-Math.PI*.42+(Math.random()-.5)*.4,n,(Math.random()-.5)*.6),this.scene.add(c),this.shockwaves.push({mesh:c,age:0,duration:.22,maxRadius:1.35,isSlash:!0})}burstHit(e,t=!1){this.spawnSprite("bloodMist",e,{startScale:t?1.5:1,endScale:t?2.7:1.9,life:.36,opacity:.92,color:13373982}),this.spawnSprite("bloodSplatter",e.clone().add(new T((Math.random()-.5)*.45,.18,(Math.random()-.5)*.45)),{startScale:1.05,endScale:2.1,life:.32,opacity:.88,color:12061976}),this.spawnSprite("sparks",e,{startScale:t?.95:.72,endScale:t?1.75:1.3,life:.18,opacity:.78,additive:!0,color:16765608}),t&&this.spawnSprite("impact",e,{startScale:.85,endScale:1.65,life:.18,opacity:.55,additive:!0,color:16744584})}spawnExplosion(e){this.spawnSprite("expFire",e.clone().add(new T(0,1,0)),{startScale:2.2,endScale:5.4,life:.48,additive:!0}),this.spawnSprite("expDebris",e.clone().add(new T(0,1.2,0)),{startScale:2.4,endScale:5.8,life:.52,additive:!0}),this.spawnSprite("smoke",e.clone().add(new T(0,1.5,0)),{startScale:2,endScale:5.2,life:.85,opacity:.8,vel:new T(0,1.4,0)})}spawnSmoke(e,t=1.6){this.spawnSprite("smoke",e,{startScale:t*.7,endScale:t*1.9,life:.52,opacity:.72,vel:new T(0,.9,0)})}spawnDust(e,t=2.2){this.spawnSprite("dust",e,{startScale:t*.8,endScale:t*2.1,life:.55,opacity:.78,vel:new T(0,.5,0)})}spawnRageFlame(e){this.spawnSprite("rageFlame",e,{startScale:1.1,endScale:2,life:.36,additive:!0,opacity:.78,vel:new T(0,1.6,0)})}spawnShockwave(e,t=6,n=13213800,i=.34){this.spawnDust(e.clone().add(new T(0,.25,0)),Math.min(1.6,t*.26));const r=new no(.84,1,40),o=new wt({color:n,transparent:!0,opacity:.46,side:Pt,blending:Kn,depthWrite:!1}),a=new X(r,o);a.rotation.x=-Math.PI/2,a.position.set(e.x,.08,e.z),this.scene.add(a),this.shockwaves.push({mesh:a,age:0,duration:i,maxRadius:t,isSlash:!1})}update(e){for(let t=this.sprites.length-1;t>=0;t--){const n=this.sprites[t];n.age+=e;const i=n.age/n.life;if(i>=1){this.scene.remove(n.sp),n.sp.material.dispose(),this.sprites.splice(t,1);continue}n.sp.position.addScaledVector(n.vel,e);const r=Fe.lerp(n.s0,n.s1,1-Math.pow(1-i,2));n.sp.scale.set(r,r,1),n.sp.material.opacity=n.initOpacity*(1-i)}for(let t=this.shockwaves.length-1;t>=0;t--){const n=this.shockwaves[t];n.age+=e;const i=n.age/n.duration;if(i>=1){this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.shockwaves.splice(t,1);continue}const r=n.isSlash?.85+.55*i:.4+n.maxRadius*(1-Math.pow(1-i,3));n.mesh.scale.set(r,r,1),n.mesh.material.opacity=(1-i)*.85}}}class Ly{constructor(e){this.container=e,this.items=[],this._proj=new T}spawn(e,t,n=""){const i=document.createElement("div");i.className="dmg-pop"+(n?" "+n:""),i.textContent=t,this.container.appendChild(i),this.items.push({el:i,pos:e.clone(),vy:1.6+Math.random()*.4,vx:(Math.random()-.5)*.6,age:0,life:n==="callout"?.92:.7})}update(e,t){const n=window.innerWidth,i=window.innerHeight;for(let r=this.items.length-1;r>=0;r--){const o=this.items[r];if(o.age+=e,o.age>=o.life){o.el.remove(),this.items.splice(r,1);continue}if(o.pos.y+=o.vy*e,o.pos.x+=o.vx*e,o.vy*=.94,this._proj.copy(o.pos).project(t),this._proj.z>1){o.el.style.opacity="0";continue}const a=(this._proj.x*.5+.5)*n,c=(-this._proj.y*.5+.5)*i,l=o.age/o.life;o.el.style.left=a+"px",o.el.style.top=c+"px",o.el.style.opacity=(l>.65?1-(l-.65)/.35:1).toFixed(2)}}}const Id={menu:"./audio/music/menu_theme.mp3",forest:"./audio/music/forest_combat.mp3",burning_town:"./audio/music/forest_combat.mp3",base:"./audio/music/military_base_combat.mp3",reaper:"./audio/music/reaper_boss.mp3",endless:"./audio/music/endless_escalating.mp3"},Pd={forest:"./audio/ambience/amb_area1_forest.mp3",burning_town:"./audio/ambience/amb_area1_forest.mp3",base:"./audio/ambience/amb_area2_military_base.mp3",reaper:"./audio/ambience/amb_area3_reaper_sanctum.mp3"},fc={light1:["./audio/sfx/gs_light_slash_combo1_v1.mp3","./audio/sfx/gs_light_slash_combo1_v2.mp3"],light2:["./audio/sfx/gs_light_slash_combo2_v1.mp3","./audio/sfx/gs_light_slash_combo2_v2.mp3"],light3:["./audio/sfx/gs_light_slash_combo3_v1.mp3","./audio/sfx/gs_light_slash_combo3_v2.mp3"],heavy:["./audio/sfx/gs_heavy_slash_v1.mp3","./audio/sfx/gs_heavy_slash_v2.mp3","./audio/sfx/gs_heavy_slash_v3.mp3"],slam:["./audio/sfx/gs_ground_slam_v1.mp3","./audio/sfx/gs_ground_slam_v2.mp3"],hit_flesh:["./audio/sfx/impact_flesh_v1.mp3","./audio/sfx/impact_flesh_v2.mp3"],hit_heavy:["./audio/sfx/impact_flesh_heavy_v1.mp3","./audio/sfx/impact_armor_v1.mp3"],hit_armor:["./audio/sfx/impact_armor_v1.mp3","./audio/sfx/impact_armor_v2.mp3"],dismember:["./audio/sfx/dismember_v1.mp3","./audio/sfx/dismember_v2.mp3"],decap:["./audio/sfx/decapitation_v1.mp3"],dodge:["./audio/sfx/wolf_dodge_v1.mp3","./audio/sfx/wolf_dodge_v2.mp3"],perfect_dodge:["./audio/sfx/perfect_dodge_sting_v1.mp3","./audio/sfx/perfect_dodge_sting_v2.mp3"],throw:["./audio/sfx/sword_throw_v1.mp3","./audio/sfx/sword_throw_v2.mp3"],recall:["./audio/sfx/sword_recall_v1.mp3","./audio/sfx/sword_recall_v2.mp3"],catch:["./audio/sfx/sword_catch_v1.mp3","./audio/sfx/sword_catch_v2.mp3"],rage_howl:["./audio/sfx/wolf_rage_howl_v1.mp3","./audio/sfx/wolf_rage_howl_v2.mp3"],wolf_hurt:["./audio/sfx/wolf_hurt_v1.mp3","./audio/sfx/wolf_hurt_v2.mp3"],wolf_growl:["./audio/sfx/wolf_growl_v1.mp3"],guard_alert:["./audio/sfx/guard_alert_v1.mp3","./audio/sfx/guard_alert_v2.mp3"],g11_burst:["./audio/sfx/guard_g11_burst_v1.mp3","./audio/sfx/guard_g11_burst_v2.mp3"],sniper_shot:["./audio/sfx/sniper_shot_v1.mp3","./audio/sfx/sniper_shot_v2.mp3"],rocket_launch:["./audio/sfx/rocket_launch_v1.mp3"],rocket_exp:["./audio/sfx/rocket_explosion_v1.mp3"],hound_lunge:["./audio/sfx/cyberhound_lunge_v1.mp3"],ninja_swing:["./audio/sfx/ninja_blade_swing_v1.mp3","./audio/sfx/ninja_blade_swing_v2.mp3"],reaper_swing:["./audio/sfx/reaper_scythe_swing_v1.mp3"],death_ninja:["./audio/sfx/enemy_death_ninja_v1.mp3"],death_guard:["./audio/sfx/enemy_death_guard_v1.mp3"],death_hound:["./audio/sfx/enemy_death_cyberhound_v1.mp3"],menu_confirm:["./audio/sfx/menu_confirm_v1.mp3"],menu_back:["./audio/sfx/menu_back_v1.mp3"],pause:["./audio/sfx/pause.mp3"],victory:["./audio/sfx/victory_sting.mp3"],gameover:["./audio/sfx/game_over_sting.mp3"],reaper_intro:["./audio/sfx/reaper_boss_intro_sting.mp3"]};class Iy{constructor(){this.ctx=null,this.muted=!1,this.unlocked=!1,this.buffers=new Map,this.loading=new Map,this.musicEl=null,this.currentMusicKey=null,this.pendingMusicKey="menu",this.musicVolume=.42,this.ambEl=null,this.currentAmbKey=null,this.pendingAmbKey=null,this.ambVolume=.28;const e=()=>{this.unlock(),window.removeEventListener("pointerdown",e,!0),window.removeEventListener("touchstart",e,!0),window.removeEventListener("keydown",e,!0)};window.addEventListener("pointerdown",e,{capture:!0,passive:!0}),window.addEventListener("touchstart",e,{capture:!0,passive:!0}),window.addEventListener("keydown",e,{capture:!0,passive:!0})}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});const e=this.unlocked;this.unlocked=!0,e||this._preloadCoreSfx(),this.muted||(this.pendingMusicKey?this._startMusicNow(this.pendingMusicKey):this.musicEl&&this.musicEl.paused&&this.musicEl.play().catch(()=>{}),this.pendingAmbKey?this._startAmbienceNow(this.pendingAmbKey):this.ambEl&&this.ambEl.paused&&this.ambEl.play().catch(()=>{}))}_preloadCoreSfx(){const e=["light1","light2","light3","heavy","slam","hit_flesh","hit_heavy","dodge","throw","recall","catch","wolf_hurt"];for(const t of e){const n=fc[t];n&&n[0]&&this._loadBuffer(n[0])}}setMuted(e){this.muted=!!e,this.musicEl&&(this.muted?this.musicEl.pause():this.unlocked&&this.musicEl.play().catch(()=>{})),this.ambEl&&(this.muted?this.ambEl.pause():this.unlocked&&this.ambEl.play().catch(()=>{}))}playMusic(e){if(Id[e]){if(this.currentMusicKey===e&&this.musicEl){!this.muted&&this.unlocked&&this.musicEl.paused&&this.musicEl.play().catch(()=>{});return}this.pendingMusicKey=e,this.unlocked&&!this.muted&&this._startMusicNow(e)}}_startMusicNow(e){const t=Id[e];if(!t)return;if(this.currentMusicKey===e&&this.musicEl){!this.muted&&this.musicEl.paused&&this.musicEl.play().catch(()=>{});return}this.musicEl&&(this.musicEl.pause(),this.musicEl.currentTime=0);const n=new Audio(t);n.loop=!0,n.preload="auto",n.volume=this.musicVolume,this.musicEl=n,this.currentMusicKey=e,this.pendingMusicKey=null,this.muted||n.play().catch(()=>{})}playAmbience(e){if(!e||!Pd[e]){this.pendingAmbKey=null,this.currentAmbKey=null,this.ambEl&&(this.ambEl.pause(),this.ambEl=null);return}if(this.currentAmbKey===e&&this.ambEl){!this.muted&&this.unlocked&&this.ambEl.paused&&this.ambEl.play().catch(()=>{});return}this.pendingAmbKey=e,this.unlocked&&!this.muted&&this._startAmbienceNow(e)}_startAmbienceNow(e){const t=Pd[e];if(!t)return;if(this.currentAmbKey===e&&this.ambEl){!this.muted&&this.ambEl.paused&&this.ambEl.play().catch(()=>{});return}this.ambEl&&(this.ambEl.pause(),this.ambEl.currentTime=0);const n=new Audio(t);n.loop=!0,n.preload="auto",n.volume=this.ambVolume,this.ambEl=n,this.currentAmbKey=e,this.pendingAmbKey=null,this.muted||n.play().catch(()=>{})}_loadBuffer(e){if(!this.ctx)return Promise.resolve(null);if(this.buffers.has(e))return Promise.resolve(this.buffers.get(e));if(this.loading.has(e))return this.loading.get(e);const t=fetch(e).then(n=>{if(!n.ok)throw new Error("HTTP "+n.status);return n.arrayBuffer()}).then(n=>this.ctx.decodeAudioData(n)).then(n=>(this.buffers.set(e,n),this.loading.delete(e),n)).catch(()=>(this.loading.delete(e),null));return this.loading.set(e,t),t}_playUrl(e,t=.65,n=.06){if(!(this.muted||!this.unlocked)){if(this.ctx){const i=this.buffers.get(e);if(i)try{const r=this.ctx.createBufferSource();r.buffer=i,n>0&&(r.playbackRate.value=1+(Math.random()*2-1)*n);const o=this.ctx.createGain();o.gain.value=t,r.connect(o),o.connect(this.ctx.destination),r.start(0);return}catch{}else this._loadBuffer(e)}try{const i=new Audio(e);i.volume=Math.min(1,t),i.play().catch(()=>{})}catch{}}}_playGroup(e,t=.65,n=.06){const i=fc[e];if(!i||i.length===0)return;const r=i[Math.floor(Math.random()*i.length)];this._playUrl(r,t,n)}playSlash(e=1,t=!1){const n=e===1?"light1":e===2?"light2":"light3";this._playGroup(n,t?.78:.64,.07)}playHeavySlash(e=!1){this._playGroup(e?"slam":"heavy",e?.84:.74,.06)}playHit(e=!1,t=!1){this._playGroup(e?"hit_heavy":"hit_flesh",t?.82:e?.74:.6,.08)}playDismember(e=!1){this._playGroup(e?"decap":"dismember",.82,.05)}playDodge(e=!1){this._playGroup("dodge",.56,.06),e&&this._playGroup("perfect_dodge",.78,.03)}playThrow(e=!1){this._playGroup(e?"recall":"throw",.68,.05)}playCatch(){this._playGroup("catch",.66,.05)}playRageHowl(){this._playGroup("rage_howl",.85,.04)}playGuardAlert(){this._playGroup("guard_alert",.5,.07)}playPlayerHurt(){this._playGroup("wolf_hurt",.72,.06)}playEnemyShot(e="g11"){e==="sniper"?this._playGroup("sniper_shot",.72,.04):e==="rocket"?this._playGroup("rocket_launch",.76,.04):this._playGroup("g11_burst",.55,.06)}playEnemyDeath(e="ninja"){e==="cyber_hound"?this._playGroup("death_hound",.66,.06):e.startsWith("guard")||e==="sniper"?this._playGroup("death_guard",.64,.06):this._playGroup("death_ninja",.64,.06)}playFootstep(e="stone",t="run"){const n=["grass","dirt","stone","wood","metal"].includes(e)?e:"stone",i=["walk","run","land"].includes(t)?t:"run",r=1+Math.floor(Math.random()*3),o=`./audio/footsteps/footstep_${n}_${i}_v${r}.mp3`,a=i==="land"?.56:i==="run"?.38:.28;this._playUrl(o,a,.07)}playSting(e){fc[e]&&this._playGroup(e,.7,0)}getDebugState(){return{unlocked:this.unlocked,muted:this.muted,musicKey:this.currentMusicKey,pendingMusicKey:this.pendingMusicKey,musicPaused:this.musicEl?this.musicEl.paused:!0,musicReadyState:this.musicEl?this.musicEl.readyState:0,musicSrc:this.musicEl?this.musicEl.src:null,ambKey:this.currentAmbKey,ambPaused:this.ambEl?this.ambEl.paused:!0,ambReadyState:this.ambEl?this.ambEl.readyState:0,decodedBuffers:this.buffers.size}}}const Te=new Iy,Py=new va;function xf(s){const e=Py.load(s);return e.colorSpace=Ct,e}const Dd=xf("./textures/fx_blood_splatter.png"),Dy=xf("./textures/fx_blood2.png"),Ud={ninja:{head:15130582,accent:13178914,limb:2436420,cuff:8132644,skin:14202012},guard_g11:{head:2237999,accent:14685732,limb:2830394,cuff:4866868,skin:13608844},guard_rocket:{head:2237999,accent:14685732,limb:2830394,cuff:4866868,skin:13608844},sniper:{head:1777190,accent:16718379,limb:6449269,cuff:5134637,skin:13938326},reaper_boss:{head:1447452,accent:15737496,limb:2039080,cuff:13113978,skin:14729396},reaper_elite:{head:1447452,accent:15737496,limb:2039080,cuff:13113978,skin:14729396},cyber_hound:{head:2106155,accent:15734808,limb:2829880,cuff:12881954,skin:2236968}},Uy={head:["mixamorig:Head","mixamorig:Neck","Head","head"],armL:["mixamorig:LeftArm","mixamorig:LeftForeArm","L_UpperArm","L_Forearm"],armR:["mixamorig:RightArm","mixamorig:RightForeArm","R_UpperArm","R_Forearm"],legL:["mixamorig:LeftUpLeg","mixamorig:LeftLeg","L_Thigh","BL_Upper"],legR:["mixamorig:RightUpLeg","mixamorig:RightLeg","R_Thigh","BR_Upper"]},zo=new pn,Nd=new T(1,0,0),Fd=new T(0,1,0),Bd=new T(0,0,1),Od=new qt,kd=new qt,zd=new qt,Tr=new T;new T;const Hd=new T,pc=new it({color:7210508,roughness:.18,metalness:.12,emissive:2884101,emissiveIntensity:.65}),Gd=new it({color:14998212,roughness:.45,metalness:.05,emissive:1709584,emissiveIntensity:.2}),Ny=new Ji(.034,6,6),Fy=new wt({color:10225680});class By{constructor(e,t){this.scene=e,this.screenBloodLayer=t,this.group=new St,e.add(this.group),this.groundDecals=[],this.maxGroundDecals=360,this.severedParts=[],this.maxSeveredParts=120,this.bloodDrops=[],this.arterialEmitters=[],this.screenSplats=[]}clearAll(){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.groundDecals.length=0,this.severedParts.length=0,this.bloodDrops.length=0,this.arterialEmitters.length=0,this.screenBloodLayer&&(this.screenBloodLayer.innerHTML=""),this.screenSplats.length=0}addGroundBlood(e,t,n=1.25,i=!1){const r=Math.random()<.55?Dd:Dy,o=new wt({map:r,color:i?5637129:9045776,transparent:!0,opacity:i?.92:.86,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),a=new X(new Ot(n,n),o);if(a.rotation.x=-Math.PI/2,a.rotation.z=Math.random()*Math.PI*2,a.position.set(e,.018+this.groundDecals.length%18*.001,t),this.group.add(a),this.groundDecals.push(a),this.groundDecals.length>this.maxGroundDecals){const c=this.groundDecals.shift();this.group.remove(c),c.geometry.dispose(),c.material.dispose()}}addCharacterBloodStain(e,t){if(!e||!e.model||(e.bloodStainCount||0)>=8)return;e.bloodStainCount=(e.bloodStainCount||0)+1;const n=e.root.worldToLocal(t.clone()),i=new wt({map:Dd,color:8127756,transparent:!0,opacity:.84,depthWrite:!1,side:Pt}),r=.3+Math.random()*.24,o=new X(new Ot(r,r),i);o.position.set(Fe.clamp(n.x,-.25,.25),Fe.clamp(n.y,.4,1.55),Fe.clamp(n.z,-.22,.22)),o.rotation.set(Math.random()*.6,Math.random()*Math.PI*2,Math.random()*Math.PI),e.root.add(o)}spawnBloodSpray(e,t,n=16,i=6.5){for(let r=0;r<n;r++){const o=new X(Ny,Fy);o.position.copy(e),o.scale.setScalar(.45+Math.random()*.6),this.group.add(o);const a=new T(t.x*i*(.35+Math.random()*.95)+(Math.random()-.5)*4.4,2.4+Math.random()*4.8,t.z*i*(.35+Math.random()*.95)+(Math.random()-.5)*4.4);this.bloodDrops.push({mesh:o,pos:e.clone(),vel:a,life:1.3})}}addScreenBlood(e=1,t=!1){if(!this.screenBloodLayer)return;const n=t?2+Math.floor(Math.random()*2):1;for(let i=0;i<n;i++){const r=document.createElement("div");r.className="screen-blood-splat";const a=t&&i===0&&Math.random()<.55?230+Math.random()*150:(110+Math.random()*165)*e,c=Math.random()<.5?3+Math.random()*26:71+Math.random()*26,l=5+Math.random()*82;r.style.width=a+"px",r.style.height=a+"px",r.style.left=c+"%",r.style.top=l+"%";const h=Math.random()<.5?"fx_blood_splatter.png":"fx_blood2.png";r.style.backgroundImage="url('./textures/"+h+"')";const d=Math.floor(Math.random()*360);r.style.transform="translate(-50%, -50%) rotate("+d+"deg) scale(1.12)",r.style.opacity=String(Math.min(.86,.48+e*.28)),this.screenBloodLayer.appendChild(r),this.screenSplats.push({el:r,rot:d,yOffset:0,dripSpeed:7+Math.random()*15,life:5.5+Math.random()*3.5,maxLife:7.5}),this.screenSplats.length>14&&this.screenSplats.shift().el.remove()}}_findBone(e,t){let n=null;return e.traverse(i=>{n||!i.isBone||t.includes(i.name)&&(n=i)}),n||e.traverse(i=>{if(n||!i.isBone)return;const r=i.name.toLowerCase();for(const o of t)if(r.includes(o.toLowerCase().replace("mixamorig:",""))){n=i;break}}),n}enforceSeveredBones(e){if(!(!e||!e.severedBones||e.severedBones.length===0))for(const t of e.severedBones)t.scale.set(1e-4,1e-4,1e-4)}_buildSeveredProp(e,t){const n=Ud[t]||Ud.guard_g11,i=new St,r=new it({color:e==="head"?n.head:n.limb,roughness:.36,metalness:.3}),o=new it({color:n.accent,roughness:.22,metalness:.35,emissive:n.accent,emissiveIntensity:.65}),a=new it({color:n.cuff,roughness:.45,metalness:.22}),c=new it({color:n.skin,roughness:.55,metalness:.05});if(e==="head"){if(t==="cyber_hound"){const d=new X(new Zr(.18,.46,7),r);d.rotation.x=Math.PI/2,i.add(d);const u=new X(new _e(.16,.08,.26),a);u.position.set(0,-.07,.08);const f=new X(new _e(.06,.028,.07),o);f.position.set(-.075,.04,.11);const g=f.clone();g.position.x=.075,i.add(u,f,g)}else{const d=new X(new Ji(.165,14,12),r);if(d.scale.set(.9,1.08,.98),i.add(d),t==="guard_g11"||t==="guard_rocket"){const u=new X(new st(.17,.18,.06,12),r);u.position.y=.03;const f=new X(new _e(.22,.07,.1),o);f.position.set(0,.015,.11);const g=new X(new _e(.16,.08,.1),a);g.position.set(0,-.07,.09),i.add(u,f,g)}else if(t==="sniper"){const u=new X(new st(.036,.036,.045,12),o);u.rotation.x=Math.PI/2,u.position.set(.055,.02,.145),i.add(u)}else if(t==="ninja"){const u=new X(new _e(.16,.11,.08),c);u.position.set(0,-.01,.115);const f=new X(new st(.032,.032,.024,12),o);f.rotation.x=Math.PI/2,f.position.set(0,.085,.14),i.add(u,f)}else if(t.startsWith("reaper")){const u=new X(new Ji(.18,14,12,0,Math.PI*2,0,Math.PI*.68),r);u.position.y=.025;const f=new X(new _e(.035,.018,.02),o);f.position.set(-.045,.01,.155);const g=f.clone();g.position.x=.045,i.add(u,f,g)}}const l=new X(new st(.085,.095,.08,10),pc);l.position.y=-.15;const h=new X(new st(.032,.032,.1,8),Gd);h.position.y=-.17,i.add(l,h)}else{const l=e==="legL"||e==="legR",h=l?.68:.56,d=l?.082:.058,u=new X(new st(d*.8,d,h,10),r);i.add(u);const f=new X(new st(d*1.02,d*.94,h*.34,10),a);f.position.y=-h*.16,i.add(f);const g=l?new _e(d*1.9,d*1.4,d*3):new _e(d*1.6,d*1.9,d*1.2),_=new X(g,r);_.position.set(0,-h*.52,l?d*.65:0),i.add(_);const m=new X(new Ji(d*1.05,8,8),pc);m.position.y=h*.48;const p=new X(new st(d*.36,d*.36,.11,8),Gd);p.position.y=h*.56,i.add(m,p)}return i.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.receiveShadow=!0)}),i}_extractSeveredPiece(e,t,n){if(!t)return null;const i=new Set;t.traverse(_=>{_.isBone&&i.add(_)}),e.model.updateMatrixWorld(!0);const r=new St,o=new T,a=new T,c=new ze;let l=0;if(e.model.traverse(_=>{if(!_.isSkinnedMesh||!_.skeleton)return;const m=_.geometry,p=m.attributes.position,b=m.attributes.normal,E=m.attributes.uv,v=m.attributes.skinIndex,L=m.attributes.skinWeight;if(!p||!v||!L)return;_.skeleton.update();const R=new Set;if(_.skeleton.bones.forEach((Q,W)=>{i.has(Q)&&R.add(W)}),R.size===0)return;const C=new Uint8Array(p.count);for(let Q=0;Q<p.count;Q++){let W=0;for(let B=0;B<4;B++)R.has(v.getComponent(Q,B))&&(W+=L.getComponent(Q,B));C[Q]=W>=.5?1:0}const I=m.index,S=I?I.count/3:p.count/3,y=[],P=[],z=[];c.getNormalMatrix(_.matrixWorld);for(let Q=0;Q<S;Q++){const W=[0,1,2].map(B=>I?I.getX(Q*3+B):Q*3+B);if(!(C[W[0]]+C[W[1]]+C[W[2]]<2)){for(const B of W)o.fromBufferAttribute(p,B),_.applyBoneTransform(B,o),o.applyMatrix4(_.matrixWorld),y.push(o.x,o.y,o.z),b&&(a.fromBufferAttribute(b,B).applyMatrix3(c).normalize(),P.push(a.x,a.y,a.z)),E&&z.push(E.getX(B),E.getY(B));l++}}if(!y.length)return;const O=new Nt;O.setAttribute("position",new ht(y,3)),P.length===y.length&&O.setAttribute("normal",new ht(P,3)),z.length&&O.setAttribute("uv",new ht(z,2)),O.attributes.normal||O.computeVertexNormals();const $=(Array.isArray(_.material)?_.material[0]:_.material).clone();$.side=Pt,$.emissive&&($.emissive.setHex(0),$.emissiveIntensity=0);const Y=new X(O,$);Y.castShadow=!0,Y.receiveShadow=!0,r.add(Y)}),t.traverse(_=>{if(!(_===t||_.isBone||_.isSkinnedMesh)&&_.parent&&_.parent.isBone&&(_.isMesh||_.isGroup)){const m=_.clone(!0),p=new T,b=new qt,E=new T;_.matrixWorld.decompose(p,b,E),m.position.copy(p),m.quaternion.copy(b),m.scale.copy(E),m.matrixAutoUpdate=!0,r.add(m),l+=10}}),l<6||r.children.length===0)return null;r.updateMatrixWorld(!0);const h=new pn().setFromObject(r),d=h.getCenter(new T),u=h.getSize(new T),f=new T;t.getWorldPosition(f);for(const _ of r.children)_.position.sub(d);const g=n==="head"?Math.min(u.x,u.z)*.28:Math.min(u.x,u.y,u.z)*.55;return{group:r,center:d,size:u,capR:Math.max(.03,g)}}_lowestY(e){return e.mesh.updateMatrixWorld(!0),zo.setFromObject(e.mesh),zo.min.y}dismember(e,t,n=null){if(!e||!e.model)return null;e.severedSet||(e.severedSet=new Set),e.severedBones||(e.severedBones=[]);const i=e.archetype==="cyber_hound"?["head","legL","legR"].filter(L=>!e.severedSet.has(L)):["head","armR","armL","legR","legL"].filter(L=>!e.severedSet.has(L));if(i.length===0)return null;const r=n&&i.includes(n)?n:i.includes("head")&&Math.random()<.55?"head":i[Math.floor(Math.random()*i.length)],o=this._findBone(e.model,Uy[r]),a=new T,c=o?this._extractSeveredPiece(e,o,r):null;if(o){if(o.getWorldPosition(a),o.scale.set(1e-4,1e-4,1e-4),e.severedBones.includes(o)||e.severedBones.push(o),o.parent){const L=new X(new Ji(r==="head"?.085:.06,8,8),pc);L.position.copy(o.position),o.parent.add(L),this.arterialEmitters.push({node:L,life:1.1,tick:0})}}else a.copy(e.pos).add(new T(0,r==="head"?1.55:1.05,0));a.y=Math.max(.45,a.y),e.severedSet.add(r);let l,h,d=null;c?(l=c.group,a.copy(c.center),d=c.size.clone().multiplyScalar(.5),h=Math.min(d.x,d.y,d.z)):(l=this._buildSeveredProp(r,e.archetype),h=r==="head"?.165:.11),l.position.copy(a),l.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),this.group.add(l);const u=t.clone().normalize(),f=(Math.random()-.5)*1.1,g=Math.cos(f),_=Math.sin(f),m=u.x*g-u.z*_,p=u.x*_+u.z*g,b=3.2+Math.random()*3.4,E=new T(m*b,3.8+Math.random()*3.2,p*b),v=new T((Math.random()-.5)*15,(Math.random()-.5)*15,(Math.random()-.5)*15);if(this.severedParts.push({mesh:l,pos:a.clone(),vel:E,angVel:v,radius:h,halfExt:d,realPiece:!!c,age:0,bounces:0,settled:!1}),this.severedParts.length>this.maxSeveredParts){const L=this.severedParts.shift();this.group.remove(L.mesh)}return this.spawnBloodSpray(a,u,9,5.6),this.addGroundBlood(e.pos.x+(Math.random()-.5)*.7,e.pos.z+(Math.random()-.5)*.7,1.75+Math.random()*.9,!0),r}_bottomOffset(e){e.mesh.position.set(0,0,0),e.mesh.updateMatrixWorld(!0),zo.setFromObject(e.mesh);const t=zo.min.y;return e.mesh.position.copy(e.pos),t}_layFlat(e,t){if(!e.halfExt)return!1;const n=e.halfExt,i=n.x<=n.y&&n.x<=n.z?Nd:n.y<=n.z?Fd:Bd;return Od.copy(e.mesh.quaternion),Tr.copy(i).applyQuaternion(Od).normalize(),Math.abs(Tr.y)>.985?!0:(Hd.set(0,Tr.y>=0?1:-1,0),kd.setFromUnitVectors(Tr,Hd),zd.identity().slerp(kd,Math.min(1,t*4)),e.mesh.quaternion.premultiply(zd),e.mesh.quaternion.normalize(),!1)}_thinUp(e){const t=e.halfExt,n=t.x<=t.y&&t.x<=t.z?Nd:t.y<=t.z?Fd:Bd;return Math.abs(Tr.copy(n).applyQuaternion(e.mesh.quaternion).normalize().y)}update(e,t=25){for(const n of this.severedParts){if(n.settled){const a=this._layFlat(n,e),c=this._bottomOffset(n);(!a||Math.abs(n.pos.y+c-.002)>.01)&&(n.pos.y=-c+.002,n.mesh.position.copy(n.pos));continue}n.age+=e,n.vel.y-=21.5*e,n.pos.addScaledVector(n.vel,e),n.mesh.rotation.x+=n.angVel.x*e,n.mesh.rotation.y+=n.angVel.y*e,n.mesh.rotation.z+=n.angVel.z*e,n.mesh.position.copy(n.pos);let i=this._bottomOffset(n);if(n.pos.y+i<=.004)if(n.pos.y=-i+.002,n.vel.y<-1.25&&n.bounces<3)n.vel.y=-n.vel.y*.32,n.vel.x*=.62,n.vel.z*=.62,n.angVel.multiplyScalar(.5),n.bounces++,this.addGroundBlood(n.pos.x,n.pos.z,.55+Math.random()*.35,!1);else{n.vel.y=0,n.vel.x*=Math.pow(.02,e),n.vel.z*=Math.pow(.02,e),n.angVel.multiplyScalar(Math.pow(.01,e)),this._layFlat(n,e),i=this._bottomOffset(n),n.pos.y=-i+.002;const a=n.vel.lengthSq()<.02&&n.angVel.lengthSq()<.05;(!n.halfExt||this._thinUp(n)>.97)&&(a&&n.age>.6||n.age>3)&&(n.vel.set(0,0,0),n.angVel.set(0,0,0),n.settled=!0,this.addGroundBlood(n.pos.x,n.pos.z,.8+Math.random()*.4,!0))}const o=Math.hypot(n.pos.x,n.pos.z);o>t-.8&&(n.pos.x=n.pos.x/o*(t-.8),n.pos.z=n.pos.z/o*(t-.8),n.vel.x*=-.4,n.vel.z*=-.4),n.mesh.position.copy(n.pos)}for(let n=this.bloodDrops.length-1;n>=0;n--){const i=this.bloodDrops[n];i.life-=e,i.vel.y-=21*e,i.pos.addScaledVector(i.vel,e),i.mesh.position.copy(i.pos),(i.pos.y<=.03||i.life<=0)&&(i.pos.y<=.03&&Math.random()<.52&&this.addGroundBlood(i.pos.x,i.pos.z,.42+Math.random()*.55,Math.random()<.4),this.group.remove(i.mesh),this.bloodDrops.splice(n,1))}for(let n=this.arterialEmitters.length-1;n>=0;n--){const i=this.arterialEmitters[n];if(i.life-=e,i.tick-=e,i.tick<=0){i.tick=.1;const r=new T;i.node.getWorldPosition(r),this.spawnBloodSpray(r,new T(Math.random()-.5,1,Math.random()-.5),2,2.6)}i.life<=0&&this.arterialEmitters.splice(n,1)}for(let n=this.screenSplats.length-1;n>=0;n--){const i=this.screenSplats[n];i.life-=e,i.yOffset+=i.dripSpeed*e;const r=Math.max(0,Math.min(.86,i.life/i.maxLife*.95));i.el.style.opacity=r.toFixed(3),i.el.style.transform="translate(-50%, calc(-50% + "+i.yOffset.toFixed(1)+"px)) rotate("+i.rot+"deg)",i.life<=0&&(i.el.remove(),this.screenSplats.splice(n,1))}}}function hl(s){return s<0?0:s>1?1:s}function ft(s,e,t){const n=hl((t-s)/(e-s));return n*n*(3-2*n)}function Wt(s,e,t){return s+(e-s)*t}const Vd=new In(0,0,0,"YXZ"),Wd=new qt;class Oy{constructor(e){this.bones={},e.traverse(t=>{t.isBone&&(this.bones[t.name]=t)}),this.hitTimer=0,this.hitDuration=.28,this.hitDir=1,this.throwTimer=0,this.throwDuration=.3,this.recallTimer=0,this.recallDuration=.26,this.smoothedTurn=0,this.prevYaw=null,this.idleElapsed=0,this.nextIdleVarAt=4.2,this.idleVarPlaying=!1,this.headLookYaw=0}triggerHit(e=1){this.hitTimer=this.hitDuration,this.hitDir=e>=0?1:-1}triggerThrow(){this.throwTimer=this.throwDuration}triggerRecall(){this.recallTimer=this.recallDuration}_getBone(e){return this.bones[e]||this.bones[e.replace(/\./g,"")]}_addRot(e,t,n,i){const r=this._getBone(e);r&&(Vd.set(t,n,i,"YXZ"),Wd.setFromEuler(Vd),r.quaternion.multiply(Wd))}_addPos(e,t,n,i){const r=this._getBone(e);r&&(r.position.x+=t,r.position.y+=n,r.position.z+=i)}apply(e){const{dt:t,elapsed:n,yaw:i,moveMag:r,isDashing:o,dashDirLocalX:a=0,attackType:c,attackT:l=0,execType:h,execT:d=0,lookTargetYawOffset:u=0,rageActive:f=!1,isAirborne:g=!1,vy:_=0,playIdleVariation:m}=e;this.prevYaw===null&&(this.prevYaw=i);let p=i-this.prevYaw;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;this.prevYaw=i;const b=t>1e-4?Fe.clamp(p/t,-7,7):0;if(this.smoothedTurn=Wt(this.smoothedTurn,b,Math.min(1,t*10)),this.hitTimer>0&&(this.hitTimer=Math.max(0,this.hitTimer-t)),this.throwTimer>0&&(this.throwTimer=Math.max(0,this.throwTimer-t)),this.recallTimer>0&&(this.recallTimer=Math.max(0,this.recallTimer-t)),h==="armed"){this._applyExecArmed(d);return}if(h==="unarmed"){this._applyExecUnarmed(d);return}if(c)this.idleElapsed=0,this._applyAttack(c,l);else if(o)this.idleElapsed=0,this._applyDodge(a);else if(g)this.idleElapsed=0,this._applyAirborne(_,n);else if(r>.08)this.idleElapsed=0,this._applyLocomotion(r,f,n);else{this.idleElapsed+=t,this.idleElapsed>=this.nextIdleVarAt&&m&&(this.idleElapsed=0,this.nextIdleVarAt=5.5+Math.random()*3.5,m());const E=Fe.clamp(u,-.55,.55);this.headLookYaw=Wt(this.headLookYaw,E,Math.min(1,t*5)),this._addRot("neck1",f?.08:0,this.headLookYaw*.45,0),this._addRot("head",f?-.05:0,this.headLookYaw*.55,0);const v=Math.sin(n*2.3)>.94?.14:0;this._addRot("ear.L",-.05-(f?.25:0),0,v),this._addRot("ear.R",-.05-(f?.25:0),0,-v*.6)}if(this.throwTimer>0){const E=1-this.throwTimer/this.throwDuration;this._applyThrow(E)}if(this.recallTimer>0){const E=1-this.recallTimer/this.recallDuration;this._applyRecall(E)}if(this.hitTimer>0){const E=1-this.hitTimer/this.hitDuration;this._applyHitReaction(E)}}_applyLocomotion(e,t,n){const i=Fe.clamp(this.smoothedTurn*.055*e,-.28,.28);this._addRot("hips",.04*e,i*.35,-i*.85),this._addRot("spine2",.03*e,i*.55,-i*.35),this._addRot("chest",.04*e,i*.45,0),this._addRot("neck1",.08*e+(t?.1:0),i*.55,0),this._addRot("head",-.07*e,i*.35,i*.25);const r=.22*e+(t?.25:0);this._addRot("ear.L",-r,0,-.15*e),this._addRot("ear.R",-r,0,.15*e);const o=-i*.9+Math.sin(n*12)*.06*e;this._addRot("tail1",.12*e,o,0),this._addRot("tail2",.08*e,o*.7,0)}_applyDodge(e){const t=Fe.clamp(e*.35,-.35,.35);this._addPos("hips",0,-.08,.05),this._addRot("hips",.14,0,t),this._addRot("spine2",.1,-t*.3,0),this._addRot("chest",.08,0,0),this._addRot("neck1",.18,0,0),this._addRot("head",-.2,0,-t*.4),this._addRot("ear.L",-.52,0,-.25),this._addRot("ear.R",-.52,0,.25),this._addRot("clavicle.L",-.3,0,0),this._addRot("clavicle.R",-.3,0,0),this._addRot("rearUpr.L",.35,0,0),this._addRot("rearUpr.R",.35,0,0),this._addRot("tail1",.35,-t*.8,0)}_applyAirborne(e,t){const n=hl((e+2)/14),i=1-n,r=Wt(.32,-.42,n);this._addPos("hips",0,.04*n,.03),this._addRot("hips",r*.55,0,0),this._addRot("spine2",r*.45,0,0),this._addRot("chest",r*.55,0,0),this._addRot("neck1",Wt(-.18,-.32,n),0,0),this._addRot("head",Wt(.12,-.15,n),0,0),this._addRot("clavicle.L",.62*n-.48*i,0,.12),this._addRot("clavicle.R",.62*n-.48*i,0,-.12),this._addRot("frontLwr.L",-.58*n+.35*i,0,0),this._addRot("frontLwr.R",-.58*n+.35*i,0,0),this._addRot("rearUpr.L",-.55*n+.25*i,0,0),this._addRot("rearUpr.R",-.55*n+.25*i,0,0),this._addRot("tail1",-.3*n+.38*i,Math.sin(t*10)*.08,0),this._addRot("ear.L",-.45,0,-.18),this._addRot("ear.R",-.45,0,.18)}_applyAttack(e,t){const n=1-ft(.78,1,t);if(e==="light1"){const i=ft(.16,.62,t),r=Wt(-.55,.68,i)*n,o=Math.sin(t*Math.PI)*.06;this._addPos("hips",0,-o,.04*i*n),this._addRot("hips",.1*n,r*.28,-r*.16),this._addRot("spine2",.08*n,r*.48,-r*.12),this._addRot("chest",.06*n,r*.55,0),this._addRot("neck1",.12*n,r*.65,-r*.18),this._addRot("neck2",.05*n,r*.45,0),this._addRot("head",-.08*n,r*.45,-r*.22),this._addRot("clavicle.R",-.38*i*n,0,0),this._addRot("frontLwr.R",.28*i*n,0,0),this._addRot("clavicle.L",.25*i*n,0,0),this._addRot("rearUpr.L",.22*n,0,0),this._addRot("rearUpr.R",-.15*n,0,0),this._addRot("ear.L",-.4*n,0,-.18*n),this._addRot("ear.R",-.4*n,0,.18*n),this._addRot("tail1",.2*n,-r*.9,0),this._addRot("tail2",.1*n,-r*.6,0)}else if(e==="light2"){const i=ft(.14,.64,t),r=Wt(.6,-.72,i)*n,o=Wt(.18,-.22,i)*n;this._addPos("hips",0,-Math.sin(t*Math.PI)*.055,.05*i*n),this._addRot("hips",.08*n,r*.3,-r*.18),this._addRot("spine2",o*.45,r*.5,-r*.12),this._addRot("chest",o*.55,r*.58,0),this._addRot("neck1",o*.65,r*.62,-r*.2),this._addRot("head",o*.5,r*.45,-r*.25),this._addRot("clavicle.L",-.42*i*n,0,0),this._addRot("frontLwr.L",.3*i*n,0,0),this._addRot("clavicle.R",.24*i*n,0,0),this._addRot("ear.L",-.42*n,0,0),this._addRot("ear.R",-.42*n,0,0),this._addRot("tail1",.25*n,-r*.95,0)}else if(e==="light3"){const i=Math.sin(t*Math.PI);this._addPos("hips",0,-.1*i,0),this._addRot("hips",.18*i,.35*i,-.28*i),this._addRot("spine2",.12*i,.45*i,-.18*i),this._addRot("chest",.1*i,.4*i,0),this._addRot("neck1",.22*i,.45*i,-.22*i),this._addRot("head",-.18*i,.35*i,-.15*i),this._addRot("clavicle.L",-.35*i,0,.2*i),this._addRot("clavicle.R",.3*i,0,-.2*i),this._addRot("rearUpr.L",.38*i,0,0),this._addRot("rearUpr.R",-.25*i,0,0),this._addRot("tail1",.32*i,-.75*i,0),this._addRot("tail2",.18*i,-.55*i,0),this._addRot("ear.L",-.55*i,0,0),this._addRot("ear.R",-.55*i,0,0)}else if(e==="light4"){const i=ft(0,.38,t)*(1-ft(.38,.68,t)),r=ft(.36,.72,t)*n,o=-.52*i+.55*r,a=ft(.62,.78,t)*n;this._addPos("hips",0,.04*i-.11*a,.05*r),this._addRot("hips",o*.45,0,0),this._addRot("spine2",o*.55,0,0),this._addRot("chest",o*.62,0,0),this._addRot("neck1",o*.72,0,0),this._addRot("head",o*.55,0,0),this._addRot("clavicle.L",.65*i-.45*r,0,0),this._addRot("clavicle.R",.65*i-.45*r,0,0),this._addRot("frontLwr.L",-.55*i+.3*r,0,0),this._addRot("frontLwr.R",-.55*i+.3*r,0,0),this._addRot("rearUpr.L",-.45*i+.35*a,0,0),this._addRot("rearUpr.R",-.45*i+.35*a,0,0),this._addRot("tail1",-.35*i+.45*r,0,0),this._addRot("ear.L",-.48*n,0,0),this._addRot("ear.R",-.48*n,0,0)}else if(e==="heavy1"){const i=ft(0,.34,t)*(1-ft(.34,.5,t)),r=ft(.36,.66,t)*n,o=ft(.6,.8,t)*n,a=-.34*i+.24*r;this._addPos("hips",0,.04*i-.08*o,.06*r),this._addRot("hips",a*.38,0,0),this._addRot("spine2",a*.4,0,0),this._addRot("chest",a*.42,0,0),this._addRot("neck1",a*.44,0,0),this._addRot("head",a*.32,0,0),this._addRot("clavicle.L",.58*i-.42*r,0,.14*o),this._addRot("clavicle.R",.58*i-.42*r,0,-.14*o),this._addRot("frontLwr.L",-.46*i+.34*o,0,0),this._addRot("frontLwr.R",-.46*i+.34*o,0,0),this._addRot("rearUpr.L",-.36*i+.3*o,0,0),this._addRot("rearUpr.R",-.36*i+.3*o,0,0),this._addRot("tail1",-.32*i+.42*r,0,0),this._addRot("ear.L",-.48*n,0,0),this._addRot("ear.R",-.48*n,0,0)}else if(e==="heavy2"){const i=ft(0,.22,t)*(1-ft(.22,.38,t)),r=ft(.22,.66,t)*n,o=Wt(-.22,.26,r)*n,a=.24*i-.34*r;this._addPos("hips",0,-.09*i+.03*r,.05*r),this._addRot("hips",a*.36,o*.24,0),this._addRot("spine2",a*.38,o*.32,0),this._addRot("chest",a*.42,o*.36,0),this._addRot("neck1",a*.45,o*.38,0),this._addRot("head",a*.3,o*.28,0),this._addRot("clavicle.L",-.3*i+.56*r,0,.1*r),this._addRot("clavicle.R",-.3*i+.56*r,0,-.1*r),this._addRot("frontLwr.L",.32*i-.44*r,0,0),this._addRot("frontLwr.R",.32*i-.44*r,0,0),this._addRot("rearUpr.L",.28*i-.22*r,0,0),this._addRot("rearUpr.R",.28*i-.22*r,0,0),this._addRot("tail1",.28*i-.34*r,-o*.75,0),this._addRot("ear.L",-.45*n,0,0),this._addRot("ear.R",-.45*n,0,0)}else if(e==="heavy3"){const i=Math.sin(t*Math.PI);this._addPos("hips",0,-.04*i,0),this._addRot("hips",.08*i,.22*i,-.05*i),this._addRot("spine2",.06*i,.26*i,0),this._addRot("chest",.05*i,.24*i,0),this._addRot("neck1",.08*i,.26*i,0),this._addRot("head",-.06*i,.2*i,0),this._addRot("clavicle.L",-.22*i,0,.14*i),this._addRot("clavicle.R",.18*i,0,-.14*i),this._addRot("rearUpr.L",.24*i,0,0),this._addRot("rearUpr.R",-.18*i,0,0),this._addRot("tail1",.26*i,-.68*i,0),this._addRot("tail2",.16*i,-.48*i,0),this._addRot("ear.L",-.52*i,0,0),this._addRot("ear.R",-.52*i,0,0)}else if(e==="launcher"){const i=ft(0,.2,t)*(1-ft(.2,.36,t)),r=ft(.2,.65,t)*n,o=.22*i-.38*r;this._addPos("hips",0,-.08*i+.04*r,.05*r),this._addRot("hips",o*.38,0,0),this._addRot("spine2",o*.4,0,0),this._addRot("chest",o*.44,0,0),this._addRot("neck1",o*.48,0,0),this._addRot("head",o*.32,0,0),this._addRot("clavicle.L",-.28*i+.62*r,0,.12*r),this._addRot("clavicle.R",-.28*i+.62*r,0,-.12*r),this._addRot("frontLwr.L",.3*i-.48*r,0,0),this._addRot("frontLwr.R",.3*i-.48*r,0,0),this._addRot("rearUpr.L",.28*i-.28*r,0,0),this._addRot("rearUpr.R",.28*i-.28*r,0,0),this._addRot("tail1",.25*i-.36*r,0,0),this._addRot("ear.L",-.48*n,0,0),this._addRot("ear.R",-.48*n,0,0)}else if(e==="slam"){const i=ft(0,.44,t)*(1-ft(.44,.64,t)),r=ft(.44,.72,t)*n,o=ft(.66,.8,t)*n,a=-.68*i+.68*r;this._addPos("hips",0,.05*i-.14*o,.06*r),this._addRot("hips",a*.52,0,0),this._addRot("spine2",a*.6,0,0),this._addRot("chest",a*.68,0,0),this._addRot("neck1",a*.75,0,0),this._addRot("head",a*.55,0,0),this._addRot("clavicle.L",.78*i-.58*r,0,.18*o),this._addRot("clavicle.R",.78*i-.58*r,0,-.18*o),this._addRot("frontLwr.L",-.65*i+.42*o,0,0),this._addRot("frontLwr.R",-.65*i+.42*o,0,0),this._addRot("rearUpr.L",-.55*i+.45*o,0,0),this._addRot("rearUpr.R",-.55*i+.45*o,0,0),this._addRot("tail1",-.45*i+.55*r,0,0),this._addRot("ear.L",-.55*n,0,0),this._addRot("ear.R",-.55*n,0,0)}else if(e==="feral"){const i=ft(.1,.52,t)*n,r=Math.sin(hl((t-.25)/.45)*Math.PI);this._addPos("hips",0,-.07*i,.08*i),this._addRot("hips",.16*i,.22*r,0),this._addRot("spine2",.14*i,.28*r,0),this._addRot("chest",.12*i,.3*r,0),this._addRot("neck1",.2*i,-.35*r,.18*r),this._addRot("head",-.1*i,.48*r,-.25*r),this._addRot("clavicle.R",-.68*i,0,-.15*i),this._addRot("frontLwr.R",.45*i,0,0),this._addRot("clavicle.L",.22*i,0,0),this._addRot("ear.L",-.55*n,0,0),this._addRot("ear.R",-.55*n,0,0)}}_applyThrow(e){const t=Math.sin(e*Math.PI),n=Wt(-.55,.72,ft(.18,.65,e))*t;this._addRot("spine2",0,n*.45,0),this._addRot("chest",-.08*t,n*.6,0),this._addRot("neck1",.06*t,n*.78,-n*.22),this._addRot("head",-.1*t,n*.55,-n*.25)}_applyRecall(e){const t=Math.sin(e*Math.PI);this._addPos("hips",0,-.05*t,-.05*t),this._addRot("chest",-.18*t,-.28*t,0),this._addRot("neck1",-.28*t,-.35*t,.15*t),this._addRot("head",-.22*t,-.25*t,.18*t),this._addRot("ear.L",-.35*t,0,0),this._addRot("ear.R",-.35*t,0,0)}_applyHitReaction(e){const t=Math.sin(e*Math.PI)*(1-e*.35),n=this.hitDir;this._addPos("hips",0,-.045*t,-.04*t),this._addRot("hips",-.12*t,.15*n*t,.16*n*t),this._addRot("spine2",-.16*t,.22*n*t,.12*n*t),this._addRot("chest",-.2*t,.25*n*t,0),this._addRot("neck1",-.25*t,.3*n*t,.22*n*t),this._addRot("head",-.18*t,.22*n*t,.2*n*t),this._addRot("ear.L",-.6*t,0,-.25*t),this._addRot("ear.R",-.6*t,0,.25*t)}_applyExecArmed(e){const t=1-ft(.86,1,e);if(e<.44){const n=ft(.18,.42,e),i=Wt(-.72,.65,n),r=Wt(.24,-.25,n);this._addPos("hips",0,-.08*(1-n),.06*n),this._addRot("hips",.12,i*.3,-i*.18),this._addRot("spine2",r*.45,i*.55,0),this._addRot("chest",r*.55,i*.62,0),this._addRot("neck1",r*.65,i*.7,-i*.22),this._addRot("head",r*.45,i*.52,-i*.25),this._addRot("clavicle.R",-.45*n,0,0),this._addRot("clavicle.L",.3*n,0,0),this._addRot("ear.L",-.55,0,0),this._addRot("ear.R",-.55,0,0)}else{const n=ft(.46,.68,e),i=Wt(.75,-.88,n)*t,r=Wt(-.18,.22,n)*t;this._addPos("hips",0,-.1*t,.08*n*t),this._addRot("hips",.14*t,i*.35,-i*.22),this._addRot("spine2",r*.5,i*.58,-i*.14),this._addRot("chest",r*.55,i*.65,0),this._addRot("neck1",r*.6,i*.72,-i*.25),this._addRot("head",r*.45,i*.55,-i*.28),this._addRot("clavicle.L",-.5*n*t,0,0),this._addRot("clavicle.R",.35*n*t,0,0),this._addRot("tail1",.32*t,-i*1,0),this._addRot("ear.L",-.55*t,0,0),this._addRot("ear.R",-.55*t,0,0)}}_applyExecUnarmed(e){const t=1-ft(.86,1,e);if(e<.26){const n=ft(.08,.26,e);this._addPos("hips",0,-.09*(1-n)+.04*n,.1*n),this._addRot("hips",Wt(.24,-.35,n),0,0),this._addRot("spine2",Wt(.18,-.32,n),0,0),this._addRot("chest",Wt(.15,-.38,n),0,0),this._addRot("neck1",Wt(.2,-.3,n),0,0),this._addRot("clavicle.L",-.75*n,0,.18*n),this._addRot("clavicle.R",-.75*n,0,-.18*n),this._addRot("ear.L",-.6,0,0),this._addRot("ear.R",-.6,0,0)}else if(e<.66){const n=(e-.26)/.4,i=Math.sin(n*Math.PI*5)*.62,r=Math.sin(n*Math.PI*6);this._addPos("hips",0,-.04,.09),this._addRot("hips",-.26,i*.22,-i*.18),this._addRot("spine2",-.22,i*.42,0),this._addRot("chest",-.25,i*.52,-i*.15),this._addRot("neck1",-.18,i*.78,-i*.35),this._addRot("neck2",-.12,i*.6,-i*.3),this._addRot("head",.08,i*.65,-i*.4),this._addRot("clavicle.L",-.62+r*.35,0,.15),this._addRot("clavicle.R",-.62-r*.35,0,-.15),this._addRot("tail1",.35,-i*.85,0),this._addRot("ear.L",-.65,0,-.2),this._addRot("ear.R",-.65,0,.2)}else{const n=ft(.66,.78,e)*t;this._addPos("hips",0,-.1*t,-.06*n),this._addRot("hips",.16*t,-.45*n,.18*n),this._addRot("spine2",-.2*n,-.55*n,0),this._addRot("chest",-.28*n,-.6*n,0),this._addRot("neck1",-.35*n,-.75*n,.35*n),this._addRot("head",-.28*n,-.62*n,.38*n),this._addRot("tail1",.3*t,.65*n,0),this._addRot("ear.L",-.55*t,0,0),this._addRot("ear.R",-.55*t,0,0)}}}const Xd=new In(0,0,0,"YXZ"),qd=new qt;function hn(s,e){let t=null;return s.traverse(n=>{if(t||!n.isBone)return;const i=n.name.toLowerCase();for(const r of e)if(i===r||i.endsWith(":"+r)||i.includes(r)){t=n;return}}),t}function tn(s,e,t,n){s&&(Xd.set(e,t,n,"YXZ"),qd.setFromEuler(Xd),s.quaternion.multiply(qd))}function ky(s){const e=s.model;s.physBones={hips:hn(e,["hips","pelvis"]),spine:hn(e,["spine","spine2"]),spine1:hn(e,["spine1","chest"]),spine2:hn(e,["spine2","chest"]),neck:hn(e,["neck","neck1"]),head:hn(e,["head"]),armL:hn(e,["leftarm","clavicle.l","upperarm_l"]),armR:hn(e,["rightarm","clavicle.r","upperarm_r"]),foreArmL:hn(e,["leftforearm","frontlwr.l","lowerarm_l"]),foreArmR:hn(e,["rightforearm","frontlwr.r","lowerarm_r"]),upLegL:hn(e,["leftupleg","rearupr.l","thigh_l"]),upLegR:hn(e,["rightupleg","rearupr.r","thigh_r"]),legL:hn(e,["leftleg","rearlwr.l","calf_l"]),legR:hn(e,["rightleg","rearlwr.r","calf_r"])},s.baseModelY=s.model.position.y,s.phys={hitEnergy:0,hitLocalX:0,hitLocalZ:-1,airPitch:0,airRoll:0,airPitchVel:0,airRollVel:0,wasAirborne:!1,landSquash:0,ragdoll:null}}function vf(s,e,t,n){const i=s.phys;if(!i)return;const r=Math.cos(-s.yaw),o=Math.sin(-s.yaw),a=e.x*r-e.z*o,c=e.x*o+e.z*r,l=Math.hypot(a,c)||1;if(i.hitLocalX=a/l,i.hitLocalZ=c/l,i.hitEnergy=Math.min(1.35,Math.max(i.hitEnergy*.5,t?1.15:.72)),n>0){const h=i.hitLocalZ<=0?-1:1;i.airPitchVel=h*(3.2+Math.min(3.5,n*.32)),i.airRollVel=i.hitLocalX*(2+Math.random()*1.4),i.wasAirborne=!0}else s.pos.y>.35&&(i.airPitchVel+=i.hitLocalZ<=0?-2.2:2.2,i.airRollVel+=i.hitLocalX*1.8)}function yf(s,e,t,n=!1){const i=s.phys;if(!i)return;const r=!!(s.hasDeathClip&&!n&&!t&&s.pos.y<.25),o=Math.cos(-s.yaw),a=Math.sin(-s.yaw),c=e.x*o-e.z*a,l=e.x*a+e.z*o;let h=-Math.PI*.485,d=(Math.random()-.5)*.38;Math.abs(c)>Math.abs(l)*1.15?(h=(l<0?-.35:.35)+(Math.random()-.5)*.2,d=(c>=0?1:-1)*Math.PI*.47):l>.2&&(h=Math.PI*.485,d=(Math.random()-.5)*.34);const u=Math.random(),f=.6+Math.random()*.8,g=.6+Math.random()*.8,_=.15+Math.random()*.55,m=.15+Math.random()*.55,p={};if(!r){s.mixer.stopAllAction();for(const[b,E]of Object.entries(s.physBones))E&&(p[b]=E.quaternion.clone())}return i.ragdoll={useDeadClip:r,settled:!1,age:0,settleProgress:0,pitch:i.airPitch,roll:i.airRoll,pitchVel:i.airPitchVel||(h<0?-3.4:3.4)*(t?1.25:.9),rollVel:i.airRollVel||d*1.6,yawSpin:(Math.random()-.5)*(t?2.6:1.1),targetPitch:h,targetRoll:d,restQuats:p,pose:{spineX:(h<0?-.18:.18)+(u-.5)*.16,spineZ:(u-.5)*.24,headX:h<0?-.25:.28,headY:(Math.random()-.5)*.75,armLX:-.35*f,armLZ:.55+Math.random()*.65,armRX:-.35*g,armRZ:-(.55+Math.random()*.65),foreL:.25+Math.random()*.55,foreR:.25+Math.random()*.55,upLegL:-.18*_,upLegR:-.18*m,legL:_*.85,legR:m*.85}},r}function zy(s,e){const t=s.phys,n=s.physBones;if(!(!t||!n)){if(s.pos.y>.08){t.wasAirborne=!0,t.airPitch+=t.airPitchVel*e,t.airRoll+=t.airRollVel*e,t.airPitch=Fe.clamp(t.airPitch,-Math.PI*.85,Math.PI*.85),t.airRoll=Fe.clamp(t.airRoll,-Math.PI*.65,Math.PI*.65),t.airPitchVel*=Math.pow(.28,e),t.airRollVel*=Math.pow(.28,e);const i=Math.min(1,s.pos.y/1.4);tn(n.spine,-.22*i,0,0),tn(n.armL,-.55*i,0,.65*i),tn(n.armR,-.55*i,0,-.65*i),tn(n.upLegL,-.45*i,0,.15*i),tn(n.upLegR,-.35*i,0,-.15*i),tn(n.legL,.65*i,0,0),tn(n.legR,.5*i,0,0)}else{t.wasAirborne&&(t.wasAirborne=!1,t.landSquash=1);const i=Math.min(1,e*11);t.airPitch=Fe.lerp(t.airPitch,0,i),t.airRoll=Fe.lerp(t.airRoll,0,i),t.airPitchVel*=Math.pow(.05,e),t.airRollVel*=Math.pow(.05,e)}if(t.landSquash>.005?(t.landSquash*=Math.pow(.008,e),tn(n.spine,.25*t.landSquash,0,0)):t.landSquash=0,s.model.rotation.x=t.airPitch,s.model.rotation.z=t.airRoll,s.model.position.y=s.baseModelY-t.landSquash*.12,t.hitEnergy>.01){const i=t.hitEnergy,r=-t.hitLocalZ*.42*i,o=t.hitLocalX*.36*i,a=-t.hitLocalX*.42*i;tn(n.spine,r*.45,a*.4,o*.4),tn(n.spine1,r*.55,a*.5,o*.35),tn(n.neck,r*.6,a*.3,0),tn(n.head,r*.5,a*.45,o*.3),tn(n.armL,-.35*i,0,.35*i),tn(n.armR,-.35*i,0,-.35*i),t.hitEnergy*=Math.pow(.018,e)}else t.hitEnergy=0}}function Hy(s,e,t,n){const i=s.phys,r=i&&i.ragdoll;if(!r||r.settled)return!1;r.age+=e;const o=s.pos.y>0||Math.abs(s.vel.y)>.05||s.vel.x*s.vel.x+s.vel.z*s.vel.z>.03;if(o){s.vel.y-=23*e,s.pos.addScaledVector(s.vel,e),s.pos.y<=0&&(s.pos.y=0,Math.abs(s.vel.y)>1.8?(s.vel.y=-s.vel.y*.24,s.vel.x*=.52,s.vel.z*=.52,r.pitchVel*=.45,r.rollVel*=.45,r.yawSpin*=.4,n&&n.addGroundBlood(s.pos.x,s.pos.z,1.05,!0)):(s.vel.y=0,s.vel.x*=Math.pow(.012,e),s.vel.z*=Math.pow(.012,e)));const u=Math.hypot(s.pos.x,s.pos.z);u>t-1.2&&(s.pos.x=s.pos.x/u*(t-1.2),s.pos.z=s.pos.z/u*(t-1.2),s.vel.x*=-.3,s.vel.z*=-.3),s.root.position.copy(s.pos)}if(r.useDeadClip)return s.model.rotation.x=Fe.lerp(s.model.rotation.x,0,Math.min(1,e*8)),s.model.rotation.z=Fe.lerp(s.model.rotation.z,0,Math.min(1,e*8)),!o&&r.age>3.1?(r.settled=!0,!1):!0;if(s.pos.y>.08)r.pitch+=r.pitchVel*e,r.roll+=r.rollVel*e,s.yaw+=r.yawSpin*e,s.root.rotation.y=s.yaw,r.pitchVel*=Math.pow(.45,e),r.rollVel*=Math.pow(.45,e);else{const u=Math.min(1,e*7.5);r.pitch=Fe.lerp(r.pitch,r.targetPitch,u),r.roll=Fe.lerp(r.roll,r.targetRoll,u),r.settleProgress=Math.min(1,r.settleProgress+e*3)}s.model.rotation.x=r.pitch,s.model.rotation.z=r.roll;const a=Math.min(1,Math.max(Math.abs(r.pitch),Math.abs(r.roll))/(Math.PI*.48));s.model.position.y=s.baseModelY+a*.12;const c=s.physBones,l=r.pose,h=1-Math.pow(1-Math.min(1,r.age*2.4),3),d=(u,f,g,_)=>{const m=c[u],p=r.restQuats[u];!m||!p||(m.quaternion.copy(p),tn(m,f*h,g*h,_*h))};return d("spine",l.spineX,0,l.spineZ),d("head",l.headX,l.headY,0),d("armL",l.armLX,0,l.armLZ),d("armR",l.armRX,0,l.armRZ),d("foreArmL",l.foreL,0,0),d("foreArmR",l.foreR,0,0),d("upLegL",l.upLegL,0,.12),d("upLegR",l.upLegR,0,-.12),d("legL",l.legL,0,0),d("legR",l.legR,0,0),!o&&r.settleProgress>=.99&&Math.abs(r.pitch-r.targetPitch)<.02&&Math.abs(r.roll-r.targetRoll)<.02?(r.settled=!0,!1):!0}const un=document.getElementById("game-canvas"),$r=document.getElementById("screen-fx"),Gy=document.getElementById("blood-border"),Vy=document.getElementById("screen-blood-layer"),Hl=document.getElementById("level-select-overlay"),Yd=document.getElementById("level-select-btn"),jd=document.getElementById("level-back-btn"),Di=document.getElementById("endless-select-overlay"),Kd=document.getElementById("endless-back-btn"),Zd=document.getElementById("controls-toggle-btn"),Jr=document.getElementById("briefing-overlay"),$d=document.getElementById("briefing-back-btn"),Gl=document.getElementById("pause-overlay"),Jd=document.getElementById("pause-sector-badge"),Qd=document.getElementById("pause-resume-btn"),eu=document.getElementById("pause-restart-btn"),tu=document.getElementById("pause-levels-btn"),nu=document.getElementById("pause-briefing-btn"),iu=document.getElementById("pause-dmg-nums-btn"),Ho=document.getElementById("pause-dmg-nums-pill"),su=document.getElementById("pause-notifs-btn"),Go=document.getElementById("pause-notifs-pill"),ru=document.getElementById("pause-menu-btn"),ou=document.getElementById("menu-btn"),au=document.getElementById("end-level-btn"),aa=document.getElementById("floating-layer"),Ar=document.getElementById("lock-reticle"),ui=document.getElementById("exec-prompt"),cu=document.getElementById("exec-tag-key"),lu=document.getElementById("exec-tag-label"),Mf="wolf_slayer_hide_damage_numbers";let Zn=!1;try{Zn=localStorage.getItem(Mf)==="1"}catch{}function Sf(){Ho&&(Ho.textContent=Zn?"HIDDEN":"SHOWN",Ho.classList.toggle("off",Zn),Ho.classList.toggle("on",!Zn))}function wf(s){Zn=!!s;try{localStorage.setItem(Mf,Zn?"1":"0")}catch{}Sf()}Sf();const Ef="wolf_slayer_text_notifications";let fn=!1;try{fn=localStorage.getItem(Ef)==="1"}catch{}function bf(){Go&&(Go.textContent=fn?"ON":"OFF",Go.classList.toggle("on",fn),Go.classList.toggle("off",!fn))}function Tf(s){fn=!!s;try{localStorage.setItem(Ef,fn?"1":"0")}catch{}bf(),fn||(tr&&tr.classList.add("hidden"),ui&&ui.classList.add("hidden"),Qr&&Qr.classList.add("hidden"),kr&&kr.classList.add("hidden"),aa&&Array.from(aa.children).forEach(e=>{(e.classList.contains("callout")||e.classList.contains("rage"))&&e.remove()}))}function er(s,e,t="callout"){fn&&Sa.spawn(s,e,t)}bf();function hu(s){return xt===1?"grass":xt===2?"stone":xt===3?"metal":xt===4?s.z<-24?"grass":Math.abs(s.x)<=5.4?"stone":"dirt":"stone"}const hr=document.getElementById("hud"),Vl=document.getElementById("title-overlay"),Af=document.getElementById("end-overlay"),tr=document.getElementById("area-card"),Wy=document.getElementById("area-card-sector"),Xy=document.getElementById("area-card-title"),qy=document.getElementById("area-card-sub"),Yy=document.getElementById("load-section"),jy=document.getElementById("load-bar-fill"),Rf=document.getElementById("load-status"),Ky=document.getElementById("mode-buttons"),Zy=document.getElementById("start-btn"),$y=document.getElementById("endless-title-btn"),Jy=document.getElementById("hp-fill"),Qy=document.getElementById("hp-trail"),eM=document.getElementById("hp-text"),tM=document.getElementById("rage-fill"),nM=document.getElementById("rage-text"),Cs=document.getElementById("rage-label"),Pr=document.getElementById("area-hud-label"),Rr=document.getElementById("wave-label"),iM=document.getElementById("enemies-left"),Qr=document.getElementById("sword-status-pill"),kr=document.getElementById("cache-pill"),du=document.getElementById("boss-bar"),sM=document.getElementById("boss-name"),rM=document.getElementById("boss-hp-text"),oM=document.getElementById("boss-fill"),uu=document.getElementById("style-box"),zr=document.getElementById("style-letter"),aM=document.getElementById("style-word"),cM=document.getElementById("style-meter-fill"),lM=document.getElementById("combo-count"),hM=document.getElementById("score-val"),fu=document.getElementById("mute-btn"),Bi=document.getElementById("touch-hud"),Cr=document.getElementById("joystick-zone"),pu=document.getElementById("joystick-knob"),dM=document.getElementById("end-eyebrow"),uM=document.getElementById("end-title"),fM=document.getElementById("stat-score"),pM=document.getElementById("stat-style"),mM=document.getElementById("stat-combo"),gM=document.getElementById("stat-kills"),_M=document.getElementById("stat-wave"),xM=document.getElementById("restart-btn"),vM=document.getElementById("continue-btn"),$n=new Vv({canvas:un,antialias:!0,powerPreference:"high-performance"});$n.setPixelRatio(Math.min(window.devicePixelRatio||1,2));$n.setSize(window.innerWidth,window.innerHeight);$n.shadowMap.enabled=!0;$n.shadowMap.type=wu;$n.toneMapping=bu;$n.toneMappingExposure=1.34;const Ut=new ym,sn=new rn(52,window.innerWidth/window.innerHeight,.1,220),Ns=new qn(14477560,6.5,16,1.3);Ns.position.set(0,3.2,6.5);Ut.add(Ns);const ts=new cf(15660543,26,20,Math.PI*.28,.55,1.2);ts.position.set(2.4,3.4,8.6);ts.target.position.set(0,.85,5);Ut.add(ts,ts.target);const ns=new qn(16718382,18,12,1.35);ns.position.set(-2.2,2.2,3.4);Ut.add(ns);let Ui="title",Cf="title",kn=null;const an=new Ty(Ut),At=new Cy(Ut),ca=new Ry(Ut,18),Sa=new Ly(aa),mt=new By(Ut,Vy),zs=[{letter:"D",word:"DISMAL",threshold:0},{letter:"C",word:"CRAZY",threshold:120},{letter:"B",word:"BADASS",threshold:280},{letter:"A",word:"APOCALYPTIC",threshold:480},{letter:"S",word:"SAVAGE!",threshold:720},{letter:"SS",word:"SICK SKILLS!!",threshold:1e3},{letter:"SSS",word:"SMOKIN' STYLE!!!",threshold:1350}];let Ke="loading",Oi="campaign",xt=1,mi=1,dn=1,Jo=4,Hs=0,Qo=0,An=0,eo=0,la=0,Vo=1,cs=0,wa=0,Hn=0,nr=0,Hr=0,vn=0,ha=0,mu="",mc=0,Mn=0,gi=.33;const Ti=new T;let Et=0,_t=null,Wl=!1,Xl=!1,dl=0,ul=0;const Bn={},Li={x:0,y:0},so="ontouchstart"in window||navigator.maxTouchPoints>0||window.innerWidth<=960&&window.innerHeight<=520||new URLSearchParams(window.location.search).has("mobile"),Qi={},is=[],Oe=[],Gn=new St;Ut.add(Gn);const Rt=new St;Gn.add(Rt);let da=null,Zt=null,Xn={},ss="",ua=!0,gc=null,fl=0;const rt=new St;let Dt=null;const ql=new vt,Yl=new vt;ql.position.set(-.22,0,0);Yl.position.set(-1.44,0,0);const Fs=new qn(13951214,3.6,12,1.4);Fs.position.set(0,1.3,.3);Gn.add(Fs);const x={hp:100,maxHp:100,rage:0,rageActive:!1,rageTimer:0,rageFlameTick:0,cacheTimer:0,cacheName:"",pos:new T(0,0,5),vel:new T,yaw:Math.PI,speed:10.6,invulnTimer:0,attackType:null,attackTimer:0,attackDuration:0,attackHitSet:new Set,vy:0,grounded:!0,footstepTimer:0,comboStep:0,heavyComboStep:0,comboWindow:0,queuedLight:!1,queuedHeavy:!1,launchHeld:!1,launchHoldTime:0,launchFollowed:!1,lastLaunchTime:-10,dashTimer:0,dashCooldown:0,dashDir:new T,exec:null},yM=.25,MM=.12,SM=4.8,xe={state:"held",group:new St,pos:new T,dir:new T,distTraveled:0,hoverTimer:0,tickTimer:0,hitSet:new Set};Ut.add(xe.group);const wM=new Wv,fa=[["wolf","./assets/armored_wolf.glb"],["sword","./assets/greatsword.glb"],["ninja","./assets/ninja_kunoichi.glb"],["guard","./assets/guard_specops.glb"],["reaper","./assets/reaper_enemy.glb"],["sniper","./assets/sniper_enemy.glb"],["cyber_hound","./assets/cyber_hound.glb"],["g11","./assets/g11.glb"],["rocket_launcher","./assets/rocket_launcher.glb"],["shell_railgun","./assets/shell_railgun.glb"],["organic_rifle","./assets/organic_rifle.glb"]],pa={};fa.forEach(([s])=>pa[s]=0);function gu(){const s=fa.reduce((t,[n])=>t+pa[n],0)/fa.length,e=Math.round(s*100);jy.style.width=e+"%",Rf.textContent=`LOADING TACTICAL ASSETS... ${e}%`}function EM(s,e){return new Promise((t,n)=>{wM.load(e,i=>{pa[s]=1,gu(),i.scene.traverse(r=>{r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)}),Qi[s]=i,t(i)},i=>{i.total>0&&(pa[s]=Math.min(.99,i.loaded/i.total),gu())},n)})}function bM(s){if(Xn[s])return s;const e={Idle:["dog_idle","dog_idle1","Idle"],IdleVar:["dog_idle1","dog_idle","Idle"],Run:["dog_run","dog_walk","Run"],Walk:["dog_walk","dog_run"],Dodge:["dog_run","dog_walk","Dodge"],Attack1:["dog_idle","dog_walk","Attack1"],Attack2:["dog_idle","dog_walk","Attack2"],AttackHeavy:["dog_idle","dog_dog_squat","AttackHeavy"],AttackFeral:["dog_idle","dog_run","AttackFeral"],Exec:["dog_idle","dog_walk"]};for(const n of e[s]||[])if(Xn[n])return n;const t=Object.keys(Xn);return t.length?t[0]:null}function Ln(s,e=!0,t=1,n=.11){const i=bM(s);if(!i||!Xn[i])return;const r=Xn[i];if(ss===i&&e&&ua&&r.loop===Xr&&r.isRunning()&&r.getEffectiveWeight()>.5){r.timeScale=Fe.lerp(r.timeScale,t,.35);return}const o=Xn[ss];r.enabled=!0,r.reset(),r.setLoop(e?Xr:bl,e?1/0:1),r.clampWhenFinished=!e,r.timeScale=t,r.setEffectiveWeight(1),r.play(),o&&o!==r&&o.crossFadeTo(r,n,!1),ss=i,ua=e}async function TM(){try{await Promise.all(fa.map(([o,a])=>EM(o,a)));const s=Qi.wolf,e=s.scene;e.updateMatrixWorld(!0);const t=new pn().setFromObject(e),i=1.08/Math.max(.2,t.max.y-t.min.y);e.scale.setScalar(i),e.position.y=-t.min.y*i,Rt.add(e),da=new lf(e);for(const o of s.animations)Xn[o.name]=da.clipAction(o);Zt=new Oy(e);let r=null;e.traverse(o=>{o.isBone&&(o.name==="SwordSocket"&&(gc=o),!r&&o.name.toLowerCase()==="head"&&(r=o))}),Dt=Qi.sword.scene,Dt.scale.setScalar(1.16),Dt.add(ql),Dt.add(Yl),gc?(rt.position.set(0,0,0),gc.add(rt)):r?(rt.position.set(0,-.045,.23),rt.scale.setScalar(1/i),r.add(rt)):(rt.position.set(0,.85,.78),Rt.add(rt)),rt.add(Dt),Ln("Idle",!0),an.setWeaponTemplates({shell_railgun:Qi.shell_railgun.scene,organic_rifle:Qi.organic_rifle.scene}),an.loadArea(1),Yy.classList.add("hidden"),Ky.classList.remove("hidden"),Ke="title"}catch(s){console.error("Asset load error:",s),Rf.textContent="ASSET LOAD FAILED. PLEASE REFRESH."}}function _c(s,e,t,n=null,i=!0){const r=s==="ninja"?"ninja":s==="sniper"?"sniper":s==="cyber_hound"?"cyber_hound":s.startsWith("reaper")?"reaper":"guard",o=Qi[r],a=new St,c=by(o.scene),l=[];c.traverse(I=>{I.isMesh&&I.material&&(Array.isArray(I.material)?I.material=I.material.map(S=>{const y=S.clone();return l.push(y),y}):(I.material=I.material.clone(),l.push(I.material)),I.castShadow=!0,I.receiveShadow=!0)});const h=Oi==="endless"?1+(dn-1)*.14:1,u={ninja:{targetH:1.8,hp:Math.round(95*h),speed:7.8,dmg:13,range:2.6,windup:.44,poise:1,ranged:!1,score:250},guard_g11:{targetH:1.88,hp:Math.round(115*h),speed:5,dmg:14,range:13,windup:.62,poise:.85,ranged:!0,score:260},guard_rocket:{targetH:1.98,hp:Math.round(170*h),speed:4.1,dmg:24,range:16.5,windup:.95,poise:.55,ranged:!0,score:420},sniper:{targetH:1.82,hp:Math.round(85*h),speed:4.8,dmg:24,range:21,windup:1.25,poise:1,ranged:!0,score:360},cyber_hound:{targetH:1.18,hp:Math.round(110*h),speed:9.4,dmg:16,range:5.2,windup:.48,poise:.9,ranged:!1,score:340},reaper_boss:{targetH:2.12,hp:Math.round(620*h),speed:8.2,dmg:22,range:3.3,windup:.52,poise:.35,ranged:!1,score:1500},reaper_elite:{targetH:1.96,hp:Math.round(320*h),speed:7.8,dmg:18,range:3,windup:.54,poise:.5,ranged:!1,score:850}}[s];c.updateMatrixWorld(!0);const f=new pn().setFromObject(c),g=Math.max(.3,f.max.y-f.min.y),_=u.targetH/g;if(c.scale.setScalar(_),c.position.y=-f.min.y*_,a.add(c),s==="guard_g11"||s==="guard_rocket"){const S=Qi[s==="guard_rocket"?"rocket_launcher":"g11"].scene.clone(!0);let y=null;c.traverse(P=>{P.isBone&&(P.name==="WeaponSocket"||P.name==="mixamorig:RightHand")&&(y=P)}),y?(S.scale.setScalar((s==="guard_rocket"?1.08:1.02)/_),S.rotation.set(0,Math.PI*.5,0),S.position.set(0,.08/_,.14/_),y.add(S)):(S.scale.setScalar(s==="guard_rocket"?1.05:1),S.position.set(.32,1.15,.35),c.add(S))}const m=new lf(c),p={};for(const I of o.animations)p[I.name]=m.clipAction(I);let b=null;if(s==="sniper"){const I=new st(.012,.012,1,6);I.rotateX(Math.PI/2),I.translate(0,0,.5);const S=new wt({color:16716066,transparent:!0,opacity:0,blending:Kn,depthWrite:!1});b=new X(I,S),b.position.set(.28,1.25,.45),a.add(b)}const E=new X(new no(.22,.36,4),new wt({color:13379110,transparent:!0,opacity:0,side:Pt}));E.position.set(0,u.targetH+.25,0),a.add(E);const v=n?new T(n.x,0,n.z):new T(Math.cos(e)*t,0,Math.sin(e)*t);an.constrainPosition(v,.9);const L=v.x,R=v.z;a.position.set(L,0,R),Ut.add(a),At.spawnSmoke(new T(L,.8,R),1.4);const C={archetype:s,root:a,model:c,mixer:m,actions:p,curAnim:"",mats:l,telegraphMesh:E,laserBeam:b,pos:new T(L,0,R),vel:new T,yaw:Math.atan2(x.pos.x-L,x.pos.z-R),hp:u.hp,maxHp:u.hp,speed:u.speed,dmg:u.dmg,range:u.range,windupDuration:u.windup,poise:u.poise,ranged:u.ranged,scoreVal:u.score,scale:_,state:"chase",stateTimer:0,attackCooldown:.8+Math.random()*1.1,hitFlash:0,strafeDir:Math.random()<.5?1:-1,deadFallProgress:0,hasDeathClip:!!(p.Dead||p.Death),strikeDealt:!1,flameTick:0,severedSet:new Set,curAnimLoop:!0,severedBones:[],bloodStainCount:0,aggroed:i};ky(C),xn(C,"Idle",!0),Oe.push(C)}function AM(s,e){if(s.actions[e])return e;if(e==="Hit"){const n=["Face_Punch_Reaction","Face_Punch_Reaction_1","Face_Punch_Reaction_2"].filter(i=>s.actions[i]);if(n.length)return n[Math.floor(Math.random()*n.length)]}if(e==="Melee"){const n=["Roundhouse_Kick","Punch_Combo","Punch_Combo_1","Attack"].filter(i=>s.actions[i]);if(n.length)return n[Math.floor(Math.random()*n.length)]}const t={Idle:["Idle","Walking","Walk","Running","Run"],Run:["Running","Run","Walking","Walk"],Walk:["Walking","Walk","Running","Run"],WalkBack:["Walk_Backward_While_Shooting_inplace","Walking","Walk"],Attack:["Attack","Punch_Combo","Roundhouse_Kick","Walk_Forward_While_Shooting"],Shoot:["Walk_Forward_While_Shooting","Walk_Backward_While_Shooting_inplace","Attack"],Hit:["Hit","Face_Punch_Reaction","Face_Punch_Reaction_1","Face_Punch_Reaction_2"],Death:["Dead","Death"]};for(const n of t[e]||[])if(s.actions[n])return n;return null}function xn(s,e,t=!0,n=.14){const i=AM(s,e);if(!i||!s.actions[i])return;const r=s.actions[i];if(s.curAnim===i&&t&&s.curAnimLoop&&r.loop===Xr&&r.isRunning())return;const o=s.actions[s.curAnim];r.enabled=!0,r.reset(),r.setLoop(t?Xr:bl,t?1/0:1),r.clampWhenFinished=!t,r.timeScale=e==="Idle"&&(i==="Walking"||i==="Walk")?.18:1,r.setEffectiveWeight(1),r.play(),o&&o!==r&&o.crossFadeTo(r,n,!1),s.curAnim=i,s.curAnimLoop=t}function Dr(s,e,t,n=2.8){if(!fn){tr.classList.add("hidden"),Hs=0;return}Wy.textContent=s,Xy.textContent=e,qy.textContent=t,tr.classList.remove("hidden"),Hs=n}function ma(s){xt=s,mi=1,Lf();for(const t of Oe)Ut.remove(t.root);Oe.length=0,mt.clearAll(),_t=null,an.loadArea(s);const e=an.getPlayerSpawn();x.pos.set(e.x,e.y,e.z),x.vel.set(0,0,0),x.vy=0,x.grounded=!0,x.yaw=e.yaw,s>1&&s!==4&&(x.hp=Math.min(x.maxHp,x.hp+35)),s===4?(Pr.textContent="STAGE 01: BURNING TOWN",Dr("STAGE 01","BURNING TOWN","LINEAR ASSAULT // ASHEN VILLAGE TO FOREST",3),Te.playMusic("burning_town"),Te.playAmbience("burning_town")):s===1?(Pr.textContent="AREA 1: FOREST",Dr("SECTOR 01","MISTWOOD FOREST","HOSTILES: KUNOICHI NINJAS"),Te.playMusic("forest"),Te.playAmbience("forest")):s===2?(Pr.textContent="AREA 2: MILITARY BASE",Dr("SECTOR 02","MILITARY COMPOUND","HOSTILES: SPEC-OPS GUARDS // SNIPERS // CYBER HOUNDS"),Te.playMusic("base"),Te.playAmbience("base")):(Pr.textContent="AREA 3: INNER SANCTUM",Dr("SECTOR 03 // FINAL TARGET","CODENAME: REAPER","BOSS ENGAGEMENT — FULL ASSAULT DIVISION",3.4),Te.playMusic("reaper"),Te.playAmbience("reaper"),Te.playSting("reaper_intro")),Gs()}function Gs(){const s=[];if(Oi==="campaign")if(xt===4){Rr.textContent="TOWN TO FOREST";const e=an.getBurningTownEncounters();for(const t of e)_c(t.arch,0,0,{x:t.x,z:t.z},t.zone===1);return}else if(xt===1){Rr.textContent=`WAVE ${mi}/2`;const e=mi===1?4:6;for(let t=0;t<e;t++)s.push("ninja")}else xt===2?(Rr.textContent=`WAVE ${mi}/2`,mi===1?s.push("guard_g11","guard_g11","sniper","cyber_hound","guard_rocket"):s.push("guard_g11","guard_g11","sniper","sniper","cyber_hound","cyber_hound","guard_rocket")):(Rr.textContent="FINAL BATTLE",s.push("reaper_boss","ninja","guard_g11","sniper","cyber_hound","guard_rocket"));else{xt=Jo;const e={1:"MISTWOOD FOREST",2:"MILITARY BASE",3:"INNER SANCTUM",4:"BURNING TOWN"},t={1:"FOREST",2:"BASE",3:"SANCTUM",4:"BURNING TOWN"};Pr.textContent=`ENDLESS: ${t[xt]||"ARENA"}`,dn===1&&Dr("SLAYER ENDLESS // WAVE 1",e[xt]||"ARENA","LOCKED MAP // NONSTOP WAVES",2.2),Rr.textContent=`WAVE ${dn}`;const n=2+Math.floor(dn*.5),i=2+Math.floor(dn*.45);for(let r=0;r<n;r++)s.push("ninja");for(let r=0;r<i;r++)s.push(r%3===0?"guard_rocket":"guard_g11");s.push("sniper","cyber_hound"),dn>=3&&s.push("cyber_hound"),dn%2===0&&s.push("reaper_elite")}an.isLinear?s.forEach((e,t)=>{const n=(t%2===0?-1:1)*(10+t%4*3.5),i=Fe.clamp(x.pos.z+n,-54,50),r=Math.max(2.5,an.getCorridorHalfWidth(i)-2.2),o=t*3.7%(r*2)-r;_c(e,0,0,{x:o,z:i},!0)}):s.forEach((e,t)=>{const n=t/s.length*Math.PI*2+Math.random()*.3,i=e==="reaper_boss"?14:13+Math.random()*8;_c(e,n,i)})}function Lf(){for(const s of is)Ut.remove(s.mesh);is.length=0}function RM(s,e,t,n=!1){const i=t?new st(.08,.08,.72,8):n?new _e(.045,.045,1.85):new _e(.06,.06,.75);t&&i.rotateX(Math.PI/2);const r=new wt({color:t?14252587:n?16720435:15915419}),o=new X(i,r);o.position.copy(s),o.lookAt(s.clone().add(e)),Ut.add(o),is.push({mesh:o,pos:s.clone(),dir:e.clone().normalize(),speed:t?15.5:n?48:27,dmg:t?24:n?22:11,isRocket:t,life:2.8})}function CM(s){for(let e=is.length-1;e>=0;e--){const t=is[e];t.life-=s,t.pos.addScaledVector(t.dir,t.speed*s),t.mesh.position.copy(t.pos),t.isRocket&&Math.random()<.45&&At.spawnSmoke(t.pos,.75);const n=t.pos.distanceTo(x.pos.clone().add(new T(0,.9,0)))<(t.isRocket?1.55:1.05),i=Math.hypot(t.pos.x,t.pos.z)>Tt+1.5||t.life<=0;(n||i)&&(t.isRocket?(At.spawnExplosion(t.pos),Te.playHeavySlash(!0),Et=Math.min(1,Et+.45),t.pos.distanceTo(x.pos)<3.6&&pl(t.dmg)):n&&pl(t.dmg),Ut.remove(t.mesh),is.splice(e,1))}}function jl(s){let e=0;for(let t=zs.length-1;t>=0;t--)if(s>=zs[t].threshold){e=t;break}return e}function ir(s,e){let t=1;e&&e===mu?(mc++,t=Math.max(.3,1-mc*.22)):e&&(mu=e,mc=0,t=1.25),vn=Math.min(1600,vn+s*t);const n=jl(vn);n>ha&&(ha=n),zr.classList.remove("pop"),zr.offsetWidth,zr.classList.add("pop")}function LM(s,e){Hn++,Hn>nr&&(nr=Hn),Hr=3.8,cs+=Math.round(s*(1+jl(vn)*.35)),ir(42,e)}function If(){if(_t&&_t.state!=="dead"){const t=new T().subVectors(_t.pos,x.pos);if(t.y=0,t.lengthSq()>.01)return t.normalize()}let s=null,e=7.5;for(const t of Oe){if(t.state==="dead")continue;const n=t.pos.distanceTo(x.pos);n<e&&(e=n,s=t)}if(s){const t=new T().subVectors(s.pos,x.pos);if(t.y=0,t.lengthSq()>.01)return t.normalize()}return new T(Math.sin(x.yaw),0,Math.cos(x.yaw))}function Kl(s){if(!s||s.state==="dead"||s.state==="executed"||s.hp<=0||s.pos.y>.85)return!1;const e=s.archetype==="reaper_boss"?MM:yM;return s.hp/s.maxHp<=e}function Ea(){if(x.exec)return null;const s=Math.sin(x.yaw),e=Math.cos(x.yaw);let t=null,n=1/0;for(const i of Oe){if(!Kl(i))continue;const r=i.pos.x-x.pos.x,o=i.pos.z-x.pos.z,a=Math.hypot(r,o);if(a>SM)continue;const c=a>.01?r/a*s+o/a*e:1,l=a-c*1.2;l<n&&(n=l,t=i)}return t}function Zl(s){if(!s||x.exec)return!1;const e=xe.state==="held"?"armed":"unarmed",t=new T().subVectors(s.pos,x.pos);t.y=0,t.lengthSq()<.001&&t.set(Math.sin(x.yaw),0,Math.cos(x.yaw)),t.normalize();const n=e==="armed"?.86:.92,i=e==="armed"?1.85:1.15,r=s.pos.clone().addScaledVector(t,-i);return x.attackType=null,x.dashTimer=0,x.queuedLight=!1,x.queuedHeavy=!1,x.invulnTimer=Math.max(x.invulnTimer,n+.42),x.yaw=Math.atan2(t.x,t.z),s.state="executed",s.vel.set(0,0,0),s.yaw=Math.atan2(-t.x,-t.z),s.root.rotation.y=s.yaw,s.laserBeam&&(s.laserBeam.material.opacity=0),xn(s,"Hit",!1,.08),Ln("Exec",!0,1,.08),x.exec={type:e,target:s,timer:0,duration:n,beat1:!1,beat2:!1,startPos:x.pos.clone(),standPos:r,dir:t},Te.playSlash(e==="armed"?4:2,!0),Et=Math.min(1,Et+.22),!0}function Pf(){if(Ke!=="playing"||x.exec)return!1;const s=Ea();return s?(Te.unlock(),Zl(s)):!1}function $l(){Ke!=="playing"||x.exec||(Te.unlock(),x.grounded&&(x.vy=12.4,x.grounded=!1,x.pos.y=Math.max(x.pos.y,.06),x.attackType=null,x.dashTimer=0,Rt.position.y=0,Rt.rotation.set(0,0,0),At.spawnDust(x.pos,1.1),Te.playDodge(!1)))}function ro(){if(Ke!=="playing"||x.exec)return;if(Te.unlock(),xe.state!=="held"){const t=Ea();if(t){Zl(t);return}if(x.attackType&&x.attackTimer<x.attackDuration*.6){x.queuedLight=!0;return}Gr("feral",.28),Te.playSlash(2,x.rageActive);return}if(!x.grounded&&x.pos.y>.25){if(x.attackType&&x.attackTimer<x.attackDuration*.55){x.queuedLight=!0;return}x.vy=Math.max(x.vy,3.2),Gr("air_slash",.3),Te.playSlash(2,x.rageActive);return}if(x.attackType&&x.attackTimer<x.attackDuration*.6){x.queuedLight=!0;return}const s=x.comboWindow>0?x.comboStep%4+1:1;x.comboStep=s;const e={1:.32,2:.34,3:.42,4:.48};Gr("light"+s,e[s]),Te.playSlash(s,x.rageActive)}function oo(){if(Ke!=="playing"||x.exec)return;if(Te.unlock(),xe.state!=="held"){sr();return}if(x.heavyComboStep===0||x.comboWindow<=0){const t=Ea();if(t){Zl(t);return}}if(x.attackType&&x.attackTimer<x.attackDuration*.58){x.queuedHeavy=!0;return}const s=x.comboWindow>0&&x.heavyComboStep>0?x.heavyComboStep%3+1:1;x.heavyComboStep=s;const e={1:.46,2:.44,3:.54};Gr("heavy"+s,e[s]),Te.playHeavySlash(s===1||s===3)}function Jl(){if(!(Ke!=="playing"||x.exec)){if(Te.unlock(),xe.state!=="held"){sr();return}x.launchHeld=!0,x.launchHoldTime=0,x.launchFollowed=!1,!(x.attackType&&x.attackTimer<x.attackDuration*.45&&x.attackType!=="launcher")&&(Gr("launcher",.44),x.lastLaunchTime=An,Te.playHeavySlash(!1))}}function Ql(){x.launchHeld=!1}function Gr(s,e){const t=x.rageActive?1.24:1;x.attackType=s,x.attackTimer=0,x.attackDuration=e/t,x.attackHitSet.clear(),x.comboWindow=.85,x.queuedLight=!1,x.queuedHeavy=!1;const n=If();x.yaw=Math.atan2(n.x,n.z);const i=s==="light3"?5.5:s==="slam"?9.5:s==="feral"?11:7.5;if(x.vel.x=n.x*i,x.vel.z=n.z*i,s==="feral"?Ln("AttackFeral",!0,t*1.15,.08):s==="light1"||s==="light3"?Ln("Attack1",!0,t*1.1,.08):s==="light2"?Ln("Attack2",!0,t*1.1,.08):Ln("AttackHeavy",!0,t*1.05,.08),s!=="feral"){const r=x.pos.clone().add(new T(n.x*1.8,1.05,n.z*1.8));At.spawnSlashArc("wolf",r,x.yaw)}}function eh(){if(Ke!=="playing"||x.dashCooldown>0||x.exec)return;Te.unlock();const s=Ff();s.lengthSq()>.05?(x.dashDir.copy(s).normalize(),x.yaw=Math.atan2(x.dashDir.x,x.dashDir.z)):x.dashDir.set(Math.sin(x.yaw),0,Math.cos(x.yaw)),x.dashTimer=.25,x.dashCooldown=.44,x.invulnTimer=.35,x.attackType=null,Ln("Dodge",!0,1.9,.07),At.spawnSmoke(x.pos.clone().add(new T(0,.7,0)),1.5);let e=!1;for(const t of Oe)if(t.state==="windup"&&t.pos.distanceTo(x.pos)<(t.ranged?14:t.range+3)){e=!0;break}if(!e){for(const t of is)if(t.pos.distanceTo(x.pos)<4.5){e=!0;break}}e?(la=.45,Et=Math.min(1,Et+.35),x.rage=Math.min(100,x.rage+18),ir(240,"perfect_dodge"),cs+=350,Te.playDodge(!0),er(x.pos.clone().add(new T(0,1.8,0)),"PERFECT DODGE!","callout"),Nf("perfect-dodge",380)):Te.playDodge(!1)}function sr(){if(!(Ke!=="playing"||!Dt))if(Te.unlock(),xe.state==="held"){const s=If();x.yaw=Math.atan2(s.x,s.z),x.attackType=null;const e=new T;rt.getWorldPosition(e),rt.remove(Dt),Dt.position.set(.6,0,0),Dt.rotation.set(0,0,0),xe.group.add(Dt),xe.pos.copy(e),xe.pos.y=1.05,xe.group.position.copy(xe.pos),xe.dir.copy(s),xe.distTraveled=0,xe.hoverTimer=0,xe.tickTimer=0,xe.hitSet.clear(),xe.state="outbound",fn&&Qr.classList.remove("hidden"),Zt&&Zt.triggerThrow(),Te.playThrow(!1),At.spawnDust(e,1.4)}else(xe.state==="outbound"||xe.state==="hovering")&&(xe.state="returning",xe.hitSet.clear(),Te.playThrow(!0),er(xe.pos.clone().add(new T(0,.9,0)),"RECALL!","callout"))}function Df(){if(Ke==="playing"&&(Te.unlock(),!(x.rageActive||x.rage<100))){x.rageActive=!0,x.rageTimer=11,x.invulnTimer=.7,Et=Math.min(1,Et+.6),Te.playRageHowl(),$r.classList.add("rage-active"),At.spawnShockwave(x.pos,9,11873067,.45),At.spawnRageFlame(x.pos.clone().add(new T(0,1.1,0))),er(x.pos.clone().add(new T(0,2,0)),"WOLF RAGE!","rage"),ir(180,"rage_burst");for(const s of Oe)s.state!=="dead"&&s.pos.distanceTo(x.pos)<8.5&&Vs(s,34,12,4.5,"rage_burst",!0)}}function Uf(){if(Ke!=="playing")return;if(_t&&_t.state!=="dead"){const e=Oe.filter(t=>t.state!=="dead"&&t!==_t);e.length>0?(e.sort((t,n)=>t.pos.distanceTo(x.pos)-n.pos.distanceTo(x.pos)),_t=e[0]):_t=null;return}const s=Oe.filter(e=>e.state!=="dead");if(s.length===0){_t=null;return}s.sort((e,t)=>e.pos.distanceTo(x.pos)-t.pos.distanceTo(x.pos)),_t=s[0]}function Vs(s,e,t,n,i,r=!1){if(s.state==="dead")return;const o=x.rageActive?1.45:1,a=x.cacheTimer>0?1.35:1,c=s.pos.y>.5?1.25:1,l=Math.round(e*o*a*c*(.94+Math.random()*.12));s.hp-=l,s.hitFlash=.075,x.rageActive?x.hp=Math.min(x.maxHp,x.hp+4):x.rage=Math.min(100,x.rage+(r?8:5));const h=new T().subVectors(s.pos,x.pos);h.y=0,h.lengthSq()<.001&&h.set(Math.sin(x.yaw),0,Math.cos(x.yaw)),h.normalize(),s.vel.x=h.x*t*s.poise,s.vel.z=h.z*t*s.poise,vf(s,h,r,n),n>0?(s.vel.y=Math.max(s.vel.y,n*(s.archetype==="reaper_boss"?.65:1)),s.state="stagger",s.stateTimer=.72,xn(s,"Hit",!1,.1)):s.pos.y>.35?(s.vel.y=Math.max(s.vel.y,4.6),s.state="stagger",s.stateTimer=.5):(s.archetype!=="reaper_boss"||r||s.state!=="windup")&&(s.state="stagger",s.stateTimer=r?.52:.34,xn(s,"Hit",!1,.1)),eo=Math.max(eo,r?.06:.036),Et=Math.min(1,Et+(r?.4:.17)),Te.playHit(r,x.rageActive);const d=s.pos.clone().add(new T(0,1.15,0));At.burstHit(d,r),mt.addCharacterBloodStain(s,d),mt.spawnBloodSpray(d,h,r?14:7,r?6.5:4.2),mt.addGroundBlood(s.pos.x+(Math.random()-.5)*.5,s.pos.z+(Math.random()-.5)*.5,r?1.15:.72),x.pos.distanceTo(s.pos)<6&&mt.addScreenBlood(r?.45:.25,!1),r&&s.hp>0&&Math.random()<.55&&mt.dismember(s,h,Math.random()<.5?"armR":"armL"),x.cacheTimer>0&&r&&At.spawnExplosion(s.pos);const u=x.rageActive?"rage":r?"heavy":"";if(Zn||Sa.spawn(d.clone().add(new T(0,.35,0)),r?`${l}!`:String(l),u),s.pos.y>.8&&ir(35,"air_juggle"),LM(l,i),s.hp<=0){s.hp=0,s.state="dead",s.vel.x=h.x*(r?9.5:6.2),s.vel.z=h.z*(r?9.5:6.2),s.vel.y=Math.max(s.vel.y,r?5.2:3.4),s.laserBeam&&(s.laserBeam.material.opacity=0),yf(s,h,r,!1)&&xn(s,"Death",!1,.14);const g=r?"head":null;mt.dismember(s,h,g),r&&mt.dismember(s,h,Math.random()<.5?"armR":"legR"),x.pos.distanceTo(s.pos)<9.5&&mt.addScreenBlood(1.25,!0),wa++,cs+=s.scoreVal,ir(95,"kill_"+s.archetype),_t===s&&(_t=null),At.burstHit(d,!0);const _=Oe.filter(m=>m.state==="dead");if(_.length>40){const m=_[0];Ut.remove(m.root);const p=Oe.indexOf(m);p>=0&&Oe.splice(p,1)}}}function pl(s){x.invulnTimer>0||Ke!=="playing"||(x.hp=Math.max(0,x.hp-s),x.invulnTimer=.55,Et=Math.min(1,Et+.5),vn=Math.max(0,vn-220),Hn=0,Zt&&Zt.triggerHit(Math.random()<.5?1:-1),Te.playPlayerHurt(),Nf("hurt-flash",250),Zn||Sa.spawn(x.pos.clone().add(new T(0,1.5,0)),`-${s}`,"rage"),x.hp<=0&&gl(!1))}function Nf(s,e){$r.classList.add(s),setTimeout(()=>$r.classList.remove(s),e)}function Ff(){let s=0,e=0;(Bn.KeyW||Bn.ArrowUp)&&(e-=1),(Bn.KeyS||Bn.ArrowDown)&&(e+=1),(Bn.KeyA||Bn.ArrowLeft)&&(s-=1),(Bn.KeyD||Bn.ArrowRight)&&(s+=1),(Math.abs(Li.x)>.05||Math.abs(Li.y)>.05)&&(s=Li.x,e=Li.y);const t=new T;if(s!==0||e!==0){const n=new T(-Math.sin(Mn),0,-Math.cos(Mn)),i=new T(Math.cos(Mn),0,-Math.sin(Mn));t.addScaledVector(n,-e),t.addScaledVector(i,s),t.lengthSq()>1&&t.normalize()}return t}window.addEventListener("keydown",s=>{if(Bn[s.code]=!0,s.code==="Escape"){s.preventDefault(),Ke==="playing"?nh():Ke==="paused"?Jr.classList.contains("hidden")?ih():ml():Ke==="title"&&(Hl.classList.contains("hidden")?Di&&!Di.classList.contains("hidden")?rr():Jr.classList.contains("hidden")||ml():rr());return}Ke==="playing"&&(s.code==="KeyJ"?ro():s.code==="KeyK"?oo():(s.code==="KeyL"||s.code==="KeyV")&&!s.repeat?Jl():s.code==="Space"&&!s.repeat?(s.preventDefault(),$l()):s.code==="ShiftLeft"||s.code==="ShiftRight"||s.code==="KeyC"?(s.preventDefault(),eh()):s.code==="KeyE"?sr():s.code==="KeyF"?Pf()||sr():s.code==="KeyR"?Df():(s.code==="Tab"||s.code==="KeyQ")&&(s.preventDefault(),Uf()))});window.addEventListener("keyup",s=>{Bn[s.code]=!1,(s.code==="KeyL"||s.code==="KeyV")&&Ql()});un.addEventListener("contextmenu",s=>s.preventDefault());un.addEventListener("mousedown",s=>{if(Ke==="playing"){if(Te.unlock(),!Wl&&!so&&un.requestPointerLock)try{un.requestPointerLock()}catch{}s.button===0?(ro(),Xl=!0,dl=s.clientX,ul=s.clientY):s.button===2&&oo()}});window.addEventListener("mouseup",()=>{Xl=!1});window.addEventListener("mousemove",s=>{Ke==="playing"&&(Wl?(Mn-=s.movementX*.0028,gi=Fe.clamp(gi+s.movementY*.0022,.1,.85)):Xl&&(Mn-=(s.clientX-dl)*.005,gi=Fe.clamp(gi+(s.clientY-ul)*.004,.1,.85),dl=s.clientX,ul=s.clientY))});document.addEventListener("pointerlockchange",()=>{Wl=document.pointerLockElement===un});if(so){let r=function(l){const h=Cr.getBoundingClientRect();let d=l.clientX-(h.left+h.width/2),u=l.clientY-(h.top+h.height/2);const f=Math.hypot(d,u);f>44&&(d=d/f*44,u=u/f*44),pu.style.transform=`translate(${d}px,${u}px)`,Li.x=d/44,Li.y=u/44};var kM=r;let s=null,e=null,t=0,n=0;Cr.addEventListener("touchstart",l=>{l.preventDefault(),Te.unlock(),s=l.changedTouches[0].identifier,r(l.changedTouches[0])},{passive:!1}),Cr.addEventListener("touchmove",l=>{l.preventDefault();for(const h of l.changedTouches)h.identifier===s&&r(h)},{passive:!1});const i=l=>{for(const h of l.changedTouches)h.identifier===s&&(s=null,Li.x=0,Li.y=0,pu.style.transform="translate(0,0)")};Cr.addEventListener("touchend",i),Cr.addEventListener("touchcancel",i),un.addEventListener("touchstart",l=>{Ke==="playing"&&e===null&&(e=l.changedTouches[0].identifier,t=l.changedTouches[0].clientX,n=l.changedTouches[0].clientY)},{passive:!0}),un.addEventListener("touchmove",l=>{for(const h of l.changedTouches)h.identifier===e&&(Mn-=(h.clientX-t)*.0065,gi=Fe.clamp(gi+(h.clientY-n)*.005,.12,.82),t=h.clientX,n=h.clientY)},{passive:!0});const o=l=>{for(const h of l.changedTouches)h.identifier===e&&(e=null)};un.addEventListener("touchend",o),un.addEventListener("touchcancel",o);const a=(l,h)=>{const d=document.getElementById(l);if(!d)return;d.addEventListener("touchstart",f=>{f.preventDefault(),f.stopPropagation(),d.classList.add("pressed"),h()},{passive:!1});const u=()=>d.classList.remove("pressed");d.addEventListener("touchend",u),d.addEventListener("touchcancel",u)};a("btn-light",ro),a("btn-heavy",oo),a("btn-jump",$l),a("btn-dodge",eh),a("btn-throw",sr),a("btn-rage",Df),a("btn-lock",Uf);const c=document.getElementById("btn-launch");if(c){c.addEventListener("touchstart",h=>{h.preventDefault(),h.stopPropagation(),c.classList.add("pressed"),Jl()},{passive:!1});const l=()=>{c.classList.remove("pressed"),Ql()};c.addEventListener("touchend",l),c.addEventListener("touchcancel",l)}}fu.addEventListener("click",s=>{s.stopPropagation(),Te.unlock(),Te.setMuted(!Te.muted),fu.textContent=Te.muted?"SFX: OFF":"SFX: ON"});function dr(){Vl.classList.add("hidden"),Hl.classList.add("hidden"),Di&&(Di.classList.add("hidden"),Di.classList.remove("active")),Gl.classList.add("hidden"),Jr.classList.add("hidden"),Af.classList.add("hidden")}function ba(){Ke="title",Ui="level_select",dr(),hr.classList.add("hidden"),Bi.classList.add("hidden"),Di&&(Di.classList.remove("hidden"),Di.classList.add("active")),Te.playMusic("menu"),Te.playAmbience(null)}function rr(){Ke="title",Ui="title",Te.playMusic("menu"),Te.playAmbience(null),kn=null,document.pointerLockElement===un&&document.exitPointerLock&&document.exitPointerLock(),hr.classList.add("hidden"),Bi.classList.add("hidden"),dr(),Vl.classList.remove("hidden")}function Ta(){Ke="title",Ui="level_select",kn=null,document.pointerLockElement===un&&document.exitPointerLock&&document.exitPointerLock(),hr.classList.add("hidden"),Bi.classList.add("hidden"),dr(),Hl.classList.remove("hidden")}function th(s="title"){Cf=s,Ui="briefing",dr(),Jr.classList.remove("hidden")}function ml(){Jr.classList.add("hidden"),Cf==="paused"?Gl.classList.remove("hidden"):(Ui="title",Vl.classList.remove("hidden"))}function nh(){Ke==="playing"&&(Te.playSting("pause"),Ke="paused",document.pointerLockElement===un&&document.exitPointerLock&&document.exitPointerLock(),hr.classList.add("hidden"),Bi.classList.add("hidden"),Jd&&(Jd.textContent=Oi==="endless"?`ENDLESS // WAVE ${dn}`:`SECTOR 0${xt}`),Gl.classList.remove("hidden"))}function ih(){Ke==="paused"&&(dr(),hr.classList.remove("hidden"),so&&Bi.classList.remove("hidden"),Ke="playing")}function jn(s,e=1){if(Oi=s,kn=null,Te.unlock(),dr(),hr.classList.remove("hidden"),so&&Bi.classList.remove("hidden"),xe.state!=="held"&&Dt&&(xe.group.remove(Dt),Dt.position.set(0,0,0),Dt.rotation.set(0,0,0),rt.add(Dt),xe.state="held",Qr.classList.add("hidden")),x.hp=x.maxHp,x.rage=0,x.rageActive=!1,x.rageTimer=0,x.cacheTimer=0,x.attackType=null,x.comboStep=0,x.heavyComboStep=0,x.vy=0,x.grounded=!0,x.footstepTimer=0,x.launchHeld=!1,x.launchFollowed=!1,x.dashTimer=0,x.exec=null,x.dashCooldown=0,x.invulnTimer=.5,Mn=0,gi=.33,cs=0,wa=0,Hn=0,nr=0,vn=0,ha=0,dn=1,Qo=0,$r.classList.remove("rage-active","perfect-dodge","hurt-flash"),ca.clear(),Ke="playing",s==="campaign")ma(e);else{Jo=e||Jo||4,xt=Jo;for(const n of Oe)Ut.remove(n.root);Oe.length=0,Lf(),mt.clearAll(),an.loadArea(xt);const t=an.getPlayerSpawn();x.pos.set(t.x,t.y,t.z),x.vel.set(0,0,0),x.vy=0,x.grounded=!0,x.yaw=t.yaw,Te.playMusic("endless"),Te.playAmbience(xt===1?"forest":xt===2?"base":xt===3?"reaper":"burning_town"),Gs()}}Zy.addEventListener("click",()=>jn("campaign",1));$y.addEventListener("click",()=>ba());xM.addEventListener("click",()=>jn(Oi,xt));vM.addEventListener("click",()=>ba());Kd&&Kd.addEventListener("click",()=>rr());Yd&&Yd.addEventListener("click",()=>Ta());jd&&jd.addEventListener("click",()=>rr());Zd&&Zd.addEventListener("click",()=>th("title"));$d&&$d.addEventListener("click",()=>ml());ou&&ou.addEventListener("click",s=>{s.stopPropagation(),nh()});Qd&&Qd.addEventListener("click",()=>ih());eu&&eu.addEventListener("click",()=>jn(Oi,xt));tu&&tu.addEventListener("click",()=>Ta());nu&&nu.addEventListener("click",()=>th("paused"));iu&&iu.addEventListener("click",()=>wf(!Zn));su&&su.addEventListener("click",()=>Tf(!fn));ru&&ru.addEventListener("click",()=>rr());au&&au.addEventListener("click",()=>Ta());document.querySelectorAll(".console-rail").forEach(s=>{const e=Array.from(s.querySelectorAll(".rail-item"));e.forEach(t=>{t.addEventListener("mouseenter",()=>{e.forEach(n=>n.classList.remove("selected")),t.classList.add("selected")})})});const ga={town:16739106,forest:3717244,base:16747563,reaper:16719480,endless:16718382},_u=Array.from(document.querySelectorAll("#level-select-overlay .sector-card"));_u.forEach(s=>{s.addEventListener("mouseenter",()=>{_u.forEach(t=>t.classList.remove("selected")),s.classList.add("selected");const e=s.getAttribute("data-tint");e&&ga[e]&&ns.color.setHex(ga[e])}),s.addEventListener("click",()=>{const e=s.getAttribute("data-level");e==="endless"?ba():jn("campaign",Number(e)||1)})});const xu=Array.from(document.querySelectorAll(".endless-map-card"));xu.forEach(s=>{s.addEventListener("mouseenter",()=>{xu.forEach(t=>t.classList.remove("selected")),s.classList.add("selected");const e=s.getAttribute("data-tint");e&&ga[e]&&ns.color.setHex(ga[e])}),s.addEventListener("click",()=>{const e=Number(s.getAttribute("data-endless-area"))||4;jn("endless",e)})});function gl(s){Ke=s?"victory":"gameover",Te.playSting(s?"victory":"gameover"),document.pointerLockElement===un&&document.exitPointerLock&&document.exitPointerLock(),dM.textContent=s?"OPERATION COMPLETE // REAPER ELIMINATED":"MISSION FAILED",uM.innerHTML=s?"TARGET <span>NEUTRALIZED</span>":"KILLED IN <span>ACTION</span>",fM.textContent=cs.toLocaleString(),pM.textContent=zs[ha].letter,mM.textContent=String(nr),gM.textContent=String(wa),_M.textContent=Oi==="endless"?`W${dn}`:`AREA ${xt}`,Af.classList.remove("hidden")}function IM(s){x.invulnTimer>0&&(x.invulnTimer-=s),x.dashCooldown>0&&(x.dashCooldown-=s),x.comboWindow>0&&(x.comboWindow-=s),x.cacheTimer>0&&(x.cacheTimer-=s,fn&&(kr.classList.remove("hidden"),kr.textContent=`${x.cacheName} (${Math.ceil(x.cacheTimer)}s)`),x.cacheTimer<=0&&kr.classList.add("hidden"));for(const n of an.pickups)n.active&&Math.hypot(x.pos.x-n.x,x.pos.z-n.z)<2.2&&(n.active=!1,n.respawnTimer=22,x.cacheTimer=12,x.cacheName=n.label,x.rage=Math.min(100,x.rage+25),Te.playCatch(),er(x.pos.clone().add(new T(0,1.9,0)),n.label,"callout"));x.rageActive?(x.rageTimer-=s,x.rage=Math.max(0,x.rageTimer/11*100),Fs.color.setHex(12067876),Fs.intensity=7.5,ca.setColors(15247467,10231326),x.rageFlameTick-=s,x.rageFlameTick<=0&&(x.rageFlameTick=.16,At.spawnRageFlame(x.pos.clone().add(new T((Math.random()-.5)*.8,.7,(Math.random()-.5)*.8)))),x.rageTimer<=0&&(x.rageActive=!1,x.rage=0,$r.classList.remove("rage-active"))):(Fs.color.setHex(12109524),Fs.intensity=2.2,ca.setColors(14412021,7243164));const e=Ff(),t=x.rageActive?1.22:1;if(fl=0,x.exec)PM(s);else if(x.dashTimer>0)x.dashTimer-=s,x.pos.x+=x.dashDir.x*22.5*t*s,x.pos.z+=x.dashDir.z*22.5*t*s,Ln("Dodge",!0,1.9*t,.06);else if(x.attackType){x.attackTimer+=s;const n=Math.min(1,x.attackTimer/x.attackDuration);if(x.pos.x+=x.vel.x*s,x.pos.z+=x.vel.z*s,x.vel.multiplyScalar(Math.pow(.06,s)),DM(x.attackType,n),UM(x.attackType,n),x.attackType==="launcher"&&x.launchHeld&&!x.launchFollowed&&n>=.26){x.launchFollowed=!0,x.vy=13.4,x.grounded=!1,x.pos.y=Math.max(x.pos.y,.32),At.spawnShockwave(x.pos,2.8,16763989,.26);const i=Oe.find(r=>r.state!=="dead"&&(r.pos.y>.15||r.vel.y>3)&&r.pos.distanceTo(x.pos)<8);if(i){_t=i;const r=i.pos.x-x.pos.x,o=i.pos.z-x.pos.z,a=Math.hypot(r,o);a>1.35?(x.vel.x=r/a*Math.min(4.5,(a-1.2)*3),x.vel.z=o/a*Math.min(4.5,(a-1.2)*3)):(x.vel.x*=.25,x.vel.z*=.25)}er(x.pos.clone().add(new T(0,1.9,0)),"AIR LAUNCH!","callout")}x.attackTimer>=x.attackDuration&&(x.attackType=null,Rt.position.y=0,Rt.rotation.set(0,0,0),x.queuedHeavy?oo():x.queuedLight&&ro())}else{const n=e.length();if(n>.08){const i=x.pos.x,r=x.pos.z,o=x.grounded?1:.88;x.pos.x+=e.x*x.speed*t*o*s,x.pos.z+=e.z*x.speed*t*o*s,an.constrainPosition(x.pos,.85);const a=s>1e-4?Math.hypot(x.pos.x-i,x.pos.z-r)/s:x.speed*n,c=Fe.clamp(a/x.speed,0,1.6);if(fl=x.grounded?Math.min(1,c):0,x.yaw=Vr(x.yaw,Math.atan2(e.x,e.z),Math.min(1,s*14)),x.grounded){const l=n<.45&&c<.5;l?Ln("Walk",!0,Fe.clamp(c*2.1,.65,1.4),.12):Ln("Run",!0,Fe.clamp(c*1.45,.85,2.15),.1),x.footstepTimer-=s,x.footstepTimer<=0&&c>.15&&(Te.playFootstep(hu(x.pos),l?"walk":"run"),x.footstepTimer=l?.42:.27)}}else if(x.grounded){x.footstepTimer=.06;const i=Xn.dog_idle1;ss==="dog_idle1"&&i&&i.isRunning()&&!ua||Ln("Idle",!0,1,.14)}xe.state==="held"&&(rt.rotation.x=Fe.lerp(rt.rotation.x,.08,s*12),rt.rotation.y=Fe.lerp(rt.rotation.y,.32,s*12),rt.rotation.z=Fe.lerp(rt.rotation.z,.12,s*12))}if(!x.exec&&(!x.grounded||x.pos.y>0||x.vy>0)){const n=x.attackType==="air_slash"?-14:-28;x.vy+=n*s,x.pos.y+=x.vy*s,x.pos.y<=0&&(x.pos.y=0,x.vy=0,x.grounded=!0,At.spawnDust(x.pos,.95),Te.playFootstep(hu(x.pos),"land"))}an.constrainPosition(x.pos,.85),Gn.position.copy(x.pos),Gn.rotation.y=x.yaw}function PM(s){const e=x.exec;if(!e)return;const t=e.target;e.timer+=s;const n=Math.min(1,e.timer/e.duration),i=Math.min(1,n/.24),r=1-Math.pow(1-i,3);if(x.pos.lerpVectors(e.startPos,e.standPos,r),x.yaw=Math.atan2(e.dir.x,e.dir.z),e.type==="armed")if(n<.44){const a=Fe.smoothstep(n,.18,.42);rt.rotation.set(.18,Fe.lerp(-1.55,1.45,a),-.25)}else{const a=Fe.smoothstep(n,.46,.68);rt.rotation.set(-.12,Fe.lerp(1.75,-1.95,a),.18)}else Rt.position.y=n<.26?Math.sin(n/.26*Math.PI)*.65:n<.64?.22:Math.max(0,(1-(n-.64)/.2)*.22);const o=t.pos.clone().add(new T(0,1.15,0));if(!e.beat1&&n>=(e.type==="armed"?.34:.3)&&(e.beat1=!0,t.hitFlash=.085,vf(t,e.dir,!0,0),Te.playHit(!0,!0),At.burstHit(o,!0),mt.addCharacterBloodStain(t,o),mt.spawnBloodSpray(o,e.dir,14,6.2),mt.addGroundBlood(t.pos.x,t.pos.z,1.15),mt.addScreenBlood(.75,!1),Et=Math.min(1,Et+.32),e.type==="armed")){const a=x.pos.clone().addScaledVector(e.dir,1.6).add(new T(0,1.05,0));At.spawnSlashArc("wolf",a,x.yaw)}if(!e.beat2&&n>=(e.type==="armed"?.56:.62)){if(e.beat2=!0,eo=.065,la=.3,Et=Math.min(1,Et+.62),Te.playHeavySlash(!0),Te.playHit(!0,!0),e.type==="armed"){const c=x.pos.clone().addScaledVector(e.dir,1.8).add(new T(0,1.1,0));At.spawnSlashArc("wolf",c,x.yaw),At.spawnShockwave(t.pos.clone(),4.2,13178408,.32)}t.hp=0,t.state="dead",t.vel.x=e.dir.x*(e.type==="armed"?10.5:7.5),t.vel.z=e.dir.z*(e.type==="armed"?10.5:7.5),t.vel.y=e.type==="armed"?4.8:3.6,t.laserBeam&&(t.laserBeam.material.opacity=0),yf(t,e.dir,!0,!0),mt.dismember(t,e.dir,"head"),e.type==="armed"&&mt.dismember(t,e.dir,Math.random()<.5?"armR":"armL"),mt.spawnBloodSpray(o,e.dir,22,7.8),mt.addGroundBlood(t.pos.x,t.pos.z,1.65,!0),mt.addScreenBlood(1.35,!0),At.burstHit(o,!0),x.hp=Math.min(x.maxHp,x.hp+15),x.rageActive||(x.rage=Math.min(100,x.rage+22)),wa++,cs+=t.scoreVal+300,ir(420,e.type==="armed"?"armed_execution":"unarmed_execution"),Hn++,nr=Math.max(nr,Hn),Hr=3.8,_t===t&&(_t=null);const a=Oe.filter(c=>c.state==="dead");if(a.length>40){const c=a[0];Ut.remove(c.root);const l=Oe.indexOf(c);l>=0&&Oe.splice(l,1)}}e.timer>=e.duration&&(x.exec=null,Rt.position.y=0,Rt.rotation.set(0,0,0))}function DM(s,e){const t=1-Math.pow(1-e,3);if(s==="light1"||s==="air_slash")rt.rotation.set(.05,Fe.lerp(-1.45,1.85,t),.08),Rt.rotation.y=Fe.lerp(-.3,.4,t);else if(s==="light2")rt.rotation.set(-.22,Fe.lerp(1.75,-1.65,t),-.32),Rt.rotation.y=Fe.lerp(.4,-.35,t);else if(s==="light3")Rt.rotation.y=e*Math.PI*2,rt.rotation.set(0,.2,.02);else if(s==="light4")Rt.position.y=Math.sin(e*Math.PI)*.85,rt.rotation.set(0,-1.55,Fe.lerp(1.35,-1.05,t));else if(s==="heavy1"){const n=e<.34?e/.34:1,i=e<.34?0:Math.min(1,(e-.34)/.28);Rt.position.y=e<.34?Math.sin(n*Math.PI*.5)*.52:Math.max(0,(1-i)*.52),Rt.rotation.y=0,rt.rotation.set(0,1.48,e<.34?Fe.lerp(-.25,-1.28,n):Fe.lerp(-1.28,.74,i))}else if(s==="heavy2"){const n=e<.22?e/.22:1,i=e<.22?0:Math.min(1,(e-.22)/.44),r=1-Math.pow(1-i,3);Rt.position.y=e<.22?0:Math.sin(i*Math.PI)*.22,Rt.rotation.y=Fe.lerp(-.18,.24,r),rt.rotation.set(0,1.48,e<.22?Fe.lerp(.25,.72,n):Fe.lerp(.72,-1.22,r))}else if(s==="heavy3")Rt.position.y=Math.sin(e*Math.PI)*.08,Rt.rotation.y=e*Math.PI*2,rt.rotation.set(0,.1,.02);else if(s==="launcher"){const n=e<.2?e/.2:1,i=e<.2?0:Math.min(1,(e-.2)/.45),r=1-Math.pow(1-i,3);Rt.position.y=e<.2?0:Math.sin(i*Math.PI)*.2,Rt.rotation.y=0,rt.rotation.set(0,1.48,e<.2?Fe.lerp(.2,.68,n):Fe.lerp(.68,-1.24,r))}else s==="slam"&&(Rt.position.y=e<.45?Math.sin(e/.45*Math.PI*.5)*2.1:Math.max(0,(1-(e-.45)/.35)*2.1),rt.rotation.set(0,-1.55,e<.45?1.55:-1.15))}function UM(s,e){if(!(s==="slam"||s==="heavy1"?e>=.52&&e<=.85:e>=.2&&e<=.8))return;if((s==="slam"||s==="light4"||s==="heavy1"||s==="heavy3")&&!x.attackHitSet.has("_vfx")&&e>=(s==="heavy3"?.35:.58)){x.attackHitSet.add("_vfx");const r=new T(Math.sin(x.yaw),0,Math.cos(x.yaw)),o=s==="heavy3"?x.pos.clone():x.pos.clone().addScaledVector(r,2),a=s==="heavy3"?5.8:s==="heavy1"?4.8:s==="slam"?6.8:4.2;At.spawnShockwave(o,a,s==="heavy3"?14692914:14198359,.38),Et=Math.min(1,Et+(s==="heavy3"?.48:.35))}const n=new T(Math.sin(x.yaw),0,Math.cos(x.yaw)),i={light1:{range:4.3,arc:-.25,dmg:26,kb:5.5,launch:0,heavy:!1},light2:{range:4.4,arc:-.2,dmg:30,kb:6,launch:0,heavy:!1},light3:{range:4.7,arc:-1.1,dmg:34,kb:8.5,launch:2.2,heavy:!1},light4:{range:4.8,arc:-.1,dmg:46,kb:12,launch:3.5,heavy:!0},air_slash:{range:4.5,arc:-.3,dmg:32,kb:4.5,launch:3.8,heavy:!1},heavy1:{range:5,arc:-.15,dmg:52,kb:10.5,launch:2,heavy:!0},heavy2:{range:4.8,arc:-.15,dmg:56,kb:6,launch:7.2,heavy:!0},heavy3:{range:5.8,arc:-1.1,dmg:72,kb:14.5,launch:4.5,heavy:!0},launcher:{range:4.9,arc:-.15,dmg:38,kb:1.3,launch:13.8,heavy:!0},slam:{range:6.4,arc:-1.1,dmg:68,kb:14,launch:5.5,heavy:!0},feral:{range:3,arc:.1,dmg:22,kb:5,launch:0,heavy:!1}}[s];for(const r of Oe){if(r.state==="dead"||x.attackHitSet.has(r))continue;const o=new T().subVectors(r.pos,x.pos),a=Math.hypot(o.x,o.z);a>i.range||i.arc>-1&&a>.6&&o.x/a*n.x+o.z/a*n.z<i.arc||(x.attackHitSet.add(r),Vs(r,i.dmg,i.kb,i.launch,s,i.heavy))}}function NM(s){if(xe.state!=="held"){if(xe.group.rotation.y+=26*s,xe.state==="outbound"){const e=31*s;xe.pos.addScaledVector(xe.dir,e),xe.distTraveled+=e;for(const t of Oe)t.state==="dead"||xe.hitSet.has(t)||Math.hypot(t.pos.x-xe.pos.x,t.pos.z-xe.pos.z)<2.4&&(xe.hitSet.add(t),Vs(t,38,7,2.5,"sword_throw",!0));(xe.distTraveled>=15.5||Math.hypot(xe.pos.x,xe.pos.z)>=Tt-1.2)&&(xe.state="hovering",xe.hoverTimer=3,xe.tickTimer=0)}else if(xe.state==="hovering"){if(xe.hoverTimer-=s,xe.tickTimer-=s,xe.tickTimer<=0){xe.tickTimer=.24;for(const e of Oe)e.state!=="dead"&&Math.hypot(e.pos.x-xe.pos.x,e.pos.z-xe.pos.z)<2.7&&Vs(e,14,2.5,1.5,"sword_shred",!1)}xe.hoverTimer<=0&&(xe.state="returning",xe.hitSet.clear(),Te.playThrow(!0))}else if(xe.state==="returning"){const e=new T;rt.getWorldPosition(e);const t=new T().subVectors(e,xe.pos),n=t.length(),i=39*s;for(const r of Oe)r.state==="dead"||xe.hitSet.has(r)||Math.hypot(r.pos.x-xe.pos.x,r.pos.z-xe.pos.z)<2.6&&(xe.hitSet.add(r),Vs(r,48,10,4,"sword_recall",!0));n<=i+.85?(xe.group.remove(Dt),Dt.position.set(0,0,0),Dt.rotation.set(0,0,0),rt.add(Dt),xe.state="held",Qr.classList.add("hidden"),Zt&&Zt.triggerRecall(),Te.playCatch(),Et=Math.min(1,Et+.25)):(t.normalize(),xe.pos.addScaledVector(t,i))}xe.group.position.copy(xe.pos)}}function FM(s){let e=null,t=0;for(let n=Oe.length-1;n>=0;n--){const i=Oe[n];if(i.state==="dead"){const h=i.phys&&i.phys.ragdoll;if(h&&!h.settled&&(h.useDeadClip&&i.mixer.update(s),Hy(i,s,Tt,mt),mt.enforceSeveredBones(i)),i.hitFlash>0){i.hitFlash-=s;for(const d of i.mats)d.emissive&&(d.emissive.setHex(0),d.emissiveIntensity=0)}continue}if(i.mixer.update(s),zy(i,s),mt.enforceSeveredBones(i),i.hitFlash>0){i.hitFlash-=s;const h=Math.max(0,Math.min(1,i.hitFlash/.085));for(const d of i.mats)d.emissive&&(d.emissive.setHex(6691346),d.emissiveIntensity=.55*h)}else if(i.state==="windup"){const h=.5+.5*Math.sin(An*24);for(const d of i.mats)d.emissive&&(d.emissive.setHex(10033176),d.emissiveIntensity=h);i.telegraphMesh.material.opacity=.9,i.telegraphMesh.lookAt(sn.position)}else if(Kl(i)){const h=.25+.25*Math.sin(An*9);for(const d of i.mats)d.emissive&&(d.emissive.setHex(8917020),d.emissiveIntensity=h);i.telegraphMesh.material.opacity=0}else{for(const h of i.mats)h.emissive&&(h.emissive.setHex(0),h.emissiveIntensity=0);i.telegraphMesh.material.opacity=0}if(i.state==="executed"){t++,i.root.position.copy(i.pos);continue}t++,i.aggroed&&(i.archetype==="reaper_boss"||i.archetype==="reaper_elite"&&!e)&&(e=i,i.flameTick-=s,i.flameTick<=0&&(i.flameTick=.28,At.spawnRageFlame(i.pos.clone().add(new T((Math.random()-.5)*.7,.8,(Math.random()-.5)*.7))))),(i.pos.y>0||i.vel.y>0)&&(i.vel.y-=23*s,i.pos.y+=i.vel.y*s,i.pos.y<=0&&(i.pos.y=0,i.vel.y=0)),i.pos.x+=i.vel.x*s,i.pos.z+=i.vel.z*s;const r=i.pos.y>.1?.35:.04;i.vel.x*=Math.pow(r,s),i.vel.z*=Math.pow(r,s);for(let h=n-1;h>=0;h--){const d=Oe[h];if(d.state==="dead")continue;const u=i.pos.x-d.pos.x,f=i.pos.z-d.pos.z,g=u*u+f*f;if(g>1e-4&&g<2.1){const _=Math.sqrt(g),m=(1.45-_)*.5;i.pos.x+=u/_*m,i.pos.z+=f/_*m,d.pos.x-=u/_*m,d.pos.z-=f/_*m}}i.attackCooldown>0&&(i.attackCooldown-=s);const o=new T().subVectors(x.pos,i.pos),a=Math.hypot(o.x,o.z),c=a>.01?o.x/a:0,l=a>.01?o.z/a:1;if(!i.aggroed)if(a<22||i.hp<i.maxHp)i.aggroed=!0;else{i.yaw=Vr(i.yaw,Math.atan2(c,l),Math.min(1,s*3)),xn(i,"Idle",!0),i.root.position.copy(i.pos),i.root.rotation.y=i.yaw;continue}if(i.state==="stagger")i.stateTimer-=s,i.stateTimer<=0&&i.pos.y<=.05&&(i.state="chase");else if(i.state==="chase"){i.yaw=Vr(i.yaw,Math.atan2(c,l),Math.min(1,s*8)),i.laserBeam&&(i.laserBeam.material.opacity=0);const h=i.ranged?i.range*.78:i.range*.85;if(i.archetype==="sniper"&&a<8.5)i.pos.x-=c*i.speed*.9*s,i.pos.z-=l*i.speed*.9*s,xn(i,"Walk",!0);else if(a>h){const d=i.archetype==="ninja"||i.archetype.startsWith("reaper")||i.archetype==="cyber_hound"?.45:.2,u=c+-l*i.strafeDir*d,f=l+c*i.strafeDir*d,g=Math.hypot(u,f)||1;i.pos.x+=u/g*i.speed*s,i.pos.z+=f/g*i.speed*s,xn(i,"Run",!0)}else i.attackCooldown<=0&&(i.state="windup",i.stateTimer=i.windupDuration,i.strikeDealt=!1,Te.playGuardAlert()),xn(i,"Idle",!0)}else if(i.state==="windup"){if(i.yaw=Vr(i.yaw,Math.atan2(c,l),Math.min(1,s*7)),i.stateTimer-=s,i.laserBeam){const h=Math.max(2,a);i.laserBeam.scale.set(1,1,h),i.laserBeam.material.opacity=.55+.4*Math.sin(An*32)}if(i.stateTimer<=0)if(i.state="strike",i.stateTimer=.28,i.laserBeam&&(i.laserBeam.material.opacity=0),i.ranged&&a<3&&(i.archetype==="guard_g11"||i.archetype==="guard_rocket")?xn(i,"Melee",!1,.1):xn(i,i.ranged?"Shoot":"Attack",!1,.1),i.ranged){const h=i.pos.clone().add(new T(c*.8,1.32,l*.8)),d=new T(c,-.02,l).normalize();RM(h,d,i.archetype==="guard_rocket",i.archetype==="sniper"),Te.playEnemyShot(i.archetype==="sniper"?"sniper":i.archetype==="guard_rocket"?"rocket":"g11"),i.strikeDealt=!0}else{const h=i.archetype==="cyber_hound"?19:i.archetype==="reaper_boss"?14:11;i.vel.x=c*h,i.vel.z=l*h;const d=i.pos.clone().add(new T(c*1.4,1.1,l*1.4));At.spawnSlashArc(i.archetype.startsWith("reaper")?"reaper":"ninja",d,i.yaw)}}else i.state==="strike"?(i.stateTimer-=s,!i.strikeDealt&&i.stateTimer<.16&&(i.strikeDealt=!0,a<i.range+.85&&pl(i.dmg)),i.stateTimer<=0&&(i.state="recover",i.stateTimer=.45)):i.state==="recover"&&(i.stateTimer-=s,i.stateTimer<=0&&(i.state="chase",i.attackCooldown=i.ranged?i.archetype==="guard_rocket"?2.4:1.5:i.archetype==="reaper_boss"?.85:1.15));an.constrainPosition(i.pos,.85),i.root.position.copy(i.pos),i.root.rotation.y=i.yaw}iM.textContent=`${t} ${t===1?"HOSTILE":"HOSTILES"}`,e?(du.classList.remove("hidden"),sM.textContent="CODENAME: REAPER",rM.textContent=`${Math.ceil(e.hp)} / ${e.maxHp}`,oM.style.width=Math.max(0,e.hp/e.maxHp*100)+"%"):du.classList.add("hidden"),t===0&&Ke==="playing"&&(Qo+=s,Qo>=1.5&&(Qo=0,Oi==="campaign"?xt===4?gl(!0):xt===1&&mi<2?(mi=2,Gs()):xt===1?ma(2):xt===2&&mi<2?(mi=2,Gs()):xt===2?ma(3):gl(!0):(dn++,x.hp=Math.min(x.maxHp,x.hp+18),Gs())))}function BM(s){if(_t)if(_t.state==="dead")_t=null;else{const d=_t.pos.x-x.pos.x,u=_t.pos.z-x.pos.z;Mn=Vr(Mn,Math.atan2(-d,-u),Math.min(1,s*6.5))}const t=window.innerHeight<=500&&window.innerWidth>window.innerHeight?5.8:5.4,n=x.rageActive?t+.7:t,i=x.pos.clone().add(new T(0,1.15,0));_t&&i.lerp(_t.pos.clone().add(new T(0,1.25,0)),.28),Ti.lerp(i,Math.min(1,s*11));const r=Math.cos(gi)*n;let o=new T(Ti.x+Math.sin(Mn)*r,Ti.y+Math.sin(gi)*n+1,Ti.z+Math.cos(Mn)*r);if(x.exec&&x.exec.target){const d=x.pos.clone().lerp(x.exec.target.pos,.5).add(new T(0,1.05,0)),u=new T(-x.exec.dir.z,0,x.exec.dir.x);o=d.clone().addScaledVector(u,3.1).addScaledVector(x.exec.dir,-1.1).add(new T(0,.72,0)),Ti.lerp(d,Math.min(1,s*16))}if(Et>0){Et=Math.max(0,Et-s*2.2);const d=Et*Et*.42;o.x+=(Math.random()-.5)*d,o.y+=(Math.random()-.5)*d,o.z+=(Math.random()-.5)*d}if(sn.position.lerp(o,Math.min(1,s*14)),sn.lookAt(Ti),_t&&Ke==="playing"){const d=_t.pos.clone().add(new T(0,1.25*_t.scale,0)).project(sn);d.z<1?(Ar.classList.remove("hidden"),Ar.style.left=(d.x*.5+.5)*window.innerWidth+"px",Ar.style.top=(-d.y*.5+.5)*window.innerHeight+"px"):Ar.classList.add("hidden")}else Ar.classList.add("hidden");const a=Ke==="playing"?Ea():null,c=document.getElementById("btn-heavy"),l=document.getElementById("btn-light"),h=xe.state==="held";if(a&&ui&&fn){const d=a.pos.clone().add(new T(0,1.55*a.scale,0)).project(sn);if(d.z<1?(ui.classList.remove("hidden"),ui.style.left=(d.x*.5+.5)*window.innerWidth+"px",ui.style.top=(-d.y*.5+.5)*window.innerHeight+"px",cu&&(cu.textContent=so?h?"HEAVY":"SLASH":h?"F / RMB":"F / LMB"),lu&&(lu.textContent=h?"EXECUTE":"MAUL")):ui.classList.add("hidden"),c){c.classList.toggle("exec-ready",h);const u=c.querySelector("span");u&&(u.textContent=h?"EXEC":"HEAVY")}if(l){l.classList.toggle("exec-ready",!h);const u=l.querySelector("span");u&&(u.textContent=h?"SLASH":"MAUL")}}else{if(ui&&ui.classList.add("hidden"),c){c.classList.remove("exec-ready");const d=c.querySelector("span");d&&(d.textContent="HEAVY")}if(l){l.classList.remove("exec-ready");const d=l.querySelector("span");d&&(d.textContent="SLASH")}}}function OM(s){const e=x.hp/x.maxHp*100;Jy.style.width=e+"%",Qy.style.width=e+"%",eM.textContent=`${Math.ceil(x.hp)} / ${x.maxHp}`,Gy.style.opacity=e<45?String(Math.min(.85,(45-e)/45)):"0",tM.style.width=x.rage+"%";const t=document.getElementById("btn-rage");if(t&&t.classList.toggle("ready",x.rage>=100||x.rageActive),nM.textContent=Math.floor(x.rage)+"%",x.rageActive?(Cs.textContent="WOLF RAGE ACTIVE",Cs.classList.add("rage-ready")):x.rage>=100?(Cs.textContent="PRESS R // WOLF RAGE",Cs.classList.add("rage-ready")):(Cs.textContent="BLOODLUST // RAGE",Cs.classList.remove("rage-ready")),hM.textContent=cs.toLocaleString(),Hs>0&&(Hs-=s,Hs<=0&&tr.classList.add("hidden")),Hr>0&&(Hr-=s,Hr<=0&&(Hn=0)),vn>0&&(vn=Math.max(0,vn-(Hn>0?28:85)*s)),vn>5||Hn>0){uu.classList.remove("hidden");const n=jl(vn),i=zs[n],r=n<zs.length-1?zs[n+1].threshold:1600;zr.textContent=i.letter,zr.className=`style-letter rank-${i.letter}`,aM.textContent=i.word,cM.style.width=Math.min(100,(vn-i.threshold)/(r-i.threshold)*100)+"%",lM.textContent=`${Hn} HITS`}else uu.classList.add("hidden")}function Vr(s,e,t){let n=(e-s+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),s+n*t}const vu=new T,yu=new T;let Mu=performance.now();function Bf(s){requestAnimationFrame(Bf);const e=Math.min(.05,(s-Mu)/1e3);if(Mu=s,eo>0){eo-=e,$n.render(Ut,sn);return}la>0?(la-=e,Vo=.25):Vo=Fe.lerp(Vo,1,e*10);const t=e*Vo;if(An+=t,Ke==="paused"){$n.render(Ut,sn);return}if(an.update(t,An),da&&da.update(t),Zt&&Ke==="playing"){let n=0;const i=_t||Oe.find(o=>o.state!=="dead"&&o.pos.distanceTo(x.pos)<10);if(i){for(n=Math.atan2(i.pos.x-x.pos.x,i.pos.z-x.pos.z)-x.yaw;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2}let r=0;x.dashTimer>0&&(r=x.dashDir.x*Math.cos(x.yaw)-x.dashDir.z*Math.sin(x.yaw)),Zt.apply({dt:t,elapsed:An,yaw:x.yaw,moveMag:fl,isDashing:x.dashTimer>0,dashDirLocalX:r,attackType:x.attackType,attackT:x.attackType&&x.attackDuration>0?Math.min(1,x.attackTimer/x.attackDuration):0,execType:x.exec?x.exec.type:null,execT:x.exec?Math.min(1,x.exec.timer/x.exec.duration):0,lookTargetYawOffset:n,rageActive:x.rageActive,isAirborne:!x.grounded&&x.pos.y>.08,vy:x.vy,playIdleVariation:()=>{Xn.dog_idle1&&Ln("IdleVar",!1,1,.25)}})}if(Ke==="playing")ts.intensity=0,ns.intensity=0,Ns.intensity=7.2,Ns.position.set(x.pos.x+1.2,x.pos.y+3.4,x.pos.z+2.4),IM(t),NM(t),FM(t),CM(t),kn?(sn.position.copy(kn.pos),sn.lookAt(kn.look)):BM(e),OM(e),Dt&&(ql.getWorldPosition(vu),Yl.getWorldPosition(yu),ca.update(vu,yu,!!(x.attackType&&x.attackType!=="feral")||xe.state!=="held"));else{Ns.intensity=3.5,ts.intensity=28,ns.intensity=20,Ui==="title"&&ns.color.setHex(16718382),Gn.position.set(.85,0,5),Gn.rotation.y=-.58+Math.sin(An*.35)*.14,Dt&&xe.state==="held"&&rt.rotation.set(.06,.24,.08+Math.sin(An*1.4)*.03);const n=Math.sin(An*.42),i=Ui==="level_select"?new T(.4+n*1.1,2.35,9.2):new T(-.35+n*.45,1.38+Math.cos(An*.55)*.08,8.15),r=Ui==="level_select"?new T(.5,.65,5):new T(-.35,.88,5);sn.position.lerp(i,Math.min(1,e*4.5)),Ti.lerp(r,Math.min(1,e*4.5)),sn.lookAt(Ti),ts.target.position.set(.85,.85,5),Ns.position.set(1.8,2.6,7.2)}mt.update(t,Tt),At.update(t),Sa.update(e,sn),$n.render(Ut,sn)}window.addEventListener("resize",()=>{sn.aspect=window.innerWidth/window.innerHeight,sn.updateProjectionMatrix(),$n.setSize(window.innerWidth,window.innerHeight)});window.__WOLF_DEBUG__={isReady:()=>Ke!=="loading",startCampaign:()=>jn("campaign"),startEndless:()=>jn("endless"),jumpArea:s=>{Ke!=="playing"&&jn("campaign"),ma(s),Hs=.01,tr.classList.add("hidden")},startBurningTown:()=>jn("campaign",4),openEndlessSelect:()=>ba(),startEndlessOnArea:s=>jn("endless",s),getCurrentArea:()=>xt,getEndlessWave:()=>dn,advanceEndlessWave:()=>{for(const s of Oe)s.state="dead",Ut.remove(s.root);return Oe.length=0,dn++,Gs(),{area:xt,wave:dn,enemyCount:Oe.length}},teleportPlayer:(s,e,t,n=Math.PI)=>{x.pos.set(s,e,t),x.vel.set(0,0,0),x.vy=0,x.grounded=e<=.01,x.yaw=n,Gn.position.copy(x.pos),Gn.rotation.y=x.yaw,Mn=Math.PI-n},getPlayerState:()=>({x:+x.pos.x.toFixed(2),y:+x.pos.y.toFixed(2),z:+x.pos.z.toFixed(2),vy:+x.vy.toFixed(2),grounded:x.grounded,attackType:x.attackType,heavyComboStep:x.heavyComboStep,launchHeld:x.launchHeld,launchFollowed:x.launchFollowed}),getAudioDebug:()=>Te.getDebugState(),triggerSlash:()=>ro(),triggerHeavy:()=>oo(),triggerJump:()=>$l(),triggerLaunchPress:()=>Jl(),triggerLaunchRelease:()=>Ql(),triggerDodge:()=>eh(),triggerThrow:()=>sr(),triggerExecute:()=>Pf(),setKey:(s,e)=>{Bn[s]=!!e},setHideDamageNumbers:s=>wf(s),getHideDamageNumbers:()=>Zn,setTextNotifications:s=>Tf(s),getTextNotifications:()=>fn,spawnTestCallout:s=>er(x.pos.clone().add(new T(0,1.9,0)),s,"callout"),closePause:()=>ih(),getElapsed:()=>An,getFloatingTexts:()=>Array.from(aa.children).map(s=>s.textContent),getAnimDebug:()=>{const s=Xn[ss],e=Zt&&(Zt.bones["frontFoot.L"]||Zt.bones.frontFootL),t=Zt&&Zt.bones.head,n=Zt&&Zt.bones.hips,i=new T;return e&&e.getWorldPosition(i),{clip:ss,loop:ua,isRunning:s?s.isRunning():!1,time:s?+s.time.toFixed(4):0,timeScale:s?+s.timeScale.toFixed(3):0,attackType:x.attackType,execType:x.exec?x.exec.type:null,pos:x.pos.toArray().map(r=>+r.toFixed(3)),footLY:+i.y.toFixed(4),footLZ:+i.z.toFixed(4),headRotY:t?+t.rotation.y.toFixed(3):0,hipsRotX:n?+n.rotation.x.toFixed(3):0}},stageLowHpEnemy:(s,e=.2)=>{const t=Oe.find(n=>n.state!=="dead"&&(!s||n.archetype===s))||Oe.find(n=>n.state!=="dead");return t?(x.pos.set(0,0,5.5),x.yaw=Math.PI,t.pos.set(0,0,2.8),t.yaw=0,t.root.position.copy(t.pos),t.root.rotation.y=t.yaw,t.state="chase",t.attackCooldown=4,t.hp=Math.max(1,Math.round(t.maxHp*e)),{arch:t.archetype,hp:t.hp,maxHp:t.maxHp,executable:Kl(t)}):!1},stageLaunchTest:()=>{const s=Oe.find(e=>e.state!=="dead"&&e.archetype==="ninja")||Oe.find(e=>e.state!=="dead");if(!s)return!1;x.pos.set(0,0,5.6),x.vy=0,x.grounded=!0,x.yaw=Math.PI,Gn.position.copy(x.pos),Gn.rotation.y=x.yaw;for(const e of Oe)e===s||e.state==="dead"||Math.abs(e.pos.z-4)<12&&(e.pos.z=-18,e.root.position.copy(e.pos));return s.pos.set(0,0,3.3),s.vel.set(0,0,0),s.yaw=0,s.root.position.copy(s.pos),s.hp=s.maxHp,s.state="chase",s.attackCooldown=5,_t=s,!0},getRagdollInfo:()=>Oe.map(s=>({arch:s.archetype,state:s.state,y:+s.pos.y.toFixed(3),rotX:+s.model.rotation.x.toFixed(3),rotZ:+s.model.rotation.z.toFixed(3),hitEnergy:s.phys?+s.phys.hitEnergy.toFixed(3):0,airPitch:s.phys?+s.phys.airPitch.toFixed(3):0,settled:s.phys&&s.phys.ragdoll?s.phys.ragdoll.settled:!1})),openLevelSelect:()=>Ta(),openMainMenu:()=>rr(),openPause:()=>nh(),openBriefing:()=>th("title"),showTouchHud:()=>{Bi.classList.remove("hidden")},hideTouchHud:()=>{Bi.classList.add("hidden")},getState:()=>({gameMode:Ke,wolfAnims:Object.keys(Xn),wolfCurAnim:ss,hasSword:!!Dt,enemyCount:Oe.length,deadCount:Oe.filter(s=>s.state==="dead").length,severedParts:mt.severedParts.length,groundBlood:mt.groundDecals.length,screenSplats:mt.screenSplats.length,enemiesInfo:Oe.slice(0,6).map(s=>({arch:s.archetype,state:s.state,curAnim:s.curAnim,clips:Object.keys(s.actions),severed:Array.from(s.severedSet||[])}))}),stageCloseCombat:s=>{const e=Oe.find(t=>t.state!=="dead"&&(!s||t.archetype===s))||Oe[0];e&&(x.pos.set(0,0,5.5),x.yaw=Math.PI,e.pos.set(.35,0,3),e.yaw=0,e.root.position.copy(e.pos),e.root.rotation.y=e.yaw,e.state="chase",xn(e,e.ranged?"Shoot":"Attack",!0),kn={pos:new T(2.3,1.55,6.2),look:new T(.15,.95,4.1)})},resetCam:()=>{kn=null},demoDismemberment:()=>{const s=Oe.filter(e=>e.state!=="dead");x.pos.set(0,0,6),x.yaw=Math.PI;for(let e=0;e<Math.min(2,s.length);e++){const t=s[e];t.pos.set(e===0?-1.1:1.1,0,3.6),t.root.position.copy(t.pos),Vs(t,999,4.5,3.2,"heavy_finish",!0)}mt.addScreenBlood(1.2,!0),mt.addScreenBlood(1,!0)},goreInfo:()=>{const s=new pn;return{parts:mt.severedParts.map(e=>{e.mesh.updateMatrixWorld(!0),s.setFromObject(e.mesh);const t=s.getSize(new T);return{real:e.realPiece,settled:e.settled,pos:e.pos.toArray().map(n=>+n.toFixed(2)),minY:+s.min.y.toFixed(3),size:t.toArray().map(n=>+n.toFixed(2)),kids:e.mesh.children.length}}),dead:Oe.filter(e=>e.state==="dead").map(e=>{e.root.updateMatrixWorld(!0),s.setFromObject(e.root);const t=s.getSize(new T);return{arch:e.archetype,anim:e.curAnim,minY:+s.min.y.toFixed(2),size:t.toArray().map(n=>+n.toFixed(2)),pos:e.pos.toArray().map(n=>+n.toFixed(2))}})}},closeGoreCam:()=>{const s=Oe.filter(t=>t.state==="dead"),e=new T;s.forEach(t=>e.add(t.pos)),s.length&&e.divideScalar(s.length),kn={pos:new T(e.x+.6,2.3,e.z+4.6),look:new T(e.x,.2,e.z-.3)}},camAt:(s,e,t,n,i,r)=>{kn={pos:new T(s,e,t),look:new T(n,i,r)}},frameGoreScene:()=>{kn={pos:new T(.2,2.55,8.1),look:new T(0,.35,2.8)}}};TM();requestAnimationFrame(Bf);
