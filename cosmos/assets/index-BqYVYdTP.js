const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/cosmos-scene-zGCYcQDP.js","assets/frontend-state-xHeL4AID.js","assets/body-catalog-8kT-2tJB.js","assets/moon-position-Df5OAijA.js","assets/celestial-body-CMjPm-Bs.js","assets/frames-CttX3LGk.js","assets/body-assets-DIdeuaGH.js","assets/earth-data-files-QeIVW90v.js","assets/body-assets-DG8n4DWI.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,At as n,B as r,C as i,Ct as a,D as o,Dt as s,E as c,Et as l,F as u,G as d,H as f,I as p,J as m,K as h,L as g,M as ee,Mt as te,N as ne,Nt as re,O as ie,Ot as ae,P as oe,Q as se,R as ce,S as _,St as le,T as ue,Tt as de,U as fe,V as pe,W as me,X as v,Y as he,Z as ge,_ as y,_t as _e,a as ve,at as ye,b as be,bt as xe,c as Se,ct as Ce,d as we,dt as Te,et as Ee,f as b,ft as De,g as Oe,gt as ke,h as x,i as Ae,it as S,j as je,jt as Me,k as Ne,kt as C,l as Pe,lt as Fe,m as Ie,n as Le,nt as Re,ot as ze,p as Be,pt as Ve,q as He,r as Ue,rt as w,st as We,t as Ge,tt as Ke,u as T,ut as qe,v as Je,vt as Ye,w as Xe,wt as Ze,x as E,xt as D,y as Qe,yt as $e,z as et}from"./frontend-state-xHeL4AID.js";import{c as tt,d as nt,l as rt,r as it,s as at,u as ot}from"./frames-CttX3LGk.js";import{a as st,i as ct,n as lt,r as ut,t as dt}from"./body-catalog-8kT-2tJB.js";import{Gn as ft,c as pt,n as mt,s as ht}from"./moon-position-Df5OAijA.js";import{a as gt,i as _t,r as vt,t as yt}from"./celestial-body-CMjPm-Bs.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function bt(e){return e}function xt(e,t){return fe(e,e=>!t.includes(e))}var St=`abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`.split(``);function Ct(e=16){let t=``;for(let n=0;n<e;n++){let e=ot({min:0,max:St.length-1});t+=St[e]}return t}function wt({checkValue:e,default:t,name:n}){return ce(n)||et(n,(t,n)=>e(n)),(e=t)=>p(g.Unsafe({[r]:n,default:e}))}function Tt(...e){let t={},n=e.map(e=>{let n=p(e);return Object.assign(t,n.default),n.$_schema});return p(g.Composite(n,{default:t}))}function O({exclusiveMax:e,exclusiveMin:t,...n}){let{min:r,max:i}=nt(n),a=n.default??(i-r)/2+r,o=p(g.Number({...t?{exclusiveMinimum:r}:{minimum:r},...e?{exclusiveMaximum:i}:{maximum:i},default:a})),s=he(()=>u(a,o));if(s)throw l(s,`Default range value is not within range.`);return o}var Et;(function(e){e.Rejected=`rejected`,e.Waiting=`waiting`,e.Resolved=`resolved`})(Et||={});var Dt=class extends Ne{equalityCheck;waitingForValueDeferredPromise=new Ze;lastSetPromise;lastSetId=Ct();value=this.waitingForValueDeferredPromise.promise;lastResolvedValue=void 0;constructor(e={}){super(),this.equalityCheck=`equalityCheck`in e?e.equalityCheck:ie,`defaultValue`in e&&this.setValue(e.defaultValue)}setPromise(e){if(e===this.lastSetPromise)return!1;let t=Ct();return this.lastSetId=t,this.lastSetPromise=e,this.waitingForValueDeferredPromise.isSettled&&(this.waitingForValueDeferredPromise=new Ze,super.setValue(this.waitingForValueDeferredPromise.promise,S.strictEquals)),e.then(n=>{this.lastSetPromise===e&&this.lastSetId===t&&this.resolveValue(n)}).catch(n=>{if(this.lastSetPromise!==e||this.lastSetId!==t)return;this.waitingForValueDeferredPromise.promise.catch(()=>{});let r=de(n);console.error(r),this.rejectValue(r)}),!0}resolveValue(e){return ge(e)||(e=this.lastResolvedValue),(this.value instanceof Promise?super.setValue(e,S.strictEquals):super.setValue(e))?(this.lastResolvedValue=e,this.lastSetId=Ct(),this.waitingForValueDeferredPromise.isSettled||this.waitingForValueDeferredPromise.resolve(e),this.dispatch(new ne({detail:e})),!0):!1}rejectValue(e){this.waitingForValueDeferredPromise.reject(e),super.setValue(e,S.strictEquals),this.dispatch(new ee({detail:e}))}setValue(e){try{return e instanceof Promise?this.setPromise(e):e instanceof Error?(this.rejectValue(e),!0):ge(e)?this.resolveValue(e):!1}catch(e){return this.rejectValue(de(e)),!0}}listen(e,t){return super.listen(e,t)}get resolvedValue(){if(!(this.value instanceof Promise||this.value instanceof Error))return this.value}get settledValue(){if(!(this.value instanceof Promise))return this.value}get promiseValue(){return this.value instanceof Error?Promise.reject(this.value):this.value instanceof Promise?this.value:Promise.resolve(this.value)}get state(){return this.value instanceof Error?Et.Rejected:this.value instanceof Promise?Et.Waiting:Et.Resolved}},Ot=class e extends Dt{static NotSet=Symbol(`not set`);updateCallback;equalityCheck;get lastParams(){if(this.internalParams!==e.NotSet)return this.internalParams}internalParams;constructor(t={}){super(t),this.equalityCheck=`equalityCheck`in t?t.equalityCheck:ie,this.updateCallback=t.updateCallback,this.internalParams=`defaultParams`in t?t.defaultParams:e.NotSet}updateFromCallback(){if(!this.updateCallback)throw TypeError(`Cannot update value: updateCallback was never set.`);if(this.internalParams===e.NotSet)throw TypeError(`Cannot update value: params were never set.`);try{return this.setValue(this.updateCallback(this.internalParams,this.lastResolvedValue))}catch(e){return this.setValue(de(e))}finally{this.dispatch(new t)}}updateLastParams(t){try{return this.internalParams===e.NotSet||!this.equalityCheck?.(t,this.internalParams)?(this.internalParams=t,this.dispatch(new je({detail:this.internalParams})),!0):!1}catch(e){return this.setValue(de(e)),!1}}update(...[e]){return this.updateLastParams(e)?(this.updateFromCallback(),!0):!1}setParams(e){return this.updateLastParams(e)}forceUpdate(...e){return S.isLengthAtLeast(e,1)&&this.updateLastParams(e[0]),this.updateFromCallback()}};function kt(e){let t=D.fromObject(xt(e,[`timezone`]),{zone:e.timezone});if(!t.isValid)throw Error(t.invalidExplanation??void 0);return t}function At(e,t){if(!e.isValid)throw Error(`Invalid input: '${e.toISO()}'`);let n=e.zoneName;if(n==null)throw Error(`Valid Luxon dates must have a timezone.`);let r=bt(n);return{day:ze(e.day),month:qe(e.month),year:e.year,hour:We(e.hour),minute:Fe(e.minute),second:Te(e.second),millisecond:Ce(e.millisecond),timezone:t??r}}var jt=`Africa/Abidjan.Africa/Accra.Africa/Addis_Ababa.Africa/Algiers.Africa/Asmara.Africa/Bamako.Africa/Bangui.Africa/Banjul.Africa/Bissau.Africa/Blantyre.Africa/Brazzaville.Africa/Bujumbura.Africa/Cairo.Africa/Casablanca.Africa/Ceuta.Africa/Conakry.Africa/Dakar.Africa/Dar_es_Salaam.Africa/Djibouti.Africa/Douala.Africa/El_Aaiun.Africa/Freetown.Africa/Gaborone.Africa/Harare.Africa/Johannesburg.Africa/Juba.Africa/Kampala.Africa/Khartoum.Africa/Kigali.Africa/Kinshasa.Africa/Lagos.Africa/Libreville.Africa/Lome.Africa/Luanda.Africa/Lubumbashi.Africa/Lusaka.Africa/Malabo.Africa/Maputo.Africa/Maseru.Africa/Mbabane.Africa/Mogadishu.Africa/Monrovia.Africa/Nairobi.Africa/Ndjamena.Africa/Niamey.Africa/Nouakchott.Africa/Ouagadougou.Africa/Porto-Novo.Africa/Sao_Tome.Africa/Timbuktu.Africa/Tripoli.Africa/Tunis.Africa/Windhoek.America/Adak.America/Anchorage.America/Anguilla.America/Antigua.America/Araguaina.America/Argentina/Buenos_Aires.America/Argentina/Catamarca.America/Argentina/ComodRivadavia.America/Argentina/Cordoba.America/Argentina/Jujuy.America/Argentina/La_Rioja.America/Argentina/Mendoza.America/Argentina/Rio_Gallegos.America/Argentina/Salta.America/Argentina/San_Juan.America/Argentina/San_Luis.America/Argentina/Tucuman.America/Argentina/Ushuaia.America/Aruba.America/Asuncion.America/Atikokan.America/Bahia.America/Bahia_Banderas.America/Barbados.America/Belem.America/Belize.America/Blanc-Sablon.America/Boa_Vista.America/Bogota.America/Boise.America/Cambridge_Bay.America/Campo_Grande.America/Cancun.America/Caracas.America/Cayenne.America/Cayman.America/Chicago.America/Chihuahua.America/Coral_Harbour.America/Costa_Rica.America/Creston.America/Cuiaba.America/Curacao.America/Danmarkshavn.America/Dawson.America/Dawson_Creek.America/Denver.America/Detroit.America/Dominica.America/Edmonton.America/Eirunepe.America/El_Salvador.America/Ensenada.America/Fort_Nelson.America/Fortaleza.America/Glace_Bay.America/Goose_Bay.America/Grand_Turk.America/Grenada.America/Guadeloupe.America/Guatemala.America/Guayaquil.America/Guyana.America/Halifax.America/Havana.America/Hermosillo.America/Indiana/Indianapolis.America/Indiana/Knox.America/Indiana/Marengo.America/Indiana/Petersburg.America/Indiana/Tell_City.America/Indiana/Vevay.America/Indiana/Vincennes.America/Indiana/Winamac.America/Inuvik.America/Iqaluit.America/Jamaica.America/Juneau.America/Kentucky/Louisville.America/Kentucky/Monticello.America/La_Paz.America/Lima.America/Los_Angeles.America/Maceio.America/Managua.America/Manaus.America/Martinique.America/Matamoros.America/Mazatlan.America/Menominee.America/Merida.America/Metlakatla.America/Mexico_City.America/Miquelon.America/Moncton.America/Monterrey.America/Montevideo.America/Montreal.America/Montserrat.America/Nassau.America/New_York.America/Nipigon.America/Nome.America/Noronha.America/North_Dakota/Beulah.America/North_Dakota/Center.America/North_Dakota/New_Salem.America/Nuuk.America/Ojinaga.America/Panama.America/Pangnirtung.America/Paramaribo.America/Phoenix.America/Port-au-Prince.America/Port_of_Spain.America/Porto_Velho.America/Puerto_Rico.America/Punta_Arenas.America/Rainy_River.America/Rankin_Inlet.America/Recife.America/Regina.America/Resolute.America/Rio_Branco.America/Rosario.America/Santarem.America/Santiago.America/Santo_Domingo.America/Sao_Paulo.America/Scoresbysund.America/Sitka.America/St_Johns.America/St_Kitts.America/St_Lucia.America/St_Thomas.America/St_Vincent.America/Swift_Current.America/Tegucigalpa.America/Thule.America/Thunder_Bay.America/Tijuana.America/Toronto.America/Tortola.America/Vancouver.America/Whitehorse.America/Winnipeg.America/Yakutat.America/Yellowknife.Antarctica/Casey.Antarctica/Davis.Antarctica/DumontDUrville.Antarctica/Macquarie.Antarctica/Mawson.Antarctica/McMurdo.Antarctica/Palmer.Antarctica/Rothera.Antarctica/Syowa.Antarctica/Troll.Antarctica/Vostok.Asia/Aden.Asia/Almaty.Asia/Amman.Asia/Anadyr.Asia/Aqtau.Asia/Aqtobe.Asia/Ashgabat.Asia/Atyrau.Asia/Baghdad.Asia/Bahrain.Asia/Baku.Asia/Bangkok.Asia/Barnaul.Asia/Beirut.Asia/Bishkek.Asia/Brunei.Asia/Chita.Asia/Choibalsan.Asia/Chongqing.Asia/Colombo.Asia/Damascus.Asia/Dhaka.Asia/Dili.Asia/Dubai.Asia/Dushanbe.Asia/Famagusta.Asia/Gaza.Asia/Harbin.Asia/Hebron.Asia/Ho_Chi_Minh.Asia/Hong_Kong.Asia/Hovd.Asia/Irkutsk.Asia/Jakarta.Asia/Jayapura.Asia/Jerusalem.Asia/Kabul.Asia/Kamchatka.Asia/Karachi.Asia/Kashgar.Asia/Kathmandu.Asia/Khandyga.Asia/Kolkata.Asia/Krasnoyarsk.Asia/Kuala_Lumpur.Asia/Kuching.Asia/Kuwait.Asia/Macau.Asia/Magadan.Asia/Makassar.Asia/Manila.Asia/Muscat.Asia/Nicosia.Asia/Novokuznetsk.Asia/Novosibirsk.Asia/Omsk.Asia/Oral.Asia/Phnom_Penh.Asia/Pontianak.Asia/Pyongyang.Asia/Qatar.Asia/Qostanay.Asia/Qyzylorda.Asia/Riyadh.Asia/Sakhalin.Asia/Samarkand.Asia/Seoul.Asia/Shanghai.Asia/Singapore.Asia/Srednekolymsk.Asia/Taipei.Asia/Tashkent.Asia/Tbilisi.Asia/Tehran.Asia/Tel_Aviv.Asia/Thimphu.Asia/Tokyo.Asia/Tomsk.Asia/Ulaanbaatar.Asia/Urumqi.Asia/Ust-Nera.Asia/Vientiane.Asia/Vladivostok.Asia/Yakutsk.Asia/Yangon.Asia/Yekaterinburg.Asia/Yerevan.Atlantic/Azores.Atlantic/Bermuda.Atlantic/Canary.Atlantic/Cape_Verde.Atlantic/Faroe.Atlantic/Jan_Mayen.Atlantic/Madeira.Atlantic/Reykjavik.Atlantic/South_Georgia.Atlantic/St_Helena.Atlantic/Stanley.Australia/Adelaide.Australia/Brisbane.Australia/Broken_Hill.Australia/Currie.Australia/Darwin.Australia/Eucla.Australia/Hobart.Australia/Lindeman.Australia/Lord_Howe.Australia/Melbourne.Australia/Perth.Australia/Sydney.EST.Etc/GMT+1.Etc/GMT+10.Etc/GMT+11.Etc/GMT+12.Etc/GMT+2.Etc/GMT+3.Etc/GMT+4.Etc/GMT+5.Etc/GMT+6.Etc/GMT+7.Etc/GMT+8.Etc/GMT+9.Etc/GMT-1.Etc/GMT-10.Etc/GMT-11.Etc/GMT-12.Etc/GMT-13.Etc/GMT-14.Etc/GMT-2.Etc/GMT-3.Etc/GMT-4.Etc/GMT-5.Etc/GMT-6.Etc/GMT-7.Etc/GMT-8.Etc/GMT-9.Europe/Amsterdam.Europe/Andorra.Europe/Astrakhan.Europe/Athens.Europe/Belfast.Europe/Belgrade.Europe/Berlin.Europe/Brussels.Europe/Bucharest.Europe/Budapest.Europe/Chisinau.Europe/Copenhagen.Europe/Dublin.Europe/Gibraltar.Europe/Guernsey.Europe/Helsinki.Europe/Isle_of_Man.Europe/Istanbul.Europe/Jersey.Europe/Kaliningrad.Europe/Kirov.Europe/Kyiv.Europe/Lisbon.Europe/Ljubljana.Europe/London.Europe/Luxembourg.Europe/Madrid.Europe/Malta.Europe/Minsk.Europe/Monaco.Europe/Moscow.Europe/Oslo.Europe/Paris.Europe/Prague.Europe/Riga.Europe/Rome.Europe/Samara.Europe/Sarajevo.Europe/Saratov.Europe/Simferopol.Europe/Skopje.Europe/Sofia.Europe/Stockholm.Europe/Tallinn.Europe/Tirane.Europe/Tiraspol.Europe/Ulyanovsk.Europe/Uzhgorod.Europe/Vaduz.Europe/Vienna.Europe/Vilnius.Europe/Volgograd.Europe/Warsaw.Europe/Zagreb.Europe/Zaporozhye.Europe/Zurich.HST.Indian/Antananarivo.Indian/Chagos.Indian/Christmas.Indian/Cocos.Indian/Comoro.Indian/Kerguelen.Indian/Mahe.Indian/Maldives.Indian/Mauritius.Indian/Mayotte.Indian/Reunion.MST.Pacific/Apia.Pacific/Auckland.Pacific/Bougainville.Pacific/Chatham.Pacific/Chuuk.Pacific/Easter.Pacific/Efate.Pacific/Enderbury.Pacific/Fakaofo.Pacific/Fiji.Pacific/Funafuti.Pacific/Galapagos.Pacific/Gambier.Pacific/Guadalcanal.Pacific/Guam.Pacific/Honolulu.Pacific/Johnston.Pacific/Kanton.Pacific/Kiritimati.Pacific/Kosrae.Pacific/Kwajalein.Pacific/Majuro.Pacific/Marquesas.Pacific/Midway.Pacific/Nauru.Pacific/Niue.Pacific/Norfolk.Pacific/Noumea.Pacific/Pago_Pago.Pacific/Palau.Pacific/Pitcairn.Pacific/Pohnpei.Pacific/Port_Moresby.Pacific/Rarotonga.Pacific/Saipan.Pacific/Tahiti.Pacific/Tarawa.Pacific/Tongatapu.Pacific/Wake.Pacific/Wallis.UTC`.split(`.`),Mt=new Set(jt),k=new Map,Nt=1e3;function Pt(e){if(Mt.has(e))return!0;let t=k.get(e);if(t!=null)return t;let n=le.isValidIANAZone(e);if(k.size>=Nt){let e=k.keys().next();e.done||k.delete(e.value)}return k.set(e,n),n}function Ft(e,t){if(!Pt(e))throw new ye(`'${e}' is not a valid time zone`,t)}var It=jt.reduce((e,t)=>(e[t]=t,e),{}),Lt=bt(a.defaultZone.name),Rt=It.UTC,zt=wt({default:Rt,name:`Timezone`,checkValue(e){return S.isString(e)&&Pt(e)}}),Bt=p({hour:O({...ke,default:ke.min}),minute:O({...Ye,default:Ye.min}),second:O({...$e,default:$e.min}),millisecond:O({..._e,default:_e.min}),timezone:zt()}),Vt=p({year:2023,month:O({...Ve,default:Ve.min}),day:O({...De,default:De.min}),timezone:zt()}),Ht=p(Tt(Vt,Bt));function Ut(e){u(e,Ht),Ft(e.timezone),kt(e)}function Wt(e){try{return Ut(e),!0}catch{return!1}}var Gt=[`L-y`,`LLL-y`,`LLLL-y`,`ccc, d LLL y H:mm:ss ZZZ (z)`,`ccc, dd LLL y HH:mm:ss ZZZ (z)`,`ccc, dd LLL y H:mm:ss ZZZ (z)`,`ccc, d LLL y HH:mm:ss ZZZ (z)`,`ccc, d LLL y H:mm:ss ZZZ`,`ccc, dd LLL y HH:mm:ss ZZZ`,`ccc, dd LLL y H:mm:ss ZZZ`,`ccc, d LLL y HH:mm:ss ZZZ`,`L/d '|' h:mma`,`LL/dd '|' hh:mma`];function Kt(e,t){let n=D.fromISO(e,{zone:t});if(n.isValid)return n;let r;return Gt.some(n=>{let i=D.fromFormat(e.trim(),n,{zone:t});return i.isValid?(r=i,!0):!1}),r}function qt(e){return Jt(e,Lt)}function Jt(e,t){let r=Xt(e,t);if(!r?.isValid)throw Error(`Failed to parse date input '${n(e)}'`);return At(r,t)}function Yt(e){let t=D.fromJSDate(new Date(e));if(t.isValid)return t}function Xt(e,t){if(Wt(e)&&(e=kt(e).toMillis()),D.isDateTime(e))return e.setZone(t);if(S.isNumber(e))return D.fromMillis(e,{zone:Rt}).setZone(t);if(S.isString(e)){let n=Kt(e,t);if(n)return n}else if(e instanceof Date)return D.fromJSDate(e).setZone(t);return Yt(e)}function Zt(e){return e.replace(new RegExp(String.fromCodePoint(8239),`g`),` `)}function Qt(e,t){return Zt(kt(e).toLocaleString({...t},{locale:t?.locale??xe}))}var $t={attribute:!0,type:String,converter:ue,reflect:!1,hasChanged:Xe},en=(e=$t,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function tn(e){return(t,n)=>typeof n==`object`?en(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}var nn=e=>e??E,rn=class extends Je{constructor(e){if(super(e),this.it=E,e.type!==Qe.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===E||e==null)return this._t=void 0,this.it=e;if(e===_)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};rn.directiveName=`unsafeHTML`,rn.resultType=1;var an=y(rn),A;(function(e){e.Input=`input`,e.State=`state`})(A||={});var on={[A.Input]:`a state`,[A.State]:`an input`};function sn({propertyKey:e,propertyType:t,tagName:n}){let r=n.toLowerCase();return Error(`Cannot set ${t} '${String(e)}' on '${r}'. '${r}' already has ${on[t]} property with the same name.`)}function cn(e){return`instanceInputs`in e}function ln(e){return`instanceState`in e}function un({element:e,inputKey:t}){if(ln(e)&&Object.hasOwn(e.instanceState,t))throw sn({propertyKey:t,propertyType:A.Input,tagName:e.tagName})}function dn({element:e,inputKey:t,value:n}){cn(e)?e.instanceInputs[t]=n:Reflect.set(e,t,n)}function fn({element:e,inputKey:t,value:n}){un({element:e,inputKey:t}),dn({element:e,inputKey:t,value:n})}function pn(e,t){let n=C(t);n.forEach(t=>{un({element:e,inputKey:t})}),n.forEach(n=>{dn({element:e,inputKey:n,value:t[n]})}),cn(e)&&C(e.instanceInputs).forEach(n=>{n in t||dn({element:e,inputKey:n,value:void 0})})}function mn(e){return e&&e!==Object.prototype?[...Object.getOwnPropertyNames(e),...mn(Object.getPrototypeOf(e))]:[]}var hn=new Set(typeof HTMLElement>`u`?[]:mn(HTMLElement.prototype).map(e=>e.toLowerCase()));function gn(e){return e===`class`||typeof HTMLElement<`u`&&e in HTMLElement.prototype||hn.has(e.toLowerCase())}function _n({attributeName:e,element:t}){let n=pe(e);gn(n)||fn({element:t,inputKey:n,value:t.getAttribute(e)??void 0})}function vn({element:e}){e.getAttributeNames().forEach(t=>{_n({attributeName:t,element:e})})}var yn=class extends be{hasConnectedInputAttributeObserver=!1;inputAttributeObserver=new MutationObserver(e=>{e.forEach(({attributeName:e})=>{e&&_n({attributeName:e,element:this})})});static assign;static assignedInputs;static tagName;static styles;static render;static InputsType;static StateType;static UpdateStateType;static events;static init;static elementOptions;static hostClasses;static cssVars;static slotNames;static testIds;connectedCallback(){this.hasConnectedInputAttributeObserver||(this.hasConnectedInputAttributeObserver=!0,vn({element:this}),this.inputAttributeObserver.observe(this,{attributes:!0})),super.connectedCallback()}};function bn(e,t,n){if(!t.length&&!n.length)return[...e];let r=t.toReversed();if(!e.length)return r.filter(e=>e.index===0).flatMap(e=>e.values);let i=new Map;r.forEach(t=>{if(t.index>=0&&t.index<e.length){let e=i.get(t.index);e?e.push(...t.values):i.set(t.index,[...t.values])}});let a=new Set(n),o=[];return e.forEach((e,t)=>{let n=i.get(t);n&&o.push(...n),a.has(t)||o.push(e)}),o}function xn(e){return!!e&&(typeof e==`object`||typeof e==`function`)}function Sn(e){return xn(e)&&!!e._elementVirIsMinimalDefinitionWithInputs}function Cn(e){return xn(e)&&S.isString(e.tagName)&&!!e.tagName}var wn={};function Tn(e){return xn(e)&&S.isNumber(e.nodeType)}function En(e){return te(e,e=>{if(Sn(e))return e.definition;if(Cn(e)&&!Tn(e))return e.tagInterpolationKey?e.tagInterpolationKey:S.isFunction(e)?e:Ee(wn,e.tagName,()=>({tagName:e.tagName}))},S.isTruthy)}var Dn=new WeakMap;function On(e,t){return En(t).reduce((e,t)=>e?.nested?.get(t),Dn.get(e))?.template}function kn(e,t,n){return jn({map:Dn,keys:[e,...En(t)],valueToSet:n})}function An(e,t,n){let r=t[n];if(r==null)return{currentKey:void 0,currentTemplateAndNested:void 0,reason:`key at index ${n} not found`};let i=e.get(r);return i?{currentKey:r,currentTemplateAndNested:i,reason:`key and value exists`}:{currentKey:r,currentTemplateAndNested:void 0,reason:`key at index ${n} was not in the map`}}function jn({map:e,keys:t,valueToSet:n,index:r=0}){let{currentTemplateAndNested:i,currentKey:a,reason:o}=An(e,t,r);if(!a)return{result:!1,reason:o};let s=i??{nested:void 0,template:void 0};if(i||e.set(a,s),r===t.length-1)return s.template=n,{result:!0,reason:`set value at end of keys array`};let c=s.nested??new WeakMap;return s.nested||=c,jn({map:c,keys:t,valueToSet:n,index:r+1})}function Mn(e,t,n){let r=On(e,t),i=r??n();if(!r){let n=kn(e,t,i);if(!n.result)throw Error(`Failed to set template transform: ${n.reason}`)}let a=i.valuesTransform(t),o=a.valueInsertions.length||a.valueIndexDeletions.length?bn(t,a.valueInsertions,a.valueIndexDeletions):t;return{strings:i.templateStrings,values:o}}function Nn({inputTemplateStrings:e,inputValues:t,transformValue:n,assertValidString:r}){let i=[],a=[],o=[],s=[];return e.forEach((c,l)=>{let u=i.length-1,d=i[u],f=l-1,p=t[f],m=e.raw[l]??c;r&&r(c);let h=typeof d==`string`?n(d,c,p):void 0;if(!h){i.push(c),a.push(m);return}i[u]=[d,h.replacement].join(``),a[u]=[a[u],h.replacement].join(``),o.push(f);let g=h.getExtraValues,ee=g?g(p):[];ee.length&&g?(i[u]+=` `,a[u]+=` `,ee.forEach((e,t)=>{t&&(i.push(` `),a.push(` `))}),s.push(e=>{let t=e[f],n=g(t);return{index:f,values:n}}),i.push(c),a.push(m)):(i[u]+=c,a[u]+=m)}),{templateStrings:Object.assign([],i,{raw:a}),valuesTransform(e){let t=s.flatMap(t=>t(e));return{valueIndexDeletions:o,valueInsertions:t}}}}function Pn(...[e,t,n]){if(Cn(n))return{replacement:n.tagName,getExtraValues:void 0}}function Fn(e,t){return Nn({inputTemplateStrings:e,inputValues:t,transformValue:Pn})}function j(e,...t){let n=Mn(e,t,()=>Fn(e,t));return c(n.strings,...n.values)}var In={allowPolymorphicState:!1,errorHandler:void 0};function M(){return re()}function Ln(e,t){return t?Object.keys(t).filter(e=>{if(e===``)throw Error(`Got empty string for events key.`);return!0}).reduce((t,n)=>(t[n]=M()([e,n].join(`-`)),t),{}):{}}function Rn(e){return e?me(e,e=>e):{}}function zn(e,t){t in e||tn()(e,t)}function Bn(e,t,n){if(!(e in t))throw Error(`Property '${String(e)}' does not exist on '${n.toLowerCase()}'.`)}function Vn(e,t){let n=e;function r(n){t&&Bn(n,e,e.tagName)}function i(e,t){return r(t),n[t]}function a(t,n,r){if(e.instanceInputs!==s&&Object.hasOwn(e.instanceInputs,n))throw sn({propertyKey:n,propertyType:A.State,tagName:e.tagName});return o(t,n,r)}function o(i,a,o){r(a),t||zn(e,a);let s=n[a],c=e.observablePropertyListenerMap[a];if(s!==o&&oe(s)&&c&&s.removeListener(c),oe(o)){if(c)o.listen(!1,c);else{function t(){e.requestUpdate()}e.observablePropertyListenerMap[a]=t,o.listen(!1,t)}}else oe(s)&&delete e.observablePropertyListenerMap[a];return i[a]=o,n[a]=o,!0}let s=new Proxy({},{get:i,set:a,deleteProperty(e,t){return o(e,t,void 0),Reflect.deleteProperty(e,t)},ownKeys(e){return Reflect.ownKeys(e)},getOwnPropertyDescriptor(e,t){if(t in e)return{value:i(e,t),configurable:!0,enumerable:!0,writable:!0}},has(t,n){return Reflect.has(t,n)||Reflect.has(e,n)}});return s}function Hn(e,t){let n=[e,`-`].join(``);t.forEach(t=>{if(!t.startsWith(n))throw Error(`Invalid element string name '${t}' in '${e}': element string names must begin with the element's tag name.`)})}function Un(e,t,n){return n?v(n,n=>({key:n,value:[e,t,n].join(`-`)}),{useRequired:!0}):{}}function Wn(e,t){if(!t)return{};let n=[e,`-`].join(``);return v(t,t=>({key:t,value:t.startsWith(n)?t:[e,`slot`,t].join(`-`)}),{useRequired:!0})}function Gn({hostClassNames:e,cssVars:t,slotNamesMap:n}){return{hostClasses:me(e,(e,t)=>({name:o(t),selector:o(`:host(.${t})`)})),cssVars:t,slotNames:me(n,(e,t)=>o(t))}}function Kn({host:e,hostClassesInit:t,hostClassNames:n,state:r,inputs:i}){t&&C(t).forEach(a=>{let o=t[a],s=n[a];typeof o==`function`&&(o({state:r,inputs:i})?e.classList.add(s):e.classList.remove(s))})}function qn({element:e,eventsMap:t,cssVars:n,slotNamesMap:r,testIdsMap:i}){function a(t){C(t).forEach(n=>{let r=t[n];e.instanceState[n]=r})}return{cssVars:n,slotNames:r,testIds:i,dispatch(t){return e.dispatchEvent(t)},events:t,host:e,inputs:e.instanceInputs,state:e.instanceState,updateState:a}}function N(...e){return Re.isEmpty(e),e=>{let t=e;if(!S.isObject(t))throw TypeError(`Cannot define element with non-object init: ${String(t)}`);return Jn({...t,options:{...t.options}})}}function Jn(e){if(!S.isString(e.tagName))throw TypeError(`Missing valid tagName (expected a string).`);if(!S.isFunction(e.render))throw TypeError(`Failed to define element '${e.tagName}': render is not a function`);let t={...In,...e.options},n=Ln(e.tagName,e.events),r=Rn(e.hostClasses);e.hostClasses&&Hn(e.tagName,Object.keys(e.hostClasses)),e.cssVars&&Hn(e.tagName,Object.keys(e.cssVars));let i=e.cssVars?x(e.cssVars):{},a=Wn(e.tagName,e.slotNames),o=Un(e.tagName,`test-id`,e.testIds),c=typeof e.styles==`function`?e.styles(Gn({hostClassNames:r,cssVars:i,slotNamesMap:a})):e.styles||j``,u=e.render;function d(...[e]){return{_elementVirIsMinimalDefinitionWithInputs:!0,definition:p,inputs:e}}let p=class extends yn{static elementOptions=t;static tagName=e.tagName;static styles=c;_lastRenderError=void 0;_internalRenderCount=0;createRenderParams(){return qn({element:this,eventsMap:n,cssVars:i,slotNamesMap:a,testIdsMap:o})}static assign=d;static events=n;static render=u;static hostClasses=r;static cssVars=i;static init=e;static slotNames=a;static testIds=o;static get InstanceType(){throw Error(`'InstanceType' was called on ${e.tagName} as a value but it is only a type.`)}static get InputsType(){throw Error(`'InputsType' was called on ${e.tagName} as a value but it is only a type.`)}static get StateType(){throw Error(`'StateType' was called on ${e.tagName} as a value but it is only a type.`)}static get UpdateStateType(){throw Error(`'UpdateStateType' was called on ${e.tagName} as a value but it is only a type.`)}_initCalled=!1;_stateCalled=!1;_hasRendered=!1;_lastRenderedProps=void 0;runPreRenderCallbacks(t){if(!this._stateCalled&&e.state){this._stateCalled=!0;let n=e.state(t);if(n instanceof Promise)throw TypeError(`state cannot be asynchronous`);C(n).forEach(e=>{zn(this,e),this.instanceState[e]=n[e]})}if(!this._initCalled&&e.init&&(this._initCalled=!0,e.init(t)instanceof Promise))throw TypeError(`init cannot be asynchronous`)}render(){this._internalRenderCount++;try{this._hasRendered=!0;let t=this.createRenderParams();this.runPreRenderCallbacks(t);let n=u(t);if(n instanceof Promise)throw TypeError(`render cannot be asynchronous`);return Kn({host:t.host,hostClassesInit:e.hostClasses,hostClassNames:r,state:t.state,inputs:t.inputs}),this._lastRenderedProps={inputs:{...t.inputs},state:{...t.state}},this._lastRenderError=void 0,n}catch(n){let r=l(n,`Failed to render ${e.tagName}`);return console.error(r),this._lastRenderError=r,t.errorHandler?.(r),s(r)}}shouldUpdate(e){return this.isConnected&&super.shouldUpdate(e)}connectedCallback(){super.connectedCallback(),this._hasRendered&&(this.runPreRenderCallbacks(this.createRenderParams()),this.requestUpdate())}destroy(){Object.values(this.instanceState).forEach(e=>{S.hasKey(e,`destroy`)&&S.isFunction(e.destroy)&&e.destroy()}),this._initCalled=!1,this._stateCalled=!1}disconnectedCallback(){super.disconnectedCallback();try{if(e.cleanup&&this._hasRendered){let t=this.createRenderParams();if(e.cleanup(t)instanceof Promise)throw TypeError(`cleanup in '${e.tagName}' cannot be asynchronous`)}}finally{this.destroy()}}definition={};assignInputs(e){pn(this,e)}observablePropertyListenerMap={};instanceInputs=Vn(this,!1);instanceState=Vn(this,!t.allowPolymorphicState);constructor(){super(),this.definition=p}};return Object.defineProperties(p,{name:{value:pe(e.tagName,{firstLetterCase:f.Upper}),writable:!0}}),globalThis.window&&(globalThis.window.customElements.get(e.tagName)?console.warn(`Tried to define custom element '${e.tagName}' but it is already defined.`):globalThis.window.customElements.define(e.tagName,p)),p}var Yn=class extends Ot{isResolved(){return!(this.value instanceof Promise)&&!(this.value instanceof Error)}isSettled(){return!(this.value instanceof Promise)}isWaiting(){return this.value instanceof Promise}isError(){return this.value instanceof Error}isNotError(){return!(this.value instanceof Error)}};function Xn(e){return new Yn(e)}y(class extends Je{element;lastKey;constructor(e){super(e),this.element=w.instanceOf(Ie(e,`mutate`),HTMLElement)}render(e){return e({directive:this,element:this.element}),_}});function Zn(e,t){return y(class extends Je{element;constructor(t){super(t),this.element=w.instanceOf(Ie(t,e),HTMLElement)}render(...e){return t({params:e,directive:this,element:this.element}),_}})}var Qn=Zn(`attributes`,({element:e,params:[t],directive:n})=>{if(!t)return;let r=Ee(n,`allAttributesApplied`,()=>new Set);C(t).forEach(e=>{if(e.toLowerCase()!==e)throw Error(`Cannot assign attribute name with uppercase letters: ${e}`);r.add(e)}),r.forEach(n=>{let r=t[n];r==null||r===!1||r===E?e.removeAttribute(n):r===``||r===!0?e.setAttribute(n,``):e.setAttribute(n,String(r))})});function P(e,t){return $n(e,t)}var $n=y(class extends Oe{element;lastListenerMetaData;isPartDisconnected=!1;constructor(e){super(e),this.element=Ie(e,`listen`)}resetListener(e){this.removeCurrentListener(),this.lastListenerMetaData=e,this.isConnected&&this.addCurrentListener()}addCurrentListener(){this.lastListenerMetaData&&this.element.addEventListener(this.lastListenerMetaData.eventType,this.lastListenerMetaData.listener)}removeCurrentListener(){this.lastListenerMetaData&&this.element.removeEventListener(this.lastListenerMetaData.eventType,this.lastListenerMetaData.listener)}isMidDispatchDisconnect(e){return!this.element.isConnected&&e.composedPath().some(e=>e instanceof Node&&e.isConnected)}createListenerMetaData(e,t){return{eventType:e,callback:t,listener:e=>{if(!this.isPartDisconnected||this.isMidDispatchDisconnect(e))return this.lastListenerMetaData?.callback(e)}}}render(e,t){let n=typeof e==`string`?e:e.type;if(typeof n!=`string`)throw TypeError(`Cannot listen to an event with a name that is not a string. Given event name: '${String(n)}'`);return this.lastListenerMetaData&&this.lastListenerMetaData.eventType===n?this.lastListenerMetaData.callback=t:this.resetListener(this.createListenerMetaData(n,t)),_}disconnected(){this.isPartDisconnected=!0}reconnected(){this.isPartDisconnected=!1,this.addCurrentListener()}});function er(e){let{assertInputs:t,transformInputs:n}={assertInputs:e?.assertInputs??(()=>{}),transformInputs:e?.transformInputs??(e=>e)};return(...e)=>r=>{t(r);let i=n(r);if(i.tagName!==r.tagName)throw Error(`transformInputs cannot change tagName: '${r.tagName}' was transformed into '${i.tagName}'.`);return N(...e)(i)}}function tr(e,t){return t?nr(e,t):nr(void 0,e)}var nr=y(class extends Je{element;constructor(e){super(e),this.element=Ie(e,`assign`)}render(e,t){return pn(this.element,t),_}}),rr=new WeakMap;function ir(e){return Ke(rr,e,()=>e.slice(0,-1).map((t,n)=>{let r=e[n+1];return!!t&&!!r&&cr({lastNewString:t,currentTemplateString:r}).shouldHaveTagNameHere}))}function ar(e,t){let n=ir(e);return n.some((e,n)=>e&&S.isString(t[n]))?t.map((e,t)=>!n[t]||!S.isString(e)?e:{tagName:e,tagInterpolationKey:Ee(wn,e,()=>({tagName:e}))}):t}var or=/^[\s>/]/,sr=/^\s*>/;function cr({lastNewString:e,currentTemplateString:t}){let n=e.trimEnd(),r=n.endsWith(`<`)&&or.test(t),i=n.endsWith(`</`)&&sr.test(t);return{isOpeningTag:r,shouldHaveTagNameHere:r||i}}function lr(...[e,t,n]){let r=Sn(n)?n.definition:n,{isOpeningTag:i,shouldHaveTagNameHere:a}=cr({lastNewString:e,currentTemplateString:t}),o=Cn(r);if(o&&a&&r.tagInterpolationKey)return{replacement:r.tagName,getExtraValues:void 0};if(a&&!o)throw console.error({lastNewString:e,currentTemplateString:t,currentValue:r}),Error(`Got interpolated tag name but found no tag name on the given value: '${r?.tagName||r?.prototype?.constructor?.name||r?.constructor?.name}'`);if(a&&o)return{replacement:r.tagName,getExtraValues(e){let t=Sn(e)?e.inputs:void 0;return[i&&t?tr(t):void 0].filter(S.isTruthy)}}}function ur(e){return Nn({inputTemplateStrings:e.strings,inputValues:e.values,transformValue:lr})}function F(e,...t){let n=ar(e,t),r=Mn(e,n,()=>ur({strings:e,values:n}));return i(r.strings,...r.values)}var dr={Thin:100,ExtraLight:200,Light:300,Normal:400,Medium:500,SemiBold:600,Bold:700,ExtraBold:800,Heavy:900};me(dr,e=>e),Object.fromEntries(Object.entries(dr).map(([e,t])=>[t,e]));var I;(function(e){e.SmallBodyText=`small-body`,e.BodyText=`body`,e.NonBodyText=`non-body`,e.Header=`header`,e.Placeholder=`placeholder`,e.Decoration=`decoration`,e.Invisible=`invisible`})(I||={}),I.SmallBodyText,I.BodyText,I.NonBodyText,I.Header,I.Placeholder,I.Decoration,I.Invisible,I.SmallBodyText,I.BodyText,I.NonBodyText,I.Header,I.Placeholder,I.Decoration,I.Invisible;var fr=[{min:90,name:I.SmallBodyText,description:`Perfect for all sizes of text, even small body text.`,apcaName:`small body text only`,apcaDescription:`Preferred level for fluent text and columns of body text with a font no smaller than 18px/weight 300 or 14px/weight 400 (normal), or non-body text with a font no smaller than 12px. Also a recommended minimum for extremely thin fonts with a minimum of 24px at weight 200. Lc 90 is a suggested maximum for very large and bold fonts (greater than 36px bold), and large areas of color.`},{min:75,name:I.BodyText,description:`Good for regular body text and anything larger.`,apcaName:`body text okay`,apcaDescription:`The minimum level for columns of body text with a font no smaller than 24px/300 weight, 18px/400, 16px/500 and 14px/700. This level may be used with non-body text with a font no smaller than 15px/400. Also, Lc 75 should be considered a minimum for larger for any larger text where readability is important.`},{min:60,name:I.NonBodyText,description:`Good for legible non-body text and anything larger.`,apcaName:`fluent text only`,apcaDescription:`The minimum level recommended for content text that is not body, column, or block text. In other words, text you want people to read. The minimums: no smaller than 48px/200, 36px/300, 24px normal weight (400), 21px/500, 18px/600, 16px/700 (bold). These values based on the reference font Helvetica. To use these sizes as body text, add Lc 15 to the minimum contrast.`},{min:45,name:I.Header,description:`Okay for large or headline text.`,apcaName:`large & sub-fluent text`,apcaDescription:`The minimum for larger, heavier text (36px normal weight or 24px bold) such as headlines, and large text that should be fluently readable but is not body text. This is also the minimum for pictograms with fine details, or smaller outline icons, , no less than 4px in its smallest dimension.`},{min:30,name:I.Placeholder,description:`Okay for disabled or placeholder text, copyright lines, icons, or non-text elements.`,apcaName:`spot & non text only`,apcaDescription:`The absolute minimum for any text not listed above, which means non-content text considered as "spot readable". This includes placeholder text and disabled element text, and some non-content like a copyright bug. This is also the minimum for large/solid semantic & understandable non-text elements such as "mostly solid" icons or pictograms, no less than 10px in its smallest dimension.`},{min:15,name:I.Decoration,description:`Only okay for decorations like graphics, borders, dividers, etc. Do not use for any text.`,apcaName:`no text usage`,apcaDescription:`The absolute minimum for any non-text that needs to be discernible and differentiable, but does not apply to semantic non-text such as icons, and is no less than 15px in its smallest dimension. This may include dividers, and in some cases large buttons or thick focus visible outlines, but does not include fine details which have a higher minimum. Designers should treat anything below this level as invisible, as it will not be visible for many users. This minimum level should be avoided for any items important to the use, understanding, or interaction of the site.`},{min:0,name:I.Invisible,description:`Effectively invisible for users.`,apcaName:`invisible`,apcaDescription:`This should be treated as invisible.`}];v(fr,e=>({key:e.min,value:e})),v(fr,e=>({key:e.name,value:e}));var pr=x({"vira-monospace":`monospace`,"vira-font-weight-normal":`normal`,"vira-font-weight-medium":`500`,"vira-font-weight-bold":`600`}),mr=`6px`,L=x({"vira-form-border-color":T.colors[`vira-grey-foreground-decoration`].foreground.value,"vira-form-placeholder-color":T.colors[`vira-grey-foreground-placeholder`].foreground.value,"vira-form-background-color":T.colors[b].background.value,"vira-form-foreground-color":T.colors[b].foreground.value,"vira-form-modal-backdrop-color":`rgba(0, 0, 0, 0.35)`,"vira-form-secondary-body-foreground":T.colors[`vira-grey-foreground-header`].foreground.value,"vira-form-text-selection-color":T.colors[`vira-brand-behind-bg-decoration`].background.value,"vira-form-selection-hover-color":T.colors[`vira-brand-behind-bg-invisible`].background.value,"vira-form-selection-active-color":T.colors[`vira-brand-behind-bg-decoration`].background.value,"vira-form-error-color":T.colors[`vira-red-behind-bg-non-body`].background.value,"vira-form-error-hover-color":T.colors[`vira-red-behind-bg-header`].background.value,"vira-form-error-active-color":T.colors[`vira-red-behind-bg-body`].background.value,"vira-form-warning-color":T.colors[`vira-yellow-behind-bg-non-body`].background.value,"vira-form-warning-hover-color":T.colors[`vira-yellow-behind-bg-header`].background.value,"vira-form-warning-active-color":T.colors[`vira-yellow-behind-bg-body`].background.value,"vira-form-positive-color":T.colors[`vira-green-behind-bg-non-body`].background.value,"vira-form-positive-hover-color":T.colors[`vira-green-behind-bg-header`].background.value,"vira-form-positive-active-color":T.colors[`vira-green-behind-bg-body`].background.value,"vira-form-success-color":T.colors[`vira-green-behind-bg-non-body`].background.value,"vira-form-label-font-weight":pr[`vira-font-weight-bold`].value,"vira-form-small-text-size":`12px`,"vira-form-medium-text-size":`14px`,"vira-form-large-text-size":`16px`,"vira-form-radius":mr,"vira-form-wrapper-radius":`12px`,"vira-form-focus-outline-color":T.colors[`vira-brand-foreground-header`].foreground.value,"vira-form-focus-outline-border-radius":j`calc(var(--vira-form-radius, ${o(mr)}) + 2px)`,"vira-form-plain-color":we[`vira-grey-100`].value,"vira-form-plain-hover-color":T.colors[`vira-grey-foreground-invisible`].foreground.value,"vira-form-plain-active-color":T.colors[`vira-grey-foreground-decoration`].foreground.value,"vira-form-accent-primary-color":T.colors[`vira-brand-behind-bg-non-body`].background.value,"vira-form-accent-primary-hover-color":T.colors[`vira-brand-behind-bg-header`].background.value,"vira-form-accent-primary-active-color":T.colors[`vira-brand-behind-bg-body`].background.value,"vira-form-danger-color":T.colors[`vira-red-behind-bg-non-body`].background.value,"vira-form-danger-hover-color":T.colors[`vira-red-behind-bg-header`].background.value,"vira-form-danger-active-color":T.colors[`vira-red-behind-bg-body`].background.value,"vira-form-filled-background-color":T.colors[`vira-grey-foreground-invisible`].foreground.value,"vira-form-filled-active-background-color":T.colors[`vira-grey-foreground-decoration`].foreground.value}),hr=`vira-`,gr=er({assertInputs(e){if(!e.tagName.startsWith(`vira-`))throw Error(`Tag name should start with '${hr}' but got '${e.tagName}'`)}}),_r=j`
    ${j`
    padding: 0;
    margin: 0;
`};
    background: none;
    border: none;
    font: inherit;
    line-height: inherit;
    color: inherit;
    text-transform: inherit;
    text-decoration: inherit;
    -webkit-tap-highlight-color: transparent;
`,vr=`
<svg
  class="lucide lucide-list"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 5h.01" />
  <path d="M3 12h.01" />
  <path d="M3 19h.01" />
  <path d="M8 5h13" />
  <path d="M8 12h13" />
  <path d="M8 19h13" />
</svg>
`,yr=`
<svg
  class="lucide lucide-loader"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2v4" />
  <path d="m16.2 7.8 2.9-2.9" />
  <path d="M18 12h4" />
  <path d="m16.2 16.2 2.9 2.9" />
  <path d="M12 18v4" />
  <path d="m4.9 19.1 2.9-2.9" />
  <path d="M2 12h4" />
  <path d="m4.9 4.9 2.9 2.9" />
</svg>
`,br=`
<svg
  class="lucide lucide-maximize"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 3H5a2 2 0 0 0-2 2v3" />
  <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
  <path d="M3 16v3a2 2 0 0 0 2 2h3" />
  <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
</svg>
`,xr=`
<svg
  class="lucide lucide-minimize"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 3v3a2 2 0 0 1-2 2H3" />
  <path d="M21 8h-3a2 2 0 0 1-2-2V3" />
  <path d="M3 16h3a2 2 0 0 1 2 2v3" />
  <path d="M16 21v-3a2 2 0 0 1 2-2h3" />
</svg>
`,Sr=`
<svg
  class="lucide lucide-speech"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8.8 20v-4.1l1.9.2a2.3 2.3 0 0 0 2.164-2.1V8.3A5.37 5.37 0 0 0 2 8.25c0 2.8.656 3.054 1 4.55a5.77 5.77 0 0 1 .029 2.758L2 20" />
  <path d="M19.8 17.8a7.5 7.5 0 0 0 .003-10.603" />
  <path d="M17 15a3.5 3.5 0 0 0-.025-4.975" />
</svg>
`,Cr=x({"vira-icon-stroke-color":`currentColor`,"vira-icon-fill-color":`none`,"vira-icon-stroke-width":`1.5px`});function wr({svgString:e,attributeName:t,value:n}){let r=t.replace(/[.*+?^${}()|[\]\\]/g,String.raw`\$&`),i=new RegExp(String.raw`(\s)${r}="[^"]*"`);return i.test(e)?e.replace(i,`$1${t}="${n}"`):e.replace(/<svg\b/,`<svg ${t}="${n}"`)}function Tr(e,t){return Object.entries(t).reduce((e,[t,n])=>wr({svgString:e,attributeName:t,value:n}),e)}function R({name:e,svg:t}){return{name:e,svgTemplate:F`
            ${an(Tr(t,{fill:String(Cr[`vira-icon-fill-color`].value),stroke:String(Cr[`vira-icon-stroke-color`].value),"stroke-width":String(Cr[`vira-icon-stroke-width`].value),width:`16`,height:`16`}))}
        `}}function Er(e,t){return{...e,size:t}}function z(e){return S.isString(e)?o(e):e.value}function Dr({elementBorderSize:e=`1px`,outlineGap:t=`2px`,outlineWidth:n=`2px`,noNesting:r,outlineColor:i=L[`vira-form-focus-outline-color`],borderRadius:a=L[`vira-form-focus-outline-border-radius`],renderInside:o}={}){let s=j`calc(${z(t)})`,c=j`calc(${z(n)} + ${z(t)} + ${z(e)})`,l=o?j`
              content: '';
              top: ${s};
              left: ${s};
              position: absolute;
              width: calc(100% - calc(${s} * 2));
              height: calc(100% - calc(${s} * 2));
              box-sizing: border-box;
              pointer-events: none;
              border: ${z(n)} solid ${z(i)};
              border-radius: ${z(a)};
              z-index: 100;
          `:j`
              content: '';
              top: calc(${c} * -1);
              left: calc(${c} * -1);
              position: absolute;
              width: calc(100% + calc(${c} * 2));
              height: calc(100% + calc(${c} * 2));
              box-sizing: border-box;
              pointer-events: none;
              border: ${z(n)} solid ${z(i)};
              border-radius: ${z(a)};
              z-index: 100;
          `;return r?l:j`
        outline: none;

        &:focus {
            outline: none;
        }

        &:focus:focus-visible:not(:active):not([disabled])::after {
            ${l}
        }
    `}var Or=[`highest-contrast`,`lowest-contrast`,...ae(I).sort((e,t)=>Number(t.includes(`-`))-Number(e.includes(`-`)))],kr=Me(te(Object.keys(T.colors),e=>e.split(`-`)[1],e=>e!=="default")).filter(S.isTruthy),B=v(kr,e=>({key:e,value:e}),{useRequired:!0}),Ar=C(T.colors),jr=He(B,e=>{let t=Me(te(Ar,t=>Or.reduce((e,t)=>h({value:e,suffix:`-${t}`}),m({value:t,prefix:`vira-${e}-`})),(t,n)=>n.startsWith(`vira-${e}-`)));return v(t,t=>({key:t,value:v(Or,n=>{let r=`vira-${e}-${t}-${n}`;if(S.hasKey(T.colors,r))return{key:n,value:T.colors[r]}})}))}),V;(function(e){e.Info=`info`,e.Plain=`plain`,e.Neutral=`neutral`,e.Danger=`danger`,e.Warning=`warning`,e.Positive=`positive`,e.Brand=`brand`,e.Special=`special`,e.Custom=`custom`})(V||={}),V.Info,V.Plain,V.Neutral,V.Danger,V.Warning,V.Positive,V.Brand,V.Special;var H={[V.Info]:B.blue,[V.Danger]:B.red,[V.Warning]:B.yellow,[V.Positive]:B.green,[V.Brand]:B.brand,[V.Special]:B.purple},Mr=e(B).filter(t=>!S.hasValue(e(H),t)),U;(function(e){e.Large=`large`,e.Medium=`medium`,e.Small=`small`,e.None=`none`})(U||={});var Nr=[U.Small,U.Medium,U.Large],W;(function(e){e.Standard=`standard`,e.Subtle=`subtle`,e.None=`none`})(W||={});var Pr=[W.Standard,W.Subtle],Fr={[U.Large]:36,[U.Medium]:28,[U.Small]:20},Ir=x({"vira-extended-animation-duration":`1.2s`,"vira-pretty-animation-duration":`300ms`,"vira-interaction-animation-duration":`84ms`}),Lr=j`
    /* iOS Safari */
    -webkit-touch-callout: none;
    /* Safari */
    -webkit-user-select: none;
    /* Non-prefixed version, currently supported by Chrome, Edge, Opera and Firefox */
    user-select: none;
`,G=gr()({tagName:`vira-icon`,hostClasses:{"vira-icon-fit-container"({inputs:e}){return!!e.fitContainer||!!e.icon?.size}},styles({hostClasses:e}){return j`
            :host {
                display: inline-flex;
                justify-content: center;
                align-items: center;
                flex-shrink: 0;
            }

            svg {
                /*
                svg is set to inline by default which causes weird padding under the image.
                See: https://stackoverflow.com/a/34952703
            */
                display: block;
            }

            svg * {
                vector-effect: non-scaling-stroke;
            }

            ${e[`vira-icon-fit-container`].selector} {
                > *,
                svg {
                    height: 100%;
                    width: 100%;
                }
            }
        `},render({inputs:e,host:t}){if(e.icon)e.icon.size&&(t.style.width=d(e.icon.size),t.style.height=d(e.icon.size));else return``;return e.icon.svgTemplate}}),Rr={value:j`transparent`};function zr(e){let t=jr[e][`behind-bg`],n=jr[e].foreground,r=jr[e][`on-self`];return{[W.Standard]:{idle:{backgroundColor:t[I.NonBodyText].background,textColor:t[I.NonBodyText].foreground,borderColor:t[I.BodyText].background},hover:{backgroundColor:t[I.Header].background,textColor:t[I.Header].foreground,borderColor:t[I.BodyText].background},active:{backgroundColor:t[I.BodyText].background,textColor:t[I.BodyText].foreground,borderColor:t[I.BodyText].background}},[W.Subtle]:{idle:{backgroundColor:Rr,textColor:n[I.NonBodyText].foreground,borderColor:Rr},hover:{backgroundColor:r[I.BodyText].background,textColor:r[I.BodyText].foreground,borderColor:r[I.BodyText].foreground},active:{backgroundColor:r[I.NonBodyText].background,textColor:r[I.NonBodyText].foreground,borderColor:r[I.NonBodyText].foreground}}}}var Br={[W.Standard]:{idle:{backgroundColor:T.colors[b].foreground,textColor:T.colors[b].background,borderColor:T.colors[b].foreground},hover:{backgroundColor:T.colors[`vira-grey-behind-bg-non-body`].background,textColor:T.colors[`vira-grey-behind-bg-non-body`].foreground,borderColor:T.colors[b].foreground},active:{backgroundColor:T.colors[`vira-grey-behind-bg-body`].background,textColor:T.colors[`vira-grey-behind-bg-body`].foreground,borderColor:T.colors[b].foreground}},[W.Subtle]:{idle:{backgroundColor:Rr,textColor:T.colors[b].foreground,borderColor:Rr},hover:{backgroundColor:T.colors[`vira-grey-on-self-body`].background,textColor:T.colors[`vira-grey-on-self-body`].foreground,borderColor:T.colors[`vira-grey-on-self-body`].foreground},active:{backgroundColor:T.colors[`vira-grey-on-self-non-body`].background,textColor:T.colors[`vira-grey-on-self-non-body`].foreground,borderColor:T.colors[`vira-grey-on-self-non-body`].foreground}}},Vr={[W.Standard]:{idle:{backgroundColor:T.colors[b].background,textColor:T.colors[b].foreground,borderColor:L[`vira-form-border-color`]},hover:{backgroundColor:T.colors[`vira-grey-behind-fg-small-body`].background,textColor:T.colors[`vira-grey-behind-fg-small-body`].foreground,borderColor:L[`vira-form-border-color`]},active:{backgroundColor:T.colors[`vira-grey-behind-fg-body`].background,textColor:T.colors[`vira-grey-behind-fg-body`].foreground,borderColor:L[`vira-form-border-color`]}},[W.Subtle]:zr(B.grey)[W.Subtle]},K=gr()({tagName:`vira-button`,hostClasses:{"vira-button-size-large"({inputs:e}){return e.buttonSize===U.Large},"vira-button-size-medium"({inputs:e}){return!e.buttonSize||e.buttonSize===U.Medium},"vira-button-size-small"({inputs:e}){return e.buttonSize===U.Small},"vira-button-emphasis-standard"({inputs:e}){return!e.buttonEmphasis||e.buttonEmphasis===W.Standard},"vira-button-emphasis-subtle"({inputs:e}){return e.buttonEmphasis===W.Subtle},...v(C(H),e=>{let t=H[e];return{key:`vira-button-color-${t}`,value({inputs:n}){return n.color===e||n.color===t}}},{useRequired:!0}),"vira-button-color-plain"({inputs:e}){return!e.color||e.color===V.Plain},"vira-button-color-neutral"({inputs:e}){return e.color===V.Neutral},...v(Mr,e=>({key:`vira-button-color-${e}`,value({inputs:t}){return t.color===e}}),{useRequired:!0}),"vira-button-disabled"({inputs:e}){return!!e.isDisabled},"vira-button-icon-only"({inputs:e}){return!e.text&&(!!e.icon||!!e.rightSideIcon)}},cssVars:{"vira-button-text-color":`transparent`,"vira-button-background-color":`transparent`,"vira-button-border-color":`transparent`,"vira-button-hover-text-color":`transparent`,"vira-button-hover-background-color":`transparent`,"vira-button-hover-border-color":`transparent`,"vira-button-active-text-color":`transparent`,"vira-button-active-background-color":`transparent`,"vira-button-active-border-color":`transparent`,"vira-button-disabled-text-color":T.colors[`vira-grey-behind-bg-decoration`].foreground.value,"vira-button-disabled-background-color":T.colors[`vira-grey-behind-bg-decoration`].background.value,"vira-button-disabled-border-color":T.colors[`vira-grey-behind-bg-decoration`].background.value,"vira-button-border-width":`1px`,"vira-button-border-radius":L[`vira-form-radius`].value},styles({hostClasses:e,cssVars:t}){function n({variantSelector:e,emphasisSelector:n,colors:r}){return j`
                ${e}${n} {
                    ${t[`vira-button-background-color`].name}: ${r.idle.backgroundColor.value};
                    ${t[`vira-button-text-color`].name}: ${r.idle.textColor.value};
                    ${t[`vira-button-border-color`].name}: ${r.idle.borderColor.value};

                    ${t[`vira-button-hover-background-color`].name}: ${r.hover.backgroundColor.value};
                    ${t[`vira-button-hover-text-color`].name}: ${r.hover.textColor.value};
                    ${t[`vira-button-hover-border-color`].name}: ${r.hover.borderColor.value};

                    ${t[`vira-button-active-background-color`].name}: ${r.active.backgroundColor.value};
                    ${t[`vira-button-active-text-color`].name}: ${r.active.textColor.value};
                    ${t[`vira-button-active-border-color`].name}: ${r.active.borderColor.value};
                }
            `}function r(){let t=Pr.flatMap(t=>{let r=e[`vira-button-emphasis-${t}`].selector,i=C(H).map(i=>{let a=H[i],o=zr(a)[t],s=e[`vira-button-color-${a}`].selector;return n({variantSelector:s,emphasisSelector:r,colors:o})}),a=n({variantSelector:e[`vira-button-color-plain`].selector,emphasisSelector:r,colors:Br[t]}),o=n({variantSelector:e[`vira-button-color-neutral`].selector,emphasisSelector:r,colors:Vr[t]}),s=Mr.map(i=>{let a=zr(i)[t],o=e[`vira-button-color-${i}`].selector;return n({variantSelector:o,emphasisSelector:r,colors:a})});return[...i,a,o,...s]});return o(t.join(`
`))}function i(){let t=Nr.map(t=>j`
                    ${e[`vira-button-size-${t}`].selector} {
                        font-size: ${L[`vira-form-${t}-text-size`].value};

                        button {
                            min-height: ${Fr[t]}px;
                            padding: 2px
                                ${L[`vira-form-${t}-text-size`].value};
                        }

                        &${e[`vira-button-icon-only`].selector} {
                            min-width: ${Fr[t]}px;
                        }
                    }
                `);return o(t.join(`
`))}return j`
            :host {
                cursor: pointer;
                display: inline-flex;
                position: relative;
                vertical-align: middle;
                align-items: center;
                box-sizing: border-box;
                ${Lr};
                ${L[`vira-form-focus-outline-color`].name}: ${L[`vira-form-accent-primary-hover-color`].value}
            }

            ${i()}
            ${r()}

            button {
                ${_r};
                flex-shrink: 0;
                position: relative;
                cursor: pointer;

                width: 100%;
                height: 100%;

                border-width: ${t[`vira-button-border-width`].value};
                border-style: solid;
                border-color: ${t[`vira-button-border-color`].value};

                box-sizing: border-box;
                display: inline-flex;
                justify-content: center;
                align-items: center;

                border-radius: ${t[`vira-button-border-radius`].value};

                background-color: ${t[`vira-button-background-color`].value};
                color: ${t[`vira-button-text-color`].value};

                ${Dr({elementBorderSize:t[`vira-button-border-width`]})}
            }

            :host(:hover) button,
            & button:hover {
                background-color: ${t[`vira-button-hover-background-color`].value};
                color: ${t[`vira-button-hover-text-color`].value};
                border-color: ${t[`vira-button-hover-border-color`].value};
            }

            :host(:active) button,
            & button:active {
                background-color: ${t[`vira-button-active-background-color`].value};
                color: ${t[`vira-button-active-text-color`].value};
                border-color: ${t[`vira-button-active-border-color`].value};
            }

            .empty-text {
                width: 0;
            }

            button ${G} + .text-template,
            button .text-template + ${G} {
                margin-left: 8px;
            }

            ${G} {
                height: 0;
                display: flex;
                align-items: center;
            }

            ${e[`vira-button-disabled`].selector} {
                cursor: not-allowed;

                & button {
                    pointer-events: none;
                    color: ${t[`vira-button-disabled-text-color`].value};
                    background-color: ${t[`vira-button-disabled-background-color`].value};
                    border-color: ${t[`vira-button-disabled-border-color`].value};
                }

                &${e[`vira-button-emphasis-subtle`].selector} button {
                    color: ${T.colors[`vira-grey-foreground-decoration`].foreground.value};
                    background-color: transparent;
                    border-color: transparent;
                }
            }

            ${e[`vira-button-icon-only`].selector} {
                button {
                    padding: 0;
                }
            }
        `},render({inputs:e}){let t=e.text?F`
                  <span class="text-template">${e.text}</span>
              `:F`
                  <span class="empty-text">&nbsp;</span>
              `,n=[e.icon?F`
                      <${G.assign({icon:e.icon})}></${G}>
                  `:E,t,e.rightSideIcon?F`
                      <${G.assign({icon:e.rightSideIcon})}></${G}>
                  `:E];return F`
            <button ?disabled=${e.isDisabled}>${n}</button>
        `}});function Hr({name:e,svgTemplate:t}){return{name:e,svgTemplate:t}}var Ur=R({name:`Loader`,svg:yr}),Wr=Hr({name:`LoaderAnimated24Icon`,svgTemplate:F`
        <style>
            ${j`
    @keyframes loader-animated-spin {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }

    svg {
        width: 24px;
        height: 24px;
        animation: ${Ir[`vira-extended-animation-duration`].value} linear
            loader-animated-spin infinite;
    }
`}
        </style>
        ${Ur.svgTemplate}
    `}),Gr=R({name:`List`,svg:vr}),Kr=R({name:`Maximize`,svg:br}),qr=R({name:`Minimize`,svg:xr}),Jr=R({name:`Speech`,svg:Sr}),Yr=gr()({tagName:`vira-link`,state(){return{cleanupListeners:void 0}},hostClasses:{"vira-link-link-styles"({inputs:e}){return!e.disableLinkStyles}},styles({hostClasses:e}){return j`
            :host {
                display: inline;
                text-decoration: underline;
            }

            a,
            a:visited,
            a:active,
            a:link,
            a:hover {
                color: inherit;
                text-decoration: inherit;
                white-space: inherit;
            }

            ${e[`vira-link-link-styles`].selector} {
                &:hover a,
                & a:hover {
                    color: ${T.colors[`vira-blue-foreground-non-body`].foreground.value};
                }

                &:active a,
                & a:active {
                    color: ${T.colors[`vira-blue-foreground-body`].foreground.value};
                }
            }
        `},init({state:e,updateState:t,host:n}){e.cleanupListeners?.();let r=!1,i=[se(n,`click`,e=>{if(r)return;let t=w.instanceOf(n.shadowRoot.querySelector(`a`),HTMLAnchorElement);e.composedPath().includes(t)||(e.preventDefault(),e.stopPropagation(),r=!0,t.dispatchEvent(new MouseEvent(e.type,e)),r=!1)})];t({cleanupListeners(){i.forEach(e=>e())}})},cleanup({state:e,updateState:t}){e.cleanupListeners?.(),t({cleanupListeners:void 0})},render({inputs:e}){function t(t){e.route&&e.route.router.setRouteOnDirectNavigation(e.route.route,t)&&e.route.scrollToTop&&window.scrollTo({left:0,top:0,behavior:`instant`})}return e.link?.newTab?F`
                <a
                    href=${e.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    ${Qn(e.attributePassthrough?.a)}
                    style=${nn(e.stylePassthrough?.a)}
                >
                    <slot></slot>
                </a>
            `:F`
                <a
                    href=${e.link?e.link.url:e.route.router.createRouteUrl(e.route.route).url}
                    rel="noopener noreferrer"
                    ${Qn(e.attributePassthrough?.a)}
                    style=${nn(e.stylePassthrough?.a)}
                    ${P(`click`,t)}
                >
                    <slot></slot>
                </a>
            `}}),Xr=66743e-15,Zr=9.80665,Qr=`⁰¹²³⁴⁵⁶⁷⁸⁹`;function q(e,t=3){if(!e||Math.abs(e)>=.001)return e.toLocaleString(`en-US`,{maximumSignificantDigits:t});let n=Math.floor(Math.log10(Math.abs(e))),r=[n<0?`⁻`:``,...String(Math.abs(n)).split(``).map(e=>Qr[Number(e)])].join(``);return`${(e/10**n).toLocaleString(`en-US`,{maximumSignificantDigits:2})} × 10${r}`}function $r(e){if(e<2){let t=Math.round(e*24*60);return`${Math.floor(t/60)} h ${t%60} m`}return e<730?`${q(e)} days`:`${q(e/365.25)} years`}function ei(e){if(!e.rotation)return;let t=ht(e.rotation.poleRightAscensionDegrees),n=ht(e.rotation.poleDeclinationDegrees),r=it(new ft(Math.cos(n)*Math.cos(t),Math.cos(n)*Math.sin(t),Math.sin(n))).multiplyScalar(Math.sign(e.rotation.primeMeridianDegreesPerDay)),i=ht(e.orbit?.inclinationDegrees??0),a=ht(e.orbit?.longitudeOfAscendingNodeDegrees??0),o=new ft(Math.sin(i)*Math.sin(a),-Math.sin(i)*Math.cos(a),Math.cos(i));return pt(r.angleTo(o))}function ti({summary:e,details:t}){let n=e.radiusKm*1e3,r=Xr*t.massKg,i=e.id===yt.Moon,a=i?mt:ei(e),o=e.orbit?.periodDays??(i?27.321661:void 0),s=e.orbit?.semiMajorAxisKm??(i?384399:void 0),c=e.orbit?.eccentricity??(i?.0549:void 0),l=Math.sqrt(2*r/n),u=t.massKg/lt;return[{label:`Discovered`,value:t.discovery?String(t.discovery.year):`Prehistoric`},{label:`Discovered by`,value:t.discovery?.discoverer||`–`},{label:`Diameter`,value:`${Math.round(e.radiusKm*2).toLocaleString(`en-US`)} km`},{label:`Mass`,value:`${q(u)} ${u===1?`Earth`:`Earths`}`},{label:`Density`,value:`${q(t.massKg/(4/3*Math.PI*n**3)/1e3)} g/cm³`},{label:`Surface gravity`,value:`${q(r/n**2/Zr)} g`},{label:`Escape velocity`,value:l<1e3?`${q(l)} m/s`:`${q(l/1e3)} km/s`},{label:`Day length`,value:e.rotation?[$r(360/Math.abs(e.rotation.primeMeridianDegreesPerDay)),a!=null&&a>90?` (backward)`:``].join(``):`–`},{label:`Axial tilt`,value:a==null?`–`:`${a.toLocaleString(`en-US`,{maximumFractionDigits:1})}°`},{label:`Orbital period`,value:o==null?`–`:$r(o)},{label:`Mean distance`,value:s==null||!e.parentId?`–`:e.parentId===yt.Sun?`${q(s/ut)} AU from the Sun`:`${q(s)} km from ${dt[e.parentId].name}`},{label:`Orbital eccentricity`,value:c==null?`–`:c.toLocaleString(`en-US`,{maximumFractionDigits:3})},{label:`Atmosphere`,value:t.atmosphereGases?.map(e=>`${e.gas} ${q(e.percent)}%`).join(`, `)||`–`},{label:`Surface pressure`,value:t.surfacePressureBar==null?`–`:`${q(t.surfacePressureBar)} bar`},{label:`Mean temperature`,value:`${Math.round(t.meanTemperatureKelvin-273.15).toLocaleString(`en-US`)} °C`},...e.knownMoonCount==null?[]:[{label:`Known moons`,value:String(e.knownMoonCount)}]]}var J={output:void 0,source:void 0,pressCount:0};function ni(){let e=new AudioContext,t=e.createGain();return t.gain.value=1.4,t.connect(e.destination),{context:e,volume:t}}async function ri(e){J.output??=ni();let{context:t,volume:n}=J.output;t.resume(),J.source?.stop(),J.source=void 0,J.pressCount++;let r=J.pressCount,i=await fetch(e),a=await t.decodeAudioData(await i.arrayBuffer());if(J.pressCount!==r)return;let o=t.createBufferSource();o.buffer=a,o.connect(n),o.start(),J.source=o}var ii={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1},Y=N()({tagName:`vir-slider`,events:{valueChange:M()},styles:j`
        :host {
            display: block;
        }

        .hit-area {
            display: flex;
            align-items: center;
            height: 40px;
            padding: 0 14px;
            cursor: pointer;
            touch-action: none;
            outline: none;
            border-radius: 20px;

            &:focus-visible {
                box-shadow: 0 0 0 2px ${T.colors[b].foreground.value};
            }
        }

        .track {
            position: relative;
            flex-grow: 1;
            height: 8px;
            border-radius: 4px;
            background-color: rgba(255, 255, 255, 0.25);
        }

        .fill {
            position: absolute;
            top: 0;
            bottom: 0;
            left: 0;
            border-radius: 4px;
            background-color: ${T.colors[b].foreground.value};
        }

        .thumb {
            position: absolute;
            top: 50%;
            width: 28px;
            height: 28px;
            box-sizing: border-box;
            border-radius: 50%;
            border: 3px solid ${T.colors[b].background.value};
            background-color: ${T.colors[b].foreground.value};
            box-shadow: 0 1px 6px rgba(0, 0, 0, 0.6);
            transform: translate(-50%, -50%);
        }
    `,render({inputs:e,dispatch:t,events:n}){let r=e.step??.01;function i(i){let a=Math.min(1,Math.max(0,Math.round(i/r)*r));a!==e.value&&t(new n.valueChange({detail:a}))}function a(e){let t=w.instanceOf(e.currentTarget,HTMLElement).querySelector(`.track`)?.getBoundingClientRect();t?.width&&i((e.clientX-t.left)/t.width)}let o=Math.round(e.value*100);return F`
            <div
                class="hit-area"
                role="slider"
                tabindex="0"
                aria-label=${e.label}
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow=${o}
                aria-valuetext=${e.valueText||`${o}%`}
                ${P(`pointerdown`,e=>{e.button===0&&(w.instanceOf(e.currentTarget,HTMLElement).setPointerCapture(e.pointerId),a(e))})}
                ${P(`pointermove`,e=>{w.instanceOf(e.currentTarget,HTMLElement).hasPointerCapture(e.pointerId)&&a(e)})}
                ${P(`keydown`,t=>{let n=ii[t.key],a=n==null?{Home:0,End:1}[t.key]:e.value+n*r;a!=null&&(t.preventDefault(),i(a))})}
            >
                <div class="track">
                    <div
                        class="fill"
                        style=${j`
                            width: ${o}%;
                        `}
                    ></div>
                    <div
                        class="thumb"
                        style=${j`
                            left: ${o}%;
                        `}
                    ></div>
                </div>
            </div>
        `}}),ai={[_t.Solid]:`Solid`,[_t.Liquid]:`Liquid`,[_t.Gas]:`Gas`,[_t.Plasma]:`Plasma`},oi=.5,X=new Intl.NumberFormat(void 0,{maximumSignificantDigits:3});function Z({min:e,max:t},n){return e===t?`${X.format(e)} ${n}`:`${X.format(e)}–${X.format(t)} ${n}`}function si({layer:e,surfaceRadiusKm:t}){return e.region===vt.Atmosphere?{label:`Altitude`,value:Z({min:e.radiusKm.min-t,max:e.radiusKm.max-t},`km`)}:{label:`Depth`,value:Z({min:Math.max(0,t-e.radiusKm.max),max:t-e.radiusKm.min},`km`)}}function ci({latitudeDegrees:e,longitudeDegrees:t,altitudeKm:n}){return[`${Math.abs(e).toFixed(1)}° ${e<0?`S`:`N`}`,`${Math.abs(t).toFixed(1)}° ${t<0?`W`:`E`}`,n<0?`${X.format(-n)} km deep`:`${X.format(n)} km up`].join(` · `)}var Q=N()({tagName:`vir-body-page`,events:{layerSelect:M(),magneticFieldOpacityChange:M(),timeSpeedPositionChange:M()},state(){return{appWidth:0,layersPanelWidth:0}},hostClasses:{"vir-body-page-phone"({inputs:e}){return!!e.isPhone}},styles({hostClasses:e}){return j`
            :host {
                /** Lays the overlay out in the app's own flex row, beside its corner buttons. */
                display: contents;
            }

            .panels {
                /** Positioned so it paints above the absolutely positioned viewer. */
                position: relative;
                align-self: stretch;
                margin: 16px;
                display: flex;
                align-items: flex-start;
                gap: ${16}px;
                /** Lets drags in the empty space beneath the panels reach the viewer. */
                pointer-events: none;
            }

            .overlay {
                display: flex;
                flex-direction: column;
                gap: 12px;
                max-height: 100%;
                box-sizing: border-box;
                pointer-events: auto;
                padding: 16px;
                border-radius: 16px;
                background-color: rgba(0, 0, 0, 0.5);
                overflow-y: auto;

                &,
                & * {
                    touch-action: pan-y;
                }

                & h1,
                & h2,
                & p {
                    margin: 0;
                }

                & h2 {
                    font-size: 1.1em;
                }
            }

            .name-row {
                display: flex;
                align-items: flex-start;
                gap: 8px;

                & h1 {
                    min-width: 0;
                    hyphens: auto;
                    overflow-wrap: anywhere;
                }

                & ${K} {
                    flex-shrink: 0;
                    ${Cr[`vira-icon-stroke-width`].name}: 1.5px;
                }
            }

            .sizer {
                position: absolute;
                inset: 0;
                visibility: hidden;
                pointer-events: none;
            }

            .info {
                width: ${320}px;
                min-width: 0;
            }

            .layers {
                display: flex;
                flex-direction: column;
                flex-shrink: 0;
                gap: 2px;

                & button {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 4px 8px;
                    border: none;
                    border-radius: 6px;
                    background: none;
                    color: inherit;
                    font: inherit;
                    text-align: start;
                    cursor: pointer;

                    &:hover {
                        background-color: rgba(255, 255, 255, 0.1);
                    }

                    &.selected {
                        background-color: rgba(255, 255, 255, 0.2);
                    }
                }

                & .swatch {
                    width: 14px;
                    height: 14px;
                    flex-shrink: 0;
                    border-radius: 3px;
                }
            }

            ${e[`vir-body-page-phone`].selector} .panels {
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                margin: 8px;
                flex-direction: column;
                align-items: stretch;
                gap: 8px;
                max-width: none;
                max-height: 40%;

                & .overlay {
                    width: auto;
                    min-height: 0;
                    flex-shrink: 1;
                }
            }

            table {
                border-collapse: collapse;

                & th,
                & td {
                    padding: 2px 0;
                    vertical-align: top;
                    text-align: start;
                }

                & th {
                    padding-right: 16px;
                    font-weight: normal;
                    opacity: 0.7;
                    white-space: nowrap;
                }
            }

            .controls {
                display: flex;
                flex-direction: column;
                gap: 8px;
            }

            .slider-field {
                display: flex;
                flex-direction: column;
                gap: 4px;
            }

            .muted {
                opacity: 0.7;
            }
        `},render({inputs:e,state:t,updateState:n,dispatch:r,events:i}){let a=e.details,s=gt[e.summary.id],c=s?a?.layers.find(t=>t.id===e.selectedLayerId):void 0,l=tt(e.timeSpeedPosition),u=!!e.isPhone||t.layersPanelWidth+16+320>t.appWidth*oi;function d(t){let n=si({layer:t,surfaceRadiusKm:e.summary.radiusKm}),r=[{label:n.label,value:n.value},{label:`State`,value:ai[t.state]},{label:`Made of`,value:t.composition},{label:`Temperature`,value:t.temperatureKelvin&&Z(t.temperatureKelvin,`K`)},{label:`Density`,value:t.densityGramsPerCubicCentimeter&&Z(t.densityGramsPerCubicCentimeter,`g/cm³`)},{label:`Pressure`,value:t.pressureGigapascals&&Z(t.pressureGigapascals,`GPa`)},{label:`Tapped at`,value:e.pickPoint&&ci(e.pickPoint)}].filter(e=>e.value);return F`
                <h2>${t.name}</h2>
                <p>${t.description}</p>
                <table>
                    ${r.map(e=>F`
                            <tr>
                                <th>${e.label}</th>
                                <td>${e.value}</td>
                            </tr>
                        `)}
                </table>
            `}function f(t){return t.layers.filter(e=>!e.isHiddenInCut).toReversed().map(t=>F`
                        <button
                            class=${t.id===e.selectedLayerId?`selected`:``}
                            ${P(`click`,()=>{r(new i.layerSelect({detail:t.id===e.selectedLayerId?void 0:t.id}))})}
                        >
                            <span
                                class="swatch"
                                style=${j`
                                    background-color: ${o(t.color)};
                                `}
                            ></span>
                            ${t.name}
                        </button>
                    `)}function p(){ri(Ue(`pronunciations`,`${e.summary.id}.mp3`))}function m(e){return F`
                <table>
                    <tr>
                        <th>Time</th>
                        <td>
                            ${Qt(qt(e.unixMilliseconds),{dateStyle:`medium`,timeStyle:`medium`})}
                        </td>
                    </tr>
                </table>
            `}return F`
            <div
                class="sizer"
                ${Be(({contentRect:e})=>{n({appWidth:e.width})})}
            ></div>
            <div class="panels">
                ${a&&s&&!u?F`
                          <div
                              class="overlay layers"
                              ${Be(({contentRect:e})=>{n({layersPanelWidth:e.width+32})})}
                          >
                              ${f(a)}
                          </div>
                      `:E}
                <div class="overlay info">
                    <div class="name-row">
                        <${K.assign({icon:Er(Jr,24),color:V.Neutral,buttonSize:U.Large})}
                            title="Say the name"
                            ${P(`pointerup`,e=>{e.button===0&&p()})}
                            ${P(`click`,e=>{e.detail||p()})}
                        ></${K}>
                        <h1>${e.summary.name}</h1>
                    </div>
                    ${a?F`
                              ${a.description.split(`

`).map(e=>F`
                                      <p>${e}</p>
                                  `)}
                              <table>
                                  ${ti({summary:e.summary,details:a}).map(e=>F`
                                          <tr>
                                              <th>${e.label}</th>
                                              <td>${e.value}</td>
                                          </tr>
                                      `)}
                              </table>
                              ${s&&u?F`
                                        <div class="layers">${f(a)}</div>
                                    `:E}
                          `:F`
                              <p class="muted">
                                  ${e.isLoadFailed?`Failed to load.`:`Loading…`}
                              </p>
                          `}
                    ${c?d(c):E}
                    <div class="controls">
                        ${a?.magneticDipole?F`
                                  <div class="slider-field">
                                      <span>
                                          Magnetic field and solar wind:
                                          ${Math.round(e.magneticFieldOpacity*100)}%
                                      </span>
                                      <${Y.assign({value:e.magneticFieldOpacity,label:`Magnetic field and solar wind opacity`,step:.02})}
                                          ${P(Y.events.valueChange,e=>{r(new i.magneticFieldOpacityChange({detail:e.detail}))})}
                                      ></${Y}>
                                  </div>
                              `:E}
                        <div class="slider-field">
                            <span>Time speed: ${at(l)}</span>
                            <${Y.assign({value:e.timeSpeedPosition,label:`Time speed`,valueText:at(l)})}
                                ${P(Y.events.valueChange,e=>{r(new i.timeSpeedPositionChange({detail:e.detail}))})}
                            ></${Y}>
                        </div>
                    </div>
                    ${e.readout?m(e.readout):E}
                </div>
            </div>
        `}}),$=N()({tagName:`vir-body-viewer`,events:{renderQualityChange:M(),layerPick:M(),readout:M(),bodyTap:M(),focusScaleChange:M()},styles:j`
        :host {
            display: block;
            position: relative;
            cursor: grab;
        }

        :host(:active) {
            cursor: grabbing;
        }

        canvas {
            display: block;
            width: 100%;
            height: 100%;
            touch-action: none;
        }

        .loading {
            position: absolute;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            pointer-events: none;
            visibility: hidden;
            animation: show-loading 0s 500ms forwards;

            & ${G} {
                width: 64px;
                height: 64px;
            }
        }

        @keyframes show-loading {
            to {
                visibility: visible;
            }
        }
    `,state(){return{cosmosScene:void 0}},init({state:e,updateState:t,inputs:n,dispatch:r,events:i,host:a}){st(async()=>{let{createCosmosScene:e}=await import(`./cosmos-scene-zGCYcQDP.js`);return{createCosmosScene:e}},__vite__mapDeps([0,1,2,3,4,5,6,7])).then(({createCosmosScene:o})=>{if(!a.isConnected||e.cosmosScene)return;let s=o();st(async()=>{let{loadStarCatalog:e}=await import(`./body-assets-DG8n4DWI.js`);return{loadStarCatalog:e}},__vite__mapDeps([8,6,1,2,3,4,7])).then(({loadStarCatalog:e})=>e()).then(e=>{s.setStars(e)}),s.resize(a.getBoundingClientRect()),n.initialRenderQuality&&s.setRenderQuality(n.initialRenderQuality),s.listenToRenderQuality(e=>{r(new i.renderQualityChange({detail:e}))}),s.listenToPick(e=>{r(new i.layerPick({detail:e}))}),s.listenToBodyTap(e=>{r(new i.bodyTap({detail:e}))}),s.listenToFocusScale(e=>{r(new i.focusScaleChange({detail:e}))}),s.listenToReadout(e=>{r(new i.readout({detail:e}))}),t({cosmosScene:s})})},cleanup({state:e,updateState:t}){e.cosmosScene?.dispose(),t({cosmosScene:void 0})},render({inputs:e,state:t}){return t.cosmosScene&&(t.cosmosScene.setFocusScale(e.focusScale),e.body&&t.cosmosScene.setBody(e.body),t.cosmosScene.setSelectedLayer(e.selectedLayerId),t.cosmosScene.setMagneticFieldOpacity(e.magneticFieldOpacity??.3),t.cosmosScene.setTimeSpeed(e.timeSpeed),t.cosmosScene.setRightInset(e.rightInsetPixels??0)),F`
            <div
                style=${j`
                    height: 100%;
                `}
                ${Be(({contentRect:e})=>{t.cosmosScene?.resize(e)})}
            >
                ${t.cosmosScene?.canvas}
            </div>
            ${t.cosmosScene&&e.body?``:F`
                      <div
                          class="loading"
                          style=${j`
                              right: min(${e.rightInsetPixels??0}px, 50%);
                          `}
                      >
                          <${G.assign({icon:Wr,fitContainer:!0})}></${G}>
                      </div>
                  `}
        `}});async function li(e){let[t,{loadBodyAssets:n}]=await Promise.all([ct(e),st(()=>import(`./body-assets-DG8n4DWI.js`),__vite__mapDeps([8,6,1,2,3,4,7]))]);return{details:t,assets:await n(e)}}N()({tagName:`vir-app`,styles:j`
        :host,
        * {
            touch-action: none;
        }

        :host {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            position: relative;
            height: 100%;
            overflow: hidden;
            background-color: #000;
            color: ${T.colors[`theme-default`].foreground.value};
            font-family: 'Atkinson Hyperlegible Next', ui-sans-serif, system-ui, sans-serif;
        }

        ${$} {
            position: absolute;
            inset: 0;
        }

        .corner-buttons {
            position: relative;
            margin: 16px;
            display: flex;
            gap: 8px;
        }

        :host > ${Yr} {
            position: absolute;
            bottom: 16px;
            left: 16px;
        }

        .time-panel {
            position: relative;
            margin: 16px;
            width: 280px;
            padding: 16px;
            display: flex;
            flex-direction: column;
            gap: 4px;
            border-radius: 16px;
            background-color: rgba(0, 0, 0, 0.5);
        }
    `,state(){return{frontendState:void 0,body:Xn({updateCallback:li}),isFullscreen:!!globalThis.document.fullscreenElement,pickPoint:void 0,readout:void 0,timeSpeedPosition:0,magneticFieldOpacity:rt,documentListenerAbort:void 0}},init({updateState:e,host:t}){Le(t).then(t=>{e({frontendState:t})});let n=new AbortController;globalThis.document.addEventListener(`fullscreenchange`,()=>{e({isFullscreen:!!globalThis.document.fullscreenElement})},{signal:n.signal}),e({documentListenerAbort:n})},cleanup({state:e}){e.frontendState?.value.router.destroy(),e.frontendState?.value.themeClient.destroy(),e.frontendState?.value.hostResizeObserver?.disconnect(),e.frontendState?.destroy(),e.documentListenerAbort?.abort()},render({state:e,updateState:t}){let n=e.frontendState;if(!n)return E;function r(){globalThis.document.fullscreenElement?globalThis.document.exitFullscreen():globalThis.document.documentElement.requestFullscreen()}let{scale:i,bodyId:a,layerId:o}=Ae(n.value.currentRoute),s=i===Pe.Body,c=at(tt(e.timeSpeedPosition));e.body.update(a);let l=e.body.isResolved()&&e.body.value.details.id===a?e.body.value:void 0,u=l?.details.layers.some(e=>e.id===o&&!e.isHiddenInCut)?o:void 0,d=n.value.screenSize===ve.Phone,f=F`
            <${Yr.assign({link:{url:`/edu/`,newTab:!1},disableLinkStyles:!0})}>
                <${K.assign({icon:Gr,color:V.Neutral,buttonSize:U.Large})}
                    title="More apps"
                ></${K}>
            </${Yr}>
        `;function p(e){n?.value.router.setRoute(Ge({scale:Pe.Body,bodyId:a,layerId:e}))}return F`
            <${$.assign({body:l,timeSpeed:tt(e.timeSpeedPosition),focusScale:i,initialRenderQuality:Se,rightInsetPixels:d?0:352,selectedLayerId:u,magneticFieldOpacity:e.magneticFieldOpacity})}
                ${P($.events.renderQualityChange,e=>{n.value.localDbClient.set.settledRenderQuality(e.detail)})}
                ${P($.events.layerPick,e=>{if(!s)return;let n=e.detail||void 0;t({pickPoint:n?.point}),p(n?.layer.id)})}
                ${P($.events.bodyTap,e=>{t({pickPoint:void 0}),n.value.router.setRoute(Ge({scale:Pe.Body,bodyId:e.detail,layerId:void 0}))})}
                ${P($.events.focusScaleChange,e=>{n.value.router.setRoute(Ge({scale:e.detail,bodyId:a,layerId:void 0}),{replace:!0})})}
                ${P($.events.readout,e=>{t({readout:e.detail})})}
            ></${$}>
            <div class="corner-buttons">
                ${globalThis.document.fullscreenEnabled?F`
                          <${K.assign({icon:e.isFullscreen?qr:Kr,color:V.Neutral,buttonSize:U.Large})}
                              title=${e.isFullscreen?`Exit full screen`:`Full screen`}
                              ${P(`click`,r)}
                          ></${K}>
                      `:E}
                ${d?f:E}
            </div>
            ${d?E:f}
            ${s?F`
                      <${Q.assign({summary:dt[a],details:l?.details,isLoadFailed:e.body.isError(),timeSpeedPosition:e.timeSpeedPosition,selectedLayerId:u,pickPoint:e.pickPoint,readout:e.readout,magneticFieldOpacity:e.magneticFieldOpacity,isPhone:d})}
                          ${P(Q.events.layerSelect,e=>{t({pickPoint:void 0}),p(e.detail||void 0)})}
                          ${P(Q.events.magneticFieldOpacityChange,e=>{t({magneticFieldOpacity:e.detail})})}
                          ${P(Q.events.timeSpeedPositionChange,e=>{t({timeSpeedPosition:e.detail})})}
                      ></${Q}>
                  `:F`
                      <div class="time-panel">
                          <span>Time speed: ${c}</span>
                          <${Y.assign({value:e.timeSpeedPosition,label:`Time speed`,valueText:c})}
                              ${P(Y.events.valueChange,e=>{t({timeSpeedPosition:e.detail})})}
                          ></${Y}>
                      </div>
                  `}
        `}});