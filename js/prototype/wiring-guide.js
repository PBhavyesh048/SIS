/* Section 4 policy. The future portal may edit APP_CONFIG and dispatch
   "wiring-config" on window. These are UI settings, not authentication. */
const APP_CONFIG = {
 uiMode: "normal",
 section4: {
  activeTab: "ac",
  activeSubTab: "pictorial",
  permissions: {canReplace:true, canRemove:true}
 }
};
(()=>{
'use strict';
const cfg=APP_CONFIG.section4,root=document.getElementById('wiring');
const slots=Array.from(root.querySelectorAll('[data-action=upload]')).map(el=>el.closest('[role=tabpanel]'));
const views=new Map(),uploads=new Map(),session=new Map();
const one=(node,selector)=>node.querySelector(selector);
const control=(node,action)=>one(node,'[data-action="'+action+'"]');
const permission=action=>SIS.can('wiring') && (action==='remove'?cfg.permissions.canRemove:cfg.permissions.canReplace);
document.addEventListener('bg-session',()=>{slots.forEach(policy);if(!root.hidden)show()});
function policy(panel){
 root.dataset.mode=APP_CONFIG.uiMode;
 for(const a of ['replace','remove','upload']){
  const b=control(panel,a);
  b.disabled=!permission(a)||uploads.has(panel)||(a==='remove'&&!views.has(panel));
  b.hidden=a==='upload'||!permission(a)||(a==='remove'&&!views.has(panel));
 }
}
// Isolated browser overrides. A null value explicitly hides the bundled original.
const database=new Promise(resolve=>{
 try{
  const req=indexedDB.open('mn.4hs.wiring.v1',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('files');
  req.onsuccess=()=>resolve(req.result);
  req.onerror=req.onblocked=()=>resolve(null);
 }catch{resolve(null)}
});
async function storage(key,value,checkWrite){
 const db=await database;
 if(!db)throw Error('Storage unavailable');
 return new Promise((resolve,reject)=>{
  if(value!==undefined&&!checkWrite?.())return reject(Error('Permission changed'));
  const tx=db.transaction('files',value===undefined?'readonly':'readwrite');
  const files=tx.objectStore('files');
  const op=value===undefined?files.get(key):files.put(value,key);
  tx.oncomplete=()=>resolve(op.result);
  tx.onabort=tx.onerror=()=>reject(Error('Storage error'));
 });
}
// Locally bundled Markdown engine
const md=(()=>{
 const module={exports:{}},exports=module.exports;
/*# License information

## Contribution License Agreement

If you contribute code to this project, you are implicitly allowing your code
to be distributed under the MIT license. You are also implicitly verifying that
all code is your original work. `</legalese>`

## Marked

Copyright (c) 2018+, MarkedJS (https://github.com/markedjs/)
Copyright (c) 2011-2018, Christopher Jeffrey (https://github.com/chjj/)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

## Markdown

Copyright © 2004, John Gruber
http://daringfireball.net/
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
* Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
* Neither the name “Markdown” nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

This software is provided by the copyright holders and contributors “as is” and any express or implied warranties, including, but not limited to, the implied warranties of merchantability and fitness for a particular purpose are disclaimed. In no event shall the copyright owner or contributors be liable for any direct, indirect, incidental, special, exemplary, or consequential damages (including, but not limited to, procurement of substitute goods or services; loss of use, data, or profits; or business interruption) however caused and on any theory of liability, whether in contract, strict liability, or tort (including negligence or otherwise) arising in any way out of the use of this software, even if advised of the possibility of such damage.
*/
/**
 * marked v17.0.5 - a markdown parser
 * Copyright (c) 2018-2026, MarkedJS. (MIT License)
 * Copyright (c) 2011-2018, Christopher Jeffrey. (MIT License)
 * https://github.com/markedjs/marked
 */

/**
 * DO NOT EDIT THIS FILE
 * The code in this file is generated from files in ./src/
 */
(function(g,f){if(typeof exports=="object"&&typeof module<"u"){module.exports=f()}else if("function"==typeof define && define.amd){define("marked",f)}else {g["marked"]=f()}}(typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : this,function(){var exports={};var __exports=exports;var module={exports};
"use strict";var G=Object.defineProperty;var Re=Object.getOwnPropertyDescriptor;var Te=Object.getOwnPropertyNames;var Oe=Object.prototype.hasOwnProperty;var we=(l,e)=>{for(var t in e)G(l,t,{get:e[t],enumerable:!0})},ye=(l,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Te(e))!Oe.call(l,r)&&r!==t&&G(l,r,{get:()=>e[r],enumerable:!(n=Re(e,r))||n.enumerable});return l};var Pe=l=>ye(G({},"__esModule",{value:!0}),l);var xt={};we(xt,{Hooks:()=>P,Lexer:()=>x,Marked:()=>A,Parser:()=>b,Renderer:()=>y,TextRenderer:()=>S,Tokenizer:()=>w,defaults:()=>R,getDefaults:()=>_,lexer:()=>mt,marked:()=>g,options:()=>pt,parse:()=>gt,parseInline:()=>dt,parser:()=>ft,setOptions:()=>ct,use:()=>ht,walkTokens:()=>kt});module.exports=Pe(xt);function _(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var R=_();function N(l){R=l}var L={exec:()=>null};function k(l,e=""){let t=typeof l=="string"?l:l.source,n={replace:(r,i)=>{let s=typeof i=="string"?i:i.source;return s=s.replace(m.caret,"$1"),t=t.replace(r,s),n},getRegex:()=>new RegExp(t,e)};return n}var Se=(()=>{try{return!!new RegExp("(?<=1)(?<!1)")}catch{return!1}})(),m={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:l=>new RegExp(`^( {0,3}${l})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}#`),htmlBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}<(?:[a-z].*>|!--)`,"i"),blockquoteBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}>`)},$e=/^(?:[ \t]*(?:\n|$))+/,_e=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Le=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,B=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,Me=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,j=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,ie=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,oe=k(ie).replace(/bull/g,j).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),ze=k(ie).replace(/bull/g,j).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),F=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,Ee=/^[^\n]+/,U=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,Ie=k(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",U).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),Ae=k(/^(bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,j).getRegex(),v="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",K=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,Ce=k("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",K).replace("tag",v).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),ae=k(F).replace("hr",B).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",v).getRegex(),Be=k(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",ae).getRegex(),W={blockquote:Be,code:_e,def:Ie,fences:Le,heading:Me,hr:B,html:Ce,lheading:oe,list:Ae,newline:$e,paragraph:ae,table:L,text:Ee},re=k("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",B).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",v).getRegex(),De={...W,lheading:ze,table:re,paragraph:k(F).replace("hr",B).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",re).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",v).getRegex()},qe={...W,html:k(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",K).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:L,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:k(F).replace("hr",B).replace("heading",` *#{1,6} *[^
]`).replace("lheading",oe).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},ve=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,He=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,le=/^( {2,}|\\)\n(?!\s*$)/,Ze=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,z=/[\p{P}\p{S}]/u,H=/[\s\p{P}\p{S}]/u,X=/[^\s\p{P}\p{S}]/u,Ge=k(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,H).getRegex(),ue=/(?!~)[\p{P}\p{S}]/u,Ne=/(?!~)[\s\p{P}\p{S}]/u,Qe=/(?:[^\s\p{P}\p{S}]|~)/u,je=k(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",Se?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),pe=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Fe=k(pe,"u").replace(/punct/g,z).getRegex(),Ue=k(pe,"u").replace(/punct/g,ue).getRegex(),ce="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",Ke=k(ce,"gu").replace(/notPunctSpace/g,X).replace(/punctSpace/g,H).replace(/punct/g,z).getRegex(),We=k(ce,"gu").replace(/notPunctSpace/g,Qe).replace(/punctSpace/g,Ne).replace(/punct/g,ue).getRegex(),Xe=k("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,X).replace(/punctSpace/g,H).replace(/punct/g,z).getRegex(),Je=k(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,z).getRegex(),Ve="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",Ye=k(Ve,"gu").replace(/notPunctSpace/g,X).replace(/punctSpace/g,H).replace(/punct/g,z).getRegex(),et=k(/\\(punct)/,"gu").replace(/punct/g,z).getRegex(),tt=k(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),nt=k(K).replace("(?:-->|$)","-->").getRegex(),rt=k("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",nt).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),q=/(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/,st=k(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?\s*\)/).replace("label",q).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),he=k(/^!?\[(label)\]\[(ref)\]/).replace("label",q).replace("ref",U).getRegex(),ke=k(/^!?\[(ref)\](?:\[\])?/).replace("ref",U).getRegex(),it=k("reflink|nolink(?!\\()","g").replace("reflink",he).replace("nolink",ke).getRegex(),se=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,J={_backpedal:L,anyPunctuation:et,autolink:tt,blockSkip:je,br:le,code:He,del:L,delLDelim:L,delRDelim:L,emStrongLDelim:Fe,emStrongRDelimAst:Ke,emStrongRDelimUnd:Xe,escape:ve,link:st,nolink:ke,punctuation:Ge,reflink:he,reflinkSearch:it,tag:rt,text:Ze,url:L},ot={...J,link:k(/^!?\[(label)\]\((.*?)\)/).replace("label",q).getRegex(),reflink:k(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",q).getRegex()},Q={...J,emStrongRDelimAst:We,emStrongLDelim:Ue,delLDelim:Je,delRDelim:Ye,url:k(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol",se).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:k(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol",se).getRegex()},at={...Q,br:k(le).replace("{2,}","*").getRegex(),text:k(Q.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},D={normal:W,gfm:De,pedantic:qe},E={normal:J,gfm:Q,breaks:at,pedantic:ot};var lt={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},de=l=>lt[l];function O(l,e){if(e){if(m.escapeTest.test(l))return l.replace(m.escapeReplace,de)}else if(m.escapeTestNoEncode.test(l))return l.replace(m.escapeReplaceNoEncode,de);return l}function V(l){try{l=encodeURI(l).replace(m.percentDecode,"%")}catch{return null}return l}function Y(l,e){let t=l.replace(m.findPipe,(i,s,a)=>{let o=!1,u=s;for(;--u>=0&&a[u]==="\\";)o=!o;return o?"|":" |"}),n=t.split(m.splitPipe),r=0;if(n[0].trim()||n.shift(),n.length>0&&!n.at(-1)?.trim()&&n.pop(),e)if(n.length>e)n.splice(e);else for(;n.length<e;)n.push("");for(;r<n.length;r++)n[r]=n[r].trim().replace(m.slashPipe,"|");return n}function I(l,e,t){let n=l.length;if(n===0)return"";let r=0;for(;r<n;){let i=l.charAt(n-r-1);if(i===e&&!t)r++;else if(i!==e&&t)r++;else break}return l.slice(0,n-r)}function ge(l,e){if(l.indexOf(e[1])===-1)return-1;let t=0;for(let n=0;n<l.length;n++)if(l[n]==="\\")n++;else if(l[n]===e[0])t++;else if(l[n]===e[1]&&(t--,t<0))return n;return t>0?-2:-1}function fe(l,e=0){let t=e,n="";for(let r of l)if(r==="	"){let i=4-t%4;n+=" ".repeat(i),t+=i}else n+=r,t++;return n}function me(l,e,t,n,r){let i=e.href,s=e.title||null,a=l[1].replace(r.other.outputLinkReplace,"$1");n.state.inLink=!0;let o={type:l[0].charAt(0)==="!"?"image":"link",raw:t,href:i,title:s,text:a,tokens:n.inlineTokens(a)};return n.state.inLink=!1,o}function ut(l,e,t){let n=l.match(t.other.indentCodeCompensation);if(n===null)return e;let r=n[1];return e.split(`
`).map(i=>{let s=i.match(t.other.beginningSpace);if(s===null)return i;let[a]=s;return a.length>=r.length?i.slice(r.length):i}).join(`
`)}var w=class{options;rules;lexer;constructor(e){this.options=e||R}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:"space",raw:t[0]}}code(e){let t=this.rules.block.code.exec(e);if(t){let n=t[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:t[0],codeBlockStyle:"indented",text:this.options.pedantic?n:I(n,`
`)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let n=t[0],r=ut(n,t[3]||"",this.rules);return{type:"code",raw:n,lang:t[2]?t[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):t[2],text:r}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let n=t[2].trim();if(this.rules.other.endingHash.test(n)){let r=I(n,"#");(this.options.pedantic||!r||this.rules.other.endingSpaceChar.test(r))&&(n=r.trim())}return{type:"heading",raw:t[0],depth:t[1].length,text:n,tokens:this.lexer.inline(n)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:"hr",raw:I(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let n=I(t[0],`
`).split(`
`),r="",i="",s=[];for(;n.length>0;){let a=!1,o=[],u;for(u=0;u<n.length;u++)if(this.rules.other.blockquoteStart.test(n[u]))o.push(n[u]),a=!0;else if(!a)o.push(n[u]);else break;n=n.slice(u);let p=o.join(`
`),c=p.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");r=r?`${r}
${p}`:p,i=i?`${i}
${c}`:c;let d=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(c,s,!0),this.lexer.state.top=d,n.length===0)break;let h=s.at(-1);if(h?.type==="code")break;if(h?.type==="blockquote"){let T=h,f=T.raw+`
`+n.join(`
`),$=this.blockquote(f);s[s.length-1]=$,r=r.substring(0,r.length-T.raw.length)+$.raw,i=i.substring(0,i.length-T.text.length)+$.text;break}else if(h?.type==="list"){let T=h,f=T.raw+`
`+n.join(`
`),$=this.list(f);s[s.length-1]=$,r=r.substring(0,r.length-h.raw.length)+$.raw,i=i.substring(0,i.length-T.raw.length)+$.raw,n=f.substring(s.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:r,tokens:s,text:i}}}list(e){let t=this.rules.block.list.exec(e);if(t){let n=t[1].trim(),r=n.length>1,i={type:"list",raw:"",ordered:r,start:r?+n.slice(0,-1):"",loose:!1,items:[]};n=r?`\\d{1,9}\\${n.slice(-1)}`:`\\${n}`,this.options.pedantic&&(n=r?n:"[*+-]");let s=this.rules.other.listItemRegex(n),a=!1;for(;e;){let u=!1,p="",c="";if(!(t=s.exec(e))||this.rules.block.hr.test(e))break;p=t[0],e=e.substring(p.length);let d=fe(t[2].split(`
`,1)[0],t[1].length),h=e.split(`
`,1)[0],T=!d.trim(),f=0;if(this.options.pedantic?(f=2,c=d.trimStart()):T?f=t[1].length+1:(f=d.search(this.rules.other.nonSpaceChar),f=f>4?1:f,c=d.slice(f),f+=t[1].length),T&&this.rules.other.blankLine.test(h)&&(p+=h+`
`,e=e.substring(h.length+1),u=!0),!u){let $=this.rules.other.nextBulletRegex(f),ee=this.rules.other.hrRegex(f),te=this.rules.other.fencesBeginRegex(f),ne=this.rules.other.headingBeginRegex(f),xe=this.rules.other.htmlBeginRegex(f),be=this.rules.other.blockquoteBeginRegex(f);for(;e;){let Z=e.split(`
`,1)[0],C;if(h=Z,this.options.pedantic?(h=h.replace(this.rules.other.listReplaceNesting,"  "),C=h):C=h.replace(this.rules.other.tabCharGlobal,"    "),te.test(h)||ne.test(h)||xe.test(h)||be.test(h)||$.test(h)||ee.test(h))break;if(C.search(this.rules.other.nonSpaceChar)>=f||!h.trim())c+=`
`+C.slice(f);else{if(T||d.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||te.test(d)||ne.test(d)||ee.test(d))break;c+=`
`+h}T=!h.trim(),p+=Z+`
`,e=e.substring(Z.length+1),d=C.slice(f)}}i.loose||(a?i.loose=!0:this.rules.other.doubleBlankLine.test(p)&&(a=!0)),i.items.push({type:"list_item",raw:p,task:!!this.options.gfm&&this.rules.other.listIsTask.test(c),loose:!1,text:c,tokens:[]}),i.raw+=p}let o=i.items.at(-1);if(o)o.raw=o.raw.trimEnd(),o.text=o.text.trimEnd();else return;i.raw=i.raw.trimEnd();for(let u of i.items){if(this.lexer.state.top=!1,u.tokens=this.lexer.blockTokens(u.text,[]),u.task){if(u.text=u.text.replace(this.rules.other.listReplaceTask,""),u.tokens[0]?.type==="text"||u.tokens[0]?.type==="paragraph"){u.tokens[0].raw=u.tokens[0].raw.replace(this.rules.other.listReplaceTask,""),u.tokens[0].text=u.tokens[0].text.replace(this.rules.other.listReplaceTask,"");for(let c=this.lexer.inlineQueue.length-1;c>=0;c--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[c].src)){this.lexer.inlineQueue[c].src=this.lexer.inlineQueue[c].src.replace(this.rules.other.listReplaceTask,"");break}}let p=this.rules.other.listTaskCheckbox.exec(u.raw);if(p){let c={type:"checkbox",raw:p[0]+" ",checked:p[0]!=="[ ]"};u.checked=c.checked,i.loose?u.tokens[0]&&["paragraph","text"].includes(u.tokens[0].type)&&"tokens"in u.tokens[0]&&u.tokens[0].tokens?(u.tokens[0].raw=c.raw+u.tokens[0].raw,u.tokens[0].text=c.raw+u.tokens[0].text,u.tokens[0].tokens.unshift(c)):u.tokens.unshift({type:"paragraph",raw:c.raw,text:c.raw,tokens:[c]}):u.tokens.unshift(c)}}if(!i.loose){let p=u.tokens.filter(d=>d.type==="space"),c=p.length>0&&p.some(d=>this.rules.other.anyLine.test(d.raw));i.loose=c}}if(i.loose)for(let u of i.items){u.loose=!0;for(let p of u.tokens)p.type==="text"&&(p.type="paragraph")}return i}}html(e){let t=this.rules.block.html.exec(e);if(t)return{type:"html",block:!0,raw:t[0],pre:t[1]==="pre"||t[1]==="script"||t[1]==="style",text:t[0]}}def(e){let t=this.rules.block.def.exec(e);if(t){let n=t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),r=t[2]?t[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",i=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):t[3];return{type:"def",tag:n,raw:t[0],href:r,title:i}}}table(e){let t=this.rules.block.table.exec(e);if(!t||!this.rules.other.tableDelimiter.test(t[2]))return;let n=Y(t[1]),r=t[2].replace(this.rules.other.tableAlignChars,"").split("|"),i=t[3]?.trim()?t[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],s={type:"table",raw:t[0],header:[],align:[],rows:[]};if(n.length===r.length){for(let a of r)this.rules.other.tableAlignRight.test(a)?s.align.push("right"):this.rules.other.tableAlignCenter.test(a)?s.align.push("center"):this.rules.other.tableAlignLeft.test(a)?s.align.push("left"):s.align.push(null);for(let a=0;a<n.length;a++)s.header.push({text:n[a],tokens:this.lexer.inline(n[a]),header:!0,align:s.align[a]});for(let a of i)s.rows.push(Y(a,s.header.length).map((o,u)=>({text:o,tokens:this.lexer.inline(o),header:!1,align:s.align[u]})));return s}}lheading(e){let t=this.rules.block.lheading.exec(e);if(t){let n=t[1].trim();return{type:"heading",raw:t[0],depth:t[2].charAt(0)==="="?1:2,text:n,tokens:this.lexer.inline(n)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let n=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1];return{type:"paragraph",raw:t[0],text:n,tokens:this.lexer.inline(n)}}}text(e){let t=this.rules.block.text.exec(e);if(t)return{type:"text",raw:t[0],text:t[0],tokens:this.lexer.inline(t[0])}}escape(e){let t=this.rules.inline.escape.exec(e);if(t)return{type:"escape",raw:t[0],text:t[1]}}tag(e){let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){let t=this.rules.inline.link.exec(e);if(t){let n=t[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(n)){if(!this.rules.other.endAngleBracket.test(n))return;let s=I(n.slice(0,-1),"\\");if((n.length-s.length)%2===0)return}else{let s=ge(t[2],"()");if(s===-2)return;if(s>-1){let o=(t[0].indexOf("!")===0?5:4)+t[1].length+s;t[2]=t[2].substring(0,s),t[0]=t[0].substring(0,o).trim(),t[3]=""}}let r=t[2],i="";if(this.options.pedantic){let s=this.rules.other.pedanticHrefTitle.exec(r);s&&(r=s[1],i=s[3])}else i=t[3]?t[3].slice(1,-1):"";return r=r.trim(),this.rules.other.startAngleBracket.test(r)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(n)?r=r.slice(1):r=r.slice(1,-1)),me(t,{href:r&&r.replace(this.rules.inline.anyPunctuation,"$1"),title:i&&i.replace(this.rules.inline.anyPunctuation,"$1")},t[0],this.lexer,this.rules)}}reflink(e,t){let n;if((n=this.rules.inline.reflink.exec(e))||(n=this.rules.inline.nolink.exec(e))){let r=(n[2]||n[1]).replace(this.rules.other.multipleSpaceGlobal," "),i=t[r.toLowerCase()];if(!i){let s=n[0].charAt(0);return{type:"text",raw:s,text:s}}return me(n,i,n[0],this.lexer,this.rules)}}emStrong(e,t,n=""){let r=this.rules.inline.emStrongLDelim.exec(e);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4]||r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))return;if(!(r[1]||r[3]||"")||!n||this.rules.inline.punctuation.exec(n)){let s=[...r[0]].length-1,a,o,u=s,p=0,c=r[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(c.lastIndex=0,t=t.slice(-1*e.length+s);(r=c.exec(t))!=null;){if(a=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!a)continue;if(o=[...a].length,r[3]||r[4]){u+=o;continue}else if((r[5]||r[6])&&s%3&&!((s+o)%3)){p+=o;continue}if(u-=o,u>0)continue;o=Math.min(o,o+u+p);let d=[...r[0]][0].length,h=e.slice(0,s+r.index+d+o);if(Math.min(s,o)%2){let f=h.slice(1,-1);return{type:"em",raw:h,text:f,tokens:this.lexer.inlineTokens(f)}}let T=h.slice(2,-2);return{type:"strong",raw:h,text:T,tokens:this.lexer.inlineTokens(T)}}}}codespan(e){let t=this.rules.inline.code.exec(e);if(t){let n=t[2].replace(this.rules.other.newLineCharGlobal," "),r=this.rules.other.nonSpaceChar.test(n),i=this.rules.other.startingSpaceChar.test(n)&&this.rules.other.endingSpaceChar.test(n);return r&&i&&(n=n.substring(1,n.length-1)),{type:"codespan",raw:t[0],text:n}}}br(e){let t=this.rules.inline.br.exec(e);if(t)return{type:"br",raw:t[0]}}del(e,t,n=""){let r=this.rules.inline.delLDelim.exec(e);if(!r)return;if(!(r[1]||"")||!n||this.rules.inline.punctuation.exec(n)){let s=[...r[0]].length-1,a,o,u=s,p=this.rules.inline.delRDelim;for(p.lastIndex=0,t=t.slice(-1*e.length+s);(r=p.exec(t))!=null;){if(a=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!a||(o=[...a].length,o!==s))continue;if(r[3]||r[4]){u+=o;continue}if(u-=o,u>0)continue;o=Math.min(o,o+u);let c=[...r[0]][0].length,d=e.slice(0,s+r.index+c+o),h=d.slice(s,-s);return{type:"del",raw:d,text:h,tokens:this.lexer.inlineTokens(h)}}}}autolink(e){let t=this.rules.inline.autolink.exec(e);if(t){let n,r;return t[2]==="@"?(n=t[1],r="mailto:"+n):(n=t[1],r=n),{type:"link",raw:t[0],text:n,href:r,tokens:[{type:"text",raw:n,text:n}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let n,r;if(t[2]==="@")n=t[0],r="mailto:"+n;else{let i;do i=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??"";while(i!==t[0]);n=t[0],t[1]==="www."?r="http://"+t[0]:r=t[0]}return{type:"link",raw:t[0],text:n,href:r,tokens:[{type:"text",raw:n,text:n}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let n=this.lexer.state.inRawBlock;return{type:"text",raw:t[0],text:t[0],escaped:n}}}};var x=class l{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||R,this.options.tokenizer=this.options.tokenizer||new w,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};let t={other:m,block:D.normal,inline:E.normal};this.options.pedantic?(t.block=D.pedantic,t.inline=E.pedantic):this.options.gfm&&(t.block=D.gfm,this.options.breaks?t.inline=E.breaks:t.inline=E.gfm),this.tokenizer.rules=t}static get rules(){return{block:D,inline:E}}static lex(e,t){return new l(t).lex(e)}static lexInline(e,t){return new l(t).inlineTokens(e)}lex(e){e=e.replace(m.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let t=0;t<this.inlineQueue.length;t++){let n=this.inlineQueue[t];this.inlineTokens(n.src,n.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){for(this.tokenizer.lexer=this,this.options.pedantic&&(e=e.replace(m.tabCharGlobal,"    ").replace(m.spaceLine,""));e;){let r;if(this.options.extensions?.block?.some(s=>(r=s.call({lexer:this},e,t))?(e=e.substring(r.raw.length),t.push(r),!0):!1))continue;if(r=this.tokenizer.space(e)){e=e.substring(r.raw.length);let s=t.at(-1);r.raw.length===1&&s!==void 0?s.raw+=`
`:t.push(r);continue}if(r=this.tokenizer.code(e)){e=e.substring(r.raw.length);let s=t.at(-1);s?.type==="paragraph"||s?.type==="text"?(s.raw+=(s.raw.endsWith(`
`)?"":`
`)+r.raw,s.text+=`
`+r.text,this.inlineQueue.at(-1).src=s.text):t.push(r);continue}if(r=this.tokenizer.fences(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.heading(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.hr(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.blockquote(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.list(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.html(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.def(e)){e=e.substring(r.raw.length);let s=t.at(-1);s?.type==="paragraph"||s?.type==="text"?(s.raw+=(s.raw.endsWith(`
`)?"":`
`)+r.raw,s.text+=`
`+r.raw,this.inlineQueue.at(-1).src=s.text):this.tokens.links[r.tag]||(this.tokens.links[r.tag]={href:r.href,title:r.title},t.push(r));continue}if(r=this.tokenizer.table(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.lheading(e)){e=e.substring(r.raw.length),t.push(r);continue}let i=e;if(this.options.extensions?.startBlock){let s=1/0,a=e.slice(1),o;this.options.extensions.startBlock.forEach(u=>{o=u.call({lexer:this},a),typeof o=="number"&&o>=0&&(s=Math.min(s,o))}),s<1/0&&s>=0&&(i=e.substring(0,s+1))}if(this.state.top&&(r=this.tokenizer.paragraph(i))){let s=t.at(-1);n&&s?.type==="paragraph"?(s.raw+=(s.raw.endsWith(`
`)?"":`
`)+r.raw,s.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=s.text):t.push(r),n=i.length!==e.length,e=e.substring(r.raw.length);continue}if(r=this.tokenizer.text(e)){e=e.substring(r.raw.length);let s=t.at(-1);s?.type==="text"?(s.raw+=(s.raw.endsWith(`
`)?"":`
`)+r.raw,s.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=s.text):t.push(r);continue}if(e){let s="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(s);break}else throw new Error(s)}}return this.state.top=!0,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=e,r=null;if(this.tokens.links){let o=Object.keys(this.tokens.links);if(o.length>0)for(;(r=this.tokenizer.rules.inline.reflinkSearch.exec(n))!=null;)o.includes(r[0].slice(r[0].lastIndexOf("[")+1,-1))&&(n=n.slice(0,r.index)+"["+"a".repeat(r[0].length-2)+"]"+n.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(r=this.tokenizer.rules.inline.anyPunctuation.exec(n))!=null;)n=n.slice(0,r.index)+"++"+n.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);let i;for(;(r=this.tokenizer.rules.inline.blockSkip.exec(n))!=null;)i=r[2]?r[2].length:0,n=n.slice(0,r.index+i)+"["+"a".repeat(r[0].length-i-2)+"]"+n.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);n=this.options.hooks?.emStrongMask?.call({lexer:this},n)??n;let s=!1,a="";for(;e;){s||(a=""),s=!1;let o;if(this.options.extensions?.inline?.some(p=>(o=p.call({lexer:this},e,t))?(e=e.substring(o.raw.length),t.push(o),!0):!1))continue;if(o=this.tokenizer.escape(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.tag(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.link(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(o.raw.length);let p=t.at(-1);o.type==="text"&&p?.type==="text"?(p.raw+=o.raw,p.text+=o.text):t.push(o);continue}if(o=this.tokenizer.emStrong(e,n,a)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.codespan(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.br(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.del(e,n,a)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.autolink(e)){e=e.substring(o.raw.length),t.push(o);continue}if(!this.state.inLink&&(o=this.tokenizer.url(e))){e=e.substring(o.raw.length),t.push(o);continue}let u=e;if(this.options.extensions?.startInline){let p=1/0,c=e.slice(1),d;this.options.extensions.startInline.forEach(h=>{d=h.call({lexer:this},c),typeof d=="number"&&d>=0&&(p=Math.min(p,d))}),p<1/0&&p>=0&&(u=e.substring(0,p+1))}if(o=this.tokenizer.inlineText(u)){e=e.substring(o.raw.length),o.raw.slice(-1)!=="_"&&(a=o.raw.slice(-1)),s=!0;let p=t.at(-1);p?.type==="text"?(p.raw+=o.raw,p.text+=o.text):t.push(o);continue}if(e){let p="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(p);break}else throw new Error(p)}}return t}};var y=class{options;parser;constructor(e){this.options=e||R}space(e){return""}code({text:e,lang:t,escaped:n}){let r=(t||"").match(m.notSpaceStart)?.[0],i=e.replace(m.endingNewline,"")+`
`;return r?'<pre><code class="language-'+O(r)+'">'+(n?i:O(i,!0))+`</code></pre>
`:"<pre><code>"+(n?i:O(i,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return""}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,n=e.start,r="";for(let a=0;a<e.items.length;a++){let o=e.items[a];r+=this.listitem(o)}let i=t?"ol":"ul",s=t&&n!==1?' start="'+n+'"':"";return"<"+i+s+`>
`+r+"</"+i+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return"<input "+(e?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t="",n="";for(let i=0;i<e.header.length;i++)n+=this.tablecell(e.header[i]);t+=this.tablerow({text:n});let r="";for(let i=0;i<e.rows.length;i++){let s=e.rows[i];n="";for(let a=0;a<s.length;a++)n+=this.tablecell(s[a]);r+=this.tablerow({text:n})}return r&&(r=`<tbody>${r}</tbody>`),`<table>
<thead>
`+t+`</thead>
`+r+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),n=e.header?"th":"td";return(e.align?`<${n} align="${e.align}">`:`<${n}>`)+t+`</${n}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${O(e,!0)}</code>`}br(e){return"<br>"}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,tokens:n}){let r=this.parser.parseInline(n),i=V(e);if(i===null)return r;e=i;let s='<a href="'+e+'"';return t&&(s+=' title="'+O(t)+'"'),s+=">"+r+"</a>",s}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(r,this.parser.textRenderer));let i=V(e);if(i===null)return O(n);e=i;let s=`<img src="${e}" alt="${O(n)}"`;return t&&(s+=` title="${O(t)}"`),s+=">",s}text(e){return"tokens"in e&&e.tokens?this.parser.parseInline(e.tokens):"escaped"in e&&e.escaped?e.text:O(e.text)}};var S=class{strong({text:e}){return e}em({text:e}){return e}codespan({text:e}){return e}del({text:e}){return e}html({text:e}){return e}text({text:e}){return e}link({text:e}){return""+e}image({text:e}){return""+e}br(){return""}checkbox({raw:e}){return e}};var b=class l{options;renderer;textRenderer;constructor(e){this.options=e||R,this.options.renderer=this.options.renderer||new y,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new S}static parse(e,t){return new l(t).parse(e)}static parseInline(e,t){return new l(t).parseInline(e)}parse(e){this.renderer.parser=this;let t="";for(let n=0;n<e.length;n++){let r=e[n];if(this.options.extensions?.renderers?.[r.type]){let s=r,a=this.options.extensions.renderers[s.type].call({parser:this},s);if(a!==!1||!["space","hr","heading","code","table","blockquote","list","html","def","paragraph","text"].includes(s.type)){t+=a||"";continue}}let i=r;switch(i.type){case"space":{t+=this.renderer.space(i);break}case"hr":{t+=this.renderer.hr(i);break}case"heading":{t+=this.renderer.heading(i);break}case"code":{t+=this.renderer.code(i);break}case"table":{t+=this.renderer.table(i);break}case"blockquote":{t+=this.renderer.blockquote(i);break}case"list":{t+=this.renderer.list(i);break}case"checkbox":{t+=this.renderer.checkbox(i);break}case"html":{t+=this.renderer.html(i);break}case"def":{t+=this.renderer.def(i);break}case"paragraph":{t+=this.renderer.paragraph(i);break}case"text":{t+=this.renderer.text(i);break}default:{let s='Token with "'+i.type+'" type was not found.';if(this.options.silent)return console.error(s),"";throw new Error(s)}}}return t}parseInline(e,t=this.renderer){this.renderer.parser=this;let n="";for(let r=0;r<e.length;r++){let i=e[r];if(this.options.extensions?.renderers?.[i.type]){let a=this.options.extensions.renderers[i.type].call({parser:this},i);if(a!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(i.type)){n+=a||"";continue}}let s=i;switch(s.type){case"escape":{n+=t.text(s);break}case"html":{n+=t.html(s);break}case"link":{n+=t.link(s);break}case"image":{n+=t.image(s);break}case"checkbox":{n+=t.checkbox(s);break}case"strong":{n+=t.strong(s);break}case"em":{n+=t.em(s);break}case"codespan":{n+=t.codespan(s);break}case"br":{n+=t.br(s);break}case"del":{n+=t.del(s);break}case"text":{n+=t.text(s);break}default:{let a='Token with "'+s.type+'" type was not found.';if(this.options.silent)return console.error(a),"";throw new Error(a)}}}return n}};var P=class{options;block;constructor(e){this.options=e||R}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(){return this.block?x.lex:x.lexInline}provideParser(){return this.block?b.parse:b.parseInline}};var A=class{defaults=_();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=b;Renderer=y;TextRenderer=S;Lexer=x;Tokenizer=w;Hooks=P;constructor(...e){this.use(...e)}walkTokens(e,t){let n=[];for(let r of e)switch(n=n.concat(t.call(this,r)),r.type){case"table":{let i=r;for(let s of i.header)n=n.concat(this.walkTokens(s.tokens,t));for(let s of i.rows)for(let a of s)n=n.concat(this.walkTokens(a.tokens,t));break}case"list":{let i=r;n=n.concat(this.walkTokens(i.items,t));break}default:{let i=r;this.defaults.extensions?.childTokens?.[i.type]?this.defaults.extensions.childTokens[i.type].forEach(s=>{let a=i[s].flat(1/0);n=n.concat(this.walkTokens(a,t))}):i.tokens&&(n=n.concat(this.walkTokens(i.tokens,t)))}}return n}use(...e){let t=this.defaults.extensions||{renderers:{},childTokens:{}};return e.forEach(n=>{let r={...n};if(r.async=this.defaults.async||r.async||!1,n.extensions&&(n.extensions.forEach(i=>{if(!i.name)throw new Error("extension name required");if("renderer"in i){let s=t.renderers[i.name];s?t.renderers[i.name]=function(...a){let o=i.renderer.apply(this,a);return o===!1&&(o=s.apply(this,a)),o}:t.renderers[i.name]=i.renderer}if("tokenizer"in i){if(!i.level||i.level!=="block"&&i.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let s=t[i.level];s?s.unshift(i.tokenizer):t[i.level]=[i.tokenizer],i.start&&(i.level==="block"?t.startBlock?t.startBlock.push(i.start):t.startBlock=[i.start]:i.level==="inline"&&(t.startInline?t.startInline.push(i.start):t.startInline=[i.start]))}"childTokens"in i&&i.childTokens&&(t.childTokens[i.name]=i.childTokens)}),r.extensions=t),n.renderer){let i=this.defaults.renderer||new y(this.defaults);for(let s in n.renderer){if(!(s in i))throw new Error(`renderer '${s}' does not exist`);if(["options","parser"].includes(s))continue;let a=s,o=n.renderer[a],u=i[a];i[a]=(...p)=>{let c=o.apply(i,p);return c===!1&&(c=u.apply(i,p)),c||""}}r.renderer=i}if(n.tokenizer){let i=this.defaults.tokenizer||new w(this.defaults);for(let s in n.tokenizer){if(!(s in i))throw new Error(`tokenizer '${s}' does not exist`);if(["options","rules","lexer"].includes(s))continue;let a=s,o=n.tokenizer[a],u=i[a];i[a]=(...p)=>{let c=o.apply(i,p);return c===!1&&(c=u.apply(i,p)),c}}r.tokenizer=i}if(n.hooks){let i=this.defaults.hooks||new P;for(let s in n.hooks){if(!(s in i))throw new Error(`hook '${s}' does not exist`);if(["options","block"].includes(s))continue;let a=s,o=n.hooks[a],u=i[a];P.passThroughHooks.has(s)?i[a]=p=>{if(this.defaults.async&&P.passThroughHooksRespectAsync.has(s))return(async()=>{let d=await o.call(i,p);return u.call(i,d)})();let c=o.call(i,p);return u.call(i,c)}:i[a]=(...p)=>{if(this.defaults.async)return(async()=>{let d=await o.apply(i,p);return d===!1&&(d=await u.apply(i,p)),d})();let c=o.apply(i,p);return c===!1&&(c=u.apply(i,p)),c}}r.hooks=i}if(n.walkTokens){let i=this.defaults.walkTokens,s=n.walkTokens;r.walkTokens=function(a){let o=[];return o.push(s.call(this,a)),i&&(o=o.concat(i.call(this,a))),o}}this.defaults={...this.defaults,...r}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return x.lex(e,t??this.defaults)}parser(e,t){return b.parse(e,t??this.defaults)}parseMarkdown(e){return(n,r)=>{let i={...r},s={...this.defaults,...i},a=this.onError(!!s.silent,!!s.async);if(this.defaults.async===!0&&i.async===!1)return a(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof n>"u"||n===null)return a(new Error("marked(): input parameter is undefined or null"));if(typeof n!="string")return a(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(n)+", string expected"));if(s.hooks&&(s.hooks.options=s,s.hooks.block=e),s.async)return(async()=>{let o=s.hooks?await s.hooks.preprocess(n):n,p=await(s.hooks?await s.hooks.provideLexer():e?x.lex:x.lexInline)(o,s),c=s.hooks?await s.hooks.processAllTokens(p):p;s.walkTokens&&await Promise.all(this.walkTokens(c,s.walkTokens));let h=await(s.hooks?await s.hooks.provideParser():e?b.parse:b.parseInline)(c,s);return s.hooks?await s.hooks.postprocess(h):h})().catch(a);try{s.hooks&&(n=s.hooks.preprocess(n));let u=(s.hooks?s.hooks.provideLexer():e?x.lex:x.lexInline)(n,s);s.hooks&&(u=s.hooks.processAllTokens(u)),s.walkTokens&&this.walkTokens(u,s.walkTokens);let c=(s.hooks?s.hooks.provideParser():e?b.parse:b.parseInline)(u,s);return s.hooks&&(c=s.hooks.postprocess(c)),c}catch(o){return a(o)}}}onError(e,t){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let r="<p>An error occurred:</p><pre>"+O(n.message+"",!0)+"</pre>";return t?Promise.resolve(r):r}if(t)return Promise.reject(n);throw n}}};var M=new A;function g(l,e){return M.parse(l,e)}g.options=g.setOptions=function(l){return M.setOptions(l),g.defaults=M.defaults,N(g.defaults),g};g.getDefaults=_;g.defaults=R;g.use=function(...l){return M.use(...l),g.defaults=M.defaults,N(g.defaults),g};g.walkTokens=function(l,e){return M.walkTokens(l,e)};g.parseInline=M.parseInline;g.Parser=b;g.parser=b.parse;g.Renderer=y;g.TextRenderer=S;g.Lexer=x;g.lexer=x.lex;g.Tokenizer=w;g.Hooks=P;g.parse=g;var pt=g.options,ct=g.setOptions,ht=g.use,kt=g.walkTokens,dt=g.parseInline,gt=g,ft=b.parse,mt=x.lex;

if(__exports != exports)module.exports = exports;return module.exports}));

 return module.exports;
})();
function research(text){
 const tmp=document.createElement('template');
 tmp.innerHTML=md.parse(text);
 const article=document.createElement('article');
 // Only copy inert document structure. No raw attributes or external resources.
 const allowed=new Set('H1 H2 H3 H4 H5 H6 P PRE CODE BR HR EM STRONG DEL BLOCKQUOTE OL UL LI TABLE THEAD TBODY TR TD TH SUP SUB B I'.split(' '));
 function copy(source,target){
  for(const n of source.childNodes){
   if(n.nodeType===3)target.append(n.textContent);
   else if(n.nodeType===1&&allowed.has(n.tagName)){
    const el=document.createElement(n.localName);target.append(el);copy(n,el);
   }else if(n.nodeType===1&&!['SCRIPT','STYLE'].includes(n.tagName))target.append(n.textContent);
  }
 }
 copy(tmp.content,article);return article;
}
const types={svg:'image/svg+xml',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',html:'text/html',htm:'text/html',pdf:'application/pdf',md:'text/markdown',markdown:'text/markdown',txt:'text/plain'};
function decode(data){
 const raw=atob(data),bytes=new Uint8Array(raw.length);
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
 return bytes;
}
const bundled=key=>JSON.parse(document.getElementById('wire-data-'+key).textContent);
function draw(panel,file,original=false){
 const input=control(panel,'upload'),{tab,slot}=input.dataset;
 const host=one(panel,'.wire-content'),body=one(panel,'.wire-body'),empty=one(panel,'.wire-empty');
 let node,url,zoom=false;
 if(file){
  const ext=file.name.split('.').pop().toLowerCase();
  const bytes=typeof file.data==='string'?decode(file.data):new Uint8Array(file.data);
  const text=()=>new TextDecoder().decode(bytes);
  if(slot==='research_md')node=research(text());
  else if(slot==='pdf'&&original){
   node=document.createElement('div');node.className='wire-pages';zoom=true;
   const pages=JSON.parse(document.getElementById('wire-pages-'+tab).textContent);
   pages.forEach((data,i)=>{
    const img=new Image();img.loading='lazy';img.alt=tab.toUpperCase()+' · Page '+(i+1)+' / '+pages.length;
    img.width=tab==='ac'?1389:983;img.height=tab==='ac'?983:1389;
    img.src='data:image/webp;base64,'+data;node.append(img);
   });
  }else if(ext==='html'||ext==='htm'){
   node=document.createElement('iframe');node.title=file.name;
   node.setAttribute('sandbox','allow-scripts allow-modals');
   const rules='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data: blob:; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\'">';
   const source=text();
   const style='<style>body{font-family:Arial,sans-serif}svg#s{min-width:0;width:100%;height:auto}.wrap{padding:8px}img{max-width:100%;height:auto}</style>';
   node.srcdoc='<!doctype html>'+rules+source.replace(/<!doctype[^>]*>/i,'')+style;
   zoom=true;
  }else if(slot==='pdf'){
   node=document.createElement('iframe');node.title=file.name;
  }else{
   node=new Image();node.alt=file.name;zoom=true;
  }
  url=URL.createObjectURL(new Blob([bytes],{type:types[ext]}));
  if(node.tagName==='IMG'||(node.tagName==='IFRAME'&&slot==='pdf'))node.src=url;
 }
 const old=views.get(panel);
 host.replaceChildren();host.scrollTop=host.scrollLeft=0;
 if(old)URL.revokeObjectURL(old.url);
 views.delete(panel);
 body.hidden=!file;empty.hidden=!!file;
 one(panel,'.wire-name').textContent=file?file.name:'';
 const download=control(panel,'download'),open=control(panel,'open');
 download.removeAttribute('href');open.removeAttribute('href');download.removeAttribute('download');
 if(file){
  views.set(panel,{url,node,scale:1});
  download.href=url;download.download=file.name;
  open.hidden=slot!=='pdf';if(!open.hidden)open.href=url;
  one(panel,'.wire-zoom').hidden=!zoom;
  one(panel,'output').textContent='100%';
  host.append(node);
 }
 policy(panel);
}
async function load(panel){
 if(panel.dataset.loaded)return;
 panel.dataset.loaded='true';uploads.set(panel,true);policy(panel);
 const key=panel.id.slice(5);
 let value;
 try{value=await storage(key)}catch{}
 draw(panel,value===undefined?bundled(key):value,value===undefined);
 uploads.delete(panel);policy(panel);
}
async function update(panel,file){
 const source='wire-btn-source-'+panel.id.split('-')[1];
 if(!SIS.tab(source))return;
 if(uploads.has(panel)||!permission(file?'replace':'remove'))return;
 const input=control(panel,'upload'),status=one(panel,'.wire-status');
 uploads.set(panel,true);policy(panel);status.textContent='';
 try{
  let item=null;
  if(file){
   const ext='.'+file.name.split('.').pop().toLowerCase();
   if(!file.size||!input.accept.split(',').includes(ext))throw Error();
   item={name:file.name,data:await file.arrayBuffer()};
   if(ext==='.pdf'&&!new TextDecoder().decode(item.data.slice(0,1024)).includes('%PDF-'))throw Error();
   if(types[ext.slice(1)].startsWith('image/')){
    const test=new Image(),url=URL.createObjectURL(new Blob([item.data],{type:types[ext.slice(1)]}));
    try{test.src=url;await test.decode()}finally{URL.revokeObjectURL(url)}
   }
  }
  if(!SIS.tab(source)||!permission(file?'replace':'remove'))return;
  draw(panel,item);
  try{await storage(panel.id.slice(5),item,()=>SIS.tab(source)&&permission(file?'replace':'remove'))}
  catch{status.textContent='Browser storage unavailable. This change applies until you reload.'}
 }catch{status.textContent='Could not read that file. Choose a valid '+input.accept.split(',').join(' or ')+' file.'}
 finally{uploads.delete(panel);policy(panel)}
}
function select(list,key){
 const choices=Array.from(list.children);
 const active=choices.find(b=>!b.hidden&&(b.dataset.slot||b.dataset.tab)===key)||choices.find(b=>!b.hidden);
 for(const b of choices){
  const on=b===active;
  b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;
  document.getElementById(b.getAttribute('aria-controls')).hidden=!on;
 }
 return active;
}
function show(){
 const top=select(one(root,'[role=tablist]'),cfg.activeTab);
 cfg.activeTab=top.dataset.tab;
 if(cfg.activeTab==='pending')return;
 const secondary=one(document.getElementById(top.getAttribute('aria-controls')),'[role=tablist]');
 const chosen=select(secondary,session.get(cfg.activeTab)||cfg.activeSubTab);
 cfg.activeSubTab=chosen.dataset.slot;session.set(cfg.activeTab,cfg.activeSubTab);
 if(!root.hidden)load(document.getElementById(chosen.getAttribute('aria-controls')));
}
root.addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');if(!b||b.disabled)return;
 const {action,tab,slot}=b.dataset;
 if(action==='select'){
  cfg.activeTab=tab;
  if(slot)session.set(tab,slot);
  else if(!session.has(tab))session.set(tab,'pictorial');
  show();return;
 }
 const panel=b.closest('[role=tabpanel]');
 if(action==='remove')return update(panel,null);
 if(action==='replace'){if(permission(action))control(panel,'upload').click();return}
 const view=views.get(panel);if(!view)return;
 view.scale=(action==='reset'||action==='fit')?1:Math.max(1,Math.min(6,view.scale+(action==='plus'?.5:-.5)));
 view.node.style.width=view.scale*100+'%';
 one(panel,'output').textContent=Math.round(view.scale*100)+'%';
 const viewport=one(panel,'.wire-content');
 if(view.scale===1)viewport.scrollLeft=0;
 if(action==='reset')viewport.scrollTop=0;
});
root.addEventListener('change',e=>{
 const input=e.target;
 if(input.dataset.action!=='upload'||!input.files.length)return;
 const file=input.files[0];input.value='';update(input.closest('[role=tabpanel]'),file);
});
root.addEventListener('keydown',e=>{
 if(!e.target.matches('[role=tab]'))return;
 const buttons=Array.from(e.target.parentElement.children).filter(b=>!b.hidden),n=buttons.length,i=buttons.indexOf(e.target);
 const next={Home:0,End:n-1,ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n}[e.key];
 if(next!==undefined){e.preventDefault();buttons[next].focus();buttons[next].click()}
});
window.addEventListener('wiring-config',()=>{slots.forEach(policy);session.set(cfg.activeTab,cfg.activeSubTab);show()});
// The main column is centered independently of the collapsible sidebar.
function wireSize(){
 if(root.hidden)return;
 const main=root.parentElement,layout=main.parentElement;
 const gap=layout.getBoundingClientRect().right-root.getBoundingClientRect().right;
 const inset=layout.clientWidth<=660?8:16;
 root.style.setProperty('--wire-gutter',Math.max(0,Math.floor(gap-inset))+'px');
}
const wireResize=new ResizeObserver(wireSize);
wireResize.observe(root);
wireResize.observe(root.parentElement.parentElement);
wireResize.observe(document.querySelector('.layout>aside'));
wireSize();
new MutationObserver(()=>{wireSize();show()}).observe(root,{attributes:true,attributeFilter:['hidden']});
slots.forEach(policy);show();
// Section 06 shares only the offline parser and IndexedDB helper with Wiring.
(function buildGuide(){
'use strict';
const docs=JSON.parse(SIS.data['build-guide']);
const el=id=>document.getElementById('bg-'+id), guide=document.getElementById('build-guide'), shell=el('shell'), pdf=el('pdf-view'), scroll=el('scroll'), article=el('article'), raw=el('source-text');
const keys=['pdf','md'], prefix='mn.4hs.build-guide.v1.', notice=text=>el('status').textContent=text;
const listen=(id,fn)=>el(id).addEventListener('click',fn);
function read(key){try{return JSON.parse(localStorage.getItem(prefix+key))}catch{notice('Local settings unavailable.');return null}}
function save(key,value){try{localStorage.setItem(prefix+key,JSON.stringify(value));return true}catch{notice('This browser could not save settings.');return false}}
let tab=read('tab')==='md'?'md':'pdf',busy=false,ready=false,angle=0,page=1,isRaw=false,frameURL='',pending,active=-1,hits=[],search='',fitPage=false;
const files={}, zoom={}, originals={}, pos={pdf:[0,0],md:[0,0]};
const low=k=>k==='pdf'?25:60, high=k=>k==='pdf'?300:200;
for(const k of keys){
 const d=docs[k],bytes=Uint8Array.from(atob(d.data),c=>c.charCodeAt(0));
 originals[k]=files[k]={name:d.name,blob:new Blob([bytes],{type:k==='md'?'text/plain':'application/pdf'}),text:k==='md'?new TextDecoder().decode(bytes):''};
 zoom[k]=Math.max(low(k),Math.min(high(k),Number(read(k+'-zoom'))||100));
}
const admin=()=>bgRole()==='Admin';
function permitted(action){
 return SIS.can(action);
}
function check(action,k){
 if(!SIS.tab('bg-'+k)||k!==tab||busy||!ready||!permitted(action)){notice('File change blocked. Check your access with Admin.');return false}
 return true;
}
function policy(){
 const can=permitted('replace'),del=permitted('remove');

 el('policy').textContent=admin()?'Admin access':can||del?'Access granted by Admin · '+[can?'Replace':'',del?'Remove':''].filter(Boolean).join(' and '):'Read-only · Managed by Admin';
 for(const id of ['pick','upload','restore','delete']){
 const b=el(id),ok=id==='delete'?del:can;
 b.disabled=!ok||busy||!ready;b.setAttribute('aria-disabled',String(b.disabled));b.title=ok?'':'Requires Admin permission';
 }
}
document.addEventListener('bg-session',()=>{policy();if(ready&&!SIS.tab('bg-'+tab))show(tab)});
function clearMarks(){
 for(const mark of scroll.querySelectorAll('mark'))mark.replaceWith(document.createTextNode(mark.textContent));
 scroll.normalize();hits=[];active=-1;
}
function jump(node){
 scroll.scrollTo({top:scroll.scrollTop+node.getBoundingClientRect().top-scroll.getBoundingClientRect().top-20,behavior:'smooth'});
 for(let a=node.parentElement;a&&a!==scroll;a=a.parentElement)if(a.scrollWidth>a.clientWidth)a.scrollLeft+=node.getBoundingClientRect().left-a.getBoundingClientRect().left-12;
}
function match(by){
 el('back').disabled=el('forward').disabled=!hits.length;
 if(hits.length){
 if(tab==='md')hits[active]?.classList.remove('bg-current');
 active=(active+by+hits.length)%hits.length;
 if(tab==='pdf')go(hits[active]);else{hits[active].classList.add('bg-current');jump(hits[active])}
 }
 el('count').textContent=search?(active+1)+' / '+hits.length:'';
}
function find(){
 clearMarks();search=el('query').value.trim();
 if(search){
 if(tab==='pdf')docs.text.forEach((s,i)=>{if(s.toLowerCase().includes(search.toLowerCase()))hits.push(i+1)});
 else{
 const walker=document.createTreeWalker(isRaw?raw:article,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())if(!walker.currentNode.parentElement.closest('button'))nodes.push(walker.currentNode);
 const pattern=new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');
 for(const node of nodes){
 const s=node.data,frag=document.createDocumentFragment();let end=0;
 for(const m of s.matchAll(pattern)){
 const mark=document.createElement('mark');mark.textContent=m[0];hits.push(mark);
 frag.append(s.slice(end,m.index),mark);end=m.index+m[0].length;
 }
 if(end){frag.append(s.slice(end));node.replaceWith(frag)}
 }
 }
 }
 match(1);
}
el('query').oninput=find;
el('query').onkeydown=e=>{if(e.key==='Enter')match(e.shiftKey?-1:1)};
listen('back',()=>match(-1));listen('forward',()=>match(1));listen('clear',()=>{el('query').value='';find()});
async function copy(text){
 try{await navigator.clipboard.writeText(text)}catch{
 const t=document.createElement('textarea');t.value=text;t.style.cssText='position:fixed;top:0;opacity:0';shell.append(t);const prev=document.activeElement;t.select();
 let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();prev.focus({preventScroll:true});
 if(!ok)return notice('Copy unavailable. Select the text in Raw view instead.');
 }
 notice('Copied to clipboard.');
}
// Reconstruct an allowlisted DOM from an inert template. No imported styles, handlers or remote images.
function render(text){
 const tmp=document.createElement('template'),renderer=new md.Renderer();
 renderer.html=token=>{const span=document.createElement('span');span.textContent=token.text??token;return span.innerHTML};
 tmp.innerHTML=md.parse(text,{renderer,gfm:true});
 const safe='h1 h2 h3 h4 h5 h6 p strong em del ul ol li input table thead tbody tr th td blockquote pre code hr br a img'.split(' ');
 function append(parent,node){
 if(node.nodeType===3){parent.append(node.data);return}
 const tag=node.localName;if(!safe.includes(tag))return;
 const out=document.createElement(tag);
 if(tag==='a'){
 const link=node.getAttribute('href')||'';
 if(/^(https?:\/\/|mailto:|#)/i.test(link)){out.href=link;out.rel='noopener noreferrer';out.target='_blank'}
 }
 if(tag==='input'){out.type='checkbox';out.disabled=true;out.checked=node.checked}
 if(tag==='ol')out.start=node.start;
 if(tag==='img'){
 const src=node.getAttribute('src')||'';
 if(!/^data:image\/(png|jpeg|gif|webp);base64,[a-z0-9+/=]+$/i.test(src)){parent.append(node.alt||'');return}
 out.src=src;out.alt=node.alt;
 }
 for(const c of node.childNodes)append(out,c);
 if(tag==='table'){const w=document.createElement('div');w.className='bg-table';w.tabIndex=0;w.append(out);parent.append(w);return}
 if(tag==='pre'){const b=document.createElement('button');b.textContent='Copy';b.onclick=()=>copy(out.textContent);parent.append(b)}
 parent.append(out);
 }
 const frag=document.createDocumentFragment();
 for(const n of tmp.content.childNodes)append(frag,n);
 article.replaceChildren(frag);raw.textContent=text;
 const toc=el('index');toc.replaceChildren();toc.hidden=true;el('outline').setAttribute('aria-expanded','false');
 for(const heading of article.querySelectorAll('h1,h2,h3')){
 const b=document.createElement('button');b.textContent=heading.textContent;b.style.paddingLeft=(+heading.tagName[1]*10)+'px';
 b.onclick=()=>{if(innerWidth<=680)el('outline').click();jump(heading)};toc.append(b);
 }
 mode(false);
}
function mode(v){
 isRaw=v;raw.hidden=!v;article.hidden=v;el('outline').disabled=v||!el('index').childElementCount;
 if(v){el('index').hidden=true;el('outline').setAttribute('aria-expanded','false')}
 el('rendered').setAttribute('aria-pressed',String(!v));el('raw').setAttribute('aria-pressed',String(v));find();
}
listen('outline',()=>{const x=el('index');x.hidden=!x.hidden;el('outline').setAttribute('aria-expanded',String(!x.hidden))});
listen('raw',()=>mode(true));listen('rendered',()=>mode(false));listen('copy',()=>copy(files.md.text));
function loadPDF(){
 pdf.replaceChildren();
 if(frameURL)URL.revokeObjectURL(frameURL);frameURL='';
 if(!files.pdf)return;
 if(files.pdf!==originals.pdf){
 const f=document.createElement('iframe');frameURL=URL.createObjectURL(files.pdf.blob);f.allowFullscreen=true;f.src=frameURL;f.title='Custom PDF';const wrapper=document.createElement('div');wrapper.className='bg-frame';wrapper.append(f);pdf.append(wrapper);return;
 }
 for(const [i,image] of docs.pages.entries()){
 const div=document.createElement('div'),img=new Image();div.className='bg-page';img.alt='Build Guide page '+(i+1);img.loading='lazy';img.src='data:image/webp;base64,'+image;div.append(img);pdf.append(div);
 }
}
function pageNum(n){
 page=Math.max(1,Math.min(28,Math.round(n)||1));el('number').value=page;el('prev').disabled=page===1;el('next').disabled=page===28;
}
function go(n){pageNum(n);pdf.scrollTop=(page-1)*((pdf.firstElementChild?.getBoundingClientRect().height||0)+6)}
pdf.onscroll=()=>{if(!frameURL&&pdf.clientHeight&&pdf.firstElementChild)pageNum(1+Math.floor((pdf.scrollTop+Math.min(pdf.clientHeight*.45,pdf.firstElementChild.getBoundingClientRect().height*.5))/(pdf.firstElementChild.getBoundingClientRect().height+6)))};
el('number').onchange=e=>go(+e.target.value);el('number').onkeydown=e=>{if(e.key==='Enter')go(+e.target.value)};
listen('prev',()=>go(page-1));listen('next',()=>go(page+1));
function size(){
 if(guide.hidden||!files[tab])return;
 if(!shell.classList.contains('bg-wide')){
 const layout=guide.parentElement.parentElement;
 const gap=layout.getBoundingClientRect().right-guide.getBoundingClientRect().right;
 guide.style.setProperty('--bg-gutter',Math.max(0,Math.floor(gap-(layout.clientWidth<=660?8:16)))+'px');
 }
 if(tab==='pdf'&&pdf.clientWidth){
 const r=angle%180?841.89/595.276:595.276/841.89;
 if(fitPage)zoom.pdf=frameURL?100:Math.max(25,Math.min(100,Math.floor(100*(pdf.clientHeight-1)/r/pdf.clientWidth)));
 const w=pdf.clientWidth*zoom.pdf/100;
 for(const box of pdf.children){
 if(frameURL){
 const f=box.firstChild,h=pdf.clientHeight;
 box.style.width=w+'px';box.style.height=h*zoom.pdf/100+'px';
 f.style.width=pdf.clientWidth+'px';f.style.height=h+'px';f.style.transform='scale('+zoom.pdf/100+')';break
 }
 box.style.width=w+'px';box.style.height=w*r+'px';
 box.firstChild.style.width=(angle%180?w*r:w)+'px';box.firstChild.style.transform='translate(-50%,-50%) rotate('+angle+'deg)';
 }
 }else scroll.style.setProperty('--bg-size',16*zoom.md/100+'px');
 el('level').textContent=zoom[tab]+'%';el('less').disabled=zoom[tab]<=low(tab);el('more').disabled=zoom[tab]>=high(tab);
}
function scale(n,fit=false){
 const old=pdf.firstElementChild?.getBoundingClientRect().height||0,frac=pdf.scrollTop/(old+6);
 fitPage=fit;zoom[tab]=Math.min(high(tab),Math.max(low(tab),n));size();save(tab+'-zoom',zoom[tab]);
 if(tab==='pdf'&&!frameURL)pdf.scrollTop=frac*((pdf.firstElementChild?.getBoundingClientRect().height||0)+6);
}
const stage=()=>tab==='pdf'?pdf:scroll;
function step(d){scale(zoom[tab]+10*d)}
listen('less',()=>step(-1));listen('more',()=>step(1));
listen('turn',()=>{angle=(angle+90)%360;scale(zoom.pdf,fitPage);go(page)});
listen('fit',()=>{scale(100,true);go(page);pdf.scrollLeft=0});
listen('width',()=>{
 scale(100);stage().scrollLeft=0;
 if(tab==='md'){
 article.style.maxWidth='none';
 while(!isRaw&&zoom.md>60&&Array.from(article.querySelectorAll('.bg-table')).some(x=>x.scrollWidth>x.clientWidth+1))scale(zoom.md-5);
 }
});
function reset(){if(tab==='pdf'){angle=0;pageNum(1)}else article.style.maxWidth='';scale(100);stage().scrollTo(0,0)}
listen('reset',reset);
function wide(on){
 shell.classList.toggle('bg-wide',on);el('wide').textContent=on?'Exit Full-Screen':'Full-Screen';
 size();if(!guide.hidden)el('wide').focus();
}
listen('wide',()=>wide(!shell.classList.contains('bg-wide')));
for(const view of [pdf,scroll])view.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();step(Math.sign(-e.deltaY))}},{passive:false});
guide.addEventListener('keydown',e=>{
 if(el('confirm').open)return;
 if(e.key==='Tab'&&shell.classList.contains('bg-wide')){
 const controls=[...shell.querySelectorAll('button:enabled,input:enabled,a[href],[tabindex="0"],iframe')].filter(n=>n.getClientRects().length);
 const first=controls[0],last=controls.at(-1);
 if(e.target===(e.shiftKey?first:last)){e.preventDefault();(e.shiftKey?last:first).focus()}
 }
 if(e.key==='Escape'&&shell.classList.contains('bg-wide')){e.preventDefault();wide(false);return}
 if(e.target.matches('input,textarea,select')||e.metaKey||e.ctrlKey||e.altKey)return;
 const action={'+':'more','=':'more','-':'less','0':'reset','f':'wide'}[e.key.toLowerCase()];
 if(action&&files[tab]){e.preventDefault();el(action).click()}
});
function show(k){
 if(!SIS.tab('bg-'+k))k=keys.find(t=>SIS.tab('bg-'+t));
 if(!k){keys.forEach(t=>el(t+'-view').hidden=true);return}
 if(tab!==k){pos[tab]=[stage().scrollLeft,stage().scrollTop];fitPage=false;notice('')}
 tab=k;
 const isPDF=k==='pdf',file=files[k];
 for(const key of keys){
 el(key).setAttribute('aria-selected',String(key===k));el(key).tabIndex=key===k?0:-1;el(key+'-view').hidden=key!==k;
 }
 el('reader').hidden=!file;el('empty').hidden=!!file;
 el('pick').textContent=file?'Replace':'Upload';el('delete').hidden=!file;el('restore').hidden=file===originals[k];
 el('file').textContent=file?.name||'No file';el('source').hidden=!file;el('source').textContent=file===originals[k]?'Default':'Custom';
 el('details').textContent=file?file.blob.size.toLocaleString()+' bytes'+(file.time?' · Updated '+new Date(file.time).toLocaleString():''):'';
 el('upload').accept=isPDF?'.pdf,application/pdf':'.md,.markdown,.txt,text/markdown,text/plain';
 for(const id of ['print','copy','modes'])el(id).hidden=isPDF;
 for(const id of ['fit','open'])el(id).hidden=!isPDF;
 el('native').hidden=!(isPDF&&frameURL);el('utils').hidden=isPDF&&!!frameURL;
 el('pages').hidden=!isPDF||!!frameURL;
 el('query').value='';el('query').placeholder=isPDF?'Find pages':'Find';find();policy();size();
 if(!guide.hidden)stage().scrollTo(...pos[k]);
}
for(const k of keys){
 listen(k,()=>{if(SIS.tab('bg-'+k)&&!busy&&tab!==k){show(k);save('tab',tab)}});
 el(k).onkeydown=e=>{
 const next=['ArrowLeft','ArrowRight'].includes(e.key)?keys[1-keys.indexOf(k)]:({Home:'pdf',End:'md'})[e.key];
 if(next&&!busy){e.preventDefault();el(next).click();el(next).focus()}
 };
}
function exportFile(open){
 const f=files[tab];if(!f)return;
 const a=document.createElement('a');a.href=URL.createObjectURL(f.blob);
 if(open){a.target='_blank';a.rel='noopener'}else a.download=f.name;
 shell.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
listen('download',()=>exportFile(false));listen('open',()=>exportFile(true));listen('print',()=>window.print());
async function change(k,action,value){
 if(!check(action,k))return;
 busy=true;policy();
 try{
 if(!permitted(action))return;
 await storage(prefix+k,value,()=>permitted(action)&&SIS.tab('bg-'+k));
 if(!permitted(action)){notice('Permissions changed. Reload to refresh the document.');return}
 files[k]=value?.restore?originals[k]:value;
 pos[k]=[0,0];
 if(k==='pdf'){angle=0;pageNum(1);fitPage=false;loadPDF()}
 else if(files.md)render(files.md.text);else{article.replaceChildren();raw.textContent='';el('index').replaceChildren()}
 show(k);notice(!value?'File removed.':value.restore?'Default restored.':'File saved in this browser.');
 }catch{notice('Could not save this change. Check browser storage and available space.')}
 finally{busy=false;policy()}
}
async function upload(k,file){
 if(!check('replace',k)||!file)return;
 try{
 const isPDF=k==='pdf';
 if(!file.size||!(isPDF?/\.pdf$/i:/\.(md|markdown|txt)$/i).test(file.name)||file.type&&!(isPDF?['application/pdf']:['text/markdown','text/plain','text/x-markdown']).includes(file.type))throw Error();
 let text='';
 if(isPDF){
 const tail=await file.slice(-4096).text(),xref=/startxref\s+(\d+)\s+%%EOF\s*$/.exec(tail);
 if(!/^%PDF-\d\.\d/.test(await file.slice(0,8).text())||!xref||+xref[1]>=file.size)throw Error();
 const table=await file.slice(+xref[1],+xref[1]+100).text();
 if(!/^\s*(xref\b|\d+\s+\d+\s+obj\b)/.test(table))throw Error();
 }else{
 text=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer());
 if(!text.trim()||text.includes('\0')||text.startsWith('%PDF-'))throw Error();
 md.parse(text);
 }
 await change(k,'replace',{name:file.name,blob:file.slice(0,file.size,isPDF?'application/pdf':'text/plain'),text,time:Date.now()});
 }catch{notice(k==='pdf'?'Choose a valid PDF file.':'Choose a non-empty UTF-8 Markdown or text file.')}
}
listen('pick',()=>{if(check('replace',tab)){pending=tab;el('upload').click()}});
el('upload').onchange=e=>{if(!check('replace',pending))return;const file=e.target.files[0];e.target.value='';upload(pending,file)};
shell.ondragover=e=>{e.preventDefault();if(check('replace',tab))shell.classList.add('bg-drop');else e.dataTransfer.dropEffect='none'};
shell.ondragleave=e=>{if(!shell.contains(e.relatedTarget))shell.classList.remove('bg-drop')};
shell.ondrop=e=>{e.preventDefault();if(!check('replace',tab))return;shell.classList.remove('bg-drop');upload(tab,e.dataTransfer.files[0])};
listen('restore',()=>change(tab,'replace',{restore:true}));
listen('delete',()=>{
 if(!check('remove',tab)||!files[tab])return;
 pending=tab;el('message').textContent='Remove “'+files[tab].name+'” from this browser? The embedded default can be restored later.';el('confirm').showModal();
});
listen('cancel',()=>el('confirm').close());
listen('yes',()=>{if(el('confirm').open&&check('remove',pending)){el('confirm').close();change(pending,'remove',null)}});
new MutationObserver(()=>{if(guide.hidden&&shell.classList.contains('bg-wide'))wide(false);size()}).observe(guide,{attributes:true,attributeFilter:['hidden']});
const resize=new ResizeObserver(size);
for(const n of [guide,guide.parentElement.parentElement,pdf,scroll])resize.observe(n);
policy();
 window.addEventListener('load',()=>{if(!guide.hidden){el('heading').focus({preventScroll:true});window.scrollTo(0,0)}},{once:true});
 (async()=>{
 await Promise.all(keys.map(async k=>{
 try{const f=await storage(prefix+k);if(f===null||f?.blob instanceof Blob)files[k]=f}
 catch{notice('Local file storage unavailable. Showing embedded documents.')}
 }));
 loadPDF();if(files.md)render(files.md.text);ready=true;show(tab);
})().catch(()=>notice('Unable to load the guide in this browser.'));
})();

})();
